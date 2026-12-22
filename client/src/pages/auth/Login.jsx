import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:5000";
const img = (id) => `https://encrypted-tbn0.gstatic.com/images?q=tbn:${id}&s=10`;

const EXAMS = [
  { name: "IOE", note: "Engineering entrance", src: img("ANd9GcRFMSgOP-Yjc3AGhpBq8nVLQVJZFu-L13R-VI8JjN26tg") },
  { name: "CEE", note: "Medical entrance", src: img("ANd9GcTBVtgC9IJhIXmGgPU1LL2_v4iO129JCzjTLBpcPOyJjg") },
  { name: "Loksewa", note: "Public service", src: img("ANd9GcRgv089C-j736xhHrhL5eAoGpmZkSSEhrFiGJtYj5ay0g") },
];

const SECONDS = 15;
const QUESTIONS = [
  { tag: "IOE Physics", q: "What is the SI unit of electric charge?",
    options: ["Ampere", "Coulomb", "Volt", "Farad"], answer: 1,
    why: "1 coulomb is the charge carried by 1 ampere in 1 second." },
  { tag: "Loksewa GK", q: "Which is the highest court of Nepal?",
    options: ["High Court", "District Court", "Supreme Court", "Special Court"], answer: 2,
    why: "The Supreme Court sits at the top of Nepal's judiciary." },
];

