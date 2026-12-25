#!/usr/bin/env python3
"""Reusable story-agnostic audio mixer for FaithvsFact 2D Remotion videos.

Features:
  - Optional clean trim of trailing third-party channel CTA (--trim-end SEC)
  - Synthesizes subtle stereo devotional/ambient SFX bed with ZERO external assets:
      * Warm drone (Sa-Pa-Sa in configurable root Hz)
      * Distant resonant temple bell chimes (--bell-at SEC, repeatable)
      * Soft conch / shankha swells (--conch-at SEC, repeatable)
      * Optional reed/flute motif notes (--flute-start/--flute-end)
  - Optional 100% HARD-SILENCE cut (--freeze-start SEC --freeze-end SEC)
  - Extends closing by --outro-sec (default 6.0s) with smooth flute/bell fade-out
  - Normalizes final stereo master to -14 LUFS integrated (-1.0 dBTP true peak)
"""

from __future__ import annotations

import argparse
import math
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np

SAMPLE_RATE = 44100


def probe_duration(audio_path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(audio_path),
        ],
        text=True,
    ).strip()
    return float(out)


def synth_bell(t_rel: np.ndarray, freq: float = 528.0, dur: float = 4.6) -> np.ndarray:
    mask = (t_rel >= 0) & (t_rel < dur)
    out = np.zeros_like(t_rel)
    if not np.any(mask):
        return out
    tt = t_rel[mask]
    sig = (
        0.52 * np.sin(2 * math.pi * freq * tt) * np.exp(-tt * 1.12)
        + 0.28 * np.sin(2 * math.pi * (freq * 2.003) * tt) * np.exp(-tt * 1.85)
        + 0.14 * np.sin(2 * math.pi * (freq * 2.756) * tt) * np.exp(-tt * 2.75)
        + 0.08 * np.sin(2 * math.pi * (freq * 4.07) * tt) * np.exp(-tt * 4.1)
    )
    out[mask] = sig * np.minimum(1.0, tt / 0.008)
    return out


def synth_flute_note(t_rel: np.ndarray, freq: float, dur: float, amp: float = 0.20) -> np.ndarray:
    mask = (t_rel >= 0) & (t_rel < dur)
    out = np.zeros_like(t_rel)
    if not np.any(mask):
        return out
    tt = t_rel[mask]
    vib = 1.0 + 0.005 * np.sin(2 * math.pi * 5.2 * tt) * np.minimum(1.0, tt / 0.35)
    phase = 2 * math.pi * freq * np.cumsum(vib) / SAMPLE_RATE
    env = np.minimum(1.0, tt / 0.14) * np.minimum(1.0, (dur - tt) / 0.22)
    tone = 0.78 * np.sin(phase) + 0.18 * np.sin(2 * phase) + 0.04 * np.sin(3 * phase)
    out[mask] = tone * env * amp
    return out


def build_sfx_bed(
    total_dur: float,
    narr_end: float,
    root_hz: float,
    bell_times: list[float],
    conch_times: list[float],
    freeze_start: float | None,
    freeze_end: float | None,
    outro_sec: float,
) -> np.ndarray:
    n = int(round(total_dur * SAMPLE_RATE))
    t = np.arange(n, dtype=np.float64) / SAMPLE_RATE

    # Warm Sa-Pa-Sa harmonic drone
    drone = (
        0.10 * np.sin(2 * math.pi * root_hz * t)
        + 0.06 * np.sin(2 * math.pi * (root_hz * 1.5) * t + 0.7)
        + 0.035 * np.sin(2 * math.pi * (root_hz * 2.0) * t + 1.4)
        + 0.015 * np.sin(2 * math.pi * (root_hz * 3.0) * t)
    )
    drone *= 0.85 + 0.15 * np.sin(2 * math.pi * 0.16 * t)

    # Conch / warm harmonic swells
    conch = np.zeros(n, dtype=np.float64)
    for start in conch_times:
        dur = 4.0
        m = (t >= start) & (t < start + dur)
        ct = t[m] - start
        c_env = np.minimum(1.0, ct / 1.0) * np.minimum(1.0, (dur - ct) / 1.2)
        conch[m] += 0.11 * c_env * (
            0.7 * np.sin(2 * math.pi * (root_hz * 2.0) * ct)
            + 0.3 * np.sin(2 * math.pi * (root_hz * 4.0) * ct)
        )

    # Resonant temple bells
    bells = np.zeros(n, dtype=np.float64)
    for idx, bt in enumerate(bell_times):
        bf = 528.0 if idx % 2 == 0 else 587.33
        ba = 0.34 if bt >= narr_end else 0.20
        bells += ba * synth_bell(t - bt, bf, 4.6)

    # Gentle pentatonic closing flute phrase extending across the outro
    flute = np.zeros(n, dtype=np.float64)
    if outro_sec > 0.5:
        ratios = (5.03, 4.49, 4.00, 3.00)  # Pentatonic descending cadence
        span = max(1.0, outro_sec - 0.6)
        step = span / len(ratios)
        for i, ratio in enumerate(ratios):
            st = max(0.0, narr_end - 0.7 + i * step)
            flute += synth_flute_note(t - st, root_hz * ratio, step + 0.9, amp=0.19)

    bed = drone + conch + bells + flute
    env = np.full(n, 0.24, dtype=np.float64)
    fi = min(n, int(1.2 * SAMPLE_RATE))
    env[:fi] = np.linspace(0.0, 0.24, fi)

    if outro_sec > 0:
        l0 = min(n, int(max(0.0, narr_end - 0.5) * SAMPLE_RATE))
        l1 = min(n, int(min(total_dur, narr_end + 1.2) * SAMPLE_RATE))
        if l1 > l0:
            env[l0:l1] = np.linspace(0.24, 0.62, l1 - l0)
            env[l1:] = 0.62

    fo = min(n, int(2.6 * SAMPLE_RATE))
    env[-fo:] *= np.linspace(1.0, 0.0, fo) ** 1.3

    # Optional HARD 100% dead-silence cut for dramatic freeze beats
    if freeze_start is not None and freeze_end is not None and freeze_end > freeze_start:
        c0 = min(n, max(0, int(freeze_start * SAMPLE_RATE)))
        c1 = min(n, c0 + int(0.015 * SAMPLE_RATE))
        r0 = min(n, max(c1, int(freeze_end * SAMPLE_RATE)))
        r1 = min(n, r0 + int(0.6 * SAMPLE_RATE))
        env[c0:c1] *= np.linspace(1.0, 0.0, c1 - c0)
        env[c1:r0] = 0.0
        env[r0:r1] *= np.linspace(0.0, 1.0, r1 - r0)

    left = np.clip(bed * env, -0.95, 0.95)
    shift = int(0.007 * SAMPLE_RATE)
    right = np.roll(left, shift)
    right[:shift] = 0.0
    return (np.stack([left, right], axis=1) * 32767.0).astype(np.int16)


