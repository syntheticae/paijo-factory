from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 3 — Mitos / Pamali Masyarakat (Teras Rumah Kampung Malam)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_nyapu",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Malam-malam nyapu teras biar besok pagi langsung kinclong, Jo! Eh, kenapa muka lo langsung serius gitu?",
                "display": "Malam-malam nyapu teras biar besok pagi langsung kinclong, Jo! Eh, kenapa muka lo langsung serius gitu?",
                "style": "cheerful helpful young Jakarta Indonesian guy turning puzzled at friend's serious face",
                "leadPadMs": 80,
                "gapAfterMs": 120,
                "punch": ["nyapu", "kinclong", "serius"],
            },
        ],
    },
    {
        "id": "paijo_pamali",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, Le, berhenti dulu! Kata orang tua zaman dulu, jangan nyapu malam-malam! Katanya nanti rezeki lo seret, malah bisa ikut kesapu keluar!",
                "display": "Waduh, Le, berhenti dulu! Kata orang tua zaman dulu, jangan nyapu malam-malam! Katanya nanti rezeki lo seret, malah bisa ikut kesapu keluar!",
                "style": "mock dramatic Javanese-Indonesian village elder warning voice with dry hidden amusement",
                "leadPadMs": 70,
                "gapAfterMs": 120,
                "punch": ["jangan", "nyapu", "rezeki", "seret"],
            },
        ],
    },
    {
        "id": "tole_bingung",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Hah, seriusan? Emang rezeki punya jam operasional apa gimana, Jo? Masa cuma gara-gara bersihin debu jam delapan malam, rezeki langsung kabur?",
                "display": "Hah, seriusan? Emang rezeki punya jam operasional apa gimana, Jo? Masa cuma gara-gara bersihin debu jam delapan malam, rezeki langsung kabur?",
                "style": "skeptical witty incredulous Jakarta city-boy confusion in casual Indonesian",
                "leadPadMs": 65,
                "gapAfterMs": 120,
                "punch": ["jam", "operasional", "delapan", "malam"],
            },
        ],
    },
    {
        "id": "paijo_logika",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bukan rezekinya yang takut sapu, Le! Zaman dulu rumah belum ada lampu terang. Kalau nyapu gelap-gelapan, bukan cuma debu yang kebuang, duit jatuh juga ikut kesapu!",
                "display": "Bukan rezekinya yang takut sapu, Le! Zaman dulu rumah belum ada lampu terang. Kalau nyapu gelap-gelapan, bukan cuma debu yang kebuang, duit jatuh juga ikut kesapu!",
                "style": "knowing clever relaxed Indonesian explanation leading into crisp humorous logical reveal",
                "leadPadMs": 260,
                "gapAfterMs": 110,
                "punch": ["lampu", "terang", "duit", "kesapu"],
            },
        ],
    },
    {
        "id": "floor_coin_macro",
        "speaker": "none",
        "silentDurationSec": 2.00,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_kaget",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Oh iya juga ya! Pantesan kemaren koin parkir gue di teras mendadak hilang!",
                "display": "Oh iya juga ya! Pantesan kemaren koin parkir gue di teras mendadak hilang!",
                "style": "sudden shocked realization in lively Jakarta Indonesian, embarrassed high energy",
                "leadPadMs": 50,
                "gapAfterMs": 120,
                "punch": ["koin", "hilang"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Nah kan ketahuan! Nyapu malam zaman sekarang mah aman asal lampunya terang. <short pause> Yang bikin rezeki seret tuh bukan sapunya, tapi kamar berantakan terus bangunnya kesiangan!",
                "display": "Nah kan ketahuan! Nyapu malam zaman sekarang mah aman asal lampunya terang. Yang bikin rezeki seret tuh bukan sapunya, tapi kamar berantakan terus bangunnya kesiangan!",
                "style": "hearty cheerful village laugh breaking into decisive humorous Indonesian roast punchline, warm grin ending",
                "leadPadMs": 60,
                "gapAfterMs": 340,
                "punch": ["aman", "terang", "bangunnya", "kesiangan"],
            },
        ],
    },
]


def synth_ep03_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm nighttime village kalimba-acoustic Am7-Fmaj7-C-G nocturne + soft cricket shimmer."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.44
    chords = [
        (220.00, 261.63, 329.63),
        (174.61, 220.00, 261.63),
        (196.00, 246.94, 329.63),
        (196.00, 246.94, 293.66),
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (1.5 if bar_i % 4 == 3 else 1.0)
        env = np.exp(-lt * 5.2) * (1.0 - np.exp(-lt * 120.0))
        kalimba = 0.62 * np.sin(2 * np.pi * freq * lt) + 0.18 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        bgm_mono[s_idx:e_idx] += kalimba * env * 0.095

    rng = np.random.default_rng(303)
    night_air = np.convolve(rng.normal(0, 0.0022, n_bgm).astype(np.float32), np.ones(14, dtype=np.float32) / 14.0, mode="same")
    for chirp_t in (2.2, 8.6, 17.5, 29.0, 41.5, 50.2):
        cs, cl = int(chirp_t * SR), int(0.18 * SR)
        if cs + cl < n_bgm:
            ct = np.arange(cl) / SR
            pulse = np.maximum(0.0, np.sin(2 * np.pi * 22.0 * ct))
            bgm_mono[cs : cs + cl] += np.sin(2 * np.pi * 3950.0 * ct) * pulse * np.sin(np.pi * (ct / 0.18)) * 0.009

    bgm = np.stack([bgm_mono + night_air, bgm_mono * 0.96 - night_air * 0.5], axis=-1)
    for key, factor in (("paijo_logika", 0.14), ("floor_coin_macro", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep03", "Konten-3", SEGMENTS, synth_ep03_bgm, tempo=1.045)
