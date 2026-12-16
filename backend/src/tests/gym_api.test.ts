import {
  afterAll,
  assert,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test
} from 'vitest';
import request from 'supertest';

import { genSaltSync, hashSync } from 'bcrypt-ts';

import app from '../index.js';
import { login } from './test_utils.ts';

import { Gym, User } from '../models/index.ts';

import {
  aroundTheClockOpeningHours,
  emptyOpeningHours,
  exampleGymELIXIA,
  exampleGymF24S
} from '@strength-inventory/test-utils';

import type { Gym as FullGym } from '@strength-inventory/schemas';

const initialGymCount = 2;  // the number of gyms created in beforeEach
let token: string;
let cookies: string;

const newGym = {
  name: 'Mayor\'s Gym',
  street: 'Porkkalankatu',
  streetNumber: '13N',
  district: 'Ruoholahti',
  city: 'Helsinki',
  country: 'FIN',
  latitude: 60.16305,
  longitude: 24.90255,
  // eslint-disable-next-line @stylistic/max-len
  location: 'https://www.google.com/maps/place/Mayors+Gym/@60.1629998,24.8993245,16z/data=!3m1!4b1!4m6!3m5!1s0x46920a4a81758913:0x6cc4e3a73ece210!8m2!3d60.1629972!4d24.9018941!16s%2Fg%2F11byp6byhf?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D'
};

beforeAll(async () => {
  await User.truncate({ cascade: true });
  let passwordHash: string;
  const salt = genSaltSync(10);

  passwordHash = hashSync('ThereIsOnlyWeightAndThoseTooWeakToLiftIt', salt);
  await User.create({
    username: 'TheAdmin',
    email: 'admin@strengthinventory.eu',
    passwordHash,
    name: 'The Admin',
    role: 'ADMIN'
  });

  passwordHash = hashSync('YourBodyIsTheOnlyPlaceYouHaveToLive', salt);
  await User.create({
    username: 'TheGymOwner',
    email: 'manager@thebestgym.me',
    passwordHash,
    name: 'The Gym Owner',
    role: 'MANAGER'
  });

  passwordHash = hashSync('ILiftThereforeIAm', salt);
  await User.create({
    username: 'LashaTalakhadze',
    email: 'lasha@talakhadze.ge',
    emailVerified: true,
    passwordHash,
    name: 'Lasha Talakhadze'
  });
});

beforeEach(async () => {
  await Gym.truncate({ cascade: true });
  await Gym.create(exampleGymELIXIA);
  await Gym.create(exampleGymF24S);
});

afterAll(async () => {
  await User.truncate({ cascade: true });
  await Gym.truncate({ cascade: true });
});

test('GET all gyms correctly returns a json', async () => {
  const response = await request(app)
    .get('/api/gyms')
    .expect(200)
    .expect('Content-Type', /application\/json/);

  expect(response.body).toHaveLength(initialGymCount);
});

