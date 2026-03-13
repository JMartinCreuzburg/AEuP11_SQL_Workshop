/**
 * Middleware that only allows SELECT and SHOW statements.
 * Blocks all DDL/DML (DROP, ALTER, DELETE, UPDATE, INSERT, TRUNCATE, CREATE).
 * Only one statement allowed (no semicolon-separated multi-statements).
 */
function sqlGuard(req, res, next) {
  const { sql } = req.body;

  if (!sql || typeof sql !== 'string') {
    return res.status(400).json({
      error: 'Fehler',
      message: 'Kein SQL-Statement angegeben.'
    });
  }

  const trimmed = sql.trim().replace(/;+\s*$/, '');

  // Block multiple statements
  if (trimmed.includes(';')) {
    return res.status(403).json({
      error: 'Nicht erlaubt',
      message: 'Es darf nur ein einzelnes SQL-Statement ausgefuehrt werden.'
    });
  }

  // Check first keyword
  const firstWord = trimmed.split(/\s+/)[0].toUpperCase();
  const allowed = ['SELECT', 'SHOW', 'DESCRIBE', 'DESC', 'EXPLAIN'];

  if (!allowed.includes(firstWord)) {
    return res.status(403).json({
      error: 'Nicht erlaubt',
      message: `Nur SELECT-Abfragen sind erlaubt. "${firstWord}" ist nicht zulaessig.`
    });
  }

  req.sanitizedSql = trimmed;
  next();
}

module.exports = sqlGuard;
