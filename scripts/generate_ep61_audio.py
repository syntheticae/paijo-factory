from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 61 (v4.4 Remake) — 6 Rapat Sehari vs Rembug Kampung 10 Menit!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_rapat",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, hari ini kerjaku super padat! Dari jam sembilan pagi sampai jam lima sore penuh enam rapat beruntun tanpa jeda!",
                "display": "Jo, hari ini kerjaku super padat! Dari jam sembilan pagi sampai jam lima sore penuh enam rapat beruntun tanpa jeda!",
                "style": "proud upbeat city-boy bragging about six back-to-back meetings",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["padat", "enam", "rapat"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Enam rapat sehari? Hebat juga tahan duduk segitu lama! Warga kampung rembug sepuluh menit aja langsung kerja bareng, sore selesai!",
                "display": "Enam rapat sehari? Hebat juga tahan duduk segitu lama! Warga kampung rembug sepuluh menit aja langsung kerja bareng, sore selesai!",
                "style": "amused Javanese-Indonesian village friend amazed at sitting through six meetings",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["duduk", "sepuluh", "selesai"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Standar kantor modern, Jo! Pagi rapat siapkan rapat, siang bahas warna slide, sore empat rapat lagi buat selaraskan visi tim!",
                "display": "Standar kantor modern, Jo! Pagi rapat siapkan rapat, siang bahas warna slide, sore empat rapat lagi buat selaraskan visi tim!",
                "style": "defensive city-boy reciting absurd corporate meeting jargon",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["modern", "slide", "visi"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Enam jam duduk cuma sepakat bikin jadwal rapat besok? Terus kerjaan utamamu dikerjain siapa kalau waktunya habis buat ngobrol?",
                "display": "Enam jam duduk cuma sepakat bikin jadwal rapat besok? Terus kerjaan utamamu dikerjain siapa kalau waktunya habis buat ngobrol?",
                "style": "deadpan sharp Javanese-Indonesian roast questioning when actual work gets done",
                "edgeRate": "-5%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 60,
                "punch": ["besok", "siapa", "ngobrol"],
            },
        ],
    },
    {
        "id": "phone_rapat",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Iya juga ya, Jo! Akhirnya kerjaan asliku baru mulai aku garap sendirian jam tujuh malam pas gedung udah sepi!",
                "display": "Iya juga ya, Jo! Akhirnya kerjaan asliku baru mulai aku garap sendirian jam tujuh malam pas gedung udah sepi!",
                "style": "comically panicked city-boy realizing he only starts real work alone at 7pm",
                "edgeRate": "+12%",
                "edgePitch": "+14Hz",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["garap", "tujuh", "sepi"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Pantesan kantornya nggak pernah sepi, Le! <short pause> Gaji dibayar buat rapat, eh kerjanya malah disuruh lembur gratis di luar jam!",
                "display": "Pantesan kantornya nggak pernah sepi, Le! Gaji dibayar buat rapat, eh kerjanya malah disuruh lembur gratis di luar jam!",
                "style": "warm witty chuckle delivering a crisp unpaid-overtime joke",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 120,
                "punch": ["rapat", "lembur", "gratis"],
            },
        ],
    },
]


def synth_ep61_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm GoldenEvening village acoustic & gentle marimba groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.38
    chords = [
        (196.00, 246.94, 293.66),
        (146.83, 185.00, 220.00),
        (164.81, 196.00, 246.94),
        (130.81, 164.81, 196.00),
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        note_freq = c[bar_i % 3] * (1.0 if bar_i % 2 == 0 else 1.5)
        pluck_env = np.exp(-lt * 5.6) * (1.0 - np.exp(-lt * 185.0))
        marimba_env = np.exp(-lt * 11.0) * (1.0 - np.exp(-lt * 320.0))
        pluck = (
            0.50 * np.sin(2 * np.pi * note_freq * lt)
            + 0.14 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 10.0)
            + 0.20 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        ) * pluck_env
        marimba = (
            0.30 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 2.0) * lt)
            + 0.08 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 4.0) * lt) * np.exp(-lt * 20.0)
        ) * marimba_env
        accent = 0.078 if bar_i % 4 == 0 else 0.058
        bgm_mono[s_idx:e_idx] += (pluck + marimba * (0.58 if bar_i % 2 == 1 else 0.28)) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.94], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_rapat", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep61", "Konten-61", SEGMENTS, synth_ep61_bgm, backend="auto", tempo=1.15)
