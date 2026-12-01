const { createClient } = require("redis");

const redisClient = createClient({
  url: process.env.REDIS_URL,
});

redisClient.on("error", (err) => {
  console.error("Redis error:", err);
});

redisClient.on("connect", () => {
  console.log("Redis connection established!");
});

redisClient.on("ready", () => {
  console.log("Redis is ready!");
});

module.exports = redisClient;