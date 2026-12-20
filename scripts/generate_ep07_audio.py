from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 7 — Satir Jebakan Diskon ("Hemat Padahal Beli Barang Nggak Dibutuhin", Minimarket Siang 12:30)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_borong",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, liat nih hasil berburu siang ini! Gue baru aja hemat seratus dua puluh ribu rupiah gara-gara promo diskon lima puluh persen di dalam!",
                "display": "Jo, liat nih hasil berburu siang ini! Gue baru aja hemat seratus dua puluh ribu rupiah gara-gara promo diskon lima puluh persen di dalam!",
                "style": "excited proud Indonesian city-boy showing off bargain shopping haul",
                "leadPadMs": 110,
                "gapAfterMs": 175,
                "punch": ["hemat", "promo", "diskon"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah, hebat bener kamu, Le. Memangnya tadinya dari rumah kamu niat beli apa sampai kantongnya penuh kayak mau buka warung sendiri?",
                "display": "Wah, hebat bener kamu, Le. Memangnya tadinya dari rumah kamu niat beli apa sampai kantongnya penuh kayak mau buka warung sendiri?",
                "style": "calm amused Javanese-Indonesian village guy asking dry teasing question",
                "leadPadMs": 95,
                "gapAfterMs": 175,
                "punch": ["niat", "penuh", "warung"],
            },
        ],
    },
    {
        "id": "tole_alasan",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Tadinya sih cuma mau beli air mineral satu botol, Jo. Tapi pas liat diskon beli dua gratis satu sama gratis ongkir, sayang banget kan kalau nggak sekalian diborong?",
                "display": "Tadinya sih cuma mau beli air mineral satu botol, Jo. Tapi pas liat diskon beli dua gratis satu sama gratis ongkir, sayang banget kan kalau nggak sekalian diborong?",
                "style": "earnest defensive Indonesian city-boy justifying impulse buying",
                "leadPadMs": 90,
                "gapAfterMs": 175,
                "punch": ["air", "gratis", "diborong"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, niat awal cuma beli air lima ribu, tapi keluar toko malah habis tiga ratus ribu lebih? Itu namanya bukan hemat, Le, itu dompetmu lagi kena hipnotis tulisan warna merah!",
                "display": "Bentar, niat awal cuma beli air lima ribu, tapi keluar toko malah habis tiga ratus ribu lebih? Itu namanya bukan hemat, Le, itu dompetmu lagi kena hipnotis tulisan warna merah!",
                "style": "sharp deadpan Javanese-Indonesian roast dismantling fake savings",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 300,
                "gapAfterMs": 165,
                "punch": ["lima", "tiga", "ratus", "hipnotis"],
            },
        ],
    },
    {
        "id": "phone_diskon",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, tapi lumayan kan, Jo, gue dapet tutup panci cadangan sama tiga tumbler lucu? Siapa tau nanti kepake!",
                "display": "Eh, tapi lumayan kan, Jo, gue dapet tutup panci cadangan sama tiga tumbler lucu? Siapa tau nanti kepake!",
                "style": "flustered panicked Indonesian city-boy scrambling for excuses",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 175,
                "punch": ["tutup", "panci", "tumbler"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Lah, kompor aja di kosan nggak punya, ngapain beli tutup panci, Le! <short pause> Inget ya, barang diskon seratus persen pun tetap boros kalau dari awal nggak kamu butuhin!",
                "display": "Lah, kompor aja di kosan nggak punya, ngapain beli tutup panci, Le! Inget ya, barang diskon seratus persen pun tetap boros kalau dari awal nggak kamu butuhin!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["kompor", "diskon", "boros", "butuhin"],
            },
        ],
    },
]


def synth_ep07_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Bright upbeat midday ukulele/marimba groove (C-G-Am-F, minimarket comedy pace)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.34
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
        freq = c[bar_i % 3] * (2.0 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.8) * (1.0 - np.exp(-lt * 240.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.24 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 16.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.105

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_diskon", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / 30) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep07", "Konten-7", SEGMENTS, synth_ep07_bgm, backend="auto", tempo=1.08)
