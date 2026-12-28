/* 角色與道具（原創）：黃外套旅人、同行的黑白賓士貓 */
const C = { coat: '#e0a02c', coatD: '#a86a1c', rust: '#b5482a', pack: '#8a6242', packD: '#5b4030', blue: '#7d93b0', indigo: '#33415f', grey: '#8d92a0', skin: '#e9b08c', beak: '#e07f2a', olive: '#8b8a45', amber: '#f0a63c', ember: '#e2622a' };

/* 白光咖啡的標誌，路徑來自 LOGO 原檔。(0,0) 是圓心，r 是外圈半徑；標誌不加手繪抖動，保持原樣 */
function wlPath(k, d, x, y, s, color, rot = 0) { const g = k.g, m = k.m; g.save(); g.setTransform(...m); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = color; g.fill(new Path2D(d), 'evenodd'); g.restore(); }
function wlLogo(k, r, { color = INK, bulb = color, ring = true, cord = 0 } = {}) {
  const s = r / (WL.ring + 1.05), g = k.g; g.save(); g.setTransform(...k.m); g.scale(s, s); g.strokeStyle = color; g.lineWidth = 2.1; g.lineCap = 'round';
  if (ring) { g.beginPath(); g.arc(0, 0, WL.ring, 0, 7); g.stroke(); }
  g.beginPath(); g.moveTo(0, (ring ? WL.cordTop : -20) - cord); g.lineTo(0, WL.cordBottom); g.stroke(); g.restore();
  for (const [d, c] of [[WL.neck, color], [WL.shade, color], [WL.bulb, bulb]]) wlPath(k, d, 0, 0, s, c);
}
const badge = (k, x, y, r, { bg = PAPER, color = INK } = {}) => k.at(x, y, 1, () => { k.mask(Ink.ell(0, 0, r * 1.18, r * 1.18, 16), bg); k.line(Ink.ell(0, 0, r * 1.18, r * 1.18), { w: 1.6, closed: true, wob: .6 }); wlLogo(k, r, { color }); });

const steam = (k, x, y, h) => { for (const d of [-10, 6]) k.line([[x + d, y], [x + d + 7, y - h * .35], [x + d - 5, y - h * .7], [x + d + 4, y - h]], { w: 2, a: .6, taper: .1 }); };
/* 馬克杯，底部中央在 (0,0) */
function mug(k) {
  k.line([[26, -44], [48, -42], [46, -18], [24, -14]], { w: 6, passes: 2 }); const b = [[-30, -56], [30, -56], [28, -6], [20, 0], [-20, 0], [-28, -6]]; k.mask(b); k.wash([[4, -54], [30, -54], [27, -4], [2, 0]], C.grey, { a: .45, blur: 4 }); k.line(b, { w: 3.6, closed: true, passes: 2 });
  k.mask(Ink.ell(0, -56, 30, 8)); k.wash(Ink.ell(0, -56, 26, 6), C.packD, { a: 1, blur: 1 }); k.oval(0, -56, 30, 8, { w: 3 }); k.at(0, -26, 1, () => wlLogo(k, 17)); steam(k, 0, -70, 44);
}
/* 手沖壺組 */
function pourOver(k) {
  const v = [[-20, -62], [20, -62], [36, -14], [28, 0], [-28, 0], [-36, -14]]; k.mask(v); k.wash([[-28, -34], [28, -34], [34, -12], [26, -2], [-26, -2], [-34, -12]], '#5a2f1a', { a: .95, blur: 2 }); k.line(v, { w: 3.4, closed: true, passes: 2 }); k.line([[26, -50], [50, -44], [44, -14], [32, -10]], { w: 4.5 });
  const d = [[-40, -112], [40, -112], [14, -66], [-14, -66]]; k.box(d); k.wash(d, C.rust, { a: .55, blur: 2, straight: true }); k.line([...d, d[0]], { w: 3.6, passes: 2, straight: true }); for (const x of [-20, 0, 20]) k.line([[x, -108], [x * .4, -72]], { w: 1.8 }); k.line([[-26, -64], [26, -64]], { w: 5 }); k.oval(0, -112, 40, 8, { w: 3 }); steam(k, 0, -122, 40);
}
/* 咖啡豆袋 */
function beanBag(k) {
  const b = [[-38, -96], [38, -96], [42, -40], [38, 0], [-38, 0], [-42, -40]]; k.box(b); k.wash(b, '#c79a63', { a: .85, blur: 3 }); k.line([...b, b[0]], { w: 3.6, passes: 2, straight: true }); const f = [[-40, -112], [40, -112], [40, -92], [-40, -92]]; k.box(f); k.wash(f, C.packD, { a: .8, blur: 2, straight: true }); k.line([...f, f[0]], { w: 3.2, straight: true });
  badge(k, 0, -48, 21);
}
/* 外帶冰咖啡 */
function iced(k) { const b = [[-17, -48], [17, -48], [12, 0], [-12, 0]]; k.line([[4, -46], [12, -80]], { w: 4, color: C.rust }); k.box(b); k.wash([[-16, -38], [16, -38], [12, -1], [-12, -1]], '#7a4526', { a: .95, blur: 1.5, straight: true }); k.line([...b, b[0]], { w: 3, straight: true, passes: 2 }); k.line([[-20, -49], [20, -49]], { w: 5 }); badge(k, 0, -22, 9); }

