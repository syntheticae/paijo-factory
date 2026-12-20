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
TTS_CACHE_DIR = ROOT / "out" / "tts_cache" / "ep02"
TIMELINE_OUT = ROOT / "src" / "data" / "ep02_timeline.json"
CAPTIONS_OUT = ROOT / "src" / "data" / "ep02_captions.json"

FPS = 30
SR = 48000
MIN_SHOT_FRAMES = 45
TTS_MODEL = "gemini-3.8-flash-tts"

DEFAULT_PAIJO_VOICE = os.environ.get("PAIJO_VOICE", "Charon")
DEFAULT_TOLE_VOICE = os.environ.get("TOLE_VOICE", "Puck")

# Episode 2 — Ekonomi / UMR vs Biaya Hidup (Satir Bersih, Nol Umpatan)
SEGMENTS: List[Dict[str, Any]] = [
    {
        "id": "hook_gaji",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Jo, seriusan lo nggak pengen kerja ke kota?",
                "display": "Jo, seriusan lo nggak pengen kerja ke kota?",
                "style": "energetic young Jakarta Indonesian guy, curious and eager, natural casual tone",
                "leadPadMs": 110,
                "gapAfterMs": 95,
                "punch": ["kota"],
            },
            {
                "tts": "Gaji UMR udah lima juta sebulan loh, jauh banget dari kampung!",
                "display": "Gaji UMR udah lima juta sebulan loh, jauh banget dari kampung!",
                "style": "proud expressive city-boy Indonesian casual speech, upbeat bragging intonation",
                "gapAfterMs": 200,
                "punch": ["lima", "juta"],
            },
        ],
    },
    {
        "id": "paijo_hitung",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Wih, gede juga, Le. Sini gue bantu itung.",
                "display": "Wih, gede juga, Le. Sini gue bantu itung.",
                "style": "relaxed witty Javanese-Indonesian village guy, calm wry amusement, warm baritone",
                "leadPadMs": 90,
                "gapAfterMs": 120,
                "punch": ["itung"],
            },
            {
                "tts": "Kos, makan, ongkos, sama ngopi sebulan habis berapa?",
                "display": "Kos, makan, ongkos, sama ngopi sebulan habis berapa?",
                "style": "deadpan curious Indonesian comedy delivery, relaxed knowing smirk in voice",
                "gapAfterMs": 190,
                "punch": ["habis", "berapa"],
            },
        ],
    },
    {
        "id": "tole_biaya",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "Standar lah, Jo. Kos sejuta setengah, makan ongkos dua juta enam ratus.",
                "display": "Standar lah, Jo. Kos sejuta setengah, makan ongkos dua juta enam ratus.",
                "style": "matter-of-fact confident Jakarta guy listing monthly budget proudly",
                "leadPadMs": 90,
                "gapAfterMs": 110,
                "punch": ["sejuta", "setengah", "dua", "juta"],
            },
            {
                "tts": "Sama kopi susu biar waras tujuh ratus ribuan, wajar kan?",
                "display": "Sama kopi susu biar waras tujuh ratus ribuan, wajar kan?",
                "style": "casual expressive city lifestyle rationalization, rising questioning ending",
                "gapAfterMs": 190,
                "punch": ["kopi", "susu", "waras"],
            },
        ],
    },
    {
        "id": "paijo_skakmat",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "Bentar, kalau lima juta dipotong semua itu",
                "display": "Bentar, kalau lima juta dipotong semua itu...",
                "style": "slow knowing teasing Indonesian sarcasm, raising an eyebrow, calm warm voice",
                "leadPadMs": 350,
                "gapAfterMs": 120,
                "punch": ["lima", "juta"],
            },
            {
                "tts": "akhir bulan saldo lo cuma sisa seratus lima puluh ribu?",
                "display": "akhir bulan saldo lo cuma sisa seratus lima puluh ribu?",
                "style": "playful deadpan roast in casual Indonesian, crisp comedy punch timing",
                "gapAfterMs": 150,
                "punch": ["seratus", "lima", "puluh", "ribu"],
            },
        ],
    },
    {
        "id": "phone_mbanking",
        "speaker": "none",
        "silentDurationSec": 2.25,
        "tingOffsetFrames": 10,
    },
    {
        "id": "tole_panic",
        "speaker": "tole",
        "clauses": [
            {
                "tts": "<gasp> Eh tunggu dulu! Itu investasi gaya hidup sama relasi kerja, Jo!",
                "display": "Eh tunggu dulu! Itu investasi gaya hidup sama relasi kerja, Jo!",
                "style": "panicked flustered defensive fast Jakarta Indonesian speech, high energy embarrassment",
                "leadPadMs": 70,
                "gapAfterMs": 200,
                "punch": ["investasi", "relasi"],
            },
        ],
    },
    {
        "id": "punchline",
        "speaker": "paijo",
        "clauses": [
            {
                "tts": "<laugh> Walah, jago ngelesnya, Le! Gaji gede kalau habis buat kos sama macet, ya cuma numpang lewat!",
                "display": "Walah, jago ngelesnya, Le! Gaji gede kalau habis buat kos sama macet, ya cuma numpang lewat!",
                "style": "hearty warm amused chuckle breaking into cheerful teased explanation, lively Indonesian",
                "leadPadMs": 85,
                "gapAfterMs": 135,
                "punch": ["numpang", "lewat"],
            },
            {
                "tts": "<short pause> Yang penting bukan angka gaji, tapi berapa yang nyisa di dompet!",
                "display": "Yang penting bukan angka gaji, tapi berapa yang nyisa di dompet!",
                "style": "bright decisive Indonesian comedy punchline, satisfied grin, crisp warm ending",
                "gapAfterMs": 480,
                "punch": ["nyisa", "dompet"],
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
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", str(wav_path),
        ]
    )
    return float(out) * 1000.0


def write_wav_stereo(path: Path, data: np.ndarray, sr: int = SR) -> None:
    pcm = (np.clip(data, -0.98, 0.98) * 32767.0).astype("<i2")
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def read_wav_mono(path: Path) -> Tuple[np.ndarray, int]:
    with wave.open(str(path), "rb") as wf:
        ch, sr = wf.getnchannels(), wf.getframerate()
        raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype="<i2").astype(np.float32)
    return np.mean(raw.reshape(-1, ch) / 32768.0, axis=1), sr


