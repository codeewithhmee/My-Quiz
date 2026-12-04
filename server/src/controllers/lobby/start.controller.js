
const Lobby = require("../../model/lobby.model");
const Quiz = require("../../model/quiz.model");

const startLobby = async (req, res) => {
  const { quizId, maxPlayers, duration,name } = req.body;
  const host_id = req.user._id;

  try {
    // Validate inputss
    if (!quizId || !maxPlayers || !duration || !name.toString().trim()) {
      return res.status(400).json({
        success: false,
        message: "Quiz ID, max players and duration are required"
      });
    }

    if (
      !Number.isInteger(maxPlayers) ||
      maxPlayers < 1 ||
      maxPlayers > 20000
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid max players"
      });
    }

    if (!Number.isInteger(duration) || duration < 60 || duration > 36000) {
      return res.status(400).json({
        success: false,
        message: "Duration must be between 60 and 36000s seconds"
      });
    }

    // Validate quiz
    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found"
      });
    }

    if (
      quiz.visibility === "private" &&
      quiz.author.toString() !== host_id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to start this quiz"
      });
    }

    // Generate invitation token
    const token = Math.random().toString(36).substring(2, 8).toUpperCase();

    // Create lobby
    const lobby = await Lobby.create({
      quizId,
      token,
      name,
      host: host_id,
      maxPlayers,
      duration
    });

    res.status(201).json({
      success: true,
      message: "Lobby created successfully",
      lobby
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = { startLobby };
