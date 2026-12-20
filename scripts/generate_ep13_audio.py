from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 13 — Satir Zonk Belanja Online Miniatur ("Beli Kursi Lipat Online Rp 18 Ribu, Pas Datang Sebesar Kotak Sabun!", Teras Loket Paket 10:30)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_paket",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lo harus liat promo gila gue hari ini! Masa kursi lipat gunung tebal yang biasanya dua ratus ribu, barusan gue sikat cuma delapan belas ribu doang!",
                "display": "Jo, lo harus liat promo gila gue hari ini! Masa kursi lipat gunung tebal yang biasanya dua ratus ribu, barusan gue sikat cuma delapan belas ribu doang!",
                "style": "excited proud Indonesian city-boy bragging about unreal online flash sale bargain",
                "leadPadMs": 110,
                "gapAfterMs": 175,
                "punch": ["promo", "kursi", "delapan", "belas"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Delapan belas ribu dapat kursi gunung yang kokoh, Le? Terus kenapa kotak paket yang baru kamu ambil dari loket ukurannya cuma segede kotak sabun begitu?",
                "display": "Delapan belas ribu dapat kursi gunung yang kokoh, Le? Terus kenapa kotak paket yang baru kamu ambil dari loket ukurannya cuma segede kotak sabun begitu?",
                "style": "skeptical bemused Javanese-Indonesian village guy questioning tiny parcel box",
                "leadPadMs": 95,
                "gapAfterMs": 175,
                "punch": ["paket", "kotak", "sabun"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya jelas dong, ini teknologi lipat super ringkas dari luar negeri, Jo! Begitu dibuka nanti langsung ngembang gede kayak tenda camping otomatis!",
                "display": "Ya jelas dong, ini teknologi lipat super ringkas dari luar negeri, Jo! Begitu dibuka nanti langsung ngembang gede kayak tenda camping otomatis!",
                "style": "overconfident enthusiastic Indonesian city-boy defending suspiciously tiny package",
                "leadPadMs": 90,
                "gapAfterMs": 175,
                "punch": ["teknologi", "ringkas", "ngembang"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Ngembang apanya, Le? Tadi pas kamu sibuk bayar COD, aku keburu baca tulisan kecil di halaman BelanjaKilat yang sengaja ditulis pelapaknya!",
                "display": "Ngembang apanya, Le? Tadi pas kamu sibuk bayar COD, aku keburu baca tulisan kecil di halaman BelanjaKilat yang sengaja ditulis pelapaknya!",
                "style": "sharp deadpan Javanese-Indonesian roast revealing hidden fine print",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 300,
                "gapAfterMs": 165,
                "punch": ["tulisan", "kecil", "belanjakilat"],
            },
        ],
    },
    {
        "id": "phone_paket",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Lho, ukuran sembilan kali tujuh senti, miniatur pajangan meja boneka?! Terus ini buat duduk siapa dong, Jo?",
                "display": "Lho, ukuran sembilan kali tujuh senti, miniatur pajangan meja boneka?! Terus ini buat duduk siapa dong, Jo?",
                "style": "shocked panicked Indonesian city-boy realizing he bought a miniature doll chair",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 175,
                "punch": ["sembilan", "miniatur", "boneka"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Cocok buat senderan kelingking kaki kalau lagi pegel, Le! <short pause> Inget ya, harga kelewat murah biasanya ada syaratnya. Baca deskripsi sama ulasan dulu sebelum pencet bayar!",
                "display": "Cocok buat senderan kelingking kaki kalau lagi pegel, Le! Inget ya, harga kelewat murah biasanya ada syaratnya. Baca deskripsi sama ulasan dulu sebelum pencet bayar!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["murah", "deskripsi", "ulasan", "bayar"],
            },
        ],
    },
]


def synth_ep13_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Cheerful mid-morning acoustic guitar & light woodblock bounce (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.34
    chords = [
        (261.63, 329.63, 392.00),  # C
        (196.00, 246.94, 293.66),  # G
        (220.00, 261.63, 329.63),  # Am
        (174.61, 220.00, 261.63),  # F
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
        env = np.exp(-lt * 8.6) * (1.0 - np.exp(-lt * 240.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_paket", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep13", "Konten-13", SEGMENTS, synth_ep13_bgm, backend="auto", tempo=1.06)
