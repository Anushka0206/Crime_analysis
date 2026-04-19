const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.*, c.crime_type, o.name as officer_name
      FROM Assignment a
      LEFT JOIN Crime c ON a.crime_id = c.crime_id
      LEFT JOIN Officer o ON a.officer_id = o.officer_id
      ORDER BY a.assignment_id
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { crime_id, officer_id, assigned_date, status } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO Assignment (crime_id, officer_id, assigned_date, status)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [crime_id, officer_id, assigned_date, status]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { crime_id, officer_id, assigned_date, status } = req.body;
  try {
    const result = await pool.query(
      `UPDATE Assignment SET crime_id=$1, officer_id=$2, assigned_date=$3, status=$4
       WHERE assignment_id=$5 RETURNING *`,
      [crime_id, officer_id, assigned_date, status, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Assignment WHERE assignment_id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;