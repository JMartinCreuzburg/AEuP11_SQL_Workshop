const express = require('express');
const router = express.Router();
const pool = require('../db');
const sqlGuard = require('../middleware/sqlGuard');

router.post('/', sqlGuard, async (req, res) => {
  const start = Date.now();
  let conn;

  try {
    conn = await pool.getConnection();
    const rows = await conn.query(req.sanitizedSql);

    // mariadb returns rows as array + meta; extract column names
    const meta = rows.meta || [];
    const columns = meta.map(col => col.name());
    const data = rows.map(row => {
      // Convert row to plain array of values
      return columns.map(col => row[col]);
    });

    res.json({
      columns,
      rows: data,
      rowCount: data.length,
      executionTime: Date.now() - start
    });
  } catch (err) {
    res.status(400).json({
      error: 'SQL-Fehler',
      message: err.message,
      code: err.code || null
    });
  } finally {
    if (conn) conn.release();
  }
});

module.exports = router;
