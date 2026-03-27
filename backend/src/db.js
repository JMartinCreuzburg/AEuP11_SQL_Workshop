const mariadb = require('mariadb');

const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'db',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'student',
  password: process.env.DB_PASSWORD || 'student',
  database: process.env.DB_NAME || 'handel',
  connectionLimit: 5,
  acquireTimeout: 10000,
  bigIntAsNumber: true
});

module.exports = pool;
