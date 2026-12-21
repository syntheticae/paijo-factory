from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 59 (v4.4 Remake) — Matcha "Kalcer" Rp 98 Ribu vs Teh Poci Rp 3 Ribu!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_matcha",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, aku baru beli matcha kalcer viral nih! Sembilan puluh delapan ribu segelas, katanya bikin mood naik seharian!",
                "display": "Jo, aku baru beli matcha kalcer viral nih! Sembilan puluh delapan ribu segelas, katanya bikin mood naik seharian!",
                "style": "hyped city-boy bragging about buying a trendy Rp 98k matcha latte",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["matcha", "delapan", "mood"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Buset, segelas kecil harganya hampir seratus ribu? Sama-sama daun teh kok beda jauh sama teh poci di teras yang cuma tiga ribu?",
                "display": "Buset, segelas kecil harganya hampir seratus ribu? Sama-sama daun teh kok beda jauh sama teh poci di teras yang cuma tiga ribu?",
                "style": "amused astonished Javanese-Indonesian village friend comparing tea prices",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["seratus", "poci", "tiga"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ini beda resep, Jo! Bubuk matcha seremonial enam puluh delapan ribu, susu oat delapan belas ribu, krim atas dua belas ribu!",
                "display": "Ini beda resep, Jo! Bubuk matcha seremonial enam puluh delapan ribu, susu oat delapan belas ribu, krim atas dua belas ribu!",
                "style": "defensive city-boy reciting trendy cafe add-ons proudly",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["seremonial", "oat", "krim"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Rinciannya keren, Le, tapi coba intip isinya! Tujuh puluh persen es batu, tiga sedot langsung bunyi sedotan kosong!",
                "display": "Rinciannya keren, Le, tapi coba intip isinya! Tujuh puluh persen es batu, tiga sedot langsung bunyi sedotan kosong!",
                "style": "deadpan sharp Javanese-Indonesian roast exposing the 70 percent ice cube reality",
                "edgeRate": "-5%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 60,
                "punch": ["es", "batu", "kosong"],
            },
        ],
    },
    {
        "id": "phone_matcha",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Ya ampun, bener juga! Kalau seminggu tiga gelas aja udah hampir tiga ratus ribu cuma buat minum susu rasa rumput!",
                "display": "Ya ampun, bener juga! Kalau seminggu tiga gelas aja udah hampir tiga ratus ribu cuma buat minum susu rasa rumput!",
                "style": "comically panicked city-boy shocked at spending nearly Rp 300k a week on grassy milk",
                "edgeRate": "+12%",
                "edgePitch": "+14Hz",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["ratus", "susu", "rumput"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Lain kali kalau mau estetik, Le, seduh teh poci tiga ribu di gelas kaca terus kasih nama asing, pasti langsung laku!",
                "display": "Lain kali kalau mau estetik, Le, seduh teh poci tiga ribu di gelas kaca terus kasih nama asing, pasti langsung laku!",
                "style": "mischievous warm chuckle delivering a fresh marketing joke punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 120,
                "punch": ["poci", "asing", "laku"],
            },
        ],
    },
]


def synth_ep59_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm golden-afternoon village acoustic & gentle chime groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.37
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
        pluck_env = np.exp(-lt * 6.2) * (1.0 - np.exp(-lt * 190.0))
        chime_env = np.exp(-lt * 8.5) * (1.0 - np.exp(-lt * 290.0))
        pluck = (
            0.52 * np.sin(2 * np.pi * note_freq * lt)
            + 0.16 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 10.5)
            + 0.18 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        ) * pluck_env
        chime = (
            0.30 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 2.0) * lt)
            + 0.10 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 4.0) * lt) * np.exp(-lt * 18.0)
        ) * chime_env
        accent = 0.082 if bar_i % 4 == 0 else 0.064
        bgm_mono[s_idx:e_idx] += (pluck + chime * (0.58 if bar_i % 2 == 1 else 0.28)) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.94], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_matcha", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep59", "Konten-59", SEGMENTS, synth_ep59_bgm, backend="auto", tempo=1.15)
