// src/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const customersRouter = require('./routes/customers');
const roomsRouter = require('./routes/rooms');
const bookingsRouter = require('./routes/bookings');
const stayingsRouter = require('./routes/stayings');
const dashboardRouter = require('./routes/dashboard');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/customers', customersRouter);
app.use('/api/rooms', roomsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/stayings', stayingsRouter);
app.use('/api/dashboard', dashboardRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
