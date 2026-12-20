from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 21 — Satir Jebakan Langganan Auto-Debit ("Coba Gratis" Lupa Batal)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_langganan",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, rekeningku kayaknya kena gangguan deh! Baru seminggu gajian, saldo udah kepotong empat ratus ribu lebih padahal gue belum jajan mahal sama sekali!",
                "display": "Jo, rekeningku kayaknya kena gangguan deh! Baru seminggu gajian, saldo udah kepotong empat ratus ribu lebih padahal gue belum jajan mahal sama sekali!",
                "style": "confused frustrated city-boy complaining about shrinking bank balance",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["gangguan", "empat", "jajan"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Masa saldo hilang sendiri kayak sulap, Le? Coba ingat-ingat, kamu kemarin asal pencet uji coba gratis tujuh hari terus lupa matiin perpanjangan otomatis ya?",
                "display": "Masa saldo hilang sendiri kayak sulap, Le? Coba ingat-ingat, kamu kemarin asal pencet uji coba gratis tujuh hari terus lupa matiin perpanjangan otomatis ya?",
                "style": "calm knowing Javanese-Indonesian village guy questioning free trial auto-renewal",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["sulap", "gratis", "otomatis"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Enak aja, Jo! Gue tuh disiplin banget soal teknologi, paling cuma langganan satu aplikasi musik biar kerja makin fokus dan hidup makin rapi!",
                "display": "Enak aja, Jo! Gue tuh disiplin banget soal teknologi, paling cuma langganan satu aplikasi musik biar kerja makin fokus dan hidup makin rapi!",
                "style": "defensive proud city-boy claiming tech discipline with only one subscription",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["disiplin", "satu", "fokus"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Satu aplikasi dari mana, Le! Tuh barusan muncul daftar tagihan otomatis di layarmu, ada tujuh aplikasi jalan barengan dan enam di antaranya nggak pernah kamu buka sebulan penuh!",
                "display": "Satu aplikasi dari mana, Le! Tuh barusan muncul daftar tagihan otomatis di layarmu, ada tujuh aplikasi jalan barengan dan enam di antaranya nggak pernah kamu buka sebulan penuh!",
                "style": "sharp deadpan Javanese-Indonesian roast pointing out 7 active auto-debit bills",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 75,
                "gapAfterMs": 95,
                "punch": ["tujuh", "enam", "sebulan"],
            },
        ],
    },
    {
        "id": "phone_langganan",
        "speaker": "none",
        "silentDurationSec": 1.90,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Waduh, aplikasi edit foto, simpan awan, sampai siaran bola masih nyedot terus tiap bulan? Pantesan tiap tanggal muda dompetku berasa bocor halus, Jo!",
                "display": "Waduh, aplikasi edit foto, simpan awan, sampai siaran bola masih nyedot terus tiap bulan? Pantesan tiap tanggal muda dompetku berasa bocor halus, Jo!",
                "style": "panicked shocked city-boy discovering forgotten monthly subscriptions",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["nyedot", "muda", "bocor"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Uangmu bukan dicuri tuyul digital, Le, tapi disedot tombol coba gratis yang lupa dimatiin! <short pause> Cek daftar langganan sekarang juga, jangan bayarin aplikasi yang cuma jadi pajangan layar hape!",
                "display": "Uangmu bukan dicuri tuyul digital, Le, tapi disedot tombol coba gratis yang lupa dimatiin! Cek daftar langganan sekarang juga, jangan bayarin aplikasi yang cuma jadi pajangan layar hape!",
                "style": "warm hearty laugh turning into crisp witty personal-finance takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["tuyul", "gratis", "pajangan"],
            },
        ],
    },
]


def synth_ep21_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Upbeat bright midday village pluck groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.39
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
        freq = c[bar_i % 3] * (2.0 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.4) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_langganan", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep21", "Konten-21", SEGMENTS, synth_ep21_bgm, backend="auto", tempo=1.17)
