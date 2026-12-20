from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 58 — Wisata "Slow Living" Rp 2,5 Juta vs Hidup Kampung Gratis Tiap Hari!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_wisata",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, keren banget! Teman kantorku rela macet empat jam naik mobil dari kota demi paket wisata sawah dan mancing dua setengah juta!",
                "display": "Jo, keren banget! Teman kantorku rela macet empat jam naik mobil dari kota demi paket wisata sawah dan mancing dua setengah juta!",
                "style": "hyped city-boy amazed that office friends drove 4 hours in traffic for a Rp 2.5M rice-field and fishing package",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["mobil", "mancing", "juta"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho, kerja lembur ngejar gaji kota, eh pas punya duit malah bayar jutaan cuma buat lihat sawah sama mancing kayak kita tiap hari, Le?",
                "display": "Lho, kerja lembur ngejar gaji kota, eh pas punya duit malah bayar jutaan cuma buat lihat sawah sama mancing kayak kita tiap hari, Le?",
                "style": "calm amused Javanese-Indonesian village friend casually fishing while questioning city priorities",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["lembur", "jutaan", "mancing"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Beda dong, Jo! Ini namanya wisata slow living estetik! Vila sawah satu koma delapan juta, joran dua ratus lima puluh ribu, liwet saung empat ratus lima puluh ribu!",
                "display": "Beda dong, Jo! Ini namanya wisata slow living estetik! Vila sawah satu koma delapan juta, joran dua ratus lima puluh ribu, liwet saung empat ratus lima puluh ribu!",
                "style": "defensive enthusiastic city-boy defending aesthetic slow-living tourism fees item by item",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["estetik", "delapan", "saung"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Aneh ya dunia sekarang, Le! Orang kota rela bayar jutaan buat tiru hidup orang desa, eh banyak anak desa malah jual sawah demi nyicil gengsi kota!",
                "display": "Aneh ya dunia sekarang, Le! Orang kota rela bayar jutaan buat tiru hidup orang desa, eh banyak anak desa malah jual sawah demi nyicil gengsi kota!",
                "style": "deadpan sharp Javanese-Indonesian social satire contrasting city people paying for village peace while villagers sell land for city prestige",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["jutaan", "sawah", "gengsi"],
            },
        ],
    },
    {
        "id": "phone_slowliving",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh beneran, Jo! Aku ikut patungan dua setengah juta cuma buat duduk di saung makan ikan, padahal ikan di embermu gratis dan lebih gede!",
                "display": "Waduh beneran, Jo! Aku ikut patungan dua setengah juta cuma buat duduk di saung makan ikan, padahal ikan di embermu gratis dan lebih gede!",
                "style": "comically shocked city-boy realizing he chipped in Rp 2.5M for a saung fish meal while Paijo caught bigger fish for free",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["patungan", "gratis", "gede"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya jangan minder hidup di desa, Le! <short pause> Tenang yang dibeli orang kota pakai uang jutaan, sebenarnya udah gratis di rumah kita, asal nggak dijual buat beli gengsi!",
                "display": "Makanya jangan minder hidup di desa, Le! Tenang yang dibeli orang kota pakai uang jutaan, sebenarnya udah gratis di rumah kita, asal nggak dijual buat beli gengsi!",
                "style": "warm knowing chuckle delivering a heartfelt memorable village-vs-city punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["minder", "gratis", "gengsi"],
            },
        ],
    },
]


def synth_ep58_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Sunny midday village acoustic pluck + warm wooden marimba groove (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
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
        note_freq = c[bar_i % 3] * (1.0 if bar_i % 2 == 0 else 0.75)
        pluck_env = np.exp(-lt * 6.8) * (1.0 - np.exp(-lt * 210.0))
        marimba_env = np.exp(-lt * 10.5) * (1.0 - np.exp(-lt * 320.0))
        pluck = (
            0.50 * np.sin(2 * np.pi * note_freq * lt)
            + 0.18 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 12.0)
            + 0.15 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        ) * pluck_env
        marimba = (
            0.34 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 1.5) * lt)
            + 0.08 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 4.5) * lt) * np.exp(-lt * 22.0)
        ) * marimba_env
        accent = 0.084 if bar_i % 4 == 0 else 0.068
        bgm_mono[s_idx:e_idx] += (pluck + marimba * (0.65 if bar_i % 2 == 1 else 0.35)) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.95], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_slowliving", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep58", "Konten-58", SEGMENTS, synth_ep58_bgm, backend="auto", tempo=1.24)
