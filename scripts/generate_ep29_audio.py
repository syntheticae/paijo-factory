from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 29 — Toko Kue "Manis Janji": Minta Harga Temen Kue Tart Rp 50rb Padahal Modal Rp 185rb
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_hargatemen",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, kesel banget gue sama temen lama yang baru buka usaha kue! Masa gue pesan kue tart minta harga temen lima puluh ribu aja dia malah nolak dingin!",
                "display": "Jo, kesel banget gue sama temen lama yang baru buka usaha kue! Masa gue pesan kue tart minta harga temen lima puluh ribu aja dia malah nolak dingin!",
                "style": "indignant entitled city-boy complaining his old friend refused a 50k friend discount on custom cake",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["kesel", "harga", "dingin"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, Le, kamu pesen kue apa memangnya sampai nawar lima puluh ribu? Memang harga aslinya berapa di daftar menunya?",
                "display": "Bentar, Le, kamu pesen kue apa memangnya sampai nawar lima puluh ribu? Memang harga aslinya berapa di daftar menunya?",
                "style": "calm skeptical Javanese-Indonesian village guy asking what the original menu price actually is",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["pesen", "aslinya", "menunya"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Harga aslinya dua ratus lima puluh ribu sih, Jo, plus minta hias khusus buat besok pagi. Tapi kan kita temen lama, masa hitung-hitungan!",
                "display": "Harga aslinya dua ratus lima puluh ribu sih, Jo, plus minta hias khusus buat besok pagi. Tapi kan kita temen lama, masa hitung-hitungan!",
                "style": "sheepish casual city-boy trying to justify extreme lowball using old friendship",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["aslinya", "khusus", "hitungan"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lha kebalik logikamu, Le! Lihat balasan chat di HP-mu! Belanja di mal milik orang asing kamu bayar penuh tanpa nawar, giliran temen sendiri lagi cari nafkah malah kamu tekan sampai modal bahan aja nggak ketutup!",
                "display": "Lha kebalik logikamu, Le! Lihat balasan chat di HP-mu! Belanja di mal milik orang asing kamu bayar penuh tanpa nawar, giliran temen sendiri lagi cari nafkah malah kamu tekan sampai modal bahan aja nggak ketutup!",
                "style": "sharp deadpan Javanese-Indonesian roast contrasting full mall payment vs squeezing a friend's business",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["kebalik", "nafkah", "modal"],
            },
        ],
    },
    {
        "id": "phone_hargatemen",
        "speaker": "none",
        "silentDurationSec": 1.90,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Astaga, modal bahannya aja seratus delapan puluh lima ribu?! Berarti gue bukan dukung usaha temen dong, Jo, malah bikin rugi!",
                "display": "Astaga, modal bahannya aja seratus delapan puluh lima ribu?! Berarti gue bukan dukung usaha temen dong, Jo, malah bikin rugi!",
                "style": "shocked guilty city-boy realizing his offer did not even cover ingredient cost",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["Astaga", "modal", "rugi"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Nah, sadar juga akhirnya! Temen sejati itu dukung usaha temennya dengan bayar penuh plus bantu promosi! <short pause> Kalau mau cari diskon berkedok kenalan, siap-siap chat-mu cuma dibaca doang!",
                "display": "Nah, sadar juga akhirnya! Temen sejati itu dukung usaha temennya dengan bayar penuh plus bantu promosi! Kalau mau cari diskon berkedok kenalan, siap-siap chat-mu cuma dibaca doang!",
                "style": "warm hearty laugh turning into crisp witty friendship-business takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["sejati", "penuh", "dibaca"],
            },
        ],
    },
]


def synth_ep29_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm jaunty morning bakery comedy pluck (D-A-Bm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.39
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
        freq = c[bar_i % 3] * (1.25 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 7.8) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.20 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 13.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.098

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_hargatemen", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep29", "Konten-29", SEGMENTS, synth_ep29_bgm, backend="auto", tempo=1.15)
