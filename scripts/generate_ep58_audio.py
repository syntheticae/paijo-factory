from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 58 (v4.4 Remake) — Wisata "Slow Living" Rp 2,5 Juta vs Hidup Kampung Gratis!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_wisata",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lihat nih! Aku sengaja ambil paket wisata slow living dua setengah juta di kampung sebelah biar pikiran adem!",
                "display": "Jo, lihat nih! Aku sengaja ambil paket wisata slow living dua setengah juta di kampung sebelah biar pikiran adem!",
                "style": "excited city-boy showing off a Rp 2.5M slow-living village getaway package",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["paket", "juta", "adem"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, naik mobil empat jam cuma buat duduk di saung sawah sambil pegang pancing? Emang apa aja isinya, Le?",
                "display": "Waduh, naik mobil empat jam cuma buat duduk di saung sawah sambil pegang pancing? Emang apa aja isinya, Le?",
                "style": "warm amused Javanese-Indonesian village friend genuinely curious about what costs 2.5 million",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["empat", "saung", "isinya"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Lengkap banget, Jo! Vila sawah satu koma delapan juta, sewa joran dua ratus lima puluh ribu, nasi liwet empat ratus lima puluh ribu!",
                "display": "Lengkap banget, Jo! Vila sawah satu koma delapan juta, sewa joran dua ratus lima puluh ribu, nasi liwet empat ratus lima puluh ribu!",
                "style": "proud upbeat city-boy reciting itemized slow-living tourism prices",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["vila", "joran", "liwet"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Astaga, dua setengah juta habis dalam sehari buat bayar sepi! Padahal tetanggamu ke kali tinggal bawa ember, pulang udah dapat lauk!",
                "display": "Astaga, dua setengah juta habis dalam sehari buat bayar sepi! Padahal tetanggamu ke kali tinggal bawa ember, pulang udah dapat lauk!",
                "style": "dry witty Javanese-Indonesian satire teasing paying 2.5M for quietness",
                "edgeRate": "-5%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 60,
                "punch": ["sepi", "ember", "lauk"],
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
                "tts": "<gasp> Lah iya juga, Jo! Totalnya pas dua setengah juta cuma buat nyicip hidup santai yang tiap sore ada di halaman rumahku sendiri!",
                "display": "Lah iya juga, Jo! Totalnya pas dua setengah juta cuma buat nyicip hidup santai yang tiap sore ada di halaman rumahku sendiri!",
                "style": "comically shocked city-boy realizing he paid Rp 2.5M for his own backyard vibe",
                "edgeRate": "+12%",
                "edgePitch": "+14Hz",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["totalnya", "santai", "halaman"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Lucu ya, Le! <short pause> Orang rela bayar mahal buat kabur ke desa, eh warga desa malah pusing mikir cara kelihatan hidup kota!",
                "display": "Lucu ya, Le! Orang rela bayar mahal buat kabur ke desa, eh warga desa malah pusing mikir cara kelihatan hidup kota!",
                "style": "playful warm chuckle delivering an ironic punchline about village vs city grass-is-greener",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 120,
                "punch": ["kabur", "pusing", "kota"],
            },
        ],
    },
]


def synth_ep58_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Sunny midday village acoustic pluck + warm wooden marimba groove (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
    chords = [
        (261.63, 329.63, 392.00),
        (196.00, 246.94, 293.66),
        (220.00, 261.63, 329.63),
        (174.61, 220.00, 261.63),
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
    run_episode_audio_pipeline("ep58", "Konten-58", SEGMENTS, synth_ep58_bgm, backend="auto", tempo=1.15)
