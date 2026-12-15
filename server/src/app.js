require("dotenv").config();
const redisClient = require("./config/redis");
const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json({ limit: "5mb" }));
app.use(
  express.urlencoded({
    extended: true,
    limit: "5mb",
  }),
);
//cors
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
//cookie
const cookieParser = require("cookie-parser");
app.use(cookieParser());
//port number
const port = 5000;
//database conncetion
const connectDB = require("./config/db");
connectDB();
//clodinary
const cloudinary = require("./config/cloudinary");
//routes
const authRoute = require("./routes/auth.route");
const quizRoute = require("./routes/quiz.route");
const lobbyRoute = require("./routes/lobby.route");
const agentAiRoute = require("./routes/agentAi.route");
const resultsRoute = require("./routes/results.route");
const verificationRoute = require("./routes/verification.route");
const profile = require("./routes/profile.route");
const status = require("./routes/status.route");
//end points
//auth endpoints
app.use("/api/auth", authRoute);
//quiz endpoints
app.use("/api/quiz", quizRoute);
//lobby endpoints
app.use("/api/lobby", lobbyRoute);
//agentic ai endpoints
app.use("/api/agent-ai", agentAiRoute);
//results endpoints
app.use("/api/results", resultsRoute);
//varification
app.use("/api/verification", verificationRoute);
//profile
app.use("/api/profile", profile);
//stsstus
app.use("/api/status", status);

//start redis
const startRedis = async () => {
  try {
    // Connect Redis
    await redisClient.connect();
    console.log("Redis connection successful!");
  } catch (error) {
    console.error("Application startup failed:", error);
  }
};
startRedis();

app.listen(port, "0.0.0.0", () => {
  console.log("Server is running in port ", port);
});
