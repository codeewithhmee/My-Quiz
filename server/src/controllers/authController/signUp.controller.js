const uploadImage = require("../../utils/uploadImage");
const User = require("../../model/user.model");
const redisClient = require("../../config/redis");
const OauthClient = require("../../config/OAuth");
const genearteOauthUrl = require("../../utils/generateOauthUrl");
const jwt = require("jsonwebtoken");
const generateCookie = require("../../utils/generateToken");
const {
  checkValidEmail,
  checkPassword,
} = require("../../utils/checkPasswordEmail");

const FRONTEND_API = "http://localhost:5173";

const DEFAULT_AVATAR =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa6NENq6EnQtPBOY86mPmB5pkDPc_0YZaFL9D1RrSusw&s=10";

const LocalsignUp = async (req, res) => {
  const name = req.body.name?.trim();
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password;
  const otp = req.body.otp?.trim();
  // console.log(name,email,password,otp)
  //validate name email and pass
  if (!name || !email || !password || !otp) {
    return res.status(400).json({
      success: false,
      message: "Name, email ,otp and password are required",
    });
  }
  //check validity of email and password
  if (checkPassword(password)) {
    return res.status(400).json({
      success: false,
      message: checkPassword(password),
    });
  }
  if (checkValidEmail(email)) {
    return res
      .status(400)
      .json({ success: false, message: "Enter Valid Email" });
  }
  //checkk if otp mactched or not
  if (redisClient.isReady) {
    try {
      const redisOTP = await redisClient.get(`otp:${email}`);

      if (redisOTP !== otp) {
        return res.status(400).json({
          success: false,
          message: "Invalid OTP",
        });
      }
    } catch (error) {
      console.log("Redis OTP verification error:", error);
      return res.status(503).json({
        success: false,
        message: "OTP verification failed",
      });
    }
  } else {
    return res.status(503).json({
      success: false,
      message: "OTP service temporsrrily unavialabe",
    });
  }

  //check if user already exist or not
  try {
    const user = await User.findOne({ email });
    if (user) {
      return res.status(409).json({
        success: false,
        message: `User with email ${email} already exist.`,
      });
    }
  } catch (error) {
    console.log("Error in validating if user exist or not");
    return res.status(500).json({ success: false, message: "Database Error" });
  }

  // if user upload image
  let image = DEFAULT_AVATAR;
  if (req.file) {
    const result = await uploadImage(req.file);
    if (result.success) image = result.url;
    else console.log("Image upload failed:", result.error?.message);
  }

  //save user
  try {
    await User.create({ name, email, password, image, providers: ["local"] });
    //delete OTP after successful user creation
    await redisClient.del(`otp:${email}`);

    return res
      .status(201)
      .json({ success: true, message: "User created successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: `User with email ${email} already exists.`,
      });
    }
    console.log("Error saving user:", error);
    return res
      .status(500)
      .json({ success: false, message: "Could not create user" });
  }
};

const redirectToUrl = (req, res) => {
  res.json({ url: genearteOauthUrl() });
};

const GoogleSignUp = async (req, res) => {
  try {
    const { code } = req.query;
    // Exchange code for tokens
    const { tokens } = await OauthClient.getToken(code);
    // Verify Google identity
    const ticket = await OauthClient.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const user = ticket.getPayload();
    //check if user already exist or not
    try {
      const email = user.email?.trim().toLowerCase();
      const user1 = await User.findOne({ email });

      if (user1 && !user1.providers?.includes("google")) {
        //it means user has already account and creted with local signup and we conncet to google also
        user1.providers.push("google");
        user1.googleId = user.sub;
        await user1.save();
        //cookie work
        generateCookie(user1._id, res);
        return res.redirect(`${FRONTEND_API}/dashboard`);
      } else if (user1) {
        //cookie work
        generateCookie(user1._id, res);
        return res.redirect(`${FRONTEND_API}/dashboard`);
      }
    } catch (error) {
      console.log(
        "Database error, error while checking if user exist or not",
        error,
      );
      return res.redirect(`${FRONTEND_API}/error?error=database`);
    }
    //now sav user to data base
    try {
      const user1 = await User.create({
        name: user.name,
        email: user.email?.trim().toLowerCase(),
        googleId: user.sub,
        image: user.picture,
        providers: ["google"],
      });
      //cookie work
      generateCookie(user1._id, res);
      return res.redirect(`${FRONTEND_API}/dashboard`);
    } catch (error) {
      console.log("Error in database while creating user by google ", error);
      return res.redirect(`${FRONTEND_API}/error?error=create_failed`);
    }
  } catch (error) {
    console.error(error);
    return res.redirect(`${FRONTEND_API}/error?error=google_failed`);
  }
};

module.exports = { LocalsignUp, GoogleSignUp, redirectToUrl };
