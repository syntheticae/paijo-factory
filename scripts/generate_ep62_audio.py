from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 62 — Cicilan KPR 25 Tahun Tipe 30 (Total Bayar 2,5x Lipat + IPL!) vs Rumah Kampung Berhalaman Kebun Sendiri!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_kpr",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, akhirnya aku resmi punya rumah klaster estetik di pinggir kota! Modelnya minimalis modern, cicilan cuma empat juta sebulan selama dua puluh lima tahun!",
                "display": "Jo, akhirnya aku resmi punya rumah klaster estetik di pinggir kota! Modelnya minimalis modern, cicilan cuma empat juta sebulan selama dua puluh lima tahun!",
                "style": "proud upbeat city-boy bragging about buying a minimalist cluster house on a 25-year mortgage",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["klaster", "estetik", "tahun"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wah selamat, Le! Tapi tunggu dulu, empat juta kali dua puluh lima tahun itu totalnya satu koma dua miliar! Emang rumahnya seluas lapangan bola, apa ada kebun mangganya?",
                "display": "Wah selamat, Le! Tapi tunggu dulu, empat juta kali dua puluh lima tahun itu totalnya satu koma dua miliar! Emang rumahnya seluas lapangan bola, apa ada kebun mangganya?",
                "style": "warm puzzled village friend doing quick mental math on 4 million times 25 years equaling 1.2 billion rupiah",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["miliar", "lapangan", "mangga"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya enggak dong, Jo! Ini tipe tiga puluh konsep rumah kompak! Memang mepet tetangga, tapi kan ada gerbang kartu sama iuran lingkungan tiga ratus lima puluh ribu tiap bulan!",
                "display": "Ya enggak dong, Jo! Ini tipe tiga puluh konsep rumah kompak! Memang mepet tetangga, tapi kan ada gerbang kartu sama iuran lingkungan tiga ratus lima puluh ribu tiap bulan!",
                "style": "defensive city-boy praising compact living, keycard gate, and monthly maintenance fee",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["kompak", "gerbang", "iuran"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lho, harga asli rumah empat ratus delapan puluh juta, total bayar satu koma dua miliar, halaman cuma muat satu motor, masih bayar iuran tiap bulan? Di kampung halaman luas bisa tanam mangga sama cabai!",
                "display": "Lho, harga asli rumah empat ratus delapan puluh juta, total bayar satu koma dua miliar, halaman cuma muat satu motor, masih bayar iuran tiap bulan? Di kampung halaman luas bisa tanam mangga sama cabai!",
                "style": "deadpan sharp Javanese-Indonesian satire comparing 1.2 billion total mortgage and tiny porch against a spacious village yard",
                "edgeRate": "-5%",
                "edgePitch": "-8Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["empat", "miliar", "cabai"],
            },
        ],
    },
    {
        "id": "phone_kpr",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Astaga bener juga, Jo! Aku baru hitung total bunganya tujuh ratus dua puluh juta, belum lagi kalau besok bunga naik, lunas-lunas umurku udah lima puluh lima tahun!",
                "display": "Astaga bener juga, Jo! Aku baru hitung total bunganya tujuh ratus dua puluh juta, belum lagi kalau besok bunga naik, lunas-lunas umurku udah lima puluh lima tahun!",
                "style": "comically panicked city-boy realizing the interest alone is 720 million and he will be 55 when paid off",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 30,
                "gapAfterMs": 55,
                "punch": ["bunganya", "tujuh", "lima"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya jangan tergiur nama klaster keren sebelum hitung total bunganya, Le! <short pause> Kalau nyicil dua puluh lima tahun cuma dapat teras selebar sajadah, yang paling betah di situ bukan kamu, tapi bunganya!",
                "display": "Makanya jangan tergiur nama klaster keren sebelum hitung total bunganya, Le! Kalau nyicil dua puluh lima tahun cuma dapat teras selebar sajadah, yang paling betah di situ bukan kamu, tapi bunganya!",
                "style": "warm knowing chuckle delivering a sharp punchline about the mortgage interest feeling more at home than the owner",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 30,
                "gapAfterMs": 100,
                "punch": ["klaster", "sajadah", "bunganya"],
            },
        ],
    },
]


def synth_ep62_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Crisp bright Morning village acoustic & cheerful marimba groove (C-G-Am-F)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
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
        note_freq = c[bar_i % 3] * (1.0 if bar_i % 2 == 0 else 1.5)
        pluck_env = np.exp(-lt * 5.8) * (1.0 - np.exp(-lt * 195.0))
        marimba_env = np.exp(-lt * 11.5) * (1.0 - np.exp(-lt * 340.0))
        pluck = (
            0.50 * np.sin(2 * np.pi * note_freq * lt)
            + 0.14 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 10.0)
            + 0.20 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        ) * pluck_env
        marimba = (
            0.30 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 2.0) * lt)
            + 0.08 * np.sin(2 * np.pi * (c[(bar_i + 1) % 3] * 4.0) * lt) * np.exp(-lt * 20.0)
        ) * marimba_env
        accent = 0.076 if bar_i % 4 == 0 else 0.056
        bgm_mono[s_idx:e_idx] += (pluck + marimba * (0.60 if bar_i % 2 == 1 else 0.28)) * accent

    bgm = np.stack([bgm_mono, bgm_mono * 0.94], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_kpr", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep62", "Konten-62", SEGMENTS, synth_ep62_bgm, backend="auto", tempo=1.34)
