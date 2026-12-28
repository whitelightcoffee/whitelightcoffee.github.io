/* 墨線＋淡彩的小畫筆：先鋪水彩，再疊鬆動的墨線 */
const INK = '#1b1d26', PAPER = '#fdfcf9';
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* 可重複拼貼的雜訊，水彩紙紋與暈染都靠它 */
const N = 512;
const noise = (() => {
  const make = (cells, seed) => {
    const r = rng(seed), g = new Float32Array(cells * cells).map(() => r()), out = new Float32Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x / N * cells, fy = y / N * cells, x0 = fx | 0, y0 = fy | 0, s = t => t * t * (3 - 2 * t);
      const u = s(fx - x0), v = s(fy - y0), x1 = (x0 + 1) % cells, y1 = (y0 + 1) % cells;
      out[y * N + x] = (g[y0 * cells + x0] * (1 - u) + g[y0 * cells + x1] * u) * (1 - v) + (g[y1 * cells + x0] * (1 - u) + g[y1 * cells + x1] * u) * v;
    } return out;
  };
  const a = make(5, 1), b = make(13, 2), c = make(37, 3), d = make(110, 4), e = make(256, 5);
  const low = new Float32Array(N * N), mid = new Float32Array(N * N), grain = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) { low[i] = a[i] * .6 + b[i] * .4; mid[i] = b[i] * .35 + c[i] * .4 + d[i] * .25; grain[i] = d[i] * .4 + e[i] * .6; }
  return { low, mid, grain };
})();
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

