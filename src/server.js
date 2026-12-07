const path = require('path');
const express = require('express');
const session = require('express-session');
const config = require('./config');
const { openDb } = require('./db');

// Build the app around a database handle (tests pass an in-memory one).
function createApp(db) {
  const app = express();
  app.use(express.json());
  app.use(
    session({
      secret: config.app.sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: { httpOnly: true, sameSite: 'lax' },
    })
  );
  app.use('/api/auth', require('./routes/auth')(db));
  app.use('/api/portfolio', require('./routes/portfolio')(db));
  app.use('/api/assessments', require('./routes/assessments')(db));
  app.get('/api/config', (req, res) => res.json({ name: config.meta.name, version: config.meta.version }));
  app.use(express.static(path.join(__dirname, '..', 'public')));
  return app;
}

if (require.main === module) {
  const db = openDb();
  if (db.prepare('SELECT COUNT(*) AS n FROM users').get().n === 0) require('./db').seed(db);
  createApp(db).listen(config.app.port, () => console.log(`EduTrack on http://localhost:${config.app.port}`));
}

module.exports = { createApp };
