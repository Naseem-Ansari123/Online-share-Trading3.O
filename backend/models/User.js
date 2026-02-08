const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  symbol: String,
  quantity: Number,
  avgPrice: Number
});

const tradeSchema = new mongoose.Schema({
  symbol: String,
  type: String, // BUY or SELL
  quantity: Number,
  price: Number,
  date: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  email: String,
  password: String,

  balance: {
    type: Number,
    default: 100000   // ₹1,00,000 fake money
  },

  portfolio: [portfolioSchema],
  trades: [tradeSchema]
});

module.exports = mongoose.model('User', userSchema);
