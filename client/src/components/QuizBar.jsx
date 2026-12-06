import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const QuizBar = ({ author, description, difficulty, name, quizId }) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(String(quizId));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-blue-900">{name}</h2>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
          {difficulty}
        </span>
      </div>

      <p className="mb-6 text-sm text-slate-500">{description}</p>

      <div className="flex items-center gap-3 border-t border-slate-200 pt-4 mt-2">
        <img
          src={author?.image || "/default-avatar.png"}
          alt={author?.name || "Author"}
          className="h-10 w-10 rounded-full border border-slate-200 object-cover shadow-sm"
        />

        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-slate-900">
              {author?.name || "Unknown Author"}
            </span>

            {author?.isVerified && (
              <img
                src="/verified.png"
                alt="Verified"
                title="Verified author"
                className="h-4 w-4 object-contain"
              />
            )}
          </div>

          <span className="text-xs text-slate-500">Author</span>
        </div>
      </div>

      <button
        onClick={() => navigate(`/dashboard/${quizId}/start`)}
        className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        Give Test →
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="mt-3 w-full rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
      >
        {copied ? "Copied ✓" : "Copy Quiz ID"}
      </button>
    </div>
  );
};

export default QuizBar;
