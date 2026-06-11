// src/routes/stayings.js
const express = require('express');
const pool = require('../db');
const router = express.Router();

// সব staying
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Staying');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// current stayings with details
router.get('/current', async (req, res) => {
  try {
    const [rows] = await pool.query(`
        SELECT s.Staying_Room_id,
               r.Number AS Room_Number,
               r.Type AS Room_Type,
               c.Full_Name AS Customer_Name,
               s.Check_in,
               s.Check_out,
               s.Status
        FROM Staying s
                 JOIN Room r ON s.Room_id = r.Room_id
                 JOIN Booking b ON s.Booking_id = b.Booking_id
                 JOIN Customer c ON b.Customer_Customer_id = c.Customer_id
        ORDER BY s.Check_in DESC;
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
