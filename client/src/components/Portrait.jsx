import { useEffect, useRef } from 'react';

/**
 * Hero: a perspective "room" grid plus a 3D point-cloud portrait that turns
 * toward the cursor. Ported 1:1 from the design's canvas code.
 *
 * Point data: /portrait-points.json  ->  { n, xyz: base64(Int16 x,y,z * 32000), b: base64(Uint8 brightness) }
 * If the file is missing, a procedural head-shaped cloud is used so the hero still renders.
 */
const POINTS_URL = '/portrait-points.json';

function decodePoints(d) {
  const bin = atob(d.xyz);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const bb = atob(d.b);
  const bri = new Uint8Array(bb.length);
  for (let i = 0; i < bb.length; i++) bri[i] = bb.charCodeAt(i);
  return { xyz: new Int16Array(bytes.buffer), bri, n: d.n };
}

function placeholderPoints(n = 26000) {
  const xyz = new Int16Array(n * 3);
  const bri = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    const x = r * Math.cos(th) * 0.62;
    const y = u * 0.82 - 0.1;
    const z = r * Math.sin(th) * 0.66;
    xyz[i * 3] = x * 32000; xyz[i * 3 + 1] = y * 32000; xyz[i * 3 + 2] = z * 32000;
    bri[i] = 80 + Math.max(0, z) * 175;
  }
  return { xyz, bri, n };
}

function hexRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  const v = m ? parseInt(m[1], 16) : 0xF4F1EA;
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

function sizeCanvas(c) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(c.clientWidth * dpr));
  const h = Math.max(1, Math.round(c.clientHeight * dpr));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  return dpr;
}

