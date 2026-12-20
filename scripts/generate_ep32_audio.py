from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 32 — Travel "Jalan Terus": Ambil Cuti 3 Hari Biar Istirahat, Pulangnya Malah Butuh Cuti Lagi!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_travel",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Aduh, Jo, badan gue remuk semua habis pulang liburan tiga hari! Pinggang encok, mata ngantuk, besok rasanya gue butuh cuti lagi!",
                "display": "Aduh, Jo, badan gue remuk semua habis pulang liburan tiga hari! Pinggang encok, mata ngantuk, besok rasanya gue butuh cuti lagi!",
                "style": "exhausted groaning city-boy returning from a 3-day vacation needing another leave to recover",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["remuk", "liburan", "cuti"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho, aneh banget, Le? Katanya ambil cuti buat istirahat biar segar, kok pulangnya malah lebih lemas dari lembur kantor?",
                "display": "Lho, aneh banget, Le? Katanya ambil cuti buat istirahat biar segar, kok pulangnya malah lebih lemas dari lembur kantor?",
                "style": "calm amused Javanese-Indonesian village guy asking why a rest vacation left Tole exhausted",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["istirahat", "segar", "lembur"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya habis gimana lagi, Jo, udah bayar tiket mahal masa cuma tidur di hotel! Jadi tiap hari kita kejar matahari terbit jam setengah lima pagi, terus keliling sembilan tempat foto sampai malam!",
                "display": "Ya habis gimana lagi, Jo, udah bayar tiket mahal masa cuma tidur di hotel! Jadi tiap hari kita kejar matahari terbit jam setengah lima pagi, terus keliling sembilan tempat foto sampai malam!",
                "style": "defensive over-scheduled city-boy justifying waking at 4:30 AM and chasing nine photo spots",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["tiket", "lima", "sembilan"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lihat jadwalmu di hape itu, Le! Subuh kena macet dua jam, jalan kaki dua puluh enam ribu langkah sehari, tidur tiga jam, itu liburan apa wajib militer?!",
                "display": "Lihat jadwalmu di hape itu, Le! Subuh kena macet dua jam, jalan kaki dua puluh enam ribu langkah sehari, tidur tiga jam, itu liburan apa wajib militer?!",
                "style": "sharp deadpan Javanese-Indonesian roast comparing Tole's vacation itinerary to boot camp",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["macet", "langkah", "militer"],
            },
        ],
    },
    {
        "id": "phone_liburan",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Beneran dua puluh enam ribu langkah sehari?! Pantesan betis gue kaku begini, berarti gue bayar mahal cuma buat pindah tempat capek dong, Jo!",
                "display": "Beneran dua puluh enam ribu langkah sehari?! Pantesan betis gue kaku begini, berarti gue bayar mahal cuma buat pindah tempat capek dong, Jo!",
                "style": "shocked breathless city-boy realizing he paid to relocate his exhaustion",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["langkah", "kaku", "capek"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Nah, sadar juga, Le! Kerja delapan jam ngeluh, giliran liburan malah lembur enam belas jam tanpa gaji! <short pause> Liburan itu buat istirahat, bukan pindah capek ke tempat wisata!",
                "display": "Nah, sadar juga, Le! Kerja delapan jam ngeluh, giliran liburan malah lembur enam belas jam tanpa gaji! Liburan itu buat istirahat, bukan pindah capek ke tempat wisata!",
                "style": "warm hearty laugh turning into crisp witty satire about over-scheduled vacations",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["sadar", "lembur", "wisata"],
            },
        ],
    },
]


def synth_ep32_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Breezy late-afternoon travel-agency comedy bounce (D-A-Bm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (293.66, 369.99, 440.00),  # D
        (220.00, 277.18, 329.63),  # A
        (246.94, 293.66, 369.99),  # Bm
        (392.00, 493.88, 587.33),  # G
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (1.25 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 8.5) * (1.0 - np.exp(-lt * 235.0))
        pluck = (
            0.52 * np.sin(2 * np.pi * freq * lt)
            + 0.23 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 14.5)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.095

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_liburan", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep32", "Konten-32", SEGMENTS, synth_ep32_bgm, backend="auto", tempo=1.19)
