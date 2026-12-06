
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:5000";
const FALLBACK_IMG = "https://placehold.co/100x100";

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const SearchUser = ({ onSelect, autoFocus = false }) => {
  const [searchName, setSearchName] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const wrapRef = useRef(null);

  // Close results on outside click / Escape
  useEffect(() => {
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Debounced search: request after 1 second of inactivity
  useEffect(() => {
    const name = searchName.trim();

    if (!name) {
      setUsers([]);
      setLoading(false);
      setSearched(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      setSearched(false);

      try {
        const response = await fetch(`${BASE_URL}/api/profile/search`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          signal: controller.signal,
          body: JSON.stringify({ name }),
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Search failed");
        }

        setUsers(data.users || []);
        setSearched(true);
      } catch (err) {
        if (err.name === "AbortError") return;

        console.error("User search error:", err);
        setError(err.message || "Something went wrong");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 1000);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchName]);

  const handleSelect = (id) => {
    setOpen(false);
    setSearchName("");
    setUsers([]);
    setSearched(false);
    setError("");

    onSelect?.();

    navigate(`/dashboard/profile/${id}`);
  };

  const showPanel = open && (loading || error || searched);

  return (
    <div className="relative w-full max-w-md" ref={wrapRef}>
      {/* Search input */}
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <SearchIcon />
        </span>

        <input
          type="text"
          value={searchName}
          autoFocus={autoFocus}
          onChange={(e) => {
            setSearchName(e.target.value);
            setOpen(true);
            setUsers([]);
            setSearched(false);
            setError("");
            setLoading(false);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search users..."
          aria-label="Search users"
          className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Results panel */}
      {showPanel && (
        <div className="absolute z-50 mt-2 max-h-80 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-lg">

          {loading && (
            <div className="flex items-center gap-2 p-4 text-sm text-gray-500">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-indigo-600" />
              Searching...
            </div>
          )}

          {!loading && error && (
            <p className="p-4 text-sm text-red-600">{error}</p>
          )}

          {!loading && !error && searched && users.length === 0 && (
            <p className="p-4 text-sm text-gray-500">
              No users found.
            </p>
          )}

          {!loading &&
            users.map((user) => (
              <button
                key={user._id}
                type="button"
                onClick={() => handleSelect(user._id)}
                className="flex w-full items-center gap-3 border-b border-gray-100 p-3 text-left transition last:border-b-0 hover:bg-indigo-50"
              >
                <img
                  src={user.image || FALLBACK_IMG}
                  alt={user.name || "User"}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="h-10 w-10 shrink-0 rounded-full border border-gray-200 object-cover"
                />

                <div className="min-w-0">
                  <p className="flex items-center gap-1 truncate text-sm font-semibold text-gray-900">
                    <span className="truncate">
                      {user.name || "Unknown User"}
                    </span>

                    {user.isVerified && (
                      <img
                        src="/verified.png"
                        alt="Verified"
                        title="Verified user"
                        className="h-4 w-4 shrink-0 object-contain"
                      />
                    )}
                  </p>

                  <p className="truncate text-xs text-gray-500">
                    {user.email}
                  </p>
                </div>
              </button>
            ))}
        </div>
      )}
    </div>
  );
};

export default SearchUser;
