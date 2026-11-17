/**
 * Baron playful audio — looping BGM + per-button SFX + celebration cheer.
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
  celebrate: "/baron/sounds/celebrate.wav",
};

/** Real crowd cheers first — instant HTMLAudio (no decode delay) so it hits with confetti. */
const CELEBRATE_SOURCES = [
  "/baron/sounds/cheer-applause.ogg",
  "/baron/sounds/celebrate-crowd.ogg",
  "/baron/sounds/celebrate.wav",
];

const MUSIC_SRC = "/baron/sounds/bg-music.wav";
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
const bufferCache = new Map<string, AudioBuffer>();
let lastCelebrateAt = 0;

export const setBaronAudioPrefs = (next: Partial<AudioPrefs>) => {
  prefs = { ...prefs, ...next };
  // Only clear "wanted" when the user explicitly mutes music — never on volume/sfx sync
  if (next.musicMuted === true) {
    musicWanted = false;
  }
  syncMusicPlayback();
  notifyMusic();
};

export const getBaronAudioPrefs = () => prefs;

/** Speaker state — independent of game-SFX mute. */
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
    audio.preload = "auto";
    cache.set(sfx, audio);
  }
  return audio;
};

const getMusic = () => {
  if (typeof window === "undefined") return null;
  if (!musicEl) {
    musicEl = new Audio(MUSIC_SRC);
    musicEl.loop = true;
    musicEl.preload = "auto";
    musicEl.volume = 0.28;
  }
  return musicEl;
};

export const isBaronMusicPlaying = () => isBaronMusicWanted();

const syncMusicPlayback = () => {
  const music = getMusic();
  if (!music) return;
  music.volume = Math.min(0.45, Math.max(0, (prefs.volume / 100) * 0.4));
  // Music follows musicWanted / musicMuted only — game SFX mute must not kill BGM
  if (musicWanted && !prefs.musicMuted) {
    void music.play().then(notifyMusic).catch(() => notifyMusic());
  } else {
    music.pause();
    notifyMusic();
  }
};

const loadBuffer = async (src: string) => {
  const ctx = getCtx();
  if (!ctx) return null;
  const cached = bufferCache.get(src);
  if (cached) return cached;
  const res = await fetch(src);
  if (!res.ok) throw new Error(`fetch ${src}`);
  const raw = await res.arrayBuffer();
  const buf = await ctx.decodeAudioData(raw.slice(0));
  bufferCache.set(src, buf);
  return buf;
};

const getCheerAudio = () => {
  if (typeof window === "undefined") return null;
  if (!cheerEl) {
    cheerEl = new Audio(CELEBRATE_SOURCES[0]);
    cheerEl.preload = "auto";
    // Warm alternate sources so first celebration never waits on network
    for (const src of CELEBRATE_SOURCES.slice(1)) {
      const warm = new Audio(src);
      warm.preload = "auto";
    }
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
  // Warm TTS voices early so the first read-aloud isn't a robotic default
  void import("@/lib/portal/baron-speak").then(({ warmBaronVoices }) => warmBaronVoices());
  const flag = "__baronAudioUnlocked" as const;
  if ((window as unknown as Record<string, boolean>)[flag]) return;
  (window as unknown as Record<string, boolean>)[flag] = true;
  // Warm HTML audio + cheer so celebration can start on the same frame as confetti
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
  const cheer = getCheerAudio();
  if (cheer) {
    cheer.volume = 0;
    void cheer
      .play()
      .then(() => {
        cheer.pause();
        cheer.currentTime = 0;
        cheer.volume = 1;
      })
      .catch(() => undefined);
  }
  for (const src of CELEBRATE_SOURCES) {
    void loadBuffer(src).catch(() => undefined);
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

/** Spoken “Yaaay!” via the shared playful voice helper. */
const speakYaaay = (volume: number) => {
  // Dynamic import-free call path: use speech here with cheer settings so audio stays sync
  if (!("speechSynthesis" in window)) return;
  try {
    // Prefer the Baron speak helper when available (same playful voice ranking)
    void import("@/lib/portal/baron-speak").then(({ speakBaron }) => {
      speakBaron("Yaaay!", Math.round(volume * 100), { chime: false, style: "cheer" });
    });
  } catch {
    /* ignore */
  }
};

/**
 * Yay cheer — starts on the same call stack as confetti (no await before play).
 * Real crowd cheer + spoken “Yaaay!”.
 */
export const playBaronCelebrate = (opts?: { force?: boolean }) => {
  if (typeof window === "undefined") return;
  unlockBaronAudio();
  if (prefs.muted && !opts?.force) return;

  const now = Date.now();
  if (!opts?.force && now - lastCelebrateAt < 500) return;
  lastCelebrateAt = now;

  const volume = Math.min(1, Math.max(0.75, prefs.volume / 100));

  // Duck BGM briefly so the yaaay reads clearly with the confetti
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

  // 1) Spoken yaaay — instant
  speakYaaay(volume);

  // 2) Preloaded crowd cheer — start immediately (same frame as confetti)
  const cheer = getCheerAudio();
  if (cheer) {
    try {
      cheer.pause();
      cheer.currentTime = 0;
      cheer.volume = volume;
      void cheer.play().catch(() => {
        // Fallback chain if primary source fails
        void (async () => {
          for (const src of CELEBRATE_SOURCES.slice(1)) {
            try {
              const audio = new Audio(src);
              audio.volume = volume;
              await audio.play();
              return;
            } catch {
              /* next */
            }
          }
        })();
      });
      return;
    } catch {
      /* fall through */
    }
  }

  // 3) Decoded buffer if HTMLAudio path failed
  const ctx = getCtx();
  if (ctx) {
    void (async () => {
      if (ctx.state === "suspended") {
        try {
          await ctx.resume();
        } catch {
          /* ignore */
        }
      }
      for (const src of CELEBRATE_SOURCES) {
        try {
          const buf = await loadBuffer(src);
          if (!buf) continue;
          const gain = ctx.createGain();
          gain.gain.value = volume;
          gain.connect(ctx.destination);
          const source = ctx.createBufferSource();
          source.buffer = buf;
          source.connect(gain);
          source.start(0);
          return;
        } catch {
          /* next */
        }
      }
    })();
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

/** Stop lingering crowd-cheer so it never bleeds into the next activity. */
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

export const preloadBaronSfx = (list: BaronSfx[] = Object.keys(SRC) as BaronSfx[]) => {
  if (typeof window === "undefined") return;
  for (const sfx of list) getAudio(sfx);
  getMusic();
  void loadBuffer("/baron/sounds/celebrate.wav").catch(() => undefined);
};
