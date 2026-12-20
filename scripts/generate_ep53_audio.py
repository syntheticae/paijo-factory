from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 53 — Resto "Bagi Rata": Pesan Es Teh, Bayar Steak Teman!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_patungan",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, barusan aku ikut makan bareng teman-teman kota di restoran bagus! Biar hemat aku sengaja cuma pesan nasi goreng biasa sama es teh tawar dua puluh delapan ribu!",
                "display": "Jo, barusan aku ikut makan bareng teman-teman kota di restoran bagus! Biar hemat aku sengaja cuma pesan nasi goreng biasa sama es teh tawar dua puluh delapan ribu!",
                "style": "earnest frugal city-boy proudly explaining he ordered only Rp 28k fried rice and iced tea",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["hemat", "biasa", "delapan"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bagus dong tahu batas dompet, Le! Tapi kok mukamu malah lemas gitu pulang dari makan enak?",
                "display": "Bagus dong tahu batas dompet, Le! Tapi kok mukamu malah lemas gitu pulang dari makan enak?",
                "style": "warm observant village friend wondering why Tole looks drained after dining out",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["dompet", "lemas", "enak"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Pas nota keluar, teman yang paling semangat pesan daging panggang, dua minuman mahal, sama minta bungkus pulang tiba-tiba teriak bagi rata aja biar nggak ribet! Aku kan nggak enakan nolak di depan orang banyak!",
                "display": "Pas nota keluar, teman yang paling semangat pesan daging panggang, dua minuman mahal, sama minta bungkus pulang tiba-tiba teriak bagi rata aja biar nggak ribet! Aku kan nggak enakan nolak di depan orang banyak!",
                "style": "flustered people-pleasing city-boy recalling how a big-spending friend yelled split evenly",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["panggang", "rata", "nolak"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho yang makan besar siapa, yang ikut nombok siapa, Le! Kamu makan dua puluh delapan ribu, disuruh transfer seratus enam puluh sembilan ribu! Itu bukan patungan biar akrab, tapi kamu baru aja jadi donatur tetap buat makan mewah temanmu!",
                "display": "Lho yang makan besar siapa, yang ikut nombok siapa, Le! Kamu makan dua puluh delapan ribu, disuruh transfer seratus enam puluh sembilan ribu! Itu bukan patungan biar akrab, tapi kamu baru aja jadi donatur tetap buat makan mewah temanmu!",
                "style": "deadpan sharp Javanese-Indonesian roast calling out forced split-bill freeloading",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["nombok", "sembilan", "donatur"],
            },
        ],
    },
    {
        "id": "phone_patungan",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Aduh beneran nombok seratus empat puluh satu ribu, Jo! Mana tadi daging panggangnya nyicip sedikit aja aku nggak kebagian, malah cuma dikasih kerupuk sisanya!",
                "display": "Aduh beneran nombok seratus empat puluh satu ribu, Jo! Mana tadi daging panggangnya nyicip sedikit aja aku nggak kebagian, malah cuma dikasih kerupuk sisanya!",
                "style": "comically devastated panicking city-boy realizing he subsidised Rp 141k for zero steak",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["nombok", "daging", "kerupuk"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Lain kali sebelum duduk langsung bilang bayar pesanan masing-masing, Le! <short pause> Teman yang beneran enak diajak makan itu yang sadar porsinya sendiri, bukan yang hobi bagi rata pas pesanannya paling mahal!",
                "display": "Lain kali sebelum duduk langsung bilang bayar pesanan masing-masing, Le! Teman yang beneran enak diajak makan itu yang sadar porsinya sendiri, bukan yang hobi bagi rata pas pesanannya paling mahal!",
                "style": "knowing warm chuckle landing relatable dinner split-bill wisdom",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["masing-masing", "sadar", "mahal"],
            },
        ],
    },
]


def synth_ep53_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Golden late-afternoon bistro folk groove (D-A-Bm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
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
        env = np.exp(-lt * 7.3) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.2)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.088

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_patungan", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep53", "Konten-53", SEGMENTS, synth_ep53_bgm, backend="auto", tempo=1.28)
