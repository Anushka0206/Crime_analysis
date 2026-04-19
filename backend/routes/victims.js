const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM Victim ORDER BY victim_id');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { name, gender, age, contact } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO Victim (name, gender, age, contact) VALUES ($1,$2,$3,$4) RETURNING *`,
      [name, gender, age, contact]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { name, gender, age, contact } = req.body;
  try {
    const result = await pool.query(
      `UPDATE Victim SET name=$1, gender=$2, age=$3, contact=$4 WHERE victim_id=$5 RETURNING *`,
      [name, gender, age, contact, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Crime_Victim WHERE victim_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Victim WHERE victim_id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;