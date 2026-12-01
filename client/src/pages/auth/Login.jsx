import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const BASE_URL = "http://localhost:5000";
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const LoginUser = async function () {
    setError("");
    try {

      const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email: email, password: password }),
      });

      const result = await res.json();
      if (!result.success) {
        setError(result.message);
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
      setError("Failed to login");
    }
  };

  const ContiueWithGoogle = async function () {
    try {
      const res = await fetch(`${BASE_URL}/api/auth/OauthRedirect`, {
        method: "POST",
      });
      const result = await res.json();
      window.location.href = result.url;
    } catch (error) {
      console.log("Error in redirect google");
      console.log(error);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-slate-100 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
        <h2 className="mb-6 text-center text-2xl font-bold tracking-tight text-slate-900">
          Login
        </h2>

        <div className="space-y-4">
          <input
            placeholder="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            type="text"
            className={inputClass}
          />
          <input
            placeholder="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            type="password"
            className={inputClass}
          />

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          <button
            onClick={LoginUser}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98]"
          >
            Login
          </button>

          <button
            onClick={ContiueWithGoogle}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 active:scale-[0.98]"
          >
            Continue with google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;