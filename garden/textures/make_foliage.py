"""Build the foliage sheet (leaves, flowers, grass and reeds with transparent gaps) from Luke's Stromboli photos.

    python make_foliage.py "~/Pictures/Stromboli Ref" ../../assets/garden/tex

A 4 x 3 sheet of 512 px cells; CELL in garden/web/main.js names them in the same order.
Leafy cells are cut along the photo's own light and dark: gaps in shadow turn clear, more so towards the edge of the cell.
Grass and reeds are drawn blade by blade and coloured from the photo.
The banana leaf and cactus skin are pulled straight from photos; the agave leaf and prickly pear pad are drawn (no photo of either yet).
"""
import sys, os
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, label, map_coordinates

N = 512
# (photo, left, top, size in photo pixels, mean sRGB, how full the cell is)
LEAFY = [
    ("LB700796-catalog-8700.jpg", 0.378, 0.314, 1350, (158, 40, 66), 0.60),    # 0 bougainvillea, mostly flowers
    ("LB700796-catalog-8700.jpg", 0.545, 0.425, 1250, (128, 48, 58), 0.55),    # 1 bougainvillea, flowers and leaves
    ("LB700807-catalog-8711.jpg", 0.431, 0.664, 1400, (112, 124, 128), 0.58),  # 2 plumbago
    ("LB700899-catalog-8827.jpg", 0.455, 0.577, 1450, (78, 104, 50), 0.60),    # 3 broad garden leaves
    ("LB700908-catalog-8836.jpg", 0.380, 0.728, 1450, (80, 102, 58), 0.62),    # 4 hillside scrub
    ("LB700890-catalog-8818.jpg", 0.135, 0.556, 1050, (70, 92, 48), 0.60),     # 5 dark vine leaves
]
BLADES = [
    ("LB700714.jpg", (0.02, 0.555, 0.10, 0.62), 150, 0.0062, 0.55, (166, 148, 100)),     # 6 grass
    ("LB700960-catalog-8884.jpg", (0.55, 0.33, 0.95, 0.44), 46, 0.011, 0.16, (142, 140, 92)),   # 7 reeds
]

FROND = ("LB700890-catalog-8818.jpg", (0.62, 0.12, 0.74, 0.24), (92, 108, 60))     # 8 palm frond, coloured from the date palm

def recolour(a, mean, mask=None):
    m = a[mask].mean(0) if mask is not None else a.mean((0, 1))
    return np.clip(a / m * np.array(mean) / 255, 0, 1)

def leafy(photos, spec):
    photo, x, y, size, mean, full = spec
    im = Image.open(os.path.join(photos, photo)).convert("RGB"); W, H = im.size; x, y = int(x * W), int(y * H)
    a = np.asarray(im.crop((x, y, x + size, y + size)).resize((N, N), Image.LANCZOS), np.float32) / 255
    mx, mn = a.max(-1), a.min(-1); sat = gaussian_filter((mx - mn) / (mx + 0.02), 1.5)     # walls, sand and sky are grey; plants aren't
    grey = np.zeros((N, N)) if 'plumbago' in photo or mean[2] > mean[0] else np.clip((0.24 - sat) * 12, 0, 1) * (gaussian_filter(mx, 2) > 0.22)
    lum = a.max(-1); a = a / (gaussian_filter(lum, 70)[..., None] + 0.03)
    s = gaussian_filter(a.max(-1), 1.6); s = s.argsort(axis=None).argsort().reshape(N, N) / N ** 2      # brightness rank, 0..1
    yy, xx = np.mgrid[-1:1:N * 1j, -1:1:N * 1j]; rng = np.random.default_rng(int(size + mean[0]))
    wob = gaussian_filter(rng.normal(size=(N, N)), 26); wob /= np.abs(wob).max()
    r = np.hypot(xx, yy) + 0.22 * wob
    score = s + 1.15 * (full - r) + 0.12 - 1.5 * grey
    alpha = np.clip((score - 0.42) * 9 + 0.5, 0, 1) * np.clip((0.97 - np.maximum(abs(xx), abs(yy))) * 20, 0, 1)
    lab, n = label(alpha > 0.4)                                                   # drop crumbs that float free
    if n: keep = np.bincount(lab.ravel()) > 60; keep[0] = False; alpha = alpha * gaussian_filter(keep[lab].astype(np.float32), 0.8)
    a = recolour(a, mean, alpha > 0.5)
    fill = a[alpha > 0.5].mean(0); k = np.clip(alpha * 4, 0, 1)[..., None]           # clear pixels hold the average colour, so edges never fringe
    return np.dstack([a * k + fill * (1 - k), alpha])

