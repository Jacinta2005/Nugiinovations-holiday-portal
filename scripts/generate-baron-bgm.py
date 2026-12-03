"""Generate a catchy, seamless looping kids BGM for the Baron portal."""

from __future__ import annotations

import pathlib
import wave

import numpy as np

SR = 44100
BPM = 132
BEAT = 60.0 / BPM
BARS = 8
BEATS = BARS * 4


def note_freq(name: str) -> float | None:
    notes = {
        "C3": 48,
        "D3": 50,
        "E3": 52,
        "F3": 53,
        "G3": 55,
        "A3": 57,
        "B3": 59,
        "C4": 60,
        "D4": 62,
        "E4": 64,
        "F4": 65,
        "G4": 67,
        "A4": 69,
        "B4": 71,
        "C5": 72,
        "D5": 74,
        "E5": 76,
        "F5": 77,
        "G5": 79,
        "A5": 81,
        "B5": 83,
        "C6": 84,
        "D6": 86,
        "E6": 88,
        "REST": None,
    }
    midi = notes[name]
    if midi is None:
        return None
    return 440.0 * (2 ** ((midi - 69) / 12.0))


def env(length: int, a=0.01, d=0.08, s=0.65, r=0.12) -> np.ndarray:
    a_n = max(1, int(a * SR))
    d_n = max(1, int(d * SR))
    r_n = max(1, int(r * SR))
    s_n = max(0, length - a_n - d_n - r_n)
    e = np.concatenate(
        [
            np.linspace(0, 1, a_n, endpoint=False),
            np.linspace(1, s, d_n, endpoint=False),
            np.full(s_n, s),
            np.linspace(s, 0, r_n, endpoint=True) if r_n else np.array([]),
        ]
    )
    if len(e) < length:
        e = np.pad(e, (0, length - len(e)))
    return e[:length]


def tone(freq: float, length: int, kind: str = "lead", vol: float = 0.2) -> np.ndarray:
    t = np.arange(length) / SR
    if kind == "lead":
        wave_ = (
            0.55 * np.sin(2 * np.pi * freq * t)
            + 0.28 * np.sin(2 * np.pi * freq * 2 * t)
            + 0.12 * np.sin(2 * np.pi * freq * 3 * t)
            + 0.05 * np.sin(2 * np.pi * freq * 4 * t)
        )
        pulse = 0.25 * np.sign(np.sin(2 * np.pi * freq * t) + 0.35)
        wave_ = 0.82 * wave_ + 0.18 * pulse
        e = env(length, 0.008, 0.06, 0.7, 0.1)
    elif kind == "bass":
        wave_ = 0.7 * np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 2 * t)
        e = env(length, 0.005, 0.05, 0.75, 0.08)
    elif kind == "pluck":
        wave_ = np.sin(2 * np.pi * freq * t) * np.exp(-t * 6)
        wave_ += 0.35 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * 8)
        e = env(length, 0.002, 0.04, 0.35, 0.18)
    else:
        wave_ = np.sin(2 * np.pi * freq * t)
        e = env(length)
    return (wave_ * e * vol).astype(np.float64)


def place(buf: np.ndarray, start: int, samples: np.ndarray) -> None:
    end = min(len(buf), start + len(samples))
    sl = end - start
    if sl <= 0:
        return
    buf[start:end] += samples[:sl]


def noise(length: int, seed: int = 42) -> np.ndarray:
    return np.random.default_rng(seed).uniform(-1, 1, length)


