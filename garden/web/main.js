import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeVertices, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ---------- helpers ----------
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const rr = (a, b) => a + (b - a) * rnd();
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  return lerp(lerp(hash(xi, zi), hash(xi + 1, zi), u), lerp(hash(xi, zi + 1), hash(xi + 1, zi + 1), u), v);
}

// ---------- terrain ----------
const PEAK = { x: -70, z: 90 };
const KNOTS = [[130, 80], [0, 60], [-60, 38], [-100, 22], [-150, 12], [-165, 12], [-172, 8], [-190, 8], [-205, 1.2], [-225, 0.2], [-260, -3], [-300, -6]];
const KZ = KNOTS.map((k) => k[0]), KY = KNOTS.map((k) => k[1]);
function profile(z) {
  if (z >= KZ[0]) return KY[0];
  for (let i = 1; i < KZ.length; i++) if (z >= KZ[i]) return KY[i - 1] + (KY[i] - KY[i - 1]) * ((KZ[i - 1] - z) / (KZ[i - 1] - KZ[i]));
  return KY[KY.length - 1];
}
const pathX = (z) => (z <= -110 ? 0 : 6 * Math.sin(z * 0.045) * sstep(-110, -70, z));
// Height of the ground. Asked for well over a hundred thousand times at start-up, so each part is only worked out where it changes the answer.
function terrain(x, z) {
  let y = profile(z);
  const dx = x - PEAK.x, dz = z - PEAK.z, d = Math.sqrt(dx * dx + dz * dz), ax = Math.abs(x);
  if (d < 26) y += Math.min(95 - 0.6 * d, 86.6 + (noise(x * 0.23 + 9, z * 0.23) - 0.5) * 5 + (d < 9 ? (d - 9) * 0.5 : 0));   // a broken rim round the vents, not a point
  else if (d < 159) y += Math.max(0, 95 - 0.6 * d);
  if (d < 64) y += Math.pow(64 - Math.max(d, 13), 2) * 0.0065;                      // steeper towards the top, so its face shows from below
  if (z > -110) {
    const off = Math.abs(x - pathX(z));
    if (off > 2) {                                           // rough ground only on the open slope, off the path
      const wild = sstep(-110, -85, z) * sstep(2, 9, off);
      y += (noise(x * 0.06, z * 0.06) - 0.5) * 9 * wild + (noise(x * 0.25, z * 0.25) - 0.5) * 1.6 * wild;
    }
    if (d > 16 && d < 118 && off > 5) y -= 3.4 * Math.pow(1 - Math.abs(noise(Math.atan2(dz, dx) * 7 + 40, d * 0.03) - 0.5) * 2, 3) * sstep(16, 34, d) * sstep(118, 84, d) * sstep(5, 14, off);   // gullies the rain has cut in the ash
  }
  if (ax > 70 && z < 60) y -= Math.pow(ax - 70, 2) * 0.006 * sstep(60, -40, z); // island falls away to the sea at the sides
  return y;
}

// ---------- renderer / scene ----------
const canvas = document.getElementById('scene');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { document.documentElement.classList.add('no-gl'); throw e; }      // no WebGL: the page stays readable as plain cards
document.documentElement.classList.add('has-gl');
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0a0c1c, 30, 430);
const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 9000);

const hemi = new THREE.HemisphereLight(0xffffff, 0x333333, 1);
const sun = new THREE.DirectionalLight(0xffffff, 1);
const lava = new THREE.PointLight(0xff5a1a, 2, 0, 0);
lava.position.set(PEAK.x, terrain(PEAK.x, PEAK.z) + 6, PEAK.z);
scene.add(hemi, sun, sun.target, lava);

// ---------- photo textures (assets/garden/tex, cut from Luke's Stromboli photos by garden/textures/make_textures.py) ----------
// Each starts as one pixel of its average colour, so the scene looks right before the pictures arrive.
const SMALL = Math.min(window.innerWidth, window.innerHeight) < 700;      // phones get half-size textures
const TEX_MEAN = { paving: [134, 127, 117], sand: [52, 50, 51], plaster: [229, 225, 216], turf: [120, 120, 100], lava: [84, 80, 79], basalt: [110, 110, 110], cane: [142, 106, 76], tiles: [133, 141, 178], ash: [62, 59, 57], scoria: [156, 108, 87] };
const TEX_V = '?v=4';                                                     // change when the pictures in assets/garden/tex change
const texU = Object.fromEntries(Object.entries(TEX_MEAN).map(([name, c]) => {
  const px = new THREE.DataTexture(new Uint8Array([...c, 255]), 1, 1); px.colorSpace = THREE.SRGBColorSpace; px.needsUpdate = true;
  const u = { value: px };
  new THREE.TextureLoader().load('assets/garden/tex/' + name + (SMALL ? '-s' : '') + '.webp' + TEX_V, (t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = SMALL ? 4 : 8; renderer.initTexture(t); u.value = t; if (u.then) u.then(t); px.dispose();
  });
  return [name, u];
}));
const lavaU = { uHeat: { value: 0 }, uGlow: { value: 1 } }, SCIARA = -1.4;   // how hot the summit is; the direction (in the x/z plane) of the flank the lava runs down
const shadeU = { uShade: { value: null }, uShadeM: { value: new THREE.Matrix4() }, uShadeOn: { value: 0 } };   // soft contact shading, see bakeShade()
const glslGround = `float groundY(float z){\n` + KNOTS.slice(0, -1).map(([z0, y0], i) => { const [z1, y1] = KNOTS[i + 1];
  return `  if (z >= ${z1.toFixed(1)}) return mix(${y0.toFixed(2)}, ${y1.toFixed(2)}, clamp((${z0.toFixed(1)} - z) / ${(z0 - z1).toFixed(1)}, 0.0, 1.0));`; }).join('\n') + `\n  return ${KNOTS[KNOTS.length - 1][1].toFixed(2)};\n}`;
const glslPhoto = `varying vec3 vWP;
  ${glslGround}
  float fall(float hi, float lo, float x){ return 1.0 - smoothstep(lo, hi, x); }
  float pHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float pNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(pHash(i), pHash(i + vec2(1, 0)), f.x), mix(pHash(i + vec2(0, 1)), pHash(i + vec2(1, 1)), f.x), f.y); }`;
const worldPos = (sh) => {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
    .replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 wp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp;
      #endif
      vWP = (modelMatrix * wp).xyz; }`);
};
// Lays a texture over a material from whichever side each face points to, so the models need no UVs. The material's own colour still tints it.
function photoSurface(m, name, size, plaster = false) {
  const mean = new THREE.Color().setRGB(...TEX_MEAN[name].map((v) => v / 255), THREE.SRGBColorSpace);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uPhoto = texU[name]; worldPos(sh); const own = plaster === 'own';
    if (own) { sh.uniforms.uStone = texU.lava; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aHE; varying vec2 vHE;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vHE = aHE;'); }
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D uPhoto;${own ? 'uniform sampler2D uStone; varying vec2 vHE;' : ''}\n${glslPhoto}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        { vec3 q = vWP / ${size.toFixed(2)}, qx = dFdx(q), qy = dFdy(q), a = abs(cross(qx, qy));
          vec3 tx = a.x > a.y && a.x > a.z ? textureGrad(uPhoto, q.zy, qx.zy, qy.zy).rgb : a.y > a.z ? textureGrad(uPhoto, q.xz, qx.xz, qy.xz).rgb : textureGrad(uPhoto, q.xy, qx.xy, qy.xy).rgb;
          diffuseColor.rgb *= ${own ? 'mix(vec3(1.0), ' : '('}tx / vec3(${mean.r.toFixed(4)}, ${mean.g.toFixed(4)}, ${mean.b.toFixed(4)})${own ? ', 0.62)' : ')'};
          ${plaster ? `${own ? '{' : 'if (abs(vWP.x) < 70.0) {'}                    // rain-splash grime and shade where a wall meets the ground
            float h = ${own ? 'vHE.x' : 'vWP.y - groundY(vWP.z)'}, along = vWP.x + vWP.z, n = pNoise(vec2(along * 1.3, vWP.y * 1.3)), side = 1.0 - smoothstep(0.5, 0.8, a.y / (length(a) + 1e-9));
            float grime = fall(1.0, 0.0, h - n * 0.7) * 0.75 + smoothstep(0.55, 0.85, pNoise(vec2(along * 3.1, vWP.y * 0.35))) * 0.22;
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.60, 0.56, 0.47), clamp(grime, 0.0, 1.0) * side) * mix(0.62, 1.0, smoothstep(-0.05, 0.45, h));
            ${own ? `if (h < 2.7) { vec2 lq = vWP.xz * 85.0; float lich = smoothstep(0.50, 0.80, pNoise(lq) * 0.6 + pNoise(lq * 0.37) * 0.4) * smoothstep(0.35, 0.7, pNoise(vWP.xz * 2.3 + 7.0)) * (1.0 - side) * (1.0 - smoothstep(0.3, 1.0, length(fwidth(lq)))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.27, 0.22, 0.12), lich * 0.7); }   // lichen on the tops of low walls
            if (vHE.y > 0.0) {                          // the plaster has come away from the lava stone at the foot of the wall
              float edge = vHE.y * (0.12 + 0.75 * pNoise(vec2(along * 0.35, 4.0)) * pNoise(vec2(along * 1.7, 9.0)) + 0.1 * pNoise(vec2(along * 6.0, vWP.y * 6.0)));
              vec2 su = (a.x > a.z ? vWP.zy : vWP.xy) / 1.1, sx = dFdx(su), sy = dFdy(su);
              if (h < edge + 0.05) { vec2 g = su * vec2(3.0, 4.2) + pNoise(su * 3.0) * 0.5, c0 = floor(g), f = g - c0; float d1 = 9.0, d2 = 9.0, id = 0.0;      // rubble: rounded stones set in pale mortar
                for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 o = vec2(float(i), float(j)), k = c0 + o; float r1 = fract(sin(dot(k, vec2(127.1, 311.7))) * 43758.5), r2 = fract(r1 * 91.7); float dd = length(o + 0.2 + 0.6 * vec2(r1, r2) - f); if (dd < d1) { d2 = d1; d1 = dd; id = r2; } else if (dd < d2) d2 = dd; }
                float px = length(fwidth(g)), joint = smoothstep(0.02, 0.10 + px, d2 - d1);
                vec3 st = textureGrad(uStone, su * 2.3, sx * 2.3, sy * 2.3).rgb * mix(vec3(0.8, 0.78, 0.8), vec3(2.6, 1.95, 1.6), id) * (0.75 + 0.4 * smoothstep(0.7, 0.1, d1)); st = mix(vec3(0.17, 0.15, 0.13), st, mix(joint, 0.8, clamp(px * 1.5, 0.0, 1.0))); diffuseColor.rgb = mix(diffuseColor.rgb * 0.7, st * mix(0.5, 1.0, smoothstep(0.0, 0.3, h)), fall(edge + 0.03, edge, h) * side); }
            }` : ''}
          }` : ''} }`);
  };
  m.customProgramCacheKey = () => 'photo-' + name + size + plaster;
  return m;
}

const mat = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, flatShading: true, ...o });
const M = {
  white: mat(0xf2efe8), stone: mat(0x3a3432), blue: mat(0x2f62b8), sky: mat(0x9cc3e0), wood: mat(0x7a5a3c),
  green: mat(0x4f7a35), dgreen: mat(0x2f5a2c), lgreen: mat(0x8fae5a), pink: mat(0xd9245f), terracotta: mat(0xb5613c),
  dark: mat(0x1b1b1d), red: mat(0xc23b2a), cat: mat(0x6b5a45), goat: mat(0xefe9dc), yellow: mat(0xe6d08a), orange: mat(0xf2a02a),
};
photoSurface(M.white, 'plaster', 3, true); photoSurface(M.stone, 'lava', 1.4);
const add = (geo, m, x, y, z, parent = scene) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
const box = (w, h, d, m, x, y, z, parent) => add(new THREE.BoxGeometry(w, h, d), m, x, y, z, parent);

// terrain mesh: painted vertex colours on the slopes, photo textures on the lane, garden path and beach
let ground;
{
  const W = 560, D = 460, sx = 220, sz = 180;
  const geo = new THREE.PlaneGeometry(W, D, sx, sz);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0, -85);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color();
  const scrub = new THREE.Color(0x5d7a3a), scrub2 = new THREE.Color(0x86934f),
    lawn = new THREE.Color(0x6f9146), sand = new THREE.Color(0x1c1c1f);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = terrain(x, z);
    pos.setY(i, y - (Math.abs(x) < 3 && z < -165.5 && z > -171 ? 0.9 : 0));   // cut a trench for the stair model
    const n = noise(x * 0.15, z * 0.15);
    c.copy(scrub).lerp(scrub2, n);
    if (z < -148 && z > -192 && Math.abs(x) < 16) c.copy(lawn).lerp(scrub2, n * 0.3);
    c.lerp(sand, sstep(-192, -200, z));                          // black beach
    c.lerp(sand, sstep(4, 0.5, y) * sstep(-150, -200, z + Math.abs(x) * 0.2));
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const nor = new Float32Array(pos.count * 3), nv = new THREE.Vector3(), e = 0.6;      // smooth normals from the height function itself (the stair trench would bend averaged ones)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    nv.set(terrain(x - e, z) - terrain(x + e, z), 2 * e, terrain(x, z - e) - terrain(x, z + e)).normalize().toArray(nor, i * 3);
  }
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  const gm = new THREE.MeshLambertMaterial({ vertexColors: true }), peak = `vec2(${PEAK.x.toFixed(1)}, ${PEAK.z.toFixed(1)})`;
  gm.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uPaving: texU.paving, uSand: texU.sand, uTurf: texU.turf, uAsh: texU.ash, uScoria: texU.scoria }, lavaU, shadeU); worldPos(sh);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D uPaving, uSand, uShade, uTurf, uAsh, uScoria; uniform float uHeat, uGlow; uniform mat4 uShadeM; uniform float uShadeOn;
      ${glslPhoto}
      const mat2 TURN = mat2(0.664, 0.498, -0.498, 0.664);
      vec3 twice(sampler2D t, vec2 uv, vec2 dx, vec2 dy, float k){      // two lays of the same texture, so it doesn't visibly repeat; the second is only read where it shows
        vec3 a = k < 0.999 ? textureGrad(t, uv, dx, dy).rgb : vec3(0.0);
        return k > 0.001 ? mix(a, textureGrad(t, TURN * uv + 0.37, TURN * dx, TURN * dy).rgb, k) : a; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float photo = 0.0, ashK = 0.0, grit = 0.0;
        { vec2 p = vWP.xz, px = dFdx(p), py = dFdy(p), t = p / 2.1, q = p - ${peak}; float cone = length(q), track = 0.0;
          float mid = pNoise(p * 0.9);
          if (p.y > -106.0) {                                                      // the open slope: bare ash above, straw and scrub below
            float fine = pNoise(p * 5.0);
            ashK = fall(140.0, 112.0, cone + pNoise(p * 0.12) * 26.0 + (mid - 0.5) * 9.0 + (fine - 0.5) * 7.0);
            track = fall(2.5, 1.5, abs(p.x - 6.0 * sin(p.y * 0.045) * smoothstep(-110.0, -70.0, p.y)) + (mid - 0.5) * 1.3 + (fine - 0.5) * 0.7) * smoothstep(-104.0, -98.0, p.y);
          }
          float bare = max(ashK, track);
          if (bare < 0.999) { vec3 turf = textureGrad(uTurf, t, px / 2.1, py / 2.1).rgb * 0.6 + texture2D(uTurf, t.yx * 0.23 + 0.4).rgb * 0.4;             // grass and earth detail over the painted colours
            float straw = smoothstep(0.47, 0.60, pNoise(p * 0.035 + 3.0) * 0.55 + pNoise(p * 0.11) * 0.3 + pNoise(p * 0.6) * 0.15); straw = max(straw, fall(176.0, 138.0, cone + (mid - 0.5) * 24.0) * 0.9) * smoothstep(-108.0, -88.0, p.y);         // dry meadow in broad patches
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.3419, 0.2789, 0.1170), straw * 0.75);
            diffuseColor.rgb *= mix(vec3(1.0), turf / vec3(0.1878, 0.1878, 0.1274), 0.9) * mix(0.78, 1.16, pNoise(p * 0.35)); }
          if (bare > 0.0) {
            float ang = atan(q.y, q.x), slide = pNoise(vec2(ang * 34.0, cone * 0.05)) * 0.6 + pNoise(vec2(ang * 90.0 + 7.0, cone * 0.09)) * 0.4, broad = smoothstep(0.4, 0.6, pNoise(p * 0.31));   // slides of coarse and fine ash run straight downhill
            vec3 a = twice(uAsh, p / 2.4, px / 2.4, py / 2.4, broad); grit = a.g / 0.0437;
            a = mix(a, texture2D(uAsh, t.yx * 0.17).rgb, 0.3) * mix(0.62, 1.5, smoothstep(0.25, 0.75, slide)) * mix(0.8, 1.2, pNoise(p * 0.05));
            float burnt = smoothstep(0.55, 0.67, pNoise(vec2(ang * 11.0 + 2.0, cone * 0.04)) * 0.6 + pNoise(p * 0.10 + 5.0) * 0.3 + pNoise(p * 0.7) * 0.1) * smoothstep(14.0, 30.0, cone) * (1.0 - track);   // rust-red scoria where the ash has slid away
            if (burnt > 0.0) { vec3 r = twice(uScoria, p / 5.0, px / 5.0, py / 5.0, broad); a = mix(a, r * mix(0.38, 0.72, slide), burnt * 0.85); }
            vec3 soil = pow(grit, 0.55) * vec3(0.1221, 0.0844, 0.0578);                                                                                                 // lower down the footpath is trodden earth
            a = mix(soil * mix(0.8, 1.15, mix(slide, broad, 0.5)), a, ashK); diffuseColor.rgb = mix(diffuseColor.rgb, a, bare); grit *= bare; }
        }
        if (vWP.z < -92.0) {
          vec2 p = vWP.xz, px = dFdx(p), py = dFdy(p); float n = pNoise(p * 1.1), fine = pNoise(p * 4.3), broad = smoothstep(0.35, 0.65, pNoise(p * 0.23));
          float off = abs(p.x - 6.0 * sin(p.y * 0.045) * smoothstep(-110.0, -70.0, p.y));
          float lane = fall(-97.0, -101.0, p.y + (n - 0.5) * 4.0) * smoothstep(-193.0, -190.5, p.y + (n - 0.5) * 3.0) * fall(3.75, 3.25, off + (n - 0.5) * 0.7 + (fine - 0.5) * 0.4);
          float beach = fall(-194.5, -198.5, p.y + (n - 0.5) * 3.5 + (fine - 0.5) * 1.2);
          if (lane > 0.0) {
          vec3 pav = twice(uPaving, p / 3.4, px / 3.4, py / 3.4, broad) * mix(0.86, 1.1, pNoise(p * 0.5));
          pav = mix(pav, pav * vec3(0.62, 0.66, 0.44), smoothstep(2.2, 3.3, off + (n - 0.5) * 0.9) * 0.7);                                  // moss and dirt gather at the edges
          diffuseColor.rgb = mix(diffuseColor.rgb, pav, lane); }
          if (beach > 0.0) {
          const vec2 SZ = vec2(3.0, 3.6); vec3 snd = twice(uSand, p / SZ, px / SZ, py / SZ, broad) * mix(0.85, 1.3, pNoise(p * 0.4));
          float tide = vWP.y + (pNoise(p * vec2(0.35, 0.2)) - 0.5) * 0.35;
          snd *= mix(0.5, 1.0, smoothstep(0.12, 0.42, tide));                                                                                 // wet sand
          diffuseColor.rgb = mix(diffuseColor.rgb, snd, beach); }
          photo = smoothstep(-93.0, -99.0, p.y);
          vec4 sp = uShadeM * vec4(vWP, 1.0); vec2 suv = sp.xy * 0.5 + 0.5, m = smoothstep(vec2(0.0), vec2(0.04), suv) * (1.0 - smoothstep(vec2(0.96), vec2(1.0), suv));
          diffuseColor.rgb *= 1.0 - texture2D(uShade, suv).r * m.x * m.y * uShadeOn;
        }`)
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        normal = normalize(vNormal);
        if (grit > 0.0) {                                                         // stones and grit stand up from the ash
          float h = sqrt(min(grit, 4.0)) * 0.007 * (1.0 - smoothstep(5.0, 13.0, length(vWP - cameraPosition))); vec3 P = -vViewPosition, dx = dFdx(P), dy = dFdy(P), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1);
          normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2)); }`)
      .replace('#include <fog_fragment>', `#ifdef USE_FOG
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(fogNear, fogFar, vFogDepth) * (1.0 - 0.45 * ashK));                       // the black cone stays dark through the haze
      #endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { vec2 q = vWP.xz - ${peak}; float d = length(q);
          if (d < 80.0) {                                                       // lava on the ground: a cooling crust round the rim, and two thin runs down the flank
            float n = pNoise(vWP.xz * 0.5) * 0.35 + pNoise(vWP.xz * 2.3) * 0.35 + pNoise(vWP.xz * 5.9) * 0.3, reach = 10.0 + 14.0 * uHeat;
            float crust = fall(reach + 7.0, reach - 6.0, d + (n - 0.5) * 9.0) * smoothstep(0.62 - 0.12 * uHeat, 0.80 - 0.08 * uHeat, n);
            float along = dot(q, vec2(${Math.cos(SCIARA + 0.15).toFixed(4)}, ${Math.sin(SCIARA + 0.15).toFixed(4)})), side = dot(q, vec2(${(-Math.sin(SCIARA + 0.15)).toFixed(4)}, ${Math.cos(SCIARA + 0.15).toFixed(4)}));
            float w1 = abs(side - 3.0 - 5.0 * (pNoise(vec2(along * 0.07, 3.0)) - 0.5) * along * 0.06), w2 = abs(side + 6.0 + along * 0.13 - 4.0 * (pNoise(vec2(along * 0.09, 8.0)) - 0.5));
            float runs = max(fall(1.0, 0.2, w1) * fall(40.0 + 36.0 * uHeat, 14.0 + 26.0 * uHeat, along), fall(0.8, 0.15, w2) * fall(26.0 + 30.0 * uHeat, 9.0 + 18.0 * uHeat, along) * 0.8) * step(4.0, along) * smoothstep(0.2, 0.55, pNoise(vec2(along * 0.55, side * 1.3)));
            float hot = max(crust, runs) * uGlow;
            totalEmissiveRadiance += hot * mix(vec3(0.7, 0.045, 0.004), vec3(1.0, 0.30, 0.035), clamp(hot * (0.4 + 0.6 * uHeat), 0.0, 1.0)) * (0.7 + 0.7 * uHeat);
          } }`);
  };
  ground = new THREE.Mesh(geo, gm); scene.add(ground);
}

// Colours of the air, shared by the sky, the far sea and the islands. applySky() sets them for the time of day.
const skyU = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, glow: { value: new THREE.Color() },
  lit: { value: new THREE.Color() }, shade: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 0, -1) }, uCloud: { value: 0 }, uClouds: { value: null }, uTime: { value: 0 } };

// sea: low swells rolling in towards the beach, and foam that forms only where the water meets the shore.
// The shader works out the water depth from the island's own profile, so the foam follows the real coastline
// and fades out with it instead of running off in a straight line.
const seaU = { uTime: { value: 0 } };
const seaMat = new THREE.MeshPhongMaterial({ color: 0x35556b, flatShading: true, shininess: 70, specular: 0x3a4a58 });   // facets catch the sun
let sea;
{
  const kz = KNOTS.filter(([z]) => z <= -150);                       // the shore half of the profile, as GLSL
  const glslProfile = `float seaProfile(float z){\n` + kz.slice(0, -1).map(([z0, y0], i) => { const [z1, y1] = kz[i + 1];
    return `  if (z >= ${z1.toFixed(1)}) return mix(${y0.toFixed(2)}, ${y1.toFixed(2)}, (${z0.toFixed(1)} - z) / ${(z0 - z1).toFixed(1)});`; }).join('\n')
    + `\n  return ${kz[kz.length - 1][1].toFixed(2)};\n}`;
  const common = `uniform float uTime;
    ${glslProfile}
    float seaGround(vec2 p){ return seaProfile(p.y) - pow(max(0.0, abs(p.x) - 70.0), 2.0) * 0.006; }   // terrain() near the shore
    float fall(float hi, float lo, float x){ return 1.0 - smoothstep(lo, hi, x); }          // 1 below lo, 0 above hi
    float seaHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float seaNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(seaHash(i), seaHash(i + vec2(1, 0)), f.x), mix(seaHash(i + vec2(0, 1)), seaHash(i + vec2(1, 1)), f.x), f.y); }`;
  seaMat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = seaU.uTime; ['top', 'mid', 'hor', 'glow', 'uSunDir'].forEach((k) => { sh.uniforms[k] = skyU[k]; });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\n${common}\nvarying vec3 vSeaW;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 sw = (modelMatrix * vec4(position, 1.0)).xyz;
        float inner = fall(340.0, 260.0, abs(sw.x)) * smoothstep(-525.0, -470.0, sw.z) * fall(-172.0, -200.0, sw.z);   // calm at the patch's edges
        float deep = smoothstep(-0.2, 2.0, -seaGround(sw.xz));
        float h = 0.3 * sin(dot(sw.xz, vec2(0.05, 0.22)) + uTime * 1.0 + 1.5 * seaNoise(sw.xz * 0.02))   // the long swell, bent a little
                + 0.14 * sin(dot(sw.xz, vec2(-0.21, 0.17)) + uTime * 0.8) + 0.08 * sin(dot(sw.xz, vec2(0.37, 0.29)) + uTime * 1.7)
                + 0.1 * (seaNoise(sw.xz * 0.18 + vec2(0.0, uTime * 0.4)) - 0.5);                              // chop
        h *= inner * (0.35 + 0.65 * deep);
        transformed.z += h; vSeaW = sw + vec3(0.0, h, 0.0);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\n${common}\nvarying vec3 vSeaW;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float depth = vSeaW.y - seaGround(vSeaW.xz);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.25, 1.55, 1.45) + vec3(0.02, 0.06, 0.06), fall(3.5, 0.2, depth) * 0.6);   // shallows
        float near = fall(4.5, 0.6, depth);
        float roll = fract(depth * 0.55 + uTime * 0.22 + 0.6 * seaNoise(vSeaW.xz * vec2(0.035, 0.08)));   // wavy bands creeping ashore
        float crest = smoothstep(0.0, 0.04, roll) * fall(0.2, 0.05, roll);
        float lace = seaNoise(vSeaW.xz * vec2(0.22, 0.5) + vec2(uTime * 0.07, 0.0)) * 0.65 + seaNoise(vSeaW.xz * vec2(0.9, 1.6) - uTime * 0.2) * 0.35;
        float breakup = smoothstep(0.42, 0.72, lace + 0.3 * near - 0.1);
        float swash = 0.35 * sin(uTime * 0.9 + vSeaW.x * 0.04) + 0.25;                               // the wash slides up and back
        float wash = fall(0.32, 0.0, depth - swash * 0.25) * (0.75 + 0.25 * seaNoise(vSeaW.xz * 0.6 + uTime * 0.3));
        float foam = clamp(max(crest * breakup * near, wash), 0.0, 1.0);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.95, 0.96), foam * 0.85);`)
      .replace('void main() {', 'uniform vec3 top, mid, hor, glow, uSunDir;\nvoid main() {')
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        { float far = length(vSeaW - cameraPosition), sc = 1.0 / (1.0 + far * 0.0022); vec2 w = vSeaW.xz * vec2(0.22, 1.3) * sc;       // ripples, so the sun breaks into glitter instead of flat facets
          vec2 r = vec2(seaNoise(w + uTime * 0.25), seaNoise(w * 1.3 + 17.0 - uTime * 0.21)) + 0.5 * vec2(seaNoise(w * 2.7 - uTime * 0.4), seaNoise(w * 3.1 + 5.0 + uTime * 0.35)) - 0.75;
          normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.65) + (viewMatrix * vec4(r.x * 0.10, 0.0, r.y * 0.16, 0.0)).xyz); }`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        { vec3 d = vSeaW - cameraPosition; float dist = length(d); d /= dist;                                   // the sea mirrors the sky more the flatter you look across it
          float ruffle = seaNoise(vSeaW.xz * vec2(0.004, 0.02) + uTime * 0.02) * 0.6 + seaNoise(vSeaW.xz * vec2(0.0012, 0.006)) * 0.4;
          float mirror = pow(1.0 - clamp(-d.y, 0.0, 1.0), 6.0) * (0.42 + 0.3 * ruffle) * (1.0 - foam);
          float toSun = max(0.0, dot(normalize(d.xz), normalize(uSunDir.xz)));
          vec3 sky = mix(mid, top, 0.45) * 0.9 + glow * pow(toSun, 60.0) * 0.6;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, sky, mirror);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, hor, 0.3 * smoothstep(400.0, 7000.0, dist)); }`)
      .replace('#include <fog_fragment>', '');
  };
  // a finely divided patch of water off the beach, where the swells and foam are, ringed by flat sea out to the horizon
  const piece = (x0, x1, z0, z1, sx = 1, sz = 1) => {
    const m = add(new THREE.PlaneGeometry(x1 - x0, z0 - z1, sx, sz), seaMat, (x0 + x1) / 2, 0, (z0 + z1) / 2); m.rotation.x = -Math.PI / 2; return m;
  };
  sea = piece(-350, 350, -170, -530, 175, 90);
  piece(-8000, 8000, 1600, -170); piece(-8000, 8000, -530, -8500); piece(-8000, -350, -170, -530); piece(350, 8000, -170, -530);
}

// sky dome, stars, sun disc, far islands
// The clouds are a photo turned into two maps (garden/textures/make_horizon.py): how much cloud, and how brightly lit. They repeat every quarter turn.
const horizonTex = (name, done) => new THREE.TextureLoader().load('assets/garden/tex/' + name + (SMALL ? '-s' : '') + '.webp' + TEX_V, done);
const noCloud = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); noCloud.needsUpdate = true; skyU.uClouds.value = noCloud;
horizonTex('clouds', (t) => { t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; renderer.initTexture(t); skyU.uClouds.value = t; noCloud.dispose(); });
const dome = new THREE.Mesh(new THREE.SphereGeometry(1200, 24, 12), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
  vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `uniform vec3 top, mid, hor, glow, lit, shade, uSunDir; uniform sampler2D uClouds; uniform float uCloud, uTime; varying vec3 vD;
    void main(){
      vec3 d = normalize(vD); float h = max(d.y, 0.0), s = max(dot(d, uSunDir), 0.0);
      vec3 c = mix(mix(hor, mid, smoothstep(0.0, 0.16, h)), top, smoothstep(0.08, 0.62, h));
      c += glow * (0.55 * pow(s, 6.0) * exp(-h * 7.0) + 0.5 * pow(s, 90.0));
      if (uCloud > 0.0 && h < 0.72) {
        vec2 q = texture2D(uClouds, vec2(atan(d.x, -d.z) / 1.5707963 + 0.62 + uTime * 0.00025, (asin(h) - 0.035) / 0.76)).rg;
        vec3 cc = mix(shade, lit, smoothstep(0.25, 0.95, q.g)) + glow * pow(s, 8.0) * 0.5;
        c = mix(c, mix(cc, hor, 0.45 * exp(-h * 9.0)), min(1.0, q.r * 1.05) * uCloud * smoothstep(0.72, 0.5, h) * smoothstep(0.03, 0.06, h));
      }
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
      gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;   // stops the smooth gradient showing bands
    }`,
}));
dome.renderOrder = -2; scene.add(dome);
const starGeo = new THREE.BufferGeometry();
{
  const p = [];
  for (let i = 0; i < 700; i++) { const a = rr(0, Math.PI * 2), e = rr(0.05, 1.5); p.push(Math.cos(a) * Math.cos(e) * 1100, Math.sin(e) * 1100, Math.sin(a) * Math.cos(e) * 1100); }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
}
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, fog: false, depthWrite: false }));
stars.renderOrder = -1; scene.add(stars);
// a soft radial glow, built pixel by pixel: Safari dithers 2D-canvas gradients, and that noise turned into green specks once uploaded to WebGL
function glowTex(inner, outer) {
  const rgba = (c) => c.match(/[\d.]+/g).map(Number), a = rgba(inner), b = rgba(outer), S = 128, px = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = Math.hypot(x + 0.5 - S / 2, y + 0.5 - S / 2) / (S / 2), i = (y * S + x) * 4;
    const c = r < 0.25 ? a.map((v, k) => v + (b[k] - v) * r / 0.25) : b.map((v) => v * (1 - Math.min(1, (r - 0.25) / 0.75)));   // centre → mid stop → clear
    px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = Math.round(c[3] * 255);
  }
  const t = new THREE.DataTexture(px, S, S);
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
const sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,250,220,1)', 'rgba(255,150,50,0.55)'), blending: THREE.AdditiveBlending, fog: false, depthWrite: false, transparent: true }));
sunDisc.scale.setScalar(320); scene.add(sunDisc);
// Salina, Lipari and Panarea, cut from photos. They stand 5 km out, but are drawn as a small copy close to the camera
// (same picture on screen) so the sun, moon and stars still pass behind them.
const ISLE_K = 0.17, isles = new THREE.Group(); isles.visible = false; isles.scale.setScalar(5 * ISLE_K); scene.add(isles);
const isleU = { uTex: { value: null }, uLight: { value: new THREE.Color() }, mid: skyU.mid, hor: skyU.hor, glow: skyU.glow, uHaze: { value: 0.6 } };
const isleMat = new THREE.ShaderMaterial({
  uniforms: isleU, transparent: false, alphaToCoverage: true, fog: false,
  vertexShader: 'varying vec2 vUv; varying float vY; void main(){ vUv = uv; vY = position.y; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D uTex; uniform vec3 uLight, mid, hor; uniform float uHaze; varying vec2 vUv; varying float vY;
    void main(){
      vec4 t = texture2D(uTex, vUv); float a = clamp((t.a - 0.5) / max(fwidth(t.a), 0.001) + 0.5, 0.0, 1.0); if (a < 0.02) discard;
      vec3 air = mix(hor, mid, 0.55);
      gl_FragColor = vec4(mix(t.rgb * uLight * 1.5, air, clamp(uHaze + 0.18 * exp(-vY * 0.14), 0.0, 1.0)), a);
      #include <colorspace_fragment>
    }`,
});
[['Salina', 178, -1010, 330, 0.1733, 32, 384], ['Lipari', -292, -1000, 260, 0.1588, 448, 384], ['Panarea', -78, -1030, 84, 0.1086, 864, 128]].forEach(([, x, z, w, ratio, row, rows]) => {
  const g = new THREE.PlaneGeometry(w, w * ratio), uv = g.attributes.uv, h = 992;
  for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - (row + 1.5 + (1 - uv.getY(i)) * (rows - 3)) / h);
  g.translate(0, w * ratio / 2, 0); const m = new THREE.Mesh(g, isleMat); m.position.set(x, 0, z); isles.add(m);
});
horizonTex('islands', (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; renderer.initTexture(t); isleU.uTex.value = t; isles.visible = true; });

