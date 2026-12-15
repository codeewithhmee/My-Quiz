
import React, { useEffect, useState } from "react";
import QuizBar from "../../components/QuizBar";

const BASE_URL = "http://localhost:5000";

const SeeSaved = () => {
  const [savedQuizzes, setSavedQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/quiz/get-myquiz`, {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch saved quizzes");
        }

        const quizzes = data.quizzes.flatMap(
          (item) => item.savedQuizzes || []
        );

        setSavedQuizzes(quizzes);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSaved();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3">
        

            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Saved Quizzes
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                All your bookmarked quizzes in one place.
              </p>
            </div>
          </div>

          {!loading && !error && (
            <p className="mt-5 text-sm font-medium text-indigo-600">
              {savedQuizzes.length} quizzes saved
            </p>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-semibold text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && savedQuizzes.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="text-5xl">📚</div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              No saved quizzes yet
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
              Explore quizzes and save your favorites. They will appear here.
            </p>
          </div>
        )}

        {/* Saved Quiz Cards */}
        {!loading && !error && savedQuizzes.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {savedQuizzes.map((quiz) => (
              <QuizBar
                key={quiz._id}
                quizId={quiz._id}
                name={quiz.name}
                description={quiz.description}
                difficulty={quiz.difficulty}
                author={quiz.author}
                isSaved={true}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default SeeSaved;
