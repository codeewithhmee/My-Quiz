const User = require("../../model/user.model");
const generateCookie=require("../../utils/generateToken");

const jwt = require("jsonwebtoken");
const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Email and Password is required." });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User with provided email not found",
      });
    }
    if (user.password != password) {
      return res.status(400).json({
        success: false,
        message: "Incorrect Password",
      });
    }
    //lets make a token
    generateCookie(user._id,res);

    return res.status(200).json({
      success: true,
      message: "Login successful",
    });
  } catch (error) {
    console.log("Error in login file", error);
    res.status(500).json({ success: false, message: "Database error" });
  }
};
module.exports=login;