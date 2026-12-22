"""Cut tileable ground and wall textures out of Luke's Stromboli photos.

    python make_textures.py "~/Pictures/Stromboli Ref" ../../assets/garden/tex

Needs Pillow, numpy and scipy. Each texture is a four-corner patch of one photo, straightened to a square-on view,
with the large-scale light and shade divided out, cross-faded at the edges so it repeats, and set to a chosen mean colour.
"""
import sys, os
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates

def ground(yh, y0, y1, xl, xr, vx):
    """Corners of a rectangle lying on flat ground: horizon yh, far row y0, near row y1, near edge xl..xr, vanishing point vx."""
    k = (y0 - yh) / (y1 - yh)
    return [(vx + (xl - vx) * k, y0), (vx + (xr - vx) * k, y0), (xr, y1), (xl, y1)]

# name: (photo, corners as fractions [top-left, top-right, bottom-right, bottom-left], (w, h), blur as a fraction of width, contrast, mean sRGB, saturation)
SPEC = {
    "paving":  ("LB700896-catalog-8824.jpg", ground(0.36, 0.70, 0.985, 0.03, 0.43, 0.165), (1024, 1024), 0.16, 1.0, (134, 127, 117), 0.8),
    "sand":    ("LB700957.jpg", ground(0.706, 0.875, 0.985, 0.42, 0.78, 0.5), (1024, 1024), 0.10, 1.0, (52, 50, 51), 0.8),
    "plaster": ("LB700899-catalog-8827.jpg", [(0.01, 0.235), (0.20, 0.255), (0.20, 0.415), (0.01, 0.42)], (1024, 1024), 0.12, 0.45, (229, 225, 216), 0.25),
    "turf":    ("LB700951-catalog-8875.jpg", [(0.555, 0.535), (0.645, 0.535), (0.645, 0.615), (0.555, 0.615)], (512, 512), 0.08, 0.8, (120, 120, 100), 0.5),
    "lava":    ("LB700814.jpg", [(0.848, 0.915), (0.872, 0.915), (0.872, 0.947), (0.848, 0.947)], (512, 512), 0.10, 0.75, (84, 80, 79), 0.0),
    "ash":     ("LB700714.jpg", [(0.1473, 0.7718), (0.2452, 0.7718), (0.2452, 0.8996), (0.1473, 0.8996)], (1024, 1024), 0.14, 1.0, (62, 59, 57), 0.9),
    "scoria":  ("LB700714.jpg", [(0.4834, 0.4050), (0.5611, 0.4050), (0.5611, 0.4984), (0.4834, 0.4984)], (512, 512), 0.20, 1.1, (156, 108, 87), 0.95),
    "cane":    ("LB700809-catalog-8713.jpg", [(0.4917, 0.3504), (0.6082, 0.3415), (0.6545, 0.4068), (0.5520, 0.4082)], (512, 512), 0.25, 1.1, (142, 106, 76), 0.9),
    "basalt":  ("LB700814.jpg", [(0.768, 0.899), (0.803, 0.899), (0.803, 0.938), (0.768, 0.938)], (512, 512), 0.10, 0.85, (110, 110, 110), 0.0),
}

# landmarks that would give the repeat away, covered with a soft-edged copy from elsewhere: (x, y, radius, copy from x, copy from y)
COVER = {"cane": [(0.60, 0.16, 0.36, 0.20, 0.66)], "basalt": [(0.75, 0.39, 0.15, 0.36, 0.62), (0.64, 0.22, 0.07, 0.30, 0.32)]}

def homography(src, w, h):
    dst = [(0, 0), (w, 0), (w, h), (0, h)]; A = []; b = []
    for (x, y), (u, v) in zip(dst, src):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; b += [u, v]
    return np.append(np.linalg.solve(np.array(A, float), np.array(b, float)), 1).reshape(3, 3)

def make(name, photos, out):
    photo, quad, (w, h), blur, contrast, mean, sat = SPEC[name]
    im = Image.open(os.path.join(photos, photo)).convert("RGB"); W, H = im.size
    pts = np.array([(x * W, y * H) for x, y in quad])
    x0, y0 = np.floor(pts.min(0)).astype(int) - 4; x1, y1 = np.ceil(pts.max(0)).astype(int) + 4
    x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, W), min(y1, H)
    a = np.asarray(im.crop((x0, y0, x1, y1)), np.float32) / 255
    m = 0.16                                                             # overlap used to hide the seam
    fw, fh = int(w * (1 + m)), int(h * (1 + m)); ss = 2                    # sample at double size, then average down
    M = homography(pts - (x0, y0), fw * ss, fh * ss)
    yy, xx = np.mgrid[0:fh * ss, 0:fw * ss].astype(np.float32) + 0.5
    d = M[2, 0] * xx + M[2, 1] * yy + 1
    u, v = (M[0, 0] * xx + M[0, 1] * yy + M[0, 2]) / d, (M[1, 0] * xx + M[1, 1] * yy + M[1, 2]) / d
    t = np.stack([map_coordinates(a[..., c], [v, u], order=1, mode="nearest") for c in range(3)], -1)
    t = t.reshape(fh, ss, fw, ss, 3).mean((1, 3))
    lum = t.mean(-1); t = t / (gaussian_filter(lum, blur * w)[..., None] + 0.02)      # flatten the light
    ow, oh = fw - w, fh - h                                                # cross-fade the overlap, first across, then down
    r = np.linspace(0, 1, ow)[None, :, None]; r = r * r * (3 - 2 * r)
    s = t[:, :w].copy(); s[:, :ow] = t[:, w:w + ow] * (1 - r) + t[:, :ow] * r
    r = np.linspace(0, 1, oh)[:, None, None]; r = r * r * (3 - 2 * r)
    q = s[:h].copy(); q[:oh] = s[h:h + oh] * (1 - r) + s[:oh] * r
    for cx, cy, rad, sx, sy in COVER.get(name, []):
        gy, gx = np.mgrid[0:h, 0:w]; k = np.clip((1 - np.hypot((gx / w - cx + 0.5) % 1 - 0.5, (gy / h - cy + 0.5) % 1 - 0.5) / rad) * 2.5, 0, 1)[..., None]
        q = q * (1 - k) + np.roll(q, (round((cy - sy) * h), round((cx - sx) * w)), (0, 1)) * k
    q = q / q.mean((0, 1)); g = q.mean(-1, keepdims=True); q = g + (q - g) * sat
    q = np.clip((1 + (q - 1) * contrast) * np.array(mean) / 255, 0, 1)
    img = Image.fromarray((q * 255 + 0.5).astype(np.uint8))
    img.save(os.path.join(out, name + ".webp"), quality=72, method=6)
    img.resize((w // 2, h // 2), Image.LANCZOS).save(os.path.join(out, name + "-s.webp"), quality=70, method=6)
    return name

if __name__ == "__main__":
    photos, out = os.path.expanduser(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True)
    names = sys.argv[3:] or list(SPEC)
    with ThreadPoolExecutor(4) as pool: print(*pool.map(lambda n: make(n, photos, out), names))
