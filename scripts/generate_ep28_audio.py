from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 28 — Toko "Hobi Sebentar": Alat Pro Rp 1,45 Juta, Main 15 Menit Foto Terus Berdebu
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_hobi",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lihat nih raket kelas atlet yang baru gue beli! Kalau mau mulai hobi baru tuh peralatan wajib pro dulu, biar semangat latihannya nggak setengah-setengah!",
                "display": "Jo, lihat nih raket kelas atlet yang baru gue beli! Kalau mau mulai hobi baru tuh peralatan wajib pro dulu, biar semangat latihannya nggak setengah-setengah!",
                "style": "proud flashy city-boy showing off brand new pro racket for a brand new hobby",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["atlet", "pro", "semangat"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih, mantap bener tampilannya, Le! Emang sudah main berapa kali minggu ini, sampai langsung beli raket semahal gaji separuh bulan gitu?",
                "display": "Wih, mantap bener tampilannya, Le! Emang sudah main berapa kali minggu ini, sampai langsung beli raket semahal gaji separuh bulan gitu?",
                "style": "calm wry Javanese-Indonesian village guy questioning sudden expensive hobby purchase",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["mantap", "berapa", "separuh"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Baru sekali sih tadi, Jo, itu pun lima belas menit terus duduk foto-foto buat cerita media sosial. Yang penting niatnya dulu dong!",
                "display": "Baru sekali sih tadi, Jo, itu pun lima belas menit terus duduk foto-foto buat cerita media sosial. Yang penting niatnya dulu dong!",
                "style": "breezy defensive city-boy admitting he only played 15 minutes for social media photos",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["sekali", "foto", "niatnya"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Niat sih niat, Le, tapi lihat daftar hobimu di layar HP! Raket sejuta empat ratus lima puluh ribu, sementara sepeda lipat, gitar, sama alat kopi empat koma dua juta cuma jadi pajangan berdebu!",
                "display": "Niat sih niat, Le, tapi lihat daftar hobimu di layar HP! Raket sejuta empat ratus lima puluh ribu, sementara sepeda lipat, gitar, sama alat kopi empat koma dua juta cuma jadi pajangan berdebu!",
                "style": "sharp deadpan Javanese-Indonesian roast revealing graveyard of dusty seasonal hobbies",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["daftar", "sepeda", "berdebu"],
            },
        ],
    },
    {
        "id": "phone_hobi",
        "speaker": "none",
        "silentDurationSec": 1.90,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Astaga, totalnya hampir lima koma tujuh juta?! Berarti hobi gue sebenernya bukan olahraga dong, Jo, tapi hobi beli peralatan!",
                "display": "Astaga, totalnya hampir lima koma tujuh juta?! Berarti hobi gue sebenernya bukan olahraga dong, Jo, tapi hobi beli peralatan!",
                "style": "shocked comical city-boy realizing he only collects expensive hobby gear",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["Astaga", "olahraga", "peralatan"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Tepat sekali, Le! Mulai hobi itu pakai alat seadanya dulu sampai beneran konsisten! <short pause> Kalau cuma ikut tren, yang makin sehat bukan badanmu, tapi debu di pojok kamar!",
                "display": "Tepat sekali, Le! Mulai hobi itu pakai alat seadanya dulu sampai beneran konsisten! Kalau cuma ikut tren, yang makin sehat bukan badanmu, tapi debu di pojok kamar!",
                "style": "warm hearty laugh turning into crisp witty hobby-discipline takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["seadanya", "konsisten", "debu"],
            },
        ],
    },
]


def synth_ep28_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Upbeat late-afternoon sport-shop comedy groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.37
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
        freq = c[bar_i % 3] * (1.5 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.0) * (1.0 - np.exp(-lt * 210.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 13.5)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.098

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_hobi", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep28", "Konten-28", SEGMENTS, synth_ep28_bgm, backend="auto", tempo=1.15)
