#!/usr/bin/env python3
"""
Batch-standardize all KYIE product images referenced in src/data/products.ts.

Workflow:
1. Parse RAW_PRODUCTS in src/data/products.ts for unique /images/... paths
   (skipping non-product directories/assets such as factory, logo, banner, hero, icon, favicon).
2. Back up true originals into backups/images_raw/ (never inside public/, idempotent).
3. Read from backups/images_raw/ so repeated runs never re-compress already edited files:
   - Composite alpha onto pure #FFFFFF.
   - Conservative white threshold: background = min(R, G, B) >= 246 (preserves wool bonnets & dust boxes).
   - Filter faint 1px JPEG border noise/speckles via 3x3 neighbor density & <2px edge line guard.
   - Compute tight foreground bounding box + 4px safety padding.
   - Scale proportionally inside 82% width (984px) x 80% height (720px) on a 1200x900 (4:3) #FFFFFF canvas.
   - Atomically write JPG (quality=92) / PNG (optimize=True) back to public/images/.
"""

from __future__ import annotations

import re
import shutil
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS_TS = ROOT / "src" / "data" / "products.ts"
PUBLIC_IMAGES = ROOT / "public" / "images"
BACKUP_DIR = ROOT / "backups" / "images_raw"

CANVAS_W = 1200
CANVAS_H = 900
MAX_SUBJECT_W = 984  # 82% of 1200
MAX_SUBJECT_H = 720  # 80% of 900
BG_WHITE_MIN_RGB = 246
SAFETY_PAD_PX = 4
JPEG_QUALITY = 92

EXCLUDED_TOKENS = ("/factory/", "logo", "banner", "hero", "icon", "favicon")

SPOT_CHECK_PREFIXES = {
    "BL2301",
    "BL2302",
    "BL3501",
    "P002",
    "P003",
    "SD085",
    "SD087",
    "SD089",
    "SD090",
    "MX081",
    "AG12501",
    "AG11531",
    "AG11532",
    "AG11543",
    "AG11508",
    "AG11504",
    "JS5504",
    "ED1341",
    "ID1321",
    "ID1331",
    "ID1332",
    "TJID1301",
    "TJID1302",
}


def discover_product_images() -> list[str]:
    text = PRODUCTS_TS.read_text(encoding="utf-8")
    m = re.search(
        r'const RAW_PRODUCTS: Array<Omit<Product, "sortOrder">> = \[(.*?)\n\];',
        text,
        re.S,
    )
    if not m:
        raise RuntimeError("Could not locate RAW_PRODUCTS in src/data/products.ts")

    raw_block = m.group(1)
    paths = re.findall(r'(?:image|laserImage):\s*"(/images/[^"]+)"', raw_block)

    unique_names: list[str] = []
    seen: set[str] = set()
    for p in paths:
        lower = p.lower()
        if any(tok in lower for tok in EXCLUDED_TOKENS):
            continue
        name = p.split("/images/", 1)[1]
        if name not in seen:
            seen.add(name)
            unique_names.append(name)

    return unique_names


def to_white_rgb(src_im: Image.Image) -> Image.Image:
    im = ImageOps.exif_transpose(src_im)
    has_alpha = im.mode in ("RGBA", "LA", "PA") or (
        im.mode == "P" and "transparency" in im.info
    )
    if has_alpha:
        rgba = im.convert("RGBA")
        bg = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
        return Image.alpha_composite(bg, rgba).convert("RGB")
    return im.convert("RGB")


def filter_edge_speckles(fg: np.ndarray) -> np.ndarray:
    """Keep foreground pixels with at least 1 neighbor, plus strip faint 2px edge borders."""
    h, w = fg.shape
    cleaned = fg.copy()

    # Clear outermost 2px frame if the adjacent 2px inner strip on that edge is clean,
    # removing faint scanner/export border hairlines without cutting into subjects.
    if h > 8 and w > 8:
        if not cleaned[2:4, :].any():
            cleaned[:2, :] = False
        if not cleaned[-4:-2, :].any():
            cleaned[-2:, :] = False
        if not cleaned[:, 2:4].any():
            cleaned[:, :2] = False
        if not cleaned[:, -4:-2].any():
            cleaned[:, -2:] = False

    # Require >= 2 foreground pixels in a 3x3 window (removes isolated 1px JPEG dust).
    padded = np.pad(cleaned.astype(np.uint8), 1, mode="constant")
    nbr_sum = (
        padded[0:h, 0:w]
        + padded[0:h, 1 : w + 1]
        + padded[0:h, 2 : w + 2]
        + padded[1 : h + 1, 0:w]
        + padded[1 : h + 1, 1 : w + 1]
        + padded[1 : h + 1, 2 : w + 2]
        + padded[2 : h + 2, 0:w]
        + padded[2 : h + 2, 1 : w + 1]
        + padded[2 : h + 2, 2 : w + 2]
    )
    cleaned &= nbr_sum >= 2
    return cleaned