// eruption: steady spatter, and a paroxysm every 20-32 s that throws bombs high and sends lava tumbling down the flank
const N = SMALL ? 3600 : 5600, eGeo = new THREE.InstancedBufferGeometry(), ePos = new Float32Array(N * 3).fill(-9999), eCol = new Float32Array(N * 3), eSize = new Float32Array(N),
  eBase = new Float32Array(N), eVel = new Float32Array(N * 3), eLife = new Float32Array(N), eMax = new Float32Array(N), eDown = new Uint8Array(N);
const crater = new THREE.Vector3(PEAK.x, terrain(PEAK.x, PEAK.z) + 1, PEAK.z);
eGeo.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); eGeo.setIndex([0, 1, 2, 0, 2, 3]); eGeo.instanceCount = N;
[['iPos', ePos, 3], ['iVel', eVel, 3], ['iCol', eCol, 3], ['iSize', eSize, 1]].forEach(([k, a, n]) => eGeo.setAttribute(k, new THREE.InstancedBufferAttribute(a, n).setUsage(THREE.DynamicDrawUsage)));
// Each spark is a short streak from where it was a moment ago to where it is now, as a camera with a slow shutter sees it, with a soft halo.
// Sparks are painted over what's behind (premultiplied), never added or max-blended: summed orange clips to lime, and some GPUs
// get the MAX blend equation wrong and subtract instead, which turned dull lava dots teal against the crater glow
const sparkMat = new THREE.ShaderMaterial({
  uniforms: { uH: { value: 360 }, uOpacity: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, fog: false, side: THREE.DoubleSide,
  vertexShader: `attribute vec3 iPos, iVel, iCol; attribute float iSize; varying vec3 vC; varying vec2 vQ; varying float vL, vDim; uniform float uH;
    void main(){
      vec4 a = projectionMatrix * viewMatrix * vec4(iPos, 1.0), b = projectionMatrix * viewMatrix * vec4(iPos - iVel * 0.05, 1.0);
      if (iSize <= 0.0 || a.w < 1.0 || b.w < 1.0) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
      float asp = projectionMatrix[1][1] / projectionMatrix[0][0]; vec2 A = a.xy / a.w * vec2(asp, 1.0), B = b.xy / b.w * vec2(asp, 1.0), d = A - B; float len = length(d); if (len > 0.05) { B = A - d * 0.05 / len; d = A - B; len = 0.05; }
      d = len > 1e-5 ? d / len : vec2(1.0, 0.0); float r0 = iSize * projectionMatrix[1][1] / a.w, r = clamp(r0, 1.1 / uH, 0.0065), e = r * 3.0;    // never thinner than a pixel, just fainter; never a slab when one lands by the path
      vDim = min(1.0, r0 / r); vC = iCol; vL = len / r; vQ = vec2(position.x * 3.0, mix(-3.0, vL + 3.0, position.y));
      vec2 p = B + d * (vQ.y * r) + vec2(-d.y, d.x) * vQ.x * r; gl_Position = vec4(p / vec2(asp, 1.0) * a.w, a.z, a.w);
    }`,
  fragmentShader: `varying vec3 vC; varying vec2 vQ; varying float vL, vDim; uniform float uOpacity;
    void main(){
      float d = length(vec2(vQ.x, vQ.y - clamp(vQ.y, 0.0, vL))); if (d > 3.0) discard;
      float core = 1.0 - smoothstep(0.45, 1.15, d), halo = (1.0 - d / 3.0); halo *= halo * 0.22;
      float a = max(core, halo) * uOpacity * vDim; gl_FragColor = vec4(mix(vC * vec3(1.0, 0.55, 0.3), vC, core) * a, a * mix(0.6, 1.0, core));
    }`,
});
const sparks = new THREE.Mesh(eGeo, sparkMat); sparks.frustumCulled = false; sparks.renderOrder = 3; scene.add(sparks);   // in front of the glow and smoke
// light in the air: a hot column over the vents, and the wide red wash it throws on the haze. Built pixel by pixel, like glowTex, but falling off smoothly to nothing
function airGlow(hot, warm, tall) {
  const S = 128, px = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = (x + 0.5) / S * 2 - 1, v = (y + 0.5) / S * 2 - 1, r = Math.hypot(u * (tall ? 1 + 0.5 * v : 1), v), k = Math.pow(Math.max(0, 1 - r), 2.2), i = (y * S + x) * 4;
    for (let c = 0; c < 3; c++) px[i + c] = lerp(warm[c], hot[c], Math.min(1, k * k * 1.6)); px[i + 3] = Math.round(255 * k);
  }
  const t = new THREE.DataTexture(px, S, S); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, fog: false, depthWrite: false, transparent: true })); scene.add(sp); return sp;
}
const craterGlow = airGlow([255, 236, 170], [255, 104, 18], true), craterWash = airGlow([214, 84, 26], [122, 40, 26], false);
craterGlow.renderOrder = 2; craterWash.renderOrder = 0; craterGlow.position.copy(crater); craterWash.position.copy(crater).add(new THREE.Vector3(0, 14, 0));
const RIM = { x: 0.79, z: 0.61 };        // along the rim, across the view from the path
let eNext = 0;
function spawn(kind, power) {        // 0 idle spatter, 1 bomb, 2 lava running down the flank
  const i = eNext, j = i * 3; eNext = (eNext + 1) % N;
  let up, out, life, size, a = Math.random() * 6.283;
  const tiny = Math.pow(Math.random(), 2.5);                           // mostly small stuff, a few big clots
  if (kind === 0) { up = 6 + Math.random() * 11; out = 0.5 + Math.random() * 3; life = 1.6 + Math.random() * 2.2; size = 0.1 + tiny * 0.2; }
  else if (kind === 1) { const hi = Math.random(); up = (9 + 34 * hi * hi) * (0.55 + 0.45 * power) + Math.random() * 5; out = (1 + 15 * Math.random()) * (1 - 0.45 * hi); life = 5 + Math.random() * 7; size = 0.12 + tiny * 0.42; }
  else { a = SCIARA + (Math.random() - 0.5) * 1.5; up = 2 + Math.random() * 6; out = 4 + Math.random() * 9; life = 8 + Math.random() * 9; size = 0.16 + tiny * 0.4; }
  const vent = Math.random() < 0.62 ? 4.5 : -5.5, spread = Math.random() * 6.283, sr = Math.random() * 2.2;              // two vents, as in the photo
  const vx = crater.x + vent * RIM.x + Math.cos(spread) * sr, vz = crater.z + vent * RIM.z + Math.sin(spread) * sr;
  ePos[j] = vx; ePos[j + 1] = crater.y; ePos[j + 2] = vz;
  eVel[j] = Math.cos(a) * out; eVel[j + 1] = up; eVel[j + 2] = Math.sin(a) * out;
  eLife[i] = eMax[i] = life; eBase[i] = size; eDown[i] = kind === 0 ? 3 : 0;
}
// ash plume
const smokeTex = (() => {                // billowing smoke: layered noise, bent by more noise, thinning out to nothing at the edge
  const S = 128, px = new Uint8Array(S * S * 4), fbm = (x, y) => noise(x, y) * 0.5 + noise(x * 2.1 + 7, y * 2.1) * 0.27 + noise(x * 4.3, y * 4.3 + 3) * 0.15 + noise(x * 8.7 + 1, y * 8.7) * 0.08;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S * 5, v = y / S * 5, b = fbm(u + 31, v + 12), n = fbm(u + b * 1.6 + 50, v + b * 1.6 + 80), r = Math.hypot(x + 0.5 - S / 2, y + 0.5 - S / 2) / (S / 2), i = (y * S + x) * 4;
    const a = clamp((1 - r) * 1.7 + (n - 0.5) * 2.1 - 0.35, 0, 1) * sstep(1, 0.72, r), l = 165 + 90 * clamp(n * 1.8 - 0.4, 0, 1);
    px[i] = px[i + 1] = px[i + 2] = l; px[i + 3] = 255 * a;
  }
  const t = new THREE.DataTexture(px, S, S); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
})();
const smokeCol = new THREE.Color(), smokeHot = new THREE.Color(), hotA = new THREE.Color(1.5, 0.36, 0.04), hotB = new THREE.Color(0.8, 0.13, 0.035);
const puffs = Array.from({ length: 56 }, () => {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, opacity: 0, depthWrite: false, fog: false }));
  sp.userData = { age: 99, life: 1, v: new THREE.Vector3() }; sp.renderOrder = 1; sp.visible = false; scene.add(sp); return sp;
});
let smokeGlow = 1, time = 0, puffNext = 0, puffAcc = 0, nextErupt = 2.5, eruptStart = -99, emitIdle = 0, emitBig = 0, emitFlow = 0, heat = 0, envNow = 0;
window.__shade = shadeU; window.__erupt = () => { nextErupt = 0; }; window.__et = () => time - eruptStart;

// ---------- foliage ----------
// Plants are clusters of small cards cut from one sheet of photographed leaves, flowers, grass and reeds (garden/textures/make_foliage.py).
const CELL = { bloom: 0, bloomLeaf: 1, plumbago: 2, leaf: 3, scrub: 4, vine: 5, grass: 6, reed: 7, frond: 8, banana: 9, agave: 10, cactus: 11, pad: 11.5 };
const clearPx = new THREE.DataTexture(new Uint8Array([90, 100, 60, 0]), 1, 1); clearPx.needsUpdate = true;      // nothing shows until the sheet arrives
const foliage = new THREE.MeshLambertMaterial({ map: clearPx, vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.4, alphaToCoverage: true });
foliage.onBeforeCompile = (sh) => {                   // light each card by the way the whole plant faces there, not by which side of the card we see
  sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize(vNormal);');
};
new THREE.TextureLoader().load('assets/garden/tex/foliage' + (SMALL ? '-s' : '') + '.webp' + TEX_V, (t) => {
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; renderer.initTexture(t); foliage.map = t; clearPx.dispose();
});
const quietly = (fn) => { const keep = seed; try { return fn(); } finally { seed = keep; } };     // use random numbers without moving the plants placed after
const pick = (a) => a[Math.floor(rnd() * a.length)];
// cards: { p: centre, u, v: half-width and half-height vectors, n: normal for lighting, cell, c: brightness at the foot and head }
function cardGeometry(cards) {
  const pos = [], nor = [], uv = [], col = [], idx = [], P = new THREE.Vector3();
  cards.forEach(({ p, u, v, n, cell, c = [1, 1], tint = [1, 1, 1], flip, vr = [0, 1] }, k) => {
    const u0 = (cell % 4) / 4, v0 = (2 - Math.floor(cell / 4)) / 3;
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => {
      P.copy(p).addScaledVector(u, a).addScaledVector(v, b); pos.push(P.x, P.y, P.z); nor.push(n.x, n.y, n.z);
      uv.push(u0 + ((flip ? -a : a) * 0.5 + 0.5) / 4, v0 + (b < 0 ? vr[0] : vr[1]) / 3); const s = b < 0 ? c[0] : c[1]; col.push(s * tint[0], s * tint[1], s * tint[2]);
    });
    idx.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g;
}
// Covers the surface of some solid shapes (array of [geometry, matrix]) with n leaf cards, so a plant keeps its outline but loses its facets.
function leafCards(shapes, n, size, cells, tint) {
  const tris = []; let total = 0; const box3 = new THREE.Box3(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  shapes.forEach(([g, mt]) => {
    const p = g.attributes.position, ix = g.index, cnt = ix ? ix.count : p.count, at = (i, o) => o.fromBufferAttribute(p, ix ? ix.getX(i) : i).applyMatrix4(mt);
    for (let i = 0; i < cnt; i += 3) { at(i, a); at(i + 1, b); at(i + 2, c); const nn = b.clone().sub(a).cross(c.clone().sub(a)), ar = nn.length(); if (ar < 1e-9) continue; total += ar; tris.push([total, a.clone(), b.clone(), c.clone(), nn.normalize()]); [a, b, c].forEach((q) => box3.expandByPoint(q)); }
  });
  const mid = box3.getCenter(new THREE.Vector3()), h = Math.max(0.01, box3.max.y - box3.min.y), out = [], up = new THREE.Vector3(0, 1, 0);
  for (let k = 0; k < n; k++) {
    const r = (k + rnd()) / n * total, [, A, B, C, N] = tris.find((t) => t[0] >= r) || tris[tris.length - 1];
    let s = rnd(), t = rnd(); if (s + t > 1) { s = 1 - s; t = 1 - t; }
    const p = A.clone().addScaledVector(B.clone().sub(A), s).addScaledVector(C.clone().sub(A), t);
    const face = N.clone().add(new THREE.Vector3(rr(-0.7, 0.7), rr(-0.5, 0.7), rr(-0.7, 0.7))).normalize();
    const u = new THREE.Vector3().crossVectors(Math.abs(face.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : up, face).normalize().applyAxisAngle(face, rr(-0.6, 0.6)), v = new THREE.Vector3().crossVectors(face, u);
    const w = size * rr(0.38, 0.62), n2 = p.clone().sub(mid).normalize().multiplyScalar(0.8).add(N).add(new THREE.Vector3(0, 0.45, 0)).normalize(), lit = lerp(0.62, 1.12, clamp((p.y - box3.min.y) / h, 0, 1));
    out.push({ p: p.addScaledVector(N, -w * 0.25), u: u.multiplyScalar(w), v: v.multiplyScalar(w), n: n2, cell: pick(cells), c: [lit * 0.88, lit], tint, flip: rnd() < 0.5 });
  }
  return out;
}
// upright cards crossed at the root, for grass, broom and reeds
const tuftCards = (n, w, h, cell, foot, tint, lean = 0.12) => Array.from({ length: n }, (_, k) => {
  const a = Math.PI * k / n + rr(-0.2, 0.2), u = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), v = new THREE.Vector3(rr(-lean, lean), 1, rr(-lean, lean));
  return { p: v.clone().multiplyScalar(h / 2 - 0.05), u: u.multiplyScalar(w / 2), v: v.multiplyScalar(h / 2), n: new THREE.Vector3(rr(-0.3, 0.3), 1, rr(-0.3, 0.3)).normalize(), cell, c: [foot, 1.05], tint, flip: k % 2 };
});
// what each model swaps out: [materials to replace, cards, card size, cells to use]
const LEAVES = {
  bougainvillea: [[['SG_magenta', 'SG_pink'], 60, 0.95, [0, 0, 1]], [['SG_leaf_dark'], 16, 0.9, [1, 5]]],
  citrus: [[['SG_leaf_dark', 'SG_leaf'], 60, 0.85, [3, 3, 4]]],
  hibiscus: [[['SG_leaf_dark', 'SG_leaf'], 54, 0.6, [3]]],
  plumbago: [[['SG_leaf', 'SG_plumbago'], 46, 0.8, [2]]],
  caper: [[['SG_caper_leaf'], 26, 0.55, [3, 4]]],
  pot: [[['SG_leaf'], 14, 0.4, [3]], [['SG_pink'], 9, 0.3, [0]]],
};
// Smooth curved surfaces (succulent leaves, pads, ribbed stems) skinned from the same sheet, so they share the leaf material.
// Each part is a grid: at(a, b) gives the point for a, b in 0..1, out(p) which way is outside, uv(a, b) where in the cell, tone(a, b) the brightness.
class Skin {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; this.idx = []; }
  add(na, nb, at, { cell, out, uv = (a, b) => [a, b], tone = () => 1, tint = [1, 1, 1], lift = 0, poles = false }) {
    const base = this.pos.length / 3, half = cell === CELL.cactus || cell === CELL.pad, c = Math.floor(cell), u0 = (c % 4) / 4 + (cell > c ? 0.125 : 0), v0 = (2 - Math.floor(c / 4)) / 3, w = half ? 0.125 : 0.25;
    const p = new THREE.Vector3(), da = new THREE.Vector3(), db = new THREE.Vector3(), e = 0.02, q = (a, b, o) => at(clamp(a, 0, 1), clamp(b, 0, 1), o);
    for (let j = 0; j <= nb; j++) for (let i = 0; i <= na; i++) {
      const a = i / na, b = j / nb; q(a, b, p); const t = tone(a, b), [s, r] = uv(a, b);
      q(a + e, clamp(b, e, 1 - e), da).sub(q(a - e, clamp(b, e, 1 - e), new THREE.Vector3())); q(a, b + e, db).sub(q(a, b - e, new THREE.Vector3()));
      const n = da.cross(db).normalize(), o = out(p); if (n.dot(o) < 0) n.negate(); if (n.lengthSq() < 0.5) n.copy(o); n.y += lift; n.normalize();
      this.pos.push(p.x, p.y, p.z); this.nor.push(n.x, n.y, n.z); this.uv.push(u0 + (0.012 + 0.976 * s) * w, v0 + (0.006 + 0.988 * r) / 3); this.col.push(t * tint[0], t * tint[1], t * tint[2]);
      if (i < na && j < nb) { const k = base + j * (na + 1) + i; if (!(poles && j === 0)) this.idx.push(k, k + 1, k + na + 2); if (!(poles && j === nb - 1)) this.idx.push(k, k + na + 2, k + na + 1); }
    }
    return this;
  }
  group() {
    const g = new THREE.BufferGeometry(); [['position', this.pos, 3], ['normal', this.nor, 3], ['uv', this.uv, 2], ['color', this.col, 3]].forEach(([k, d, n]) => g.setAttribute(k, new THREE.Float32BufferAttribute(d, n)));
    g.setIndex(this.idx); return new THREE.Group().add(new THREE.Mesh(g, foliage));
  }
}
const pingpong = (x) => 1 - Math.abs((x % 2 + 2) % 2 - 1);
// a long leaf: starts at `root` heading `az` at pitch p0 and curls to pitch p1; `fold` lifts the edges into a channel
function longLeaf(skin, na, nb, { root, az, p0, p1, len, wide, fold, cell, tone, tint, roll = 0, bow = 1.3 }) {
  const N = 24, xs = [0], ys = [0], ps = [p0]; for (let i = 1; i <= N; i++) { const p = lerp(p0, p1, Math.pow(i / N, bow)); xs.push(xs[i - 1] + Math.cos(p) * len / N); ys.push(ys[i - 1] + Math.sin(p) * len / N); ps.push(p); }
  const look = (arr, b) => { const f = b * N, i = Math.min(N - 1, Math.floor(f)); return lerp(arr[i], arr[i + 1], f - i); }, ca = Math.cos(az), sa = Math.sin(az), upv = new THREE.Vector3(-ca * 0.4, 1, -sa * 0.4);
  skin.add(na, nb, (a, b, o) => {
    const s = (a - 0.5) * 2, x = look(xs, b), y = look(ys, b), p = look(ps, b), up = Math.abs(s) * fold * wide + s * roll * wide, side = s * wide / 2 * Math.sqrt(Math.max(0.1, 1 - fold * fold));
    const r = x - Math.sin(p) * up, h = y + Math.cos(p) * up; return o.set(root.x + ca * r - sa * side, root.y + h, root.z + sa * r + ca * side);
  }, { cell, out: () => upv, tone, tint, lift: 0.35 });
}
function succulents(kit) {
  const twice = (make) => { const lite = quietly(() => make(true)), full = make(false); full.userData.lite = lite.children[0].geometry; return full; };   // the same plant, near and far
  kit.agave = twice((lite) => { const s = new Skin(), n = 24;                              // agave: a rosette, upright in the heart and spreading at the rim
    for (let k = 0; k < n; k++) { const t = k / (n - 1), p0 = lerp(1.45, 0.22, Math.pow(t, 0.8)) + rr(-0.07, 0.07), sh = lerp(1.08, 0.9, t);
      longLeaf(s, lite ? 1 : 2, lite ? 2 : 4, { root: new THREE.Vector3(Math.cos(k * 2.4) * 0.05, 0.05, Math.sin(k * 2.4) * 0.05), az: k * 2.4 + rr(-0.12, 0.12), p0, p1: p0 - lerp(0.05, 0.4, t) + rr(-0.12, 0.12), len: lerp(0.72, 1.08, Math.sin(Math.min(1, t * 1.5) * 1.57)) * rr(0.92, 1.08), wide: 0.27, fold: 0.34, cell: CELL.agave, tone: (a, b) => sh * lerp(0.5, 1.12, Math.min(1, b * 1.8)) }); }
    return s.group(); });
  kit.prickly_pear = twice((lite) => { const s = new Skin(), pad = (base, rz, lean, size, depth) => {   // prickly pear: flat pads growing out of each other's rims
      const m = new THREE.Matrix4().makeRotationY(rz).multiply(new THREE.Matrix4().makeRotationZ(lean)), dir = new THREE.Vector3(0, 1, 0).applyMatrix4(m), mid = base.clone().addScaledVector(dir, 0.45 * size), sh = [0.98, 0.9, 0.8][depth] * rr(0.94, 1.06), young = depth === 0 ? [1.32, 1.42, 1.1] : [1.2, 1.3, 1.25];
      s.add(lite ? 6 : 9, lite ? 2 : 4, (a, b, o) => { const th = a * Math.PI * 2, f = b * Math.PI - Math.PI / 2, rho = Math.cos(f), yy = Math.sin(th), nar = 1 + 0.16 * yy; return o.set(Math.cos(th) * rho * 0.35 * size * nar, yy * rho * 0.48 * size, Math.sin(f) * 0.075 * size).applyMatrix4(m).add(mid); },
        { cell: CELL.pad, poles: true, out: (p) => p.clone().sub(mid).normalize(), tint: young, uv: (a, b) => { const rho = Math.cos(b * Math.PI - Math.PI / 2), th = a * Math.PI * 2; return [0.5 + 0.49 * Math.cos(th) * rho, 0.5 + 0.49 * Math.sin(th) * rho]; }, tone: (a, b) => sh * lerp(0.72, 1.08, 0.5 + 0.5 * Math.sin(a * Math.PI * 2) * Math.cos(b * Math.PI - Math.PI / 2)) });
      const rim = (g) => new THREE.Vector3(Math.sin(g) * 0.36 * size, Math.cos(g) * 0.46 * size, 0).applyMatrix4(m).add(mid);
      if (depth > 0) { const kids = 1 + (rnd() < 0.7); for (let i = 0; i < kids; i++) { const g = kids > 1 ? (i ? 0.62 : -0.62) + rr(-0.2, 0.2) : rr(-0.3, 0.3); pad(rim(g).addScaledVector(dir, -0.05), rz + rr(-0.9, 0.9), lean - g * 0.75 + rr(-0.15, 0.15), size * rr(0.74, 0.92), depth - 1); } }
      else { const fruit = Math.floor(rr(0, 3.6)); for (let i = 0; i < fruit; i++) { const g = (i - (fruit - 1) / 2) * 0.42 + rr(-0.08, 0.08), at = rim(g), d = at.clone().sub(mid).normalize(), side = new THREE.Vector3(0, 0, 1).applyMatrix4(m), wd = new THREE.Vector3().crossVectors(d, side), c = at.clone().addScaledVector(d, 0.05);
        s.add(lite ? 2 : 4, lite ? 1 : 2, (a, b, o) => { const r = 0.047 * Math.pow(Math.sin(Math.min(1, b * 0.88 + 0.06) * Math.PI), 0.6); return o.copy(at).addScaledVector(d, b * 0.13 - 0.015).addScaledVector(side, Math.cos(a * 6.2832) * r).addScaledVector(wd, Math.sin(a * 6.2832) * r); }, { cell: CELL.pad, out: (p) => p.clone().sub(c).normalize(), tint: rnd() < 0.7 ? [3.2, 0.32, 0.9] : [3.0, 1.1, 0.5], uv: (a, b) => [0.3 + a * 0.3, 0.3 + b * 0.15] }); } }
    };
    for (let k = 0; k < 3; k++) pad(new THREE.Vector3(rr(-0.25, 0.25), -0.05, rr(-0.25, 0.25)), k * 2.1 + rr(-0.4, 0.4), rr(-0.35, 0.35), rr(0.9, 1.15), 2);
    return s.group(); });
  { const s = new Skin(), stem = (pts, R, seedy) => {          // candelabra cactus: four wavy wings round each stem
      const curve = new THREE.CatmullRomCurve3(pts), L = curve.getLength(), nb = Math.max(8, Math.round(L / 0.11)), fr = Array.from({ length: nb + 1 }, (_, i) => { const p = curve.getPointAt(i / nb), t = curve.getTangentAt(i / nb), x = new THREE.Vector3(Math.cos(seedy), 0, Math.sin(seedy)); x.addScaledVector(t, -x.dot(t)).normalize(); return { p, x, y: new THREE.Vector3().crossVectors(t, x) }; });
      const at = (w) => (a, b, o) => { const f = b * nb, i = Math.min(nb - 1, Math.floor(f)), k = f - i, A = fr[i], B = fr[i + 1], d = b * L, end = Math.min(1, Math.sqrt(Math.max(0, (L - d) / 0.16)) + 0.02), foot = Math.min(1, 0.55 + d / 0.2);
        const v = Math.abs(a - 0.5) * 2, ripple = 1 + 0.13 * Math.sin(d * 17 + seedy * 3 + (a < 0.5 ? w : w + 1) % 4 * 1.7), r = R * end * foot * lerp(0.46, ripple, Math.pow(v, 1.25)), th = (w + a) * Math.PI / 2;
        return o.copy(A.p).lerp(B.p, k).addScaledVector(A.x, Math.cos(th) * r).addScaledVector(A.y, Math.sin(th) * r); };
      const v0 = rr(0, 2); for (let w = 0; w < 4; w++) s.add(4, nb, at(w), { cell: CELL.cactus, tint: [1.4, 1.42, 1.35], out: (p) => { let m = fr[0].p, q = 1e9; fr.forEach((f) => { const d = f.p.distanceToSquared(p); if (d < q) { q = d; m = f.p; } }); return p.clone().sub(m).normalize(); }, uv: (a, b) => [a, pingpong(v0 + w * 0.37 + b * L / 1.5)], tone: (a, b) => lerp(0.72, 1.12, Math.abs(a - 0.5) * 2) * lerp(0.82, 1.05, Math.min(1, b * 3)) });
    }, V = (x, y, z) => new THREE.Vector3(x, y, z);
    stem([V(0, -0.1, 0), V(0.03, 1.1, 0.02), V(-0.03, 2.2, 0), V(0.02, 3.5, 0.03)], 0.2, 0.4);
    for (let k = 0; k < 7; k++) { const a = k * 2.4 + rr(-0.25, 0.25), y = lerp(0.35, 2.0, (k * 0.43) % 1), out = rr(0.42, 0.72), h = rr(1.2, 2.1), c = Math.cos(a), z = Math.sin(a);
      stem([V(c * 0.08, y, z * 0.08), V(c * out * 0.62, y + 0.22, z * out * 0.62), V(c * out, y + 0.65, z * out), V(c * out * 1.12, y + h, z * out * 1.12)], rr(0.125, 0.155), a);
      if (k % 3 === 0) stem([V(c * out, y + 0.75, z * out), V(c * out - z * 0.24, y + 0.95, z * out + c * 0.24), V(c * out - z * 0.32, y + 1.35 + h * 0.2, z * out + c * 0.32)], 0.1, a + 1); }
    kit.cactus = s.group(); }
  { const s = new Skin(), top = new THREE.Vector3(0.02, 1.62, 0);     // banana: a sheathed trunk and big arching, wind-torn leaves
    s.add(9, 6, (a, b, o) => { const r = lerp(0.17, 0.085, Math.pow(b, 0.8)) * (1 + 0.05 * Math.sin(b * 19 + a * 6.2832)); return o.set(Math.cos(a * 6.2832) * r + 0.03 * Math.sin(b * 3), -0.05 + b * 1.75, Math.sin(a * 6.2832) * r); }, { cell: CELL.agave, out: (p) => new THREE.Vector3(p.x, 0.05, p.z).normalize(), tint: [1.25, 1.12, 0.62], uv: (a, b) => [0.36 + 0.28 * pingpong(a * 2), 0.15 + b * 0.5], tone: (a, b) => lerp(0.6, 1.05, b) });
    for (let k = 0; k < 11; k++) { const t = k / 10, p0 = lerp(1.42, 0.55, t) + rr(-0.06, 0.06), len = lerp(1.9, 2.5, Math.min(1, t * 2)) * rr(0.92, 1.05);
      longLeaf(s, 4, 8, { root: top, az: k * 2.4 + rr(-0.15, 0.15), p0, p1: p0 - lerp(0.7, 1.75, t), len, wide: rr(0.62, 0.74), fold: lerp(0.3, 0.08, t), cell: CELL.banana, roll: rr(-0.18, 0.18), tint: t < 0.2 ? [1.15, 1.18, 0.95] : [1, 1, 1], tone: (a, b) => lerp(1.05, 0.88, t) * lerp(0.75, 1.08, Math.min(1, b * 2)) }); }
    [1.1, 4.0].forEach((az) => longLeaf(s, 4, 6, { root: top.clone().setY(1.4), az, p0: 0.1, p1: -1.75, len: 1.35, wide: 0.42, fold: 0.05, cell: CELL.banana, roll: 0.3, bow: 0.5, tint: [1.9, 1.05, 0.9], tone: () => 0.72 }));   // old leaves, dried and hanging
    kit.banana = s.group(); }
}
// ---------- trunks, branches, fruit and hibiscus flowers ----------
// One material for all of it. aK says what a point is: 0 smooth (petals, fruit), 1 bark, 2 palm trunk with its diamond leaf scars.
const barkMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
barkMat.onBeforeCompile = (sh) => {
  worldPos(sh); sh.uniforms.uPhoto = texU.basalt; const mean = new THREE.Color().setRGB(110 / 255, 0, 0, THREE.SRGBColorSpace).r;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aK; attribute vec2 uv2k; varying vec3 vBk;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vBk = vec3(uv2k, aK);');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D uPhoto; varying vec3 vBk; float bkH;\n${glslPhoto}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      bkH = 0.0; vec2 bx = dFdx(vBk.xy), by = dFdy(vBk.xy);
      if (vBk.z > 1.5) {                                                    // palm: rows of diamonds, each a ledge that catches light above and shade below
        float y = vBk.y + 0.030 * (pNoise(vec2(vWP.x + vWP.z, vWP.y) * 7.0) - 0.5) + 0.016 * (pNoise(vec2(vWP.x - vWP.z, vWP.y) * 23.0) - 0.5); vec2 g = vec2(vBk.x + y / 0.10, vBk.x - y / 0.10), f = fract(g); float px = clamp(length(fwidth(g)) * 1.1, 0.0, 1.0), e = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)), id = pHash(floor(g));
        float scar = smoothstep(0.02, 0.2, e), up = (f.x - f.y) * 0.5 + 0.5, grain = textureGrad(uPhoto, vBk.xy * vec2(0.5, 5.0), bx * vec2(0.5, 5.0), by * vec2(0.5, 5.0)).r / ${mean.toFixed(4)};
        diffuseColor.rgb *= mix(mix(0.42, 1.12, scar) * mix(0.62, 1.25, up) * (0.72 + 0.5 * id), 0.84, px) * mix(1.0, grain, 0.8) * (0.8 + 0.35 * pNoise(vWP.xz * 2.0 + vWP.y * 1.6)); bkH = (scar * (0.25 + 0.75 * up) * 0.020 + grain * 0.004) * (1.0 - px);
      } else if (vBk.z > 0.5) {                                             // bark: the pitted photo drawn out lengthways into ridges
        vec2 k = vec2(1.0, 0.55), k2 = vec2(2.0, 3.1); float a = textureGrad(uPhoto, vBk.xy * k, bx * k, by * k).r / ${mean.toFixed(4)}, b = textureGrad(uPhoto, vBk.xy * k2 + 0.4, bx * k2, by * k2).r / ${mean.toFixed(4)}, near = 1.0 - smoothstep(6.0, 16.0, length(vWP - cameraPosition));
        float rough = clamp(vBk.z * 2.0 - 1.0, 0.0, 1.0);                      // 1 bark, less for peeled and planed wood
        diffuseColor.rgb *= mix(1.0, a, 0.95 * rough) * mix(1.0, b, 0.5 * rough) * (0.8 + 0.4 * pNoise(vWP.xz * 5.0 + vWP.y * 2.0)); bkH = (a * 0.011 + b * 0.003) * near * rough;
      }`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      if (bkH > 0.0) { vec3 P = -vViewPosition, dx = dFdx(P), dy = dFdy(P), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1); normal = normalize(abs(det) * normal - sign(det) * (dFdx(bkH) * r1 + dFdy(bkH) * r2) * faceDirection); }`);
};
barkMat.customProgramCacheKey = () => 'bark';
class Wood {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; this.k = []; this.idx = []; }
  // a tapering limb along a curve; r(b) its radius; lobes: how fluted; col a colour or a function of (b, angle)
  limb(pts, r, { seg = 8, nb = 0, kind = 1, col, lobes = 0, turns = 0, reps = 2 }) {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p)))), L = c.getLength(), n = nb || Math.max(3, Math.round(L / 0.14)), base = this.pos.length / 3, x = new THREE.Vector3(1, 0, 0), y = new THREE.Vector3(), v = new THREE.Vector3();
    for (let j = 0; j <= n; j++) {
      const b = j / n, p = c.getPointAt(b), t = c.getTangentAt(b); x.addScaledVector(t, -x.dot(t)); if (x.lengthSq() < 1e-4) x.set(0, 0, 1); x.normalize(); y.crossVectors(t, x); const R = r(b);
      for (let i = 0; i <= seg; i++) {
        const a = i / seg * 6.28319, ph = 3 * a + turns * b * 6.28, rr1 = R * (1 + lobes * (Math.sin(ph) + 0.5 * Math.sin(2 * a - b * 5))), dr = R * lobes * (3 * Math.cos(ph) + Math.cos(2 * a - b * 5)), ca = Math.cos(a), sa = Math.sin(a);
        v.copy(p).addScaledVector(x, ca * rr1).addScaledVector(y, sa * rr1); this.pos.push(v.x, v.y, v.z); const q = dr / rr1; v.set(0, 0, 0).addScaledVector(x, ca + q * sa).addScaledVector(y, sa - q * ca).normalize(); this.nor.push(v.x, v.y, v.z);
        this.uv.push(i / seg * reps, b * L); this.col.push(...(typeof col === 'function' ? col(b, a) : col)); this.k.push(kind);
        if (i < seg && j < n) { const o = base + j * (seg + 1) + i; this.idx.push(o, o + 1, o + seg + 2, o, o + seg + 2, o + seg + 1); }
      }
    }
    return c;
  }
  geo(g, col, m) {
    if (/^(Octa|Icosa)hedronGeometry$/.test(g.type)) g.attributes.normal.copy(g.attributes.position).needsUpdate = true;       // round off the few-sided beads
    if (m) g.applyMatrix4(m); g.normalizeNormals(); const p = g.attributes.position, n = g.attributes.normal, base = this.pos.length / 3;
    for (let i = 0; i < p.count; i++) { this.pos.push(p.getX(i), p.getY(i), p.getZ(i)); this.nor.push(n.getX(i), n.getY(i), n.getZ(i)); this.uv.push(0, 0); this.col.push(...(typeof col === 'function' ? col(p.getX(i), p.getY(i), p.getZ(i), i) : col)); this.k.push(0); }
    for (let i = 0; i < (g.index ? g.index.count : p.count); i++) this.idx.push(base + (g.index ? g.index.getX(i) : i)); return this;
  }
  build() { const g = new THREE.BufferGeometry(); [['position', this.pos, 3], ['normal', this.nor, 3], ['uv2k', this.uv, 2], ['color', this.col, 3], ['aK', this.k, 1]].forEach(([k, d, n]) => g.setAttribute(k, new THREE.Float32BufferAttribute(d, n))); g.setIndex(this.idx); return g; }
}
const towards = (d) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
// five broad, ruffled petals round a long column of yellow stamens
function hibiscusFlower(w, at, dir, R, shade) {
  const Q = towards(dir).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rr(0, 6.28))), M = new THREE.Matrix4().compose(at, Q, new THREE.Vector3(R, R, R)), na = 5, nb = 5, red = hue(0xd0202b, shade), deep = hue(0x6d0a1c, shade), pale = hue(0xe8484a, shade), open = rr(0.75, 1.1);
  for (let k = 0; k < 5; k++) {
    const pos = [], idx = [], col = [], az = k * 1.25664, ph = rr(0, 6);
    for (let j = 0; j <= nb; j++) for (let i = 0; i <= na; i++) {
      const a = i / na * 2 - 1, b = 0.04 + 0.96 * j / nb, len = b * (1 - 0.13 * a * a * b), wd = a * 0.60 * Math.pow(Math.sin(Math.min(1, b * 1.02) * 2.15), 0.8), h = 0.62 * Math.pow(b, 0.7) - 0.5 * open * Math.pow(b, 2.4) + 0.075 * Math.sin(a * 5 + ph) * b * b + 0.10 * a * b;
      pos.push(Math.cos(az) * len - Math.sin(az) * wd, h, Math.sin(az) * len + Math.cos(az) * wd); const t = sstep(0.12, 0.42, b), vein = 1 - 0.13 * (i % 2); col.push(deep.map((c, q) => lerp(c, lerp(red[q], pale[q], sstep(0.75, 1, b) * 0.6), t) * vein));
      if (i < na && j < nb) { const o = j * (na + 1) + i; idx.push(o, o + na + 2, o + 1, o, o + na + 1, o + na + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); w.geo(g, (x, y, z, i) => col[i], M);
  }
  const P = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(M); w.limb([P(0, 0.02, 0), P(0.03, 0.6, 0.02), P(0.12, 1.15, 0.05)], (b) => R * lerp(0.05, 0.022, b), { seg: 4, nb: 3, kind: 0, col: hue(0xe05a50) });
  for (let i = 0; i < 12; i++) { const b = rr(0.6, 1.08), a = i * 2.4; w.geo(new THREE.OctahedronGeometry(0.042, 0), hue(i > 9 ? 0xb01828 : 0xf0c02c), new THREE.Matrix4().multiplyMatrices(M, T3(0.03 + 0.09 * (b - 0.6) * 2 + Math.cos(a) * 0.085, b, 0.03 + Math.sin(a) * 0.085))); }
}
function trunks(kit) {
  const strip = (name) => { const gone = []; kit[name].updateMatrixWorld(true); kit[name].traverse((o) => { if (o.isMesh && o.material !== foliage) gone.push(o); }); gone.forEach((o) => o.removeFromParent()); };
  const plant = (name, make) => { strip(name); const full = new Wood(), lite = new Wood(); quietly(() => make(lite, true)); make(full, false); const o = new THREE.Mesh(full.build(), barkMat); o.userData.lite = lite.build(); kit[name].add(o); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  plant('palm', (w, lite) => {
    const seg = lite ? 7 : 16, grey = hue(0x8b7a69), dark = hue(0x4d3a2b), at = (y) => { const t = y / 6.5; return V(0.6 * t * t, y, 0.03 * Math.sin(y * 1.3)); };
    w.limb([-0.25, 0.4, 1.2, 2.4, 3.6, 4.8, 5.6, 6.2, 6.75].map(at), (b) => { const y = b * 7; return 0.215 + 0.17 * Math.exp(-y * 2.2) + 0.012 * Math.sin(y * 2.7) + 0.15 * sstep(5.1, 6.2, y) - 0.24 * sstep(6.4, 7, y); }, { seg, nb: lite ? 9 : 36, kind: 2, reps: 8, col: (b) => grey.map((c, i) => lerp(c, dark[i], sstep(0.72, 0.86, b)) * lerp(0.55, 1, sstep(0.03, 0.09, b))) });
    for (let k = 0; k < (lite ? 0 : 74); k++) {                            // the cut stubs of old fronds
      const y = lerp(5.25, 6.6, k / 73), a = k * 2.4, R = 0.2 + 0.13 * sstep(5.1, 6.1, y), d = V(Math.cos(a), 0, Math.sin(a)), p = at(y).addScaledVector(d, R), out = d.clone().multiplyScalar(lerp(0.08, 0.17, k / 73)).setY(rr(0.12, 0.2)), tan = hue(0x9a7146, rr(0.55, 1.05));
      w.limb([p.clone().addScaledVector(d, -0.05), p.clone().addScaledVector(out, 0.5), p.clone().add(out)], (b) => lerp(0.075, 0.04, b), { seg: 5, nb: 2, kind: 1, col: (b) => tan.map((c) => c * lerp(0.45, 1.15, b)) });
    }
    for (let k = 0; k < 5; k++) {                                         // date sprays on orange stalks, hanging under the fronds
      const a = k * 1.31 + 0.4, d = V(Math.cos(a), 0, Math.sin(a)), s = at(6.35), len = rr(0.85, 1.1), P = (r, y) => s.clone().addScaledVector(d, r).add(V(0, y, 0)), or = hue(0xc98a2a), tip = P(0.62, -len + 0.15);
      w.limb([P(0.15, 0), P(0.42, 0.12), P(0.58, -0.2), tip], () => 0.021, { seg: lite ? 3 : 5, nb: lite ? 3 : 7, kind: 0, col: or });
      for (let i = 0; i < (lite ? 3 : 15); i++) { const u = i * 2.4, q = 0.05 + 0.17 * Math.sqrt((i + 0.5) / 15), e = tip.clone().add(V(Math.cos(u) * q, rr(-0.5, -0.28), Math.sin(u) * q));
        if (!lite) w.limb([tip.clone().add(V(0, rr(0, 0.12), 0)), tip.clone().lerp(e, 0.5).add(V(Math.cos(u) * 0.05, 0.05, Math.sin(u) * 0.05)), e], () => 0.005, { seg: 3, nb: 3, kind: 0, col: hue(0xb87a26) });
        for (let j = 0; j < (lite ? 1 : 9); j++) { const f = lite ? 0.6 : 0.25 + j * 0.095, c = tip.clone().lerp(e, f), z = lite ? 0.13 : 0.018; w.geo(lite ? new THREE.IcosahedronGeometry(z, 0) : new THREE.OctahedronGeometry(z, 0), hue([0xd07a1c, 0xb85f18, 0xd99a30][(i + j) % 3], rr(0.8, 1.1)), T3(c.x + Math.cos(j * 2.4 + i) * 0.028, c.y, c.z + Math.sin(j * 2.4 + i) * 0.028, 0, 0, 0, 1, 1.45, 1)); } }
    }
  });
  plant('pot', (w, lite) => {                                            // thrown terracotta: a rolled rim, damp at the foot, bleached with salt higher up
    const prof = [[0.001, 0], [0.19, 0], [0.205, 0.015], [0.262, 0.24], [0.312, 0.455], [0.345, 0.46], [0.362, 0.475], [0.366, 0.555], [0.355, 0.58], [0.335, 0.582], [0.322, 0.565], [0.312, 0.5]], clay = hue(0xb0623f);
    w.geo(new THREE.LatheGeometry((lite ? prof.filter((_, i) => [1, 4, 6, 8, 11].includes(i)) : prof).map((q) => new THREE.Vector2(...q)), lite ? 9 : 26), (x, y, z) => { const salt = sstep(0.45, 0.75, noise(x * 9 + 5, z * 9 + y * 7)) * 0.35; return clay.map((c) => lerp(c * lerp(0.62, 1.05, sstep(0, 0.3, y)), 0.42, salt * sstep(0.05, 0.3, y))); });
    w.geo(new THREE.CircleGeometry(0.318, lite ? 9 : 22).rotateX(-Math.PI / 2), hue(0x3b2d22), T3(0, 0.525, 0));
  });
  plant('bougainvillea', (w, lite) => {                                   // several old stems wound round each other, then forking into the flowers
    const col = hue(0x7b6353), n = lite ? 2 : 4;
    for (let k = 0; k < n; k++) {
      const a0 = k * 1.7, r0 = [0.085, 0.06, 0.045, 0.032][k], tw = (y, r) => V(0.05 + Math.cos(a0 + y * 2.1) * r + 0.09 * Math.sin(y * 1.9), y, Math.sin(a0 + y * 2.1) * r + 0.06 * Math.sin(y * 2.6 + 1));
      w.limb([tw(-0.12, 0.11), tw(0.35, 0.075), tw(0.8, 0.07), tw(1.25, 0.085), tw(1.7, 0.13), tw(2.15, 0.22)], (b) => r0 * lerp(1.25, 0.72, b), { seg: lite ? 4 : 8, nb: lite ? 4 : 16, col: (b) => col.map((c) => c * lerp(1, 0.62, b)), lobes: 0.10, turns: 1 });
      for (let j = 0; j < (lite ? 1 : 3); j++) { const s = tw(1.55 + 0.25 * j, 0.12), az = a0 + j * 2.2, z = Math.sin(az) * 1.15, x = Math.cos(az) * 0.7; w.limb([s, V(s.x + x * 0.35, s.y + 0.35, s.z + z * 0.35), V(x, 2.45 + 0.2 * j, z), V(x * 1.3, 2.75 + 0.1 * j, z * 1.25)], (b) => r0 * lerp(0.55, 0.12, b), { seg: lite ? 3 : 5, nb: lite ? 3 : 7, col: col.map((c) => c * 0.6) }); }
    }
  });
  plant('citrus', (w, lite) => {
    const col = hue(0x8a7d6c), s = V(0.03, 1.02, 0.01);
    w.limb([V(0, -0.1, 0), V(0.05, 0.35, 0.02), V(0.0, 0.75, -0.02), V(0.03, 1.15, 0.01)], (b) => 0.085 + 0.05 * Math.exp(-b * 9) + 0.018 * b, { seg: lite ? 6 : 12, nb: lite ? 3 : 12, col, lobes: 0.055, turns: 0.4 });
    for (let k = 0; k < (lite ? 3 : 5); k++) { const a = k * 2.4 + 0.5, c = Math.cos(a), z = Math.sin(a), p = V(c * 0.42, 1.62, z * 0.42), q = V(c * 0.85, 2.15 + 0.12 * (k % 3), z * 0.85);
      w.limb([V(s.x - c * 0.02, 0.95, -z * 0.02), V(c * 0.16, 1.28, z * 0.16), p, q], (b) => lerp(0.062, 0.016, b), { seg: lite ? 4 : 7, nb: lite ? 3 : 9, col: (b) => col.map((v) => v * lerp(0.95, 0.5, b)), lobes: 0.04 });
      if (!lite) [-0.8, 0.8].forEach((da) => w.limb([p, V(Math.cos(a + da) * 0.7, 1.9, Math.sin(a + da) * 0.7), V(Math.cos(a + da) * 1.05, 2.0, Math.sin(a + da) * 1.05)], (b) => lerp(0.026, 0.007, b), { seg: 4, nb: 4, col: col.map((v) => v * 0.55) })); }
    for (let k = 0; k < 17; k++) {                                        // lemons: a point at each end, some still greenish
      const a = k * 2.4 + rr(-0.3, 0.3), e = rr(-0.85, 0.35), R = 1.2, x = Math.cos(a) * Math.cos(e) * R, y = 2.12 + Math.sin(e) * 0.98, z = Math.sin(a) * Math.cos(e) * R, g = lite ? new THREE.IcosahedronGeometry(1, 0) : new THREE.SphereGeometry(1, 10, 10), p = g.attributes.position;
      if (!lite) for (let i = 0; i < p.count; i++) { const h = p.getY(i); p.setY(i, h * (1.12 + 0.26 * Math.pow(Math.abs(h), 8))); } const ripe = rnd(), tint = hue(ripe < 0.22 ? 0xb9bd3a : ripe < 0.6 ? 0xf0cc2e : 0xe9b91f, rr(0.88, 1.05));
      w.geo(g, (px, py) => tint.map((c) => c * lerp(0.72, 1.05, clamp((py - y) * 8 + 0.6, 0, 1))), T3(x, y, z, rr(-0.35, 0.35), 0, rr(-0.35, 0.35), 0.05, 0.057, 0.05));
    }
  });
  plant('hibiscus', (w, lite) => {                                        // a shrub: canes from the ground, not a stick
    const col = hue(0x9b8b78), n = lite ? 3 : 6;
    for (let k = 0; k < n; k++) { const a = k * 2.4, c = Math.cos(a), z = Math.sin(a), R = rr(0.3, 0.55), h = rr(1.2, 1.75), q = V(c * R * 0.75, h * 0.62, z * R * 0.75);
      w.limb([V(c * 0.05, -0.08, z * 0.05), V(c * 0.11, 0.3, z * 0.11), q, V(c * R, h, z * R)], (b) => lerp(k ? 0.03 : 0.042, 0.009, b), { seg: lite ? 3 : 6, nb: lite ? 3 : 9, col: (b) => col.map((v) => v * lerp(1, 0.5, b)), lobes: 0.03 });
      if (!lite) w.limb([q, V(c * R + z * 0.18, h * 0.85, z * R - c * 0.18), V(c * R * 1.2 + z * 0.34, h, z * R * 1.2 - c * 0.34)], (b) => lerp(0.015, 0.005, b), { seg: 4, nb: 4, col: col.map((v) => v * 0.6) }); }
    if (lite) return;
    for (let k = 0; k < 17; k++) { const low = k < 12, a = k * 2.4 + rr(-0.3, 0.3), e = low ? rr(0.0, 0.95) : rr(0.2, 1.2), d = V(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)), r = low ? 0.86 : 0.47, at = V(low ? 0 : 0.25, low ? 1.15 : 1.85, low ? 0 : 0.1).add(V(d.x * r, d.y * r * 0.9, d.z * r)), face = d.clone().add(V(rr(-0.35, 0.35), rr(0, 0.35), rr(-0.35, 0.35))).normalize();
      w.limb([at.clone(), at.clone().addScaledVector(face, -0.06), at.clone().addScaledVector(d, -0.2).add(V(0, -0.07, 0))], () => 0.006, { seg: 4, nb: 3, kind: 0, col: hue(0x5f7a34) });
      if (k % 6 === 5) w.geo(new THREE.SphereGeometry(1, 7, 6), hue(0xb81d28), new THREE.Matrix4().compose(at, towards(face), new THREE.Vector3(0.018, 0.05, 0.018))); else hibiscusFlower(w, at, face, rr(0.105, 0.135), rr(0.85, 1.08)); }
  });
}
function dressKit(kit) {
  quietly(() => {
    Object.entries(LEAVES).forEach(([name, sets]) => {
      const root = kit[name]; root.updateMatrixWorld(true); const cards = [], gone = [];
      sets.forEach(([mats, n, size, cells]) => {
        const shapes = []; root.traverse((o) => { if (o.isMesh && mats.includes(o.material.name)) { shapes.push([o.geometry, o.matrixWorld.clone()]); gone.push(o); } });
        cards.push(...leafCards(shapes, n, size, cells));
      });
      gone.forEach((o) => o.removeFromParent()); root.add(new THREE.Mesh(cardGeometry(cards), foliage));
    });
    {                                                       // palms: arching fronds from the top of the trunk
      const root = kit.palm, top = new THREE.Vector3(), v = new THREE.Vector3(), cards = [], gone = []; let n = 0; root.updateMatrixWorld(true);
      root.traverse((o) => {
        if (!o.isMesh) return; if (/leaf/.test(o.material.name)) gone.push(o);
        if (o.material.name === 'SG_trunk') { const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); if (v.y > 6.5) { top.add(v); n++; } } }
      });
      top.divideScalar(n); gone.forEach((o) => o.removeFromParent());
      for (let k = 0; k < 34; k++) {
        const az = k * 2.4, s = k / 33, el0 = lerp(1.35, -0.35, s) + rr(-0.1, 0.1), len = rr(2.7, 3.3), segs = 5, wide = new THREE.Vector3(-Math.sin(az), rr(-0.35, 0.35), Math.cos(az)).multiplyScalar(0.55), at = top.clone();
        for (let i = 0; i < segs; i++) {
          const el = el0 - (0.75 + 0.5 * (1 - s)) * Math.pow((i + 0.5) / segs, 1.4) * 1.3, d = new THREE.Vector3(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)).multiplyScalar(len / segs / 2);
          cards.push({ p: at.clone().add(d), u: wide, v: d, n: new THREE.Vector3(Math.cos(az) * 0.6, 1, Math.sin(az) * 0.6).normalize(), cell: CELL.frond, c: [lerp(1.1, 0.72, s), lerp(1.15, 0.8, s)], vr: [i / segs, (i + 1) / segs] }); at.addScaledVector(d, 2);
        }
      }
      root.add(new THREE.Mesh(cardGeometry(cards), foliage));
    }
    const solo = (cards) => new THREE.Group().add(new THREE.Mesh(cardGeometry(cards), foliage));
    kit.grass_tuft = solo(tuftCards(3, 1.15, 0.95, CELL.grass, 0.5, [0.86, 0.92, 0.74]));
    kit.broom = solo([...tuftCards(4, 2.0, 1.7, CELL.grass, 0.5, [0.62, 0.86, 0.42], 0.25), ...tuftCards(2, 1.5, 1.3, CELL.grass, 0.6, [1.25, 1.12, 0.45], 0.3)]);
    succulents(kit); trunks(kit);
  });
}

