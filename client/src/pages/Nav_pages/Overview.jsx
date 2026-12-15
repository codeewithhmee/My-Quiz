import React, { useCallback, useEffect, useRef, useState } from "react";
import VerificationModal from "../../components/VerificationModal";
import QuizBar from "../../components/QuizBar";
import StatusFeed from "../../components/StatusFeed";

const BASE_URL = "http://localhost:5000";

const Overview = ({ initialIsVerified = false }) => {
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [isVerified, setIsVerified] = useState(initialIsVerified);

  // Recommended quizzes
  const [recommended, setRecommended] = useState([]);
  const [recLoading, setRecLoading] = useState(true);
  const [recError, setRecError] = useState("");

  const recRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateArrows = useCallback(() => {
    const el = recRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  const scrollRec = (dir) => {
    const el = recRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [recommended, recLoading, updateArrows]);

  const fetchRecommended = async (signal) => {
    try {
      setRecError("");
      setRecLoading(true);

      const response = await fetch(`${BASE_URL}/api/quiz/get-recom`, {
        method: "GET",
        credentials: "include",
        signal,
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch recommendations");
      }

      const list = data.quizzes || data.recommendedQuizzes || [];

      // hide quizzes the user already attempted
      setRecommended(list.filter((q) => !q.attempted));
    } catch (err) {
      if (err.name === "AbortError") return;
      setRecError(err.message || "Something went wrong");
    } finally {
      if (!signal?.aborted) setRecLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchRecommended(controller.signal);
    return () => controller.abort();
  }, []);

  const handleVerified = () => {
    setIsVerified(true);
    setShowVerifyModal(false);
  };

  // Escape key + scroll lock for the verification modal
  useEffect(() => {
    if (!showVerifyModal) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowVerifyModal(false);
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [showVerifyModal]);

  // Fade edges only where more content exists
  const fade = `linear-gradient(to right, ${
    canLeft ? "transparent" : "#000"
  } 0, #000 32px, #000 calc(100% - 32px), ${
    canRight ? "transparent" : "#000"
  } 100%)`;

  const arrowClass =
    "flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 hover:shadow disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:shadow-sm";

  return (
    <div className="min-h-screen bg-white px-4 py-12 text-slate-900">
      {/* hide scrollbar */}
      <style>{`
        .no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 pb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome to QuizApp
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Browse quizzes, test your knowledge, or build your own. Find your
              next challenge under All Quizzes.
            </p>
          </div>

          {!isVerified && (
            <button
              type="button"
              onClick={() => setShowVerifyModal(true)}
              className="shrink-0 rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
            >
              Get Verified
            </button>
          )}
        </header>

        {/* Verification Modal */}
        {showVerifyModal && (
          <VerificationModal
            onClose={() => setShowVerifyModal(false)}
            onVerified={handleVerified}
          />
        )}

        {/* Recommended Quizzes */}
        <section className="border-b border-slate-200 py-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                Recommended for you
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Picked from the topics you practice most.
              </p>
            </div>

            {recommended.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRec(-1)}
                  disabled={!canLeft}
                  aria-label="Scroll left"
                  className={arrowClass}
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M12 5l-5 5 5 5" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => scrollRec(1)}
                  disabled={!canRight}
                  aria-label="Scroll right"
                  className={arrowClass}
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M8 5l5 5-5 5" />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {recLoading ? (
            <div className="no-scrollbar mt-5 flex gap-4 overflow-hidden">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-72 w-80 shrink-0 animate-pulse rounded-2xl border border-slate-200 bg-slate-50"
                />
              ))}
            </div>
          ) : recError ? (
            <div
              role="alert"
              className="mt-5 flex items-center justify-between rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <span>{recError}</span>
              <button
                type="button"
                onClick={() => fetchRecommended()}
                className="font-medium underline underline-offset-2"
              >
                Retry
              </button>
            </div>
          ) : recommended.length === 0 ? (
            <p className="py-10 text-sm text-slate-500">
              No recommendations right now. Check All Quizzes.
            </p>
          ) : (
            <div
              ref={recRef}
              onScroll={updateArrows}
              style={{ maskImage: fade, WebkitMaskImage: fade }}
              className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-1"
            >
              {recommended.map((quiz) => (
                <div key={quiz._id} className="w-80 shrink-0 snap-start">
                  <QuizBar
                    quizId={quiz._id}
                    name={quiz.name}
                    description={quiz.description}
                    difficulty={quiz.difficulty}
                    author={quiz.author}
                    isSaved={quiz.isSaved}
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Community feed + Create post */}
        <StatusFeed />
      </div>
    </div>
  );
};

export default Overview;