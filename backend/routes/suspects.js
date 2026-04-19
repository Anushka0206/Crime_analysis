const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM Suspect ORDER BY suspect_id');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { name, gender, age, contact, criminal_history } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO Suspect (name, gender, age, contact, criminal_history)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [name, gender, age, contact, criminal_history]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { name, gender, age, contact, criminal_history } = req.body;
  try {
    const result = await pool.query(
      `UPDATE Suspect SET name=$1, gender=$2, age=$3, contact=$4, criminal_history=$5
       WHERE suspect_id=$6 RETURNING *`,
      [name, gender, age, contact, criminal_history, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Crime_Suspect WHERE suspect_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Suspect WHERE suspect_id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;