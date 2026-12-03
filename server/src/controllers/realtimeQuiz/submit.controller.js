const Quiz = require("../../model/quiz.model");
const Lobby = require("../../model/lobby.model");
const Attempt = require("../../model/attempt.model");
const mongoose = require("mongoose");

const submitQuiz = async (req, res) => {
  const { lobbyId } = req.params;
  const { options } = req.body;
  const userId = req.user._id;

  try {
    // Validate lobby ID
    if (!mongoose.isValidObjectId(lobbyId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lobby ID"
      });
    }

    // Find lobby
    const lobby = await Lobby.findById(lobbyId);

    if (!lobby) {
      return res.status(404).json({
        success: false,
        message: "Lobby not found"
      });
    }

    // Check membership
    const isMember = lobby.members.some(
      (member) => member.toString() === userId.toString()
    );

    if (!isMember) {
      return res.status(403).json({
        success: false,
        message: "You are not a member of this lobby"
      });
    }

    // Check lobby status
    if (lobby.state !== "started") {
      return res.status(400).json({
        success: false,
        message: "Quiz is not currently running"
      });
    }

    // Check exam time
    if (lobby.endsAt && Date.now() > lobby.endsAt.getTime()) {
      return res.status(400).json({
        success: false,
        message: "Quiz time has expired"
      });
    }

    // Find associated quiz
    const quiz = await Quiz.findById(lobby.quizId);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found"
      });
    }

    // Validate submitted answers
    if (
      !Array.isArray(options) ||
      options.length !== quiz.questions.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid answers"
      });
    }

    // Validate each selected option
    for (let i = 0; i < options.length; i++) {
      if (
        !Number.isInteger(options[i]) ||
        options[i] < -1 ||
        options[i] >= quiz.questions[i].options.length
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid option selected"
        });
      }
    }

    // Calculate score and prepare correct answers with explanations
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

    // Save attempt
    const attempt = await Attempt.create({
      lobbyId,
      userId,
      answers: options,
      score
    });

    return res.status(200).json({
      success: true,
      message: "Quiz submitted successfully",
      answers,
      score,
      totalQuestions: quiz.questions.length,
      attempt
    });

  } catch (error) {
    // Duplicate submission
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already submitted this quiz"
      });
    }

    console.error("Submit quiz error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = submitQuiz;