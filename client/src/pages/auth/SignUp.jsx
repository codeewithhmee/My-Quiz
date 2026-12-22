import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:5000";
const img = (id) => `https://encrypted-tbn0.gstatic.com/images?q=tbn:${id}&s=10`;
const EXAMS = [
  ["IOE", img("ANd9GcRFMSgOP-Yjc3AGhpBq8nVLQVJZFu-L13R-VI8JjN26tg")],
  ["CEE", img("ANd9GcTBVtgC9IJhIXmGgPU1LL2_v4iO129JCzjTLBpcPOyJjg")],
  ["Loksewa", img("ANd9GcRgv089C-j736xhHrhL5eAoGpmZkSSEhrFiGJtYj5ay0g")],
];
const heading = { fontFamily: "'Bricolage Grotesque', sans-serif" };
const field =
  "w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-[#1B2250] focus:ring-4 focus:ring-[#FFB400]/40";

const SignUp = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", otp: "" });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [otpMessage, setOtpMessage] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(""); // "otp" | "signup" | "google"

  // free the old preview URL when it changes or the page closes
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const bind = (key) => ({
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
    placeholder: { name: "Full name", email: "Email", password: "Password", otp: "OTP" }[key],
    "aria-label": key,
    required: true,
    className: field,
  });

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file || null);
    setPreview(file ? URL.createObjectURL(file) : "");
  };

  const sendOTP = async () => {
    if (!form.email) return setOtpMessage("Enter your email first.");
    setBusy("otp");
    setOtpMessage("");
    try {
      const res = await fetch(`${BASE_URL}/api/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email }),
      });
      const result = await res.json();
      setOtpMessage(result.message);
    } catch (err) {
      console.log(err);
      setOtpMessage("Couldn't send the OTP. Try again.");
    } finally {
      setBusy("");
    }
  };

  const makeAccount = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setBusy("signup");
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (image) data.append("image", image);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/local-signup`, { method: "POST", body: data });
      const result = await res.json();
      if (result.success) setNotice(result.message);
      else setError(result.message);
    } catch (err) {
      console.log(err);
      setError("Couldn't create your account. Try again.");
    } finally {
      setBusy("");
    }
  };

  const continueWithGoogle = async () => {
    setBusy("google");
    setError("");
    try {
      const res = await fetch(`${BASE_URL}/api/auth/OauthRedirect`, { method: "POST" });
      const result = await res.json();
      window.location.href = result.url;
    } catch (err) {
      console.log(err);
      setError("Google sign-up didn't start. Try again.");
      setBusy("");
    }
  };

  return (
    <div className="min-h-screen bg-[#1B2250] lg:grid lg:grid-cols-[1.25fr_1fr]" style={{ fontFamily: "'Figtree', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Figtree:wght@400;500;700&display=swap');`}</style>

      <section className="order-2 flex flex-col justify-center gap-8 px-6 py-10 text-white sm:px-12">
        <h1 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl" style={heading}>
          Join up and post your first quiz.
        </h1>
        <p className="max-w-lg text-indigo-200">Practise for entrance exams and Loksewa, or make a quiz on anything and play it with friends.</p>
        <div className="grid max-w-xl grid-cols-3 gap-3">
          {EXAMS.map(([name, src]) => (
            <figure key={name} className="overflow-hidden rounded-2xl bg-white text-center text-[#1B2250]">
              <img src={src} alt={`${name} preparation`} referrerPolicy="no-referrer" className="h-28 w-full object-contain p-2" />
              <figcaption className="border-t-4 border-[#FFB400] py-2 font-bold">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <main className="order-1 flex items-center justify-center bg-[#F3F5FD] p-6 lg:order-2">
        <form onSubmit={makeAccount} className="w-full max-w-sm space-y-3">
          <h2 className="text-3xl font-extrabold text-[#1B2250]" style={heading}>Create account</h2>

          <label className="flex cursor-pointer items-center gap-4">
            <span className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-dashed border-[#1B2250] text-2xl text-[#1B2250]">
              {preview ? <img src={preview} alt="Your profile preview" className="h-full w-full object-cover" /> : "+"}
            </span>
            <span className="text-sm font-bold text-[#1B2250]">{preview ? "Change photo" : "Add a profile photo"}</span>
            <input type="file" accept="image/*" onChange={handleImage} className="sr-only" />
          </label>

          <input type="text" autoComplete="name" {...bind("name")} />
          <input type="email" autoComplete="email" {...bind("email")} />
          <input type="password" autoComplete="new-password" {...bind("password")} />

          <div className="flex gap-2">
            <input type="text" inputMode="numeric" autoComplete="one-time-code" {...bind("otp")} />
            <button type="button" onClick={sendOTP} disabled={busy === "otp"} className="shrink-0 rounded-xl bg-[#1B2250] px-4 text-sm font-bold text-white disabled:opacity-60">
              {busy === "otp" ? "Sending…" : "Send OTP"}
            </button>
          </div>

          {otpMessage && <p role="status" className="text-sm text-slate-600">{otpMessage}</p>}
          {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-[#D7263D]">{error}</p>}
          {notice && <p role="status" className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700">{notice}</p>}

          <button type="submit" disabled={busy === "signup"} className="w-full rounded-xl bg-[#FFB400] py-3 font-bold text-[#1B2250] shadow-[0_4px_0_#B57F00] active:translate-y-1 active:shadow-none disabled:opacity-60">
            {busy === "signup" ? "Creating account…" : "Sign up"}
          </button>
          <button type="button" onClick={continueWithGoogle} disabled={busy === "google"} className="w-full rounded-xl border-2 border-slate-200 bg-white py-3 font-bold text-slate-700 hover:border-[#1B2250] disabled:opacity-60">
            {busy === "google" ? "Redirecting…" : "Continue with Google"}
          </button>
          <p className="text-center text-sm text-slate-600">
            Already have an account?{" "}
            <button type="button" onClick={() => navigate("/login")} className="font-bold text-[#1B2250] underline">Log in</button>
          </p>
        </form>
      </main>
    </div>
  );
};

export default SignUp;