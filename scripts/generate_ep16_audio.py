from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 16 — Satir Tsundoku Beli Buku Segel ("Beli Buku Pengembangan Diri Bertumpuk Biar Terlihat Pintar, Eh Plastiknya Masih Segel!", Taman Baca 08:30)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_buku",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Lihat dong, Jo, barusan gue borong tiga buku sukses kelas dunia sekaligus! Tahun ini gue yakin pola pikir gue bakal naik level jauh lebih cepat!",
                "display": "Lihat dong, Jo, barusan gue borong tiga buku sukses kelas dunia sekaligus! Tahun ini gue yakin pola pikir gue bakal naik level jauh lebih cepat!",
                "style": "proud animated Indonesian city-boy showing off freshly bought self-help books",
                "leadPadMs": 110,
                "gapAfterMs": 120,
                "punch": ["borong", "sukses", "level"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bagus sih rajin borong buku, Le. Tapi kenapa tiga buku baru itu plastiknya masih rapat semua, terus buku yang bulan kemarin kamu beli aja belum tamat?",
                "display": "Bagus sih rajin borong buku, Le. Tapi kenapa tiga buku baru itu plastiknya masih rapat semua, terus buku yang bulan kemarin kamu beli aja belum tamat?",
                "style": "calm wry Javanese-Indonesian village guy noticing untouched shrink wrap",
                "leadPadMs": 95,
                "gapAfterMs": 120,
                "punch": ["plastik", "rapat", "tamat"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jangan salah paham, Jo! Beli buku bagus itu investasi ilmu, minimal kalau dipajang di rak, kamar langsung kelihatan pintar!",
                "display": "Jangan salah paham, Jo! Beli buku bagus itu investasi ilmu, minimal kalau dipajang di rak, kamar langsung kelihatan pintar!",
                "style": "smug intellectual-wannabe Indonesian city-boy defending buying books for shelf aesthetics",
                "leadPadMs": 85,
                "gapAfterMs": 120,
                "punch": ["investasi", "rak", "pintar"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Investasi ilmu kok cuma buat pajangan lemari, Le? Barusan kelihatan di aplikasimu, delapan belas buku dibeli tapi yang tamat masih nol bulat!",
                "display": "Investasi ilmu kok cuma buat pajangan lemari, Le? Barusan kelihatan di aplikasimu, delapan belas buku dibeli tapi yang tamat masih nol bulat!",
                "style": "sharp deadpan Javanese-Indonesian roast revealing reading tracker stats",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 140,
                "gapAfterMs": 120,
                "punch": ["pajangan", "delapan", "nol"],
            },
        ],
    },
    {
        "id": "phone_buku",
        "speaker": "none",
        "silentDurationSec": 2.00,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Waduh, lima belas masih segel plastik dan baru sampai daftar isi? Gue kan nunggu mood pas dulu, Jo!",
                "display": "Waduh, lima belas masih segel plastik dan baru sampai daftar isi? Gue kan nunggu mood pas dulu, Jo!",
                "style": "flustered embarrassed Indonesian city-boy stammering excuses about mood",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 120,
                "punch": ["segel", "daftar", "suasana"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Nunggu mood pas sampai bukunya berdebu di rak, Le! <short pause> Beli buku gampang, yang bikin pintar itu nekat baca halaman pertama sampai habis!",
                "display": "Nunggu mood pas sampai bukunya berdebu di rak, Le! Beli buku gampang, yang bikin pintar itu nekat baca halaman pertama sampai habis!",
                "style": "warm hearty laugh turning into crisp witty Indonesian comedy takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 75,
                "gapAfterMs": 240,
                "punch": ["berdebu", "pertama", "habis"],
            },
        ],
    },
]


def synth_ep16_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp morning library acoustic pluck groove (F-C-Dm-Bb)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.38
    chords = [
        (174.61, 220.00, 261.63),  # F
        (261.63, 329.63, 392.00),  # C
        (293.66, 349.23, 440.00),  # Dm
        (233.08, 293.66, 349.23),  # Bb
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
        env = np.exp(-lt * 8.0) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_buku", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep16", "Konten-16", SEGMENTS, synth_ep16_bgm, backend="auto", tempo=1.10)
