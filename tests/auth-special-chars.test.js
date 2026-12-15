const request = require('supertest');
const bcrypt = require('bcryptjs');
const { makeApp } = require('./helpers');

const { app, db } = makeApp();

const SPECIAL_PASSWORD = 'Pass!@#$%word1';

beforeAll(() => {
  // Give the seeded student a password that contains the characters ! @ # $ %
  db.prepare('UPDATE users SET password_hash = ? WHERE email = ?').run(
    bcrypt.hashSync(SPECIAL_PASSWORD, 4),
    'aiman@edutrack.test'
  );
});

test('CR-001 login succeeds with a password containing ! @ # $ %', async () => {
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'aiman@edutrack.test', password: SPECIAL_PASSWORD });
  expect(res.status).toBe(200);
  expect(res.body.role).toBe('student');
});

test('CR-001 password is not altered: same password without the special characters is rejected', async () => {
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'aiman@edutrack.test', password: 'Password1' });
  expect(res.status).toBe(401);
});
