const Lobby = require("../../model/lobby.model");

const FetchMyLobbies = async (req, res) => {
  const userId = req.user._id;

  try {
    const myLobbies = await Lobby.find({ host: userId })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: myLobbies.length,
      lobbies: myLobbies,
    });

  } catch (error) {
    console.error("Fetch My Lobbies Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = FetchMyLobbies;