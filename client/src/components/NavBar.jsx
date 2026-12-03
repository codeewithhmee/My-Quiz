import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Icon = ({ d, className = "h-5 w-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const ICONS = {
  quizzes: "M4 6h16M4 12h16M4 18h16",
  lock: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  users:
    "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  plus: "M12 4v16m8-8H4",
  join: "M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3",
  chevron: "M19 9l-7 7-7-7",
};

const NavBar = ({ user }) => {
  const navigate = useNavigate();
  const [lobbyOpen, setLobbyOpen] = useState(false);
  const lobbyRef = useRef(null);

  // Close dropdown on outside click / Escape
  useEffect(() => {
    const onClick = (e) => {
      if (lobbyRef.current && !lobbyRef.current.contains(e.target)) {
        setLobbyOpen(false);
      }
    };
    const onKey = (e) => e.key === "Escape" && setLobbyOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const go = (path) => {
    navigate(path);
    setLobbyOpen(false);
  };

  return (
    <nav className="w-full min-h-16 sm:min-h-20 px-3 sm:px-6 md:px-12 flex items-center justify-between gap-2 bg-white border-b border-gray-200 shadow-sm">

      {/* Logo */}
      <div
        onClick={() => go("/dashboard")}
        className="text-xl sm:text-2xl font-extrabold text-gray-900 cursor-pointer shrink-0"
      >
        Quiz<span className="text-indigo-600">App</span>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-3">

        {/* All Quizzes */}
        <button
          onClick={() => go("/dashboard/all-quizzes")}
          title="All Quizzes"
          aria-label="All Quizzes"
          className="flex items-center gap-2 rounded-lg border border-indigo-600 p-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 md:px-4"
        >
          <Icon d={ICONS.quizzes} />
          <span className="hidden md:inline">All Quizzes</span>
        </button>

        {/* Join Private Room */}
        <button
          onClick={() => go("/dashboard/join-private-room")}
          title="Join Private Room"
          aria-label="Join Private Room"
          className="flex items-center gap-2 rounded-lg border border-purple-600 p-2 text-sm font-semibold text-purple-600 transition hover:bg-purple-50 md:px-4"
        >
          <Icon d={ICONS.lock} />
          <span className="hidden lg:inline">Join Private Room</span>
        </button>

        {/* Lobby Dropdown */}
        <div className="relative" ref={lobbyRef}>
          <button
            onClick={() => setLobbyOpen((prev) => !prev)}
            title="Lobby"
            aria-label="Lobby menu"
            aria-haspopup="menu"
            aria-expanded={lobbyOpen}
            className="flex items-center gap-2 rounded-lg border border-emerald-600 p-2 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50 md:px-4"
          >
            <Icon d={ICONS.users} />
            <span className="hidden md:inline">Lobby</span>
            <Icon
              d={ICONS.chevron}
              className={`h-4 w-4 transition-transform ${lobbyOpen ? "rotate-180" : ""}`}
            />
          </button>

          {lobbyOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg z-50"
            >
              <button
                role="menuitem"
                onClick={() => go("/dashboard/create-lobby")}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                <Icon d={ICONS.plus} />
                Create Lobby
              </button>

              <button
                role="menuitem"
                onClick={() => go("/dashboard/join-lobby")}
                className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-sky-50 hover:text-sky-700"
              >
                <Icon d={ICONS.join} />
                Join Lobby
              </button>
            </div>
          )}
        </div>

        {/* Add Quiz */}
        <button
          onClick={() => go("/dashboard/create-quiz")}
          title="Add Quiz"
          aria-label="Add Quiz"
          className="flex items-center gap-2 rounded-lg bg-indigo-600 p-2 text-sm font-semibold text-white transition hover:bg-indigo-700 md:px-4"
        >
          <Icon d={ICONS.plus} />
          <span className="hidden md:inline">Add Quiz</span>
        </button>

        {/* Profile */}
        {user ? (
          <div className="flex items-center gap-3 sm:ml-2">
            <img
              src={user.image || "https://placehold.co/100x100"}
              alt="Profile"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/100x100";
              }}
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-indigo-100 cursor-pointer shrink-0"
              onClick={() => go("/dashboard/profile")}
            />

            <div className="hidden xl:flex flex-col">
              <p className="max-w-32 truncate text-sm font-semibold text-gray-900">
                {user.name || "User"}
              </p>
              <span className="max-w-32 truncate text-xs text-gray-500">
                {user.email || ""}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gray-200 animate-pulse" />
            <span className="hidden xl:inline text-sm text-gray-400">
              Loading user...
            </span>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;