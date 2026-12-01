
const Quiz = require("../../model/quiz.model");
const tokenModel = require("../../model/privateQuizToken.model");
const mongoose = require("mongoose");

const submitQuiz = async (req, res) => {
  const { quizId } = req.params;
  const { options, token } = req.body;

  try {
    let quiz;

    // Private quiz
    if (token) {
      const tokenDoc = await tokenModel.findOne({ token });

      if (!tokenDoc) {
        return res.status(403).json({
          success: false,
          message: "Invalid token"
        });
      }

      quiz = await Quiz.findById(tokenDoc.quizId);
    } 
    
    // Public quiz
    else {
      if (!mongoose.isValidObjectId(quizId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid quiz ID"
        });
      }

      quiz = await Quiz.findById(quizId);
    }

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found"
      });
    }

    if (quiz.visibility === "private" && !token) {
      return res.status(403).json({
        success: false,
        message: "Private quiz requires a token"
      });
    }

    if (!Array.isArray(options) || options.length !== quiz.questions.length) {
      return res.status(400).json({
        success: false,
        message: "Invalid answers"
      });
    }

    const corrected_options = quiz.questions.map((question) =>
      question.options.findIndex((option) => option.isCorrect)
    );

    let score = 0;

    for (let i = 0; i < options.length; i++) {
      if (options[i] === corrected_options[i]) {
        score++;
      }
    }

    return res.status(200).json({
      success: true,
      answers: corrected_options,
      score
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = submitQuiz;
