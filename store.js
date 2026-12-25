// Mọi việc các bé và ba mẹ làm đều ghi thành một "sự kiện" không sửa lại, nên nhiều máy gộp vào nhau không bị đè mất.
const LS = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('kkpp.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('kkpp.' + k, JSON.stringify(v)); return true; } catch { return false; } },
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
let OUT = LS.get('out', []), EV = LS.get('ev', []).filter(e => !TAM.includes(e.t) || e.ts > Date.now() - 90 * 864e5 || OUT.includes(e.id)), SEQ = LS.get('seq', 0), CACHE = {};
function emit(kid, t, d = {}) {
  // Giờ các máy có thể lệch nhau: việc mới luôn xếp sau mọi việc máy này đã thấy
  const ts = EV.reduce((m, x) => Math.max(m, x.ts + 1), Date.now());
  const e = { id: uid(), kid, ts, t, d: { date: ymd(), ...d } };
  EV.push(e); OUT.push(e.id); CACHE = {};
  if (!LS.set('ev', EV)) toast('Bộ nhớ máy đã đầy, kết quả mới có thể không được lưu.');
  LS.set('out', OUT); syncSoon();
  return e;
}
const DEF = { goal: 45, sleep: '21:45', lock: true, gameMin: 15, topics: {}, exams: [], rewards: null, note: '' };

// Gộp sự kiện thành trạng thái hiện tại của một bé
function state(kid) {
  if (CACHE[kid]) return CACHE[kid];
  const S = { days: {}, topics: {}, box: {}, missions: {}, redeems: {}, gifts: {}, helps: {}, skills: {}, best: {}, seen: {}, cards: {}, fam: {}, body: {}, set: { ...DEF, ...(kid === 'p' ? { goal: 30, sleep: '21:30' } : {}), rewards: REWARDS[kid].map(([n, c]) => ({ n, c })) }, earned: 0, spent: 0, fixed: 0, correct: 0, khen: 0, dau: 0, hoi: 0 };
  const day = d => S.days[d] ??= { st: {}, sec: 0, c: 0, n: 0, sub: {}, top: {}, hab: {}, mood: null, note: '', game: 0, stars: 0 };
  const give = (d, n) => { S.earned += n; day(d).stars += n; };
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
        else if (x && d.date >= x.due) { x.lv++; if (x.lv >= 4) { delete S.box[key]; S.fixed++; } else x.due = addDays(d.date, [1, 3, 7, 14][x.lv]); }
      }
      D.c += c; D.n += n; S.correct += c;
      give(d.date, first ? 5 + c : Math.floor(c / 2));
      if (first && Object.keys(D.st).length === 9) give(d.date, 10);
      if (d.skill != null) S.skills[d.skill] = 1;
      if (d.mood != null) { D.mood = d.mood; D.note = d.note || ''; }
    } else if (e.t === 'habit') { if (!D.hab[d.k]) { D.hab[d.k] = 1; give(d.date, 1); } }
    else if (e.t === 'mnew') S.missions[d.mid] ??= { ...d, status: 'new', at: d.date };
    else if (e.t === 'msub') { const m = S.missions[d.mid]; if (m && m.status !== 'ok') Object.assign(m, { status: 'wait', photo: d.photo, say: d.say, sub: d.date }); }
    else if (e.t === 'mrev') { const m = S.missions[d.mid]; if (m && m.status !== 'ok') { m.status = d.ok ? 'ok' : 'redo'; m.reply = d.msg; m.done = d.date; if (d.ok) give(d.date, m.stars); } }
    else if (e.t === 'mdel') delete S.missions[d.mid];
    else if (e.t === 'redeem') { S.redeems[d.rid] ??= { ...d, status: 'wait' }; S.spent += d.c; }
    else if (e.t === 'rok') { const r = S.redeems[d.rid]; if (r && r.status === 'wait') { r.status = d.ok ? 'ok' : 'no'; if (!d.ok) S.spent -= r.c; } }
    else if (e.t === 'gift') S.gifts[d.m] = d.date;
    else if (e.t === 'help') S.helps[e.id] = { ...d, id: e.id, ts: e.ts, open: true };
    else if (e.t === 'helpres') { if (S.helps[d.id]) Object.assign(S.helps[d.id], { c: d.c, n: d.n }); }
    else if (e.t === 'helpok') { if (S.helps[d.id]) S.helps[d.id].open = false; }
    else if (e.t === 'game') { D.game += d.sec; if (d.best != null) { const b = S.best[d.g]; S.best[d.g] = b == null ? d.best : d.low ? Math.min(b, d.best) : Math.max(b, d.best); } }
    else if (e.t === 'card') { if (!S.cards[d.id]) { S.cards[d.id] = d; D.sec += d.sec || 0; D.cards = (D.cards || 0) + 1; if (D.cards <= 3) give(d.date, 2); } }
    else if (e.t === 'famq') { if (!S.fam[d.w]) { S.fam[d.w] = 1; give(d.date, 5); } }
    else if (e.t === 'body') { const w = monday(d.date); if (!S.body[w]) { S.body[w] = 1; give(d.date, 5); } }
    else if (e.t === 'dq') { if (!D.hoi) { D.hoi = 1; S.hoi++; give(d.date, 1); } }
    else if (e.t === 'khen') { S.khen++; if (!D.khen) { D.khen = 1; give(d.date, 1); } }
    else if (e.t === 'dplay') { S.dau++; D.dau = (D.dau || 0) + 1; if (D.dau <= 2) give(d.date, 3); }
    else if (e.t === 'set') Object.assign(S.set, d.v);
  }
  // Chuỗi ngày: đủ 4 ô là một ngày học. Mỗi 7 ngày được nghỉ 1 ngày mà không đứt chuỗi.
  const ok = d => Object.keys(S.days[d]?.st || {}).length >= 4;
  let d = ymd(), streak = 0, since = 7;
  if (!ok(d)) d = addDays(d, -1);
  for (;;) { if (ok(d)) { streak++; since++; } else if (since >= 7 && ok(addDays(d, -1))) since = 0; else break; d = addDays(d, -1); }
  S.streak = streak;
  S.active = Object.keys(S.days).filter(ok).length;
  S.full = Object.values(S.days).filter(D => Object.keys(D.st).length === 9).length;
  S.stars = S.earned - S.spent;
  S.mOk = Object.values(S.missions).filter(m => m.status === 'ok').length;
  S.stage = [0, 40, 100, 180, 280, 400, 540, 700, 880, 1080, 1300, 1550].filter(x => S.earned >= x).length;
  S.next = [0, 40, 100, 180, 280, 400, 540, 700, 880, 1080, 1300, 1550][S.stage];
  return CACHE[kid] = S;
}
const family = () => EV.filter(e => e.kid === '*' && e.t === 'fam').sort((a, b) => a.ts - b.ts).reduce((o, e) => ({ ...o, ...e.d.v }), {});
const nameOf = k => family()['name_' + k] || KKPP.names[k] || { b: 'Ba', m: 'Mẹ' }[k];
// Huy chương: [mã, tên, giá trị hiện tại, mốc, có quà thật]
function medals(S) {
  const strong = Object.values(S.topics).filter(([c, n]) => n >= 20 && c / n >= 0.85).length;
  return [
    ['d1', 'Khởi động', S.active, 1], ['d7', '7 ngày học', S.active, 7, 1], ['d30', '30 ngày học', S.active, 30, 1], ['d60', '60 ngày học', S.active, 60, 1], ['d100', '100 ngày học', S.active, 100, 1],
    ['s5', 'Chuỗi 5 ngày', S.streak, 5], ['s14', 'Chuỗi 14 ngày', S.streak, 14, 1],
    ['f1', 'Trọn vẹn 9 ô', S.full, 1], ['f10', '10 ngày trọn 9 ô', S.full, 10, 1],
    ['c100', '100 câu đúng', S.correct, 100], ['c500', '500 câu đúng', S.correct, 500, 1], ['c1500', '1500 câu đúng', S.correct, 1500, 1],
    ['x10', 'Sửa 10 lỗi sai', S.fixed, 10], ['x40', 'Sửa 40 lỗi sai', S.fixed, 40, 1],
    ['m3', '3 thử thách', S.mOk, 3], ['m12', '12 thử thách', S.mOk, 12, 1],
    ['k8', '8 kỹ năng sống', Object.keys(S.skills).length, 8], ['k24', '24 kỹ năng sống', Object.keys(S.skills).length, 24, 1],
    ['t3', 'Vững 3 chủ đề', strong, 3, 1],
    ['h10', '10 chuyện hay', Object.keys(S.cards).length, 10], ['h50', '50 chuyện hay', Object.keys(S.cards).length, 50, 1], ['n8', '8 tuần đố cả nhà', Object.keys(S.fam).length, 8, 1],
    ['v5', '5 trận cùng cả nhà', S.dau, 5], ['v30', '30 trận cùng cả nhà', S.dau, 30, 1], ['l10', '10 lời khen trao đi', S.khen, 10, 1], ['a14', '14 ngày trả lời câu hỏi', S.hoi, 14, 1],
  ].map(([id, n, v, max, gift]) => ({ id, n, v: Math.min(v, max), max, gift, got: v >= max || EV.some(e => e.t === 'medal' && e.kid === S._k && e.d.m === id) }));
}
function medalsOf(kid) { const S = state(kid); S._k = kid; return medals(S); }
// Ghi lại huy chương đã đạt, để chuỗi ngày đứt sau này cũng không mất huy chương
function awardNew(kid) {
  const have = new Set(EV.filter(e => e.t === 'medal' && e.kid === kid).map(e => e.d.m));
  const fresh = medalsOf(kid).filter(m => m.got && !have.has(m.id));
  fresh.forEach(m => emit(kid, 'medal', { m: m.id, n: m.n, gift: !!m.gift }));
  return fresh;
}

