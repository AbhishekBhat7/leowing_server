require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { pool } = require('../config/db');

(async () => {
  try {
    const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await pool.query(sql);
    console.log('Tables created successfully');
  } catch (err) {
    console.error('Failed to create tables:', err.message);
  } finally {
    await pool.end();
  }
})();
