from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 56 — Loket "Rekam Terus": Tiket Rp 1,8 Juta, Nonton Lewat Layar HP!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_konser",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, semalam aku habis nonton konser musik besar bayar tiket satu koma delapan juta! Keren banget, aku rela antre terus berdiri empat jam penuh di depan panggung!",
                "display": "Jo, semalam aku habis nonton konser musik besar bayar tiket satu koma delapan juta! Keren banget, aku rela antre terus berdiri empat jam penuh di depan panggung!",
                "style": "hyped city-boy bragging he paid Rp 1.8M and stood 4 hours at a huge concert",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["delapan", "berdiri", "panggung"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Mantap dong, Le! Pasti puas banget ya lihat aksi panggung penyanyinya langsung pakai mata kepala sendiri?",
                "display": "Mantap dong, Le! Pasti puas banget ya lihat aksi panggung penyanyinya langsung pakai mata kepala sendiri?",
                "style": "warm village friend assuming Tole enjoyed watching the stage live with his own eyes",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["puas", "langsung", "sendiri"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Emm jujur sih aku lebih sering ngintip lewat layar hape, Jo! Soalnya tangan kanan sibuk rekam video biar dapat konten, eh di depanku juga ratusan orang angkat hape tinggi-tinggi!",
                "display": "Emm jujur sih aku lebih sering ngintip lewat layar hape, Jo! Soalnya tangan kanan sibuk rekam video biar dapat konten, eh di depanku juga ratusan orang angkat hape tinggi-tinggi!",
                "style": "sheepish concertgoer admitting he watched through his phone screen while filming",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["layar", "rekam", "tinggi-tinggi"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho bayar satu koma delapan juta, berdiri empat jam, ujung-ujungnya tetap nonton lewat layar hape kecil, Le! Mana rekaman hampir dua jam itu biasanya goyang, suaranya pecah, terus sampai tahun depan nggak pernah kamu tonton ulang!",
                "display": "Lho bayar satu koma delapan juta, berdiri empat jam, ujung-ujungnya tetap nonton lewat layar hape kecil, Le! Mana rekaman hampir dua jam itu biasanya goyang, suaranya pecah, terus sampai tahun depan nggak pernah kamu tonton ulang!",
                "style": "deadpan sharp Javanese-Indonesian roast calling out paying Rp 1.8M only to stare at a tiny screen",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["kecil", "pecah", "ulang"],
            },
        ],
    },
    {
        "id": "phone_konser",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh beneran, Jo! Empat puluh delapan video bikin memori hapeku penuh, gambarnya ketutup kepala orang, suaranya cuma teriakan aku sendiri yang fals!",
                "display": "Waduh beneran, Jo! Empat puluh delapan video bikin memori hapeku penuh, gambarnya ketutup kepala orang, suaranya cuma teriakan aku sendiri yang fals!",
                "style": "comically mortified fan discovering 48 shaky videos filled storage with off-key screaming",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["penuh", "kepala", "fals"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Rekam secukupnya satu menit buat kenangan nggak masalah, Le! <short pause> Tapi kalau sepanjang acara sibuk angkat hape, itu namanya kamu bayar mahal cuma buat jadi tukang kameramen gratisan!",
                "display": "Rekam secukupnya satu menit buat kenangan nggak masalah, Le! Tapi kalau sepanjang acara sibuk angkat hape, itu namanya kamu bayar mahal cuma buat jadi tukang kameramen gratisan!",
                "style": "knowing warm chuckle landing crisp live-concert awareness punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["kenangan", "mahal", "gratisan"],
            },
        ],
    },
]


def synth_ep56_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm twilight concert-glow acoustic pluck groove (Em-C-G-D)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (164.81, 196.00, 246.94),  # Em
        (261.63, 329.63, 392.00),  # C
        (196.00, 246.94, 293.66),  # G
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
        freq = c[bar_i % 3] * (0.75 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 7.2) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.2)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.088

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_konser", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep56", "Konten-56", SEGMENTS, synth_ep56_bgm, backend="auto", tempo=1.28)
