import { useState } from "react";

export function useSpeech(language = "en") {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = (text) => {
    if (!("speechSynthesis" in window) || !text) {
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "hi" ? "hi-IN" : "en-US";
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  };

  return { isSpeaking, speak, stop };
}

