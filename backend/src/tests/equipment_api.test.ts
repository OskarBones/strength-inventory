import {
  afterAll,
  // assert,
  beforeAll,
  beforeEach,
  // describe,
  expect,
  test
} from 'vitest';
import request from 'supertest';

import app from '../index.js';
// import { login } from './test_utils.ts';

import {
  exampleEquipmentBar,
  exampleEquipmentPress
} from '@strength-inventory/test-utils';

import { Equipment } from '../models/index.ts';

// the number of equipment created in beforeEach
const initialEquipmentCount = 2;

beforeAll(async () => {
  await Equipment.truncate({ cascade: true });
});

beforeEach(async () => {
  await Equipment.truncate({ cascade: true });
  await Equipment.create(exampleEquipmentBar);
  await Equipment.create(exampleEquipmentPress);
});

afterAll(async () => {
  await Equipment.truncate({ cascade: true });
});

test('GET all equipment correctly returns a json', async () => {
  const response = await request(app)
    .get('/api/equipment')
    .expect(200)
    .expect('Content-Type', /application\/json/);

  expect(response.body).toHaveLength(initialEquipmentCount);
});
