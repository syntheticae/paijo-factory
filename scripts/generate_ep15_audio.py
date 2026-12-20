from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 15 — Satir Diet Mulai Senin ("Klaim Diet Ketat Mulai Senin, Eh Pesan Boba Topping Penuh & Gorengan!", Lapak Gorengan 15:45)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_diet",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Mulai hari ini gue resmi diet ketat, Jo! Makanya barusan cuma beli camilan ringan sama minuman less sugar biar berat badan langsung turun!",
                "display": "Mulai hari ini gue resmi diet ketat, Jo! Makanya barusan cuma beli camilan ringan sama minuman less sugar biar berat badan langsung turun!",
                "style": "cheerful confident Indonesian city-boy bragging about starting a strict diet",
                "leadPadMs": 110,
                "gapAfterMs": 175,
                "punch": ["diet", "ketat", "turun"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Diet ketat macam apa, Le? Itu tanganmu bawa kantong gorengan hangat masih mengepul, terus di meja sebelahnya ada gelas boba ukuran ember begitu?",
                "display": "Diet ketat macam apa, Le? Itu tanganmu bawa kantong gorengan hangat masih mengepul, terus di meja sebelahnya ada gelas boba ukuran ember begitu?",
                "style": "calm skeptical Javanese-Indonesian village guy raising eyebrows at giant snacks",
                "leadPadMs": 95,
                "gapAfterMs": 175,
                "punch": ["gorengan", "boba", "ember"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Tenang aja, Jo, ini udah gue hitung kok! Bobanya kan udah pesan kurang gula, terus gorengannya cuma ganjel perut sore biar nggak lemes!",
                "display": "Tenang aja, Jo, ini udah gue hitung kok! Bobanya kan udah pesan kurang gula, terus gorengannya cuma ganjel perut sore biar nggak lemes!",
                "style": "defensive self-assured Indonesian city-boy rationalizing junk food as diet",
                "leadPadMs": 90,
                "gapAfterMs": 175,
                "punch": ["kurang", "gula", "ganjel"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Kurang gula tapi minta tambahan boba dobel sama krim keju di atasnya, Le? Coba kamu lihat rekap aplikasi kalorimu yang barusan bunyi di layar!",
                "display": "Kurang gula tapi minta tambahan boba dobel sama krim keju di atasnya, Le? Coba kamu lihat rekap aplikasi kalorimu yang barusan bunyi di layar!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing calorie trap",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 300,
                "gapAfterMs": 165,
                "punch": ["dobel", "krim", "kalorimu"],
            },
        ],
    },
    {
        "id": "phone_diet",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Lho, kok totalnya seribu empat ratus delapan puluh kalori cuma dari jajan sore? Waduh, jatah makan malam gue langsung ludes dong, Jo!",
                "display": "Lho, kok totalnya seribu empat ratus delapan puluh kalori cuma dari jajan sore? Waduh, jatah makan malam gue langsung ludes dong, Jo!",
                "style": "flustered panicked Indonesian city-boy shocked by calorie total",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 175,
                "punch": ["seribu", "kalori", "ludes"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya jangan cuma bilang kurang gula di mulut, tapi topping-nya minta penuh semua, Le! <short pause> Diet itu dimulai dari pilihan hari ini, bukan dijadwalin terus buat hari Senin depan!",
                "display": "Makanya jangan cuma bilang kurang gula di mulut, tapi topping-nya minta penuh semua, Le! Diet itu dimulai dari pilihan hari ini, bukan dijadwalin terus buat hari Senin depan!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["topping", "pilihan", "senin"],
            },
        ],
    },
]


def synth_ep15_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Upbeat afternoon snack-stall acoustic pluck groove (G-D-Em-C)."""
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
        env = np.exp(-lt * 8.4) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_diet", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep15", "Konten-15", SEGMENTS, synth_ep15_bgm, backend="auto", tempo=1.10)
