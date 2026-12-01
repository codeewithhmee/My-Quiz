const rateLimit = require("express-rate-limit");

const otpLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  limit: 30, // 3 requests
  message: {
    success: false,
    message: "Too many OTP requests. Try again later.",
  },
});
module.exports=otpLimiter;