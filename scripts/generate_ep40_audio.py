from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 40 — Agen "Jajan Kembung": Harga Tetap Rp 10 Ribu, Eh Beratnya Diet Jadi 70% Angin!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_camilan",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, hebat banget agen jajanan ini! Keripik favoritku dari tahun lalu sampai sekarang harganya tetap sepuluh ribu, nggak naik sepeser pun, bungkusnya juga masih gede!",
                "display": "Jo, hebat banget agen jajanan ini! Keripik favoritku dari tahun lalu sampai sekarang harganya tetap sepuluh ribu, nggak naik sepeser pun, bungkusnya juga masih gede!",
                "style": "happy proud city-boy bragging that his favorite snack price never went up",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["tetap", "sepuluh", "gede"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah, beneran nggak naik nih, Le? Coba kamu pencet dulu kantong keripikmu itu, kok bunyinya kayak bantal tiup, terus kamu udah baca tulisan berat bersih di pojok bawahnya?",
                "display": "Wah, beneran nggak naik nih, Le? Coba kamu pencet dulu kantong keripikmu itu, kok bunyinya kayak bantal tiup, terus kamu udah baca tulisan berat bersih di pojok bawahnya?",
                "style": "amused suspicious Javanese-Indonesian village guy questioning the puffy chip bag and net weight label",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["pencet", "bantal", "berat"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ah, Paijo suudzon aja! Kalau bungkusnya kembung itu kan biar keripiknya nggak remuk di jalan. Yang penting harganya tetap sepuluh ribu, ramah banget di kantong!",
                "display": "Ah, Paijo suudzon aja! Kalau bungkusnya kembung itu kan biar keripiknya nggak remuk di jalan. Yang penting harganya tetap sepuluh ribu, ramah banget di kantong!",
                "style": "defensive cheerful city-boy defending puffed snack packaging",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["kembung", "remuk", "ramah"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba cek perbandingan gramasi di hapemu, Le! Tahun lalu sepuluh ribu dapat seratus dua puluh gram, sekarang tinggal tujuh puluh lima gram, tujuh puluh persen isinya angin, potongan biskuit menipis, botol minumnya juga makin ramping!",
                "display": "Coba cek perbandingan gramasi di hapemu, Le! Tahun lalu sepuluh ribu dapat seratus dua puluh gram, sekarang tinggal tujuh puluh lima gram, tujuh puluh persen isinya angin, potongan biskuit menipis, botol minumnya juga makin ramping!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing shrinkflation numbers on net weight",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["tujuh", "angin", "ramping"],
            },
        ],
    },
    {
        "id": "phone_camilan",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Loh, pantesan tadi baru buka bungkusnya, tanganku harus masuk dalam banget baru nyentuh keripiknya! Berarti ini tetap naik harga dong, Jo?",
                "display": "Loh, pantesan tadi baru buka bungkusnya, tanganku harus masuk dalam banget baru nyentuh keripiknya! Berarti ini tetap naik harga dong, Jo?",
                "style": "shocked bewildered city-boy realizing the snack bag is mostly air",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["tanganku", "keripiknya", "naik"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Itu namanya naik harga secara halus, Le! Label harganya dibikin tenang biar kita nggak kaget! <short pause> Harga jajanannya memang tetap, tapi isinya yang dipaksa diet ketat!",
                "display": "Itu namanya naik harga secara halus, Le! Label harganya dibikin tenang biar kita nggak kaget! Harga jajanannya memang tetap, tapi isinya yang dipaksa diet ketat!",
                "style": "warm hearty laugh turning into crisp witty satire about shrinkflation snacks",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["halus", "tenang", "diet"],
            },
        ],
    },
]


def synth_ep40_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Bouncy playful midday snack-shop comedy pluck groove (C-Am-F-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.33
    chords = [
        (261.63, 329.63, 392.00),  # C
        (220.00, 261.63, 329.63),  # Am
        (174.61, 220.00, 261.63),  # F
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
        freq = c[bar_i % 3] * (1.25 if bar_i % 4 == 3 else 1.0)
        env = np.exp(-lt * 7.8) * (1.0 - np.exp(-lt * 210.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 12.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_camilan", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep40", "Konten-40", SEGMENTS, synth_ep40_bgm, backend="auto", tempo=1.18)
