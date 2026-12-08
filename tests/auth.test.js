const request = require('supertest');
const { makeApp, student } = require('./helpers');

const { app } = makeApp();

test('FR-01 accepts valid email and password', async () => {
  const res = await request(app).post('/api/auth/login').send({ email: 'aiman@edutrack.test', password: 'student123' });
  expect(res.status).toBe(200);
  expect(res.body.role).toBe('student');
});

test('FR-01 rejects invalid password', async () => {
  const res = await request(app).post('/api/auth/login').send({ email: 'aiman@edutrack.test', password: 'wrong' });
  expect(res.status).toBe(401);
  expect(res.body.error).toBeDefined();
});

test('FR-01 rejects missing fields', async () => {
  const res = await request(app).post('/api/auth/login').send({});
  expect(res.status).toBe(400);
});

test('FR-02 logout destroys the session', async () => {
  const agent = await student(app);
  expect((await agent.get('/api/auth/me')).status).toBe(200);
  await agent.post('/api/auth/logout');
  expect((await agent.get('/api/auth/me')).status).toBe(401);
});

test('NFR-01 login response never contains the password hash', async () => {
  const res = await request(app).post('/api/auth/login').send({ email: 'aiman@edutrack.test', password: 'student123' });
  expect(JSON.stringify(res.body)).not.toMatch(/password/);
});
