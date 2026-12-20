from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 41 — Cuci Mobil "Kinclong Gang": Cicilan Lancar, Garasi Nggak Punya, Parkir Nutup Jalan!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_parkir",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, kenalan sekotaku keren banget! Baru aja ambil mobil baru cicilan lima tahun biar kelihatan sukses, aku sampai ikut dibeliin perlengkapan cuci biar mobilnya makin kinclong!",
                "display": "Jo, kenalan sekotaku keren banget! Baru aja ambil mobil baru cicilan lima tahun biar kelihatan sukses, aku sampai ikut dibeliin perlengkapan cuci biar mobilnya makin kinclong!",
                "style": "excited admiring city-boy bragging about his acquaintance's shiny new financed car",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["mobil", "sukses", "kinclong"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih, ikut senang dengar kabar suksesnya, Le! Tapi rumahnya yang di gang sempit kemarin itu bukannya belum ada garasinya ya, terus mobilnya ditaruh di mana?",
                "display": "Wih, ikut senang dengar kabar suksesnya, Le! Tapi rumahnya yang di gang sempit kemarin itu bukannya belum ada garasinya ya, terus mobilnya ditaruh di mana?",
                "style": "calm observant Javanese-Indonesian village guy asking where the car is parked in a narrow alley",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["sempit", "garasinya", "ditaruh"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya ditaruh di depan rumah pinggir jalan gang lah, Jo! Kata dia yang penting punya mobil dulu biar dipandang mapan, urusan bikin garasi nanti bisa dipikir belakangan!",
                "display": "Ya ditaruh di depan rumah pinggir jalan gang lah, Jo! Kata dia yang penting punya mobil dulu biar dipandang mapan, urusan bikin garasi nanti bisa dipikir belakangan!",
                "style": "casual defensive city-boy repeating the neighbor's backwards priority",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["pinggir", "mapan", "belakangan"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba baca rame di grup warga di hapemu, Le! Tiap pagi motor tetangga susah lewat, gerobak sayur nyangkut, cicilan mobilnya mepet lima jutaan sebulan, eh tiap hari ribut rebutan badan jalan umum!",
                "display": "Coba baca rame di grup warga di hapemu, Le! Tiap pagi motor tetangga susah lewat, gerobak sayur nyangkut, cicilan mobilnya mepet lima jutaan sebulan, eh tiap hari ribut rebutan badan jalan umum!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing neighborhood alley parking chaos",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["susah", "nyangkut", "jalan"],
            },
        ],
    },
    {
        "id": "phone_parkir",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh, pantesan tadi pas aku mau pulang, spion mobilnya sampai dilipat habis terus ditempelin kertas peringatan sama warga gang!",
                "display": "Waduh, pantesan tadi pas aku mau pulang, spion mobilnya sampai dilipat habis terus ditempelin kertas peringatan sama warga gang!",
                "style": "shocked awkward city-boy realizing why the car mirrors were folded with warning notes",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["spion", "dilipat", "peringatan"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Kebalik logikanya kalau begitu, Le! Rumah belum siap garasi, jalan umum malah diklaim jadi halaman sendiri! <short pause> Jangan sampai cicilan mobil jalan terus, tapi hubungan sama tetangga malah mogok!",
                "display": "Kebalik logikanya kalau begitu, Le! Rumah belum siap garasi, jalan umum malah diklaim jadi halaman sendiri! Jangan sampai cicilan mobil jalan terus, tapi hubungan sama tetangga malah mogok!",
                "style": "warm hearty laugh turning into crisp witty satire about buying a car without a garage",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["garasi", "halaman", "mogok"],
            },
        ],
    },
]


def synth_ep41_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp late-afternoon street comedy acoustic groove (A-F#m-D-E)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
    chords = [
        (220.00, 277.18, 329.63),  # A
        (185.00, 220.00, 277.18),  # F#m
        (293.66, 369.99, 440.00),  # D
        (329.63, 415.30, 493.88),  # E
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (0.75 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 7.0) * (1.0 - np.exp(-lt * 195.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_parkir", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep41", "Konten-41", SEGMENTS, synth_ep41_bgm, backend="auto", tempo=1.22)