def read_wav_stereo(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype="<i2").astype(np.float32) / 32768.0
    arr = raw.reshape(-1, ch)
    return np.repeat(arr, 2, axis=1) if ch == 1 else arr[:, :2]


def clamp01(v: float) -> float:
    return max(0.0, min(1.0, v))


def select_voices(client: genai.Client) -> Tuple[str, str]:
    """Select matching Episode 1 cast voices (Paijo calm warm baritone, Tole lively city youth)."""
    if "PAIJO_VOICE" in os.environ and "TOLE_VOICE" in os.environ:
        return os.environ["PAIJO_VOICE"], os.environ["TOLE_VOICE"]

    paijo_v, tole_v = DEFAULT_PAIJO_VOICE, DEFAULT_TOLE_VOICE
    try:
        resp = client.voices.list(language_code=["id-ID"], gender=["male"], page_size=50)
        voices = getattr(resp, "voices", None) or []
        if len(voices) >= 2:
            low_or_med = [v.id for v in voices if getattr(v, "pitch", "") in ("low", "medium")]
            high_or_med = [v.id for v in voices if getattr(v, "pitch", "") in ("high", "medium") and v.id not in low_or_med[:1]]
            if low_or_med and high_or_med:
                paijo_v = os.environ.get("PAIJO_VOICE", low_or_med[0])
                tole_v = os.environ.get("TOLE_VOICE", high_or_med[0])
    except Exception as exc:
        print(f"[TTS] Extended Voice Library lookup skipped ({exc}); using fallback pair.")

    print(f"[TTS] Selected voices -> Paijo={paijo_v}, Tole={tole_v}", flush=True)
    return paijo_v, tole_v


