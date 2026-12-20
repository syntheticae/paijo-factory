from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 14 — Satir Phubbing Nongkrong Main HP ("Ngajak Nongkrong Biar Akrab, Eh Semua Sibuk Main HP Sendiri!", Kedai Bakso 16:30)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_nongkrong",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Serius deh, Jo, gue seneng banget akhirnya kita sempet nongkrong di kedai bakso hari ini! Biar obrolan kita makin akrab dan nggak renggang terus!",
                "display": "Serius deh, Jo, gue seneng banget akhirnya kita sempet nongkrong di kedai bakso hari ini! Biar obrolan kita makin akrab dan nggak renggang terus!",
                "style": "cheerful animated Indonesian city-boy hyping up a hangout to bond with his friend",
                "leadPadMs": 110,
                "gapAfterMs": 175,
                "punch": ["nongkrong", "akrab", "renggang"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Katanya ngajak kumpul biar akrab, Le. Tapi dari tadi kamu udah pegang bungkus kerupuk sambil nunduk terus, malah nggak nyambung waktu aku ajak ngomong?",
                "display": "Katanya ngajak kumpul biar akrab, Le. Tapi dari tadi kamu udah pegang bungkus kerupuk sambil nunduk terus, malah nggak nyambung waktu aku ajak ngomong?",
                "style": "calm dryly amused Javanese-Indonesian village guy calling out friend staring at phone",
                "leadPadMs": 95,
                "gapAfterMs": 175,
                "punch": ["kumpul", "nunduk", "nyambung"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Sabar dikit kali, Jo! Ini gue lagi balesin hal penting di grup kerjaan, lagian sesekali ngecek HP sambil ngemil kerupuk nggak masalah kan?",
                "display": "Sabar dikit kali, Jo! Ini gue lagi balesin hal penting di grup kerjaan, lagian sesekali ngecek HP sambil ngemil kerupuk nggak masalah kan?",
                "style": "defensive busybody Indonesian city-boy making excuses for staring at his phone",
                "leadPadMs": 90,
                "gapAfterMs": 175,
                "punch": ["penting", "kerupuk", "masalah"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Hal penting apanya, Le? Tadi notifikasi pesan masuk ke HP-ku bunyi empat belas kali berturut-turut, isinya video lucu dari orang yang duduk persis di sebelahku!",
                "display": "Hal penting apanya, Le? Tadi notifikasi pesan masuk ke HP-ku bunyi empat belas kali berturut-turut, isinya video lucu dari orang yang duduk persis di sebelahku!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing phubbing stats",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 300,
                "gapAfterMs": 165,
                "punch": ["empat", "belas", "video", "sebelahku"],
            },
        ],
    },
    {
        "id": "phone_nongkrong",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Lho, ketahuan empat puluh delapan menit tatap layar dibanding dua belas detik tatap muka? Niatnya biar makin seru, Jo!",
                "display": "Lho, ketahuan empat puluh delapan menit tatap layar dibanding dua belas detik tatap muka? Niatnya biar makin seru, Jo!",
                "style": "flustered caught Indonesian city-boy stammering over embarrassing screen-time stat",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 175,
                "punch": ["delapan", "menit", "dua", "detik"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Akrab sama layar kaca iya, sama orang sebelahnya cuma numpang WiFi bakso, Le! <short pause> Nongkrong itu buat ngobrol sama orangnya, bukan pindah tempat scroll bareng!",
                "display": "Akrab sama layar kaca iya, sama orang sebelahnya cuma numpang WiFi bakso, Le! Nongkrong itu buat ngobrol sama orangnya, bukan pindah tempat scroll bareng!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["wifi", "ngobrol", "scroll"],
            },
        ],
    },
]


def synth_ep14_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm golden afternoon street-food acoustic groove (D-A-Bm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
    chords = [
        (293.66, 369.99, 440.00),  # D
        (220.00, 277.18, 329.63),  # A
        (246.94, 293.66, 369.99),  # Bm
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
        env = np.exp(-lt * 8.2) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_nongkrong", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep14", "Konten-14", SEGMENTS, synth_ep14_bgm, backend="auto", tempo=1.10)
