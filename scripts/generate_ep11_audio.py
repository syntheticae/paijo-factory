from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 11 — Satir Utang Lebih Galak ("Pas Pinjam Uang Manis, Pas Ditagih Malah Galak & Pamer Liburan", Angkringan Malam 19:30)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_utang",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, tolongin gue dong, uang gue bulan ini lagi seret banget! Pinjaman lima ratus ribu bulan lalu boleh diundur minggu depan lagi nggak?",
                "display": "Jo, tolongin gue dong, uang gue bulan ini lagi seret banget! Pinjaman lima ratus ribu bulan lalu boleh diundur minggu depan lagi nggak?",
                "style": "pleading Indonesian city-boy begging friend to delay paying back debt",
                "leadPadMs": 110,
                "gapAfterMs": 175,
                "punch": ["seret", "lima", "ratus", "diundur"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho, bulan kemarin bilangnya cuma pinjam tiga hari buat bayar listrik, Le. Terus pas aku tanyain baik-baik kemarin, kenapa malah kamu yang marah?",
                "display": "Lho, bulan kemarin bilangnya cuma pinjam tiga hari buat bayar listrik, Le. Terus pas aku tanyain baik-baik kemarin, kenapa malah kamu yang marah?",
                "style": "calm puzzled Javanese-Indonesian village guy recalling polite debt reminder",
                "leadPadMs": 95,
                "gapAfterMs": 175,
                "punch": ["tiga", "hari", "marah"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya cara nagih lo bikin gue stres tau nggak, Jo! Kan lo tau sendiri gue lagi berjuang hemat, makan aja cuma sanggup nasi kecap tiap hari!",
                "display": "Ya cara nagih lo bikin gue stres tau nggak, Jo! Kan lo tau sendiri gue lagi berjuang hemat, makan aja cuma sanggup nasi kecap tiap hari!",
                "style": "indignant dramatic Indonesian city-boy pretending to live poorly",
                "leadPadMs": 90,
                "gapAfterMs": 175,
                "punch": ["stres", "hemat", "nasi", "kecap"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, ngaku makan nasi kecap tiap hari, tapi tangan kananmu nenteng kotak oleh-oleh wisata mahal? Coba buka unggahan ceritamu yang lupa kamu sembunyiin dari aku tadi sore, Le!",
                "display": "Bentar, ngaku makan nasi kecap tiap hari, tapi tangan kananmu nenteng kotak oleh-oleh wisata mahal? Coba buka unggahan ceritamu yang lupa kamu sembunyiin dari aku tadi sore, Le!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing expensive souvenir bag",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 300,
                "gapAfterMs": 165,
                "punch": ["oleh-oleh", "ceritamu", "sembunyiin"],
            },
        ],
    },
    {
        "id": "phone_utang",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, itu tadi traktiran temen sekantor kok, Jo! Beneran deh, aku cuma numpang foto sama pegangin kotaknya doang!",
                "display": "Eh, itu tadi traktiran temen sekantor kok, Jo! Beneran deh, aku cuma numpang foto sama pegangin kotaknya doang!",
                "style": "flustered panicked Indonesian city-boy stammering absurd excuse",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 175,
                "punch": ["traktiran", "numpang", "foto"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Numpang pegangin kotak oleh-oleh sampai kebawa pulang ke kampung, Le! <short pause> Inget ya, pas butuh ngomongnya halus, pas bayar jangan galak. Utang itu amanah, bukan donasi buat modal liburan!",
                "display": "Numpang pegangin kotak oleh-oleh sampai kebawa pulang ke kampung, Le! Inget ya, pas butuh ngomongnya halus, pas bayar jangan galak. Utang itu amanah, bukan donasi buat modal liburan!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["amanah", "donasi", "liburan"],
            },
        ],
    },
]


def synth_ep11_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm evening angkringan acoustic guitar & light ukulele strum (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (196.00, 246.94, 293.66),  # G
        (293.66, 369.99, 440.00),  # D
        (164.81, 196.00, 246.94),  # Em
        (261.63, 329.63, 392.00),  # C
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (2.0 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.4) * (1.0 - np.exp(-lt * 230.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_utang", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep11", "Konten-11", SEGMENTS, synth_ep11_bgm, backend="auto", tempo=1.06)
