/**
 * 白光 · 2027 過年禮盒預購 — Google Apps Script 後端
 *
 * 安裝步驟（只要做一次）：
 *  1. 新建一份 Google 試算表，命名「2027過年禮盒預購」。
 *  2. 上方選單「擴充功能 → Apps Script」，把這整份程式碼貼上（覆蓋原本內容），存檔。
 *  3. 上方函式選單選「setup」→ 按「執行」，依畫面授權。
 *     → 會自動建立「訂單」「設定」兩個分頁，預設 好年 100、自在豐盛 55，
 *       並產生一組 6 位數「通行碼」（在「設定」分頁 B4）。夥伴第一次開頁面輸入一次即可。
 *       顧客姓名、電話都在後端用通行碼把關：沒有通行碼的人就算拿到網址也看不到任何資料。
 *  4. 右上「部署 → 新增部署作業」→ 類型選「網頁應用程式」
 *     執行身分：我　／　誰可以存取：所有人 → 部署 → 複製「網頁應用程式網址」（…/exec）。
 *  5. 打開 https://whitelightcoffee.github.io/gift2027/ 貼上網址即可（或把網址交給 Claude 寫進頁面）。
 *
 * 之後要改總量、通行碼：直接改「設定」分頁的 B 欄即可，不用重新部署。
 * 有改這支程式碼才需要「部署 → 管理部署作業 → 編輯 → 版本：新版本」。
 */

var ORDER_SHEET = '訂單';
var SETTING_SHEET = '設定';
var BOXES = ['好年', '自在豐盛'];
var CHANNELS = ['網路訊息', '林口門市', '新竹門市'];
var PICKUPS = ['林口自取', '新竹自取', '網購出貨'];
var PAYS = ['未結帳', '門市已結帳', '網購已結帳'];
var STATUSES = ['待取貨', '已取貨', '已取消'];
var REMIT_CHECKS = ['', '未核對', '已核對'];
var BAG = '透明提袋'; // 買兩盒可加一個透明塑膠雙盒提袋（每盒本來就附紙提袋，不用登記）
var HEADERS = ['訂單編號', '建立時間', '通路', '顧客姓名', '電話', 'Email', '好年', '自在豐盛', BAG,
  '取貨方式', '收件地址', '預計取貨日期', '取貨時段', '結帳方式', '狀態', '備註', '經手人', '最後更新',
  '金額', '匯款末五碼', '匯款核對'];
// 價格預設值（實際以「設定」分頁為準；舊試算表沒有這幾列時，程式會自動補上）
var PRICE_DEFAULTS = [['好年 單價', 585, '每盒售價'], ['自在豐盛 單價', 585, '每盒售價'], ['網購運費', 110, '網購出貨每筆訂單固定運費，不論盒數']];
var TZ = 'Asia/Taipei';

/* ---------------- 安裝 ---------------- */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(ORDER_SHEET) || ss.insertSheet(ORDER_SHEET, 0);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#F1F2EE');
    sh.setFrozenRows(1);
    // 電話、日期、時段當純文字存，避免 0 開頭被吃掉、日期被時區轉換
    ['電話', 'Email', '收件地址', '預計取貨日期', '取貨時段', '訂單編號', '匯款末五碼'].forEach(function (h) {
      sh.getRange(2, HEADERS.indexOf(h) + 1, sh.getMaxRows() - 1, 1).setNumberFormat('@');
    });
  }
  var st = ss.getSheetByName(SETTING_SHEET) || ss.insertSheet(SETTING_SHEET);
  if (st.getLastRow() === 0) {
    st.getRange(1, 1, 5, 3).setValues([
      ['項目', '值', '說明'],
      ['好年 總量', 100, '可銷售總數（三個通路共用）'],
      ['自在豐盛 總量', 55, '可銷售總數（三個通路共用）'],
      ['通行碼', String(Math.floor(100000 + Math.random() * 900000)), '夥伴登入用，可自行改；改了之後大家要重新輸入一次（必填，留空會全部擋掉）'],
      ['訂單編號前綴', 'NY', '例如 NY001、NY002…'],
    ]);
    st.getRange(1, 1, 1, 3).setFontWeight('bold').setBackground('#F1F2EE');
    st.getRange('B4').setNumberFormat('@');
    st.setColumnWidth(1, 140); st.setColumnWidth(3, 360);
  }
  ensureSchema_();
  Logger.log('通行碼：' + st.getRange('B4').getDisplayValue() + '（在「設定」分頁 B4，可自行修改）');
  var def = ss.getSheetByName('工作表1') || ss.getSheetByName('Sheet1');
  if (def && def.getLastRow() === 0 && ss.getSheets().length > 2) ss.deleteSheet(def);
}

