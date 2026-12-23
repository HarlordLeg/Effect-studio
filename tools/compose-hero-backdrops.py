"""Paints the loadout page's backdrops as the game composes them, in linear light: the hero's gradient,
over it his painting (blurred, desaturated, tinted by its wash, bright at the top middle), all saturated,
with dark edges. Input: the work folder of build-hero-stages.mjs. Needs Pillow and numpy."""
import json
import pathlib
import sys

import numpy as np
from PIL import Image, ImageFilter

W, H = 960, 540
work = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).resolve().parent.parent / "public/viewer/assets/backdrops"
out.mkdir(parents=True, exist_ok=True)


def linear(v):
    c = np.asarray(v, dtype=np.float64) / 255
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def srgb(c):
    return 255 * np.where(c <= 0.0031308, c * 12.92, 1.055 * np.maximum(c, 0) ** (1 / 2.4) - 0.055)


def saturate(c, amount, weights=(0.2126, 0.7152, 0.0722)):
    grey = (c @ np.array(weights))[..., None]
    return np.maximum(0, grey + (c - grey) * amount)


fy, fx = np.meshgrid(np.linspace(0, 1, H), np.linspace(0, 1, W), indexing="ij")
for hero, b in json.loads((work / "backdrops.json").read_text()).items():
    top = linear((b["top"] or [0, 0, 0])[:3])
    bottom = linear((b["bottom"] or b["top"] or [0, 0, 0])[:3])
    c = top + (bottom - top) * fy[..., None]
    if b["image"]:
        picture = Image.open(work / b["image"]).convert("RGB").resize((W, H), Image.LANCZOS)
        p = linear(np.clip(saturate(np.asarray(picture.filter(ImageFilter.GaussianBlur(3)), dtype=np.float64), 0.4), 0, 255))
        if b["wash"]:
            p = p * (1 + (linear(b["wash"][:3]) - 1) * b["wash"][3] / 255)
        mask = np.clip(1 - np.hypot((fx - 0.5) / 0.75, fy / 0.8), 0, 1)[..., None]
        c = c + (p - c) * b["opacity"] * mask
    c = saturate(c, 1.3)
    c = c * (1 - np.clip((np.hypot((fx - 0.5) / 0.8, fy - 0.5) - 0.2) / 0.8, 0, 1)[..., None])
    pixels = srgb(c) + np.random.default_rng(1).uniform(-0.5, 0.5, c.shape)  # no bands in the dark gradients
    Image.fromarray(np.clip(np.round(pixels), 0, 255).astype(np.uint8)).save(out / f"{hero}.webp", quality=82, method=6)