def blades(photos, spec):
    photo, (x0, y0, x1, y1), count, width, spread, mean = spec
    im = Image.open(os.path.join(photos, photo)).convert("RGB"); W, H = im.size
    src = np.asarray(im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H))).resize((256, 256), Image.LANCZOS), np.float32) / 255
    src = gaussian_filter(src, (22, 2, 0), mode='wrap'); src = src * 0.7 + src.mean((0, 1)) * 0.3
    src = recolour(src, mean); rng = np.random.default_rng(count); S = N * 3; reed = spread < 0.3
    out = Image.new("RGB", (S, S), tuple(int(c) for c in np.array(mean) * 0.8)); al = Image.new("L", (S, S), 0); dc, da = ImageDraw.Draw(out), ImageDraw.Draw(al)
    def leaf(bx, by, ang, length, w, bend, shade, tone):
        L, R, cols = [], [], []; x, y = bx, by; steps = 22
        for i in range(steps + 1):
            t = i / steps; a = ang + bend * t * t; hw = w * S * (1 - t ** 1.8) * (0.55 + 0.45 * min(1, t * 6)) + 0.6
            L.append((x - np.cos(a) * hw, y - np.sin(a) * hw)); R.append((x + np.cos(a) * hw, y + np.sin(a) * hw))
            cols.append(np.clip(src[(int(tone[0] + t * 90)) % 256, tone[1] % 256] * shade * (0.55 + 0.55 * min(1, (S - y) / (0.45 * S))), 0, 1))
            x += np.sin(a) * length * S / steps; y -= np.cos(a) * length * S / steps
        for i in range(steps):
            q = [L[i], R[i], R[i + 1], L[i + 1]]; dc.polygon(q, fill=tuple(int(c * 255) for c in cols[i])); da.polygon(q, fill=255)
    for i in range(count):
        depth = i / count; tone = rng.integers(0, 256, 2); shade = 0.62 + 0.5 * depth
        bx = S * (0.5 + rng.normal() * (0.17 if reed else 0.09)); bx = min(max(bx, S * 0.12), S * 0.88)
        ang = rng.normal() * spread * 0.55 + (bx / S - 0.5) * (0.2 if reed else 1.4)
        length = rng.uniform(0.55, 0.93) if reed else rng.uniform(0.4, 0.88)
        leaf(bx, S, ang, length, width * rng.uniform(0.35, 0.6) if reed else width * rng.uniform(0.6, 1.1), rng.normal() * (0.1 if reed else 0.5), shade, tone)
        if reed:                                                                   # long arching leaves up the cane
            for k in range(9):
                t = rng.uniform(0.2, 0.97) * length; side = rng.choice([-1, 1])
                leaf(bx + np.sin(ang) * t * S, S - np.cos(ang) * t * S, ang + side * rng.uniform(0.3, 0.8), rng.uniform(0.12, 0.24), width * 0.75, side * rng.uniform(0.5, 1.5), shade, rng.integers(0, 256, 2))
    a = np.asarray(out.resize((N, N), Image.LANCZOS), np.float32) / 255; m = np.asarray(al.resize((N, N), Image.LANCZOS), np.float32) / 255
    e = np.clip(np.minimum(np.arange(N), N - 1 - np.arange(N)) / 8, 0, 1); m = m * e[None, :]; m[:6] = 0
    solid = np.asarray(al, np.float32)[..., None] / 255; w = np.maximum(m, 1e-3)[..., None]
    col = np.asarray(Image.fromarray((np.asarray(out) * solid).astype(np.uint8)).resize((N, N), Image.LANCZOS), np.float32) / 255
    a = np.where(m[..., None] > 0.05, np.clip(col / w, 0, 1), np.array(mean) / 255 * 0.8)
    return np.dstack([a, m])

