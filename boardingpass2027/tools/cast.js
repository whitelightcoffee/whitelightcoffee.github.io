/* 角色與道具（原創）：黃外套旅人、同行的大雁 */
const C = { coat: '#e0a02c', coatD: '#a86a1c', rust: '#b5482a', pack: '#8a6242', packD: '#5b4030', blue: '#7d93b0', indigo: '#33415f', grey: '#8d92a0', skin: '#e9b08c', beak: '#e07f2a', olive: '#8b8a45', amber: '#f0a63c', ember: '#e2622a' };

/* 白光咖啡的吊燈標誌：照 icon-512.png 描的比例，(0,0) 是圓心，r 是外圈半徑。標誌不加手繪抖動，保持原樣 */
function wlLogo(k, r, { color = INK, bulb = color, ring = true, cord = 0 } = {}) {
  const s = r / 178, g = k.g, m = k.m; g.save(); g.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]); g.scale(s, s); g.fillStyle = g.strokeStyle = color;
  if (ring) { g.lineWidth = 13; g.beginPath(); g.arc(0, 0, 171.5, 0, 7); g.stroke(); }
  g.fillRect(-4.5, (ring ? -172 : -124) - cord, 8, (ring ? 56 : 8) + cord);
  g.beginPath(); g.moveTo(-1, -124); g.lineTo(3, -120); g.lineTo(24, -75); g.quadraticCurveTo(62, -66, 80, -44); g.quadraticCurveTo(92, -20, 104, 39); g.quadraticCurveTo(2, -7, -99, 39); g.quadraticCurveTo(-88, -22, -72, -48); g.quadraticCurveTo(-52, -68, -20, -75); g.lineTo(-5, -108); g.lineTo(-5, -120); g.fill();
  g.fillStyle = bulb; g.beginPath(); g.moveTo(-64, 39); g.quadraticCurveTo(4, 18, 71, 39); g.bezierCurveTo(58, 74, 34, 94, 4, 94); g.bezierCurveTo(-26, 94, -54, 74, -64, 39); g.fill(); g.restore();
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

/* 大雁：腳底在 (0,0)，高約 140，面向右。wings 張開、cap 機長帽 */
function goose(k, { cap = false, scarf = true, look = 0, legs = true, mic = false } = {}) {
  if (legs) for (const x of [-6, 14]) { k.line([[x, -34], [x + 1, -4]], { w: 5, color: C.beak }); k.line([[x, -34], [x + 1, -3]], { w: 1.6 }); k.line([[x - 8, 1], [x + 1, -4], [x + 15, 1], [x - 8, 2]], { w: 3, color: '#b9581b' }); }
  const hy = -142 + look, body = [[-86, -78], [-58, -84], [-16, -90], [14, -86], [28, -104], [26, -126], [30, hy - 6], [46, hy - 15], [60, hy - 7], [62, hy + 5], [50, hy + 13], [46, -112], [52, -82], [42, -48], [10, -30], [-34, -38], [-64, -58]];
  k.mask(body); k.wash([[-86, -78], [-30, -90], [16, -84], [30, -60], [0, -42], [-50, -52]], C.grey, { a: .6, blur: 4 }); k.wash([[24, -80], [28, -120], [32, hy - 6], [48, hy - 13], [60, hy], [46, hy + 14], [42, -110], [46, -86]], '#6d5a4e', { a: .7, blur: 2 });
  k.wash([[-60, -76], [0, -84], [18, -66], [-14, -52]], '#6d5a4e', { a: .5, blur: 4 });
  k.line(body, { w: 3.8, passes: 2, closed: true });
  k.line([[8, -80], [22, -64], [4, -50], [-36, -56], [-76, -76]], { w: 3 }); for (let i = 0; i < 4; i++) k.line([[2 - i * 14, -76 + i], [-4 - i * 15, -64 + i], [-22 - i * 14, -60 + i * -2]], { w: 2 });
  k.hatch(-70, -72, -92, -78, 4, -10, -4, { w: 2.4 }); k.hatch(30, -50, 44, -76, 5, -8, 5, { w: 1.3 });
  k.loose(-6, -62, 56, 32, 2); k.loose(20, -84, 30, 34, 1);
  const bk = [[59, hy - 5], [76, hy + 1], [83, hy + 6], [74, hy + 9], [59, hy + 7]]; k.mask(bk); k.wash(bk, C.beak, { a: 1, blur: 1 }); k.line(bk, { w: 2.4, closed: true }); k.line([[60, hy + 3], [78, hy + 5]], { w: 1.5 });
  k.blot(Ink.ell(50, hy - 1, 3.2, 3.6, 7)); k.mask(Ink.ell(51, hy - 2, 1, 1, 6));
  if (scarf) { const s = [[23, -112], [36, -106], [48, -112], [50, -100], [36, -94], [22, -100]], t = [[26, -102], [14, -84], [16, -70], [27, -72], [34, -96]]; for (const q of [t, s]) { k.mask(q); k.wash(q, C.rust, { a: 1, blur: 1.5 }); k.line(q, { w: 2.6, closed: true }); } }
  if (cap) {
    const h = [[24, hy - 14], [20, hy - 32], [42, hy - 42], [66, hy - 30], [62, hy - 13]]; k.mask(h); k.wash(h, C.indigo, { a: 1, blur: 1.5 }); k.line(h, { w: 3, closed: true, passes: 2 });
    k.blot([[52, hy - 14], [66, hy - 14], [78, hy - 7], [60, hy - 9]]); k.line([[25, hy - 17], [44, hy - 19], [63, hy - 16]], { w: 3.4, color: C.amber }); k.at(45, hy - 29, 1, () => wlLogo(k, 8.4, { color: '#ffd27a' }));
  }
  if (mic) { k.line([[34, hy - 14], [30, hy + 2], [40, hy + 18], [66, hy + 18]], { w: 2.4 }); k.blot(Ink.ell(69, hy + 17, 5, 3.6, 8)); k.blot(Ink.ell(34, hy + 1, 6, 8, 9)); }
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
