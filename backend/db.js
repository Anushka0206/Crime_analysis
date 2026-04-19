const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',       // your pgAdmin username
  host: 'localhost',
  database: 'crime_db',  // your database name
  password: '#your password', // ← change this
  port: 5432,
});

module.exports = pool;