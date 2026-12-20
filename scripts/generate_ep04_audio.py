from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 4 — Literasi Digital / Fenomena Paylater & Pinjol (Kafe Estetik Pagi Cerah)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_kopi",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Duh Jo, pusing banget deh. Ekonomi tahun ini kerasa makin susah ya! Baru tanggal segini dompet udah tipis, padahal gue udah hemat banget!",
                "display": "Duh Jo, pusing banget deh. Ekonomi tahun ini kerasa makin susah ya! Baru tanggal segini dompet udah tipis, padahal gue udah hemat banget!",
                "style": "dramatic complaining earnest Jakarta city-boy casual Indonesian speech, expressive sighing",
                "leadPadMs": 110,
                "gapAfterMs": 180,
                "punch": ["ekonomi", "susah", "hemat", "banget"],
            },
        ],
    },
    {
        "id": "paijo_tanya",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah, sabar, Le. Tapi bentar deh, itu kopi di tangan lo harganya berapa? Kelihatan mewah banget, ada tulisan oat latte segala lagi!",
                "display": "Wah, sabar, Le. Tapi bentar deh, itu kopi di tangan lo harganya berapa? Kelihatan mewah banget, ada tulisan oat latte segala lagi!",
                "style": "calm amused Javanese-Indonesian village guy raising an eyebrow with dry teasing curiosity",
                "leadPadMs": 95,
                "gapAfterMs": 180,
                "punch": ["kopi", "berapa", "oat", "latte"],
            },
        ],
    },
    {
        "id": "tole_flex",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Murah kok, Jo, cuma empat puluh delapan ribu! Lagian gue nggak keluar duit sekarang. Kan tinggal klik bayar bulan depan, praktis banget buat jaga arus kas!",
                "display": "Murah kok, Jo, cuma empat puluh delapan ribu! Lagian gue nggak keluar duit sekarang. Kan tinggal klik bayar bulan depan, praktis banget buat jaga arus kas!",
                "style": "smug proud breezy Jakarta lifestyle rationalization and confident tech-bro boasting",
                "leadPadMs": 90,
                "gapAfterMs": 180,
                "punch": ["empat", "puluh", "delapan", "arus", "kas"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, beli es kopi aja lo cicil tiga bulan pake paylater? Kopinya habis lima belas menit, tapi cicilannya masih lo bayar sampai musim hujan!",
                "display": "Bentar, beli es kopi aja lo cicil tiga bulan pake paylater? Kopinya habis lima belas menit, tapi cicilannya masih lo bayar sampai musim hujan!",
                "style": "slow incredulous deadpan Indonesian roast breaking into crisp playful village comedy burn",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 320,
                "gapAfterMs": 165,
                "punch": ["cicil", "paylater", "musim", "hujan"],
            },
        ],
    },
    {
        "id": "phone_paylater",
        "speaker": "none",
        "silentDurationSec": 2.15,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, bukan gitu, Jo! Ini tuh namanya manajemen keuangan biar nggak kaget!",
                "display": "Eh, bukan gitu, Jo! Ini tuh namanya manajemen keuangan biar nggak kaget!",
                "style": "flustered panicked defensive fast Jakarta Indonesian speech",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 180,
                "punch": ["manajemen", "keuangan"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Manajemen keuangan kok malah bayar bunga buat es batu, Le! <short pause> Kadang bukan ekonominya yang lagi susah, tapi gaya hidup kita yang hobi ngutang duluan!",
                "display": "Manajemen keuangan kok malah bayar bunga buat es batu, Le! Kadang bukan ekonominya yang lagi susah, tapi gaya hidup kita yang hobi ngutang duluan!",
                "style": "warm hearty laugh turning into playful teasing and bright decisive Indonesian comedy punchline ending",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["bunga", "es", "batu", "hobi", "ngutang"],
            },
        ],
    },
]


def synth_ep04_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Upbeat morning cafe nylon bossa Fmaj7-G7-Em7-Am7 progression + subtle morning breeze."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
    chords = [
        (174.61, 220.00, 261.63),
        (196.00, 246.94, 293.66),
        (164.81, 196.00, 246.94),
        (220.00, 261.63, 329.63),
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
        env = np.exp(-lt * 7.4) * (1.0 - np.exp(-lt * 180.0))
        rhodes = 0.56 * np.sin(2 * np.pi * freq * lt) + 0.24 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0) + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        bgm_mono[s_idx:e_idx] += rhodes * env * 0.10

    rng = np.random.default_rng(404)
    cafe_air = np.convolve(rng.normal(0, 0.0024, n_bgm).astype(np.float32), np.ones(10, dtype=np.float32) / 10.0, mode="same")
    bgm = np.stack([bgm_mono + cafe_air, bgm_mono * 0.96 - cafe_air * 0.5], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_paylater", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep04", "Konten-4", SEGMENTS, synth_ep04_bgm, backend="edge")
