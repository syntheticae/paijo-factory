from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 50 — Lapak "Ikut Viral": Bulan Satu Ramai, Bulan Tiga Jual Gerobak!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_usaha",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, minggu depan aku mau buka lapak minuman viral yang lagi antre panjang di kota! Tabungan delapan belas setengah juta udah siap kucairin, itungannya dua bulan pasti langsung balik modal!",
                "display": "Jo, minggu depan aku mau buka lapak minuman viral yang lagi antre panjang di kota! Tabungan delapan belas setengah juta udah siap kucairin, itungannya dua bulan pasti langsung balik modal!",
                "style": "overenthusiastic FOMO city-boy planning to drain 18.5 million savings on a trendy viral drink stall",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["viral", "juta", "modal"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Semangat banget ya, Le! Tapi sebelum borong gerobak sama bahan baku, udah keliling lihat jalan raya depan kampung dari ujung ke ujung belum?",
                "display": "Semangat banget ya, Le! Tapi sebelum borong gerobak sama bahan baku, udah keliling lihat jalan raya depan kampung dari ujung ke ujung belum?",
                "style": "calm cautious Javanese-Indonesian village friend asking if Tole checked street competition first",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["gerobak", "keliling", "belum"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Belum sempat muter semua sih, Jo! Yang penting pas lihat video medsos gerainya rame banget sampai antre, kalau telat masuk nanti keburu disalip orang lain!",
                "display": "Belum sempat muter semua sih, Jo! Yang penting pas lihat video medsos gerainya rame banget sampai antre, kalau telat masuk nanti keburu disalip orang lain!",
                "style": "impatient FOMO city-boy worried about missing the hype wave from viral social videos",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["medsos", "antre", "disalip"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Justru udah keduluan enam lapak kembar di satu ruas jalan, Le! Semuanya jual rasa yang sama, warna gerobaknya mirip! Pembeli minggu pertama cuma penasaran nyicip sekali buat konten, masuk bulan ketiga trennya pindah menu baru, pembelinya tinggal enam gelas sehari!",
                "display": "Justru udah keduluan enam lapak kembar di satu ruas jalan, Le! Semuanya jual rasa yang sama, warna gerobaknya mirip! Pembeli minggu pertama cuma penasaran nyicip sekali buat konten, masuk bulan ketiga trennya pindah menu baru, pembelinya tinggal enam gelas sehari!",
                "style": "sharp reality-check Javanese-Indonesian village roast warning about copycat stalls and hype decay",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["kembar", "konten", "gelas"],
            },
        ],
    },
    {
        "id": "phone_usaha",
        "speaker": "none",
        "silentDurationSec": 1.80,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh seriusan sebanyak itu saingannya di satu jalan, Jo! Kalau laku cuma enam gelas sehari, bayar sewa tempat aja nggak nutup!",
                "display": "Waduh seriusan sebanyak itu saingannya di satu jalan, Jo! Kalau laku cuma enam gelas sehari, bayar sewa tempat aja nggak nutup!",
                "style": "alarmed panicking city-boy realizing 6 cups a day won't even cover rent",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["saingannya", "enam", "nutup"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Jangan cuma hitung ramai di video pembukaan, Le! <short pause> Usaha yang bertahan lama itu bukan yang paling cepat ikut tren viral, tapi yang tetap laku waktu orang udah lupa sama trennya!",
                "display": "Jangan cuma hitung ramai di video pembukaan, Le! Usaha yang bertahan lama itu bukan yang paling cepat ikut tren viral, tapi yang tetap laku waktu orang udah lupa sama trennya!",
                "style": "warm hearty laugh turning into timeless grounded UMKM wisdom punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["pembukaan", "viral", "lupa"],
            },
        ],
    },
]


def synth_ep50_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm upbeat village booth marimba-folk groove (F-C-Dm-Bb)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (174.61, 220.00, 261.63),  # F
        (261.63, 329.63, 392.00),  # C
        (293.66, 349.23, 440.00),  # Dm
        (233.08, 293.66, 349.23),  # Bb
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (0.75 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 7.2) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_usaha", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep50", "Konten-50", SEGMENTS, synth_ep50_bgm, backend="auto", tempo=1.28)
