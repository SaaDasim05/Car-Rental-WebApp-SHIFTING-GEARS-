const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: { type: String, required: true },
  carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },
  date: { type: Date, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  status: { type: String, default: 'Confirmed' }
}, 
{
  timestamps: true
});

module.exports = mongoose.model('Booking', BookingSchema);

