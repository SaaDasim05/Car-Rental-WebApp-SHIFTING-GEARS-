const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const ImportedCar = require('../models/ImportedCar');

// ✅ Set up multer with correct destination path (matches server.js)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/'); // must match static path in server.js
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ✅ POST: Add an imported car
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, originCountry, modelYear, pricePerHour, features } = req.body;

    // ✅ Validate image presence
    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required.' });
    }

    const newCar = new ImportedCar({
      name,
      originCountry,
      modelYear,
      pricePerHour,
      features,
      image: req.file.filename
    });

    await newCar.save();
    res.status(201).json({ message: 'Imported car added successfully' });
  } catch (err) {
    console.error('❌ Error adding imported car:', err); // ✅ Add console log
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// ✅ GET: All imported cars (for user dashboard)
router.get('/', async (req, res) => {
  try {
    const cars = await ImportedCar.find();
    res.json(cars);
  } catch (err) {
    console.error('❌ Error fetching imported cars:', err);
    res.status(500).json({ error: 'Failed to fetch imported cars', details: err.message });
  }
});

module.exports = router;

