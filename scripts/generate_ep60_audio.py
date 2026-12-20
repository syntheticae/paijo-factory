from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 60 — Pejuang Komuter "Tua di Jalan" (4 Jam/Hari & Rp 2 Juta/Bulan) vs 7 Menit Sepeda Kampung!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_komuter",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, kerja di menara kota itu keren banget! Meskipun berangkat setengah enam pagi dan pulang jam delapan malam, yang penting karier dan gajinya kelihatan mentereng!",
                "display": "Jo, kerja di menara kota itu keren banget! Meskipun berangkat setengah enam pagi dan pulang jam delapan malam, yang penting karier dan gajinya kelihatan mentereng!",
                "style": "proud upbeat city-boy bragging about working in a shiny high-rise tower despite extreme commuting hours",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["menara", "delapan", "mentereng"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho, berarti empat jam sehari kamu cuma habis di jalan, Le? Di kampung aku naik sepeda tujuh menit udah sampai rumah, jam lima sore aja udah ngopi santai!",
                "display": "Lho, berarti empat jam sehari kamu cuma habis di jalan, Le? Di kampung aku naik sepeda tujuh menit udah sampai rumah, jam lima sore aja udah ngopi santai!",
                "style": "calm puzzled Javanese-Indonesian village friend contrasting 4-hour commute with a 7-minute bike ride home",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["empat", "sepeda", "santai"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Namanya juga pejuang komuter, Jo! Ongkos kereta, ojek, sama parkir sejuta tiga ratus lima puluh ribu, tambah kopi tahan ngantuk enam ratus lima puluh ribu, ya wajar lah!",
                "display": "Namanya juga pejuang komuter, Jo! Ongkos kereta, ojek, sama parkir sejuta tiga ratus lima puluh ribu, tambah kopi tahan ngantuk enam ratus lima puluh ribu, ya wajar lah!",
                "style": "defensive city-boy rationalizing 2 million rupiah monthly commuting and anti-sleep coffee expenses",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["komuter", "ongkos", "ngantuk"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wajar gimana, Le? Dua juta sebulan ludes cuma buat berangkat dan pulang, belum lagi empat jam sehari dikali setahun itu empat puluh empat hari penuh kamu tua di macet!",
                "display": "Wajar gimana, Le? Dua juta sebulan ludes cuma buat berangkat dan pulang, belum lagi empat jam sehari dikali setahun itu empat puluh empat hari penuh kamu tua di macet!",
                "style": "deadpan sharp Javanese-Indonesian satire revealing 44 full days per year lost in traffic",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["ludes", "empat", "macet"],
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
                "tts": "<gasp> Astaga beneran, Jo! Empat puluh empat hari setahun cuma buat desak-desakan sama lampu merah, belum lagi dua juta tiap bulan ikut menguap di aspal!",
                "display": "Astaga beneran, Jo! Empat puluh empat hari setahun cuma buat desak-desakan sama lampu merah, belum lagi dua juta tiap bulan ikut menguap di aspal!",
                "style": "comically panicked city-boy shocked at losing 44 days a year and 2 million rupiah per month to traffic",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["astaga", "merah", "aspal"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya jangan ukur sukses cuma dari tinggi gedung, Le! <short pause> Kalau gaji habis di ongkos dan umur habis di macet, yang sebenarnya kerja keras bukan kamu, tapi klakson sama aspal!",
                "display": "Makanya jangan ukur sukses cuma dari tinggi gedung, Le! Kalau gaji habis di ongkos dan umur habis di macet, yang sebenarnya kerja keras bukan kamu, tapi klakson sama aspal!",
                "style": "warm knowing chuckle delivering a sharp memorable village-vs-city punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["gedung", "macet", "aspal"],
            },
        ],
    },
]


def synth_ep60_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm twilight village acoustic & soft bell groove (F-C-Dm-Bb)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.39
    chords = [
        (174.61, 220.00, 261.63),  # F
        (130.81, 164.81, 196.00),  # C
        (146.83, 174.61, 220.00),  # Dm
        (116.54, 146.83, 174.61),  # Bb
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
    run_episode_audio_pipeline("ep60", "Konten-60", SEGMENTS, synth_ep60_bgm, backend="auto", tempo=1.24)
