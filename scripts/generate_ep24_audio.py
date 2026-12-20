from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 24 — Salon "Cukur Aja Dulu": Niat Rapihin Poni Rp 25 Ribu, Keluar Rp 385 Ribu
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_salon",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, barbershop zaman sekarang pelayanannya niat banget ya! Gue cuma mau rapihin poni dua puluh lima ribu, tapi masnya ramah banget nawarin vitamin akar sampai spa kulit kepala segala!",
                "display": "Jo, barbershop zaman sekarang pelayanannya niat banget ya! Gue cuma mau rapihin poni dua puluh lima ribu, tapi masnya ramah banget nawarin vitamin akar sampai spa kulit kepala segala!",
                "style": "naive impressed city-boy praising overly friendly salon upselling",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["niat", "poni", "vitamin"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Ramah sih ramah, Le, tapi dompetmu aman? Biasanya kalau ditawarin macem-macem di salon, kamu suka nggak enakan buat bilang nggak!",
                "display": "Ramah sih ramah, Le, tapi dompetmu aman? Biasanya kalau ditawarin macem-macem di salon, kamu suka nggak enakan buat bilang nggak!",
                "style": "calm knowing Javanese-Indonesian village guy questioning soft rejection skills",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["dompetmu", "salon", "nggak"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya namanya orang lagi semangat nawarin, Jo, masa langsung ditolak? Gue manggut aja biar cepet kelar dan tetep sopan!",
                "display": "Ya namanya orang lagi semangat nawarin, Jo, masa langsung ditolak? Gue manggut aja biar cepet kelar dan tetep sopan!",
                "style": "sheepish polite city-boy defending nodding yes to everything",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["semangat", "manggut", "sopan"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Sopan sih sopan, Le, tapi lihat struk di layarmu! Niat potong dua puluh lima ribu, kena serum anti galau sama spa kepala total tiga ratus delapan puluh lima ribu, padahal rambutmu cuma berkurang dua milimeter!",
                "display": "Sopan sih sopan, Le, tapi lihat struk di layarmu! Niat potong dua puluh lima ribu, kena serum anti galau sama spa kepala total tiga ratus delapan puluh lima ribu, padahal rambutmu cuma berkurang dua milimeter!",
                "style": "sharp deadpan Javanese-Indonesian roast revealing absurd salon upsell bill",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 70,
                "gapAfterMs": 95,
                "punch": ["struk", "delapan", "milimeter"],
            },
        ],
    },
    {
        "id": "phone_salon",
        "speaker": "none",
        "silentDurationSec": 1.90,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Astaga, tiga ratus delapan puluh lima ribu?! Berarti ini bukan bayar biaya cukur, Jo, gue bayar pajak nggak enakan dong!",
                "display": "Astaga, tiga ratus delapan puluh lima ribu?! Berarti ini bukan bayar biaya cukur, Jo, gue bayar pajak nggak enakan dong!",
                "style": "shocked comical city-boy realizing he paid an awkwardness tax",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["Astaga", "cukur", "pajak"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Bener banget, Le! Mending dibilang pelit sepuluh detik di kursi cukur, daripada senyum-senyum di kasir tapi nangis di tanggal tua! <short pause> Rambut boleh tipis, tapi batas bilang cukup harus tebel!",
                "display": "Bener banget, Le! Mending dibilang pelit sepuluh detik di kursi cukur, daripada senyum-senyum di kasir tapi nangis di tanggal tua! Rambut boleh tipis, tapi batas bilang cukup harus tebel!",
                "style": "warm hearty laugh turning into crisp witty money-boundary takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["pelit", "nangis", "tebel"],
            },
        ],
    },
]


def synth_ep24_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Bubbly late-morning salon comedy pluck (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.38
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
        freq = c[bar_i % 3] * (1.5 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.2) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 14.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_salon", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep24", "Konten-24", SEGMENTS, synth_ep24_bgm, backend="auto", tempo=1.15)
