
import { useState } from "react";
import "./styles.css";

const MOODS = {
  lavender: {
    label: "Lavender",
    emoji: "💜",
    bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    text: "Bright, energetic, and ready to build!"
  },

  mint: {
    label: "Mint",
    emoji: "💚",
    bg: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    text: "Calm waves, clear focus, and steady progress."
  },

  coral: {
    label: "Coral",
    emoji: "🩷",
    bg: "linear-gradient(135deg, #fc466b 0%, #3f5efb 100%)",
    text: "Playful, bold, and full of creative sparks."
  }
};

export default function App() {
  const [moodKey, setMoodKey] = useState("lavender");

  const current = MOODS[moodKey];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: current.bg,
        fontFamily: "sans-serif",
        padding: "1.5rem",
        transition: "background 0.35s ease"
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.95)",
          borderRadius: "20px",
          padding: "2rem",
          maxWidth: "380px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.18)"
        }}
      >
        <div style={{ fontSize: "3rem" }}>
          {current.emoji}
        </div>

        <h2
          style={{
            margin: "0.5rem 0",
            color: "#312e81"
          }}
        >
          {current.label} Vibe
        </h2>

        <p
          style={{
            color: "#475569",
            marginBottom: "1.5rem"
          }}
        >
          {current.text}
        </p>

        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            justifyContent: "center",
            flexWrap: "wrap"
          }}
        >
          {Object.keys(MOODS).map((key) => (
            <button
              key={key}
              onClick={() => setMoodKey(key)}
              style={{
                padding: "0.55rem 0.9rem",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
                color: "#fff",
                backgroundColor:
                  moodKey === key ? "#312e81" : "#94a3b8"
              }}
            >
              {MOODS[key].label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
