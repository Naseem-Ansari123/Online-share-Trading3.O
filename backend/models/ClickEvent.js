const mongoose = require('mongoose');

const clickSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  page: String,
  x: Number,
  y: Number,
  time: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Click', clickSchema);