/* 旅人：腳底在 (0,0)，身高約 300，面向右 */
function traveler(k, { pack = 1, umbrella = false, lean = 0, scarf = 0, arm = 'down', snow = false } = {}) {
  const L = y => -y / 300 * lean, p = a => a.map(([x, y]) => [x + L(y), y]);
  const line = (a, o) => k.line(p(a), o), wash = (a, c, o) => k.wash(p(a), c, { blur: 4, rag: .35, ...o }), mask = a => k.mask(p(a));
  // 背包
  if (pack) {
    const b = pack; const B = [[-20, -226], [-52 * b, -246], [-88 * b, -222], [-98 * b, -160], [-86 * b, -106], [-48, -98], [-18, -112]];
    mask(B); wash(B, C.pack, { a: .75 }); wash([[-60 * b, -170], [-96 * b, -165], [-84 * b, -106], [-40, -100]], C.packD, { a: .5 });
    k.line(p(B), { w: 4, passes: 2, closed: true }); line([[-24, -196], [-60 * b, -190], [-94 * b, -196]], { w: 2.5 }); line([[-58 * b, -190], [-60 * b, -160]], { w: 5 });
    line([[-34, -150], [-60 * b, -140], [-84 * b, -148], [-80 * b, -116], [-40, -112], [-34, -150]], { w: 2 }); k.hatch(-90 * b + L(-150), -170, -76 * b + L(-110), -112, 7, 22, 12, { w: 1.5 });
    { const by = scarf ? -172 : -217; badge(k, -60 * b + L(by), by, 13); }
    if (b > .9) { const R = [[-18, -258], [-56 * b, -276], [-96 * b, -258], [-92 * b, -234], [-50 * b, -240], [-20, -230]]; mask(R); wash(R, C.blue, { a: .7 }); k.line(p(R), { w: 3.2, passes: 2, closed: true }); k.oval(-92 * b + L(-246), -247, 9, 14, { w: 2 }); line([[-44 * b, -272], [-42 * b, -238]], { w: 3 }); line([[-68 * b, -274], [-66 * b, -238]], { w: 3 }); }
  }
  // 腿與靴
  line([[-10, -88], [-14, -46], [-13, -8]], { w: 13 }); line([[16, -88], [20, -46], [19, -8]], { w: 13 });
  k.blot([[-24, -14], [-6, -16], [8, -5], [6, 1], [-22, 1]]); k.blot([[9, -14], [27, -16], [42, -5], [40, 1], [11, 1]]);
  // 外套
  const coat = [[-14, -222], [10, -228], [28, -214], [36, -170], [46, -112], [50, -82], [10, -74], [-34, -82], [-30, -130], [-24, -180]];
  mask(coat); wash(coat, C.coat, { a: .95 }); wash([[-20, -200], [-4, -190], [-8, -80], [-32, -84], [-28, -140]], C.coatD, { a: .55 });
  line(coat.slice(0, 1).concat(coat.slice(8).reverse(), [coat[7]]), { w: 4.5, passes: 2 }); line(coat.slice(1, 7), { w: 3.4, passes: 2 }); line([[50, -82], [10, -75], [-34, -82]], { w: 4 });
  line([[22, -214], [26, -150], [24, -80]], { w: 1.8 }); k.hatch(-22 + L(-150), -170, -28 + L(-90), -92, 9, 20, 8, { w: 1.5 });
  for (const y of [-188, -160, -132]) k.oval(29 + L(y), y, 2.4, 2.4, { w: 2 });
  // 手臂
  const A = { down: [[2, -208], [4, -170], [14, -134]], hold: [[2, -206], [24, -172], [52, -186]], out: [[2, -206], [34, -176], [68, -166]], strap: [[2, -206], [22, -170], [6, -186]] }[arm];
  const [s, e, h] = A; k.line(p(A), { w: 17, color: '#f3cd7c', a: 1, taper: 1, wob: .5 }); wash([[s[0] - 9, s[1]], [e[0] - 8, e[1] + 6], [h[0] - 2, h[1] + 9], [h[0] + 4, h[1] - 8], [e[0] + 8, e[1] - 8], [s[0] + 9, s[1]]], C.coat, { a: .95, blur: 2 });
  line([[s[0] - 9, s[1] + 4], [e[0] - 9, e[1] + 6], [h[0] - 2, h[1] + 9]], { w: 3.4 }); line([[s[0] + 9, s[1] + 2], [e[0] + 8, e[1] - 7], [h[0] + 2, h[1] - 8]], { w: 2.8 });
  wash(Ink.ell(h[0] + 5, h[1] + 1, 8, 7), C.skin, { a: .9, blur: 1 }); k.oval(h[0] + 5 + L(h[1]), h[1] + 1, 7, 6, { w: 2 });
  k.loose(6 + L(-140), -140, 46, 74); if (pack) k.loose(-58 * pack + L(-170), -170, 46 * pack, 76, 3);
  // 頭
  const H = [[-12, -262], [-8, -238], [8, -228], [24, -232], [31, -243], [36, -250], [32, -256], [31, -272], [8, -284]];
  mask(H); wash(H, C.skin, { a: .75, blur: 2 }); line([[30, -270], [31, -257], [38, -250], [31, -245], [29, -235], [14, -228]], { w: 2.6 });
  k.blot(p([[21, -258], [24, -260], [25, -254], [22, -252]])); wash(Ink.ell(20, -244, 7, 5), C.rust, { a: .4, blur: 2 });
  for (let i = 0; i < 9; i++) line([[-6 + i * 1.6, -270], [-14 + i, -254], [-13 + i * 1.8, -234 + (i % 3) * 3]], { w: 2.6 });
  // 毛帽
  const hat = [[-18, -266], [-14, -290], [8, -304], [28, -292], [35, -270], [8, -264]];
  mask(hat); wash(hat, C.indigo, { a: .85, blur: 2 }); k.line(p(hat), { w: 3.6, passes: 2, closed: true }); line([[-18, -274], [8, -272], [34, -279]], { w: 2 }); k.hatch(-10 + L(-280), -274, 30 + L(-280), -276, 7, 3, -18, { w: 1.4 });
  k.oval(8 + L(-310), -311, 9, 8, { w: 3, passes: 2 }); if (snow) { mask([[-10, -296], [8, -306], [24, -296], [8, -293]]); }
  // 圍巾
  const sc = [[-16, -232], [4, -224], [28, -230], [28, -216], [4, -208], [-18, -216]]; mask(sc); wash(sc, C.rust, { a: 1, blur: 2 }); k.line(p(sc), { w: 3.4, closed: true, passes: 2 });
  const t = scarf ? [[-12, -222], [-46, -236 - scarf * 8], [-84, -222], [-124, -244 - scarf * 10], [-128, -226 - scarf * 8], [-86, -204], [-46, -214], [-12, -208]] : [[-10, -214], [-16, -190], [-18, -158], [-2, -156], [2, -186], [4, -212]];
  mask(t); wash(t, C.rust, { a: 1, blur: 2 }); k.line(p(t), { w: 3, closed: true, passes: 2 });
  if (umbrella) {
    const [hx, hy] = [57, -186]; line([[hx, hy + 24], [hx - 6, -270], [hx - 14, -368]], { w: 4 }); line([[hx, hy + 22], [hx + 2, hy + 36], [hx + 12, hy + 32]], { w: 4 });
    const U = [[-102, -298], [-74, -350], [-14, -380], [48, -376], [106, -340], [136, -284], [98, -300], [58, -286], [18, -302], [-24, -290], [-62, -306]].map(([x, y]) => [x + 26, y]);
    mask(U); wash(U, C.rust, { a: .8 }); wash([[-70, -300], [-40, -352], [10, -376], [0, -300]], '#7a2c1d', { a: .45 }); k.line(p(U), { w: 4.5, closed: true, passes: 2 });
    for (const [x, y] of [[-36, -306], [44, -302], [84, -287]]) line([[14, -378], [(14 + x) / 2 + 4, -350], [x, y]], { w: 2 }); line([[14, -378], [12, -396]], { w: 5 }); k.at(-18, -326, 1, () => wlLogo(k, 24, { color: PAPER }), { rot: -.22 });
  }
}

