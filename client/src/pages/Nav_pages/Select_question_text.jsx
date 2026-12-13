import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const Select_question_text = () => {
  const location = useLocation();
  const questions = location.state?.questions || [];

  const [options, setOptions] = useState(() =>
    new Array(questions.length).fill(-1)
  );
  const [score, setScore] = useState(-1);
  const [submitted, setSubmitted] = useState(false);
  const [showCorrectAnswers, setShowCorrectAnswers] = useState(false);

  const getCorrectIndex = (question) =>
    question.options.findIndex((o) => o.isCorrect);

  const submit = () => {
    const unanswered = options.filter((o) => o === -1).length;

    if (
      unanswered > 0 &&
      !window.confirm(`${unanswered} question(s) unanswered. Submit anyway?`)
    ) {
      return;
    }

    const total = questions.reduce(
      (sum, q, i) => sum + (options[i] === getCorrectIndex(q) ? 1 : 0),
      0
    );

    setScore(total);
    setSubmitted(true);
  };

  const changeOption = (questionIndex, optionIndex) => {
    if (submitted) return;

    setOptions((prev) => {
      const temp = [...prev];
      temp[questionIndex] = optionIndex;
      return temp;
    });
  };

  const answeredCount = options.filter((o) => o !== -1).length;
  const unansweredCount = options.length - answeredCount;

  // Question status
  const getQuestionStatus = (index) => {
    if (options[index] === -1) return "Unattempted";

    if (submitted) {
      return getCorrectIndex(questions[index]) === options[index]
        ? "Correct"
        : "Wrong";
    }

    return "Attempted";
  };

  // Status badge styling
  const getStatusStyle = (status) => {
    switch (status) {
      case "Correct":
        return "bg-green-100 text-green-700";
      case "Wrong":
        return "bg-red-100 text-red-700";
      case "Attempted":
        return "bg-indigo-100 text-indigo-700";
      default:
        return "bg-yellow-50 text-yellow-700";
    }
  };

  const difficultyStyles = {
    easy: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    medium: "bg-amber-50 text-amber-700 ring-amber-200",
    hard: "bg-rose-50 text-rose-700 ring-rose-200",
  };

  const percent = questions.length
    ? Math.round((score / questions.length) * 100)
    : 0;

  const paletteStyles = {
    Correct: "bg-emerald-500 text-white",
    Wrong: "bg-rose-500 text-white",
    Attempted: "bg-indigo-600 text-white",
    Unattempted: "bg-white text-slate-500 ring-1 ring-slate-200 hover:ring-indigo-400",
  };

  const jumpTo = (index) =>
    document
      .getElementById(`question-${index}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-slate-50 to-white px-4 py-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        {questions.length === 0 ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 font-medium text-rose-700">
            ⚠️ No questions found. Please go back and select questions first.
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Sidebar */}
            <aside className="lg:sticky lg:top-[84px] lg:col-span-4">
              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-200/60">
                <p className="text-sm font-semibold text-slate-500">
                  {submitted ? "Your score" : "Your progress"}
                </p>
                <p className="mt-1 text-4xl font-extrabold text-slate-900">
                  {submitted ? score : answeredCount}
                  <span className="text-xl text-slate-400"> / {questions.length}</span>
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {submitted ? `${percent}% correct` : `${unansweredCount} left to answer`}
                </p>

                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                    style={{
                      width: `${submitted ? percent : (answeredCount / questions.length) * 100}%`,
                    }}
                  />
                </div>

                {/* Question navigator */}
                <div className="mt-5 grid max-h-56 grid-cols-6 gap-2 overflow-y-auto p-1">
                  {questions.map((q, i) => (
                    <button
                      key={q._id || i}
                      type="button"
                      onClick={() => jumpTo(i)}
                      aria-label={`Question ${i + 1}, ${getQuestionStatus(i)}`}
                      className={`aspect-square rounded-lg text-xs font-bold transition ${paletteStyles[getQuestionStatus(i)]}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    disabled={submitted}
                    onClick={submit}
                    className="w-full rounded-2xl bg-indigo-600 py-3.5 font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                  >
                    {submitted ? "Quiz submitted" : "Submit quiz"}
                  </button>
                  <button
                    disabled={!submitted || showCorrectAnswers}
                    onClick={() => setShowCorrectAnswers(true)}
                    className="w-full rounded-2xl border-2 border-indigo-100 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {showCorrectAnswers ? "Answers shown" : "Check answers"}
                  </button>
                </div>
              </div>
            </aside>

            {/* Questions */}
            <main className="space-y-5 lg:col-span-8">
              {questions.map((question, index) => {
                const status = getQuestionStatus(index);

                return (
                  <article
                    key={question._id || index}
                    id={`question-${index}`}
                    className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/50 sm:p-7"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mr-1 text-sm font-bold text-indigo-600">
                        Question {index + 1}
                      </span>
                      {question.subject && (
                        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold capitalize text-indigo-700">
                          {question.subject}
                        </span>
                      )}
                      {question.difficulty && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ${
                            difficultyStyles[question.difficulty.toLowerCase()] ||
                            "bg-slate-50 text-slate-600 ring-slate-200"
                          }`}
                        >
                          {question.difficulty}
                        </span>
                      )}
                      <span className={`ml-auto rounded-full px-3 py-1 text-xs font-bold ${getStatusStyle(status)}`}>
                        {status}
                      </span>
                    </div>

                    <p className="mt-4 text-lg font-semibold leading-relaxed text-slate-900">
                      {question.question}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {question.options.map((option, idx) => {
                        const isSelected = options[index] === idx;
                        const isCorrect = showCorrectAnswers && option.isCorrect;
                        const isWrong = showCorrectAnswers && isSelected && !option.isCorrect;

                        const [box, bubble] = isCorrect
                          ? ["border-emerald-500 bg-emerald-50", "bg-emerald-500 text-white"]
                          : isWrong
                            ? ["border-rose-500 bg-rose-50", "bg-rose-500 text-white"]
                            : isSelected
                              ? ["border-indigo-500 bg-indigo-50", "bg-indigo-600 text-white"]
                              : ["border-slate-200", "bg-slate-100 text-slate-500"];

                        return (
                          <label
                            key={idx}
                            className={`flex items-center gap-3 rounded-2xl border-2 p-3.5 transition focus-within:ring-2 focus-within:ring-indigo-300 ${box} ${
                              submitted ? "cursor-default" : "cursor-pointer hover:border-indigo-300"
                            }`}
                          >
                            <input
                              type="radio"
                              name={`n${index}`}
                              checked={isSelected}
                              disabled={submitted}
                              onChange={() => changeOption(index, idx)}
                              className="sr-only"
                            />
                            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${bubble}`}>
                              {isCorrect ? "✓" : isWrong ? "✕" : String.fromCharCode(65 + idx)}
                            </span>
                            <span className="text-sm font-medium text-slate-700">
                              {option.text}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    {showCorrectAnswers && (
                      <div className="mt-5 rounded-2xl border-l-4 border-indigo-500 bg-indigo-50/60 p-5">
                        <h3 className="font-bold text-indigo-900">💡 Explanation</h3>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                          {question.explanation || "No explanation available for this question."}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </main>
          </div>
        )}
      </div>
    </div>
  );
};

export default Select_question_text;