def frond(photos):
    photo, (x0, y0, x1, y1), mean = FROND
    im = Image.open(os.path.join(photos, photo)).convert("RGB"); W, H = im.size
    src = np.asarray(im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H))).resize((128, 128), Image.LANCZOS), np.float32) / 255
    src = recolour(gaussian_filter(src, (3, 3, 0)) * 0.5 + src.mean((0, 1)) * 0.5, mean); rng = np.random.default_rng(8); S = N * 3
    out = Image.new("RGB", (S, S), tuple(int(c * 0.9) for c in mean)); al = Image.new("L", (S, S), 0); dc, da = ImageDraw.Draw(out), ImageDraw.Draw(al)
    for i in range(150):                                                           # leaflets up both sides of the rib
        t = 0.05 + 0.93 * i / 150; side = 1 if i % 2 else -1; x, y = S / 2, S * (1 - t); ln = S * 0.47 * (np.sin(np.pi * min(1, t * 0.86 + 0.16)) ** 0.7) * rng.uniform(0.85, 1.0)
        a = 0.95 - 0.5 * t + rng.normal() * 0.06; ex, ey = x + side * np.sin(a) * ln, y - np.cos(a) * ln * 0.75; w = S * 0.0085
        c = tuple(int(v * 255) for v in np.clip(src[rng.integers(128), rng.integers(128)] * rng.uniform(0.75, 1.25), 0, 1)); mx, my = (x + ex) / 2, (y + ey) / 2 - S * 0.008
        q = [(x, y - w), (mx, my - w), (ex, ey), (mx, my + w), (x, y + w)]; dc.polygon(q, fill=c); da.polygon(q, fill=255)
    q = [(S / 2 - S * 0.011, S), (S / 2 + S * 0.011, S), (S / 2 + 3, S * 0.03), (S / 2 - 3, S * 0.03)]; dc.polygon(q, fill=(146, 138, 84)); da.polygon(q, fill=255)
    m = np.asarray(al.resize((N, N), Image.LANCZOS), np.float32) / 255; m[:4] = 0; m[:, :4] = 0; m[:, -4:] = 0
    return np.dstack([np.asarray(out.resize((N, N), Image.LANCZOS), np.float32) / 255, m])

def straighten(photos, photo, left, right, w, h):
    """The strip of photo between two traced lines, pulled into a w x h rectangle. Lines run bottom to top, in fractions of the photo."""
    im = np.asarray(Image.open(os.path.join(photos, photo)).convert("RGB"), np.float32) / 255; H, W = im.shape[:2]
    t = np.linspace(1, 0, h * 2); at = lambda pts: [np.interp(t, np.linspace(0, 1, len(pts)), [p[k] for p in pts]) for k in (0, 1)]
    (lx, ly), (rx, ry) = at(left), at(right); u = np.linspace(0, 1, w * 2)[None]
    X = (lx[:, None] * (1 - u) + rx[:, None] * u) * W; Y = (ly[:, None] * (1 - u) + ry[:, None] * u) * H
    a = np.dstack([map_coordinates(im[..., c], [Y, X], order=1) for c in range(3)])
    return a.reshape(h, 2, w, 2, 3).mean((1, 3))

def level(a, mean, s=60):                                                          # even out the light, then set the colour
    return recolour(a / (gaussian_filter(a.mean(-1), s, mode="nearest")[..., None] + 0.03), mean)