/* 舊版試算表升級：訂單分頁補上缺少的欄位（加在最右邊）、設定分頁補上價格列 */
function ensureSchema_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(ORDER_SHEET);
  var addedAmount = false, head = [];
  if (sh && sh.getLastRow() > 0) {
    head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
    HEADERS.forEach(function (h) {
      if (head.indexOf(h) < 0) {
        head.push(h);
        if (h === '金額' && sh.getLastRow() > 1) addedAmount = true;
        sh.getRange(1, head.length).setValue(h).setFontWeight('bold').setBackground('#F1F2EE');
      }
    });
  }
  var st = ss.getSheetByName(SETTING_SHEET);
  if (st && st.getLastRow() > 0) {
    var keys = st.getRange(1, 1, st.getLastRow(), 1).getValues().map(function (r) { return String(r[0]).trim(); });
    PRICE_DEFAULTS.forEach(function (row) {
      if (keys.indexOf(row[0]) < 0) {
        st.getRange(st.getLastRow() + 1, 1, 1, 3).setValues([row]);
        keys.push(row[0]);
      }
    });
  }
  // 剛補上「金額」欄時，幫舊訂單算好填進去
  if (sh && addedAmount) {
    var set = settings_();
    var col = head.indexOf('金額') + 1;
    readOrders_().forEach(function (o) { sh.getRange(o._row, col).setNumberFormat('0').setValue(amount_(o, set.prices)); });
  }
}

/* ---------------- 入口 ---------------- */
function doGet(e) {
  return handle_(function () {
    var p = (e && e.parameter) || {};
    checkCode_(p.code);
    if ((p.action || 'list') !== 'list') throw new Error('未知的動作');
    return snapshot_();
  });
}

function doPost(e) {
  return handle_(function () {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    checkCode_(body.code);
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(20000)) throw new Error('系統忙碌中，請再按一次');
    try {
      ensureSchema_();
      if (body.action === 'add') return addOrder_(body);
      if (body.action === 'update') return updateOrder_(body);
      throw new Error('未知的動作');
    } finally {
      lock.releaseLock();
    }
  });
}

function handle_(fn) {
  var out;
  try {
    out = fn();
    out.ok = true;
  } catch (err) {
    out = { ok: false, error: String(err && err.message || err) };
    if (err && err.code) out.code = err.code;
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------------- 設定 ---------------- */
function settings_() {
  var st = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SETTING_SHEET);
  if (!st) throw new Error('找不到「設定」分頁，請先執行 setup');
  var rows = st.getDataRange().getValues();
  var map = {};
  rows.forEach(function (r) { map[String(r[0]).trim()] = r[1]; });
  var totals = {};
  BOXES.forEach(function (b) { totals[b] = Number(map[b + ' 總量']) || 0; });
  var prices = {};
  PRICE_DEFAULTS.forEach(function (row) {
    var v = map[row[0]];
    prices[row[0].replace(' 單價', '')] = (v === '' || v == null || isNaN(Number(v))) ? row[1] : Number(v);
  });
  return { totals: totals, prices: prices, code: String(map['通行碼'] || '').trim(), prefix: String(map['訂單編號前綴'] || 'NY').trim() };
}

function checkCode_(code) {
  var need = settings_().code;
  if (!need) throw new Error('後端尚未設定通行碼：請在試算表「設定」分頁 B4 填一組');
  if (String(code || '').trim() !== need) {
    Utilities.sleep(800); // 放慢亂猜
    var e = new Error('通行碼不正確');
    e.code = 'AUTH';
    throw e;
  }
}

/* ---------------- 讀取 ---------------- */
function orderSheet_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ORDER_SHEET);
  if (!sh) throw new Error('找不到「訂單」分頁，請先執行 setup');
  return sh;
}

