/** Baron read-aloud — warm playful voice, clear full-sentence reading. */

import { playBaronSfx } from "@/lib/portal/baron-audio";

export type BaronSpeakStyle = "task" | "playful" | "word" | "cheer" | "stretch";

type SpeakOpts = {
  chime?: boolean;
  style?: BaronSpeakStyle;
  /** Fires when the utterance ends or fails (also if speech is unsupported). */
  onEnd?: () => void;
};

/** Keep the warmer playful settings you liked — without chopping the sentence up. */
const STYLE: Record<BaronSpeakStyle, { rate: number; pitch: number }> = {
  task: { rate: 0.98, pitch: 1.22 },
  playful: { rate: 1.04, pitch: 1.32 },
  word: { rate: 0.94, pitch: 1.36 },
  cheer: { rate: 1.05, pitch: 1.4 },
  /** Stretch with Pixel — cheerful but clear (not rushed) */
  stretch: { rate: 0.96, pitch: 1.38 },
};

let cachedVoice: SpeechSynthesisVoice | null = null;

/**
 * Prefer the same friendly voices as the recent playful update
 * (Samantha / Zira / Google UK Female), not a random neural default.
 */
const pickPlayfulVoice = () => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return cachedVoice;

  if (cachedVoice && voices.some((v) => v.voiceURI === cachedVoice?.voiceURI)) {
    return cachedVoice;
  }

  const preferred =
    voices.find((v) => /google uk english female/i.test(v.name)) ||
    voices.find((v) => /samantha/i.test(v.name)) ||
    voices.find((v) => /zira/i.test(v.name)) ||
    voices.find((v) => /microsoft.*(aria|jenny|sonia)/i.test(v.name)) ||
    voices.find((v) => /karen|moira|tessa|fiona|victoria|kate/i.test(v.name)) ||
    voices.find((v) => /female/i.test(v.name) && /^en/i.test(v.lang)) ||
    voices.find((v) => /en(-|_)?(us|gb|au)/i.test(v.lang)) ||
    voices[0];

  cachedVoice = preferred || null;
  return cachedVoice;
};

/** Call once after a user gesture so voices are loaded before the first read. */
export const warmBaronVoices = () => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const load = () => {
    pickPlayfulVoice();
  };
  load();
  window.speechSynthesis.addEventListener("voiceschanged", load, { once: true });
};

export const speakBaron = (
  text: string,
  volumePercent = 70,
  opts?: SpeakOpts,
) => {
  if (typeof window === "undefined") {
    opts?.onEnd?.();
    return;
  }
  const trimmed = text.trim();
  if (!trimmed) {
    opts?.onEnd?.();
    return;
  }
  if (!("speechSynthesis" in window)) {
    opts?.onEnd?.();
    return;
  }

  const style = opts?.style ?? "task";
  if (opts?.chime !== false) playBaronSfx(style === "word" ? "pages" : "task-chime");

  // Cancel any in-flight speech, then speak the FULL line once so it reads clearly
  window.speechSynthesis.cancel();
  warmBaronVoices();

  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    opts?.onEnd?.();
  };

  const speakNow = () => {
    const voice = pickPlayfulVoice();
    const { rate, pitch } = STYLE[style];
    let line = trimmed;
    if (style === "word" && !/[!?]$/.test(line)) line = `${line}!`;
    if ((style === "cheer" || style === "stretch") && !/[!?]$/.test(line)) line = `${line}!`;

    const utterance = new SpeechSynthesisUtterance(line);
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = Math.min(1, Math.max(0.4, volumePercent / 100));
    if (voice) utterance.voice = voice;
    utterance.onend = finish;
    utterance.onerror = (event) => {
      // cancel() / overlapping speak must not count as "finished" for sequenced reads
      const err = (event as SpeechSynthesisErrorEvent).error;
      if (err === "interrupted" || err === "canceled") return;
      finish();
    };
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    // Chrome often drops speak() if called in the same tick as cancel()
    window.setTimeout(() => {
      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        finish();
      }
    }, 50);
  };

  // Voices often load async on Windows/Chrome — wait briefly if needed
  if (window.speechSynthesis.getVoices().length) {
    speakNow();
    return;
  }
  let spoken = false;
  const once = () => {
    if (spoken) return;
    spoken = true;
    speakNow();
  };
  window.speechSynthesis.addEventListener("voiceschanged", once, { once: true });
  window.setTimeout(once, 300);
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
  style: BaronSpeakStyle = "task",
) => {
  if (!enabled || !text.trim()) return;
  if (typeof window === "undefined") return;
  if (onceKey) {
    const storeKey = `baron-spoke:${onceKey}`;
    if (sessionStorage.getItem(storeKey)) return;
    sessionStorage.setItem(storeKey, "1");
  }
  const run = () => speakBaron(text, volumePercent, { chime: true, style });
  warmBaronVoices();
  if (window.speechSynthesis.getVoices().length) run();
  else window.speechSynthesis.addEventListener("voiceschanged", run, { once: true });
};
