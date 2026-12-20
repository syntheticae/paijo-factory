from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 18 — Satir Nabung Nunggu Sisa Akhir Bulan vs Jajan Receh (Teras Pangkas Rambut 16:00)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_nabung",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Lihat nih, Jo, gue baru beli celengan keren buat mulai nabung serius! Nanti setiap akhir bulan, semua uang sisa gajian langsung gue masukin ke sini biar cepat kaya!",
                "display": "Lihat nih, Jo, gue baru beli celengan keren buat mulai nabung serius! Nanti setiap akhir bulan, semua uang sisa gajian langsung gue masukin ke sini biar cepat kaya!",
                "style": "proud excited Indonesian city-boy showing off a bright new savings bank",
                "leadPadMs": 110,
                "gapAfterMs": 120,
                "punch": ["celengan", "sisa", "kaya"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Beli celengan baru kok bunyinya enteng banget kayak kaleng kosong, Le? Lagian kamu nunggu sisa akhir bulan, emang tiap bulan pernah ada sisanya?",
                "display": "Beli celengan baru kok bunyinya enteng banget kayak kaleng kosong, Le? Lagian kamu nunggu sisa akhir bulan, emang tiap bulan pernah ada sisanya?",
                "style": "calm skeptical Javanese-Indonesian village guy questioning leftover savings",
                "leadPadMs": 95,
                "gapAfterMs": 120,
                "punch": ["kosong", "akhir", "sisanya"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Tenang aja, Jo! Bulan ini pengeluaran gue udah super hemat kok, gue nggak beli barang mahal sama sekali, paling cuma jajan kecil dua puluh ribuan!",
                "display": "Tenang aja, Jo! Bulan ini pengeluaran gue udah super hemat kok, gue nggak beli barang mahal sama sekali, paling cuma jajan kecil dua puluh ribuan!",
                "style": "confident frugal-wannabe Indonesian city-boy defending small daily snacks",
                "leadPadMs": 85,
                "gapAfterMs": 120,
                "punch": ["hemat", "mahal", "ribuan"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Jajan kecil dua puluh ribuan tapi sehari lima kali ya jebol juga, Le! Barusan kelihatan rekap keuangan di layarmu, baru tanggal sepuluh saldo udah tinggal empat belas ribu!",
                "display": "Jajan kecil dua puluh ribuan tapi sehari lima kali ya jebol juga, Le! Barusan kelihatan rekap keuangan di layarmu, baru tanggal sepuluh saldo udah tinggal empat belas ribu!",
                "style": "sharp deadpan Javanese-Indonesian roast revealing small-spend leaks",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 140,
                "gapAfterMs": 120,
                "punch": ["jebol", "sepuluh", "belas"],
            },
        ],
    },
    {
        "id": "phone_nabung",
        "speaker": "none",
        "silentDurationSec": 2.00,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Waduh, empat puluh tujuh transaksi jajan receh tembus satu koma delapan juta? Pantas celengan ini isinya baru dua koin seribuan, Jo!",
                "display": "Waduh, empat puluh tujuh transaksi jajan receh tembus satu koma delapan juta? Pantas celengan ini isinya baru dua koin seribuan, Jo!",
                "style": "panicked shocked Indonesian city-boy counting empty piggy bank coins",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 120,
                "punch": ["receh", "juta", "koin"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya jajan receh yang kelihatan sepele itu justru paling rajin bikin dompet tipis, Le! <short pause> Nabung itu disisihkan di awal pas gajian, bukan nunggu sisa yang nggak pernah datang!",
                "display": "Makanya jajan receh yang kelihatan sepele itu justru paling rajin bikin dompet tipis, Le! Nabung itu disisihkan di awal pas gajian, bukan nunggu sisa yang nggak pernah datang!",
                "style": "warm hearty laugh turning into crisp witty financial takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 75,
                "gapAfterMs": 240,
                "punch": ["tipis", "awal", "datang"],
            },
        ],
    },
]


def synth_ep18_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Relaxed afternoon barbershop acoustic pluck groove (D-A-Bm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.39
    chords = [
        (146.83, 185.00, 220.00),  # D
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
        freq = c[bar_i % 3] * (2.0 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.4) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_nabung", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep18", "Konten-18", SEGMENTS, synth_ep18_bgm, backend="auto", tempo=1.11)
