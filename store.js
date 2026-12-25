// Mọi việc các bé và ba mẹ làm đều ghi thành một "sự kiện" không sửa lại, nên nhiều máy gộp vào nhau không bị đè mất.
// Khi ba mẹ xem thử trang của người khác: mọi thứ ghi vào XEM, thoát ra là mất, không chạm máy hay Google Sheet.
let XEM = null;
const LS = {
  get(k, d) { if (XEM && k in XEM.ls) return XEM.ls[k] ?? d; try { return JSON.parse(localStorage.getItem('kkpp.' + k)) ?? d; } catch { return d; } },
  set(k, v) { if (XEM) { XEM.ls[k] = v; return true; } try { localStorage.setItem('kkpp.' + k, JSON.stringify(v)); return true; } catch { return false; } },
};
const pad = n => String(n).padStart(2, '0');
const ymd = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dateOf = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = dateOf(s); d.setDate(d.getDate() + n); return ymd(d); };
const monday = s => addDays(s, -((dateOf(s).getDay() + 6) % 7));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const hash = s => { let h = 5381; for (const c of 'kkpp' + s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };

// Tin nhắn và nước cờ cũ hơn 90 ngày chỉ giữ trong Google Sheet, để bộ nhớ máy không đầy
const TAM = ['chat', 'cre', 'cdel', 'vote', 'duel', 'dmove', 'dans'];
let OUT = LS.get('out', []), EV = LS.get('ev', []).filter(e => e.t === 'rtc' ? e.ts > Date.now() - 6e5 : !TAM.includes(e.t) || e.ts > Date.now() - 90 * 864e5 || OUT.includes(e.id)), SEQ = LS.get('seq', 0), CACHE = {};
function emit(kid, t, d = {}) {
  // Giờ các máy có thể lệch nhau: việc mới luôn xếp sau mọi việc máy này đã thấy
  const ts = EV.reduce((m, x) => Math.max(m, x.ts + 1), Date.now());
  const e = { id: uid(), kid, ts, t, d: { date: ymd(), ...d } };
  EV.push(e); OUT.push(e.id); CACHE = {};
  if (!LS.set('ev', EV)) toast('Bộ nhớ máy đã đầy, kết quả mới có thể không được lưu.');
  LS.set('out', OUT); syncSoon(); dispatchEvent(new CustomEvent('kkpp-emit', { detail: e }));
  return e;
}
// Bắt đầu xem thử: giữ cài đặt và tên, bỏ hết kết quả, nhật ký, tin nhắn để không ai bị nhìn vào chuyện riêng
function batDauXem(w) { XEM = { w, ls: { out: [], ph: [], thido: null, xao: {}, tries: {}, ['doc_' + w]: 0 } }; EV = EV.filter(e => e.t === 'set' || e.t === 'fam'); OUT = []; CACHE = {}; }
const DEF = { sleep: '21:45', lock: true, choiMin: 45, topics: {}, rewards: null, note: '' };

// Ngày có ghé chơi, nghe chuyện, trả lời hay thách đấu gì đó
const coGhe = D => !!(Object.keys(D.st).length || Object.keys(D.choi).length || D.cards || D.hoi || D.dau || D.anh);
// Gộp sự kiện thành trạng thái hiện tại của một bé
function state(kid) {
  if (CACHE[kid]) return CACHE[kid];
  const S = { days: {}, topics: {}, box: {}, redeems: {}, gifts: {}, helps: {}, thi: [], tinh: {}, choi: {}, seen: {}, cards: {}, fam: {}, body: {}, set: { ...DEF, ...(kid === 'p' ? { sleep: '21:30' } : {}), rewards: (REWARDS[kid] || []).map(([n, c]) => ({ n, c })) }, earned: 0, spent: 0, van: 0, khen: 0, dau: 0, hoi: 0 };
  const day = d => S.days[d] ??= { st: {}, sec: 0, c: 0, n: 0, sub: {}, top: {}, choi: {}, mood: null, note: '', game: 0 };
  const give = (d, n) => { S.earned += n; };
  for (const e of [...EV].sort((a, b) => a.ts - b.ts)) {
    if (e.kid !== kid) continue;
    const d = e.d, D = day(d.date);
    if (e.t === 'session') {
      const first = d.st && !D.st[d.st];
      if (d.st) D.st[d.st] = 1;
      D.sec += d.sec || 0;
      let c = 0, n = 0;
      for (const [key, ok, subj, topic] of d.r || []) {
        n++; if (ok) c++; S.seen[key] = e.ts;
        const a = D.sub[subj] ??= [0, 0]; a[0] += ok; a[1]++;
        const b = D.top[topic] ??= [0, 0]; b[0] += ok; b[1]++;
        const t = S.topics[topic] ??= [0, 0]; t[0] += ok; t[1]++;
        const x = S.box[key];
        if (!ok) S.box[key] = { lv: 0, due: addDays(d.date, 1), subj, topic };
        else if (x && d.date >= x.due) { x.lv++; if (x.lv >= 4) delete S.box[key]; else x.due = addDays(d.date, [1, 3, 7, 14][x.lv]); }
      }
      D.c += c; D.n += n;
      if (d.on) D.on = 1;
      // Thi thử không cho sao, để con không cày điểm
      if (!d.thi) give(d.date, first ? 5 + c : Math.floor(c / 2));
      if (d.mood != null) { D.mood = d.mood; D.note = d.note || ''; }
    }
    else if (e.t === 'thi') S.thi.push(d);
    else if (e.t === 'tinh') S.tinh[d.i] = 1;
    else if (e.t === 'redeem') { S.redeems[d.rid] ??= { ...d, status: 'wait' }; S.spent += d.c; }
    else if (e.t === 'rok') { const r = S.redeems[d.rid]; if (r && r.status === 'wait') { r.status = d.ok ? 'ok' : 'no'; if (!d.ok) S.spent -= r.c; } }
    else if (e.t === 'gift') S.gifts[d.m] = d.date;
    else if (e.t === 'help') S.helps[e.id] = { ...d, id: e.id, ts: e.ts, open: true };
    else if (e.t === 'helpres') { if (S.helps[d.id]) Object.assign(S.helps[d.id], { c: d.c, n: d.n }); }
    else if (e.t === 'helpok') { if (S.helps[d.id]) S.helps[d.id].open = false; }
    // Mỗi ngày 6 trò đầu tiên, mỗi trò lượm 3 sao một lần. Chơi vì vui, không cần cày.
    else if (e.t === 'game') { D.game += d.sec || 0; if (!D.choi[d.g] && Object.keys(D.choi).length < 6) give(d.date, 3); D.choi[d.g] = (D.choi[d.g] || 0) + 1; S.choi[d.g] = (S.choi[d.g] || 0) + 1; S.van++; }
    else if (e.t === 'card') { if (!S.cards[d.id]) { S.cards[d.id] = d; D.sec += d.sec || 0; D.cards = (D.cards || 0) + 1; if (D.cards <= 3) give(d.date, 2); } }
    else if (e.t === 'famq') { if (!S.fam[d.w]) { S.fam[d.w] = 1; give(d.date, 5); } }
    else if (e.t === 'body') { const w = monday(d.date); if (!S.body[w]) { S.body[w] = 1; give(d.date, 5); } }
    else if (e.t === 'dq') { if (!D.hoi) { D.hoi = 1; S.hoi++; give(d.date, 1); } }
    else if (e.t === 'khen') { S.khen++; if (!D.khen) { D.khen = 1; give(d.date, 1); } }
    else if (e.t === 'dplay') { S.dau++; D.dau = (D.dau || 0) + 1; if (D.dau <= 2) give(d.date, 3); }
    // Tiếng Anh: đủ số phút trong ngày thì được 10 sao, chưa đủ thì được theo phần đã làm
    else if (e.t === 'anh') { if (d.k === 'kq') { const g = (+S.set.anhMin || 15) * 60, sao = s => s >= g ? 10 : Math.floor(s / g * 5), cu = D.anh || 0; D.anh = cu + (d.sec || 0); give(d.date, sao(D.anh) - sao(cu)); } }
    else if (e.t === 'set') Object.assign(S.set, d.v);
  }
  S.active = Object.values(S.days).filter(coGhe).length;
  S.stars = S.earned - S.spent;
  S.stage = [0, 40, 100, 180, 280, 400, 540, 700, 880, 1080, 1300, 1550].filter(x => S.earned >= x).length;
  S.next = [0, 40, 100, 180, 280, 400, 540, 700, 880, 1080, 1300, 1550][S.stage];
  return CACHE[kid] = S;
}
const family = () => EV.filter(e => e.kid === '*' && e.t === 'fam').sort((a, b) => a.ts - b.ts).reduce((o, e) => ({ ...o, ...e.d.v }), {});
const nameOf = k => family()['name_' + k] || KKPP.names[k] || { b: 'Ba', m: 'Mẹ', o: 'Ông nội', n: 'Bà nội' }[k];
// Huy chương: [mã, tên, giá trị hiện tại, mốc, có quà thật]
function medals(S) {
  const loai = Object.keys(S.choi).length;
  return [
    ['g1', 'Ván đầu tiên', S.van, 1], ['g30', '30 ván vui', S.van, 30, 1], ['g100', '100 ván vui', S.van, 100, 1], ['g300', '300 ván vui', S.van, 300, 1],
    ['l5', 'Thử 5 trò', loai, 5], ['l11', 'Thử 11 trò', loai, 11, 1], ['e7', '7 ngày ghé nhà', S.active, 7], ['e30', '30 ngày ghé nhà', S.active, 30, 1], ['e100', '100 ngày ghé nhà', S.active, 100, 1],
    ['t8', '8 tình huống', Object.keys(S.tinh).length, 8], ['t24', '24 tình huống', Object.keys(S.tinh).length, 24, 1],
    ['h10', '10 chuyện hay', Object.keys(S.cards).length, 10], ['h50', '50 chuyện hay', Object.keys(S.cards).length, 50, 1], ['n8', '8 tuần đố cả nhà', Object.keys(S.fam).length, 8, 1],
    ['v5', '5 trận cùng cả nhà', S.dau, 5], ['v30', '30 trận cùng cả nhà', S.dau, 30, 1], ['l10', '10 lời khen trao đi', S.khen, 10, 1], ['a14', '14 ngày trả lời câu hỏi', S.hoi, 14, 1], ...huyAnh(S._k),
  ].map(([id, n, v, max, gift]) => ({ id, n, v: Math.min(v, max), max, gift, got: v >= max || EV.some(e => e.t === 'medal' && e.kid === S._k && e.d.m === id) }));
}
function medalsOf(kid) { const S = state(kid); S._k = kid; return medals(S); }
// Ghi lại huy chương đã đạt
function awardNew(kid) {
  const have = new Set(EV.filter(e => e.t === 'medal' && e.kid === kid).map(e => e.d.m));
  const fresh = medalsOf(kid).filter(m => m.got && !have.has(m.id));
  fresh.forEach(m => emit(kid, 'medal', { m: m.id, n: m.n, gift: !!m.gift }));
  return fresh;
}

function report(kid, from, len = 7) {
  const S = state(kid), days = [...Array(len)].map((_, i) => addDays(from, i)), W = { from, days: [], c: 0, n: 0, sub: {}, top: {}, choi: {}, moods: [], notes: [], active: 0, game: 0, dau: 0, anh: 0 };
  for (const d of days) {
    const D = S.days[d]; W.days.push({ d, min: D ? Math.round(D.game / 60) : 0 });
    if (!D) continue;
    W.c += D.c; W.n += D.n; W.game += D.game / 60; W.anh += (D.anh || 0) / 60; W.dau += D.dau || 0;
    if (coGhe(D)) W.active++;
    for (const [src, dst] of [[D.sub, W.sub], [D.top, W.top]]) for (const k in src) { const a = dst[k] ??= [0, 0]; a[0] += src[k][0]; a[1] += src[k][1]; }
    for (const g in D.choi) W.choi[g] = (W.choi[g] || 0) + D.choi[g];
    if (D.mood != null) W.moods.push([d, D.mood]);
    if (D.note) W.notes.push([d, D.note]);
  }
  W.game = Math.round(W.game); W.anh = Math.round(W.anh);
  W.cards = Object.values(S.cards).filter(d => d.date >= from && d.date <= days[len - 1]);
  W.spots = spots(kid, from, days[len - 1]);
  return W;
}
// Những chỗ con đã phải nhờ trang giảng lại, gom theo từng ý kiến thức
function spots(kid, from, to) {
  const G = {};
  for (const x of Object.values(state(kid).helps).sort((a, b) => a.ts - b.ts)) {
    if (!x.open || x.date < from || x.date > to) continue;
    const g = G[x.topic + '|' + (x.idea || '')] ??= { topic: x.topic, idea: x.idea || topicName(kid, x.topic), times: 0, ids: [] };
    Object.assign(g, { times: g.times + 1, last: x, ok: !!x.n && x.c === x.n, tried: !!x.n }); g.ids.push(x.id);
  }
  return Object.values(G).map(g => ({ ...g, hard: !g.ok && g.times >= 2 || g.times >= 3 })).sort((a, b) => b.hard - a.hard || a.ok - b.ok || b.times - a.times);
}
const topicName = (kid, id) => (MOI_CHU_DE.find(t => t[0] === id) || [0, 0, id === 'logic' ? 'Đố tư duy' : id])[2];
function advice(kid, W) {
  const a = [], N = nameOf(kid), nhieu = Object.entries(W.choi).sort((x, y) => y[1] - x[1])[0];
  if (!W.active) return [`Tuần này ${N} chưa ghé. Không sao hết, có thể con đang bận hoặc chơi bên ngoài.`];
  if (nhieu && GAMES[nhieu[0]]) a.push(`${N} mê nhất trò ${GAMES[nhieu[0]].n.replace(/[?!]$/, '')}. Nhờ con chỉ cho ba mẹ chơi một ván, con sẽ kể nhiều hơn là khi được hỏi bài.`);
  if (W.moods.filter(m => m[1] >= 3).length >= 2) a.push('Có từ 2 ngày con thấy buồn hoặc căng thẳng. Dành 10 phút nói chuyện riêng, hỏi "hôm nay chuyện gì mệt nhất?" và nghe trước khi góp ý.');
  if (!W.dau) a.push(`Tuần này chưa ai rủ ${N} chơi chung. Gửi con một lời thách đấu cờ caro là vui rồi.`);
  if (W.game > 60 * 7) a.push(`${N} chơi khá nhiều trên máy. Rủ con ra ngoài một buổi thay vì cấm.`);
  return a.length ? a : [`${N} đang chơi vui và đều. Không cần làm gì thêm.`];
}

// ----- Ảnh: giữ trong máy (IndexedDB), gửi lên Drive của ba mẹ khi đã kết nối -----
const idb = () => new Promise((ok, no) => { const r = indexedDB.open('kkpp', 1); r.onupgradeneeded = () => r.result.createObjectStore('photo'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const MEM = {};
// nang: tệp nặng như clip, không giữ trong bộ nhớ tạm
async function photoPut(id, data, nang) { if (!nang) MEM[id] = data; try { const db = await idb(); await new Promise((ok, no) => { const t = db.transaction('photo', 'readwrite'); t.objectStore('photo').put(data, id); t.oncomplete = ok; t.onerror = () => no(t.error); }); return true; } catch { return false; } }
async function photoGet(id, nang) {
  if (MEM[id]) return MEM[id];
  try { const db = await idb(); const v = await new Promise((ok, no) => { const r = db.transaction('photo').objectStore('photo').get(id); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); if (v) { if (!nang) MEM[id] = v; return v; } } catch {}
  if (NET().api) { const r = await call({ op: 'photo', id }).catch(() => null); if (r?.data && /^data:image\/jpeg;base64,[\w+/=]+$/.test(r.data)) { photoPut(id, r.data, nang); return r.data; } }
  return null;
}
function shrink(file) {
  return new Promise((ok, no) => {
    const u = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const k = Math.min(1, 1280 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', 0.72)); };
    im.onerror = () => { URL.revokeObjectURL(u); no(new Error('Không đọc được ảnh này')); };
    im.src = u;
  });
}

// ----- Đồng bộ -----
const NET = () => ({ api: LS.get('api', '') || KKPP.api, code: LS.get('code', '') });
let syncing = false, timer = 0, syncErr = '';
async function call(body) {
  const { api, code } = NET();
  const r = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ code, ...body }) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j;
}
function syncSoon() { clearTimeout(timer); timer = setTimeout(sync, 1500); }
// Sự kiện có ảnh hoặc clip thì chờ tệp lên xong mới gửi, để máy khác mở ra là xem được
function held() { const P = LS.get('ph', []); return e => P.length > 0 && (P.includes(e.d.photo) || P.includes(e.d.ph) || (e.t === 'chat' && !!e.d.v && P.some(x => x.startsWith(e.d.v + 'c')))); }
let again = false, uping = false;
// Mã nào máy chủ đã nhận (MADUNG) thì không bao giờ tự gỡ khỏi máy nữa. TRON: đã tải đủ dữ liệu bằng mã đó.
let MADUNG = '', TRON = '';
// Cất thêm một bản mã ở kho khác của trình duyệt, lỡ kho chính bị dọn thì lấy lại
async function catMa(code) { try { const db = await idb(); db.transaction('photo', 'readwrite').objectStore('photo').put(code, 'manha'); navigator.storage?.persist?.(); } catch {} }
async function layMa() { if (XEM || !KKPP.api || NET().code) return; try { const db = await idb(), m = await new Promise((ok, no) => { const r = db.transaction('photo').objectStore('photo').get('manha'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); if (typeof m === 'string' && m && !NET().code) { LS.set('code', m); if (typeof view !== 'undefined' && view === 'join') { const w = LS.get('vao', null)?.w; w ? location.reload() : go('who'); } sync(); } } catch {} }
setTimeout(layMa, 0);
async function sync() {
  const n = NET();
  if (XEM) return;
  if (!n.api || !n.code) return;
  if (syncing) { again = true; return; }
  clearTimeout(timer);
  syncing = true; let ok = true; const sent = [];
  try {
    do {
      again = false;
      for (;;) {
        const giu = held(), cho = new Set(OUT), send = EV.filter(e => cho.has(e.id) && !giu(e)).slice(0, 200), set = new Set(send.map(e => e.id));
        const r = await call({ op: 'sync', since: SEQ, events: send });
        if (XEM) { syncing = false; return; }
        if (MADUNG !== n.code) { MADUNG = n.code; catMa(n.code); }
        const have = new Set(EV.map(e => e.id)), add = r.events.filter(e => e && e.id && e.d && !have.has(e.id));
        EV.push(...add); OUT = OUT.filter(i => !set.has(i)); SEQ = r.seq; sent.push(...send);
        LS.set('ev', EV); LS.set('out', OUT); LS.set('seq', SEQ);
        if (add.length) { CACHE = {}; dispatchEvent(new CustomEvent('kkpp-data', { detail: add })); }
        if (!r.more && send.length < 200) break;
      }
      TRON = n.code;
    } while (again);
    syncErr = ''; LS.set('last', Date.now());
  } catch (e) { ok = false; syncErr = e.message || 'Mất mạng'; }
  syncing = false;
  if (sent.length) pushOut(sent);
  if (ok) await upload();
}
async function upload() {
  if (uping || !LS.get('ph', []).length) return;
  uping = true; let ok = true;
  try {
    for (const id of LS.get('ph', [])) { const data = await photoGet(id, true); if (data) await call({ op: 'upload', id, data }); LS.set('ph', LS.get('ph', []).filter(x => x !== id)); dispatchEvent(new Event('kkpp-up')); }
  } catch (e) { ok = false; syncErr = e.message || 'Mất mạng'; }
  uping = false;
  if (ok) await sync();
}
addEventListener('online', sync);
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && sync());
setInterval(() => document.visibilityState === 'visible' && sync(), 30000);
