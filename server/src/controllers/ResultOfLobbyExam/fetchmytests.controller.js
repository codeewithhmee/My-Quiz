const Attempt = require("../../model/attempt.model");

const fetchMyTests = async (req, res) => {
  const userId = req.user._id;

  try {
    const myAttempts = await Attempt.find({ userId })
      .populate("lobbyId", "name quizId")
      .sort({ submittedAt: -1 })
      .lean();
      
    const lobbies = myAttempts.map((attempt) => ({
      lobbyId: attempt.lobbyId._id,
      name: attempt.lobbyId.name || "Unknown",
      quizId: attempt.lobbyId.quizId,
      score: attempt.score,
      submittedAt: attempt.submittedAt
    }));

    res.status(200).json({
      success: true,
      lobbies,
    });
  } catch (err) {
    console.log("error in fetchMyTests controller", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = fetchMyTests;
