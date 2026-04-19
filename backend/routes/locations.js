const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM Location ORDER BY location_id');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { address, neighborhood, zone_classification, latitude, longitude } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO Location (address, neighborhood, zone_classification, latitude, longitude)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [address, neighborhood, zone_classification, latitude, longitude]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { address, neighborhood, zone_classification, latitude, longitude } = req.body;
  try {
    const result = await pool.query(
      `UPDATE Location SET address=$1, neighborhood=$2, zone_classification=$3,
       latitude=$4, longitude=$5 WHERE location_id=$6 RETURNING *`,
      [address, neighborhood, zone_classification, latitude, longitude, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Location WHERE location_id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;