// Builds portrait-points.json ({ n, xyz: base64 Int16[x,y,z]*32000, b: base64 Uint8 brightness })
// from the portrait photo (white background), styled after the design's reference renders:
// dense points, brightness from the photo's own shading, head-to-chest crop, real depth.
// usage: node make-points.mjs <photo> <out.json> [maskPreview.png]
import sharp from 'sharp';
import fs from 'node:fs';

const [, , src, out, preview] = process.argv;
const meta0 = await sharp(src).metadata();
const OW = meta0.width, OH = meta0.height;           // original photo size (935x1120)
const CROP = 0.70;                                  // head to chest, like the reference
const W = 700;
const img = sharp(src).extract({ left: 0, top: 0, width: OW, height: Math.round(OH * CROP) }).resize({ width: W }).removeAlpha();
const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
const w = info.width, h = info.height, N = w * h;
const k = OW / w;                                    // resized px -> original px
const lum = new Float32Array(N);
for (let i = 0; i < N; i++) lum[i] = (0.299 * data[i * 3] + 0.587 * data[i * 3 + 1] + 0.114 * data[i * 3 + 2]) / 255;

// ---------- silhouette ----------
const bg = new Uint8Array(N);
const isWhite = (i) => {
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  return Math.min(r, g, b) > 238 && Math.max(r, g, b) - Math.min(r, g, b) < 12;
};
const stack = [];
for (let x = 0; x < w; x++) stack.push(x);
for (let y = 0; y < h; y++) { stack.push(y * w); stack.push(y * w + w - 1); }
while (stack.length) {
  const i = stack.pop();
  if (bg[i] || !isWhite(i)) continue;
  bg[i] = 1;
  const x = i % w, y = (i / w) | 0;
  const nb = [];
  if (x > 0) nb.push(i - 1); if (x < w - 1) nb.push(i + 1);
  if (y > 0) nb.push(i - w); if (y < h - 1) nb.push(i + w);
  for (const j of nb) if (!bg[j] && Math.abs(lum[j] - lum[i]) < 0.018) stack.push(j);
}
let fg = new Uint8Array(N);
for (let i = 0; i < N; i++) fg[i] = bg[i] ? 0 : 1;
for (let pass = 0; pass < 3; pass++) {
  const nf = new Uint8Array(N);
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    let s = 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) s += fg[(y + dy) * w + x + dx];
    nf[y * w + x] = s >= 13 ? 1 : 0;
  }
  // keep the bottom rows (crop edge) solid where the body continues
  for (let x = 0; x < w; x++) for (let y = h - 2; y < h; y++) nf[y * w + x] = fg[(h - 3) * w + x];
  fg = nf;
}
for (let y = 0; y < h; y++) {            // white shirt leaking into white bg: solid span per row
  let l = -1, r = -1;
  for (let x = 0; x < w; x++) if (fg[y * w + x]) { if (l < 0) l = x; r = x; }
  if (l >= 0) for (let x = l; x <= r; x++) fg[y * w + x] = 1;
}
if (preview) {
  const m = Buffer.alloc(N);
  for (let i = 0; i < N; i++) m[i] = fg[i] ? 255 : 0;
  await sharp(m, { raw: { width: w, height: h, channels: 1 } }).png().toFile(preview);
}

// ---------- distance to silhouette edge (rounds the body) ----------
const dist = new Float32Array(N);
for (let i = 0; i < N; i++) dist[i] = fg[i] ? 1e9 : 0;
const D2 = Math.SQRT2;
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const i = y * w + x; if (!dist[i]) continue; let v = dist[i];
  if (x > 0) v = Math.min(v, dist[i - 1] + 1);
  if (y > 0) { v = Math.min(v, dist[i - w] + 1); if (x > 0) v = Math.min(v, dist[i - w - 1] + D2); if (x < w - 1) v = Math.min(v, dist[i - w + 1] + D2); }
  dist[i] = v;
}
for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
  const i = y * w + x; if (!dist[i]) continue; let v = dist[i];
  if (x < w - 1) v = Math.min(v, dist[i + 1] + 1);
  if (y < h - 1) { v = Math.min(v, dist[i + w] + 1); if (x < w - 1) v = Math.min(v, dist[i + w + 1] + D2); if (x > 0) v = Math.min(v, dist[i + w - 1] + D2); }
  dist[i] = v;
}