// ---------- instanced scenery, in chunks ----------
// Instances are split into blocks of ground so three.js can skip the blocks that are off screen; `far` also drops small plants once they are only a few pixels tall.
const chunks = [], chunkC = new THREE.Vector3();
function instance(geo, m, mats, { colors = null, far = Infinity, cx = 90, cz = 45, lite = null } = {}) {
  const cells = new Map();
  mats.forEach((mt, i) => { const k = Math.floor(mt.elements[12] / cx + 0.5) + ',' + Math.floor(mt.elements[14] / cz); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(i); });
  cells.forEach((ids) => {
    const im = new THREE.InstancedMesh(geo, m, ids.length);
    ids.forEach((i, k) => { im.setMatrixAt(k, mats[i]); if (colors) im.setColorAt(k, colors[i]); });
    im.computeBoundingSphere(); im.matrixAutoUpdate = false; im.userData.far = far; if (lite) im.userData.lod = [geo, lite]; scene.add(im); chunks.push(im);
  });
}
function cullFar() {
  chunks.forEach((im) => {
    const b = im.boundingSphere, { far, lod } = im.userData; if (far === Infinity && !lod) return;
    const d = chunkC.copy(b.center).distanceTo(camera.position) - b.radius; im.visible = d < far;
    if (lod) im.geometry = lod[d < 22 ? 0 : 1];                  // simpler shapes for a patch of plants that is far away
  });
}

