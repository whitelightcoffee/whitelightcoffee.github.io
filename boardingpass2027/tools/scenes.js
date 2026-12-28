/* 每張插圖一個函式，回傳 Ink 畫布 */
const SC = {};
const stone = (k, x, y, w, h) => { const c = [[x + 4, y + 2], [x + w * .5, y - 2], [x + w - 4, y + 3], [x + w, y + h * .5], [x + w - 5, y + h - 2], [x + w * .5, y + h + 2], [x + 3, y + h - 3], [x, y + h * .5]]; k.wash(c, k.r() < .5 ? C.grey : '#b59a86', { a: k.rnd(.25, .55), blur: 5 }); k.line(c, { w: k.rnd(1.8, 3.6), closed: true, wob: 3, passes: k.r() < .4 ? 2 : 1 }); };

/* 壁爐：(0,0) 是爐口底部中央，爐口寬 w 高 h */
function fireplace(k, w, h, { top = 150 } = {}) {
  const s = 74, W = w / 2;
  k.wash([[-W - 150, 40], [-W - 190, -h * .6], [-W - 100, -h - 210], [0, -h - 260], [W + 100, -h - 210], [W + 190, -h * .6], [W + 150, 40]], C.amber, { a: .38, blur: 50, rag: .8 });
  const open = [[-W, 0], [-W, -h * .62], [-W * .7, -h * .92], [0, -h], [W * .7, -h * .92], [W, -h * .62], [W, 0]];
  for (const sd of [-1, 1]) for (let i = 0, y = 0; y < h + 6; i++) { const hh = k.rnd(48, 72), off = i % 2 ? 26 : 0; stone(k, sd < 0 ? -W - s - off : W, -y - hh, s + off, hh); y += hh + 3; }
  for (let i = 0; i < 7; i++) stone(k, -W - 60 + i * (w + 120) / 7, -h - 56 + Math.abs(i - 3) * 3, (w + 120) / 7 - 3, 52);
  k.mask(open, '#f6d9a4'); k.wash(open, '#8a3d1d', { a: .85, blur: 12, rag: .5 }); k.wash([[-W, 0], [-W, -h * .62], [-W * .7, -h * .92], [0, -h], [W * .7, -h * .92], [W, -h * .62], [W, 0], [W * .62, -10], [W * .5, -h * .5], [0, -h * .72], [-W * .5, -h * .5], [-W * .62, -10]], '#241a22', { a: .95, blur: 16, rag: .5 });
  k.line(open, { w: 7, passes: 2 }); k.hatch(-W + 14, -20, -W + 20, -h * .6, 12, 26, -14, { w: 3 }); k.hatch(W - 40, -20, W - 42, -h * .6, 12, 26, 14, { w: 3 });
  // 壁爐架
  const M = [[-W - s - 60, -h - 96], [W + s + 60, -h - 100], [W + s + 56, -h - 64], [-W - s - 54, -h - 60]]; k.box(M); k.wash(M, C.pack, { a: .85, blur: 5, straight: true }); k.line([...M, M[0]], { w: 5, passes: 2, straight: true }); for (let i = 0; i < 3; i++) k.line([[-W - s - 40, -h - 88 + i * 9], [0, -h - 92 + i * 10], [W + s + 40, -h - 92 + i * 9]], { w: 1.5 });
  // 爐床石板
  const B = [[-W - s - 40, 0], [W + s + 40, 0], [W + s + 74, 34], [-W - s - 74, 36]]; k.box(B); k.wash(B, C.grey, { a: .55, blur: 5, straight: true }); k.line([...B, B[0]], { w: 4.5, passes: 2, straight: true });
}
function logs(k, w) { for (const [x, y, r, l] of [[-w * .32, -16, .06, w * .62], [-w * .24, -40, -.16, w * .56], [-w * .3, -30, .22, w * .5]]) k.at(x, y, 1, () => { const b = [[0, -15], [l, -13], [l + 4, 13], [0, 15]]; k.box(b); k.wash(b, C.packD, { a: .95, blur: 3, straight: true }); k.line([...b, b[0]], { w: 4.5, passes: 2, straight: true }); k.oval(2, 0, 8, 14, { w: 3 }); k.oval(2, 0, 3, 6, { w: 2 }); for (let i = 0; i < 4; i++) k.line([[24 + i * l / 5, k.rnd(9)], [24 + i * l / 5 + 30, k.rnd(9)]], { w: 2.4 }); }, { rot: r }); }
function floor(k, y, col = '#a5714a') { k.wash([[30, y + 20], [300, y - 6], [900, y - 10], [1170, y + 24], [1140, y + 130], [700, y + 170], [120, y + 140]], col, { a: .42, blur: 30, rag: .9 }); for (let i = 0; i < 6; i++) { const yy = y + 26 + i * 20, a = 80 + i * 14; k.line([[a + k.rnd(40), yy + k.rnd(5)], [600, yy + k.rnd(6)], [1130 - i * 26 + k.rnd(40), yy + k.rnd(6)]], { w: k.rnd(1, 2.6), taper: .1 }); } }
const boot = (k, x, y) => k.at(x, y, 1, () => { const b = [[-14, -54], [12, -54], [14, -20], [40, -10], [40, 0], [-14, 0]]; k.mask(b); k.wash(b, C.rust, { a: .7, blur: 3 }); k.line(b, { w: 3.6, closed: true, passes: 2 }); });

