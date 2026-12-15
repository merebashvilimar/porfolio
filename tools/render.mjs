// Renders points.json from three angles with the site's projection -> preview.png
import sharp from 'sharp';
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const xyz = new Int16Array(Buffer.from(d.xyz, 'base64').buffer.slice(0));
const bri = Buffer.from(d.b, 'base64');
const PW = 520, H = 560, angles = [-0.55, 0, 0.62];
const W = PW * angles.length;
const buf = Buffer.alloc(W * H);
angles.forEach((ry, a) => {
  const cr = Math.cos(ry), sr = Math.sin(ry), D = 3.2, S = H * 0.42, cx = PW * a + PW / 2, cy = H * 0.5;
  for (let i = 0; i < d.n; i++) {
    const x = xyz[i * 3] / 32000, y = xyz[i * 3 + 1] / 32000, z = xyz[i * 3 + 2] / 32000;
    const x1 = x * cr + z * sr, z1 = -x * sr + z * cr;
    const pr = D / (D - z1);
    const px = (cx + x1 * S * pr) | 0, py = (cy + y * S * pr) | 0;
    if (px < PW * a || px >= PW * (a + 1) || py < 0 || py >= H) continue;
    let al = 0.3 + 0.7 * Math.pow(bri[i] / 255, 0.75);
    al *= Math.min(1, Math.max(0.15, 0.75 + z1 * 0.6));
    const o = py * W + px;
    buf[o] = Math.max(buf[o], Math.round(al * 245));
  }
});
await sharp(buf, { raw: { width: W, height: H, channels: 1 } }).png().toFile(process.argv[3]);