// ---------- rocks ----------
// One stone is a ball cut by flat faces: a low `p` melts the faces together (sea-worn), a high one leaves the edges sharp (broken lava). Fills -1..1 each way.
const balls = {}, ball = (detail) => {   // the plain ball every stone starts from
  if (!balls[detail]) { const g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('uv'); g.deleteAttribute('normal'); balls[detail] = mergeVertices(g); }
  return balls[detail];
};
function rockShape(detail, key, { p = 6, faces = 8, rough = 0.05, chip = 0 } = {}) {
  const R = (i) => hash(key * 13.7 + i, key * 3.1 + i * 0.7), planes = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((a, i) => [new THREE.Vector3(...a).add(new THREE.Vector3(R(i) - 0.5, R(i + 20) - 0.5, R(i + 40) - 0.5).multiplyScalar(0.7)).normalize(), 0.78 + 0.22 * R(i + 60)]);
  for (let i = 0; i < faces; i++) { const y = 1 - 2 * (i + 0.5) / faces, a = i * 2.4 + R(i + 80) * 1.4, r = Math.sqrt(1 - y * y); planes.push([new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), 0.86 + 0.26 * R(i + 100)]); }
  const o = ball(detail).clone(), pos = o.attributes.position, d = new THREE.Vector3(), n2 = (f) => (noise(d.x * f + d.y * f * 0.7 + key * 9, d.z * f - d.y * f * 0.6 + 40) + noise(d.y * f + 70, (d.x - d.z) * f * 0.7 + key * 5)) - 1;
  for (let i = 0; i < pos.count; i++) {
    d.fromBufferAttribute(pos, i).normalize(); let s = 0; for (const [n, h] of planes) { const c = d.dot(n) / h; if (c > 0) s += c ** p; }
    const r = s ** (-1 / p) * (1 + rough * (n2(2.3) + 0.6 * n2(5.1) + (detail > 5 ? 0.35 * n2(11) : 0)) - chip * (sstep(0.02, 0.10, n2(1.7)) + 0.5 * sstep(0.0, 0.06, n2(3.4)))); pos.setXYZ(i, d.x * r, d.y * r, d.z * r);
  }
  o.computeBoundingBox(); const { min, max } = o.boundingBox;
  for (let i = 0; i < pos.count; i++) pos.setXYZ(i, ((pos.getX(i) - min.x) / (max.x - min.x)) * 2 - 1, ((pos.getY(i) - min.y) / (max.y - min.y)) * 2 - 1, ((pos.getZ(i) - min.z) / (max.z - min.z)) * 2 - 1);
  o.computeVertexNormals(); return o;
}
// Basalt cut from the beach photo. Its brightness doubles as depth, so the gas pits catch the light. shore: stones by the water are wet; otherwise lichen grows on top.
function rockMat(size, relief, shore) {
  const m = new THREE.MeshLambertMaterial(), mean = new THREE.Color().setRGB(110 / 255, 0, 0, THREE.SRGBColorSpace).r;
  m.onBeforeCompile = (sh) => {
    worldPos(sh); Object.assign(sh.uniforms, { uPhoto: texU.basalt, rTop: skyU.top, rHor: skyU.hor });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vRk;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vRk = vec2(position.y, 0.5);
      #ifdef USE_INSTANCING
        vRk.y = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5);
      #endif`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D uPhoto; uniform vec3 rTop, rHor; varying vec2 vRk; vec3 rkN; float rkWet;\n${glslPhoto}
      float rk(vec2 u, vec2 dx, vec2 dy){ return textureGrad(uPhoto, u, dx, dy).r / ${mean.toFixed(4)}; }
      vec3 rkSide(vec2 u, vec2 dx, vec2 dy, float near){                    // brightness, and its slope both ways
        float c = rk(u, dx, dy); if (near <= 0.0) return vec3(c, 0.0, 0.0);
        float e = 0.006; return vec3(c, (vec2(rk(u + vec2(e, 0.0), dx, dy), rk(u + vec2(0.0, e), dx, dy)) - c) * near); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        { vec3 N = inverseTransformDirection(normalize(vNormal), viewMatrix), q = vWP / ${size.toFixed(2)} + vRk.y * 7.0, dx = dFdx(q), dy = dFdy(q), w = pow(abs(N), vec3(5.0)); w /= w.x + w.y + w.z;
          float dist = length(vWP - cameraPosition), near = 1.0 - smoothstep(9.0, 20.0, dist), pit = mix(0.35, 1.0, smoothstep(0.25, 0.6, vRk.y)); vec3 g = vec3(0.0); float t = 0.0, k = 0.0;
          if (w.x > 0.12) { vec3 s = rkSide(q.zy, dx.zy, dy.zy, near); t += s.x * w.x; g += vec3(0.0, s.z, s.y) * w.x; k += w.x; }
          if (w.y > 0.12) { vec3 s = rkSide(q.xz, dx.xz, dy.xz, near); t += s.x * w.y; g += vec3(s.y, 0.0, s.z) * w.y; k += w.y; }
          if (w.z > 0.12) { vec3 s = rkSide(q.xy, dx.xy, dy.xy, near); t += s.x * w.z; g += vec3(s.y, s.z, 0.0) * w.z; k += w.z; }
          t = mix(1.0, t / k, pit); g *= pit / k; rkN = normalize(N - ${relief.toFixed(2)} * (g - dot(g, N) * N));
          float big = pNoise(vWP.xz * 1.9 + vWP.y * 1.3 + vRk.y * 31.0), fine = pNoise(vWP.zx * 7.0 - vWP.y * 6.0);
          diffuseColor.rgb *= t * (0.78 + 0.44 * big) * mix(0.34, 1.0, smoothstep(-0.55, 0.45, N.y + 0.5 * vRk.x + 0.25));      // shaded where it curves under
          rkWet = 0.0;
          ${shore ? `rkWet = smoothstep(0.75, 0.15, vWP.y + 0.25 * fine) * smoothstep(-203.0, -209.0, vWP.z); diffuseColor.rgb *= 1.0 - 0.5 * rkWet;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.036, 0.034, 0.035) * t, 0.55 * smoothstep(-0.05, -0.5, vRk.x));                                        // sand stuck to the foot`
          : `float up = smoothstep(0.15, 0.8, N.y), li = smoothstep(0.60, 0.72, 0.55 * pNoise(vWP.xz * 4.3 + vWP.y * 3.0 + 9.0) + 0.45 * pNoise(vWP.zx * 17.0 + vWP.y * 13.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.195, 0.16) * (0.6 + 0.4 * t), li * (0.25 + 0.5 * up)); 
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.17, 0.045) * (0.6 + 0.4 * t), smoothstep(0.70, 0.78, 0.5 * pNoise(vWP.zy * 3.1 + vWP.x * 2.0 + 30.0) + 0.5 * pNoise(vWP.xz * 14.0 - vWP.y * 12.0 + 5.0)) * 0.6);`}
        }`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize((viewMatrix * vec4(rkN, 0.0)).xyz);')
      .replace('#include <opaque_fragment>', `${shore ? `if (rkWet > 0.01) { vec3 V = normalize(vWP - cameraPosition), R = reflect(V, rkN); float F = 0.03 + 0.6 * pow(1.0 - clamp(-dot(V, rkN), 0.0, 1.0), 4.0);
          outgoingLight = mix(outgoingLight, mix(rHor, rTop, smoothstep(0.0, 0.7, R.y)), F * rkWet * smoothstep(-0.1, 0.25, R.y)); }` : ''}
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'rock' + size + relief + shore; return m;
}
const ROCK = { hill: rockMat(0.75, 1.1, false), shore: rockMat(0.55, 0.9, true) };
const HILL = [0x5a5553, 0x4b494c, 0x67605a, 0x6b524a, 0x544d4a, 0x7a7068].map((c) => new THREE.Color(c)), hillCut = [{ p: 60, faces: 9, rough: 0.07, chip: 0.09 }, { p: 40, faces: 6, rough: 0.09, chip: 0.12 }, { p: 80, faces: 12, rough: 0.06, chip: 0.07 }];
// broken blocks lying on the slope: list of { x, y, z, ry, s }; dy sinks them. Biggest ones get the most faces
function blockStones(list, dy = -0.1, o = {}) {
  const groups = {}; list.forEach((b) => { const k = Math.floor(hash(b.x, b.z) * 3), size = b.s > 0.95 ? (SMALL ? 7 : 10) : b.s > 0.3 ? 4 : 1; (groups[k + ' ' + size] = groups[k + ' ' + size] || []).push(b); });
  const up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3(), a = new THREE.Quaternion(), c = new THREE.Quaternion(), e = 0.6;
  Object.entries(groups).forEach(([id, L]) => {
    const [k, size] = id.split(' ').map(Number), h = (b, i) => hash(b.x * 3 + i, b.z * 5 - i);
    instance(rockShape(size, k + 1, hillCut[k]), ROCK.hill, L.map((b) => {
      n.set(terrain(b.x - e, b.z) - terrain(b.x + e, b.z), 2 * e, terrain(b.x, b.z - e) - terrain(b.x, b.z + e)).normalize(); if (o.flat) n.copy(up); n.lerp(up, 0.35).normalize();
      a.setFromUnitVectors(up, n).multiply(c.setFromEuler(new THREE.Euler((h(b, 1) - 0.5) * 0.4, b.ry, (h(b, 2) - 0.5) * 0.4)));
      return new THREE.Matrix4().compose(new THREE.Vector3(b.x, b.y + (0.24 + dy) * b.s, b.z), a, new THREE.Vector3(b.s * (0.85 + 0.35 * h(b, 3)), b.s * (0.5 + 0.22 * h(b, 4)), b.s * (0.7 + 0.3 * h(b, 5))));
    }), { colors: L.map((b) => HILL[Math.floor(h(b, 6) * HILL.length)].clone().multiplyScalar(0.8 + 0.45 * h(b, 7))), lite: size > 1 ? rockShape(size > 5 ? 3 : 1, k + 1, hillCut[k]) : null, ...(o.cells || {}) });
  });
}

// ---------- soft contact shading ----------
// Looked at once from under the ground: everything standing on the lane, garden and beach leaves a mark, stronger the lower it sits.
// Blurred twice (tight and wide) and kept as a texture, it darkens the ground around walls, pots, boats and boulders at the cost of one lookup.
const SHADE = { x0: -42, x1: 42, z0: -90, z1: -236 };
let shadeRT = null;
const markMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide,
  vertexShader: `varying vec3 vWP; void main(){ vec4 wp = vec4(position, 1.0);
    #ifdef USE_INSTANCING
      wp = instanceMatrix * wp;
    #endif
    wp = modelMatrix * wp; vWP = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,
  fragmentShader: `${glslPhoto} void main(){ float h = vWP.y - groundY(vWP.z); gl_FragColor = vec4(vec3(1.0 - 0.8 * smoothstep(0.1, 2.6, h)), 1.0); }` });
const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quadGeo = new THREE.PlaneGeometry(2, 2);
const quadMat = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader });
const blurMat = quadMat({ t: { value: null }, d: { value: null } }, `varying vec2 vUv; uniform sampler2D t; uniform vec2 d;
  void main(){ float s = 0.0, k = 0.0; for (int i = -12; i <= 12; i++) { float x = float(i) / 5.0, g = exp(-0.5 * x * x); s += g * texture2D(t, vUv + d * x).r; k += g; } gl_FragColor = vec4(vec3(s / k), 1.0); }`);
const mixMat = quadMat({ n: { value: null }, w: { value: null } }, 'varying vec2 vUv; uniform sampler2D n; uniform sampler2D w; void main(){ gl_FragColor = vec4(vec3(min(0.85, 0.5 * texture2D(n, vUv).r + 1.0 * texture2D(w, vUv).r)), 1.0); }');
function bakeShade() {
  const w = SMALL ? 512 : 1024, h = Math.round(w * (SHADE.z0 - SHADE.z1) / (SHADE.x1 - SHADE.x0)), ppm = w / (SHADE.x1 - SHADE.x0);
  const cam = new THREE.OrthographicCamera((SHADE.x0 - SHADE.x1) / 2, (SHADE.x1 - SHADE.x0) / 2, (SHADE.z0 - SHADE.z1) / 2, (SHADE.z1 - SHADE.z0) / 2, 1, 200);
  cam.up.set(0, 0, 1); cam.position.set((SHADE.x0 + SHADE.x1) / 2, -40, (SHADE.z0 + SHADE.z1) / 2); cam.lookAt(cam.position.x, 0, cam.position.z); cam.updateMatrixWorld();
  const rt = () => new THREE.WebGLRenderTarget(w, h, { depthBuffer: true, generateMipmaps: false }), a = rt(), b = rt(), c = rt();
  shadeRT = shadeRT || rt();
  const hidden = [], shown = [];
  chunks.forEach((o) => { if (!o.visible) { o.visible = true; shown.push(o); } });
  scene.traverse((o) => {
    if (!(o.isMesh || o.isSprite || o.isPoints || o.isLine) || !o.visible) return;
    if (o !== ground && o.isMesh && (o.material.isMeshLambertMaterial || o.material.isMeshStandardMaterial)) return;
    o.visible = false; hidden.push(o);
  });
  const old = renderer.getRenderTarget();
  scene.overrideMaterial = markMat; renderer.setRenderTarget(a); renderer.clear(); renderer.render(scene, cam); scene.overrideMaterial = null;
  hidden.forEach((o) => { o.visible = true; }); shown.forEach((o) => { o.visible = false; });
  const pass = (m, uniforms, out) => {
    for (const k in uniforms) m.uniforms[k].value = uniforms[k];
    renderer.setRenderTarget(out); renderer.render(new THREE.Mesh(quadGeo, m), quadCam);
  };
  const blur = (from, to, dx, dy, sigma) => pass(blurMat, { t: from.texture, d: new THREE.Vector2(dx * sigma * ppm / w, dy * sigma * ppm / h) }, to);
  blur(a, b, 1, 0, 0.2); blur(b, c, 0, 1, 0.2);                     // c: tight
  blur(c, b, 1, 0, 1.1); blur(b, a, 0, 1, 1.1);                     // a: wide
  pass(mixMat, { n: c.texture, w: a.texture }, shadeRT);
  renderer.setRenderTarget(old); [a, b, c].forEach((o) => o.dispose());
  shadeU.uShade.value = shadeRT.texture; shadeU.uShadeM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); shadeU.uShadeOn.value = 1;
}

// Hand the browser every shader at once, so it can compile them side by side, and wait without freezing the page.
// Using a shader before it's ready would stop everything until it is, which on a first visit adds up to seconds.
function compileAll() {
  renderer.compile(scene, camera);
  if (!shadeRT) {                    // the ones bakeShade() needs. They draw into a texture, which makes them different programs
    const g = quadGeo, tinted = new THREE.InstancedMesh(g, markMat, 1), s = new THREE.Scene(), rt = new THREE.WebGLRenderTarget(1, 1); tinted.setColorAt(0, new THREE.Color());
    s.add(tinted, new THREE.InstancedMesh(g, markMat, 1), new THREE.Mesh(g, markMat), new THREE.Mesh(g, blurMat), new THREE.Mesh(g, mixMat));
    renderer.setRenderTarget(rt); renderer.compile(s, quadCam); renderer.setRenderTarget(null); rt.dispose();
  }
  const t0 = performance.now(), list = [...renderer.info.programs];
  return new Promise((done) => { const look = () => (list.every((p) => p.isReady()) || performance.now() - t0 > 15000 ? done() : setTimeout(look, 15)); look(); });
}
const LATER = 1;                       // a layer the camera doesn't see: models wait here until their shaders are ready

// Draw everything once, on screen or not, so shaders and models are ready before the visitor scrolls to them. The picture itself doesn't change.
function warmUp() {
  const culled = [], hidden = [];
  scene.traverse((o) => { if (o.frustumCulled) { o.frustumCulled = false; culled.push(o); } });
  chunks.forEach((o) => { if (!o.visible) { o.visible = true; hidden.push(o); } });
  renderer.render(scene, camera);
  culled.forEach((o) => { o.frustumCulled = true; }); hidden.forEach((o) => { o.visible = false; });
}

// ---------- scatter helpers ----------
const blocks = [];                   // footprints of the distant houses, so plants stay out of them
const offPath = (x, z) => Math.abs(x - pathX(z));
const inLane = (x, z) => z < -96 && z > -192 && Math.abs(x) < 17;
const coneDist = (x, z) => Math.hypot(x - PEAK.x, z - PEAK.z);
const sight = (x, z) => {            // distance from the hero sightline (path start to crater), kept clear of tall things
  const bx = PEAK.x, bz = PEAK.z, t = clamp((x * bx + z * bz) / (bx * bx + bz * bz), 0, 1); return Math.hypot(x - bx * t, z - bz * t);
};
const clear = (x, z) => blocks.every(([bx, bz, r]) => (x - bx) ** 2 + (z - bz) ** 2 > r * r);
function sites(n, ok, x0, x1, z0, z1, s0 = 1, s1 = 1, minY = 1.2) {
  const out = []; let guard = 0;
  while (out.length < n && guard++ < n * 60) {
    const x = rr(x0, x1), z = rr(z0, z1), y = terrain(x, z);
    if (y < minY || !ok(x, z, y)) continue;
    out.push({ x, y, z, ry: rr(0, 6.28), s: rr(s0, s1) });
  }
  return out;
}
const UP_Y = new THREE.Vector3(0, 1, 0);
function makeScrub() {
  const n = 2600, mats = [], colors = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  const list = sites(n, (x, z) => offPath(x, z) > 3.5 && !inLane(x, z) && clear(x, z) && sight(x, z) > 9 && coneDist(x, z) > 62 + hash(x, z) * 30, -175, 175, -204, 70, 0.7, 2.6, 2.5);
  list.forEach((p) => {
    q.setFromEuler(new THREE.Euler(rr(0, 3), rr(0, 3), 0));
    m.compose(new THREE.Vector3(p.x, p.y + p.s * 0.25, p.z), q, new THREE.Vector3(p.s * 1.3, p.s * 0.7, p.s * 1.3));
    mats.push(m.clone()); colors.push(new THREE.Color().setHSL(rr(0.2, 0.31), rr(0.28, 0.5), rr(0.2, 0.36)));
  });
  quietly(() => {                                      // near the path: many small cards; further off: a few big ones
    const ball = [[new THREE.IcosahedronGeometry(1, 1), new THREE.Matrix4()]], v = new THREE.Vector3(), g = new THREE.Quaternion(), sc = new THREE.Vector3(), yaw = new THREE.Quaternion();
    const near = [[], []], far = [[], []];
    mats.forEach((mt, i) => {
      mt.decompose(v, g, sc); mt.compose(v, yaw.setFromAxisAngle(UP_Y, i * 2.4), sc.multiplyScalar(0.92));            // bushes stand upright, whatever way the old lumps were turned
      colors[i].setHSL(0.16 + (i * 0.618 % 1) * 0.1, 0.25, 0.5).multiplyScalar(2 * (0.75 + (i * 0.377 % 1) * 0.45));
      (offPath(v.x, v.z) < 9 + sc.x * 2 ? near : far)[i % 2].push(i);
    });
    [[near, 80, 0.62], [far, 9, 1.75]].forEach(([sets, n, size]) => sets.forEach((ids, k) => instance(cardGeometry(leafCards(ball, n, size, k ? [4] : [4, 4, 5])), foliage, ids.map((i) => mats[i]), { colors: ids.map((i) => colors[i]) })));
  });
  // dry-stone terrace walls across the slope
  const segs = [];
  for (let k = 0; k < 26; k++) {
    const z = rr(-200, 10), x0 = rr(-130, 110), len = rr(4, 11);
    for (let i = 0; i < len; i++) { const x = x0 + i * 2.5; if (offPath(x, z) > 3.2 && !inLane(x, z) && clear(x, z) && coneDist(x, z) > 85 && terrain(x, z) > 2.5) segs.push([x, z + Math.sin(x * 0.2) * 1.5]); }
  }
  const wallMats = [], wallCols = [];
  segs.forEach(([x, z]) => { q.setFromEuler(new THREE.Euler(0, rr(-0.15, 0.15), Math.atan2(terrain(x + 1.3, z) - terrain(x - 1.3, z), 2.6))); wallMats.push(m.compose(new THREE.Vector3(x, terrain(x, z) + 0.2, z), q, new THREE.Vector3(1, rr(0.8, 1.2), 1)).clone()); });
  quietly(() => {                                                   // each stretch is three loose courses of rough stones
    const pile = (rows, per) => { const parts = []; for (let r = 0; r < rows; r++) for (let i = 0; i < per; i++) { const w = 2.75 / per, g = rockShape(rows > 2 ? 1 : 0, r * per + i + 50, { p: 12, faces: 6, rough: 0.05 }).scale(0.5, 0.5, 0.5), h = 1.15 / rows; g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(-1.375 + (i + 0.5 + (r % 2 ? 0.35 : 0) + rr(-0.12, 0.12)) * w, -0.55 + (r + 0.5) * h + rr(-0.04, 0.04), rr(-0.08, 0.08)), new THREE.Quaternion().setFromEuler(new THREE.Euler(rr(-0.4, 0.4), rr(0, 6), rr(-0.3, 0.3))), new THREE.Vector3(w * rr(1.15, 1.5), h * rr(1.2, 1.55), rr(0.7, 0.95)))); parts.push(g); } return mergeGeometries(parts); };
    wallMats.forEach((_, i) => wallCols.push(new THREE.Color(0x5b5350).multiplyScalar(0.8 + 0.5 * hash(i, 2)))); instance(pile(3, 6), ROCK.hill, wallMats, { colors: wallCols, lite: pile(2, 3) });
  });
}

// ---------- masonry ----------
// Everything built of plaster and stone (houses, church, lane walls, stair) is laid here, face by face, and merged into a few meshes per block of village.
// Walls have real openings with depth, so doors and windows catch their own shade.
const M2 = {
  plaster: photoSurface(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 'plaster', 3, 'own'),
  stone: photoSurface(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 'lava', 0.6),
  paint: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
  lamp: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, emissive: 0xffa24a, emissiveIntensity: 0 }),   // panes with a light on behind them; applySky() turns them up at night
  tile: null,
};
const hue = (h, k = 1) => { const c = new THREE.Color(h); return [c.r * k, c.g * k, c.b * k]; }, dim = (c, k) => c.map((v) => v * k);
const WHITE = hue(0xf4f1ea), STONE = hue(0x6a6462), GLASS = hue(0x24323c), SKYGLASS = hue(0x6d8799), CANE = hue(0xa98a5c), BEAM = hue(0x6b4c33);
class Mason {
  constructor() { this.b = {}; this.at(new THREE.Matrix4()); this.v = new THREE.Vector3(); this.w = new THREE.Vector3(); this.lite = false; this.bare = 0; }
  at(m) { this.m = m; this.r = new THREE.Matrix3().setFromMatrix4(m); return this; }
  // four corners in order round the face, one outward normal (or one each), a colour, and brightness per corner
  quad(mat, p, n, col, k = 1, uv = null) {
    const o = this.b[mat] || (this.b[mat] = { pos: [], nor: [], col: [], he: [], uv: [], idx: [] }), base = o.pos.length / 3, each = Array.isArray(n[0]), n0 = each ? n[0] : n;
    const v = this.v, w = this.w, bare = this.bare;
    for (let i = 0; i < p.length; i++) {
      const q = p[i], m = each ? n[i] : n, s = Array.isArray(k) ? k[i] : k; v.set(q[0], q[1], q[2]).applyMatrix4(this.m);
      if (each || !i) w.set(m[0], m[1], m[2]).applyMatrix3(this.r).normalize();
      o.pos.push(v.x, v.y, v.z); o.nor.push(w.x, w.y, w.z); o.col.push(col[0] * s, col[1] * s, col[2] * s); o.he.push(v.y - terrain(v.x, v.z), bare); if (uv) o.uv.push(uv[i][0], uv[i][1]); else o.uv.push(0, 0);
    }
    const [a, b, c] = p, e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const facing = (e[1] * f[2] - e[2] * f[1]) * n0[0] + (e[2] * f[0] - e[0] * f[2]) * n0[1] + (e[0] * f[1] - e[1] * f[0]) * n0[2];
    if (facing >= 0) o.idx.push(base, base + 1, base + 2, base, base + 2, base + 3); else o.idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
    return this;
  }
  box(mat, x0, x1, y0, y1, z0, z1, col, foot = 0.85) {
    const k = [foot, foot, 1, 1];
    this.quad(mat, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], col, k).quad(mat, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1], col, k);
    this.quad(mat, [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], col, k).quad(mat, [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], [1, 0, 0], col, k);
    return this.quad(mat, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], col).quad(mat, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], col, 0.6);
  }
  post(mat, x, z, y0, y1, r0, r1, col, seg = 10) {
    for (let i = 0; i < seg; i++) {
      const a = i / seg * 6.2832, b = (i + 1) / seg * 6.2832, na = [Math.cos(a), 0, Math.sin(a)], nb = [Math.cos(b), 0, Math.sin(b)];
      this.quad(mat, [[x + na[0] * r0, y0, z + na[2] * r0], [x + nb[0] * r0, y0, z + nb[2] * r0], [x + nb[0] * r1, y1, z + nb[2] * r1], [x + na[0] * r1, y1, z + na[2] * r1]], [na, nb, nb, na], col, [0.85, 0.85, 0.9, 0.9]);
    }
    return this;
  }
  // One wall: from corner o, w along u and h up, facing n, with openings { x: centre, y: sill, w, h, arch, kind, col }
  wall(o, u, n, w, h, opens, tint, inset = 0) {
    const P = (x, y, d = 0) => [o[0] + u[0] * x - n[0] * d, o[1] + y, o[2] + u[2] * x - n[2] * d], cut = (a) => [...new Set(a.map((v) => +v.toFixed(3)))].sort((p, q) => p - q);
    const holes = opens.map((q) => ({ ...q, x0: q.x - q.w / 2, x1: q.x + q.w / 2, y0: q.y, y1: q.y + q.h + (q.arch ? q.w / 2 : 0) })).filter((q) => q.x0 > inset + 0.1 && q.x1 < w - inset - 0.1 && q.y1 < h - 0.2);
    const xs = cut([inset, w - inset, ...holes.flatMap((q) => [q.x0, q.x1])]), ys = cut([0, h - 0.45, h, ...holes.flatMap((q) => [q.y0, q.y1])]), k = (y) => (y > h - 0.01 ? 0.74 : 1);     // shade under the cornice
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
      const mx = (xs[i] + xs[i + 1]) / 2, my = (ys[j] + ys[j + 1]) / 2; if (holes.some((q) => mx > q.x0 && mx < q.x1 && my > q.y0 && my < q.y1)) continue;
      this.quad('plaster', [P(xs[i], ys[j]), P(xs[i + 1], ys[j]), P(xs[i + 1], ys[j + 1]), P(xs[i], ys[j + 1])], n, tint, [k(ys[j]), k(ys[j]), k(ys[j + 1]), k(ys[j + 1])]);
    }
    const neg = u.map((v) => -v);
    holes.forEach((q) => {
      const D = q.deep || 0.2, { x0, x1, y0, y1 } = q, r = q.w / 2, ys1 = q.arch ? y1 - r : y1, edge = [0.92, 0.55, 0.55, 0.92];
      this.quad('plaster', [P(x0, y0), P(x0, y0, D), P(x0, ys1, D), P(x0, ys1)], u, tint, edge).quad('plaster', [P(x1, y0), P(x1, y0, D), P(x1, ys1, D), P(x1, ys1)], neg, tint, edge);
      if (q.kind !== 'door') this.quad('plaster', [P(x0, y0), P(x0, y0, D), P(x1, y0, D), P(x1, y0)], [0, 1, 0], tint, [1, 0.7, 0.7, 1]);
      if (!q.arch) this.quad('plaster', [P(x0, y1), P(x0, y1, D), P(x1, y1, D), P(x1, y1)], [0, -1, 0], tint, [0.7, 0.42, 0.42, 0.7]);
      else {
        const N = this.lite ? 6 : 12, arc = Array.from({ length: N + 1 }, (_, i) => { const a = Math.PI * (1 - i / N); return [q.x + Math.cos(a) * r, ys1 + Math.sin(a) * r, a]; });
        for (let i = 0; i < N; i++) {
          const [ax, ay, a] = arc[i], [bx, by, b] = arc[i + 1], inw = (t) => [-Math.cos(t) * u[0], -Math.sin(t), -Math.cos(t) * u[2]];
          this.quad('plaster', [P(ax, ay), P(bx, by), P(bx, y1), P(ax, y1)], n, tint).quad('plaster', [P(ax, ay), P(bx, by), P(bx, by, D), P(ax, ay, D)], [inw(a), inw(b), inw(b), inw(a)], tint, [0.8, 0.8, 0.45, 0.45]);
          this.quad('paint', [P(q.x, ys1, D), P(ax, ay, D), P(bx, by, D), P(q.x, ys1, D)], n, q.kind === 'dark' ? hue(0x15110f) : GLASS, 1);
          if (!this.lite && q.kind !== 'dark' && i % 2 === 0 && i) this.strip(P, n, q.x, ys1, ax, ay, 0.05, D - 0.03, q.col);
        }
        if (!this.lite && q.kind !== 'dark') this.quad('paint', [P(x0, ys1 - 0.05, D - 0.04), P(x1, ys1 - 0.05, D - 0.04), P(x1, ys1 + 0.05, D - 0.04), P(x0, ys1 + 0.05, D - 0.04)], n, q.col);
      }
      this.fill(P, n, q, x0, x1, y0, ys1, D);
      if (q.kind !== 'door' && q.kind !== 'dark') {                    // sill
        const a = x0 - 0.1, b = x1 + 0.1, t = -0.07, s = [y0 - 0.09, y0 + 0.01];
        this.quad('plaster', [P(a, s[0], t), P(b, s[0], t), P(b, s[1], t), P(a, s[1], t)], n, tint, [0.8, 0.8, 1, 1]).quad('plaster', [P(a, s[1], t), P(b, s[1], t), P(b, s[1], 0), P(a, s[1], 0)], [0, 1, 0], tint);
      }
    });
    return this;
  }
  strip(P, n, x0, y0, x1, y1, t, d, col) { const l = Math.hypot(x1 - x0, y1 - y0), a = -(y1 - y0) / l * t / 2, b = (x1 - x0) / l * t / 2; return this.quad('paint', [P(x0 + a, y0 + b, d), P(x0 - a, y0 - b, d), P(x1 - a, y1 - b, d), P(x1 + a, y1 + b, d)], n, col); }
  fill(P, n, q, x0, x1, y0, y1, D) {                                   // what stands in the opening
    const R = (mat, a, b, c, d, z, col, k) => this.quad(mat, [P(a, c, z), P(b, c, z), P(b, d, z), P(a, d, z)], n, col, k), mid = (x0 + x1) / 2, w = x1 - x0, top = [1, 1, 0.62, 0.62];
    if (q.kind === 'dark') return R('paint', x0, x1, y0, y1, D, hue(0x15110f));
    if (q.kind === 'door') {
      R('paint', x0, x1, y0, y1, D, dim(q.col, 0.3)); const N = this.lite ? 2 : 6, s = w / N;
      for (let i = 0; i < N; i++) R('paint', x0 + i * s + 0.012, x0 + (i + 1) * s - 0.012, y0 + 0.03, y1 - 0.02, D - 0.02, dim(q.col, 0.86 + 0.28 * hash(i, w * 9)), top);
      if (!this.lite) [0.18, 0.5, 0.84].forEach((f) => R('paint', x0 + 0.04, x1 - 0.04, lerp(y0, y1, f) - 0.06, lerp(y0, y1, f) + 0.06, D - 0.045, dim(q.col, 1.12)));
      return null;
    }
    if (q.kind === 'shut') {                                            // closed louvred shutters
      R('paint', x0, x1, y0, y1, D * 0.55, dim(q.col, 0.45));
      [[x0, mid - 0.012], [mid + 0.012, x1]].forEach(([a, b]) => {
        if (this.lite) return R('paint', a + 0.02, b - 0.02, y0 + 0.02, y1 - 0.02, D * 0.5, q.col, top);
        const z = D * 0.42, e = 0.06; [[a, a + e, y0, y1], [b - e, b, y0, y1], [a, b, y0, y0 + e * 1.4], [a, b, y1 - e, y1], [a, b, (y0 + y1) / 2 - e / 2, (y0 + y1) / 2 + e / 2]].forEach((r) => R('paint', ...r, z, q.col));
        const N = Math.round((y1 - y0) / 0.075); for (let i = 1; i < N; i++) { const y = lerp(y0, y1, i / N); this.quad('paint', [P(a + e, y - 0.03, z + 0.005), P(b - e, y - 0.03, z + 0.005), P(b - e, y + 0.022, z + 0.05), P(a + e, y + 0.022, z + 0.05)], [n[0], 0.7, n[2]], q.col, [1, 1, 0.6, 0.6]); }
        return null;
      });
      return null;
    }
    R(q.lit ? 'lamp' : 'paint', x0, x1, y0, y1, D, GLASS, 1); if (!q.lit) R('paint', x0, x1, lerp(y0, y1, 0.35), y1, D - 0.005, SKYGLASS, [0.35, 0.35, 0.9, 0.9]);
    const f = q.frame || dim(WHITE, 0.95), e = this.lite ? 0.06 : 0.045, z = D - 0.03;
    [[x0, x0 + e, y0, y1], [x1 - e, x1, y0, y1], [x0, x1, y0, y0 + e], [x0, x1, y1 - e, y1], [mid - e / 2, mid + e / 2, y0, y1]].forEach((r) => R('paint', ...r, z, f)); if (!this.lite) R('paint', x0, x1, lerp(y0, y1, 0.62) - 0.02, lerp(y0, y1, 0.62) + 0.02, z, f);
    if (q.kind === 'open') [[x0 - w / 2 - 0.02, x0 - 0.02], [x1 + 0.02, x1 + w / 2 + 0.02]].forEach(([a, b]) => {                 // shutters folded back against the wall
      R('paint', a, b, y0, y1, -0.05, q.col, top); if (!this.lite) for (let i = 1, N = Math.round((y1 - y0) / 0.1); i < N; i++) R('paint', a + 0.05, b - 0.05, lerp(y0, y1, i / N) - 0.012, lerp(y0, y1, i / N) + 0.012, -0.055, dim(q.col, 0.5));
    });
    return null;
  }
  // A cube of house: four walls with rounded corners, a moulded cornice, a parapet and a flat roof behind it. f/b/l/r list the openings on each side (+z, -z, -x, +x)
  cube(x0, x1, y0, y1, z0, z1, tint, { f = [], b = [], l = [], r = [], lip = 0.32, roof = hue(0xcfc8ba), out = 0.07 } = {}) {
    const c = 0.07, W = x1 - x0, L = z1 - z0, H = y1 - y0, s = Math.SQRT1_2, X = [1, 0, 0], Z = [0, 0, 1], nX = [-1, 0, 0], nZ = [0, 0, -1];
    const lift = (a) => a.map((q) => ({ ...q, y: q.y - y0 }));
    this.wall([x0, y0, z1], X, Z, W, H, lift(f), tint, c).wall([x1, y0, z0], nX, nZ, W, H, lift(b), tint, c).wall([x0, y0, z0], Z, nX, L, H, lift(l), tint, c).wall([x1, y0, z1], nZ, X, L, H, lift(r), tint, c);
    [[x0, z1, 1, -1, nX, Z], [x1, z1, -1, -1, X, Z], [x0, z0, 1, 1, nX, nZ], [x1, z0, -1, 1, X, nZ]].forEach(([x, z, a, d, n0, n1]) => this.quad('plaster', [[x, y0, z + d * c], [x + a * c, y0, z], [x + a * c, y1, z], [x, y1, z + d * c]], [n0, n1, n1, n0], tint, [1, 1, 0.8, 0.8]));
    return this.rim(x0, x1, z0, z1, [[0, y1 - 0.02, 0, -1], [out, y1 + 0.03, s, -s], [out, y1 + 0.13, 1, 0], [0.02, y1 + 0.18, s, s], [0.02, y1 + lip - 0.05, 1, 0], [-0.04, y1 + lip, s, s], [-0.2, y1 + lip, 0, 1], [-0.24, y1 + lip - 0.05, -1, 0], [-0.24, y1 + 0.02, -1, 0]].slice(...(this.lite ? [0] : [0])), tint)
      .quad('plaster', [[x0 + 0.2, y1 + 0.03, z0 + 0.2], [x1 - 0.2, y1 + 0.03, z0 + 0.2], [x1 - 0.2, y1 + 0.03, z1 - 0.2], [x0 + 0.2, y1 + 0.03, z1 - 0.2]], [0, 1, 0], roof);
  }
  rim(x0, x1, z0, z1, prof, tint) {                                     // a moulding swept round a rectangle: [out, height, outward and upward parts of the normal of the face above]
    const C = (o, y) => [[x0 - o, y, z1 + o], [x1 + o, y, z1 + o], [x1 + o, y, z0 - o], [x0 - o, y, z0 - o]], N = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    for (let i = 0; i < prof.length - 1; i++) {
      const [o0, h0] = prof[i], [o1, h1, , ] = prof[i + 1], A = C(o0, h0), B = C(o1, h1), dy = h1 - h0, dn = o0 - o1, l = Math.hypot(dy, dn) || 1, under = dn < 0 && dy < 0.1 ? 0.6 : 1;
      for (let k = 0; k < 4; k++) { const j = (k + 1) % 4, [nx, nz] = N[k]; this.quad('plaster', [A[k], A[j], B[j], B[k]], [nx * dy / l, dn / l, nz * dy / l], tint, under); }
    }
    return this;
  }
  // A free-standing plastered wall with a rounded top, following the ground from a to b; top and foot are heights at (x, z)
  run([ax, az], [bx, bz], top, foot, thick, tint = WHITE, { step = 0.9, bare = 0, wob = 0.02, ends = true } = {}) {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / step)), ux = (bx - ax) / L, uz = (bz - az) / L, sx = -uz, sz = ux, t = thick / 2, rows = []; this.bare = bare;
    const shape = [[-t, 0, -1, 0], [-t, 0.5, -1, 0], [-t, -0.13, -1, 0.15], [-t * 0.72, -0.035, -0.7, 0.7], [0, 0, 0, 1], [t * 0.72, -0.035, 0.7, 0.7], [t, -0.13, 1, 0.15], [t, 0.5, 1, 0], [t, 0, 1, 0]];
    for (let i = 0; i <= n; i++) {
      const d = i / n * L, x = ax + ux * d, z = az + uz * d, y1 = top(x, z) + (noise(d * 0.6, ax * 3) - 0.5) * wob * 2.5, y0 = foot(x, z);
      rows.push(shape.map(([o, h, nx, ny], k) => {
        const y = k === 0 || k === 8 ? y0 : h === 0.5 ? lerp(y0, y1, 0.62) : y1 + h, w = (noise(d * 0.8 + k * 0.3, y * 0.7 + ax) - 0.5) * wob * 2 * Math.sign(o);
        return { p: [x + sx * (o + w), y, z + sz * (o + w)], n: [sx * nx, ny, sz * nx] };
      }));
    }
    for (let i = 0; i < n; i++) for (let k = 0; k < 8; k++) { const q = [rows[i][k], rows[i + 1][k], rows[i + 1][k + 1], rows[i][k + 1]]; this.quad('plaster', q.map((v) => v.p), q.map((v) => v.n), tint); }
    if (ends) [[rows[0], -1], [rows[n], 1]].forEach(([r, s]) => { for (let k = 0; k < 4; k++) this.quad('plaster', [r[k].p, r[8 - k].p, r[7 - k].p, r[k + 1].p], [ux * s, 0, uz * s], tint); });
    this.bare = 0; return this;
  }
  pillar(x, z, y0, y1, s, tint = WHITE) {                               // gate post with a cap
    const k = s / 2; this.bare = 0.4; this.box('plaster', x - k, x + k, y0, y1, z - k, z + k, tint, 1); this.bare = 0;
    return this.rim(x - k, x + k, z - k, z + k, [[0, y1 - 0.12], [0.06, y1 - 0.08], [0.06, y1 + 0.02], [-k, y1 + 0.12]], tint);
  }
  porch(x0, x1, z0, z1, y, h, n, tint, near = false) {                    // the Aeolian terrace: fat round columns, beams and a cane roof
    const seg = near ? 14 : 6, R = 0.24;
    this.box('plaster', x0, x1, y - 2.2, y, z0, z1, tint); this.box('stone', x0 + 0.02, x1 - 0.02, y, y + 0.012, z0, z1 - 0.02, dim(STONE, 1.5));
    for (let i = 0; i < n; i++) { const x = lerp(x0 + R + 0.05, x1 - R - 0.05, n > 1 ? i / (n - 1) : 0.5); this.post('plaster', x, z1 - 0.35, y, y + h, R * 1.12, R * 0.92, tint, seg).box('plaster', x - 0.32, x + 0.32, y + h, y + h + 0.13, z1 - 0.67, z1 - 0.03, tint); }
    const t = y + h + 0.13; this.box('paint', x0 - 0.1, x1 + 0.1, t, t + 0.18, z1 - 0.45, z1 - 0.25, BEAM);
    for (let i = 0, N = near ? Math.round((x1 - x0) / 0.8) : n; i <= N; i++) { const x = lerp(x0 + 0.1, x1 - 0.1, i / N); this.box('paint', x - 0.06, x + 0.06, t + 0.18, t + 0.32, z0, z1 + 0.15, dim(BEAM, 0.85 + 0.3 * hash(i, x0))); }
    const N = near ? Math.round((z1 - z0 + 0.2) / 0.16) : 3;                 // bundles of cane
    for (let i = 0; i < N; i++) { const a = lerp(z0, z1 + 0.2, i / N), b = lerp(z0, z1 + 0.2, (i + 1) / N), c = dim(CANE, 0.72 + 0.5 * hash(i * 3.1, x0)); this.quad('paint', [[x0 - 0.05, t + 0.33, a], [x1 + 0.05, t + 0.33, a], [x1 + 0.05, t + 0.36, b], [x0 - 0.05, t + 0.36, b]], [0, 1, 0.12], c, [0.75, 0.75, 1, 1]); }
    this.quad('paint', [[x0, t + 0.325, z0], [x1, t + 0.325, z0], [x1, t + 0.325, z1 + 0.2], [x0, t + 0.325, z1 + 0.2]], [0, -1, 0], dim(CANE, 0.4)); return this;
  }
  steps(x0, x1, z0, z1, y0, y1, n, { tile = false } = {}) {               // a flight along z from (z0, y0) to (z1, y1): lava slabs with worn edges
    const run = (z1 - z0) / n, rise = (y1 - y0) / n, down = rise < 0, dir = Math.sign(run) * (down ? 1 : -1), W = x1 - x0;    // dir: the way the risers face
    for (let i = 0; i < n; i++) {
      const y = y0 + rise * (down ? i + 1 : i + 1), za = z0 + run * i, zb = z0 + run * (i + 1), front = down ? zb : za, back = down ? za : zb, h = Math.abs(rise), nose = front + dir * 0.03;
      const rz = down ? back : front, ry = down ? y + h : y, k = down ? [0.75, 0.75, 1, 1] : [0.75, 0.75, 1, 1];             // riser under this step's upper edge
      if (tile) this.quad('tile', [[x0, ry - h, rz], [x1, ry - h, rz], [x1, ry - 0.04, rz], [x0, ry - 0.04, rz]], [0, 0, dir], [1, 1, 1], k, [[0, 0], [W / h / 2, 0], [W / h / 2, 0.5], [0, 0.5]]); else this.quad('plaster', [[x0, ry - h, rz], [x1, ry - h, rz], [x1, ry, rz], [x0, ry, rz]], [0, 0, dir], WHITE, 0.85);
      const N = W > 2 ? 3 : 1, j1 = hash(i, 5) * 0.5 - 0.25, j2 = hash(i, 9) * 0.5 - 0.25, xs = N === 3 ? [x0, x0 + W * 0.33 + j1, x0 + W * 0.67 + j2, x1] : [x0, x1], lip = nose - dir * 0.07;
      this.quad('stone', [[x0, y - 0.02, back], [x1, y - 0.02, back], [x1, y - 0.02, nose - dir * 0.01], [x0, y - 0.02, nose - dir * 0.01]], [0, 1, 0], STONE, 0.25).quad('stone', [[x0, y - 0.02, nose - dir * 0.012], [x1, y - 0.02, nose - dir * 0.012], [x1, y - 0.055, nose - dir * 0.012], [x0, y - 0.055, nose - dir * 0.012]], [0, 0, dir], STONE, 0.25);
      for (let s = 0; s < N; s++) {
        const g = 0.005, a = xs[s] + (s ? g : 0), b = xs[s + 1] - (s < N - 1 ? g : 0), c = dim(STONE, 0.85 + 0.45 * hash(i * 1.7, s + x0));
        this.quad('stone', [[a, y, back], [b, y, back], [b, y, lip], [a, y, lip]], [0, 1, 0], c, [0.38, 0.38, 1.05, 1.05]);   // dark where it meets the riser behind, worn pale at the edge
        this.quad('stone', [[a, y, lip], [b, y, lip], [b, y - 0.012, nose], [a, y - 0.012, nose]], [[0, 1, 0], [0, 1, 0], [0, 0.7, dir * 0.7], [0, 0.7, dir * 0.7]], c, [1.35, 1.35, 1.7, 1.7]);
        this.quad('stone', [[a, y - 0.012, nose], [b, y - 0.012, nose], [b, y - 0.055, nose], [a, y - 0.055, nose]], [0, 0, dir], c, [1.2, 1.2, 0.7, 0.7]);
      }
    }
    return this;
  }
  flags(x0, x1, z0, z1, y, nx, nz, key = 1) {                           // laid stone slabs with open joints
    this.box('stone', x0, x1, y - 0.5, y - 0.02, z0, z1, dim(STONE, 0.45)); const cx = (x1 - x0) / nx, cz = (z1 - z0) / nz;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const o = (hash(j, key) - 0.5) * cx * 0.5, a = i ? x0 + cx * i + o : x0, b = i < nx - 1 ? x0 + cx * (i + 1) + o : x1, h = y + (hash(i, j + key) - 0.5) * 0.012;
      this.box('stone', a + 0.012, b - 0.012, y - 0.06, h, z0 + cz * j + 0.012, z0 + cz * (j + 1) - 0.012, dim(STONE, 0.85 + 0.5 * hash(i + key * 7, j * 3)), 0.6);
    }
    return this;
  }
  turn(x, z, y0, prof, tint, seg = 22) {                                // a round, plastered shape from a profile of [radius, height]
    for (let j = 0; j < prof.length - 1; j++) {
      const [r0, h0] = prof[j], [r1, h1] = prof[j + 1], l = Math.hypot(r1 - r0, h1 - h0), nr = (h1 - h0) / l, ny = (r0 - r1) / l, k = ny < -0.3 ? 0.72 : 1;
      for (let i = 0; i < seg; i++) {
        const a = i / seg * 6.28319, b = (i + 1) / seg * 6.28319, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), A = [ca * nr, ny, sa * nr], B = [cb * nr, ny, sb * nr];
        this.quad('plaster', [[x + ca * r0, y0 + h0, z + sa * r0], [x + cb * r0, y0 + h0, z + sb * r0], [x + cb * r1, y0 + h1, z + sb * r1], [x + ca * r1, y0 + h1, z + sa * r1]], [A, B, B, A], tint, k);
      }
    }
    return this;
  }
  build(parent = scene) {
    Object.entries(this.b).forEach(([mat, o]) => {
      const g = new THREE.BufferGeometry(); [['position', o.pos, 3], ['normal', o.nor, 3], ['color', o.col, 3]].forEach(([k, d, n]) => g.setAttribute(k, new THREE.Float32BufferAttribute(d, n)));
      if (mat === 'plaster') g.setAttribute('aHE', new THREE.Float32BufferAttribute(o.he, 2)); if (mat === 'tile') g.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2)); g.setIndex(o.idx);
      const mesh = new THREE.Mesh(g, M2[mat]); mesh.matrixAutoUpdate = false; parent.add(mesh);
    });
    this.b = {};
  }
}
const BLUE = hue(0x2a5fb0), GREEN = hue(0x1f5a42), SHUTTERS = [BLUE, BLUE, GREEN, hue(0x3f86b5), hue(0x6d4a30), hue(0x7fa9bd)];
const placed = (x, y, z, ry = 0) => new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);

// ---------- painted things: the Ape, the cat and the boats ----------
// Enamel and glass reflect the sky and the sun. The reflection is worked out from the sky colours, so it follows the time of day and needs no extra render.
function enamel(base, wear, o = {}) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, ...o });
  m.onBeforeCompile = (sh) => {
    worldPos(sh); Object.assign(sh.uniforms, { rTop: skyU.top, rHor: skyU.hor, rGlow: skyU.glow, rSun: skyU.uSunDir });
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 rTop, rHor, rGlow, rSun;\n${glslPhoto}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float grub = ${wear.toFixed(2)} * (smoothstep(0.45, 0.85, pNoise(vWP.xz * 3.1 + vWP.y * 2.3)) * 0.6 + smoothstep(0.55, 0.8, pNoise(vWP.zx * 11.0 + vWP.y * 9.0)) * 0.4);      // sun-bleached and dusty in patches
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.62 + vec3(0.085, 0.078, 0.066), grub);`)
      .replace('#include <opaque_fragment>', `{ vec3 V = normalize(vWP - cameraPosition), N = inverseTransformDirection(normal, viewMatrix), R = reflect(V, N);
          float F = ${base.toFixed(3)} + ${(1 - base).toFixed(3)} * pow(1.0 - clamp(-dot(V, N), 0.0, 1.0), 5.0);
          vec3 sky = mix(vec3(0.10, 0.095, 0.085) * (rHor.r + rHor.g + rHor.b) * 0.5, mix(rHor, rTop, smoothstep(0.0, 0.7, R.y)), smoothstep(-0.12, 0.10, R.y));
          outgoingLight = mix(outgoingLight, sky, F * (1.0 - 0.75 * grub)) + rGlow * pow(max(dot(R, rSun), 0.0), 260.0) * step(0.0, rSun.y) * 1.6 * (1.0 - grub); }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'enamel' + base + wear; return m;
}
M2.gloss = enamel(0.05, 0.35); M2.hull = enamel(0.03, 0.8); M2.glass = enamel(0.16, 0.1);
// any ready-made shape, coloured evenly or by a function of position
Mason.prototype.geo = function (mat, g, col, m = null) {
  if (m) g.applyMatrix4(m); const p = g.attributes.position, n = g.attributes.normal, ix = g.index, o = this.b[mat] || (this.b[mat] = { pos: [], nor: [], col: [], he: [], uv: [], idx: [] }), base = o.pos.length / 3;
  for (let i = 0; i < p.count; i++) {
    const c = typeof col === 'function' ? col(p.getX(i), p.getY(i), p.getZ(i)) : col; this.v.fromBufferAttribute(p, i).applyMatrix4(this.m); this.w.fromBufferAttribute(n, i).applyMatrix3(this.r).normalize();
    o.pos.push(this.v.x, this.v.y, this.v.z); o.nor.push(this.w.x, this.w.y, this.w.z); o.col.push(...c); o.he.push(9, 0); o.uv.push(0, 0);
  }
  for (let i = 0; i < (ix ? ix.count : p.count); i++) o.idx.push(base + (ix ? ix.getX(i) : i)); return this;
};
const T3 = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
Mason.prototype.pipe = function (mat, pts, r, col, { seg = 7, loop = false, bend = 0.5, per = 5 } = {}) { return this.geo(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), loop, 'catmullrom', bend), (pts.length - (loop ? 0 : 1)) * per, r, seg, loop), col); };
Mason.prototype.spin = function (mat, prof, col, m, seg = 20) { return this.geo(mat, new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(...p)), seg), col, m); };
Mason.prototype.block = function (mat, w, h, d, r, col, m) { return this.geo(mat, new RoundedBoxGeometry(w, h, d, 2, r), col, m); };
// a smooth sheet through a grid of points, creased where faces meet at more than ~40 degrees; away: a point the sheet faces away from; col(i, j) colours each patch
Mason.prototype.sheet = function (mat, grid, col, away, { close = false, flip = 1, k = 1 } = {}) {
  const I = grid.length - 1, J = grid[0].length - (close ? 0 : 1), at = (i, j) => grid[i][j % grid[0].length], fn = [];
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  for (let i = 0; i < I; i++) { fn.push([]); for (let j = 0; j < J; j++) {
    const p = at(i, j), q = at(i + 1, j), r = at(i + 1, j + 1), s = at(i, j + 1); A.set(r[0] - p[0], r[1] - p[1], r[2] - p[2]); B.set(s[0] - q[0], s[1] - q[1], s[2] - q[2]); const n = A.clone().cross(B).normalize();
    C.set((p[0] + r[0]) / 2 - away[0], (p[1] + r[1]) / 2 - away[1], (p[2] + r[2]) / 2 - away[2]); if (n.dot(C) * flip < 0) n.negate(); fn[i].push(n);
  } }
  const corner = (i, j, f) => { const o = new THREE.Vector3(); for (const a of [i - 1, i]) for (let b of [j - 1, j]) { if (close) b = (b + J) % J; const g = fn[a] && fn[a][b]; if (g && g.dot(f) > 0.76) o.add(g); } return (o.lengthSq() ? o.normalize() : f).toArray(); };
  for (let i = 0; i < I; i++) for (let j = 0; j < J; j++) { const f = fn[i][j]; if (f.lengthSq() < 0.5) continue; this.quad(mat, [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], [corner(i, j, f), corner(i + 1, j, f), corner(i + 1, j + 1, f), corner(i, j + 1, f)], typeof col === 'function' ? col(i, j) : col, k); }
  return this;
};
const curve1 = (tab) => (x) => {                                          // a smooth line through [x, y] pairs
  let i = 0; while (i < tab.length - 2 && x > tab[i + 1][0]) i++; const [x0, y0] = tab[i], [x1, y1] = tab[i + 1], h = x1 - x0, t = clamp((x - x0) / h, 0, 1), d = (y1 - y0) / h;
  const s = (a, b, c) => { const l = (b[1] - a[1]) / (b[0] - a[0]), r = (c[1] - b[1]) / (c[0] - b[0]); return l * r <= 0 ? 0 : 2 * l * r / (l + r); }, m0 = i ? s(tab[i - 1], tab[i], tab[i + 1]) : d, m1 = i < tab.length - 2 ? s(tab[i], tab[i + 1], tab[i + 2]) : d;
  return y0 * (1 + 2 * t) * (1 - t) ** 2 + m0 * h * t * (1 - t) ** 2 + y1 * t * t * (3 - 2 * t) - m1 * h * t * t * (1 - t);
};
const INK = hue(0x141416), CHROME = hue(0xb9bdc0), TYRE = hue(0x1a1a1b), ORANGE = hue(0xe2561c), RED = hue(0xa81f18), ROPE = hue(0xb7a57e), WOOD = hue(0x8f7352);
function wheel(m, x, y, z, r, w, hub) {
  const M = (dx = 0) => T3(x + dx, y, z, 0, 0, -Math.PI / 2), h = w / 2;
  m.spin('paint', [[r * 0.62, -h * 0.8], [r * 0.8, -h], [r * 0.95, -h * 0.8], [r, -h * 0.4], [r, h * 0.4], [r * 0.95, h * 0.8], [r * 0.8, h], [r * 0.62, h * 0.8]], TYRE, M(), 26);
  for (const s of [-1, 1]) m.spin('gloss', [[0.001, s * h * 0.62], [r * 0.2, s * h * 0.62], [r * 0.24, s * h * 0.45], [r * 0.46, s * h * 0.4], [r * 0.54, s * h * 0.75], [r * 0.64, s * h * 0.82]], hub, M(), 22);
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; m.box('paint', x - h * 0.55, x + h * 0.55, y + Math.cos(a) * r - 0.004, y + Math.cos(a) * r + 0.004, z + Math.sin(a) * r - 0.006, z + Math.sin(a) * r + 0.006, INK); }
}
// Piaggio Ape: nose towards +z, standing on y = 0
function ape(m) {
  const B = hue(0x1f55a5), YEL = hue(0xe0ab1c), DARK = hue(0x222427), par = (t) => curve1(t);
  const zf = par([[0.33, 1.10], [0.42, 1.24], [0.62, 1.33], [0.86, 1.29], [0.96, 1.22], [1.46, 0.93], [1.55, 0.84], [1.6, 0.66]]), zr = par([[0.33, 0.24], [0.95, 0.24], [1.46, 0.30], [1.55, 0.34], [1.6, 0.42]]);
  const wf = par([[0.33, 0.24], [0.42, 0.31], [0.62, 0.36], [0.9, 0.39], [1.46, 0.40], [1.55, 0.36], [1.6, 0.24]]), wr = par([[0.33, 0.55], [0.42, 0.585], [0.62, 0.60], [0.95, 0.60], [1.46, 0.535], [1.55, 0.49], [1.6, 0.36]]);
  const K = 9, rim = (y, grow = 0) => {                                 // the outline of the cab at one height, from the middle of the nose round to the middle of the back
    const F = zf(y) + grow, R = zr(y) - grow, a = wf(y) + grow, b = wr(y) + grow, out = [];
    for (let i = 0; i <= K; i++) { const t = i / K * Math.PI / 2, rx = a * 0.72, rz = 0.2; out.push([a - rx + Math.sin(t) * rx, F - rz + Math.cos(t) * rz]); }
    out.unshift([0, F]); for (let i = 1; i <= 8; i++) out.push([lerp(a, b, i / 8), lerp(F - 0.2, R + 0.07, i / 8)]); for (let i = 1; i <= 4; i++) { const t = i / 4 * Math.PI / 2; out.push([b - 0.07 + Math.cos(t) * 0.07, R + 0.07 - Math.sin(t) * 0.07]); } out.push([0, R]); return out;
  };
  const full = (y) => { const h = rim(y); return [...h, ...h.slice(1, -1).reverse().map(([x, z]) => [-x, z])].map(([x, z]) => [x, y, z]); };
  const ys = [0.33, 0.37, 0.42, 0.5, 0.62, 0.74, 0.86, 0.91, 0.96, 1.06, 1.2, 1.34, 1.46, 1.51, 1.55, 1.58, 1.6], rows = ys.map(full), n = rows[0].length;
  m.sheet('gloss', [...rows, rows[0].map(() => [0, 1.612, 0.55])], (i) => dim(B, i < 1 ? 0.7 : 1), [0, 0.95, 0.7], { close: true });
  m.sheet('paint', [rows[0], rows[0].map(() => [0, 0.33, 0.6])], INK, [0, 0.95, 0.7], { close: true });
  const hit = (side, u, y, g) => {                                       // the point of the cab's skin at x (front, back) or z (sides), g proud of it
    const o = rim(y, g), ax = side === 's' ? 1 : 0, v = Math.abs(u), from = side === 'b' ? o.length - 1 : 0, step = side === 'b' ? -1 : 1;
    if (side === 's') { for (let i = K + 1; i < o.length - 1; i++) if ((o[i][1] - v) * (o[i + 1][1] - v) <= 0) { const t = (v - o[i][1]) / (o[i + 1][1] - o[i][1] || 1); return [lerp(o[i][0], o[i + 1][0], t), y, v]; } return [o[K + 1][0], y, v]; }
    for (let i = from; o[i + step]; i += step) if (o[i + step][ax] >= v) { const t = (v - o[i][ax]) / (o[i + step][ax] - o[i][ax] || 1); return [Math.sign(u || 1) * v, y, lerp(o[i][1], o[i + step][1], t)]; } return [u, y, o[from][1]];
  };
  const pane = (side, sgn, cu, cy, hu, hy, mat, col, g, e = 4, lean = 0) => {      // a window or panel with rounded corners, lying on the skin
    const N = 40, grid = [0, 0.3, 0.6, 0.84, 1].map((r) => Array.from({ length: N }, (_, i) => { const a = i / N * 6.2832, c = Math.cos(a), s = Math.sin(a), k = r / Math.pow(Math.abs(c) ** e + Math.abs(s) ** e, 1 / e), y = cy + s * k * hy, p = hit(side, cu + c * k * hu + lean * (y - cy), y, g + 0.007); return side === 's' ? [p[0] * sgn, p[1], p[2]] : p; }));
    m.sheet(mat, grid, col, [0, 0.95, 0.7], { close: true });
  };
  const seam = (side, sgn, pts, w = 0.007, col = INK, g = 0.004) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], N = 5; for (let k = 0; k < N; k++) { const [p, q] = [k / N, (k + 1) / N].map((t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * w / 2, ny = (b[0] - a[0]) / l * w / 2, P = (u, y) => { const h = hit(side, u, y, g); return side === 's' ? [h[0] * sgn, h[1], h[2]] : h; }, z = side === 'f' ? 1 : side === 'b' ? -1 : 0; m.quad('paint', [P(p[0] + nx, p[1] + ny), P(q[0] + nx, q[1] + ny), P(q[0] - nx, q[1] - ny), P(p[0] - nx, p[1] - ny)], z ? [0, 0.1, z] : [sgn, 0.1, 0], col); } } };
  // glass, set in black rubber
  const G = hue(0x1d2830); pane('f', 1, 0, 1.205, 0.352, 0.235, 'paint', INK, 0.004, 6); pane('f', 1, 0, 1.205, 0.332, 0.215, 'glass', G, 0.008, 6);
  pane('b', 1, 0, 1.24, 0.29, 0.155, 'paint', INK, 0.004, 5); pane('b', 1, 0, 1.24, 0.27, 0.135, 'glass', G, 0.008, 5);
  for (const s of [-1, 1]) {
    pane('s', s, 0.655, 1.2, 0.235, 0.205, 'paint', INK, 0.004, 6, -0.28); pane('s', s, 0.655, 1.2, 0.217, 0.187, 'glass', G, 0.008, 6, -0.28); seam('s', s, [[0.66, 1.01], [0.57, 1.385]], 0.014, INK, 0.012);
    seam('s', s, [[0.93, 0.93], [0.93, 0.56], [0.86, 0.46], [0.36, 0.46], [0.36, 1.0], [0.4, 1.42], [0.74, 1.42], [0.93, 0.97], [0.93, 0.93]]);        // door
    const h = hit('s', 0.44, 0.88, 0.015); m.block('gloss', 0.02, 0.022, 0.1, 0.008, CHROME, T3(h[0] * s, 0.88, 0.44)); [0.6, 1.1].forEach((y) => { const q = hit('s', 0.935, y, 0.006); m.block('gloss', 0.02, 0.06, 0.03, 0.008, dim(B, 0.8), T3(q[0] * s, y, y > 1 ? 0.86 : 0.935)); });
    m.pipe('paint', [[0.44 * s, 1.0, 1.02], [0.6 * s, 1.05, 1.1], [0.66 * s, 1.14, 1.1]], 0.009, INK); m.geo('gloss', new THREE.SphereGeometry(1, 14, 10), DARK, T3(0.675 * s, 1.21, 1.1, 0, -0.25 * s, 0, 0.075, 0.1, 0.03)); m.geo('glass', new THREE.CircleGeometry(1, 18), hue(0x55626b), T3(0.672 * s, 1.21, 1.07, 0, Math.PI - 0.25 * s, 0, 0.062, 0.085, 1));
    const f = hit('f', 0.29 * s, 0.76, 0.0); m.geo('gloss', new THREE.SphereGeometry(1, 12, 8), hue(0xe07a12), T3(f[0], 0.76, f[2], 0, 0.6 * s, 0, 0.05, 0.034, 0.03));
  }
  seam('f', 1, [[-0.385, 0.93], [-0.2, 0.93], [0, 0.93], [0.2, 0.93], [0.385, 0.93]], 0.012, dim(B, 0.45)); for (let i = 0; i < 4; i++) seam('b', 1, [[-0.3, 0.66 + i * 0.08], [0.3, 0.66 + i * 0.08]], 0.012, dim(B, 0.5), 0.005);
  for (let i = 0; i < 4; i++) seam('f', 1, [[-0.13, 0.80 + i * 0.022], [0.13, 0.80 + i * 0.022]], 0.009, INK, 0.005);                          // air slots
  m.pipe('paint', [[0.05, 0.975, 1.235], [-0.06, 1.08, 1.178], [-0.2, 1.2, 1.09]], 0.007, INK).pipe('paint', [[0.0, 0.985, 1.23], [0.05, 0.965, 1.238]], 0.012, INK);          // wiper
  const lampZ = zf(0.62), L = T3(0, 0.62, lampZ - 0.02, Math.PI / 2); m.spin('gloss', [[0.098, 0], [0.1, 0.035], [0.09, 0.052], [0.082, 0.05]], CHROME, L, 26).spin('glass', [[0.082, 0.05], [0.06, 0.06], [0.03, 0.066], [0.001, 0.068]], hue(0x7d868a), L, 26);
  m.block('gloss', 0.17, 0.035, 0.01, 0.004, CHROME, T3(0, 0.765, zf(0.765) + 0.004));
  // front wheel under its mudguard
  wheel(m, 0, 0.215, 1.2, 0.215, 0.12, CHROME); const guard = []; for (let i = 0; i <= 14; i++) { const a = lerp(-0.25, 2.55, i / 14), r = 0.262, y = 0.215 + Math.sin(a) * r, z = 1.2 + Math.cos(a) * r, q = [Math.cos(a), Math.sin(a)]; guard.push([[-0.1, -0.05], [-0.1, 0], [-0.075, 0.022], [0, 0.03], [0.075, 0.022], [0.1, 0], [0.1, -0.05]].map(([x, o]) => [x, y + q[1] * o, z + q[0] * o])); }
  m.sheet('gloss', guard, B, [0, 0.215, 1.2]); for (const s of [-1, 1]) m.pipe('gloss', [[0.085 * s, 0.215, 1.2], [0.085 * s, 0.36, 1.1]], 0.018, DARK);
  // bed: ribbed sides, a floor of worn plywood, open chassis below
  const z0 = -1.4, z1 = 0.17, W = 0.64, y0 = 0.6, y1 = 0.86; m.box('paint', -0.36, 0.36, 0.36, 0.5, -1.25, 0.3, DARK).box('paint', -0.3, 0.3, 0.27, 0.42, -0.95, -0.45, INK).box('gloss', -W, W, y0 - 0.08, y0 - 0.02, z0, z1, dim(B, 0.8));
  for (let i = 0; i < 7; i++) m.box('paint', lerp(-W + 0.03, W - 0.03, i / 7) + 0.004, lerp(-W + 0.03, W - 0.03, (i + 1) / 7) - 0.004, y0 - 0.02, y0 + 0.003, z0 + 0.02, z1 - 0.02, dim(hue(0x6f675c), 0.75 + 0.5 * hash(i, 3)));
  const side = (x, z, w, ry) => {                                       // pressed steel panel: three swages and a rolled top edge
    const prof = [[0, y0 - 0.08], [0, y0 - 0.01], [0.014, y0 + 0.02], [0.014, y0 + 0.055], [0, y0 + 0.075], [0, y0 + 0.095], [0.014, y0 + 0.115], [0.014, y0 + 0.15], [0, y0 + 0.17], [0, y1 - 0.03], [0.014, y1 - 0.02], [0.016, y1], [-0.03, y1], [-0.03, y0 - 0.02]], c = Math.cos(ry), s = Math.sin(ry);
    m.sheet('gloss', prof.map(([o, y]) => [-1, 1].map((k) => { const a = k * w / 2; return [x + a * c + o * s, y, z - a * s + o * c]; })), B, [x - s * 0.018 , (y0 + y1) / 2, z - c * 0.018]);
    [-1, 1].forEach((k) => m.block('gloss', 0.03, y1 - y0 + 0.08, 0.05, 0.008, dim(B, 0.92), T3(x + k * w / 2 * c, (y0 + y1) / 2 - 0.04, z - k * w / 2 * s, 0, ry)));
  };
  side(W, (z0 + z1) / 2, z1 - z0, Math.PI / 2); side(-W, (z0 + z1) / 2, z1 - z0, -Math.PI / 2); side(0, z0, 2 * W, Math.PI); side(0, z1, 2 * W, 0);
  for (const s of [-1, 1]) {
    wheel(m, s * 0.53, 0.215, -0.72, 0.215, 0.13, CHROME); m.block('gloss', 0.19, 0.03, 0.62, 0.012, B, T3(s * 0.56, 0.485, -0.72)).block('paint', 0.17, 0.2, 0.012, 0.004, INK, T3(s * 0.54, 0.32, -1.03));
    m.block('gloss', 0.13, 0.1, 0.05, 0.012, RED, T3(s * 0.53, 0.455, z0)).block('gloss', 0.13, 0.035, 0.054, 0.012, hue(0xe07a12), T3(s * 0.53, 0.485, z0)); m.box('gloss', s * 0.45 - 0.05, s * 0.45 + 0.05, 0.4, 0.52, z0 + 0.02, z0 + 0.12, DARK);
    m.box('gloss', s * W - 0.012, s * W + 0.03, y1 - 0.07, y1 - 0.04, z0 - 0.02, z0 + 0.05, CHROME);
  }
  m.block('gloss', 1.2, 0.05, 0.05, 0.015, B, T3(0, 0.39, z0 + 0.01)).block('gloss', 0.2, 0.12, 0.012, 0.004, hue(0xe9e9e4), T3(0.28, 0.46, z0 - 0.02));
  const arch = (z, h, k) => [[-W * k, y0, z], [-W * k, h - 0.32, z + 0.02], [-W * k + 0.05, h - 0.08, z + 0.03], [-0.44, h, z + 0.03], [0, h + 0.005, z + 0.03], [0.44, h, z + 0.03], [W * k - 0.05, h - 0.08, z + 0.03], [W * k, h - 0.32, z + 0.02], [W * k, y0, z]];
  m.pipe('gloss', arch(0.1, 1.66, 0.93), 0.024, YEL, { seg: 10, per: 6 }); m.pipe('gloss', [[-0.59, 1.02, 0.11], [0.59, 1.02, 0.11]], 0.019, YEL); for (const s of [-1, 1]) m.pipe('gloss', [[s * 0.595, 1.32, 0.12], [s * 0.6, 1.24, -0.12], [s * 0.6, 1.0, -0.3], [s * 0.6, 0.62, -0.34]], 0.021, YEL, { seg: 9 });   // roll bar
  // load: traffic cone, rope, a crate and some pipes
  const C = T3(0.33, y0, -1.02); m.block('gloss', 0.3, 0.03, 0.3, 0.01, ORANGE, T3(0.33, y0 + 0.018, -1.02, 0, 0.3)); [[0.105, 0.03, 0.085, 0.13, 0], [0.085, 0.13, 0.066, 0.23, 1], [0.066, 0.23, 0.05, 0.31, 0], [0.05, 0.31, 0.036, 0.38, 1], [0.036, 0.38, 0.02, 0.46, 0]].forEach(([a, b, c, d, w]) => m.spin('gloss', [[a, b], [c, d]], w ? hue(0xe8e6df) : ORANGE, C, 20));
  for (let i = 0; i < 4; i++) m.geo('paint', new THREE.TorusGeometry(0.13 - i * 0.008, 0.013, 6, 24), dim(ROPE, 0.8 + 0.1 * i), T3(-0.02 + i * 0.012, y0 + 0.02 + i * 0.022, -1.05, Math.PI / 2 + 0.05 * (i % 2), 0, i));
  [[-0.5, 0.012, hue(0x7a4a30)], [-0.45, 0.018, hue(0x8c8f8e)], [-0.4, 0.014, hue(0x7a4a30)]].forEach(([x, r, c], i) => m.pipe('paint', [[x, y0 + 0.03, -1.32], [x + 0.06 * i, y0 + 0.04, 0.1]], r, c));
  for (let h = 0; h < 3; h++) for (const [x, z, w, d] of [[0.3, -0.32, 0.44, 0.014], [0.3, -0.02, 0.44, 0.014], [0.08, -0.17, 0.014, 0.3], [0.52, -0.17, 0.014, 0.3]]) m.box('paint', x - w / 2, x + w / 2, y0 + 0.02 + h * 0.09, y0 + 0.09 + h * 0.09, z - d / 2, z + d / 2, dim(WOOD, 0.8 + 0.4 * hash(h, x + z)));
  for (let i = 0; i < 16; i++) m.geo('gloss', new THREE.SphereGeometry(0.052, 9, 7), dim(hue(i % 4 ? 0xe8b81e : 0xd9891a), 0.85 + 0.25 * hash(i, 8)), T3(0.14 + (i % 4) * 0.105, y0 + 0.24 + 0.03 * hash(i, 2), -0.27 + Math.floor(i / 4) * 0.07));      // lemons
}
// The tabby from the photo, folded up on the cab roof with its face to the path. Local: body along x, facing +z
function tabby(m) {
  const base = hue(0x8d7352), pale = hue(0xb9a07a), ink = hue(0x2a1f18), mixc = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)), S = (a, b) => new THREE.SphereGeometry(1, a, b);
  const fur = (f, light = 0) => (x, y, z) => { const n = noise(x * 60 + 9, y * 60 + z * 40) * 0.5, t = clamp((Math.sin(f(x, y, z)) + n * 1.2 - 0.25) * 2.2, 0, 1); return dim(mixc(mixc(base, pale, clamp(light - y * 3, 0, 1)), ink, t * 0.92), 0.82 + 0.36 * noise(x * 140, z * 140 + y * 90)); };
  const body = fur((x, y, z) => (x + 0.35 * y * Math.sin(z * 14) + 0.02 * Math.sin(y * 50)) * 72, 0.12);
  m.geo('paint', S(36, 24), body, T3(-0.03, 0.105, 0, 0, 0, 0.04, 0.205, 0.112, 0.118)).geo('paint', S(26, 18), body, T3(-0.14, 0.09, 0.03, 0, 0.2, 0, 0.115, 0.095, 0.115)).geo('paint', S(22, 16), fur((x, y) => y * 95 + x * 20, 0.5), T3(0.125, 0.105, 0.05, 0.1, 0, 0, 0.085, 0.105, 0.09));
  const H = [0.15, 0.225, 0.1], face = (x, y, z) => { const dx = x - H[0], dy = y - H[1]; if (dy < -0.015 && Math.abs(dx) < 0.034 && z > H[2] + 0.03) return dim(pale, 1.35); if (dy > 0.015) return fur(() => dx * 210 + Math.PI / 2, 0.2)(x, y, z); return fur(() => dy * 170 + Math.abs(dx) * 90, 0.4)(x, y, z); };
  m.geo('paint', S(28, 20), face, T3(...H, 0.12, 0, 0, 0.072, 0.062, 0.062)); for (const s of [-1, 1]) {
    m.geo('paint', S(12, 9), dim(pale, 1.2), T3(H[0] + s * 0.018, H[1] - 0.024, H[2] + 0.052, 0, 0, 0, 0.024, 0.018, 0.018)); m.geo('paint', new THREE.ConeGeometry(0.03, 0.058, 9), (x, y) => (y > H[1] + 0.085 ? ink : base), T3(H[0] + s * 0.043, H[1] + 0.068, H[2] - 0.005, -0.1, 0, -s * 0.3, 1, 1, 0.55)); m.geo('paint', new THREE.ConeGeometry(0.018, 0.04, 7), hue(0xc79a86), T3(H[0] + s * 0.042, H[1] + 0.064, H[2] + 0.009, -0.1, 0, -s * 0.3, 1, 1, 0.35));
    m.geo('glass', S(10, 8), hue(0xb5b04a), T3(H[0] + s * 0.027, H[1] + 0.008, H[2] + 0.053, 0, 0, s * 0.25, 0.0135, 0.0105, 0.0085)).geo('paint', S(8, 6), INK, T3(H[0] + s * 0.027, H[1] + 0.008, H[2] + 0.0605, 0, 0, 0, 0.0035, 0.009, 0.0025)); m.geo('paint', S(12, 8), fur((x, y, z) => z * 130, 0.6), T3(0.1 + s * 0.035, 0.022, 0.13, 0, 0, 0, 0.026, 0.022, 0.045));
    for (let k = 0; k < 3; k++) m.pipe('paint', [[H[0] + s * 0.03, H[1] - 0.022 - k * 0.004, H[2] + 0.062], [H[0] + s * 0.075, H[1] - 0.016 - k * 0.013, H[2] + 0.062], [H[0] + s * 0.115, H[1] - 0.02 - k * 0.022, H[2] + 0.05]], 0.0008, hue(0xe8e2d6), { seg: 3, per: 2 });
  }
  m.geo('paint', S(8, 6), hue(0x9a5a4c), T3(H[0], H[1] - 0.013, H[2] + 0.067, 0, 0, 0, 0.008, 0.006, 0.005));
  m.geo('paint', new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.2, 0.06, -0.05], [-0.25, 0.035, 0.06], [-0.17, 0.028, 0.14], [-0.03, 0.026, 0.15], [0.03, 0.026, 0.145]].map((p) => new THREE.Vector3(...p))), 30, 0.024, 8), (x, y, z) => (x > 0 ? ink : fur(() => (x - z) * 110)(x, y, z)));
}
// Boats: bow towards +z, keel on y = 0. `strakes` colours the planks from keel to rail; `kind` is 'gozzo' (pointed at both ends, decked) or 'skiff' (transom)
function boat(m, { kind = 'gozzo', strakes, rail, inside, L = 4.7, motor = false, bare = false, key = 1 }) {
  const goz = kind === 'gozzo', w = curve1(goz ? [[0, 0.02], [0.08, 0.27], [0.2, 0.56], [0.36, 0.78], [0.52, 0.84], [0.7, 0.76], [0.86, 0.48], [0.95, 0.22], [1, 0.03]] : [[0, 0.02], [0.08, 0.3], [0.2, 0.58], [0.38, 0.79], [0.6, 0.84], [0.8, 0.8], [1, 0.7]]);
  const keel = curve1(goz ? [[0, 0.2], [0.05, 0.07], [0.14, 0.02], [0.5, 0], [0.86, 0.02], [0.96, 0.08], [1, 0.2]] : [[0, 0.32], [0.05, 0.14], [0.16, 0.04], [0.5, 0], [1, 0.03]]), sheer = curve1(goz ? [[0, 1.06], [0.2, 0.86], [0.5, 0.72], [0.8, 0.8], [1, 0.95]] : [[0, 0.98], [0.2, 0.86], [0.5, 0.74], [1, 0.72]]);
  const N = 26, fat = (u) => sstep(0, 0.32, u) * (goz ? sstep(1, 0.72, u) : 1), P = (u, t, s, inn = 0) => {
    const f = fat(u), k = keel(u) + inn * 0.9, h = sheer(u), W = Math.max(0.004, w(u) - inn), end = goz ? Math.pow(1 - u, 6) * 0.22 - Math.pow(u, 8) * 0.14 : Math.pow(1 - u, 6) * 0.34;
    return [s * W * Math.pow(t, lerp(0.95, 0.44, f)), k + (h - k) * Math.pow(t, lerp(1, 1.75, f)), (0.5 - u) * L + end * t];
  };
  const nS = strakes.length, ts = Array.from({ length: nS + 1 }, (_, i) => Math.pow(i / nS, 0.9)), us = Array.from({ length: N + 1 }, (_, i) => { const x = i / N; return goz ? 0.5 - 0.5 * Math.cos(x * Math.PI) * (0.86 + 0.14 * Math.abs(Math.cos(x * Math.PI))) : 1 - Math.pow(1 - x, 1) * (1) ; }), U = goz ? us : us.map((x) => Math.pow(x, 1.45));
  U[0] = 0; U[N] = 1; const lit = (c, i, j) => dim(c, 0.9 + 0.18 * hash(j + key, Math.floor(i / 4)));
  for (const s of [-1, 1]) {
    for (let j = 0; j < nS; j++) { m.sheet('hull', U.map((u) => [P(u, ts[j], s), P(u, lerp(ts[j], ts[j + 1], 0.5), s), P(u, ts[j + 1], s)]), (i, q) => lit(strakes[j], i, j), [0, 0.6, 0], {}); if (j) for (let i = 0; i < N; i++) { const a = P(U[i], ts[j], s), b = P(U[i + 1], ts[j], s), o = 0.004 * s; m.quad('paint', [[a[0] + o, a[1] - 0.004, a[2]], [b[0] + o, b[1] - 0.004, b[2]], [b[0] + o, b[1] + 0.004, b[2]], [a[0] + o, a[1] + 0.004, a[2]]], [s, 0, 0], dim(strakes[j], 0.35)); } }   // planks and the seams between them
    if (bare) continue;
    const t0 = 0.4; m.sheet('hull', U.map((u) => [t0, 0.6, 0.8, 1].map((t) => P(u, t, s, 0.035))), (i, j) => dim(lit(inside, i, j), [0.6, 0.78, 0.95][j]), [0, 0.6, 0], { flip: -1 });
    for (let k = 2; k < 15; k++) { const u = k / 16, pts = [t0, 0.55, 0.7, 0.85, 0.99].map((t) => P(u, t, s, 0.045)); m.pipe('hull', pts, 0.016, dim(inside, 0.8), { seg: 5, per: 2 }); }           // ribs
  }
  if (!goz) { const j = [0, 0.15, 0.35, 0.6, 0.8, 1], a = j.map((t) => P(1, t, 1)), b = j.map((t) => P(1, t, -1)); for (let i = 0; i < 5; i++) for (const [o, n, c] of [[0, -1, strakes[Math.min(nS - 1, i + 1)]], [0.045, 1, dim(inside, 0.7)]]) m.quad('hull', [a[i], a[i + 1], b[i + 1], b[i]].map((p) => [p[0], p[1], p[2] + o]), [0, 0, n], c); m.box('hull', -w(1), w(1), sheer(1) - 0.05, sheer(1) + 0.015, -L / 2 - 0.03, -L / 2 + 0.08, rail); }
  for (const s of [-1, 1]) m.sheet('hull', U.map((u) => { const p = P(u, 1, s), c = clamp(w(u) * 6, 0.15, 1); return [[-0.055 * c, -0.02], [-0.055 * c, 0.022], [0.028, 0.022], [0.04, 0.008], [0.04, -0.05], [0.0, -0.06]].map(([o, y]) => [p[0] + s * o, p[1] + y, p[2] + (u < 0.04 ? 0.02 : 0)]); }), rail, [0, 0.3, 0], {});       // rail
  const stem = [0, 0.2, 0.45, 0.7, 1].map((t) => P(0, t, 0)); m.pipe('hull', [...stem, [0, stem[4][1] + (goz ? 0.2 : 0.03), stem[4][2] + 0.03]], 0.032, dim(goz ? rail : strakes[nS - 1], 0.9)); m.pipe('hull', U.filter((_, i) => i % 3 === 0 || i === N).map((u) => [0, keel(u) - 0.012, P(u, 0, 0)[2]]), 0.03, dim(strakes[0], 0.7), { per: 3 });
  if (goz) { const st = [0, 0.3, 0.6, 1].map((t) => P(1, t, 0)); m.pipe('hull', [...st, [0, st[3][1] + 0.1, st[3][2]]], 0.032, dim(rail, 0.9)); }
  if (bare) return;
  const deck = (u0, u1, col) => { const n = 7, a = Array.from({ length: n + 1 }, (_, i) => lerp(u0, u1, i / n)); for (let q = 0; q < 6; q++) m.sheet('hull', a.map((u) => [q / 6, (q + 0.96) / 6].map((f) => { const W = Math.max(0.005, w(u) - 0.05), p = P(u, 1, 0); return [lerp(-W, W, f), sheer(u) - 0.035 + 0.03 * (1 - (2 * f - 1) ** 2), p[2]]; })), dim(col, 0.85 + 0.3 * hash(q, key)), [0, -5, 0], {}); };
  if (goz) { deck(0.02, 0.27, dim(inside, 0.95)); deck(0.84, 0.98, dim(inside, 0.95)); } else deck(0.02, 0.2, dim(inside, 0.95));
  const fl = [0.24, 0.36, 0.48, 0.6, 0.72, 0.84, goz ? 0.88 : 0.98]; for (let q = 0; q < 5; q++) m.sheet('paint', fl.map((u) => [q / 5, (q + 0.94) / 5].map((f) => { const p = P(u, 0.44, 1, 0.04); return [lerp(-p[0], p[0], f), p[1], p[2]]; })), dim(hue(0x8b7a66), 0.7 + 0.5 * hash(q, key + 4)), [0, -5, 0]);
  [0.42, 0.62, ...(goz ? [] : [0.86])].forEach((u, k) => { const W = w(u) * 0.9 - 0.045, z = (0.5 - u) * L, y = sheer(u) - 0.2; [-0.085, 0.035].forEach((d) => m.block('hull', W * 2, 0.032, 0.11, 0.008, dim(goz ? rail : WOOD, 0.85 + 0.25 * hash(k, d + key)), T3(0, y, z + d))); });
  [-1, 1].forEach((s) => { m.pipe('paint', [[s * 0.2, 0.56, 1.35], [s * 0.3, sheer(0.62) - 0.165, -0.9]], 0.019, WOOD); m.block('paint', 0.1, 0.016, 0.5, 0.007, dim(WOOD, 1.1), T3(s * 0.31, sheer(0.62) - 0.165, -1.1, 0, s * -0.04)); [0.48].forEach((u) => { const p = P(u, 1, s); m.pipe('hull', [[p[0], p[1], p[2]], [p[0], p[1] + 0.12, p[2]]], 0.014, WOOD); }); });     // oars and thole pins
  for (let i = 0; i < 4; i++) m.geo('paint', new THREE.TorusGeometry(0.16 - 0.012 * i, 0.014, 6, 24), dim(ROPE, 0.85 + 0.08 * i), T3(0.1, sheer(0.15) + 0.03 + i * 0.022, (0.5 - (goz ? 0.17 : 0.14)) * L, Math.PI / 2 + 0.06 * (i % 2), 0, i));
  {                                                                    // the painter: over the bow, down to the sand and away
    const own = m.m, to = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(own), b = P(0, 1, 0), a = to(0.1, sheer(0.12) + 0.05, (0.5 - 0.13) * L), c = to(0.04, b[1] + 0.06, b[2] - 0.02), d = to(0.06, b[1] - 0.3, b[2] + 0.1), f = to(0, 0, b[2] + 1).sub(to(0, 0, b[2])).setY(0).normalize(), g = new THREE.Vector3(-f.z, 0, f.x);
    const on = (q, l) => { const x = c.x + f.x * q + g.x * l, z = c.z + f.z * q + g.z * l; return [x, terrain(x, z) + 0.02, z]; };
    m.at(new THREE.Matrix4()).pipe('paint', [a.toArray(), c.toArray(), d.toArray(), on(0.22, 0.05), on(0.5, 0.22), on(0.85, 0.1), on(1.1, -0.2), on(1.5, -0.1)], 0.012, ROPE, { seg: 5, per: 7 }).at(own);
  }
  if (motor) {                                                         // outboard, tipped up out of the sand
    const q = m.m.clone(); m.at(q.clone().multiply(T3(0, sheer(1) + 0.05, -L / 2 - 0.06, 0.62))); const grey = hue(0x2b3036);
    m.block('gloss', 0.27, 0.27, 0.4, 0.09, grey, T3(0, 0.26, -0.08)).block('gloss', 0.275, 0.05, 0.36, 0.02, hue(0xd8d8d4), T3(0, 0.2, -0.08)).block('gloss', 0.2, 0.1, 0.3, 0.04, INK, T3(0, 0.09, -0.08)); m.block('gloss', 0.09, 0.62, 0.16, 0.035, grey, T3(0, -0.24, -0.1)).block('gloss', 0.2, 0.015, 0.3, 0.006, grey, T3(0, -0.45, -0.14)); m.geo('gloss', new THREE.SphereGeometry(1, 14, 10), grey, T3(0, -0.6, -0.12, 0, 0, 0, 0.05, 0.05, 0.17)).block('gloss', 0.018, 0.2, 0.12, 0.008, grey, T3(0, -0.7, -0.1));
    for (let i = 0; i < 3; i++) m.geo('gloss', new THREE.SphereGeometry(1, 10, 6), CHROME, T3(0, -0.6, -0.29, 0, 0, i * 2.094).multiply(T3(0, 0.075, 0, 0, 0.6, 0, 0.045, 0.07, 0.008))); m.block('paint', 0.12, 0.22, 0.07, 0.02, INK, T3(0, 0.0, 0.05)).pipe('paint', [[0, 0.18, 0.1], [0.05, 0.2, 0.45]], 0.018, INK); m.at(q);
  }
}
// soft shade on the ground under something standing in the open
const blot = (() => {
  const S = 64, px = new Uint8Array(S * S * 4); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const e = (v) => sstep(0, 0.42, Math.min(v, 1 - v)), i = (y * S + x) * 4; px[i + 3] = 255 * e((x + 0.5) / S) * e((y + 0.5) / S); }
  const t = new THREE.DataTexture(px, S, S); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  const mt = new THREE.MeshBasicMaterial({ map: t, color: 0, transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  return (x, z, ry, w, l) => {
    const g = new THREE.PlaneGeometry(w, l, 4, 6).rotateX(-Math.PI / 2).rotateY(ry), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i) + x, Z = p.getZ(i) + z; p.setXYZ(i, X, terrain(X, Z) + 0.015, Z); }
    g.computeBoundingSphere(); const o = new THREE.Mesh(g, mt); o.matrixAutoUpdate = false; o.renderOrder = -1; scene.add(o);
  };
})();
const canister = (m, x, y, z, ry, r, len, col) => m.spin('hull', [[0.001, -len / 2 - r * 0.5], [r * 0.6, -len / 2 - r * 0.4], [r, -len / 2], [r, -len * 0.2], [r * 1.04, -len * 0.18], [r * 1.04, -len * 0.14], [r, -len * 0.12], [r, len * 0.12], [r * 1.04, len * 0.14], [r * 1.04, len * 0.18], [r, len * 0.2], [r, len / 2], [r * 0.6, len / 2 + r * 0.4], [0.001, len / 2 + r * 0.5]], col, T3(x, y, z).multiply(new THREE.Matrix4().makeRotationY(ry)).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)), 18);
{
  const NAVY = hue(0x1c2c55), CREAM = hue(0xe6dcc4), SKY = hue(0x6ea6cf), BLU = hue(0x2560ad), WH = hue(0xeeebe3), DEEP = hue(0x9e2620), VERM = hue(0xc0402a);
  const lay = (x, z, ry, lean, o, dy = 0) => { const m = new Mason(); m.at(new THREE.Matrix4().compose(new THREE.Vector3(x, terrain(x, z) - 0.05 + dy, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, ry, lean, 'YXZ')), new THREE.Vector3(1, 1, 1))); boat(m, o); blot(x, z, ry, 1.9, 5.0); return m; };
  const van = new Mason(), vx = 2.0, vz = -118; van.at(new THREE.Matrix4().compose(new THREE.Vector3(vx, terrain(vx, vz) + 0.01, vz), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.2, 0.06, 0, 'YXZ')), new THREE.Vector3(1, 1, 1)));
  ape(van); van.at(van.m.clone().multiply(T3(-0.02, 1.6, 0.6, 0, -0.45, 0, 1.12))); tabby(van); van.build(); blot(vx - 0.02, vz - 0.05, 0.06, 1.75, 3.3);
  const gozzo = { strakes: [DEEP, DEEP, NAVY, NAVY, NAVY, VERM, CREAM, CREAM], rail: SKY, inside: SKY };
  lay(3.5, -223, 1.9, 0.12, { ...gozzo, key: 1 }).build();
  { const m = lay(-7, -218, 0.5, 0.2, { kind: 'skiff', strakes: [BLU, BLU, WH, WH, WH, WH, BLU], rail: DEEP, inside: WH, motor: true, L: 4.6, key: 2 }); m.at(new THREE.Matrix4()); const on = (x, z, h) => terrain(x, z) + h; canister(m, -5.2, on(-5.2, -217.2, 0.14), -217.2, 0.9, 0.15, 0.75, hue(0xdba11a)); canister(m, -5.0, on(-5, -216.8, 0.13), -216.8, 0.5, 0.15, 0.7, hue(0xe08a12)); m.geo('hull', new THREE.SphereGeometry(0.2, 16, 12), BLU, T3(-5.7, on(-5.7, -216.3, 0.15), -216.3)); m.build(); }
  lay(7, -216, -0.4, -0.18, { kind: 'skiff', strakes: [DEEP, DEEP, DEEP, VERM, VERM, VERM, WH], rail: WH, inside: hue(0xb9d3df), L: 4.5, key: 3 }).build();
  lay(15, -221, 1.1, Math.PI + 0.16, { kind: 'skiff', strakes: [DEEP, DEEP, DEEP, BLU, WH, WH, WH], rail: INK, inside: WH, L: 4.3, bare: true, key: 4 }, 0.74).build();                                    // turned over for the winter
  lay(-15, -214, -1.0, -0.2, { ...gozzo, strakes: [BLU, BLU, WH, WH, WH, WH, BLU, DEEP], rail: BLU, inside: WH, key: 5 }).build();
}

// village: cube houses, church, bougainvillea
{
  const quarters = {}, quarter = (x, z) => { const k = (x > 0 ? 'e' : 'w') + (z < -137 ? 's' : 'n') + (Math.abs(x) > 62 ? 'o' : 'i'); if (!quarters[k]) { quarters[k] = new Mason(); quarters[k].lite = true; } return quarters[k]; };
  let n = 0;
  while (n < 80) {
    const x = rr(-110, 110), z = rr(-190, -85); if (Math.abs(x) < 20) continue;
    const y = terrain(x, z); if (y < 4) continue;
    const w = rr(5, 10), h = rr(3, 6), d = rr(5, 9); n++; blocks.push([x, z, Math.max(w, d) * 0.8]);
    quietly(() => {
      const q = quarter(x, z), r = rnd(), tint = dim(r < 0.74 ? WHITE : r < 0.84 ? hue(0xf0e2bd) : r < 0.92 ? hue(0xecd3c0) : hue(0xd5e0e4), rr(0.9, 1)), col = pick(SHUTTERS), two = h > 4.1, top = two ? 2.75 : Math.max(2.5, h - 0.8);
      q.at(placed(x, y, z, rr(-0.16, 0.16)));
      const X = w / 2, Z = d / 2, up = terrain(x, z + Z) - y, lamp = () => rnd() < 0.42;                       // the uphill side stands deeper in the ground
      const row = (len, y0, hh, door, cap) => { const c = Math.max(1, Math.round(len / 2.7)), out = []; for (let i = 0; i < c; i++) { if (rnd() < 0.18) continue; const isDoor = door && i === Math.floor(c / 2), wd = isDoor ? 1.05 : rr(0.75, 1.0), ht = isDoor ? 2.05 : Math.min(rr(0.95, 1.3), cap - y0 - 0.45); if (ht < 0.45) continue; out.push({ x: len * (i + 0.5) / c + rr(-0.25, 0.25), y: isDoor ? hh : y0, w: wd, h: ht, arch: isDoor && rnd() < 0.5 && cap > 2.95, kind: isDoor ? 'door' : pick(['shut', 'open', 'glass', 'open']), col, lit: lamp() }); } return out; };
      const inner = x < 0 ? 'r' : 'l', side = { l: row(d, 1.0, 0, false, top), r: row(d, 1.0, 0, false, top) }; side[inner] = row(d, 0.95, 0.05, true, top);
      q.cube(-X, X, -2.6, top, -Z, Z, tint, { f: row(w, Math.max(0.95, up + 0.75), 0, false, top), b: row(w, 0.6, -0.6, true, top), ...side });
      if (two) {                                                                                               // an upper room set back on the roof, leaving a terrace
        const cut = rr(0.5, 0.78), W = w * cut, s = rnd() < 0.5 ? -1 : 1, x0 = s < 0 ? -X : X - W, z0 = -Z, z1 = -Z + d * rr(0.7, 1), t2 = top + rr(2.5, 2.9);
        q.cube(x0, x0 + W, top, t2, z0, z1, tint, { f: row(W, top + 0.95, 0, false, t2), b: row(W, top + 0.9, top, true, t2), l: row(z1 - z0, top + 0.95, top + 0.05, s > 0, t2), r: row(z1 - z0, top + 0.95, top + 0.05, s < 0, t2) });
      } else if (rnd() < 0.3) { const s = rnd() < 0.5 ? -1 : 1; q.cube(s * X * 0.55 - 0.9, s * X * 0.55 + 0.9, top, top + 1.7, -Z + 0.1, -Z + 2, tint, { lip: 0.12 }); }
      const cx = rr(-X + 0.8, X - 0.8), cz = rr(-0.5, Z - 0.8), roofY = top + (two ? 0 : 0);
      if (rnd() < 0.45) q.box('plaster', cx - 0.3, cx + 0.3, roofY, roofY + 1.25, cz - 0.3, cz + 0.3, tint).box('stone', cx - 0.38, cx + 0.38, roofY + 1.25, roofY + 1.33, cz - 0.38, cz + 0.38, STONE);
      if (rnd() < 0.4) { const L = rr(3, Math.min(5.5, d)), s = x < 0 ? 1 : -1; q.at(q.m.clone().multiply(placed(s * X, 0, 0, s * Math.PI / 2))); q.porch(-L / 2, L / 2, 0, rr(2.4, 3.2), 0.06, 2.25, L > 4 ? 3 : 2, tint); }
    });
  }
  // church: ochre, with pale pilasters, a gabled front looking up the hill, and a bell tower
  blocks.push([-34, -150, 9], [-29, -143, 4]);
  quietly(() => {
    const c = quarter(-34, -150), cy = terrain(-34, -150), O = hue(0xe3c67e), T = hue(0xf3e9cf), W = 4.5, H = 7, s = 1.9; c.lite = false; c.at(placed(-34, cy, -150));
    const win = (x) => ({ x, y: 3.6, w: 0.9, h: 1.4, arch: true, kind: 'glass', col: T, frame: T, deep: 0.3 }), sides = [2, 4.7, 7.3, 10].map(win);
    c.wall([-W, -3, 6], [1, 0, 0], [0, 0, 1], 9, H + 3, [{ x: 4.5, y: 3 + 0.9, w: 1.8, h: 2.1, arch: true, kind: 'door', col: hue(0x5a3b26), deep: 0.35 }, { x: 4.5, y: 3 + 4.6, w: 1.1, h: 0.75, arch: true, kind: 'glass', col: T, frame: T, deep: 0.3 }], O);
    c.wall([W, -3, 6], [0, 0, -1], [1, 0, 0], 12, H + 3, sides.map((q) => ({ ...q, y: 6.6 })), O).wall([-W, -3, -6], [0, 0, 1], [-1, 0, 0], 12, H + 3, sides.map((q) => ({ ...q, y: 6.6 })), O).wall([W, -3, -6], [-1, 0, 0], [0, 0, -1], 9, H + 3, [], O);
    [6, -6].forEach((z) => { const n = [0, 0, Math.sign(z)]; c.quad('plaster', [[-W, H, z], [W, H, z], [0, H + s, z], [0, H + s, z]], n, O); });
    [-1, 1].forEach((k) => {                                                                                   // roof slopes and the raking cornice over the front
      c.quad('plaster', [[k * (W + 0.35), H - 0.1, 6.25], [0, H + s + 0.05, 6.25], [0, H + s + 0.05, -6.2], [k * (W + 0.35), H - 0.1, -6.2]], [k * 0.4, 1, 0], hue(0xc79a78), [0.85, 1, 1, 0.85]);
      c.quad('plaster', [[k * (W + 0.35), H - 0.45, 6.26], [0, H + s - 0.28, 6.26], [0, H + s + 0.06, 6.26], [k * (W + 0.35), H - 0.09, 6.26]], [0, 0, 1], T).quad('plaster', [[k * (W + 0.35), H - 0.45, 6.26], [0, H + s - 0.28, 6.26], [0, H + s - 0.28, 6], [k * (W + 0.35), H - 0.45, 6]], [0, -1, 0], T, 0.5);
      [W - 0.35, 2.05].forEach((x) => c.box('plaster', k * x - 0.35, k * x + 0.35, -3, H - 0.45, 6, 6.14, T));
      for (let i = 0; i < 5; i++) c.box('plaster', k > 0 ? W : -W - 0.12, k > 0 ? W + 0.12 : -W, -3, H - 0.3, -5.9 + i * 2.75, -5.4 + i * 2.75, T);
      c.box('plaster', k > 0 ? W : -W - 0.25, k > 0 ? W + 0.25 : -W, H - 0.35, H - 0.1, -6.1, 6.1, T);
    });
    c.box('plaster', -W - 0.1, W + 0.1, H - 0.55, H - 0.3, 6, 6.24, T);
    c.at(placed(-29, cy, -143)); const bell = { x: 1.5, y: 9.2, w: 1.15, h: 1.5, arch: true, kind: 'dark', col: T, deep: 0.55 }, slit = { x: 1.5, y: 4.6, w: 0.5, h: 0.9, kind: 'dark', col: T, deep: 0.3 }, all = [bell, slit];
    c.cube(-1.5, 1.5, -3, 12, -1.5, 1.5, O, { f: all, b: all, l: all, r: all, lip: 0.35, out: 0.2 }); c.rim(-1.5, 1.5, -1.5, 1.5, [[0, 8.3], [0.14, 8.36], [0.14, 8.55], [0, 8.6]], T);
    [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([nx, nz]) => { const a = [nx * 1.35 - nz * 1.35, 12.1, nz * 1.35 + nx * 1.35], b = [nx * 1.35 + nz * 1.35, 12.1, nz * 1.35 - nx * 1.35]; c.quad('plaster', [a, b, [0, 15.6, 0], [0, 15.6, 0]], [nx, 0.4, nz], hue(0xe8d6a2), [0.85, 0.85, 1, 1]); });
    [-1, 1].forEach((a) => [-1, 1].forEach((b) => c.post('plaster', a * 1.35, b * 1.35, 12.3, 13.1, 0.14, 0.02, T, 6))); c.box('paint', -0.03, 0.03, 15.5, 16.5, -0.03, 0.03, hue(0x2a2a2a)).box('paint', -0.25, 0.25, 16.05, 16.11, -0.03, 0.03, hue(0x2a2a2a)); c.lite = true;
  });
  Object.values(quarters).forEach((q) => q.build());
}
// lane: the walls either side with their gates, and the six houses behind them
{
  const lane = new Mason(), G = 1.25, gates = { [-1]: [-121.6, -144.4], [1]: [-115.2, -130.8] }, top = (x, z) => terrain(x, z) + 1.95, foot = (x, z) => terrain(x, z) - 0.7;
  [-1, 1].forEach((s) => {
    const x = s * 3.4; let z = -99.6;
    [...gates[s], null].forEach((g) => {
      const end = g === null ? -152 : g + G / 2 + 0.25; lane.run([x, z], [x, end], top, foot, 0.46, WHITE, { bare: 1 }); if (g === null) return;
      const y = terrain(x, g), a = g + G / 2, b = g - G / 2; z = b - 0.25; [a + 0.27, b - 0.27].forEach((q) => lane.pillar(x, q, y - 0.9, y + 2.3, 0.56));
      lane.flags(Math.min(x - 0.3, x + 0.3), Math.max(x - 0.3, x + 0.3), b, a, y + 0.13, 1, 1); const N = 7, col = s < 0 ? BLUE : hue(0x4f94b8);                      // plank gate
      for (let i = 0; i < N; i++) { const p = lerp(b, a, i / N) + 0.012, q = lerp(b, a, (i + 1) / N) - 0.012, k = 1.75 + 0.22 * Math.sin((i + 0.5) / N * Math.PI); lane.box('paint', x - 0.025, x + 0.025, y + 0.2, y + k, p, q, dim(col, 0.8 + 0.35 * hash(i, g))); }
      [0.45, 1.45].forEach((h) => lane.box('paint', x - 0.05, x + 0.05, y + h, y + h + 0.1, b, a, dim(col, 0.8)));
    });
    [-99.6, -152].forEach((q) => lane.pillar(x, q, terrain(x, q) - 0.9, terrain(x, q) + 2.2, 0.6));
  });
  const door = (x, col, extra) => ({ x, y: 0.05, w: 1.1, h: 2.0, arch: true, kind: 'door', col, ...extra }), win = (x, y, col, kind = 'open', w = 0.95, h = 1.25) => ({ x, y, w, h, kind, col, lit: (x * 7 + y) % 2 > 1 });
  const houseA = (x, z) => {                                                                             // one storey behind a columned terrace
    lane.at(placed(x, terrain(x, z) - 0.6, z, x < 0 ? Math.PI / 2 : -Math.PI / 2));
    lane.cube(-4, 4, -1.7, 3.55, -3.5, 3.5, WHITE, { f: [{ ...door(2.4, BLUE), y: 0.32, h: 1.95 }, win(5.7, 1.2, BLUE), win(0.75, 1.3, BLUE, 'shut', 0.7, 0.95)], b: [win(2, 1.6, BLUE), win(5.8, 1.6, BLUE)], l: [win(1.9, 1.75, BLUE), win(5.1, 1.75, BLUE, 'shut')], r: [win(1.9, 1.75, BLUE, 'shut'), win(5.1, 1.75, BLUE)] });
    lane.porch(-4, 4, 3.5, 7, 0.3, 2.55, 3, WHITE, true); [-1.9, 1.9].forEach((q) => lane.box('plaster', q - 1.35, q + 1.35, 0.3, 0.75, 6.4, 6.9, WHITE));
    lane.box('plaster', 2.45, 3.15, 3.5, 4.75, -2.6, -1.9, WHITE).rim(2.45, 3.15, -2.6, -1.9, [[0, 4.7], [0.08, 4.74], [0.08, 4.84], [-0.35, 5.05]], WHITE);
  };
  const houseB = (x, z) => {                                                                             // two storeys with an outside stair to the roof terrace
    lane.at(placed(x, terrain(x, z) - 0.6, z, x < 0 ? Math.PI / 2 : -Math.PI / 2));
    lane.cube(-3.5, 3.5, -1.7, 3.15, -3, 3, WHITE, { f: [{ ...door(5.1, GREEN), h: 1.9 }, win(1.9, 1.15, GREEN)], b: [win(3.5, 1.5, GREEN)], l: [win(1.8, 1.7, GREEN, 'open', 0.9, 1.05), win(4.4, 1.7, GREEN, 'shut', 0.9, 1.05)], r: [] });
    lane.cube(-3.5, 1, 3.15, 5.95, -3, 1.5, WHITE, { f: [{ x: 2.9, y: 3.2, w: 0.95, h: 2.05, kind: 'shut', col: GREEN }, win(0.95, 4.1, GREEN, 'shut', 0.7, 0.95)], l: [win(2.2, 4.1, GREEN)], r: [win(2.6, 4.1, GREEN, 'open', 0.9, 1.15)], b: [win(2.2, 4.1, GREEN)] });
    lane.box('plaster', 3.5, 4.6, -1.7, 0.02, -2.7, 2.9, WHITE).steps(3.5, 4.6, 2.9, -2.6, 0, 3.2, 16);
    for (const q of [3.62, 4.6]) { const n = [1, 0, 0]; lane.quad('plaster', [[q, -1.7, 2.9], [q, -1.7, -2.7], [q, 3.15, -2.7], [q, 0, 2.9]], n, WHITE); }
    lane.run([4.7, 3.1], [4.7, -2.8], (_, w) => lerp(4.05, 0.85, (w + 2.8) / 5.9), () => -1.7, 0.24, WHITE, { step: 6, wob: 0 });
    lane.run([-3.3, 2.8], [3.3, 2.8], () => 4.2, () => 3.3, 0.24, WHITE, { step: 3, wob: 0 });               // terrace parapet
    lane.box('plaster', -0.6, 0, 5.95, 7.1, -2.4, -1.8, WHITE).box('stone', -0.7, 0.1, 7.1, 7.18, -2.5, -1.7, STONE);
  };
  [[houseA, -11.6, -106], [houseB, 7.6, -113], [houseB, -7.6, -124], [houseA, 11.6, -131], [houseA, -11.6, -141], [houseB, 7.6, -146]].forEach(([make, x, z]) => make(x, z));
  lane.at(new THREE.Matrix4()).build();
}
function blossom(x, y, z, r, n, cells) {                 // a loose heap of flowers hanging over a wall
  const shapes = [], at = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const s = rr(0.5, 1.1) * r;
    at.position.set(rr(-r, r), rr(-r * 0.6, r * 0.8), rr(-r * 1.4, r * 1.4)); at.rotation.set(rr(0, 3), rr(0, 3), 0); at.updateMatrix();
    shapes.push([new THREE.IcosahedronGeometry(s * 0.8, 0), at.matrix.clone()]);
  }
  quietly(() => add(cardGeometry(leafCards(shapes, n * 11, 0.85, cells)), foliage, x, y, z));
}
blossom(-3.5, terrain(-3.4, -139) + 2.9, -139, 1.2, 12, [CELL.plumbago]);

// garden: pergola, tiled bench, blue-tiled stair, palm, cactus, banana, citrus, pots
{
  // the garden's retaining and boundary walls, and the tiled stair between the terraces
  const g = new Mason(), Y = 12.06, ground = (x, z) => terrain(x, z);
  [-1, 1].forEach((s) => {
    g.run([s * 2.0, -165.3], [s * 15.2, -165.3], () => 12.32, () => 7.7, 0.56, WHITE, { bare: 0.2 });
    g.run([s * 15.2, -165.3], [s * 15.2, -190.2], (x, z) => ground(x, z) + 1.1, (x, z) => ground(x, z) - 0.5, 0.5, WHITE, { bare: 0.45 });
    g.run([s * 15.2, -190], [s * 2.9, -190], () => 9.05, () => 7.6, 0.5, WHITE, { bare: 0.45 }); g.pillar(s * 2.65, -190, 7.6, 9.3, 0.62);
    g.run([s * 1.79, -164.7], [s * 1.79, -172.4], (x, z) => Y + 0.92 + 4 / 7 * clamp(z + 165, -7, 0), () => 6.6, 0.38, WHITE, { bare: 0.12, wob: 0.008 });
    [[-164.75, Y + 1.02], [-172.35, 9.12]].forEach(([z, y]) => g.pillar(s * 1.79, z, y - 3, y, 0.5));
  });
  g.steps(-1.62, 1.62, -165, -172, Y, Y - 4, 22, { tile: true });
  g.flags(-1.56, 1.56, -165, -163.2, Y, 3, 2, 3); g.flags(-1.56, 1.56, -175.2, -172, 8.055, 3, 4, 8);
  M2.tile = enamel(0.04, 0.3, { map: texU.tiles.value }); texU.tiles.then = (t) => { M2.tile.map = t; };                       // the majolica of the real bench
  M2.cane = photoSurface(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 'cane', 1.3);
  // the bench by the path: a plastered seat with a raised lip, laid with 30 cm tiles
  g.run([5.06, -158.8], [5.06, -153.2], () => 13.16, () => 11.8, 0.26, WHITE, { bare: 0.25, wob: 0.012 }); g.run([3.94, -158.66], [3.94, -153.34], () => 12.52, () => 11.8, 0.17, WHITE, { bare: 0.2, wob: 0.008 });
  [-158.66, -153.34].forEach((z) => g.run([3.78, z], [5.14, z], () => 12.84, () => 11.8, 0.28, WHITE, { bare: 0.2, wob: 0.01, step: 0.4 }));
  g.quad('tile', [[3.98, 12.47, -158.56], [4.95, 12.47, -158.56], [4.95, 12.47, -153.44], [3.98, 12.47, -153.44]], [0, 1, 0], [1.22, 1.22, 1.18], [1, 0.78, 0.78, 1], [[0, 0], [1.617, 0], [1.617, 8.533], [0, 8.533]]);
  // the pergola: round plastered columns, chestnut poles and a roof of split cane
  const w = new Wood(), X = -6.4, Z = -156, V = (x, y, z) => new THREE.Vector3(x, 12 + y, z), cut = hue(0x9a7a58);
  const pole = (a, b, r, k) => {
    const tone = hue(0x4a3226, 0.8 + 0.4 * hash(k, 3)), d = b.clone().sub(a).normalize(), mid = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, 0.02 * (hash(k, 7) - 0.5), 0.03 * (hash(k, 9) - 0.5)));
    w.limb([a, mid, b], (t) => r * lerp(1.06, 0.92, t), { seg: 10, nb: 6, col: tone, lobes: 0.02, kind: 0.75 });
    [[a, -1, 1.06], [b, 1, 0.92]].forEach(([q, s, f]) => w.geo(new THREE.CircleGeometry(r * f, 10), cut, new THREE.Matrix4().compose(q, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().multiplyScalar(s)), new THREE.Vector3(1, 1, 1))));
  };
  [-2.2, 2.2].forEach((dx, i) => {
    [-4, 4].forEach((dz) => g.turn(X + dx, Z + dz, 12, [[0.345, -0.3], [0.335, 0.03], [0.315, 0.12], [0.305, 0.6], [0.29, 1.5], [0.26, 2.5], [0.258, 2.56], [0.285, 2.6], [0.34, 2.625], [0.35, 2.65], [0.35, 2.73], [0.335, 2.755], [0.001, 2.76]], WHITE));
    pole(V(X + dx, 2.86, Z - 4.5), V(X + dx, 2.86, Z + 4.5), 0.115, i);
  });
  for (let k = 0; k < 9; k++) pole(V(X - 2.62 - 0.1 * hash(k, 1), 3.03, Z - 4 + k), V(X + 2.62 + 0.1 * hash(k, 2), 3.03, Z - 4 + k), 0.072, k + 5);
  for (let x = X - 2.5, k = 0; x < X + 2.5; k++) {                          // bundles of cane laid across the poles, none quite the same length
    const b = 0.07 + 0.09 * hash(k, 11), y = 15.115 + 0.012 * hash(k, 13), c = hue(0x9a6c46, 0.75 + 0.5 * hash(k, 17));
    g.box('cane', x, x + b, y, y + 0.03, Z - 4.32 - 0.16 * hash(k, 19), Z + 4.32 + 0.16 * hash(k, 23), c); x += b + (hash(k, 29) > 0.7 ? 0.014 : 0.002);
  }
  [-3.5, -1.5, 0.5, 2.5].forEach((dz, k) => pole(V(X - 2.55, 3.165, Z + dz), V(X + 2.55, 3.165, Z + dz), 0.018, k + 20));        // thin poles tying the cane down
  const logs = new THREE.Mesh(w.build(), barkMat); logs.matrixAutoUpdate = false; scene.add(logs); g.build();
}
// The shade the pergola throws on the grass, with slits of light between the canes; applySky() fades it with the sun.
const pergolaShade = (() => {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const g = cv.getContext('2d'), im = g.createImageData(256, 256);
  for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
    const e = Math.min(i, 255 - i) / 26, f = Math.min(j, 255 - j) / 16, slit = 0.72 + 0.28 * sstep(0.25, 0.5, noise(i * 0.42, j * 0.035)) - 0.12 * noise(i * 0.05, j * 0.05);
    im.data[(j * 256 + i) * 4 + 3] = 255 * sstep(0, 1, e) * sstep(0, 1, f) * slit;
  }
  g.putImageData(im, 0, 0); const o = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 9.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), color: 0x0a0e18, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  o.position.set(-6.4, 12.03, -154.9); scene.add(o); return o;
})();

// beach: rocks, reeds, boats
{
  const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  // sea-rounded lava boulders: scattered on the sand, packed together at the waterline
  const keep = seed, cut = [{ p: 5, faces: 7, rough: 0.035 }, { p: 7, faces: 6, rough: 0.03 }, { p: 4, faces: 9, rough: 0.05 }, { p: 9, faces: 8, rough: 0.045 }];
  const tones = [0x505054, 0x434347, 0x545254, 0x5b5756, 0x5c4c48, 0x644840, 0x48474b, 0x5f5a52, 0x4d4b4f, 0x565050, 0x3f3f43, 0x524a47];
  const boatsAt = [[-7, -218], [7, -216], [15, -221], [-15, -214], [3.5, -223]];
  const taken = new Map(), room = (x, z, s) => {                         // stones touch but do not run through each other
    const cx = Math.floor(x), cz = Math.floor(z); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const [a, b, r] of taken.get((cx + i) + ',' + (cz + j)) || []) if (Math.hypot(x - a, z - b) < (r + s) * 0.86) return false;
    const k = cx + ',' + cz; if (!taken.has(k)) taken.set(k, []); taken.get(k).push([x, z, s]); return true;
  };
  [[-11, -221, 1.3], [-4, -225, 0.9], [6, -227, 1.2]].forEach(([x, z, r]) => room(x, z, r * 0.8));
  const lay = (n, spread, detail) => {
    const sets = Array.from({ length: 8 }, () => ({ mats: [], colors: [] })); let left = n, guard = n * 40;
    while (left > 0 && guard-- > 0) {
      const x = rr(-spread, spread), z = rr(-232, -206), y = terrain(x, z), shore = sstep(-215, -225, z + 3 * (noise(x * 0.12, 7.3) - 0.5) * 2);
      if (rnd() > 0.05 + 0.95 * shore * sstep(0.25, 0.55, noise(x * 0.16 + 40, z * 0.3)) || y < -0.9) continue;
      const s = 0.09 + 0.5 * Math.pow(rnd(), 2.2) * (0.5 + 0.5 * shore);
      if (Math.abs(x) < 1.6 && z > -214 || boatsAt.some(([bx, bz]) => Math.hypot(x - bx, z - bz) < 2.3 + s) || !room(x, z, s)) continue;
      const set = sets[left % 4 + (s > 0.26 ? 4 : 0)]; left--;
      q.setFromEuler(new THREE.Euler(rr(-0.3, 0.3), rr(0, 6.28), rr(-0.3, 0.3)));
      set.mats.push(m.compose(new THREE.Vector3(x, y + s * 0.18, z), q, new THREE.Vector3(s * rr(0.9, 1.35), s * rr(0.6, 0.85), s)).clone());
      set.colors.push(new THREE.Color(tones[Math.floor(rnd() * tones.length)]).multiplyScalar(rr(0.8, 1.25)));
    }
    sets.forEach((st, k) => instance(rockShape(detail + (k > 3 ? 2 : 0), k % 4 + 11, cut[k % 4]), ROCK.shore, st.mats, { colors: st.colors, cx: 40, cz: 60, lite: rockShape(k > 3 ? 1 : 0, k % 4 + 11, cut[k % 4]) }));
  };
  lay(SMALL ? 500 : 900, 24, 2); lay(SMALL ? 400 : 900, 110, 1);
  seed = keep; for (let i = 0; i < 260 * 6; i++) rnd();              // leave the random sequence where it was, so the plants stay put
  const reeds = [], reedColors = [];
  for (let i = 0; i < 500; i++) {
    let x = rr(-90, 90); if (Math.abs(x) < 3) x += Math.sign(x || 1) * 4; const z = rr(-201, -192);
    q.setFromEuler(new THREE.Euler(rr(-0.15, 0.15), 0, rr(-0.15, 0.15)));
    m.compose(new THREE.Vector3(x, terrain(x, z) - 0.1, z), q, new THREE.Vector3(1, rr(0.7, 1.3), 1)); reeds.push(m.clone()); reedColors.push(new THREE.Color().setHSL(0.13 + (i * 0.618 % 1) * 0.07, 0.14, 0.42 + (i * 0.377 % 1) * 0.14).multiplyScalar(1.75));
  }
  quietly(() => instance(cardGeometry(tuftCards(2, 2.1, 3.1, CELL.reed, 0.55)), foliage, reeds, { colors: reedColors }));
}
// ---------- Blender kit (garden/export/*.glb, embedded) ----------
const loader = new GLTFLoader();
const b64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0)).buffer;
const KIT_NAMES = ['goat', 'pot', 'cactus', 'banana', 'citrus', 'bougainvillea', 'palm',
  'prickly_pear', 'agave', 'broom', 'grass_tuft', 'hibiscus', 'plumbago', 'caper'];
const kitMats = {}; let kitReady = false;
const loadKit = () => Promise.all(KIT_NAMES.map((name) => new Promise((res, rej) => {
  const done = (g) => {
    g.scene.traverse((o) => {
      if (!o.material) return;
      const n = o.material.name;
      if (n === 'SG_tile') { o.material.side = THREE.DoubleSide; return; }
      if (!kitMats[n]) {                              // the models share one material per colour
        kitMats[n] = o.material; o.material.side = THREE.DoubleSide;
        if (n === 'SG_white') photoSurface(o.material, 'plaster', 3, true); else if (n === 'SG_lava') photoSurface(o.material, 'lava', 1.4);
      }
      o.material = kitMats[n];
    });
    res([name, g.scene]);
  };
  if (window.__KIT__) loader.parse(b64(window.__KIT__[name]), '', done, rej);
  else loader.load('assets/garden/' + name + '.glb', done, undefined, rej);
}))).then(Object.fromEntries);
function populate(kit) {
  dressKit(kit);
  const put = (name, x, z, o = {}) => {
    const g = kit[name].clone();  g.position.set(x, (o.y ?? terrain(x, z)) + (o.dy || 0), z);
    g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); g.scale.setScalar(o.s || 1); scene.add(g); return g;
  };
  const H = Math.PI / 2, spin = () => rr(0, 6.28);
  put('goat', pathX(-54) + 6, -54, { ry: 2.2 });
  put('goat', pathX(-70) - 9, -70, { ry: -1.1, s: 0.85 });
  put('bougainvillea', -4.0, -110, { dy: -0.3 }); put('bougainvillea', 4.0, -127, { ry: Math.PI, dy: -0.3 });
  put('pot', -2.6, -103); put('pot', 2.7, -134, { ry: 2 });
  // garden
  put('bougainvillea', -9.2, -151.6, { y: 12, ry: H });
  put('palm', -3.8, -182.6, { ry: 1 }); put('palm', 11, -158, { s: 0.78, ry: 3 }); put('palm', -12, -184, { s: 0.7, ry: 5 });
  put('cactus', 5.5, -176); put('cactus', 7, -178.5, { s: 0.8, ry: 2 });
  annexCactus = put('cactus', -10.5, -156, { ry: 4 }); annexCactus.visible = !annexOpen();   // stands where the gallery annex goes
  put('banana', 3.6, -185); put('banana', -4, -187, { ry: 2, s: 1.15 }); put('banana', 9, -168.5, { ry: 4 });
  put('citrus', -9, -171); put('citrus', 9.5, -183, { ry: 2 }); put('citrus', -12.6, -172.4, { ry: 4, s: 0.9 }); put('citrus', 8, -150.5, { ry: 1 });
  [[2.4, -163.6], [-2.4, -163.6], [2.4, -173.6], [-2.4, -173.6], [-2, -150], [2.6, -189]].forEach(([x, z]) => put('pot', x, z, { ry: spin() }));
  // flower beds on the lower terrace
  put('bougainvillea', -14.3, -176.6, { y: 8, ry: 0 });
  put('plumbago', -13.9, -180.4, { y: 8, s: 1.25 }); put('plumbago', -13.9, -187.2, { y: 8, s: 1.1, ry: 2 });
  put('hibiscus', -9.6, -180.2, { y: 8 }); put('hibiscus', -10.8, -181.6, { y: 8, s: 0.85, ry: 2 }); put('hibiscus', -8.5, -181.7, { y: 8, s: 0.9, ry: 4 });
  blockStones(Array.from({ length: 15 }, (_, k) => { const a = k / 15 * 6.283; return { x: -9.6 + Math.cos(a) * 2.6, y: 8, z: -181 + Math.sin(a) * 2.3, s: rr(0.27, 0.38), ry: spin() }; }), -0.05, { flat: true });
  put('caper', -8.2, -189.85, { y: 9.0, ry: Math.PI }); put('caper', -6.3, -189.9, { y: 9.0, ry: Math.PI + 0.5, s: 0.9 }); put('caper', -4.6, -189.85, { y: 9.0, ry: Math.PI - 0.4, s: 0.8 });
  put('pot', -7.3, -172.2, { y: 8 }); put('pot', -6.3, -173.1, { y: 8, ry: 2, s: 0.85 }); put('pot', -8.1, -173.5, { y: 8, ry: 4, s: 1.1 });
  // the Lab's bucket, parked by the path
  {
    const g = new THREE.Group(); g.position.set(-2.4, 8, -185.2); g.rotation.y = 0.6;
    box(1.5, 0.08, 1.5, M.dark, 0, 0.04, 0, g);
    const cage = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.5, 1.2, 1.5)), new THREE.LineBasicMaterial({ color: 0xeceae4 })); cage.position.y = 0.68; g.add(cage);
    const part = mat(0xff5a2b);
    box(0.5, 0.5, 0.5, part, -0.3, 0.33, 0.2, g).rotation.y = 0.3; box(0.42, 0.42, 0.42, mat(0x2a2b2d), 0.3, 0.29, -0.25, g).rotation.y = 0.8; box(0.34, 0.34, 0.34, part, 0.1, 0.72, 0.05, g).rotation.set(0.4, 0.5, 0.2);
    scene.add(g);
  }
  const mtx = new THREE.Matrix4(), qq = new THREE.Quaternion(), yAxis = new THREE.Vector3(0, 1, 0);
  // shore
  [[-11, -221, 1.3], [11, -212, 1.1], [-4, -225, 0.9], [20, -217, 1.6], [-22, -219, 1.8], [6, -227, 1.2]].forEach(([x, z, s], i) => {                                   // the big ones the waves could not shift
    instance(rockShape(SMALL ? 8 : 12, 31 + i, { p: 14, faces: 9, rough: 0.08, chip: 0.08 }), ROCK.shore, [mtx.compose(new THREE.Vector3(x, terrain(x, z) + 0.16 * s, z), qq.setFromEuler(new THREE.Euler(0.1 * (i % 3 - 1), spin(), 0.08)), new THREE.Vector3(s, s * 0.62, s * 0.8)).clone()], { colors: [HILL[[1, 3, 4, 1, 0, 4][i]].clone()], lite: rockShape(5, 31 + i, { p: 14, faces: 9, rough: 0.08, chip: 0.08 }) });
  });
  // ---- filler: instanced plants and rocks ----
  makeScrub();
  const scatter = (name, list, dy = 0, far = Infinity) => {
    const src = kit[name]; src.updateMatrixWorld(true);
    src.traverse((o) => {
      if (!o.isMesh) return;
      instance(o.geometry, o.material, list.map((p) => mtx.compose(new THREE.Vector3(p.x, p.y + dy * p.s, p.z), qq.setFromAxisAngle(yAxis, p.ry), new THREE.Vector3(p.s, p.s, p.s)).clone().multiply(o.matrixWorld)), { far, lite: o.userData.lite || src.userData.lite, ...(o.userData.lite ? { cx: 36, cz: 36 } : list.length < 500 && !src.userData.lite ? { cx: 180, cz: 90 } : {}) });
    });
  };
  const wild = (gap, clr = 16) => (x, z) => offPath(x, z) > gap && !inLane(x, z) && clear(x, z) && sight(x, z) > clr;
  const edge = (n, z0, z1, d0, d1, s0, s1) => Array.from({ length: n }, (_, i) => { const z = rr(z0, z1), x = pathX(z) + (hash(i, n) < 0.5 ? -1 : 1) * rr(d0, d1); return { x, y: terrain(x, z), z, ry: rr(0, 6.28), s: rr(s0, s1) }; });
  scatter('grass_tuft', [
    ...sites(2300, (x, z) => wild(1.7, 0)(x, z) && coneDist(x, z) > 66, -150, 150, -204, 60, 0.8, 1.9),
    ...edge(320, -97, 4, 1.7, 5, 0.7, 1.5),
    ...sites(90, (x, z) => Math.abs(x) > 3.6 && !(x < -3 && z > -162) && !(x > 3 && z > -160 && z < -152), -14.3, 14.3, -189, -150, 0.5, 1.0),
  ], 0, 130);
  scatter('broom', sites(340, (x, z) => wild(4)(x, z) && coneDist(x, z) > 72, -150, 140, -100, 50, 0.8, 1.8));
  scatter('prickly_pear', [
    ...sites(150, wild(5), -130, 130, -202, -15, 0.8, 1.6),
    ...[-149.4, -159, -168, -176].flatMap(   // the first sits just off the terrace, clear of the gallery annex
     (z, i) => [{ x: (i % 2 ? 13.6 : -13.6), y: terrain(13.6, z), z, ry: i, s: 1.1 }]),
  ]);
  scatter('agave', [
    ...sites(190, wild(3.2), -140, 130, -202, 20, 0.7, 1.7),
    ...edge(40, -95, -5, 2.4, 4.5, 0.6, 1.1),
    ...[[-13.5, -188], [13.5, -188], [13.3, -151], [-3.4, -189], [3.6, -189.2], [12.5, -173]].map(([x, z], i) => ({ x, y: terrain(x, z), z, ry: i, s: 1.2 })),
  ]);
  blockStones([...sites(170, (x, z) => wild(2.6)(x, z), -160, 130, -100, 75, 0.3, 1.7), ...edge(50, -96, 0, 2, 3.6, 0.15, 0.4)], -0.1);
  blockStones(sites(170, (x, z) => wild(2.6)(x, z) && coneDist(x, z) < 130, -160, 60, -60, 90, 0.4, 2.2));
  quietly(() => {                                                   // cinders: broken bits strewn over the ash, thick near the top of the path
    const L = []; for (let i = 0; i < (SMALL ? 500 : 900); i++) { const z = 6 - 100 * Math.pow(rnd(), 1.5), side = rnd() < 0.5 ? -1 : 1, x = pathX(z) + side * (0.5 + 11 * Math.pow(rnd(), 1.6)), s = 0.025 + 0.2 * Math.pow(rnd(), 4) + (Math.abs(x - pathX(z)) > 1.5 ? 0.05 * rnd() : 0); L.push({ x, y: terrain(x, z), z, ry: rr(0, 6.28), s }); }
    blockStones(L, 0.05);
    const F = []; for (let i = 0; i < (SMALL ? 350 : 800); i++) { const z = rr(-22, 70), x = pathX(z) - 3 - 62 * Math.pow(rnd(), 1.3) + (rnd() < 0.3 ? rr(6, 40) : 0), s = 0.06 + 0.42 * Math.pow(rnd(), 3.5); if (offPath(x, z) > 2 && coneDist(x, z) < 116) F.push({ x, y: terrain(x, z), z, ry: rr(0, 6.28), s }); }     // and blocks thrown out by the vents
    blockStones(F, 0.03);
  });
  const town = (x, z) => Math.abs(x) > 18 && clear(x, z);
  scatter('citrus', sites(55, town, -115, 115, -196, -90, 0.8, 1.2, 4));
  scatter('palm', sites(26, town, -115, 115, -196, -90, 0.55, 1.05, 4));
  scatter('bougainvillea', blocks.slice(0, 80).filter((_, i) => i % 4 === 0).map(([bx, bz, r]) => ({ x: bx + r * 0.75, y: terrain(bx + r * 0.75, bz) - 0.3, z: bz, ry: rr(0, 6.28), s: rr(0.9, 1.2) })));
  scatter('pot', sites(40, (x, z) => town(x, z) && !blocks.every(([bx, bz, r]) => (x - bx) ** 2 + (z - bz) ** 2 > (r + 3) ** 2), -115, 115, -196, -90, 0.9, 1.3, 4));
}
loadKit().then(async (kit) => {
  const before = new Set(scene.children); populate(kit);
  const added = scene.children.filter((o) => !before.has(o)), layer = (n) => added.forEach((g) => g.traverse((o) => o.layers.set(n)));
  layer(LATER); await compileAll(); layer(0);
  kitReady = true; bakeShade(); warmUp(); window.__kit = true; }).catch((e) => console.error('kit failed', e));

// ---------- sky keyframes ----------
const K = [   // lit, shade, cloud: the clouds' bright side, dark side and strength. isle, haze: light on the far islands, and how much air is in front of them
  { t: 0.00, top: 0x010207, mid: 0x030511, hor: 0x080a1a, glow: 0x000000, lit: 0x20263a, shade: 0x0a0d18, cloud: 0, isle: 0x10131c, haze: 0.3, fog: 0x0b0c1e, sun: 0x6070c0, si: 0.12, hi: 0.35, hs: 0x5a66a8, hg: 0x1a1412, sea: 0x0d1626 },
  { t: 0.10, top: 0x03050f, mid: 0x0b0d22, hor: 0x24182c, glow: 0x2a1008, lit: 0x4a3a4a, shade: 0x141424, cloud: 0.12, isle: 0x151722, haze: 0.3, fog: 0x15122a, sun: 0x7078c0, si: 0.15, hi: 0.4, hs: 0x5a66a8, hg: 0x1a1412, sea: 0x101a2c },
  { t: 0.27, top: 0x4a6590, mid: 0xc9a98c, hor: 0xee8a4e, glow: 0xff9440, lit: 0xffd2a0, shade: 0x8a7078, cloud: 0.9, isle: 0x8a7a86, haze: 0.42, fog: 0xd08a66, sun: 0xffb070, si: 1.3, hi: 0.9, hs: 0xa8b4e0, hg: 0x6a4a3a, sea: 0x4c4a5c },
  { t: 0.46, top: 0x3f74b4, mid: 0x86aed2, hor: 0xc6d8e4, glow: 0x3a3020, lit: 0xffffff, shade: 0x9fb0c4, cloud: 0.95, isle: 0xf4eee4, haze: 0.4, fog: 0xd6dde2, sun: 0xfff4e4, si: 1.5, hi: 1.9, hs: 0xe8eef4, hg: 0xa8a297, sea: 0x2c587a },
  { t: 1.00, top: 0x2f69b0, mid: 0x7aa8d2, hor: 0xc2d8e8, glow: 0x201c14, lit: 0xffffff, shade: 0x9fb2c8, cloud: 0.95, isle: 0xffffff, haze: 0.34, fog: 0xd3dde4, sun: 0xffffff, si: 1.5, hi: 2.0, hs: 0xeaf0f6, hg: 0xa8a297, sea: 0x285578 },
];
const cA = new THREE.Color(), cB = new THREE.Color();
const mix = (a, b, f, out) => out.copy(cA.setHex(a)).lerp(cB.setHex(b), f);
function applySky(t) {
  let i = 0; while (i < K.length - 2 && t > K[i + 1].t) i++;
  const a = K[i], b = K[i + 1], f = sstep(a.t, b.t, t);
  ['top', 'mid', 'hor', 'glow', 'lit', 'shade'].forEach((k) => mix(a[k], b[k], f, skyU[k].value)); skyU.uCloud.value = lerp(a.cloud, b.cloud, f); skyU.uTime.value = seaU.uTime.value;
  mix(a.isle, b.isle, f, isleU.uLight.value); isleU.uHaze.value = lerp(a.haze, b.haze, f);
  mix(a.fog, b.fog, f, scene.fog.color);
  mix(a.sun, b.sun, f, sun.color); sun.intensity = lerp(a.si, b.si, f);
  mix(a.hs, b.hs, f, hemi.color); mix(a.hg, b.hg, f, hemi.groundColor); hemi.intensity = lerp(a.hi, b.hi, f);
  mix(a.sea, b.sea, f, sea.material.color);
  isles.position.copy(camera.position).multiplyScalar(1 - ISLE_K);
  const night = 1 - sstep(0.08, 0.3, t);
  stars.material.opacity = night;
  skyStars.material.opacity = night; skyLineMat.opacity = 0.6 * night * night; moonU.uOpacity.value = 0.35 + 0.65 * night;
  skyLabels.forEach((l) => { l.material.opacity = 0.8 * night * night; }); l2Mark.material.opacity = 0.85 * night * night;
  M2.lamp.emissiveIntensity = 1.7 * night; pergolaShade.material.opacity = 0.45 * sstep(0.2, 0.45, t);
  lava.intensity = (2.2 * night + 0.1) * (0.4 + 3.2 * heat);
  sparkMat.uniforms.uOpacity.value = 0.6 + 0.4 * night; craterGlow.material.opacity = 0.35 + 0.65 * night; craterWash.material.opacity = 0.75 * night; lavaU.uGlow.value = 0.3 + 0.7 * night; smokeGlow = 0.25 + 0.75 * night;
  smokeCol.setHex(0x1d1518).lerp(cA.setHex(0x8d8883), sstep(0.15, 0.45, t));
  const el = lerp(-0.03, 0.42, sstep(0.12, 0.6, t)), az = -0.25;
  const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
  skyU.uSunDir.value.copy(dir); sunDisc.position.copy(camera.position).addScaledVector(dir, 1000);
  sunDisc.material.opacity = sstep(0.1, 0.24, t) * (1 - 0.75 * sstep(0.36, 0.52, t));
  sun.position.copy(camera.position).addScaledVector(dir, 100); sun.target.position.copy(camera.position);
}

// ---------- camera path ----------
const Z1 = -210;
const camPos = new THREE.Vector3(), ahead = new THREE.Vector3();
const qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), qPath = new THREE.Quaternion();
const craterLook = new THREE.Vector3(PEAK.x, terrain(PEAK.x, PEAK.z) + 6, PEAK.z);
// Each content section names the spot on the path (data-z) the camera should reach when its card is centred.
let knots = [[0, 0], [1, Z1]], P = 0;
function layout() {
  const max = document.documentElement.scrollHeight - window.innerHeight; knots = [[0, 0]];
  if (max > 0) document.querySelectorAll('main section[data-z]').forEach((sec) => {
    const el = sec.querySelector('.card') || sec, r = el.getBoundingClientRect();
    const c = clamp((r.top + window.scrollY + r.height / 2 - window.innerHeight / 2) / max, 0, 1), z = +sec.dataset.z, last = knots[knots.length - 1];
    if (c > last[0] + 0.01 && z < last[1]) knots.push([c, z]);
  });
  const last = knots[knots.length - 1];
  if (last[0] < 0.995) knots.push([1, Z1]); else { last[0] = 1; last[1] = Z1; }
}
function zOf(t) {
  for (let i = 0; i < knots.length - 1; i++) if (t <= knots[i + 1][0]) return lerp(knots[i][1], knots[i + 1][1], (t - knots[i][0]) / Math.max(1e-6, knots[i + 1][0] - knots[i][0]));
  return Z1;
}
function pose(t) {
  const z = zOf(t), x = pathX(z); P = z / Z1;                  // P: progress along the path itself, drives sky and altitude
  camPos.set(x, terrain(x, z) + 1.7, z);
  const za = z - 14, xa = pathX(za);
  ahead.set(xa, Math.max(terrain(xa, za), 0) + 1.5, za);
  camera.position.copy(camPos);
  camera.lookAt(craterLook); qA.copy(camera.quaternion);
  camera.lookAt(ahead); qB.copy(camera.quaternion);
  qPath.slerpQuaternions(qA, qB, sstep(0.015, 0.17, P));
}

// ---------- the real sky: constellations, the moon and Sun-Earth L2, for the visitor's place and the current time ----------
// each star is [right ascension in hours, declination in degrees] (J2000); lines join star indices
const CONSTELLATIONS = [
  ['Orion', [[5.919, 7.41], [5.418, 6.35], [5.679, -1.94], [5.604, -1.2], [5.533, -0.3], [5.796, -9.67], [5.242, -8.2], [5.585, 9.93]],
    [[7, 0], [7, 1], [0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]]],
  ['Big Dipper', [[11.062, 61.75], [11.031, 56.38], [11.897, 53.69], [12.257, 57.03], [12.9, 55.96], [13.399, 54.93], [13.792, 49.31]],
    [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]]],
  ['Little Dipper', [[2.53, 89.26], [17.537, 86.59], [16.766, 82.04], [15.734, 77.79], [16.292, 75.76], [14.845, 74.16], [15.345, 71.83]],
    [[0, 1], [1, 2], [2, 3], [3, 5], [5, 6], [6, 4], [4, 3]]],
  ['Cassiopeia', [[0.153, 59.15], [0.675, 56.54], [0.945, 60.72], [1.43, 60.24], [1.906, 63.67]], [[0, 1], [1, 2], [2, 3], [3, 4]]],
  ['Cepheus', [[21.31, 62.59], [21.478, 70.56], [23.656, 77.63], [22.828, 66.2], [22.181, 58.2]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [1, 3]]],
  ['Taurus', [[4.599, 16.51], [5.438, 28.61], [5.627, 21.14], [4.478, 15.87], [4.33, 15.63], [4.382, 17.54], [4.477, 19.18], [3.791, 24.11]],
    [[4, 5], [5, 6], [6, 1], [4, 3], [3, 0], [0, 2]]],
  ['Gemini', [[7.577, 31.89], [7.755, 28.03], [6.629, 16.4], [6.732, 25.13], [6.383, 22.51], [7.335, 21.98]], [[0, 1], [0, 3], [3, 4], [1, 5], [5, 2]]],
  ['Canis Major', [[6.752, -16.72], [6.378, -17.96], [6.977, -28.97], [7.14, -26.39], [7.401, -29.3]], [[1, 0], [0, 3], [3, 2], [3, 4]]],
  ['Canis Minor', [[7.655, 5.22], [7.453, 8.29]], [[0, 1]]],
  ['Auriga', [[5.278, 46], [5.992, 44.95], [5.995, 37.21], [5.438, 28.61], [4.95, 33.17]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]],
  ['Perseus', [[3.405, 49.86], [3.136, 40.96], [3.715, 47.79], [3.08, 53.51], [3.964, 40.01], [3.902, 31.88]], [[3, 0], [0, 2], [2, 4], [4, 5], [0, 1]]],
  ['Leo', [[10.14, 11.97], [10.122, 16.76], [10.333, 19.84], [10.278, 23.42], [9.879, 26.01], [9.764, 23.77], [11.235, 20.52], [11.237, 15.43], [11.818, 14.57]],
    [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 8], [8, 7], [7, 0], [6, 7]]],
  ['Boötes', [[14.261, 19.18], [14.75, 27.07], [15.258, 33.31], [15.032, 40.39], [14.535, 38.31], [14.53, 30.37]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]],
  ['Virgo', [[13.42, -11.16], [12.694, -1.45], [13.036, 10.96], [12.927, 3.4], [11.845, 1.76]], [[0, 1], [1, 3], [3, 2], [1, 4]]],
  ['Corona Borealis', [[15.549, 31.36], [15.464, 29.11], [15.578, 26.71], [15.712, 26.3], [15.826, 26.07], [15.96, 26.88]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]],
  ['Hercules', [[17.251, 36.81], [16.715, 38.92], [16.688, 31.6], [17.005, 30.93], [16.504, 21.49]], [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4]]],
  ['Lyra', [[18.616, 38.78], [18.739, 39.67], [18.746, 37.61], [18.835, 33.36], [18.982, 32.69], [18.908, 36.9]], [[0, 1], [0, 2], [2, 3], [3, 4], [4, 5], [5, 2]]],
  ['Cygnus', [[20.69, 45.28], [20.37, 40.26], [19.512, 27.96], [20.77, 33.97], [19.75, 45.13]], [[0, 1], [1, 2], [4, 1], [1, 3]]],
  ['Aquila', [[19.846, 8.87], [19.771, 10.61], [19.922, 6.41], [19.425, 3.11], [19.09, 13.86], [20.188, -0.82], [19.104, -4.88]],
    [[4, 1], [1, 0], [0, 2], [2, 5], [0, 3], [3, 6]]],
  ['Scorpius', [[16.091, -19.81], [16.006, -22.62], [15.981, -26.11], [16.353, -25.59], [16.49, -26.43], [16.598, -28.22], [16.836, -34.29], [16.864, -38.05],
    [16.91, -42.36], [17.203, -43.24], [17.622, -43], [17.793, -40.13], [17.708, -39.03], [17.56, -37.1], [17.512, -37.3]],
    [[0, 1], [2, 1], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]],
  ['Sagittarius', [[18.097, -30.42], [18.35, -29.83], [18.403, -34.38], [18.466, -25.42], [18.761, -26.99], [18.921, -26.3], [19.116, -27.67], [19.044, -29.88]],
    [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 1], [4, 5], [5, 6], [6, 7], [7, 4], [7, 2]]],
  ['Pegasus', [[23.079, 15.21], [23.063, 28.08], [0.22, 15.18], [0.14, 29.09], [22.691, 10.83], [21.736, 9.88]], [[0, 1], [1, 3], [3, 2], [2, 0], [0, 4], [4, 5]]],
  ['Andromeda', [[0.14, 29.09], [0.656, 30.86], [1.162, 35.62], [2.065, 42.33]], [[0, 1], [1, 2], [2, 3]]],
  ['Crux', [[12.443, -63.1], [12.795, -59.69], [12.519, -57.11], [12.252, -58.75]], [[0, 2], [1, 3]]],
  ['Centaurus', [[14.661, -60.83], [14.064, -60.37]], [[0, 1]]],
];
const LONE_STARS = [[6.399, -52.7], [1.629, -57.24], [22.961, -29.62]];   // Canopus, Achernar, Fomalhaut

const RAD = Math.PI / 180, OBL = 23.4397 * RAD;
// scene compass: the walk runs down from the crater towards the village, north-east as on Stromboli, so -z is NE and +x is SE
const NORTH = new THREE.Vector3(-1, 0, -1).normalize(), EAST = new THREE.Vector3(1, 0, -1).normalize();
const here = { lat: 38.79, lon: 15.21 };                          // the sky over Stromboli until the visitor's location arrives
function skyDir(ra, dec, lst, out) {                               // equatorial (radians) to a unit vector in the scene
  const H = lst - ra, sd = Math.sin(dec), cd = Math.cos(dec), sl = Math.sin(here.lat * RAD), cl = Math.cos(here.lat * RAD);
  return out.copy(NORTH).multiplyScalar(sd * cl - cd * Math.cos(H) * sl).addScaledVector(EAST, -cd * Math.sin(H)).setY(sd * sl + cd * Math.cos(H) * cl);
}
const eclToEq = (l, b) => [Math.atan2(Math.sin(l) * Math.cos(OBL) - Math.tan(b) * Math.sin(OBL), Math.cos(l)), Math.asin(Math.sin(b) * Math.cos(OBL) + Math.cos(b) * Math.sin(OBL) * Math.sin(l))];
function sunRaDec(d) {                                             // low-precision solar and lunar positions, good to a fraction of a degree
  const M = RAD * (357.5291 + 0.98560028 * d), C = RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  return eclToEq(M + C + RAD * 102.9372 + Math.PI, 0);
}
function moonRaDec(d) {
  const L = RAD * (218.316 + 13.176396 * d), M = RAD * (134.963 + 13.064993 * d), F = RAD * (93.272 + 13.22935 * d);
  return eclToEq(L + RAD * 6.289 * Math.sin(M), RAD * 5.128 * Math.sin(F));
}

const realSky = new THREE.Group(), UP_SKY = new THREE.Vector3(0, 1, 0); scene.add(realSky);
const SKY_R = 1050, MAX_STARS = 200;
function textSprite(text, height, color) {                         // a small label, drawn once to a canvas
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), font = '500 44px "JetBrains Mono", ui-monospace, monospace';
  g.font = font; const w = Math.ceil(g.measureText(text).width + text.length * 8) + 16; cv.width = w; cv.height = 64;
  g.font = font; g.letterSpacing = '8px'; g.fillStyle = color; g.textBaseline = 'middle'; g.fillText(text, 8, 34);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }));
  sp.scale.set(height * w / 64, height, 1); sp.renderOrder = -1; return sp;
}
const skyStars = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xfff6e8, size: 2.8, sizeAttenuation: false, transparent: true, fog: false, depthWrite: false }));
skyStars.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX_STARS * 3), 3));
const skyLineMat = new LineMaterial({ color: 0xc4d6ff, linewidth: 1.6, transparent: true, opacity: 0.6, depthWrite: false });
skyLineMat.fog = false;
let skyLines = new LineSegments2(new LineSegmentsGeometry(), skyLineMat);
const skyLabels = CONSTELLATIONS.map(([name]) => { const sp = textSprite(name.toUpperCase(), 19, '#c2d1f2'); realSky.add(sp); return sp; });
const l2Mark = textSprite('◇ L2 · JWST · ROMAN', 19, '#ffd9a8'); l2Mark.center.set(0.06, 0.5); realSky.add(l2Mark);
[skyStars, skyLines].forEach((o) => { o.renderOrder = -1; o.frustumCulled = false; realSky.add(o); });

// the moon: a lit sphere drawn on a camera-facing quad, with its phase from the real sun direction and a few maria
const moonU = { uSun: { value: new THREE.Vector3() }, uOpacity: { value: 1 } };
const moon = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
  uniforms: moonU, transparent: true, depthWrite: false, fog: false,
  vertexShader: 'varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `varying vec2 vP; uniform vec3 uSun; uniform float uOpacity;
    float mare(vec2 c, float r){ return 1.0 - smoothstep(r * 0.55, r, length(vP * 1.6 - c)); }
    void main(){
      float r2 = dot(vP * 1.6, vP * 1.6);
      if (r2 > 1.0) { float lit = 0.5 + 0.5 * dot(normalize(vec3(vP, 0.0)), uSun); float h = exp(-(sqrt(r2) - 1.0) * 7.0) * 0.18 * lit; gl_FragColor = vec4(vec3(1.0, 0.95, 0.85), h * uOpacity); return; }
      vec3 n = vec3(vP * 1.6, sqrt(1.0 - r2));
      float lit = smoothstep(-0.04, 0.08, dot(n, uSun));
      float m = max(max(max(mare(vec2(-0.25, 0.35), 0.3), mare(vec2(0.18, 0.36), 0.18)), max(mare(vec2(0.32, 0.12), 0.22), mare(vec2(0.66, 0.3), 0.11))),
                    max(max(mare(vec2(-0.55, 0.02), 0.36), mare(vec2(-0.15, -0.36), 0.18)), mare(vec2(0.5, -0.12), 0.15)));
      vec3 day = vec3(1.0, 0.97, 0.9) * (1.0 - 0.28 * m) * (0.82 + 0.18 * n.z);
      gl_FragColor = vec4(mix(vec3(0.07, 0.08, 0.11), day, lit), uOpacity);
    }`,
}));
moon.scale.setScalar(SKY_R * 1.7 * RAD * 1.6);                    // about three times its true 0.52 deg, so it reads on a small screen
moon.renderOrder = -1; moon.frustumCulled = false; realSky.add(moon);
const sunWorld = new THREE.Vector3(), qInv = new THREE.Quaternion();

let skyAt = -1e9;
function placeSky(ms = Date.now()) {                                              // recomputed on load, when the location arrives, and every minute
  skyAt = time;
  const d = ms / 86400000 - 10957.5, lst = RAD * (280.16 + 360.9856235 * d + here.lon);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), pos = skyStars.geometry.attributes.position.array, seg = [];
  let n = 0;
  const put = (v) => { if (v.y > -0.01 && n < MAX_STARS) { c.copy(v).multiplyScalar(SKY_R).toArray(pos, n * 3); n++; } };
  CONSTELLATIONS.forEach(([, st, lines], k) => {
    const dirs = st.map(([h, dec]) => skyDir(h * 15 * RAD, dec * RAD, lst, new THREE.Vector3()));
    dirs.forEach(put);
    lines.forEach(([i, j]) => {
      const p = dirs[i], q = dirs[j]; if (p.y < 0.01 || q.y < 0.01) return;
      const len = p.angleTo(q), g = Math.min(0.9 * RAD, len * 0.3) / len;                                 // stop just short of each star
      a.lerpVectors(p, q, g).normalize().multiplyScalar(SKY_R); b.lerpVectors(p, q, 1 - g).normalize().multiplyScalar(SKY_R);
      seg.push(a.x, a.y, a.z, b.x, b.y, b.z);
    });
    c.set(0, 0, 0); dirs.forEach((v) => c.add(v)); c.normalize();
    const lab = skyLabels[k]; lab.visible = c.y > 0.04; lab.position.copy(c).multiplyScalar(SKY_R).addScaledVector(UP_SKY, -22);
  });
  LONE_STARS.forEach(([h, dec]) => put(skyDir(h * 15 * RAD, dec * RAD, lst, a)));
  skyStars.geometry.setDrawRange(0, n); skyStars.geometry.attributes.position.needsUpdate = true;
  const geo = new LineSegmentsGeometry(); if (seg.length) geo.setPositions(seg);
  skyLines.geometry.dispose(); skyLines.geometry = geo; skyLines.visible = seg.length > 0;
  const [sra, sdec] = sunRaDec(d), [mra, mdec] = moonRaDec(d);
  skyDir(sra, sdec, lst, sunWorld);
  skyDir(mra, mdec, lst, a); moon.visible = a.y > -0.01; moon.position.copy(a).multiplyScalar(SKY_R * 0.98);
  b.copy(sunWorld).negate(); l2Mark.visible = b.y > 0.02; l2Mark.position.copy(b).multiplyScalar(SKY_R);   // L2 sits straight away from the sun
}
function orientMoon() {                                            // keep the moon facing the camera, lit from the real sun
  if (!moon.visible) return;
  moon.lookAt(camera.position); moonU.uSun.value.copy(sunWorld).applyQuaternion(qInv.copy(moon.quaternion).invert());
}
// where the visitor is, roughly, from their IP address; kept for the session, and the sky stays over Stromboli if it fails
try { const s = JSON.parse(sessionStorage.getItem('garden-sky-here')); if (s && isFinite(s.lat) && isFinite(s.lon)) Object.assign(here, s); else throw 0; }
catch (_) {
  fetch('https://get.geojs.io/v1/ip/geo.json').then((r) => r.json()).then((g) => {
    const lat = parseFloat(g.latitude), lon = parseFloat(g.longitude); if (!isFinite(lat) || !isFinite(lon)) return;
    here.lat = lat; here.lon = lon; try { sessionStorage.setItem('garden-sky-here', JSON.stringify(here)); } catch (_) {}
    placeSky();
  }).catch(() => {});
}
window.__sky = { here, place: (lat, lon, ms) => { here.lat = lat; here.lon = lon; placeSky(ms); } };   // for checking other places and times

// ---------- scroll, drag to look ----------
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const alt = document.getElementById('alt'), mark = document.getElementById('mark');
let target = 0, cur = 0;
const readScroll = () => { const max = document.documentElement.scrollHeight - window.innerHeight; target = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0; };
window.addEventListener('scroll', () => { readScroll(); if (detour.on && Math.abs(window.scrollY - detour.scrollY) > 60) endDetour(); }, { passive: true });
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); sparkMat.uniforms.uH.value = renderer.domElement.height / 2; skyLineMat.resolution.set(w, h); camera.aspect = w / h; camera.fov = w < h ? 72 : 58; camera.updateProjectionMatrix();
  layout(); readScroll();
}
window.addEventListener('resize', resize); window.addEventListener('load', resize);
if (window.ResizeObserver) new ResizeObserver(() => { layout(); readScroll(); }).observe(document.querySelector('main'));

// drag sideways (or use the arrow keys) to look around; the view drifts back to the path afterwards.
// At the top of the walk the view turns all the way round and stays where it is left, with a little more room to look up at the sky.
const lookAt = { yaw: 0, pitch: 0, yawT: 0, pitchT: 0, drag: null, hold: 0 };
const YAW_MAX = 1.15, PITCH_MAX = 0.32, TOP_PITCH_MAX = 0.75, TOP = 0.012;
const atTop = () => cur < TOP && target < TOP && !detour.on;
const yawLimit = (y) => (atTop() ? y : clamp(y, -YAW_MAX, YAW_MAX));
const pitchLimit = (p) => { const m = atTop() ? TOP_PITCH_MAX : PITCH_MAX; return clamp(p, -PITCH_MAX, m); };
canvas.addEventListener('pointerdown', (e) => {
  if (e.button) return;
  lookAt.drag = { x: e.clientX, y: e.clientY, yaw: yawLimit(lookAt.yawT), pitch: pitchLimit(lookAt.pitchT) };
  try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
  document.documentElement.classList.add('is-looking');
});
canvas.addEventListener('pointermove', (e) => {
  const d = lookAt.drag; if (!d) return;
  lookAt.yawT = yawLimit(d.yaw + (e.clientX - d.x) / window.innerWidth * (atTop() ? 4.2 : 2.4));
  lookAt.pitchT = pitchLimit(d.pitch + (e.clientY - d.y) / window.innerHeight * 0.9);
});
const endDrag = () => { if (lookAt.drag) { lookAt.drag = null; lookAt.hold = time + 1.6; document.documentElement.classList.remove('is-looking'); } };
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
window.addEventListener('keydown', (e) => {
  if (e.target.closest && e.target.closest('input, textarea, select')) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { lookAt.yawT = yawLimit(lookAt.yawT + (e.key === 'ArrowLeft' ? 0.25 : -0.25)); lookAt.hold = time + 2.5; e.preventDefault(); }
  if (e.key === 'Escape' && detour.on) endDetour();
});

// ---------- garden gallery: photos hung under the pergola, visited one by one on an optional detour ----------
// One panel per public album, never fewer than the pergola's eight. Past eight, an open-air annex west of the pergola
// fills up, reached through the gap at the pergola's south-west corner.
const GY = 12, EYE = GY + 1.55;
const PERGOLA_SPOTS = [                           // panel centre and the way it faces, in walking order
  { x: -8.5, z: -156.0, n: [1, 0] }, { x: -8.5, z: -153.2, n: [1, 0] }, { x: -6.4, z: -151.75, n: [0, -1] }, { x: -4.3, z: -152.9, n: [-1, 0] },
  { x: -4.3, z: -159.1, n: [-1, 0] }, { x: -5.3, z: -163.4, n: [0, 1] }, { x: -7.5, z: -163.4, n: [0, 1] }, { x: -8.5, z: -158.8, n: [1, 0] },
];
const ANNEX_SPOTS = [                             // walking order; `rank` is the order they open in as albums are added
  { x: -11.0, z: -163.4, n: [0, 1], rank: 8 }, { x: -13.3, z: -163.4, n: [0, 1], rank: 9 },
  { x: -14.5, z: -161.0, n: [1, 0], rank: 6 }, { x: -14.5, z: -158.4, n: [1, 0], rank: 3 }, { x: -14.5, z: -155.8, n: [1, 0], rank: 1 }, { x: -14.5, z: -153.2, n: [1, 0], rank: 5 },
  { x: -12.6, z: -151.75, n: [0, -1], rank: 7 },
  { x: -8.64, z: -153.2, n: [-1, 0], rank: 2 }, { x: -8.64, z: -156.0, n: [-1, 0], rank: 0 }, { x: -8.64, z: -158.8, n: [-1, 0], rank: 4 },   // backs of the pergola's west panels
];
const MIN_PANELS = PERGOLA_SPOTS.length, MAX_PANELS = MIN_PANELS + ANNEX_SPOTS.length;
const DOOR = new THREE.Vector3(-2.6, EYE, -156);  // gap in the pergola's east side: the way in and out
const GATE = [new THREE.Vector3(-6.8, EYE, -161.6), new THREE.Vector3(-10.4, EYE, -161.6)];   // pergola side, annex side of the south-west gap
const texLoader = new THREE.TextureLoader(); texLoader.setCrossOrigin('anonymous');
const frameShade = (() => {                        // the soft shade a frame throws on the wall behind it
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), im = g.createImageData(64, 64);
  for (let j = 0; j < 64; j++) for (let i = 0; i < 64; i++) im.data[(j * 64 + i) * 4 + 3] = 150 * sstep(0, 9, Math.min(i, 63 - i)) * sstep(0, 9, Math.min(j, 63 - j));
  g.putImageData(im, 0, 0); return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), color: 0x000000, transparent: true, depthWrite: false });
})();
// a mitred wooden moulding round a picture w by h: a rounded outer edge falling to a thin inner lip
function frameGeo(w, h) {
  const P = [[0.062, 0], [0.062, 0.026], [0.05, 0.038], [0.034, 0.040], [0.022, 0.030], [0.008, 0.029], [0, 0.022], [0, 0.008]], o = new Wood(), C = (d) => [[-w / 2 - d, -h / 2 - d], [w / 2 + d, -h / 2 - d], [w / 2 + d, h / 2 + d], [-w / 2 - d, h / 2 + d]], N = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  for (let s = 0; s < 4; s++) for (let i = 0; i < P.length - 1; i++) {
    const [d0, z0] = P[i], [d1, z1] = P[i + 1], t = (s + 1) % 4, A = C(d0), B = C(d1), l = Math.hypot(d1 - d0, z1 - z0), n = [N[s][0] * (z1 - z0) / l, N[s][1] * (z1 - z0) / l, (d0 - d1) / l], k = o.pos.length / 3, tone = hue(i > 3 ? 0x86623e : 0x5a3d28, 0.88 + 0.24 * hash(s, w * 7));
    [[A[s], z0], [A[t], z0], [B[t], z1], [B[s], z1]].forEach(([q, z], c) => { o.pos.push(q[0], q[1], z); o.nor.push(...n); o.col.push(...tone); o.k.push(0.66); o.uv.push((c < 2 ? i : i + 1) * 0.16 + s, (s % 2 ? q[1] : q[0]) * 0.8); }); o.idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  return o.build();
}
const blankPhoto = () => { const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };   // so the shader needn't change when the photo arrives
function makeSlot(sp, room, stone) {              // a short whitewashed wall with a framed picture; `stone`: the mason to lay it with, else it gets its own meshes
  const g = new THREE.Group(), m = stone || new Mason(), ux = Math.abs(sp.n[1]), uz = Math.abs(sp.n[0]), L = room && sp.x > -9 ? 0.88 : 0.9;
  g.position.set(sp.x, GY, sp.z); g.rotation.y = Math.atan2(sp.n[0], sp.n[1]);
  m.run([sp.x - ux * L, sp.z - uz * L], [sp.x + ux * L, sp.z + uz * L], (x, z) => GY + 2.3 - 0.07 * Math.pow(((x - sp.x) * ux + (z - sp.z) * uz) / L, 2), () => GY - 0.2, 0.2, WHITE, { bare: 0.42, wob: 0.008, step: 0.3 });
  const wall = new THREE.Group(); if (!stone) { m.build(wall); scene.add(wall); }
  const frame = add(new THREE.BufferGeometry(), barkMat, 0, 1.5, 0.098, g), shade = add(new THREE.PlaneGeometry(1, 1), frameShade, 0.02, 1.45, 0.11, g);
  const pm = new THREE.MeshBasicMaterial({ color: 0x2a2b2d, map: blankPhoto() });
  const pic = add(new THREE.PlaneGeometry(1, 1), pm, 0, 1.5, 0.113, g);
  const fit = (w, h) => { const k = Math.min(1.56 / w, 1.2 / h); w *= k; h *= k; pic.scale.set(w, h, 1); shade.scale.set(w + 0.32, h + 0.32, 1); frame.geometry.dispose(); frame.geometry = frameGeo(w, h); };
  fit(3, 2); scene.add(g);
  return { sp, room, g, wall, pm, fit, data: null, want: null };
}
const pergolaWalls = new Mason(), pergolaSlots = PERGOLA_SPOTS.map((sp) => makeSlot(sp, 0, pergolaWalls)); pergolaWalls.build();
const annexSlots = ANNEX_SPOTS.map(() => null);   // built the first time they're needed
let slots = pergolaSlots.slice(), annexCactus = null;   // `slots`: the panels in use, in walking order
const annexOpen = () => slots.length > MIN_PANELS;
function arrangePanels(count) {
  const extra = clamp(count, MIN_PANELS, MAX_PANELS) - MIN_PANELS;
  slots = pergolaSlots.slice();
  ANNEX_SPOTS.forEach((sp, k) => {
    const on = sp.rank < extra;
    if (on && !annexSlots[k]) annexSlots[k] = makeSlot(sp, 1);
    if (annexSlots[k]) annexSlots[k].g.visible = annexSlots[k].wall.visible = on;
    if (on) slots.push(annexSlots[k]);
  });
  if (annexCactus) annexCactus.visible = !annexOpen();
  if (kitReady) bakeShade();                       // new panels stand on the ground too
  if (detour.i >= slots.length) detour.i = 0;
  if (detour.on) aimDetour(reduce);
}
function setPhoto(sl, p) {                        // keeps the current picture if this one fails to load (e.g. a cross-origin refusal)
  if (!sl || !p || !p.src) return;
  sl.want = p.src;
  texLoader.load(p.src, (t) => {
    if (sl.want !== p.src) { t.dispose(); return; }   // a newer photo was asked for while this one loaded
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; renderer.initTexture(t);
    if (sl.pm.map) sl.pm.map.dispose();
    sl.pm.map = t; sl.pm.color.set(0xffffff); sl.pm.needsUpdate = true; sl.fit(t.image.width, t.image.height); sl.data = p;
    if (detour.on && slots[detour.i] === sl) caption();
  }, undefined, () => {});
}
const setPhotos = (list) => {
  list = Array.isArray(list) ? list : [];
  arrangePanels(list.length);
  list.slice(0, slots.length).forEach((p, i) => setPhoto(slots[i], p));
};

const detour = { on: false, i: 0, b: 0, room: 0, scrollY: 0, pos: new THREE.Vector3(), quat: new THREE.Quaternion(), tPos: new THREE.Vector3(), tQuat: new THREE.Quaternion() };
const helper = new THREE.Object3D();
const ui = { panel: document.getElementById('detour'), n: document.getElementById('detour-n'), name: document.getElementById('detour-name'), album: document.getElementById('detour-album'),
  note: document.getElementById('detour-note'), link: document.getElementById('detour-link'), main: document.querySelector('main') };
function caption() {
  if (!ui.panel) return; const p = slots[detour.i].data || {};
  ui.n.textContent = (detour.i + 1) + ' / ' + slots.length; ui.name.textContent = p.title || 'Untitled'; ui.album.textContent = p.album || ''; ui.note.textContent = p.caption || '';
  if (ui.link) { ui.link.href = p.url || 'gallery.html'; if (p.url) { ui.link.target = '_blank'; ui.link.rel = 'noopener noreferrer'; } else { ui.link.removeAttribute('target'); } }
}
// Moves that pass through the south-west gap (between pergola and annex, or out of the annex) and the way back
// to the path are one continuous glide: eased along a smooth curve, so they never stop and restart at a waypoint.
const glide = { on: false, toPath: false, t: 0, u: 0, dur: 2, pts: [], curve: null, q0: new THREE.Quaternion(), q: new THREE.Quaternion(), tq: new THREE.Quaternion() };
const base = { pos: new THREE.Vector3(), quat: new THREE.Quaternion() };   // last camera pose before look offsets and shake
function startGlide(pts, toPath) {
  glide.pts = [base.pos.clone(), ...pts]; glide.curve = new THREE.CatmullRomCurve3(glide.pts, false, 'centripetal');
  glide.dur = clamp(1.2 + glide.curve.getLength() / 4, 2, 5.5); glide.t = 0; glide.u = 0;
  glide.q0.copy(base.quat); glide.q.copy(base.quat); glide.toPath = toPath; glide.on = true; detour.b = 1;
}
function stopGlide() {                            // carry on from wherever the glide had got to
  if (!glide.on) return; glide.on = false; detour.pos.copy(base.pos); detour.quat.copy(base.quat); detour.b = 1;
}
const gates = (from, to) => from === to ? [] : to ? [GATE[0].clone(), GATE[1].clone()] : [GATE[1].clone(), GATE[0].clone()];
function aimDetour(snap) {
  const sl = slots[detour.i], sp = sl.sp;
  helper.position.set(sp.x + sp.n[0] * 2.7, EYE, sp.z + sp.n[1] * 2.7); helper.up.set(0, 1, 0); helper.lookAt(sp.x, GY + 0.75, sp.z);   // aim low so the photo sits in the upper half, clear of the caption panel
  helper.rotateY(Math.PI);   // Object3D.lookAt points +Z at the target; cameras look down -Z
  detour.tPos.copy(helper.position); detour.tQuat.copy(helper.quaternion);
  const via = snap ? [] : gates(detour.room, sl.room); detour.room = sl.room;
  stopGlide();
  if (via.length) { startGlide([...via, detour.tPos.clone()], false); glide.tq.copy(detour.tQuat); }
  if (snap) { detour.pos.copy(detour.tPos); detour.quat.copy(detour.tQuat); }
  caption(); lookAt.yawT = 0; lookAt.pitchT = 0;
}
function startDetour() {
  detour.on = true; detour.i = 0; detour.scrollY = window.scrollY;
  if (glide.on) stopGlide();                      // turned back mid-exit: carry on from here
  else { detour.room = 0; detour.pos.copy(DOOR); detour.quat.copy(qPath); }
  aimDetour(reduce);
  if (ui.panel) { ui.panel.hidden = false; ui.main.inert = true; document.documentElement.classList.add('is-detour'); const b = ui.panel.querySelector('[data-detour="next"]'); if (b) b.focus({ preventScroll: true }); }
}
function endDetour() {
  if (!detour.on) return; detour.on = false;
  if (!reduce) {
    const out = DOOR.clone().add(new THREE.Vector3(1.2, 0, 0));   // just outside the door, so the curve leaves square to it
    stopGlide(); startGlide([...gates(detour.room, 0), DOOR.clone(), out, camPos.clone()], true);
  }
  detour.room = 0;
  if (ui.panel) { ui.panel.hidden = true; ui.main.inert = false; document.documentElement.classList.remove('is-detour'); const b = document.querySelector('[data-detour="start"]'); if (b) b.focus({ preventScroll: true }); }
}
const step = (d) => { detour.i = (detour.i + d + slots.length) % slots.length; aimDetour(reduce); };
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('[data-detour]'); if (!b) return;
  const a = b.dataset.detour;
  if (a === 'start') startDetour(); else if (a === 'end') endDetour(); else step(a === 'next' ? 1 : -1);
});
window.__detour = { start: startDetour, end: endDetour, next: () => step(1), panels: () => slots.length };
try { setPhotos(JSON.parse(document.getElementById('garden-photos').textContent)); } catch (_) {}
window.addEventListener('garden:photos', (e) => setPhotos(e.detail));

const qYaw = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), fwd = new THREE.Vector3();
function placeCamera(dt) {
  pose(cur);
  // blend between the path and the gallery viewpoint
  if (glide.on) {
    glide.t += dt; const u = clamp(glide.t / glide.dur, 0, 1);
    if (glide.toPath) { glide.pts[glide.pts.length - 1].copy(camPos); glide.curve.updateArcLengths(); }   // the path camera may move if the page scrolls
    glide.u = u * u * u * (u * (u * 6 - 15) + 10);                                // smootherstep: no jolt at either end
    camera.position.copy(glide.curve.getPointAt(glide.u));
    const r = clamp(u * 1.35, 0, 1);                                              // finish turning a little before arriving
    glide.q.slerpQuaternions(glide.q0, glide.toPath ? qPath : glide.tq, r * r * (3 - 2 * r)); camera.quaternion.copy(glide.q);
    if (u >= 1) { glide.on = false; if (glide.toPath) detour.b = 0; else { detour.pos.copy(camera.position); detour.quat.copy(camera.quaternion); } }
  } else {
    if (detour.on || detour.b > 0) detour.b = reduce ? (detour.on ? 1 : 0) : clamp(detour.b + (detour.on ? 1 : -1) * dt / 1.6, 0, 1);
    if (detour.b > 0) {
      const k = 1 - Math.exp(-dt * 2.4);
      detour.pos.lerp(detour.tPos, reduce ? 1 : k); detour.quat.slerp(detour.tQuat, reduce ? 1 : k);
      const e = detour.b * detour.b * (3 - 2 * detour.b);
      camera.position.lerpVectors(camPos, detour.pos, e);
      camera.quaternion.slerpQuaternions(qPath, detour.quat, e);
    } else camera.quaternion.copy(qPath);
  }
  base.pos.copy(camera.position); base.quat.copy(camera.quaternion);
  // drag-look offsets
  if (atTop()) lookAt.hold = time + 0.4;                                          // at the top the view stays where it was turned
  else if (Math.abs(lookAt.yawT) > Math.PI) {                                     // leaving the top: unwind to the nearest turn, so the drift back is the short way
    const w = Math.round(lookAt.yawT / (2 * Math.PI)) * 2 * Math.PI; lookAt.yawT -= w; lookAt.yaw -= w;
  }
  if (!lookAt.drag && time > lookAt.hold) { const k = Math.exp(-dt * 1.3); lookAt.yawT *= k; lookAt.pitchT *= k; }
  const k = reduce ? 1 : 1 - Math.exp(-dt * 10);
  lookAt.yaw += (lookAt.yawT - lookAt.yaw) * k; lookAt.pitch += (lookAt.pitchT - lookAt.pitch) * k;
  const tilt = Math.asin(clamp(fwd.set(0, 0, -1).applyQuaternion(camera.quaternion).y, -1, 1));
  const away = sstep(YAW_MAX, 2.6, Math.abs(Math.atan2(Math.sin(lookAt.yaw), Math.cos(lookAt.yaw))));   // turned well away from the crater: level the view
  camera.quaternion.premultiply(qYaw.setFromAxisAngle(UP, lookAt.yaw)); camera.rotateX(lookAt.pitch - tilt * away);
  if (!reduce) { const s = envNow * envNow * 0.1 * (1 - sstep(0.12, 0.4, P)); camera.position.x += Math.sin(time * 47) * s; camera.position.y += Math.sin(time * 61) * s; }
}

// drop to a lighter mode if the frame rate is poor
let slowFrames = 0, lite = false, emitScale = 1;
function watchdog(rawDt) {
  if (lite || time < 3) return;
  slowFrames = rawDt > 0.045 ? slowFrames + 1 : Math.max(0, slowFrames - 2);
  if (slowFrames > 90) { lite = true; emitScale = 0.45; renderer.setPixelRatio(1); resize(); }
}

const clock = new THREE.Clock();
function frame() {
  const raw = clock.getDelta(), dt = Math.min(raw, 0.05); time += dt; watchdog(raw);
  cur = reduce ? target : cur + (target - cur) * (1 - Math.exp(-dt * 5));
  placeCamera(dt);
  applySky(P); cullFar();
  dome.position.copy(camera.position); stars.position.copy(camera.position); realSky.position.copy(camera.position); if (time - skyAt > 60) placeSky(); orientMoon();
  // eruption
  if (time >= nextErupt) { eruptStart = time; nextErupt = time + 20 + Math.random() * 12; }
  const et = time - eruptStart;
  const env = (et < 0.35 ? et / 0.35 : et < 1.9 ? 1 : Math.max(0, 1 - (et - 1.9) / 4.6)) * (et < 7 ? 0.86 + 0.14 * Math.sin(et * 5.3) * Math.sin(et * 2.1 + 1) : 1);   // attack, ~1.5 s sustain, long decay, in pulses
  envNow = env; heat = Math.max(env, heat - dt * 0.11);                                    // glow lingers while the lava cools
  emitIdle += dt * 70 * emitScale; while (emitIdle >= 1) { emitIdle -= 1; spawn(0, 0); }
  emitBig += dt * 1150 * emitScale * env * env; while (emitBig >= 1) { emitBig -= 1; spawn(1, env); }
  emitFlow += dt * (env > 0.2 ? 250 * emitScale * env : 0); while (emitFlow >= 1) { emitFlow -= 1; spawn(2, env); }
  for (let i = 0; i < N; i++) {
    if (eLife[i] <= 0) continue;
    const j = i * 3; eLife[i] -= dt;
    if (eLife[i] <= 0) { ePos[j + 1] = -9999; eSize[i] = 0; continue; }
    const st = eDown[i];
    if (st !== 4) {
      eVel[j + 1] -= 16 * dt;
      ePos[j] += eVel[j] * dt; ePos[j + 1] += eVel[j + 1] * dt; ePos[j + 2] += eVel[j + 2] * dt;
      if (eVel[j + 1] < 0 || st === 1) {
        const x = ePos[j], z = ePos[j + 2], g = terrain(x, z);
        if (st === 1) {                                                   // tumbling: pulled downhill, slowed by friction
          const k = 1 - 1.0 * dt;
          eVel[j] = (eVel[j] - (terrain(x + 1.5, z) - g) / 1.5 * 10 * dt) * k; eVel[j + 2] = (eVel[j + 2] - (terrain(x, z + 1.5) - g) / 1.5 * 10 * dt) * k;
        }
        if (ePos[j + 1] < g + 0.3) {
          if (g < 0.3) { eLife[i] = 0; ePos[j + 1] = -9999; eSize[i] = 0; continue; }       // reached the sea
          ePos[j + 1] = g + 0.3;
          if (st === 3 || (st === 0 && Math.random() < 0.62)) { eDown[i] = 4; eLife[i] = Math.min(eLife[i], st === 3 ? 1.6 : 7); eVel[j] = (Math.random() - 0.5) * 9; eVel[j + 1] = 0; eVel[j + 2] = (Math.random() - 0.5) * 9; ePos[j + 1] = g + 0.12; }   // most of it splats and cools where it lands (the velocity left is only the splat's shape)
          else {
            if (st === 0) { eVel[j] *= 0.45; eVel[j + 2] *= 0.45; eDown[i] = 1; }
            eVel[j + 1] = (0.6 + Math.random() * 0.5) * (1 + 0.45 * Math.hypot(eVel[j], eVel[j + 2]));   // bounce, bigger when moving fast
          }
        }
      }
    }
    const k = eLife[i] / eMax[i];                                         // white-hot, then orange, then dull red
    eCol[j] = Math.min(1, 0.2 + k * 2.2); eCol[j + 1] = 0.03 + 0.85 * Math.pow(k, 1.7); eCol[j + 2] = 0.01 + 0.62 * Math.pow(k, 5);
    eSize[i] = eBase[i] * (0.55 + 0.45 * k);
  }
  ['iPos', 'iVel', 'iCol', 'iSize'].forEach((k) => { eGeo.attributes[k].needsUpdate = true; });
  const flick = 1 + 0.07 * Math.sin(time * 9.1) * Math.sin(time * 5.7) + 0.05 * Math.sin(time * 2.3), fire = Math.max(env, heat * 0.55);
  lavaU.uHeat.value = Math.max(env * 0.95, 0.1, lavaU.uHeat.value - dt * 0.042);                                    // the ground cools more slowly than the air
  craterGlow.scale.set((26 + 46 * fire) * flick, (30 + 78 * fire) * flick, 1); craterGlow.position.y = crater.y + 1 + 9 * fire; craterWash.scale.setScalar((110 + 250 * heat) * flick);
  puffAcc += dt * (env > 0.2 ? 9 : 1.1);
  if (puffAcc >= 1) {
    puffAcc = 0; const sp = puffs[puffNext]; puffNext = (puffNext + 1) % puffs.length; const big = env > 0.2, vent = Math.random() < 0.62 ? 4.5 : -5.5, u = sp.userData;
    sp.position.set(crater.x + vent * RIM.x + (Math.random() - 0.5) * 5, crater.y + 1, crater.z + vent * RIM.z + (Math.random() - 0.5) * 5);
    u.age = 0; u.life = big ? 11 + Math.random() * 7 : 8; u.s = big ? 1 : 0.55; u.turn = (Math.random() - 0.5) * 0.25; sp.material.rotation = Math.random() * 6.283;
    u.v.set(1 + Math.random() * 2, big ? 10 + Math.random() * 9 : 5, -1); sp.visible = true;
  }
  const lit = 0.3 + 0.7 * fire;
  puffs.forEach((sp) => {
    const u = sp.userData; if (!sp.visible) return; u.age += dt; if (u.age >= u.life) { sp.visible = false; return; }
    u.v.y *= 1 - 0.2 * dt; u.v.x += 0.9 * dt; sp.position.addScaledVector(u.v, dt); sp.material.rotation += u.turn * dt;       // rises, slows, and leans with the wind
    const k = u.age / u.life, high = sp.position.y - crater.y; sp.scale.setScalar((9 + u.age * 5.5) * (0.6 + 0.4 * u.s));
    smokeHot.copy(hotB).lerp(hotA, Math.exp(-high / 16)).multiplyScalar(Math.exp(-high / (26 + 40 * fire)) * lit * smokeGlow);  // lit from below by the vents
    sp.material.opacity = (0.66 * u.s + 0.1) * Math.min(1, u.age * 2.5) * Math.pow(1 - k, 1.1); sp.material.color.copy(smokeCol).add(smokeHot);
  });
  seaU.uTime.value = time;
  // ruler
  if (alt) { alt.textContent = String(Math.round(924 * (1 - P))).padStart(3, '0') + ' m'; mark.style.top = (cur * 100).toFixed(2) + '%'; }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
resize();
compileAll().then(() => frame());