export default function Portrait({ dotColor = '#F4F1EA', followStrength = 1 }) {
  const bgRef = useRef(null);
  const ptRef = useRef(null);

  useEffect(() => {
    const s = { mx: 0, my: 0, rx: 0, ry: 0, t0: performance.now(), pts: null, born: 0, img: null, buf: null };
    const col = hexRgb(dotColor);
    let raf = 0;
    let alive = true;

    const onMove = (e) => {
      const w = window.innerWidth || 1, h = window.innerHeight || 1;
      s.mx = (e.clientX / w) * 2 - 1;
      s.my = (e.clientY / h) * 2 - 1;
    };
    const onTouch = (e) => { if (e.touches && e.touches[0]) onMove(e.touches[0]); };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });

    fetch(POINTS_URL)
      .then((r) => { if (!r.ok) throw new Error('missing'); return r.json(); })
      .then(decodePoints)
      .catch(() => placeholderPoints())
      .then((p) => { if (alive) { s.pts = p; s.born = performance.now(); } });

    const draw = () => {
      const bg = bgRef.current, pc = ptRef.current;
      if (!bg || !pc) return;
      const dpr = sizeCanvas(bg); sizeCanvas(pc);
      const W = bg.width, H = bg.height;
      const k = followStrength;
      const t = (performance.now() - s.t0) / 1000;
      const tx = s.mx * 0.62 * k + Math.sin(t * 0.35) * 0.04;
      const ty = s.my * 0.28 * k;
      s.ry += (tx - s.ry) * 0.08;
      s.rx += (ty - s.rx) * 0.08;

      // ---- room grid ----
      const g = bg.getContext('2d');
      g.clearRect(0, 0, W, H);
      const vx = W / 2 - s.ry * W * 0.08, vy = H * 0.42 - s.rx * H * 0.1;
      const bw = W * 0.5, bh = H * 0.62;
      const L = vx - bw / 2, R = vx + bw / 2, T = vy - bh / 2, B = vy + bh / 2;
      g.lineWidth = 1 * dpr;
      g.strokeStyle = 'rgba(232,228,218,0.10)';
      g.beginPath();
      g.rect(L, T, bw, bh);
      for (const c of [[L, T, 0, 0], [R, T, W, 0], [L, B, 0, H], [R, B, W, H]]) { g.moveTo(c[0], c[1]); g.lineTo(c[2], c[3]); }
      const N = 8;
      for (let i = 1; i < N; i++) {
        const f = i / N;
        const x = L + bw * f, y = T + bh * f;
        g.moveTo(x, T); g.lineTo(x, B);
        g.moveTo(L, y); g.lineTo(R, y);
        g.moveTo(x, B); g.lineTo(f * W, H);
        g.moveTo(x, T); g.lineTo(f * W, 0);
        g.moveTo(L, y); g.lineTo(0, f * H);
        g.moveTo(R, y); g.lineTo(W, f * H);
      }
      for (let j = 1; j < 5; j++) {
        const f = Math.pow(j / 5, 1.6);
        const l = L - L * f, r = R + (W - R) * f, tt = T - T * f, b = B + (H - B) * f;
        g.moveTo(l, tt); g.lineTo(r, tt); g.lineTo(r, b); g.lineTo(l, b); g.closePath();
      }
      g.stroke();

      // ---- points ----
      const p = pc.getContext('2d');
      if (!s.img || s.img.width !== W || s.img.height !== H) {
        s.img = p.createImageData(W, H);
        s.buf = new Uint32Array(s.img.data.buffer);
      }
      const buf = s.buf; buf.fill(0);
      const cx = W / 2, cy = H * 0.40;
      // Narrow screens get a wider share of the width, like the design (W/dpr < 700).
      const S = Math.min(H * 0.33, W * (W / dpr < 700 ? 0.42 : 0.28));
      const discY = H - 205 * dpr;
      if (s.pts) {
        const { xyz, bri, n } = s.pts;
        const cr = Math.cos(s.ry), sr = Math.sin(s.ry), cX = Math.cos(s.rx), sX = Math.sin(s.rx);
        const grow = Math.min(1, (performance.now() - s.born) / 1400);
        const ease = 1 - Math.pow(1 - grow, 3);
        const D = 3.2, inv = 1 / 32000;
        const sz = dpr >= 1.5 ? 2 : 1;
        for (let i = 0; i < n; i++) {
          let x = xyz[i * 3] * inv, y = xyz[i * 3 + 1] * inv, z = xyz[i * 3 + 2] * inv;
          if (ease < 1) { const s2 = 1 - ease; x += Math.sin(i * 12.9898) * s2 * 0.6; y += Math.cos(i * 78.233) * s2 * 0.6; }
          const x1 = x * cr + z * sr, z1 = -x * sr + z * cr;
          const y1 = y * cX - z1 * sX, z2 = y * sX + z1 * cX;
          const pr = D / (D - z2);
          const px = (cx + x1 * S * pr) | 0, py = (cy + y1 * S * pr) | 0;
          if (px < 0 || py < 0 || px >= W - 1 || py >= H - 1 || py > discY) continue;
          let a = 0.3 + 0.7 * Math.pow(bri[i] / 255, 0.75);
          a *= Math.min(1, Math.max(0.15, 0.75 + z2 * 0.6));
          const fade = Math.min(1, (discY - py) / (230 * dpr));
          a *= fade * ease;
          const A = (a * 255) | 0;
          const v = (A << 24) | (col[2] << 16) | (col[1] << 8) | col[0];
          const o = py * W + px;
          buf[o] = v;
          if (sz === 2) { buf[o + 1] = v; buf[o + W] = v; }
        }
      }
      p.putImageData(s.img, 0, 0);
    };

    const loop = () => { raf = requestAnimationFrame(loop); draw(); };
    raf = requestAnimationFrame(loop);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
    };
  }, [dotColor, followStrength]);

  return (
    <>
      <canvas ref={bgRef} aria-hidden="true" />
      <canvas ref={ptRef} role="img" aria-label="3D portrait of Mariam Merebashvili made of points" />
    </>
  );
}
