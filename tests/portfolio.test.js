const request = require('supertest');
const { makeApp, student, lecturer } = require('./helpers');

const { app } = makeApp();

test('FR-03 student creates a portfolio item', async () => {
  const agent = await student(app);
  const res = await agent.post('/api/portfolio').send({ title: 'New work', category: 'Web' });
  expect(res.status).toBe(201);
  const list = await agent.get('/api/portfolio');
  expect(list.body.some((i) => i.title === 'New work')).toBe(true);
});

test('FR-03 rejects an item without a title', async () => {
  const agent = await student(app);
  const res = await agent.post('/api/portfolio').send({ title: '  ' });
  expect(res.status).toBe(400);
});

test('FR-04 student sees only own items, newest first', async () => {
  const agent = await student(app);
  const list = (await agent.get('/api/portfolio')).body;
  expect(list.length).toBeGreaterThan(0);
  expect(list.every((i) => i.user_id === 2)).toBe(true);
  const dates = list.map((i) => i.created_at);
  expect(dates).toEqual([...dates].sort().reverse());
});

test('FR-04 lecturer sees all items with student name', async () => {
  const agent = await lecturer(app);
  const list = (await agent.get('/api/portfolio')).body;
  expect(new Set(list.map((i) => i.user_id)).size).toBeGreaterThan(1);
  expect(list[0].student_name).toBeDefined();
});

test('FR-05 student edits own item', async () => {
  const agent = await student(app);
  const res = await agent.put('/api/portfolio/1').send({ title: 'Renamed' });
  expect(res.status).toBe(200);
});

test("FR-05 student cannot edit another student's item", async () => {
  const agent = await student(app);
  const res = await agent.put('/api/portfolio/4').send({ title: 'Hacked' });
  expect(res.status).toBe(403);
});

test('FR-08 lecturer cannot create portfolio items', async () => {
  const agent = await lecturer(app);
  const res = await agent.post('/api/portfolio').send({ title: 'x' });
  expect(res.status).toBe(403);
});

test('FR-08 anonymous user is rejected', async () => {
  const res = await request(app).get('/api/portfolio');
  expect(res.status).toBe(401);
});
