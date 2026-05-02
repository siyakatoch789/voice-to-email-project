import { useState, useRef } from "react";
import { sendEmailApi } from "../../../shared/services/email-api";

export function useVoiceToEmail() {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);

  // 🌐 NEW: language state
  const [language, setLanguage] = useState("en-US");

  const recognitionRef = useRef(null);

  const startRecording = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;

    // ✅ Use selected language
    recognitionRef.current.lang = language;

    recognitionRef.current.onresult = (event) => {
      let finalTranscript = "";
      for (let i = 0; i < event.results.length; i++) {
        finalTranscript += event.results[i][0].transcript;
      }
      setTranscript(finalTranscript);
    };

    recognitionRef.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setRecording(false);
  };

  const sendEmail = async () => {
    if (!transcript) {
      alert("Please record a message first");
      return;
    }

    setLoading(true);
    try {
      const response = await sendEmailApi({ message: transcript });
      if (response.success) {
        alert("Email sent successfully!");
        setTranscript("");
      }
    } catch (err) {
      console.error(err);
      alert("Error sending email");
    } finally {
      setLoading(false);
    }
  };

  return {
    transcript,
    setTranscript,
    recording,
    loading,
    startRecording,
    stopRecording,
    sendEmail,

    // ✅ RETURN language controls
    language,
    setLanguage,
  };
}