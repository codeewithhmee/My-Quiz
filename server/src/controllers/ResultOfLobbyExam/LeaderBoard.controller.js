const Lobby = require("../../model/lobby.model");
const Attempt = require("../../model/attempt.model");

const LeaderBoard = async (req, res) => {
    const { lobbyId } = req.body;

    try {
        const lobby = await Lobby.findById(lobbyId);
 
        if (!lobby) {
            return res.status(404).json({
                success: false,
                message: "Can't find lobby"
            });
        }

        const result = await Attempt.find({ lobbyId })
            .populate("userId", "name image")
            .select("-answers")
            .sort({ score: -1, submittedAt: 1 });

        return res.status(200).json({
            success: true,
            message: "Leaderboard fetched successfully",
            result
        });

    } catch (error) {
        console.error("Leaderboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = LeaderBoard;