function DemoQuiz() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(null); // -1 means time ran out
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [started, setStarted] = useState(false);
  const done = step === QUESTIONS.length;
  const item = QUESTIONS[step];
  const answered = picked !== null;

  useEffect(() => {
    if (!started || answered || done) return;
    if (left === 0) {
      setPicked(-1);
      return;
    }
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [started, answered, done, left]);

  const choose = (i) => {
    setPicked(i);
    if (i === item.answer) setScore(score + 1);
  };
  const next = () => {
    setStep(step + 1);
    setPicked(null);
    setLeft(SECONDS);
  };
  const restart = () => {
    setStep(0);
    setPicked(null);
    setScore(0);
    setLeft(SECONDS);
    setStarted(false);
  };

  const tone = (i) => {
    if (!answered) return "border-slate-200 hover:-translate-y-0.5 hover:border-[#1B2250] hover:bg-amber-50";
    if (i === item.answer) return "border-emerald-500 bg-emerald-100 scale-[1.03]";
    if (i === picked) return "border-[#D7263D] bg-red-50";
    return "border-slate-200 opacity-40";
  };

  const box = "w-full max-w-xl rounded-3xl bg-white p-6 text-slate-900 shadow-[0_8px_0_#FFB400]";

  if (!started)
    return (
      <div className={box}>
        <p className="text-xl font-bold">Can you score 2 out of 2?</p>
        <p className="mt-1 text-slate-600">Two questions, {SECONDS} seconds each.</p>
        <button type="button" onClick={() => setStarted(true)} className="mt-4 rounded-xl bg-[#1B2250] px-6 py-3 font-bold text-white">
          Start the round
        </button>
      </div>
    );

  if (done)
    return (
      <div className={`${box} text-center`} aria-live="polite">
        <p className="text-6xl font-extrabold text-[#1B2250]">{score}/{QUESTIONS.length}</p>
        <p className="mt-2 font-medium">
          {score === 2 ? "Full marks! Now beat your friends in a lobby." : score === 1 ? "So close. Log in and go again." : "Everyone starts somewhere. Log in and practise."}
        </p>
        <button type="button" onClick={restart} className="mt-4 font-bold text-[#1B2250] underline">
          Play again
        </button>
      </div>
    );

  return (
    <div className={box}>
      <div className="flex justify-between text-sm font-bold text-slate-500">
        <span>{item.tag}, question {step + 1} of {QUESTIONS.length}</span>
        <span className={left <= 5 ? "text-[#D7263D]" : ""}>{left}s</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full transition-all duration-1000 ease-linear motion-reduce:transition-none ${left <= 5 ? "bg-[#D7263D]" : "bg-[#FFB400]"}`}
          style={{ width: `${(left / SECONDS) * 100}%` }}
        />
      </div>
      <p className="mt-4 text-lg font-bold">{item.q}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {item.options.map((opt, i) => (
          <button
            key={opt}
            type="button"
            disabled={answered}
            onClick={() => choose(i)}
            className={`flex items-center gap-3 rounded-full border-2 p-2 text-left font-medium transition ${tone(i)}`}
          >
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-[#1B2250] text-sm font-bold ${picked === i ? "bg-[#1B2250] text-white" : ""}`}>
              {"ABCD"[i]}
            </span>
            {opt}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {answered && (
          <div className="mt-4">
            <p className="text-sm text-slate-700">
              <b>{picked === item.answer ? "Correct! " : picked === -1 ? "Time's up. " : "Not quite. "}</b>
              {item.why}
            </p>
            <button type="button" onClick={next} className="mt-3 rounded-xl bg-[#1B2250] px-5 py-2.5 text-sm font-bold text-white">
              {step + 1 < QUESTIONS.length ? "Next question" : "See my score"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const field =
  "mt-1.5 w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-[#1B2250] focus:ring-4 focus:ring-[#FFB400]/40";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loginUser = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const result = await res.json();
      if (!result.success) setError(result.message);
      else navigate("/dashboard");
    } catch (err) {
      console.log(err);
      setError("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const continueWithGoogle = async () => {
    setError("");
    try {
      const res = await fetch(`${BASE_URL}/api/auth/OauthRedirect`, { method: "POST" });
      const result = await res.json();
      window.location.href = result.url;
    } catch (err) {
      console.log(err);
      setError("Google sign-in didn't start. Try again.");
    }
  };

  return (
    <div
      className="min-h-screen bg-[#1B2250] lg:grid lg:grid-cols-[1.25fr_1fr]"
      style={{ fontFamily: "'Figtree', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Figtree:wght@400;500;700&display=swap');`}</style>

      <section className="order-2 flex flex-col justify-center gap-8 px-6 py-10 text-white sm:px-12">
        <div>
          <h1
            className="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Practise any quiz. Make your own. Play together.
          </h1>
          <p className="mt-4 max-w-lg text-indigo-200">
            Entrance exams, Loksewa or just for fun. Anyone can post a quiz and
            gather friends in a lobby.
          </p>
        </div>

        <DemoQuiz />

        <div className="grid max-w-xl grid-cols-3 gap-3">
          {EXAMS.map((x) => (
            <figure key={x.name} className="overflow-hidden rounded-2xl bg-white text-[#1B2250]">
              <img
                src={x.src}
                alt={`${x.name} preparation`}
                referrerPolicy="no-referrer"
                className="h-24 w-full object-contain p-2 sm:h-28"
              />
              <figcaption className="border-t-4 border-[#FFB400] px-3 py-2">
                <p className="font-bold">{x.name}</p>
                <p className="text-xs text-slate-500">{x.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <main className="order-1 flex items-center justify-center bg-[#F3F5FD] p-6 lg:order-2">
        <form onSubmit={loginUser} className="w-full max-w-sm">
          <h2
            className="text-3xl font-extrabold text-[#1B2250]"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Log in
          </h2>
          <p className="mb-6 mt-1 text-slate-600">Your lobby is waiting.</p>

          <label className="block text-sm font-bold text-slate-700">
            Email
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
            />
          </label>

          <label className="mt-4 block text-sm font-bold text-slate-700">
            Password
            <input
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={field}
            />
          </label>
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="mt-2 text-sm font-medium text-[#1B2250] underline"
          >
            {show ? "Hide password" : "Show password"}
          </button>

          {error && (
            <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-[#D7263D]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full rounded-xl bg-[#FFB400] py-3 font-bold text-[#1B2250] shadow-[0_4px_0_#B57F00] transition active:translate-y-1 active:shadow-none disabled:opacity-60"
          >
            {loading ? "Logging in…" : "Log in"}
          </button>
          <button
            type="button"
            onClick={continueWithGoogle}
            className="mt-4 w-full rounded-xl border-2 border-slate-200 bg-white py-3 font-bold text-slate-700 transition hover:border-[#1B2250]"
          >
            Continue with Google
          </button>

          <p className="mb-3 mt-6 text-center text-sm text-slate-600">New here?</p>
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="w-full rounded-xl border-2 border-[#1B2250] py-3 font-bold text-[#1B2250] transition hover:bg-[#1B2250] hover:text-white"
          >
            Sign up
          </button>
        </form>
      </main>
    </div>
  );
};

export default Login;