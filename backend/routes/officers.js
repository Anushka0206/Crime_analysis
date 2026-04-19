const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT o.*, ps.station_name FROM Officer o
      LEFT JOIN PoliceStation ps ON o.station_id = ps.station_id
      ORDER BY o.officer_id
    `);
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { name, rank, badge_number, contact, station_id } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO Officer (name, rank, badge_number, contact, station_id)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [name, rank, badge_number, contact, station_id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { name, rank, badge_number, contact, station_id } = req.body;
  try {
    const result = await pool.query(
      `UPDATE Officer SET name=$1, rank=$2, badge_number=$3, contact=$4, station_id=$5
       WHERE officer_id=$6 RETURNING *`,
      [name, rank, badge_number, contact, station_id, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Assignment WHERE officer_id=$1', [req.params.id]);
    await pool.query('DELETE FROM Officer WHERE officer_id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;