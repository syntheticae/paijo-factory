# Paijo Render Factory (`v4.3 Pure Three.js Pixar`)

Procedural 9:16 vertical short-form animation factory (`1080x1920`, `30 fps`, `45–59.9s`) built with `@react-three/fiber`, `@remotion/three`, Remotion 4, and deterministic Python audio synthesis (`scripts/tts_pipeline.py` with multi-key Gemini TTS and free `edge-tts` fallback).

## Cloud Sharded Render Pipeline

- **Zero-leak public boundary:** Allowlist-first `.gitignore` + `scripts/preflight-public-repo.js` (`<= 5 MB` per tracked file, zero secrets or large media).
- **Audio prep:** `scripts/prepare_episode_audio.py` restores the active episode dialogue WAV from lossless `public/audio/active/ep<N>_dialogue.flac` and deterministically regenerates BGM via `--bgm-only`.
- **Sharded render:** `.github/workflows/render-episode.yml` renders `6–8` contiguous shards in parallel with Remotion, masters with `ffmpeg-skill` (`BT.709`, `-14 LUFS / <= -1 dBTP`, Reels & Shorts `check.py` = `0 FAIL`), encrypts the final MP4 using `AES-256-GCM`, and emits an unencrypted visual QA proof bundle (`qa_sheet.png` + `qa_report.json`).

## Local Verification

```bash
npm run lint
npm test
npm run preflight
```
