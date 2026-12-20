from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 17 — Satir Pasang 12 Alarm Bangun Subuh Lalu Snooze 19 Kali (Teras Laundry Pagi 09:15)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_alarm",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Lihat nih, Jo, mulai pagi ini gue resmi jadi tim bangun subuh! Jam beker udah gue siapkan, plus alarm di hape gue pasang dua belas kali biar langsung melek!",
                "display": "Lihat nih, Jo, mulai pagi ini gue resmi jadi tim bangun subuh! Jam beker udah gue siapkan, plus alarm di hape gue pasang dua belas kali biar langsung melek!",
                "style": "proud upbeat Indonesian city-boy bragging about new early-riser discipline",
                "leadPadMs": 110,
                "gapAfterMs": 120,
                "punch": ["subuh", "beker", "melek"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Tim bangun subuh kok jam sembilan lewat baru keluar rumah sambil ngucek mata, Le? Itu baju aja masih kusut kayak baru bangun dari mimpi panjang!",
                "display": "Tim bangun subuh kok jam sembilan lewat baru keluar rumah sambil ngucek mata, Le? Itu baju aja masih kusut kayak baru bangun dari mimpi panjang!",
                "style": "calm deadpan Javanese-Indonesian village guy pointing out messy clothes at 9am",
                "leadPadMs": 95,
                "gapAfterMs": 120,
                "punch": ["sembilan", "ngucek", "kusut"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jangan salah paham, Jo! Tadi jam empat lewat tiga puluh gue udah kebangun kok, cuma merem sebentar lima menit biar badan makin segar pas berdiri!",
                "display": "Jangan salah paham, Jo! Tadi jam empat lewat tiga puluh gue udah kebangun kok, cuma merem sebentar lima menit biar badan makin segar pas berdiri!",
                "style": "defensive city-boy making a sleek five-minute power-nap excuse",
                "leadPadMs": 85,
                "gapAfterMs": 120,
                "punch": ["empat", "merem", "segar"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Merem lima menit kok matahari udah setinggi tiang bendera, Le? Barusan kelihatan rekap alarm di layarmu, sembilan belas kali pencet tunda sampai jam sembilan lewat!",
                "display": "Merem lima menit kok matahari udah setinggi tiang bendera, Le? Barusan kelihatan rekap alarm di layarmu, sembilan belas kali pencet tunda sampai jam sembilan lewat!",
                "style": "sharp wry Javanese-Indonesian roast revealing 19 snooze taps",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 140,
                "gapAfterMs": 120,
                "punch": ["tiang", "sembilan", "tunda"],
            },
        ],
    },
    {
        "id": "phone_alarm",
        "speaker": "none",
        "silentDurationSec": 2.00,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Waduh, ketahuan dua belas alarm kalah semua sama bantal? Padahal gue udah kasih judul alarm bangun produktif biar semangat, Jo!",
                "display": "Waduh, ketahuan dua belas alarm kalah semua sama bantal? Padahal gue udah kasih judul alarm bangun produktif biar semangat, Jo!",
                "style": "panicked flustered Indonesian city-boy stammering about losing to pillow",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 120,
                "punch": ["bantal", "produktif", "semangat"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Pasang alarm dua belas kali bukan bikin rajin, Le, cuma bikin tidurmu jadi berseri! <short pause> Yang bikin bangun pagi itu langsung duduk dan berdiri, bukan adu kuat sama tombol tunda!",
                "display": "Pasang alarm dua belas kali bukan bikin rajin, Le, cuma bikin tidurmu jadi berseri! Yang bikin bangun pagi itu langsung duduk dan berdiri, bukan adu kuat sama tombol tunda!",
                "style": "warm hearty laugh turning into crisp witty Indonesian comedy takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 75,
                "gapAfterMs": 240,
                "punch": ["berseri", "berdiri", "tunda"],
            },
        ],
    },
]


def synth_ep17_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Morning bright acoustic pluck groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.37
    chords = [
        (196.00, 246.94, 293.66),  # G
        (146.83, 185.00, 220.00),  # D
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
        freq = c[bar_i % 3] * (2.0 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.2) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_alarm", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep17", "Konten-17", SEGMENTS, synth_ep17_bgm, backend="auto", tempo=1.12)
