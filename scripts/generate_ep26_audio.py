from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 26 — Warteg "Makan Dulu": Minta Makan Gratis Modal 1 Story, Followers 412 Mayoritas Olshop!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_exposure",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, harusnya mbak warteg tadi seneng dong gue tawarin kerja sama! Nasi rendang sama es jeruk tinggal kasih gratis ke gue, nanti gue bikinin satu Story biar warungnya makin viral!",
                "display": "Jo, harusnya mbak warteg tadi seneng dong gue tawarin kerja sama! Nasi rendang sama es jeruk tinggal kasih gratis ke gue, nanti gue bikinin satu Story biar warungnya makin viral!",
                "style": "smug entitled wannabe-influencer city-boy proposing free food for one Story",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["gratis", "Story", "viral"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Kamu bilang mau bayar rendang pakai promosi, Le? Emang akun medsosmu seberapa rame sampai berani nawar makan pakai eksposur?",
                "display": "Kamu bilang mau bayar rendang pakai promosi, Le? Emang akun medsosmu seberapa rame sampai berani nawar makan pakai eksposur?",
                "style": "calm skeptical Javanese-Indonesian village guy questioning follower reach",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["promosi", "rame", "eksposur"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Eh jangan salah, Jo, ini akun kreator gaya hidup! Kalau gue unggah makanan enak, besok pasti langsung banyak yang nyariin tempatnya!",
                "display": "Eh jangan salah, Jo, ini akun kreator gaya hidup! Kalau gue unggah makanan enak, besok pasti langsung banyak yang nyariin tempatnya!",
                "style": "boastful confident city-boy exaggerating his lifestyle creator clout",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["kreator", "enak", "tempatnya"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba kita lihat statistik akunmu, Le! Pengikutnya empat ratus dua belas, tiga ratusnya akun jualan online, dan Story terakhir kemarin yang nonton cuma tujuh belas orang termasuk ibumu sendiri!",
                "display": "Coba kita lihat statistik akunmu, Le! Pengikutnya empat ratus dua belas, tiga ratusnya akun jualan online, dan Story terakhir kemarin yang nonton cuma tujuh belas orang termasuk ibumu sendiri!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing 412 followers and 17 Story views",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 70,
                "gapAfterMs": 95,
                "punch": ["belas", "jualan", "ibumu"],
            },
        ],
    },
    {
        "id": "phone_exposure",
        "speaker": "none",
        "silentDurationSec": 1.90,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Yah, ketahuan ibuku ikut nonton lagi! Pantas mbaknya langsung nunjuk tulisan bayar pakai eksposur disuruh cuci piring di belakang!",
                "display": "Yah, ketahuan ibuku ikut nonton lagi! Pantas mbaknya langsung nunjuk tulisan bayar pakai eksposur disuruh cuci piring di belakang!",
                "style": "flustered embarrassed city-boy caught with mom among 17 viewers",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["ibuku", "eksposur", "piring"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Tukang beras sama tukang gas itu nerimanya rupiah, Le, bukan tanda hati di Story! <short pause> Kalau memang mau bantu warung kecil, ya bayar lunas makanannya, promosinya jadi bonus tulus!",
                "display": "Tukang beras sama tukang gas itu nerimanya rupiah, Le, bukan tanda hati di Story! Kalau memang mau bantu warung kecil, ya bayar lunas makanannya, promosinya jadi bonus tulus!",
                "style": "warm hearty laugh turning into crisp pro-UMKM punchline takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["rupiah", "lunas", "tulus"],
            },
        ],
    },
]


def synth_ep26_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Cheerful midday warteg acoustic groove (D-A-Bm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.39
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
        freq = c[bar_i % 3] * (1.5 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.4) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 14.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_exposure", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep26", "Konten-26", SEGMENTS, synth_ep26_bgm, backend="auto", tempo=1.15)
