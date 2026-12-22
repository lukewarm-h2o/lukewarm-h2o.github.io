"""Cuts the far islands and the clouds for the home page out of two photos.

    python make_horizon.py "~/Pictures/Stromboli Ref" ../../assets/garden/tex

islands.webp  2048 x 992, see-through above the skyline. Rows from the top: Salina (384), Lipari (384), Panarea (128), each with 32 empty rows above.
              Each island is pulled straight so its shore sits on the bottom edge of its row.
clouds.webp   2048 x 1024, a quarter turn of sky that repeats sideways. Red: how much cloud. Green: how bright it is.
              The page colours both for the time of day. The -s copies are half size, for phones.
"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, gaussian_filter1d, map_coordinates

DAY, DUSK = "LB700753.jpg", "LB700854.jpg"
W = 2048

# Traced in photo pixels: skyline, shore and, where another island stands in front, the line below which it hides this one.
S1 = lambda pts: [(380 + x * 1.7333, 4900 + y * 1.7333) for x, y in pts]
S2 = lambda pts: [(1700 + x * 4.3356, 5000 + (y - 420) * 4.3333) for x, y in pts]
S3 = lambda pts: [(2700 + x * 2.1111, 3000 + (y - 725) * 2.1053) for x, y in pts]
SALINA = dict(photo=DAY, rows=384, snap=14, smooth=1,
    top=S1([(48, 335), (130, 295), (270, 235), (400, 165), (520, 102), (590, 103), (650, 130), (765, 205), (850, 155), (940, 98), (1060, 64), (1140, 64), (1195, 107), (1310, 125), (1480, 165), (1610, 190), (1735, 225), (1850, 285), (1960, 380)]),
    shore=S1([(48, 337), (370, 355), (700, 370), (1000, 378), (1960, 385)]),
    hidden=S1([(48, 900), (990, 900), (1000, 376), (1100, 308), (1180, 262), (1280, 242), (1400, 250), (1480, 260), (1560, 258), (1650, 240), (1735, 232)]))
LIPARI = dict(photo=DAY, rows=384, snap=5, smooth=230,
    top=S2([(22, 568), (60, 560), (120, 535), (200, 500), (250, 497), (385, 487), (420, 478), (560, 478), (700, 462), (800, 445), (880, 443), (950, 455), (1030, 470), (1120, 500), (1150, 503), (1200, 488), (1260, 492), (1340, 515), (1400, 550), (1460, 587), (1500, 635), (1575, 674)]),
    shore=S2([(22, 571), (60, 588), (140, 597), (300, 604), (470, 608), (535, 625), (570, 660), (700, 672), (850, 680), (1000, 688), (1080, 700), (1250, 703), (1450, 695), (1510, 682), (1575, 677)]))
PANAREA = dict(photo=DUSK, rows=128, snap=4, smooth=1,
    top=S3([(752, 851), (762, 846), (772, 851), (795, 850), (840, 838), (875, 822), (912, 815), (940, 822), (965, 836), (985, 851), (1015, 851), (1040, 838), (1070, 829), (1090, 830), (1105, 842), (1115, 851)]),
    shore=S3([(752, 852.5), (1115, 852.5)]))


def load(photos, name):
    return np.asarray(Image.open(os.path.join(photos, name)).convert("RGB"), np.float32) / 255


def line(pts, xs):
    return np.interp(xs, *zip(*pts))


def island(img, d):
    """Returns the island's colours and coverage, and its height as a fraction of its width."""
    xs = np.linspace(d["top"][0][0], d["top"][-1][0], W)
    top, shore = line(d["top"], xs), line(d["shore"], xs)
    seen_to = d["hidden"][-1][0] if "hidden" in d else xs[-1]
    lum = gaussian_filter(img[..., :3].mean(2), 1.5)
    off = np.arange(-d["snap"], d["snap"] + 1) * (xs[1] - xs[0] if W > xs[-1] - xs[0] else 1.7)   # settle the traced skyline onto the real edge
    grid = np.stack([map_coordinates(lum, [top + o, xs], order=1) for o in off])
    drop = gaussian_filter1d(grid[:-2] - grid[2:], 3, axis=1) - np.abs(np.arange(1, len(off) - 1) - d["snap"])[:, None] * 0.0008
    snapped = top + np.where(xs < seen_to, gaussian_filter1d(off[1:-1][drop.argmax(0)], 2.0), 0)
    top = np.minimum(snapped, shore - 0.5)
    level = gaussian_filter1d(shore, d["smooth"], mode="nearest") if d["smooth"] > 1 else shore
    height = np.maximum(level - top, 0.5) * np.clip(np.minimum(np.arange(W), np.arange(W)[::-1]) / 40, 0, 1)
    height = np.maximum(height, 0.1)
    R = d["rows"]; full = height.max() * 1.04
    up = (R - 0.5 - np.arange(R))[:, None] / R * full                                         # photo pixels above the shore
    cover = np.clip((height[None] - up) / (full / R) + 0.5, 0, 1)
    v = np.clip(1 - up / height[None], 0.03, 0.985)                                          # 0 at the skyline, 1 at the shore
    if "hidden" in d:                                                                         # fold what can be seen down over what can't
        vm = np.clip((line(d["hidden"], np.minimum(xs, seen_to - 160)) - top) / (shore - top), 0.12, 1)[None]
        p = np.mod(v, 2 * vm); v = np.where(v > vm, np.clip(np.where(p > vm, 2 * vm - p, p), 0.03, None), v)
    sx = np.where(xs > seen_to - 160, 2 * (seen_to - 160) - xs, xs)
    ty, sy = line(d["top"], sx), line(d["shore"], sx)
    ty = np.where(sx == xs, top, ty + 6)
    col = np.dstack([map_coordinates(img[..., c], [ty[None] + v * (sy - ty)[None], np.broadcast_to(sx, v.shape)], order=1) for c in range(3)])
    return col, cover, full / (xs[-1] - xs[0])


