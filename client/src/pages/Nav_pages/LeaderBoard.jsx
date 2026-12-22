
import React, { useEffect, useState, useMemo } from "react";
import { useLocation } from "react-router-dom";

const BASE_URL = "http://localhost:5000";

// Leaderboard Skeleton
const LeaderboardSkeleton = () => {
  return (
    <div className="min-h-screen animate-pulse bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-3xl p-5">

        {/* Heading */}
        <div className="mb-8 flex justify-center">
          <div className="h-9 w-52 rounded-lg bg-slate-200" />
        </div>

        {/* Search Skeleton */}
        <div className="mb-6 h-12 w-full rounded-xl bg-slate-200" />

        {/* Player Rows */}
        <div className="space-y-4">
          {[1, 2, 3, 4, 5, 6, 7].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="h-12 w-12 shrink-0 rounded-full bg-slate-200" />

                {/* User Details */}
                <div className="space-y-2">
                  <div className="h-4 w-32 rounded bg-slate-200" />
                  <div className="h-3 w-44 max-w-full rounded bg-slate-200" />
                </div>
              </div>

              {/* Score */}
              <div className="h-6 w-20 rounded-lg bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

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
        setLoading(true);
        setError("");

        const response = await fetch(
          `${BASE_URL}/api/results/leaderboard`,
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

        setLeaderboard(data.result || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [lobbyId]);

  // Keep original rank, then filter by name
  const filteredLeaderboard = useMemo(() => {
    const query = search.trim().toLowerCase();

    return leaderboard
      .map((item, index) => ({ ...item, rank: index + 1 }))
      .filter((item) =>
        (item.userId?.name || "Unknown User")
          .toLowerCase()
          .includes(query)
      );
  }, [leaderboard, search]);

  // Skeleton Loading
  if (loading) {
    return <LeaderboardSkeleton />;
  }

  // Error
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-10">
        <p className="text-center text-red-500">{error}</p>
      </div>
    );
  }

  // Empty State
  if (leaderboard.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center p-10">
        <p className="text-center text-slate-500">
          No results available.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-3xl p-5">

        <h1 className="mb-8 text-center text-3xl font-bold text-slate-800">
          Leaderboard
        </h1>

        {/* Search */}
        <div className="relative mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search user by name..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-10 text-sm shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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

        {/* Leaderboard List */}
        <div className="space-y-4">
          {filteredLeaderboard.length === 0 ? (
            <p className="rounded-xl bg-white p-8 text-center text-gray-500">
              No user found for "{search}"
            </p>
          ) : (
            filteredLeaderboard.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <img
                    src={item.userId?.image || "/default-avatar.png"}
                    alt={item.userId?.name || "User"}
                    className="h-12 w-12 shrink-0 rounded-full border border-slate-200 object-cover"
                  />

                  <div className="min-w-0">
                    <h2 className="truncate font-semibold text-slate-800">
                      {item.userId?.name || "Unknown User"}
                    </h2>

                    <p className="text-sm text-slate-500">
                      {item.submittedAt
                        ? new Date(item.submittedAt).toLocaleString()
                        : "Not submitted"}
                    </p>
                  </div>
                </div>

                <div className="ml-3 shrink-0 text-lg font-bold text-blue-600">
                  {item.score} pts
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default LeaderBoard;
