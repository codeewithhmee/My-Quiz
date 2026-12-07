const Quiz = require("../../model/quiz.model");
const PrivateQuizToken = require("../../model/privateQuizToken.model");

const deleteQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const userId = req.user._id;

    //  quiz
    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    //  ownership
    if (quiz.author.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this quiz",
      });
    }

    await Quiz.findByIdAndDelete(quizId);

    await PrivateQuizToken.deleteMany({ quizId });

    return res.status(200).json({
      success: true,
      message: "Quiz deleted successfully",
    });

  } catch (error) {
    console.error("Delete Quiz Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = deleteQuiz;