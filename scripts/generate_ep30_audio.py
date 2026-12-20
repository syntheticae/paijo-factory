from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 30 — Kedai "Antre Dulu": Antre Dua Jam Demi Camilan Viral, Rasanya Biasa Aja Tetap Bilang Enak!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_kedai_viral",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, akhirnya dapet camilan paling viral se-kota! Pegel berdiri dua jam di bawah terik matahari, tapi bangga banget kebagian!",
                "display": "Jo, akhirnya dapet camilan paling viral se-kota! Pegel berdiri dua jam di bawah terik matahari, tapi bangga banget kebagian!",
                "style": "exhausted yet proud city-boy bragging about standing two hours in line for viral dessert",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["viral", "pegel", "bangga"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, niat banget kamu, Le! Berdiri dua jam kepanasan cuma buat satu gelas kecil gitu, emang rasanya seenak apa sampai bikin rela antre panjang?",
                "display": "Waduh, niat banget kamu, Le! Berdiri dua jam kepanasan cuma buat satu gelas kecil gitu, emang rasanya seenak apa sampai bikin rela antre panjang?",
                "style": "calm amused Javanese-Indonesian village guy questioning the hype behind a two-hour queue",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["niat", "kepanasan", "antre"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jujur pas dicicipin sih rasanya biasa aja, Jo, manis doang. Cuma tetap gue puji habis di cerita media sosial biar kelihatan keren!",
                "display": "Jujur pas dicicipin sih rasanya biasa aja, Jo, manis doang. Cuma tetap gue puji habis di cerita media sosial biar kelihatan keren!",
                "style": "sheepish city-boy casually admitting the snack tastes ordinary yet hyping it online",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["biasa", "puji", "keren"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lihat catatan di hapemu, Le! Antre dua jam lebih, bayar enam puluh delapan ribu, nilai jujur lima koma lima, eh kamu posting wajib coba sepuluh per sepuluh!",
                "display": "Lihat catatan di hapemu, Le! Antre dua jam lebih, bayar enam puluh delapan ribu, nilai jujur lima koma lima, eh kamu posting wajib coba sepuluh per sepuluh!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing fake 10/10 review after 2 hours queue",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["catatan", "delapan", "sepuluh"],
            },
        ],
    },
    {
        "id": "phone_antreviral",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh, ketahuan dong kalau gue cuma ikut-ikutan! Ya gimana lagi, Jo, malu kan kalau udah antre dua jam terus bilang biasa aja!",
                "display": "Waduh, ketahuan dong kalau gue cuma ikut-ikutan! Ya gimana lagi, Jo, malu kan kalau udah antre dua jam terus bilang biasa aja!",
                "style": "panicked embarrassed city-boy caught faking enthusiasm out of sunk-cost pride",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["ketahuan", "malu", "biasa"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Orang kota emang unik, Le! Rela pegel dua jam dan bayar mahal, terus bohong bilang enak biar nggak malu! <short pause> Yang dibeli bukan rasanya, tapi gengsi ikut antre!",
                "display": "Orang kota emang unik, Le! Rela pegel dua jam dan bayar mahal, terus bohong bilang enak biar nggak malu! Yang dibeli bukan rasanya, tapi gengsi ikut antre!",
                "style": "warm hearty laugh turning into crisp witty satire about FOMO queue culture",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["unik", "bohong", "antre"],
            },
        ],
    },
]


def synth_ep30_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Upbeat sunny dessert-shop comedy bounce (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.34
    chords = [
        (392.00, 493.88, 587.33),  # G
        (293.66, 369.99, 440.00),  # D
        (329.63, 392.00, 493.88),  # Em
        (261.63, 329.63, 392.00),  # C
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (1.25 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.4) * (1.0 - np.exp(-lt * 230.0))
        pluck = (
            0.52 * np.sin(2 * np.pi * freq * lt)
            + 0.24 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 14.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.095

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_antreviral", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep30", "Konten-30", SEGMENTS, synth_ep30_bgm, backend="auto", tempo=1.18)
