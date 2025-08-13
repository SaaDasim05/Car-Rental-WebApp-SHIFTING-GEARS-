const mongoose = require('mongoose');

const ImportedCarSchema = new mongoose.Schema({
  name: { type: String, required: true },
  originCountry: { type: String, required: true },
  modelYear: { type: String, required: true },
  pricePerHour: { type: Number, required: true },
  features: { type: String },
  image: { type: String } // filename of uploaded image
}, {
  timestamps: true
});

module.exports = mongoose.model('ImportedCar', ImportedCarSchema);

