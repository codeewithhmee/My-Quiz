
import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
} from "react";
import { useParams, useLocation } from "react-router-dom";

const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

// ============================================
// SKELETON COMPONENTS
// ============================================

const Skeleton = ({ className = "" }) => (
  <div
    className={`animate-pulse rounded-lg bg-slate-200 ${className}`}
  />
);

const RealQuizSkeleton = () => (
  <div
    className="min-h-screen bg-slate-100 px-4 py-8"
    role="status"
    aria-label="Loading quiz"
    aria-busy="true"
  >
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <Skeleton className="h-7 w-36 rounded-full" />
        <Skeleton className="mt-5 h-9 w-72 max-w-full" />
        <Skeleton className="mt-3 h-4 w-80 max-w-full" />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-6 lg:col-span-4">
          {/* Timer */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="mt-5 h-10 w-36" />
            <Skeleton className="mt-3 h-4 w-56 max-w-full" />
          </div>

          {/* Score */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-5 h-10 w-36" />
            <Skeleton className="mt-3 h-4 w-48" />
          </div>

          {/* Progress */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <Skeleton className="h-5 w-32" />

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="mt-5 flex justify-between"
              >
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-8" />
              </div>
            ))}

            <Skeleton className="mt-5 h-2 w-full rounded-full" />
            <Skeleton className="mt-3 h-3 w-40" />
          </div>

          {/* Buttons */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
            <Skeleton className="h-12 w-full rounded-xl" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </aside>

        {/* Question Skeletons */}
        <main className="space-y-5 lg:col-span-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="mb-6 flex items-center gap-3">
                <Skeleton className="h-9 w-9 shrink-0 rounded-xl" />
                <Skeleton className="h-5 w-3/4 max-w-md" />
                <Skeleton className="ml-auto h-6 w-20 rounded-full" />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[1, 2, 3, 4].map((option) => (
                  <div
                    key={option}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 p-4"
                  >
                    <Skeleton className="h-4 w-4 shrink-0 rounded-full" />
                    <Skeleton
                      className={`h-4 ${
                        option % 2 === 0 ? "w-3/4" : "w-1/2"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  </div>
);

// ============================================
// TIME FORMATTER
// ============================================

const formatTime = (seconds) => {
  if (seconds === null) return "--:--";

  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remaining
  ).padStart(2, "0")}`;
};

// ============================================
// ISOLATED QUIZ TIMER
// ============================================

const QuizTimer = React.memo(
  ({
    endsAt,
    submitted,
    onOneSecondLeft,
    onDeadlineError,
  }) => {
    const [remainingSeconds, setRemainingSeconds] =
      useState(null);

    const [timeExpired, setTimeExpired] = useState(false);

    const triggeredRef = useRef(false);

    useEffect(() => {
      triggeredRef.current = false;
      setTimeExpired(false);
      setRemainingSeconds(null);
    }, [endsAt]);

    useEffect(() => {
      if (!endsAt || submitted) return;

      const deadline = new Date(endsAt).getTime();

      if (Number.isNaN(deadline)) {
        onDeadlineError?.("Invalid quiz deadline received.");
        return;
      }

      const tick = () => {
        const remainingMs = deadline - Date.now();

        const remaining = Math.max(
          0,
          Math.ceil(remainingMs / 1000)
        );

        setRemainingSeconds((prev) =>
          prev === remaining ? prev : remaining
        );

        if (
          remainingMs <= 1000 &&
          !triggeredRef.current
        ) {
          triggeredRef.current = true;
          setTimeExpired(true);
          onOneSecondLeft?.();
        }
      };

      tick();

      const id = setInterval(tick, 250);

      return () => clearInterval(id);
    }, [
      endsAt,
      submitted,
      onOneSecondLeft,
      onDeadlineError,
    ]);

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Time Remaining
        </p>

        <h2
          className={`mt-3 text-4xl font-bold tabular-nums ${
            timeExpired
              ? "text-red-600"
              : remainingSeconds !== null &&
                  remainingSeconds <= 60
                ? "text-orange-500"
                : "text-indigo-600"
          }`}
        >
          {formatTime(remainingSeconds)}
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {submitted
            ? "Quiz completed."
            : "The timer is synchronized with the lobby deadline."}
        </p>
      </div>
    );
  }
);

// ============================================
// MAIN COMPONENT
// ============================================

const GiveRealQuiz = () => {
  const { lobbyId } = useParams();
  const { state } = useLocation();

  const initialEndsAt = state?.endsAt ?? null;

  const [quiz, setQuiz] = useState([]);
  const [options, setOptions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(-1);

  const [errormsg, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [nameofQuiz, setNameofQuiz] = useState("");
  const [showCorrectAnswers, setShowCorrectAnswers] =
    useState(false);

  const [visibleExplanations, setVisibleExplanations] =
    useState({});

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);
  const [endsAt, setEndsAt] = useState(initialEndsAt);

  const optionsRef = useRef(options);
  optionsRef.current = options;

  const submittedRef = useRef(submitted);
  submittedRef.current = submitted;

  const submittingRef = useRef(submitting);
  submittingRef.current = submitting;

  const autoSubmittedRef = useRef(false);

  // ============================================
  // FETCH QUESTIONS
  // ============================================

  useEffect(() => {
    let cancelled = false;

    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        autoSubmittedRef.current = false;
        setTimeExpired(false);

        const res = await fetch(
          `${BASE_URL}/api/lobby/${lobbyId}/fetch-question`,
          {
            method: "POST",
            credentials: "include",
          }
        );

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(
            result.message || "Failed to fetch questions"
          );
        }

        if (cancelled) return;

        const questions = result.quiz?.questions || [];

        const initialOpts = new Array(
          questions.length
        ).fill(-1);

        setQuiz(questions);
        setNameofQuiz(result.quiz?.name || "");
        setOptions(initialOpts);

        optionsRef.current = initialOpts;

        setEndsAt(
          result.lobby?.endsAt ?? initialEndsAt
        );
      } catch (error) {
        console.error("Error fetching questions:", error);

        if (!cancelled) {
          setError(
            error.message ||
              "Unable to load quiz. Please try again."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (lobbyId) {
      fetchQuestions();
    } else {
      setError("Lobby ID is missing.");
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [lobbyId, initialEndsAt]);

  // ============================================
  // SUBMIT QUIZ
  // ============================================

  const submit = useCallback(
    async ({ auto = false } = {}) => {
      if (!lobbyId) {
        setError("Lobby ID is missing.");
        return;
      }

      if (
        submittedRef.current ||
        submittingRef.current
      ) {
        return;
      }

      const currentOptions = optionsRef.current;

      const unanswered = currentOptions.filter(
        (option) => option === -1
      ).length;

      if (
        !auto &&
        unanswered > 0 &&
        !window.confirm(
          `${unanswered} question(s) unanswered. Submit anyway?`
        )
      ) {
        return;
      }

      try {
        submittingRef.current = true;
        setSubmitting(true);
        setError("");

        const res = await fetch(
          `${BASE_URL}/api/lobby/${lobbyId}/submit`,
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              options: currentOptions,
            }),
          }
        );

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(
            result.message || "Failed to submit quiz"
          );
        }

        submittedRef.current = true;

        setSubmitted(true);
        setAnswers(result.answers || []);
        setScore(result.score ?? 0);
        setVisibleExplanations({});
      } catch (error) {
        console.error("Error submitting quiz:", error);

        setError(
          error.message ||
            "Unable to submit quiz. Please try again."
        );

        if (auto) {
          autoSubmittedRef.current = false;
        }
      } finally {
        submittingRef.current = false;
        setSubmitting(false);
      }
    },
    [lobbyId]
  );

  // ============================================
  // AUTOMATIC SUBMISSION
  // ============================================

  const handleOneSecondLeft = useCallback(() => {
    setTimeExpired(true);

    if (
      !submittedRef.current &&
      !submittingRef.current &&
      !autoSubmittedRef.current
    ) {
      autoSubmittedRef.current = true;
      submit({ auto: true });
    }
  }, [submit]);

  // ============================================
  // CHECK ANSWERS
  // ============================================

  const checkAnswers = () => {
    if (!submitted) {
      alert("Submit the quiz first to check answers.");
      return;
    }

    setShowCorrectAnswers(true);
  };

  // ============================================
  // TOGGLE EXPLANATION
  // ============================================

  const toggleExplanation = (index) => {
    setVisibleExplanations((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // ============================================
  // CHANGE OPTION
  // ============================================

  const changeOption = (questionIndex, optionIndex) => {
    if (submitted || timeExpired) return;

    setOptions((prev) => {
      const temp = [...prev];

      temp[questionIndex] = optionIndex;

      optionsRef.current = temp;

      return temp;
    });
  };

  const answeredCount = options.filter(
    (option) => option !== -1
  ).length;

  const unansweredCount =
    options.length - answeredCount;

  // ============================================
  // QUESTION STATUS
  // ============================================

  const getQuestionStatus = (index) => {
    if (options[index] === -1) {
      return "Unattempted";
    }

    if (submitted) {
      return answers[index]?.correctAnswer ===
        options[index]
        ? "Correct"
        : "Wrong";
    }

    return "Attempted";
  };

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

  // ============================================
  // RENDER
  // ============================================

  if (loading) {
    return <RealQuizSkeleton />;
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <span className="rounded-full bg-indigo-100 px-4 py-1.5 text-xs font-bold tracking-wider text-indigo-700">
            QUIZ CHALLENGE
          </span>

          <h1 className="mt-4 text-3xl font-bold text-slate-800">
            {nameofQuiz}
          </h1>

          <p className="mt-2 text-slate-500">
            Answer all questions and check your results.
          </p>
        </div>

        {/* Error Message */}
        {errormsg && (
          <div
            role="alert"
            className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700"
          >
            <span className="text-xl">⚠️</span>
            <p className="font-medium">{errormsg}</p>
          </div>
        )}

        {!errormsg && (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* LEFT SIDEBAR */}
            <aside className="space-y-5 lg:sticky lg:top-6 lg:col-span-4">
              {/* Timer */}
              <QuizTimer
                endsAt={endsAt}
                submitted={submitted}
                onOneSecondLeft={handleOneSecondLeft}
                onDeadlineError={setError}
              />

              {/* Score Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Your Score
                </p>

                {score === -1 ? (
                  <div className="mt-4">
                    <h2 className="text-4xl font-bold text-slate-800">
                      -- / {quiz.length}
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      Submit your quiz to see your score.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4">
                    <h2 className="text-4xl font-bold text-indigo-600">
                      {score} / {quiz.length}
                    </h2>

                    <p className="mt-2 font-medium text-indigo-600">
                      {quiz.length > 0
                        ? Math.round(
                            (score / quiz.length) * 100
                          )
                        : 0}
                      % Score
                    </p>
                  </div>
                )}
              </div>

              {/* Progress Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-slate-800">
                  Quiz Overview
                </h3>

                <div className="mt-4 flex justify-between text-sm">
                  <span className="text-slate-500">
                    Total Questions
                  </span>

                  <span className="font-bold text-slate-800">
                    {quiz.length}
                  </span>
                </div>

                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-slate-500">
                    Attempted
                  </span>

                  <span className="font-bold text-green-600">
                    {answeredCount}
                  </span>
                </div>

                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-slate-500">
                    Unattempted
                  </span>

                  <span className="font-bold text-red-600">
                    {unansweredCount}
                  </span>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{
                      width: `${
                        quiz.length
                          ? (answeredCount / quiz.length) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  {answeredCount} of {quiz.length} questions attempted
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <button
                  disabled={
                    submitted ||
                    submitting ||
                    quiz.length === 0 ||
                    timeExpired
                  }
                  onClick={() => submit()}
                  className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:opacity-60"
                >
                  {submitted
                    ? "Quiz Submitted"
                    : submitting
                      ? "Submitting..."
                      : "Submit Quiz"}
                </button>

                <button
                  disabled={!submitted}
                  onClick={checkAnswers}
                  className="w-full rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-3.5 font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {showCorrectAnswers
                    ? "Answers Checked"
                    : "Check Answers"}
                </button>
              </div>
            </aside>

            {/* RIGHT QUESTIONS SECTION */}
            <main className="space-y-5 lg:col-span-8">
              {quiz.map((question, index) => {
                const name = "n" + index;
                const status = getQuestionStatus(index);

                return (
                  <div
                    key={
                      question._id ??
                      question.id ??
                      index
                    }
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    {/* Question Header */}
                    <div className="mb-5 flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 font-bold text-indigo-700">
                        {index + 1}
                      </span>

                      <p className="pt-1 text-lg font-semibold text-slate-800">
                        {question.topic}
                      </p>

                      <span
                        className={`ml-auto shrink-0 rounded-full px-3 py-1 text-xs font-bold ${getStatusStyle(
                          status
                        )}`}
                      >
                        {status}
                      </span>
                    </div>

                    {/* Options */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {question.options.map(
                        (option, idx) => {
                          const label =
                            typeof option === "string"
                              ? option
                              : option.text;

                          const isSelected =
                            options[index] === idx;

                          const correctAnswer =
                            answers[index]?.correctAnswer;

                          const isCorrect =
                            showCorrectAnswers &&
                            correctAnswer === idx;

                          const isWrong =
                            showCorrectAnswers &&
                            isSelected &&
                            correctAnswer !== idx;

                          return (
                            <label
                              key={
                                option._id ??
                                option.id ??
                                idx
                              }
                              className={`flex items-center gap-3 rounded-xl border p-4 ${
                                submitted || timeExpired
                                  ? "cursor-default"
                                  : "cursor-pointer"
                              } ${
                                isCorrect
                                  ? "border-green-500 bg-green-50"
                                  : isWrong
                                    ? "border-red-500 bg-red-50"
                                    : isSelected
                                      ? "border-indigo-500 bg-indigo-50"
                                      : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                              }`}
                            >
                              <input
                                name={name}
                                type="radio"
                                checked={isSelected}
                                disabled={
                                  submitted || timeExpired
                                }
                                onChange={() =>
                                  changeOption(index, idx)
                                }
                                className="h-4 w-4 accent-indigo-600"
                              />

                              <span className="text-sm font-medium text-slate-700">
                                {label}
                              </span>

                              {isCorrect && (
                                <span className="ml-auto text-green-600">
                                  ✓
                                </span>
                              )}

                              {isWrong && (
                                <span className="ml-auto text-red-600">
                                  ✕
                                </span>
                              )}
                            </label>
                          );
                        }
                      )}
                    </div>

                    {/* Explanation */}
                    {showCorrectAnswers && (
                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            toggleExplanation(index)
                          }
                          className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                        >
                          {visibleExplanations[index]
                            ? "Hide Explanation"
                            : "View Explanation"}
                        </button>

                        {visibleExplanations[index] && (
                          <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
                            <h4 className="mb-2 font-semibold text-indigo-800">
                              Explanation
                            </h4>

                            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                              {answers[
                                index
                              ]?.explanation?.trim()
                                ? answers[index].explanation
                                : "No explanation available for this question."}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </main>
          </div>
        )}
      </div>
    </div>
  );
};

export default GiveRealQuiz;
