from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 33 — Klinik "Glowing Besok": Beli Skincare 9 Langkah Rp 1,4 Juta, Tidur Jam 3 & Lupa Cuci Muka!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_skincare",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lihat nih, gue baru borong paket perawatan wajah sembilan langkah biar langsung cerah bersinar! Satu juta empat ratus ribu, tapi demi investasi kulit!",
                "display": "Jo, lihat nih, gue baru borong paket skincare sembilan langkah biar langsung cerah bersinar! Satu juta empat ratus ribu, tapi demi investasi kulit!",
                "style": "excited proud city-boy showing off an expensive 9-step skincare haul",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["sembilan", "cerah", "investasi"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, banyak amat botolnya, Le! Itu mau merawat wajah atau mau buka toko kosmetik? Emang udah rutin kamu pakai tiap malam?",
                "display": "Waduh, banyak amat botolnya, Le! Itu mau merawat wajah atau mau buka toko kosmetik? Emang udah rutin kamu pakai tiap malam?",
                "style": "calm amused Javanese-Indonesian village guy questioning the nine bottles",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["banyak", "kosmetik", "rutin"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya jelas dong, Jo, baru seminggu tapi anehnya muka gue masih kusam sama jerawatan aja. Jangan-jangan serumnya kurang mahal nih!",
                "display": "Ya jelas dong, Jo, baru seminggu tapi anehnya muka gue masih kusam sama jerawatan aja. Jangan-jangan serumnya kurang mahal nih!",
                "style": "confused city-boy blaming the serum price for dull skin and acne",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["kusam", "jerawatan", "mahal"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bukan serumnya, Le, lihat catatan di hapemu! Tidur jam tiga pagi, makan seblak pedas plus empat gorengan, minum air putih cuma segelas, cuci muka pun lupa empat malam!",
                "display": "Bukan serumnya, Le, lihat catatan di hapemu! Tidur jam tiga pagi, makan seblak pedas plus empat gorengan, minum air putih cuma segelas, cuci muka pun lupa empat malam!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing terrible sleep and diet habits",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["tidur", "gorengan", "lupa"],
            },
        ],
    },
    {
        "id": "phone_skincare",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, kok sampai jam tidur sama menu malam ikut dicatat sih! Ya habisnya kalau malam kan godaan gorengan sama layar hape susah ditahan, Jo!",
                "display": "Eh, kok sampai jam tidur sama menu malam ikut dicatat sih! Ya habisnya kalau malam kan godaan gorengan sama layar hape susah ditahan, Jo!",
                "style": "panicked embarrassed city-boy caught eating fried snacks at 3 AM",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["dicatat", "godaan", "ditahan"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Lucu banget kamu, Le! Beli serum sejuta empat ratus buat memperbaiki wajah, tapi tiap malam kamu rusak sendiri! <short pause> Kulit butuh tidur cukup, bukan botol numpuk!",
                "display": "Lucu banget kamu, Le! Beli serum sejuta empat ratus buat memperbaiki wajah, tapi tiap malam kamu rusak sendiri! Kulit butuh tidur cukup, bukan botol numpuk!",
                "style": "warm hearty laugh turning into crisp witty satire about lifestyle vs skincare",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["rusak", "tidur", "numpuk"],
            },
        ],
    },
]


def synth_ep33_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Bubbly bright pastel morning skincare comedy groove (F-C-Dm-Bb)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (349.23, 440.00, 523.25),  # F
        (261.63, 329.63, 392.00),  # C
        (293.66, 349.23, 440.00),  # Dm
        (233.08, 293.66, 349.23),  # Bb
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
        env = np.exp(-lt * 7.8) * (1.0 - np.exp(-lt * 210.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 13.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.092

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_skincare", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep33", "Konten-33", SEGMENTS, synth_ep33_bgm, backend="auto", tempo=1.22)