class Ink {
  constructor(w, h, { paper = true, seed = 1 } = {}) {
    this.w = w; this.h = h; this.c = Object.assign(document.createElement('canvas'), { width: w, height: h });
    this.g = this.c.getContext('2d'); this.r = rng(seed); this.paper = paper;
    if (paper) { this.g.fillStyle = PAPER; this.g.fillRect(0, 0, w, h); }
    this.g.lineCap = this.g.lineJoin = 'round'; this.m = [1, 0, 0, 1, 0, 0]; this.stack = [];
  }
  /* 座標變換自己管，水彩才能知道實際像素範圍 */
  at(x, y, s = 1, fn, { flip = false, rot = 0 } = {}) {
    this.stack.push(this.m); const [a, b, c, d, e, f] = this.m, co = Math.cos(rot) * s, si = Math.sin(rot) * s, k = flip ? -1 : 1;
    this.m = [a * co * k + c * si * k, b * co * k + d * si * k, -a * si + c * co, -b * si + d * co, a * x + c * y + e, b * x + d * y + f];
    fn(); this.m = this.stack.pop();
  }
  P(p) { const m = this.m; return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]; }
  get S() { return Math.hypot(this.m[0], this.m[1]); }
  rnd(a = 1, b) { return b === undefined ? (this.r() - .5) * 2 * a : a + this.r() * (b - a); }

  static curve(pts, step = 3, closed = false) {
    const out = [], n = pts.length; if (n < 2) return pts;
    const g = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const [p0, p1, p2, p3] = [g(i - 1), g(i), g(i + 1), g(i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), k = Math.max(2, Math.ceil(L / step));
      for (let j = 0; j < k; j++) { const t = j / k, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(q => .5 * (2 * p1[q] + (p2[q] - p0[q]) * t + (2 * p0[q] - 5 * p1[q] + 4 * p2[q] - p3[q]) * t2 + (3 * p1[q] - p0[q] - 3 * p2[q] + p3[q]) * t3))); }
    }
    out.push(closed ? out[0] : pts[n - 1]); return out;
  }

  /* 墨線：粗細隨筆壓變化，passes>1 時會像重複描過一次 */
  line(pts, { w = 3, passes = 1, wob = 2, color = INK, a = .95, closed = false, straight = false, taper = .35 } = {}) {
    const g = this.g, S = this.S;
    if (passes > 1) passes++; // 最後再補一筆很細的速寫線
    for (let p = 0; p < passes; p++) {
      const off = p === 2 ? wob * 2.6 + 2 : p ? wob * 1.8 : wob * .5, q = pts.map(([x, y]) => this.P([x + this.rnd(off), y + this.rnd(off)]));
      let c = straight ? q.flatMap((pt, i) => { if (!i) return [pt]; const o = q[i - 1], k = Math.max(2, Math.ceil(Math.hypot(pt[0] - o[0], pt[1] - o[1]) / 4)); return Array.from({ length: k }, (_, j) => [o[0] + (pt[0] - o[0]) * (j + 1) / k, o[1] + (pt[1] - o[1]) * (j + 1) / k]); }) : Ink.curve(q, 3, closed);
      const ph = this.r() * 99, W = p === 2 ? Math.min(1.5, w * S * .4) : w * S * (p ? .5 : 1), n = c.length, fq = .035;
      const nz = i => Math.sin(i * fq + ph) * .5 + Math.sin(i * fq * 2.7 + ph * 2) * .3 + Math.sin(i * fq * 7 + ph) * .12;
      g.strokeStyle = g.fillStyle = color; g.globalAlpha = p === 2 ? a * .55 : p ? a * .75 : a;
      const L = [], R = [];
      for (let i = 0; i < n; i++) {
        const A = c[Math.max(0, i - 1)], B = c[Math.min(n - 1, i + 1)], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, t = i / (n - 1 || 1);
        const end = closed ? 1 : Math.min(1, taper + (1 - taper) * Math.min(t, 1 - t) * 7), hw = Math.max(.35, W * .5 * (1 + nz(i) * .75) * end), j = nz(i + 400) * wob * S * .35;
        const nx = -dy / l, ny = dx / l; L.push([c[i][0] + nx * (hw + j), c[i][1] + ny * (hw + j)]); R.push([c[i][0] - nx * (hw - j), c[i][1] - ny * (hw - j)]);
      }
      g.beginPath(); L.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); R.reverse().forEach(q => g.lineTo(...q)); g.closePath(); g.fill();
    }
    g.globalAlpha = 1;
  }
  /* 實心墨塊 */
  blot(pts, { color = INK, a = .95 } = {}) { const g = this.g, c = Ink.curve(pts.map(p => this.P(p)), 3, true); g.fillStyle = color; g.globalAlpha = a; g.beginPath(); c.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.fill(); g.globalAlpha = 1; }
  /* 留白：蓋掉後面的東西，讓前景乾淨 */
  mask(pts, color = PAPER) { this.blot(pts, { color, a: 1 }); }
  box(pts, color = PAPER) { const g = this.g; g.fillStyle = color; g.beginPath(); pts.map(p => this.P(p)).forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.fill(); }
  /* 速寫感的繞圈細線 */
  loose(x, y, rx, ry, n = 2) { for (let i = 0; i < n; i++) this.oval(x + this.rnd(rx * .12), y + this.rnd(ry * .12), rx * this.rnd(.85, 1.1), ry * this.rnd(.85, 1.1), { w: 1.2, a: .5, wob: 3, over: this.rnd(-1.5, 1.2) }); }
  oval(x, y, rx, ry, o = {}) { const n = 9, s = this.r() * 6, over = o.over ?? .5; this.line(Array.from({ length: n + 1 }, (_, i) => { const t = s + i / n * (Math.PI * 2 + over); return [x + Math.cos(t) * rx, y + Math.sin(t) * ry]; }), o); }
  static ell(x, y, rx, ry, n = 12) { return Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 6.2832) * rx, y + Math.sin(i / n * 6.2832) * ry]); }

  /* 水彩：邊緣毛邊、積色與紙紋 */
  wash(pts, color, { a = .5, blur = 10, rag = .5, edge = .35, straight = false, dry = .25, mode } = {}) {
    const S = this.S, q = pts.map(p => this.P(p)), c = straight ? q : Ink.curve(q, 6, true), B = Math.max(1, blur * S), pad = Math.ceil(B * 2 + 4);
    const xs = c.map(p => p[0]), ys = c.map(p => p[1]);
    const x0 = Math.max(0, Math.floor(Math.min(...xs) - pad)), y0 = Math.max(0, Math.floor(Math.min(...ys) - pad)), x1 = Math.min(this.w, Math.ceil(Math.max(...xs) + pad)), y1 = Math.min(this.h, Math.ceil(Math.max(...ys) + pad)), w = x1 - x0, h = y1 - y0;
    if (w < 2 || h < 2) return;
    const m = new OffscreenCanvas(w, h), mg = m.getContext('2d', { willReadFrequently: true });
    mg.filter = `blur(${B}px)`; mg.fillStyle = '#000'; mg.beginPath(); c.forEach((p, i) => i ? mg.lineTo(p[0] - x0, p[1] - y0) : mg.moveTo(p[0] - x0, p[1] - y0)); mg.fill();
    const im = mg.getImageData(0, 0, w, h), d = im.data, [R, G, Bl] = hex(color), ox = (this.r() * N) | 0, oy = (this.r() * N) | 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, v = d[i + 3] / 255; if (!v) continue;
      const q0 = noise.low[((y + oy) % N) * N + (x + ox) % N], wx = (q0 - .5) * 100, wy = (noise.low[((x + oy) % N) * N + (y + ox) % N] - .5) * 100, k = ((y + oy + wy + N) & (N - 1)) * N + ((x + ox + wx + N) & (N - 1)), k2 = ((y * 2 + oy) % N) * N + (x * 2 + ox) % N;
      const e = v + (noise.mid[k] - .5) * rag * 1.6 - .42, cov = Math.max(0, Math.min(1, e / .12)); if (!cov) { d[i + 3] = 0; continue; }
      const rim = Math.exp(-e * e / .012) * edge, gr = noise.grain[k2], hole = gr < dry * (1.15 - v * .55) ? .35 : 1;
      const dens = (.5 + noise.low[k] * .75 + rim) * (.8 + gr * .35) * hole;
      d[i] = R; d[i + 1] = G; d[i + 2] = Bl; d[i + 3] = Math.min(255, cov * a * dens * 255);
    }
    mg.putImageData(im, 0, 0); this.g.globalCompositeOperation = mode ? mode : this.paper ? 'multiply' : 'source-over'; this.g.drawImage(m, x0, y0); this.g.globalCompositeOperation = 'source-over';
  }
  /* 排線 */
  hatch(x0, y0, x1, y1, n, dx, dy, o = {}) { for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t + this.rnd(3), y = y0 + (y1 - y0) * t + this.rnd(3), k = this.rnd(.7, 1.15); this.line([[x, y], [x + dx * k * .5 + this.rnd(2), y + dy * k * .5 + this.rnd(2)], [x + dx * k, y + dy * k]], { w: 1.6, wob: 1, ...o }); } }
  /* 草叢 */
  grass(x0, x1, y, n, { h = 40, colors = [INK, INK, '#6b4a2f', '#7b7a35', '#a5562c'], w = 2.2, spread = 14, lean = 0 } = {}) {
    for (let i = 0; i < n; i++) { const x = this.rnd(x0, x1), yy = y + this.rnd(spread), H = h * this.rnd(.35, 1.1), b = this.rnd(H * .5) + lean * H; this.line([[x, yy], [x + b * .3, yy - H * .55], [x + b, yy - H]], { w: w * this.rnd(.5, 1.3), wob: 1, color: colors[(this.r() * colors.length) | 0], a: .85, taper: .1 }); }
  }
  scribble(x, y, w, h, n, o = {}) { const p = []; for (let i = 0; i <= n * 6; i++) { const t = i / 6; p.push([x + (t / n) * w + Math.cos(t * 6.283) * h * .55, y + Math.sin(t * 6.283) * h * .5 + this.rnd(h * .1)]); } this.line(p, { w: 1.6, a: .75, ...o }); }
}
