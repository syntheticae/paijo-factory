from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 8 — Satir Prokrastinasi & Screen Time ("Nggak Punya Waktu, Padahal Scroll 6 Jam", Jembatan Sungai 14:45)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_sibuk",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Aduh, Jo, hidup di kota tuh capek banget ya! Gue pengen banget belajar keahlian baru sama rajin olahraga, tapi beneran nggak punya waktu sama sekali!",
                "display": "Aduh, Jo, hidup di kota tuh capek banget ya! Gue pengen banget belajar keahlian baru sama rajin olahraga, tapi beneran nggak punya waktu sama sekali!",
                "style": "dramatic exhausted Indonesian city-boy complaining about being busy",
                "leadPadMs": 110,
                "gapAfterMs": 175,
                "punch": ["capek", "nggak", "waktu"],
            },
        ],
    },
    {
        "id": "paijo_tanya",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Walah, serius amat mukamu, Le. Memangnya sehari kerja berapa belas jam sampai waktu kosong lima belas menit aja nggak ada?",
                "display": "Walah, serius amat mukamu, Le. Memangnya sehari kerja berapa belas jam sampai waktu kosong lima belas menit aja nggak ada?",
                "style": "calm amused Javanese-Indonesian village guy asking skeptical common-sense question",
                "leadPadMs": 95,
                "gapAfterMs": 175,
                "punch": ["serius", "kerja", "kosong"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya kerja sih delapan jam, Jo. Tapi pulang kerja badan udah lemes, rebahan bentar buat cari semangat, eh tau-tau udah tengah malam aja!",
                "display": "Ya kerja sih delapan jam, Jo. Tapi pulang kerja badan udah lemes, rebahan bentar buat cari semangat, eh tau-tau udah tengah malam aja!",
                "style": "casual earnest Indonesian city-boy defending his evening procrastination",
                "leadPadMs": 90,
                "gapAfterMs": 175,
                "punch": ["rebahan", "bentar", "tengah", "malam"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, rebahan bentar kok bisa langsung pindah ke tengah malam? Coba buka laporan waktu layar HP kamu dulu, Le. Jangan-jangan waktumu nggak hilang, cuma habis buat geser video pendek!",
                "display": "Bentar, rebahan bentar kok bisa langsung pindah ke tengah malam? Coba buka laporan waktu layar HP kamu dulu, Le. Jangan-jangan waktumu nggak hilang, cuma habis buat geser video pendek!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing phone addiction",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 300,
                "gapAfterMs": 165,
                "punch": ["waktu", "layar", "geser", "video"],
            },
        ],
    },
    {
        "id": "phone_screentime",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, itu kan riset tren pasar, Jo! Lagian enam jam empat puluh menit itu nggak kerasa, tau-tau lewat sendiri!",
                "display": "Eh, itu kan riset tren pasar, Jo! Lagian enam jam empat puluh menit itu nggak kerasa, tau-tau lewat sendiri!",
                "style": "flustered panicked Indonesian city-boy making hasty excuses",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 175,
                "punch": ["riset", "enam", "jam"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Riset tren kok isinya video kucing salto sampai subuh, Le! <short pause> Kita semua dikasih waktu dua puluh empat jam yang sama, bukan nggak sempat, tapi jempolnya aja yang terlalu betah!",
                "display": "Riset tren kok isinya video kucing salto sampai subuh, Le! Kita semua dikasih waktu dua puluh empat jam yang sama, bukan nggak sempat, tapi jempolnya aja yang terlalu betah!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["kucing", "salto", "sempat", "jempolnya"],
            },
        ],
    },
]


def synth_ep08_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Relaxed breezy riverbank kalimba/acoustic pluck (G-D-Em-C) + gentle river-breeze bed."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.38
    chords = [
        (196.00, 246.94, 293.66),  # G
        (146.83, 185.00, 220.00),  # D
        (164.81, 196.00, 246.94),  # Em
        (130.81, 164.81, 196.00),  # C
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
        env = np.exp(-lt * 7.4) * (1.0 - np.exp(-lt * 200.0))
        kalimba = (
            0.56 * np.sin(2 * np.pi * freq * lt)
            + 0.20 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += kalimba * env * 0.098

    rng = np.random.default_rng(808)
    raw_noise = rng.normal(0.0, 1.0, n_bgm).astype(np.float32)
    # Smooth two-pass moving average for ultra-soft low-frequency river breeze texture
    kernel = np.ones(48, dtype=np.float32) / 48.0
    breeze = np.convolve(raw_noise, kernel, mode="same") * 0.004
    bgm = np.stack([bgm_mono + breeze, bgm_mono * 0.96 + breeze * 0.85], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_screentime", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep08", "Konten-8", SEGMENTS, synth_ep08_bgm, backend="auto", tempo=1.10)
