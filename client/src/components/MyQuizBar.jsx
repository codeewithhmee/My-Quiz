import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const MyQuizBar = ({
  author,
  description,
  difficulty,
  name,
  quizId,
  visibility = "public",
  onDelete,
}) => {
  const navigate = useNavigate();

  const [token, setToken] = useState("");
  const [generating, setGenerating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(""); // "code" | "id" | ""

  const copyTimer = useRef(null);
  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const isPrivate = String(visibility).toLowerCase() === "private";

  const flashCopied = (what) => {
    setCopied(what);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(""), 1500);
  };

  const handleGenerateCode = async () => {
    try {
      setGenerating(true);
      setError("");

      const res = await fetch(`${BASE_URL}/api/quiz/generate-private-token`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quizId }),
      });

      let result = {};
      try {
        result = await res.json();
      } catch {
        // non-JSON response
      }

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to generate code");
      }

      setToken(result.token);
      setCopied("");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setGenerating(false);
    }
  };

  const copyText = async (text, what, failMsg) => {
    try {
      await navigator.clipboard.writeText(String(text));
      setError("");
      flashCopied(what);
    } catch {
      setError(failMsg);
    }
  };

  const handleDelete = async () => {
    if (typeof onDelete !== "function") {
      setError("Delete is not available");
      return;
    }
    try {
      setDeleting(true);
      setError("");
      await onDelete(quizId);
      setShowDeleteConfirm(false);
    } catch (err) {
      setError(err.message || "Failed to delete quiz");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-slate-800">{name}</h2>

        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
          {difficulty}
        </span>
      </div>

      <div className="mb-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
            isPrivate
              ? "bg-amber-100 text-amber-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {isPrivate ? "private" : "public"}
        </span>
      </div>

      <p className="mb-4 text-sm text-slate-600">{description}</p>

      <div className="flex items-center gap-2 border-t pt-4">
        {author?.image ? (
          <img
            src={author.image}
            alt={author?.name || "Author"}
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-600">
            {(author?.name || "?").charAt(0).toUpperCase()}
          </div>
        )}

        <span className="text-sm font-medium text-slate-700">
          {author?.name || "Unknown"}
        </span>
      </div>

      {/* PRIVATE QUIZ CODE */}
      {isPrivate && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3">
          {token ? (
            <>
              <p className="mb-2 text-sm font-semibold text-amber-800">
                Your private quiz code
              </p>

              <div className="flex gap-2">
                <input
                  value={token}
                  readOnly
                  aria-label="Private quiz code"
                  className="min-w-0 flex-1 rounded-lg border bg-white px-3 py-2 text-sm"
                />

                <button
                  type="button"
                  onClick={() => copyText(token, "code", "Unable to copy code")}
                  className="rounded-lg bg-amber-600 px-3 py-2 text-sm font-semibold text-white hover:bg-amber-700"
                >
                  {copied === "code" ? "Copied!" : "Copy"}
                </button>
              </div>
            </>
          ) : (
            <p className="text-sm text-amber-800">
              Generate a code to let students join this private quiz.
            </p>
          )}

          <button
            type="button"
            onClick={handleGenerateCode}
            disabled={generating}
            className="mt-3 w-full rounded-lg bg-amber-600 px-4 py-2 font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
          >
            {generating
              ? "Generating..."
              : token
              ? "Generate New Code"
              : "Generate Code"}
          </button>
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {showDeleteConfirm && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="font-semibold text-red-800">Delete this quiz?</p>

          <p className="mt-1 text-sm text-red-600">
            Are you sure you want to delete &quot;{name}&quot;? This action
            cannot be undone.
          </p>

          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="flex-1 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {deleting ? "Deleting..." : "Yes, Delete"}
            </button>

            <button
              type="button"
              onClick={() => setShowDeleteConfirm(false)}
              disabled={deleting}
              className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ACTION BUTTONS */}
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => navigate(`/dashboard/${quizId}/start`)}
          className="flex-1 rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700"
        >
          Give Test →
        </button>

        <button
          type="button"
          onClick={() => copyText(quizId, "id", "Unable to copy Quiz ID")}
          className="rounded-lg bg-slate-100 px-4 py-2.5 font-semibold text-slate-700 hover:bg-slate-200"
        >
          {copied === "id" ? "Copied!" : "Copy Quiz ID"}
        </button>

        {!showDeleteConfirm && (
          <button
            type="button"
            onClick={() => {
              setError("");
              setShowDeleteConfirm(true);
            }}
            className="rounded-lg bg-red-100 px-4 py-2.5 font-semibold text-red-700 hover:bg-red-200"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default MyQuizBar;