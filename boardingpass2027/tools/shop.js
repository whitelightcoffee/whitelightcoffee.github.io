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
