
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:5000";

const QuizBar = ({
  author,
  description,
  difficulty,
  name,
  quizId,
  isSaved
}) => {
  const navigate = useNavigate();

  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(Boolean(isSaved));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSaved(Boolean(isSaved));
  }, [isSaved]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(String(quizId));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const handleSave = async () => {
    if (saving) return;

    try {
      setSaving(true);

      const res = await fetch(`${BASE_URL}/api/quiz/save`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ quizId })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update saved quiz");
      }

      setSaved(data.isSaved);

      console.log(data.message);

    } catch (err) {
      console.error("Save toggle failed:", err);
    } finally {
      setSaving(false);
    }
  };

  const difficultyStyle =
    difficulty === "easy"
      ? "bg-green-100 text-green-700"
      : difficulty === "medium"
      ? "bg-yellow-100 text-yellow-700"
      : difficulty === "hard"
      ? "bg-red-100 text-red-700"
      : "bg-slate-100 text-slate-700";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-blue-900">{name}</h2>

        <div className="flex items-center gap-2">

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${difficultyStyle}`}
          >
            {difficulty}
          </span>

          {/* Save Toggle */}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            aria-pressed={saved}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition disabled:cursor-wait disabled:opacity-60 ${
              saved
                ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-300 shadow-[0_0_10px_rgba(234,179,8,0.4)]"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            {saving
              ? "Please wait..."
              : saved
              ? "Saved"
              : " Save"}
          </button>

        </div>
      </div>

      <p className="mb-6 text-sm text-slate-500">{description}</p>

      <div className="mt-2 flex items-center gap-3 border-t border-slate-200 pt-4">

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
        className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98]"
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
