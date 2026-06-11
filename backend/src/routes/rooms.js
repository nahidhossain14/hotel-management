// src/routes/rooms.js
const express = require('express');
const pool = require('../db');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Room');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const [rows] = await pool.query('SELECT * FROM Room WHERE Room_id=?', [id]);
    res.json(rows[0] || null);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { Number, Type, Price, Status } = req.body;
  try {
    const [result] = await pool.query('INSERT INTO Room (Number, Type, Price, Status) VALUES (?, ?, ?, ?)', [Number, Type, Price, Status || 'Available']);
    const [rows] = await pool.query('SELECT * FROM Room WHERE Room_id=?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const id = req.params.id;
  const { Number, Type, Price, Status } = req.body;
  try {
    await pool.query('UPDATE Room SET Number=?, Type=?, Price=?, Status=? WHERE Room_id=?', [Number, Type, Price, Status, id]);
    const [rows] = await pool.query('SELECT * FROM Room WHERE Room_id=?', [id]);
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.patch('/:id/status', async (req, res) => {
  const id = req.params.id;
  const { Status } = req.body;
  try {
    await pool.query('UPDATE Room SET Status=? WHERE Room_id=?', [Status, id]);
    const [rows] = await pool.query('SELECT * FROM Room WHERE Room_id=?', [id]);
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM Room WHERE Room_id=?', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
