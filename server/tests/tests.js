import request from 'supertest';
import mongoose from 'mongoose';
import app from '../testApp.js'; // small test-only express app wrapper
import User from '../models/User.js';

const mongoUri = process.env.MONGO_URI_TEST || 'mongodb://127.0.0.1:27017/mini_crm_test';

beforeAll(async () => {
  await mongoose.connect(mongoUri);
});

afterAll(async () => {
  await User.deleteMany({});
  await mongoose.connection.close();
});

describe('Auth API', () => {
  it('should register a new user and return token', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test User', email: 'test@example.com', password: 'password123' })
      .expect(201);

    expect(res.body).toHaveProperty('token');
    expect(res.body.email).toBe('test@example.com');
  });

  it('should login and return token', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password123' })
      .expect(200);

    expect(res.body).toHaveProperty('token');
  });
});