/* 1 序幕 */
SC['scene-night'] = () => {
  const k = new Ink(1200, 1100, { seed: 11 });
  k.wash([[60, 900], [40, 500], [160, 160], [520, 80], [900, 90], [1150, 260], [1170, 900]], '#f2c06a', { a: .28, blur: 60, rag: 1 });
  floor(k, 900);
  // 黑框落地窗
  k.at(180, 390, 1, () => {
    const W = [[-140, -290], [140, -290], [140, 440], [-140, 440]]; k.box(W); k.wash(W, C.indigo, { a: 1, blur: 8, rag: .3, straight: true }); k.wash([[-138, -286], [138, -286], [138, 60], [0, 110], [-138, 40]], '#1f2a48', { a: .9, blur: 24 }); k.wash([[-138, 440], [-138, 200], [-70, 130], [-10, 200], [60, 120], [138, 190], [138, 440]], '#141b30', { a: .9, blur: 6 });
    k.mask(Ink.ell(74, -196, 34, 34), '#fdf3d3'); k.wash(Ink.ell(82, -190, 22, 24), '#e2c27e', { a: .5, blur: 5 }); k.line(Ink.ell(74, -196, 34, 34), { w: 2, closed: true }); for (let i = 0; i < 30; i++) { const r = k.rnd(1.2, 3.2); k.mask(Ink.ell(k.rnd(126), k.rnd(-270, 120), r, r, 6), '#fff6dc'); }
    k.at(-52, -76, .52, () => plane(k), { rot: -.16 }); k.line([[-108, -62], [-132, -56]], { color: '#fff6dc', w: 2 });
    k.line([...W, W[0]], { w: 14, passes: 2, straight: true }); k.line([[-140, -140], [140, -140]], { w: 9, straight: true }); k.line([[0, -140], [0, 440]], { w: 9, straight: true });
  });
  k.at(462, 92, 1.12, () => wallSign(k)); k.at(700, 196, .9, () => pendant(k, 260)); k.at(1010, 150, .72, () => pendant(k, 260));
  k.at(850, 912, 1, () => { fireplace(k, 350, 390); logs(k, 350); });
  // 壁爐架小物
  k.at(690, 418, 1, () => { const b = [[-20, 0], [-24, -40], [0, -54], [24, -40], [20, 0]]; k.mask(b); k.wash(b, C.blue, { a: .8, blur: 3 }); k.line(b, { w: 3.4, closed: true, passes: 2 }); for (let i = -2; i < 3; i++) { k.line([[i * 4, -50], [i * 12, -86], [i * 20, -116 + Math.abs(i) * 10]], { w: 2.4 }); k.wash(Ink.ell(i * 20, -118 + Math.abs(i) * 10, 9, 12), C.olive, { a: .8, blur: 2 }); k.oval(i * 20, -118 + Math.abs(i) * 10, 8, 11, { w: 2 }); } });
  k.at(1000, 414, 1, () => { const b = [[-40, 0], [-40, -70], [40, -70], [40, 0]]; k.box(b); k.wash(b, C.coat, { a: .6, blur: 3, straight: true }); k.line([...b, b[0]], { w: 4, straight: true, passes: 2 }); k.oval(0, -36, 26, 26, { w: 3 }); k.line([[0, -36], [-2, -56]], { w: 3 }); k.line([[0, -36], [-10, -48]], { w: 3 }); });
  k.at(850, 416, .82, () => pourOver(k));
  // 沉重的行李與旅人
  k.at(330, 930, 1, () => fig(k, 400)); k.at(176, 966, 1, () => sofa(k, 310)); k.at(190, 884, 1, () => suitcase(k, 134, 80, C.rust), { rot: -.05 }); k.at(92, 1034, 1, () => suitcase(k, 160, 98, '#c79a63'));
  k.at(478, 1000, 1.36, () => traveler(k, { pack: 1.3, lean: 26 })); k.at(630, 1016, 1.1, () => cat(k));
  k.grass(300, 420, 1012, 0); k.scribble(420, 1018, 120, 10, 4); k.scribble(600, 1030, 90, 8, 3);
  return k;
};
/* 2 壁爐近景 */
SC['scene-hearth'] = () => {
  const k = new Ink(1200, 1100, { seed: 23 });
  k.wash([[40, 1000], [40, 420], [240, 100], [620, 50], [980, 110], [1160, 440], [1160, 1000]], '#f2b75a', { a: .34, blur: 60, rag: 1 }); floor(k, 930);
  k.at(600, 930, 1.45, () => { fireplace(k, 400, 400); logs(k, 400); });
  k.at(300, 208, 1.25, () => plant(k)); k.at(440, 208, 1.1, () => pourOver(k)); k.at(570, 206, 1.4, () => cup(k)); k.at(640, 206, 1.4, () => cup(k, C.rust)); k.at(750, 206, 1, () => beanBag(k)); k.at(850, 206, .94, () => beanBag(k)); k.at(945, 206, 1.1, () => plant(k, 5));
  k.at(172, 1046, 1.3, () => cat(k, { pose: 'flop' })); k.at(510, 1044, 1.02, () => tray(k));
  k.at(1060, 1030, 1.05, () => { suitcase(k, 150, 96, C.blue); }); boot(k, 930, 1046); boot(k, 965, 1056);
  return k;
};
/* 火焰：每一格重畫一次，播放時像手翻動畫 */
const flame = f => {
  const k = new Ink(520, 480, { paper: false, seed: 300 + f * 17 }), base = 440;
  const tongue = (x, w, h, col, a, ink) => { const s = k.rnd(w * .35), p = [[x - w / 2, base], [x - w * .56, base - h * .3], [x - w * .22 + s * .5, base - h * .62], [x + s, base - h * k.rnd(.92, 1.06)], [x + w * .2 + s * .3, base - h * .56], [x + w * .54, base - h * .26], [x + w / 2, base]]; k.wash(p, col, { a, blur: 7, rag: .45, edge: .2, dry: .12 }); if (ink) k.line(p, { w: ink, wob: 4, color: '#4a1c12', a: .8, passes: 2, taper: .15 }); };
  k.wash([[60, base], [40, 280], [150, 120], [260, 50], [370, 120], [480, 280], [460, base]], '#ffb347', { a: .35, blur: 40, rag: .6 });
  tongue(150, 130, 210, '#e2622a', 1, 3); tongue(370, 130, 230, '#e2622a', 1, 3); tongue(258, 200, 360, '#e8702a', 1, 4);
  tongue(200, 110, 220, '#f5a02f', 1, 2.4); tongue(320, 110, 240, '#f5a02f', 1, 2.4); tongue(262, 110, 190, '#ffd76a', 1, 2); tongue(262, 60, 110, '#fff3c4', 1);
  for (let i = 0; i < 9; i++) { const r = k.rnd(2, 5); k.blot(Ink.ell(k.rnd(90, 430), k.rnd(20, 250), r, r, 6), { color: '#ef7a2a', a: .9 }); }
  return k;
};
SC['flames'] = () => { const c = Object.assign(document.createElement('canvas'), { width: 2340, height: 360 }), g = c.getContext('2d'); for (let f = 0; f < 6; f++) g.drawImage(flame(f).c, f * 390, 0, 390, 360); return { c }; };
/* 3 空出來的行囊 */
SC['scene-satchel'] = () => {
  const k = new Ink(1200, 1100, { seed: 37 });
  k.wash([[50, 860], [40, 300], [240, 110], [600, 70], [960, 110], [1160, 300], [1150, 860]], '#f7dca4', { a: .42, blur: 60, rag: 1 });
  k.at(62, 172, .8, () => pendant(k, 240)); k.at(1138, 172, .8, () => pendant(k, 240));
  k.at(214, 440, 1, () => shelf(k, 330, [[k => plant(k), bag, bag, bag, k => plant(k, 4)], [glass, glass, cup, k => cup(k, C.rust), k => cup(k, C.blue), glass, glass], [cup, cup, k => cup(k, '#6b7f93'), cup, cup, k => cup(k, C.coat)]])); k.at(992, 440, 1, () => shelf(k, 320, [[glass, glass, glass, k => plant(k, 5), bag, bag], [cup, cup, k => cup(k, C.olive), glass, glass, cup], [glass, glass, glass, cup, cup, glass, glass]]));
  k.at(214, 1082, 1.4, () => traveler(k, { pack: 0, arm: 'hold' })); k.box([[130, 1070], [310, 1070], [310, 1100], [130, 1100]]);
  const T = [[10, 868], [1190, 868], [1200, 912], [0, 914]], F = [[36, 912], [1164, 912], [1150, 1080], [50, 1080]];
  k.box(F); k.wash(F, '#3a3634', { a: .85, blur: 14, rag: .7, straight: true }); for (let x = 60; x < 1150; x += 26) k.line([[x, 918], [x + k.rnd(2), 1062 + k.rnd(8)]], { w: 2.4 });
  k.box(T); k.wash(T, '#d99a55', { a: .9, blur: 4, straight: true }); k.line([...T, T[0]], { w: 5, passes: 2, straight: true }); for (let i = 0; i < 9; i++) { const x = k.rnd(60, 1000), y = k.rnd(878, 904); k.line([[x, y], [x + 60, y + 1], [x + k.rnd(90, 180), y]], { w: 1.5, a: .6 }); }
  for (const x of [230, 600, 970]) k.at(x, 1096, .92, () => stool(k, 142));
  k.at(1090, 884, .74, () => tray(k));
  k.at(600, 892, .84, () => { // 打開的背包
    const back = [[-190, -330], [-120, -400], [0, -424], [130, -400], [196, -330], [180, -290], [-180, -290]]; k.mask(back); k.wash(back, C.packD, { a: .85, blur: 8 }); k.line(back, { w: 6, closed: true, passes: 2 });
    const inn = Ink.ell(0, -300, 178, 46); k.mask(inn, '#f7dda6'); k.wash(inn, '#3a2620', { a: .9, blur: 14, rag: .3 }); k.wash(Ink.ell(0, -290, 90, 20), C.amber, { a: .5, blur: 16 });
    const b = [[-184, -304], [-100, -268], [0, -258], [104, -268], [186, -304], [226, -180], [214, -40], [120, 6], [0, 12], [-126, 6], [-216, -40], [-228, -180]]; k.mask(b); k.wash(b, C.pack, { a: .95, blur: 8 }); k.wash([[-222, -130], [-90, -110], [-60, 0], [-206, -20]], C.packD, { a: .55, blur: 20 }); k.wash([[60, -240], [200, -260], [216, -60], [120, -20]], '#c98a4a', { a: .5, blur: 26 });
    k.line(b, { w: 7, closed: true, passes: 2, wob: 4 }); k.oval(0, -300, 182, 46, { w: 4 });
    const pk = [[-110, -170], [110, -174], [122, -50], [0, -34], [-120, -46]]; k.mask(pk); k.wash(pk, C.coat, { a: .8, blur: 6 }); k.line(pk, { w: 5, closed: true, passes: 2 }); k.line([[-114, -138], [0, -122], [114, -142]], { w: 3.6 }); k.at(0, -84, 1, () => wlLogo(k, 34)); k.hatch(-206, -160, -200, -40, 12, 44, 12, { w: 2.4 }); k.hatch(150, -70, 200, -180, 9, 26, 22, { w: 2.2 });
    for (const s of [-1, 1]) { k.line([[s * 150, -280], [s * 156, -140], [s * 146, -20]], { w: 9 }); k.oval(s * 154, -160, 16, 14, { w: 4 }); }
  });
  k.at(880, 894, 1.4, () => cat(k, { mood: 'wow', gaze: [1.6, .8], tilt: 0 }), { flip: true });
  return k;
};
/* 種子 */
const seed = (n, fn) => SC['seed-' + n] = () => { const k = new Ink(300, 340, { paper: false, seed: 60 + n }); k.at(150, 180, 1, () => fn(k)); return k; };
const fill = (k, p, c, o) => { k.mask(p); k.wash(p, c, { a: 1, blur: 4, rag: .3, ...o }); };
seed(1, k => { const b = [[0, -112], [50, -30], [62, 40], [30, 96], [-10, 104], [-52, 66], [-58, 6], [-34, -58]]; fill(k, b, C.coat); k.wash([[-54, 0], [-20, -40], [-14, 90], [-50, 60]], C.coatD, { a: .6, blur: 8 }); k.line(b, { w: 7, closed: true, passes: 2, wob: 3 }); for (const x of [-26, 0, 26]) k.line([[x * .3, -88], [x * 1.1, 10], [x * .8, 84]], { w: 6 }); });
seed(2, k => { // 咖啡豆
  const b = [[8, -100], [54, -62], [66, 6], [44, 72], [-6, 100], [-52, 64], [-66, -4], [-44, -70]]; fill(k, b, '#8a5230'); k.wash([[-60, 0], [-34, -60], [-20, 40], [-10, 92], [-50, 60]], C.packD, { a: .7, blur: 10 }); k.line(b, { w: 7, closed: true, passes: 2, wob: 3 });
  k.line([[10, -94], [-14, -52], [12, -6], [-14, 44], [-2, 92]], { w: 10 }); k.line([[22, -84], [0, -50], [26, -6], [0, 44], [10, 84]], { w: 3 }); k.hatch(36, -40, 40, 50, 6, 14, 6, { w: 2.6 });
});
seed(3, k => { const b = [[-30, 34], [6, 22], [30, 52], [20, 92], [-14, 102], [-40, 76]]; const w = [[4, 26], [-20, -40], [10, -112], [58, -130], [74, -90], [58, -20], [26, 44]]; fill(k, w, '#d98a5a'); k.wash([[0, 0], [10, -100], [40, -110], [20, 20]], C.rust, { a: .45, blur: 10 }); k.line(w, { w: 5.5, closed: true, passes: 2, wob: 3 }); for (let i = 0; i < 6; i++) k.line([[14, 20], [6 + i * 9, -40], [8 + i * 12, -104 + i * 8]], { w: 2.4 }); fill(k, b, C.rust); k.line(b, { w: 6.5, closed: true, passes: 2 }); k.hatch(-26, 50, -18, 90, 5, 26, 6, { w: 3 }); });
SC['sprout'] = () => { const k = new Ink(160, 180, { paper: false, seed: 91 }); k.line([[80, 168], [78, 120], [82, 78]], { w: 9, color: '#4f6b2c' }); for (const s of [-1, 1]) { const l = [[82, 80], [80 + s * 24, 34], [80 + s * 66, 22], [80 + s * 62, 58], [80 + s * 30, 82]]; fill(k, l, '#86a33f'); k.line(l, { w: 5, closed: true, passes: 2 }); k.line([[82, 80], [80 + s * 54, 36]], { w: 3 }); } k.line([[44, 168], [80, 162], [120, 169]], { w: 5 }); return k; };

