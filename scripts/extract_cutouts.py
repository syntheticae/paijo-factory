from __future__ import annotations

import json
from collections import deque
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "assets" / "raw_ep01"
BG_OUT = ROOT / "public" / "bg"
SPRITE_OUT = ROOT / "public" / "sprites"
QA_OUT = ROOT / "out" / "sprites_qa_proof.png"

PAIRS: List[Tuple[str, str]] = [
    ("paijo_smug", "paijo_smug_talk"),
    ("paijo_sideeye", "paijo_sideeye_talk"),
    ("tole_lecture", "tole_lecture_talk"),
    ("tole_point", "tole_point_closed"),
]

SINGLES: List[str] = [
    "paijo_laugh",
    "tole_panic",
]


def _binary_dilate(mask: np.ndarray, radius: int) -> np.ndarray:
    h, w = mask.shape
    padded = np.pad(mask, radius, mode="constant", constant_values=False)
    out = np.zeros_like(mask, dtype=bool)
    for dy in range(-radius, radius + 1):
        for dx in range(-radius, radius + 1):
            if dy * dy + dx * dx <= radius * radius + 1:
                out |= padded[
                    radius + dy : radius + dy + h,
                    radius + dx : radius + dx + w,
                ]
    return out


def extract_magenta_rgba(path: Path) -> Image.Image:
    img = Image.open(path).convert("RGBA")
    arr = np.array(img, dtype=np.float32)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Sample corner patches to calibrate exact generated magenta tone
    c = max(8, min(24, min(h, w) // 20))
    corners = np.concatenate(
        [
            arr[:c, :c, :3].reshape(-1, 3),
            arr[:c, -c:, :3].reshape(-1, 3),
            arr[-c:, :c, :3].reshape(-1, 3),
            arr[-c:, -c:, :3].reshape(-1, 3),
        ],
        axis=0,
    )
    bg_rgb = np.median(corners, axis=0)
    dist_bg = np.sqrt(
        (r - bg_rgb[0]) ** 2 + (g - bg_rgb[1]) ** 2 + (b - bg_rgb[2]) ** 2
    )

    chroma_gap = np.minimum(r, b) - g
    is_chroma_candidate = (
        ((r > 135) & (b > 135) & (g < 130) & (chroma_gap > 48))
        | ((dist_bg < 82) & (chroma_gap > 35))
    )

    # Border-seeded BFS flood fill so enclosed interior details are protected
    bg_mask = np.zeros((h, w), dtype=bool)
    q: deque[Tuple[int, int]] = deque()
    for x in range(w):
        for y in (0, h - 1):
            if is_chroma_candidate[y, x] and not bg_mask[y, x]:
                bg_mask[y, x] = True
                q.append((y, x))
    for y in range(1, h - 1):
        for x in (0, w - 1):
            if is_chroma_candidate[y, x] and not bg_mask[y, x]:
                bg_mask[y, x] = True
                q.append((y, x))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w:
                if not bg_mask[ny, nx] and is_chroma_candidate[ny, nx]:
                    bg_mask[ny, nx] = True
                    q.append((ny, nx))

    # Also catch very pure magenta trapped holes (e.g. between arm and torso)
    pure_holes = (r > 175) & (b > 175) & (g < 95) & (chroma_gap > 92)
    bg_mask |= pure_holes

    # Remove tiny 1-pixel opaque specks left inside background via neighbor check
    fg_mask = ~bg_mask
    fg_neighbors = (
        np.pad(fg_mask, 1)[0:h, 1 : w + 1].astype(np.int32)
        + np.pad(fg_mask, 1)[2 : h + 2, 1 : w + 1].astype(np.int32)
        + np.pad(fg_mask, 1)[1 : h + 1, 0:w].astype(np.int32)
        + np.pad(fg_mask, 1)[1 : h + 1, 2 : w + 2].astype(np.int32)
    )
    fg_mask &= fg_neighbors >= 2
    bg_mask = ~fg_mask

    # Soft alpha feathering across 2px boundary ring
    edge_ring_1 = _binary_dilate(bg_mask, 1) & fg_mask
    edge_ring_5 = _binary_dilate(bg_mask, 5) & fg_mask

    alpha = np.where(fg_mask, 255.0, 0.0)
    # Soften outermost 1px rim if it still carries slight magenta mix
    rim_spill = np.clip(chroma_gap / 95.0, 0.0, 1.0)
    alpha[edge_ring_1] = 255.0 * (1.0 - 0.65 * rim_spill[edge_ring_1])

    # Magenta despill on 5px edge band + any translucent glass magenta bleed where BOTH R & B spike over G
    # (Leaves red sash [low B] and blue shirt [low R] completely intact)
    magenta_fringe = np.maximum(0.0, np.minimum(r, b) - g - 10.0)
    sym_mask = (edge_ring_5 & (np.abs(r - b) < 90.0) & (magenta_fringe > 0.0)) | (
        fg_mask & (np.abs(r - b) < 80.0) & (np.minimum(r, b) - g > 16.0)
    )
    despill_amt = np.where(sym_mask, magenta_fringe * 1.0, 0.0)
    r = np.clip(r - despill_amt, 0.0, 255.0)
    b = np.clip(b - despill_amt, 0.0, 255.0)

    out = np.stack([r, g, b, np.clip(alpha, 0.0, 255.0)], axis=-1).astype(np.uint8)
    return Image.fromarray(out, mode="RGBA")


def save_backgrounds() -> Dict[str, Tuple[int, int]]:
    BG_OUT.mkdir(parents=True, exist_ok=True)
    sizes: Dict[str, Tuple[int, int]] = {}
    for name in ("bg_kampung_wide.png", "bg_warung_bokeh.png"):
        src = RAW_DIR / name
        if not src.exists():
            raise FileNotFoundError(f"Missing background: {src}")
        img = Image.open(src).convert("RGB")
        fitted = ImageOps.fit(img, (1080, 1920), method=Image.Resampling.LANCZOS)
        dst = BG_OUT / name
        fitted.save(dst, optimize=True)
        sizes[name] = fitted.size
    return sizes


def compute_alpha_bbox(img: Image.Image, thresh: int = 16) -> Tuple[int, int, int, int]:
    alpha = np.array(img.getchannel("A"))
    ys, xs = np.where(alpha > thresh)
    if len(xs) == 0 or len(ys) == 0:
        return (0, 0, img.width, img.height)
    pad = 8
    return (
        max(0, int(xs.min()) - pad),
        max(0, int(ys.min()) - pad),
        min(img.width, int(xs.max()) + 1 + pad),
        min(img.height, int(ys.max()) + 1 + pad),
    )


def main() -> None:
    SPRITE_OUT.mkdir(parents=True, exist_ok=True)
    bg_sizes = save_backgrounds()

    report: Dict[str, object] = {"backgrounds": bg_sizes, "pairs": {}, "singles": {}}
    proof_items: List[Tuple[str, Image.Image]] = []

    for base_name, alt_name in PAIRS:
        base_raw = RAW_DIR / f"{base_name}.png"
        alt_raw = RAW_DIR / f"{alt_name}.png"
        img_a = extract_magenta_rgba(base_raw)
        img_b = extract_magenta_rgba(alt_raw)

        if img_b.size != img_a.size:
            img_b = img_b.resize(img_a.size, Image.Resampling.LANCZOS)

        mask_a = np.array(img_a.getchannel("A")) > 20
        mask_b = np.array(img_b.getchannel("A")) > 20
        union = mask_a | mask_b
        inter = mask_a & mask_b
        iou = float(inter.sum()) / float(max(1, union.sum()))

        bbox_a = compute_alpha_bbox(img_a)
        bbox_b = compute_alpha_bbox(img_b)
        crop_box = (
            min(bbox_a[0], bbox_b[0]),
            min(bbox_a[1], bbox_b[1]),
            max(bbox_a[2], bbox_b[2]),
            max(bbox_a[3], bbox_b[3]),
        )
        crop_a = img_a.crop(crop_box)
        crop_b = img_b.crop(crop_box)
        crop_a.save(SPRITE_OUT / f"{base_name}.png", optimize=True)
        crop_b.save(SPRITE_OUT / f"{alt_name}.png", optimize=True)

        report["pairs"][f"{base_name} <-> {alt_name}"] = {
            "size": crop_a.size,
            "iou": round(iou, 4),
            "pixel_locked": iou >= 0.88,
        }
        proof_items.append((base_name, crop_a))
        proof_items.append((alt_name, crop_b))

    for name in SINGLES:
        img = extract_magenta_rgba(RAW_DIR / f"{name}.png")
        crop = img.crop(compute_alpha_bbox(img))
        crop.save(SPRITE_OUT / f"{name}.png", optimize=True)
        report["singles"][name] = {"size": crop.size}
        proof_items.append((name, crop))

    # Render composite proof sheet on warm sunny village tone (#E8B96B)
    cols = 5
    rows = 2
    tile_w, tile_h = 360, 480
    sheet = Image.new("RGB", (cols * tile_w, rows * tile_h), (232, 185, 107))
    draw = ImageDraw.Draw(sheet)
    for idx, (label, sp) in enumerate(proof_items[: cols * rows]):
        r_idx, c_idx = divmod(idx, cols)
        ox, oy = c_idx * tile_w, r_idx * tile_h
        thumb = sp.copy()
        thumb.thumbnail((tile_w - 24, tile_h - 46), Image.Resampling.LANCZOS)
        px = ox + (tile_w - thumb.width) // 2
        py = oy + (tile_h - 32 - thumb.height) // 2
        sheet.paste(thumb, (px, py), thumb)
        draw.rectangle([ox, oy + tile_h - 30, ox + tile_w, oy + tile_h], fill=(24, 24, 27))
        draw.text((ox + 10, oy + tile_h - 22), label, fill=(250, 250, 250))

    QA_OUT.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(QA_OUT, optimize=True)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
