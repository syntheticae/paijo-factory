from __future__ import annotations

import base64
import hashlib
import json
import math
import os
import re
import subprocess
import tempfile
import time
import wave
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import numpy as np
from dotenv import load_dotenv
from google import genai

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
TTS_CACHE_DIR = ROOT / "out" / "tts_cache" / "ep01"
TIMELINE_OUT = ROOT / "src" / "data" / "ep01_timeline.json"
CAPTIONS_OUT = ROOT / "src" / "data" / "ep01_captions.json"

FPS = 30
SR = 48000
MIN_SHOT_FRAMES = 45
TTS_MODEL = "gemini-3.8-flash-tts"

DEFAULT_PAIJO_VOICE = os.environ.get("PAIJO_VOICE", "Charon")
DEFAULT_TOLE_VOICE = os.environ.get("TOLE_VOICE", "Puck")

# Expressive clause-level Indonesian comedy acting script (clean satire, zero profanity)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_tenda",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, serius itu tetangga lo sampai minjem duit puluhan juta",
                "display": "Jo, serius itu tetangga lo sampai minjem duit puluhan juta",
                "style": "energetic young Jakarta Indonesian guy, amazed, curious, slightly fast natural casual tone",
                "leadPadMs": 120,
                "gapAfterMs": 95,
                "punch": ["puluhan", "juta"],
            },
            {
                "tts": "cuma buat tenda segede gini sama sound yang bikin gelas getar?",
                "display": "cuma buat tenda segede gini sama sound yang bikin gelas getar?",
                "style": "incredulous expressive city-boy Indonesian casual speech, rising questioning intonation",
                "gapAfterMs": 220,
                "punch": ["tenda", "getar"],
            },
        ],
    },
    {
        "id": "paijo_reality",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Lah, baru tahu ya, Le? Di kampung ini emang ada penyakit lama.",
                "display": "Lah, baru tahu ya, Le? Di kampung ini emang ada penyakit lama.",
                "style": "relaxed witty Javanese-Indonesian village guy, calm wry amusement, warm conversational baritone",
                "leadPadMs": 90,
                "gapAfterMs": 135,
                "punch": ["penyakit", "lama"],
            },
            {
                "tts": "Mending dompet masuk UGD tiga tahun, yang penting omongan tetangga aman sentosa.",
                "display": "Mending dompet masuk UGD tiga tahun, yang penting omongan tetangga aman sentosa.",
                "style": "deadpan sarcastic Indonesian comedy delivery, relaxed knowing smirk in voice",
                "gapAfterMs": 210,
                "punch": ["UGD", "aman", "sentosa"],
            },
        ],
    },
    {
        "id": "tole_lecture",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Waduh, gak masuk akal banget sih! Di kota tuh orang udah rasional, Jo.",
                "display": "Waduh, gak masuk akal banget sih! Di kota tuh orang udah rasional, Jo.",
                "style": "animated young Jakarta guy lecturing proudly, confident and slightly smug",
                "leadPadMs": 90,
                "gapAfterMs": 120,
                "punch": ["rasional"],
            },
            {
                "tts": "Gak ada tuh rela utang gede-gedean cuma demi gengsi doang!",
                "display": "Gak ada tuh rela utang gede-gedean cuma demi gengsi doang!",
                "style": "emphatic expressive Indonesian casual rant, confident finality",
                "gapAfterMs": 200,
                "punch": ["gengsi"],
            },
        ],
    },
    {
        "id": "paijo_roast",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Oh iya? Ngomong-ngong, HP kamera tiga yang kemarin lo pamerin di Story itu",
                "display": "Oh iya? Ngomong-ngong, HP kamera tiga yang kemarin lo pamerin di Story itu...",
                "style": "slow knowing teasing Indonesian sarcasm, raising an eyebrow, calm warm voice",
                "leadPadMs": 450,  # Room for comedy bass-drop + 3D side-eye pupil glide
                "gapAfterMs": 140,
                "punch": ["Story"],
            },
            {
                "tts": "belinya lunas apa masih kenalan sama Mbak-mbak CS tiap tanggal lima?",
                "display": "belinya lunas apa masih kenalan sama Mbak-mbak CS tiap tanggal lima?",
                "style": "playful deadpan roast in casual Indonesian, crisp comedy timing",
                "gapAfterMs": 200,
                "punch": ["lunas", "CS", "tanggal", "lima"],
            },
        ],
    },
    {
        "id": "phone_notif",
        "speaker": "none",
        "silentDurationSec": 2.15,  # 65 frames >= 45f clean 3D macro phone insert
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh tunggu dulu! Itu kan investasi produktivitas konten, Jo!",
                "display": "Eh tunggu dulu! Itu kan... investasi produktivitas konten, Jo!",
                "style": "panicked flustered defensive fast Jakarta Indonesian speech, high energy embarrassment",
                "leadPadMs": 70,
                "gapAfterMs": 310,
                "punch": ["investasi", "konten"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Walah, sama aja kali, Le! Kampung utang tenda biar dilihat tetangga, kota cicil HP biar dilihat follower.",
                "display": "Walah, sama aja kali, Le! Kampung utang tenda biar dilihat tetangga, kota cicil HP biar dilihat follower.",
                "style": "hearty warm amused chuckle breaking into cheerful teased explanation, lively Indonesian",
                "leadPadMs": 90,
                "gapAfterMs": 145,
                "punch": ["tetangga", "follower"],
            },
            {
                "tts": "<short pause> Beda panggung doang, sama-sama ngutang demi gengsi!",
                "display": "Beda panggung doang, sama-sama ngutang demi gengsi!",
                "style": "bright decisive Indonesian comedy punchline, satisfied grin, clear ending",
                "gapAfterMs": 1150,
                "punch": ["gengsi"],
            },
        ],
    },
]