/* 黑白賓士貓：腳底在 (0,0)，高約 150，面向右。有點笨、有點搞笑。
   pose：sit 坐著、stand 站著、flop 四腳朝天
   mood：blep 忘了收舌頭、shock 看到什麼呆住、flat 放空、sleep 張著嘴睡著 */
const FUR = '#30313b', PINK = '#e59a94';
function catHead(k, { cap, mic, mood = 'blep', snow }) { // (0,0) 是臉的中心
  const fur = p => { k.mask(p, FUR); k.wash(p, INK, { a: .55, blur: 4, rag: .5 }); k.line(p, { w: 3.2, closed: true, passes: 2 }); };
  // 大耳朵，左右歪得不太一樣
  if (cap) for (const s of [-1, 1]) { fur([[s * 22, -18], [s * 40, -41], [s * 50, -38], [s * 35, 2]]); k.mask([[s * 31, -18], [s * 43, -34], [s * 36, -8]], '#b9776c'); }
  else for (const s of [-1, 1]) { const o = s < 0 ? 5 : 0; fur([[s * 7, -20], [s * (21 + o), -54 + o], [s * (31 + o), -55 + o], [s * 35, -6]]); k.mask([[s * 16, -24], [s * (25 + o), -46 + o], [s * 30, -16]], '#b9776c'); }
  fur([[-34, 0], [-29, -20], [-12, -28], [12, -28], [29, -20], [34, 0], [28, 18], [10, 27], [-10, 27], [-28, 18]]);
  // 額頭到鼻子細細歪歪的白條紋，下面接圓圓的白嘴邊
  const w = [[5, -27], [10, -26], [8, -14], [6, -3], [20, 5], [25, 14], [12, 26], [-10, 27], [-24, 16], [-20, 6], [-6, -1], [0, -12]]; k.mask(w); k.line(w, { w: 1.2, closed: true, a: .6 });
  for (const s of [-1, 1]) {
    const x = s * 15.5, y = -5 + (s < 0 ? 1 : -1), r = (mood === 'shock' ? 9.6 : 8.6) + (s < 0 ? .7 : -.5);
    if (mood === 'sleep') { k.line([[x - 8, y], [x, y + 5], [x + 8, y]], { w: 2.4, color: '#c9cad2', a: 1 }); continue; }
    k.mask(Ink.ell(x, y, r, r, 14), '#dcd45a'); k.wash(Ink.ell(x, y + 2, r * .8, r * .6), '#7f9a3a', { a: .55, blur: 1.5 });
    const q = mood === 'shock' ? [0, 0, 2.6] : mood === 'flat' ? [s * 2.4, 1.6, 3.7] : s < 0 ? [2.6, 1.8, 3.9] : [-1.6, -2.4, 3.9]; // 兩眼各看各的
    k.blot(Ink.ell(x + q[0], y + q[1], q[2], q[2] * 1.1, 10)); k.mask(Ink.ell(x + q[0] + 1.3, y + q[1] - 1.5, 1.1, 1.1, 6)); k.oval(x, y, r, r, { w: 1.5 });
    if (mood === 'flat') { const l = [[x - r - 1, y - 1], [x - r, y - r - 1], [x + r, y - r - 1], [x + r + 1, y - 1]]; k.box(l, FUR); k.line([l[0], [x, y], l[3]], { w: 2.4 }); }
  }
  k.blot([[-5, 5], [1, 4], [7, 5], [1, 11]], { color: PINK, a: 1 }); k.line([[-5, 5], [1, 11], [7, 5]], { w: 1, a: .6 });
  const lip = (a, b) => { k.line([[1, 11], [0, 15], [-6, 18], [-12, a]], { w: 1.8 }); k.line([[1, 11], [2, 15], [8, 18], [14, b]], { w: 1.8 }); };
  if (mood === 'blep') { const t = [[3, 16], [11, 17], [12, 23], [8, 27], [3, 24]]; k.mask(t, PINK); k.line([t[0], t[4], t[3], t[2], t[1]], { w: 1.5 }); k.line([[7.4, 19], [7.6, 23]], { w: 1, a: .6 }); lip(15, 16); }
  else if (mood === 'shock') { lip(17, 17); k.blot(Ink.ell(1, 21, 3, 3.6, 8), { color: '#6d2b2b', a: 1 }); }
  else if (mood === 'flat') lip(20, 20);
  else { const m = [[-9, 15], [1, 13], [11, 15], [8, 24], [1, 27], [-6, 24]]; k.mask(m, '#8a3a3c'); k.mask([[-3, 20], [7, 19], [6, 25], [1, 26]], PINK); k.line(m, { w: 1.6, closed: true }); k.mask([[-7, 14.6], [-3, 14], [-4.6, 20]]); k.line([[-7, 15], [-4.6, 20], [-3, 14.4]], { w: .9 }); }
  for (const s of [-1, 1]) { for (const d of [-5, 0, 5]) k.line([[s * 17, 11 + d * .5], [s * 36, 7 + d], [s * 56, 9 + d * 2.4]], { w: 1.3, taper: .1, color: '#8b8d98' }); if (!cap) for (const d of [0, 5]) k.line([[s * 15, -16], [s * (22 + d), -30], [s * (34 + d), -36 + d]], { w: 1.1, taper: .1, color: '#a5a7b0' }); }
  if (snow) { const p = [[-20, -26], [-12, -38], [2, -42], [16, -37], [21, -26], [8, -23], [-8, -24]]; k.mask(p); k.line(p, { w: 2, closed: true }); }
  if (cap) k.at(0, -5, 1, () => {
    const h = [[-29, -17], [-38, -36], [0, -53], [38, -36], [29, -17], [0, -13]]; k.mask(h); k.wash(h, C.indigo, { a: 1, blur: 1.5 }); k.line(h, { w: 3, closed: true, passes: 2 }); k.blot([[-28, -18], [0, -14], [28, -18], [22, -11], [0, -8], [-22, -11]]);
    k.line([[-29, -21], [0, -17], [29, -21]], { w: 3.4, color: C.amber }); k.at(0, -34, 1, () => wlLogo(k, 9.6, { color: '#ffd27a' }));
  });
  if (mic) { for (const s of [-1, 1]) { k.mask(Ink.ell(s * 34, -1, 6, 10, 9), '#565965'); k.oval(s * 34, -1, 6, 10, { w: 2.6 }); } k.line([[-35, 8], [-34, 26], [-24, 31], [-14, 28]], { w: 2.6 }); k.blot(Ink.ell(-11, 27, 4.6, 3.4, 8)); }
}
/* 四腳朝天，頭在右邊 */
function catFlop(k, { scarf, mood = 'sleep' }) {
  const fur = p => { k.mask(p, FUR); k.wash(p, INK, { a: .6, blur: 6, rag: .7 }); k.line(p, { w: 3.6, closed: true, passes: 2 }); };
  const leg = (x0, y0, x1, y1, r) => {
    k.line([[x0, y0], [(x0 + x1) / 2 + 3, (y0 + y1) / 2], [x1, y1]], { w: 19, color: INK, a: 1, taper: 1, wob: .5 }); k.line([[x0, y0], [(x0 + x1) / 2 + 3, (y0 + y1) / 2], [x1, y1]], { w: 14, color: FUR, a: 1, taper: 1, wob: .5 });
    k.at(x1, y1, 1, () => { const p = [[-8, 6], [-11, -8], [-6, -17], [6, -17], [11, -8], [8, 6]]; k.mask(p); k.line(p, { w: 2.6, closed: true, passes: 2 }); k.mask(Ink.ell(0, -5, 4.6, 3.8, 8), PINK); for (const x of [-5.4, 0, 5.4]) k.mask(Ink.ell(x, -11.6 - (x ? 0 : 1.4), 1.9, 2.2, 7), PINK); }, { rot: r });
  };
  k.line([[-58, -12], [-90, -6], [-112, -18], [-116, -40]], { w: 14, color: INK, a: 1, taper: .6 }); k.line([[-114, -28], [-116, -42]], { w: 11, color: PAPER, a: 1, taper: .7, wob: .5 });
  leg(-30, -40, -20, -86, .25); leg(38, -42, 52, -84, .5);
  fur([[-66, -14], [-70, -38], [-46, -58], [0, -55], [44, -54], [60, -30], [50, -4], [0, 2], [-46, 2]]);
  const b = [[-40, -54], [0, -55], [48, -52], [58, -36], [30, -30], [0, -34], [-28, -40]]; k.mask(b); k.line(b, { w: 1.3, closed: true, a: .6 }); k.hatch(-12, -46, 26, -42, 5, 7, 3, { w: 1.3 });
  leg(-52, -40, -66, -82, -.35); leg(18, -42, 8, -80, -.3); k.loose(-8, -26, 90, 30, 2);
  if (scarf) { const t = [[56, -12], [40, 2], [52, 6], [68, -6]], s = [[48, -58], [62, -58], [70, -30], [66, -4], [54, -4], [56, -30]]; for (const q of [t, s]) { k.mask(q); k.wash(q, C.rust, { a: 1, blur: 1.5 }); k.line(q, { w: 2.6, closed: true }); } }
  k.at(90, -36, 1, () => catHead(k, { mood }), { rot: 1.9 });
}
function cat(k, { pose = 'sit', cap = false, scarf = true, look = 0, mic = false, mood = 'blep', tilt = .13, snow = false } = {}) {
  if (pose === 'flop') return catFlop(k, { scarf });
  const fur = p => { k.mask(p, FUR); k.wash(p, INK, { a: .6, blur: 6, rag: .7 }); k.line(p, { w: 3.6, closed: true, passes: 2 }); }, white = p => { k.mask(p); k.line(p, { w: 1.3, closed: true, a: .6 }); };
  const leg = (x, y) => { k.line([[x, y], [x + 1, -6]], { w: 13, color: FUR, a: 1, taper: 1, wob: .6 }); k.line([[x - 7, y + 4], [x - 6, -8]], { w: 2.2 }); k.line([[x + 7, y + 4], [x + 7, -8]], { w: 2.2 }); const p = [[x - 7, -12], [x + 7, -13], [x + 13, -4], [x + 10, 1], [x - 7, 1]]; k.mask(p); k.line(p, { w: 2.4, closed: true }); };
  const tail = (p, tip) => { k.line(p, { w: 14, color: INK, a: 1, taper: .6 }); k.line(tip, { w: 11, color: PAPER, a: 1, taper: .7, wob: .5 }); };
  let hx, hy;
  if (pose === 'sit') {
    hx = 14; hy = -118 + look;
    tail([[-34, -8], [-66, -6], [-84, -26], [-76, -52]], [[-81, -40], [-77, -52]]); fur([[-10, -98], [-32, -70], [-48, -32], [-44, -4], [-10, 2], [26, 0], [38, -30], [36, -72], [28, -98]]); k.line([[-14, -44], [2, -26], [-2, -2]], { w: 2.4, color: '#6b6d78' });
    leg(10, -44); leg(28, -44); white([[4, -100], [30, -100], [33, -66], [24, -36], [14, -38], [6, -64]]); k.hatch(12, -72, 24, -50, 4, 2, 9, { w: 1.3 });
  } else {
    hx = 38; hy = -102 + look;
    tail([[-60, -66], [-84, -90], [-88, -124], [-74, -146]], [[-82, -138], [-73, -147]]); leg(-46, -46); leg(12, -46); fur([[-68, -70], [-50, -84], [-10, -82], [24, -88], [42, -72], [36, -42], [8, -34], [-34, -36], [-64, -42]]); leg(-32, -40); leg(28, -44);
    white([[20, -84], [44, -78], [42, -52], [32, -40], [22, -52]]); k.line([[-46, -72], [-34, -54], [-38, -42]], { w: 2.4, color: '#6b6d78' });
  }
  k.loose(-6, -58, 50, 38, 2);
  if (scarf) { const y = hy + 24, s = [[hx - 24, y - 2], [hx, y + 5], [hx + 24, y - 2], [hx + 23, y + 9], [hx, y + 16], [hx - 23, y + 9]], t = [[hx - 17, y + 8], [hx - 24, y + 34], [hx - 10, y + 38], [hx - 5, y + 12]]; for (const q of [t, s]) { k.mask(q); k.wash(q, C.rust, { a: 1, blur: 1.5 }); k.line(q, { w: 2.6, closed: true }); } }
  k.at(hx, hy, 1, () => catHead(k, { cap, mic, mood, snow }), { rot: tilt });
}

