import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chat, setChat] = useState([
    { role: "bot", text: "Hi! Tell me what quizzes you want to find.", quizes: [] },
  ]);
  const navigate = useNavigate();
  const bottomRef = useRef(null);

  // scroll to the newest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    setChat((c) => [...c, { role: "user", text, quizes: [] }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/agent-ai/quiz-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
        credentials:"include"
      });
      const data = await res.json();
      
      setChat((c) => [
        ...c,
        { role: "bot", text: data.message, quizes: data.quizes || [] },
      ]);
    } catch (err) {
      setChat((c) => [
        ...c,
        { role: "bot", text: "Something went wrong. Try again.", quizes: [] },
      ]);
    }
    setLoading(false);
  };

  return (
    <>
      {/* Chat window */}
      {open && (
        <div style={s.window}>
          <div style={s.header}>
            <span>🧠 Quiz Finder</span>
            <button style={s.close} onClick={() => setOpen(false)}>✕</button>
          </div>

          <div style={s.body}>
            {chat.map((m, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: m.role === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div style={m.role === "user" ? s.userBubble : s.botBubble}>
                  {m.text}
                </div>

                {m.quizes.map((q) => (
                  <div key={q.id} style={s.card}>
                    <span>📘 {q.name}</span>
                    <button
                      style={s.startBtn}
                      onClick={() => navigate(`/dashboard/${q.id}/start`)}
                    >
                      Start →
                    </button>
                  </div>
                ))}
              </div>
            ))}

            {loading && <div style={s.botBubble}>Searching...</div>}
            <div ref={bottomRef} />
          </div>

          <div style={s.footer}>
            <input
              style={s.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="e.g. easy public health quiz"
            />
            <button style={s.sendBtn} onClick={send} disabled={loading}>
              ➤
            </button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button style={s.fab} onClick={() => setOpen(!open)}>
        {open ? "✕" : "💬"}
      </button>
    </>
  );
};

const purple = "linear-gradient(135deg, #6366f1, #8b5cf6)";

const s = {
  fab: {
    position: "fixed", bottom: 24, right: 24, width: 60, height: 60,
    borderRadius: "50%", border: "none", background: purple, color: "#fff",
    fontSize: 26, cursor: "pointer", boxShadow: "0 8px 20px rgba(99,102,241,0.5)",
    zIndex: 1000,
  },
  window: {
    position: "fixed", bottom: 100, right: 24, width: 340, height: 460,
    background: "#fff", borderRadius: 16, display: "flex", flexDirection: "column",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)", overflow: "hidden", zIndex: 1000,
    fontFamily: "system-ui, sans-serif",
  },
  header: {
    background: purple, color: "#fff", padding: "14px 16px", fontWeight: 600,
    display: "flex", justifyContent: "space-between", alignItems: "center",
  },
  close: { background: "none", border: "none", color: "#fff", fontSize: 18, cursor: "pointer" },
  body: {
    flex: 1, padding: 12, overflowY: "auto", background: "#f5f6fa",
    display: "flex", flexDirection: "column", gap: 8,
  },
  userBubble: {
    background: purple, color: "#fff", padding: "8px 12px",
    borderRadius: "14px 14px 2px 14px", maxWidth: "80%", fontSize: 14,
  },
  botBubble: {
    background: "#fff", color: "#222", padding: "8px 12px",
    borderRadius: "14px 14px 14px 2px", maxWidth: "80%", fontSize: 14,
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
  },
  card: {
    marginTop: 6, background: "#fff", padding: "8px 12px", borderRadius: 10,
    display: "flex", justifyContent: "space-between", alignItems: "center",
    width: "85%", fontSize: 14, boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
  },
  startBtn: {
    background: purple, color: "#fff", border: "none", padding: "6px 12px",
    borderRadius: 8, cursor: "pointer", fontSize: 13,
  },
  footer: { display: "flex", gap: 8, padding: 10, borderTop: "1px solid #eee" },
  input: {
    flex: 1, padding: "10px 12px", borderRadius: 20, border: "1px solid #ddd",
    outline: "none", fontSize: 14,
  },
  sendBtn: {
    width: 40, height: 40, borderRadius: "50%", border: "none",
    background: purple, color: "#fff", cursor: "pointer", fontSize: 16,
  },
};

export default ChatBot;