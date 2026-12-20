from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 31 — Butik "Rapi Sebentar": Baju Kondangan Rp 480 Ribu Buat 2 Jam, Isi Amplopnya Rp 50 Ribu!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_butik",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lihat nih, gue baru beli kemeja baru di butik buat kondangan teman kuliah besok! Harus tampil maksimal dong biar pas foto bareng kelihatan paling sukses!",
                "display": "Jo, lihat nih, gue baru beli kemeja baru di butik buat kondangan teman kuliah besok! Harus tampil maksimal dong biar pas foto bareng kelihatan paling sukses!",
                "style": "proud flashy city-boy showing off a brand-new boutique shirt for a college friend's wedding",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["butik", "maksimal", "sukses"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah, mantap banget, Le! Sampai beli baju baru di butik segala, pasti kamu dekat banget sama pengantinnya dan isi amplopnya juga tebal banget ya?",
                "display": "Wah, mantap banget, Le! Sampai beli baju baru di butik segala, pasti kamu dekat banget sama pengantinnya dan isi amplopnya juga tebal banget ya?",
                "style": "calm teasing Javanese-Indonesian village guy assuming Tole must be giving a generous wedding gift",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["mantap", "dekat", "tebal"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya nggak terlalu dekat juga sih, Jo, kenal sekelas doang. Cuma kan malu kalau pakai baju lama yang udah pernah masuk foto, kalau amplopnya ya standar lima puluh ribu aja!",
                "display": "Ya nggak terlalu dekat juga sih, Jo, kenal sekelas doang. Cuma kan malu kalau pakai baju lama yang udah pernah masuk foto, kalau amplopnya ya standar lima puluh ribu aja!",
                "style": "sheepish defensive city-boy justifying expensive outfit vs minimal wedding envelope",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["sekelas", "foto", "standar"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, lihat catatan anggaranmu di hape itu, Le! Baju baru empat ratus delapan puluh ribu buat dipakai dua jam, ongkos enam puluh lima ribu, eh amplop pengantin cuma lima puluh ribu sambil pasang target tiga piring prasmanan!",
                "display": "Waduh, lihat catatan anggaranmu di hape itu, Le! Baju baru empat ratus delapan puluh ribu buat dipakai dua jam, ongkos enam puluh lima ribu, eh amplop pengantin cuma lima puluh ribu sambil pasang target tiga piring prasmanan!",
                "style": "sharp deadpan Javanese-Indonesian roast contrasting 480k outfit against 50k envelope and buffet target",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["anggaranmu", "amplop", "prasmanan"],
            },
        ],
    },
    {
        "id": "phone_kondangan",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Astaga, jomplang banget ya ternyata! Masa modal tampil gue sepuluh kali lipat lebih mahal daripada amplop buat pengantinnya sih, Jo!",
                "display": "Astaga, jomplang banget ya ternyata! Masa modal tampil gue sepuluh kali lipat lebih mahal daripada amplop buat pengantinnya sih, Jo!",
                "style": "shocked sheepish city-boy realizing his outfit costs ten times his wedding gift",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["Astaga", "jomplang", "amplop"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Lha itu lucunya, Le! Baju setengah juta buat mejeng sebentar, giliran amplop irit tapi ngincer rendang biar balik modal! <short pause> Kondangan itu niatnya mendoakan, bukan lomba gengsi!",
                "display": "Lha itu lucunya, Le! Baju setengah juta buat mejeng sebentar, giliran amplop irit tapi ngincer rendang biar balik modal! Kondangan itu niatnya mendoakan, bukan lomba gengsi!",
                "style": "warm hearty laugh turning into witty clean satire about wedding guest vanity",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["mejeng", "rendang", "mendoakan"],
            },
        ],
    },
]


def synth_ep31_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Jaunty upscale boutique comedy bounce (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
    chords = [
        (261.63, 329.63, 392.00),  # C
        (392.00, 493.88, 587.33),  # G
        (220.00, 261.63, 329.63),  # Am
        (349.23, 440.00, 523.25),  # F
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
        env = np.exp(-lt * 8.2) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.50 * np.sin(2 * np.pi * freq * lt)
            + 0.25 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.15 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.095

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_kondangan", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep31", "Konten-31", SEGMENTS, synth_ep31_bgm, backend="auto", tempo=1.18)
