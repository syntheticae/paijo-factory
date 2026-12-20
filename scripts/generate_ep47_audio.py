from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 47 — Toko "Agenda Baru": Niatnya Setahun, Jalan Seminggu!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_resolusi",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, sebentar lagi ganti tahun nih! Aku baru aja borong buku agenda mewah sama spidol warna-warni dua ratus lima puluh ribu buat nulis daftar resolusi dua ribu dua puluh tujuh biar hidupku langsung berubah total!",
                "display": "Jo, sebentar lagi ganti tahun nih! Aku baru aja borong buku agenda mewah sama spidol warna-warni dua ratus lima puluh ribu buat nulis daftar resolusi dua ribu dua puluh tujuh biar hidupku langsung berubah total!",
                "style": "eager hyped city-boy showing off expensive new-year planner stationery to transform his life",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["agenda", "resolusi", "total"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih, semangat banget kayak mau lomba lari maraton, Le! Memangnya targetmu tahun depan apa aja sampai perlu buku agenda setebal kamus begitu?",
                "display": "Wih, semangat banget kayak mau lomba lari maraton, Le! Memangnya targetmu tahun depan apa aja sampai perlu buku agenda setebal kamus begitu?",
                "style": "amused dry Javanese-Indonesian village guy teasing his friend over an oversized planner book",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["maraton", "targetmu", "kamus"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Banyak, Jo! Mulai Januari aku mau rajin nabung, olahraga tiap pagi, tidur sebelum jam sepuluh, sama stop jajan impulsif! Pokoknya jadi versi terbaik!",
                "display": "Banyak, Jo! Mulai Januari aku mau rajin nabung, olahraga tiap pagi, tidur sebelum jam sepuluh, sama stop jajan impulsif! Pokoknya jadi versi terbaik!",
                "style": "proud motivated city-boy reciting ambitious new year resolutions like saving, exercising, sleeping early",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["nabung", "olahraga", "terbaik"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba buka arsip catatan di hapemu, Le! Daftar nabung, olahraga, sama tidur cepat itu sama persis dari dua ribu dua empat sampai dua enam! Cuma tahunnya diganti, yang tercentang cuma beli buku agenda baru!",
                "display": "Coba buka arsip catatan di hapemu, Le! Daftar nabung, olahraga, sama tidur cepat itu sama persis dari dua ribu dua empat sampai dua enam! Cuma tahunnya diganti, yang tercentang cuma beli buku agenda baru!",
                "style": "deadpan devastating village roast exposing copy-pasted resolutions from 2024 to 2026",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 40,
                "gapAfterMs": 55,
                "punch": ["persis", "diganti", "agenda"],
            },
        ],
    },
    {
        "id": "phone_resolusi",
        "speaker": "none",
        "silentDurationSec": 1.80,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh, ketahuan semua riwayat catatannya, Jo! Ternyata dari sepuluh target tahun kemarin sembilan belum jalan, cuma semangat pas minggu pertama Januari doang!",
                "display": "Waduh, ketahuan semua riwayat catatannya, Jo! Ternyata dari sepuluh target tahun kemarin sembilan belum jalan, cuma semangat pas minggu pertama Januari doang!",
                "style": "busted embarrassed city-boy realizing only first-week enthusiasm happened all year",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["ketahuan", "sembilan", "Januari"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Tahunnya udah ganti tiga kali, Le, tapi resolusimu masih utuh awet kayak barang antik! <short pause> Kalau nggak mulai jalan dari hari ini, tahun depan kamu cuma perlu ganti angka tujuh jadi delapan lagi!",
                "display": "Tahunnya udah ganti tiga kali, Le, tapi resolusimu masih utuh awet kayak barang antik! Kalau nggak mulai jalan dari hari ini, tahun depan kamu cuma perlu ganti angka tujuh jadi delapan lagi!",
                "style": "warm hearty laugh turning into witty punchline about changing year digit seven to eight",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 35,
                "gapAfterMs": 100,
                "punch": ["antik", "hari", "delapan"],
            },
        ],
    },
]


def synth_ep47_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp uplifting morning bookshop groove (F-C-Dm-Bb)."""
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
    for key, factor in (("paijo_skakmat", 0.14), ("phone_resolusi", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep47", "Konten-47", SEGMENTS, synth_ep47_bgm, backend="auto", tempo=1.28)
