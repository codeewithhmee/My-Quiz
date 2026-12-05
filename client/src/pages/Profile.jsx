
import React, { useEffect, useState } from "react";
import Profile_mini from "../components/Profile_mini";
import MyQuizBar from "../components/MyQuizBar";

const Profile = () => {
  const [quizes, setQuizes] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const BASE_URL = "http://localhost:5000";

  // Fetch profile and quizzes
  useEffect(() => {
    const fetch_profile = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}/api/quiz/get-my-quizes`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const result = await res.json();
        console.log("Profile fetch result:", result);

        if (result.success) {
          setQuizes(result.quizes);
          setProfile(result.profile);
        }
      } catch (error) {
        console.log("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetch_profile();
  }, []);

  // Delete quiz
  const handleDelete = async (quizId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this quiz? This action cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `${BASE_URL}/api/quiz/delete-quiz/${quizId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const result = await res.json();

      if (!res.ok || !result.success) {
        alert(result.message || "Failed to delete quiz");
        return;
      }

      // Remove deleted quiz from state
      setQuizes((prev) =>
        prev.filter((quiz) => quiz._id !== quizId)
      );

      alert("Quiz deleted successfully!");
    } catch (error) {
      console.log("Error deleting quiz:", error);
      alert("Something went wrong while deleting the quiz.");
    }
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

  if (loading) {
    return (
      <div className="py-20 text-center text-gray-500">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">

      {/* Profile Header */}
      {profile && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <Profile_mini
            name={profile.name}
            image={profile.image}
            email={profile.email}
            isVerified={profile.isVerified}
          />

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
              You haven't created any quizzes yet.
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
