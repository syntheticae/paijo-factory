from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 48 — Parkir "Muncul Tiba-Tiba": Pas Datang Sepi, Pas Pulang Ada Peluit!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_parkir",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, aneh banget dunia perkampungan kota sekarang! Aku cuma berhenti di depan bilik ATM empat puluh detik, pas datang sepi nggak ada siapa-siapa, pas nyalain motor tiba-tiba muncul orang bunyi peluit minta dua ribu!",
                "display": "Jo, aneh banget dunia perkampungan kota sekarang! Aku cuma berhenti di depan bilik ATM empat puluh detik, pas datang sepi nggak ada siapa-siapa, pas nyalain motor tiba-tiba muncul orang bunyi peluit minta dua ribu!",
                "style": "baffled city-boy complaining excitedly about a ghost parking attendant appearing out of nowhere after 40 seconds",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["aneh", "peluit", "ribu"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Terus di tiang belakangnya ada spanduk gede kan, Le? Tulisannya pasti parkir gratis untuk nasabah dan pengunjung!",
                "display": "Terus di tiang belakangnya ada spanduk gede kan, Le? Tulisannya pasti parkir gratis untuk nasabah dan pengunjung!",
                "style": "knowing deadpan Javanese-Indonesian village guy asking a pointed rhetorical question",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["spanduk", "gratis", "pengunjung"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Iya persis banget, Jo! Tapi yaudahlah cuma dua ribu perak aja, aku juga nggak enak mau ribut, hitung-hitung bagi rezeki biar urusannya cepat selesai!",
                "display": "Iya persis banget, Jo! Tapi yaudahlah cuma dua ribu perak aja, aku juga nggak enak mau ribut, hitung-hitung bagi rezeki biar urusannya cepat selesai!",
                "style": "resigned easygoing city-boy brushing off the 2000 rupiah charge to avoid confrontation",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["persis", "perak", "selesai"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bukan soal pelit dua ribu, Le! Kalau beneran jaga dari awal, bantu parkir rapi, atau tutupin jok pas hujan, orang juga ikhlas ngasih! Ini pas datang menghilang, pas motor mundur baru nongol dari balik tiang teriak terus aman! Coba lihat catatan recehmu!",
                "display": "Bukan soal pelit dua ribu, Le! Kalau beneran jaga dari awal, bantu parkir rapi, atau tutupin jok pas hujan, orang juga ikhlas ngasih! Ini pas datang menghilang, pas motor mundur baru nongol dari balik tiang teriak terus aman! Coba lihat catatan recehmu!",
                "style": "sharp witty Javanese-Indonesian village roast contrasting real service versus sudden whistle appearances",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["ikhlas", "tiang", "recehmu"],
            },
        ],
    },
    {
        "id": "phone_parkir",
        "speaker": "none",
        "silentDurationSec": 1.80,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Astaga, kok bisa tembus seratus empat puluh delapan ribu sebulan, Jo! Cuma mampir sebentar beli token sama ambil uang, keluar langsung kena peluit mendadak!",
                "display": "Astaga, kok bisa tembus seratus empat puluh delapan ribu sebulan, Jo! Cuma mampir sebentar beli token sama ambil uang, keluar langsung kena peluit mendadak!",
                "style": "shocked panicking city-boy seeing his monthly small-change parking log add up to 148000 rupiah",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["tembus", "sebulan", "mendadak"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Hebat memang jurus menghilangnya, Le! <short pause> Pas kita butuh bantuan batang hidungnya nggak kelihatan, giliran motor udah bunyi klakson baru muncul berjasa menyeberangkan angin!",
                "display": "Hebat memang jurus menghilangnya, Le! Pas kita butuh bantuan batang hidungnya nggak kelihatan, giliran motor udah bunyi klakson baru muncul berjasa menyeberangkan angin!",
                "style": "warm hearty laugh turning into sharp memorable village satire punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["menghilang", "klakson", "angin"],
            },
        ],
    },
]


def synth_ep48_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp midday roadside acoustic pluck groove (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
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
        freq = c[bar_i % 3] * (0.75 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 7.4) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_parkir", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep48", "Konten-48", SEGMENTS, synth_ep48_bgm, backend="auto", tempo=1.31)
