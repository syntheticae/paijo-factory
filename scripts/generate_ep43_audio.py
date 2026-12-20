from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 43 — Toko "Lari Estetik": Modal Sepatu & Tiket Rp 1,8 Juta, Lari 2,1 KM, Foto 40 Menit!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_lari",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lihat nih medaliku! Pagi ini aku baru selesai ikut acara lari santai kota! Memang gaya hidup sehat anak muda zaman sekarang itu wajib ikut lari pagi biar bugar!",
                "display": "Jo, lihat nih medaliku! Pagi ini aku baru selesai ikut acara lari santai kota! Memang gaya hidup sehat anak muda zaman sekarang itu wajib ikut lari pagi biar bugar!",
                "style": "proud energetic city-boy showing off a shiny fun-run finisher medal",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["medaliku", "lari", "bugar"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih, keren banget, Le! Sepatu lari barumu sampai mengkilap begitu. Tadi berhasil lari berapa kilometer sampai bisa dapat medali segede itu?",
                "display": "Wih, keren banget, Le! Sepatu lari barumu sampai mengkilap begitu. Tadi berhasil lari berapa kilometer sampai bisa dapat medali segede itu?",
                "style": "amused observant Javanese-Indonesian village guy asking how many kilometers Tole actually ran",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["mengkilap", "kilometer", "segede"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya yang penting kan ikut meramaikan sama ambil medali, Jo! Tadi aku berangkat dari subuh, total di lapangan hampir dua jam penuh, fotoku di garis finis juga udah langsung kuunggah!",
                "display": "Ya yang penting kan ikut meramaikan sama ambil medali, Jo! Tadi aku berangkat dari subuh, total di lapangan hampir dua jam penuh, fotoku di garis finis juga udah langsung kuunggah!",
                "style": "evasive upbeat city-boy bragging about 2 hours at the event and posting finish-line photos",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["medali", "penuh", "finis"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba lihat catatan aplikasi lari di hapemu, Le! Modal tiket sama sepatu satu koma delapan juta, jarak tempuhmu cuma dua koma satu kilometer, lari sembilan belas menit, berhenti foto empat puluh menit, terus sarapan bubur sama kopi satu jam!",
                "display": "Coba lihat catatan aplikasi lari di hapemu, Le! Modal tiket sama sepatu satu koma delapan juta, jarak tempuhmu cuma dua koma satu kilometer, lari sembilan belas menit, berhenti foto empat puluh menit, terus sarapan bubur sama kopi satu jam!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing fun-run tracker stats vs photo and breakfast time",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["dua", "foto", "bubur"],
            },
        ],
    },
    {
        "id": "phone_lari",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, kan yang penting udah keluar keringat pagi-pagi, Jo! Lagian kalau nggak berhenti foto di tiap sudut taman, nanti orang mana tahu kalau aku ikut lari!",
                "display": "Eh, kan yang penting udah keluar keringat pagi-pagi, Jo! Lagian kalau nggak berhenti foto di tiap sudut taman, nanti orang mana tahu kalau aku ikut lari!",
                "style": "panicked defensive city-boy admitting he stopped to pose at every park corner for clout",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["keringat", "foto", "tahu"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Itu bukan lari cari sehat, tapi pameran sepatu sambil cari konten, Le! <short pause> Jarak larinya cuma dua kilometer, tapi jarak antre bubur sama foto gayanya jauh lebih panjang!",
                "display": "Itu bukan lari cari sehat, tapi pameran sepatu sambil cari konten, Le! Jarak larinya cuma dua kilometer, tapi jarak antre bubur sama foto gayanya jauh lebih panjang!",
                "style": "warm hearty laugh turning into crisp witty satire about aesthetic fun-run culture",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["pameran", "konten", "panjang"],
            },
        ],
    },
]


def synth_ep43_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Upbeat early-morning sporty bounce acoustic groove (F-Dm-Bb-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.33
    chords = [
        (349.23, 440.00, 523.25),  # F
        (293.66, 349.23, 440.00),  # Dm
        (233.08, 293.66, 349.23),  # Bb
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
        freq = c[bar_i % 3] * (1.25 if bar_i % 4 == 3 else 1.0)
        env = np.exp(-lt * 7.8) * (1.0 - np.exp(-lt * 210.0))
        pluck = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 12.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_lari", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep43", "Konten-43", SEGMENTS, synth_ep43_bgm, backend="auto", tempo=1.22)