P13 = lambda x, y: (0.55 + 0.45 * (x - 900) / 900, 0.4 + 0.6 * y / 800)              # points read off enlarged crops
P11 = lambda x, y: (0.6 + 0.06 * (x - 1200) / 300, 0.05 + 0.2 * (y - 800) / 600)

def banana(photos):                                                                # 9: stalk up the middle, veins out to a torn edge
    half = straighten(photos, "LB700809-catalog-8713.jpg", [P13(1503, 415), P13(1610, 310), P13(1705, 175)], [P13(1380, 285), P13(1455, 195), P13(1575, 105)], N // 2, N)
    half = level(half, (94, 124, 48)); a = np.hstack([half[:, ::-1], half])
    y, x = np.mgrid[0:N, 0:N]; t = 1 - y / N; d = np.abs(x - N / 2 + 0.5) / (N / 2); rng = np.random.default_rng(4)
    blade = np.clip((t - 0.13) / 0.10, 0, 1) ** 0.5 * np.clip((1.0 - t) / 0.22, 0, 1) ** 0.55 * 0.93
    wob = gaussian_filter(rng.normal(size=(N, 2)), (5, 0)); wob = wob / np.abs(wob).max() * 0.035; blade = blade + np.where(x < N / 2, wob[:, :1], wob[:, 1:])
    al = np.clip((blade - d) * 60, 0, 1)
    for k in range(15):                                                            # tears follow the veins in from the edge
        side = rng.choice([-1, 1]); t0, deep, w = rng.uniform(0.25, 0.9), rng.uniform(0.15, 0.8), rng.uniform(0.004, 0.016)
        off = np.abs(t - (t0 + 0.10 * d)); al = np.where((np.sign(x - N / 2 + 0.5) == side) & (d > 1 - deep), al * np.clip((off - w * (d - 1 + deep) / deep) * 300, 0, 1), al)
    dry = np.clip(1 - (blade - d) / 0.05, 0, 1)[..., None] * 0.7; a = a * (1 - dry) + np.array([0.55, 0.45, 0.18]) * dry
    rib = np.clip((0.03 + 0.03 * (1 - t) - d) * 60, 0, 1); a = a * (1 - rib[..., None]) + np.array([0.60, 0.65, 0.30]) * (1.08 - 6 * d[..., None]) * rib[..., None]
    return np.dstack([a, np.maximum(al, rib * (t < 0.97))])

def agave(photos):                                                                 # 10: drawn, four times wider than life; the page narrows it
    y, x = np.mgrid[0:N, 0:N]; t = 1 - y / N; s = (x - N / 2 + 0.5) / (N / 2); d = np.abs(s); rng = np.random.default_rng(6)
    w = np.interp(t, [0, 0.12, 0.4, 0.6, 0.8, 0.92, 0.97, 1], [0.62, 0.60, 0.84, 0.82, 0.52, 0.2, 0.06, 0.0]); w = gaussian_filter(w, (16, 0))
    teeth = np.clip(1 - np.abs(((t * 19) % 1) - 0.5) * 3.4, 0, 1) * 0.09 * (t > 0.1) * (t < 0.92)
    streak = gaussian_filter(rng.normal(size=(N, N)), (60, 1.6)); streak /= streak.std(); fine = gaussian_filter(rng.normal(size=(N, N)), 9); fine /= fine.std()
    a = np.array([0.45, 0.545, 0.50]) * (1 + 0.045 * streak + 0.05 * fine)[..., None]
    a *= (0.86 + 0.24 * np.clip(d / np.maximum(w, 0.05), 0, 1))[..., None]              # bloom is thicker towards the edges
    ghost = np.clip(1 - np.abs(d - w * 0.72) / 0.02, 0, 1) * (t < 0.7); a *= (1 + 0.10 * ghost)[..., None]   # print of the next leaf
    edge = np.clip((d - w + 0.03) * 40, 0, 1)[..., None]; a = a * (1 - edge) + np.array([0.36, 0.24, 0.15]) * edge
    tip = np.clip((t - 0.93) * 40, 0, 1)[..., None]; a = a * (1 - tip) + np.array([0.20, 0.13, 0.10]) * tip
    return np.dstack([np.clip(a, 0, 1), np.clip((np.maximum(w, 0.035 * (t > 0.9)) + teeth - d) * 60, 0, 1)])

def skins(photos):                                                                 # 11: left half cactus skin, ridge to ridge; right half prickly pear pad
    a = straighten(photos, "LB700807-catalog-8711.jpg", [P11(1447, 1199), P11(1391, 1117), P11(1358, 995), P11(1320, 908), P11(1282, 855)], [P11(1481, 1173), P11(1434, 1063), P11(1386, 963), P11(1352, 875), P11(1336, 817)], N // 4, N)
    a = level(a, (112, 138, 84), 90); a = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((N // 2, N), Image.BICUBIC), np.float32) / 255
    d = np.minimum(np.arange(N // 2), np.arange(N // 2)[::-1]) / (N / 2); rng = np.random.default_rng(2)
    wob = gaussian_filter(rng.normal(size=(N, N // 2)), 4); wob /= wob.std(); ridge = np.clip((0.035 + 0.012 * wob - d[None]) * 60, 0, 1)[..., None]
    a = a * (1 - ridge) + np.array([0.34, 0.27, 0.20]) * (1 + 0.15 * wob[..., None]) * ridge
    M = N // 2; y, x = np.mgrid[0:N, 0:M]; mott = gaussian_filter(rng.normal(size=(N, M)), 16); mott /= mott.std(); grain = gaussian_filter(rng.normal(size=(N, M)), 1.2); grain /= grain.std()
    pad = np.array([0.43, 0.52, 0.30]) * (1 + 0.07 * mott + 0.025 * grain)[..., None]; r = np.hypot((x - M / 2) / (M / 2), (y - N / 2) / (N / 2)); pad *= (1.05 - 0.22 * r ** 3)[..., None]
    img = Image.fromarray((np.clip(pad, 0, 1) * 255).astype(np.uint8)); dr = ImageDraw.Draw(img)
    for j in range(13):                                                            # spine cushions in diagonal rows
        for i in range(8):
            cx, cy = (i + (j % 2) * 0.5) * 36 + rng.normal() * 2, 18 + j * 40 + rng.normal() * 2; dr.ellipse((cx - 5, cy - 4, cx + 5, cy + 7), fill=(84, 98, 54)); dr.ellipse((cx - 3, cy - 4, cx + 3, cy + 3), fill=(196, 178, 130))
            for _ in range(3): q = rng.uniform(0, 6.28); dr.line((cx, cy, cx + np.cos(q) * 10, cy + np.sin(q) * 10), fill=(214, 204, 168), width=1)
    a = np.hstack([a, np.asarray(img, np.float32) / 255]); return np.dstack([np.clip(a, 0, 1), np.ones((N, N))])

if __name__ == "__main__":
    photos, out = os.path.expanduser(sys.argv[1]), sys.argv[2]
    with ThreadPoolExecutor(4) as pool: cells = list(pool.map(lambda s: leafy(photos, s), LEAFY)) + list(pool.map(lambda s: blades(photos, s), BLADES))
    cells += [f(photos) for f in (frond, banana, agave, skins)]
    sheet = np.vstack([np.hstack(cells[i:i + 4]) for i in (0, 4, 8)])
    img = Image.fromarray((np.clip(sheet, 0, 1) * 255 + 0.5).astype(np.uint8), "RGBA")
    img.save(os.path.join(out, "foliage.webp"), quality=60, alpha_quality=60, method=6, exact=True)
    a = np.asarray(img, np.float32); a = a.reshape(N * 3 // 2, 2, N * 2, 2, 4).mean((1, 3))
    Image.fromarray((a + 0.5).astype(np.uint8), "RGBA").save(os.path.join(out, "foliage-s.webp"), quality=60, alpha_quality=60, method=6, exact=True)
