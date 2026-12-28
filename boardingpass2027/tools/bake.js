/* node tools/bake.js [名稱前綴…]：把 scenes.js 的插圖輸出成 assets/*.webp（需要 playwright） */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.error(e.message));
  await p.goto('file://' + path.join(__dirname, 'index.html'));
  const want = process.argv.slice(2);
  for (const n of await p.evaluate(() => Object.keys(SC))) {
    if (want.length && !want.some(w => n.startsWith(w))) continue;
    const t = Date.now(), u = await p.evaluate(n => SC[n]().c.toDataURL('image/webp', .86), n), buf = Buffer.from(u.split(',')[1], 'base64');
    fs.writeFileSync(path.join(__dirname, '../assets', n + '.webp'), buf); console.log(n, (buf.length / 1024 | 0) + 'KB', Date.now() - t + 'ms');
  }
  await b.close();
})();
