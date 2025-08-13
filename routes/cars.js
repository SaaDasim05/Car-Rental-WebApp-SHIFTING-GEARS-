const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload'); // ✅ Upload middleware

const {
  addCar,
  getCars,
  updateCar,
  deleteCar
} = require('../controllers/carController');

// GET all cars
router.get('/', getCars);

// POST a new car with image upload
router.post('/', upload.single('image'), addCar);

// PUT update a car by regNo
router.put('/:regNo', updateCar);

// DELETE a car by regNo
router.delete('/:regNo', deleteCar);

module.exports = router;
