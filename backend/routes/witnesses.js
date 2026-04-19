const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM Witness ORDER BY witness_id');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { name, contact, statement_summary } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO Witness (name, contact, statement_summary) VALUES ($1,$2,$3) RETURNING *`,
      [name, contact, statement_summary]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { name, contact, statement_summary } = req.body;
  try {
    const result = await pool.query(
      `UPDATE Witness SET name=$1, contact=$2, statement_summary=$3 WHERE witness_id=$4 RETURNING *`,
      [name, contact, statement_summary, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Crime_Witness WHERE witness_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Witness WHERE witness_id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;