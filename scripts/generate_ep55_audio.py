from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 55 — Warung "Pesan Mager": Jarak 180 Meter, Bayar 2,5 Kali Lipat!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_mager",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, heran deh kenapa uang makanku bulan ini cepat banget habis! Padahal tadi siang aku cuma pesan nasi ayam geprek plus es teh dari warung dekat rumah!",
                "display": "Jo, heran deh kenapa uang makanku bulan ini cepat banget habis! Padahal tadi siang aku cuma pesan nasi ayam geprek plus es teh dari warung dekat rumah!",
                "style": "puzzled city-boy wondering why his food allowance vanished from a simple local meal",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["habis", "geprek", "rumah"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho warung ayam geprek ujung gang itu kan cuma delapan belas ribu seporsi, Le! Kok bisa bikin dompetmu jebol?",
                "display": "Lho warung ayam geprek ujung gang itu kan cuma delapan belas ribu seporsi, Le! Kok bisa bikin dompetmu jebol?",
                "style": "curious village friend noting the corner warung only charges Rp 18k",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["delapan", "belas", "jebol"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Tadi lagi malas ganti baju terus gerimis tipis, Jo! Jadi aku pesan lewat aplikasi antar aja biar praktis tinggal duduk manis nunggu di depan pintu!",
                "display": "Tadi lagi malas ganti baju terus gerimis tipis, Jo! Jadi aku pesan lewat aplikasi antar aja biar praktis tinggal duduk manis nunggu di depan pintu!",
                "style": "sheepishly casual city-boy justifying ordering by app over slight drizzle",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["malas", "aplikasi", "pintu"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Ya wajar kalau jebol, Le! Harga menu di aplikasi naik jadi dua puluh enam ribu, ditambah ongkir, biaya layanan, bungkus, sama biaya hujan gerimis totalnya empat puluh tujuh ribu lima ratus! Padahal warungnya cuma seratus delapan puluh meter dari sini!",
                "display": "Ya wajar kalau jebol, Le! Harga menu di aplikasi naik jadi dua puluh enam ribu, ditambah ongkir, biaya layanan, bungkus, sama biaya hujan gerimis totalnya empat puluh tujuh ribu lima ratus! Padahal warungnya cuma seratus delapan puluh meter dari sini!",
                "style": "deadpan sharp Javanese-Indonesian roast adding up app markup and fees for a 180m trip",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["enam", "hujan", "meter"],
            },
        ],
    },
    {
        "id": "phone_mager",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Astaga selisihnya dua puluh sembilan ribu lima ratus, Jo! Itu mah cukup buat beli dua porsi lagi kalau aku mau jalan kaki tiga menit!",
                "display": "Astaga selisihnya dua puluh sembilan ribu lima ratus, Jo! Itu mah cukup buat beli dua porsi lagi kalau aku mau jalan kaki tiga menit!",
                "style": "comically shocked lazy spender realizing the markup alone equals two extra meals",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["sembilan", "porsi", "menit"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Nah itu dia, Le! Yang bikin mahal bukan ayam gepreknya, tapi pajak malas jalannya! <short pause> Lain kali jalan kaki sebentar, badan sehat, dompet juga nggak ikut diet!",
                "display": "Nah itu dia, Le! Yang bikin mahal bukan ayam gepreknya, tapi pajak malas jalannya! Lain kali jalan kaki sebentar, badan sehat, dompet juga nggak ikut diet!",
                "style": "knowing warm chuckle landing relatable laziness tax punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["pajak", "sehat", "diet"],
            },
        ],
    },
]


def synth_ep55_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Jaunty midday kampung acoustic pluck groove (G-D-Em-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.34
    chords = [
        (196.00, 246.94, 293.66),  # G
        (293.66, 369.99, 440.00),  # D
        (329.63, 392.00, 493.88),  # Em
        (261.63, 329.63, 392.00),  # C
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
        env = np.exp(-lt * 7.5) * (1.0 - np.exp(-lt * 205.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.4)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.088

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_mager", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep55", "Konten-55", SEGMENTS, synth_ep55_bgm, backend="auto", tempo=1.28)
