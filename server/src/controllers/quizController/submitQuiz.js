
const Quiz = require("../../model/quiz.model");
const tokenModel = require("../../model/privateQuizToken.model");
const mongoose = require("mongoose");
const LocalAttempt=require("../../model/localAttempt.modal")

const submitQuiz = async (req, res) => {
  const { quizId } = req.params;
  const { options, token } = req.body;
  const userId=req.user._id;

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

      // Ensure token belongs to requested quiz
      if (String(tokenDoc.quizId) !== String(quizId)) {
        return res.status(403).json({
          success: false,
          message: "Token does not belong to this quiz"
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

    let score = 0;

    const answers = quiz.questions.map((question, index) => {
      const correctIndex = question.options.findIndex(
        (option) => option.isCorrect
      );

      if (options[index] === correctIndex) {
        score++;
      }
    
      return {
        correctAnswer: correctIndex,
        explanation: question.explanation || ""
      };
    });

      //save to local attempt
      const localAttempt=await LocalAttempt.create({
        userId:userId,
        quizId:quizId,
        score:score,
        quizName:quiz.name,
        totalQuestions: quiz.questions.length,
      });


    return res.status(200).json({
      success: true,
      answers,
      score,
      totalQuestions: quiz.questions.length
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