function suitcase(k, w, h, color, { tag = true } = {}) {
  const b = [[-w / 2, -h], [0, -h - 3], [w / 2, -h], [w / 2 + 3, -h / 2], [w / 2, 0], [0, 3], [-w / 2, 0], [-w / 2 - 3, -h / 2]];
  k.mask(b); k.wash(b, color, { a: .85, blur: 3 }); k.wash([[-w / 2, -h * .4], [w / 2, -h * .35], [w / 2, 0], [-w / 2, 0]], C.packD, { a: .4, blur: 4 }); k.line([[-w / 2, -h], [w / 2, -h], [w / 2, 0], [-w / 2, 0], [-w / 2, -h]], { w: 4, passes: 2, straight: true });
  k.line([[-14, -h], [-12, -h - 14], [12, -h - 14], [14, -h]], { w: 4 }); for (const x of [-w * .28, w * .28]) { k.line([[x, -h], [x + 1, 0]], { w: 3 }); k.line([[x + 7, -h], [x + 8, 0]], { w: 2 }); } k.hatch(-w / 2 + 4, -8, w / 2 - 14, -6, 9, 9, -14, { w: 1.4 });
  badge(k, 0, -h * .48, Math.min(24, h * .25));
  if (tag) { k.line([[14, -h], [44, -h + 12]], { w: 1.6 }); const t = [[40, -h + 11], [52, -h + 15], [48, -h + 37], [35, -h + 33]]; k.mask(t); k.line(t, { w: 2, closed: true }); }
}

