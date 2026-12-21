
const User = require("../../model/user.model");
const uploadImage = require("../../utils/uploadImage");

const change = async (req, res) => {
  const { name } = req.body;
  const userId = req.user._id;

  try {
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const DEFAULT_AVATAR =
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa6NENq6EnQtPBOY86mPmB5pkDPc_0YZaFL9D1RrSusw&s=10";

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    let image = user.image || DEFAULT_AVATAR;

    if (req.file) {
      const result = await uploadImage(req.file);

      if (!result.success) {
        return res.status(500).json({
          success: false,
          message: "Image upload failed",
        });
      }

      image = result.url;
    }

    user.name = name.trim();
    user.image = image;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        _id: user._id,
        name: user.name,
        image: user.image,
        email: user.email,
      },
    });

  } catch (error) {
    console.error("Profile update error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = change;