def _run(cmd: List[str]) -> str:
    res = subprocess.run(cmd, check=True, capture_output=True, text=True)
    return res.stdout.strip()


def probe_duration_ms(wav_path: Path) -> float:
    out = _run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(wav_path),
        ]
    )
    return float(out) * 1000.0


def write_wav_stereo(path: Path, data: np.ndarray, sr: int = SR) -> None:
    clipped = np.clip(data, -0.98, 0.98)
    pcm = (clipped * 32767.0).astype("<i2")
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def read_wav_mono(path: Path) -> Tuple[np.ndarray, int]:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        sr = wf.getframerate()
        raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype="<i2").astype(np.float32)
    arr = raw.reshape(-1, ch) / 32768.0
    mono = np.mean(arr, axis=1)
    return mono, sr


def read_wav_stereo(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype="<i2").astype(np.float32) / 32768.0
    arr = raw.reshape(-1, ch)
    if ch == 1:
        return np.repeat(arr, 2, axis=1)
    return arr[:, :2]


def select_voices(client: genai.Client) -> Tuple[str, str]:
    """Select contrasting Indonesian/studio male voices for Paijo (calm warm) & Tole (lively youth)."""
    if "PAIJO_VOICE" in os.environ and "TOLE_VOICE" in os.environ:
        return os.environ["PAIJO_VOICE"], os.environ["TOLE_VOICE"]

    paijo_v = DEFAULT_PAIJO_VOICE
    tole_v = DEFAULT_TOLE_VOICE
    try:
        resp = client.voices.list(language_code=["id-ID"], gender=["male"], page_size=50)
        voices = getattr(resp, "voices", None) or []
        if len(voices) >= 2:
            # Log discovered Indonesian voices; prefer studio or distinctly pitched pair
            ids = [(v.id, getattr(v, "display_name", ""), getattr(v, "pitch", "")) for v in voices]
            print(f"[TTS] Extended Voice Library id-ID male count={len(ids)}: {ids[:6]}")
            low_or_med = [v.id for v in voices if getattr(v, "pitch", "") in ("low", "medium")]
            high_or_med = [v.id for v in voices if getattr(v, "pitch", "") in ("high", "medium") and v.id not in low_or_med[:1]]
            if low_or_med and high_or_med:
                paijo_v = os.environ.get("PAIJO_VOICE", low_or_med[0])
                tole_v = os.environ.get("TOLE_VOICE", high_or_med[0])
    except Exception as exc:
        print(f"[TTS] Extended Voice Library lookup skipped ({exc}); using prebuilt pair.")

    print(f"[TTS] Selected voices -> Paijo={paijo_v}, Tole={tole_v}", flush=True)
    return paijo_v, tole_v


