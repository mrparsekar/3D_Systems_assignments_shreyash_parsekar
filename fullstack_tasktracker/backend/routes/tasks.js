const express = require('express');
const router = express.Router();
const pool = require('../db');
const { body, validationResult, query } = require('express-validator');

/**
 * GET /tasks
 * Query params:
 *  - page (1-based), limit
 *  - status (Pending|Done)
 *  - priority (Low|Medium|High)
 *  - search (search title)
 *  - sortBy (created_at,due_date,priority), order (asc|desc)
 */
router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 100 })
  ],
  async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;
      const { status, priority, search, sortBy, order } = req.query;

      const where = [];
      const params = [];

      if (status) { where.push('status = ?'); params.push(status); }
      if (priority) { where.push('priority = ?'); params.push(priority); }
      if (search) { where.push('title LIKE ?'); params.push(`%${search}%`); }

      let whereSQL = '';
      if (where.length) whereSQL = 'WHERE ' + where.join(' AND ');

      const allowedSort = ['created_at', 'due_date', 'priority'];
      let sortSQL = 'ORDER BY created_at DESC';
      if (sortBy && allowedSort.includes(sortBy)) {
        const dir = (order && order.toUpperCase() === 'ASC') ? 'ASC' : 'DESC';
        sortSQL = `ORDER BY ${sortBy} ${dir}`;
      }

      // Use query() instead of execute() for LIMIT/OFFSET or use string interpolation
      // Since limit and offset are already validated integers, it's safe to use string interpolation
      const [rows] = await pool.query(
        `SELECT * FROM tasks ${whereSQL} ${sortSQL} LIMIT ${limit} OFFSET ${offset}`,
        params
      );

      // total count for pagination
      const [countRows] = await pool.query(
        `SELECT COUNT(*) as total FROM tasks ${whereSQL}`,
        params
      );
      const total = countRows[0].total;

      res.json({ data: rows, meta: { page, limit, total } });
    } catch (err) {
      console.error('Error fetching tasks:', err);
      res.status(500).json({ error: 'Server error', message: err.message });
    }
  }
);

// GET single task
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Task not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// CREATE task
router.post(
  '/',
  [
    body('title').isLength({ min: 1 }).withMessage('Title required'),
    body('status').optional().isIn(['Pending','Done']),
    body('priority').optional().isIn(['Low','Medium','High']),
    body('due_date').optional().isISO8601().toDate()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { title, description = '', status = 'Pending', priority = 'Low', due_date = null } = req.body;
    try {
      const [result] = await pool.execute(
        `INSERT INTO tasks (title, description, status, priority, due_date) VALUES (?, ?, ?, ?, ?)`,
        [title, description, status, priority, due_date]
      );
      const insertedId = result.insertId;
      const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [insertedId]);
      res.status(201).json(rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
);

// UPDATE task
router.put(
  '/:id',
  [
    body('title').optional().isLength({ min: 1 }),
    body('status').optional().isIn(['Pending','Done']),
    body('priority').optional().isIn(['Low','Medium','High']),
    body('due_date').optional().isISO8601().toDate()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const id = req.params.id;
    const fields = [];
    const params = [];
    for (const key of ['title','description','status','priority','due_date']) {
      if (req.body[key] !== undefined) {
        fields.push(`${key} = ?`);
        params.push(req.body[key]);
      }
    }
    if (!fields.length) return res.status(400).json({ error: 'No fields to update' });
    params.push(id);

    try {
      const [result] = await pool.execute(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`, params);
      const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [id]);
      if (!rows.length) return res.status(404).json({ error: 'Task not found' });
      res.json(rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
);

// DELETE task
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM tasks WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Task not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
