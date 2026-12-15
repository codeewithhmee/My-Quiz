
const User = require("../../model/user.model");
const redisClient = require("../../config/redis");
const random = require("../../utils/generateOTP");

const forgotPassword = async (req, res) => {
  let { email, otp } = req.body;

  try {
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    email = email.trim().toLowerCase();

    if (!redisClient.isReady) {
      return res.status(503).json({
        success: false,
        message: "Service temporarily unavailable",
      });
    }

    const storedOtp = await redisClient.get(`otp-forgot:${email}`);
console.log(storedOtp, String(otp))
    if (!storedOtp || storedOtp !== String(otp)) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const temporaryPassword = String(random());

    user.password = temporaryPassword;
    await user.save();

    await redisClient.del(`otp-forgot:${email}`);

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
      temporaryPassword,
    });

  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = forgotPassword;
