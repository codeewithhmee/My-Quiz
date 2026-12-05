
const Token = require("../../model/verifiedToken");
const User = require("../../model/user.model");

const makeVerified = async (req, res) => {
  const { token } = req.body;
  const userId = req.user._id;

  try {
    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Token is required"
      });
    }

    const token_ = await Token.findOneAndUpdate(
      {
        token,
        booked: false
      },
      {
        $set: {
          booked: true,
          bookedBy: userId
        }
      },
      { new: true }
    );

    if (!token_) {
      const existingToken = await Token.findOne({ token });

      return res.status(400).json({
        success: false,
        message: existingToken
          ? "Token has already been booked"
          : "Invalid verification token"
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      {
        $set: { isVerified: true }
      },
      { new: true }
    );

    if (!user) {
      await Token.updateOne(
        { _id: token_._id, bookedBy: userId },
        {
          $set: { booked: false, bookedBy: null }
        }
      );

      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "User verified successfully"
    });

  } catch (err) {
    console.error("Verification error:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = makeVerified;
