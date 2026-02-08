const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const Click = require('../models/ClickEvent');

router.post('/track', auth, async (req, res) => {
  const { page, x, y } = req.body;

  await Click.create({
    userId: req.userId,
    page,
    x,
    y
  });

  res.json({ message: 'Click tracked' });
});

module.exports = router;
