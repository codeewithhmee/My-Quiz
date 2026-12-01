import React from "react";
import { useNavigate } from "react-router-dom";

const QuizBar = ({ author, description, difficulty, name, quizId }) => {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-blue-900">{name}</h2>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
          {difficulty}
        </span>
      </div>

      <p className="mb-6 text-sm text-slate-500">{description}</p>

      <div className="flex items-center gap-3 border-t border-slate-200 pt-4">
        <img
          src={author?.image}
          alt={author?.name}
          className="h-8 w-8 rounded-full border border-slate-200 object-cover"
        />
        <span className="text-sm font-semibold text-slate-800">
          {author?.name}
        </span>
      </div>

      <button
        onClick={() => navigate(`/dashboard/${quizId}/start`)}
        className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        Give Test →
      </button>
    </div>
  );
};

export default QuizBar;