def synth_clause_gemini(client: genai.Client, text: str, style: str, voice: str, out_wav: Path) -> None:
    """Synthesize a single clause with Gemini 3.8 Flash TTS + local SHA1 WAV cache."""
    TTS_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    key_payload = json.dumps({"model": TTS_MODEL, "voice": voice, "style": style, "text": text}, sort_keys=True, ensure_ascii=False)
    cache_path = TTS_CACHE_DIR / f"{hashlib.sha1(key_payload.encode('utf-8')).hexdigest()[:16]}.wav"
    if cache_path.exists() and cache_path.stat().st_size > 1000:
        print(f"[TTS] Cache hit ({cache_path.stem}) for '{text[:36]}'", flush=True)
        out_wav.write_bytes(cache_path.read_bytes())
        return

    print(f"[TTS] Calling {TTS_MODEL} voice={voice} for '{text[:36]}'...", flush=True)
    last_err: Optional[Exception] = None
    for attempt in range(3):
        try:
            interaction = client.interactions.create(
                model=TTS_MODEL,
                input=[{"type": "user_input", "content": [{"type": "text", "text": text, "annotations": [{"type": "speech_metadata", "style": style}]}]}],
                response_format={"type": "audio", "mime_type": "audio/wav", "sample_rate": 24000},
                generation_config={"speech_config": [{"voice": voice}]},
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
            print(f"[TTS] Retry {attempt + 1}/3 after error: {exc}")
            time.sleep(2.5 * (attempt + 1))
    raise RuntimeError(f"Gemini TTS failed after 3 retries: {last_err}")


def detect_speech_bounds_ms(wav_path: Path) -> Tuple[float, float, float]:
    mono, sr = read_wav_mono(wav_path)
    total_ms = (len(mono) / float(sr)) * 1000.0
    win = max(1, int(0.010 * sr))
    rms_vals = np.array([float(np.sqrt(np.mean(mono[i * win : (i + 1) * win] ** 2))) for i in range(max(1, len(mono) // win))], dtype=np.float32)
    peak = float(np.max(rms_vals)) if len(rms_vals) else 0.0
    if peak < 1e-5:
        return 0.0, total_ms, total_ms
    active = np.where(rms_vals >= max(peak * (10.0 ** (-38.0 / 20.0)), 0.004))[0]
    if len(active) == 0:
        return 0.0, total_ms, total_ms
    s_ms = max(0.0, float(active[0]) * 10.0 - 45.0)
    e_ms = min(total_ms, float(active[-1] + 1) * 10.0 + 95.0)
    return s_ms, max(s_ms + 90.0, e_ms), total_ms


def align_words_energy_guided(display: str, speech_wav: Path) -> List[Dict[str, Any]]:
    words = [tok for tok in display.split() if tok.strip()]
    mono, sr = read_wav_mono(speech_wav)
    dur_ms = (len(mono) / float(sr)) * 1000.0
    if not words or dur_ms <= 10.0:
        return []
    win = max(1, int(0.010 * sr))
    rms = np.array([float(np.sqrt(np.mean(mono[i * win : (i + 1) * win] ** 2))) for i in range(max(1, len(mono) // win))], dtype=np.float32)
    peak = float(np.max(rms)) if len(rms) else 1.0
    cum = np.concatenate(([0.0], np.cumsum(np.maximum(0.08, np.minimum(1.0, rms / max(1e-4, peak * 0.22))))))
    cum = cum / max(1e-6, cum[-1])

    def frac_ms(f: float) -> float:
        return float(np.interp(clamp01(f), cum, np.arange(len(cum)))) * 10.0

    def tok_w(t: str) -> float:
        cl = re.sub(r"[^a-zA-Z0-9]", "", t.lower())
        w = max(1.0, float(len(re.findall(r"[aeiouy]+", cl))) + len(re.findall(r"\d", cl)) * 1.4) if cl else 0.5
        return w + (0.45 if t.endswith((",", "...", "!", "?")) else 0.0)

    weights = [tok_w(w) for w in words]
    total_w = sum(weights) or 1.0
    cur_w, out = 0.0, []
    for tok, w in zip(words, weights):
        s_ms = frac_ms(cur_w / total_w)
        cur_w += w
        e_ms = max(s_ms + 70.0, frac_ms(cur_w / total_w))
        out.append({"display": tok, "clean": re.sub(r"[^a-z0-9]", "", tok.lower()), "startMs": round(s_ms, 1), "endMs": round(min(dur_ms, e_ms), 1)})
    return out


def synth_ep02_bgm(total_sec: float, scene_map: Dict[str, Dict[str, Any]]) -> None:
    """Synthesize warm cheerful kampung acoustic G-D-Em-C guitar pluck BGM + afternoon breeze."""
    n_bgm = int(round((total_sec + 1.0) * SR))
    beat_sec = 0.40
    chords = [
        (196.00, 246.94, 293.66),
        (146.83, 185.00, 220.00),
        (164.81, 196.00, 246.94),
        (130.81, 164.81, 196.00),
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
        env = np.exp(-lt * 6.5) * (1.0 - np.exp(-lt * 160.0))
        pluck = 0.58 * np.sin(2 * np.pi * freq * lt) + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 10.0) + 0.14 * np.sin(2 * np.pi * (c[0] * 0.5) * lt)
        bgm_mono[s_idx:e_idx] += pluck * env * 0.105

    rng = np.random.default_rng(102)
    breeze = np.convolve(rng.normal(0, 0.0030, n_bgm).astype(np.float32), np.ones(12, dtype=np.float32) / 12.0, mode="same")
    for chirp_t in (3.1, 10.4, 19.8, 31.5, 42.0):
        cs, cl = int(chirp_t * SR), int(0.14 * SR)
        if cs + cl < n_bgm:
            ct = np.arange(cl) / SR
            cf = 2450.0 + 700.0 * np.sin(2 * np.pi * 12.0 * ct)
            bgm_mono[cs : cs + cl] += np.sin(2 * np.pi * cf * ct) * (np.sin(np.pi * (ct / 0.14)) ** 2) * 0.017

    bgm = np.stack([bgm_mono + breeze, bgm_mono * 0.96 - breeze * 0.5], axis=-1)
    for key, factor in (("paijo_skakmat", 0.14), ("phone_mbanking", 0.18)):
        sc = scene_map[key]
        a = int((sc["startFrame"] / FPS) * SR)
        b = min(len(bgm), a + int(1.6 * SR))
        bgm[a:b] *= factor
    fade_n = int(0.8 * SR)
    bgm[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]
    write_wav_stereo(AUDIO_DIR / "ep02_bgm.wav", bgm)


def compute_lipsync_curves(dialogue_arr: np.ndarray, total_frames: int) -> Tuple[List[float], List[float], List[float]]:
    mono = np.mean(dialogue_arr, axis=1)
    spf = SR // FPS
    raw_rms, raw_o, raw_w = [], [], []
    freqs = np.fft.rfftfreq(spf, d=1.0 / SR)
    mask_o = (freqs >= 250.0) & (freqs <= 750.0)
    mask_w = (freqs >= 1200.0) & (freqs <= 3400.0)
    hann = np.hanning(spf).astype(np.float32)

    for f in range(total_frames):
        a, b = f * spf, (f + 1) * spf
        if b <= len(mono):
            chunk = mono[a:b]
            rms = float(np.sqrt(np.mean(chunk ** 2)))
            spec = np.abs(np.fft.rfft(chunk * hann)) + 1e-6
            tot = float(np.sum(spec))
            raw_o.append(float(np.sum(spec[mask_o])) / tot)
            raw_w.append(float(np.sum(spec[mask_w])) / tot)
        else:
            rms = 0.0
            raw_o.append(0.0)
            raw_w.append(0.0)
        raw_rms.append(rms)

    nonzero = [v for v in raw_rms if v > 0.004]
    ref_peak = float(np.percentile(nonzero, 90)) if nonzero else 0.1
    mouth_env, mouth_o, mouth_wide = [], [], []
    pm, po, pw = 0.0, 0.0, 0.0
    for rms, o_r, w_r in zip(raw_rms, raw_o, raw_w):
        norm = clamp01((rms - 0.007) / max(0.02, ref_peak - 0.007))
        sm = pm * 0.20 + norm * 0.80 if norm > pm else pm * 0.45 + norm * 0.55
        ro = clamp01((o_r - 0.20) / 0.35) * min(1.0, sm * 1.15) * 0.72
        rw = clamp01((w_r - 0.16) / 0.32) * min(1.0, sm * 1.15) * 0.68
        po, pw, pm = po * 0.35 + ro * 0.65, pw * 0.35 + rw * 0.65, sm
        mouth_env.append(round(sm, 3))
        mouth_o.append(round(po, 3))
        mouth_wide.append(round(pw, 3))
    return mouth_env, mouth_o, mouth_wide


def main() -> None:
    load_dotenv(ROOT / ".env")
    if not os.environ.get("GEMINI_API_KEY", "").strip():
        raise RuntimeError("GEMINI_API_KEY belum diset di .env.")
    client = genai.Client(http_options={"api_version": "v1beta", "timeout": 35_000})
    paijo_voice, tole_voice = select_voices(client)
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    TIMELINE_OUT.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        segment_wavs, captions, scenes_meta = [], [], []
        cumulative_ms = 0.0

        for seg in SEGMENTS:
            sid, speaker = seg["id"], seg["speaker"]
            scene_start_ms = cumulative_ms
            if speaker == "none":
                dur_ms = float(seg["silentDurationSec"]) * 1000.0
                sil_wav = tmp / f"{sid}_sil.wav"
                write_wav_stereo(sil_wav, np.zeros((int(round((dur_ms / 1000.0) * SR)), 2), dtype=np.float32))
                segment_wavs.append(sil_wav)
                cumulative_ms += dur_ms
                scenes_meta.append({"id": sid, "speaker": "none", "startMs": round(scene_start_ms, 1), "endMs": round(cumulative_ms, 1), "tingOffsetFrames": int(seg["tingOffsetFrames"])})
                continue

            voice = paijo_voice if speaker == "paijo" else tole_voice
            eq = "highpass=f=82,equalizer=f=210:t=q:w=1.2:g=2.0,equalizer=f=3100:t=q:w=1.4:g=1.8" if speaker == "paijo" else "highpass=f=105,equalizer=f=3400:t=q:w=1.3:g=2.2"
            for c_idx, clause in enumerate(seg["clauses"]):
                raw_wav, speech_wav, pad_wav = tmp / f"{sid}_{c_idx}_raw.wav", tmp / f"{sid}_{c_idx}_speech.wav", tmp / f"{sid}_{c_idx}_pad.wav"
                synth_clause_gemini(client, clause["tts"], clause["style"], voice, raw_wav)
                lead_ms, tail_ms, _ = detect_speech_bounds_ms(raw_wav)
                fade_out = max(0.0, (max(90.0, tail_ms - lead_ms) - 14.0) / 1000.0)
                speech_af = f"atrim=start={lead_ms / 1000.0:.4f}:end={tail_ms / 1000.0:.4f},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.010,afade=t=out:st={fade_out:.4f}:d=0.012,{eq},acompressor=threshold=-17dB:ratio=3:attack=5:release=60:makeup=2,alimiter=limit=-1.5dB"
                _run(["ffmpeg", "-y", "-i", str(raw_wav), "-af", speech_af, "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(speech_wav)])

                lead_pad = float(clause.get("leadPadMs", 0.0))
                pad_parts = ([f"adelay={int(round(lead_pad))}|{int(round(lead_pad))}"] if lead_pad > 0 else []) + [f"apad=pad_dur={float(clause['gapAfterMs']) / 1000.0:.4f}"]
                _run(["ffmpeg", "-y", "-i", str(speech_wav), "-af", ",".join(pad_parts), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(pad_wav)])

                seg_dur = probe_duration_ms(pad_wav)
                segment_wavs.append(pad_wav)
                punch_set = {p.lower() for p in clause.get("punch", [])}
                c_start = cumulative_ms + lead_pad
                for w in align_words_energy_guided(clause["display"], speech_wav):
                    ws, we = c_start + w["startMs"], c_start + w["endMs"]
                    captions.append({"text": w["display"], "clean": w["clean"], "sceneId": sid, "speaker": speaker, "startMs": round(max(cumulative_ms, ws), 1), "endMs": round(min(cumulative_ms + seg_dur, max(ws + 65.0, we)), 1), "highlight": "punch" if w["clean"] in punch_set else "accent"})
                cumulative_ms += seg_dur

            scenes_meta.append({"id": sid, "speaker": speaker, "startMs": round(scene_start_ms, 1), "endMs": round(cumulative_ms, 1)})

        concat_txt = tmp / "concat.txt"
        concat_txt.write_text("\n".join(f"file '{p.as_posix()}'" for p in segment_wavs), encoding="utf-8")
        dialogue_wav = AUDIO_DIR / "ep02_dialogue.wav"
        _run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(dialogue_wav)])

    dialogue_arr = read_wav_stereo(dialogue_wav)
    total_frames = int(math.ceil((len(dialogue_arr) / float(SR)) * FPS))
    cursor = 0
    for idx, sc in enumerate(scenes_meta):
        dur_f = max(MIN_SHOT_FRAMES, (int(round((sc["endMs"] / 1000.0) * FPS)) - cursor) if idx + 1 < len(scenes_meta) else (total_frames - cursor))
        sc["startFrame"], sc["durationFrames"] = cursor, dur_f
        cursor += dur_f
    total_frames = cursor

    mouth_env, mouth_o, mouth_wide = compute_lipsync_curves(dialogue_arr, total_frames)
    synth_ep02_bgm(total_frames / float(FPS), {s["id"]: s for s in scenes_meta})

    timeline = {"episode": "Konten-2", "fps": FPS, "totalFrames": total_frames, "durationSec": round(total_frames / float(FPS), 2), "ttsModel": TTS_MODEL, "voices": {"paijo": paijo_voice, "tole": tole_voice}, "scenes": scenes_meta, "mouthEnvelope": mouth_env, "mouthO": mouth_o, "mouthWide": mouth_wide}
    TIMELINE_OUT.write_text(json.dumps(timeline, indent=2), encoding="utf-8")
    CAPTIONS_OUT.write_text(json.dumps(captions, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps({"totalFrames": total_frames, "durationSec": timeline["durationSec"], "captionCount": len(captions), "minSceneFrames": min(s["durationFrames"] for s in scenes_meta), "voices": timeline["voices"]}, indent=2))


if __name__ == "__main__":
    main()
