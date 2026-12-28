/* 白光店裡的東西：照店內照片的特徵畫，(0,0) 都在底部中央 */
/* 黑色圓頂吊燈，(0,0) 是燈口中央，cord 是電線長度 */
function pendant(k, cord = 200) {
  k.wash(Ink.ell(0, 60, 120, 90), '#ffd98a', { a: .5, blur: 36, rag: .5 }); k.line([[0, -96], [1, -96 - cord / 2], [0, -96 - cord]], { w: 3.4, wob: .8, taper: 1 });
  const d = [[-76, 0], [-70, -28], [-46, -54], [-24, -64], [-22, -96], [22, -96], [24, -64], [46, -54], [70, -28], [76, 0]]; k.box(Ink.curve(d, 4)); k.g.save(); k.blot([...d, [0, 4]], { color: '#23242b' }); k.g.restore(); k.wash([[-60, -24], [-36, -50], [-24, -52], [-44, -18]], '#fdfcf9', { a: .3, blur: 5, mode: 'screen' });
  k.mask(Ink.ell(0, 0, 76, 13), '#fff3cd'); k.wash(Ink.ell(0, 3, 56, 7), '#ffc65a', { a: .7, blur: 4 }); k.line(Ink.ell(0, 0, 76, 13), { w: 3, closed: true, passes: 2, wob: 1 });
}
/* 牆上的招牌：標誌、白、White Light、光（字形用 LOGO 原檔，不重畫） */
function wallSign(k, s = 1, color = INK) {
  k.at(0, 0, s, () => { k.at(0, 42, 1, () => wlLogo(k, 42, { color })); wlPath(k, WL.bai, 0, 134, 1.25, color); wlPath(k, WL.whiteLight, 0, 184, 1.25, color, -Math.PI / 2); wlPath(k, WL.guang, 0, 234, 1.25, color); });
}
function sofa(k, w) {
  const h = 150, B = [[-w / 2 + 14, -60], [-w / 2 + 16, -h], [0, -h - 8], [w / 2 - 16, -h], [w / 2 - 14, -60]], S = [[-w / 2 + 20, -84], [w / 2 - 20, -84], [w / 2 - 18, -26], [-w / 2 + 18, -26]], col = '#2f5a8c', dk = '#20385f';
  for (const x of [-1, 1]) k.line([[x * (w / 2 - 34), -24], [x * (w / 2 - 28), 0]], { w: 9, color: C.packD });
  k.mask(B); k.wash(B, col, { a: .95, blur: 6 }); k.line(B, { w: 4, passes: 2, closed: true }); k.line([[2, -h - 4], [0, -90]], { w: 2.6 }); k.box(S); k.wash(S, col, { a: .85, blur: 5 }); k.wash([[-w / 2 + 20, -50], [w / 2 - 20, -48], [w / 2 - 18, -26], [-w / 2 + 18, -26]], dk, { a: .6, blur: 5 }); k.line([...S, S[0]], { w: 4, passes: 2, straight: true }); k.line([[0, -82], [2, -28]], { w: 2.6 });
  for (const x of [-1, 1]) { const A = [[x * (w / 2 - 28), -106], [x * (w / 2), -112], [x * (w / 2 + 6), -60], [x * (w / 2), -20], [x * (w / 2 - 28), -20]]; k.mask(A); k.wash(A, col, { a: .95, blur: 4 }); k.line(A, { w: 4, passes: 2, closed: true }); }
}
function pot(k, w, h, col = '#ece7dc') { const b = [[-w / 2, -h], [w / 2, -h], [w * .38, 0], [-w * .38, 0]]; k.box(b); k.wash(b, col, { a: .8, blur: 3, straight: true }); k.wash([[w * .1, -h], [w / 2, -h], [w * .38, 0], [w * .12, 0]], C.grey, { a: .5, blur: 4 }); k.line([...b, b[0]], { w: 3.4, passes: 2, straight: true }); }
function leaf(k, x, y, l, t, wd = .34, col = '#5f7f3a') { k.at(x, y, 1, () => { const p = [[0, 0], [l * .3, -l * wd], [l * .72, -l * wd * 1.1], [l, 0], [l * .72, l * wd * 1.1], [l * .3, l * wd]]; k.mask(p); k.wash(p, col, { a: .95, blur: 3 }); k.wash([[0, 0], [l * .3, l * wd], [l * .8, l * wd], [l, 0]], '#33501f', { a: .45, blur: 3 }); k.line(p, { w: 2.6, closed: true, passes: 2 }); k.line([[2, 0], [l * .92, 0]], { w: 1.7 }); }, { rot: t }); }
/* 琴葉榕 */
function fig(k, h) { k.line([[0, -50], [6, -h * .55], [0, -h * .92]], { w: 7, color: C.packD }); k.line([[0, -50], [6, -h * .55], [0, -h * .92]], { w: 2 }); for (let i = 0; i < 13; i++) { const y = -h * (.4 + i * .044), s = i % 2 ? 1 : -1; leaf(k, 2, y, h * k.rnd(.19, .26), s > 0 ? k.rnd(-.9, -.1) : Math.PI + k.rnd(.1, .9), .36, i % 3 ? '#5f7f3a' : '#7c9a4a'); } leaf(k, 0, -h * .9, h * .2, -1.5); pot(k, h * .24, 66); }
/* 小盆栽 */
function plant(k, n = 6) { for (let i = 0; i < n; i++) leaf(k, 0, -28, k.rnd(30, 46), -Math.PI / 2 + (i - (n - 1) / 2) * .48, .3, i % 2 ? '#7c9a4a' : '#5f7f3a'); pot(k, 36, 30); }
const glass = (k, h = 34) => { k.box([[-12, -h], [12, -h], [10, 0], [-10, 0]]); k.wash([[-10, -h * .6], [10, -h * .6], [9, 0], [-9, 0]], C.blue, { a: .35, blur: 2 }); k.line([[-12, -h], [-10, 0], [10, 0], [12, -h]], { w: 2.4, straight: true }); k.oval(0, -h, 12, 3, { w: 1.8 }); };
const cup = (k, col = '#fdfcf9') => { const b = [[-17, -24], [17, -24], [14, -5], [7, 0], [-7, 0], [-14, -5]]; k.line([[15, -19], [25, -17], [22, -7], [13, -6]], { w: 3 }); k.mask(b); if (col !== '#fdfcf9') k.wash(b, col, { a: .85, blur: 2 }); k.line(b, { w: 2.6, closed: true }); };
const bag = k => { const b = [[-19, 0], [-20, -44], [-12, -62], [12, -62], [20, -44], [19, 0]]; k.box(b); k.wash(b, '#d8b27c', { a: .8, blur: 2 }); k.line([...b, b[0]], { w: 2.6, straight: true }); k.at(0, -26, 1, () => wlLogo(k, 11)); };
/* 牆上層架：每層是一串畫法 */
function shelf(k, w, rows, gap = 92) { rows.forEach((r, i) => { const y = i * gap; r.forEach((f, j) => k.at(-w / 2 + (j + .5) * w / r.length, y - 5, 1, () => f(k))); const b = [[-w / 2, y - 5], [w / 2, y - 6], [w / 2, y + 7], [-w / 2, y + 7]]; k.box(b); k.wash(b, C.packD, { a: .95, blur: 2, straight: true }); k.line([...b, b[0]], { w: 3, passes: 2, straight: true }); for (const s of [-1, 1]) k.line([[s * w * .38, y + 7], [s * w * .38, y + 30], [s * w * .38 - s * 16, y + 8]], { w: 3 }); }); }
/* 木托盤：玻璃壺、白瓷小杯、豆子資訊卡 */
function tray(k) {
  const t = [[-132, -14], [132, -14], [146, 14], [-146, 14]]; k.box(t); k.wash(t, '#8a5230', { a: .95, blur: 3, straight: true }); k.line([...t, t[0]], { w: 4, passes: 2, straight: true }); k.line([[-146, 14], [-142, 22], [142, 22], [146, 14]], { w: 4 });
  k.at(-34, 0, 1, () => { const v = [[-22, -104], [24, -104], [26, -80], [52, -30], [44, 0], [-40, 0], [-48, -30], [-24, -80]]; k.line([[24, -92], [66, -88], [68, -50], [48, -40]], { w: 6, passes: 2 }); k.mask(v); k.wash([[-34, -56], [36, -56], [48, -28], [40, -3], [-36, -3], [-44, -28]], '#a83c17', { a: .95, blur: 3 }); k.wash([[-30, -44], [-6, -48], [-10, -12], [-34, -14]], '#f08a35', { a: .55, blur: 6 }); k.line(v, { w: 3.6, closed: true, passes: 2 }); k.line([[-24, -104], [-36, -108]], { w: 4 }); k.oval(0, -104, 24, 6, { w: 2.4 }); });
  k.at(58, 4, 1, () => { const c = [[-26, -36], [26, -36], [20, -8], [8, 0], [-8, 0], [-20, -8]]; k.mask(c); k.wash([[4, -34], [25, -34], [18, -6], [4, -2]], C.grey, { a: .4, blur: 3 }); k.line(c, { w: 3.4, closed: true, passes: 2 }); k.mask(Ink.ell(0, -36, 26, 8)); k.wash(Ink.ell(0, -35, 20, 5), '#d0601f', { a: 1, blur: 1 }); k.oval(0, -36, 26, 8, { w: 2.8 }); steam(k, 0, -48, 38); });
  const c = [[82, -30], [126, -34], [130, -4], [88, -2]]; k.box(c, '#fff4d2'); k.line([...c, c[0]], { w: 2.4, straight: true }); for (const y of [-24, -17, -10]) k.line([[92, y], [114, y - 2]], { w: 1.4 });
}
/* 黑色折疊高腳椅（背面） */
function stool(k, h = 170) { const b = [[-44, -h], [-38, -h - 12], [38, -h - 12], [44, -h], [42, -h + 34], [-42, -h + 34]]; for (const s of [-1, 1]) { k.line([[s * 40, -h + 20], [s * 46, -40], [s * 52, 0]], { w: 6 }); k.line([[s * 36, -h + 74], [s * -30, 0]], { w: 4 }); } k.mask(b, '#2b2c34'); k.line(b, { w: 4, closed: true, passes: 2 }); k.line([[-30, -h - 3], [30, -h - 3]], { w: 2.4, color: '#8d92a0' }); k.line([[-40, -h + 74], [40, -h + 74]], { w: 11 }); }
/* 門口的灌木 */
function bush(k, x, y, w, h, col = '#5f7f3a') { const p = Array.from({ length: 11 }, (_, i) => { const t = Math.PI + i / 10 * Math.PI; return [x + Math.cos(t) * w / 2 * k.rnd(.86, 1.1), y + Math.sin(t) * h * k.rnd(.8, 1.1)]; }); k.mask(p); k.wash(p, col, { a: .85, blur: 7, rag: .8 }); k.wash([[x - w * .4, y], [x, y - h * .5], [x + w * .4, y]], '#33501f', { a: .5, blur: 8, rag: .8 }); for (let i = 0; i < w * h / 420; i++) { const t = k.rnd(Math.PI, 6.283), r = Math.sqrt(k.r()) * .9; k.scribble(x + Math.cos(t) * w / 2 * r - 9, y + Math.sin(t) * h * r, 20, 11, 1.5, { w: k.rnd(1.2, 2.6) }); } }
/* 垂掛的方形燈箱招牌 */
function lightbox(k) { const b = [[-62, -66], [62, -68], [64, 66], [-61, 68]]; k.box(b, '#fff8e2'); k.line([...b, b[0]], { w: 3.6, passes: 2, straight: true }); k.at(0, -32, 1, () => wlLogo(k, 20)); wlPath(k, WL.bai, 0, 9, .56, INK); wlPath(k, WL.guang, 0, 40, .56, INK); }

