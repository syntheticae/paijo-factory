from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

import numpy as np

from tts_pipeline import AUDIO_DIR, FPS, SR, run_episode_audio_pipeline, write_wav_stereo

# Episode 6 — Satir Hoaks Grup WA ("Diteruskan Berkali-Kali", Pos Ronda Senja 17:20)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_hoaks",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, gawat banget nih! Buruan cabut kulkas sama matiin Wi-Fi rumah lo sekarang juga! Gue baru dapat info A satu dari grup sebelah!",
                "display": "Jo, gawat banget nih! Buruan cabut kulkas sama matiin Wi-Fi rumah lo sekarang juga! Gue baru dapat info A satu dari grup sebelah!",
                "style": "urgent alarmed Indonesian city-boy rushing in warning a friend",
                "leadPadMs": 110,
                "gapAfterMs": 180,
                "punch": ["gawat", "cabut", "kulkas", "info"],
            },
        ],
    },
    {
        "id": "paijo_tenang",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Waduh, tenang dulu, Le. Memangnya kenapa kulkas sama Wi-Fi tiba-tiba harus dicabut? Ada badai matahari apa listriknya belum dibayar?",
                "display": "Waduh, tenang dulu, Le. Memangnya kenapa kulkas sama Wi-Fi tiba-tiba harus dicabut? Ada badai matahari apa listriknya belum dibayar?",
                "style": "calm amused Javanese-Indonesian village guy asking dry common-sense question",
                "leadPadMs": 95,
                "gapAfterMs": 180,
                "punch": ["tenang", "badai", "matahari"],
            },
        ],
    },
    {
        "id": "tole_yakin",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Serius, Jo! Katanya besok semua alat elektronik bakal korslet serentak! Ini valid banget, soalnya sudah diteruskan berkali-kali sama om dan tante di grup!",
                "display": "Serius, Jo! Katanya besok semua alat elektronik bakal korslet serentak! Ini valid banget, soalnya sudah diteruskan berkali-kali sama om dan tante di grup!",
                "style": "earnest overly trusting Indonesian city-boy defending chain forward",
                "leadPadMs": 90,
                "gapAfterMs": 180,
                "punch": ["korslet", "valid", "diteruskan"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, cuma gara-gara diteruskan berkali-kali, langsung kamu percaya tanpa cek sumbernya? Itu bukan info A satu, Le, itu karangan lama yang udah keliling sejak lima tahun lalu!",
                "display": "Bentar, cuma gara-gara diteruskan berkali-kali, langsung kamu percaya tanpa cek sumbernya? Itu bukan info A satu, Le, itu karangan lama yang udah keliling sejak lima tahun lalu!",
                "style": "sharp deadpan Javanese-Indonesian roast dismantling fake news",
                "edgeRate": "-6%",
                "edgePitch": "-8Hz",
                "leadPadMs": 320,
                "gapAfterMs": 165,
                "punch": ["percaya", "cek", "sumbernya", "karangan", "lama"],
            },
        ],
    },
    {
        "id": "phone_hoaks",
        "speaker": "none",
        "silentDurationSec": 2.20,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh, tapi kan niat gue baik, Jo! Daripada kejadian beneran, mending langsung gue kirim ke lima grup!",
                "display": "Eh, tapi kan niat gue baik, Jo! Daripada kejadian beneran, mending langsung gue kirim ke lima grup!",
                "style": "flustered panicked Indonesian city-boy making hasty excuses",
                "edgeRate": "+13%",
                "edgePitch": "+15Hz",
                "leadPadMs": 65,
                "gapAfterMs": 180,
                "punch": ["niat", "baik", "lima", "grup"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Niat baik tapi nggak cek fakta malah bikin satu RT panik bareng, Le! <short pause> Jempol boleh cepet, tapi otak juga harus ikut baca sebelum nekan tombol forward!",
                "display": "Niat baik tapi nggak cek fakta malah bikin satu RT panik bareng, Le! Jempol boleh cepet, tapi otak juga harus ikut baca sebelum nekan tombol forward!",
                "style": "warm hearty laugh turning into witty memorable Indonesian village comedy moral",
                "edgeRate": "-2%",
                "edgePitch": "-5Hz",
                "leadPadMs": 80,
                "gapAfterMs": 420,
                "punch": ["cek", "fakta", "panik", "jempol", "forward"],
            },
        ],
    },
]


def ensure_kentongan_sfx() -> None:
    """Synthesize hollow bamboo kentongan 3-hit alert SFX (48 kHz stereo)."""
    out_sfx = AUDIO_DIR / "sfx_kentongan.wav"
    if out_sfx.exists() and out_sfx.stat().st_size > 8000:
        return
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    dur_sec = 0.78
    n = int(round(dur_sec * SR))
    mono = np.zeros(n, dtype=np.float32)
    rng = np.random.default_rng(606)
    for t0 in (0.015, 0.21, 0.40):
        s_idx = int(t0 * SR)
        m_len = n - s_idx
        lt = np.arange(m_len) / SR
        body = (
            0.55 * np.sin(2 * np.pi * 685.0 * lt) * np.exp(-lt * 16.5)
            + 0.34 * np.sin(2 * np.pi * 1125.0 * lt) * np.exp(-lt * 24.0)
            + 0.16 * np.sin(2 * np.pi * 1790.0 * lt) * np.exp(-lt * 34.0)
        )
        click = rng.normal(0, 0.28, m_len).astype(np.float32) * np.exp(-lt * 160.0)
        mono[s_idx:] += (body + click) * np.minimum(1.0, lt * 600.0) * 0.58
    stereo = np.stack([mono, mono * 0.94], axis=-1)
    write_wav_stereo(out_sfx, stereo)


def synth_ep06_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]], out_path: Path) -> None:
    """Playful sunset village comedy-mystery groove (Am-F-Dm-E7 woodblock/marimba + dusk crickets)."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.36
    chords = [
        (220.00, 261.63, 329.63),  # Am
        (174.61, 220.00, 261.63),  # F
        (146.83, 174.61, 220.00),  # Dm
        (164.81, 207.65, 246.94),  # E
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
        marimba = (
            0.54 * np.sin(2 * np.pi * freq * lt)
            + 0.22 * np.sin(2 * np.pi * freq * 3.0 * lt) * np.exp(-lt * 20.0)
            + 0.16 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += marimba * env * 0.10

    t_all = np.arange(n_bgm, dtype=np.float32) / SR
    cricket_pulse = (0.5 + 0.5 * np.sin(2 * np.pi * 6.5 * t_all)) ** 2
    crickets = 0.004 * np.sin(2 * np.pi * 4120.0 * t_all) * cricket_pulse
    bgm = np.stack([bgm_mono + crickets, bgm_mono * 0.96 + crickets * 0.8], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_hoaks", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(out_path, bgm)


if __name__ == "__main__":
    ensure_kentongan_sfx()
    run_episode_audio_pipeline("ep06", "Konten-6", SEGMENTS, synth_ep06_bgm, backend="edge")
