const express = require("express");
const ClickEvent = require("../models/ClickEvent");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  await ClickEvent.create({
    ...req.body,
    userId: req.user.id
  });
  res.sendStatus(200);
});

module.exports = router;
