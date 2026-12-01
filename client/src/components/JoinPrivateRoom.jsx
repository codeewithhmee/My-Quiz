import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const JoinPrivateRoom = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState("");
  const [error, setError] = useState("");

  const handleJoin = (e) => {
    e.preventDefault();
    const tk = token.trim();

    if (!tk) {
      setError("Room token is required.");
      return;
    }

    setError("");
    navigate("/dashboard/private/start", { state: { token: tk } });
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <form
        onSubmit={handleJoin}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <span className="rounded-full bg-purple-100 px-4 py-1.5 text-xs font-bold tracking-wider text-purple-700">
          PRIVATE ROOM
        </span>
        <h1 className="mt-4 text-2xl font-bold text-slate-800">
          Join a Private Quiz
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Enter the room token shared by the quiz creator.
        </p>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            ⚠️ {error}
          </div>
        )}

        <label className="mt-6 block text-sm font-semibold text-slate-700">
          Room Token
          <input
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Paste the token"
            autoFocus
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
          />
        </label>

        <button
          type="submit"
          className="mt-6 w-full rounded-xl bg-purple-600 px-5 py-3.5 font-semibold text-white shadow-sm transition hover:bg-purple-700 active:scale-[0.98]"
        >
          Join Room
        </button>
      </form>
    </div>
  );
};

export default JoinPrivateRoom;