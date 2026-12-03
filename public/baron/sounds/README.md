# Baron playful sounds

Kept lightweight: BGM uses Web Audio `loop` for a continuous seamless play. SFX load on first play (no full-bank preload).

| File | Used for |
|------|----------|
| `bg-music-seamless.ogg` | Looping background music (speaker) |
| `bg-music.mp3` | Same track (mp3 fallback / archive) |
| `cheer-applause.ogg` | Celebration cheer |
| `celebrate.mp3` | Cheer fallback |
| `coins.wav` / `pages.wav` / `map.wav` / `trail.wav` / `garden.wav` | Nav / chest |
| UI clicks / success / soft error | Buttons |

Regenerate BGM with `python scripts/generate-baron-bgm.py` then encode with ffmpeg.

Task read-aloud uses the browser speech voice when enabled.
