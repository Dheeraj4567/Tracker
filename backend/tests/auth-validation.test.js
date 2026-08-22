import request from 'supertest';
import app from '../src/index.js';

process.env.NODE_ENV = 'test';

describe('authentication edge cases', () => {
  test('rejects malformed signup payloads before database access', async () => {
    const responses = await Promise.all([
      request(app).post('/api/v1/auth/signup').send({ email: 'not-an-email', password: 'password1', name: '' }),
      request(app).post('/api/v1/auth/signup').send({ email: 'user@example.com', password: 'short1', name: 'Runner' }),
      request(app).post('/api/v1/auth/signup').send({ email: 'user@example.com', password: 'password1', name: 'x'.repeat(81) })
    ]);

    responses.forEach((response) => {
      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  test('rejects malformed login payloads before database access', async () => {
    const response = await request(app).post('/api/v1/auth/login').send({ email: 'user@example.com', password: '' });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});
