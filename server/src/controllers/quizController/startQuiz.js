
const Quiz = require("../../model/quiz.model");
const tokenModel = require("../../model/privateQuizToken.model");
const mongoose = require("mongoose");

const startQuiz = async (req, res) => {
  const { quizId } = req.params;
  const token = req.body?.token;

  try {
    let quiz;

    // Case 1: Student provides a private token
    if (token) {
      const tokenDoc = await tokenModel.findOne({ token });

      if (!tokenDoc) {
        return res.status(403).json({
          success: false,
          message: "Invalid private quiz token"
        });
      }

      quiz = await Quiz.findById(tokenDoc.quizId);
    }

    // Case 2: No token provided, use quizId
    else {
      if (!quizId || !mongoose.isValidObjectId(quizId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid quiz ID"
        });
      }

      quiz = await Quiz.findById(quizId);
    }

    // Check quiz existence
    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found"
      });
    }

    // Private quizzes must always require a token
    if (quiz.visibility === "private" && !token) {
      return res.status(403).json({
        success: false,
        message: "Private quiz requires an access token"
      });
    }

    // Prepare questions
    const question_to_send = quiz.questions.map((question) => ({
      topic: question.topic,
      options: question.options.map((option) => option.text)
    }));

    return res.status(200).json({
      success: true,
      quiz: {
        name: quiz.name,
        questions: question_to_send
      }
    });

  } catch (error) {
    console.log("Error starting quiz:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = startQuiz;