function report(kid, from, len = 7) {
  const S = state(kid), days = [...Array(len)].map((_, i) => addDays(from, i)), W = { from, days: [], min: 0, c: 0, n: 0, sub: {}, top: {}, hab: {}, moods: [], notes: [], active: 0, stars: 0, game: 0 };
  for (const d of days) {
    const D = S.days[d]; W.days.push({ d, min: D ? Math.round(D.sec / 60) : 0, st: D ? Object.keys(D.st).length : 0 });
    if (!D) continue;
    W.min += D.sec / 60; W.c += D.c; W.n += D.n; W.stars += D.stars; W.game += D.game / 60;
    if (Object.keys(D.st).length >= 4) W.active++;
    for (const [src, dst] of [[D.sub, W.sub], [D.top, W.top]]) for (const k in src) { const a = dst[k] ??= [0, 0]; a[0] += src[k][0]; a[1] += src[k][1]; }
    for (const k in D.hab) W.hab[k] = (W.hab[k] || 0) + 1;
    if (D.mood != null) W.moods.push([d, D.mood]);
    if (D.note) W.notes.push([d, D.note]);
  }
  W.min = Math.round(W.min); W.game = Math.round(W.game);
  const tops = Object.entries(W.top).filter(([, [, n]]) => n >= 4).map(([t, [c, n]]) => ({ t, name: topicName(kid, t), p: Math.round(c / n * 100), n })).sort((a, b) => a.p - b.p);
  W.weak = tops.filter(t => t.p < 70).slice(0, 3); W.strong = tops.filter(t => t.p >= 85).slice(-3).reverse();
  W.missions = Object.values(S.missions).filter(m => m.status === 'ok' && m.done >= from && m.done <= days[len - 1]).length;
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
const topicName = (kid, id) => (TOPICS[kid].find(t => t[0] === id) || [0, 0, id === 'logic' ? 'Đố tư duy' : id])[2];
function advice(kid, W, P) {
  const a = [], N = nameOf(kid), S = state(kid);
  if (!W.n) return [`Tuần này ${N} chưa học trên web. Ngồi cạnh con làm 4 ô đầu tiên, khoảng 15 phút, là cách bắt đầu dễ nhất.`];
  if (W.active < 4) a.push(`${N} học ${W.active} ngày. Chọn một giờ cố định, gắn với việc có sẵn như sau bữa tối, sẽ dễ giữ hơn là nhắc nhiều lần.`);
  else a.push(`${N} đã giữ được ${W.active} ngày học. Khen cụ thể sự đều đặn này, đừng chỉ khen điểm.`);
  W.weak.forEach(t => a.push(`${t.name}: đúng ${t.p}% trong ${t.n} câu. Nhờ con giảng lại một câu sai cho ba mẹ nghe, ba mẹ sẽ thấy con vướng ở bước nào.`));
  if (P.n >= 10 && W.n >= 10) { const x = Math.round(W.c / W.n * 100) - Math.round(P.c / P.n * 100); if (Math.abs(x) >= 5) a.push(x > 0 ? `Tỉ lệ đúng tăng ${x} điểm phần trăm so với tuần trước.` : `Tỉ lệ đúng giảm ${-x} điểm phần trăm so với tuần trước. Xem con có thiếu ngủ hoặc gặp chủ đề mới không.`); }
  if ((W.hab.ngu || 0) < 4) a.push(`Con chỉ đánh dấu ngủ đúng giờ ${W.hab.ngu || 0} trên 7 ngày. Cất điện thoại cả nhà ngoài phòng ngủ thường hiệu quả hơn là nhắc.`);
  if (W.moods.filter(m => m[1] >= 3).length >= 2) a.push('Có từ 2 ngày con thấy buồn hoặc căng thẳng. Dành 10 phút nói chuyện riêng, hỏi "hôm nay chuyện gì khó nhất?" và nghe trước khi góp ý.');
  const hard = W.spots.filter(s => s.hard), left = W.spots.filter(s => !s.hard && !s.ok);
  if (hard.length) a.push(`${hard.map(s => s.idea).join(', ')}: trang đã giảng lại nhiều lần mà con vẫn vướng. Nên nhờ thầy cô, ở dưới có sẵn tin nhắn để sao chép.`);
  if (left.length) a.push(`${left.map(s => s.idea).join(', ')}: con vừa được giảng lại nhưng chưa vững. Ba mẹ không cần giảng, chỉ cần hỏi "bước đầu tiên là gì?" và nghe con nói.`);
  if (S.set.gameMin && W.game > S.set.gameMin * 7) a.push('Thời gian chơi trên web vượt mức đã đặt.');
  return a;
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
async function sync() {
  const n = NET();
  if (!n.api || !n.code) return;
  if (syncing) { again = true; return; }
  syncing = true; let ok = true; const sent = [];
  try {
    do {
      again = false;
      for (;;) {
        const giu = held(), cho = new Set(OUT), send = EV.filter(e => cho.has(e.id) && !giu(e)).slice(0, 200), set = new Set(send.map(e => e.id));
        const r = await call({ op: 'sync', since: SEQ, events: send });
        const have = new Set(EV.map(e => e.id)), add = r.events.filter(e => e && e.id && e.d && !have.has(e.id));
        EV.push(...add); OUT = OUT.filter(i => !set.has(i)); SEQ = r.seq; sent.push(...send);
        LS.set('ev', EV); LS.set('out', OUT); LS.set('seq', SEQ);
        if (add.length) { CACHE = {}; dispatchEvent(new CustomEvent('kkpp-data', { detail: add })); }
        if (!r.more && send.length < 200) break;
      }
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
