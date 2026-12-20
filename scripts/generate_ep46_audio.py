from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 46 — Posko "Lima Tahunan": Merakyatnya Cuma Pas Musim Suara!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_wakil",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, lihat nih kaus sama kalender baru! Tadi aku ketemu rombongan calon wakil rakyat di pasar, ramah banget lho! Mau makan di warung pinggir jalan, gendong anak warga, sampai janji mau benerin semua jalan kampung!",
                "display": "Jo, lihat nih kaus sama kalender baru! Tadi aku ketemu rombongan calon wakil rakyat di pasar, ramah banget lho! Mau makan di warung pinggir jalan, gendong anak warga, sampai janji mau benerin semua jalan kampung!",
                "style": "starstruck naive city-boy excited about overly friendly election campaigners eating at street stalls",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["ramah", "warung", "janji"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Weh, hangat banget kayak gorengan baru diangkat, Le! Tapi kok rasanya aku pernah lihat persis begitu lima tahun lalu, ya? Habis coblosan lewat, ke mana?",
                "display": "Weh, hangat banget kayak gorengan baru diangkat, Le! Tapi kok rasanya aku pernah lihat persis begitu lima tahun lalu, ya? Habis coblosan lewat, ke mana?",
                "style": "skeptical dry Javanese-Indonesian village guy calling out deja vu from five years ago",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["hangat", "lima", "mana"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Ya kan namanya sudah terpilih pasti sibuk banget rapat di gedung kota, Jo! Nggak mungkin dong tiap minggu main ke gang sempit lagi, yang penting dulu pas kampanye kelihatan peduli sama rakyat!",
                "display": "Ya kan namanya sudah terpilih pasti sibuk banget rapat di gedung kota, Jo! Nggak mungkin dong tiap minggu main ke gang sempit lagi, yang penting dulu pas kampanye kelihatan peduli sama rakyat!",
                "style": "earnest city-boy defending post-election absence with busy city-hall meetings excuse",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["sibuk", "sempit", "peduli"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba buka catatan kampung di hapemu, Le! Sebelum coblosan, tiap gang penuh senyum baliho dan nongkrong warung kopi! Begitu kursi empuk aman, pesan warga dicuekin, lewat jalan berlubang aja kaca mobilnya gelap rapat!",
                "display": "Coba buka catatan kampung di hapemu, Le! Sebelum coblosan, tiap gang penuh senyum baliho dan nongkrong warung kopi! Begitu kursi empuk aman, pesan warga dicuekin, lewat jalan berlubang aja kaca mobilnya gelap rapat!",
                "style": "sharp biting deadpan village satire contrasting campaign billboards with tinted car windows afterward",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 40,
                "gapAfterMs": 55,
                "punch": ["baliho", "empuk", "gelap"],
            },
        ],
    },
    {
        "id": "phone_wakil",
        "speaker": "none",
        "silentDurationSec": 1.80,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh iya juga ya, Jo! Laporan jalan rusak di grup warga udah dua tahun belum dijawab, tapi baliho senyumnya baru muncul lagi pas kalender mulai dekat musim pemilihan!",
                "display": "Eh iya juga ya, Jo! Laporan jalan rusak di grup warga udah dua tahun belum dijawab, tapi baliho senyumnya baru muncul lagi pas kalender mulai dekat musim pemilihan!",
                "style": "shocked disillusioned city-boy realizing pothole complaints were ignored for two years until campaign season returned",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 35,
                "gapAfterMs": 55,
                "punch": ["rusak", "tahun", "pemilihan"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Makanya jangan gampang luluh sama senyum musiman, Le! <short pause> Kalau merakyatnya cuma muncul lima tahun sekali pas butuh suara, itu bukan wakil rakyat, tapi tamu undangan yang mampir cuma pas mau pinjam kursi!",
                "display": "Makanya jangan gampang luluh sama senyum musiman, Le! Kalau merakyatnya cuma muncul lima tahun sekali pas butuh suara, itu bukan wakil rakyat, tapi tamu undangan yang mampir cuma pas mau pinjam kursi!",
                "style": "warm hearty laugh turning into sharp punchline comparing seasonal reps to guests borrowing a seat",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 35,
                "gapAfterMs": 100,
                "punch": ["musiman", "suara", "kursi"],
            },
        ],
    },
]


def synth_ep46_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm late-afternoon neighborhood folk acoustic groove (C-G-Am-F)."""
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
        freq = c[bar_i % 3] * (0.75 if bar_i % 2 == 1 else 1.0)
        env = np.exp(-lt * 7.0) * (1.0 - np.exp(-lt * 195.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.21 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_wakil", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep46", "Konten-46", SEGMENTS, synth_ep46_bgm, backend="auto", tempo=1.31)
