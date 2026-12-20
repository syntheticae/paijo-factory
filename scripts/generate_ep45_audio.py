from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 45 — Konter "Cek Dulu": Baru Nonton Video AI 10 Detik, Sudah Mau Transfer!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_ai",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, doain aku menang besar hari ini! Barusan aku nonton video bagi-bagi bantuan tunai di medsos, tinggal klik tautan terus transfer biaya administrasi tiga ratus ribu, langsung cair lima belas juta!",
                "display": "Jo, doain aku menang besar hari ini! Barusan aku nonton video bagi-bagi bantuan tunai di medsos, tinggal klik tautan terus transfer biaya administrasi tiga ratus ribu, langsung cair lima belas juta!",
                "style": "excited gullible city-boy bragging about winning a huge cash giveaway from a 10-second social video",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["menang", "tautan", "juta"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, tunggu dulu, Le! Jangan pencet tombol kirim dulu! Memangnya ada hadiah sebesar itu yang minta duit di awal lewat video sepuluh detik di beranda?",
                "display": "Waduh, tunggu dulu, Le! Jangan pencet tombol kirim dulu! Memangnya ada hadiah sebesar itu yang minta duit di awal lewat video sepuluh detik di beranda?",
                "style": "alarmed deadpan Javanese-Indonesian village guy stopping his friend from transferring money to an online scam",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["tunggu", "duit", "beranda"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya kelihatan asli banget soalnya, Jo! Wajah sama suaranya mirip persis tokoh terkenal, ngomongnya meyakinkan banget, terus kolom komentarnya juga ramai bilang udah pada terima!",
                "display": "Ya kelihatan asli banget soalnya, Jo! Wajah sama suaranya mirip persis tokoh terkenal, ngomongnya meyakinkan banget, terus kolom komentarnya juga ramai bilang udah pada terima!",
                "style": "defensive naive city-boy insisting the AI deepfake video looked real and comments looked convincing",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["asli", "persis", "terima"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba perbesar layar videonya di hapemu, Le! Lihat jari tangannya ada enam, kedipan matanya kaku, gerak bibirnya telat sama suara, terus tulisan latar belakangnya acak-acakan! Itu video rekayasa kecerdasan buatan buat nipu, bukan bagi rezeki!",
                "display": "Coba perbesar layar videonya di hapemu, Le! Lihat jari tangannya ada enam, kedipan matanya kaku, gerak bibirnya telat sama suara, terus tulisan latar belakangnya acak-acakan! Itu video rekayasa kecerdasan buatan buat nipu, bukan bagi rezeki!",
                "style": "sharp forensic Javanese-Indonesian village roast pointing out six fingers, stiff blinking, lip-sync lag, and garbled text",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["enam", "telat", "nipu"],
            },
        ],
    },
    {
        "id": "phone_ai",
        "speaker": "none",
        "silentDurationSec": 1.80,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Astaga beneran, Jo! Jarinya nyambung semua, suaranya ternyata kaku, dan alamat tautannya aneh banget! Hampir aja duitku melayang gara-gara percaya video palsu!",
                "display": "Astaga beneran, Jo! Jarinya nyambung semua, suaranya ternyata kaku, dan alamat tautannya aneh banget! Hampir aja duitku melayang gara-gara percaya video palsu!",
                "style": "shocked panicking city-boy realizing he almost got scammed by an AI video",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["nyambung", "melayang", "palsu"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Zaman sekarang teknologi makin canggih, yang nipu juga makin kreatif, Le! <short pause> Kalau nonton video cuma modal langsung percaya tanpa ngecek, bukan dapat hadiah malah saldo sendiri yang pindah alamat!",
                "display": "Zaman sekarang teknologi makin canggih, yang nipu juga makin kreatif, Le! Kalau nonton video cuma modal langsung percaya tanpa ngecek, bukan dapat hadiah malah saldo sendiri yang pindah alamat!",
                "style": "warm hearty laugh turning into sharp memorable digital-literacy punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["kreatif", "ngecek", "saldo"],
            },
        ],
    },
]


def synth_ep45_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp bright morning digital-shop folk groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (196.00, 246.94, 293.66),  # G
        (293.66, 369.99, 440.00),  # D
        (164.81, 196.00, 246.94),  # Em
        (261.63, 329.63, 392.00),  # C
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
        env = np.exp(-lt * 7.2) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_ai", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep45", "Konten-45", SEGMENTS, synth_ep45_bgm, backend="auto", tempo=1.30)
