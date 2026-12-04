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
        const token = localStorage.getItem("token"); // adjust if you store it differently
        const res = await fetch(API_URL, {
          signal: controller.signal,
          credentials: "include",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        const data = await res.json();
        console.log("Fetched my tests:", data);
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Failed to load your tests");
        }
        setLobbies(data.lobbies);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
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
      <div className="flex min-h-[60vh] items-center justify-center text-gray-400">
        Loading your tests...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto mt-10 max-w-md rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-center text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-white">My Tests</h1>
      <p className="mt-1 text-sm text-gray-400">
        {lobbies.length} attempt{lobbies.length !== 1 && "s"} · Best score:{" "}
        {bestScore}
      </p>

      {lobbies.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-gray-600 p-8 text-center text-gray-400">
          You haven't submitted any tests yet. Join a lobby to get started.
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {lobbies.map((lobby) => (
            <li key={`${lobby.lobbyId}-${lobby.submittedAt}`}>
              <button
                onClick={() => navigate(`/results/${lobby.lobbyId}`)}
                className="flex w-full items-center justify-between rounded-lg border border-gray-700 bg-gray-800 p-4 text-left transition hover:border-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-black">
                    {lobby.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Quiz {lobby.quizId?.slice(-6)} · {formatDate(lobby.submittedAt)}
                  </p>
                </div>

                <span
                  className={`ml-4 shrink-0 rounded-md px-3 py-1 text-sm font-semibold ${
                    lobby.score > 0
                      ? "bg-green-500/15 text-green-400"
                      : "bg-gray-700 text-gray-300"
                  }`}
                >
                  Score: {lobby.score}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyTests;