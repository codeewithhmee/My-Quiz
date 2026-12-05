
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:5000";

const STATE_STYLES = {
  waiting: "bg-yellow-100 text-yellow-700",
  started: "bg-green-100 text-green-700",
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
      state: { isHost: true},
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

  if (loading) return <p>Loading your lobbies...</p>;

  if (error) return <p>{error}</p>;

  if (lobbies.length === 0) {
    return <p>You haven't hosted any lobbies yet.</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">My Lobbies</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {lobbies.map((lobby) => {
          const canCopyInvite =
            lobby.state === "started" &&
            lobby.endsAt &&
            new Date(lobby.endsAt).getTime() > Date.now();

          return (
            <div
              key={lobby._id}
              className="border rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-semibold">{lobby.name}</h3>

                <span
                  className={`px-3 py-1 rounded-full text-sm capitalize ${
                    STATE_STYLES[lobby.state] || "bg-gray-100 text-gray-700"
                  }`}
                >
                  {lobby.state}
                </span>
              </div>

              <p className="text-sm text-gray-500 mb-2">
                Token: {lobby.token}
              </p>

              <p className="mb-2">
                Members: {lobby.members.length}/{lobby.maxPlayers}
              </p>

              <p className="mb-4">
                Duration: {Math.floor(lobby.duration / 60)} minutes
              </p>

              {lobby.state === "waiting" ? (
                <button
                  onClick={() => handleGoToLobby(lobby._id)}
                  className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition"
                >
                  Go to Lobby Room
                </button>
              ) : (
                <button
                  onClick={() => handleLeaderboard(lobby._id)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View Leaderboard
                </button>
              )}

              {canCopyInvite && (
                <button
                  onClick={() => handleCopyInvite(lobby.token, lobby._id)}
                  className="w-full mt-3 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  {copiedLobby === lobby._id
                    ? "✓ Link Copied!"
                    : "📋 Copy Invite Link"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyLobbies;
