import Express, { type Request, type Response } from 'express';

import * as Sentry from '@sentry/node';
import { compare } from 'bcrypt-ts';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

import HttpError from '../utils/HttpError.ts';

import { JWT_ACCESS_SECRET, JWT_REFRESH_SECRET, NODE_ENV }
  from '../utils/config.ts';

import { loginParser, tokenExtractor, userExtractor }
  from '../utils/middleware.ts';

import { Session, User } from '../models/index.ts';

import type {
  LoginRefreshResponse,
  LoginRequest,
  LoginResponse,
  UserFrontend,
  UserTokenPayload
} from '@strength-inventory/schemas';

const loginRouter = Express.Router();

// GET for the frontend to restore auth state on app load
loginRouter.get(
  '/',
  tokenExtractor,
  userExtractor,
  (req: Request, res: Response<UserFrontend>) => {
    if (!req.user) {
      throw Error('User missing from request.');
    }  // Should never trigger after middleware.

    const { id, username, email, emailVerified, name, role } = req.user;
    const userData = {
      id: id,
      username: username,
      email: email,
      emailVerified: emailVerified,
      name: name,
      role: role
    };

    return res.status(200).send(userData);
  }
);

// POST for users to log in
loginRouter.post(
  '/',
  loginParser,
  async (
    req: Request<unknown, unknown, LoginRequest>,
    res: Response<LoginResponse>
  ) => {
    const { username, password } = req.body;

    const user = await User.findOne({
      where: {
        username: username
      }
    });

    const passwordCorrect = user === null
      ? false
      : await compare(password, user.passwordHash);

    if (!(user && passwordCorrect)) {
      Sentry.logger.warn('Login failed', {
        reason: 'incorrect_login_credentials'
      });
      throw new HttpError('Incorrect username or password.', 401);
    }

    const { id, email, emailVerified, name, role } = user;

    const userForTokens = {
      id: id,
      username: username
    };

    /* Prevent token sidejacking by adding random user context to the token.
    Inspired by "JSON Web Token for Java" from OWASP Cheat Sheet Series. */
    // eslint-disable-next-line @stylistic/max-len
    // https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html
    const userContextRaw = crypto.randomBytes(50).toString('hex');
    const userContextHash
      = crypto.createHash('sha256').update(userContextRaw)
        .digest('hex');

    const accessToken
      = jwt.sign(
        { ...userForTokens, userContext: userContextHash },
        JWT_ACCESS_SECRET,
        { expiresIn: '15m' }
      );

    const refreshToken
      = jwt.sign(userForTokens, JWT_REFRESH_SECRET, { expiresIn: '7d' });

    await Session.create({ userId: user.id, accessToken, refreshToken });

    res.cookie('userContext', userContextRaw, {
      httpOnly: true,
      secure: NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000  // 15 minutes
    });

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000  // 7 days
    });

    return res.status(200).send({
      token: accessToken,
      id,
      username,
      email,
      emailVerified,
      name,
      role
    });
  }
);

interface RequestWithRefreshToken extends Request {
  cookies: { refreshToken?: string };
}

loginRouter.post('/refresh', async (
  req: RequestWithRefreshToken,
  res: Response<LoginRefreshResponse>
) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    Sentry.logger.warn('Access token refresh failed', {
      reason: 'refresh_token_missing'
    });
    throw new HttpError('Refresh token missing from request.', 401);
  }

  const decodedToken = jwt.verify(
    refreshToken,
    JWT_REFRESH_SECRET,
    /* Explicitly request the expected algorithm for security */
    { algorithms: ['HS256'] }
  ) as UserTokenPayload;

  const activeSession
    = await Session.findOne({ where: { refreshToken: refreshToken } });

  /* In practice, if the above jwt.verify() succeeds, activeSession also exists
  because Sessions can only get deleted if their refresh token has expired.
  (see backend/scripts/delete-expired-sessions.js)
  This check is here to satisfy TS. */
  if (!activeSession) {
    Sentry.logger.error('Access token refresh failed', {
      reason: 'session_not_found'
    });
    throw new HttpError('Refresh token expired.', 401);
  }

  const userForToken = {
    id: decodedToken.id,
    username: decodedToken.username
  };

  /* Prevent token sidejacking by adding random user context to the token.
  Inspired by "JSON Web Token for Java" from OWASP Cheat Sheet Series. */
  // eslint-disable-next-line @stylistic/max-len
  // https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html
  const userContextRaw = crypto.randomBytes(50).toString('hex');
  const userContextHash
    = crypto.createHash('sha256').update(userContextRaw)
      .digest('hex');

  const newAccessToken
    = jwt.sign(
      { ...userForToken, userContext: userContextHash },
      JWT_ACCESS_SECRET,
      { expiresIn: '15m' }
    );

  await activeSession.update({
    accessToken: newAccessToken
  });

  res.cookie('userContext', userContextRaw, {
    httpOnly: true,
    /* secure: NODE_ENV === 'production', */
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000  // 15 minutes
  });

  return res.status(200).send({ token: newAccessToken });
});

export default loginRouter;
