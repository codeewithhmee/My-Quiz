
import React, { useState, useEffect } from "react";
import QuizBar from "../../components/QuizBar";

const BASE_URL = "http://localhost:5000";

// Quiz Card Skeleton
const QuizSkeleton = () => {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Author */}
      <div className="mb-5 flex items-center gap-3">
        <div className="h-10 w-10 shrink-0 rounded-full bg-slate-200" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-28 rounded bg-slate-200" />
          <div className="h-2.5 w-20 rounded bg-slate-200" />
        </div>
      </div>

      {/* Quiz Name */}
      <div className="mb-3 h-5 w-3/4 rounded bg-slate-200" />

      {/* Description */}
      <div className="mb-2 h-3 w-full rounded bg-slate-200" />
      <div className="mb-5 h-3 w-2/3 rounded bg-slate-200" />

      {/* Difficulty and Visibility */}
      <div className="mb-5 flex gap-2">
        <div className="h-6 w-20 rounded-full bg-slate-200" />
        <div className="h-6 w-16 rounded-full bg-slate-200" />
      </div>

      {/* Bottom Action */}
      <div className="h-10 w-full rounded-xl bg-slate-200" />
    </div>
  );
};

// Full Page Skeleton
const QuizListSkeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, index) => (
          <QuizSkeleton key={index} />
        ))}
      </div>

      {/* Pagination Skeleton */}
      <div className="mt-10 flex items-center justify-center gap-5">
        <div className="h-10 w-28 rounded-lg bg-slate-200" />
        <div className="h-4 w-28 rounded bg-slate-200" />
        <div className="h-10 w-24 rounded-lg bg-slate-200" />
      </div>
    </div>
  );
};

const All_Quizes = () => {
  const [quizes, setQuizes] = useState([]);
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalQuizzes: 0,
    hasNextPage: false,
  });

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [query, difficulty]);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams();

        if (query.trim()) {
          params.set("name", query.trim());
        }

        if (difficulty) {
          params.set("difficulty", difficulty);
        }

        params.set("page", page);

        const res = await fetch(
          `${BASE_URL}/api/quiz/get-all-quizes?${params}`,
          {
            credentials: "include",
          }
        );

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch quizzes");
        }

        setQuizes(result.quizzes || []);
        setPagination(result.pagination);
      } catch (error) {
        console.error("Fetch quizzes:", error);
      } finally {
        setLoading(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [query, difficulty, page]);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <span className="rounded-full bg-indigo-100 px-4 py-1.5 text-xs font-bold tracking-wider text-indigo-700">
            EXPLORE
          </span>

          <h1 className="mt-4 text-3xl font-bold text-slate-800">
            Explore Quizzes
          </h1>

          <p className="mt-2 text-slate-500">
            Discover quizzes and test your knowledge.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            placeholder="Search quizzes by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500 sm:flex-1"
          />

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
          >
            <option value="">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        {/* Quiz List */}
        {loading ? (
          <QuizListSkeleton />
        ) : quizes.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
            <p className="text-lg font-semibold text-slate-700">
              No quizzes found
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or difficulty.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {quizes.map((quiz) => (
                <QuizBar
                  key={quiz._id}
                  author={quiz.author}
                  description={quiz.description}
                  difficulty={quiz.difficulty}
                  name={quiz.name}
                  quizId={quiz._id}
                  visibility={quiz.visibility}
                  isSaved={quiz.isSaved}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-10 flex items-center justify-center gap-5">
              <button
                disabled={page === 1 || loading}
                onClick={() => setPage((prev) => prev - 1)}
                className="rounded-lg border border-slate-300 bg-white px-5 py-2 font-semibold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Previous
              </button>

              <span className="text-sm font-semibold text-slate-600">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>

              <button
                disabled={!pagination.hasNextPage || loading}
                onClick={() => setPage((prev) => prev + 1)}
                className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default All_Quizes;
