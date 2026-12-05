const Lobby = require("../../model/lobby.model");
const { broadCast } = require("./broadcast.controller");
const { clients } = require("./establish.controller");

const JoinLobby = async (req, res) => {
    const { token } = req.body;
    const user_id = req.user._id;
    const { name, image } = req.user;

    try {
        const lobby = await Lobby.findOne({ token, state: "waiting" });

        if (!lobby) {
            return res.status(404).json({
                success: false,
                message: "Lobby not found or already started"
            });
        }
        //lets make host cant join the lobby again
        if(lobby.host.toString() === user_id.toString()) {
            return res.status(400).json({
                success: false,
                message: "Host can't join the lobby again"
            });
        }

        if (lobby.members.includes(user_id)) {
            return res.status(400).json({
                success: false,
                message: "You are already in the lobby"
            });
        }

        if (lobby.members.length >= lobby.maxPlayers) {
            return res.status(400).json({
                success: false,
                message: "Lobby is full"
            });
        }

        lobby.members.push(user_id);
        await lobby.save();
        broadCast(lobby._id, name, image, user_id, clients);

        return res.status(200).json({
            success: true,
            message: "Joined lobby successfully",
            lobby
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = { JoinLobby };