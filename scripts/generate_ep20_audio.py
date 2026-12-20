from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 20 — Satir "Cuma Satu Episode" Auto-Play Sampai Subuh (Teras Bubur Ayam 06:45)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_begadang",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Lihat nih, Jo, mulai semalam gue resmi tobat begadang! Masuk kamar jam sepuluh tepat, cuma nyetel satu episode serial biar kepala santai dan cepat ngantuk!",
                "display": "Lihat nih, Jo, mulai semalam gue resmi tobat begadang! Masuk kamar jam sepuluh tepat, cuma nyetel satu episode serial biar kepala santai dan cepat ngantuk!",
                "style": "proud sleepy-trying city-boy claiming to quit late-night binge watching",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["tobat", "sepuluh", "episode"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Katanya tidur jam sepuluh malam, kok jam tujuh pagi matamu sayu banget plus bantal leher masih nyangkut di tangan kayak habis lembur tiga hari, Le?",
                "display": "Katanya tidur jam sepuluh malam, kok jam tujuh pagi matamu sayu banget plus bantal leher masih nyangkut di tangan kayak habis lembur tiga hari, Le?",
                "style": "calm skeptical Javanese-Indonesian village guy noticing exhausted eyes and neck pillow",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["sayu", "bantal", "lembur"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Semalam episode pertamanya gantung banget pas rahasia besarnya mau kebongkar, Jo! Jadi gue lanjut sebentar aja biar nggak kepikiran pas merem!",
                "display": "Semalam episode pertamanya gantung banget pas rahasia besarnya mau kebongkar, Jo! Jadi gue lanjut sebentar aja biar nggak kepikiran pas merem!",
                "style": "defensive excuse-making city-boy justifying watching just one more cliffhanger",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["gantung", "lanjut", "kepikiran"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lanjut sebentarnya anak kota itu bahaya, Le! Barusan kelihatan riwayat tontonan di layarmu, jam tiga empat puluh pagi baru selesai tamat delapan episode!",
                "display": "Lanjut sebentarnya anak kota itu bahaya, Le! Barusan kelihatan riwayat tontonan di layarmu, jam tiga empat puluh pagi baru selesai tamat delapan episode!",
                "style": "sharp deadpan Javanese-Indonesian roast revealing 03:40 AM binge completion",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 80,
                "gapAfterMs": 95,
                "punch": ["bahaya", "empat", "delapan"],
            },
        ],
    },
    {
        "id": "phone_begadang",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Waduh, ternyata beneran tamat satu musim penuh dan gue cuma tidur dua setengah jam? Pantas badan berasa berat banget dari tadi, Jo!",
                "display": "Waduh, ternyata beneran tamat satu musim penuh dan gue cuma tidur dua setengah jam? Pantas badan berasa berat banget dari tadi, Jo!",
                "style": "panicked shocked city-boy realizing two-and-a-half-hour sleep total",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["musim", "setengah", "berat"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Musuh terkuat jam tidur itu bukan kopi hitam, Le, tapi tombol episode berikutnya! <short pause> Kalau memang niat istirahat, hape ditaruh jauh dari bantal, bukan diajak maraton sampai ayam berkokok!",
                "display": "Musuh terkuat jam tidur itu bukan kopi hitam, Le, tapi tombol episode berikutnya! Kalau memang niat istirahat, hape ditaruh jauh dari bantal, bukan diajak maraton sampai ayam berkokok!",
                "style": "warm hearty laugh turning into crisp witty sleep-habit takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["musuh", "tombol", "berkokok"],
            },
        ],
    },
]


def synth_ep20_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm sunrise village breakfast acoustic pluck groove (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.40
    chords = [
        (130.81, 164.81, 196.00),  # C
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
        env = np.exp(-lt * 8.2) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_begadang", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep20", "Konten-20", SEGMENTS, synth_ep20_bgm, backend="auto", tempo=1.19)
