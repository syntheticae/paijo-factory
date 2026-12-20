from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 51 — Kelas "Cuan Kilat": Mentornya Kaya, Peserta Nyicil!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_kelas",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, akhirnya aku resmi daftar kelas rahasia cuan kilat dua koma sembilan juta! Mentornya keren banget, tiap iklan pegang kunci mobil mewah sambil pamer grafik naik terus!",
                "display": "Jo, akhirnya aku resmi daftar kelas rahasia cuan kilat dua koma sembilan juta! Mentornya keren banget, tiap iklan pegang kunci mobil mewah sambil pamer grafik naik terus!",
                "style": "overexcited gullible city-boy bragging about joining a 2.9 million instant-wealth class",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["kilat", "sembilan", "mewah"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih mahal amat, Le! Emang di dalam kelasnya diajarin ilmu bisnis apa sampai berani janji cepat kaya?",
                "display": "Wih mahal amat, Le! Emang di dalam kelasnya diajarin ilmu bisnis apa sampai berani janji cepat kaya?",
                "style": "skeptical calm Javanese-Indonesian village friend asking what real business skill is taught",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["mahal", "ilmu", "kaya"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ada dua belas video eksklusif, Jo! Baru nonton empat video sih, isinya disuruh bangun pagi, ubah pola pikir, sama jangan gampang menyerah!",
                "display": "Ada dua belas video eksklusif, Jo! Baru nonton empat video sih, isinya disuruh bangun pagi, ubah pola pikir, sama jangan gampang menyerah!",
                "style": "proud yet slightly sheepish city-boy reciting generic motivational platitudes",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["eksklusif", "pagi", "menyerah"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lah kalau cuma itu mah nasihat bapakmu di rumah gratis, Le! Pikir pakai akal sehat deh, kalau rahasia cepat kayanya semudah itu, ngapain dia capek-capek jualan kelas ke seribu lima ratus orang? Justru yang langsung kaya mendadak ya si mentor dari uang pendaftaranmu!",
                "display": "Lah kalau cuma itu mah nasihat bapakmu di rumah gratis, Le! Pikir pakai akal sehat deh, kalau rahasia cepat kayanya semudah itu, ngapain dia capek-capek jualan kelas ke seribu lima ratus orang? Justru yang langsung kaya mendadak ya si mentor dari uang pendaftaranmu!",
                "style": "sharp reality-check Javanese-Indonesian village roast exposing paid get-rich-quick gurus",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["gratis", "jualan", "mentor"],
            },
        ],
    },
    {
        "id": "phone_kelas",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh tunggu dulu, Jo! Terus yang di grup kelas barusan nawarin paket lanjutan tujuh setengah juta biar ilmunya kebuka penuh itu maksudnya apa?",
                "display": "Eh tunggu dulu, Jo! Terus yang di grup kelas barusan nawarin paket lanjutan tujuh setengah juta biar ilmunya kebuka penuh itu maksudnya apa?",
                "style": "panicking realizations city-boy shocked by a 7.5 million upsell inside the group",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["tunggu", "lanjutan", "apa"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Itu artinya kamu lagi dijadiin sumber cuan kilatnya dia, Le! <short pause> Ingat ya, orang yang beneran punya tambang emas sibuk menggali, bukan sibuk jualan tiket nonton cangkul!",
                "display": "Itu artinya kamu lagi dijadiin sumber cuan kilatnya dia, Le! Ingat ya, orang yang beneran punya tambang emas sibuk menggali, bukan sibuk jualan tiket nonton cangkul!",
                "style": "warm amused laugh delivering a crisp gold-rush shovel metaphor punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["sumber", "menggali", "cangkul"],
            },
        ],
    },
]


def synth_ep51_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp morning seminar marimba-folk pluck (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.34
    chords = [
        (261.63, 329.63, 392.00),  # C
        (196.00, 246.94, 293.66),  # G
        (220.00, 261.63, 329.63),  # Am
        (174.61, 220.00, 261.63),  # F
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
        env = np.exp(-lt * 7.4) * (1.0 - np.exp(-lt * 210.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.5)
            + 0.15 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.088

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_kelas", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep51", "Konten-51", SEGMENTS, synth_ep51_bgm, backend="auto", tempo=1.28)
