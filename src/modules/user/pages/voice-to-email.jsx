import React from "react";
import { useVoiceToEmail } from "../hooks/voice-to-email-hook";

const VoiceToEmail = () => {
  const {
    transcript,
    recording,
    startRecording,
    stopRecording,
    sendEmail,
    setLanguage
  } = useVoiceToEmail();

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={styles.gradientText}>Voice to Email</h2>

        {/* 🌐 Language Selection */}
        <div style={styles.buttonGroup}>
          <button style={styles.langBtn} onClick={() => setLanguage("en-US")}>
            English
          </button>
          <button style={styles.langBtn} onClick={() => setLanguage("hi-IN")}>
            Hindi
          </button>
        </div>

        {/* 🎤 Transcript */}
        <p style={styles.text}>
          {transcript || "Your speech will appear here..."}
        </p>

        {/* 🎙️ Recording */}
        {!recording ? (
          <button style={styles.recordBtn} onClick={startRecording}>
            🎤 Start Recording
          </button>
        ) : (
          <button style={styles.stopBtn} onClick={stopRecording}>
            ⏹ Stop Recording
          </button>
        )}

        {/* 📧 Send */}
        <button style={styles.sendBtn} onClick={sendEmail}>
          📧 Send Email
        </button>

      </div>
    </div>
  );
};

export default VoiceToEmail;





// 🎨 MATCHING LANDING PAGE THEME
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at top, #0f172a, #020617)",
  },

  card: {
    background: "rgba(255, 255, 255, 0.05)",
    padding: "30px",
    borderRadius: "16px",
    width: "400px",
    textAlign: "center",
    backdropFilter: "blur(12px)",
    boxShadow: "0 0 40px rgba(59,130,246,0.2)",
    color: "#fff",
  },

  gradientText: {
    background: "linear-gradient(90deg, #60a5fa, #a78bfa, #34d399)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "20px",
    fontWeight: "700",
    fontSize: "24px",
    textShadow: "0 0 10px rgba(99,102,241,0.5)",
  },

  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "15px",
  },

  langBtn: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "8px",
    background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
    color: "white",
    cursor: "pointer",
  },

  text: {
    minHeight: "50px",
    marginBottom: "15px",
    color: "#e0e7ff",
  },

  recordBtn: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    background: "linear-gradient(90deg, #22c55e, #06b6d4)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  stopBtn: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    background: "linear-gradient(90deg, #ef4444, #f97316)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  sendBtn: {
    width: "100%",
    padding: "10px",
    background: "linear-gradient(90deg, #6366f1, #22d3ee)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};