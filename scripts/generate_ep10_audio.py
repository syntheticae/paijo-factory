from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 10 — Satir Jam Karet & OTW ("Bilang Udah OTW Dari Jam Satu, Padahal Baru Mandi", Halte Desa 15:15)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_telat",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Aduh, maaf banget ya, Jo! Gue telat dikit nih, di jalan tadi parah banget macetnya sampai nggak gerak sama sekali!",
                "display": "Aduh, maaf banget ya, Jo! Gue telat dikit nih, di jalan tadi parah banget macetnya sampai nggak gerak sama sekali!",
                "style": "hurried apologetic Indonesian city-boy making loud traffic jam excuse",
                "leadPadMs": 110,
                "gapAfterMs": 175,
                "punch": ["telat", "parah", "macetnya"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Telat dikit gimana, Le? Janjian jam satu siang, sekarang udah jam tiga lewat lima belas, sampai semut di halte sini udah kenalan sama aku!",
                "display": "Telat dikit gimana, Le? Janjian jam satu siang, sekarang udah jam tiga lewat lima belas, sampai semut di halte sini udah kenalan sama aku!",
                "style": "calm sarcastic Javanese-Indonesian village guy pointing out waiting over two hours",
                "leadPadMs": 95,
                "gapAfterMs": 175,
                "punch": ["satu", "tiga", "semut", "kenalan"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Seriusan, Jo! Tadi tuh ada truk mogok di perempatan depan, padahal gue udah siap ngebut dari jam satu siang tadi!",
                "display": "Seriusan, Jo! Tadi tuh ada truk mogok di perempatan depan, padahal gue udah siap ngebut dari jam satu siang tadi!",
                "style": "earnest defensive Indonesian city-boy inventing fake broken truck story",
                "leadPadMs": 90,
                "gapAfterMs": 175,
                "punch": ["seriusan", "truk", "mogok"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, kalau udah di jalan dari jam satu siang, kok rambutmu masih basah wangi sampo kayak baru selesai keramas? Coba cek catatan obrolan sama lokasi kamu barusan, Le!",
                "display": "Bentar, kalau udah di jalan dari jam satu siang, kok rambutmu masih basah wangi sampo kayak baru selesai keramas? Coba cek catatan obrolan sama lokasi kamu barusan, Le!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing fresh shampoo hair lie",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 300,
                "gapAfterMs": 165,
                "punch": ["rambutmu", "basah", "keramas", "lokasi"],
            },
        ],
    },
    {
        "id": "phone_otw",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, itu tadi kejebak hujan lokal pas lagi manasin motor, Jo! Beneran cuma meleset sebentar doang!",
                "display": "Eh, itu tadi kejebak hujan lokal pas lagi manasin motor, Jo! Beneran cuma meleset sebentar doang!",
                "style": "flustered panicked Indonesian city-boy stammering absurd local rain excuse",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 175,
                "punch": ["hujan", "lokal", "motor"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Hujan lokal kok turunnya di dalam kamar mandi kosan sambil keramas, Le! <short pause> Inget ya, janji itu soal menghargai waktu orang, bukan lomba ngarang cerita macet!",
                "display": "Hujan lokal kok turunnya di dalam kamar mandi kosan sambil keramas, Le! Inget ya, janji itu soal menghargai waktu orang, bukan lomba ngarang cerita macet!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["kamar", "mandi", "menghargai", "waktu"],
            },
        ],
    },
]


def synth_ep10_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Relaxed afternoon village roadside guitar & soft pizzicato groove (F-C-Dm-Bb)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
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
        freq = c[bar_i % 3] * (2.0 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.2) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.15 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_otw", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep10", "Konten-10", SEGMENTS, synth_ep10_bgm, backend="auto", tempo=1.06)
