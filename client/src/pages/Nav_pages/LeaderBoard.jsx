import React, { useEffect, useState, useMemo } from "react";
import { useLocation } from "react-router-dom";

const LeaderBoard = () => {
  const location = useLocation();
  const lobbyId = location.state?.lobbyId;

  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchLeaderboard = async () => {
      if (!lobbyId) {
        setError("Lobby ID not found");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/results/leaderboard",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ lobbyId }),
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch leaderboard");
        }

        setLeaderboard(data.result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [lobbyId]);

  // Keep the original rank, then filter by name
  const filteredLeaderboard = useMemo(() => {
    const query = search.trim().toLowerCase();

    return leaderboard
      .map((item, index) => ({ ...item, rank: index + 1 }))
      .filter((item) =>
        (item.userId?.name || "Unknown User").toLowerCase().includes(query)
      );
  }, [leaderboard, search]);

  if (loading) {
    return <div className="text-center p-10">Loading leaderboard...</div>;
  }

  if (error) {
    return (
      <div className="text-center p-10 text-red-500">
        {error}
      </div>
    );
  }

  if (leaderboard.length === 0) {
    return <div className="text-center p-10">No results available.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-5">
      <h1 className="text-3xl font-bold text-center mb-8">
        🏆 Leaderboard
      </h1>

      {/* Search */}
      <div className="relative mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search user by name..."
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-10 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>

      <div className="space-y-4">
        {filteredLeaderboard.length === 0 ? (
          <p className="text-center text-gray-500">
            No user found for "{search}"
          </p>
        ) : (
          filteredLeaderboard.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between bg-white shadow-md rounded-xl p-4"
            >
              <div className="flex items-center gap-4">
                <span className="text-xl font-bold w-8">
                  {item.rank === 1 ? "🥇" :
                   item.rank === 2 ? "🥈" :
                   item.rank === 3 ? "🥉" : `#${item.rank}`}
                </span>

                <img
                  src={item.userId?.image || "/default-avatar.png"}
                  alt={item.userId?.name || "User"}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <h2 className="font-semibold">
                    {item.userId?.name || "Unknown User"}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {item.submittedAt
                      ? new Date(item.submittedAt).toLocaleString()
                      : "Not submitted"}
                  </p>
                </div>
              </div>

              <div className="text-xl font-bold text-blue-600">
                {item.score} pts
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LeaderBoard;