/* 4 四種天氣 1200x900，主角放中央 */
const ground = (k, col, col2, y = 760) => { k.wash([[20, y + 20], [300, y - 30], [640, y - 10], [940, y - 34], [1180, y + 14], [1130, y + 110], [600, y + 130], [90, y + 100]], col, { a: .5, blur: 34, rag: 1 }); k.wash([[160, y + 30], [460, y], [760, y + 30], [600, y + 90], [240, y + 90]], col2, { a: .4, blur: 26, rag: 1 }); };
const pair = (k, o, g) => { k.at(560, 806, 1.32, () => traveler(k, o)); k.at(g.x || 720, 818, 1.12, () => cat(k, { pose: 'stand', ...g })); };
SC['weather-rain'] = () => {
  const k = new Ink(1200, 900, { seed: 41 });
  k.wash([[40, 330], [120, 90], [420, 50], [800, 40], [1120, 110], [1170, 340], [900, 440], [360, 430]], '#8fa3bf', { a: .7, blur: 60, rag: 1 }); k.wash([[160, 200], [420, 90], [700, 160], [980, 100], [1080, 230], [700, 290], [300, 300]], '#66789a', { a: .6, blur: 40, rag: 1 });
  for (const [x, y] of [[230, 170], [520, 120], [860, 150]]) { k.line([[x - 110, y + 50], [x - 90, y - 10], [x - 30, y - 30], [x + 20, y - 50], [x + 80, y - 20], [x + 130, y + 20], [x + 120, y + 56]], { w: 4, passes: 2, wob: 5 }); k.scribble(x - 80, y + 40, 160, 24, 5, { w: 2 }); }
  birch(k, 170, 770, 540, 74); birch(k, 1040, 760, 500, 66); birch(k, 270, 740, 400, 44); ground(k, '#7d8a5a', '#6f86a8');
  for (let i = 0; i < 150; i++) { const x = k.rnd(60, 1160), y = k.rnd(210, 760), l = k.rnd(26, 70); if (x > 430 && x < 760 && y > 270) continue; k.line([[x, y], [x - l * .22, y + l]], { w: k.rnd(1.2, 2.8), color: k.r() < .5 ? '#4b6185' : INK, a: .6, wob: .5, taper: .1 }); }
  k.grass(110, 1100, 790, 60, { h: 44, spread: 20 }); k.wash(Ink.ell(610, 830, 230, 30), '#6f86a8', { a: .6, blur: 10 }); pair(k, { umbrella: true, arm: 'hold', pack: .8 }, { gaze: [-1.6, -1.6], tilt: 0 });
  for (const [x, y, r] of [[420, 846, 50], [820, 850, 60], [640, 866, 40], [900, 820, 30]]) { k.oval(x, y, r, r * .2, { w: 2.2 }); k.oval(x, y, r * .5, r * .1, { w: 1.8 }); }
  k.grass(300, 460, 850, 14, { h: 36 }); k.grass(830, 1000, 840, 14, { h: 36 }); return k;
};
SC['weather-wind'] = () => {
  const k = new Ink(1200, 900, { seed: 42 });
  k.wash([[30, 300], [240, 140], [600, 200], [1000, 80], [1180, 220], [1000, 420], [560, 380], [200, 460]], '#a9bcd6', { a: .55, blur: 60, rag: 1 }); k.wash([[60, 640], [400, 540], [760, 580], [1150, 520], [1160, 700], [600, 740], [80, 740]], '#c9a05a', { a: .4, blur: 50, rag: 1 });
  k.line([[40, 640], [300, 560], [560, 610], [820, 540], [1170, 600]], { w: 2.4, passes: 2 }); ground(k, '#b98d3e', C.rust);
  for (const [y, x0, x1, c] of [[150, 1130, 380, 1], [240, 1000, 90, 0], [330, 1160, 800, 1], [430, 420, 60, 1], [500, 1140, 780, 0], [90, 760, 200, 0]]) { const p = [[x1 + 60, y + 34], [x1 + 10, y + 26], [x1 + 4, y - 14], [x1 + 60, y - 22], [x1 + 120, y], [(x0 + x1) / 2 + 60, y + 16], [x0, y - 10]]; k.line(c ? p : p.slice(3), { w: 3.4, passes: 2, wob: 4, taper: .1 }); }
  for (const x of [1000, 1090]) { const b = x === 1000 ? 1 : .8; k.line([[x, 780], [x - 14, 640], [x - 60 * b, 520], [x - 150 * b, 420]], { w: 14 * b, passes: 2 }); for (let i = 0; i < 9; i++) { const t = i / 9, sx = x - 30 - t * 110 * b, sy = 580 - t * 150; k.line([[sx, sy], [sx - 60, sy - 24 - i * 2], [sx - 130 * b, sy - 14]], { w: 3, taper: .1 }); } }
  for (let i = 0; i < 26; i++) { const x = k.rnd(60, 1150), y = k.rnd(120, 700), s = k.rnd(8, 16), l = [[x, y], [x + s, y - s * .7], [x + s * 2, y], [x + s, y + s * .5]]; if (x > 380 && x < 830 && y > 350) continue; k.wash(l, [C.rust, C.coat, C.olive][i % 3], { a: .95, blur: 1.5 }); k.line(l, { w: 2, closed: true }); }
  k.grass(80, 1130, 800, 110, { h: 66, lean: -1.1, spread: 26 }); pair(k, { lean: 46, scarf: 2, pack: .8 }, { look: 5, mood: 'wow', gaze: [1.6, -.6], tilt: -.04 }); k.grass(150, 1080, 850, 70, { h: 50, lean: -1.2 }); return k;
};
SC['weather-sun'] = () => {
  const k = new Ink(1200, 900, { seed: 43 });
  k.wash([[60, 520], [60, 180], [360, 40], [860, 40], [1150, 200], [1140, 540], [600, 600]], '#ffd27a', { a: .5, blur: 70, rag: 1 });
  k.wash(Ink.ell(850, 200, 170, 160), '#ffb13d', { a: .6, blur: 30, rag: .8 }); k.mask(Ink.ell(850, 200, 92, 92), '#fff0b8'); k.wash(Ink.ell(850, 200, 92, 92), '#ff9a2b', { a: .85, blur: 8 }); for (let i = 0; i < 4; i++) k.oval(850, 200, 92 + k.rnd(7), 92 + k.rnd(7), { w: 3.4, wob: 4 }); k.scribble(790, 220, 110, 60, 6, { w: 2.2, a: .5 });
  for (let i = 0; i < 22; i++) { const t = i / 22 * 6.283, a = 122 + k.rnd(8), b = a + k.rnd(30, 84); k.line([[850 + Math.cos(t) * a, 200 + Math.sin(t) * a], [850 + Math.cos(t) * b, 200 + Math.sin(t) * b]], { w: 4, taper: .15 }); }
  k.line([[40, 640], [280, 590], [600, 630], [900, 580], [1170, 630]], { w: 2.4, passes: 2 }); ground(k, '#d9964a', '#c46a35');
  // 一棵可以躲進去的樹
  k.wash([[60, 420], [70, 240], [200, 130], [380, 150], [470, 290], [430, 420], [240, 470]], C.olive, { a: .9, blur: 26, rag: .9 }); k.wash([[90, 400], [110, 300], [260, 330], [400, 390], [240, 450]], '#4f5a2c', { a: .7, blur: 20, rag: .9 });
  k.line([[232, 780], [246, 620], [238, 440]], { w: 9, passes: 2 }); k.line([[300, 784], [288, 620], [296, 440]], { w: 12, passes: 2 }); k.hatch(250, 760, 250, 480, 14, 36, 8, { w: 3 }); k.line([[250, 500], [180, 420], [130, 370]], { w: 6 }); k.line([[290, 490], [350, 410], [400, 360]], { w: 6 });
  for (let i = 0; i < 46; i++) { const t = k.rnd(0, 6.28), r = Math.sqrt(k.r()); k.scribble(265 + Math.cos(t) * 180 * r, 300 + Math.sin(t) * 140 * r, 44, 26, 2, { w: k.rnd(1.6, 4) }); }
  k.wash(Ink.ell(330, 812, 250, 34), '#6b5a3a', { a: .5, blur: 12, rag: .8 });
  for (const p of [[[480, 856], [540, 872], [620, 862]], [[540, 872], [530, 888]], [[1000, 780], [1040, 806], [1110, 800]]]) k.line(p, { w: 3.4, taper: .1 });
  k.grass(130, 480, 800, 40, { h: 44 }); k.grass(900, 1120, 780, 14, { h: 26 }); pair(k, { pack: .8, arm: 'out' }, { pose: 'flop', x: 770 }); k.at(663, 598, 1.3, () => iced(k)); return k;
};
SC['weather-frost'] = () => {
  const k = new Ink(1200, 900, { seed: 44 });
  k.wash([[30, 600], [30, 150], [300, 30], [900, 30], [1170, 150], [1170, 600], [600, 640]], '#3d4d75', { a: .95, blur: 50, rag: .8 }); k.wash([[80, 360], [120, 100], [600, 60], [1080, 100], [1120, 360], [600, 300]], '#253257', { a: .8, blur: 60, rag: .8 });
  for (let i = 0; i < 70; i++) { const r = k.rnd(1.4, 4); k.mask(Ink.ell(k.rnd(90, 1110), k.rnd(70, 520), r, r, 6), '#fffbe9'); }
  const mo = [[900, 110], [950, 150], [958, 210], [920, 262], [860, 272], [900, 232], [912, 186], [896, 140]]; k.mask(mo, '#fff3cd'); k.line(mo, { w: 2.6, closed: true, passes: 2 });
  k.mask([[0, 660], [260, 590], [560, 640], [860, 580], [1200, 650], [1200, 900], [0, 900]]); k.wash([[20, 700], [300, 640], [620, 690], [900, 630], [1180, 700], [1100, 860], [120, 860]], '#aebfda', { a: .6, blur: 40, rag: 1 }); k.line([[20, 664], [260, 592], [560, 640], [860, 582], [1180, 650]], { w: 3, passes: 2 });
  birch(k, 180, 760, 560, 72); birch(k, 1030, 750, 500, 62); birch(k, 1110, 730, 400, 44);
  for (let i = 0; i < 30; i++) { const x = k.rnd(80, 1120), y = k.rnd(730, 850), r = k.rnd(6, 12); for (let j = 0; j < 3; j++) { const t = j * 1.047 + .3; k.line([[x - Math.cos(t) * r, y - Math.sin(t) * r], [x + Math.cos(t) * r, y + Math.sin(t) * r]], { w: 1.8, color: '#4b6185', wob: .5 }); } }
  // 地底下的種子
  k.grass(100, 1100, 800, 40, { h: 30, colors: [INK, '#4b6185'] }); k.wash(Ink.ell(630, 700, 210, 170), '#ffb84d', { a: .6, blur: 60, rag: .5, mode: 'screen' }); pair(k, { pack: .8, arm: 'hold', snow: true }, { snow: true, mood: 'wow', gaze: [0, -2] });
  k.at(645, 612, .3, () => { wlLogo(k, 178, { ring: false, cord: 10, bulb: '#ffc24a' }); k.line([[-64, 39], [-50, 74], [4, 95], [56, 74], [71, 39]], { w: 8 }); });
  return k;
};
/* 5 機長廣播 */
SC['scene-captain'] = () => {
  const k = new Ink(1200, 1000, { seed: 55 });
  k.wash([[40, 560], [90, 200], [420, 60], [860, 70], [1140, 260], [1150, 600], [700, 720], [200, 700]], '#a9bcd6', { a: .65, blur: 60, rag: 1 }); k.wash([[60, 640], [400, 520], [820, 560], [1150, 480], [1100, 740], [500, 800], [120, 760]], '#f2c07a', { a: .45, blur: 50, rag: 1 });
  k.at(890, 250, 1.35, () => plane(k), { rot: -.14 }); k.line([[730, 282], [600, 320], [470, 316], [380, 260], [440, 200], [500, 262], [420, 350], [250, 390], [90, 380]], { w: 2.6, a: .7, taper: .1 });
  k.at(500, 1090, 4.3, () => cat(k, { cap: true, mic: true }));
  const cl = (x, y, s) => k.at(x, y, s, () => { const c = [[-190, 40], [-170, -20], [-100, -30], [-70, -90], [10, -96], [50, -50], [120, -56], [150, -6], [200, 6], [190, 46], [0, 60]]; k.mask(c); k.wash([[-180, 40], [-60, 0], [80, 10], [190, 40], [0, 58]], C.blue, { a: .55, blur: 16, rag: .8 }); k.line(c.slice(0, 10), { w: 4, passes: 2, wob: 5 }); k.scribble(-120, 24, 220, 20, 6, { w: 2 }); });
  cl(230, 930, 1.3); k.at(930, 830, 2.1, () => mug(k)); cl(900, 950, 1.5); cl(560, 975, 1.2); cl(1040, 560, .5);
  return k;
};
/* 登機證上的章：標誌＋白光，照原檔的直式排法 */
SC['logo'] = () => { const k = new Ink(200, 460, { paper: false }), c = '#a8401f'; k.at(100, 100, 1, () => wlLogo(k, 96, { color: c })); const s = 96 / (21.06 + 1.05); wlPath(k, WL.bai, 100, 283, s * .487, c); wlPath(k, WL.guang, 100, 398, s * .487, c); return k; };
/* 6 登機證上的白光店門口：依選到的天氣變化 */
const door = (seed, fn) => () => { const k = new Ink(1200, 680, { seed }); fn(k); return k; };
const leaving = (k, o, g = {}) => { k.at(400, 648, 1.02, () => traveler(k, { pack: .8, ...o })); k.at(g.x || 528, g.y || 656, .98, () => cat(k, { pose: 'stand', ...g })); };
SC['door-rain'] = door(71, k => {
  k.wash([[0, -30], [1200, -30], [1200, 130], [0, 130]], '#66789a', { a: .8, blur: 24, rag: .9 }); doorway(k, { body: { ground: () => k.wash([[0, 600], [1200, 600], [1200, 690], [0, 690]], '#7f93b0', { a: .75, blur: 8, rag: .5 }) } });
  leaving(k, { umbrella: true, arm: 'hold' }, { gaze: [-1.6, -1.6], tilt: 0 }); for (const [x, y, r] of [[200, 654, 46], [720, 650, 60], [980, 662, 44]]) { k.oval(x, y, r, r * .2, { w: 2.2 }); k.oval(x, y, r * .5, r * .1, { w: 1.6 }); }
  for (let i = 0; i < 150; i++) { const x = k.rnd(0, 1200), y = k.rnd(0, 640), l = k.rnd(22, 54); if ((x > 320 && x < 580 && y > 230) || (y > 60 && y < 205)) continue; k.line([[x, y], [x - l * .22, y + l]], { w: k.rnd(1.2, 2.6), color: k.r() < .6 ? '#4b6185' : '#fdfcf9', a: .6, wob: .5, taper: .1 }); }
});
SC['door-wind'] = door(72, k => {
  k.wash([[0, -30], [1200, -30], [1200, 130], [0, 130]], '#a9bcd6', { a: .75, blur: 24, rag: .9 }); doorway(k, { body: { ground: () => k.wash([[0, 600], [1200, 600], [1200, 690], [0, 690]], '#c9a05a', { a: .6, blur: 8, rag: .5 }) } });
  for (const [x0, x1, y] of [[1180, 640, 56], [560, 60, 34], [1190, 860, 268], [300, 30, 330]]) k.line([[x1 + 50, y + 26], [x1 + 8, y + 20], [x1 + 4, y - 12], [x1 + 60, y - 16], [(x0 + x1) / 2 + 40, y + 12], [x0, y - 8]], { w: 3.4, passes: 2, wob: 3, taper: .1 });
  leaving(k, { scarf: 2, lean: 30 }, { mood: 'wow', gaze: [1.6, -.6], tilt: -.04 }); for (let i = 0; i < 40; i++) { const x = k.rnd(10, 1190), y = k.rnd(20, 670), s = k.rnd(7, 14), l = [[x, y], [x + s, y - s * .7], [x + s * 2, y], [x + s, y + s * .5]]; if ((x > 330 && x < 600 && y > 300) || (y > 105 && y < 212) || (x > 670 && x < 830 && y < 460 && y > 290)) continue; k.mask(l); k.wash(l, [C.rust, C.coat, C.olive][i % 3], { a: 1, blur: 1.2 }); k.line(l, { w: 2, closed: true }); }
});
SC['door-sun'] = door(73, k => {
  k.wash([[0, -30], [1200, -30], [1200, 130], [0, 130]], '#ffd27a', { a: .8, blur: 24, rag: .9 }); k.mask(Ink.ell(1010, 66, 62, 62), '#fff0b8'); k.wash(Ink.ell(1010, 66, 62, 62), '#ff9a2b', { a: .9, blur: 6 }); for (let i = 0; i < 3; i++) k.oval(1010, 66, 62 + k.rnd(4), 62 + k.rnd(4), { w: 3, wob: 3 }); for (let i = 0; i < 17; i++) { const t = Math.PI * (.98 + i / 15), a = 78, b = 100 + k.rnd(0, 34); k.line([[1010 + Math.cos(t) * a, 66 + Math.sin(t) * a], [1010 + Math.cos(t) * b, 66 + Math.sin(t) * b]], { w: 3.6, taper: .15 }); }
  doorway(k, { body: { ground: () => k.wash([[0, 600], [1200, 600], [1200, 690], [0, 690]], '#e0a562', { a: .65, blur: 8, rag: .5 }) } }); k.wash([[260, 240], [620, 240], [900, 640], [520, 640]], '#ffe39a', { a: .35, blur: 30, rag: .3 });
  k.wash(Ink.ell(330, 656, 130, 14), '#6b4a2f', { a: .5, blur: 6 }); leaving(k, { arm: 'out' }, { pose: 'flop', x: 566, y: 632 }); k.at(480, 488, 1.05, () => iced(k));
});
SC['door-frost'] = door(74, k => {
  k.wash([[0, -40], [1200, -40], [1200, 150], [0, 150]], '#253257', { a: 1, blur: 20, rag: .8 }); for (let i = 0; i < 34; i++) { const r = k.rnd(1.3, 3.4); k.mask(Ink.ell(k.rnd(20, 1180), k.rnd(8, 84), r, r, 6), '#fffbe9'); } const mo = [[1080, 14], [1112, 36], [1116, 66], [1092, 88], [1062, 88], [1084, 70], [1090, 42]]; k.mask(mo, '#fff3cd'); k.line(mo, { w: 2.4, closed: true });
  doorway(k, { glow: '#ffbe55', deep: true, body: { ground: () => k.wash([[0, 600], [1200, 600], [1200, 690], [0, 690]], '#aebfda', { a: .6, blur: 8, rag: .5 }) } });
  k.wash([[10, 90], [1190, 90], [1190, 600], [10, 600]], '#7c8fbb', { a: .28, blur: 10, rag: .3, straight: true });
  for (const [x0, x1] of [[50, 246], [266, 516], [536, 696], [816, 1076]]) k.wash([[x0, 252], [x1, 252], [x1, 586], [x0, 586]], '#ffb866', { a: .38, blur: 6, straight: true, mode: 'overlay' });
  for (const [y, x0, x1] of [[93, 10, 1190], [203, 10, 1190]]) { const p = [[x0, y]]; for (let x = x0; x <= x1; x += 59) p.push([x, y - k.rnd(8, 16)]); for (let x = x1; x >= x0; x -= 42) p.push([x, y + k.rnd(2, 12)]); k.mask(p); k.line(p, { w: 2, closed: true, a: .8 }); }
  for (const [x, y, w] of [[640, 546, 120], [900, 534, 140], [1060, 556, 90]]) { const p = [[x - w / 2, y + 12], [x - w * .3, y - 4], [x, y - 10], [x + w * .3, y - 4], [x + w / 2, y + 12], [x + w * .2, y + 7], [x - w * .2, y + 9]]; k.mask(p); k.line(p, { w: 1.6, closed: true, a: .7 }); }
  leaving(k, { arm: 'hold', snow: true }, { snow: true, mood: 'wow', gaze: [0, -2] }); k.at(466, 498, .24, () => { wlLogo(k, 178, { ring: false, cord: 10, bulb: '#ffc24a' }); });
  for (let i = 0; i < 90; i++) { const r = k.rnd(1.6, 4.6); const y = k.rnd(212, 670); k.mask(Ink.ell(k.rnd(10, 1190), y, r, r, 7), '#ffffff'); }
});
