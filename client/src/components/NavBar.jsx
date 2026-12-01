
import React from "react";
import { useNavigate } from "react-router-dom";

const NavBar = ({ user }) => {
  const navigate = useNavigate();

  return (
    <nav className="w-full min-h-20 px-4 md:px-12 flex items-center justify-between bg-white border-b border-gray-200 shadow-sm">

      <div
        onClick={() => navigate("/dashboard")}
        className="text-2xl font-extrabold text-gray-900 cursor-pointer"
      >
        Quiz<span className="text-indigo-600">App</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">

        <button
          onClick={() => navigate("/dashboard/all-quizzes")}
          className="rounded-lg border border-indigo-600 px-3 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 sm:px-4"
        >
          All Quizzes
        </button>

        <button
          onClick={() => navigate("/dashboard/join-private-room")}
          className="rounded-lg border border-purple-600 px-3 py-2 text-sm font-semibold text-purple-600 transition hover:bg-purple-50 sm:px-4"
        >
          Join Private Room
        </button>

        <button
          onClick={() => navigate("/dashboard/create-quiz")}
          className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:px-4"
        >
          + Add Quiz
        </button>

        {user ? (
          <div className="flex items-center gap-3 ml-2">
            <img
              src={user.image || "https://placehold.co/100x100"}
              alt="Profile"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/100x100";
              }}
              className="w-11 h-11 rounded-full object-cover border-2 border-indigo-100 cursor-pointer"
              onClick={() => navigate("/dashboard/profile")}
            />

            <div className="hidden sm:flex flex-col">
              <p className="text-sm font-semibold text-gray-900">
                {user.name || "User"}
              </p>
              <span className="text-xs text-gray-500">
                {user.email || ""}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gray-200 animate-pulse" />
            <span className="hidden sm:inline text-sm text-gray-400">
              Loading user...
            </span>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
