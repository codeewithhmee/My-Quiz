import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/results/my-tests";

const formatDate = (iso) =>
  new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const MyTests = () => {
  const navigate = useNavigate();

  const [lobbies, setLobbies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchTests = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(API_URL, {
          signal: controller.signal,
          credentials: "include",
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : {},
        });

        const data = await res.json();

        console.log("Fetched my tests:", data);

        if (!res.ok || !data.success) {
          throw new Error(data.message || "Failed to load your tests");
        }

        setLobbies(data.lobbies);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchTests();

    return () => controller.abort();
  }, []);

  const bestScore = lobbies.length
    ? Math.max(...lobbies.map((l) => l.score))
    : 0;

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-gray-500">
        Loading your tests...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto mt-10 max-w-md rounded-lg border border-red-300 bg-red-50 p-4 text-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900">My Tests</h1>

      <p className="mt-1 text-sm text-gray-600">
        {lobbies.length} attempt{lobbies.length !== 1 && "s"} · Best score:{" "}
        {bestScore}
      </p>

      {lobbies.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-8 text-center text-gray-500">
          You haven't submitted any tests yet. Join a lobby to get started.
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {lobbies.map((lobby) => (
            <li
              key={`${lobby.lobbyId}-${lobby.submittedAt}`}
              className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              {/* Test Details */}
              <button
                onClick={() => navigate(`/dashboard/${lobby.quizId}/start`)}
                className="flex min-w-0 flex-1 items-center justify-between text-left"
              >
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-gray-900">
                    {lobby.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Quiz {lobby.quizId?.slice(-6)} ·{" "}
                    {formatDate(lobby.submittedAt)}
                  </p>
                </div>

                <span
                  className={`ml-4 shrink-0 rounded-md px-3 py-1 text-sm font-semibold ${
                    lobby.score > 0
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  Score: {lobby.score}
                </span>
              </button>

              {/* Leaderboard Button */}
              <button
                onClick={() =>
                  navigate("/dashboard/leaderboard", {
                    state: { lobbyId: lobby.lobbyId },
                  })
                }
                className="shrink-0 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-yellow-700"
              >
                 Leaderboard
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyTests;