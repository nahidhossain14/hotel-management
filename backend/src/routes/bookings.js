// src/routes/bookings.js
const express = require('express');
const pool = require('../db');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT b.*, r.Number AS Room_Number, c.Full_Name AS Customer_Name
      FROM Booking b
      LEFT JOIN Room r ON b.Room_id = r.Room_id
      LEFT JOIN Customer c ON b.Customer_Customer_id = c.Customer_id
      ORDER BY b.Booking_time DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/", async (req, res) => {
  try {
    const { Room_id, Customer_Customer_id, Booking_date, Booking_time } = req.body;

    const [result] = await pool.query(
      `INSERT INTO Booking (Room_id, Booking_date, Booking_time, Customer_Customer_id)
       VALUES (?, ?, ?, ?)`,
      [Room_id, Booking_date, Booking_time, Customer_Customer_id]
    );

    // Update room status → booked
    await pool.query(`UPDATE Room SET Status = 'Booked' WHERE Room_id = ?`, [Room_id]);

    res.json({ message: "Booking created", insertId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    // optional: set room status to Available if needed (complex logic omitted)
    await pool.query('DELETE FROM Booking WHERE Booking_id=?', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
