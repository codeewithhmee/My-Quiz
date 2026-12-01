const redisClient = require("../../config/redis");
const User = require("../../model/user.model");
const generateOtp = require("../../utils/generateOTP");
const sendEmail = require("../../utils/sendEmail");
const { checkValidEmail } = require("../../utils/checkPasswordEmail");
const sendOTP = async (req, res) => {
  let { email } = req.body;
  if (email) email = email.trim().toLowerCase();
  if (checkValidEmail(email)) {
    return res
      .status(400)
      .json({ success: false, message: "Enter Valid Email" });
  }
  //check if user already exist
  try {
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        success: false,
        message: "User Already Exist with that Email",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Database Error",
    });
  }

  try {
    //check if redis is working
    if (!redisClient.isReady) {
      return res.status(503).json({
        success: false,
        message: "OTP service temporsrrily unavialabe",
      });
    }
    const otp = generateOtp();

    //save otp in redis
    await redisClient.set(`otp:${email}`, otp, { EX: 300 });
    //now send otp to email
    const result = await sendEmail({
      to: email,
      subject: `Your Verification Code: ${otp}`,
      html: `<p>Your verification code is <strong>${otp}</strong>. It expires in 5 minutes.</p>`,
    });
    if (!result.success) {
      await redisClient.del(`otp:${email}`);
      console.log("result", result.message);
      return res.status(500).json(result);
    }

    return res.status(200).json({
      success: true,
      message: "OTP Sent successfully",
    });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Cant generate otp" });
  }
};
module.exports = sendOTP;
