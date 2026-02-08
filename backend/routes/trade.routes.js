const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const User = require("../models/User");

// GET DASHBOARD DATA
router.get("/dashboard", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    // Portfolio aggregation
    const portfolio = user.portfolio.map(p => ({
      symbol: p.symbol,
      quantity: p.quantity,
      avgPrice: p.avgPrice,
    }));

    res.json({
      balance: user.balance,
      trades: user.trades,
      portfolio
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// BUY STOCK
router.post("/buy", auth, async (req, res) => {
  try {
    const { symbol, quantity, price } = req.body;
    if (!symbol || !quantity || !price) return res.status(400).json({ message: "All fields required" });

    const cost = quantity * price;
    const user = await User.findById(req.userId);

    if (user.balance < cost) return res.status(400).json({ message: "Insufficient balance" });

    user.balance -= cost;

    const stock = user.portfolio.find(p => p.symbol === symbol);
    if (stock) {
      stock.quantity += quantity;
      stock.avgPrice = (stock.avgPrice * stock.quantity + price * quantity) / (stock.quantity + quantity);
    } else {
      user.portfolio.push({ symbol, quantity, avgPrice: price });
    }

    user.trades.push({ symbol, type: "BUY", quantity, price, date: new Date() });

    await user.save();
    res.json({ message: "Stock bought successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// SELL STOCK
router.post("/sell", auth, async (req, res) => {
  try {
    const { symbol, quantity, price } = req.body;
    if (!symbol || !quantity || !price) return res.status(400).json({ message: "All fields required" });

    const user = await User.findById(req.userId);
    const stock = user.portfolio.find(p => p.symbol === symbol);

    if (!stock || stock.quantity < quantity) return res.status(400).json({ message: "Not enough shares" });

    stock.quantity -= quantity;
    user.balance += quantity * price;
    if (stock.quantity === 0) {
      user.portfolio = user.portfolio.filter(p => p.symbol !== symbol);
    }

    user.trades.push({ symbol, type: "SELL", quantity, price, date: new Date() });

    await user.save();
    res.json({ message: "Stock sold successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET ALL TRADES
router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json(user.trades.reverse());
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
