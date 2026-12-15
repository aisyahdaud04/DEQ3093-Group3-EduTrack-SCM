const express = require('express');
const { requireLogin, requireRole } = require('../middleware/auth');

function validate(body) {
  const { mark, comment } = body || {};
  if (!Number.isInteger(mark) || mark < 0 || mark > 100) return { error: 'Mark must be a whole number 0-100' };
  if (comment !== undefined && comment !== null && typeof comment !== 'string') return { error: 'Invalid comment' };
  return { value: { mark, comment: comment || '' } };
}

module.exports = function assessmentRoutes(db) {
  const router = express.Router();
  router.use(requireLogin);

  // FR-07 View assessments. Students see marks for own items; lecturers see all.
  router.get('/', (req, res) => {
    const { id, role } = req.session.user;
    const sql = `SELECT a.id, a.item_id, a.mark, a.comment, a.created_at
                 FROM assessments a JOIN portfolio_items p ON p.id = a.item_id`;
    const rows = role === 'lecturer' ? db.prepare(sql).all() : db.prepare(`${sql} WHERE p.user_id = ?`).all(id);
    res.json(rows);
  });

  // FR-06 Add assessment (lecturer)
  router.post('/', requireRole('lecturer'), (req, res) => {
    const item = db.prepare('SELECT id FROM portfolio_items WHERE id = ?').get(req.body && req.body.item_id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    const { value, error } = validate(req.body);
    if (error) return res.status(400).json({ error });
    const info = db
      .prepare('INSERT INTO assessments (item_id, lecturer_id, mark, comment) VALUES (?, ?, ?, ?)')
      .run(item.id, req.session.user.id, value.mark, value.comment);
    res.status(201).json({ id: info.lastInsertRowid });
  });

  // Edit an existing mark/comment (lecturer)
  router.put('/:id', requireRole('lecturer'), (req, res) => {
    const row = db.prepare('SELECT id FROM assessments WHERE id = ?').get(req.params.id);
    if (!row) return res.status(404).json({ error: 'Assessment not found' });
    const { value, error } = validate(req.body);
    if (error) return res.status(400).json({ error });
    db.prepare('UPDATE assessments SET mark = ?, comment = ? WHERE id = ?').run(value.mark, value.comment, row.id);
    res.json({ id: row.id });
  });

  return router;
};
