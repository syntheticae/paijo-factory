from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 27 — Fotokopi "Mepet Deadline": Nunda Tugas Dua Minggu, Ngebut Jam 2 Pagi Kena Rp 95 Ribu
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_fotokopi",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, parah banget sih dosen sama atasan zaman sekarang! Masa ngasih tenggat mepet banget, sampai gue harus ngebut semalaman dan bayar print kilat pagi-pagi buta begini!",
                "display": "Jo, parah banget sih dosen sama atasan zaman sekarang! Masa ngasih tenggat mepet banget, sampai gue harus ngebut semalaman dan bayar print kilat pagi-pagi buta begini!",
                "style": "stressed hurried city-boy complaining about tight deadlines while rushing at morning print shop",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["parah", "mepet", "kilat"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, kasihan amat kamu, Le! Emang tugasnya baru dikasih tadi malam, sampai kamu lari-lari ke fotokopi kayak dikejar utang gitu?",
                "display": "Waduh, kasihan amat kamu, Le! Emang tugasnya baru dikasih tadi malam, sampai kamu lari-lari ke fotokopi kayak dikejar utang gitu?",
                "style": "calm teasing Javanese-Indonesian village guy asking when the assignment was actually given",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["kasihan", "malam", "utang"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya enggak tadi malam juga sih, Jo, dikasihnya dua minggu lalu. Cuma kemarin-kemarin kan belum dapet suasana, baru dapet ilham jam dua pagi!",
                "display": "Ya enggak tadi malam juga sih, Jo, dikasihnya dua minggu lalu. Cuma kemarin-kemarin kan belum dapet suasana, baru dapet ilham jam dua pagi!",
                "style": "sheepish procrastinating city-boy defending two-week delay by waiting for midnight inspiration",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["minggu", "suasana", "ilham"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lha itu dia penyakitnya, Le! Lihat kalender di layarmu! Tiga belas hari santai bilang masih lama, giliran kurang enam jam baru panik ngebut sampai print kebalik habis sembilan puluh lima ribu!",
                "display": "Lha itu dia penyakitnya, Le! Lihat kalender di layarmu! Tiga belas hari santai bilang masih lama, giliran kurang enam jam baru panik ngebut sampai print kebalik habis sembilan puluh lima ribu!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing 13 days of chilling ending in costly panic",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["kalender", "panik", "lima"],
            },
        ],
    },
    {
        "id": "phone_deadline",
        "speaker": "none",
        "silentDurationSec": 1.90,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Astaga, sembilan puluh lima ribu cuma buat print sama revisi jilid?! Berarti gue bayar denda nunda-nunda dong, Jo!",
                "display": "Astaga, sembilan puluh lima ribu cuma buat print sama revisi jilid?! Berarti gue bayar denda nunda-nunda dong, Jo!",
                "style": "shocked breathless city-boy realizing he paid a procrastination fine",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["Astaga", "revisi", "denda"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Bener banget, Le! Kerja dicicil dari awal itu capeknya ringan, kalau ditunda sampai mepet capeknya lunas plus bunga panik! <short pause> Bukan tenggatnya yang kejam, tapi kebiasaan nanti aja yang nagih!",
                "display": "Bener banget, Le! Kerja dicicil dari awal itu capeknya ringan, kalau ditunda sampai mepet capeknya lunas plus bunga panik! Bukan tenggatnya yang kejam, tapi kebiasaan nanti aja yang nagih!",
                "style": "warm hearty laugh turning into crisp witty anti-procrastination takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["dicicil", "panik", "nagih"],
            },
        ],
    },
]


def synth_ep27_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Brisk morning print-shop comedy bounce (F-C-Dm-Bb)."""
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
        freq = c[bar_i % 3] * (1.25 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.6) * (1.0 - np.exp(-lt * 240.0))
        pluck = (
            0.52 * np.sin(2 * np.pi * freq * lt)
            + 0.24 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.095

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_deadline", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep27", "Konten-27", SEGMENTS, synth_ep27_bgm, backend="auto", tempo=1.15)