def clouds(img):
    sky = np.asarray(Image.fromarray((img[:4960] * 255).astype(np.uint8)).resize((2340, 1221), Image.LANCZOS), np.float32) / 255
    y, x = int(2822 / 4960 * 1221), int(4590 / 9504 * 2340)                                   # paint out the aeroplane
    sky[y - 22:y + 22, x - 32:x + 32] = np.linspace(sky[y - 24, x - 32:x + 32], sky[y + 24, x - 32:x + 32], 44)
    lum = sky.mean(2); whiteness = sky[..., 0] / np.maximum(sky[..., 2], 0.02)
    clear = gaussian_filter1d(np.percentile(whiteness, 12, axis=1), 40)[:, None]
    amount = np.clip((whiteness - clear - 0.025) / (0.88 - clear), 0, 1) ** 0.85
    bright = np.clip((lum - 0.30) / 0.52, 0, 1)
    rows = np.arange(1221)[:, None] / 1220
    amount *= np.clip((1 - rows) / 0.05, 0, 1) * np.clip(rows / 0.12, 0, 1)
    n = 2340 - W; t = np.linspace(0, 1, n); t = (t * t * (3 - 2 * t))[None]                   # blend the ends so it repeats
    out = []
    for a in (amount, bright):
        a = a.copy(); a[:, :n] = a[:, :n] * t + a[:, W:] * (1 - t); out.append(a[:, :W])
    a = np.dstack([out[0], out[1], np.zeros_like(out[0])])
    return Image.fromarray((a * 255).astype(np.uint8)).resize((W, 1024), Image.LANCZOS)


def save(im, out, name, **kw):
    im.save(os.path.join(out, name + ".webp"), method=6, **kw)
    im.resize((im.width // 2, im.height // 2), Image.LANCZOS).save(os.path.join(out, name + "-s.webp"), method=6, **kw)


if __name__ == "__main__":
    photos, out = map(os.path.expanduser, sys.argv[1:3])
    imgs = {n: load(photos, n) for n in (DAY, DUSK)}
    rows, rock = [], None
    for name, d in (("Salina", SALINA), ("Lipari", LIPARI), ("Panarea", PANAREA)):
        col, cover, ratio = island(imgs[d["photo"]], d)
        if name == "Panarea":                                                                 # only an outline in the photo: borrow Salina's slopes
            col = np.asarray(Image.fromarray((rock[100:356, 200:1500] * 255).astype(np.uint8)).resize((W, 128), Image.LANCZOS), np.float32) / 255
        if name == "Salina":                                                                  # take out the blue of the distance; the page adds its own
            m = col[cover > 0.5].mean(0); col = np.clip((col - m) * 1.7 + (0.30, 0.32, 0.27), 0.03, 1); rock = col
        gap = np.dstack([np.repeat(col[:1], 32, axis=0), np.zeros((32, W))])                  # keeps one island's shore from showing above the next
        rows += [gap, np.dstack([col, cover])]; print(name, "height / width", round(float(ratio), 4))
    save(Image.fromarray((np.vstack(rows) * 255).clip(0, 255).astype(np.uint8), "RGBA"), out, "islands", quality=80, alpha_quality=90, exact=True)
    save(clouds(imgs[DAY]), out, "clouds", quality=78)