def find_subject_bbox(rgb: Image.Image) -> tuple[int, int, int, int]:
    arr = np.asarray(rgb, dtype=np.uint8)
    h, w, _ = arr.shape
    min_rgb = arr.min(axis=2)
    fg = filter_edge_speckles(min_rgb < BG_WHITE_MIN_RGB)

    if not fg.any():
        return (0, 0, w, h)

    row_counts = fg.sum(axis=1)
    col_counts = fg.sum(axis=0)
    # Trim edge rows/columns containing only single stray noise pixels (< 2px).
    valid_rows = np.where(row_counts >= 2)[0]
    valid_cols = np.where(col_counts >= 2)[0]
    if len(valid_rows) == 0 or len(valid_cols) == 0:
        valid_rows = np.where(row_counts > 0)[0]
        valid_cols = np.where(col_counts > 0)[0]

    y0 = max(0, int(valid_rows[0]) - SAFETY_PAD_PX)
    y1 = min(h, int(valid_rows[-1]) + 1 + SAFETY_PAD_PX)
    x0 = max(0, int(valid_cols[0]) - SAFETY_PAD_PX)
    x1 = min(w, int(valid_cols[-1]) + 1 + SAFETY_PAD_PX)
    return (x0, y0, x1, y1)


def standardize_image(name: str) -> tuple[tuple[int, int], tuple[int, int, int, int], tuple[int, int], int]:
    live_path = PUBLIC_IMAGES / name
    backup_path = BACKUP_DIR / name

    if not live_path.exists() and not backup_path.exists():
        raise FileNotFoundError(f"Missing product image: {live_path}")

    # Idempotent backup of true original
    if not backup_path.exists():
        shutil.copy2(live_path, backup_path)

    with Image.open(backup_path) as src_im:
        src_im.load()
        rgb = to_white_rgb(src_im)

    orig_size = rgb.size
    bbox = find_subject_bbox(rgb)
    cropped = rgb.crop(bbox)
    cw, ch = cropped.size

    scale = min(MAX_SUBJECT_W / cw, MAX_SUBJECT_H / ch)
    nw = max(1, round(cw * scale))
    nh = max(1, round(ch * scale))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGB", (CANVAS_W, CANVAS_H), (255, 255, 255))
    paste_x = (CANVAS_W - nw) // 2
    paste_y = (CANVAS_H - nh) // 2
    canvas.paste(resized, (paste_x, paste_y))

    tmp_path = live_path.with_name(f"{live_path.name}.tmp")
    ext = live_path.suffix.lower()
    if ext == ".png":
        canvas.save(tmp_path, format="PNG", optimize=True)
    else:
        canvas.save(
            tmp_path,
            format="JPEG",
            quality=JPEG_QUALITY,
            optimize=True,
            progressive=True,
        )
    tmp_path.replace(live_path)

    return orig_size, bbox, (nw, nh), live_path.stat().st_size


def main() -> None:
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    names = discover_product_images()
    print(f"Discovered {len(names)} unique product images in {PRODUCTS_TS.name}.")
    print(f"Originals backed up safely to {BACKUP_DIR.relative_to(ROOT)}/.\n")

    spot_rows: list[str] = []
    for name in names:
        orig_size, bbox, new_sub, out_bytes = standardize_image(name)
        stem = Path(name).stem.split("-")[0]
        if stem in SPOT_CHECK_PREFIXES:
            w_pct = new_sub[0] / CANVAS_W * 100
            h_pct = new_sub[1] / CANVAS_H * 100
            spot_rows.append(
                f"  {name:22s} | orig={orig_size[0]:4d}x{orig_size[1]:<4d} -> crop={bbox[2]-bbox[0]:4d}x{bbox[3]-bbox[1]:<4d} -> fit={new_sub[0]:3d}x{new_sub[1]:<3d} ({w_pct:4.1f}%W x {h_pct:4.1f}%H) | {out_bytes/1024:5.1f} KB"
            )

    print("Spot-check models summary (all placed centered on 1200x900 #FFFFFF canvas):")
    for row in spot_rows:
        print(row)
    print(f"\nCompleted {len(names)}/{len(names)} product images successfully.")


if __name__ == "__main__":
    main()