function readOrders_() {
  var sh = orderSheet_();
  var last = sh.getLastRow();
  if (last < 2) return [];
  var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getDisplayValues()[0];
  var vals = sh.getRange(2, 1, last - 1, head.length).getDisplayValues();
  var out = [];
  vals.forEach(function (r, i) {
    if (!r[0]) return;
    var o = { _row: i + 2 };
    head.forEach(function (h, j) { o[h] = r[j]; });
    BOXES.concat([BAG]).forEach(function (b) { o[b] = Number(o[b]) || 0; });
    out.push(o);
  });
  return out;
}

function stock_(orders, totals) {
  var s = {};
  BOXES.forEach(function (b) {
    var by = {};
    CHANNELS.forEach(function (c) { by[c] = 0; });
    s[b] = { total: totals[b], reserved: 0, picked: 0, remaining: 0, byChannel: by };
  });
  orders.forEach(function (o) {
    if (o['狀態'] === '已取消') return;
    BOXES.forEach(function (b) {
      var q = o[b] || 0;
      s[b].reserved += q;
      if (o['狀態'] === '已取貨') s[b].picked += q;
      if (s[b].byChannel[o['通路']] == null) s[b].byChannel[o['通路']] = 0;
      s[b].byChannel[o['通路']] += q;
    });
  });
  BOXES.forEach(function (b) { s[b].remaining = s[b].total - s[b].reserved; });
  // 透明提袋：不限量，只統計要準備幾個
  var bag = { total: 0, picked: 0, pending: 0 };
  orders.forEach(function (o) {
    if (o['狀態'] === '已取消') return;
    var q = o[BAG] || 0;
    bag.total += q;
    if (o['狀態'] === '已取貨') bag.picked += q; else bag.pending += q;
  });
  s[BAG] = bag;
  return s;
}

function snapshot_() {
  var set = settings_();
  var orders = readOrders_();
  orders.forEach(function (o) {
    // 舊訂單沒有金額時，用目前價格補算給畫面看
    var v = Number(String(o['金額'] || '').replace(/[,$\s]/g, ''));
    o['金額'] = o['金額'] !== '' && o['金額'] != null && !isNaN(v) ? v : amount_(o, set.prices);
  });
  return {
    prices: set.prices,
    stock: stock_(orders, set.totals),
    orders: orders.map(function (o) { delete o._row; return o; }),
    sheetUrl: SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    serverTime: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'),
  };
}

/* ---------------- 寫入 ---------------- */
function clean_(data, base) {
  var o = {};
  var src = data || {};
  function pick(k) { return src.hasOwnProperty(k) ? src[k] : (base ? base[k] : ''); }
  o['通路'] = String(pick('通路') || '').trim();
  o['顧客姓名'] = String(pick('顧客姓名') || '').trim();
  o['電話'] = String(pick('電話') || '').trim();
  o['Email'] = String(pick('Email') || '').trim();
  BOXES.concat([BAG]).forEach(function (b) { o[b] = Math.max(0, Math.floor(Number(pick(b)) || 0)); });
  o['取貨方式'] = String(pick('取貨方式') || '').trim();
  o['收件地址'] = String(pick('收件地址') || '').trim();
  o['預計取貨日期'] = String(pick('預計取貨日期') || '').trim();
  o['取貨時段'] = String(pick('取貨時段') || '').trim();
  o['結帳方式'] = String(pick('結帳方式') || '未結帳').trim();
  o['狀態'] = String(pick('狀態') || '待取貨').trim();
  o['備註'] = String(pick('備註') || '').trim();
  // 匯款核對：有末五碼就要有核對狀態；末五碼一改就回到「未核對」
  o['匯款末五碼'] = String(pick('匯款末五碼') || '').replace(/\s/g, '');
  o['匯款核對'] = String(pick('匯款核對') || '').trim();
  if (o['匯款末五碼'] && !/^\d{5}$/.test(o['匯款末五碼'])) throw new Error('匯款末五碼要是 5 位數字');
  if (REMIT_CHECKS.indexOf(o['匯款核對']) < 0) throw new Error('匯款核對狀態不對');
  if (!o['匯款末五碼']) o['匯款核對'] = '';
  else if (!o['匯款核對'] || (base && src.hasOwnProperty('匯款末五碼') && String(base['匯款末五碼'] || '') !== o['匯款末五碼'])) o['匯款核對'] = '未核對';

  if (CHANNELS.indexOf(o['通路']) < 0) throw new Error('請選擇通路');
  if (!o['顧客姓名']) throw new Error('請填顧客姓名');
  if (!o['電話']) throw new Error('請填電話');
  if (BOXES.every(function (b) { return !o[b]; })) throw new Error('請至少訂一盒');
  if (o['Email'] && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o['Email'])) throw new Error('Email 格式不對');
  if (PICKUPS.indexOf(o['取貨方式']) < 0) throw new Error('請選擇取貨方式');
  if (o['取貨方式'] === '網購出貨' && !o['收件地址']) throw new Error('網購出貨請填收件地址');
  if (o['預計取貨日期'] && !/^\d{4}-\d{2}-\d{2}$/.test(o['預計取貨日期'])) throw new Error('預計取貨日期格式不對');
  if (PAYS.indexOf(o['結帳方式']) < 0) throw new Error('結帳方式不對');
  if (STATUSES.indexOf(o['狀態']) < 0) throw new Error('訂單狀態不對');
  return o;
}

