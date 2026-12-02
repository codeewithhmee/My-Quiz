const clients = new Map();

const connectSSE = (req, res) => {
    const { lobbyId } = req.params;
    const userId = req.user._id.toString();
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    res.flushHeaders();

    if (!clients.has(lobbyId)) {
        clients.set(lobbyId, new Map());
    }

    clients.get(lobbyId).set(userId, res);

    req.on("close", () => {
        clients.get(lobbyId)?.delete(userId);

        if (clients.get(lobbyId)?.size === 0) {
            clients.delete(lobbyId);
        }
    });
};

module.exports = { connectSSE, clients };