def main():
    parser = argparse.ArgumentParser(description="Mix narration + ducked ambient SFX to -14 LUFS master MP3")
    parser.add_argument("--input", required=True, help="Source voiceover audio file")
    parser.add_argument("--out", required=True, help="Output mixed master MP3 path")
    parser.add_argument("--trim-end", type=float, default=None, help="Optional cutoff time (s) to strip trailing CTA")
    parser.add_argument("--trim-fade", type=float, default=0.45, help="Fade-out duration (s) when --trim-end is used")
    parser.add_argument("--outro-sec", type=float, default=6.0, help="Silent + musical outro extension (s)")
    parser.add_argument("--freeze-start", type=float, default=None, help="Start of 100%% dead-silence SFX cut (s)")
    parser.add_argument("--freeze-end", type=float, default=None, help="End of dead-silence SFX cut (s)")
    parser.add_argument("--root-hz", type=float, default=146.83, help="Drone root frequency in Hz (default D3=146.83)")
    parser.add_argument("--bell-at", type=float, action="append", default=None, help="Bell timestamp (s); repeatable")
    parser.add_argument("--conch-at", type=float, action="append", default=None, help="Conch swell timestamp (s); repeatable")
    parser.add_argument("--target-lufs", type=float, default=-14.0, help="Integrated loudness target (default -14)")
    args = parser.parse_args()

    src = Path(args.input).resolve()
    out_mp3 = Path(args.out).resolve()
    out_mp3.parent.mkdir(parents=True, exist_ok=True)

    raw_dur = probe_duration(src)
    narr_end = min(raw_dur, args.trim_end) if args.trim_end else raw_dur
    total_dur = narr_end + max(0.0, args.outro_sec)

    bells = list(args.bell_at) if args.bell_at else [0.5, narr_end + 0.15]
    if args.freeze_end and args.freeze_end not in bells:
        bells.append(args.freeze_end)
    if args.outro_sec >= 4.0:
        bells.append(narr_end + args.outro_sec * 0.5)
    conchs = list(args.conch_at) if args.conch_at else [0.4]
    if args.freeze_end and args.freeze_end not in conchs:
        conchs.append(args.freeze_end)

    pcm = build_sfx_bed(
        total_dur=total_dur,
        narr_end=narr_end,
        root_hz=args.root_hz,
        bell_times=sorted(bells),
        conch_times=sorted(conchs),
        freeze_start=args.freeze_start,
        freeze_end=args.freeze_end,
        outro_sec=max(0.0, args.outro_sec),
    )

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        sfx_wav = Path(tf.name)
    try:
        with wave.open(str(sfx_wav), "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(SAMPLE_RATE)
            wf.writeframes(pcm.tobytes())

        trim_chain = ""
        if args.trim_end:
            fade_st = max(0.0, narr_end - args.trim_fade)
            trim_chain = f"atrim=0:{narr_end:.3f},asetpts=PTS-STARTPTS,afade=t=out:st={fade_st:.3f}:d={args.trim_fade:.3f},"

        subprocess.run(
            [
                "ffmpeg", "-y", "-v", "error",
                "-i", str(src),
                "-i", str(sfx_wav),
                "-filter_complex",
                f"[0:a]{trim_chain}aresample=44100,aformat=channel_layouts=stereo,apad=whole_dur={total_dur:.3f}[narr];"
                f"[1:a]aresample=44100,aformat=channel_layouts=stereo[sfx];"
                f"[narr][sfx]amix=inputs=2:duration=longest:dropout_transition=0:normalize=0,"
                f"loudnorm=I={args.target_lufs:.1f}:TP=-1.0:LRA=11[out]",
                "-map", "[out]",
                "-t", f"{total_dur:.3f}",
                "-c:a", "libmp3lame", "-b:a", "192k", "-ar", "44100",
                str(out_mp3),
            ],
            check=True,
        )
    finally:
        sfx_wav.unlink(missing_ok=True)

    print(f"DONE: {out_mp3} (narr={narr_end:.2f}s, total={total_dur:.2f}s, target={args.target_lufs:.1f} LUFS)")


if __name__ == "__main__":
    main()
