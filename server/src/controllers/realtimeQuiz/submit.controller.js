const Quiz = require("../../model/quiz.model");
const Lobby = require("../../model/lobby.model");
const Attempt = require("../../model/attempt.model");
const mongoose = require("mongoose");

const submitQuiz = async (req, res) => {
  const { lobbyId } = req.params;
  const { options } = req.body;
  const userId = req.user._id;

  try {
    //alidate lobby ID
    if (!mongoose.isValidObjectId(lobbyId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lobby ID"
      });
    }

    // find lobby
    const lobby = await Lobby.findById(lobbyId);

    if (!lobby) {
      return res.status(404).json({
        success: false,
        message: "Lobby not found"
      });
    }

    // check wether user joined this lobby
    const isMember = lobby.members.some(
      (member) => member.toString() === userId.toString()
    );

    if (!isMember) {
      return res.status(403).json({
        success: false,
        message: "You are not a member of this lobby"
      });
    }

    // check lobby status
    if (lobby.state !== "started") {
      return res.status(400).json({
        success: false,
        message: "Quiz is not currently running"
      });
    }

    // check exam time
    if (lobby.endsAt && Date.now() > lobby.endsAt.getTime()) {
      return res.status(400).json({
        success: false,
        message: "Quiz time has expired"
      });
    }

    // find associated quiz
    const quiz = await Quiz.findById(lobby.quizId);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found"
      });
    }

    // validate submitted answers
    if (
      !Array.isArray(options) ||
      options.length !== quiz.questions.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid answers"
      });
    }

    // validate each selected option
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

    // get correct answers
    const corrected_options = quiz.questions.map((question) =>
      question.options.findIndex((option) => option.isCorrect)
    );

    // calculate score
    let score = 0;

    for (let i = 0; i < options.length; i++) {
      if (options[i] === corrected_options[i]) {
        score++;
      }
    }

    // save attempt
    const attempt = await Attempt.create({
      lobbyId,
      userId,
      answers: options,
      score
    });

    return res.status(200).json({
      success: true,
      message: "Quiz submitted successfully",
      answers: corrected_options,
      score,
      attempt
    });

  } catch (error) {
    // diplicate submission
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