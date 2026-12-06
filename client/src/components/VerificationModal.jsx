
import React, { useState } from "react";

const BASE_URL = "http://localhost:5000";

const VerificationModal = ({ onClose, onVerified }) => {
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!token.trim()) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${BASE_URL}/api/verification/makeVerified`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token: token.trim() }),
        }
      );

      const data = await response.json();
      console.log(data)

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Verification failed");
      }

      onVerified();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onClick={() => !loading && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="verify-title"
        className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 id="verify-title" className="text-lg font-semibold">
            Get Verified
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="text-xl text-slate-400 hover:text-slate-700"
          >
            &times;
          </button>
        </div>

        <p className="mt-2 text-sm text-slate-500">
          Enter your verification token to receive your verified badge.
        </p>

        <form onSubmit={handleVerify} className="mt-5 space-y-4">
          <input
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Enter verification token"
            autoFocus
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || !token.trim()}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VerificationModal;
