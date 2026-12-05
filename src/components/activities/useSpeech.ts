"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SOUND_KEY = "la-sound";

/**
 * Spoken instructions and feedback with the browser's built-in speech
 * (no downloads, works offline once the page is loaded). Slow and clear by
 * design. Text is always shown on screen too, so nothing depends on audio.
 */
export function useSpeech() {
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const voice = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    setSupported(true);
    try {
      if (localStorage.getItem(SOUND_KEY) === "off") setEnabled(false);
    } catch {}
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      voice.current =
        voices.find((v) => v.lang === "en-GB" && /female|libby|sonia|serena|kate/i.test(v.name)) ??
        voices.find((v) => v.lang === "en-GB") ??
        voices.find((v) => v.lang.startsWith("en")) ??
        null;
    };
    pick();
    window.speechSynthesis.addEventListener("voiceschanged", pick);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", pick);
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = useCallback(
    (text: string, force = false) => {
      if (!supported || (!enabled && !force)) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/[“”]/g, ""));
      if (voice.current) u.voice = voice.current;
      u.lang = voice.current?.lang ?? "en-GB";
      u.rate = 0.82;
      u.pitch = 1.05;
      u.onstart = () => setSpeaking(true);
      u.onend = u.onerror = () => setSpeaking(false);
      synth.speak(u);
    },
    [supported, enabled],
  );

  const toggle = useCallback(() => {
    setEnabled((on) => {
      const next = !on;
      try {
        localStorage.setItem(SOUND_KEY, next ? "on" : "off");
      } catch {}
      if (!next) window.speechSynthesis?.cancel();
      return next;
    });
  }, []);

  return { supported, enabled, speaking, speak, toggle };
}