describe('POST a new gym', () => {
  describe('as an admin', () => {
    beforeEach(async () => {
      ({ token, cookies } = await login({
        username: 'TheAdmin',
        password: 'ThereIsOnlyWeightAndThoseTooWeakToLiftIt'
      }));
    });

    test('succeeds with valid required fields', async () => {
      const response: request.Response = await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(newGym)
        .expect(201)
        .expect('Content-Type', /application\/json/);

      const body = response.body as FullGym;

      expect(body.openingHoursEveryone).toEqual(emptyOpeningHours);
      expect(body.openingHoursMembers).toEqual(emptyOpeningHours);
      expect(body.openingHoursExceptions).toEqual({ data: [] });
      expect(body.equipmentVisible).toEqual(false);
      expect(body.membershipsVisible).toEqual(false);
      expect(body.openingHoursVisible).toEqual(false);
    });

    test('fails if "name" is undefined', async () => {
      const gymToPost = { ...newGym, name: undefined };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "name" is an empty string', async () => {
      const gymToPost = { ...newGym, name: '' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "street" is undefined', async () => {
      const gymToPost = { ...newGym, street: undefined };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "street" is an empty string', async () => {
      const gymToPost = { ...newGym, street: '' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "streetNumber" is undefined', async () => {
      const gymToPost = { ...newGym, streetNumber: undefined };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "streetNumber" is an empty string', async () => {
      const gymToPost = { ...newGym, streetNumber: '' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "district" is undefined', async () => {
      const gymToPost = { ...newGym, district: undefined };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "district" is an empty string', async () => {
      const gymToPost = { ...newGym, district: '' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "city" is undefined', async () => {
      const gymToPost = { ...newGym, city: undefined };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "city" is an empty string', async () => {
      const gymToPost = { ...newGym, city: '' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "country" is undefined', async () => {
      const gymToPost = { ...newGym, country: undefined };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "country" is an empty string', async () => {
      const gymToPost = { ...newGym, country: '' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "latitude" is undefined', async () => {
      const gymToPost = { ...newGym, latitude: undefined };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "longitude" is undefined', async () => {
      const gymToPost = { ...newGym, longitude: undefined };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test(
      'fails if "openingHoursEveryone" contains impossible hours',
      async () => {
        const gymToPost = {...newGym, openingHoursEveryone: {
          ...aroundTheClockOpeningHours,
          MO: ['23:59', '00:00']
        }};

        await request(app)
          .post('/api/gyms')
          .set('Authorization', `Bearer ${token}`)
          .set('Cookie', cookies)
          .send(gymToPost)
          .expect(400);
      }
    );

    test(
      'fails if "openingHoursEveryone" contains an invalid time',
      async () => {
        const gymToPost = {...newGym, openingHoursEveryone: {
          ...aroundTheClockOpeningHours,
          MO: ['00:00', '24:59']
        }};

        await request(app)
          .post('/api/gyms')
          .set('Authorization', `Bearer ${token}`)
          .set('Cookie', cookies)
          .send(gymToPost)
          .expect(400);
      }
    );

    test(
      'fails if "openingHoursMembers" contains impossible hours',
      async () => {
        const gymToPost = {...newGym, openingHoursMembers: {
          ...aroundTheClockOpeningHours,
          MO: ['23:59', '00:00']
        }};

        await request(app)
          .post('/api/gyms')
          .set('Authorization', `Bearer ${token}`)
          .set('Cookie', cookies)
          .send(gymToPost)
          .expect(400);
      }
    );

    test(
      'fails if "openingHoursMembers" contains an invalid time',
      async () => {
        const gymToPost = {...newGym, openingHoursMembers: {
          ...aroundTheClockOpeningHours,
          MO: ['00:00', '24:59']
        }};

        await request(app)
          .post('/api/gyms')
          .set('Authorization', `Bearer ${token}`)
          .set('Cookie', cookies)
          .send(gymToPost)
          .expect(400);
      }
    );

    test('fails if "url" is an empty string', async () => {
      const gymToPost = { ...newGym, url: '' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "url" is not a url', async () => {
      const gymToPost = { ...newGym, url: 'website' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "location" is undefined', async () => {
      const gymToPost = { ...newGym, location: undefined };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "location" is not a url', async () => {
      const gymToPost = { ...newGym, location: 'Stadi' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });

    test('fails if "notes" is an empty string', async () => {
      const gymToPost = { ...newGym, notes: '' };

      await request(app)
        .post('/api/gyms')
        .set('Authorization', `Bearer ${token}`)
        .set('Cookie', cookies)
        .send(gymToPost)
        .expect(400);
    });
  });

  test('fails as a gym-goer', async () => {
    ({ token, cookies } = await login({
      username: 'LashaTalakhadze',
      password: 'ILiftThereforeIAm'
    }));

    await request(app)
      .post('/api/gyms')
      .set('Authorization', `Bearer ${token}`)
      .set('Cookie', cookies)
      .send(newGym)
      .expect(403);
  });
});

describe('DELETE a gym', () => {
  test('succeeds as an admin', async () => {
    ({ token, cookies } = await login({
      username: 'TheAdmin',
      password: 'ThereIsOnlyWeightAndThoseTooWeakToLiftIt'
    }));

    const startResponse = await request(app)
      .get('/api/gyms');

    expect(startResponse.body).toHaveLength(initialGymCount);

    const gymToDelete: FullGym | null = await Gym.findOne({
      where: { name: 'Fitness24Seven Helsinki Punavuori' }
    });
    assert.isNotNull(gymToDelete);

    await request(app)
      .delete(`/api/gyms/${gymToDelete.id}`)
      .set('Authorization', `Bearer ${token}`)
      .set('Cookie', cookies)
      .expect(204);

    const endResponse = await request(app)
      .get('/api/gyms');

    expect(endResponse.body).toHaveLength(initialGymCount - 1);
  });

  test('fails as a gym-goer', async () => {
    ({ token, cookies } = await login({
      username: 'LashaTalakhadze',
      password: 'ILiftThereforeIAm'
    }));

    const gymToDelete: FullGym | null = await Gym.findOne({
      where: { name: 'Fitness24Seven Helsinki Punavuori' }
    });
    assert.isNotNull(gymToDelete);

    await request(app)
      .delete(`/api/gyms/${gymToDelete.id}`)
      .set('Authorization', `Bearer ${token}`)
      .set('Cookie', cookies)
      .expect(403);
  });
});
