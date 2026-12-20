from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 5 — Satir Tren Healing & Konten Sosmed (Saung Sawah Pagi Cerah 07:30)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_healing",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Wah, akhirnya sampai sawah juga, Jo! Gue butuh banget healing nih, capek sama layar HP. Hari ini resmi digital detoks!",
                "display": "Wah, akhirnya sampai sawah juga, Jo! Gue butuh banget healing nih, capek sama layar HP. Hari ini resmi digital detox!",
                "style": "bright excited Jakarta city-boy declaring morning getaway freedom",
                "leadPadMs": 110,
                "gapAfterMs": 180,
                "punch": ["healing", "digital", "detox"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Mantap, Le! Angin pagi sawah memang bikin adem. Tapi bentar deh, kalau lagi detoks layar, kok dari tadi kamu muter-muter sambil angkat HP setinggi tiang bendera?",
                "display": "Mantap, Le! Angin pagi sawah memang bikin adem. Tapi bentar deh, kalau lagi detox layar, kok dari tadi kamu muter-muter sambil angkat HP setinggi tiang bendera?",
                "style": "warm amused Javanese-Indonesian village friend gently poking fun",
                "leadPadMs": 95,
                "gapAfterMs": 180,
                "punch": ["detox", "angkat", "tiang", "bendera"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya harus difoto dulu dong, Jo! Masa udah jauh-jauh healing ke kampung, tapi nggak ada satu pun buat story? Nanti orang kota nggak tahu kalau gue lagi damai!",
                "display": "Ya harus difoto dulu dong, Jo! Masa udah jauh-jauh healing ke kampung, tapi nggak ada satu pun buat story? Nanti orang kota nggak tahu kalau gue lagi damai!",
                "style": "earnest animated city-boy justifying social media bragging",
                "leadPadMs": 90,
                "gapAfterMs": 180,
                "punch": ["difoto", "story", "damai"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, kamu ke sawah buat nyari tenang, apa buat laporan ke netizen biar kelihatan tenang? Sawahnya belum kamu lihat pakai mata, cuma dilihat lewat layar!",
                "display": "Bentar, kamu ke sawah buat nyari tenang, apa buat laporan ke netizen biar kelihatan tenang? Sawahnya belum kamu lihat pakai mata, cuma dilihat lewat layar!",
                "style": "sharp deadpan Javanese-Indonesian comedic roast",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 320,
                "gapAfterMs": 165,
                "punch": ["tenang", "netizen", "lewat", "layar"],
            },
        ],
    },
    {
        "id": "phone_healing",
        "speaker": "none",
        "silentDurationSec": 2.20,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, jangan salah paham, Jo! Ini tuh buat arsip kenangan, biar pas stres di kantor gue bisa lihat lagi!",
                "display": "Eh, jangan salah paham, Jo! Ini tuh buat arsip kenangan, biar pas stres di kantor gue bisa lihat lagi!",
                "style": "flustered fast defensive Indonesian city-boy stammering",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 180,
                "punch": ["arsip", "kenangan"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Arsip kenangan kok sambil panik cari sinyal satu bar, Le! <short pause> Healing paling bener itu bukan yang paling estetik di story, tapi yang bikin pikiran beneran istirahat!",
                "display": "Arsip kenangan kok sambil panik cari sinyal satu bar, Le! Healing paling bener itu bukan yang paling estetik di story, tapi yang bikin pikiran beneran istirahat!",
                "style": "warm hearty village chuckle delivering crisp memorable punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["sinyal", "satu", "bar", "estetik", "istirahat"],
            },
        ],
    },
]


def synth_ep05_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Breezy morning Indonesian acoustic pentatonic plucks + light rice-field sunrise air."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.38
    chords = [
        (261.63, 293.66, 329.63, 392.00),  # C - D - E - G
        (220.00, 261.63, 329.63, 440.00),  # A - C - E - A
        (174.61, 220.00, 261.63, 392.00),  # Fmaj9
        (196.00, 246.94, 293.66, 392.00),  # G6
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 4]
        env = np.exp(-lt * 6.8) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.58 * np.sin(2 * np.pi * freq * lt)
            + 0.24 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 12.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.105

    rng = np.random.default_rng(505)
    morning_air = np.convolve(
        rng.normal(0, 0.0022, n_bgm).astype(np.float32),
        np.ones(12, dtype=np.float32) / 12.0,
        mode="same",
    )
    bgm = np.stack([bgm_mono + morning_air, bgm_mono * 0.96 - morning_air * 0.45], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_healing", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep05", "Konten-5", SEGMENTS, synth_ep05_bgm, backend="edge")
