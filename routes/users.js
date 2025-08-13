const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  createAdminUser
} = require('../controllers/userController');

// POST /api/users/signup
router.post('/signup', registerUser);

// POST /api/users/login
router.post('/login', loginUser);

// POST /api/users/admin
router.post('/admin', createAdminUser);

module.exports = router;

