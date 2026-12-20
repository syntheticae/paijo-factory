from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 25 — Bengkel "Sabar Motor": Modif Rp 1,37 Juta, Lupa Ganti Oli 8 Bulan!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_bengkel",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, apes banget motor gue mogok pas lagi keren-kerennya! Padahal spion baru gue ganti model mini, stiker udah karbon semua, lampu aja kedip-kedip kayak panggung hajatan!",
                "display": "Jo, apes banget motor gue mogok pas lagi keren-kerennya! Padahal spion baru gue ganti model mini, stiker udah karbon semua, lampu aja kedip-kedip kayak panggung hajatan!",
                "style": "dramatic proud city-boy bragging about flashy bike mods right after breakdown",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["mogok", "karbon", "hajatan"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Tampangnya sih siap balap, Le, tapi suaranya barusan kayak kaleng kerupuk jatuh! Kapan terakhir kamu ganti oli sama servis beneran?",
                "display": "Tampangnya sih siap balap, Le, tapi suaranya barusan kayak kaleng kerupuk jatuh! Kapan terakhir kamu ganti oli sama servis beneran?",
                "style": "deadpan amused Javanese-Indonesian village guy asking about neglected engine oil",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["kerupuk", "oli", "servis"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ah oli gampang lah, Jo, kan nggak kelihatan dari luar! Yang penting di tongkrongan bodinya kinclong dulu biar motor nggak kalah gaya!",
                "display": "Ah oli gampang lah, Jo, kan nggak kelihatan dari luar! Yang penting di tongkrongan bodinya kinclong dulu biar motor nggak kalah gaya!",
                "style": "carefree defensive city-boy prioritizing shiny looks over maintenance",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["luar", "kinclong", "gaya"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Kinclong di luar, kering di dalem, Le! Modif luar hampir satu koma empat juta, tapi delapan bulan nggak pernah ganti oli, bensin isi sepuluh ribu terus, sekarang estimasi turun mesin hampir dua juta!",
                "display": "Kinclong di luar, kering di dalem, Le! Modif luar hampir satu koma empat juta, tapi delapan bulan nggak pernah ganti oli, bensin isi sepuluh ribu terus, sekarang estimasi turun mesin hampir dua juta!",
                "style": "sharp deadpan Javanese-Indonesian roast contrasting Rp 1.37M mods with seized engine",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 70,
                "gapAfterMs": 95,
                "punch": ["juta", "delapan", "mesin"],
            },
        ],
    },
    {
        "id": "phone_bengkel",
        "speaker": "none",
        "silentDurationSec": 1.90,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Waduh, satu juta delapan ratus lima puluh ribu buat turun mesin?! Gara-gara pelit oli lima puluh ribu, sekarang motor gue malah nginep di bengkel!",
                "display": "Waduh, satu juta delapan ratus lima puluh ribu buat turun mesin?! Gara-gara pelit oli lima puluh ribu, sekarang motor gue malah nginep di bengkel!",
                "style": "panicked shocked city-boy regretting skipping cheap oil changes",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["delapan", "pelit", "nginep"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Motor itu butuh dirawat mesinnya, Le, bukan cuma pujian tongkrongan! <short pause> Sama kayak hidup, jangan dipoles luarnya doang sampai mogok di jalan!",
                "display": "Motor itu butuh dirawat mesinnya, Le, bukan cuma pujian tongkrongan! Sama kayak hidup, jangan dipoles luarnya doang sampai mogok di jalan!",
                "style": "warm hearty laugh turning into punchy life-vs-motor satire",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["mesin", "luarnya", "mogok"],
            },
        ],
    },
]


def synth_ep25_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Groovy warm afternoon village guitar-bass pluck (A-D-E-A)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.40
    chords = [
        (220.00, 277.18, 329.63),  # A
        (146.83, 185.00, 220.00),  # D
        (164.81, 207.65, 246.94),  # E
        (220.00, 277.18, 329.63),  # A
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (1.5 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.0) * (1.0 - np.exp(-lt * 210.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 13.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_bengkel", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep25", "Konten-25", SEGMENTS, synth_ep25_bgm, backend="auto", tempo=1.17)
