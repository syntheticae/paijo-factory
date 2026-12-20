from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 9 — Satir Gengsi Gym ("Langganan Gym Mahal Rp 650 Ribu, Cuma Buat Foto Cermin", Taman Jogging Pagi 06:30)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_gym",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, pagi-pagi gini jangan cuma jalan santai dong! Liat nih, gue baru perpanjang member gym eksklusif enam ratus lima puluh ribu sebulan!",
                "display": "Jo, pagi-pagi gini jangan cuma jalan santai dong! Liat nih, gue baru perpanjang member gym eksklusif enam ratus lima puluh ribu sebulan!",
                "style": "energetic proud Indonesian city-boy bragging about expensive gym membership",
                "leadPadMs": 110,
                "gapAfterMs": 175,
                "punch": ["member", "gym", "enam", "ratus"],
            },
        ],
    },
    {
        "id": "paijo_salut",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih, niat bener mau hidup sehat, Le. Berarti ototmu sekarang udah kayak binaragawan yang sering muncul di botol suplemen dong?",
                "display": "Wih, niat bener mau hidup sehat, Le. Berarti ototmu sekarang udah kayak binaragawan yang sering muncul di botol suplemen dong?",
                "style": "calm dryly amused Javanese-Indonesian village guy teasing playfully",
                "leadPadMs": 95,
                "gapAfterMs": 175,
                "punch": ["ototmu", "binaragawan", "suplemen"],
            },
        ],
    },
    {
        "id": "tole_pamer",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya masih proses lah, Jo! Tapi suasananya tuh berkelas banget, ber-AC dingin, lampunya bagus, terus cerminnya lebar banget!",
                "display": "Ya masih proses lah, Jo! Tapi suasananya tuh berkelas banget, ber-AC dingin, lampunya bagus, terus cerminnya lebar banget!",
                "style": "enthusiastic shallow Indonesian city-boy bragging about gym AC and mirrors",
                "leadPadMs": 90,
                "gapAfterMs": 175,
                "punch": ["berkelas", "dingin", "cerminnya"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, bayar enam ratus lima puluh ribu tiap bulan, tapi yang kamu banggain AC sama cermin lebar? Coba buka catatan latihan di aplikasi gym kamu dulu, Le!",
                "display": "Bentar, bayar enam ratus lima puluh ribu tiap bulan, tapi yang kamu banggain AC sama cermin lebar? Coba buka catatan latihan di aplikasi gym kamu dulu, Le!",
                "style": "sharp deadpan Javanese-Indonesian roast questioning fake workout habit",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 300,
                "gapAfterMs": 165,
                "punch": ["banggain", "catatan", "aplikasi"],
            },
        ],
    },
    {
        "id": "phone_gym",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, kan pencahayaan cermin itu penting buat cek kemajuan badan, Jo! Masa latihan nggak diabadikan?",
                "display": "Eh, kan pencahayaan cermin itu penting buat cek kemajuan badan, Jo! Masa latihan nggak diabadikan?",
                "style": "flustered panicked Indonesian city-boy defending gym mirror selfies",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 175,
                "punch": ["pencahayaan", "cermin", "diabadikan"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Sebulan cuma datang dua kali, empat puluh lima menit foto cermin, enam menit angkat beban! <short pause> Di kampung lari keliling lapangan gratis, badan sehat, rekening juga nggak ikut kurus, Le!",
                "display": "Sebulan cuma datang dua kali, empat puluh lima menit foto cermin, enam menit angkat beban! Di kampung lari keliling lapangan gratis, badan sehat, rekening juga nggak ikut kurus, Le!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["dua", "kali", "gratis", "kurus"],
            },
        ],
    },
]


def synth_ep09_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp morning jogging acoustic guitar & light marimba bounce (D-A-Bm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.32
    chords = [
        (293.66, 369.99, 440.00),  # D
        (220.00, 277.18, 329.63),  # A
        (246.94, 293.66, 369.99),  # Bm
        (196.00, 246.94, 293.66),  # G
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
        env = np.exp(-lt * 9.2) * (1.0 - np.exp(-lt * 250.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 16.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.102

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_gym", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep09", "Konten-9", SEGMENTS, synth_ep09_bgm, backend="auto", tempo=1.06)
