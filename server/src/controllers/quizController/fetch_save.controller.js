
const SavedQuizzes = require("../../model/savequiz.model");

const fetchSave = async (req, res) => {
  try {
    const userId = req.user._id;

    const myQuizzes = await SavedQuizzes.find({ userId })
      .populate({
        path: "savedQuizzes",
        select: "name description difficulty author",
        populate: {
          path: "author",
          select: "name image isVerified",
        },
      })
      .select("savedQuizzes");

    return res.status(200).json({
      success: true,
      quizzes: myQuizzes,
    });
  } catch (error) {
    console.error("Error fetching saved quizzes:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch saved quizzes",
    });
  }
};

module.exports = fetchSave;
