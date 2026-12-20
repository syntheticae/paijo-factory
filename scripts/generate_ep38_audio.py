from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 38 — Agen "Kosan Estetik": Sewa Rp 2,6 Juta Sebulan Demi Foto Luas, Aslinya 2x2 Meter Jendela Tembok!
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_kosan",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Aduh Jo, akhirnya aku resmi pegang kunci kosan estetik di tengah kota! Foto iklannya keren banget kayak kamar hotel butik, betah banget pasti tinggal di situ!",
                "display": "Aduh Jo, akhirnya aku resmi pegang kunci kosan estetik di tengah kota! Foto iklannya keren banget kayak kamar hotel butik, betah banget pasti tinggal di situ!",
                "style": "excited proud city-boy showing off keys to his new aesthetic boarding room",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["kunci", "estetik", "hotel"],
            },
        ],
    },
    {
        "id": "paijo_heran",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih, mantap banget kamu, Le! Kalau semewah kamar hotel begitu, luas kamarnya berapa meter terus uang sewanya berapa sebulan?",
                "display": "Wih, mantap banget kamu, Le! Kalau semewah kamar hotel begitu, luas kamarnya berapa meter terus uang sewanya berapa sebulan?",
                "style": "calm amused Javanese-Indonesian village guy asking room size and monthly rent",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["semewah", "luas", "sewanya"],
            },
        ],
    },
    {
        "id": "tole_ngeles",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Cuma dua juta enam ratus ribu sebulan, Jo, konsepnya minimalis hangat! Nggak masalah agak ringkas yang penting sudut kamarnya cakep buat foto cerita harian!",
                "display": "Cuma dua juta enam ratus ribu sebulan, Jo, konsepnya minimalis hangat! Nggak masalah agak ringkas yang penting sudut kamarnya cakep buat foto cerita harian!",
                "style": "casual city-boy prioritizing Instagrammable room corners over actual space",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["minimalis", "ringkas", "foto"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Coba baca perjanjian di hapemu, Le! Dua juta enam ratus itu belum termasuk listrik sama parkir, ukuran aslinya cuma dua kali dua meter difoto pakai lensa lebar, terus jendelanya langsung hadap tembok tetangga!",
                "display": "Coba baca perjanjian di hapemu, Le! Dua juta enam ratus itu belum termasuk listrik sama parkir, ukuran aslinya cuma dua kali dua meter difoto pakai lensa lebar, terus jendelanya langsung hadap tembok tetangga!",
                "style": "sharp deadpan Javanese-Indonesian roast exposing deceptive wide-angle kosan listing",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 55,
                "gapAfterMs": 80,
                "punch": ["listrik", "lebar", "tembok"],
            },
        ],
    },
    {
        "id": "phone_kosan",
        "speaker": "none",
        "silentDurationSec": 1.85,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, jangan bilang sempit dong, Jo! Kata agennya itu konsep kompak modern, jadi kalau haus tinggal ulur tangan dari bantal langsung nyampe pintu!",
                "display": "Eh, jangan bilang sempit dong, Jo! Kata agennya itu konsep kompak modern, jadi kalau haus tinggal ulur tangan dari bantal langsung nyampe pintu!",
                "style": "panicked defensive city-boy repeating the rental agent's absurd marketing spin",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 50,
                "gapAfterMs": 80,
                "punch": ["sempit", "kompak", "pintu"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Hebat banget agennya jualan bahasa, Le! Kamar dua kali dua dibilang kompak modern, padahal mau pakai celana aja harus miring! <short pause> Itu bukan kosan estetik, tapi lemari dikasih kasur!",
                "display": "Hebat banget agennya jualan bahasa, Le! Kamar dua kali dua dibilang kompak modern, padahal mau pakai celana aja harus miring! Itu bukan kosan estetik, tapi lemari dikasih kasur!",
                "style": "warm hearty laugh turning into crisp witty satire about tiny aesthetic boarding rooms",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 50,
                "gapAfterMs": 130,
                "punch": ["miring", "lemari", "kasur"],
            },
        ],
    },
]


def synth_ep38_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Warm playful midday acoustic bossa comedy groove (F-Dm-Gm-C)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.37
    chords = [
        (349.23, 440.00, 523.25),  # F
        (293.66, 349.23, 440.00),  # Dm
        (196.00, 233.08, 293.66),  # Gm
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
        env = np.exp(-lt * 6.9) * (1.0 - np.exp(-lt * 195.0))
        pluck = (
            0.55 * np.sin(2 * np.pi * freq * lt)
            + 0.20 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 11.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.090

    bgm = np.stack([bgm_mono, bgm_mono * 0.96], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_kosan", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    run_episode_audio_pipeline("ep38", "Konten-38", SEGMENTS, synth_ep38_bgm, backend="auto", tempo=1.23)
