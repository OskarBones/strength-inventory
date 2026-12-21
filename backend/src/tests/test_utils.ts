import { expect } from 'vitest';
import request from 'supertest';

import { genSaltSync, hashSync } from 'bcrypt-ts';

import app from '../index.js';

import { User } from '../models/index.ts';

import { exampleUserAdmin, exampleUserGymGoer, exampleUserManager }
  from '@strength-inventory/test-utils';
import { type LoginResponse } from '@strength-inventory/schemas';

export async function createExampleUsers () {
  let passwordHash: string;
  const salt = genSaltSync(10);

  passwordHash = hashSync(exampleUserAdmin.password, salt);
  await User.create({
    username: exampleUserAdmin.username,
    email: exampleUserAdmin.email,
    passwordHash,
    name: exampleUserAdmin.name,
    role: exampleUserAdmin.role
  });

  passwordHash = hashSync(exampleUserManager.password, salt);
  await User.create({
    username: exampleUserManager.username,
    email: exampleUserManager.email,
    passwordHash,
    name: exampleUserManager.name,
    role: exampleUserManager.role
  });

  passwordHash = hashSync(exampleUserGymGoer.password, salt);
  await User.create({
    username: exampleUserGymGoer.username,
    email: exampleUserGymGoer.email,
    emailVerified: true,
    passwordHash,
    name: exampleUserGymGoer.name
  });
}

interface loginProps {
  username: string
  password: string
}

export async function login ({ username, password }: loginProps) {
  const response: request.Response = await request(app)
    .post('/api/login')
    .send({
      username: username,
      password: password
    })
    .expect(200);

  const body = response.body as LoginResponse;
  const token: string = body.token;

  expect.assert.isDefined(response.headers['set-cookie']);
  const cookies = response.headers['set-cookie'];

  return { token, cookies };
}

export async function loginAdmin () {
  return await login({
    username: exampleUserAdmin.username,
    password: exampleUserAdmin.password
  });
}

export async function loginGymGoer () {
  return await login({
    username: exampleUserGymGoer.username,
    password: exampleUserGymGoer.password
  });
}
