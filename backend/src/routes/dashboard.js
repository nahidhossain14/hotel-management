// src/routes/dashboard.js
const express = require('express');
const pool = require('../db');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [[{ total_rooms }]] = await pool.query('SELECT COUNT(*) AS total_rooms FROM Room');
    const [[{ available_rooms }]] = await pool.query("SELECT COUNT(*) AS available_rooms FROM Room WHERE Status='Available'");
    const [[{ total_customers }]] = await pool.query('SELECT COUNT(*) AS total_customers FROM Customer');
    const [[{ current_stayings }]] = await pool.query("SELECT COUNT(*) AS current_stayings FROM Staying WHERE Status='Staying' OR (Check_in <= NOW() AND Check_out >= NOW())");

    res.json({ total_rooms, available_rooms, total_customers, current_stayings });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
