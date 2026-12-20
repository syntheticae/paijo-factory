"""Compute contiguous render shards (6-8) and midpoint diagnostic stills (s0..sN) from Paijo episode timeline JSON."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent


def compute_shards(total_frames: int, shard_count: int) -> list[dict]:
    if total_frames < 1:
        raise ValueError(f"total_frames must be >= 1, got {total_frames}")
    if shard_count < 6 or shard_count > 8:
        raise ValueError(f"shard_count must be between 6 and 8, got {shard_count}")

    base = total_frames // shard_count
    rem = total_frames % shard_count
    shards: list[dict] = []
    cursor = 0
    for idx in range(shard_count):
        count = base + (1 if idx < rem else 0)
        start = cursor
        end = start + count - 1
        shards.append(
            {
                "index": idx,
                "startFrame": start,
                "endFrame": end,
                "frameCount": count,
            }
        )
        cursor = end + 1

    # Strict coverage invariant: zero gaps, zero overlaps.
    assert cursor == total_frames, f"Coverage mismatch: {cursor} != {total_frames}"
    assert shards[0]["startFrame"] == 0
    assert shards[-1]["endFrame"] == total_frames - 1
    for i in range(1, len(shards)):
        assert shards[i]["startFrame"] == shards[i - 1]["endFrame"] + 1
    return shards


def compute_stills(timeline: dict) -> list[dict]:
    total_frames = int(timeline["totalFrames"])
    scenes = timeline.get("scenes") or []
    stills: list[dict] = []
    if scenes:
        for i, sc in enumerate(scenes):
            start = int(sc["startFrame"])
            dur = int(sc.get("durationFrames", 45))
            mid = max(0, min(total_frames - 1, start + (dur // 2)))
            stills.append({"id": f"s{i}", "frame": mid, "sceneId": sc.get("id", f"s{i}")})
    else:
        for i in range(7):
            frac = (i + 0.5) / 7.0
            frame = max(0, min(total_frames - 1, round(frac * (total_frames - 1))))
            stills.append({"id": f"s{i}", "frame": frame, "sceneId": f"s{i}"})
    return stills


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--episode", required=True)
    parser.add_argument("--composition", required=True)
    parser.add_argument("--konten", required=True, type=int)
    parser.add_argument("--shards", type=int, default=8)
    parser.add_argument("--mode", choices=["full", "stills"], default="full")
    parser.add_argument("--smoke-test", action="store_true")
    parser.add_argument("--timeline", default="")
    args = parser.parse_args()

    ep = args.episode.strip().lower()
    if not re.fullmatch(r"ep\d+", ep):
        raise ValueError(f"Unsafe episode id: {ep!r}")
    if not re.fullmatch(r"[A-Za-z0-9_-]+", args.composition):
        raise ValueError(f"Unsafe composition id: {args.composition!r}")
    if args.konten < 1:
        raise ValueError(f"konten must be >= 1, got {args.konten}")

    timeline_path = Path(args.timeline) if args.timeline else (ROOT_DIR / "src" / "data" / f"{ep}_timeline.json")
    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))

    fps = int(timeline["fps"])
    total_frames = int(timeline["totalFrames"])
    total_sec = float(timeline.get("durationSec") or timeline.get("totalDurationSec") or (total_frames / float(fps)))
    scenes = timeline.get("scenes") or []
    min_scene_frames = min((int(s.get("durationFrames", 0)) for s in scenes), default=0)

    if fps != 30:
        raise ValueError(f"Expected fps=30, got {fps}")
    if total_frames < 1200:
        raise ValueError(f"Episode too short for Format 1: {total_frames} frames (< 1200)")
    if total_sec > 59.9:
        raise ValueError(f"Episode too long for Format 1: {total_sec}s (> 59.9s)")
    if scenes and min_scene_frames < 45:
        raise ValueError(f"Scene duration violates >= 45 frames invariant: min={min_scene_frames}")

    ep_num = ep[2:]
    output_filename = f"SmokeTest_Ep{ep_num}.mp4" if args.smoke_test else f"Konten-{args.konten}.mp4"
    shards = compute_shards(total_frames, args.shards) if args.mode == "full" else []
    stills = compute_stills(timeline)

    print(
        json.dumps(
            {
                "episode": ep,
                "compositionId": args.composition,
                "kontenNumber": args.konten,
                "smokeTest": bool(args.smoke_test),
                "outputFilename": output_filename,
                "fps": fps,
                "totalFrames": total_frames,
                "durationSec": round(total_sec, 2),
                "minSceneFrames": min_scene_frames,
                "shards": shards,
                "stills": stills,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
