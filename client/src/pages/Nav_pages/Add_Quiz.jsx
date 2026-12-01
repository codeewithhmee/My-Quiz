import React, { useState, useEffect } from "react";
import AddQuestion from "../../components/AddQuestion";

const BASE_URL = "http://localhost:5000";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition hover:border-slate-300 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const labelClass = "block text-sm font-medium text-slate-800 mb-2";

const cardClass =
  "bg-white rounded-2xl ring-1 ring-slate-900/5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)]";

// POST the quiz to the backend. Resolves with the parsed response,
// or throws an Error whose message is safe to show to the user.
const createQuizRequest = async (payload) => {
  let res;
  try {
    res = await fetch(`${BASE_URL}/api/quiz/generate-quiz`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Can't reach the server. Check your connection and try again.",
    );
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok || data.success === false) {
    if (res.status === 401) {
      throw new Error("Your session has expired. Please log in again.");
    }
    throw new Error(
      data.message || "Something went wrong while saving. Please try again.",
    );
  }

  return data;
};

const Add_Quiz = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [visibility, setVisibility] = useState("public");
  const [questions, setQuestions] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  // Auto-hide the success bar
  useEffect(() => {
    if (!savedMessage) return;
    const t = setTimeout(() => setSavedMessage(""), 3000);
    return () => clearTimeout(t);
  }, [savedMessage]);

  // Receive a question from AddQuestion
  const handleAddQuestion = (newQuestion) => {
    setQuestions((prev) => [...prev, newQuestion]);
  };

  // Save the whole quiz (details + questions).
  // Returns an error message (shown in AddQuestion's error bar) or null on success.
  const handleSaveQuiz = async () => {
    if (isSaving) return null;
    if (!name.trim()) return "Give your quiz a name before saving.";
    if (questions.length === 0)
      return "Add at least one question before saving.";

    const quiz = {
      name: name.trim(),
      description: description.trim(),
      difficulty,
      visibility,
      questions,
    };

    setIsSaving(true);
    try {
      const data = await createQuizRequest(quiz);

      // Success: confirm and reset the builder
      setSavedMessage(data.message || "Quiz successfully created");
      setName("");
      setDescription("");
      setDifficulty("medium");
      setVisibility("public");
      setQuestions([]);
      return null;
    } catch (error) {
      return error.message;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100/70 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page heading */}
        <header className="mb-8">
          <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">
            Create quiz
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Set up the quiz details on the left, then add your questions.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 lg:gap-8 items-start">
          {/* LEFT: Quiz details (~30%) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-8">
            <section className={`${cardClass} overflow-hidden`}>
              <div className="px-6 pt-6 pb-2">
                <h2 className="text-lg font-semibold text-slate-900 tracking-tight">
                  Quiz details
                </h2>
              </div>

              <div className="px-6 pt-4 pb-6 space-y-5">
                <div>
                  <label htmlFor="quiz-name" className={labelClass}>
                    Quiz name
                  </label>
                  <input
                    id="quiz-name"
                    type="text"
                    placeholder="Quiz name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="quiz-description" className={labelClass}>
                    Description
                  </label>
                  <textarea
                    id="quiz-description"
                    placeholder="What is this quiz about?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="4"
                    className={`${inputClass} resize-none leading-relaxed`}
                  />
                </div>

                <div>
                  <label htmlFor="quiz-difficulty" className={labelClass}>
                    Difficulty
                  </label>
                  <select
                    id="quiz-difficulty"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3">
                  <div className="min-w-0">
                    <span
                      id="quiz-visibility-label"
                      className="block text-sm font-medium text-slate-800"
                    >
                      {visibility === "public" ? "Public" : "Private"}
                    </span>
                    <span className="block text-xs text-slate-500 mt-0.5">
                      {visibility === "public"
                        ? "Anyone can find and take this quiz."
                        : "Only you can see this quiz."}
                    </span>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={visibility === "public"}
                    aria-labelledby="quiz-visibility-label"
                    onClick={() =>
                      setVisibility((v) =>
                        v === "public" ? "private" : "public",
                      )
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 ${
                      visibility === "public" ? "bg-indigo-600" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                        visibility === "public"
                          ? "translate-x-[22px]"
                          : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </section>
          </aside>

          {/* RIGHT: Adding questions (~70%) */}
          <main className="lg:col-span-7 space-y-8 min-w-0">
            {/* Success bar */}
            {savedMessage && (
              <div
                role="status"
                className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <p className="flex-1 text-sm font-medium text-emerald-800">
                  {savedMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setSavedMessage("")}
                  aria-label="Dismiss message"
                  className="shrink-0 rounded-md p-1 text-emerald-400 transition hover:bg-emerald-100 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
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
            )}

            {/* Add question form */}
            <AddQuestion
              onAddQuestion={handleAddQuestion}
              onSaveQuiz={handleSaveQuiz}
              questionCount={questions.length}
              isSaving={isSaving}
            />

            {/* Added questions */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
                  Added questions
                </h3>
                <span className="text-xs font-medium bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/10 px-2.5 py-1 rounded-full tabular-nums">
                  {questions.length}{" "}
                  {questions.length === 1 ? "question" : "questions"}
                </span>
              </div>

              {questions.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 py-12 px-6 text-center">
                  <p className="text-sm font-medium text-slate-700">
                    No questions yet
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    Fill in the form above and select Add question.
                  </p>
                </div>
              )}

              {questions.map((question, index) => (
                <article key={index} className={`${cardClass} p-5 md:p-6`}>
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 shrink-0 flex items-center justify-center rounded-lg bg-indigo-600 text-white text-xs font-semibold tabular-nums">
                      {index + 1}
                    </span>
                    <h4 className="text-sm md:text-base font-medium text-slate-900 leading-snug pt-0.5">
                      {question.topic}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4 sm:pl-10">
                    {question.options.map((option, i) => (
                      <p
                        key={i}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm ${
                          option.isCorrect
                            ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-medium"
                            : "border-slate-200 bg-white text-slate-700"
                        }`}
                      >
                        <span className="min-w-0 break-words">
                          <span
                            className={`mr-2 font-semibold ${
                              option.isCorrect
                                ? "text-emerald-600"
                                : "text-slate-400"
                            }`}
                          >
                            {String.fromCharCode(65 + i)}
                          </span>
                          {option.text}
                        </span>
                        {option.isCorrect && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-4 h-4 shrink-0 text-emerald-600"
                            aria-label="Correct answer"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        )}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Add_Quiz;