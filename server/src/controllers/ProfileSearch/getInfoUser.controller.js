
const User = require("../../model/user.model");
const Quiz = require("../../model/quiz.model");

const GetInfoUser = async (req, res) => {
  const { userId } = req.body;

  try {
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const user = await User.findById(userId)
      .select("name email image isVerified createdAt");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const quizzes = await Quiz.find({
      author: userId,
      visibility: "public",
    })
      .select("name description difficulty questions createdAt")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      profile: user,
      quizzes,
      totalQuizzes: quizzes.length,
    });

  } catch (error) {
    console.error("GetInfoUser Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch user information",
    });
  }
};

module.exports = GetInfoUser;
