import React, { useState } from "react";

const BASE_URL = "http://localhost:5000";

const ChangePassword = () => {
  const [form, setForm] = useState({
    prevPass: "",
    newPass: "",
    confirmPass: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const { prevPass, newPass, confirmPass } = form;

    if (!prevPass || !newPass || !confirmPass) {
      return setError("All fields are required");
    }
    if (newPass !== confirmPass) {
      return setError("New passwords do not match");
    }
    if (prevPass === newPass) {
      return setError("New password must be different from the previous one");
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const res = await fetch(`${BASE_URL}/api/auth/chnage-password`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prevPass, newPass }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to change password");
      }

      setSuccess(data.message || "Password changed successfully");
      setForm({ prevPass: "", newPass: "", confirmPass: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 className="mb-1 text-xl font-bold text-blue-900">
          Change Password
        </h2>
        <p className="mb-6 text-sm text-slate-500">
          Enter your current password and choose a new one.
        </p>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Previous Password
            </label>
            <input
              type={showPass ? "text" : "password"}
              name="prevPass"
              value={form.prevPass}
              onChange={handleChange}
              placeholder="Enter previous password"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              New Password
            </label>
            <input
              type={showPass ? "text" : "password"}
              name="newPass"
              value={form.newPass}
              onChange={handleChange}
              placeholder="Enter new password"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Confirm New Password
            </label>
            <input
              type={showPass ? "text" : "password"}
              name="confirmPass"
              value={form.confirmPass}
              onChange={handleChange}
              placeholder="Confirm new password"
              className={inputClass}
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-500">
            <input
              type="checkbox"
              checked={showPass}
              onChange={() => setShowPass((s) => !s)}
              className="h-4 w-4 rounded border-slate-300"
            />
            Show passwords
          </label>
        </div>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}
        {success && (
          <p className="mt-4 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Please wait..." : "Change Password"}
        </button>
      </form>
    </div>
  );
};

export default ChangePassword;