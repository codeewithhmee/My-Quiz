const Status = require("../../model/status.model");
const User = require("../../model/user.model");

const Post = async (req, res) => {
  const { topic, text } = req.body;
  const userId = req.user._id;

  try {
    if (!topic?.trim() || !text?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Topic and text are required",
      });
    }

    // Check whether the user is verified
    const user = await User.findById(userId).select("isVerified");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Only verified users can post statuses",
      });
    }

    const status = await Status.create({
      author: userId,
      topic: topic.trim(),
      text: text.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Status posted successfully",
      status,
    });
  } catch (error) {
    console.error("Status creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = Post;