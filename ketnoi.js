// Cả nhà kết nối: trò chuyện, thách đấu, câu hỏi mỗi ngày, lời khen, mục tiêu chung và thông báo.
// Mọi thứ là sự kiện trong store.js. d.w là người gửi khi sự kiện thuộc về cả nhà (kid = '*').
const me = () => adult || kid;
const nho = w => w === 'k' || w === 'p';
const nho2 = w => NHA.includes(w);
const xung = w => nho(w) ? 'con' : { o: 'ông', n: 'bà' }[w] || 'mình';
const NHA = ['b', 'm', 'k', 'p']; // ông (o), bà (n) được thêm khi đã tạo mã, xem capNha
const khac = () => NHA.filter(x => x !== me());
const ava = w => w === 'k' ? robot(12, 'av') : squishy({ p: 4, b: 6, m: 0, o: 7, n: 2 }[w] ?? 3, 'vui', 'av');
const sortEV = () => [...EV].sort((a, b) => a.ts - b.ts);
const hm = ts => { const d = new Date(ts); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const inNha = () => view === 'nha' || (view === 'parent' && parentOk && tab === 'nha');
let sub = 'chat', want = null, DAU = 'mot'; // DAU: phần đang mở trong mục chơi

const ICON = [...'😀😂🤣😊😍🥰😘😎🤩🥳😜🤔😴😭😢😡😱🙄🤗🙏👍👎👏💪👌🙌👋🤝❤💖💯🔥⭐🎉🎂🎁⚽🏆🤖🧩🐱🐶🐰🐻🌸🌈🍜🍕🍦🧋🍉🚗🏠📚💤'];
const THA = ['❤️', '😂', '👍', '😮', '😢', '👏'];
const BANH = svg('0 0 48 48', '<circle cx="24" cy="24" r="21" fill="#fff" stroke="#23262f" stroke-width="2.5"/><path d="M24 14l9.500 7-3.600 11H18l-3.600-11z" fill="#23262f"/><path d="M24 14V4M33.500 21l9-4M30 32l6 8M18 32l-6 8M14.500 21l-9-4" stroke="#23262f" stroke-width="2.500"/>', 'sq');
const STICKER = [['Yêu cả nhà', () => squishy(0)], ['Giỏi quá!', () => medal(true, 0)], ['Cố lên!', () => robot(12, 'sq')], ['Đói bụng rồi', () => squishy(5)], ['Ngủ ngon nha', () => squishy(3, 'ngu')], ['Cười xỉu', () => face(0)], ['Cảm ơn nha', () => squishy(4)], ['Buồn xíu', () => face(3)], ['Về tới nhà rồi!', () => squishy(8)], ['Đi đá banh!', () => BANH], ['Ôm cái nào', () => squishy(6)], ['Đang bận xíu', () => face(4)]];

// ----- Trò chuyện -----
const CH = { panel: null, open: null, n: 60, draft: '', to: null };
let ST = { key: '', items: [], tha: {}, phieu: {} };
// Tin nhắn (items) và tin vui của nhà (tin) tách riêng: ô chat chỉ để nói chuyện, ai đạt gì thì nằm ở mục Tin nhà.
// Mỗi tin: k là loại (huy, khen, vui, thang, nho), w là người được nhắc tới, null là chuyện chung cả nhà.
function stream() {
  const key = EV.length + (EV[EV.length - 1]?.id || ''); if (ST.key === key) return ST;
  const items = [], tin = [], tha = {}, phieu = {}, by = {}, once = new Set();
  const bao = (e, w, k, x) => tin.push({ id: e.id, ts: e.ts, w: w || null, k, x, ai: e.d.w || e.kid });
  const lan1 = k => !once.has(k) && !!once.add(k);
  for (const e of sortEV()) {
    const d = e.d, N = w => nameOf(w);
    if (e.kid === '*') {
      if (e.t === 'chat') items.push(by[e.id] = { id: e.id, ts: e.ts, w: d.w, d });
      else if (e.t === 'cdel') { if (by[d.m]?.w === d.w) by[d.m].gone = true; }
      else if (e.t === 'cre') { const o = tha[d.m] ??= {}; if (o[d.w] === d.e) delete o[d.w]; else o[d.w] = d.e; }
      else if (e.t === 'vote') { const o = phieu[d.m] ??= {}; if (o[d.w] == null) o[d.w] = +d.i; }
      else if (e.t === 'dend') { if (lan1('d' + d.id)) d.win ? bao(e, d.win, 'thang', tenTran(d)) : bao(e, null, 'nho', d.ps ? `Máy thắng cả nhà ván ${tenTran(d)}` : `${N(d.a)} và ${N(d.b)} hòa nhau, ${tenTran(d)}`); }
      else if (e.t === 'skmoi') { if (lan1('s' + (d.ids || []).join())) bao(e, null, 'nho', `Có ${(d.ids || []).length} chỗ đi chơi mới, xem ở mục Đi chơi`); }
      else if (e.t === 'chot') { if (d.v) bao(e, null, 'vui', `${N(d.w)} chốt cả nhà cùng đi: ${d.t}`); }
      else if (e.t === 'kich') { if (lan1('k' + d.date)) bao(e, null, 'vui', 'cả nhà diễn một màn kịch tiếng Anh'); }
      else if (e.t === 'goal') { if (lan1('g' + d.w)) bao(e, null, 'vui', 'đạt mục tiêu chung của tuần!'); }
    } else if (e.t === 'medal') { if (lan1(e.kid + d.m)) bao(e, e.kid, 'huy', d.n); }
    else if (e.t === 'feat') bao(e, e.kid, 'vui', d.n);
    else if (e.t === 'khen') bao(e, d.to, 'khen', d.x);
    else if (e.t === 'khoec') { if (lan1('c' + e.kid + d.id)) bao(e, e.kid, 'nho', `chuyển ba mẹ xem: ${d.n}`); }
    else if (e.t === 'famq') { if (lan1('f' + e.kid + d.w)) bao(e, e.kid, 'nho', 'chơi xong Đố cả nhà tuần này'); }
  }
  return ST = { key, items: items.filter(x => !x.gone), tin, tha, phieu };
}
const daDoc = () => LS.get('doc_' + me(), 0);
const chuaDoc = () => { const t = daDoc(); return stream().items.filter(x => x.ts > t && x.w !== me()).length; };
function docHet() { const I = stream().items, t = I.length ? I[I.length - 1].ts : 0; if (t > daDoc()) LS.set('doc_' + me(), t); try { navigator.clearAppBadge?.().catch(() => {}); } catch {} }

// ----- Tin nhà: mỗi ngày mỗi người một thẻ, việc lớn ở trên, việc nhỏ gom một dòng -----
let TINN = 7;
const TIM = ['👏', '❤️', '🎉'];
const tinChua = () => { const t = LS.get('doctin_' + me(), daDoc()), g = Date.now() - 1728e5; return stream().tin.filter(x => x.ts > t && x.ts > g && x.ai !== me()); };
function docTin() { const I = stream().tin, t = I.length ? I[I.length - 1].ts : 0; if (t > LS.get('doctin_' + me(), 0)) LS.set('doctin_' + me(), t); }
const hoa1 = s => s.charAt(0).toUpperCase() + s.slice(1);
const gomLai = L => { const m = new Map(); for (const x of L) m.set(x, (m.get(x) || 0) + 1); return [...m].map(([x, n]) => n > 1 ? `${x} (${n} lần)` : x); };
function tinDong(L) {
  const c = k => L.filter(x => x.k === k), H = c('huy'), T = c('thang'), n = c('nho'), o = [];
  if (H.length) o.push(`<li><b>${H.length > 1 ? H.length + ' huy chương' : 'Huy chương'}:</b> ${H.map(x => h(x.x)).join(', ')}</li>`);
  c('khen').forEach(x => o.push(`<li><b>${h(nameOf(x.ai))} khen:</b> ${h(x.x)}</li>`));
  gomLai(c('vui').map(x => x.x)).forEach(x => o.push(`<li>${h(hoa1(x))}</li>`));
  if (T.length) { const G = gomLai(T.map(x => x.x)); o.push(`<li>Thắng ${T.length} ván${G.length > 1 ? ': ' + G.map(h).join(', ') : ' ' + h(T[0].x)}</li>`); }
  if (n.length) o.push(`<li class="nhe">${gomLai(n.map(x => x.x)).map(x => h(hoa1(x))).join('. ')}</li>`);
  return o.join('');
}
function tinHtml() {
  const S = stream(), w = me(), D = {}; for (const x of S.tin) ((D[ymd(new Date(x.ts))] ??= {})[x.w || '*'] ??= []).push(x);
  const N = Object.keys(D).sort().reverse(); if (!N.length) return '<p class="empty">Chưa có tin nào. Ai có huy chương, được khen hay thắng ván nào thì hiện ở đây.</p>';
  return `${N.slice(0, TINN).map((d, i) => `<h2 ${i ? '' : 'class="dau"'}>${d === ymd() ? 'Hôm nay' : d === addDays(ymd(), -1) ? 'Hôm qua' : `${dayVN(d)}, ${dm(d)}`}</h2>${Object.entries(D[d]).sort((a, b) => b[1][b[1].length - 1].ts - a[1][a[1].length - 1].ts).map(([z, L]) => {
    const id = `tin:${z}:${d}`, G = {}; for (const [k, e] of Object.entries(Object.assign({}, ...L.map(x => S.tha[x.id]), S.tha[id]))) (G[e] ??= []).push(k); const minh = S.tha[id]?.[w];
    return `<article class="tnha">${z === '*' ? star : ava(z)}<div><h3>${z === '*' ? 'Cả nhà' : h(nameOf(z))}</h3><ul>${tinDong(L)}</ul>${Object.keys(G).length ? `<p class="re">${Object.entries(G).map(([e, k]) => `<span>${h(e)} ${k.map(q => h(nameOf(q))).join(', ')}</span>`).join('')}</p>` : ''}${z === w ? '' : `<div class="tim">${TIM.map(e => `<button data-tha="${e}" data-m="${id}" aria-pressed="${minh === e}" aria-label="Thả ${e} cho ${z === '*' ? 'cả nhà' : h(nameOf(z))}">${e}</button>`).join('')}</div>`}</div></article>`;
  }).join('')}`).join('')}${N.length > TINN ? '<p class="giua"><button class="btn alt" data-tincu="1">Xem mấy ngày trước nữa</button></p>' : ''}`;
}
const toIcon = s => s.length <= 16 && /^(\p{Extended_Pictographic}|\p{Emoji_Modifier}|\uFE0F|\u200D|\s)+$/u.test(s);
const PU = {};
function bubble(x, P) {
  const d = x.d, w = me();
  if (d.st != null && STICKER[d.st]) return `<div class="stk">${STICKER[d.st][1]()}<b>${STICKER[d.st][0]}</b></div>`;
  if (d.ph) return `<button class="pic" data-zoom="${h(d.ph)}" aria-label="Xem ảnh lớn"><img data-cp="${h(d.ph)}" alt="Ảnh ${h(nameOf(x.w))} gửi" ${PU[d.ph] ? `src="${PU[d.ph]}"` : ''}></button>${d.x ? `<p class="bub">${h(d.x)}</p>` : ''}`;
  if (d.v) return CLIP[d.v]?.url ? (/^image/.test(d.ty) ? `<img class="gif" src="${CLIP[d.v].url}" alt="Ảnh động">` : `<video src="${CLIP[d.v].url}" controls playsinline></video>`) : `<button class="btn alt clip" data-clip="${h(d.v)}" data-n="${+d.n}" data-ty="${h(d.ty)}">${CLIP[d.v]?.busy ? 'Đang tải clip...' : `Xem ${/^image/.test(d.ty) ? 'ảnh động' : 'clip'}, ${so(+d.mb || 0)} MB`}</button>${x.w === w && dangGui(d.v) ? `<small>Đang gửi, còn ${dangGui(d.v)} phần</small>` : ''}`;
  if (d.q) {
    const v = P || {}, mine = v[w], n = Object.keys(v).length, show = mine != null || (d.an != null && x.w === w);
    return `<div class="bub poll"><small>${d.an != null ? 'Đố cả nhà' : 'Hỏi cả nhà'}</small><b>${h(d.q)}</b>${(d.op || []).map((o, i) => { const ai = Object.keys(v).filter(k => v[k] === i); return show ? `<div class="po ${d.an === i ? 'dung' : ''} ${mine === i ? 'chon' : ''}"><i style="width:${n ? ai.length / n * 100 : 0}%"></i><span>${h(o)}${d.an === i ? ' (đáp án)' : ''}</span><em>${ai.map(k => h(nameOf(k))).join(', ')}</em></div>` : `<button data-vote="${i}" data-m="${x.id}">${h(o)}</button>`; }).join('')}${show ? '' : `<small>${n ? `${n} người trả lời rồi. ` : ''}Chọn xong mới thấy câu trả lời của cả nhà.</small>`}</div>`;
  }
  return `<p class="bub ${toIcon(d.x || '') ? 'to' : ''}">${h(d.x)}</p>`;
}
function streamHtml() {
  const S = stream(), I = S.items.slice(-CH.n), w = me(); let ngay = '', truoc = null;
  if (!I.length) return `<p class="empty">Chưa có tin nhắn nào. Gửi một nhãn dán để mở màn nha.</p>`;
  return `${S.items.length > CH.n ? '<p class="giua"><button class="x" data-a="cxem">Xem tin cũ hơn</button></p>' : ''}${I.map(x => {
    const d0 = ymd(new Date(x.ts)), moi = d0 !== ngay, lien = !moi && truoc && truoc.w === x.w && x.ts - truoc.ts < 3e5; ngay = d0; truoc = x;
    const T = Object.entries(S.tha[x.id] || {}), G = {}; T.forEach(([k, e]) => (G[e] ??= []).push(k));
    const re = `${T.length ? `<span class="re">${Object.entries(G).map(([e, k]) => `<span>${h(e)} ${k.map(z => h(nameOf(z))).join(', ')}</span>`).join('')}</span>` : ''}`;
    const nut = `<button class="tha" data-mo="${x.id}" aria-label="Thả cảm xúc" aria-expanded="${CH.open === x.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.500 14q3.500 4 7 0M9 9.500v.5M15 9.500v.5"/></svg></button>`;
    const bar = CH.open === x.id ? `<div class="thanh">${THA.map(e => `<button data-tha="${e}" data-m="${x.id}">${e}</button>`).join('')}${x.w === w ? `<button class="x" data-cdel="${x.id}">Xóa</button>` : ''}</div>` : '';
    return `${moi ? `<p class="ngay">${d0 === ymd() ? 'Hôm nay' : d0 === addDays(ymd(), -1) ? 'Hôm qua' : `${dayVN(d0)}, ${dm(d0)}`}</p>` : ''}<article class="msg ${x.w === w ? 'mine' : ''} ${lien ? 'lien' : ''}">${x.w === w ? '' : ava(x.w)}<div>${x.w === w || lien ? '' : `<small>${h(nameOf(x.w))}</small>`}<div class="line1">${bubble(x, S.phieu[x.id])}${nut}</div>${re}${bar}<time>${hm(x.ts)}</time></div></article>`;
  }).join('')}`;
}
const PANEL = {
  icon: () => `<div class="icons">${ICON.map(e => `<button type="button" data-icon="${e}">${e}</button>`).join('')}</div>`,
  stk: () => `<div class="stks">${STICKER.map(([n, f], i) => `<button type="button" data-stk="${i}">${f()}<span>${n}</span></button>`).join('')}</div>`,
  hoi: () => `<form data-f="hoi" class="form"><label for="hq">Câu hỏi cho cả nhà</label><input id="hq" maxlength="160" required placeholder="Cuối tuần này mình đi đâu?"><div class="f2">${[0, 1, 2, 3].map(i => `<p><label for="ho${i}">Lựa chọn ${i + 1}${i > 1 ? ' (có thể bỏ trống)' : ''}</label><input id="ho${i}" maxlength="60" ${i < 2 ? 'required' : ''}></p>`).join('')}</div><label for="han">Kiểu câu hỏi</label><select id="han"><option value="">Lấy ý kiến, không có đáp án</option>${[0, 1, 2, 3].map(i => `<option value="${i}">Đố cả nhà, đáp án là lựa chọn ${i + 1}</option>`).join('')}</select><button class="btn">Gửi câu hỏi</button></form>`,
};
const chatHtml = () => `<div id="stream" class="stream">${streamHtml()}</div><div class="soan"><div id="panel" ${CH.panel ? '' : 'hidden'}>${CH.panel ? PANEL[CH.panel]() : ''}</div><div class="cong">${[['icon', 'Icon'], ['stk', 'Nhãn dán'], 0, ['hoi', 'Hỏi cả nhà']].map(x => x ? `<button class="chip" data-panel="${x[0]}" aria-pressed="${CH.panel === x[0]}">${x[1]}</button>` : '<label class="chip file2">Ảnh, clip<input type="file" accept="image/*,video/*" id="cfile"></label>').join('')}</div><form data-f="chat" class="go"><input id="cx" maxlength="1000" autocomplete="off" enterkeyhint="send" aria-label="Tin nhắn" placeholder="Nhắn cho cả nhà" value="${h(CH.draft)}"><button class="btn">Gửi</button></form></div>`;
const cuoi = () => scrollTo(0, document.documentElement.scrollHeight);
const ganCuoi = () => document.documentElement.scrollHeight - innerHeight - scrollY < 160;
function veStream(xuong) {
  const s = document.getElementById('stream'); if (!s) return; const g = xuong || ganCuoi();
  const phat = [...s.querySelectorAll('video')].some(v => !v.paused && !v.ended); if (phat && !xuong) return;
  s.innerHTML = streamHtml(); anhChat(); docHet(); if (g) cuoi();
}
function vePanel() { const p = document.getElementById('panel'); if (!p) return; p.hidden = !CH.panel; p.innerHTML = CH.panel ? PANEL[CH.panel]() : ''; document.querySelectorAll('[data-panel]').forEach(b => b.setAttribute('aria-pressed', b.dataset.panel === CH.panel)); }
const anhChat = () => document.querySelectorAll('img[data-cp]:not([src])').forEach(async im => {
  const id = im.dataset.cp, d = PU[id] ? 1 : await photoGet(id);
  if (!d) { im.replaceWith(Object.assign(document.createElement('span'), { className: 'muted', textContent: 'Ảnh chưa tải được, lát nữa thử lại' })); return; }
  PU[id] ??= URL.createObjectURL(await (await fetch(d)).blob()); const g = ganCuoi(); im.onload = () => g && inNha() && sub === 'chat' && cuoi(); im.src = PU[id];
});
const gui = d => { emit('*', 'chat', { w: me(), ...d }); CH.open = null; veStream(true); nhanh(); };

// Clip được cắt thành từng phần 3 MB. Bộ đồng bộ chỉ nhận tệp ghi nhãn jpeg nên mỗi phần mang nhãn đó, loại thật nằm trong d.ty.
const PHAN = 3e6, MAXMB = 40, CLIP = {};
const dangGui = v => NET().api ? LS.get('ph', []).filter(x => x.startsWith(v + 'c')).length : 0;
const docTep = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(new Error('Không đọc được tệp này')); r.readAsDataURL(b); });
async function guiTep(f) {
  if (/^image\//.test(f.type) && f.type !== 'image/gif') { const data = await shrink(f), id = uid(); await photoPut(id, data); LS.set('ph', [...LS.get('ph', []), id]); return gui({ ph: id }); }
  if (!/^(video\/|image\/gif)/.test(f.type)) throw new Error('Chỉ gửi được ảnh và clip');
  if (f.size > MAXMB * 1e6) throw new Error(`Clip nặng ${Math.round(f.size / 1e6)} MB. Cắt ngắn còn dưới ${MAXMB} MB (khoảng 30 giây) rồi gửi lại nha.`);
  const v = uid(), n = Math.ceil(f.size / PHAN), ids = [];
  for (let i = 0; i < n; i++) { const id = v + 'c' + i; if (!await photoPut(id, 'data:image/jpeg;base64,' + (await docTep(f.slice(i * PHAN, (i + 1) * PHAN))).split(',')[1], true)) throw new Error('Máy không còn đủ chỗ để gửi clip'); ids.push(id); }
  CLIP[v] = { url: URL.createObjectURL(f) }; LS.set('ph', [...LS.get('ph', []), ...ids]);
  gui({ v, n, ty: f.type.slice(0, 40), mb: Math.round(f.size / 1e5) / 10 });
}
async function xemClip(v, n, ty) {
  if (CLIP[v]?.busy || !(n > 0 && n < 50) || !/^(video\/[\w.+-]+|image\/gif)$/.test(ty)) return; CLIP[v] = { busy: true }; veStream();
  try {
    const P = Array(n); let i = 0;
    await Promise.all([0, 1, 2].map(async () => { while (i < n) { const j = i++, d = await photoGet(v + 'c' + j, true); if (!d) throw new Error('Clip chưa tải được, thử lại sau nha'); P[j] = await (await fetch(d)).blob(); } }));
    CLIP[v] = { url: URL.createObjectURL(new Blob(P, { type: ty })) };
  } catch (x) { delete CLIP[v]; toast(x.message); }
  veStream();
}

// ----- Thách đấu -----
const O = 11, HET = 14 * 864e5;
const tenTran = d => TENBAI[d.g] ? (d.g === 'uno' ? 'bài màu' : 'tiến lên') : d.g === 'caro' ? (d.quiz ? 'cờ caro có câu đố' : 'cờ caro') : d.top === 'nhaanh' ? 'đấu tiếng Anh' : `đấu trí ${d.top && SUBJ[d.top] ? SUBJ[d.top] : 'tổng hợp'}`;
function thang5(B, i, w) {
  const x = i % O, y = i / O | 0;
  for (const [a, b] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const L = [i]; for (const s of [1, -1]) for (let k = 1; ; k++) { const X = x + a * k * s, Y = y + b * k * s; if (X < 0 || Y < 0 || X >= O || Y >= O || B[Y * O + X] !== w) break; L.push(Y * O + X); } if (L.length >= 5) return L; }
  return null;
}
let DT = { key: '', D: {} };
function trans() {
  const key = EV.length + (EV[EV.length - 1]?.id || ''); if (DT.key === key) return DT.D;
  // Ván bài đã ghi kết quả thì không chơi lại từ đầu, để máy khỏi chậm
  const D = {}, xong = {}; for (const e of EV) if (e.t === 'dend' && e.d.ps) xong[e.d.id] = e.d;
  for (const e of sortEV()) {
    if (e.kid !== '*') continue; const d = e.d, x = D[d.id];
    if (e.t === 'duel' && d.ps) { if (!TENBAI[d.g] || !Array.isArray(d.ps) || d.ps.length < 2 || d.ps.length > 4) continue; const z = xong[e.id], S = z ? null : chayMay(chiaVan(d.g, +d.hat, d.ps)); D[e.id] = { ...d, id: e.id, ts: e.ts, at: e.ts, truoc: 0, S, turn: S?.turn, n: 0, roi: [], done: !!z, win: z?.win || null, xep: z?.xep }; continue; }
    if (x && !x.done && ['dmove', 'dans', 'dquit'].includes(e.t)) x.cuoi = d.w;
    if (x?.ps) {
      if (e.t === 'dend') x.at = e.ts; const S = x.S; if (!S || S.done) continue;
      if (e.t === 'dmove') { const w = d.ho || d.w; if (d.n !== S.n || S.turn !== w || !nguoiCua(x).includes(d.w) || (d.ho && e.ts - x.at < LAU) || !diBai(S, w, d.ho ? mayDi(S) : d.m)) continue; }
      else if (e.t === 'dquit' && nguoiCua(x).includes(d.w) && !S.roi.includes(d.w)) { S.roi.push(d.w); x.roi.push(d.w); if (nguoiCua(x).every(w => S.roi.includes(w))) { S.done = true; x.done = x.bo2 = true; x.at = e.ts; continue; } } else continue;
      chayMay(S); x.truoc = x.at; x.at = e.ts; x.n = S.n; x.turn = S.turn; if (S.done) { x.done = true; x.xep = S.xep; x.win = laMay(S, S.xep[0]) ? null : S.xep[0]; } continue;
    }
    if (e.t === 'duel') D[e.id] = { ...d, id: e.id, ts: e.ts, at: e.ts, turn: d.a, n: 0, B: Array(O * O).fill(null), ans: {}, done: false, win: null, truoc: 0 };
    else if (!x) continue;
    else if (e.t === 'dmove') {
      if (x.g !== 'caro' || x.done || d.w !== x.turn || d.n !== x.n) continue;
      if (d.i >= 0) { if (!(d.i < O * O) || x.B[d.i]) continue; x.B[d.i] = d.w; x.last = d.i; const L = thang5(x.B, d.i, d.w); if (L) { x.done = true; x.win = d.w; x.L = L; } else if (x.B.every(Boolean)) x.done = true; }
      x.truoc = x.at; x.at = e.ts; x.n++; x.bo = d.i < 0 ? d.w : null; x.turn = d.w === x.a ? x.b : x.a;
    } else if (e.t === 'dans') {
      if (x.g !== 'tri' || x.ans[d.w] || ![x.a, x.b].includes(d.w)) continue; x.ans[d.w] = d; x.at = e.ts; const A = x.ans[x.a], B = x.ans[x.b];
      if (A && B) { x.done = true; x.win = A.c !== B.c ? (A.c > B.c ? x.a : x.b) : A.sec !== B.sec ? (A.sec < B.sec ? x.a : x.b) : null; }
    } else if (e.t === 'dquit' && !x.done && [x.a, x.b].includes(d.w)) { x.done = true; x.quit = d.w; x.win = d.w === x.a ? x.b : x.a; x.at = e.ts; }
  }
  DT = { key, D }; return D;
}
const cuaMinh = () => Object.values(trans()).filter(x => nguoiCua(x).includes(me()) && !x.roi?.includes(me()));
const luotMinh = x => !x.done && Date.now() - x.at < HET && (x.g === 'caro' || x.ps ? x.turn === me() : !x.ans[me()]);
const choMinh = () => cuaMinh().filter(luotMinh);
// Trận xong thì người đi nước cuối ghi kết quả một lần để giữ bảng điểm; máy kia chỉ ghi thay nếu chờ 20 giây chưa thấy. Con được sao vì đã chơi, không phải vì thắng.
function chot() {
  const co = new Set(EV.filter(e => e.t === 'dend').map(e => e.d.id));
  for (const x of cuaMinh()) if (x.done && !co.has(x.id) && !x.bo2 && (x.cuoi === me() || Date.now() - x.at > 20000)) emit('*', 'dend', { id: x.id, win: x.win, a: x.a, b: x.b, g: x.g, ...(x.ps && { ps: x.ps, xep: x.xep }), quiz: x.quiz, top: x.top, w: me() });
  if (!adult && nho(kid)) { const da = new Set(EV.filter(e => e.t === 'dplay' && e.kid === kid).map(e => e.d.id)); for (const x of cuaMinh()) if (x.done && x.quit !== kid && (x.n >= 9 || x.g === 'tri' || x.ps) && !da.has(x.id)) emit(kid, 'dplay', { id: x.id }); }
}
function bangDiem() {
  const o = {}, once = new Set(); NHA.forEach(w => o[w] = { n: 0, w: 0 });
  for (const e of sortEV()) if (e.t === 'dend' && !once.has(e.d.id)) { once.add(e.d.id); for (const w of nguoiCua(e.d)) if (o[w]) { o[w].n++; if (e.d.win === w) o[w].w++; } }
  return o;
}
// Ba mẹ nhận câu của lớp con đang đấu, để ôn cùng chương trình với con. Hai con thì mỗi bé một bộ đúng lớp mình.
function boDe(lop, top) {
  const loc = L => L.filter(q => q && !q.type && !q.auto && q.w?.length >= 2), out = [], them = q => { if (q && !out.some(o => o.q === q.q)) out.push(q); };
  for (let i = 0; i < 12 && out.length < 5; i++) if (top) loc(drawFrom(lop, openTopics(lop, top), 8)).forEach(them); else for (const s of ['toan', 'anh', 'khtn', 'van', 'sudia']) them(loc(drawFrom(lop, openTopics(lop, s), 4))[0]);
  return out.slice(0, 5).map(q => ({ key: q.key, topic: q.topic, subj: q.subj, q: q.q, a: q.a, ex: q.ex, op: shuffle([q.a, ...q.w]) }));
}
const TD = { b: null, g: 'caro', top: '', ban: [], may: 1 };
let DU = null, sel = null, QZ = null, U = null;
function taoTran() {
  if (TENBAI[TD.g]) {
    const N = [me(), ...TD.ban.filter(x => x !== me())], ps = [...N]; if (N.length < 2) return toast('Chọn ít nhất một người chơi cùng nha');
    if (cuaMinh().some(x => x.g === TD.g && !x.done && Date.now() - x.at < HET && nguoiCua(x).sort().join() === [...N].sort().join())) return toast('Nhóm này đang có một ván chưa xong, chơi cho hết đã nha');
    if (TD.may) for (let i = 1; ps.length < 4; i++) ps.splice(Math.min(ps.length, i * 2 - 1), 0, 'x' + i);
    const e = emit('*', 'duel', { w: me(), a: me(), b: N[1], g: TD.g, ps, hat: R(1, 2e9) }); nhanh(); return moTran(e.id);
  }
  const a = me(), b = TD.b, g = TD.g === 'tri' ? 'tri' : 'caro', quiz = TD.g === 'caroq' ? 1 : 0; if (!b || b === a) return toast('Chọn người muốn thách đấu trước nha');
  if (cuaMinh().filter(x => !x.done && x.a === a && x.b === b && x.g === g && Date.now() - x.at < HET).length) return toast('Hai người đang có một trận loại này chưa xong');
  const chung = pick(['k', 'p']), lv = { [a]: nho(a) ? a : nho(b) ? b : chung, [b]: nho(b) ? b : nho(a) ? a : chung }, d = { w: a, a, b, g, quiz, top: g === 'tri' ? TD.top : '', lv };
  if (g === 'tri' && TD.top === 'nhaanh') { d.lv = { [a]: a, [b]: b }; d.qs = { [a]: deDauAnh(a), [b]: deDauAnh(b) }; }
  else if (g === 'tri') { d.qs = {}; for (const l of new Set(Object.values(lv))) { d.qs[l] = boDe(l, TD.top); if (d.qs[l].length < 5) return toast('Môn này chưa đủ câu hỏi, chọn môn khác nha'); } }
  const e = emit('*', 'duel', d); nhanh(); moTran(e.id);
}
function moTran(id) { DU = id; nhanh(); sel = QZ = null; const x = trans()[id]; U = x?.g === 'tri' && !x.ans[me()] ? { ...LS.get('tri_' + id + me(), { i: 0, c: 0, sec: 0, r: [] }), v: null, t: Date.now() } : null; render(); scrollTo(0, 0); }
const quan = (w, x) => w === x.a ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="#1b4fd8" stroke-width="3.500" stroke-linecap="round"/></svg>' : '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6.500" fill="none" stroke="#d61f4e" stroke-width="3.500"/></svg>';
function caroHtml(x) {
  const w = me(), den = luotMinh(x), doi = w === x.a ? x.b : x.a, N = h(nameOf(doi)), L = new Set(x.L || []);
  const tt = x.done ? (x.win ? (x.win === w ? 'Thắng rồi!' : `${N} thắng ván này`) : 'Hai bên hòa nhau') : den ? 'Tới lượt mình đi' : `Đang chờ ${N} đi`;
  return `<div class="tran"><button class="x" data-a="dve">Về danh sách</button><h1>${tt}</h1><p>${quan(x.a, x)} ${h(nameOf(x.a))}, ${quan(x.b, x)} ${h(nameOf(x.b))}. Nối 5 quân liền nhau theo hàng ngang, dọc hoặc chéo là thắng.</p>${x.quit ? `<p class="reply">${h(nameOf(x.quit))} xin dừng ván này.</p>` : x.bo && !x.done ? `<p class="reply">${h(nameOf(x.bo))} trả lời sai câu đố nên mất lượt.</p>` : ''}
  <div class="caro" style="--o:${O}">${x.B.map((c, i) => `<button data-cell="${i}" class="${i === x.last ? 'moi' : ''} ${L.has(i) ? 'an' : ''} ${i === sel ? 'sel' : ''}" ${c || !den || QZ ? 'disabled' : ''} aria-label="Hàng ${(i / O | 0) + 1}, cột ${i % O + 1}, ${c ? nameOf(c) : 'trống'}">${c ? quan(c, x) : i === sel ? quan(w, x) : ''}</button>`).join('')}</div>
  ${noiDong(x)}${QZ ? `<section class="note"><b>Trả lời đúng thì được đặt quân</b><p class="big">${fmt(QZ.q.q)}</p><div class="ops">${QZ.q.op.map((o, i) => `<button data-dq="${i}" ${QZ.v != null ? 'disabled' : ''} class="${QZ.v != null ? (o === QZ.q.a ? 'yes' : o === QZ.v ? 'no' : '') : ''}">${fmt(o)}</button>`).join('')}</div>${QZ.v != null ? `<div class="fb"><b>Chưa đúng. Đáp án là ${fmt(QZ.q.a)}</b><p>${fmt(QZ.q.ex)}</p><button class="btn" data-a="dmat">Nhường lượt này</button></div>` : ''}</section>` : den ? `<p class="row"><button class="btn" data-a="dat" ${sel == null ? 'disabled' : ''}>${sel == null ? 'Chạm một ô trống' : 'Đặt quân ở đây'}</button><button class="x" data-a="dquit">Xin dừng ván</button></p>` : x.done ? `<p class="row"><button class="btn" data-lai="${x.id}">Đấu lại</button></p>` : '<p class="muted">Cứ làm việc khác, khi tới lượt sẽ có báo.</p>'}</div>`;
}
function triHtml(x) {
  const w = me(), doi = w === x.a ? x.b : x.a, qs = x.qs?.[x.lv?.[w]] || [], A = x.ans[w], B = x.ans[doi];
  if (U && !A && U.i < qs.length) { const q = qs[U.i]; return `<div class="quiz"><header><button class="x" data-a="dve">Để lát nữa</button><div class="bar"><i style="width:${U.i / qs.length * 100}%"></i></div><span>${U.i + 1}/${qs.length}</span></header><p class="sub">Đấu trí với ${h(nameOf(doi))}. Đúng nhiều hơn thì thắng, bằng nhau thì ai nhanh hơn.</p><h1>${fmt(q.q)}</h1><div class="ops">${q.op.map((o, i) => `<button data-uq="${i}" ${U.v != null ? 'disabled' : ''} class="${U.v != null ? (o === q.a ? 'yes' : o === U.v ? 'no' : '') : ''}">${fmt(o)}</button>`).join('')}</div>${U.v != null ? `<div class="fb ${U.v === q.a ? 'ok' : ''}" role="status"><b>${U.v === q.a ? 'Đúng rồi!' : `Đáp án là ${fmt(q.a)}`}</b><p>${fmt(q.ex)}</p><button class="btn" data-a="utiep">Tiếp tục</button></div>` : ''}</div>`; }
  const dong = z => { const a = x.ans[z]; return `<div class="hb"><span>${h(nameOf(z))}</span><i><u style="width:${a ? a.c / 5 * 100 : 0}%"></u></i><b>${a ? `${+a.c} câu, ${+a.sec} giây` : 'chưa chơi'}</b></div>`; };
  return `<div class="tran"><button class="x" data-a="dve">Về danh sách</button><h1>${x.done ? (x.win ? (x.win === w ? 'Thắng rồi!' : `${h(nameOf(x.win))} thắng ván này`) : 'Hai bên hòa nhau') : `Xong phần mình, chờ ${h(nameOf(doi))}`}</h1><div class="fboard">${dong(x.a)}${dong(x.b)}</div>${A && qs.length ? `<h2>Xem lại câu hỏi</h2>${qs.map((q, i) => `<details class="spot ${A.r?.[i] ? 'fine' : ''}"><summary>${fmt(q.q)}</summary><p><b>Đáp án: ${fmt(q.a)}</b></p><p>${fmt(q.ex)}</p></details>`).join('')}` : ''}${x.done ? `<p class="row"><button class="btn" data-lai="${x.id}">Đấu lại</button></p>` : ''}</div>`;
}
function duelHtml() { const x = trans()[DU]; if (!x) { DU = null; return dauHtml(); } return x.ps ? baiHtml(x) : x.g === 'caro' ? caroHtml(x) : triHtml(x); }
function dauHtml() {
  const w = me(), L = cuaMinh().sort((a, b) => b.at - a.at), A = L.filter(luotMinh), B = L.filter(x => !x.done && !luotMinh(x) && Date.now() - x.at < HET), C2 = L.filter(x => x.done).slice(0, 6), S = bangDiem(), mx = Math.max(1, ...NHA.map(x => S[x].w));
  const o = x => { if (x.ps) return `<button class="tile ${luotMinh(x) ? 'warn' : ''}" data-tran="${x.id}"><b>${TENBAI[x.g]} với ${nguoiCua(x).filter(y => y !== w).map(y => h(nameOf(y))).join(', ')}</b><span>${luotMinh(x) ? 'Tới lượt mình' : x.done ? (x.win ? (x.win === w ? 'Mình về nhất' : `${h(nameOf(x.win))} về nhất`) : 'Máy thắng') : `Đang chờ ${h(tenGhe(x.turn))}`}</span></button>`; const d = x.a === w ? x.b : x.a; return `<button class="tile ${luotMinh(x) ? 'warn' : ''}" data-tran="${x.id}"><b>${h(nameOf(d))}: ${tenTran(x)}</b><span>${luotMinh(x) ? 'Tới lượt mình' : x.done ? (x.win ? (x.win === w ? 'Mình thắng' : `${h(nameOf(x.win))} thắng`) : 'Hòa') : `Đang chờ ${h(nameOf(d))}`}</span></button>`; };
  const nut = (k, v, n) => `<button class="chip ${TD[k] === v ? 'on' : ''}" aria-pressed="${TD[k] === v}" data-td="${k}" data-v="${v}">${n}</button>`;
  const cho = !!kid && choAnh(), mo = !kid || (gameLeft() > 0 && !cho);
  const khoa = cho ? `<section class="note"><b>Còn ${Math.ceil((mucGiay(kid) - giayNay(kid)) / 60)} phút tiếng Anh nữa là mở cửa</b><p>Làm mấy lần cũng được, xong là chơi.</p><button class="btn" data-go="anh">Vào tiếng Anh</button></section>` : mo ? '' : '<p class="note">Hôm nay mắt nhìn màn hình đủ rồi. Mai chơi tiếp, giờ nằm nghe mưa hoặc rủ ai đó ra sân nha.</p>';
  const dang = A.length || B.length ? `<h2 class="dau">Trận đang chơi</h2><div class="duo">${[...A, ...B].map(o).join('')}</div>` : '';
  if (DAU === 'diem') return `<h2 class="dau">Số trận thắng</h2><div class="fboard">${NHA.map(x => `<div class="hb"><span>${h(nameOf(x))}</span><i><u style="width:${S[x].w / mx * 100}%"></u></i><b>${S[x].w} trên ${S[x].n} trận</b></div>`).join('')}</div>${C2.length ? `<h2>Trận đã xong</h2><div class="duo">${C2.map(o).join('')}</div>` : ''}`;
  if (DAU === 'ru') return `${dang}<h2 class="dau">Rủ người nhà thách đấu</h2><p>Không cần chơi cùng lúc. Ai rảnh thì đi, máy sẽ báo cho người kia.</p><h3>Chơi gì</h3><div class="chips">${nut('g', 'uno', 'Bài màu kiểu uno')}${nut('g', 'tl', 'Tiến lên')}${nut('g', 'caro', 'Cờ caro')}${nut('g', 'caroq', 'Caro có câu đố')}${nut('g', 'tri', 'Đấu trí 5 câu')}</div><p class="muted">${{ caro: 'Nối 5 quân liền nhau là thắng.', caroq: 'Mỗi nước đi phải trả lời đúng một câu. Trả lời sai thì mất lượt.', tri: 'Hai người trả lời 5 câu. Ba mẹ nhận câu hỏi của lớp con đang học. Chọn tiếng Anh thì mỗi người một đề đúng sức.', uno: 'Cùng màu hoặc cùng số thì đánh được. Mỗi người cầm một máy, tới lượt ai người đó đánh.', tl: '13 lá, chặt heo, không ăn tiền. Mỗi người cầm một máy.' }[TD.g]}</p><h3>Với ai</h3>${TENBAI[TD.g] ? `<div class="chips">${khac().map(x => `<button class="chip ${TD.ban.includes(x) ? 'on' : ''}" aria-pressed="${TD.ban.includes(x)}" data-ban="${x}">${h(nameOf(x))}</button>`).join('')}<button class="chip ${TD.may ? 'on' : ''}" aria-pressed="${!!TD.may}" data-ban="may">Thêm máy cho đủ 4 người</button></div>` : `<div class="chips">${khac().map(x => nut('b', x, h(nameOf(x)))).join('')}</div>`}${TD.g === 'tri' ? `<h3>Môn</h3><div class="chips">${nut('top', '', 'Tổng hợp')}${Object.keys(SUBJ).filter(s => s !== 'logic').map(s => nut('top', s, SUBJ[s])).join('')}${nut('top', 'nhaanh', 'Tiếng Anh đúng sức mỗi người')}</div>` : ''}<p><button class="btn" data-a="dtao">${TENBAI[TD.g] ? 'Chia bài' : 'Thách đấu'}</button></p>`;
  return `${khoa}${dang}<h2 class="${dang ? '' : 'dau'}">Chơi một mình, giành nhất nhà</h2>${phongTro(w, mo)}`;
}

// ----- Gắn kết: câu hỏi mỗi ngày, lời khen, mục tiêu chung -----
const HOI = ['Hôm nay điều gì làm bạn cười nhiều nhất?', 'Nếu cả nhà được đi chơi một ngày, bạn chọn đi đâu?', 'Món nào trong nhà mình nấu mà bạn thích nhất?', 'Hôm nay ai đã giúp bạn, và giúp việc gì?', 'Nếu có thêm một tiếng mỗi ngày, bạn sẽ làm gì?', 'Bài hát nào bạn đang nghe đi nghe lại?', 'Kể một chuyện hồi nhỏ mà bạn còn nhớ rõ.', 'Bạn muốn học thêm điều gì trong năm nay?', 'Hôm nay bạn thấy mình làm tốt việc gì?', 'Nếu mở một quán, bạn sẽ bán món gì?', 'Điều gì ở người ngồi cạnh bạn làm bạn nể nhất?', 'Con vật nào giống tính bạn nhất? Vì sao?', 'Hôm nay có chuyện gì khó không? Bạn đã xử lý thế nào?', 'Nếu được đổi vai với một người trong nhà một ngày, bạn chọn ai?', 'Bạn thích nhất mùi gì trong nhà mình?', 'Kể tên ba điều làm bạn thấy biết ơn hôm nay.', 'Bộ phim nào bạn muốn cả nhà coi chung?', 'Việc nhà nào bạn thấy vui nhất, việc nào chán nhất?', 'Hôm nay bạn đã tử tế với ai?', 'Nếu chế ra một con robot giúp việc, nó sẽ làm gì đầu tiên?', 'Bạn sợ điều gì mà ít người biết?', 'Chuyến đi nào của nhà mình bạn nhớ nhất?', 'Người bạn nào làm bạn vui nhất gần đây?', 'Bạn muốn nhà mình có thêm thói quen gì?', 'Hôm nay bạn học được điều gì mới?', 'Nếu được nấu bữa tối cuối tuần, bạn nấu món gì?', 'Khi buồn, bạn muốn người khác làm gì cho bạn?', 'Trò chơi nào bạn muốn dạy cho cả nhà?', 'Điều gì bạn muốn cảm ơn mẹ hoặc ba mà chưa nói?', 'Mười năm nữa bạn tưởng tượng mình đang làm gì?', 'Bạn thích buổi sáng hay buổi tối hơn? Vì sao?', 'Món quà nào bạn từng nhận mà nhớ mãi?', 'Hôm nay bạn muốn quên chuyện gì, muốn giữ chuyện gì?', 'Nếu viết một cuốn sách, nó sẽ nói về gì?', 'Bạn tự hào về ai trong nhà tuần này? Vì điều gì?', 'Món nào bạn từng ghét mà giờ ăn được?', 'Nếu nhà mình có thêm một phòng, bạn muốn đó là phòng gì?', 'Câu nói nào của người khác làm bạn thấy vui cả ngày?', 'Bạn muốn bớt dùng điện thoại vào lúc nào?', 'Kể một lần bạn làm sai và đã sửa được.', 'Nơi nào gần nhà mình bạn thích nhất?', 'Nếu nuôi được bất cứ con gì, bạn nuôi con gì?', 'Tuần này bạn mong chờ điều gì nhất?', 'Ai trong nhà hay làm bạn cười nhất?', 'Bạn thấy mình khác năm ngoái ở điểm nào?'];
const cauHoi = d => HOI[((Math.round(dateOf(d).getTime() / 864e5) % HOI.length) + HOI.length) % HOI.length];
const traLoi = d => { const o = {}; for (const e of sortEV()) if (e.t === 'dq' && e.d.q === d && !o[e.kid]) o[e.kid] = e.d.x; return o; };
const KHEN = ['Đã giúp việc nhà', 'Rất kiên nhẫn', 'Làm mọi người cười', 'Nói chuyện dễ thương', 'Nấu ăn ngon', 'Đi làm vất vả vì cả nhà', 'Biết nhường nhịn', 'Dám thử việc khó'];
const DICH = 40;
function mucTieu() {
  const w = monday(ymd()), z = addDays(w, 6), trong = d => d >= w && d <= z, G = { choi: 0, dq: 0, khen: 0, dau: 0, famq: 0, anh: 0 }, once = new Set();
  for (const e of EV) { if (!trong(e.d.date)) continue; const key = { dq: 'q' + e.kid + e.d.q, khen: 'k' + e.kid + e.d.date, dend: 'd' + e.d.id, famq: 'f' + e.kid, game: 'g' + e.kid + e.d.date, cnha: 'c' + e.kid + e.d.q, kich: 'v' + monday(e.d.date) }[e.t]; if (!key || once.has(key)) continue; once.add(key); if (e.t === 'dq') G.dq++; else if (e.t === 'khen') G.khen++; else if (e.t === 'game') G.choi++; else if (e.t === 'dend') G.dau += 2; else if (e.t === 'cnha') G.anh++; else if (e.t === 'kich') G.anh += 4; else G.famq += 2; }
  G.dau = Math.min(10, G.dau); return { w, G, n: Object.values(G).reduce((a, x) => a + x, 0) };
}
// Huy chương của ba mẹ, để các con cũng được chúc mừng ba mẹ
function huyChuongLon(w) {
  const co = new Set(EV.filter(e => e.kid === w && e.t === 'medal').map(e => e.d.m)), dem = (t, f) => new Set(EV.filter(e => e.kid === w && e.t === t).map(f)).size, the = dem('card', e => e.d.id), q = dem('dq', e => e.d.q), kh = dem('khen', e => e.id), fq = dem('famq', e => e.d.w), dau = bangDiem()[w].n;
  return [['ac1', 'Chuyện đầu tiên', the, 1], ['ac20', '20 chuyện đã xem', the, 20], ['ac60', '60 chuyện đã xem', the, 60], ['aq7', '7 ngày trả lời câu hỏi', q, 7], ['aq30', '30 ngày trả lời câu hỏi', q, 30], ['ak10', '10 lời khen trao đi', kh, 10], ['ak50', '50 lời khen trao đi', kh, 50], ['ad5', '5 trận cùng cả nhà', dau, 5], ['ad30', '30 trận cùng cả nhà', dau, 30], ['af4', '4 tuần đố cả nhà', fq, 4], ...huyAnh(w)].map(([id, n, v, max]) => ({ id, n, max, v: Math.min(v, max), got: v >= max || co.has(id), moi: v >= max && !co.has(id) }));
}
function soat() {
  if (!me() || (adult ? !parentOk : unlocked !== kid)) return;
  chot(); if (adult) huyChuongLon(adult).filter(x => x.moi).forEach(x => emit(adult, 'medal', { m: x.id, n: x.n, gift: false })); else awardNew(kid);
  const M = mucTieu(); if (M.n >= DICH && !EV.some(e => e.t === 'goal' && e.d.w === M.w)) emit('*', 'goal', { w: M.w });
}
function ganHtml() {
  const w = me(), t = ymd(), A = traLoi(t), M = mucTieu(), F = family(), cu = [1, 2, 3].map(i => addDays(t, -i)).map(d => [d, traLoi(d)]).filter(([, a]) => Object.keys(a).length), G = M.G;
  const ds = a => NHA.filter(x => a[x]).map(x => `<p class="reply"><b>${h(nameOf(x))}:</b> ${h(a[x])}</p>`).join('');
  return `<section class="note hoi"><b>Câu hỏi hôm nay</b><p class="big">${h(cauHoi(t))}</p>${A[w] ? `${ds(A)}${NHA.some(x => !A[x]) ? `<p>Chờ ${NHA.filter(x => !A[x]).map(x => h(nameOf(x))).join(', ')} trả lời.</p>` : ''}` : `<p>${Object.keys(A).length ? `${NHA.filter(x => A[x]).map(x => h(nameOf(x))).join(', ')} trả lời rồi. ` : ''}Trả lời xong mới thấy câu của mọi người.</p><form data-f="dq" class="form"><label for="dx">Câu trả lời của ${xung(w)}</label><textarea id="dx" rows="2" maxlength="300" required></textarea><button class="btn">Gửi${nho(w) ? ', nhận 1 sao' : ''}</button></form>`}</section>
  <h2>Khen nhau một câu</h2><form data-f="khen" class="form"><div class="chips">${khac().map(x => `<button type="button" class="chip ${CH.to === x ? 'on' : ''}" aria-pressed="${CH.to === x}" data-kt="${x}">${h(nameOf(x))}</button>`).join('')}</div><label for="kx">Khen vì điều gì, càng cụ thể càng vui</label><input id="kx" maxlength="160" required><div class="chips goiy">${KHEN.map(x => `<button type="button" class="chip" data-kx="${x}">${x}</button>`).join('')}</div><button class="btn">Gửi lời khen</button></form>
  <h2>Mục tiêu chung tuần này</h2><p>${F.goalgift ? `Đủ ${DICH} điểm, cả nhà được: <b>${h(F.goalgift)}</b>.` : `Cả nhà cùng gom ${DICH} điểm.${adult ? ' Đặt một phần thưởng chung ở dưới cho có động lực.' : ' Rủ ba mẹ đặt một phần thưởng chung nha.'}`}</p><div class="bar muc"><i style="width:${Math.min(100, M.n / DICH * 100)}%"></i></div><p><b>${M.n} trên ${DICH} điểm.</b> Chơi trò chơi ${G.choi}, trả lời câu hỏi ${G.dq}, khen nhau ${G.khen}, thách đấu ${G.dau}, đố cả nhà ${G.famq}, nói tiếng Anh ${G.anh}.</p>${adult ? `<form data-f="goalgift" class="form"><label for="gx">Phần thưởng chung khi đạt</label><input id="gx" maxlength="80" value="${h(F.goalgift || '')}" placeholder="Cuối tuần cả nhà đi ăn kem"><button class="btn alt">Lưu phần thưởng</button></form>` : ''}
  ${adult ? `<h2>Huy chương của ${h(nameOf(adult))}</h2><div class="medals">${huyChuongLon(adult).map((m, i) => `<div>${medal(m.got, i)}<b>${m.n}</b><span>${m.got ? 'Đã đạt' : `${m.v}/${m.max}`}</span></div>`).join('')}</div>` : ''}
  ${cu.length ? `<h2>Mấy hôm trước</h2>${cu.map(([d, a]) => `<h3>${dm(d)}: ${h(cauHoi(d))}</h3>${a[w] ? ds(a) : `<p class="muted">${Object.keys(a).map(x => h(nameOf(x))).join(', ')} đã trả lời.</p>`}`).join('')}` : ''}
  <h2>Thông báo trên máy này</h2>${pushHtml()}`;
}

// ----- Cuối tuần đi đâu: sự kiện lấy từ báo và cổng thông tin chính thức, cập nhật hằng tuần trong moi.json -----
const suKien = () => NEWS.su.filter(x => x.to >= ymd()).sort((a, b) => a.from < b.from ? -1 : a.from > b.from ? 1 : 0);
const ngayDi = x => x.from === x.to ? `${dayVN(x.from)}, ${dm(x.from)}` : `${dm(x.from)} đến ${dm(x.to)}`;
function muonDi() { const o = {}; for (const e of sortEV()) if (e.kid === '*' && (e.t === 'di' || e.t === 'chot')) { const x = o[e.d.ev] ??= { ai: {}, chot: null }; if (e.t === 'di') x.ai[e.d.w] = !!e.d.v; else x.chot = e.d.v ? e.d : null; } return o; }
const sapDi = () => { const M = muonDi(); return Object.values(M).map(x => x.chot).filter(c => c && c.to >= ymd()).sort((a, b) => a.from < b.from ? -1 : 1); };
// Có đợt sự kiện mới thì máy đầu tiên thấy sẽ báo cho cả nhà, mỗi đợt một lần
function baoSuKien() {
  if (!me() || (adult ? !parentOk : unlocked !== kid) || !NET().code) return;
  const biet = new Set(EV.filter(e => e.t === 'skmoi').flatMap(e => e.d.ids || [])), moi = suKien().filter(x => !biet.has(x.id)); if (!moi.length) return;
  sync().then(() => { const b2 = new Set(EV.filter(e => e.t === 'skmoi').flatMap(e => e.d.ids || [])), L = moi.filter(x => !b2.has(x.id)); if (!L.length) return; emit('*', 'skmoi', { w: me(), ids: L.map(x => x.id), x: L[0].t }), sync(); });
}
function suHtml(x, M) {
  const w = me(), m = M[x.id] || { ai: {} }, ai = NHA.filter(k => m.ai[k]), c = m.chot;
  return `<article class="su ${c ? 'chot' : ''}"><p class="khi"><b>${ngayDi(x)}</b>${h(x.city)}</p><div><h3>${h(x.t)}</h3><p>${h(x.s)}</p><dl><dt>Ở đâu</dt><dd>${h(x.place)}</dd></dl><details><summary>Giờ, giá vé, nguồn</summary><dl><dt>Mấy giờ</dt><dd>${h(x.time || 'Nguồn chưa ghi giờ, xem lại trước khi đi')}</dd><dt>Chi phí</dt><dd>${h(x.cost || 'Nguồn chưa ghi giá vé')}</dd><dt>Con học được gì</dt><dd>${h(x.learn)}</dd>${x.note && adult ? `<dt>Lưu ý cho ba mẹ</dt><dd>${h(x.note)}</dd>` : ''}</dl><p class="srcs">Nguồn: ${(x.src || []).filter(s => /^https:\/\//.test(s[1])).map(s => `<a href="${h(s[1])}" target="_blank" rel="noopener noreferrer">${h(s[0])}</a>`).join(', ')}</p></details>${ai.length ? `<p><b>Muốn đi:</b> ${ai.map(k => h(nameOf(k))).join(', ')}</p>` : ''}${c ? '<p><b>Nhà mình chốt đi rồi!</b></p>' : ''}<p class="row"><button class="btn ${m.ai[w] ? '' : 'alt'}" aria-pressed="${!!m.ai[w]}" data-di="${h(x.id)}">${m.ai[w] ? 'Đã chọn muốn đi' : nho(w) ? 'Con muốn đi' : 'Muốn đi'}</button>${adult ? `<button class="btn alt" data-chot="${h(x.id)}">${c ? 'Bỏ chốt' : 'Chốt đi'}</button>` : ''}</p></div></article>`;
}
let noi1 = '';
function diHtml() {
  const all = suKien(), M = muonDi(), C1 = [...new Set(all.map(x => x.city))]; if (!C1.includes(noi1)) noi1 = '';
  const L = all.filter(x => !noi1 || x.city === noi1), cn = addDays(monday(ymd()), 6), A = L.filter(x => x.from <= cn), B = L.filter(x => x.from > cn);
  return `<h2 class="dau">Cuối tuần đi đâu</h2><p>Chọn chỗ muốn đi, ba mẹ xem rồi chốt.${isDate(NEWS.updated) ? ` Cập nhật ngày ${dm(NEWS.updated)}.` : ''}</p>${C1.length > 1 ? `<div class="chips">${['', ...C1].map(c => `<button class="chip ${noi1 === c ? 'on' : ''}" aria-pressed="${noi1 === c}" data-noi="${h(c)}">${h(c || 'Tất cả')}</button>`).join('')}</div>` : ''}${A.length ? `<h2>Từ nay tới Chủ nhật</h2>${A.map(x => suHtml(x, M)).join('')}` : ''}${B.length ? `<h2>Sắp tới</h2>${B.map(x => suHtml(x, M)).join('')}` : ''}${L.length ? '' : '<p class="empty">Chưa có sự kiện nào sắp tới. Danh sách được tìm mới mỗi tuần.</p>'}`;
}

// ----- Khung chung -----
function nhaHtml() {
  if (DU) return duelHtml(); const c = choMinh().length;
  return `${thanhMuc([['sub', sub, [['chat', 'Trò chuyện'], ['tin', 'Tin nhà' + (sub !== 'tin' && tinChua().length ? ' •' : '')], ['dau', 'Chơi' + (c ? ` (${c})` : '')], ['gan', 'Gắn kết'], ...(me() === 'n' ? [] : [['com', 'Cơm nhà']]), ['di', 'Đi chơi']]], ...(sub === 'dau' ? [['dau', DAU, [['mot', 'Chơi một mình'], ['ru', 'Rủ người nhà'], ['diem', 'Bảng điểm']]]] : [])])}${sub === 'chat' ? chatHtml() : sub === 'tin' ? tinHtml() : sub === 'dau' ? dauHtml() : sub === 'di' ? diHtml() : sub === 'com' ? comNha() : ganHtml()}`;
}
V.nha = () => shell(nhaHtml(), 'nha');
P.nha = nhaHtml;
const nhaXong = () => { if (!inNha()) return; if (sub === 'tin' && !DU) docTin(); if (sub === 'chat' && !DU) { anhChat(); docHet(); cuoi(); } };
after.nha = nhaXong;
after.parent = nhaXong;
const giuCho = () => { const y = scrollY; render(); scrollTo(0, y); };
// Vẽ lại phần đang xem khi có tin mới, không làm mất chữ đang gõ
function lamMoi() {
  if (!inNha()) return;
  if (DU) { if (!QZ && !U) giuCho(); return; }
  if (sub === 'chat') return veStream();
  if (!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && ![...document.querySelectorAll('#dx,#kx')].some(x => x.value)) giuCho();
}
const huyHieu = () => { const n = chuaDoc() + choMinh().length; return n ? `<em class="bd" aria-label="${n} tin mới">${n > 99 ? '99+' : n}</em>` : ''; };
function nhaTiles() {
  const w = me(), A = choMinh(), o = [], di = sapDi()[0], cn = addDays(monday(ymd()), 6), sk = suKien().filter(x => x.from <= addDays(cn, 7));
  if (di) { const n = Math.round((dateOf(di.from) - dateOf(ymd())) / 864e5); o.push(`<button class="tile warn" data-dan="di"><b>${n > 0 ? `Còn ${n} ngày: ` : ''}${h(di.t)}</b><span>Cả nhà cùng đi</span></button>`); }
  else if (sk.length) o.push(`<button class="tile" data-dan="di"><b>${sk.length} chỗ đi chơi sắp tới</b><span>${h(sk[0].t)}${sk.length > 1 ? ', và nhiều chỗ khác' : ''}</span></button>`);
  if (A[0]) o.push(`<button class="tile warn" data-tran="${A[0].id}"><b>${A[0].ps ? 'Cả bàn' : h(nameOf(A[0].a === w ? A[0].b : A[0].a))} đang chờ ${xung(w)} chơi</b><span>${tenTran(A[0])}${A.length > 1 ? `, còn ${A.length - 1} trận nữa` : ''}</span></button>`);
  if (!traLoi(ymd())[w]) o.push(`<button class="tile" data-dan="gan"><b>${h(cauHoi(ymd()))}</b><span>Câu hỏi hôm nay của cả nhà</span></button>`);
  const tn = tinChua(), ai = [...new Set(tn.map(x => x.w ? nameOf(x.w) : 'Cả nhà'))]; if (tn.length) o.push(`<button class="tile" data-dan="tin"><b>${tn.length} tin vui trong nhà</b><span>${h(ai.slice(0, 3).join(', '))}${ai.length > 3 ? ' và người khác' : ''}</span></button>`);
  return o.length ? `<section class="duo world">${o.join('')}</section>` : '';
}
// Những điều ba mẹ nên biết sớm. Ba và mẹ thấy giống nhau.
function canhBao(k) {
  const S = state(k), a = [], t = ymd(), N = h(nameOf(k)), D = Object.entries(S.days);
  const buon = D.filter(([d, x]) => d >= addDays(t, -2) && x.mood >= 3).sort().pop(); if (buon) a.push(`${buon[0] === t ? 'Hôm nay' : `Ngày ${dm(buon[0])}`} ${N} ghi là ${FACE[buon[1].mood].toLowerCase()}. Nên dành ít phút nói chuyện riêng.`);
  const X = bodyCheck(k); if (X?.zb != null && (X.zb > 1 || X.zb < -2 || X.zc < -2)) a.push('Số đo cơ thể cần chú ý, xem mục Sức khỏe.');
  return a.length ? `<ul class="cb">${a.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
}

// ----- Thông báo ra màn hình khóa (Web Push). Nội dung mã hóa ngay trên máy gửi, bộ đồng bộ chỉ chuyển tiếp. -----
const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const noi = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const chu = s => new TextEncoder().encode(s), EC = { name: 'ECDH', namedCurve: 'P-256' }, ES = { name: 'ECDSA', namedCurve: 'P-256' };
async function hkdf(ikm, salt, info, n) { return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8)); }
// RFC 8291 và RFC 8188 (aes128gcm). cap, salt chỉ truyền vào khi kiểm tra với ví dụ trong RFC.
async function maHoa(p256dh, auth, text, cap, salt = crypto.getRandomValues(new Uint8Array(16))) {
  cap ??= await crypto.subtle.generateKey(EC, true, ['deriveBits']);
  const ua = un64(p256dh), as = new Uint8Array(await crypto.subtle.exportKey('raw', cap.publicKey)), chung = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', ua, EC, false, []) }, cap.privateKey, 256));
  const ikm = await hkdf(chung, un64(auth), noi(chu('WebPush: info\0'), ua, as), 32), key = await crypto.subtle.importKey('raw', await hkdf(ikm, salt, chu('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']), iv = await hkdf(ikm, salt, chu('Content-Encoding: nonce\0'), 12);
  return noi(salt, new Uint8Array([0, 0, 16, 0, 65]), as, new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, noi(chu(text), new Uint8Array([2])))));
}
const khoa = pub => EV.filter(e => e.t === 'vapid' && (!pub || e.d.pub === pub)).sort((a, b) => a.ts - b.ts || (a.id < b.id ? -1 : 1))[0]?.d;
async function taoKhoa() { const c = await crypto.subtle.generateKey(ES, true, ['sign', 'verify']); emit('*', 'vapid', { pub: b64u(await crypto.subtle.exportKey('raw', c.publicKey)), jwk: await crypto.subtle.exportKey('jwk', c.privateKey) }); return khoa(); }
// Apple không cho ký lại dày hơn mỗi giờ một lần, nên chữ ký dùng trong 6 giờ
async function chuKy(ep, K) {
  const aud = new URL(ep).origin, J = LS.get('jwt', {}), id = aud + K.pub.slice(0, 12); if (J[id]?.t > Date.now()) return J[id].h;
  const x = [{ typ: 'JWT', alg: 'ES256' }, { aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: 'https://nnducuy.github.io/goc-hoc-va-choi/' }].map(o => b64u(chu(JSON.stringify(o)))).join('.');
  const s = b64u(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, await crypto.subtle.importKey('jwk', K.jwk, ES, false, ['sign']), chu(x)));
  J[id] = { t: Date.now() + 216e5, h: `vapid t=${x}.${s}, k=${K.pub}` }; LS.set('jwt', J); return J[id].h;
}
const may = () => { let d = LS.get('may', ''); if (!d) LS.set('may', d = uid()); return d; };
function mays() { const o = {}; for (const e of sortEV()) if (e.t === 'push') o[e.d.dev] = e.d; return Object.values(o).filter(x => x.on); }
const denGioNgu = k => { const s = state(k).set, t = hm(Date.now()); return s.lock && /^\d\d:\d\d$/.test(s.sleep) && (t >= s.sleep || t < '05:00'); };
// Sự kiện nào báo cho ai. Không ghi chuyện riêng của con ra màn hình khóa.
function baoGi(e) {
  const d = e.d, N = w => nameOf(w), tru = w => NHA.filter(x => x !== w), lon = ['b', 'm'], t = 'Góc nhà mình';
  if (e.kid === '*') {
    if (e.t === 'chat') return { to: tru(d.w), t: N(d.w), b: d.x || (d.q ? 'hỏi cả nhà: ' + d.q : d.st != null ? STICKER[d.st]?.[0] : d.ph ? 'gửi một ảnh' : 'gửi một clip'), go: 'chat' };
    if (e.t === 'duel') return { to: nguoiCua(d).filter(x => x !== d.a), t: d.ps ? `${N(d.a)} rủ đánh bài!` : `${N(d.a)} thách đấu!`, b: `Trận ${tenTran(d)}. Vào chơi nha.`, go: 'dau', tag: 'd' + e.id };
    if (e.t === 'dmove') { const x = trans()[d.id]; if (!x || x.done || x.at - x.truoc < 9e4) return null; if (x.ps) return nho2(x.turn) && x.turn !== d.w ? { to: [x.turn], t: `Tới lượt ${N(x.turn)}`, b: `Cả bàn đang chờ, ván ${tenTran(x)}.`, go: 'dau', tag: 'd' + d.id } : null; return { to: [x.turn], t: `Tới lượt ${N(x.turn)}`, b: `${N(d.w)} vừa đi cờ caro.`, go: 'dau', tag: 'd' + d.id }; }
    if (e.t === 'dend') return { to: nguoiCua(d).filter(x => x !== d.w), t, b: d.ps ? (d.win ? `${N(d.win)} về nhất ván ${tenTran(d)}.` : `Máy thắng ván ${tenTran(d)}.`) : d.win ? `${N(d.win)} thắng trận ${tenTran(d)}.` : `Trận ${tenTran(d)} hòa.`, go: 'dau', tag: 'd' + d.id };
    if (e.t === 'dans') { const x = trans()[d.id]; return x && !x.done ? { to: [d.w === x.a ? x.b : x.a], t: `Tới lượt ${N(d.w === x.a ? x.b : x.a)}`, b: `${N(d.w)} đã xong phần đấu trí.`, go: 'dau', tag: 'd' + d.id } : null; }
    if (e.t === 'skmoi') return { to: NHA, t: 'Cuối tuần đi đâu?', b: `${d.x}${d.ids.length > 1 ? ` và ${d.ids.length - 1} chỗ khác` : ''}`, go: 'di' };
    if (e.t === 'chot') return d.v ? { to: tru(d.w), t: 'Cả nhà sắp đi chơi!', b: d.t, go: 'di' } : null;
    if (e.t === 'goal') return { to: NHA, t, b: 'Cả nhà đạt mục tiêu chung của tuần!', go: 'gan' };
    if (e.t === 'fam') for (const x of [...lon, 'o', 'n']) if (d.v?.['pin_' + x]) return { to: lon.filter(y => y !== x), t, b: `${N(x)} vừa đặt mã riêng.`, go: 'chat' };
    if (e.t === 'them') return d.v && d.w !== 'n' && NHA.includes('n') ? { to: ['n'], t: `${N(d.w)} đang thèm`, b: MONID[d.id]?.n || '', go: 'now', tag: 'them' } : null;
    return null;
  }
  if (laLao(e.kid)) { const x = baoLao(e); if (x) return x; }
  const n = N(e.kid);
  // Tin vui thường ngày nằm yên ở mục Tin nhà. Chỉ huy chương có quà mới báo, và chỉ báo ba mẹ để lo quà.
  if (e.t === 'medal') return d.gift ? { to: lon, t: 'Có tin vui!', b: `${n} đạt huy chương ${d.n}.`, go: 'tin' } : null;
  if (e.t === 'khen') return { to: [d.to], t: `${n} khen ${N(d.to)}`, b: d.x, go: 'tin' };
  if (e.t === 'khoec') return { to: lon, t: `${n} chuyển ba mẹ xem`, b: d.n, go: 'now' };
  if (e.t === 'khoex') return 'kp'.includes(d.to) ? { to: [d.to], t: `${n} xem rồi nha`, b: d.n, go: 'home' } : null;
  if (e.t === 'redeem') return { to: lon, t, b: `${n} muốn đổi sao lấy quà.`, go: 'now' };
  if (e.t === 'session' && d.mood >= 3) return { to: lon, t, b: `${n} vừa viết nhật ký, ba mẹ vào xem nha.`, go: 'now' };
  if (e.t === 'set' && d.v?.forgot) return { to: lon, t, b: `${n} quên mã, vào giúp con nha.`, go: 'now' };
  return null;
}
async function guiBao(L) { // L: [[máy, nội dung]]
  const ds = [], gui = [];
  for (const [m, n] of L) { const K = khoa(m.k); if (!K) continue; ds.push({ u: m.ep, a: await chuKy(m.ep, K), b: b64u(await maHoa(m.p, m.s, JSON.stringify({ t: n.t.slice(0, 60), b: String(n.b || '').slice(0, 180), g: n.tag, go: n.go }))) }); gui.push(m); }
  if (!ds.length) return [];
  const r = await call({ op: 'bao', ds }); (r.kq || []).forEach((s, i) => { if (s === 404 || s === 410) emit('*', 'push', { dev: gui[i].dev, on: 0 }); });
  return r.kq || [];
}
// Gọi từ sync() sau khi sự kiện đã lên tới bộ đồng bộ
async function pushOut(E) {
  const M = mays(), L = []; if (!M.length) return;
  for (const e of E) { if (Date.now() - e.ts > 36e5) continue; const n = baoGi(e); if (n) for (const m of M) if (n.to.includes(m.w) && m.dev !== may() && !(nho(m.w) && denGioNgu(m.w))) L.push([m, n]); }
  try { for (let i = 0; i < L.length; i += 20) await guiBao(L.slice(i, i + 20)); } catch { /* bộ đồng bộ bản cũ chưa biết gửi thông báo */ }
}
const mayNay = () => mays().find(x => x.dev === may());
let pushMsg = '';
function pushHtml() {
  const m = mayNay(), ios = /iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
  if (!NET().api) return '<p>Cần kết nối các máy trong nhà trước.</p>';
  if (!('PushManager' in window && 'Notification' in window)) return `<p>${ios ? 'Muốn nhận thông báo thì thêm trang này vào màn hình chính (nút Chia sẻ, Thêm vào MH chính), rồi mở từ biểu tượng đó.' : 'Trình duyệt này chưa hỗ trợ thông báo.'}</p>`;
  if (Notification.permission === 'denied') return '<p>Máy này đang chặn thông báo. Mở Cài đặt của máy, mục Thông báo, tìm Nhà mình rồi cho phép.</p>';
  return m && Notification.permission === 'granted' ? `<p>Máy này đang nhận thông báo cho <b>${h(nameOf(m.w))}</b>.${pushMsg ? ` ${h(pushMsg)}` : ''}</p><p class="row"><button class="btn alt" data-a="pthu">Gửi thử</button>${m.w !== me() ? `<button class="btn alt" data-a="pbat">Đổi sang ${h(nameOf(me()))}</button>` : ''}<button class="x" data-a="ptat">Tắt</button></p>` : `<p>Có tin nhắn, thách đấu hay thành tích mới thì máy này sẽ báo, kể cả khi không mở app. Máy của con không báo sau giờ ngủ.</p><button class="btn" data-a="pbat">Bật thông báo cho ${h(nameOf(me()))}</button>`;
}
async function batBao() {
  if (await Notification.requestPermission() !== 'granted') return giuCho();
  toast('Đang bật thông báo...');
  try {
    const reg = await navigator.serviceWorker.ready; await sync(); const K = khoa() || await taoKhoa();
    let s = await reg.pushManager.getSubscription(); if (s && b64u(s.options.applicationServerKey || []) !== K.pub) { await s.unsubscribe(); s = null; }
    s ||= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: un64(K.pub) }); const j = s.toJSON();
    emit('*', 'push', { w: me(), dev: may(), on: 1, ep: j.endpoint, p: j.keys.p256dh, s: j.keys.auth, k: K.pub }); await thuBao();
  } catch (x) { pushMsg = ''; toast('Chưa bật được: ' + x.message); }
  giuCho();
}
async function thuBao() {
  const m = mayNay(); if (!m) return;
  try { const r = await guiBao([[m, { t: 'Góc nhà mình', b: 'Thông báo đã chạy trên máy này!', go: 'chat' }]]); pushMsg = r[0] >= 200 && r[0] < 300 ? 'Đã gửi thử, chờ vài giây sẽ thấy.' : `Gửi thử chưa được (mã lỗi ${r[0]}).`; }
  catch (x) { pushMsg = x.message === 'Yêu cầu không hợp lệ' ? 'Còn một bước: ba cập nhật bộ đồng bộ Google thì thông báo mới chạy.' : 'Gửi thử chưa được: ' + x.message; }
}
// Mở đúng chỗ khi chạm vào thông báo, sau khi đã nhập mã
function vao() {
  baoSuKien();
  const g = want; want = null; if (!g) return adult ? render() : go('home');
  if (['chat', 'tin', 'dau', 'gan', 'di', 'com'].includes(g)) { sub = g; DU = null; if (adult) { tab = 'nha'; return go('parent'); } return go('nha'); }
  if (adult) { if (P[g]) tab = g; return go('parent'); } return go('home');
}
want = /^\w{2,8}$/.exec(new URLSearchParams(location.search).get('di') || '')?.[0] || null; if (want) history.replaceState(null, '', location.pathname);
navigator.serviceWorker?.addEventListener('message', e => { if (!e.data?.di) return; want = String(e.data.di); if (adult ? parentOk : kid && unlocked === kid && !['quiz', 'teach', 'card', 'fam', 'game'].includes(view)) vao(); });

// ----- Lấy tin mới: đang trò chuyện hoặc thách đấu thì hỏi mỗi 5 giây, im lặng lâu thì giãn ra -----
let nong = 0;
function nhanh() { nong = Date.now(); sync(); }
let lanCuoi = 0;
// Đang ngồi trong ván mà chưa nối thẳng được thì hỏi gần như liên tục
function nhipHoi() {
  const x = DU && trans()[DU], im = Date.now() - nong;
  if (x && !x.done && x.g !== 'tri' && im < 6e5) return nguoiCua(x).every(w => w === me() || noiMo(w)) ? 8000 : im < 18e4 ? 700 : 2500;
  return im < 18e4 ? 4000 : 15000;
}
setInterval(() => { if (syncing) { lanCuoi = Date.now(); return; } if (document.visibilityState !== 'visible' || !inNha() || U) return; if (Date.now() - lanCuoi >= nhipHoi()) { lanCuoi = Date.now(); sync(); } }, 250);
addEventListener('kkpp-data', e => {
  const L = e.detail || []; if (L.length && inNha()) nong = Date.now();
  soat(); lamMoi();
  const bd = document.querySelector('.bdg'); if (bd) bd.innerHTML = huyHieu();
  // Đang chơi, đang nghe chuyện thì không làm phiền, chỉ hiện số ở mục Cả nhà
  if (inNha() || !me() || (adult ? !parentOk : unlocked !== kid) || ['quiz', 'teach', 'card', 'fam', 'game', 'lock', 'diary', 'who', 'join'].includes(view) || AH) return;
  const n = L.filter(x => Date.now() - x.ts < 6e5).map(baoGi).filter(x => x?.to.includes(me())).pop(); if (n) toast(`${n.t}${/[?!]$/.test(n.t) ? '' : ':'} ${String(n.b).slice(0, 90)}`);
});
addEventListener('kkpp-up', () => { if (inNha() && sub === 'chat' && !DU) veStream(); });

// ----- Nút bấm và biểu mẫu. Trả về true nếu đã xử lý -----
function ketClick(d, b) {
  if (view === 'parent' && !parentOk) return false;
  if (d.dan || d.tran) { if (d.dan) sub = d.dan; else sub = 'dau'; const mo = d.tran; DU = null; if (adult) { tab = 'nha'; view = 'parent'; } else view = 'nha'; mo ? moTran(mo) : (render(), scrollTo(0, 0)); return true; }
  if (!inNha()) return false;
  if (d.sub) { sub = d.sub; CH.open = CH.panel = null; soat(); render(); if (sub !== 'chat') scrollTo(0, 0); return true; }
  if (d.panel) { CH.panel = CH.panel === d.panel ? null : d.panel; vePanel(); return true; }
  if (d.icon) { const c = document.getElementById('cx'); c.value += d.icon; CH.draft = c.value; return true; }
  if (d.stk) { CH.panel = null; vePanel(); gui({ st: +d.stk }); return true; }
  if (d.mo) { CH.open = CH.open === d.mo ? null : d.mo; veStream(); return true; }
  if (d.tincu) { TINN += 14; giuCho(); return true; }
  if (d.tha) { emit('*', 'cre', { w: me(), m: d.m, e: d.tha }); CH.open = null; sub === 'tin' ? giuCho() : veStream(); nhanh(); return true; }
  if (d.vote) { emit('*', 'vote', { w: me(), m: d.m, i: +d.vote }); veStream(); nhanh(); return true; }
  if (d.cdel) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Chạm lần nữa để xóa'; return true; } emit('*', 'cdel', { w: me(), m: d.cdel }); CH.open = null; veStream(); nhanh(); return true; }
  if (d.clip) { xemClip(d.clip, +d.n, d.ty); return true; }
  if (d.zoom) { const z = document.createElement('dialog'); z.className = 'zoom'; z.innerHTML = `<button class="btn">Đóng</button><img alt="Ảnh phóng lớn">`; z.querySelector('img').src = PU[d.zoom] || ''; z.addEventListener('click', () => z.close()); z.addEventListener('close', () => z.remove()); document.body.append(z); z.showModal(); return true; }
  if (d.noi != null) { noi1 = d.noi; giuCho(); return true; }
  if (d.di) { emit('*', 'di', { w: me(), ev: d.di, v: muonDi()[d.di]?.ai[me()] ? 0 : 1 }); giuCho(); nhanh(); return true; }
  if (d.chot && adult) { const x = NEWS.su.find(y => y.id === d.chot), c = muonDi()[d.chot]?.chot; if (x) emit('*', 'chot', { w: me(), ev: x.id, v: c ? 0 : 1, t: x.t, from: x.from, to: x.to }); giuCho(); nhanh(); return true; }
  if (d.td) { TD[d.td] = d.v; giuCho(); return true; }
  if (d.ban) { if (d.ban === 'may') TD.may = TD.may ? 0 : 1; else TD.ban = TD.ban.includes(d.ban) ? TD.ban.filter(x => x !== d.ban) : [...TD.ban, d.ban]; giuCho(); return true; }
  if (DU && baiClick(d)) return true;
  if (d.lai) { const x = trans()[d.lai]; if (x.ps) { TD.g = x.g; TD.ban = nguoiCua(x).filter(y => y !== me()); TD.may = x.ps.length > nguoiCua(x).length ? 1 : 0; taoTran(); return true; } TD.b = x.a === me() ? x.b : x.a; TD.g = x.g === 'tri' ? 'tri' : x.quiz ? 'caroq' : 'caro'; TD.top = x.top || ''; taoTran(); return true; }
  if (d.cell && DU) { if (sel === +d.cell) return datQuan(), true; sel = +d.cell; giuCho(); return true; }
  if (d.dq && QZ) { const v = QZ.q.op[+d.dq]; if (nho(me()) && trans()[DU].lv?.[me()] === me()) emit(me(), 'session', { st: null, sec: Math.min(90, Math.round((Date.now() - QZ.t) / 1000)), r: [[QZ.q.key, v === QZ.q.a ? 1 : 0, QZ.q.subj, QZ.q.topic]] }); if (v === QZ.q.a) { QZ = null; di(sel); toast('Đúng rồi, đã đặt quân!'); } else { QZ.v = v; giuCho(); } return true; }
  if (d.uq && U) { const x = trans()[DU], q = x.qs[x.lv[me()]][U.i], v = q.op[+d.uq], ok = v === q.a; U.v = v; U.sec += Math.min(120, (Date.now() - U.t) / 1000); if (ok) U.c++; U.r.push(ok ? 1 : 0); LS.set('tri_' + DU + me(), { i: U.i + 1, c: U.c, sec: U.sec, r: U.r }); render(); return true; }
  if (d.kt) { const v = document.getElementById('kx').value; CH.to = d.kt; document.querySelectorAll('[data-kt]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); document.getElementById('kx').value = v; return true; }
  if (d.kx) { document.getElementById('kx').value = d.kx; return true; }
  switch (d.a) {
    case 'cxem': { const H = document.documentElement.scrollHeight; CH.n += 60; veStream(); scrollTo(0, scrollY + document.documentElement.scrollHeight - H); return true; }
    case 'dtao': taoTran(); return true;
    case 'dve': DU = U = QZ = sel = null; soat(); render(); veChoCu(); return true;
    case 'dat': datQuan(); return true;
    case 'dmat': QZ = null; di(-1); return true;
    case 'dquit': if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Chạm lần nữa để dừng'; return true; } emit('*', 'dquit', { w: me(), id: DU }); if (trans()[DU]?.ps) DU = null; soat(); giuCho(); nhanh(); return true;
    case 'utiep': {
      const x = trans()[DU], w = me(), qs = x.qs[x.lv[w]]; U.i++; U.v = null; U.t = Date.now();
      if (U.i >= qs.length) { const sec = Math.round(U.sec); if (x.top === 'nhaanh') emit(w, 'anh', { k: 'kq', sec, r: qs.map((q, i) => [q.p, q.key, q.lv, U.r[i]]) }); else if (nho(w) && x.lv[w] === w) emit(w, 'session', { st: null, sec, r: qs.map((q, i) => [q.key, U.r[i], q.subj, q.topic]) }); emit('*', 'dans', { w, id: DU, c: U.c, sec, r: U.r }); U = null; soat(); nhanh(); }
      render(); scrollTo(0, 0); return true;
    }
    case 'pbat': batBao(); return true;
    case 'pthu': thuBao().then(giuCho); return true;
    case 'ptat': emit('*', 'push', { dev: may(), on: 0 }); navigator.serviceWorker.ready.then(r => r.pushManager.getSubscription()).then(s => s?.unsubscribe()).catch(() => {}); pushMsg = ''; giuCho(); return true;
  }
  return false;
}
function di(i) { const x = trans()[DU]; emit('*', 'dmove', { w: me(), id: DU, n: x.n, i }); sel = null; soat(); giuCho(); nhanh(); }
function datQuan() {
  const x = trans()[DU]; if (sel == null || !luotMinh(x) || x.B[sel]) return;
  if (!x.quiz) return di(sel);
  const l = x.lv?.[me()] || 'k', L = boDe(l, ''); QZ = { q: pick(L), v: null, t: Date.now() }; giuCho(); document.querySelector('.tran .note')?.scrollIntoView({ block: 'nearest' });
}
function ketSubmit(f, form, val) {
  if (!inNha()) return false;
  if (f === 'chat') { const x = val('cx'); if (x) { CH.draft = ''; document.getElementById('cx').value = ''; if (CH.panel === 'icon') { CH.panel = null; vePanel(); } gui({ x }); } return true; }
  if (f === 'hoi') { const all = [0, 1, 2, 3].map(i => val('ho' + i)), op = all.filter(Boolean), an = val('han'); if (op.length < 2) { toast('Cần ít nhất 2 lựa chọn'); return true; } if (an !== '' && !all[+an]) { toast('Lựa chọn làm đáp án đang trống'); return true; } const q = val('hq'); CH.panel = null; vePanel(); gui({ q, op, ...(an !== '' ? { an: op.indexOf(all[+an]) } : {}) }); return true; }
  if (f === 'dq') { const x = val('dx'); if (x && !traLoi(ymd())[me()]) { emit(me(), 'dq', { q: ymd(), x }); document.activeElement?.blur(); soat(); render(); scrollTo(0, 0); nhanh(); } return true; }
  if (f === 'khen') { if (!CH.to || CH.to === me()) { toast('Chọn người muốn khen trước nha'); return true; } emit(me(), 'khen', { to: CH.to, x: val('kx') }); toast(`Đã gửi lời khen cho ${nameOf(CH.to)}`); CH.to = null; document.activeElement?.blur(); soat(); giuCho(); nhanh(); return true; }
  if (f === 'goalgift' && adult) { emit('*', 'fam', { v: { goalgift: val('gx') } }); toast('Đã lưu'); document.activeElement?.blur(); giuCho(); return true; }
  return false;
}
document.addEventListener('input', e => { if (e.target.id === 'cx') CH.draft = e.target.value; });
document.addEventListener('change', async e => { const t = e.target; if (t.id !== 'cfile' || !t.files[0]) return; const f = t.files[0]; t.value = ''; toast('Đang chuẩn bị gửi...'); try { await guiTep(f); $toast.className = ''; } catch (x) { toast(x.message); } });
