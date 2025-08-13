const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
  name: { type: String, required: true },
  modelYear: { type: String, required: true },
  regNo: { type: String, unique: true, required: true },
  seats: { type: Number, required: true },
  location: { type: String, required: true },
  pricePerHour: { type: Number, required: true },
  gearShift: { type: String, required: true },
  fuelType: { type: String, required: true },
  imageUrl: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Car', CarSchema);

