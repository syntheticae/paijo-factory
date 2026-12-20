from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 12 — Satir Cek Gejala di Internet ("Masuk Angin Dikit, Cek Gejala di Internet Langsung Panik!", Teras Apotek Desa 09:00)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_gejala",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, tolong doain gue ya! Pagi ini kepala gue agak pusing terus pundak pegal, pas gue cek gejalanya di internet katanya bisa jadi penyakit langka!",
                "display": "Jo, tolong doain gue ya! Pagi ini kepala gue agak pusing terus pundak pegal, pas gue cek gejalanya di internet katanya bisa jadi penyakit langka!",
                "style": "dramatic worried Indonesian city-boy fearing rare disease from symptom search",
                "leadPadMs": 110,
                "gapAfterMs": 175,
                "punch": ["pusing", "internet", "penyakit", "langka"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Astaga, Le! Muka masih segar bugar gitu kok udah vonis diri sendiri parah? Emang kamu habis cek ke dokter di puskesmas atau baca-baca sendiri?",
                "display": "Astaga, Le! Muka masih segar bugar gitu kok udah vonis diri sendiri parah? Emang kamu habis cek ke dokter di puskesmas atau baca-baca sendiri?",
                "style": "calm amused Javanese-Indonesian village guy questioning dramatic self-diagnosis",
                "leadPadMs": 95,
                "gapAfterMs": 175,
                "punch": ["vonis", "dokter", "baca"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya baca artikel internet lah, Jo! Semua gejalanya cocok banget, sampai gue udah borong kantong vitamin mahal biar aman!",
                "display": "Ya baca artikel internet lah, Jo! Semua gejalanya cocok banget, sampai gue udah borong kantong vitamin mahal biar aman!",
                "style": "earnest anxious Indonesian city-boy defending buying piles of supplements",
                "leadPadMs": 90,
                "gapAfterMs": 175,
                "punch": ["artikel", "cocok", "borong", "vitamin"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, sebelum panik mikir yang aneh-aneh, semalam kamu tidur jam berapa? Coba buka riwayat pencarian sama catatan tidur di ponselmu dulu, Le!",
                "display": "Bentar, sebelum panik mikir yang aneh-aneh, semalam kamu tidur jam berapa? Coba buka riwayat pencarian sama catatan tidur di ponselmu dulu, Le!",
                "style": "sharp deadpan Javanese-Indonesian roast questioning late sleep history",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 300,
                "gapAfterMs": 165,
                "punch": ["tidur", "riwayat", "ponselmu"],
            },
        ],
    },
    {
        "id": "phone_gejala",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, kan semalam cuma begadang sebentar doang, Jo! Masa pusingnya gara-gara telat makan sama kurang tidur doang?",
                "display": "Eh, kan semalam cuma begadang sebentar doang, Jo! Masa pusingnya gara-gara telat makan sama kurang tidur doang?",
                "style": "flustered panicked Indonesian city-boy stammering sleep excuse",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 175,
                "punch": ["begadang", "telat", "makan", "tidur"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Tidur jam empat pagi, perut kosong, minum es terus, lalu nyalahin penyakit langka, Le! <short pause> Kalau nggak enak badan ya istirahat, makan hangat, terus periksa ke dokter beneran, bukan malah nakutin diri sendiri di internet!",
                "display": "Tidur jam empat pagi, perut kosong, minum es terus, lalu nyalahin penyakit langka, Le! Kalau nggak enak badan ya istirahat, makan hangat, terus periksa ke dokter beneran, bukan malah nakutin diri sendiri di internet!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["empat", "pagi", "istirahat", "dokter"],
            },
        ],
    },
]


def synth_ep12_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Bright morning clinic acoustic pluck & gentle marimba bounce (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.33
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
        env = np.exp(-lt * 9.0) * (1.0 - np.exp(-lt * 240.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 16.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.102

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_gejala", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep12", "Konten-12", SEGMENTS, synth_ep12_bgm, backend="auto", tempo=1.06)
