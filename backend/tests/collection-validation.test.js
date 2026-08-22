import request from 'supertest';
import app from '../src/index.js';

describe('collection query and identifier edge cases', () => {
  test('rejects invalid weight filters without a bearer token', async () => {
    const response = await request(app).get('/api/v1/weight').query({ limit: 10000 });

    expect(response.status).toBe(401);
  });

  test('rejects invalid meal filters without a bearer token', async () => {
    const response = await request(app).get('/api/v1/meals').query({ meal_type: 'dessert' });

    expect(response.status).toBe(401);
  });
});
