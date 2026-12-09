import { useEffect, useState } from 'react';

import * as Sentry from '@sentry/react';
import { z } from 'zod';

import { AuthContext } from './utils/contexts';
import { baseUrl } from './utils/api';
import { isTokenValid } from './utils/syncToken';

import Loading from './components/Loading';

import {
  LoginRefreshResponseSchema,
  LoginResponseSchema,
  type UserFrontend,
  UserFrontendQuerySchema
} from '@strength-inventory/schemas';

export default function AuthProvider (
  { children }: { children: React.ReactNode }
) {
  const [accessToken] = useState(() => localStorage.getItem('auth-token'));
  const [user, setUser] = useState<UserFrontend>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(!!accessToken);

  useEffect(() => {
    if (!accessToken) return;

    const ctrl = new AbortController();

    const syncTokenAndLogin = async () => {
      let attachableAccessToken = accessToken;
      if (!isTokenValid(attachableAccessToken)) {
        await refresh()
          .then((newAccessToken) => {
            attachableAccessToken = newAccessToken;
          })
          .catch(() => {
            localStorage.removeItem('auth-token');
          });
      }

      fetch(`${baseUrl}/login`, {
        headers: { Authorization: `Bearer ${attachableAccessToken}` },
        signal: ctrl.signal,
        credentials: 'include'
      })
        .then((res) => res.json())
        .then((userData) => {
          try {
            const validatedUserData = UserFrontendQuerySchema.parse(userData);
            setUser(validatedUserData);
            setIsAuthenticated(true);
            Sentry.logger.info('User logged in', {
              userRole: validatedUserData.role,
              userId: validatedUserData.id,
              pathway: 'refresh_token'
            });
          } catch (err: unknown) {
            localStorage.removeItem('auth-token');
            if (err instanceof z.ZodError) {
              const messages = err.issues.map((issue) => issue.message);
              Sentry.logger.error('Login refresh failed', {
                reason: 'invalid_user_data',
                issues: messages
              });
              throw Error(messages[0], { cause: err });
            }
          }
        })
        .catch((err: unknown) => {
          localStorage.removeItem('auth-token');
          if (err instanceof Error) {
            Sentry.logger.error('Login refresh failed', {
              reason: 'backend_rejection',
              issues: err.message
            });
            throw Error(err.message);
          }
        })
        .finally(() => {
          setIsLoading(false);
        });
      return () => {
        ctrl.abort();
      };
    };

    syncTokenAndLogin()
      .catch(() => {
        console.error('Something went wrong.');
      });
  }, [accessToken]);

  if (isLoading) {
    return (
      <div className='flex flex-col pt-19 h-svh'>
        <Loading />
      </div>
    );
  }

  async function login (username: string, password: string) {
    const res = await fetch(`${baseUrl}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
      credentials: 'include'
    });

    if (res.ok) {
      const userData: unknown = await res.json();
      try {
        const validatedUserData = LoginResponseSchema.parse(userData);
        const validatedUser = {
          id: validatedUserData.id,
          username: validatedUserData.username,
          email: validatedUserData.email,
          emailVerified: validatedUserData.emailVerified,
          name: validatedUserData.name,
          role: validatedUserData.role
        };
        setUser(validatedUser);
        setIsAuthenticated(true);
        localStorage.setItem('auth-token', validatedUserData.token);
        Sentry.logger.info('User logged in', {
          userRole: validatedUserData.role,
          userId: validatedUserData.id,
          pathway: 'new_login'
        });
      } catch (err: unknown) {
        if (err instanceof z.ZodError) {
          const messages = err.issues.map((issue) => issue.message);
          Sentry.logger.error('Login failed', {
            reason: 'invalid_user_data',
            issues: messages
          });
          throw Error(messages[0], { cause: err });
        }
        Sentry.logger.error('Login failed', {
          reason: 'frontend_error',
          cause: err
        });
        throw Error('Authentication failed.', { cause: err });
      }
    } else {
      Sentry.logger.warn('Login failed', {
        reason: 'incorrect_login_credentials'
      });
      throw Error('Incorrect username or password.');
    }
  }

  async function refresh () {
    const res = await fetch(`${baseUrl}/login/refresh`, {
      method: 'POST',
      credentials: 'include'
    });

    if (res.ok) {
      const tokenData: unknown = await res.json();
      try {
        const validatedTokenData
          = LoginRefreshResponseSchema.parse(tokenData);
        localStorage.setItem('auth-token', validatedTokenData.token);
        Sentry.logger.info('Access token refreshed');
        return validatedTokenData.token;
      } catch (err: unknown) {
        if (err instanceof z.ZodError) {
          const messages = err.issues.map((issue) => issue.message);
          Sentry.logger.error('Access token refresh failed', {
            reason: 'invalid_access_token_data',
            issues: messages
          });
          throw Error(messages[0], { cause: err });
        }
        Sentry.logger.error('Access token refresh failed', {
          reason: 'frontend_error',
          cause: err
        });
        throw Error('Access token refresh failed.', { cause: err });
      }
    } else {
      Sentry.logger.warn('Access token refresh failed', {
        reason: 'backend_rejection'
      });
      throw Error('Access token refresh failed.');
    }
  }

  async function logout () {
    const authToken = localStorage.getItem('auth-token');
    if (authToken) {
      await fetch(`${baseUrl}/logout`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` }
      });
    }
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('auth-token');
  }

  return (
    <AuthContext value={{ isAuthenticated, user, login, refresh, logout }}>
      {children}
    </AuthContext>
  );
}
