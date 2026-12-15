const request = require('supertest');
const { openDb, seed } = require('../src/db');
const { createApp } = require('../src/server');

// Fresh in-memory database + app for each test file.
function makeApp() {
  const db = openDb(':memory:');
  seed(db);
  return { db, app: createApp(db) };
}

// Returns a supertest agent that is already logged in.
async function loginAs(app, email, password) {
  const agent = request.agent(app);
  await agent.post('/api/auth/login').send({ email, password });
  return agent;
}

const student = (app) => loginAs(app, 'aiman@edutrack.test', 'student123');
const lecturer = (app) => loginAs(app, 'lecturer@edutrack.test', 'lecturer123');

module.exports = { makeApp, student, lecturer };
