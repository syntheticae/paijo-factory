from __future__ import annotations

import asyncio
import base64
import hashlib
import json
import math
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional, Tuple

import numpy as np

try:
    from dotenv import load_dotenv
except ImportError:
    def load_dotenv(*_args: Any, **_kwargs: Any) -> bool:
        return False

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
FPS = 30
SR = 48000
MIN_SHOT_FRAMES = 45
MAX_ALLOWED_TEMPO = 1.22
TTS_MODEL = os.environ.get("PAIJO_TTS_MODEL", "gemini-3.8-flash-lite-tts")
DEFAULT_GEMINI_MODELS = ("gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts")

DEFAULT_PAIJO_VOICE = os.environ.get("PAIJO_VOICE", "id-id-assistant-1")
DEFAULT_TOLE_VOICE = os.environ.get("TOLE_VOICE", "id-id-podcaster-1")


class GeminiQuotaError(RuntimeError):
    """Raised when Gemini TTS daily quota, billing/auth, or persistent rate limit blocks synthesis."""


def _mask_api_key(key: str) -> str:
    k = key.strip()
    return f"{k[:10]}...{k[-4:]}" if len(k) >= 16 else "***"


def load_gemini_api_keys() -> List[str]:
    """Collect deduplicated Gemini API keys from GEMINI_API_KEYS and GEMINI_API_KEY."""
    raw = ",".join(
        part
        for part in (
            os.environ.get("GEMINI_API_KEYS", ""),
            os.environ.get("GEMINI_API_KEY", ""),
        )
        if part
    )
    keys: List[str] = []
    seen = set()
    for tok in re.split(r"[\s,;]+", raw):
        k = tok.strip()
        if k and k not in seen:
            seen.add(k)
            keys.append(k)
    return keys

EDGE_VOICE_PRESETS: Dict[str, Dict[str, str]] = {
    "paijo": {"voice": "id-ID-ArdiNeural", "pitch": "-7Hz", "rate": "-4%"},
    "tole": {"voice": "id-ID-ArdiNeural", "pitch": "+11Hz", "rate": "+8%"},
}


def run_cmd(cmd: List[str]) -> str:
    res = subprocess.run(cmd, check=True, capture_output=True, text=True)
    return res.stdout.strip()


