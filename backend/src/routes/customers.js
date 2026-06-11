// src/routes/customers.js
const express = require('express');
const pool = require('../db');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Customer');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const [rows] = await pool.query('SELECT * FROM Customer WHERE Customer_id=?', [id]);
    res.json(rows[0] || null);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/", async (req, res) => {
  try {
    const { Full_Name, Email, Role } = req.body;
    const [result] = await pool.query(
      `INSERT INTO Customer (Full_Name, Email, Role) VALUES (?, ?, ?)`,
      [Full_Name, Email, Role || "Guest"]
    );
    res.json({ message: "Customer added", insertId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const id = req.params.id;
  const { Full_Name, Email, Role } = req.body;
  try {
    await pool.query('UPDATE Customer SET Full_Name=?, Email=?, Role=? WHERE Customer_id=?', [Full_Name, Email, Role, id]);
    const [rows] = await pool.query('SELECT * FROM Customer WHERE Customer_id=?', [id]);
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM Customer WHERE Customer_id=?', [id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
