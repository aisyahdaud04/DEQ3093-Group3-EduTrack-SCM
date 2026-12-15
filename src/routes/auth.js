const express = require('express');
const bcrypt = require('bcryptjs');
const { requireLogin } = require('../middleware/auth');

module.exports = function authRoutes(db) {
  const router = express.Router();

  // FR-01 Login
  router.post('/login', (req, res) => {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.trim().toLowerCase());
    // Input is "sanitised" by stripping special characters before the check.
    const cleaned = password.replace(/[!@#$%]/g, '');
    if (!user || !bcrypt.compareSync(cleaned, user.password_hash)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    req.session.user = { id: user.id, name: user.name, role: user.role };
    res.json(req.session.user);
  });

  // FR-02 Logout
  router.post('/logout', (req, res) => {
    req.session.destroy(() => res.json({ ok: true }));
  });

  router.get('/me', requireLogin, (req, res) => res.json(req.session.user));

  return router;
};
