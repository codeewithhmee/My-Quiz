import React, { useState, useEffect } from "react";

const AddQuestion = ({
  onAddQuestion,
  onSaveQuiz,
  questionCount = 0,
  isSaving = false,
}) => {
  const [topic, setTopic] = useState("");
  const [option, setOptions] = useState(["", "", "", ""]);
  const [correctans, setCorrectans] = useState(null);
  const [error, setError] = useState("");

  // Auto-hide the error bar after a few seconds
  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(""), 2000);
    return () => clearTimeout(t);
  }, [error]);

  const setOpt = (e) => {
    const tempOptions = [...option];
    tempOptions[Number(e.target.id)] = e.target.value;
    setOptions(tempOptions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic.trim() || option.some((opt) => !opt.trim()) || correctans === null) {
      setError("Oops! Add the question, fill in all four answers, and pick the correct one.");
      return;
    }

    setError("");

    const newQuestion = {
      topic,
      options: option.map((text, index) => ({
        text,
        isCorrect: index === Number(correctans),
      })),
    };

    onAddQuestion(newQuestion);

    setTopic("");
    setOptions(["", "", "", ""]);
    setCorrectans(null);
  };

  // Save button: Add_Quiz returns an error message if something is missing
  const handleSave = async () => {
    const msg = await onSaveQuiz();
    setError(typeof msg === "string" ? msg : "");
  };

  const filled = option.filter((o) => o.trim()).length;

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl mx-auto bg-white rounded-2xl ring-1 ring-slate-900/5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)] overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 px-6 md:px-8 pt-7 pb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 tracking-tight">
            New question
          </h2>
          <p className="text-sm text-slate-500 mt-1 max-w-md">
            Write the question, fill in four answers, then pick the correct one.
          </p>
        </div>

        <span className="shrink-0 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 tabular-nums">
          {filled}/4 answers
        </span>
      </div>

      <div className="px-6 md:px-8 pb-8 space-y-7">
        {/* Question */}
        <div>
          <label
            htmlFor="question"
            className="block text-sm font-medium text-slate-800 mb-2"
          >
            Question
          </label>

          <textarea
            id="question"
            placeholder="e.g. Which hook is used to manage state in React?"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            rows="3"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 outline-none resize-none transition hover:border-slate-300 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          />
        </div>

        {/* Options */}
        <fieldset>
          <div className="flex items-baseline justify-between mb-3">
            <legend className="text-sm font-medium text-slate-800">
              Answers
            </legend>
            <span className="text-xs text-slate-500">
              Choose the correct one
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {option.map((opt, index) => {
              const isSelected = correctans === String(index);
              const letter = String.fromCharCode(65 + index);

              return (
                <div
                  key={index}
                  className={`group rounded-xl border p-3.5 transition ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/50 ring-4 ring-emerald-500/10"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 shrink-0 flex items-center justify-center rounded-lg text-sm font-semibold transition ${
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {letter}
                    </span>

                    <input
                      id={String(index)}
                      value={opt}
                      onChange={setOpt}
                      placeholder={`Option ${letter}`}
                      aria-label={`Option ${letter}`}
                      type="text"
                      className="w-full min-w-0 rounded-lg border border-transparent bg-transparent px-2 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />
                  </div>

                  <label
                    className={`mt-3 ml-11 inline-flex items-center gap-2 cursor-pointer text-xs font-medium transition ${
                      isSelected
                        ? "text-emerald-700"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="option"
                      value={String(index)}
                      checked={isSelected}
                      onChange={(e) => setCorrectans(e.target.value)}
                      className="accent-emerald-600 w-4 h-4"
                    />
                    {isSelected ? "Correct answer" : "Mark as correct"}
                  </label>
                </div>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Error bar */}
      {error && (
        <div className="px-6 md:px-8 pb-5">
          <div
            role="alert"
            className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 shadow-sm"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            </span>

            <p className="flex-1 text-sm font-medium text-rose-800">{error}</p>

            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
              className="shrink-0 rounded-md p-1 text-rose-400 transition hover:bg-rose-100 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 px-6 md:px-8 py-4 border-t border-slate-100 bg-slate-50/70">
        {onSaveQuiz && (
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:bg-black focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              <svg
                className="w-4 h-4 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
                <path d="M17 21v-8H7v8M7 3v5h8" />
              </svg>
            )}
            {isSaving ? "Saving…" : "Save quiz"}
            {!isSaving && questionCount > 0 && (
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs tabular-nums">
                {questionCount}
              </span>
            )}
          </button>
        )}

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:bg-indigo-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add question
        </button>
      </div>
    </form>
  );
};

export default AddQuestion;