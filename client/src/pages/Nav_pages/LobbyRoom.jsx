
import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const LobbyRoom = () => {
  const { lobbyId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const lobby = state?.lobby;
  const isHost = state?.isHost === true;

  const [players, setPlayers] = useState([]);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [error, setError] = useState("");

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

        case "QUIZ_STARTED":
          setQuizStarted(true);

          if (!isHost) {
            navigate(`/dashboard/${lobbyId}/realquiz-start`, {
              state: {
                duration: data.duration,
                startedAt: data.startedAt,
                endsAt: data.endsAt,
              },
            });
          }
          break;

        default:
          break;
      }
    };

    eventSource.onerror = () => setConnected(false);

    return () => eventSource.close();
  }, [lobbyId, navigate, isHost]);

  const handleStartQuiz = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${BASE_URL}/api/lobby/${lobbyId}/start`, {
        method: "POST",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to start quiz");
      }

      // In case the host does not receive the SSE event
      setQuizStarted(true);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5 text-slate-800">
      <div className="w-full max-w-md">

        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Lobby:{" "}
            <span style={{ textTransform: "capitalize", color: "#4f46e5" }}>
              {lobby?.name || "Unknown"}
            </span>
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {quizStarted
              ? "Quiz has started!"
              : "Waiting for the host to start..."}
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

            {/* Player Count - Host Only */}
            {isHost && lobby?.maxPlayers && (
              <span>
                {players.length} / {lobby.maxPlayers} players
              </span>
            )}
          </div>

          {/* Players List - Host Only */}
          {isHost && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-700">
                Joined Players
              </h3>

              {players.map((player) => (
                <div
                  key={player.user_id}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    {player.image ? (
                      <img
                        src={player.image}
                        alt={player.name}
                        referrerPolicy="no-referrer"
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-600">
                        {player.name?.charAt(0).toUpperCase()}
                      </div>
                    )}

                    <span>{player.name}</span>
                  </div>

                  <span className="text-slate-400">Joined</span>
                </div>
              ))}

              {players.length === 0 && (
                <p className="py-3 text-center text-sm text-slate-400">
                  Waiting for players to join...
                </p>
              )}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Start Quiz - Host Only */}
          {isHost && (
            <button
              onClick={handleStartQuiz}
              disabled={loading || !connected || quizStarted}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Starting..."
                : quizStarted
                ? "✓ Quiz Started"
                : "Start Quiz"}
            </button>
          )}

          {/* Leave Lobby */}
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
