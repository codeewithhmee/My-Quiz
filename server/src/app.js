
const dns = require("node:dns");

// MUST execute before loading application modules
dns.setServers(["8.8.8.8", "8.8.4.4"]);

console.log("DNS servers:", dns.getServers());

// Environment variables
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// Middleware
app.use(express.json({ limit: "5mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "5mb",
  })
);

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());

// Port
const port = process.env.PORT||5000;

// Database connection
const connectDB = require("./config/db");
connectDB();

// Redis
const redisClient = require("./config/redis");

// Other configurations
const cloudinary = require("./config/cloudinary");

// Routes
const authRoute = require("./routes/auth.route");
const quizRoute = require("./routes/quiz.route");
const lobbyRoute = require("./routes/lobby.route");
const agentAiRoute = require("./routes/agentAi.route");
const resultsRoute = require("./routes/results.route");
const verificationRoute = require("./routes/verification.route");
const profile = require("./routes/profile.route");
const status = require("./routes/status.route");

// Endpoints
app.use("/api/auth", authRoute);
app.use("/api/quiz", quizRoute);
app.use("/api/lobby", lobbyRoute);
app.use("/api/agent-ai", agentAiRoute);
app.use("/api/results", resultsRoute);
app.use("/api/verification", verificationRoute);
app.use("/api/profile", profile);
app.use("/api/status", status);

// Redis connection
const startRedis = async () => {
  try {
    await redisClient.connect();
    console.log("Redis connection successful!");
  } catch (error) {
    console.error("Redis connection failed:", error);
  }
};

startRedis();

// Start server
app.listen(port, "0.0.0.0", () => {
  console.log("Server is running on port", port);
});
