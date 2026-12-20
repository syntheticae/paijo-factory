from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 44 — Pos "Jaga Hutan": Badak Jawa Ujung Kulon Mau Dipindah, Padahal Yang Harus Dijaga Hutannya!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_badak",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, kamu udah baca berita ramai di medsos belum? Katanya Badak Jawa yang di Ujung Kulon sempat diwacanakan mau dipindahin ke tempat lain biar lebih aman!",
                "display": "Jo, kamu udah baca berita ramai di medsos belum? Katanya Badak Jawa yang di Ujung Kulon sempat diwacanakan mau dipindahin ke tempat lain biar lebih aman!",
                "style": "curious gossipy city-boy sharing viral social media news about relocating Ujung Kulon Javan rhinos",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["ramai", "Badak", "dipindahin"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, dengar kabar itu aku langsung garuk kepala, Le! Memangnya Badak Jawa itu kayak kucing peliharaan yang gampang dimasukin keranjang terus diajak pindah kosan?",
                "display": "Waduh, dengar kabar itu aku langsung garuk kepala, Le! Memangnya Badak Jawa itu kayak kucing peliharaan yang gampang dimasukin keranjang terus diajak pindah kosan?",
                "style": "bemused ironic Javanese-Indonesian village guy joking about treating wild Javan rhinos like house cats",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["kucing", "keranjang", "kosan"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya mungkin niatnya baik biar nggak ngumpul di satu tempat doang, Jo! Katanya kan buat jaga-jaga kalau ada bencana alam, jadi sekalian cari rumah baru buat badaknya!",
                "display": "Ya mungkin niatnya baik biar nggak ngumpul di satu tempat doang, Jo! Katanya kan buat jaga-jaga kalau ada bencana alam, jadi sekalian cari rumah baru buat badaknya!",
                "style": "earnest city-boy repeating the disaster-mitigation second-habitat argument",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["ngumpul", "bencana", "rumah"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba baca catatan para ahli konservasi di hapemu, Le! Badak Jawa itu ratusan tahun cocok sama hutan Ujung Kulon, dulu letusan Krakatau aja lolos! Satwa langka itu gampang stres kalau dipindah jauh, padahal ancaman paling nyata sekarang justru perburuan liar!",
                "display": "Coba baca catatan para ahli konservasi di hapemu, Le! Badak Jawa itu ratusan tahun cocok sama hutan Ujung Kulon, dulu letusan Krakatau aja lolos! Satwa langka itu gampang stres kalau dipindah jauh, padahal ancaman paling nyata sekarang justru perburuan liar!",
                "style": "sharp deadpan Javanese-Indonesian edutainment roast citing conservation facts on habitat stress and poaching",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["Ujung", "stres", "perburuan"],
            },
        ],
    },
    {
        "id": "phone_badak",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Oh iya ya, Jo! Baru dipindah dekat aja risikonya udah tinggi banget buat keselamatan satwanya, apalagi dibawa jauh ke luar daerah tanpa jaminan cocok!",
                "display": "Oh iya ya, Jo! Baru dipindah dekat aja risikonya udah tinggi banget buat keselamatan satwanya, apalagi dibawa jauh ke luar daerah tanpa jaminan cocok!",
                "style": "shocked enlightened city-boy realizing high translocation stress and survival risk",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["risikonya", "keselamatan", "cocok"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Ibarat rumah sering kemalingan, bukannya gembok pintu sama perkuat ronda, eh penghuninya malah disuruh pindah alamat, Le! <short pause> Harusnya hutannya yang dijaga mati-matian, bukan badaknya yang disuruh ngontrak di tempat lain!",
                "display": "Ibarat rumah sering kemalingan, bukannya gembok pintu sama perkuat ronda, eh penghuninya malah disuruh pindah alamat, Le! Harusnya hutannya yang dijaga mati-matian, bukan badaknya yang disuruh ngontrak di tempat lain!",
                "style": "warm hearty laugh turning into sharp memorable folk-logic satire about protecting Ujung Kulon",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["ronda", "hutannya", "ngontrak"],
            },
        ],
    },
]


def synth_ep44_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm shaded late-afternoon forest folk acoustic groove (D-A-Bm-G)."""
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
        freq = c[bar_i % 3] * (0.75 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 7.0) * (1.0 - np.exp(-lt * 195.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_badak", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep44", "Konten-44", SEGMENTS, synth_ep44_bgm, backend="auto", tempo=1.28)
