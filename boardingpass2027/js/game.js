{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const trip = { nick: '旅人', bags: [], seeds: [], weather: null, broadcast: '' };
  let page = $('#p-night'), passFile = null, busy = false;

  async function turnTo(id) {
    const next = $(id); if (next === page) return;
    page.classList.add('leave'); await wait(calm ? 0 : 350);
    page.hidden = true; page.classList.remove('leave'); next.hidden = false; page = next;
    scrollTo(0, 0); next.querySelector('h1,h2').focus({ preventScroll: true });
  }
  /* 同一時間只跑一段動畫，避免連點 */
  const once = fn => async e => { e?.preventDefault(); if (busy) return; busy = true; try { await fn(e); } finally { busy = false; } };

  // 字數上限：等注音／拼音選完字再截，才不會打到一半被切掉
  const seg = window.Intl?.Segmenter && new Intl.Segmenter('zh-Hant'), letters = s => seg ? [...seg.segment(s)].map(x => x.segment) : [...s];
  const trim = i => { const a = letters(i.value), m = +i.dataset.max; if (a.length > m) i.value = a.slice(0, m).join(''); };
  for (const i of $$('input')) {
    i.addEventListener('input', e => e.isComposing || trim(i)); i.addEventListener('compositionend', () => trim(i));
    i.addEventListener('keydown', e => { // 按 Enter 先跳下一格
      if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229) return;
      const all = [...i.form.querySelectorAll('input')], n = all[all.indexOf(i) + 1]; if (n) { e.preventDefault(); n.focus(); }
    });
  }
  const val = id => { trim($(id)); return $(id).value.trim(); };
  const nudge = (form, msg, focus) => { form.querySelector('.nudge').textContent = msg; if (focus) $(focus).focus(); };

  // 序幕
  $('#f-night').addEventListener('submit', once(async () => { trip.nick = val('#nick') || '旅人'; await turnTo('#p-fire'); }));

  // 第一幕：字條飛進壁爐
  const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .72]; };
  function sparks([x, y]) {
    for (let i = 0; i < 16; i++) {
      const s = document.body.appendChild(Object.assign(document.createElement('i'), { className: 'spark' })); s.style.left = x + 'px'; s.style.top = y + 'px';
      const dx = (Math.random() - .5) * 170, dy = -70 - Math.random() * 170;
      s.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(.2)`, opacity: 0 }], { duration: 800 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)' }).finished.then(() => s.remove());
    }
  }
  $('#f-fire').addEventListener('submit', once(async e => {
    const ids = ['#bag1', '#bag2', '#bag3'].filter(i => val(i)); if (!ids.length) return nudge(e.target, '先寫下一件想留在這裡的行李。', '#bag1');
    nudge(e.target, ''); trip.bags = ids.map(val); document.activeElement?.blur();
    if (!calm) {
      scrollTo({ top: 0, behavior: 'smooth' }); await wait(450);
      const fire = $('#hearth');
      await Promise.all(ids.map(async (id, n) => {
        await wait(n * 900);
        const r = $(id).getBoundingClientRect(), el = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'slip', textContent: trip.bags[n] })), b = el.getBoundingClientRect();
        $(id).style.visibility = 'hidden';
        const [fx, fy] = center(fire), x0 = Math.max(8, Math.min(r.left, innerWidth - b.width - 8)), y0 = Math.min(r.top, innerHeight - 50), x1 = fx - b.width / 2, y1 = fy - b.height / 2, side = n % 2 ? -46 : 46;
        await el.animate([
          { transform: `translate(${x0}px,${y0}px)`, opacity: 1 },
          { transform: `translate(${(x0 + x1) / 2 + side}px,${(y0 + y1) / 2 - 20}px) rotate(${side / 6}deg)`, opacity: 1, offset: .5 },
          { transform: `translate(${x1}px,${y1 - 30}px) rotate(${-side / 8}deg) scale(.85)`, opacity: 1, filter: 'none', offset: .8 },
          { transform: `translate(${x1}px,${y1}px) scale(.35)`, opacity: 0, filter: 'sepia(1) saturate(6) brightness(.8)' },
        ], { duration: 2100, easing: 'ease-in-out', fill: 'forwards' }).finished;
        el.remove(); fire.classList.add('fed'); sparks([fx, fy]); setTimeout(() => fire.classList.remove('fed'), 500);
      }));
      await wait(700);
    }
    $('#f-fire').hidden = true; $('#burnt').hidden = false; $('#burnt .big').focus({ preventScroll: true });
  }));
  $('#to-seeds').addEventListener('click', once(() => turnTo('#p-seeds')));

  // 第二幕：種子發光、收進行囊
  const seedEls = $$('.seed'), seedIds = ['#seed1', '#seed2', '#seed3'];
  seedIds.forEach((id, n) => $(id).addEventListener('input', () => seedEls[n].classList.toggle('on', !!$(id).value.trim())));
  $('#f-seeds').addEventListener('submit', once(async e => {
    const empty = seedIds.filter(i => !val(i)); if (empty.length) return nudge(e.target, empty.length === 3 ? '為三顆種子各寫下幾個字吧。' : `還有 ${empty.length} 顆種子在等你。`, empty[0]);
    nudge(e.target, ''); trip.seeds = seedIds.map(val); document.activeElement?.blur();
    if (!calm) {
      scrollTo({ top: 0, behavior: 'smooth' }); await wait(450);
      for (const s of seedEls) {
        s.classList.add('lit'); await wait(650);
        const a = s.parentNode.getBoundingClientRect(), r = s.getBoundingClientRect(), dx = a.left + a.width * .5 - (r.left + r.width / 2), dy = a.top + a.height * .635 - (r.top + r.height / 2);
        await s.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${dy * .2 - 30}px) rotate(20deg)`, offset: .4 }, { transform: `translate(${dx}px,${dy}px) rotate(50deg) scale(.3)`, opacity: 1, offset: .92 }, { transform: `translate(${dx}px,${dy + 8}px) scale(.2)`, opacity: 0 }], { duration: 1000, easing: 'ease-in', fill: 'forwards' }).finished;
      }
      await wait(500);
    }
    await turnTo('#p-sky');
  }));

  // 第三幕：天氣四選一
  for (const w of WEATHERS) {
    const b = document.createElement('button'); b.className = 'card'; b.id = 'w-' + w.id;
    b.append(Object.assign(new Image(), { src: `assets/weather-${w.id}.webp`, alt: '' }), Object.assign(document.createElement('span'), { textContent: w.name }));
    b.addEventListener('click', once(async () => {
      trip.weather = w; b.classList.add('picked'); $('#cards').classList.add('done');
      $('#t-img').src = `assets/weather-${w.id}.webp`; $('#t-img').alt = `旅人和大雁走在${w.name}裡`; $('#t-name').textContent = w.name; $('#t-trait').textContent = w.trait; $('#t-guide').textContent = w.guide;
      await wait(calm ? 0 : 550); await turnTo('#p-trait'); b.classList.remove('picked'); $('#cards').classList.remove('done');
    }));
    $('#cards').append(b);
  }
  $('#repick').addEventListener('click', once(() => turnTo('#p-sky')));

  // 彩蛋：隨機抽一張機長廣播，同時在背後畫登機證
  let drawing;
  const paint = async () => {
    const c = await drawPass(trip), url = c.toDataURL('image/jpeg', .93), w = trip.weather;
    passFile = await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('無法產生圖片')), 'image/jpeg', .93));
    $('#pass').src = url;
    $('#pass').alt = `FLIGHT 2027，旅人：${trip.nick}。已化為養分：${trip.bags.join('、')}。三顆種子：${trip.seeds.join('、')}。旅途天氣：${w.name}。${w.traitShort}2027 指引：${w.guide}一月微行動：${w.action}機長廣播：${trip.broadcast}${CLOSING}`;
  };
  $('#to-radio').addEventListener('click', once(async () => {
    trip.broadcast = BROADCASTS[Math.floor(Math.random() * BROADCASTS.length)];
    $('#r-text').textContent = trip.broadcast; $('#r-temp').hidden = !BROADCASTS_ARE_PLACEHOLDER;
    drawing = paint(); drawing.catch(() => {}); await turnTo('#p-radio');
  }));
  $('#to-pass').addEventListener('click', once(async () => {
    const b = $('#to-pass'); b.disabled = true;
    try { await drawing; await turnTo('#p-pass'); }
    catch (err) { console.error(err); b.textContent = '網路不太穩，再試一次'; drawing = paint(); drawing.catch(() => {}); return; }
    finally { b.disabled = false; }
    b.textContent = '收下登機證';
  }));

  // 下載：手機優先叫出分享面板（可存到相簿），其他情況直接存檔
  const NAME = '2027-boarding-pass.jpg', note = t => { $('#save-note').textContent = t; };
  $('#save').addEventListener('click', once(async () => {
    try {
      if (window.claude?.use) { const d = await window.claude.use('downloads'); if (d) { await d.save({ filename: NAME, data: passFile }); return; } }
      const f = new File([passFile], NAME, { type: 'image/jpeg' });
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); return; }
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(passFile), download: NAME }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      note('如果沒有開始下載，請長按圖片儲存');
    } catch (err) { if (err?.name !== 'AbortError') note('這個瀏覽器不能直接下載，請長按圖片儲存'); }
  }));
  $('#again').addEventListener('click', once(async () => {
    $('#f-fire').hidden = false; $('#burnt').hidden = true; for (const i of $$('input')) { i.value = ''; i.style.visibility = ''; }
    for (const s of seedEls) { s.getAnimations().forEach(a => a instanceof CSSAnimation || a.cancel()); s.classList.remove('on', 'lit'); }
    await turnTo('#p-night');
  }));

  // 先把後面的圖抓好，翻頁才不會空白
  addEventListener('load', () => { for (const s of ['scene-hearth', 'flames', 'scene-satchel', 'scene-captain', 'sprout']) new Image().src = `assets/${s}.webp`; });
}
