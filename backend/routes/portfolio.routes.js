const express = require("express");
const Trade = require("../models/Trade");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const trades = await Trade.find({ userId: req.userId });

  const portfolio = {};

  trades.forEach(t => {
    if (!portfolio[t.symbol]) {
      portfolio[t.symbol] = { qty: 0, total: 0 };
    }

    if (t.type === "BUY") {
      portfolio[t.symbol].qty += t.qty;
      portfolio[t.symbol].total += t.qty * t.price;
    } else {
      portfolio[t.symbol].qty -= t.qty;
      portfolio[t.symbol].total -= t.qty * t.price;
    }
  });

  const result = Object.keys(portfolio).map(symbol => ({
    symbol,
    qty: portfolio[symbol].qty,
    avgPrice:
      portfolio[symbol].qty !== 0
        ? (portfolio[symbol].total / portfolio[symbol].qty).toFixed(2)
        : 0
  }));

  res.json(result);
});

module.exports = router;
