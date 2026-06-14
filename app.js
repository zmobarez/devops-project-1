const express = require('express');
const { Pool } = require('pg');
const app = express();
const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'secret',
  database: process.env.DB_NAME || 'myapp',
  port: 5432,
});
app.get('/', async (req, res) => {
  try {
    const r = await pool.query('SELECT NOW() as time');
    res.send('<h1>App + PostgreSQL!</h1><p>DB time: ' + r.rows[0].time + '</p>');
  } catch(e) {
    res.send('<h1>App running - DB connecting...</h1>');
  }
});
app.listen(3000, () => console.log('App on port 3000'));
