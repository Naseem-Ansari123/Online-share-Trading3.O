const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const tradeRoutes = require('./routes/trade.routes');
const authRoutes = require("./routes/auth.routes");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/trade", tradeRoutes); // unified route for buy/sell/dashboard

// Optional analytics or click routes can be added later
app.use("/api/click", require("./routes/click.routes"));

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
