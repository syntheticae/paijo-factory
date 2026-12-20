from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 39 — Kios "Belanja Rupiah": Katanya Orang Desa Nggak Pakai Dolar, Eh Tempe sampai Hape Kena Efek Kurs!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_dolar",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, aku barusan baca komentar ramai di medsos! Katanya orang desa santai aja kalau dolar naik, soalnya kita jajan di kampung kan pakai rupiah, nggak pakai dolar!",
                "display": "Jo, aku barusan baca komentar ramai di medsos! Katanya orang desa santai aja kalau dolar naik, soalnya kita jajan di kampung kan pakai rupiah, nggak pakai dolar!",
                "style": "smug excited city-boy quoting viral social media comments claiming dollar rate does not affect village life",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["ramai", "dolar", "rupiah"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah, enak banget kedengarannya ya, Le! Coba kucek dulu isi kantong belanjaanmu dari kios sembako ini, kamu barusan beli apa aja buat dapur?",
                "display": "Wah, enak banget kedengarannya ya, Le! Coba kucek dulu isi kantong belanjaanmu dari kios sembako ini, kamu barusan beli apa aja buat dapur?",
                "style": "calm amused Javanese-Indonesian village guy asking to inspect Tole's grocery bag",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["kucek", "sembako", "dapur"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Biasa aja kok, Jo! Cuma beli tempe, tahu, tepung buat gorengan, mie bungkus, sama telur. Semuanya kubayar pakai uang rupiah tunai, nggak ada dolarnya sama sekali!",
                "display": "Biasa aja kok, Jo! Cuma beli tempe, tahu, tepung buat gorengan, mie bungkus, sama telur. Semuanya kubayar pakai uang rupiah tunai, nggak ada dolarnya sama sekali!",
                "style": "confident defensive city-boy insisting his daily groceries are purely paid in rupiah",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["tempe", "gorengan", "rupiah"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba buka catatan harga dapur di hapemu, Le! Tempe sama tahu itu kedelainya banyak yang impor, terigu gorengan sama mie dari gandum impor, telur ikut harga pakan, bensin ongkos kirim juga ikut naik!",
                "display": "Coba buka catatan harga dapur di hapemu, Le! Tempe sama tahu itu kedelainya banyak yang impor, terigu gorengan sama mie dari gandum impor, telur ikut harga pakan, bensin ongkos kirim juga ikut naik!",
                "style": "sharp deadpan Javanese-Indonesian roast breaking down the imported supply chain behind everyday village food",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["kedelainya", "gandum", "ongkos"],
            },
        ],
    },
    {
        "id": "phone_dolar",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, seriusan sampai tempe sama gorengan kena efeknya, Jo? Aku kira kurs dolar cuma ngaruh buat orang yang hobi jalan-jalan ke luar negeri doang!",
                "display": "Eh, seriusan sampai tempe sama gorengan kena efeknya, Jo? Aku kira kurs dolar cuma ngaruh buat orang yang hobi jalan-jalan ke luar negeri doang!",
                "style": "shocked embarrassed city-boy realizing everyday village snacks depend on import costs",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["seriusan", "efeknya", "negeri"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Apalagi hape yang lagi kamu pegang itu, Le, komponennya juga dari luar negeri! <short pause> Dompet kita memang isinya rupiah, tapi kalau dolar melonjak, isi piring di kampung ikut kerasa!",
                "display": "Apalagi hape yang lagi kamu pegang itu, Le, komponennya juga dari luar negeri! Dompet kita memang isinya rupiah, tapi kalau dolar melonjak, isi piring di kampung ikut kerasa!",
                "style": "warm hearty laugh turning into crisp witty satire about currency exchange affecting everyday plates",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["hape", "rupiah", "piring"],
            },
        ],
    },
]


def synth_ep39_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm playful morning village market acoustic groove (G-Em-C-D)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (196.00, 246.94, 293.66),  # G
        (164.81, 196.00, 246.94),  # Em
        (261.63, 329.63, 392.00),  # C
        (293.66, 369.99, 440.00),  # D
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (1.20 if bar_i % 4 == 3 else 1.0)
        env = np.exp(-lt * 7.2) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.5)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_dolar", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep39", "Konten-39", SEGMENTS, synth_ep39_bgm, backend="auto", tempo=1.18)
