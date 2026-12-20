from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 59 — Matcha "Kalcer" Kota Rp 98 Ribu (Es Batu 70%) vs Teh Poci Kampung Rp 3 Ribu!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_matcha",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lagi ramai banget di kota! Orang rela antre demi segelas matcha hijau sembilan puluh delapan ribu, katanya biar kelihatan sehat dan kalcer!",
                "display": "Jo, lagi ramai banget di kota! Orang rela antre demi segelas matcha hijau sembilan puluh delapan ribu, katanya biar kelihatan sehat dan kalcer!",
                "style": "hyped city-boy amazed at urban queues for Rp 98k matcha lattes",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["antre", "matcha", "delapan"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho, itu kan sama-sama daun teh, Le? Di kampung daun teh segar diseduh poci tanah cuma tiga ribu, kok di kota bisa naik tiga puluh kali lipat?",
                "display": "Lho, itu kan sama-sama daun teh, Le? Di kampung daun teh segar diseduh poci tanah cuma tiga ribu, kok di kota bisa naik tiga puluh kali lipat?",
                "style": "calm puzzled Javanese-Indonesian village friend sipping warm clay-pot tea",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["daun", "tiga", "lipat"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Beda kelas dong, Jo! Bubuk matcha seremonial enam puluh delapan ribu, ganti susu oat delapan belas ribu, tambah krim atas dua belas ribu!",
                "display": "Beda kelas dong, Jo! Bubuk matcha seremonial enam puluh delapan ribu, ganti susu oat delapan belas ribu, tambah krim atas dua belas ribu!",
                "style": "defensive enthusiastic city-boy listing trendy cafe add-on fees",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["seremonial", "oat", "krim"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Susu oat sama krimnya memang tebal, Le, tapi tujuh puluh persen isinya es batu! Tiga sedot udah habis, sisanya tinggal foto gelas hijau buat pamer!",
                "display": "Susu oat sama krimnya memang tebal, Le, tapi tujuh puluh persen isinya es batu! Tiga sedot udah habis, sisanya tinggal foto gelas hijau buat pamer!",
                "style": "deadpan sharp Javanese-Indonesian satire exposing the 70 percent ice cube reality",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["batu", "habis", "pamer"],
            },
        ],
    },
    {
        "id": "phone_matcha",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh beneran, Jo! Sebulan aku jajan sepuluh gelas udah hampir sejuta, padahal habis diminum rasanya masih kayak rumput dikasih gula!",
                "display": "Waduh beneran, Jo! Sebulan aku jajan sepuluh gelas udah hampir sejuta, padahal habis diminum rasanya masih kayak rumput dikasih gula!",
                "style": "comically shocked city-boy realizing he spent almost a million rupiah on grassy sweet milk",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["sejuta", "rumput", "gula"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya jangan ketipu kemasan asing, Le! <short pause> Yang bikin mahal bukan daun tehnya, tapi gengsi fotonya, padahal teh poci kampung tiga ribu udah hangat, wangi, dan dompet tetap aman!",
                "display": "Makanya jangan ketipu kemasan asing, Le! Yang bikin mahal bukan daun tehnya, tapi gengsi fotonya, padahal teh poci kampung tiga ribu udah hangat, wangi, dan dompet tetap aman!",
                "style": "warm knowing chuckle delivering a crisp memorable village-vs-city punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["asing", "gengsi", "aman"],
            },
        ],
    },
]


def synth_ep59_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm golden-afternoon village acoustic & gentle gamelan-inspired pluck groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.37
    chords = [
        (196.00, 246.94, 293.66),  # G
        (146.83, 185.00, 220.00),  # D
        (164.81, 196.00, 246.94),  # Em
        (130.81, 164.81, 196.00),  # C
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        note_freq = c[bar_i % 3] * (1.0 if bar_i % 2 == 0 else 1.5)
        pluck_env = np.exp(-lt * 6.2) * (1.0 - np.exp(-lt * 190.0))
        chime_env = np.exp(-lt * 8.5) * (1.0 - np.exp(-lt * 290.0))
        pluck = (
            0.52 * np.sin(2 * np.pi * note_freq * lt)
            + 0.16 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 10.5)
            + 0.18 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        ) * pluck_env
        chime = (
            0.30 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 2.0) * lt)
            + 0.10 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 4.0) * lt) * np.exp(-lt * 18.0)
        ) * chime_env
        accent = 0.082 if bar_i % 4 == 0 else 0.064
        bgm_mono[s_idx:e_idx] += (pluck + chime * (0.58 if bar_i % 2 == 1 else 0.28)) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.94], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_matcha", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep59", "Konten-59", SEGMENTS, synth_ep59_bgm, backend="auto", tempo=1.24)
