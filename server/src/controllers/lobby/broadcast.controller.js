const broadCast = (lobbyId, name, image, user_id, clients) => {
    const lobbyClients = clients.get(lobbyId.toString());
    if (!lobbyClients) return;
    for (let [id, client] of lobbyClients.entries()) {
        if (id !== user_id.toString()) {
            client.write(`data: ${JSON.stringify({
                type: "PLAYER_JOINED",
                user: { name, image, user_id }
            })}\n\n`);
        }
    }
};

module.exports = { broadCast };