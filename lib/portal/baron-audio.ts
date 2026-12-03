/**
 * Baron playful audio — gapless looping BGM (Web Audio) + per-button SFX + celebration cheer.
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

/** Seamless loop asset — designed to crossfade end→start with no quiet gap. */
const MUSIC_SRC = "/baron/sounds/bg-music-seamless.ogg";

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
let musicWanted = false;
const musicListeners = new Set<(playing: boolean) => void>();

let audioCtx: AudioContext | null = null;
let lastCelebrateAt = 0;

/** Web Audio BGM — BufferSource.loop is truly continuous (no HTMLAudio restart gap). */
let musicBuffer: AudioBuffer | null = null;
let musicBufferPromise: Promise<AudioBuffer | null> | null = null;
let musicSource: AudioBufferSourceNode | null = null;
let musicGain: GainNode | null = null;
let musicStartedAt = 0;
let musicOffset = 0;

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

const musicVolume = () => Math.min(0.45, Math.max(0, (prefs.volume / 100) * 0.4));

const ensureMusicGain = (ctx: AudioContext) => {
  if (!musicGain) {
    musicGain = ctx.createGain();
    musicGain.connect(ctx.destination);
  }
  musicGain.gain.value = musicVolume();
  return musicGain;
};

/** Soften codec edge mismatch so BufferSource.loop never clicks. */
const makeBufferSeamless = (buf: AudioBuffer) => {
  const fade = Math.min(Math.floor(buf.sampleRate * 0.04), Math.floor(buf.length / 4));
  if (fade < 8) return buf;
  for (let ch = 0; ch < buf.numberOfChannels; ch += 1) {
    const data = buf.getChannelData(ch);
    for (let i = 0; i < fade; i += 1) {
      const t = i / fade;
      const a = data[i];
      const b = data[data.length - fade + i];
      const blended = b * (1 - t) + a * t;
      data[i] = blended;
      data[data.length - fade + i] = blended;
    }
  }
  return buf;
};

const loadMusicBuffer = async (ctx: AudioContext): Promise<AudioBuffer | null> => {
  if (musicBuffer) return musicBuffer;
  if (!musicBufferPromise) {
    musicBufferPromise = fetch(MUSIC_SRC)
      .then((res) => {
        if (!res.ok) throw new Error(`BGM fetch failed: ${res.status}`);
        return res.arrayBuffer();
      })
      .then((data) => ctx.decodeAudioData(data.slice(0)))
      .then((buf) => {
        musicBuffer = makeBufferSeamless(buf);
        return musicBuffer;
      })
      .catch(() => {
        musicBufferPromise = null;
        return null;
      });
  }
  return musicBufferPromise;
};

const stopMusicSource = () => {
  if (!musicSource) return;
  try {
    musicSource.onended = null;
    musicSource.stop();
  } catch {
    /* already stopped */
  }
  try {
    musicSource.disconnect();
  } catch {
    /* ignore */
  }
  musicSource = null;
};

const captureMusicOffset = () => {
  const ctx = audioCtx;
  if (!ctx || !musicBuffer || !musicSource) {
    musicOffset = 0;
    return;
  }
  const elapsed = Math.max(0, ctx.currentTime - musicStartedAt);
  musicOffset = (musicOffset + elapsed) % musicBuffer.duration;
};

const startMusicSource = async () => {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      /* ignore */
    }
  }

  const buffer = await loadMusicBuffer(ctx);
  if (!buffer || !(musicWanted && !prefs.musicMuted)) return;

  stopMusicSource();
  const gain = ensureMusicGain(ctx);
  gain.gain.value = musicVolume();

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.loopStart = 0;
  source.loopEnd = buffer.duration;
  source.connect(gain);
  const offset = musicOffset > 0 && musicOffset < buffer.duration ? musicOffset : 0;
  source.start(0, offset);
  musicSource = source;
  musicStartedAt = ctx.currentTime;
};

const stopAllMusic = () => {
  captureMusicOffset();
  stopMusicSource();
};

export const isBaronMusicPlaying = () => isBaronMusicWanted();

const syncMusicPlayback = () => {
  if (typeof window === "undefined") return;
  const shouldPlay = musicWanted && !prefs.musicMuted;

  if (!shouldPlay) {
    stopAllMusic();
    notifyMusic();
    return;
  }

  if (musicGain) musicGain.gain.value = musicVolume();
  if (musicSource) {
    notifyMusic();
    return;
  }
  void startMusicSource().then(notifyMusic);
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

  if (musicGain && musicSource) {
    const previous = musicVolume();
    musicGain.gain.value = Math.min(previous, 0.08);
    window.setTimeout(() => {
      if (!(musicWanted && !prefs.musicMuted) || !musicGain) return;
      musicGain.gain.value = musicVolume();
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
  stopAllMusic();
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