function amount_(o, prices) {
  var sum = 0;
  BOXES.forEach(function (b) { sum += (o[b] || 0) * (prices[b] || 0); });
  if (o['取貨方式'] === '網購出貨' && sum > 0) sum += prices['網購運費'] || 0;
  return sum;
}

function ensureStock_(stock, newOrder, oldOrder) {
  var short = [];
  BOXES.forEach(function (b) {
    var oldQ = oldOrder && oldOrder['狀態'] !== '已取消' ? (oldOrder[b] || 0) : 0;
    var newQ = newOrder['狀態'] !== '已取消' ? (newOrder[b] || 0) : 0;
    var can = stock[b].remaining + oldQ;
    if (newQ > oldQ && newQ > can) short.push(b + ' 只剩 ' + Math.max(0, can) + ' 盒');
  });
  if (short.length) {
    var e = new Error('庫存不足：' + short.join('、'));
    e.code = 'STOCK';
    throw e;
  }
}

function writeRow_(sh, row, o) {
  var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  var line = head.map(function (h) { return o.hasOwnProperty(h) ? o[h] : ''; });
  sh.getRange(row, 1, 1, line.length).setNumberFormat('@').setValues([line.map(String)]);
  // 數量欄改回數字，方便在試算表加總
  BOXES.concat([BAG, '金額']).forEach(function (b) {
    var c = head.indexOf(b);
    if (c >= 0) sh.getRange(row, c + 1).setNumberFormat('0').setValue(Number(o[b]) || 0);
  });
}

function addOrder_(body) {
  var set = settings_();
  var orders = readOrders_();
  var o = clean_(body.data, null);
  o['狀態'] = '待取貨';
  ensureStock_(stock_(orders, set.totals), o, null);

  var maxN = 0;
  orders.forEach(function (x) {
    var m = String(x['訂單編號']).match(/(\d+)$/);
    if (m) maxN = Math.max(maxN, Number(m[1]));
  });
  var now = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');
  o['訂單編號'] = set.prefix + ('00' + (maxN + 1)).slice(-3);
  o['建立時間'] = now;
  o['最後更新'] = now;
  o['經手人'] = String(body.staff || '').trim();
  o['金額'] = amount_(o, set.prices);

  var sh = orderSheet_();
  writeRow_(sh, sh.getLastRow() + 1, o);
  var snap = snapshot_();
  snap.id = o['訂單編號'];
  return snap;
}

function updateOrder_(body) {
  var set = settings_();
  var orders = readOrders_();
  var old = null;
  orders.forEach(function (x) { if (x['訂單編號'] === body.id) old = x; });
  if (!old) throw new Error('找不到訂單 ' + body.id + '（可能被刪掉了，請重新整理）');

  var o = clean_(body.data, old);
  ensureStock_(stock_(orders, set.totals), o, old);
  o['訂單編號'] = old['訂單編號'];
  o['建立時間'] = old['建立時間'];
  var staff = String(body.staff || '').trim();
  o['經手人'] = old['經手人'] && staff && old['經手人'].indexOf(staff) < 0 ? old['經手人'] + '、' + staff : (old['經手人'] || staff);
  o['最後更新'] = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');
  o['金額'] = amount_(o, set.prices);

  writeRow_(orderSheet_(), old._row, o);
  var snap = snapshot_();
  snap.id = o['訂單編號'];
  return snap;
}
