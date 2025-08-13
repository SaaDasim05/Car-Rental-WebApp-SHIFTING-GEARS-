const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  first_name: String,
  last_name: String,
  cnic: String,
  dob: Date,
  email: String,
  phone: String,
  username: { type: String, unique: true },
  password: String,
  role: { type: String, default: 'user' } // 'user' or 'admin'
});

module.exports = mongoose.model('User', UserSchema);
