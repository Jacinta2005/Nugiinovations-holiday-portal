/** Browser read-aloud for Baron tasks (no external voice assets required). */

import { playBaronSfx } from "@/lib/portal/baron-audio";

export const speakBaron = (
  text: string,
  volumePercent = 70,
  opts?: { chime?: boolean },
) => {
  if (typeof window === "undefined") return;
  const trimmed = text.trim();
  if (!trimmed) return;
  if (!("speechSynthesis" in window)) return;

  if (opts?.chime !== false) playBaronSfx("task-chime");

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(trimmed);
  utterance.rate = 0.9;
  utterance.pitch = 1.12;
  utterance.volume = Math.min(1, Math.max(0, volumePercent / 100));

  // Prefer a softer/friendly voice when available
  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => /google uk english female|samantha|zira|female/i.test(v.name)) ||
    voices.find((v) => /en(-|_)?(us|gb|au)/i.test(v.lang)) ||
    voices[0];
  if (preferred) utterance.voice = preferred;

  window.speechSynthesis.speak(utterance);
};

export const stopBaronSpeech = () => {
  if (typeof window === "undefined") return;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
};

/** Speak a task prompt when read-aloud is enabled (once per key). */
export const speakTaskIfEnabled = (
  text: string,
  enabled: boolean,
  volumePercent: number,
  onceKey?: string,
) => {
  if (!enabled || !text.trim()) return;
  if (typeof window === "undefined") return;
  if (onceKey) {
    const storeKey = `baron-spoke:${onceKey}`;
    if (sessionStorage.getItem(storeKey)) return;
    sessionStorage.setItem(storeKey, "1");
  }
  // Voices may load async
  const run = () => speakBaron(text, volumePercent, { chime: true });
  if (window.speechSynthesis.getVoices().length) run();
  else window.speechSynthesis.addEventListener("voiceschanged", run, { once: true });
};
