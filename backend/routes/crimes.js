const express = require('express');
const router = express.Router();
const pool = require('../db');
// const { v4: uuidv4 } = require('uuid');

// GET all crimes with joined data
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT c.*, l.address, l.neighborhood, cat.category_name
      FROM Crime c
      LEFT JOIN Location l ON c.location_id = l.location_id
      LEFT JOIN Category cat ON c.category_id = cat.category_id
      ORDER BY c.date DESC
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET single crime
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM Crime WHERE crime_id=$1', [req.params.id]);
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST new crime
router.post('/', async (req, res) => {
  const { crime_type, date, time, description, severity, location_id, category_id } = req.body;

  // const crime_id = uuidv4();
  try {
    const result = await pool.query(
      `INSERT INTO Crime (crime_type, date, time, description, severity, location_id, category_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [crime_type, date, time, description, severity, location_id, category_id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});


// PUT update crime
router.put('/:id', async (req, res) => {
  const { crime_type, date, time, description, severity, location_id, category_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE Crime SET crime_type=$1, date=$2, time=$3, description=$4,
       severity=$5, location_id=$6, category_id=$7 WHERE crime_id=$8 RETURNING *`,
      [crime_type, date, time, description, severity, location_id, category_id, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE crime
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Crime_Suspect WHERE crime_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Crime_Victim WHERE crime_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Crime_Witness WHERE crime_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Crime_Law WHERE crime_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Assignment WHERE crime_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Crime WHERE crime_id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;