
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const COOLDOWN = 60;

const post = async (path, body) => {
  const res = await fetch(`${API_URL}/api/auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100";

const ForgotPassword = () => {
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [temporaryPassword, setTemporaryPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [copied, setCopied] = useState(false);

  // OTP resend countdown
  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setTimeout(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [cooldown]);

  // Send OTP
  const sendOtp = async (e) => {
    e.preventDefault();

    if (loading) return;

    const cleanEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return setError("Enter a valid email address");
    }

    setLoading(true);
    setError("");

    try {
      await post("send-otp-forgot", {
        email: cleanEmail,
      });

      setEmail(cleanEmail);
      setOtp("");
      setStep(2);
      setCooldown(COOLDOWN);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP and reset password
  const verifyOtp = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!/^[a-zA-Z0-9]{6}$/.test(otp)) {
      return setError("Enter a valid 6-character OTP");
    }

    setLoading(true);
    setError("");

    try {
      const data = await post("forgot-password", {
        email,
        otp,
      });

      setTemporaryPassword(data.temporaryPassword);
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Copy temporary password
  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(temporaryPassword);
      setCopied(true);
    } catch {
      setError("Unable to copy password. Please copy it manually.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-gray-50 px-4 py-10">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Quiz<span className="text-indigo-600">App</span>
          </h1>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/60 sm:p-8">

          {/* Step 1: Enter email */}
          {step === 1 && (
            <>
              <h2 className="text-xl font-bold text-gray-900">
                Forgot password?
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Enter your registered email to receive an OTP.
              </p>

              <form onSubmit={sendOtp} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Email
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className={inputClass}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send OTP"}
                </button>
              </form>
            </>
          )}

          {/* Step 2: Verify OTP */}
          {step === 2 && (
            <>
              <h2 className="text-xl font-bold text-gray-900">
                Verify OTP
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Enter the 6-character OTP sent to {email}.
              </p>

              <form onSubmit={verifyOtp} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                    OTP
                  </label>

                  <input
                    type="text"
                    value={otp}
                    onChange={(e) =>
                      setOtp(
                        e.target.value
                          .replace(/[^a-zA-Z0-9]/g, "")
                          .slice(0, 6)
                      )
                    }
                    placeholder="Enter 6-character OTP"
                    maxLength={6}
                    autoComplete="one-time-code"
                    className={`${inputClass} text-center text-lg tracking-widest`}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>
              </form>

              <button
                type="button"
                onClick={sendOtp}
                disabled={cooldown > 0 || loading}
                className="mt-4 w-full text-sm font-semibold text-indigo-600 disabled:cursor-not-allowed disabled:text-gray-400"
              >
                {cooldown > 0
                  ? `Resend OTP in ${cooldown}s`
                  : "Resend OTP"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setOtp("");
                  setError("");
                }}
                className="mt-3 w-full text-sm text-gray-500 hover:text-gray-800"
              >
                Change email
              </button>
            </>
          )}

          {/* Step 3: Display temporary password */}
          {step === 3 && (
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-2xl text-green-600">
                ✓
              </div>

              <h2 className="text-xl font-bold text-gray-900">
                Password Reset Successful
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Your temporary password has been generated.
              </p>

              <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="mb-2 text-xs font-semibold text-gray-500">
                  TEMPORARY PASSWORD
                </p>

                <p className="break-all font-mono text-lg font-bold text-gray-900">
                  {temporaryPassword}
                </p>

                <button
                  type="button"
                  onClick={copyPassword}
                  className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  {copied ? "Copied!" : "Copy Password"}
                </button>
              </div>

              <p className="mt-4 text-xs text-gray-500">
                Save your temporary password securely.
              </p>

              <Link
                to="/login"
                className="mt-6 block w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Go to Login
              </Link>
            </div>
          )}

          {/* Error message */}
          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600"
            >
              {error}
            </p>
          )}

          {/* Login link */}
          {step !== 3 && (
            <p className="mt-6 text-center text-sm text-gray-500">
              Remembered your password?{" "}
              <Link
                to="/login"
                className="font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Back to Login
              </Link>
            </p>
          )}

        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
