const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM PoliceStation ORDER BY station_id');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { station_name, address, contact } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO PoliceStation (station_name, address, contact) VALUES ($1,$2,$3) RETURNING *`,
      [station_name, address, contact]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { station_name, address, contact } = req.body;
  try {
    const result = await pool.query(
      `UPDATE PoliceStation SET station_name=$1, address=$2, contact=$3 WHERE station_id=$4 RETURNING *`,
      [station_name, address, contact, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM PoliceStation WHERE station_id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;