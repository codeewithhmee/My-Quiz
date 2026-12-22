
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Profile_mini from "../components/Profile_mini";
import MyQuizBar from "../components/MyQuizBar";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Profile Skeleton
const ProfileSkeleton = () => {
  return (
    <div className="mx-auto max-w-5xl animate-pulse px-4 py-10">

      {/* Profile Header Skeleton */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex min-w-0 flex-1 items-center gap-4">

            {/* Avatar */}
            <div className="h-20 w-20 shrink-0 rounded-full bg-gray-200" />

            {/* User Details */}
            <div className="flex-1 space-y-3">
              <div className="h-5 w-40 rounded-md bg-gray-200" />
              <div className="h-4 w-52 max-w-full rounded-md bg-gray-200" />
              <div className="h-4 w-24 rounded-md bg-gray-200" />
            </div>

          </div>

          {/* Update Profile Button */}
          <div className="h-11 w-full rounded-xl bg-gray-200 sm:w-40" />

        </div>

        {/* Statistics */}
        <div className="mt-5 border-t border-gray-100 pt-5">
          <div className="h-8 w-16 rounded-md bg-gray-200" />
          <div className="mt-2 h-4 w-28 rounded-md bg-gray-200" />
        </div>

        {/* Member Since */}
        <div className="mt-4 h-4 w-44 rounded-md bg-gray-200" />

      </div>

      {/* My Quizzes Skeleton */}
      <div className="mt-10">

        <div className="mb-5 h-7 w-32 rounded-md bg-gray-200" />

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="h-12 flex-1 rounded-xl bg-gray-200" />
          <div className="h-12 w-full rounded-xl bg-gray-200 sm:w-48" />
        </div>

        {/* Quiz Cards */}
        <div className="flex flex-col gap-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex-1 space-y-3">
                  <div className="h-5 w-2/3 rounded-md bg-gray-200" />
                  <div className="h-4 w-full max-w-md rounded-md bg-gray-200" />

                  <div className="flex flex-wrap gap-2">
                    <div className="h-6 w-16 rounded-full bg-gray-200" />
                    <div className="h-6 w-20 rounded-full bg-gray-200" />
                  </div>
                </div>

                <div className="flex gap-2">
                  <div className="h-10 w-20 rounded-lg bg-gray-200" />
                  <div className="h-10 w-10 rounded-lg bg-gray-200" />
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

const Profile = () => {
  const navigate = useNavigate();

  const [quizes, setQuizes] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("");

  // Fetch profile and quizzes
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/quiz/get-my-quizes`, {
          method: "GET",
          credentials: "include",
        });

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(result.message || "Failed to load profile");
        }

        setQuizes(result.quizes || []);
        setProfile(result.profile);
      } catch (error) {
        console.log("Error fetching profile:", error);
        setLoadError(error.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Delete quiz
  const handleDelete = async (quizId) => {
    const res = await fetch(`${BASE_URL}/api/quiz/delete-quiz/${quizId}`, {
      method: "DELETE",
      credentials: "include",
    });

    let result = {};

    try {
      result = await res.json();
    } catch {
      // Non-JSON response
    }

    if (!res.ok || !result.success) {
      throw new Error(result.message || "Failed to delete quiz");
    }

    setQuizes((prev) => prev.filter((quiz) => quiz._id !== quizId));
  };

  // Search and filter
  const filteredQuizes = quizes.filter((quiz) => {
    const matchesName = (quiz.name || "")
      .toLowerCase()
      .includes(query.toLowerCase());

    const matchesDifficulty =
      difficulty === "" || quiz.difficulty === difficulty;

    return matchesName && matchesDifficulty;
  });

  // Loading Skeleton
  if (loading) {
    return <ProfileSkeleton />;
  }

  // Error State
  if (loadError && !profile) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 text-center">
        <p className="font-medium text-red-600">{loadError}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">

      {/* Profile Header */}
      {profile && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="min-w-0 flex-1">
              <Profile_mini
                name={profile.name}
                image={profile.image}
                email={profile.email}
                isVerified={profile.isVerified}
                userId={profile._id}
              />
            </div>

            {/* Update Profile Button */}
            <button
              onClick={() => navigate("/dashboard/update-profile")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
              </svg>

              Update Profile
            </button>

          </div>

          {/* Statistics */}
          <div className="mt-5 border-t border-gray-100 pt-5">
            <p className="text-2xl font-bold text-indigo-600">
              {quizes.length}
            </p>
            <p className="text-sm text-gray-500">
              Quizzes Created
            </p>
          </div>

          <p className="mt-4 text-sm text-gray-400">
            Member since{" "}
            {profile.createdAt
              ? new Date(profile.createdAt).toLocaleDateString()
              : "Unknown"}
          </p>

        </div>
      )}

      {/* My Quizzes */}
      <div className="mt-10">

        <h2 className="mb-5 text-xl font-bold text-gray-800">
          My Quizzes
        </h2>

        {/* Search and Difficulty */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">

          <input
            type="text"
            placeholder="Search quizzes by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
          />

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
          >
            <option value="">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

        </div>

        {/* Quiz List */}
        {quizes.length === 0 ? (
          <div className="rounded-xl bg-gray-50 py-16 text-center">
            <p className="text-gray-500">
              You haven&apos;t created any quizzes yet.
            </p>
          </div>
        ) : filteredQuizes.length === 0 ? (
          <div className="rounded-xl bg-gray-50 py-16 text-center">
            <p className="text-gray-500">
              No quizzes match your search.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredQuizes.map((quiz) => (
              <MyQuizBar
                key={quiz._id}
                author={quiz.author}
                description={quiz.description}
                difficulty={quiz.difficulty}
                name={quiz.name}
                quizId={quiz._id}
                visibility={quiz.visibility}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;
