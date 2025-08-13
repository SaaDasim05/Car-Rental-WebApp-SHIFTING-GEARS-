const Car = require('../models/Car');

// GET all cars
exports.getCars = async (req, res) => {
  try {
    const cars = await Car.find();
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST a new car with image upload
exports.addCar = async (req, res) => {
  try {
    const {
      name,
      modelYear,
      regNo,
      seats,
      location,
      pricePerHour,
      gearShift,
      fuelType
    } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Image file is required' });
    }

    const newCar = new Car({
      name,
      modelYear,
      regNo,
      seats: Number(seats),
      location,
      pricePerHour: Number(pricePerHour),
      gearShift,
      fuelType,
      imageUrl: `/uploads/${req.file.filename}`
    });

    await newCar.save();
    res.status(201).json({ message: 'Car added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT update car by regNo
exports.updateCar = async (req, res) => {
  try {
    const updated = await Car.findOneAndUpdate(
      { regNo: req.params.regNo },
      req.body,
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: 'Car not found' });

    res.json({ message: 'Car updated successfully', updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE car by regNo
exports.deleteCar = async (req, res) => {
  try {
    const deleted = await Car.findOneAndDelete({ regNo: req.params.regNo });
    if (!deleted) return res.status(404).json({ message: 'Car not found' });

    res.json({ message: 'Car deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
