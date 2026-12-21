from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 60 (v4.4 Remake) — Pejuang Komuter "Tua di Jalan" (05.30–20.30, 4 Jam/Hari) vs Sepeda Kampung!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_komuter",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, kerja di gedung tinggi kota itu bangga banget! Berangkat setengah enam pagi, pulang setengah sembilan malam, biar karier kelihatan naik!",
                "display": "Jo, kerja di gedung tinggi kota itu bangga banget! Berangkat setengah enam pagi, pulang setengah sembilan malam, biar karier kelihatan naik!",
                "style": "proud upbeat city-boy bragging about extreme 05.30 to 20.30 commuting hours",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["bangga", "sembilan", "karier"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lah, berarti empat jam tiap hari kamu habisin di jalan? Di kampung naik sepeda tujuh menit udah sampai rumah sebelum magrib!",
                "display": "Lah, berarti empat jam tiap hari kamu habisin di jalan? Di kampung naik sepeda tujuh menit udah sampai rumah sebelum magrib!",
                "style": "calm puzzled Javanese-Indonesian village friend contrasting 4 hours commute with 7-minute bike ride",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["empat", "tujuh", "magrib"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Risiko pejuang komuter, Jo! Kereta, ojek, sama parkir sejuta tiga ratus lima puluh ribu, tambah kopi tahan ngantuk enam ratus lima puluh ribu!",
                "display": "Risiko pejuang komuter, Jo! Kereta, ojek, sama parkir sejuta tiga ratus lima puluh ribu, tambah kopi tahan ngantuk enam ratus lima puluh ribu!",
                "style": "defensive city-boy defending monthly 2 million rupiah transit and coffee spend",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["komuter", "parkir", "kopi"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba hitung lagi deh, Le! Sebulan dua juta ludes di ongkos, setahun empat puluh empat hari penuh kamu tua di kemacetan!",
                "display": "Coba hitung lagi deh, Le! Sebulan dua juta ludes di ongkos, setahun empat puluh empat hari penuh kamu tua di kemacetan!",
                "style": "deadpan sharp Javanese-Indonesian satire revealing 44 full days per year lost in traffic, crisp enunciation of Le",
                "edgeRate": "-5%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 60,
                "punch": ["ludes", "empat", "kemacetan"],
            },
        ],
    },
    {
        "id": "phone_komuter",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Gila juga ya hitungannya! Empat puluh empat hari setahun habis bengong lihat lampu merah, mana dua juta tiap bulan ikut menguap!",
                "display": "Gila juga ya hitungannya! Empat puluh empat hari setahun habis bengong lihat lampu merah, mana dua juta tiap bulan ikut menguap!",
                "style": "comically panicked city-boy shocked at losing 44 days a year and Rp 2M monthly",
                "edgeRate": "+12%",
                "edgePitch": "+14Hz",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["bengong", "merah", "menguap"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Keren banget gajimu, Le! <short pause> Kalau tiap bulan dibayarin buat ngasih makan klakson sama beli kopi biar kuat macet lagi!",
                "display": "Keren banget gajimu, Le! Kalau tiap bulan dibayarin buat ngasih makan klakson sama beli kopi biar kuat macet lagi!",
                "style": "playful sarcastic chuckle delivering a sharp commuter punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 120,
                "punch": ["klakson", "kopi", "macet"],
            },
        ],
    },
]


def synth_ep60_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm twilight village acoustic & soft bell groove (F-C-Dm-Bb)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.39
    chords = [
        (174.61, 220.00, 261.63),
        (130.81, 164.81, 196.00),
        (146.83, 174.61, 220.00),
        (116.54, 146.83, 174.61),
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
        pluck_env = np.exp(-lt * 5.8) * (1.0 - np.exp(-lt * 180.0))
        bell_env = np.exp(-lt * 9.0) * (1.0 - np.exp(-lt * 260.0))
        pluck = (
            0.50 * np.sin(2 * np.pi * note_freq * lt)
            + 0.14 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 10.0)
            + 0.20 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        ) * pluck_env
        bell = (
            0.28 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 2.0) * lt)
            + 0.09 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 3.0) * lt) * np.exp(-lt * 16.0)
        ) * bell_env
        accent = 0.080 if bar_i % 4 == 0 else 0.060
        bgm_mono[s_idx:e_idx] += (pluck + bell * (0.55 if bar_i % 2 == 1 else 0.26)) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.93], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_komuter", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep60", "Konten-60", SEGMENTS, synth_ep60_bgm, backend="auto", tempo=1.16)
