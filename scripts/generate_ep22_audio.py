from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 22 — Satir Nawar Sadis ke Pedagang Kecil vs Bayar Penuh di Kafe Mal
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_nawar",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Puas banget, Jo! Tadi gue jago banget nawar sayur di lapak Bu Siti, dari empat belas ribu berhasil gue tekan jadi sebelas ribu, hemat tiga ribu lumayan kan!",
                "display": "Puas banget, Jo! Tadi gue jago banget nawar sayur di lapak Bu Siti, dari empat belas ribu berhasil gue tekan jadi sebelas ribu, hemat tiga ribu lumayan kan!",
                "style": "smug proud city-boy bragging about haggling three thousand rupiah at traditional market",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["jago", "sebelas", "hemat"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, Le, demi motong tiga ribu rupiah dari untung tipisnya Bu Siti, kamu sampai debat sepuluh menit di depan keranjang sayur segala?",
                "display": "Waduh, Le, demi motong tiga ribu rupiah dari untung tipisnya Bu Siti, kamu sampai debat sepuluh menit di depan keranjang sayur segala?",
                "style": "calm skeptical Javanese-Indonesian village guy questioning harsh bargaining against small vendor",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["tipisnya", "debat", "sepuluh"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Itu namanya cerdas finansial, Jo! Di zaman sekarang tiap rupiah harus diperjuangkan, makanya gue selalu ketat dan nggak mau rugi pas belanja di mana pun!",
                "display": "Itu namanya cerdas finansial, Jo! Di zaman sekarang tiap rupiah harus diperjuangkan, makanya gue selalu ketat dan nggak mau rugi pas belanja di mana pun!",
                "style": "defensive lecturing city-boy claiming strict financial discipline everywhere",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["cerdas", "diperjuangkan", "ketat"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Ketat di mana pun katanya, Le! Lihat rekap struk di hapemu kemarin sore, beli kopi sama roti di kafe mal hampir seratus ribu plus pajak kamu bayar senyum-senyum!",
                "display": "Ketat di mana pun katanya, Le! Lihat rekap struk di hapemu kemarin sore, beli kopi sama roti di kafe mal hampir seratus ribu plus pajak kamu bayar senyum-senyum!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing hypocritical mall cafe receipt",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 75,
                "gapAfterMs": 95,
                "punch": ["struk", "seratus", "senyum"],
            },
        ],
    },
    {
        "id": "phone_nawar",
        "speaker": "none",
        "silentDurationSec": 1.90,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Lho, ternyata biaya pajak dan layanan kafe kemarin aja lima belas ribu sendiri? Lima kali lipat dari tiga ribu yang barusan gue tawar mati-matian ke Bu Siti, Jo!",
                "display": "Lho, ternyata biaya pajak dan layanan kafe kemarin aja lima belas ribu sendiri? Lima kali lipat dari tiga ribu yang barusan gue tawar mati-matian ke Bu Siti, Jo!",
                "style": "shocked guilty city-boy realizing mall tax was five times the market discount",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["pajak", "lima", "lipat"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Aneh memang kebiasaan kita, Le, ke perusahaan besar kita manut tanpa protes, eh ke tetangga yang cari makan kita galak minta diskon! <short pause> Kalau lagi cukup, tiga ribu buat pedagang kecil itu berarti banget buat dapur mereka!",
                "display": "Aneh memang kebiasaan kita, Le, ke perusahaan besar kita manut tanpa protes, eh ke tetangga yang cari makan kita galak minta diskon! Kalau lagi cukup, tiga ribu buat pedagang kecil itu berarti banget buat dapur mereka!",
                "style": "warm empathetic laugh turning into sharp memorable empathy takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["manut", "galak", "dapur"],
            },
        ],
    },
]


def synth_ep22_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Cheerful morning village market acoustic pluck groove (F-C-Dm-Bb)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.40
    chords = [
        (174.61, 220.00, 261.63),  # F
        (130.81, 164.81, 196.00),  # C
        (146.83, 174.61, 220.00),  # Dm
        (116.54, 146.83, 174.61),  # Bb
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
        env = np.exp(-lt * 8.2) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_nawar", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep22", "Konten-22", SEGMENTS, synth_ep22_bgm, backend="auto", tempo=1.15)
