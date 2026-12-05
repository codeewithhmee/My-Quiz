
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const MyQuizBar = ({
  author,
  description,
  difficulty,
  name,
  quizId,
  visibility,
  onDelete
}) => {
  const navigate = useNavigate();

  const [token, setToken] = useState("");
  const [generating, setGenerating] = useState(false);

  const BASE_URL = "http://localhost:5000";

  const handleGenerateCode = async () => {
    try {
      setGenerating(true);

      const res = await fetch(
        `${BASE_URL}/api/quiz/generate-private-token`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ quizId })
        }
      );

      const result = await res.json();

      if (result.success) {
        setToken(result.token);
      } else {
        alert(result.message || "Failed to generate code");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(token);
      alert("Code copied!");
    } catch (error) {
      alert("Unable to copy code");
    }
  };

  const handleCopyQuizId = async () => {
    try {
      await navigator.clipboard.writeText(quizId);
      alert("Quiz ID copied!");
    } catch (error) {
      alert("Unable to copy Quiz ID");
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
        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
          visibility === "private"
            ? "bg-amber-100 text-amber-700"
            : "bg-green-100 text-green-700"
        }`}>
          {visibility || "Public"}
        </span>
      </div>

      <p className="mb-4 text-sm text-slate-600">{description}</p>

      <div className="flex items-center gap-2 border-t pt-4">
        <img
          src={author?.image}
          alt={author?.name}
          className="h-8 w-8 rounded-full object-cover"
        />
        <span className="text-sm font-medium text-slate-700">
          {author?.name}
        </span>
      </div>

      {/* PRIVATE QUIZ CODE */}
      {visibility === "private" && (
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
                  className="min-w-0 flex-1 rounded-lg border bg-white px-3 py-2 text-sm"
                />

                <button
                  onClick={handleCopy}
                  className="rounded-lg bg-amber-600 px-3 py-2 text-sm font-semibold text-white"
                >
                  Copy
                </button>
              </div>
            </>
          ) : (
            <p className="text-sm text-amber-800">
              Generate a code to let students join this private quiz.
            </p>
          )}

          <button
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

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={() => navigate(`/dashboard/${quizId}/start`)}
          className="flex-1 rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white"
        >
          Give Test →
        </button>

        <button
          onClick={handleCopyQuizId}
          className="rounded-lg bg-slate-100 px-4 py-2.5 font-semibold text-slate-700 hover:bg-slate-200"
        >
          Copy Quiz ID
        </button>

        <button
          onClick={() => onDelete(quizId)}
          className="rounded-lg bg-red-100 px-4 py-2.5 font-semibold text-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default MyQuizBar;
