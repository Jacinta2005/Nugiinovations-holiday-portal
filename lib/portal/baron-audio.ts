/**
 * Baron playful audio — looping BGM + per-button SFX + celebration cheer.
 * Kept lightweight: no eager preload of the full sound bank or music.
 */

export type BaronSfx =
  | "click-primary"
  | "click-back"
  | "click-select"
  | "click-soft"
  | "success"
  | "sparkle"
  | "star"
  | "pop"
  | "whoosh"
  | "error-soft"
  | "lock"
  | "mute"
  | "unmute"
  | "task-chime"
  | "tap"
  | "coins"
  | "pages"
  | "map"
  | "trail"
  | "garden"
  | "celebrate";

const SRC: Record<BaronSfx, string> = {
  "click-primary": "/baron/sounds/click-primary.wav",
  "click-back": "/baron/sounds/click-back.wav",
  "click-select": "/baron/sounds/click-select.wav",
  "click-soft": "/baron/sounds/click-soft.wav",
  success: "/baron/sounds/success.wav",
  sparkle: "/baron/sounds/sparkle.wav",
  star: "/baron/sounds/star.wav",
  pop: "/baron/sounds/pop.wav",
  whoosh: "/baron/sounds/whoosh.wav",
  "error-soft": "/baron/sounds/error-soft.wav",
  lock: "/baron/sounds/lock.wav",
  mute: "/baron/sounds/mute.wav",
  unmute: "/baron/sounds/unmute.wav",
  "task-chime": "/baron/sounds/task-chime.wav",
  tap: "/baron/sounds/tap.wav",
  coins: "/baron/sounds/coins.wav",
  pages: "/baron/sounds/pages.wav",
  map: "/baron/sounds/map.wav",
  trail: "/baron/sounds/trail.wav",
  garden: "/baron/sounds/garden.wav",
  celebrate: "/baron/sounds/celebrate.mp3",
};

/** Single cheer source — avoid warming multiple large crowd files on every unlock. */
const CELEBRATE_SRC = "/baron/sounds/cheer-applause.ogg";

const MUSIC_SRC = "/baron/sounds/bg-music.mp3";

/** Tiny core set only — rest loads on first play. */
const CORE_SFX: BaronSfx[] = ["click-soft", "click-primary", "click-back", "success", "sparkle"];

let cheerEl: HTMLAudioElement | null = null;

export const baronButtonSounds = {
  primary: "click-primary" as const,
  back: "click-back" as const,
  select: "click-select" as const,
  soft: "click-soft" as const,
  speaker: "sparkle" as const,
  success: "success" as const,
  star: "star" as const,
  tap: "tap" as const,
  wrong: "error-soft" as const,
  lock: "lock" as const,
  nav: "whoosh" as const,
  pop: "pop" as const,
  chest: "coins" as const,
  book: "pages" as const,
  map: "map" as const,
  trail: "trail" as const,
  garden: "garden" as const,
  celebrate: "celebrate" as const,
};

type AudioPrefs = {
  muted: boolean;
  musicMuted: boolean;
  volume: number;
};

let prefs: AudioPrefs = { muted: false, musicMuted: false, volume: 70 };
const cache = new Map<string, HTMLAudioElement>();
let musicEl: HTMLAudioElement | null = null;
let musicWanted = false;
const musicListeners = new Set<(playing: boolean) => void>();

let audioCtx: AudioContext | null = null;
let lastCelebrateAt = 0;

export const setBaronAudioPrefs = (next: Partial<AudioPrefs>) => {
  prefs = { ...prefs, ...next };
  if (next.musicMuted === true) {
    musicWanted = false;
  }
  syncMusicPlayback();
  notifyMusic();
};

export const getBaronAudioPrefs = () => prefs;

export const isBaronMusicWanted = () => musicWanted && !prefs.musicMuted;

export const subscribeBaronMusic = (fn: (playing: boolean) => void) => {
  musicListeners.add(fn);
  fn(isBaronMusicWanted());
  return () => {
    musicListeners.delete(fn);
  };
};

const notifyMusic = () => {
  const playing = isBaronMusicWanted();
  for (const fn of musicListeners) fn(playing);
};

const getCtx = () => {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new Ctx();
  }
  return audioCtx;
};

const getAudio = (sfx: BaronSfx) => {
  if (typeof window === "undefined") return null;
  let audio = cache.get(sfx);
  if (!audio) {
    audio = new Audio(SRC[sfx]);
    audio.preload = "none";
    cache.set(sfx, audio);
  }
  return audio;
};

const getMusic = () => {
  if (typeof window === "undefined") return null;
  if (!musicEl) {
    musicEl = new Audio(MUSIC_SRC);
    musicEl.loop = true;
    musicEl.preload = "none";
    musicEl.volume = 0.28;
  }
  return musicEl;
};

export const isBaronMusicPlaying = () => isBaronMusicWanted();

