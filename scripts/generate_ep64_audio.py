from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 64 Spesial (v5.1 Living Kampung Cinema) — Avengers: Doomsday & Kiamat Dompet 24 Jam
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_doomsday",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, kenapa kamu berdiri depan bioskop pakai topeng besi Doctor Doom di bawah peci sih? Ikut demam Avengers Doomsday juga ya?",
                "display": "Jo, kenapa kamu berdiri depan bioskop pakai topeng besi Doctor Doom di bawah peci sih? Ikut demam Avengers Doomsday juga ya?",
                "style": "surprised amused city-boy teasing his village friend who is wearing a metallic Doctor Doom mask under a black peci outside the cinema",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["topeng", "Doctor", "Doomsday"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Biar kompak sama kamu, Le! Katanya kampung norak rela begadang layar tancap masuk angin, eh kamu keluar bioskop jam dua subuh!",
                "display": "Biar kompak sama kamu, Le! Katanya kampung norak rela begadang layar tancap masuk angin, eh kamu keluar bioskop jam dua subuh!",
                "style": "deadpan dry Javanese-Indonesian village friend casually roasting both village outdoor cinema fans and Tole's 2 AM movie run",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["begadang", "layar", "subuh"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ini bukan begadang biasa, Jo! Jadwal dua subuh Avengers Doomsday wajib biar bebas spoiler dan pamer ember popcorn kolektor di story!",
                "display": "Ini bukan begadang biasa, Jo! Jadwal dua subuh Avengers Doomsday wajib biar bebas spoiler dan pamer ember popcorn kolektor di story!",
                "style": "proud hype city-boy defending his 2 AM cinema ticket and collector popcorn bucket for social media bragging rights",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["wajib", "spoiler", "popcorn"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Walah, mahal amat anti-spoilernya! Tiket seratus enam lima ribu, ember popcorn seratus sembilan lima ribu, kopi parkir sembilan puluh ribu, total empat ratus lima puluh ribu!",
                "display": "Walah, mahal amat anti-spoilernya! Tiket seratus enam lima ribu, ember popcorn seratus sembilan lima ribu, kopi parkir sembilan puluh ribu, total empat ratus lima puluh ribu!",
                "style": "sharp deadpan Javanese-Indonesian side-eye reading out the absurd Rp 450,000 anti-spoiler cinema bill",
                "edgeRate": "-4%",
                "edgePitch": "-7Hz",
                "leadPadMs": 35,
                "gapAfterMs": 60,
                "punch": ["tiket", "popcorn", "lima"],
            },
        ],
    },
    {
        "id": "phone_doomsday",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Kan momen langka, Jo! Walau jujur tadi separuh film mataku hampir merem, yang penting foto tiket udah naik duluan!",
                "display": "Kan momen langka, Jo! Walau jujur tadi separuh film mataku hampir merem, yang penting foto tiket udah naik duluan!",
                "style": "flustered sheepish city-boy confessing he almost fell asleep during half the movie as long as the ticket photo went up first",
                "edgeRate": "+11%",
                "edgePitch": "+12Hz",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["langka", "merem", "tiket"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Nah, sama persis! <short pause> Kampung begadang layar tancap gratis, kota begadang bioskop habis hampir setengah juta! Yang bikin kiamat bukan Doctor Doom, tapi dompet akhir bulan!",
                "display": "Nah, sama persis! Kampung begadang layar tancap gratis, kota begadang bioskop habis hampir setengah juta! Yang bikin kiamat bukan Doctor Doom, tapi dompet akhir bulan!",
                "style": "crisp lively Indonesian village laugh delivering a punchy mirror satire climax about Doctor Doom versus an end-of-month wallet doomsday",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 120,
                "punch": ["kembarannya", "kiamat", "dompet"],
            },
        ],
    },
]


def synth_ep64_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Playful cinematic-heroic meets acoustic kampung groove (Dm-Bb-C-Am) for Ep 64 Special."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.34
    chords = [
        (146.83, 174.61, 220.00),  # Dm
        (116.54, 146.83, 174.61),  # Bb
        (130.81, 164.81, 196.00),  # C
        (110.00, 130.81, 164.81),  # Am
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        note_freq = c[bar_i % 3] * (2.0 if bar_i % 2 == 0 else 1.5)
        pluck_env = np.exp(-lt * 5.6) * (1.0 - np.exp(-lt * 190.0))
        brass_env = np.exp(-lt * 3.4) * (1.0 - np.exp(-lt * 45.0))
        pluck = (
            0.48 * np.sin(2 * np.pi * note_freq * lt)
            + 0.14 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 9.0)
        ) * pluck_env
        # Warm subtle heroic low-brass pulse on bar downbeats
        brass = (
            0.34 * np.sin(2 * np.pi * c[0] * lt)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 1.5) * lt)
            + 0.08 * np.sin(2 * np.pi * (c[0] * 2.0) * lt)
        ) * brass_env * (0.75 if bar_i % 4 == 0 else 0.25)
        accent = 0.072 if bar_i % 4 == 0 else 0.052
        bgm_mono[s_idx:e_idx] += (pluck + brass) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.95], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_doomsday", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep64", "Konten-64", SEGMENTS, synth_ep64_bgm, backend="auto", tempo=1.22)
