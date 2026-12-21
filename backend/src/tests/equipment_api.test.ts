import {
  afterAll,
  // assert,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test
} from 'vitest';
import request from 'supertest';

import { createExampleUsers, loginAdmin } from './test_utils.ts';
import app from '../index.js';

import {
  exampleEquipmentBar,
  exampleEquipmentPress
} from '@strength-inventory/test-utils';

import { Equipment, User } from '../models/index.ts';

import type { Equipment as FullEquipment } from '@strength-inventory/schemas';

// the number of equipment created in beforeEach
const initialEquipmentCount = 2;
let token: string;
let cookies: string;

// this is minimalistic in only having the required fields
const newGenericEquipment = {
  name: 'bench pad',
  generic: true,
  category: 'accessoryOrTool',
  manufacturer: 'unknown',
  code: 'unknown',
  outOfProduction: false
};

beforeAll(async () => {
  await User.truncate({ cascade: true });
  await createExampleUsers();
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

describe('POST a new equipment', () => {
  describe('as an admin', () => {
    beforeEach(async () => {
      ({ token, cookies } = await loginAdmin());
    });

    test('succeeds with valid required fields', async () => {
      const response: request.Response = await request(app)
        .post('/api/equipment')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(newGenericEquipment)
        .expect(201)
        .expect('Content-Type', /application\/json/);

      const body = response.body as FullEquipment;

      // check defaultValues
      expect(body.visible).toEqual(false);
      expect(body.subcategory).toEqual('other');
      expect(body.availableWeights).toEqual([]);
      expect(body.maximumWeightType).toEqual('load');

      /*
      Note about subcategory and maximumWeightType:
      As of writing this (v1.8.2), the frontend form requires that
      the admin user selects a subcategory before an equipment
      is submitted to the backend. Thus, newGenericEquipment tested here
      is unrealistic in this regard.
      Moreover, it is impossible the send a POST from the frontend
      without having maximumWeightType set to some allowed value.
      */
    });
  });
});
