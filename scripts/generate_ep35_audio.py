from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 35 — Toko "Upgrade Terus": Ganti Hape Flagship Rp 14,5 Juta Tiap Tahun, Cuma Buat WA & Filter!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_gadget",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lihat kotak baru gue nih! Baru tebus hape keluaran paling anyar empat belas juta, kameranya canggih banget sama mesinnya super kenceng!",
                "display": "Jo, lihat kotak baru gue nih! Baru tebus hape keluaran paling anyar empat belas juta, kameranya canggih banget sama mesinnya super kenceng!",
                "style": "excited flexing city-boy showing off a brand-new flagship smartphone box",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["anyar", "canggih", "kenceng"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho, bukannya hape lamamu baru beli tahun kemarin, Le? Emangnya udah rusak parah atau layarnya pecah sampai harus ganti baru lagi?",
                "display": "Lho, bukannya hape lamamu baru beli tahun kemarin, Le? Emangnya udah rusak parah atau layarnya pecah sampai harus ganti baru lagi?",
                "style": "calm puzzled Javanese-Indonesian village guy questioning replacing a working phone",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["kemarin", "rusak", "ganti"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Nggak rusak sih, Jo, masih lancar jaya. Cuma biar nggak ketinggalan zaman aja, apalagi gue butuh kamera tajam buat foto keren!",
                "display": "Nggak rusak sih, Jo, masih lancar jaya. Cuma biar nggak ketinggalan zaman aja, apalagi gue butuh kamera tajam buat foto keren!",
                "style": "casual city-boy justifying an unnecessary yearly smartphone upgrade",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["lancar", "zaman", "tajam"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba lihat rincian di hapemu, Le! Harga empat belas juta setengah cicil delapan belas bulan, hape lama masih sehat sembilan puluh tiga persen, dipakai cuma buat pesan sama gulir layar!",
                "display": "Coba lihat rincian di hapemu, Le! Harga empat belas juta setengah cicil delapan belas bulan, hape lama masih sehat sembilan puluh tiga persen, dipakai cuma buat pesan sama gulir layar!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing flagship specs wasted on scrolling",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["cicil", "sehat", "gulir"],
            },
        ],
    },
    {
        "id": "phone_gadget",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh, ketahuan deh kalau kamera canggihnya ujung-ujungnya tetap gue kasih filter mulus! Habisnya gengsi dong kalau bentuk kameranya masih model lama!",
                "display": "Waduh, ketahuan deh kalau kamera canggihnya ujung-ujungnya tetap gue kasih filter mulus! Habisnya gengsi dong kalau bentuk kameranya masih model lama!",
                "style": "panicked embarrassed city-boy caught using heavy filters on a pro camera",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["ketahuan", "filter", "gengsi"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Aneh banget orang kota, Le! Bayar cicilan belasan juta demi mesin canggih, eh dipakai cuma buat balas pesan sama bikin saldo tipis! <short pause> Yang naik bukan fungsinya, tapi gengsinya!",
                "display": "Aneh banget orang kota, Le! Bayar cicilan belasan juta demi mesin canggih, eh dipakai cuma buat balas pesan sama bikin saldo tipis! Yang naik bukan fungsinya, tapi gengsinya!",
                "style": "warm hearty laugh turning into crisp witty satire about annual phone upgrade FOMO",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["cicilan", "tipis", "gengsinya"],
            },
        ],
    },
]


def synth_ep35_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp upbeat tech-store synth-pluck comedy bounce (D-A-Bm-G)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.33
    chords = [
        (293.66, 369.99, 440.00),  # D
        (220.00, 277.18, 329.63),  # A
        (246.94, 293.66, 369.99),  # Bm
        (196.00, 246.94, 293.66),  # G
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
        env = np.exp(-lt * 8.6) * (1.0 - np.exp(-lt * 240.0))
        pluck = (
            0.50 * np.sin(2 * np.pi * freq * lt)
            + 0.26 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 15.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.092

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_gadget", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep35", "Konten-35", SEGMENTS, synth_ep35_bgm, backend="auto", tempo=1.18)
