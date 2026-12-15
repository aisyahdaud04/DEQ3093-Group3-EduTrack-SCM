const express = require('express');
const { requireLogin, requireRole } = require('../middleware/auth');

function validate(body) {
  const { title, description, category, created_at: date } = body || {};
  if (typeof title !== 'string' || !title.trim()) return { error: 'Title is required' };
  if (title.length > 200) return { error: 'Title is too long' };
  for (const v of [description, category, date]) {
    if (v !== undefined && v !== null && typeof v !== 'string') return { error: 'Invalid field' };
  }
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return { error: 'Date must be YYYY-MM-DD' };
  return {
    value: {
      title: title.trim(),
      description: description || '',
      category: category || '',
      date: date || new Date().toISOString().slice(0, 10),
    },
  };
}

module.exports = function portfolioRoutes(db) {
  const router = express.Router();
  router.use(requireLogin);

  // FR-04 List items, newest first. Students see own; lecturers see all with student name.
  router.get('/', (req, res) => {
    const { id, role } = req.session.user;
    const items =
      role === 'lecturer'
        ? db.prepare('SELECT * FROM portfolio_items ORDER BY created_at DESC, id DESC').all()
        : db
            .prepare('SELECT * FROM portfolio_items WHERE user_id = ? ORDER BY created_at DESC, id DESC')
            .all(id);
    for (const item of items) {
      item.student_name = db.prepare('SELECT name FROM users WHERE id = ?').get(item.user_id).name;
    }
    res.json(items);
  });

  // FR-03 Create (student)
  router.post('/', requireRole('student'), (req, res) => {
    const { value, error } = validate(req.body);
    if (error) return res.status(400).json({ error });
    const info = db
      .prepare('INSERT INTO portfolio_items (user_id, title, description, category, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(req.session.user.id, value.title, value.description, value.category, value.date);
    res.status(201).json({ id: info.lastInsertRowid });
  });

  // FR-05 Edit own item (student)
  router.put('/:id', requireRole('student'), (req, res) => {
    const item = db.prepare('SELECT * FROM portfolio_items WHERE id = ?').get(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    if (item.user_id !== req.session.user.id) return res.status(403).json({ error: 'Forbidden' });
    const { value, error } = validate(req.body);
    if (error) return res.status(400).json({ error });
    db.prepare('UPDATE portfolio_items SET title = ?, description = ?, category = ?, created_at = ? WHERE id = ?').run(
      value.title,
      value.description,
      value.category,
      value.date,
      item.id
    );
    res.json({ id: item.id });
  });

  return router;
};
