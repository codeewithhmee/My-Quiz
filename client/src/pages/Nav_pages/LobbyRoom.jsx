import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const LobbyRoom = () => {
  const { lobbyId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const lobby = state?.lobby;

  // Temporary host identification using navigation state.
  const isHost = state?.isHost === true;

  const [players, setPlayers] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const eventSource = new EventSource(
      `${BASE_URL}/api/lobby/${lobbyId}/events`,
      { withCredentials: true }
    );

    eventSource.onopen = () => setConnected(true);
    console.log("SSE connection established for lobby:", lobbyId);
    eventSource.onmessage = (event) => {
        console.log("Received SSE:", event.data);
      let data;
      console.log("Received SSE:", event.data);
      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }

      switch (data.type) {
        case "LOBBY_SNAPSHOT":
          setPlayers(data.players || []);
          break;

        case "PLAYER_JOINED":
          setPlayers((prev) =>
            prev.some((p) => p.user_id === data.user.user_id)
              ? prev
              : [...prev, data.user]
          );
          break;

        case "PLAYER_LEFT":
          setPlayers((prev) =>
            prev.filter((p) => p.user_id !== data.user_id)
          );
          break;

        default:
          break;
      }
    };

    eventSource.onerror = () => setConnected(false);

    return () => eventSource.close();
  }, [lobbyId]);

  const handleStartQuiz = async () => {
    console.log("Host wants to start quiz:", lobbyId);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5 text-slate-800">
      <div className="w-full max-w-md">

        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Lobby
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Waiting for the host to start...
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          {/* Invitation Token */}
          <div className="mb-5 rounded-xl bg-indigo-50 p-4 text-center">
            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-indigo-400">
              Invitation Code
            </p>

            <h2 className="break-all font-mono text-3xl font-bold tracking-widest text-indigo-600">
              {lobby?.token || "Token unavailable"}
            </h2>
          </div>

          {/* Connection Status */}
          <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  connected ? "bg-emerald-500" : "bg-slate-300"
                }`}
              />
              {connected ? "Connected" : "Connecting..."}
            </span>

            {lobby?.maxPlayers && (
              <span>
                {players.length} / {lobby.maxPlayers} players
              </span>
            )}
          </div>

          {/* Players */}
          <div className="space-y-3">

            {isHost && (
              <div className="flex items-center justify-between text-sm">
                <span>You (Host)</span>
                <span className="text-emerald-600">Host</span>
              </div>
            )}

            {players.map((player) => (
              <div
                key={player.user_id}
                className="flex items-center justify-between text-sm"
              >
                <span>{player.name}</span>
                <span className="text-slate-400">Joined</span>
              </div>
            ))}

            {players.length === 0 && (
              <p className="py-3 text-center text-sm text-slate-400">
                Waiting for players to join...
              </p>
            )}
          </div>

          {/* Start Quiz - Host Only */}
          {isHost && (
            <button
              onClick={handleStartQuiz}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Start Quiz
            </button>
          )}

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-3 w-full rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-200"
          >
            Leave Lobby
          </button>

        </div>
      </div>
    </div>
  );
};

export default LobbyRoom;