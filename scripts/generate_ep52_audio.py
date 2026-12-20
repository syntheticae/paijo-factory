from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 52 — Loker "Serba Bisa": Syarat Dewa, Gaji Kekeluargaan!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_loker",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, doain aku ya! Pagi ini aku baru cetak dua puluh lembar lamaran buat daftar posisi staf serba bisa di kota, posternya kelihatan keren dan butuh cepat!",
                "display": "Jo, doain aku ya! Pagi ini aku baru cetak dua puluh lembar lamaran buat daftar posisi staf serba bisa di kota, posternya kelihatan keren dan butuh cepat!",
                "style": "hopeful eager city-boy excited to apply for an urgent multi-skill job ad",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["lamaran", "serba", "cepat"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Mantap dong, Le! Tapi coba baca dulu bagian syarat sama rincian kerjanya dari atas sampai bawah, jangan langsung tergiur tulisan butuh cepat!",
                "display": "Mantap dong, Le! Tapi coba baca dulu bagian syarat sama rincian kerjanya dari atas sampai bawah, jangan langsung tergiur tulisan butuh cepat!",
                "style": "cautious practical Javanese-Indonesian friend urging to read the fine print",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["syarat", "rincian", "cepat"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Keren kok, Jo! Katanya sekalian melatih kemampuan, jadi satu staf boleh pegang admin, desain, edit video, pembukuan, sampai bantu angkat galon kalau lagi rame!",
                "display": "Keren kok, Jo! Katanya sekalian melatih kemampuan, jadi satu staf boleh pegang admin, desain, edit video, pembukuan, sampai bantu angkat galon kalau lagi rame!",
                "style": "naive positive city-boy defending six stacked job roles as a learning opportunity",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["kemampuan", "video", "galon"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Sebentar, Le! Ini syaratnya maksimal umur dua puluh tiga tahun, lulusan kuliah, tapi wajib pengalaman kerja lima tahun! Berarti kamu disuruh kerja kantoran sejak kelas dua SMA? Terus pas bagian gaji nggak ditulis angkanya, cuma ditulis kompetitif sama rasa kekeluargaan!",
                "display": "Sebentar, Le! Ini syaratnya maksimal umur dua puluh tiga tahun, lulusan kuliah, tapi wajib pengalaman kerja lima tahun! Berarti kamu disuruh kerja kantoran sejak kelas dua SMA? Terus pas bagian gaji nggak ditulis angkanya, cuma ditulis kompetitif sama rasa kekeluargaan!",
                "style": "incredulous sharp village roast dissecting impossible age vs experience job requirements",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["lima", "SMA", "kekeluargaan"],
            },
        ],
    },
    {
        "id": "phone_loker",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh iya juga ya, Jo! Kalau satu orang ngerjain kerjaan enam bagian terus gajinya cuma modal rasa kekeluargaan, akhir bulan bayar kosan masa pakai salam hangat?",
                "display": "Waduh iya juga ya, Jo! Kalau satu orang ngerjain kerjaan enam bagian terus gajinya cuma modal rasa kekeluargaan, akhir bulan bayar kosan masa pakai salam hangat?",
                "style": "shocked panicking jobseeker realizing family vibes cannot pay monthly rent",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["enam", "kekeluargaan", "hangat"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya jangan gampang silau sama istilah serba bisa, Le! <short pause> Kalau kerjaan dihitung kayak satu divisi penuh tapi bayarannya cuma rasa keluarga, itu bukan lowongan kerja, tapi cari relawan berseragam!",
                "display": "Makanya jangan gampang silau sama istilah serba bisa, Le! Kalau kerjaan dihitung kayak satu divisi penuh tapi bayarannya cuma rasa keluarga, itu bukan lowongan kerja, tapi cari relawan berseragam!",
                "style": "hearty amused laugh landing a sharp satire punchline about exploited multitasking",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["divisi", "keluarga", "relawan"],
            },
        ],
    },
]


def synth_ep52_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Bright midday job-fair plucked groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.33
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
        env = np.exp(-lt * 7.1) * (1.0 - np.exp(-lt * 205.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.088

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_loker", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep52", "Konten-52", SEGMENTS, synth_ep52_bgm, backend="auto", tempo=1.33)
