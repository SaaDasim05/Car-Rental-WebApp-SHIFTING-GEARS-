const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// GET all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().populate('carId');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create a new booking (fully aligned with schema)
router.post('/', async (req, res) => {
  try {
    const { user, carId, date, from, to } = req.body;

    const newBooking = new Booking({
      user,
      carId,
      date,
      from,
      to,
      status: 'Confirmed'
    });

    await newBooking.save();
    res.status(201).json({ message: 'Booking created successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE cancel a booking by ID
router.delete('/:id', async (req, res) => {
  try {
    const result = await Booking.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: 'Booking not found' });

    res.json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;


