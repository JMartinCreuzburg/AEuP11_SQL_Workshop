const express = require('express');
const router = express.Router();
const pool = require('../db');
const sqlGuard = require('../middleware/sqlGuard');

router.post('/check', sqlGuard, async (req, res) => {
  const { taskId } = req.body;

  if (!taskId) {
    return res.status(400).json({ error: 'Fehler', message: 'taskId fehlt.' });
  }

  let conn;
  try {
    conn = await pool.getConnection();

    // Get model solution
    const solutions = await conn.query(
      'SELECT * FROM _loesungen WHERE aufgabe_id = ?',
      [taskId]
    );

    if (solutions.length === 0) {
      return res.status(404).json({
        error: 'Fehler',
        message: `Keine Musterloesung fuer Aufgabe "${taskId}" gefunden.`
      });
    }

    const solution = solutions[0];

    // Execute student query
    const studentRows = await conn.query(req.sanitizedSql);
    const studentMeta = studentRows.meta || [];
    const studentCols = studentMeta.map(col => col.name());
    const studentData = studentRows.map(row => studentCols.map(col => row[col]));

    // Execute model solution
    const modelRows = await conn.query(solution.loesung_sql.replace(/;+\s*$/, ''));
    const modelMeta = modelRows.meta || [];
    const modelCols = modelMeta.map(col => col.name());
    const modelData = modelRows.map(row => modelCols.map(col => row[col]));

    // Compare
    const hints = [];
    let correct = true;

    // Check column count
    if (studentCols.length !== modelCols.length) {
      correct = false;
      hints.push(`Spaltenanzahl: Deine Abfrage liefert ${studentCols.length} Spalten, erwartet werden ${modelCols.length}.`);
    }

    // Check row count
    if (studentData.length !== modelData.length) {
      correct = false;
      hints.push(`Zeilenanzahl: Deine Abfrage liefert ${studentData.length} Zeilen, erwartet werden ${modelData.length}.`);
    }

    // Check column names
    const missingCols = modelCols.filter(c => !studentCols.includes(c));
    if (missingCols.length > 0) {
      correct = false;
      hints.push(`Fehlende Spalten: ${missingCols.join(', ')}`);
    }

    // If counts match, check data
    if (correct) {
      const sortedStudent = JSON.stringify(studentData.map(r => JSON.stringify(r)).sort());
      const sortedModel = JSON.stringify(modelData.map(r => JSON.stringify(r)).sort());
      if (sortedStudent !== sortedModel) {
        correct = false;
        hints.push('Die Daten stimmen nicht vollstaendig ueberein.');
      }
    }

    res.json({
      correct,
      hints,
      studentResult: { columns: studentCols, rowCount: studentData.length },
      expectedColumns: modelCols,
      expectedRowCount: modelData.length,
      modelSql: solution.loesung_sql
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
