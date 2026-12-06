
import React, { useEffect, useState } from "react";
import VerificationModal from "../../components/VerificationModal";

const BASE_URL = "http://localhost:5000";

const Overview = ({ initialIsVerified = false }) => {
  const [statuses, setStatuses] = useState([]);
  const [topic, setTopic] = useState("");
  const [text, setText] = useState("");

  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [isVerified, setIsVerified] = useState(initialIsVerified);

  const [expanded, setExpanded] = useState({});

  // Fetch statuses
  const fetchStatuses = async () => {
    try {
      setError("");

      const response = await fetch(`${BASE_URL}/api/status/get`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch statuses");
      }

      setStatuses(data.statuses || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatuses();
  }, []);

  // Create status
  const handlePost = async (e) => {
    e.preventDefault();

    if (!topic.trim() || !text.trim()) return;

    try {
      setPosting(true);
      setError("");

      const response = await fetch(`${BASE_URL}/api/status/post`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: topic.trim(),
          text: text.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to post status");
      }

      setTopic("");
      setText("");
      setShowModal(false);

      await fetchStatuses();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setPosting(false);
    }
  };

  // Verification success
  const handleVerified = () => {
    setIsVerified(true);
    setShowVerifyModal(false);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  const READ_LIMIT = 200;

  const openModal = () => {
    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (!posting) setShowModal(false);
  };

  const toggleExpanded = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Escape key and scroll lock
  useEffect(() => {
    if (!showModal && !showVerifyModal) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape" && !posting) {
        setShowModal(false);
        setShowVerifyModal(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [showModal, showVerifyModal, posting]);

  const inputClass =
    "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-slate-900 focus:ring-1 focus:ring-slate-900";

  return (
    <div className="min-h-screen bg-white px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <header className="border-b border-slate-200 pb-8">
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome to QuizApp
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Browse quizzes, test your knowledge, or build your own. Find your
            next challenge under All Quizzes.
          </p>
        </header>

        {/* Actions */}
        <section className="flex items-center justify-between gap-3 py-6">
          <p className="text-sm text-slate-600">
            Have something to share?
          </p>

          <div className="flex items-center gap-2">
            {!isVerified && (
              <button
                type="button"
                onClick={() => {
                  setShowVerifyModal(true);
                  setError("");
                }}
                className="rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
              >
                Get Verified
              </button>
            )}

            <button
              type="button"
              onClick={openModal}
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Create post
            </button>
          </div>
        </section>

        {/* Verification Modal */}
        {showVerifyModal && (
          <VerificationModal
            onClose={() => setShowVerifyModal(false)}
            onVerified={handleVerified}
          />
        )}

        {/* Create Post Modal */}
        {showModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
            onClick={closeModal}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="create-post-title"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-lg border border-slate-200 bg-white p-6 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="create-post-title"
                  className="text-base font-semibold"
                >
                  Create post
                </h2>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close"
                  className="rounded p-1 text-xl leading-none text-slate-400 transition hover:text-slate-700"
                >
                  &times;
                </button>
              </div>

              <form onSubmit={handlePost} className="mt-4 space-y-3">
                <input
                  type="text"
                  placeholder="Topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  maxLength={50}
                  autoFocus
                  className={inputClass.replace(
                    "text-sm",
                    "text-base font-medium"
                  )}
                />

                <textarea
                  placeholder="What's on your mind?"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={5}
                  maxLength={1000}
                  className={`${inputClass} resize-none`}
                />

                {error && (
                  <div
                    role="alert"
                    className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}

                <div className="flex items-center justify-between pt-1">
                  <p className="text-xs text-slate-400">
                    {text.length}/1000
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={closeModal}
                      disabled={posting}
                      className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={posting || !topic.trim() || !text.trim()}
                      className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {posting ? "Publishing..." : "Post"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Error */}
        {error && !showModal && (
          <div
            role="alert"
            className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Community Feed */}
        <section className="border-t border-slate-200 pt-8">
          <h2 className="text-base font-semibold">
            Community updates
          </h2>

          {loading ? (
            <p className="py-10 text-sm text-slate-500">
              Loading updates...
            </p>
          ) : statuses.length === 0 ? (
            <div className="py-10">
              <p className="text-sm font-medium">
                No updates yet
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Publish the first one using the form above.
              </p>
            </div>
          ) : (
            <ul className="mt-2 divide-y divide-slate-200">
              {statuses.map((status) => {
                const isLong = (status.text || "").length > READ_LIMIT;
                const isOpen = !!expanded[status._id];

                return (
                  <li key={status._id} className="py-6">

                    {/* Publisher */}
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          status.author?.image ||
                          "/default-avatar.png"
                        }
                        alt={status.author?.name || "User"}
                        className="h-9 w-9 rounded-full border border-slate-200 object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-sm font-medium">
                            {status.author?.name || "Unknown User"}
                          </span>

                          {status.author?.isVerified && (
                            <img
                              src="/verified.png"
                              alt="Verified"
                              className="h-4 w-4"
                            />
                          )}
                        </div>

                        <time className="text-xs text-slate-400">
                          {formatDate(status.createdAt)}
                        </time>
                      </div>
                    </div>

                    {/* Topic */}
                    <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-slate-900">
                      {status.topic}
                    </h3>

                    {/* Content */}
                    <p className="mt-1.5 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                      {isLong && !isOpen
                        ? `${status.text.slice(0, READ_LIMIT).trimEnd()}...`
                        : status.text}
                    </p>

                    {isLong && (
                      <button
                        type="button"
                        onClick={() => toggleExpanded(status._id)}
                        className="mt-2 text-sm font-medium text-slate-900 underline underline-offset-2 transition hover:text-slate-600"
                      >
                        {isOpen ? "Show less" : "Continue reading"}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default Overview;
