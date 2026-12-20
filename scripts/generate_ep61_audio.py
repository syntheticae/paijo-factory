from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 61 — 6 Rapat Sehari Belum Kerja (Bahas Rapat Berikutnya!) vs Rembug Kampung 10 Menit Langsung Beres!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_rapat",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, kerjaku di kantor kota sekarang super strategis! Dari jam sembilan pagi sampai jam lima sore jadwalku penuh enam rapat penting tanpa jeda!",
                "display": "Jo, kerjaku di kantor kota sekarang super strategis! Dari jam sembilan pagi sampai jam lima sore jadwalku penuh enam rapat penting tanpa jeda!",
                "style": "proud upbeat city-boy bragging about having six back-to-back strategic meetings all day",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["strategis", "penuh", "rapat"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah, sibuk bener, Le! Emang rapat dari pagi sampai sore itu hasilnya apa? Di kampung rembug warga sepuluh menit langsung gotong royong, sore udah beres!",
                "display": "Wah, sibuk bener, Le! Emang rapat dari pagi sampai sore itu hasilnya apa? Di kampung rembug warga sepuluh menit langsung gotong royong, sore udah beres!",
                "style": "calm puzzled Javanese-Indonesian village friend contrasting all-day meetings with a 10-minute village huddle",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["hasilnya", "sepuluh", "beres"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Beda kelas dong, Jo! Pagi rapat persiapan rapat, siang rapat selaraskan visi, terus sore empat rapat lanjutan biar semua tim makin sinergi!",
                "display": "Beda kelas dong, Jo! Pagi rapat persiapan rapat, siang rapat selaraskan visi, terus sore empat rapat lanjutan biar semua tim makin sinergi!",
                "style": "defensive city-boy reciting absurd corporate meeting jargon proudly",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["persiapan", "visi", "sinergi"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho, berarti enam jam penuh kamu cuma duduk bahas warna slide, terus keputusan akhirnya bikin rapat lagi besok? Kerjaan aslinya kapan dikerjain, Le?",
                "display": "Lho, berarti enam jam penuh kamu cuma duduk bahas warna slide, terus keputusan akhirnya bikin rapat lagi besok? Kerjaan aslinya kapan dikerjain, Le?",
                "style": "deadpan sharp Javanese-Indonesian satire exposing six hours spent picking slide colors and scheduling tomorrow's meeting",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["slide", "besok", "kerjaan"],
            },
        ],
    },
    {
        "id": "phone_rapat",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Astaga iya juga, Jo! Enam jam cuma rapat buat bahas jadwal rapat, akhirnya kerjaan asliku baru mulai lembur sendirian jam tujuh malam!",
                "display": "Astaga iya juga, Jo! Enam jam cuma rapat buat bahas jadwal rapat, akhirnya kerjaan asliku baru mulai lembur sendirian jam tujuh malam!",
                "style": "comically panicked city-boy realizing his actual work only starts at 7pm overtime",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["astaga", "lembur", "malam"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya jangan kira kalender penuh rapat itu artinya produktif, Le! <short pause> Kalau seharian cuma rapat buat bikin jadwal rapat berikutnya, yang kerja keras bukan kamu, tapi kursi sama proyektor!",
                "display": "Makanya jangan kira kalender penuh rapat itu artinya produktif, Le! Kalau seharian cuma rapat buat bikin jadwal rapat berikutnya, yang kerja keras bukan kamu, tapi kursi sama proyektor!",
                "style": "warm knowing chuckle delivering a memorable punchline about chairs and projectors working hardest",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["kalender", "kursi", "proyektor"],
            },
        ],
    },
]


def synth_ep61_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm GoldenEvening village acoustic & gentle marimba groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.38
    chords = [
        (196.00, 246.94, 293.66),  # G
        (146.83, 185.00, 220.00),  # D
        (164.81, 196.00, 246.94),  # Em
        (130.81, 164.81, 196.00),  # C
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
        pluck_env = np.exp(-lt * 5.6) * (1.0 - np.exp(-lt * 185.0))
        marimba_env = np.exp(-lt * 11.0) * (1.0 - np.exp(-lt * 320.0))
        pluck = (
            0.50 * np.sin(2 * np.pi * note_freq * lt)
            + 0.14 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 10.0)
            + 0.20 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        ) * pluck_env
        marimba = (
            0.30 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 2.0) * lt)
            + 0.08 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 4.0) * lt) * np.exp(-lt * 20.0)
        ) * marimba_env
        accent = 0.078 if bar_i % 4 == 0 else 0.058
        bgm_mono[s_idx:e_idx] += (pluck + marimba * (0.58 if bar_i % 2 == 1 else 0.28)) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.94], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_rapat", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep61", "Konten-61", SEGMENTS, synth_ep61_bgm, backend="auto", tempo=1.20)
