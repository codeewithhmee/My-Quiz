
import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Reusable skeleton block
const Skeleton = ({ className = "" }) => (
  <div
    className={`animate-pulse rounded-lg bg-slate-200 ${className}`}
  />
);

// Complete quiz loading skeleton
const QuizSkeleton = () => {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header Skeleton */}
        <div className="mb-8">
          <Skeleton className="h-7 w-36 rounded-full" />
          <Skeleton className="mt-5 h-9 w-72 max-w-full" />
          <Skeleton className="mt-3 h-4 w-80 max-w-full" />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

          {/* Sidebar Skeleton */}
          <aside className="space-y-5 lg:sticky lg:top-6 lg:col-span-4">

            {/* Score Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="mt-5 h-10 w-36" />
              <Skeleton className="mt-3 h-4 w-48" />
            </div>

            {/* Progress Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <Skeleton className="h-5 w-32" />

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="mt-5 flex items-center justify-between"
                >
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-8" />
                </div>
              ))}

              <Skeleton className="mt-5 h-2 w-full rounded-full" />
              <Skeleton className="mt-3 h-3 w-40" />
            </div>

            {/* Buttons */}
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <Skeleton className="h-12 w-full rounded-xl" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
          </aside>

          {/* Question Skeletons */}
          <main className="space-y-5 lg:col-span-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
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
};

const Give_Quiz = () => {
  const [quiz, setQuiz] = useState([]);
  const [options, setOptions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(-1);
  const [errormsg, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [nameofQuiz, setNameofQuiz] = useState("");
  const [showCorrectAnswers, setShowCorrectAnswers] = useState(false);
  const [loading, setLoading] = useState(true);

  const { quizId } = useParams();
  const location = useLocation();
  const token = location.state?.token;

  useEffect(() => {
    let cancelled = false;

    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${BASE_URL}/api/quiz/${quizId || ""}/start`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token }),
          credentials: "include",
        });

        const result = await res.json();

        if (cancelled) return;

        if (!result.success) {
          setError(result.message || "Unable to load quiz.");
          return;
        }

        setError("");
        setQuiz(result.quiz.questions);
        setNameofQuiz(result.quiz.name);
        setOptions(new Array(result.quiz.questions.length).fill(-1));
      } catch (error) {
        console.log(error);

        if (!cancelled) {
          setError("Unable to load quiz. Please try again.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchQuestions();

    return () => {
      cancelled = true;
    };
  }, [quizId, token]);

  const submit = async () => {
    const unanswered = options.filter((o) => o === -1).length;

    if (
      unanswered > 0 &&
      !window.confirm(
        `${unanswered} question(s) unanswered. Submit anyway?`
      )
    ) {
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/api/quiz/${quizId || ""}/submit`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ options, token }),
      });

      const result = await res.json();

      if (!result.success) {
        setError(result.message);
        return;
      }

      setError("");
      setSubmitted(true);
      setAnswers(result.answers);
      setScore(result.score);
    } catch (error) {
      console.log(error);
      setError("Unable to submit quiz. Please try again.");
    }
  };

  const checkAnswers = () => {
    if (!submitted) {
      alert("Submit the quiz first to check answers.");
      return;
    }

    setShowCorrectAnswers(true);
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
  const unansweredCount = options.filter((o) => o === -1).length;

  const getQuestionStatus = (index) => {
    if (options[index] === -1) return "Unattempted";

    if (submitted) {
      return answers[index]?.correctAnswer === options[index]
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

  // Show skeleton while fetching quiz
  if (loading) {
    return <QuizSkeleton />;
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
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700">
            <span className="text-xl">⚠️</span>
            <p className="font-medium">{errormsg}</p>
          </div>
        )}

        {!errormsg && (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

            {/* LEFT SIDEBAR */}
            <aside className="space-y-5 lg:sticky lg:top-6 lg:col-span-4">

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
                        ? Math.round((score / quiz.length) * 100)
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
                  disabled={submitted || quiz.length === 0}
                  onClick={submit}
                  className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-400 disabled:opacity-60"
                >
                  {submitted ? "Quiz Submitted" : "Submit Quiz"}
                </button>

                <button
                  disabled={!submitted}
                  onClick={checkAnswers}
                  className="w-full rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-3.5 font-semibold text-indigo-700 transition hover:bg-indigo-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {showCorrectAnswers ? "Answers Checked" : "Check Answers"}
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
                    key={index}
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
                        className={`ml-auto shrink-0 rounded-full px-3 py-1 text-xs font-bold ${getStatusStyle(status)}`}
                      >
                        {status}
                      </span>
                    </div>

                    {/* Options */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {question.options.map((option, idx) => {
                        const label =
                          typeof option === "string"
                            ? option
                            : option.text;

                        const isSelected = options[index] === idx;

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
                            key={idx}
                            className={`flex items-center gap-3 rounded-xl border p-4 transition ${
                              submitted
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
                              disabled={submitted}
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
                      })}
                    </div>

                    {/* Explanation Panel */}
                    {showCorrectAnswers && (
                      <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-5">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="text-xl">💡</span>

                          <h3 className="font-bold text-blue-900">
                            Explanation
                          </h3>
                        </div>

                        {answers[index]?.explanation ? (
                          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                            {answers[index].explanation}
                          </p>
                        ) : (
                          <p className="text-sm italic text-slate-500">
                            No explanation available for this question.
                          </p>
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

export default Give_Quiz;
