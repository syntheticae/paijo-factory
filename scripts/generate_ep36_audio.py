from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 36 — Warung "Pedas Nekat": Sok Kuat Pesan Level 10 (65 Cabai), Baru 3 Suap Borong Susu & Obat Maag!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_pedas",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Aduh Jo, akhirnya kesampaian juga menaklukkan mie pedas level sepuluh di sini! Memang lidah anak kota itu tahan uji, pedas segitu mah kecil banget!",
                "display": "Aduh Jo, akhirnya kesampaian juga menaklukkan mie pedas level sepuluh di sini! Memang lidah anak kota itu tahan uji, pedas segitu mah kecil banget!",
                "style": "cocky proud city-boy bragging about conquering a level 10 spicy noodle challenge",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["sepuluh", "tahan", "kecil"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih, mantap bener kamu, Le! Tapi kok mukamu merah banget, keringatnya ngucur deras, terus kantong bawa pulangmu kelihatan masih penuh berat begitu?",
                "display": "Wih, mantap bener kamu, Le! Tapi kok mukamu merah banget, keringatnya ngucur deras, terus kantong bawa pulangmu kelihatan masih penuh berat begitu?",
                "style": "amused observant Javanese-Indonesian village guy noticing Tole sweating and holding a full bag",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["merah", "keringatnya", "penuh"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya namanya juga habis makan hangat, Jo, wajar lah agak gerah dikit. Ini sisanya sengaja kubungkus buat makan malam biar nggak mubazir!",
                "display": "Ya namanya juga habis makan hangat, Jo, wajar lah agak gerah dikit. Ini sisanya sengaja kubungkus buat makan malam biar nggak mubazir!",
                "style": "defensive city-boy making excuses while trying to hide his spice pain",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["gerah", "kubungkus", "mubazir"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba lihat struk di hapemu, Le! Pesan mie level sepuluh enam puluh lima cabai, yang kemakan cuma tiga suap, sisanya sembilan puluh persen dibungkus, tapi kamu pesan tiga es teh, satu susu, sama obat maag!",
                "display": "Coba lihat struk di hapemu, Le! Pesan mie level sepuluh enam puluh lima cabai, yang kemakan cuma tiga suap, sisanya sembilan puluh persen dibungkus, tapi kamu pesan tiga es teh, satu susu, sama obat maag!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing the spicy noodle receipt",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["tiga", "susu", "maag"],
            },
        ],
    },
    {
        "id": "phone_pedas",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, jangan bilang siapa-siapa dong, Jo! Aku tadi udah keburu unggah video di meja sambil nulis caption level sepuluh doang mah enteng!",
                "display": "Eh, jangan bilang siapa-siapa dong, Jo! Aku tadi udah keburu unggah video di meja sambil nulis caption level sepuluh doang mah enteng!",
                "style": "panicked embarrassed city-boy begging Paijo not to expose his fake flex",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["siapa-siapa", "video", "enteng"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Pantesan jalanmu miring sambil pegang perut, Le! Baru tiga suap udah minta tolong susu sama obat maag! <short pause> Mulutmu gaya pendekar, tapi lambungmu langsung lempar handuk!",
                "display": "Pantesan jalanmu miring sambil pegang perut, Le! Baru tiga suap udah minta tolong susu sama obat maag! Mulutmu gaya pendekar, tapi lambungmu langsung lempar handuk!",
                "style": "warm hearty laugh turning into crisp witty satire about spicy food ego",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["perut", "pendekar", "handuk"],
            },
        ],
    },
]


def synth_ep36_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Lively street-food comedy groove with playful pentatonic bounce (D-Bm-G-A)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.34
    chords = [
        (293.66, 369.99, 440.00),  # D
        (246.94, 293.66, 369.99),  # Bm
        (196.00, 246.94, 293.66),  # G
        (220.00, 277.18, 329.63),  # A
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (1.25 if bar_i % 4 == 3 else 1.0)
        env = np.exp(-lt * 7.6) * (1.0 - np.exp(-lt * 210.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 12.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_pedas", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep36", "Konten-36", SEGMENTS, synth_ep36_bgm, backend="auto", tempo=1.20)