def probe_duration_ms(wav_path: Path) -> float:
    out = run_cmd(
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
        raw = (
            np.frombuffer(wf.readframes(wf.getnframes()), dtype="<i2").astype(np.float32)
            / 32768.0
        )
    arr = raw.reshape(-1, ch)
    return np.repeat(arr, 2, axis=1) if ch == 1 else arr[:, :2]


def clamp01(v: float) -> float:
    return max(0.0, min(1.0, v))


def _extract_audio_b64(obj: Any) -> Optional[str]:
    if isinstance(obj, dict):
        if obj.get("type") == "audio" and isinstance(obj.get("data"), str) and obj["data"]:
            return obj["data"]
        for v in obj.values():
            found = _extract_audio_b64(v)
            if found:
                return found
    elif isinstance(obj, list):
        for item in obj:
            found = _extract_audio_b64(item)
            if found:
                return found
    return None


def synth_clause_gemini(
    api_key: str,
    cache_dir: Path,
    text: str,
    style: str,
    voice: str,
    out_wav: Path,
    model: str = TTS_MODEL,
    fail_fast_on_429: bool = False,
) -> None:
    """Synthesize a single scene clause via v1beta Interactions REST POST + SHA1 WAV cache."""
    cache_dir.mkdir(parents=True, exist_ok=True)
    key_payload = json.dumps(
        {"model": model, "voice": voice, "style": style, "text": text},
        sort_keys=True,
        ensure_ascii=False,
    )
    cache_path = cache_dir / f"{hashlib.sha1(key_payload.encode('utf-8')).hexdigest()[:16]}.wav"
    if cache_path.exists() and cache_path.stat().st_size > 1000:
        print(f"[TTS] Cache hit ({cache_path.stem}, {model}) for '{text[:36]}'", flush=True)
        out_wav.write_bytes(cache_path.read_bytes())
        return

    print(f"[TTS] Calling {model} voice={voice} for '{text[:36]}'...", flush=True)
    url = "https://generativelanguage.googleapis.com/v1beta/interactions"
    payload = json.dumps(
        {
            "model": model,
            "input": [
                {
                    "type": "user_input",
                    "content": [
                        {
                            "type": "text",
                            "text": text,
                            "annotations": [{"type": "speech_metadata", "style": style}],
                        }
                    ],
                }
            ],
            "response_format": {
                "type": "audio",
                "mime_type": "audio/wav",
                "sample_rate": 24000,
            },
            "generation_config": {"speech_config": [{"voice": voice}]},
        }
    ).encode("utf-8")

    last_err: Optional[Exception] = None
    for attempt in range(3):
        req = urllib.request.Request(
            url,
            data=payload,
            headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
        )
        try:
            with urllib.request.urlopen(req, timeout=35) as resp:
                resp_json = json.loads(resp.read().decode("utf-8"))
            b64_data = _extract_audio_b64(resp_json.get("steps", [])) or _extract_audio_b64(
                resp_json.get("outputs", [])
            )
            if not b64_data:
                raise RuntimeError(f"Empty audio in {model} response keys={list(resp_json.keys())}")
            wav_bytes = base64.b64decode(b64_data)
            cache_path.write_bytes(wav_bytes)
            out_wav.write_bytes(wav_bytes)
            time.sleep(1.0)
            return
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode("utf-8", errors="replace")
            low = err_body.lower()
            if exc.code in (401, 403):
                raise GeminiQuotaError(
                    f"Gemini auth/access HTTP {exc.code} for {model}: {err_body[:200]}"
                ) from exc
            if exc.code == 429:
                if fail_fast_on_429 or any(
                    tok in low
                    for tok in ("per day", "requestsperday", "daily", "limit: 0", "exhausted your capacity")
                ):
                    raise GeminiQuotaError(
                        f"Quota/rate limited for {model}: {err_body[:240]}"
                    ) from exc
                ra = exc.headers.get("Retry-After")
                wait_sec = min(25.0, float(int(ra)) + 2.0) if (ra and str(ra).isdigit()) else 18.0
                if attempt == 2:
                    raise GeminiQuotaError(
                        f"Gemini 429 persisted for {model}: {err_body[:240]}"
                    ) from exc
                last_err = RuntimeError(f"HTTP 429: {err_body[:240]}")
                print(f"[TTS] Retry {attempt + 1}/3 in {wait_sec:.0f}s after error: {last_err}", flush=True)
                time.sleep(wait_sec)
                continue
            wait_sec = 3.0
            last_err = RuntimeError(f"HTTP {exc.code}: {err_body[:240]}")
            print(f"[TTS] Retry {attempt + 1}/3 in {wait_sec:.0f}s after error: {last_err}", flush=True)
            time.sleep(wait_sec)
            continue
        except Exception as exc:
            last_err = exc

        print(f"[TTS] Retry {attempt + 1}/3 in 3s after error: {last_err}", flush=True)
        time.sleep(3.0)
    raise RuntimeError(f"Gemini TTS ({model}) failed after 3 retries: {last_err}")


EDGE_VOCATIVE_COMMA_RE = re.compile(
    r"\s*,\s+(?=(?:Le|Jo|Mas|Bang|Pak|Bu|Bro|Bos|Cuy|Coy|Kang|Mbak|Dik|Nak|Neng)\b)",
    re.IGNORECASE,
)


def sanitize_for_edge_tts(text: str) -> str:
    """Strip Gemini tags & commas directly before vocatives while keeping expressive pauses."""
    cleaned = re.sub(r"<[^>]+>", " ", text)
    cleaned = EDGE_VOCATIVE_COMMA_RE.sub(" ", cleaned)
    return re.sub(r"\s+", " ", cleaned).strip()


def synth_clause_edge(
    cache_dir: Path,
    text: str,
    speaker: str,
    out_wav: Path,
    rate_override: Optional[str] = None,
    pitch_override: Optional[str] = None,
) -> None:
    """Synthesize a single scene clause via zero-setup edge-tts + SHA1 WAV cache."""
    import edge_tts

    preset = EDGE_VOICE_PRESETS.get(speaker, EDGE_VOICE_PRESETS["paijo"])
    voice = preset["voice"]
    rate = rate_override or preset["rate"]
    pitch = pitch_override or preset["pitch"]
    clean_text = sanitize_for_edge_tts(text)

    cache_dir.mkdir(parents=True, exist_ok=True)
    key_payload = json.dumps(
        {"model": "edge-tts", "voice": voice, "rate": rate, "pitch": pitch, "text": clean_text},
        sort_keys=True,
        ensure_ascii=False,
    )
    cache_path = cache_dir / f"{hashlib.sha1(key_payload.encode('utf-8')).hexdigest()[:16]}.wav"
    if cache_path.exists() and cache_path.stat().st_size > 1000:
        print(f"[EDGE-TTS] Cache hit ({cache_path.stem}) for '{clean_text[:36]}'", flush=True)
        out_wav.write_bytes(cache_path.read_bytes())
        return

    print(f"[EDGE-TTS] Calling {voice} ({rate}, {pitch}) for '{clean_text[:36]}'...", flush=True)
    last_err: Optional[Exception] = None
    mp3_path = out_wav.with_suffix(".edge.mp3")
    for attempt in range(5):
        try:
            async def _save() -> None:
                comm = edge_tts.Communicate(clean_text, voice=voice, rate=rate, pitch=pitch)
                await comm.save(str(mp3_path))

            asyncio.run(_save())
            if not mp3_path.exists() or mp3_path.stat().st_size < 400:
                raise RuntimeError("Empty audio returned by edge-tts")
            run_cmd(
                ["ffmpeg", "-y", "-i", str(mp3_path), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(cache_path)]
            )
            mp3_path.unlink(missing_ok=True)
            out_wav.write_bytes(cache_path.read_bytes())
            return
        except Exception as exc:
            last_err = exc
            print(f"[EDGE-TTS] Retry {attempt + 1}/5 in 2.5s after error: {last_err}", flush=True)
            time.sleep(2.5)
    mp3_path.unlink(missing_ok=True)
    raise RuntimeError(f"edge-tts failed after 5 retries: {last_err}")


def detect_speech_bounds_ms(wav_path: Path) -> Tuple[float, float, float]:
    mono, sr = read_wav_mono(wav_path)
    total_ms = (len(mono) / float(sr)) * 1000.0
    win = max(1, int(0.010 * sr))
    rms_vals = np.array(
        [
            float(np.sqrt(np.mean(mono[i * win : (i + 1) * win] ** 2)))
            for i in range(max(1, len(mono) // win))
        ],
        dtype=np.float32,
    )
    peak = float(np.max(rms_vals)) if len(rms_vals) else 0.0
    if peak < 1e-5:
        return 0.0, total_ms, total_ms
    active = np.where(rms_vals >= max(peak * (10.0 ** (-38.0 / 20.0)), 0.004))[0]
    if len(active) == 0:
        return 0.0, total_ms, total_ms
    s_ms = max(0.0, float(active[0]) * 10.0 - 45.0)
    e_ms = min(total_ms, float(active[-1] + 1) * 10.0 + 95.0)
    return s_ms, max(s_ms + 90.0, e_ms), total_ms


def align_words_energy_guided(
    display: str, speech_wav: Path, tts_text: Optional[str] = None
) -> List[Dict[str, Any]]:
    words = [tok for tok in display.split() if tok.strip()]
    mono, sr = read_wav_mono(speech_wav)
    dur_ms = (len(mono) / float(sr)) * 1000.0
    if not words or dur_ms <= 10.0:
        return []
    win = max(1, int(0.010 * sr))
    rms = np.array(
        [
            float(np.sqrt(np.mean(mono[i * win : (i + 1) * win] ** 2)))
            for i in range(max(1, len(mono) // win))
        ],
        dtype=np.float32,
    )
    peak = float(np.max(rms)) if len(rms) else 1.0

    def tok_w(t: str) -> float:
        cl = re.sub(r"[^a-zA-Z0-9]", "", t.lower())
        w = (
            max(
                1.0,
                float(len(re.findall(r"[aeiouy]+", cl)))
                + len(re.findall(r"\d", cl)) * 1.4,
            )
            if cl
            else 0.5
        )
        return w + (0.45 if t.endswith((",", "...", "!", "?")) else 0.0)

    def tag_w(tag: str) -> float:
        tl = tag.lower()
        if "laugh" in tl:
            return 5.2
        if "pause" in tl:
            return 2.4
        if "gasp" in tl or "sigh" in tl:
            return 1.8
        return 1.0

    raw_tokens = re.findall(r"<[^>]+>|\S+", tts_text) if tts_text else list(words)
    parsed: List[Tuple[str, str, float]] = []
    for tok in raw_tokens:
        if tok.startswith("<") and tok.endswith(">"):
            parsed.append(("tag", tok, tag_w(tok)))
        else:
            parsed.append(("word", tok, tok_w(tok)))

    onset_idx = 0
    if parsed and parsed[0][0] == "tag" and "laugh" in parsed[0][1].lower():
        thresh = max(peak * 0.14, 0.004)
        hi = min(len(rms) - 20, 190)
        lo = min(hi, 35)
        dip_start: Optional[int] = None
        seen_energy = False
        for i in range(0, hi):
            if rms[i] >= thresh:
                seen_energy = True
                if i >= lo and dip_start is not None and (i - dip_start) >= 4:
                    onset_idx = i
                    break
                dip_start = None
            elif seen_energy and i >= lo and dip_start is None:
                dip_start = i
        if onset_idx > 0:
            parsed = parsed[1:]

    sub_rms = rms[onset_idx:] if onset_idx < len(rms) - 10 else rms
    if onset_idx >= len(rms) - 10:
        onset_idx = 0
    offset_ms = float(onset_idx) * 10.0

    cum = np.concatenate(
        (
            [0.0],
            np.cumsum(np.maximum(0.08, np.minimum(1.0, sub_rms / max(1e-4, peak * 0.22)))),
        )
    )
    cum = cum / max(1e-6, cum[-1])

    def frac_ms(f: float) -> float:
        return offset_ms + float(np.interp(clamp01(f), cum, np.arange(len(cum)))) * 10.0

    word_count_in_parsed = sum(1 for k, _, _ in parsed if k == "word")
    if word_count_in_parsed != len(words):
        # Fallback cleanly: align display words over post-onset audio while keeping leading tag gap if onset_idx == 0.
        lead_tags = []
        for k, _, w in parsed:
            if k == "tag":
                lead_tags.append(("tag", "", w))
            else:
                break
        parsed = lead_tags + [("word", dw, tok_w(dw)) for dw in words]

    total_w = sum(w for _, _, w in parsed) or 1.0
    cur_w, out, disp_idx = 0.0, [], 0
    for kind, _, w in parsed:
        s_ms = frac_ms(cur_w / total_w)
        cur_w += w
        e_ms = max(s_ms + 70.0, frac_ms(cur_w / total_w))
        if kind == "word" and disp_idx < len(words):
            tok = words[disp_idx]
            disp_idx += 1
            out.append(
                {
                    "display": tok,
                    "clean": re.sub(r"[^a-z0-9]", "", tok.lower()),
                    "startMs": round(s_ms, 1),
                    "endMs": round(min(dur_ms, e_ms), 1),
                }
            )
    return out


def compute_lipsync_curves(
    dialogue_arr: np.ndarray, total_frames: int
) -> Tuple[List[float], List[float], List[float]]:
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


def run_episode_audio_pipeline(
    episode_tag: str,
    episode_code: str,
    segments: List[Dict[str, Any]],
    synth_bgm_fn: Callable[[float, Dict[str, Dict[str, Any]], Path], None],
    tempo: float = 1.0,
    backend: str = "auto",
) -> None:
    if backend not in ("auto", "gemini", "edge"):
        raise ValueError(f"Unsupported TTS backend: {backend}")
    if tempo > MAX_ALLOWED_TEMPO:
        raise ValueError(
            f"tempo={tempo} exceeds hard limit {MAX_ALLOWED_TEMPO} (shorten script instead of speeding up voice)"
        )

    total_words = sum(
        len(re.sub(r"<[^>]+>", "", c.get("tts", "")).split())
        for seg in segments
        if seg.get("speaker") != "none"
        for c in seg.get("clauses", [])
    )
    if total_words > 150:
        print(
            f"[TTS-WARN] {episode_code} has {total_words} spoken words (> 150 target); tighten copy to keep pacing natural.",
            flush=True,
        )

    load_dotenv(ROOT / ".env", override=False)
    timeline_out = ROOT / "src" / "data" / f"{episode_tag}_timeline.json"
    captions_out = ROOT / "src" / "data" / f"{episode_tag}_captions.json"
    dialogue_wav = AUDIO_DIR / f"{episode_tag}_dialogue.wav"
    bgm_wav = AUDIO_DIR / f"{episode_tag}_bgm.wav"
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    timeline_out.parent.mkdir(parents=True, exist_ok=True)

    if "--bgm-only" in sys.argv:
        if not timeline_out.exists():
            raise FileNotFoundError(f"Missing timeline JSON for --bgm-only: {timeline_out}")
        tl = json.loads(timeline_out.read_text(encoding="utf-8"))
        tf = int(tl["totalFrames"])
        synth_bgm_fn(tf / float(FPS), {s["id"]: s for s in tl["scenes"]}, bgm_wav)
        print(
            json.dumps(
                {
                    "episode": episode_code,
                    "mode": "bgm_only",
                    "totalFrames": tf,
                    "bgmWav": str(bgm_wav),
                },
                indent=2,
            )
        )
        return

    api_keys = load_gemini_api_keys()
    env_override = os.environ.get("PAIJO_TTS_BACKEND", "").strip().lower()
    effective_backend = env_override if (backend == "auto" and env_override in ("auto", "gemini", "edge")) else backend

    candidates: List[Tuple[str, str]] = []
    if effective_backend == "gemini":
        if not api_keys:
            raise RuntimeError("GEMINI_API_KEYS / GEMINI_API_KEY belum diset di .env.")
        candidates.append(("gemini", TTS_MODEL))
    elif effective_backend == "edge":
        candidates.append(("edge", "edge-tts"))
    else:
        if api_keys:
            seen: List[str] = []
            env_model = os.environ.get("PAIJO_TTS_MODEL", "").strip()
            for m in ([env_model] if env_model else []) + list(DEFAULT_GEMINI_MODELS):
                if m and m not in seen:
                    seen.append(m)
                    candidates.append(("gemini", m))
        candidates.append(("edge", "edge-tts"))

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        active_backend = ""
        active_model = ""
        paijo_voice = DEFAULT_PAIJO_VOICE
        tole_voice = DEFAULT_TOLE_VOICE

        # Pre-synthesis consistency gate: all clauses in one episode lock onto one consistent backend.
        for cand_backend, cand_model in candidates:
            cache_dir = (
                ROOT / "out" / "tts_cache" / (episode_tag if cand_backend == "gemini" else f"{episode_tag}_edge")
            )
            if cand_backend == "gemini":
                c_paijo_voice, c_tole_voice = DEFAULT_PAIJO_VOICE, DEFAULT_TOLE_VOICE
            else:
                c_paijo_voice = "id-ID-ArdiNeural (-7Hz,-4%)"
                c_tole_voice = "id-ID-ArdiNeural (+11Hz,+8%)"

            key_info = f" pool={len(api_keys)} keys" if cand_backend == "gemini" else ""
            print(
                f"[TTS] Trying backend={cand_backend} model={cand_model}{key_info} (Paijo={c_paijo_voice}, Tole={c_tole_voice})",
                flush=True,
            )
            exhausted_keys: set[int] = set()
            key_idx = 0
            try:
                for seg in segments:
                    sid, speaker = seg["id"], seg["speaker"]
                    if speaker == "none":
                        continue
                    voice = c_paijo_voice if speaker == "paijo" else c_tole_voice
                    for c_idx, clause in enumerate(seg["clauses"]):
                        raw_wav = tmp / f"{sid}_{c_idx}_raw.wav"
                        if cand_backend == "edge":
                            synth_clause_edge(
                                cache_dir,
                                clause["tts"],
                                speaker,
                                raw_wav,
                                clause.get("edgeRate"),
                                clause.get("edgePitch"),
                            )
                        else:
                            while len(exhausted_keys) < len(api_keys):
                                if key_idx in exhausted_keys:
                                    key_idx = next(i for i in range(len(api_keys)) if i not in exhausted_keys)
                                try:
                                    synth_clause_gemini(
                                        api_keys[key_idx],
                                        cache_dir,
                                        clause["tts"],
                                        clause["style"],
                                        voice,
                                        raw_wav,
                                        model=cand_model,
                                        fail_fast_on_429=(len(exhausted_keys) + 1 < len(api_keys)),
                                    )
                                    break
                                except GeminiQuotaError as key_exc:
                                    exhausted_keys.add(key_idx)
                                    print(
                                        f"[TTS-KEY] Key #{key_idx + 1}/{len(api_keys)} ({_mask_api_key(api_keys[key_idx])}) unavailable for {cand_model}; rotating... ({key_exc})",
                                        flush=True,
                                    )
                                    if len(exhausted_keys) >= len(api_keys):
                                        raise GeminiQuotaError(
                                            f"All {len(api_keys)} Gemini API key(s) exhausted/unavailable for {cand_model}: {key_exc}"
                                        ) from key_exc
                                    key_idx = next(i for i in range(len(api_keys)) if i not in exhausted_keys)
                active_backend = cand_backend
                active_model = cand_model
                paijo_voice = c_paijo_voice
                tole_voice = c_tole_voice
                break
            except GeminiQuotaError as exc:
                if len(candidates) > 1:
                    print(
                        f"[TTS-AUTO] {cand_model} unavailable ({exc}); falling back to next candidate...",
                        flush=True,
                    )
                    continue
                raise

        if not active_backend:
            raise RuntimeError("No TTS backend succeeded for all clauses.")

        print(
            f"[TTS] Locked Backend={active_backend} Model={active_model}, Voices -> Paijo={paijo_voice}, Tole={tole_voice}",
            flush=True,
        )

        segment_wavs, captions, scenes_meta = [], [], []
        cumulative_ms = 0.0

        for seg in segments:
            sid, speaker = seg["id"], seg["speaker"]
            scene_start_ms = cumulative_ms
            if speaker == "none":
                dur_ms = float(seg["silentDurationSec"]) * 1000.0
                sil_wav = tmp / f"{sid}_sil.wav"
                write_wav_stereo(
                    sil_wav, np.zeros((int(round((dur_ms / 1000.0) * SR)), 2), dtype=np.float32)
                )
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

            if active_backend == "edge":
                eq = (
                    "highpass=f=82,equalizer=f=210:t=q:w=1.2:g=2.4,equalizer=f=3100:t=q:w=1.4:g=1.4"
                    if speaker == "paijo"
                    else "highpass=f=110,equalizer=f=3400:t=q:w=1.3:g=2.4"
                )
            else:
                eq = (
                    "highpass=f=82,equalizer=f=210:t=q:w=1.2:g=2.0,equalizer=f=3100:t=q:w=1.4:g=1.8"
                    if speaker == "paijo"
                    else "highpass=f=105,equalizer=f=3400:t=q:w=1.3:g=2.2"
                )
            for c_idx, clause in enumerate(seg["clauses"]):
                raw_wav = tmp / f"{sid}_{c_idx}_raw.wav"
                speech_wav = tmp / f"{sid}_{c_idx}_speech.wav"
                pad_wav = tmp / f"{sid}_{c_idx}_pad.wav"
                lead_ms, tail_ms, _ = detect_speech_bounds_ms(raw_wav)
                fade_out = max(0.0, (max(90.0, tail_ms - lead_ms) - 14.0) / 1000.0)
                tempo_filter = f"atempo={tempo:.4f}," if abs(tempo - 1.0) > 1e-3 else ""
                speech_af = (
                    f"atrim=start={lead_ms / 1000.0:.4f}:end={tail_ms / 1000.0:.4f},"
                    f"asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.010,afade=t=out:st={fade_out:.4f}:d=0.012,"
                    f"{tempo_filter}{eq},acompressor=threshold=-17dB:ratio=3:attack=5:release=60:makeup=2,alimiter=limit=-1.5dB"
                )
                run_cmd(
                    ["ffmpeg", "-y", "-i", str(raw_wav), "-af", speech_af, "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(speech_wav)]
                )
                lead_pad = float(clause.get("leadPadMs", 0.0))
                pad_parts = (
                    [f"adelay={int(round(lead_pad))}|{int(round(lead_pad))}"] if lead_pad > 0 else []
                ) + [f"apad=pad_dur={float(clause['gapAfterMs']) / 1000.0:.4f}"]
                run_cmd(
                    ["ffmpeg", "-y", "-i", str(speech_wav), "-af", ",".join(pad_parts), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(pad_wav)]
                )
                seg_dur = probe_duration_ms(pad_wav)
                segment_wavs.append(pad_wav)
                punch_set = {p.lower() for p in clause.get("punch", [])}
                c_start = cumulative_ms + lead_pad
                for w in align_words_energy_guided(clause["display"], speech_wav, tts_text=clause["tts"]):
                    ws, we = c_start + w["startMs"], c_start + w["endMs"]
                    captions.append(
                        {
                            "text": w["display"],
                            "clean": w["clean"],
                            "sceneId": sid,
                            "speaker": speaker,
                            "startMs": round(max(cumulative_ms, ws), 1),
                            "endMs": round(min(cumulative_ms + seg_dur, max(ws + 65.0, we)), 1),
                            "highlight": "punch" if w["clean"] in punch_set else "accent",
                        }
                    )
                cumulative_ms += seg_dur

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
            "\n".join(f"file '{p.as_posix()}'" for p in segment_wavs), encoding="utf-8"
        )
        run_cmd(
            ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(dialogue_wav)]
        )

    active_dir = AUDIO_DIR / "active"
    active_dir.mkdir(parents=True, exist_ok=True)
    active_flac = active_dir / f"{episode_tag}_dialogue.flac"
    run_cmd(
        ["ffmpeg", "-y", "-i", str(dialogue_wav), "-c:a", "flac", "-compression_level", "8", str(active_flac)]
    )

    dialogue_arr = read_wav_stereo(dialogue_wav)
    total_frames = int(math.ceil((len(dialogue_arr) / float(SR)) * FPS))
    cursor = 0
    for idx, sc in enumerate(scenes_meta):
        dur_f = max(
            MIN_SHOT_FRAMES,
            (int(round((sc["endMs"] / 1000.0) * FPS)) - cursor)
            if idx + 1 < len(scenes_meta)
            else (total_frames - cursor),
        )
        sc["startFrame"], sc["durationFrames"] = cursor, dur_f
        cursor += dur_f
    total_frames = cursor

    mouth_env, mouth_o, mouth_wide = compute_lipsync_curves(dialogue_arr, total_frames)
    synth_bgm_fn(total_frames / float(FPS), {s["id"]: s for s in scenes_meta}, bgm_wav)

    timeline = {
        "episode": episode_code,
        "fps": FPS,
        "totalFrames": total_frames,
        "durationSec": round(total_frames / float(FPS), 2),
        "ttsBackend": active_backend,
        "ttsModel": active_model,
        "voices": {"paijo": paijo_voice, "tole": tole_voice},
        "scenes": scenes_meta,
        "mouthEnvelope": mouth_env,
        "mouthO": mouth_o,
        "mouthWide": mouth_wide,
    }
    timeline_out.write_text(json.dumps(timeline, indent=2), encoding="utf-8")
    captions_out.write_text(json.dumps(captions, indent=2, ensure_ascii=False), encoding="utf-8")
    print(
        json.dumps(
            {
                "episode": episode_code,
                "ttsBackend": active_backend,
                "ttsModel": active_model,
                "totalFrames": total_frames,
                "durationSec": timeline["durationSec"],
                "captionCount": len(captions),
                "minSceneFrames": min(s["durationFrames"] for s in scenes_meta),
                "voices": timeline["voices"],
            },
            indent=2,
        )
    )