// ---------- depth model (original-photo coordinates) ----------
const SCALE = 2.0 / h;                     // image height -> 2 units
const U = SCALE / k;                       // original px -> units
const FACE = { x: 482, y: 345, rx: 98, ry: 128 };   // face oval
const HEAD = { x: 482, y: 300, rx: 150, ry: 190 };  // whole head incl. hair
const NOSE = { x: 476, y: 318 };
const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
function depth(ox, oy, d, l) {
  // torso / arms: rounded from the silhouette edge, shoulders falling back to the sides
  const t = Math.min(1, d * k / 170);
  const zBody = Math.sqrt(t) * 0.30 - Math.pow(Math.abs(ox - 482) / 380, 2) * 0.12 * smooth(420, 560, oy);
  // head: one continuous surface — hair shell, face oval forward of it
  const hx = (ox - HEAD.x) / HEAD.rx, hy = (oy - HEAD.y) / HEAD.ry;
  const he = Math.max(0, 1 - hx * hx - hy * hy);
  const fx = (ox - FACE.x) / FACE.rx, fy = (oy - FACE.y) / FACE.ry;
  const fr = Math.sqrt(fx * fx + fy * fy);
  const base = 0.16 + Math.sqrt(he) * 0.08;
  let zHead;
  if (fr < 1) {
    zHead = base + Math.pow(1 - fr * fr, 1.3) * 0.15;
    zHead += 0.075 * Math.exp(-(((ox - NOSE.x) ** 2) + ((oy - NOSE.y) * 0.6) ** 2) / (2 * 20 * 20)); // nose
    zHead += 0.025 * Math.exp(-(((oy - 395) / 22) ** 2) - (((ox - 480) / 45) ** 2));               // lips
    zHead -= 0.03 * Math.exp(-(((oy - 285) / 16) ** 2) - ((Math.abs(ox - 476) - 48) / 26) ** 2);   // eye sockets
  } else {
    zHead = base - Math.pow(Math.min(1, (fr - 1) * 0.8), 1.5) * 0.24;   // hair curves back from the face edge
  }
  // neck joins chin and chest
  const neck = Math.exp(-(((ox - 482) / 75) ** 4)) * smooth(440, 470, oy) * (1 - smooth(510, 580, oy));
  zHead = Math.max(zHead, neck * 0.24);
  // blend head into body below the chin
  const wHead = 1 - smooth(470, 590, oy);
  return zBody * (1 - wHead) + Math.max(zHead, zBody * 0.6) * wHead + (l - 0.5) * 0.03;
}

// ---------- sample points ----------
const TARGET = 62000;
let count = 0; for (let i = 0; i < N; i++) count += fg[i];
const perPixel = TARGET / count;
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const xyzArr = [], briArr = [];
for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
  const i = y * w + x; if (!fg[i]) continue;
  const grad = Math.abs(lum[i + 1] - lum[i - 1]) + Math.abs(lum[i + w] - lum[i - w]);
  const ox0 = x * k, oy0 = y * k;
  const inFace = (((ox0 - FACE.x) / (FACE.rx * 1.15)) ** 2 + ((oy0 - FACE.y) / (FACE.ry * 1.1)) ** 2) < 1;
  const p = perPixel * (0.8 + Math.min(0.9, grad * 5)) * (inFace ? 1.7 : 1);
  let n = Math.floor(p) + (rnd() < p - Math.floor(p) ? 1 : 0);
  while (n-- > 0) {
    const px = x + rnd() - 0.5, py = y + rnd() - 0.5;
    const ox = px * k, oy = py * k;
    const z = depth(ox, oy, dist[i], lum[i]) + (rnd() - 0.5) * 0.012;
    xyzArr.push((px - w / 2) * SCALE, (py - h * 0.5) * SCALE, z);
    // natural shading, deeper shadows (hair/eyes/lips dark, shirt and skin mid-grey)
    briArr.push(Math.round(Math.pow(Math.min(1, lum[i] / 0.97), 2.2) * 0.72 * 255));
  }
}
const nPts = briArr.length;
const xyz = new Int16Array(nPts * 3);
for (let i = 0; i < nPts * 3; i++) xyz[i] = Math.max(-32767, Math.min(32767, Math.round(xyzArr[i] * 32000)));
fs.writeFileSync(out, JSON.stringify({ n: nPts, xyz: Buffer.from(xyz.buffer).toString('base64'), b: Buffer.from(Uint8Array.from(briArr)).toString('base64') }));
console.log(`size ${w}x${h}, points ${nPts}, file ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
