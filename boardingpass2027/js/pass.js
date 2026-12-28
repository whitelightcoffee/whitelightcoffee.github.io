/* 把登機證畫成一張 1080 寬的直式圖片 */
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('圖片載入失敗：' + src)); i.src = src; });

async function drawPass({ nick, bags, seeds, weather, broadcast }) {
  const W = 1080, M = 88, IW = W - M * 2, INK = '#1b1d26', SOFT = '#5d606b', RUST = '#a8401f', PAPER = '#fdfcf9';
  const HAND = "'Journey Hand','Journey Text','Kaiti TC',cursive", TEXT = "'Journey Text','PingFang TC','Microsoft JhengHei',sans-serif";
  const everything = [nick, ...bags, ...seeds, ...Object.values(weather), broadcast, CAPTAIN, CLOSING, '白光咖啡FLIGHT 2027｜旅人：已化為養分隨身攜帶的三顆種子旅途天氣與指引〈〉特質機長廣播'].join('');
  // 字型是切塊的，畫布不會自己等，要先載好
  await Promise.all(["40px 'Journey Hand'", "40px 'Journey Text'"].map(f => document.fonts.load(f, everything).catch(() => {})));
  const [sky, sprout, captain, logo] = await Promise.all([`assets/weather-${weather.id}.webp`, 'assets/sprout.webp', 'assets/scene-captain.webp', 'assets/logo.webp'].map(loadImg));

  const c = document.createElement('canvas'); c.width = W; c.height = 4200;
  const g = c.getContext('2d'); g.fillStyle = PAPER; g.fillRect(0, 0, W, c.height); g.textBaseline = 'alphabetic';
  let y = 0;
  const wrap = (str, w) => {
    const out = []; let line = '';
    for (const t of str.match(/[A-Za-z0-9'’-]+|——|[\s\S]/gu) || []) {
      if (g.measureText(line + t).width <= w || !line) { line += t; continue; }
      if (/^[，。、！？：；」』）〉～…]/.test(t)) { out.push(line + t); line = ''; continue; } // 標點掛在行尾
      const open = line.match(/[「『（〈]$/); if (open) line = line.slice(0, -1);
      out.push(line); line = (open ? open[0] : '') + t.trimStart();
    }
    if (line) out.push(line); return out;
  };
  const put = (s, x, yy, bold) => { g.fillText(s, x, yy); if (bold) { g.lineWidth = bold; g.strokeStyle = g.fillStyle; g.lineJoin = 'round'; g.strokeText(s, x, yy); } };
  const para = (s, { size = 32, lh = 1.62, font = TEXT, color = INK, x = M, w = IW, bold = 0, align = 'left' } = {}) => {
    g.font = `${size}px ${font}`; g.fillStyle = color;
    for (const l of wrap(s, w)) { y += size * lh; put(l, align === 'center' ? x + (w - g.measureText(l).width) / 2 : x, y - size * (lh - 1) * .5 - size * .12, bold); }
  };
  const label = s => para(s, { size: 28, lh: 1.5, color: RUST });
  const wob = (n, a) => Math.sin(n * 12.9898) * a;
  const inkLine = (pts, w) => { for (let p = 0; p < 2; p++) { g.beginPath(); pts.forEach(([a, b], i) => { const q = [a + wob(i + p * 7 + a, 2.4), b + wob(i * 3 + p * 5 + b, 2.4)]; i ? g.lineTo(...q) : g.moveTo(...q); }); g.lineWidth = p ? w * .4 : w; g.strokeStyle = INK; g.lineCap = g.lineJoin = 'round'; g.stroke(); } };
  const tear = () => { // 撕線
    y += 34; g.setLineDash([3, 17]); g.lineCap = 'round'; g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.moveTo(M - 14, y); g.lineTo(W - M + 14, y); g.stroke(); g.setLineDash([]); notches.push(y); y += 30;
  };
  const notches = [];

  // 1 標題列
  g.fillStyle = '#33415f'; g.fillRect(34, 34, W - 68, 128);
  g.fillStyle = PAPER; g.font = `54px ${TEXT}`; put('FLIGHT 2027', M - 14, 118, 1.6);
  let ns = 46; const who = '旅人：' + nick; do g.font = `${ns}px ${HAND}`; while (g.measureText(who).width > 440 && (ns -= 2) > 24);
  put(who, W - M + 14 - g.measureText(who).width, 115, 1.3);
  g.globalAlpha = .6; g.fillRect(516, 72, 2, 52); g.globalAlpha = 1;
  const iw = W - 68, ih = 500, sh = 1200 * ih / iw; g.drawImage(sky, 0, 900 - sh - 38, 1200, sh, 34, 162, iw, ih); { const f = g.createLinearGradient(0, 102 + ih, 0, 162 + ih); f.addColorStop(0, 'rgba(253,252,249,0)'); f.addColorStop(1, PAPER); g.fillStyle = f; g.fillRect(34, 102 + ih, iw, 62); } y = 162 + ih + 16;

  // 2 已化為養分
  label('已化為養分'); y += 4;
  g.font = `42px ${HAND}`;
  { let x = M, h = 58; y += h; for (const b of bags) { let s = 42; g.font = `${s}px ${HAND}`; while (g.measureText(b).width > IW) g.font = `${--s}px ${HAND}`; const w = g.measureText(b).width; if (x > M && x + w > W - M) { x = M; y += h; } g.fillStyle = '#85878f'; put(b, x, y - 14, .6); g.lineWidth = 2.6; g.strokeStyle = '#85878f'; g.beginPath(); g.moveTo(x - 6, y - 26 + wob(w, 2)); g.quadraticCurveTo(x + w / 2, y - 30, x + w + 6, y - 27); g.stroke(); x += w + 48; } }
  y += 18;
  // 3 三顆種子
  label('隨身攜帶的三顆種子'); y += 6;
  for (const s of seeds) { let z = 60; g.font = `${z}px ${HAND}`; while (g.measureText(s).width > IW - 74 && z > 30) g.font = `${z -= 2}px ${HAND}`; y += 84; g.drawImage(sprout, M - 6, y - 70, 58, 65); g.fillStyle = INK; put(s, M + 72, y - 18, 1.7); }
  tear();
  // 4 天氣與指引
  label('旅途天氣與指引');
  para(`〈${weather.name}〉`, { size: 64, lh: 1.45, font: HAND, bold: 1.8, x: M - 26 }); y += 6;
  para(weather.traitShort, { size: 34, lh: 1.55 }); y += 14;
  label('2027 指引'); para(weather.guide);
  // 5 機長廣播
  y += 36; const by = y, bx = M - 20, bw = IW + 40, tx = M + 206, tw = IW - 216;
  const measure = () => { g.font = `46px ${HAND}`; return wrap(broadcast, tw).length * 46 * 1.55; };
  const bh = Math.max(250, 26 + 42 + measure() + 34);
  g.fillStyle = '#fbeccb'; g.fillRect(bx, by, bw, bh); g.save(); g.beginPath(); g.rect(bx, by, 206, bh); g.clip(); const ch = bh, cw = 206, cs = 600; g.globalCompositeOperation = 'multiply'; const srcH = 640, srcW = srcH * cw / ch; g.drawImage(captain, 700 - srcW / 2, 200, srcW, srcH, bx, by, cw, ch); g.restore();
  inkLine([[bx, by], [bx + bw / 2, by], [bx + bw, by], [bx + bw, by + bh], [bx + bw / 2, by + bh], [bx, by + bh], [bx, by]], 4);
  y = by + 26; para('機長廣播｜' + CAPTAIN, { size: 28, lh: 1.5, color: RUST, x: tx, w: tw }); para(broadcast, { size: 46, lh: 1.55, font: HAND, bold: .8, x: tx, w: tw });
  y = by + bh + 34;
  // 6 結尾
  para('晴天讓你看見風景，', { size: 42, lh: 1.5, font: HAND, bold: 1, align: 'center' });
  para('但雨、風、烈日與寒夜，', { size: 42, lh: 1.5, font: HAND, bold: 1, align: 'center' });
  para('才會讓你的三顆種子真正長大。', { size: 42, lh: 1.5, font: HAND, bold: 1, align: 'center' });
  // 白光的登機章
  g.save(); g.translate(W - M - 62, y - 104); g.rotate(-.16); g.globalAlpha = .88; g.drawImage(logo, -62, -62, 124, 124); g.font = `25px ${TEXT}`; g.fillStyle = RUST; put('白光咖啡', -g.measureText('白光咖啡').width / 2, 96, .6); g.restore();
  y += 76;

  const H = Math.ceil(y), o = document.createElement('canvas'); o.width = W; o.height = H; const og = o.getContext('2d'); og.drawImage(c, 0, 0);
  // 外框與兩側缺口
  const E = 34; og.strokeStyle = INK; og.lineJoin = 'round';
  for (let p = 0; p < 2; p++) {
    og.lineWidth = p ? 1.8 : 5; const d = p * 4; og.beginPath(); og.moveTo(E - d, E + d);
    og.lineTo(W - E + d, E - d); for (const n of notches) { og.lineTo(W - E + d, n - 26); og.arc(W - E + d, n, 26, -Math.PI / 2, Math.PI / 2, true); }
    og.lineTo(W - E - d, H - E + d); og.lineTo(E + d, H - E - d); for (const n of [...notches].reverse()) { og.lineTo(E - d, n + 26); og.arc(E - d, n, 26, Math.PI / 2, -Math.PI / 2, true); } og.closePath(); og.stroke();
  }
  return o;
}
