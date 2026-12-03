const broadCast = (lobbyId, name, image, user_id, clients) => {
  const lobbyClients = clients.get(lobbyId.toString());
  if (!lobbyClients) return;
  for (let [id, client] of lobbyClients.entries()) {
    if (id !== user_id.toString()) {
      client.write(
        `data: ${JSON.stringify({
          type: "PLAYER_JOINED",
          user: { name, image, user_id },
        })}\n\n`,
      );
    }
  }
};
const startQuizBroadcast = (lobbyId, quizData, clients) => {
  const lobbyClients = clients.get(lobbyId);

  if (!lobbyClients) return;

  const message = JSON.stringify({
    type: "QUIZ_STARTED",
    ...quizData,
  });

  lobbyClients.forEach((client) => {
    client.write(`data: ${message}\n\n`);
  });
};


module.exports = { broadCast, startQuizBroadcast };
