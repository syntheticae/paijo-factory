from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 19 — Satir Jebakan Gratis Ongkir Belanja Online (Teras Toko Kelontong 11:00)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_ongkir",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Lihat nih, Jo, gue baru menang besar belanja online! Cuma beli kabel charger lima belas ribu, tapi berhasil dapat gratis ongkir sampai rumah!",
                "display": "Lihat nih, Jo, gue baru menang besar belanja online! Cuma beli kabel charger lima belas ribu, tapi berhasil dapat gratis ongkir sampai rumah!",
                "style": "proud excited Indonesian city-boy bragging about free shipping win",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["menang", "charger", "gratis"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Beli kabel charger satu biji kok tas belanjamu penuh banget, Le? Itu ada bebek karet kuning sama pengocok telur buat apaan coba?",
                "display": "Beli kabel charger satu biji kok tas belanjamu penuh banget, Le? Itu ada bebek karet kuning sama pengocok telur buat apaan coba?",
                "style": "calm deadpan Javanese-Indonesian village guy questioning bulging tote bag",
                "leadPadMs": 65,
                "gapAfterMs": 95,
                "punch": ["penuh", "bebek", "apaan"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Itu strategi hemat anak kota, Jo! Ongkirnya sembilan ribu sayang kalau dibayar, jadi gue tambah beberapa barang kecil biar tembus syarat gratis ongkir seratus ribu!",
                "display": "Itu strategi hemat anak kota, Jo! Ongkirnya sembilan ribu sayang kalau dibayar, jadi gue tambah beberapa barang kecil biar tembus syarat gratis ongkir seratus ribu!",
                "style": "smug confident city-boy justifying extra cart items for free shipping",
                "leadPadMs": 60,
                "gapAfterMs": 95,
                "punch": ["strategi", "sembilan", "seratus"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Strategi hemat kok malah keluar duit sepuluh kali lipat, Le? Barusan kelihatan rincian keranjang di layarmu, demi hemat sembilan ribu kamu nambah belanja delapan puluh delapan ribu!",
                "display": "Strategi hemat kok malah keluar duit sepuluh kali lipat, Le? Barusan kelihatan rincian keranjang di layarmu, demi hemat sembilan ribu kamu nambah belanja delapan puluh delapan ribu!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing false online shopping savings",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 80,
                "gapAfterMs": 95,
                "punch": ["sepuluh", "sembilan", "delapan"],
            },
        ],
    },
    {
        "id": "phone_ongkir",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Waduh, total bayarnya beneran seratus tiga ribu? Padahal niat awal sama ongkir cuma dua puluh empat ribu, malah rugi tujuh puluh sembilan ribu, Jo!",
                "display": "Waduh, total bayarnya beneran seratus tiga ribu? Padahal niat awal sama ongkir cuma dua puluh empat ribu, malah rugi tujuh puluh sembilan ribu, Jo!",
                "style": "panicked shocked city-boy realizing free shipping cost way more",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 55,
                "gapAfterMs": 95,
                "punch": ["seratus", "empat", "rugi"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Itu bukan hemat ongkir, Le, tapi kena sulap matematika keranjang! <short pause> Kadang bayar ongkir sembilan ribu jauh lebih murah daripada borong barang random yang ujungnya cuma jadi pajangan!",
                "display": "Itu bukan hemat ongkir, Le, tapi kena sulap matematika keranjang! Kadang bayar ongkir sembilan ribu jauh lebih murah daripada borong barang random yang ujungnya cuma jadi pajangan!",
                "style": "warm hearty laugh turning into crisp witty consumer takeaway",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 60,
                "gapAfterMs": 160,
                "punch": ["sulap", "murah", "pajangan"],
            },
        ],
    },
]


def synth_ep19_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Bright upbeat late-morning village market acoustic pluck groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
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
        env = np.exp(-lt * 8.6) * (1.0 - np.exp(-lt * 220.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.100

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_ongkir", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep19", "Konten-19", SEGMENTS, synth_ep19_bgm, backend="auto", tempo=1.18)