/* 白光店門口 1200x680，weather 決定天色與前景 */
function doorway(k, { glow = '#f9d58c', deep = false, body } = {}) {
  // 牆與石板簷
  const slab = (y0, y1, n) => { const b = [[14, y0], [1186, y0], [1186, y1], [14, y1]]; k.box(b); k.wash(b, '#c9b8ad', { a: .55, blur: 4, straight: true }); k.line([...b, b[0]], { w: 3.6, passes: 2, straight: true }); for (let i = 1; i < n; i++) k.line([[14 + i * 1172 / n, y0], [14 + i * 1172 / n + 3, y1]], { w: 2 }); };
  const wall = [[26, 232], [1174, 232], [1174, 596], [26, 596]]; k.box(wall); k.wash(wall, '#cdbcb0', { a: .6, blur: 5, straight: true });
  slab(92, 122, 7);
  const S = [[26, 122], [1174, 122], [1170, 202], [30, 202]]; k.box(S, '#fbfaf4'); k.wash([[30, 180], [1170, 178], [1170, 200], [30, 200]], C.blue, { a: .25, blur: 6 }); k.line([...S, S[0]], { w: 5, passes: 2, straight: true });
  for (const x of [330, 870]) { for (const d of [-190, 190]) k.at(x + d, 162, 1, () => wlLogo(k, 25)); wlPath(k, WL.bai, x - 120, 162, 1.05, INK); wlPath(k, WL.whiteLight, x, 164, 1.7, INK, -Math.PI / 2); wlPath(k, WL.guang, x + 120, 162, 1.05, INK); }
  slab(202, 232, 6);
  // 玻璃窗
  const pane = (x0, x1) => { const b = [[x0, 246], [x1, 246], [x1, 590], [x0, 590]]; k.box(b, '#fff1cf'); k.wash(b, glow, { a: deep ? .95 : .7, blur: 12, straight: true }); k.wash(Ink.ell((x0 + x1) / 2, 400, (x1 - x0) * .4, 90), '#fff6d8', { a: .9, blur: 30, mode: 'screen' }); };
  const frame = (x0, x1) => { k.line([[x0, 246], [x1, 246], [x1, 590], [x0, 590], [x0, 246]], { w: 9, passes: 2, straight: true, color: '#40332f' }); k.line([[x0, 306], [x1, 306]], { w: 6, straight: true, color: '#40332f' }); };
  // 左側的窗：簾子拉開、燈亮著，看得到牆上的標誌與座位
  pane(44, 250); k.wash([[60, 262], [240, 262], [244, 580], [60, 580]], '#fff8df', { a: .6, blur: 26, mode: 'screen' });
  k.at(166, 336, .46, () => pendant(k, 100)); k.at(212, 380, .34, () => wallSign(k, 1, '#40332f'));
  k.line([[120, 486], [246, 484]], { w: 6, color: C.pack }); k.line([[150, 488], [148, 590]], { w: 5, color: C.pack }); k.at(158, 482, .8, () => { cup(k); steam(k, 0, -30, 30); });
  { const c = [[50, 254], [50, 254], [104, 254], [104, 254], [98, 360], [76, 440], [92, 588], [92, 588], [50, 588], [50, 588]]; k.mask(c, '#fffdf4'); k.wash([[50, 300], [66, 300], [62, 590], [50, 590]], C.grey, { a: .35, blur: 4 }); k.line(c, { w: 3, closed: true, passes: 2 }); for (const x of [62, 74, 88]) k.line([[x, 256], [x - 2, 360], [62 + (x - 62) * .4, 440], [x - 4, 586]], { w: 1.8, a: .7 }); k.line([[50, 440], [80, 446]], { w: 6, color: C.rust }); }
  frame(44, 250);
  pane(262, 520); frame(262, 520); k.line([[391, 306], [391, 590]], { w: 11, straight: true, color: '#40332f' }); for (const s of [-1, 1]) { k.line([[391 + s * 14, 400], [391 + s * 26, 404], [391 + s * 26, 470], [391 + s * 14, 474]], { w: 4, color: '#8d92a0' }); }
  for (const [x0, x1, l] of [[532, 700, [590, 654]], [812, 1080, [880, 948, 1016]]]) { pane(x0, x1); for (const x of l) k.at(x, 350, .34, () => pendant(k, 160)); k.line([[x0 + 10, 500], [x1 - 10, 498]], { w: 5, color: C.pack }); for (let i = 0; i < 3; i++) k.at(x0 + 36 + i * (x1 - x0 - 60) / 2.4, 500, .6, () => i === 1 ? plant(k, 5) : bag(k)); frame(x0, x1); }
  for (const [x0, x1] of [[704, 808], [1086, 1168]]) { const b = [[x0, 234], [x1, 234], [x1, 594], [x0, 594]]; k.box(b); k.wash(b, '#c9b8ad', { a: .6, blur: 4, straight: true }); k.line([...b, b[0]], { w: 3.6, passes: 2, straight: true }); const m = (x0 + x1) / 2, l = [[m - 15, 246], [m + 15, 246], [m + 15, 306], [m - 15, 306]]; k.box(l, '#ffe7a6'); k.wash(l, C.coat, { a: .7, blur: 3, straight: true }); k.line([...l, l[0]], { w: 3, straight: true }); }
  k.at(756, 384, 1, () => lightbox(k));
  // 地面
  const G = [[0, 594], [1200, 594], [1200, 680], [0, 680]]; k.box(G); body?.ground?.();
  for (let r = 0; r < 4; r++) for (let i = 0; i < 24; i++) { const x = i * 52 + (r % 2) * 26 + k.rnd(4), y = 610 + r * 18; if (k.r() < .62) k.line([[x, y], [x + 24, y + k.rnd(1.5)], [x + 46, y]], { w: k.rnd(1, 2.2), a: .5 }); }
  // 植栽
  bush(k, 640, 602, 170, 62); bush(k, 900, 602, 190, 74, '#6d8f45'); bush(k, 1060, 604, 130, 54); bush(k, 786, 606, 110, 104);
  k.at(570, 606, 1, () => fig(k, 250)); k.at(1140, 606, 1, () => fig(k, 270)); for (const [x, s] of [[74, 1.5], [130, 1.2], [184, 1.6], [236, 1.1]]) k.at(x, 604, s, () => plant(k, 6));
  for (let i = 0; i < 12; i++) { const x = k.rnd(840, 1100), y = k.rnd(566, 598); k.mask(Ink.ell(x, y, 5, 4.4, 7), '#d9607a'); k.oval(x, y, 5, 4.4, { w: 1.4 }); }
}
