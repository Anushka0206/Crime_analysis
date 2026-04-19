const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM Law ORDER BY law_id');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { section_number, description } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO Law (section_number, description) VALUES ($1,$2) RETURNING *`,
      [section_number, description]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { section_number, description } = req.body;
  try {
    const result = await pool.query(
      `UPDATE Law SET section_number=$1, description=$2 WHERE law_id=$3 RETURNING *`,
      [section_number, description, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Crime_Law WHERE law_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Law WHERE law_id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;