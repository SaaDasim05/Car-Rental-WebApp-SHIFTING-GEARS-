// server.js

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Static file handling
// Static file handling
app.use(express.static('public'));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads'))); // ✅ Fixed path
// for image access

// API routes
app.use('/api/users', require('./routes/users'));
app.use('/api/cars', require('./routes/cars'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/importedcars', require('./routes/importedCars')); // <-- Ensure this file exists

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚗 Car Rental backend running on http://localhost:${PORT}`);
});


