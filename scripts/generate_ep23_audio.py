from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 23 — Satir Si Tole Apatis Politik ("Politik Nggak Ngaruh ke Hidup Kita")
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_politik",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, mending kayak gue nih, apatis aja sama politik! Ngapain pusing mikirin kebijakan, toh politik nggak ngaruh sama sekali ke hidup kita sehari-hari!",
                "display": "Jo, mending kayak gue nih, apatis aja sama politik! Ngapain pusing mikirin kebijakan, toh politik nggak ngaruh sama sekali ke hidup kita sehari-hari!",
                "style": "smug careless city-boy claiming politics has zero effect on everyday life",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["apatis", "politik", "ngaruh"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Yakin nggak ngaruh, Le? Padahal kamu lagi bawa map nota bensin sama listrik, plus tadi ngeluh ban motormu benjol kena jalan rusak!",
                "display": "Yakin nggak ngaruh, Le? Padahal kamu lagi bawa map nota bensin sama listrik, plus tadi ngeluh ban motormu benjol kena jalan rusak!",
                "style": "calm sharp Javanese-Indonesian village guy pointing out bills and potholes",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["bensin", "listrik", "rusak"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Itu kan urusan ekonomi dan nasib sendiri, Jo! Yang penting kita kerja keras cari duit, urusan politik biar orang atas aja yang ribut!",
                "display": "Itu kan urusan ekonomi dan nasib sendiri, Jo! Yang penting kita kerja keras cari duit, urusan politik biar orang atas aja yang ribut!",
                "style": "defensive dismissive city-boy separating daily money from public policy",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["ekonomi", "kerja", "ribut"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Justru di situ lucunya, Le! Lihat rincian di hapemu hari ini, dari harga beras, tarif listrik, pajak belanja, sampai tambal jalan, semua keputusan politik!",
                "display": "Justru di situ lucunya, Le! Lihat rincian di hapemu hari ini, dari harga beras, tarif listrik, pajak belanja, sampai tambal jalan, semua keputusan politik!",
                "style": "sharp deadpan Javanese-Indonesian roast showing daily costs depend on policy",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 75,
                "gapAfterMs": 95,
                "punch": ["beras", "pajak", "keputusan"],
            },
        ],
    },
    {
        "id": "phone_politik",
        "speaker": "none",
        "silentDurationSec": 1.95,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Waduh, jadi dari nyalain lampu, isi bensin, sampai beli makan siang, ternyata semuanya nyambung ke kebijakan politik ya, Jo?",
                "display": "Waduh, jadi dari nyalain lampu, isi bensin, sampai beli makan siang, ternyata semuanya nyambung ke kebijakan politik ya, Jo?",
                "style": "panicked enlightened city-boy realizing every daily price ties to policy",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["lampu", "bensin", "kebijakan"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Bener banget, Le! Kamu boleh cuek sama politik, tapi harga bensin dan pajak nggak pernah cuek sama dompetmu! <short pause> Nggak perlu jadi politikus, cukup melek dan kritis, biar hidup kita nggak pasrah diatur tanpa suara!",
                "display": "Bener banget, Le! Kamu boleh cuek sama politik, tapi harga bensin dan pajak nggak pernah cuek sama dompetmu! Nggak perlu jadi politikus, cukup melek dan kritis, biar hidup kita nggak pasrah diatur tanpa suara!",
                "style": "warm wise laugh turning into memorable non-partisan civic punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["cuek", "dompetmu", "suara"],
            },
        ],
    },
]


def synth_ep23_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm golden-afternoon village civic acoustic pluck groove (D-A-Bm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.41
    chords = [
        (146.83, 185.00, 220.00),  # D
        (220.00, 277.18, 329.63),  # A
        (123.47, 146.83, 185.00),  # Bm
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
        env = np.exp(-lt * 8.0) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_politik", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep23", "Konten-23", SEGMENTS, synth_ep23_bgm, backend="auto", tempo=1.15)
