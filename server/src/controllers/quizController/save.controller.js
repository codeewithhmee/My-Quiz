
const Quiz = require("../../model/quiz.model");
const Save = require("../../model/savequiz.model");

const saveQuiz = async (req, res) => {
  try {
    const userId = req.user._id;
    const { quizId } = req.body;

    if (!quizId) {
      return res.status(400).json({
        success: false,
        message: "Quiz ID is required"
      });
    }

    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found"
      });
    }

    const alreadySaved = await Save.exists({
      userId,
      savedQuizzes: quizId
    });

    if (alreadySaved) {
      await Save.updateOne(
        { userId },
        {
          $pull: { savedQuizzes: quizId }
        }
      );

      return res.status(200).json({
        success: true,
        isSaved: false,
        message: "Quiz removed from saved quizzes"
      });
    }

    await Save.findOneAndUpdate(
      { userId },
      {
        $addToSet: {
          savedQuizzes: quizId
        }
      },
      {
        upsert: true,
        returnDocument: "after"
      }
    );

    return res.status(200).json({
      success: true,
      isSaved: true,
      message: "Quiz saved successfully"
    });

  } catch (error) {
    console.error("Save Quiz Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = saveQuiz;