function birch(k, x, y, h, w, { bare = true } = {}) {
  k.mask([[x - w / 2, y], [x - w * .32, y - h], [x + w * .3, y - h], [x + w / 2, y]]); k.wash([[x, y], [x, y - h], [x + w * .32, y - h], [x + w / 2, y]], C.blue, { a: .5, blur: 6 });
  k.line([[x - w * .55, y], [x - w * .4, y - h * .5], [x - w * .32, y - h]], { w: 3.4, passes: 2 }); k.line([[x + w * .6, y + 4], [x + w * .42, y - h * .5], [x + w * .3, y - h]], { w: 6, passes: 2 });
  for (let i = 0; i < h / 26; i++) { const yy = y - 14 - i * 26 + k.rnd(6), s = k.r() < .5; k.line([[x + (s ? -w * .4 : w * .4), yy], [x + k.rnd(w * .1), yy + 6], [x + (s ? w * .1 : -w * .1), yy + 2]], { w: k.rnd(1.5, 5) }); if (i % 2) k.oval(x, yy, w * .42, 7, { w: 1.3, a: .7, wob: 3 }); }
  if (bare) for (let i = 0; i < 5; i++) { const s = i % 2 ? 1 : -1, yy = y - h * (.55 + i * .1), l = k.rnd(50, 110); k.line([[x + s * w * .3, yy], [x + s * l * .6, yy - l * .3], [x + s * l, yy - l * .8]], { w: 3.5, taper: .1 }); k.line([[x + s * l * .6, yy - l * .3], [x + s * l * .95, yy - l * .32]], { w: 2, taper: .1 }); }
}

function plane(k) { // 小飛機，機頭朝右，長約 200
  const b = [[-100, -8], [-70, -20], [40, -26], [84, -12], [98, 2], [70, 14], [-40, 14], [-90, 4]];
  const tail = [[-96, -8], [-112, -52], [-88, -50], [-62, -18]]; k.mask(tail); k.wash(tail, C.rust, { a: .9, blur: 2 }); k.line(tail, { w: 3, closed: true }); k.at(-90, -35, 1, () => wlLogo(k, 17, { color: PAPER, ring: false }), { rot: .1 });
  k.mask(b); k.wash([[-90, 0], [70, 2], [60, 14], [-40, 14]], C.blue, { a: .7, blur: 3 }); k.line(b, { w: 3.6, closed: true, passes: 2 });
  const w = [[0, 2], [-46, 46], [-24, 48], [40, 4]]; k.mask(w); k.wash(w, C.coat, { a: .9, blur: 2 }); k.line(w, { w: 3.2, closed: true, passes: 2 });
  k.line([[66, -16], [70, -6], [90, -5]], { w: 2.4 }); for (let i = 0; i < 6; i++) k.oval(-48 + i * 17, -8, 4, 5, { w: 1.8 });
}