def synth_clause_gemini(
    client: genai.Client,
    text: str,
    style: str,
    voice: str,
    out_wav: Path,
) -> None:
    """Synthesize a single comedic clause with Gemini 3.8 Flash TTS and local WAV cache."""
    TTS_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    key_payload = json.dumps(
        {"model": TTS_MODEL, "voice": voice, "style": style, "text": text},
        sort_keys=True,
        ensure_ascii=False,
    )
    cache_hash = hashlib.sha1(key_payload.encode("utf-8")).hexdigest()[:16]
    cache_path = TTS_CACHE_DIR / f"{cache_hash}.wav"

    if cache_path.exists() and cache_path.stat().st_size > 1000:
        print(f"[TTS] Cache hit ({cache_hash}) for '{text[:36]}'", flush=True)
        out_wav.write_bytes(cache_path.read_bytes())
        return

    print(f"[TTS] Calling {TTS_MODEL} voice={voice} for '{text[:36]}'...", flush=True)

    last_err: Optional[Exception] = None
    for attempt in range(3):
        try:
            interaction = client.interactions.create(
                model=TTS_MODEL,
                input=[
                    {
                        "type": "user_input",
                        "content": [
                            {
                                "type": "text",
                                "text": text,
                                "annotations": [
                                    {
                                        "type": "speech_metadata",
                                        "style": style,
                                    }
                                ],
                            }
                        ],
                    }
                ],
                response_format={
                    "type": "audio",
                    "mime_type": "audio/wav",
                    "sample_rate": 24000,
                },
                generation_config={
                    "speech_config": [
                        {"voice": voice},
                    ]
                },
            )
            audio_out = getattr(interaction, "output_audio", None)
            if not audio_out or not getattr(audio_out, "data", None):
                raise RuntimeError("Empty audio response from gemini-3.8-flash-tts")
            wav_bytes = base64.b64decode(audio_out.data)
            cache_path.write_bytes(wav_bytes)
            out_wav.write_bytes(wav_bytes)
            return
        except Exception as exc:
            last_err = exc
            wait_s = 2.5 * (attempt + 1)
            print(f"[TTS] Retry {attempt + 1}/3 for '{text[:30]}...' after error: {exc}")
            time.sleep(wait_s)

    raise RuntimeError(f"Gemini TTS failed after 3 retries: {last_err}")


