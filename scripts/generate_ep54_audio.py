from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 54 — Agen "Ulasan Kilat": Rating 4,9 Bintang, Baru Nyala 5 Menit Langsung Mati!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_ulasan",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, aku baru beli kipas angin portabel online yang nilainya empat koma sembilan bintang dari sebelas ribu pembeli! Tapi baru nyala lima menit di rumah langsung mati total!",
                "display": "Jo, aku baru beli kipas angin portabel online yang nilainya empat koma sembilan bintang dari sebelas ribu pembeli! Tapi baru nyala lima menit di rumah langsung mati total!",
                "style": "baffled city-boy complaining his 4.9-star portable fan died in 5 minutes",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["sembilan", "menit", "mati"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah kok bisa gitu, Le? Sebelum bayar kamu sudah baca isi ulasan para pembelinya belum?",
                "display": "Wah kok bisa gitu, Le? Sebelum bayar kamu sudah baca isi ulasan para pembelinya belum?",
                "style": "curious observant village friend asking if Tole actually read the review text",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["bisa", "ulasan", "belum"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Sudah sekilas, Jo! Semua kasih bintang lima terus komentarnya bagus-bagus, katanya pengiriman kilat, kardus aman, sama abang kurirnya ramah banget! Aku pikir barangnya pasti awet!",
                "display": "Sudah sekilas, Jo! Semua kasih bintang lima terus komentarnya bagus-bagus, katanya pengiriman kilat, kardus aman, sama abang kurirnya ramah banget! Aku pikir barangnya pasti awet!",
                "style": "defensive naive shopper proudly citing fast delivery and friendly courier reviews",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["bintang", "kurirnya", "awet"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba lihat layarmu, Le! Sembilan puluh persen bilang barang belum dibuka, belum dicoba, semoga awet, bintang lima karena kurir ramah! Kamu beli kipas buat dipakai ngadem atau mau melamar abang kurir jadi menantu?!",
                "display": "Coba lihat layarmu, Le! Sembilan puluh persen bilang barang belum dibuka, belum dicoba, semoga awet, bintang lima karena kurir ramah! Kamu beli kipas buat dipakai ngadem atau mau melamar abang kurir jadi menantu?!",
                "style": "deadpan razor-sharp Javanese-Indonesian roast exposing fake-useful 5-star courier reviews",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["dibuka", "ramah", "menantu"],
            },
        ],
    },
    {
        "id": "phone_ulasan",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Waduh iya lagi, Jo! Yang komen warna salah aja tetap kasih bintang lima! Nggak ada satu pun yang cerita anginnya kencang atau mesinnya awet!",
                "display": "Waduh iya lagi, Jo! Yang komen warna salah aja tetap kasih bintang lima! Nggak ada satu pun yang cerita anginnya kencang atau mesinnya awet!",
                "style": "comically panicked buyer realizing even wrong-color orders gave 5 stars",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["salah", "lima", "awet"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya lain kali cek dulu ulasan bintang satu sampai tiga, Le! <short pause> Jangan cuma silau sama bintang lima, soalnya sering kali yang dipuji itu keramahan kurirnya, bukan kualitas barangnya!",
                "display": "Makanya lain kali cek dulu ulasan bintang satu sampai tiga, Le! Jangan cuma silau sama bintang lima, soalnya sering kali yang dipuji itu keramahan kurirnya, bukan kualitas barangnya!",
                "style": "knowing warm chuckle landing crisp online shopping wisdom",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["tiga", "kurirnya", "barangnya"],
            },
        ],
    },
]


def synth_ep54_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Bright morning acoustic pluck groove (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.34
    chords = [
        (261.63, 329.63, 392.00),  # C
        (196.00, 246.94, 293.66),  # G
        (220.00, 261.63, 329.63),  # Am
        (174.61, 220.00, 261.63),  # F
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
        env = np.exp(-lt * 7.4) * (1.0 - np.exp(-lt * 210.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.088

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_ulasan", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep54", "Konten-54", SEGMENTS, synth_ep54_bgm, backend="auto", tempo=1.28)
