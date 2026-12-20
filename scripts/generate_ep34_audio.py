from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 34 — Kafe "Kerja Santai": Beli 1 Es Kopi Rp 45 Ribu, Duduk 7 Jam Cuma Ketik Judul "BAB 1"!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_wfc",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Aduh Jo, akhirnya kelar juga kerja dari kafe hari ini! Enak banget suasana kerja produktif begini, otak rasanya langsung encer!",
                "display": "Aduh Jo, akhirnya kelar juga kerja dari kafe hari ini! Enak banget suasana kerja produktif begini, otak rasanya langsung encer!",
                "style": "smug proud city-boy bragging about a productive work-from-cafe day",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["kafe", "produktif", "encer"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah, keren banget kamu, Le! Dari jam sembilan pagi sampai sore nongkrong bawa laptop di dalam, pasti laporanmu udah beres berlembar-lembar ya?",
                "display": "Wah, keren banget kamu, Le! Dari jam sembilan pagi sampai sore nongkrong bawa laptop di dalam, pasti laporanmu udah beres berlembar-lembar ya?",
                "style": "calm amused Javanese-Indonesian village guy asking how much work got done",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["keren", "laptop", "beres"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya lumayan lah, Jo, yang penting suasananya dapet dulu. Tadi juga udah sempat unggah foto meja keren biar kelihatan sibuk profesional!",
                "display": "Ya lumayan lah, Jo, yang penting suasananya dapet dulu. Tadi juga udah sempat unggah foto meja keren biar kelihatan sibuk profesional!",
                "style": "casual city-boy prioritizing aesthetic desk photos over actual output",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["suasananya", "foto", "profesional"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba lihat catatan hapemu, Le! Pesan cuma satu es kopi empat puluh lima ribu, duduk tujuh jam sampai esnya tinggal air, foto dua puluh delapan kali, dokumenmu baru ketik judul doang!",
                "display": "Coba lihat catatan hapemu, Le! Pesan cuma satu es kopi empat puluh lima ribu, duduk tujuh jam sampai esnya tinggal air, foto dua puluh delapan kali, dokumenmu baru ketik judul doang!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing fake WFC productivity",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["tujuh", "delapan", "judul"],
            },
        ],
    },
    {
        "id": "phone_wfc",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, jangan keras-keras dong, Jo, nanti kasirnya dengar! Ya habisnya tadi di dalam dingin banget, terus sinyal gratisnya kenceng buat nonton video!",
                "display": "Eh, jangan keras-keras dong, Jo, nanti kasirnya dengar! Ya habisnya tadi di dalam dingin banget, terus sinyal gratisnya kenceng buat nonton video!",
                "style": "panicked embarrassed city-boy whispering so the cafe cashier won't hear",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["kasirnya", "dingin", "nonton"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Keren banget sih gayamu, Le! Modal satu gelas kopi numpang pendingin ruangan tujuh jam, tapi kerjaannya nggak nambah sebaris pun! <short pause> Itu bukan kerja dari kafe, tapi wisata colokan!",
                "display": "Keren banget sih gayamu, Le! Modal satu gelas kopi numpang pendingin ruangan tujuh jam, tapi kerjaannya nggak nambah sebaris pun! Itu bukan kerja dari kafe, tapi wisata colokan!",
                "style": "warm hearty laugh turning into crisp witty satire about WFC socket tourists",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["numpang", "sebaris", "colokan"],
            },
        ],
    },
]


def synth_ep34_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm cozy cafe lo-fi jazz comedy groove (Cmaj-Am-Dm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.37
    chords = [
        (261.63, 329.63, 392.00),  # C
        (220.00, 261.63, 329.63),  # Am
        (293.66, 349.23, 440.00),  # Dm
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
        freq = c[bar_i % 3] * (1.25 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 6.8) * (1.0 - np.exp(-lt * 190.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.20 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.092

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_wfc", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep34", "Konten-34", SEGMENTS, synth_ep34_bgm, backend="auto", tempo=1.18)
