
import React from "react";

const Overview = () => {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Welcome Section */}
        <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white shadow-lg md:p-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200">
            Dashboard Overview
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Welcome to QuizApp! 👋
          </h1>

          <p className="mt-3 max-w-2xl text-indigo-100">
            Challenge yourself, explore interesting quizzes, and test your
            knowledge. Ready to learn something new today?
          </p>
        </div>

        {/* Quick Info */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-3xl">📚</div>
            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Explore Quizzes
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Discover quizzes across different topics and difficulty levels.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-3xl">🧠</div>
            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Test Your Knowledge
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Challenge yourself and improve your understanding.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-3xl">✨</div>
            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Create Your Own
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Build your own quizzes and share them with others.
            </p>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8">
          <h2 className="text-xl font-bold text-slate-800">
            Ready to get started?
          </h2>
          <p className="mt-2 text-slate-500">
            Head over to All Quizzes to find your next challenge!
          </p>
        </div>

      </div>
    </div>
  );
};

export default Overview;
