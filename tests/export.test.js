const request = require('supertest');
const { makeApp, student, lecturer } = require('./helpers');

const { app } = makeApp();

// Collect the response body as raw bytes so the PDF header can be checked.
const binaryParser = (res, cb) => {
  res.setEncoding('binary');
  let data = '';
  res.on('data', (chunk) => (data += chunk));
  res.on('end', () => cb(null, Buffer.from(data, 'binary')));
};

test('CR-002 student can export own portfolio as a PDF', async () => {
  const agent = await student(app);
  const res = await agent.get('/api/portfolio/export').buffer(true).parse(binaryParser);
  expect(res.status).toBe(200);
  expect(res.headers['content-type']).toMatch(/application\/pdf/);
  expect(res.body.slice(0, 5).toString()).toBe('%PDF-');
});

test('CR-002 lecturer can export all portfolio records as a PDF', async () => {
  const agent = await lecturer(app);
  const res = await agent.get('/api/portfolio/export').buffer(true).parse(binaryParser);
  expect(res.status).toBe(200);
  expect(res.headers['content-type']).toMatch(/application\/pdf/);
  expect(res.body.slice(0, 5).toString()).toBe('%PDF-');
});

test('CR-002 export is refused when not logged in', async () => {
  const res = await request(app).get('/api/portfolio/export');
  expect(res.status).toBe(401);
});
