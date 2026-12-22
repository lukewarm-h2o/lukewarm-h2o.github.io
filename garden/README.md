# Stromboli Garden

The home page (`index.html`) is a scroll-driven 3D walk from the crater of Stromboli down to the sea.
The content is ordinary HTML in `index.html`; the scene behind it is `js/garden.js`.

Nothing in this folder is deployed: the Pages workflow only copies the root HTML files plus `assets`, `css`, `data` and `js`.

## What lives where

- `index.html`: the content cards. Each `<section data-z="…">` names the point on the path the camera reaches when that card is centred.
- The garden gallery (the optional detour under the pergola) hangs one panel per public SmugMug album, at least eight (topped up with extra photos) and at most eighteen: past eight, an open-air annex west of the pergola fills in, in the order set by `rank` in `ANNEX_SPOTS` (`garden/web/main.js`). `index.html` lists built-in photos in `#garden-photos`; the album feed replaces them when it loads.
- `css/garden.css`: styles for the cards, altitude ruler and garden-gallery panel (shared tokens come from `css/styles.css`).
- `js/garden.js`: built bundle (three.js included, no third-party requests). Do not edit by hand.
- `assets/garden/*.glb`: the models the page loads.
- `assets/garden/tex/*.webp`: ground, wall, plant, cloud and island textures made from photos of Stromboli (`-s` is the half-size copy phones load).
- `classic.html`: the previous home page, kept as a plain version and as the fallback when WebGL is unavailable.
- `garden/web/main.js`: source for `js/garden.js`.
- `garden/blender/build_kit.py`: builds every model; `stromboli-garden.blend` is its output.
- `garden/export/*.glb`: fresh exports from Blender.

## Rebuild the script

Needs Node.js, only for this step:

```sh
cd garden/web
npm install
npm run build
```

## Rebuild the models

Open `garden/blender/stromboli-garden.blend` and run `build_kit.py` in Blender's Text Editor (`build()` then `export_all("…/garden/export")`),
then copy the changed files from `garden/export/` to `assets/garden/`.
The script regenerates every model, so hand edits to the meshes are overwritten.

## Rebuild the textures

`garden/textures/make_textures.py` lists which patch of which photo each texture comes from. It needs Python with Pillow, numpy and scipy, and the original photos:

```sh
cd garden/textures
python make_textures.py "~/Pictures/Stromboli Ref" ../../assets/garden/tex
python make_foliage.py "~/Pictures/Stromboli Ref" ../../assets/garden/tex
python make_horizon.py "~/Pictures/Stromboli Ref" ../../assets/garden/tex
```

`make_foliage.py` makes the plant sheet, `foliage.webp`: 4 x 3 cells with see-through backgrounds. Flowers, leaves, vines, the banana leaf and the cactus skin are cut from photos; grass, reeds and palm fronds are drawn, using colours from the photos; the agave leaf and prickly pear pad are drawn from scratch. `dressKit()` in `main.js` swaps these in for the leaves of the Blender models; the agave, prickly pear, cactus, banana, grass and broom are built entirely there, so editing those models in Blender changes nothing on the page. `CELL` in `main.js` names the cells in the same order.

`make_horizon.py` cuts Salina, Lipari and Panarea (`islands.webp`) and the clouds (`clouds.webp`) from two photos. The sky colours for each time of day are the `K` table in `main.js`.

The village is built in `main.js` too, by the `Mason` class: houses, church, lane walls and gates, garden walls and the tiled stair. `houseA` and `houseB` are the six houses on the lane; the 80 further off are varied at random from a fixed seed, so they are the same on every visit. The Blender models `house_a`, `house_b`, `wall` and `stair` are no longer loaded, so editing them changes nothing on the page.

The Ape with its cat (`ape`, `tabby`) and the beach boats (`boat`) are built there as well, from photos of the real ones. `boat` takes the shape, the colour of each plank, the rail and whether there is an outboard. Their paint and glass (`enamel`) reflect the sky colours by formula, not with a second render. If you move a boat, move its entry in `boatsAt` too, so no boulder lands on it. The Blender models `truck`, `boat_red` and `boat_blue` are no longer loaded.

The pergola, the tiled bench and the gallery's picture walls are built in `main.js` too (`pergola.glb` and `bench.glb` are no longer loaded). The blue tiles on the bench and stair come from the photo of the real bench: `textures/make_tiles.py` straightens one tile and turns it into a repeating 2 x 2 block. The cane roof (`cane` in `make_textures.py`) comes from the photo of the covered terrace. `pergolaShade` is the shade on the grass; `applySky()` fades it with the sun.

Trunks, branches, lemons, dates, hibiscus flowers and terracotta pots are built by `trunks()` in `main.js`, each in a near and a far version; only the leaf outlines of `palm`, `citrus`, `bougainvillea`, `hibiscus` and `pot` still come from Blender. `barkMat` draws the palm's leaf scars and the ridges in the bark.

The open slope is drawn in the ground shader: `ash.webp` (black ash) and `scoria.webp` (rust-red rock), both from the photo of the cone, on the volcano; dry meadow and scrub below; `ash.webp` tinted brown on the footpath. `terrain()` cuts rain gullies into the cone, away from the path.

Start-up: `compileAll()` submits every shader at once and waits for them without freezing the page, then the first frame is drawn. The Blender models join the same way, on a hidden layer until their shaders are ready. `terrain()` is called over a hundred thousand times while the scene is built, so keep it cheap. When testing on a phone over `http://`, expect start-up to look far slower than the real site: Safari runs JavaScript several times slower on insecure pages. On a first visit the shaders are most of the wait, so a new material should exist before `compileAll()` runs. Place scenery with `rnd`, `rr` or `hash`, never `Math.random`, or the layout changes on every load.

Every rock is made in `main.js`: `rockShape` cuts a ball with flat faces (a low `p` gives sea-worn stones, a high one broken lava), and `rockMat` covers it with `basalt.webp`, a pitted beach boulder whose dark spots are also used as depth. Beach stones are wet near the waterline; hillside ones carry lichen. `blockStones` lays them on the slope. The Blender models `rock_a` and `rock_b` are no longer loaded.

The eruption uses no pictures. In `main.js`, `spawn()` sets how high, wide and long-lived the lava is, `sparkMat` draws each piece as a short streak, `puffs` are the smoke, and the glowing crust and lava runs on the cone are part of the ground material (`lavaU`). It erupts every 20 to 32 seconds; `__erupt()` in the browser console sets one off at once.

After changing any texture, raise `TEX_V` in `main.js` and rebuild the script, so browsers fetch the new pictures.
