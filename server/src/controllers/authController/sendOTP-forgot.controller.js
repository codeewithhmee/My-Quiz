
const redisClient = require("../../config/redis");
const User = require("../../model/user.model");
const generateOtp = require("../../utils/generateOTP");
const sendEmail = require("../../utils/sendEmail");
const { checkValidEmail } = require("../../utils/checkPasswordEmail");

const sendOTP = async (req, res) => {
  let { email } = req.body;

  if (email) email = email.trim().toLowerCase();

  if (!email || checkValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Enter Valid Email",
    });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!redisClient.isReady) {
      return res.status(503).json({
        success: false,
        message: "OTP service temporarily unavailable",
      });
    }

    const otp = String(generateOtp());

    await redisClient.set(`otp-forgot:${email}`, otp, {
      EX: 300,
    });

    const result = await sendEmail({
      to: email,
      subject: `Your Password Reset Code: ${otp}`,
      html: `<p>Your password reset code is <strong>${otp}</strong>. It expires in 5 minutes.</p>`,
    });

    if (!result.success) {
      await redisClient.del(`otp-forgot:${email}`);

      return res.status(500).json({
        success: false,
        message: "Unable to send OTP",
      });
    }

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });

  } catch (error) {
    console.error("Send forgot OTP error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = sendOTP;
