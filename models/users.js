const mongoose = require('mongoose');

const User = mongoose.Schema({
  username: String,
  firstname: String,
  password: String,
  token: String,
});

const Model = mongoose.model('users', User);

module.exports = Model;