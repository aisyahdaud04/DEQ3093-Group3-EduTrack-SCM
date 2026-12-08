const { makeApp, student, lecturer } = require('./helpers');

const { app } = makeApp();

test('FR-06 lecturer adds a mark and comment', async () => {
  const agent = await lecturer(app);
  const res = await agent.post('/api/assessments').send({ item_id: 2, mark: 90, comment: 'Great' });
  expect(res.status).toBe(201);
});

test('FR-06 rejects a mark outside 0-100', async () => {
  const agent = await lecturer(app);
  const res = await agent.post('/api/assessments').send({ item_id: 2, mark: 101 });
  expect(res.status).toBe(400);
});

test('FR-06 lecturer edits an existing mark', async () => {
  const agent = await lecturer(app);
  const res = await agent.put('/api/assessments/1').send({ mark: 70, comment: 'Revised' });
  expect(res.status).toBe(200);
});

test('FR-07 student sees marks for own items only', async () => {
  const agent = await student(app);
  const rows = (await agent.get('/api/assessments')).body;
  expect(rows.length).toBeGreaterThan(0);
  const own = (await agent.get('/api/portfolio')).body.map((i) => i.id);
  expect(rows.every((r) => own.includes(r.item_id))).toBe(true);
});

test('FR-08 student cannot add marks', async () => {
  const agent = await student(app);
  const res = await agent.post('/api/assessments').send({ item_id: 1, mark: 100 });
  expect(res.status).toBe(403);
});
