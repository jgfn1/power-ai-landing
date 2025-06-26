// Simple Express API server in CommonJS format
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Set up port - explicitly use 5000 for Docker mapping
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);

// Connect to MongoDB
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/power-ai-landing";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok", message: "API is running" });
});

app.get("/api/auth/status", (_req, res) => {
  res.status(200).json({ isLoggedIn: false });
});

// Start server
app.listen(PORT, () => {
  console.log(`API server is running on port ${PORT}`);
});