def main() -> None:
    n = int(round(BEATS * BEAT * SR))
    mix = np.zeros(n, dtype=np.float64)

    prog = [
        ("C3", "E3", "G3", "C4"),
        ("G3", "B3", "D4", "G4"),
        ("A3", "C4", "E4", "A4"),
        ("F3", "A3", "C4", "F4"),
    ]
    chords = prog * 2

    for bi, chord in enumerate(chords):
        bar_start = int(round(bi * 4 * BEAT * SR))
        root, _, fifth, _ = chord
        pattern = [root, fifth, root, fifth]
        for qi, note in enumerate(pattern):
            f = note_freq(note)
            assert f is not None
            length = int(round(0.9 * BEAT * SR))
            start = bar_start + int(round(qi * BEAT * SR))
            place(mix, start, tone(f, length, "bass", 0.22))

    melody = [
        "E4",
        "REST",
        "G4",
        "REST",
        "C5",
        "REST",
        "G4",
        "E4",
        "D4",
        "REST",
        "G4",
        "REST",
        "B4",
        "REST",
        "G4",
        "D4",
        "E4",
        "REST",
        "A4",
        "REST",
        "C5",
        "A4",
        "E4",
        "REST",
        "F4",
        "A4",
        "C5",
        "REST",
        "A4",
        "REST",
        "F4",
        "REST",
        "G4",
        "E4",
        "C5",
        "REST",
        "E5",
        "REST",
        "C5",
        "G4",
        "B4",
        "G4",
        "D5",
        "REST",
        "B4",
        "REST",
        "G4",
        "D4",
        "A4",
        "REST",
        "C5",
        "E5",
        "C5",
        "A4",
        "E4",
        "REST",
        "F4",
        "A4",
        "C5",
        "A4",
        "G4",
        "E4",
        "C4",
        "REST",
    ]

    eighth = BEAT / 2
    for i, name in enumerate(melody):
        if name == "REST":
            continue
        f = note_freq(name)
        assert f is not None
        length = int(round(0.42 * BEAT * SR))
        start = int(round(i * eighth * SR))
        place(mix, start, tone(f, length, "lead", 0.18))

    arp = ["C5", "E5", "G5", "E5", "B4", "D5", "G5", "D5", "A4", "C5", "E5", "C5", "F4", "A4", "C5", "A4"] * 2
    for i, name in enumerate(arp):
        f = note_freq(name)
        assert f is not None
        start = int(round((i * 0.5 + 0.25) * BEAT * SR))
        length = int(round(0.22 * BEAT * SR))
        place(mix, start, tone(f, length, "pluck", 0.07))

    for bi in range(BEATS):
        start = int(round(bi * BEAT * SR))
        if bi % 2 == 0:
            length = int(0.12 * SR)
            t = np.arange(length) / SR
            kick = np.sin(2 * np.pi * (110 * np.exp(-t * 28) + 45) * t) * np.exp(-t * 18)
            place(mix, start, kick * 0.28)
        else:
            length = int(0.09 * SR)
            sn = noise(length, seed=100 + bi) * np.exp(-np.arange(length) / (0.035 * SR))
            place(mix, start, sn * 0.12)
        for h in (0.0, 0.5):
            hs = start + int(round(h * BEAT * SR))
            length = int(0.03 * SR)
            hh = noise(length, seed=200 + bi) * np.exp(-np.arange(length) / (0.012 * SR))
            place(mix, hs, hh * (0.045 if h else 0.03))

    for bi, chord in enumerate(chords):
        bar_start = int(round(bi * 4 * BEAT * SR))
        length = int(round(3.7 * BEAT * SR))
        pad = np.zeros(length)
        for note in chord:
            f = note_freq(note)
            assert f is not None
            pad += tone(f, length, "bass", 0.045)
        place(mix, bar_start, pad)

    peak = np.max(np.abs(mix)) or 1.0
    mix = mix / peak * 0.86

    # True seamless loop: blend tail into head
    xf = int(0.08 * SR)
    head = mix[:xf].copy()
    tail = mix[-xf:].copy()
    fade_out = np.linspace(1, 0, xf)
    fade_in = np.linspace(0, 1, xf)
    mix[-xf:] = tail * fade_out + head * fade_in
    mix[:xf] = mix[-xf:]

    out_dir = pathlib.Path(__file__).resolve().parents[1] / "public" / "baron" / "sounds"
    wav_path = out_dir / "_bg_tmp.wav"
    with wave.open(str(wav_path), "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((mix * 32767).astype(np.int16).tobytes())
    print(f"wrote {wav_path} duration={n / SR:.3f}s samples={n}")


if __name__ == "__main__":
    main()
