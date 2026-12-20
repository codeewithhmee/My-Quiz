
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Profile_mini from "../../components/Profile_mini";
import QuizBar from "../../components/QuizBar";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const GetUserDetails = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchName, setSearchName] = useState("");
  const [difficulty, setDifficulty] = useState("all");

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${BASE_URL}/api/profile/user-info`,
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ userId }),
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch user details");
        }

        setProfile(data.profile);
        setQuizzes(data.quizzes || []);

      } catch (error) {
        console.error("Fetch user details:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUserDetails();
    } else {
      setError("User ID not found.");
      setLoading(false);
    }
  }, [userId]);

  // Search and difficulty filtering
  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchesName = quiz.name
      ?.toLowerCase()
      .includes(searchName.trim().toLowerCase());

    const matchesDifficulty =
      difficulty === "all" || quiz.difficulty === difficulty;

    return matchesName && matchesDifficulty;
  });

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="animate-pulse text-lg font-semibold text-indigo-600">
          Loading profile...
        </p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error}</p>

        <button
          onClick={() => navigate("/")}
          className="rounded-xl bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
        >
          Go Home
        </button>
      </div>
    );
  }

  // User not found
  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        User not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-6xl">

        {/* User Profile */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <Profile_mini
            name={profile.name}
            image={profile.image}
            email={profile.email}
            isVerified={profile.isVerified}
            userId={profile._id}
          />
        </div>

        {/* Quiz Heading */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-800">
            Public Quizzes
          </h2>

          <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
            {filteredQuizzes.length} Quizzes
          </span>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

          {/* Search */}
          <input
            type="text"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            placeholder="Search quiz by name..."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />

          {/* Difficulty Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm font-semibold text-slate-600">
              Difficulty:
            </span>

            {["all", "easy", "medium", "hard"].map((level) => (
              <button
                key={level}
                onClick={() => setDifficulty(level)}
                className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                  difficulty === level
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-indigo-100"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Quiz List */}
        {filteredQuizzes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-slate-500">
              No quizzes found matching your search or filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredQuizzes.map((quiz) => (
              <QuizBar
                key={quiz._id}
                quizId={quiz._id}
                name={quiz.name}
                description={quiz.description}
                difficulty={quiz.difficulty}
                author={profile}
                isSaved={quiz.isSaved}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default GetUserDetails;
