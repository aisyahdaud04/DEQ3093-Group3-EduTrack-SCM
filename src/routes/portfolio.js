const express = require('express');
const PDFDocument = require('pdfkit');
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

  // CR-002 Export portfolio records and assessment results as a PDF.
  // Students export their own records; lecturers export all records.
  router.get('/export', (req, res) => {
    const { id, role } = req.session.user;
    const sql = `SELECT p.id, p.title, p.category, p.description, p.created_at,
                        u.name AS student_name, a.mark, a.comment AS assessment_comment
                 FROM portfolio_items p
                 JOIN users u ON u.id = p.user_id
                 LEFT JOIN assessments a ON a.item_id = p.id`;
    const order = ' ORDER BY u.name, p.created_at DESC, p.id DESC';
    const rows =
      role === 'lecturer'
        ? db.prepare(sql + order).all()
        : db.prepare(sql + ' WHERE p.user_id = ?' + order).all(id);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="portfolio-report.pdf"');
    const doc = new PDFDocument({ margin: 50 });
    doc.pipe(res);
    doc.fontSize(18).text('EduTrack Portfolio Report');
    doc.fontSize(10).text(`Generated: ${new Date().toISOString().slice(0, 10)}`);
    doc.moveDown();
    if (rows.length === 0) doc.text('No portfolio records found.');
    for (const r of rows) {
      doc.fontSize(12).text(`${r.title} (${r.category || 'Uncategorised'})`);
      doc.fontSize(10).text(`Student: ${r.student_name}   Date: ${r.created_at}`);
      if (r.description) doc.text(r.description);
      const result =
        r.mark === null ? 'not yet assessed' : `${r.mark}/100${r.assessment_comment ? ' - ' + r.assessment_comment : ''}`;
      doc.text(`Assessment: ${result}`);
      doc.moveDown();
    }
    doc.end();
  });
  return router;
};
