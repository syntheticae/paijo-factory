from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 65 Spesial (v5.1 Living Kampung Cinema) — Nonton Avengers: Doomsday Berasa Sidang Skripsi
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_skripsi",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Le! Mau nonton layar tancap atau mau sidang skripsi? Map setebal bantal itu isinya apaan sih?",
                "display": "Le! Mau nonton layar tancap atau mau sidang skripsi? Map setebal bantal itu isinya apaan sih?",
                "style": "amused dry Javanese-Indonesian village friend teasing his city friend who showed up to an outdoor village screening holding a giant binder stack",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["layar", "skripsi", "bantal"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ini silabus wajib sebelum Avengers Doomsday, Jo! Katanya biar nggak bengong di bioskop, wajib maraton tiga puluh delapan film sama dua belas serial dulu!",
                "display": "Ini silabus wajib sebelum Avengers Doomsday, Jo! Katanya biar nggak bengong di bioskop, wajib maraton tiga puluh delapan film sama dua belas serial dulu!",
                "style": "earnest nerdy city-boy explaining his massive superhero movie and TV series homework syllabus before watching Avengers Doomsday",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["silabus", "Doomsday", "delapan"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Walah, mau hiburan kok kayak tugas akhir! Tiga delapan film tujuh puluh delapan jam, dua belas serial empat puluh dua jam, rangkuman satu setengah jam, total seratus dua puluh satu setengah jam demi dua setengah jam film!",
                "display": "Walah, mau hiburan kok kayak tugas akhir! Tiga delapan film tujuh puluh delapan jam, dua belas serial empat puluh dua jam, rangkuman satu setengah jam, total seratus dua puluh satu setengah jam demi dua setengah jam film!",
                "style": "sharp deadpan Javanese-Indonesian side-eye calculating 121.5 hours of movie homework just to watch a 2.5 hour film",
                "edgeRate": "-4%",
                "edgePitch": "-7Hz",
                "leadPadMs": 35,
                "gapAfterMs": 60,
                "punch": ["tugas", "seratus", "film"],
            },
        ],
    },
    {
        "id": "phone_skripsi",
        "speaker": "none",
        "silentDurationSec": 1.90,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Kan biar nggak dikira penonton karbitan, Jo! Walau jujur habis baca tiga bab pun, aku masih ketuker mana pahlawan mana musuhnya!",
                "display": "Kan biar nggak dikira penonton karbitan, Jo! Walau jujur habis baca tiga bab pun, aku masih ketuker mana pahlawan mana musuhnya!",
                "style": "flustered sheepish city-boy confessing that even after reading three chapters of notes he still mixes up the heroes and villains",
                "edgeRate": "+11%",
                "edgePitch": "+12Hz",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["karbitan", "ketuker", "musuhnya"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Lha itu! <short pause> Kampung layar tancap gratis bawa es teh, walau kadang mati lampu! Kota hiburan dua jam malah ngerjain skripsi seratus dua puluh jam! Mau nonton film apa ambil gelar sarjana multiverse?!",
                "display": "Lha itu! Kampung layar tancap gratis bawa es teh, walau kadang mati lampu! Kota hiburan dua jam malah ngerjain skripsi seratus dua puluh jam! Mau nonton film apa ambil gelar sarjana multiverse?!",
                "style": "hearty cheerful Indonesian village laugh delivering a sharp punchline contrasting free village outdoor cinema with a 120-hour multiverse bachelor thesis",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 120,
                "punch": ["skripsi", "sarjana", "multiverse"],
            },
        ],
    },
]


def synth_ep65_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm nostalgic Twilight kampung acoustic guitar + playful heroic bass motif (Am-F-G-Em) for Ep 65."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (110.00, 130.81, 164.81),  # Am
        (87.31, 110.00, 130.81),   # F
        (98.00, 123.47, 146.83),   # G
        (82.41, 98.00, 123.47),    # Em
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        note_freq = c[bar_i % 3] * (2.0 if bar_i % 2 == 0 else 4.0)
        pluck_env = np.exp(-lt * 5.2) * (1.0 - np.exp(-lt * 180.0))
        warm_env = np.exp(-lt * 3.0) * (1.0 - np.exp(-lt * 50.0))
        pluck = (
            0.46 * np.sin(2 * np.pi * note_freq * lt)
            + 0.14 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 8.5)
        ) * pluck_env
        bass = (
            0.34 * np.sin(2 * np.pi * c[0] * lt)
            + 0.15 * np.sin(2 * np.pi * c[1] * lt)
        ) * warm_env * (0.72 if bar_i % 4 == 0 else 0.24)
        accent = 0.068 if bar_i % 4 == 0 else 0.050
        bgm_mono[s_idx:e_idx] += (pluck + bass) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.95], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_skripsi", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep65", "Konten-65", SEGMENTS, synth_ep65_bgm, backend="auto", tempo=1.18)
