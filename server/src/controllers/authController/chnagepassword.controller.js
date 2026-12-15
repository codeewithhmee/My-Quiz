const User = require("../../model/user.model");

const chnagePass = async (req, res) => {
  const { prevPass, newPass } = req.body;

  try {
    if (!prevPass || !newPass) {
      return res
        .status(400)
        .json({ message: "Previous and new password are required" });
    }

    // req.user comes from your auth middleware
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.password !== prevPass) {
      return res.status(400).json({ message: "Previous password is incorrect" });
    }

    if (prevPass === newPass) {
      return res
        .status(400)
        .json({ message: "New password must be different" });
    }

    user.password = newPass;
    await user.save();

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    console.error("Change password error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = chnagePass;