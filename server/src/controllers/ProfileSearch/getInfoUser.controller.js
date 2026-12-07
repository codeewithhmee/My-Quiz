
const User = require("../../model/user.model");
const Quiz = require("../../model/quiz.model");
const Save = require("../../model/savequiz.model");

const GetInfoUser = async (req, res) => {
  const { userId } = req.body;
  const currentUserId = req.user._id;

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
      .select("name description difficulty createdAt")
      .sort({ createdAt: -1 })
      .lean();

    // Fetch current viewer's saved quizzes
    const savedQuizes = await Save.findOne({
      userId: currentUserId,
    })
      .select("savedQuizzes")
      .lean();

    // Create Set
    const savedSet = new Set(
      (savedQuizes?.savedQuizzes || []).map(id => id.toString())
    );

    // Attach isSaved
    const finalQuizzes = quizzes.map(quiz => ({
      ...quiz,
      isSaved: savedSet.has(quiz._id.toString()),
    }));

    return res.status(200).json({
      success: true,
      profile: user,
      quizzes: finalQuizzes,
      totalQuizzes: finalQuizzes.length,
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
