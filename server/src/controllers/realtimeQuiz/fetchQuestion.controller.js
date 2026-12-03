
const Quiz = require("../../model/quiz.model");
const Lobby = require("../../model/lobby.model");
const mongoose = require("mongoose");

const FetchQuiz = async (req, res) => {
  const { lobbyId } = req.params;
  const userId = req.user._id;

  try {
    if (!mongoose.isValidObjectId(lobbyId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lobby ID"
      });
    }

    const lobby = await Lobby.findById(lobbyId);

    if (!lobby) {
      return res.status(404).json({
        success: false,
        message: "Lobby not found"
      });
    }

    const isHost =lobby.host.toString() === userId.toString();

    const isMember = lobby.members.some(
      (member) =>
        member.toString() === userId.toString()
    );

    if (!isHost && !isMember) {
      return res.status(403).json({
        success: false,
        message: "You are not a member of this lobby"
      });
    }

    if (lobby.state !== "started") {
      return res.status(400).json({
        success: false,
        message: "Quiz has not started yet"
      });
    }

    const quiz = await Quiz.findById(lobby.quizId);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found"
      });
    }

    const questions = quiz.questions.map((question) => ({
      topic: question.topic,
      options: question.options.map((option) => option.text)
    }));

    return res.status(200).json({
      success: true,
      quiz: {
        name: quiz.name,
        questions
      },
      lobby: {
        id: lobby._id,
        duration: lobby.duration,
        startedAt: lobby.startedAt,
        endsAt: lobby.endsAt
      }
    });

  } catch (error) {
    console.error("Error fetching multiplayer quiz:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = FetchQuiz;
