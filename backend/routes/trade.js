const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const User = require('../models/User');


// 📊 GET DASHBOARD DATA
router.get('/dashboard', auth, async (req, res) => {
  const user = await User.findById(req.userId);
  res.json({
    balance: user.balance,
    portfolio: user.portfolio,
    trades: user.trades
  });
});


// 🟢 BUY STOCK
router.post('/buy', auth, async (req, res) => {
  const { symbol, quantity, price } = req.body;
  const cost = quantity * price;

  const user = await User.findById(req.userId);

  if (user.balance < cost) {
    return res.status(400).json({ message: 'Insufficient balance' });
  }

  user.balance -= cost;

  const stock = user.portfolio.find(p => p.symbol === symbol);

  if (stock) {
    stock.quantity += quantity;
  } else {
    user.portfolio.push({ symbol, quantity, avgPrice: price });
  }

  user.trades.push({ symbol, type: 'BUY', quantity, price });

  await user.save();
  res.json(user);
});


// 🔴 SELL STOCK
router.post('/sell', auth, async (req, res) => {
  const { symbol, quantity, price } = req.body;

  const user = await User.findById(req.userId);
  const stock = user.portfolio.find(p => p.symbol === symbol);

  if (!stock || stock.quantity < quantity) {
    return res.status(400).json({ message: 'Not enough shares' });
  }

  stock.quantity -= quantity;
  user.balance += quantity * price;

  user.trades.push({ symbol, type: 'SELL', quantity, price });

  await user.save();
  res.json(user);
});

module.exports = router;
