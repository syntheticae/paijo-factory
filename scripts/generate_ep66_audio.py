from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 66 Spesial #3 / Penutup Trilogi (v5.1 Living Kampung Cinema) — Dihujat "Avengers Terjelek", Tapi Tetap Antre!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_review",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo! Lini masa rame banget nih, banyak yang bilang Avengers Doomsday skornya anjlok, bahkan disebut Avengers paling jelek!",
                "display": "Jo! Lini masa rame banget nih, banyak yang bilang Avengers Doomsday skornya anjlok, bahkan disebut Avengers paling jelek!",
                "style": "excited gossiping city-boy telling his village friend that social media is blowing up calling Avengers Doomsday the lowest-rated Avengers movie",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["Doomsday", "anjlok", "jelek"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lha, emang kenapa sampai dihujat begitu, Le? Bukannya kemarin kamu sendiri yang paling semangat antre subuh sambil pamer popcorn?",
                "display": "Lha, emang kenapa sampai dihujat begitu, Le? Bukannya kemarin kamu sendiri yang paling semangat antre subuh sambil pamer popcorn?",
                "style": "amused dry Javanese-Indonesian village friend playfully reminding Tole he was the one flexing 2 AM tickets and popcorn yesterday",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["dihujat", "antre", "popcorn"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Katanya ceritanya keburu-buru, Jo! Empat puluh pahlawan numpuk dua setengah jam, terus pahlawan senior yang udah pensiun dipanggil lembur lagi demi nostalgia!",
                "display": "Katanya ceritanya keburu-buru, Jo! Empat puluh pahlawan numpuk dua setengah jam, terus pahlawan senior yang udah pensiun dipanggil lembur lagi demi nostalgia!",
                "style": "animated dramatic city-boy summarizing movie complaints about rushed pacing, forty overcrowded heroes, and retired veteran heroes pulled back for nostalgia",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["keburu-buru", "pahlawan", "lembur"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Walah, itu mah persis rapat RT tanpa moderator! Empat puluh orang rebutan ngomong, pengurus senior balik lagi pegang mik, yang junior cuma jadi pajangan di pojok!",
                "display": "Walah, itu mah persis rapat RT tanpa moderator! Empat puluh orang rebutan ngomong, pengurus senior balik lagi pegang mik, yang junior cuma jadi pajangan di pojok!",
                "style": "sharp deadpan Javanese-Indonesian side-eye comparing overcrowded superhero crossovers to a chaotic neighborhood RT meeting where retired elders hog the microphone",
                "edgeRate": "-4%",
                "edgePitch": "-7Hz",
                "leadPadMs": 35,
                "gapAfterMs": 60,
                "punch": ["rapat", "senior", "pajangan"],
            },
        ],
    },
    {
        "id": "phone_review",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Tapi anehnya walau dihujat habis-habisan di medsos, bioskop tetap penuh sesak, Jo! Bahkan temanku yang paling keras ngomel baru pesan tiket kedua!",
                "display": "Tapi anehnya walau dihujat habis-habisan di medsos, bioskop tetap penuh sesak, Jo! Bahkan temanku yang paling keras ngomel baru pesan tiket kedua!",
                "style": "stunned flustered city-boy laughing nervously at the irony that despite harsh online reviews the cinemas are still packed and his loudest critic friend just booked a second ticket",
                "edgeRate": "+11%",
                "edgePitch": "+12Hz",
                "leadPadMs": 30,
                "gapAfterMs": 60,
                "punch": ["penuh", "ngomel", "kedua"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Lha itu kembarannya! <short pause> Di kampung habis rapat ngomel kepanjangan tapi besok datang lagi! Di kota dihujat Avengers terjelek tapi tetap antre paling depan! Mulut bilang kecewa, dompet tetap beli tiket!",
                "display": "Lha itu kembarannya! Di kampung habis rapat ngomel kepanjangan tapi besok datang lagi! Di kota dihujat Avengers terjelek tapi tetap antre paling depan! Mulut bilang kecewa, dompet tetap beli tiket!",
                "style": "hearty triumphant Indonesian village laugh delivering the finale double-edge satire punchline about mouths complaining while wallets keep buying tickets",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 120,
                "punch": ["terjelek", "kecewa", "tiket"],
            },
        ],
    },
]


def synth_ep66_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Upbeat golden-evening kampung acoustic + playful brass finale groove (C-G-Am-F) for Ep 66 Trilogy Finale."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.33
    chords = [
        (130.81, 164.81, 196.00),  # C
        (98.00, 123.47, 146.83),   # G
        (110.00, 130.81, 164.81),  # Am
        (87.31, 110.00, 130.81),   # F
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
        pluck_env = np.exp(-lt * 5.8) * (1.0 - np.exp(-lt * 195.0))
        horn_env = np.exp(-lt * 3.5) * (1.0 - np.exp(-lt * 48.0))
        pluck = (
            0.47 * np.sin(2 * np.pi * note_freq * lt)
            + 0.14 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 9.0)
        ) * pluck_env
        horn = (
            0.32 * np.sin(2 * np.pi * c[0] * lt)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 1.5) * lt)
        ) * horn_env * (0.74 if bar_i % 4 == 0 else 0.24)
        accent = 0.070 if bar_i % 4 == 0 else 0.050
        bgm_mono[s_idx:e_idx] += (pluck + horn) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.95], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_review", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep66", "Konten-66", SEGMENTS, synth_ep66_bgm, backend="auto", tempo=1.20)
