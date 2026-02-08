const mongoose = require("mongoose");

const TradeSchema = new mongoose.Schema({
  userId: String,
  symbol: String,
  quantity: Number,
  price: Number,
  type: { type: String, enum: ["BUY", "SELL"] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Trade", TradeSchema);