def detect_speech_bounds_ms(wav_path: Path) -> Tuple[float, float, float]:
    """Detect tight active speech onset/offset using -38 dB RMS threshold."""
    mono, sr = read_wav_mono(wav_path)
    total_ms = (len(mono) / float(sr)) * 1000.0
    win = max(1, int(0.010 * sr))
    n_win = max(1, len(mono) // win)
    rms_vals = np.array(
        [float(np.sqrt(np.mean(mono[i * win : (i + 1) * win] ** 2))) for i in range(n_win)],
        dtype=np.float32,
    )
    peak = float(np.max(rms_vals)) if len(rms_vals) else 0.0
    if peak < 1e-5:
        return 0.0, total_ms, total_ms

    thresh = max(peak * (10.0 ** (-38.0 / 20.0)), 0.004)
    active = np.where(rms_vals >= thresh)[0]
    if len(active) == 0:
        return 0.0, total_ms, total_ms

    start_ms = max(0.0, float(active[0]) * 10.0 - 45.0)
    end_ms = min(total_ms, float(active[-1] + 1) * 10.0 + 95.0)
    return start_ms, max(start_ms + 90.0, end_ms), total_ms


def _count_syllable_weight(token: str) -> float:
    clean = re.sub(r"[^a-zA-Z0-9]", "", token.lower())
    if not clean:
        return 0.5
    vowel_groups = len(re.findall(r"[aeiouy]+", clean))
    digits = len(re.findall(r"\d", clean))
    w = max(1.0, float(vowel_groups) + digits * 1.4)
    # Slight pause/breath allowance on clause punctuation
    if token.endswith((",", "...", "!", "?")):
        w += 0.45
    return w


def align_words_energy_guided(display: str, speech_wav: Path) -> List[Dict[str, Any]]:
    """Distribute canonical display words proportionally across voiced energy in the WAV."""
    words = [tok for tok in display.split() if tok.strip()]
    mono, sr = read_wav_mono(speech_wav)
    dur_ms = (len(mono) / float(sr)) * 1000.0
    if not words or dur_ms <= 10.0:
        return []

    win = max(1, int(0.010 * sr))
    n_win = max(1, len(mono) // win)
    rms = np.array(
        [float(np.sqrt(np.mean(mono[i * win : (i + 1) * win] ** 2))) for i in range(n_win)],
        dtype=np.float32,
    )
    peak = float(np.max(rms)) if len(rms) else 1.0
    voiced_activity = np.maximum(0.08, np.minimum(1.0, rms / max(1e-4, peak * 0.22)))
    cum_energy = np.cumsum(voiced_activity)
    cum_energy = np.concatenate(([0.0], cum_energy / max(1e-6, cum_energy[-1])))

    def energy_frac_to_ms(frac: float) -> float:
        pos = float(np.interp(clamp01(frac), cum_energy, np.arange(len(cum_energy))))
        return pos * 10.0

    weights = [_count_syllable_weight(w) for w in words]
    total_w = sum(weights) or 1.0
    cur_w = 0.0
    out: List[Dict[str, Any]] = []
    for tok, w in zip(words, weights):
        s_ms = energy_frac_to_ms(cur_w / total_w)
        cur_w += w
        e_ms = max(s_ms + 70.0, energy_frac_to_ms(cur_w / total_w))
        out.append(
            {
                "display": tok,
                "clean": re.sub(r"[^a-z0-9]", "", tok.lower()),
                "startMs": round(s_ms, 1),
                "endMs": round(min(dur_ms, e_ms), 1),
            }
        )
    return out


def clamp01(v: float) -> float:
    return max(0.0, min(1.0, v))


def synth_sfx(total_sec: float, scene_map: Dict[str, Dict[str, Any]]) -> None:
    """Synthesize warm kampung acoustic pluck BGM, breezy ambience, bird chirps & comedy SFX."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    t_bgm = np.arange(n_bgm) / SR
    beat_sec = 0.42
    chords = [
        (261.63, 329.63, 392.00),
        (196.00, 246.94, 392.00),
        (220.00, 261.63, 329.63),
        (174.61, 220.00, 349.23),
    ]
    bgm_mono = np.zeros_like(t_bgm)
    for bar_i in range(int(total_sec / beat_sec) + 4):
        s_idx = int(bar_i * beat_sec * SR)
        e_idx = min(n_bgm, int((bar_i + 1) * beat_sec * SR))
        if s_idx >= n_bgm:
            break
        lt = np.arange(e_idx - s_idx) / SR
        c = chords[(bar_i // 4) % 4]
        note_freq = c[bar_i % 3] * (2.0 if bar_i % 2 == 1 else 1.0)
        # Warm nylon-guitar pluck envelope with soft woody body harmonic
        env = np.exp(-lt * 6.8) * (1.0 - np.exp(-lt * 160.0))
        pluck = (
            0.58 * np.sin(2 * np.pi * note_freq * lt)
            + 0.22 * np.sin(2 * np.pi * note_freq * 2.0 * lt) * np.exp(-lt * 10.0)
            + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        )
        bgm_mono[s_idx:e_idx] += pluck * env * 0.105

    # Soft afternoon village breeze + subtle distant bird chirps
    rng = np.random.default_rng(77)
    breeze_raw = rng.normal(0, 0.0032, n_bgm).astype(np.float32)
    breeze = np.convolve(breeze_raw, np.ones(12, dtype=np.float32) / 12.0, mode="same")
    for chirp_t in (2.2, 8.8, 17.5, 29.0, 41.2):
        cs = int(chirp_t * SR)
        cl = int(0.14 * SR)
        if cs + cl < n_bgm:
            ct = np.arange(cl) / SR
            cf = 2400.0 + 750.0 * np.sin(2 * np.pi * 12.0 * ct)
            c_env = np.sin(np.pi * (ct / 0.14)) ** 2
            bgm_mono[cs : cs + cl] += np.sin(2 * np.pi * cf * ct) * c_env * 0.018

    bgm = np.stack([bgm_mono + breeze, bgm_mono * 0.96 - breeze * 0.5], axis=-1)

    for key, factor in (("paijo_roast", 0.14), ("phone_notif", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(AUDIO_DIR / "ep01_bgm.wav", bgm)

    # Distant muffled hajatan bass thump (4.0s loop)
    t_hb = np.arange(int(4.0 * SR)) / SR
    hb = np.zeros_like(t_hb)
    for k in range(8):
        t0 = k * 0.5
        mask = (t_hb >= t0) & (t_hb < t0 + 0.34)
        lt = t_hb[mask] - t0
        freq = 95.0 * np.exp(-lt * 8.0) + 46.0
        hb[mask] += np.sin(2 * np.pi * freq * lt) * np.exp(-lt * 10.0) * 0.34
    write_wav_stereo(AUDIO_DIR / "sfx_hajatan_bass.wav", np.stack([hb, hb], axis=-1))

    # Tea sip accent
    t_sip = np.arange(int(0.5 * SR)) / SR
    env_sip = np.sin(np.pi * (t_sip / 0.5)) ** 1.6
    sip = rng.normal(0, 1.0, len(t_sip)) * np.sin(2 * np.pi * 1150 * t_sip) * env_sip * 0.16
    write_wav_stereo(AUDIO_DIR / "sfx_sip.wav", np.stack([sip, sip], axis=-1))

    # Punchy comedy vine-boom bass drop
    t_bd = np.arange(int(0.68 * SR)) / SR
    bd_freq = 175.0 * np.exp(-t_bd * 6.0) + 33.0
    bd_hit = np.sin(2 * np.pi * np.cumsum(bd_freq) / SR) * np.exp(-t_bd * 4.1)
    bd_sub = np.sin(2 * np.pi * 52.0 * t_bd) * np.exp(-t_bd * 3.6) * 0.35
    bd = (bd_hit * 0.58 + bd_sub) * 0.92
    write_wav_stereo(AUDIO_DIR / "sfx_bass_drop.wav", np.stack([bd, bd], axis=-1))

    # Crisp smartphone notification double-chime TING
    t_tg = np.arange(int(0.95 * SR)) / SR
    tg = (
        0.42 * np.sin(2 * np.pi * 1567.98 * t_tg) * np.exp(-t_tg * 7.2)
        + 0.32 * np.sin(2 * np.pi * 2093.00 * t_tg) * np.exp(-np.maximum(0, t_tg - 0.08) * 7.8) * (t_tg >= 0.08)
        + 0.12 * np.sin(2 * np.pi * 3135.96 * t_tg) * np.exp(-np.maximum(0, t_tg - 0.08) * 11.0) * (t_tg >= 0.08)
    )
    write_wav_stereo(AUDIO_DIR / "sfx_phone_ting.wav", np.stack([tg, tg], axis=-1))

    # Warm cheerful outro guitar/marimba sting
    t_out = np.arange(int(1.15 * SR)) / SR
    out_sig = np.zeros_like(t_out)
    for idx, f_hz in enumerate((523.25, 659.25, 783.99, 1046.50)):
        t0 = idx * 0.07
        mask = t_out >= t0
        lt = t_out[mask] - t0
        out_sig[mask] += np.sin(2 * np.pi * f_hz * lt) * np.exp(-lt * 4.5) * 0.22
    write_wav_stereo(AUDIO_DIR / "sfx_outro_sting.wav", np.stack([out_sig, out_sig], axis=-1))


def compute_lipsync_curves(dialogue_arr: np.ndarray, total_frames: int) -> Tuple[List[float], List[float], List[float]]:
    """Compute smoothed 30fps jaw openness (mouthEnvelope) + spectral mouthO & mouthWide curves."""
    mono = np.mean(dialogue_arr, axis=1)
    spf = SR // FPS
    raw_rms: List[float] = []
    raw_o_ratio: List[float] = []
    raw_w_ratio: List[float] = []

    freqs = np.fft.rfftfreq(spf, d=1.0 / SR)
    mask_o = (freqs >= 250.0) & (freqs <= 750.0)
    mask_w = (freqs >= 1200.0) & (freqs <= 3400.0)
    hann = np.hanning(spf).astype(np.float32)

    for f in range(total_frames):
        a = f * spf
        b = a + spf
        if b <= len(mono):
            chunk = mono[a:b]
            rms = float(np.sqrt(np.mean(chunk ** 2)))
            spec = np.abs(np.fft.rfft(chunk * hann)) + 1e-6
            tot_e = float(np.sum(spec))
            o_e = float(np.sum(spec[mask_o])) / tot_e
            w_e = float(np.sum(spec[mask_w])) / tot_e
        else:
            rms, o_e, w_e = 0.0, 0.0, 0.0
        raw_rms.append(rms)
        raw_o_ratio.append(o_e)
        raw_w_ratio.append(w_e)

    nonzero = [v for v in raw_rms if v > 0.004]
    ref_peak = float(np.percentile(nonzero, 90)) if nonzero else 0.1

    mouth_env: List[float] = []
    mouth_o: List[float] = []
    mouth_wide: List[float] = []
    prev_m, prev_o, prev_w = 0.0, 0.0, 0.0

    for rms, o_r, w_r in zip(raw_rms, raw_o_ratio, raw_w_ratio):
        norm = max(0.0, min(1.0, (rms - 0.007) / max(0.02, ref_peak - 0.007)))
        sm = prev_m * 0.20 + norm * 0.80 if norm > prev_m else prev_m * 0.45 + norm * 0.55
        prev_m = sm

        # Vowel shaping weighted cleanly by active speech openness
        raw_o = clamp01((o_r - 0.20) / 0.35) * min(1.0, sm * 1.15) * 0.72
        raw_w = clamp01((w_r - 0.16) / 0.32) * min(1.0, sm * 1.15) * 0.68
        so = prev_o * 0.35 + raw_o * 0.65
        sw = prev_w * 0.35 + raw_w * 0.65
        prev_o, prev_w = so, sw

        mouth_env.append(round(sm, 3))
        mouth_o.append(round(so, 3))
        mouth_wide.append(round(sw, 3))

    return mouth_env, mouth_o, mouth_wide


def main() -> None:
    load_dotenv(ROOT / ".env")
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key or "your_free_ai_studio" in api_key:
        raise RuntimeError(
            "GEMINI_API_KEY belum diset di D:\\Project\\Facebook\\Paijo\\.env.\n"
            "Dapatkan API key gratis di https://aistudio.google.com/apikey lalu simpan ke .env."
        )

    client = genai.Client(http_options={"api_version": "v1beta", "timeout": 35_000})
    paijo_voice, tole_voice = select_voices(client)

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    TIMELINE_OUT.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        segment_wavs: List[Path] = []
        captions: List[Dict[str, Any]] = []
        scenes_meta: List[Dict[str, Any]] = []
        cumulative_ms = 0.0

        for seg in SEGMENTS:
            sid = seg["id"]
            speaker = seg["speaker"]
            scene_start_ms = cumulative_ms

            if speaker == "none":
                dur_ms = float(seg["silentDurationSec"]) * 1000.0
                sil_wav = tmp / f"{sid}_sil.wav"
                sil_samples = np.zeros((int(round((dur_ms / 1000.0) * SR)), 2), dtype=np.float32)
                write_wav_stereo(sil_wav, sil_samples)
                segment_wavs.append(sil_wav)
                cumulative_ms += dur_ms
                scenes_meta.append(
                    {
                        "id": sid,
                        "speaker": "none",
                        "startMs": round(scene_start_ms, 1),
                        "endMs": round(cumulative_ms, 1),
                        "tingOffsetFrames": int(seg["tingOffsetFrames"]),
                    }
                )
                continue

            voice = paijo_voice if speaker == "paijo" else tole_voice

            for c_idx, clause in enumerate(seg["clauses"]):
                raw_wav = tmp / f"{sid}_{c_idx}_raw.wav"
                speech_only_wav = tmp / f"{sid}_{c_idx}_speech.wav"
                padded_wav = tmp / f"{sid}_{c_idx}_pad.wav"

                synth_clause_gemini(
                    client,
                    text=clause["tts"],
                    style=clause["style"],
                    voice=voice,
                    out_wav=raw_wav,
                )
                lead_trim_ms, tail_end_ms, _ = detect_speech_bounds_ms(raw_wav)
                speech_dur_ms = max(90.0, tail_end_ms - lead_trim_ms)
                lead_pad_ms = float(clause.get("leadPadMs", 0.0))
                gap_after_ms = float(clause["gapAfterMs"])

                # Warm cohesive voice presence EQ per character without pitch-shift distortion
                if speaker == "paijo":
                    eq = "highpass=f=82,equalizer=f=210:t=q:w=1.2:g=2.0,equalizer=f=3100:t=q:w=1.4:g=1.8"
                else:
                    eq = "highpass=f=105,equalizer=f=3400:t=q:w=1.3:g=2.2"

                fade_out_s = max(0.0, (speech_dur_ms - 14.0) / 1000.0)
                speech_af = [
                    f"atrim=start={lead_trim_ms / 1000.0:.4f}:end={tail_end_ms / 1000.0:.4f}",
                    "asetpts=PTS-STARTPTS",
                    "afade=t=in:st=0:d=0.010",
                    f"afade=t=out:st={fade_out_s:.4f}:d=0.012",
                    eq,
                    "acompressor=threshold=-17dB:ratio=3:attack=5:release=60:makeup=2",
                    "alimiter=limit=-1.5dB",
                ]
                _run(
                    [
                        "ffmpeg", "-y", "-i", str(raw_wav),
                        "-af", ",".join(speech_af),
                        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
                        str(speech_only_wav),
                    ]
                )

                pad_af: List[str] = []
                if lead_pad_ms > 0:
                    d_ms = int(round(lead_pad_ms))
                    pad_af.append(f"adelay={d_ms}|{d_ms}")
                pad_af.append(f"apad=pad_dur={gap_after_ms / 1000.0:.4f}")
                _run(
                    [
                        "ffmpeg", "-y", "-i", str(speech_only_wav),
                        "-af", ",".join(pad_af),
                        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
                        str(padded_wav),
                    ]
                )

                seg_dur_ms = probe_duration_ms(padded_wav)
                segment_wavs.append(padded_wav)

                aligned = align_words_energy_guided(clause["display"], speech_only_wav)

                punch_set = {p.lower() for p in clause.get("punch", [])}
                clause_speech_start = cumulative_ms + lead_pad_ms
                for w in aligned:
                    ws = clause_speech_start + w["startMs"]
                    we = clause_speech_start + w["endMs"]
                    hl = "punch" if w["clean"] in punch_set else "accent"
                    captions.append(
                        {
                            "text": w["display"],
                            "clean": w["clean"],
                            "sceneId": sid,
                            "speaker": speaker,
                            "startMs": round(max(cumulative_ms, ws), 1),
                            "endMs": round(min(cumulative_ms + seg_dur_ms, max(ws + 65.0, we)), 1),
                            "highlight": hl,
                        }
                    )

                cumulative_ms += seg_dur_ms

            scenes_meta.append(
                {
                    "id": sid,
                    "speaker": speaker,
                    "startMs": round(scene_start_ms, 1),
                    "endMs": round(cumulative_ms, 1),
                }
            )

        concat_txt = tmp / "concat.txt"
        concat_txt.write_text(
            "\n".join(f"file '{p.as_posix()}'" for p in segment_wavs),
            encoding="utf-8",
        )
        dialogue_wav = AUDIO_DIR / "ep01_dialogue.wav"
        _run(
            [
                "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt),
                "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
                str(dialogue_wav),
            ]
        )

    dialogue_arr = read_wav_stereo(dialogue_wav)
    total_sec = len(dialogue_arr) / float(SR)
    total_frames = int(math.ceil(total_sec * FPS))

    frame_cursor = 0
    for idx, sc in enumerate(scenes_meta):
        if idx + 1 < len(scenes_meta):
            next_start = int(round((sc["endMs"] / 1000.0) * FPS))
            dur_f = max(MIN_SHOT_FRAMES, next_start - frame_cursor)
        else:
            dur_f = max(MIN_SHOT_FRAMES, total_frames - frame_cursor)
        sc["startFrame"] = frame_cursor
        sc["durationFrames"] = dur_f
        frame_cursor += dur_f
        if dur_f < MIN_SHOT_FRAMES:
            raise RuntimeError(f"Scene {sc['id']} too short: {dur_f}f")

    total_frames = frame_cursor
    scene_map = {s["id"]: s for s in scenes_meta}

    mouth_env, mouth_o, mouth_wide = compute_lipsync_curves(dialogue_arr, total_frames)
    synth_sfx(total_frames / float(FPS), scene_map)

    timeline = {
        "episode": "Konten-1",
        "fps": FPS,
        "totalFrames": total_frames,
        "durationSec": round(total_frames / float(FPS), 2),
        "ttsModel": TTS_MODEL,
        "voices": {"paijo": paijo_voice, "tole": tole_voice},
        "scenes": scenes_meta,
        "mouthEnvelope": mouth_env,
        "mouthO": mouth_o,
        "mouthWide": mouth_wide,
    }
    TIMELINE_OUT.write_text(json.dumps(timeline, indent=2), encoding="utf-8")
    CAPTIONS_OUT.write_text(json.dumps(captions, indent=2, ensure_ascii=False), encoding="utf-8")

    print(
        json.dumps(
            {
                "totalFrames": total_frames,
                "durationSec": timeline["durationSec"],
                "captionCount": len(captions),
                "minSceneFrames": min(s["durationFrames"] for s in scenes_meta),
                "voices": timeline["voices"],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
