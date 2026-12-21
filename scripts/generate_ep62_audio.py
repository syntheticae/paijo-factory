from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 62 (v4.4 Remake) — Cicilan KPR 25 Tahun Tipe 30 (Rp 1,2 M, Bunga Rp 720 Jt!)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_kpr",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, aku baru ambil brosur rumah klaster tipe tiga puluh! Cicilannya ringan banget, cuma empat juta sebulan selama dua puluh lima tahun!",
                "display": "Jo, aku baru ambil brosur rumah klaster tipe tiga puluh! Cicilannya ringan banget, cuma empat juta sebulan selama dua puluh lima tahun!",
                "style": "proud upbeat city-boy bragging about a seemingly cheap 25-year cluster house installment",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["klaster", "ringan", "tahun"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Cepat juga ya berhitungnya? Coba kaliin dulu, empat juta kali tiga ratus bulan itu tembus satu koma dua miliar, lho!",
                "display": "Cepat juga ya berhitungnya? Coba kaliin dulu, empat juta kali tiga ratus bulan itu tembus satu koma dua miliar, lho!",
                "style": "calm amused Javanese-Indonesian village friend doing crisp mental multiplication",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["kaliin", "ratus", "miliar"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Kan konsepnya rumah kompak, Jo! Harga aslinya empat ratus delapan puluh juta, ditambah iuran lingkungan tiga ratus lima puluh ribu tiap bulan!",
                "display": "Kan konsepnya rumah kompak, Jo! Harga aslinya empat ratus delapan puluh juta, ditambah iuran lingkungan tiga ratus lima puluh ribu tiap bulan!",
                "style": "defensive city-boy explaining principal price and monthly maintenance fee",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["kompak", "delapan", "iuran"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Harga empat ratus delapan puluh juta dibayar satu koma dua miliar? Bunganya aja tujuh ratus dua puluh juta buat teras seukuran motor!",
                "display": "Harga empat ratus delapan puluh juta dibayar satu koma dua miliar? Bunganya aja tujuh ratus dua puluh juta buat teras seukuran motor!",
                "style": "deadpan sharp Javanese-Indonesian satire highlighting Rp 720M interest on a tiny terrace",
                "edgeRate": "-5%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 60,
                "punch": ["bunganya", "tujuh", "motor"],
            },
        ],
    },
    {
        "id": "phone_kpr",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Baru sadar aku, Jo! Lunas-lunas umurku udah lima puluh lima tahun, belum nanti pas halaman cuma cukup parkir satu motor!",
                "display": "Baru sadar aku, Jo! Lunas-lunas umurku udah lima puluh lima tahun, belum nanti pas halaman cuma cukup parkir satu motor!",
                "style": "comically panicked city-boy shocked that payoff happens at age 55",
                "edgeRate": "+12%",
                "edgePitch": "+14Hz",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["umurku", "lima", "motor"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Keren, Le! <short pause> Umur lima puluh lima akhirnya resmi punya rumah sendiri, pas rambut udah cocok satu warna sama cat temboknya!",
                "display": "Keren, Le! Umur lima puluh lima akhirnya resmi punya rumah sendiri, pas rambut udah cocok satu warna sama cat temboknya!",
                "style": "playful warm chuckle delivering a sharp white-hair-matches-the-wall punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 120,
                "punch": ["resmi", "rambut", "temboknya"],
            },
        ],
    },
]


def synth_ep62_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp bright Morning village acoustic & cheerful marimba groove (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
    chords = [
        (261.63, 329.63, 392.00),
        (196.00, 246.94, 293.66),
        (220.00, 261.63, 329.63),
        (174.61, 220.00, 261.63),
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
        pluck_env = np.exp(-lt * 5.8) * (1.0 - np.exp(-lt * 195.0))
        marimba_env = np.exp(-lt * 11.5) * (1.0 - np.exp(-lt * 340.0))
        pluck = (
            0.50 * np.sin(2 * np.pi * note_freq * lt)
            + 0.14 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 10.0)
            + 0.20 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        ) * pluck_env
        marimba = (
            0.30 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 2.0) * lt)
            + 0.08 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 4.0) * lt) * np.exp(-lt * 20.0)
        ) * marimba_env
        accent = 0.076 if bar_i % 4 == 0 else 0.056
        bgm_mono[s_idx:e_idx] += (pluck + marimba * (0.60 if bar_i % 2 == 1 else 0.28)) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.94], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_kpr", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep62", "Konten-62", SEGMENTS, synth_ep62_bgm, backend="auto", tempo=1.16)
