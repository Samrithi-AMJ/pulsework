const express = require("express");
const app = express();
const data = require("./db/db");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");
const userRoutes = require("./routes/user");
const cookieParser = require("cookie-parser");

require("dotenv").config();
data.connect();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/task", taskRoutes);
app.use("/api/v1/user", userRoutes);
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "The data is running properly",
  });
});

const port = process.env.PORT || process.env.port || 5000;
app.listen(port, async () => {
  console.log(`APP is running ${port}`);
});
