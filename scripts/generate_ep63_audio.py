from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 63 (v5.0 Living Kampung Cinema Pilot) — Kredit Motor Panen Kampung vs Mobil Cicilan Mudik Kota
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_gengsi_roda",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, heran deh sama warga sini! Habis panen padi sekali langsung buru-buru kredit motor baru, cuma biar gagah diparkir di depan teras!",
                "display": "Jo, heran deh sama warga sini! Habis panen padi sekali langsung buru-buru kredit motor baru, cuma biar gagah diparkir di depan teras!",
                "style": "amused slightly judgmental city-boy commenting on villagers rushing to buy motorbikes right after harvest",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["panen", "kredit", "motor"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Walah, itu penyakit lama kampung, Le! Panennya baru seminggu, cicilannya tiga tahun satu koma tiga juta sebulan, yang penting tetangga melirik!",
                "display": "Walah, itu penyakit lama kampung, Le! Panennya baru seminggu, cicilannya tiga tahun satu koma tiga juta sebulan, yang penting tetangga melirik!",
                "style": "deadpan self-aware Javanese-Indonesian village friend casually roasting his own village habit",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["penyakit", "cicilannya", "melirik"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Untung di kota orangnya lebih realistis, Jo! Kalau beli kendaraan tuh dihitung matang, bukan ikut-ikutan gengsi musiman kayak gini!",
                "display": "Untung di kota orangnya lebih realistis, Jo! Kalau beli kendaraan tuh dihitung matang, bukan ikut-ikutan gengsi musiman kayak gini!",
                "style": "smug know-it-all city-boy claiming urban buyers are rational and never buy for status",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["realistis", "matang", "gengsi"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Oh iya? Terus mobil kinclong yang kamu bawa pulang kampung barusan itu lunas, apa masih kenalan sama tagihan lima koma delapan juta tiap bulan selama lima tahun?",
                "display": "Oh iya? Terus mobil kinclong yang kamu bawa pulang kampung barusan itu lunas, apa masih kenalan sama tagihan lima koma delapan juta tiap bulan selama lima tahun?",
                "style": "razor-sharp deadpan side-eye reversal exposing Tole's own 5-year car loan",
                "edgeRate": "-5%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 60,
                "punch": ["lunas", "tagihan", "delapan"],
            },
        ],
    },
    {
        "id": "phone_gengsi_roda",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, itu kan biar kelihatan sukses pas kumpul keluarga, Jo! Walau tiap tanggal tua aku makan mi rebus sambil ngelap bodi mobil!",
                "display": "Eh, itu kan biar kelihatan sukses pas kumpul keluarga, Jo! Walau tiap tanggal tua aku makan mi rebus sambil ngelap bodi mobil!",
                "style": "flustered embarrassed city-boy caught red-handed eating instant noodles to pay for his shiny car",
                "edgeRate": "+12%",
                "edgePitch": "+14Hz",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["sukses", "rebus", "mobil"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Nah, ketemu juga kembarannya! <short pause> Kampung nyicil motor biar dilihat tetangga gang, kota nyicil mobil biar dilihat keluarga pas pulang! Beda jumlah roda doang, sama-sama nyicil demi gengsi!",
                "display": "Nah, ketemu juga kembarannya! Kampung nyicil motor biar dilihat tetangga gang, kota nyicil mobil biar dilihat keluarga pas pulang! Beda jumlah roda doang, sama-sama nyicil demi gengsi!",
                "style": "hearty warm Indonesian village laugh delivering the Episode 1 style universal mirror punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 120,
                "punch": ["kembarannya", "roda", "gengsi"],
            },
        ],
    },
]


def synth_ep63_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Sunny Midday countryside acoustic guitar & light bamboo percussion groove (G-D-Em-C)."""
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
        note_freq = c[bar_i % 3] * (1.0 if bar_i % 2 == 0 else 1.5)
        pluck_env = np.exp(-lt * 6.0) * (1.0 - np.exp(-lt * 200.0))
        bamboo_env = np.exp(-lt * 13.0) * (1.0 - np.exp(-lt * 360.0))
        pluck = (
            0.52 * np.sin(2 * np.pi * note_freq * lt)
            + 0.14 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 10.5)
            + 0.20 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        ) * pluck_env
        bamboo = (
            0.28 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 2.0) * lt)
            + 0.08 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 4.0) * lt) * np.exp(-lt * 22.0)
        ) * bamboo_env
        accent = 0.075 if bar_i % 4 == 0 else 0.055
        bgm_mono[s_idx:e_idx] += (pluck + bamboo * (0.55 if bar_i % 2 == 1 else 0.26)) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.94], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_gengsi_roda", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep63", "Konten-63", SEGMENTS, synth_ep63_bgm, backend="auto", tempo=1.16)
