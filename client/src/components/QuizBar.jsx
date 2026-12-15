import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:5000";

const QuizBar = ({
  author,
  description,
  difficulty,
  name,
  quizId,
  isSaved,
}) => {
  const navigate = useNavigate();

  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(Boolean(isSaved));
  const [saving, setSaving] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const [showFull, setShowFull] = useState(false);

  const descRef = useRef(null);

  useEffect(() => {
    setSaved(Boolean(isSaved));
  }, [isSaved]);

  // Detect whether the description is cut off by the 3-line clamp
  useLayoutEffect(() => {
    const check = () => {
      const el = descRef.current;
      if (el) setIsClamped(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [description]);

  // Modal: Escape to close + lock body scroll
  useEffect(() => {
    if (!showFull) return;
    const onKey = (e) => e.key === "Escape" && setShowFull(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [showFull]);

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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quizId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update saved quiz");
      }

      setSaved(data.isSaved);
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
    <>
      <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
        {/* Title + badges: title is always fully visible */}
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="min-w-0 flex-1 break-words text-lg font-bold leading-7 text-blue-900">
            {name}
          </h2>

          <div className="flex shrink-0 items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${difficultyStyle}`}
            >
              {difficulty}
            </span>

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
              {saving ? "Please wait..." : saved ? "Saved" : "Save"}
            </button>
          </div>
        </div>

        {/* Description: fixed 3-line height so every card is the same size */}
        <p
          ref={descRef}
          className="h-[4.5rem] overflow-hidden break-words text-sm leading-6 text-slate-500"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {description}
        </p>

        {/* Reserved row: keeps height equal even when no button is needed */}
        <div className="mb-4 mt-1 h-5">
          {isClamped && (
            <button
              type="button"
              onClick={() => setShowFull(true)}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Continue reading
            </button>
          )}
        </div>

        {/* Author */}
        <div className="flex items-center gap-3 border-t border-slate-200 pt-4">
          <img
            src={author?.image || "/default-avatar.png"}
            alt={author?.name || "Author"}
            className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover shadow-sm"
          />

          <div className="flex min-w-0 flex-col">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-semibold text-slate-900">
                {author?.name || "Unknown Author"}
              </span>

              {author?.isVerified && (
                <img
                  src="/verified.png"
                  alt="Verified"
                  title="Verified author"
                  className="h-4 w-4 shrink-0 object-contain"
                />
              )}
            </div>

            <span className="text-xs text-slate-500">Author</span>
          </div>
        </div>

        {/* Buttons pinned to the bottom */}
        <div className="mt-auto pt-6">
          <button
            onClick={() => navigate(`/dashboard/${quizId}/start`)}
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98]"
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
      </div>

      {/* Full description modal */}
      {showFull && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          onClick={() => setShowFull(false)}
          role="dialog"
          aria-modal="true"
          aria-label={name}
        >
          <div
            className="flex max-h-[80vh] w-full max-w-lg flex-col rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <h3 className="break-words text-lg font-bold text-blue-900">
                {name}
              </h3>
              <button
                type="button"
                onClick={() => setShowFull(false)}
                aria-label="Close"
                className="shrink-0 rounded-lg px-2 py-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto whitespace-pre-line break-words pr-1 text-sm leading-6 text-slate-600">
              {description}
            </div>

            <button
              type="button"
              onClick={() => setShowFull(false)}
              className="mt-5 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default QuizBar;