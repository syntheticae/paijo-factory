from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 42 — Toko "Apresiasi Diri": Kerja Sebentar 2 Jam, Hadiah Self-Reward Habis Setara Gaji Seminggu!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_reward",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, hari ini aku capek banget habis kerja keras! Makanya aku langsung mampir beli kado apresiasi diri buat nyenengin hati, hidup kan harus sayang sama diri sendiri!",
                "display": "Jo, hari ini aku capek banget habis kerja keras! Makanya aku langsung mampir beli kado apresiasi diri buat nyenengin hati, hidup kan harus sayang sama diri sendiri!",
                "style": "dramatic proud city-boy justifying expensive self-reward shopping after working",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["capek", "apresiasi", "sayang"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih, rajin bener kamu, Le! Pasti dari pagi sampai sore lembur nggak berhenti ya, sampai kantong belanja hadiahmu kelihatan mewah banget begitu?",
                "display": "Wih, rajin bener kamu, Le! Pasti dari pagi sampai sore lembur nggak berhenti ya, sampai kantong belanja hadiahmu kelihatan mewah banget begitu?",
                "style": "amused impressed Javanese-Indonesian village guy asking if Tole worked overtime all day",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["lembur", "hadiahmu", "mewah"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya nggak usah terlalu lama lah, Jo! Tadi pagi aku udah balas tiga pesan kantor terus ikut rapat daring satu jam. Itu aja udah bikin capek mental, wajar dong dapat hadiah!",
                "display": "Ya nggak usah terlalu lama lah, Jo! Tadi pagi aku udah balas tiga pesan kantor terus ikut rapat daring satu jam. Itu aja udah bikin capek mental, wajar dong dapat hadiah!",
                "style": "casual defensive city-boy insisting minimal morning tasks deserve a lavish reward",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["tiga", "mental", "hadiah"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba lihat catatan pengeluaran di hapemu, Le! Kerja total cuma dua jam, tapi hadiahmu beli parfum, baju baru, sama kopi mahal habis delapan ratus tujuh puluh lima ribu, itu setara gajimu seminggu!",
                "display": "Coba lihat catatan pengeluaran di hapemu, Le! Kerja total cuma dua jam, tapi hadiahmu beli parfum, baju baru, sama kopi mahal habis delapan ratus tujuh puluh lima ribu, itu setara gajimu seminggu!",
                "style": "sharp deadpan Javanese-Indonesian roast contrasting 2 hours work with a week's salary spent",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["dua", "parfum", "seminggu"],
            },
        ],
    },
    {
        "id": "phone_reward",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, kata tren medsos di zaman ekonomi serba susah begini mending langsung jajan buat menghibur diri, Jo! Biar nggak stres mikirin hidup!",
                "display": "Eh, kata tren medsos di zaman ekonomi serba susah begini mending langsung jajan buat menghibur diri, Jo! Biar nggak stres mikirin hidup!",
                "style": "flustered city-boy quoting the 'in this economy' coping excuse",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["ekonomi", "menghibur", "stres"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Kalau tiap kerja dua jam langsung jajan seharga gaji seminggu, stresmu cuma pindah ke tanggal tua, Le! <short pause> Pikiranmu memang sempat senang sebentar, tapi dompetmu langsung masuk ruang gawat darurat!",
                "display": "Kalau tiap kerja dua jam langsung jajan seharga gaji seminggu, stresmu cuma pindah ke tanggal tua, Le! Pikiranmu memang sempat senang sebentar, tapi dompetmu langsung masuk ruang gawat darurat!",
                "style": "warm hearty laugh turning into crisp witty satire about overspending on self-reward",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["tanggal", "senang", "darurat"],
            },
        ],
    },
]


def synth_ep42_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Cheerful morning boutique acoustic pluck groove (E-C#m-A-B)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (329.63, 415.30, 493.88),  # E
        (277.18, 329.63, 415.30),  # C#m
        (220.00, 277.18, 329.63),  # A
        (246.94, 311.13, 369.99),  # B
    ]
    bgm_mono = np.zeros(n_bgm, dtype=np.float32)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        freq = c[bar_i % 3] * (1.20 if bar_i % 4 == 3 else 1.0)
        env = np.exp(-lt * 7.2) * (1.0 - np.exp(-lt * 200.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.5)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_reward", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep42", "Konten-42", SEGMENTS, synth_ep42_bgm, backend="auto", tempo=1.27)
