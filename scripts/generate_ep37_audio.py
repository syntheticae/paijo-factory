from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 37 — Laundry "Cuci Mager": Bayar Ekspres Rp 460 Ribu Sebulan, 3 Kantong Numpuk di Kursi!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_laundry",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Aduh Jo, enaknya hidup praktis zaman sekarang! Daripada buang waktu nyuci dan setrika sendiri, mending serahin semuanya ke laundry ekspres biar hemat tenaga!",
                "display": "Aduh Jo, enaknya hidup praktis zaman sekarang! Daripada buang waktu nyuci dan setrika sendiri, mending serahin semuanya ke laundry ekspres biar hemat tenaga!",
                "style": "smug proud city-boy bragging about outsourcing laundry to save time",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["praktis", "ekspres", "tenaga"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah, kedengarannya canggih banget, Le! Terus waktu yang kamu hemat itu dipakai buat kerja sampingan, atau buat rebahan lebih lama di kamar?",
                "display": "Wah, kedengarannya canggih banget, Le! Terus waktu yang kamu hemat itu dipakai buat kerja sampingan, atau buat rebahan lebih lama di kamar?",
                "style": "amused deadpan Javanese-Indonesian village guy questioning Tole's saved time",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["canggih", "hemat", "rebahan"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya buat fokus kerja lah, Jo, mana sempat kucek baju segala! Tadi juga buru-buru ambil paket kilat enam jam soalnya butuh kemeja buat makan siang!",
                "display": "Ya buat fokus kerja lah, Jo, mana sempat kucek baju segala! Tadi juga buru-buru ambil paket kilat enam jam soalnya butuh kemeja buat makan siang!",
                "style": "casual city-boy justifying express laundry as smart busy living",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["fokus", "kilat", "kemeja"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba lihat riwayat aplikasimu, Le! Bulan ini udah delapan kali ambil paket ekspres total empat ratus enam puluh ribu, tiga kantong kemarin aja belum dibongkar dari kursi, terus empat kaos kakimu hilang sebelah!",
                "display": "Coba lihat riwayat aplikasimu, Le! Bulan ini udah delapan kali ambil paket ekspres total empat ratus enam puluh ribu, tiga kantong kemarin aja belum dibongkar dari kursi, terus empat kaos kakimu hilang sebelah!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing excessive express laundry spending",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["delapan", "kursi", "sebelah"],
            },
        ],
    },
    {
        "id": "phone_laundry",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, jangan buka aib dong, Jo! Aku tuh bukan malas nyuci, cuma takut tanganku lecet kena sabun, terus repot juga melipatnya satu-satu!",
                "display": "Eh, jangan buka aib dong, Jo! Aku tuh bukan malas nyuci, cuma takut tanganku lecet kena sabun, terus repot juga melipatnya satu-satu!",
                "style": "panicked embarrassed city-boy making silly excuses about hand-washing clothes",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["aib", "lecet", "melipatnya"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Pantesan biaya cucimu sebulan hampir setengah juta, Le! Baju bersih cuma pindah dari tas laundry ke kursi kamar! <short pause> Itu bukan hemat waktu, tapi berlangganan malas versi premium!",
                "display": "Pantesan biaya cucimu sebulan hampir setengah juta, Le! Baju bersih cuma pindah dari tas laundry ke kursi kamar! Itu bukan hemat waktu, tapi berlangganan malas versi premium!",
                "style": "warm hearty laugh turning into crisp witty satire about premium laziness",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["setengah", "kursi", "premium"],
            },
        ],
    },
]


def synth_ep37_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Breezy bubbly morning pop comedy groove (G-Em-C-D)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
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
        freq = c[bar_i % 3] * (1.5 if bar_i % 3 == 2 else 1.0)
        env = np.exp(-lt * 7.2) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.5)
            + 0.15 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.088

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_laundry", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep37", "Konten-37", SEGMENTS, synth_ep37_bgm, backend="auto", tempo=1.20)