const syncMusicPlayback = () => {
  const music = getMusic();
  if (!music) return;
  music.volume = Math.min(0.45, Math.max(0, (prefs.volume / 100) * 0.4));
  if (musicWanted && !prefs.musicMuted) {
    void music.play().then(notifyMusic).catch(() => notifyMusic());
  } else {
    music.pause();
    notifyMusic();
  }
};

const getCheerAudio = () => {
  if (typeof window === "undefined") return null;
  if (!cheerEl) {
    cheerEl = new Audio(CELEBRATE_SRC);
    cheerEl.preload = "none";
  }
  return cheerEl;
};

/** Unlock audio on user gesture (required by browsers). */
export const unlockBaronAudio = () => {
  if (typeof window === "undefined") return;
  const ctx = getCtx();
  if (ctx && ctx.state === "suspended") {
    void ctx.resume();
  }
  void import("@/lib/portal/baron-speak").then(({ warmBaronVoices }) => warmBaronVoices());
  const flag = "__baronAudioUnlocked" as const;
  if ((window as unknown as Record<string, boolean>)[flag]) return;
  (window as unknown as Record<string, boolean>)[flag] = true;
  // Warm one tiny click only — do not download the whole sound bank
  const a = getAudio("click-soft");
  if (a) {
    a.volume = 0;
    void a
      .play()
      .then(() => {
        a.pause();
        a.currentTime = 0;
        a.volume = 1;
      })
      .catch(() => undefined);
  }
};

export const playBaronSfx = (sfx: BaronSfx, opts?: { force?: boolean }) => {
  if (typeof window === "undefined") return;
  if (prefs.muted && !opts?.force) return;
  if (sfx === "celebrate") {
    void playBaronCelebrate(opts);
    return;
  }
  const audio = getAudio(sfx);
  if (!audio) return;
  try {
    audio.pause();
    audio.currentTime = 0;
    audio.volume = Math.min(1, Math.max(0, (prefs.volume / 100) * 0.95));
    void audio.play().catch(() => undefined);
  } catch {
    /* ignore */
  }
};

const speakYaaay = (volume: number) => {
  if (!("speechSynthesis" in window)) return;
  try {
    void import("@/lib/portal/baron-speak").then(({ speakBaron }) => {
      speakBaron("Yaaay!", Math.round(volume * 100), { chime: false, style: "cheer" });
    });
  } catch {
    /* ignore */
  }
};

export const playBaronCelebrate = (opts?: { force?: boolean }) => {
  if (typeof window === "undefined") return;
  unlockBaronAudio();
  if (prefs.muted && !opts?.force) return;

  const now = Date.now();
  if (!opts?.force && now - lastCelebrateAt < 500) return;
  lastCelebrateAt = now;

  const volume = Math.min(1, Math.max(0.75, prefs.volume / 100));

  const music = getMusic();
  if (music && !music.paused) {
    const prev = music.volume;
    music.volume = Math.min(prev, 0.08);
    window.setTimeout(() => {
      if (musicWanted && !prefs.musicMuted) {
        music.volume = Math.min(0.45, Math.max(0, (prefs.volume / 100) * 0.4));
      }
    }, 1600);
  }

  speakYaaay(volume);

  const cheer = getCheerAudio();
  if (cheer) {
    try {
      cheer.pause();
      cheer.currentTime = 0;
      cheer.volume = volume;
      void cheer.play().catch(() => {
        const fallback = new Audio(SRC.celebrate);
        fallback.volume = volume;
        void fallback.play().catch(() => undefined);
      });
    } catch {
      /* ignore */
    }
  }
};

export const startBaronMusic = () => {
  unlockBaronAudio();
  musicWanted = true;
  prefs = { ...prefs, musicMuted: false };
  syncMusicPlayback();
  notifyMusic();
};

export const stopBaronMusic = () => {
  musicWanted = false;
  prefs = { ...prefs, musicMuted: true };
  const music = getMusic();
  if (music) music.pause();
  notifyMusic();
};

export const stopBaronCheer = () => {
  if (typeof window === "undefined") return;
  if (cheerEl) {
    try {
      cheerEl.pause();
      cheerEl.currentTime = 0;
    } catch {
      /* ignore */
    }
  }
};

export const toggleBaronMusic = () => {
  unlockBaronAudio();
  if (isBaronMusicWanted()) {
    stopBaronMusic();
    playBaronSfx("mute", { force: true });
    return false;
  }
  startBaronMusic();
  playBaronSfx("unmute", { force: true });
  return true;
};

/** Preload a small core set only — never the full bank or BGM. */
export const preloadBaronSfx = (list: BaronSfx[] = CORE_SFX) => {
  if (typeof window === "undefined") return;
  for (const sfx of list) {
    const audio = getAudio(sfx);
    if (audio) audio.preload = "metadata";
  }
};
