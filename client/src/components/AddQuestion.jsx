
import React, { useState, useEffect } from "react";

const AddQuestion = ({
  onAddQuestion,
  onSaveQuiz,
  questionCount = 0,
  isSaving = false,
}) => {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [option, setOptions] = useState(["", "", "", ""]);
  const [correctans, setCorrectans] = useState(null);
  const [error, setError] = useState("");

  // Auto-hide error bar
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

    if (
      !topic.trim() ||
      option.some((opt) => !opt.trim()) ||
      correctans === null
    ) {
      setError(
        "Oops! Add the question, fill in all four answers, and pick the correct one."
      );
      return;
    }

    setError("");

    const newQuestion = {
      topic: topic.trim(),
      explanation: explanation.trim(),
      options: option.map((text, index) => ({
        text: text.trim(),
        isCorrect: index === Number(correctans),
      })),
    };

    onAddQuestion(newQuestion);

    // Reset form
    setTopic("");
    setExplanation("");
    setOptions(["", "", "", ""]);
    setCorrectans(null);
  };

  // Save quiz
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

        {/* Explanation */}
        <div>
          <label
            htmlFor="explanation"
            className="block text-sm font-medium text-slate-800 mb-2"
          >
            Explanation
            <span className="ml-2 text-xs font-normal text-slate-400">
              (Optional)
            </span>
          </label>

          <textarea
            id="explanation"
            placeholder="Explain why this answer is correct. You can include formulas, concepts, and detailed reasoning..."
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            rows="4"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 outline-none resize-y transition hover:border-slate-300 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          />

          <p className="mt-2 text-xs text-slate-400">
            This explanation will be shown to students after they submit their quiz and check answers.
          </p>
        </div>

      </div>

      {/* Error bar */}
      {error && (
        <div className="px-6 md:px-8 pb-5">
          <div
            role="alert"
            className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 shadow-sm"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              ⚠
            </span>

            <p className="flex-1 text-sm font-medium text-rose-800">
              {error}
            </p>

            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
              className="shrink-0 rounded-md p-1 text-rose-400 transition hover:bg-rose-100 hover:text-rose-600"
            >
              ✕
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
          + Add question
        </button>

      </div>
    </form>
  );
};

export default AddQuestion;
