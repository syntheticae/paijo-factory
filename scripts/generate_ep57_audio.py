from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 57 — Toko "Beli Pucuk": FOMO Beli Emas Pas Rekor!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_emas",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lihat nih! Aku rela antre tiga jam dari subuh demi beli emas satu gram pas rekor tiga juta seratus ribu! Biar nggak ketinggalan tren investasi, Jo!",
                "display": "Jo, lihat nih! Aku rela antre tiga jam dari subuh demi beli emas satu gram pas rekor tiga juta seratus ribu! Biar nggak ketinggalan tren investasi, Jo!",
                "style": "hyped city-boy proudly bragging about queuing 3 hours at dawn to buy gold at a record high",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["subuh", "rekor", "investasi"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho, tumben banget semangat nabung emas, Le! Waktu bulan lalu harganya masih lebih murah, kenapa nggak beli dari dulu aja?",
                "display": "Lho, tumben banget semangat nabung emas, Le! Waktu bulan lalu harganya masih lebih murah, kenapa nggak beli dari dulu aja?",
                "style": "calm curious Javanese-Indonesian village friend asking why Tole didn't buy when it was cheaper",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["tumben", "murah", "dulu"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya pas murah kemarin aku ragu, Jo, takut turun lagi! Eh pas ramai berita naik terus, aku langsung panik takut kehabisan, makanya aku pakai dulu uang kos sama jatah makan bulan ini!",
                "display": "Ya pas murah kemarin aku ragu, Jo, takut turun lagi! Eh pas ramai berita naik terus, aku langsung panik takut kehabisan, makanya aku pakai dulu uang kos sama jatah makan bulan ini!",
                "style": "sheepish defensive FOMO buyer admitting he hesitated when cheap and used rent and food money at the peak",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["ragu", "panik", "makan"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, emas itu tabungan jangka panjang pakai uang dingin, Le! Kalau beli pakai uang makan pas harga di pucuk, begitu dua minggu lagi kepepet, harga jual kembalinya langsung bikin rugi ratusan ribu!",
                "display": "Waduh, emas itu tabungan jangka panjang pakai uang dingin, Le! Kalau beli pakai uang makan pas harga di pucuk, begitu dua minggu lagi kepepet, harga jual kembalinya langsung bikin rugi ratusan ribu!",
                "style": "deadpan sharp Javanese-Indonesian roast warning that buying gold at the peak with living expenses triggers instant buyback loss",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["dingin", "pucuk", "rugi"],
            },
        ],
    },
    {
        "id": "phone_emas",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Ya ampun beneran, Jo! Harga jual kembali hari ini cuma dua juta delapan ratus dua puluh ribu! Baru keluar pintu toko, aku udah rugi dua ratus delapan puluh ribu!",
                "display": "Ya ampun beneran, Jo! Harga jual kembali hari ini cuma dua juta delapan ratus dua puluh ribu! Baru keluar pintu toko, aku udah rugi dua ratus delapan puluh ribu!",
                "style": "comically mortified city-boy checking his phone and realizing instant Rp 280k buyback loss",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["beneran", "kembali", "rugi"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Beli emas itu bagus buat nabung pelan-pelan, Le! <short pause> Tapi kalau cuma ikut ramai beli pas rekor terus besok dijual karena lapar, itu bukan investasi, melainkan donasi selisih ke toko!",
                "display": "Beli emas itu bagus buat nabung pelan-pelan, Le! Tapi kalau cuma ikut ramai beli pas rekor terus besok dijual karena lapar, itu bukan investasi, melainkan donasi selisih ke toko!",
                "style": "warm knowing chuckle delivering a crisp memorable financial-wisdom punchline",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["pelan-pelan", "lapar", "donasi"],
            },
        ],
    },
]


def synth_ep57_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Bright crisp morning acoustic pluck groove (G-Em-C-D)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.35
    chords = [
        (196.00, 246.94, 293.66),  # G
        (164.81, 196.00, 246.94),  # Em
        (261.63, 329.63, 392.00),  # C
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
    for key, factor in (("paijo_skakmat", 0.14), ("phone_emas", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep57", "Konten-57", SEGMENTS, synth_ep57_bgm, backend="auto", tempo=1.26)
