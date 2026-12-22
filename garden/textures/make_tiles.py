"""Cut the blue majolica tile out of Luke's photo of the tiled bench (LB700951) as a repeating 2 x 2 block.

    python make_tiles.py "~/Pictures/Stromboli Ref" ../../assets/garden/tex

One tile is straightened to a square-on view. The wall hides a sliver of its far edge, so the true far corners are found by
making the tile match its own mirror image across the diagonal, and the sliver is filled from that mirror image.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter
from scipy.optimize import minimize
from make_textures import homography

FAR_L, FAR_R, NEAR_R, NEAR_L = [np.array(p, float) for p in ((5139, 5122), (5818, 5354), (5472, 5737), (4756, 5463))]

def cut(a, off, quad, n):
    M = homography(np.array(quad) - off, n, n); yy, xx = np.mgrid[0:n, 0:n] + 0.5
    d = M[2, 0] * xx + M[2, 1] * yy + 1
    u, v = (M[0, 0] * xx + M[0, 1] * yy + M[0, 2]) / d, (M[1, 0] * xx + M[1, 1] * yy + M[1, 2]) / d
    return np.stack([map_coordinates(a[..., c], [v, u], order=1, mode="nearest") for c in range(3)], -1)

if __name__ == "__main__":
    photos, out = os.path.expanduser(sys.argv[1]), sys.argv[2]
    x0, y0, x1, y1 = 4650, 5000, 5950, 5850; off = np.array((x0, y0))
    a = np.asarray(Image.open(os.path.join(photos, "LB700951-catalog-8875.jpg")).convert("RGB").crop((x0, y0, x1, y1)), np.float32) / 255
    quad = lambda p: [NEAR_L + (FAR_L - NEAR_L) * p[0], NEAR_R + (FAR_R - NEAR_R) * p[1], NEAR_R, NEAR_L]
    soft = gaussian_filter(a, (2, 2, 0))
    def err(p):
        t = cut(soft, off, quad(p), 128)[16:, 16:]; return float(((t - t.transpose(1, 0, 2)) ** 2).mean())
    p = min((minimize(err, (s, s), method="Nelder-Mead") for s in (1.0, 1.06, 1.12)), key=lambda r: r.fun).x; print("far corners at", p)
    n = 512; t = cut(a, off, quad(p), n * 2).reshape(n, 2, n, 2, 3).mean((1, 3))
    hide = int(n * (1 - 1 / max(p))) + 14; k = np.clip((hide + 8 - np.arange(n)) / 8, 0, 1)[:, None, None]; t = t * (1 - k) + t.transpose(1, 0, 2) * k
    k = k * k.transpose(1, 0, 2); t = t * (1 - k) + np.rot90(t, 2) * k                                     # the corner itself comes from the flower at the opposite corner
    lum = gaussian_filter(t.mean(-1), n * 0.5, mode="reflect"); t = t / lum[..., None] * lum.mean()
    white = np.percentile(t.reshape(-1, 3), 97, axis=0); t = np.clip(t / white * np.array((0.93, 0.93, 0.92)), 0, 1)
    r = np.rot90(t); img = np.concatenate([np.concatenate([t, r], 1), np.concatenate([np.rot90(r, 2), np.rot90(t, 2)], 1)], 0)
    img = Image.fromarray((img * 255 + 0.5).astype(np.uint8)); print("mean", np.asarray(img).mean((0, 1)))
    img.resize((768, 768), Image.LANCZOS).save(os.path.join(out, "tiles.webp"), quality=76, method=6)
    img.resize((384, 384), Image.LANCZOS).save(os.path.join(out, "tiles-s.webp"), quality=74, method=6)
