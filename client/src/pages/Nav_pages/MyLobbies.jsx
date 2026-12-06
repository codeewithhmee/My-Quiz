
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:5000";

const STATE_STYLES = {
  waiting: "bg-amber-50 text-amber-700 border-amber-200",
  started: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const MyLobbies = () => {
  const navigate = useNavigate();

  const [lobbies, setLobbies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copiedLobby, setCopiedLobby] = useState("");

  useEffect(() => {
    const fetchLobbies = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/lobby/my-lobbies`, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch lobbies");
        }

        setLobbies(data.lobbies || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLobbies();
  }, []);

  const handleLeaderboard = (lobbyId) => {
    navigate("/dashboard/leaderboard", {
      state: { lobbyId },
    });
  };

  const handleGoToLobby = (lobbyId) => {
    navigate(`/dashboard/lobby/${lobbyId}`, {
      state: { isHost: true },
    });
  };

  const handleCopyInvite = async (token, lobbyId) => {
    const inviteLink = `${window.location.origin}/dashboard/${lobbyId}/realquiz-start`;

    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopiedLobby(lobbyId);

      setTimeout(() => {
        setCopiedLobby("");
      }, 2000);
    } catch (error) {
      console.error("Failed to copy invite link:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-9 h-9 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin" />
        <p className="text-sm text-gray-500">Loading your lobbies...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-6 p-5 rounded-xl border border-red-200 bg-red-50 text-red-700">
        <p className="font-semibold">Unable to load lobbies</p>
        <p className="text-sm mt-1">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-5 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            My Lobbies
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Manage your hosted quiz sessions and track participants.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
            <span className="text-lg">⌘</span>
          </div>
          <div>
            <p className="text-xs text-gray-500">Total lobbies</p>
            <p className="text-lg font-bold text-gray-900">{lobbies.length}</p>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {lobbies.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-10 md:p-16 text-center shadow-sm">
        

          <h3 className="text-xl font-bold text-gray-900">
            No lobbies yet
          </h3>

          <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto">
            You haven't hosted any quiz sessions. Create your first lobby and
            invite participants to compete.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {lobbies.map((lobby) => {
            const canCopyInvite =
              lobby.state === "started" &&
              lobby.endsAt &&
              new Date(lobby.endsAt).getTime() > Date.now();

            return (
              <div
                key={lobby._id}
                className="group bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all duration-200"
              >
                {/* Card Header */}
                <div className="flex justify-between items-start gap-3 mb-5">
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 truncate">
                      {lobby.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      Hosted quiz session
                    </p>
                  </div>

                  <span
                    className={`shrink-0 px-3 py-1 rounded-full border text-xs font-semibold capitalize ${
                      STATE_STYLES[lobby.state] ||
                      "bg-gray-50 text-gray-600 border-gray-200"
                    }`}
                  >
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-current mr-1.5" />
                    {lobby.state}
                  </span>
                </div>

                {/* Token */}
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 mb-4">
                  <p className="text-xs text-gray-500 mb-1">Lobby token</p>
                  <p className="font-mono font-semibold tracking-wider text-gray-800">
                    {lobby.token}
                  </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Participants</p>
                    <p className="text-lg font-bold text-gray-900">
                      {lobby.members.length}
                      <span className="text-sm font-medium text-gray-400">
                        {" "}/ {lobby.maxPlayers}
                      </span>
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Duration</p>
                    <p className="text-lg font-bold text-gray-900">
                      {Math.floor(lobby.duration / 60)}
                      <span className="text-sm font-medium text-gray-400">
                        {" "}min
                      </span>
                    </p>
                  </div>
                </div>

                {/* Actions */}
                {lobby.state === "waiting" ? (
                  <button
                    onClick={() => handleGoToLobby(lobby._id)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl transition-colors"
                  >
                    Enter Lobby <span className="ml-1">→</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleLeaderboard(lobby._id)}
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-2.5 rounded-xl transition-colors"
                  >
                    View Leaderboard <span className="ml-1">→</span>
                  </button>
                )}

                {canCopyInvite && (
                  <button
                    onClick={() => handleCopyInvite(lobby.token, lobby._id)}
                    className="w-full mt-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium py-2.5 rounded-xl transition-colors"
                  >
                    {copiedLobby === lobby._id
                      ? "✓ Invite Link Copied"
                      : "📋 Copy Invite Link"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyLobbies;
