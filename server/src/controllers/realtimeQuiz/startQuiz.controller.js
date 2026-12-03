const Lobby = require("../../model/lobby.model");
const { startQuizBroadcast } = require("../lobby/broadcast.controller");
const { clients } = require("../lobby/establish.controller");
const Quiz = require("../../model/quiz.model");
const startQuiz = async (req, res) => {
  const lobbyId = req.params.lobbyId;
  const userId = req.user._id.toString();

  try {
    const lobby = await Lobby.findById(lobbyId);

    if (!lobby) {
      return res.status(404).json({
        success: false,
        message: "Lobby not found",
      });
    }

    if (lobby.host.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to start this quiz",
      });
    }

    if (lobby.state !== "waiting") {
      return res.status(400).json({
        success: false,
        message: "Quiz already started or ended",
      });
    }
    //check if quiz is public or private and if private check if user is the author
    const quiz = await Quiz.findById(lobby.quizId);
    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }
    if (quiz.visibility === "private" && quiz.author.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to start this quiz",
      });
    }

    lobby.state = "started";
    lobby.startedAt = new Date();
    lobby.endsAt = new Date(Date.now() + lobby.duration * 1000);

    await lobby.save();

    startQuizBroadcast(
      lobbyId,
      {
        duration: lobby.duration,
        startedAt: lobby.startedAt,
        endsAt: lobby.endsAt,
      },
      clients,
    );

    return res.status(200).json({
      success: true,
      message: "Quiz started successfully",
      lobby,
    });
  } catch (err) {
    console.error("Start quiz error:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { startQuiz };
