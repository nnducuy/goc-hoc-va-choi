const $app = document.getElementById('app'), $toast = document.getElementById('toast');
// Đăng nhập một lần: máy nhớ vai trò kèm dấu của mã lúc đó. Mã bị đổi hay bị xóa thì phải đăng nhập lại.
const maCua = w => w === 'k' || w === 'p' ? state(w).set.pin : family()['pin_' + w];
const PHIEN = (x => x && x.p && maCua(x.w) === x.p ? x.w : null)(LS.get('vao', null)), PLON = !!PHIEN && PHIEN !== 'k' && PHIEN !== 'p';
let kid = PHIEN && !PLON ? PHIEN : null, adult = PLON ? PHIEN : null, view = PLON ? 'parent' : PHIEN ? 'home' : 'who', arg = null, clean = null, parentOk = PLON, unlocked = kid, Q = null, tt = 0;
function toast(m) { $toast.textContent = m; $toast.className = 'on'; clearTimeout(tt); tt = setTimeout(() => $toast.className = '', 3800); }
const dayVN = s => ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][dateOf(s).getDay()];
const dm = s => `${+s.slice(8)}/${+s.slice(5, 7)}`;
const isDate = s => /^\d{4}-\d\d-\d\d$/.test(s || '');
const today = () => state(kid).days[ymd()] || { game: 0, mood: null, note: '' };
// ----- Chọn chủ đề và câu hỏi -----
const isOpen = (k, id) => !GOP.has(id) && (state(k).set.topics[id] ?? moBai(k, id));
const openTopics = (k, sub) => TOPICS[k].filter(t => t[1] === sub && isOpen(k, t[0])).map(t => t[0]);
const voiceOK = 'speechSynthesis' in window;
function say(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.85; speechSynthesis.speak(u); } catch {} }
function makeQ(k, key) {
  const [type, topic, i] = key.split(':');
  const subj = topic === 'logic' ? 'logic' : (MOI_CHU_DE.find(t => t[0] === topic) || [])[1];
  if (type === 'g' && GEN[topic]) return { key, topic, subj, ...GEN[topic]() };
  if (type === 'b' && BANK[topic]?.[i]) return { key, topic, subj, ...BANK[topic][i] };
  if (type === 'v') {
    const U = UNITS[k].find(u => u.id === topic); if (!U?.v[i]) return null;
    const [en, vi] = U.v[i], oth = shuffle(UNITS[k].flatMap(u => u.v).filter(x => x[0] !== en && x[1] !== vi)), kind = R(0, voiceOK ? 3 : 2), ex = `${en}: ${vi}.`, base = { key, topic, subj, ex, en };
    if (kind === 0) return { ...base, q: `"${en}" nghĩa là gì?`, a: vi, w: [...new Set(oth.map(x => x[1]))].slice(0, 3), sp: en };
    if (kind === 1) return { ...base, q: `Từ nào có nghĩa là "${vi}"?`, a: en, w: [...new Set(oth.map(x => x[0]))].slice(0, 3) };
    if (kind === 3) return { ...base, q: 'Nghe rồi chọn từ đúng', a: en, w: [...new Set(oth.map(x => x[0]))].slice(0, 3), sp: en, auto: 1 };
    return { ...base, q: `Viết từ tiếng Anh có nghĩa là "${vi}"`, a: en, type: 1, hint: `${en[0]}${en.slice(1).replace(/[a-z]/gi, ' _')}` };
  }
  return null;
}
const keysOf = (k, t) => { const o = []; if (GEN[t]) o.push('g:' + t); (BANK[t] || []).forEach((_, i) => o.push(`b:${t}:${i}`)); const u = UNITS[k].find(x => x.id === t); if (u) u.v.forEach((_, i) => o.push(`v:${t}:${i}`)); return o; };
function drawFrom(k, topics, n) {
  const S = state(k); if (!topics.length) return [];
  const w = topics.map((t, i) => { const [c, m] = S.topics[t] || [0, 0]; return [t, 1 + (m ? (1 - c / m) * 3 : 1) + (i >= topics.length - 2 ? 1 : 0)]; });
  const two = []; while (two.length < Math.min(2, topics.length)) { let r = Math.random() * w.reduce((a, x) => a + (two.includes(x[0]) ? 0 : x[1]), 0); for (const [t, x] of w) { if (two.includes(t)) continue; r -= x; if (r <= 0) { two.push(t); break; } } }
  const out = [], used = {};
  for (let i = 0; out.length < n && i < n * 6; i++) {
    const t = two[i % two.length], ks = keysOf(k, t).map(x => [x, (used[x] || 0) * 1e15 + (S.seen[x] || 0) * (x[0] === 'g' ? 0 : 1) + Math.random()]).sort((a, b) => a[1] - b[1]);
    const v = ks.find(x => x[0][0] === (i % 5 < 3 ? 'v' : 'b')) || ks[0], q = makeQ(k, v[0]); used[v[0]] = (used[v[0]] || 0) + 1;
    if (q && !out.some(o => o.q === q.q && o.a === q.a)) out.push(q);
  }
  return out;
}
// ----- Điều hướng -----
// Mọi trò chơi nằm chung một chỗ: Cả nhà, mục Chơi và thách đấu
let TUTRO = null; // đang ở đâu thì mở trò chơi, chơi xong về lại đó
function go(v, a = null) { clean?.(); clean = null; if (v === 'game' && view !== 'game') TUTRO = { view, tab, sub, DAU }; if (v === 'play') { sub = 'dau'; DAU = 'mot'; DU = null; v = 'nha'; } view = v; arg = a; render(); scrollTo(0, 0); }
const nhoVao = w => LS.set('vao', { w, p: maCua(w) });
const conPhien = () => { const w = parentOk ? adult : unlocked; return !w || LS.get('vao', null)?.p === maCua(w); };
function dangXuat() { if (XEM) return location.reload(); LS.set('vao', null); parentOk = false; adult = kid = unlocked = null; C = F5 = DU = U = QZ = null; Q = T = null; hush(); go('who'); }
// Ba mẹ xem thử trang của người khác. Tải lại trang là về đúng chỗ của mình.
function xemThu(w) {
  if (!parentOk || !adult || XEM) return; const con = w === 'k' || w === 'p'; batDauXem(w); hush(); C = F5 = DU = U = QZ = null; Q = T = null;
  kid = con ? w : null; unlocked = kid; adult = con ? null : w; parentOk = !con; tab = 'now'; nhoVao(w); go(con ? 'home' : 'parent');
}
const thanhXem = () => { if (!XEM || document.getElementById('xem')) return; document.body.insertAdjacentHTML('afterbegin', `<div id="xem"><p>Xem thử trang của <b>${h(nameOf(XEM.w))}</b>, không lưu gì hết</p><button class="btn" data-xem="ra">Thoát</button></div>`); };
const oXem = () => `<h2 class="dau">Xem thử trang của người khác</h2><p>Bấm thoải mái, thoát ra là mất hết, không tính vào sao hay điểm của ai. Trang hiện như lúc mới vào, không thấy nhật ký, điểm thi thử hay tin nhắn riêng.</p><div class="row trai">${['k', 'p', 'b', 'm', 'o', 'n'].filter(w => w !== adult).map(w => `<button class="btn alt" data-xem="${w}">${h(nameOf(w))}</button>`).join('')}</div>`;
const nutRa = '<button class="x ra" data-a="ra">Đăng xuất</button>';
const V = {};
// Máy mới phải nối với gia đình trước, để dùng chung mã và kết quả đã có
const mustJoin = () => !!KKPP.api && !NET().code;
function render() {
  capNha(); roiAnh();
  if (!conPhien()) { toast('Mã đã được đổi, đăng nhập lại nha'); return dangXuat(); }
  if (mustJoin()) view = 'join';
  if (!kid && !['who', 'pin', 'parent', 'join'].includes(view) && !(view === 'game' && parentOk)) view = 'who';
  if (!['who', 'pin', 'parent', 'join', 'lock'].includes(view) && unlocked !== kid) { view = 'lock'; K = newLock(); }
  thanhXem();
  document.body.dataset.kid = !kid || ['who', 'pin', 'parent', 'join'].includes(view) ? 'x' : kid;
  if (kid && asleep() && ['home', 'more', 'quiz', 'card', 'world', 'fam', 'play', 'game', 'nha', 'anh', 'on', 'onmon', 'nho', 'thi', 'toi'].includes(view)) return void ($app.innerHTML = V.night());
  $app.innerHTML = V[view]();
  after[view]?.();
}
const after = {};
// ----- Mã riêng của ba và mẹ -----
const anyPin = () => { const F = family(); return !!(F.pin_b || F.pin_m); };
const adultCode = p => { const F = family(); return ['b', 'm', 'o', 'n'].some(x => F['pin_' + x] && F['pin_' + x] === hash(x + p)); };
// Tên thật chỉ nằm trong bộ đồng bộ của gia đình, không ghi vào mã nguồn công khai
const chuaTen = () => ['k', 'p'].some(k => nameOf(k) === KKPP.names[k]);
const tenForm = () => `<p>Tên này hiện ở màn hình chọn người và mọi nơi trong trang, trên tất cả các máy.</p><form data-f="aname" class="form"><div class="f2">${[['k', 'Con lớp ' + lopCua('k')], ['p', 'Con lớp ' + lopCua('p')], ['b', 'Ba'], ['m', 'Mẹ'], ['o', 'Ông nội'], ['n', 'Bà nội']].map(([w, l]) => `<p><label for="an-${w}">${l}</label><input id="an-${w}" maxlength="20" autocomplete="off" value="${nameOf(w) === KKPP.names[w] ? '' : h(nameOf(w))}"></p>`).join('')}</div><button class="btn">Lưu tên</button></form>`;
const adultSet = () => `<h2>Tên của cả nhà</h2>${tenForm()}${['b', 'm', 'o', 'n'].filter(O => O !== adult && family()['pin_' + O]).map(O => { const o = h(nameOf(O)); return `<h2>${o} quên mã</h2><p>Xóa mã cũ, rồi ${o} tạo mã mới. Kết quả không mất.</p><button class="btn alt" data-areset="${O}">Xóa mã của ${o}</button>`; }).join('')}`;
// ----- Mã 6 số của từng bé -----
let K = null, away = 0;
const newLock = () => ({ buf: '', first: '', msg: '' });
const easy = p => /^(\d)\1+$/.test(p) || '0123456789012345'.includes(p) || '9876543210987654'.includes(p);
// Sai 5 lần thì chờ 30 giây, tính riêng cho từng người
const waitLeft = who => Math.ceil(((LS.get('tries', {})[who] || {}).till - Date.now()) / 1000) || 0;
function tried(who, ok) { const t = LS.get('tries', {}), x = t[who] || { n: 0, till: 0 }; if (ok) delete t[who]; else { x.n++; if (x.n >= 5) { x.n = 0; x.till = Date.now() + 30000; } t[who] = x; } LS.set('tries', t); }
V.lock = () => {
  const S = state(kid), has = !!S.set.pin, t = has ? 'Nhập mã của con' : K.first ? 'Nhập lại mã lần nữa' : 'Tạo mã 6 số của riêng con';
  return `<div class="lockp">${kid === 'k' ? robot(Math.max(S.stage, 1)) : squishy(4)}<h1>${h(nameOf(kid))}</h1><p>${t}</p><div class="dots" role="img" aria-label="Đã nhập ${K.buf.length} trên 6 số">${[0, 1, 2, 3, 4, 5].map(i => `<i class="${i < K.buf.length ? 'on' : ''}"></i>`).join('')}</div><p class="lmsg" role="alert">${K.msg || (has ? '' : K.first ? '' : 'Đừng dùng ngày sinh. Chỉ con và ba mẹ được biết mã này.')}</p><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}<button class="t" data-go="who">Đổi người</button><button data-n="0">0</button><button class="t" data-n="x">Xóa</button></div>${has ? '<button class="x" data-a="forgot">Con quên mã</button>' : ''}</div>`;
};
function lockKey(n) {
  K.msg = '';
  if (n === 'x') K.buf = K.buf.slice(0, -1); else if (K.buf.length < 6) K.buf += n;
  if (K.buf.length === 6) {
    const p = K.buf, pin = state(kid).set.pin; K.buf = '';
    if (pin) {
      const w = waitLeft(kid);
      if (w > 0) K.msg = `Con nhập sai nhiều lần rồi. Chờ ${w} giây nữa nha.`;
      else if (hash(kid + p) === pin) { tried(kid, true); unlocked = kid; nhoVao(kid); return vao(); }
      else { tried(kid, false); K.msg = waitLeft(kid) > 0 ? 'Sai 5 lần rồi. Chờ 30 giây rồi thử lại nha.' : 'Mã chưa đúng, con thử lại nha.'; }
    } else if (!K.first) {
      if (easy(p)) K.msg = 'Mã này dễ đoán quá. Con chọn mã khác nha.';
      else if (adultCode(p)) K.msg = 'Mã này không dùng được. Con chọn mã khác nha.';
      else K.first = p;
    } else if (K.first === p) { emit(kid, 'set', { v: { pin: hash(kid + p), forgot: 0 } }); unlocked = kid; nhoVao(kid); toast('Đã tạo mã. Con nhớ kỹ nha!'); return vao(); }
    else { K.first = ''; K.msg = 'Hai lần chưa giống nhau. Con tạo lại từ đầu nha.'; }
  }
  render();
}
document.addEventListener('keydown', e => { if (view !== 'lock' || !K) return; if (/^\d$/.test(e.key)) lockKey(e.key); else if (e.key === 'Backspace') lockKey('x'); });
// Mở lại sau một lúc thì vẽ lại trang chính, để qua ngày mới là thấy bài mới
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') away = Date.now(); else { if (Date.now() - away > 6e5 && view === 'home') render(); away = 0; } });
function asleep() { if (XEM) return false; const s = state(kid).set; if (!s.lock || !/^\d\d:\d\d$/.test(s.sleep)) return false; const n = new Date(), t = `${pad(n.getHours())}:${pad(n.getMinutes())}`; return t >= s.sleep || t < '05:00'; }
const NAV = [['home', 'Thư giãn', 'M3 10l7-6 7 6v7h-5v-4H8v4H3z'], ['anh', 'Tiếng Anh', 'M3 4h9v7H7l-3 3v-3H3zM14 8h3v6h-1v3l-3-3h-4v-1'], ['nha', 'Chơi, cả nhà', 'M5 6h10a4 4 0 0 1 3 8l-3-2H5l-3 2a4 4 0 0 1 3-8z'], ['win', 'Bộ sưu tập', 'M6 3h8v5a4 4 0 0 1-8 0zM9 12h2v3h3v2H6v-2h3zM3 4h3v4H4zM14 4h3l-1 4h-2z']];
// Thanh mục đứng yên trên đầu khi kéo trang. H: các hàng, mỗi hàng [tên thuộc tính, đang chọn, [[mã, tên]]]
const thanhMuc = H => `<div class="tmuc">${H.map(([a, on, L], i) => `<div class="${i ? 'hangphu' : 'hangmuc'}">${L.map(([k, n]) => `<button data-${a}="${k}" aria-pressed="${k === on}">${n}</button>`).join('')}</div>`).join('')}</div>`;
const nutNav = (a, on, L) => `<nav>${L.map(([k, n, p]) => `<button data-${a}="${k}" ${k === on ? 'aria-current="page"' : ''}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${p}"/></svg>${n}${k === 'nha' ? `<span class="bdg">${huyHieu()}</span>` : ''}</button>`).join('')}</nav>`;
const shell = (body, on) => { const S = state(kid); return `<header class="top"><p class="me">${kid === 'k' ? robot(12, 'ava') : squishy(4, 'vui', 'ava')}<span><b>${h(nameOf(kid))}</b><small>Góc nhà mình</small></span></p><div class="phai"><p class="purse">${star}<b>${S.stars}</b><span>sao</span></p>${nutRa}</div></header><main>${body}</main>${nutNav('go', on, NAV)}`; };

V.who = () => `<div class="who"><h1>Ai đang dùng máy này?</h1><button class="pk" data-kid="k"><span>${robot(state('k').stage)}</span><b>${h(nameOf('k'))}</b><small>Robot có ${state('k').stage} trên 12 bộ phận</small></button><button class="pp" data-kid="p"><span class="trio">${[0, 2, 4].map(i => squishy(i)).join('')}</span><b>${h(nameOf('p'))}</b><small>Kệ có ${state('p').stage} trên 12 bạn squishy</small></button><div class="pa">${[['b', 'Trò chuyện, chơi, thư giãn'], ['m', 'Trò chuyện, chơi, thư giãn'], ['o', 'Cây cảnh, sức khỏe, nghe nhạc'], ['n', 'Hôm nay nấu gì, nghe nhạc']].map(([x, s]) => `<button data-adult="${x}"><b>${h(nameOf(x))}</b><small>${s}</small></button>`).join('')}</div></div>`;
V.night = () => `<div class="night">${kid === 'k' ? robot(state(kid).stage) : squishy(0, 'ngu')}<h1>Tới giờ nghỉ rồi, ${h(nameOf(kid))}</h1><p>Trò chơi cũng đi ngủ, 5 giờ sáng dậy lại. Ngủ ngon nha.</p><button class="btn" data-a="ra">Đăng xuất</button></div>`;

// Trang chính của con: chọn theo tâm trạng, không có việc phải làm
const MUON = [['cuoi', 'Cười cái đã', 5, 0], ['choi', 'Chơi một ván', 2, 1], ['la', 'Nghe chuyện lạ', 3, 4], ['ranh', 'Rủ cả nhà', 4, 6], ['yen', 'Nằm yên chút', 1, 3], ['duoi', 'Duỗi người', 0, 8]];
const chao = () => { const g = new Date().getHours(); return g < 11 ? 'Chào buổi sáng' : g < 14 ? 'Nghỉ trưa thôi' : g < 18 ? 'Chào buổi chiều' : 'Tối rồi, thả lỏng thôi'; };
V.home = () => {
  const S = state(kid);
  return shell(`<section class="hero"><div class="say"><h1>${chao()}, ${h(nameOf(kid))}</h1><p>${anhXong(kid) ? 'Hôm nay con xong hết rồi. Giờ thích gì thì làm nấy.' : 'Mỗi ngày chỉ có một việc nhỏ là tiếng Anh. Còn lại con thích gì?'}</p>${kid === 'k' ? robot(S.stage) : squishy(S.stage - 1)}</div><div class="face9 sau">${MUON.map(([m, n, c, q]) => `<button data-muon="${m}" style="--c:${CUBE[c]}" class="done">${kid === 'p' ? squishy(q) : ''}<b>${n}</b></button>`).join('')}</div></section>
  ${S.set.note ? `<section class="note"><b>Ba mẹ nhắn</b><p>${h(S.set.note)}</p></section>` : ''}
  <section class="world">${oAnhNha()}</section>${homeWorld()}${homeOn()}${nhaTiles()}
  <section class="duo"><button class="tile" data-go="diary"><b>${today().mood != null ? `Hôm nay con ${FACE[today().mood].toLowerCase()}` : 'Muốn kể gì không?'}</b><span>${today().mood != null ? 'Đổi ý hay kể thêm thì chạm vào đây' : 'Chuyện vui, chuyện bực, gì cũng được'}</span></button></section><p class="cuoi"><button class="x" data-go="more">Tủ sách và góc ôn thi, khi nào cần thì vào</button></p>`, 'home');
};
function lamGi(m) {
  if (m === 'cuoi') return moTro('xao');
  if (m === 'choi') return moTro(pick(DS_TRO.filter(g => g !== 'xao')));
  if (m === 'yen') return go('game', pick(['mua', 'tho']));
  if (m === 'duoi') return go('move', pick(MOVES));
  if (m === 'ranh') { sub = 'dau'; DAU = 'ru'; DU = null; return go('nha'); }
  const x = todayCards(kid), c = x.next[0] || x.more[0]; if (!c) return go('world'); openCard(kid, c.id); autoDoc();
}
const moTro = g => choAnh() ? (toast('Xong tiếng Anh hôm nay là trò chơi mở cửa liền.'), go('anh')) : gameLeft() > 0 ? go('game', g) : (toast('Hôm nay mắt nhìn màn hình đủ rồi. Nghe chuyện hoặc nằm nghe mưa nha.'), go('play'));

// ----- Làm bài -----
function startQuiz(st, qs, title) { if (!qs.length) return toast('Phần này chưa có gì để xem.'); Q = { st, title, qs: qs.map(q => ({ ...q, op: q.type ? null : shuffle([q.a, ...q.w]) })), i: 0, r: [], sec: 0, t: Date.now(), ans: null, rush: 0, total: qs.length }; go('quiz'); }
V.quiz = () => {
  const q = Q.qs[Q.i], A = Q.ans;
  return `<div class="quiz"><header><button class="x" data-a="quit">Thoát</button><div class="bar"><i style="width:${Q.i / Q.qs.length * 100}%"></i></div><span>${Math.min(Q.i + 1, Q.qs.length)}/${Q.qs.length}</span></header><p class="sub">${h(topicName(kid, q.topic))}${q.again ? '. Câu mới để thử lại ý lúc nãy' : ''}</p><h1>${fmt(q.q)}</h1>${q.sp && voiceOK ? `<button class="btn alt" data-a="say">Nghe phát âm</button>` : ''}
  ${q.type ? `<form data-f="type"><p class="muted">Gợi ý: ${h(q.hint)}</p><input id="typed" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Từ tiếng Anh" ${A ? `disabled value="${h(A.v)}"` : ''}>${A ? '' : '<button class="btn">Trả lời</button>'}</form>` : `<div class="ops">${q.op.map((o, i) => `<button data-op="${i}" ${A ? 'disabled' : ''} class="${A ? (o === q.a ? 'yes' : o === A.v ? 'no' : '') : ''}">${fmt(o)}</button>`).join('')}</div>`}
  ${A ? `<div class="fb ${A.ok ? 'ok' : ''}" role="status"><b>${A.ok ? pick(['Đúng rồi!', 'Chính xác!', 'Con làm tốt lắm!']) : `Chưa đúng. Đáp án là ${fmt(q.a)}`}</b><p>${fmt(q.ex)}</p><div class="row"><button class="btn" data-a="next">Tiếp tục</button>${A.ok ? '' : `<button class="btn alt" data-a="teach">${A.asked ? 'Xem lại bài giảng' : 'Giảng lại cho con'}</button>`}</div></div>` : ''}</div>`;
};
after.quiz = () => { const q = Q.qs[Q.i]; if (q.auto && !Q.ans) say(q.sp); if (Q.ans) document.querySelector('[data-a=next]')?.focus({ preventScroll: true }), document.querySelector('.fb')?.scrollIntoView({ block: 'nearest' }); };
// ----- Giảng lại -----
let T = null;
function sayVN(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/\{(\w+)\/(\w+)\}/g, '$1 phần $2').replace(/\^/g, ' mũ ').replace(/−/g, ' âm ').replace(/×/g, ' nhân ').replace(/°/g, ' độ')); u.lang = 'vi-VN'; u.rate = 0.95; speechSynthesis.speak(u); } catch {} }
// Tìm câu tương tự: cùng một ý kiến thức, ưu tiên câu khác câu vừa sai
// Không bao giờ đưa lại đúng câu vừa giảng: lấy câu cùng ý, không có thì câu khác trong cùng bài
function similar(q, L, n = 2, tranh = []) {
  const cu = new Set([q.q, ...tranh]), out = [], add = x => { if (x && !x.type && out.length < n && !cu.has(x.q)) { cu.add(x.q); out.push(x); } };
  if (L.vocab) {
    // Từ khác cùng bài trước, trong đó có từ con vừa chọn nhầm, rồi mới gặp lại từ cũ bằng kiểu hỏi khác
    const U = UNITS[kid].find(u => u.id === q.topic), i0 = +q.key.split(':')[2], sai = Q?.ans?.v, ks = shuffle((U?.v || []).map((_, i) => i).filter(i => i !== i0)).sort((a, b) => U.v[b].includes(sai) - U.v[a].includes(sai));
    for (const i of ks) { if (out.length >= n - 1) break; add(makeQ(kid, `v:${q.topic}:${i}`)); }
    const khac = t => t.replace(/^Nghe.*/, 'nghe').replace(/".*"/, '');
    for (let i = 0; i < 60 && out.length < n; i++) { const x = makeQ(kid, q.key); if (x && khac(x.q) !== khac(q.q)) add(x); }
    return out;
  }
  const np = NP[NP_TEN[L.t]], them = THEM_ANH[L.t], goc = { key: q.key, topic: q.topic, subj: q.subj };
  if (np) for (let i = 0; i < 40 && out.length < n; i++) add({ ...goc, ...np.f() });
  if (them) shuffle([...them]).forEach(x => add({ ...goc, ...x }));
  const ks = shuffle(keysOf(kid, q.topic).filter(k => k[0] !== 'v')), same = x => x && lessonOf(x).t === L.t && x.q !== q.q;
  for (const k of ks) if (k[0] === 'b') { const x = makeQ(kid, k); if (same(x)) add(x); }
  if (GEN[q.topic]) for (let i = 0; i < 150 && out.length < n; i++) { const x = makeQ(kid, 'g:' + q.topic); if (same(x)) add(x); }
  for (let i = 0; i < 40 && ks.length && out.length < n; i++) { const x = makeQ(kid, ks[i % ks.length]); if (x) add({ ...x, khac: 1 }); }
  return out;
}
function startTeach() {
  const q = Q.qs[Q.i], L = lessonOf(q), e = emit(kid, 'help', { topic: q.topic, idea: L.t, q: q.q, a: q.a, v: Q.ans.v, st: [q.ex, ...L.s, ...(L.eg ? ['Ví dụ: ' + L.eg] : [])] });
  Q.ans.asked = 1; T = { q, L, id: e.id, step: 1, i: -1, c: 0, r: [], ans: null, t0: Date.now(), ps: similar(q, L, 2, Q.qs.map(x => x.q)).map(p => ({ ...p, op: shuffle([p.a, ...p.w]) })) };
  go('teach');
}
function endTeach() { emit(kid, 'helpres', { id: T.id, c: T.c, n: T.ps.length }); emit(kid, 'session', { st: null, sec: Math.min(420, Math.round((Date.now() - T.t0) / 1000)), r: T.r }); T.end = true; }
V.teach = () => {
  const { L, q, ps } = T, all = T.step >= L.s.length, buddy = kid === 'k' ? robot(12, 'tutor') : squishy(4, 'vui', 'tutor');
  if (T.end) return `<div class="end">${kid === 'k' ? robot(state(kid).stage) : squishy(4)}<h1>${T.c === ps.length ? 'Con hiểu rồi đó!' : 'Mình đang tiến bộ'}</h1><p>${T.c === ps.length ? `Làm đúng cả ${ps.length} câu thử. ` : `Đúng ${T.c} trên ${ps.length} câu thử. Phần này khó, chưa vững là chuyện bình thường. `}Ý này sẽ quay lại sau vài ngày để con nhớ lâu.</p><div class="row"><button class="btn" data-a="tback">Làm bài tiếp</button></div></div>`;
  if (T.i >= 0) { const p = ps[T.i], A = T.ans; return `<div class="quiz"><p class="sub">${p.khac ? 'Câu khác cùng bài' : 'Câu mới, cùng ý vừa giảng'}, ${T.i + 1} trên ${ps.length}</p><h1>${fmt(p.q)}</h1>${p.sp && voiceOK ? '<button class="btn alt" data-a="ten">Nghe phát âm</button>' : ''}<div class="ops">${p.op.map((o, i) => `<button data-tq="${i}" ${A != null ? 'disabled' : ''} class="${A != null ? (o === p.a ? 'yes' : o === A ? 'no' : '') : ''}">${fmt(o)}</button>`).join('')}</div>${A != null ? `<div class="fb ${A === p.a ? 'ok' : ''}" role="status"><b>${A === p.a ? 'Đúng rồi!' : `Chưa đúng. Đáp án là ${fmt(p.a)}`}</b><p>${fmt(p.ex)}</p><button class="btn" data-a="tnext">Tiếp tục</button></div>` : '<button class="x" data-a="tagain">Xem lại bài giảng</button>'}</div>`; }
  return `<div class="lesson"><button class="x" data-a="tback">Quay lại bài đang làm</button><div class="tut">${buddy}<div><p class="sub">Mình cùng xem lại nhé</p><h1>${fmt(L.t)}</h1></div></div>${voiceOK ? `<button class="btn alt" data-a="${L.vocab ? 'ten' : 'tsay'}">${L.vocab ? 'Nghe từ này' : 'Đọc cho con nghe'}</button>` : ''}<ol class="steps">${L.s.slice(0, T.step).map(s => `<li>${fmt(s)}</li>`).join('')}</ol>${all ? `${L.eg ? `<div class="eg"><b>${L.vocab ? 'Mẹo nhớ' : 'Ví dụ dễ hiểu'}</b><p>${fmt(L.eg)}</p></div>` : ''}<div class="eg mine"><b>Quay lại câu của con</b><p>${fmt(q.q)}</p><p>${fmt(q.ex)} Đáp án: ${fmt(q.a)}</p></div>${ps.length ? '<button class="btn" data-a="ttry">Con thử một câu khác</button>' : '<button class="btn" data-a="tback">Làm bài tiếp</button>'}` : `<button class="btn" data-a="tmore">Con hiểu, rồi sao nữa?</button>`}</div>`;
};
const norm = s => s.trim().toLowerCase().replace(/[\s-]+/g, ' ');
function answer(v) {
  const q = Q.qs[Q.i], s = (Date.now() - Q.t) / 1000, ok = q.type ? norm(v) === norm(q.a) : v === q.a;
  Q.sec += Math.min(s, 90); Q.ans = { v, ok };
  if (!q.again) { Q.r.push([q.key, ok ? 1 : 0, q.subj, q.topic]); if (!ok) { const m = similar(q, lessonOf(q), 2, Q.qs.map(x => x.q)).pop(); if (m) Q.qs.push({ ...m, again: 1, auto: 0, op: shuffle([m.a, ...m.w]) }); } }
  Q.rush = !ok && s < 2.5 ? Q.rush + 1 : 0;
  if (Q.rush >= 2) { toast('Chậm lại một nhịp nha. Hít thở, đọc hết câu hỏi rồi hãy chọn.'); Q.rush = 0; }
  render();
}
function finish() {
  const before = state(kid).stage; const c = Q.r.filter(x => x[1]).length, had = state(kid).earned;
  emit(kid, 'session', { st: Q.st, sec: Math.round(Q.sec), r: Q.r, ...(Q.on && { on: 1 }) });
  done({ title: Q.title, c, n: Q.total, had, before, wrong: Q.qs.filter(q => q.again) });
}
function done(x) {
  const m = awardNew(kid), S = state(kid); khoeMoi(x.before);
  go('end', { ...x, gain: S.earned - x.had, m, up: S.stage > x.before ? S.stage : 0 }); }
// Có thêm bộ phận robot hoặc bạn squishy thì khoe cả nhà
const quaMoi = (i, w = kid) => w === 'k' ? `ráp thêm ${ROBOT_PARTS[i - 1].toLowerCase()} cho robot` : `có bạn squishy mới: ${SQ[i - 1][0]}`;
function khoeMoi(truoc, w = kid) { const S = state(w); if (S.stage > truoc) emit(w, 'feat', { n: quaMoi(S.stage, w) }); }
V.end = () => {
  const x = arg;
  return `<div class="end">${x.up ? (kid === 'k' ? robot(x.up) : squishy(x.up - 1)) : kid === 'k' ? robot(state(kid).stage) : squishy(R(0, state(kid).stage - 1))}<h1>${x.up ? (kid === 'k' ? `Robot có thêm ${ROBOT_PARTS[x.up - 1].toLowerCase()}!` : `Bạn mới: squishy ${SQ[x.up - 1][0]}!`) : 'Xong rồi!'}</h1>${x.gain ? `<p class="gain">${star} thêm ${x.gain} sao</p>` : ''}${x.n && x.c < x.n ? '<p>Câu nào chưa quen thì vài hôm nữa ghé lại, tự nhiên sẽ nhớ.</p>' : ''}${x.m.map((m, i) => `<div class="newm">${medal(true, i)}<p><b>Huy chương ${m.n}</b><br>${m.gift ? 'Mốc này có quà thật. Khoe ba mẹ đi con!' : 'Đã cất vào bộ sưu tập.'}</p></div>`).join('')}
  <div class="row">${Q?.ve ? `<button class="btn" data-go="${Q.ve}">Quay lại góc ôn thi</button>` : ''}<button class="btn ${Q?.ve ? 'alt' : ''}" data-go="home">Về nhà</button></div></div>`;
};
V.move = () => `<div class="end">${kid === 'k' ? robot(state(kid).stage) : squishy(R(0, 11))}<h1>${arg}</h1><p>Làm chừng nào thấy đã thì thôi.</p><div class="row"><button class="btn" data-muon="duoi">Động tác khác</button><button class="btn alt" data-go="home">Đã rồi</button></div></div>`;
V.diary = () => `<div class="lesson"><button class="x" data-go="home">Thoát</button><h1>Hôm nay con thấy sao?</h1><p>Ba mẹ đọc được chỗ này. Không muốn viết thì chọn khuôn mặt thôi cũng được.</p><div class="moods">${FACE.map((n, i) => `<button data-mood="${i}" aria-pressed="${arg?.m === i}">${face(i)}<span>${n}</span></button>`).join('')}</div><label for="dn">Kể thêm nếu con muốn</label><textarea id="dn" rows="4" maxlength="500">${h(arg?.t || '')}</textarea><button class="btn" data-a="diaried">Lưu lại</button></div>`;

const gameLeft = () => kid ? Math.max(0, state(kid).set.choiMin * 60 - today().game) : Infinity;
V.game = () => `<div class="play"><header><button class="x" data-a="nghi">${typeof BAITAP === "object" && BAITAP[arg] ? "Nghỉ tập" : "Nghỉ chơi"}</button><b>${GAMES[arg].n}</b><span></span></header><div id="stage"></div><div id="kl"></div></div>`;
after.game = () => {
  const G = GAMES[arg], g = arg, left = gameLeft(), w = kid || adult, bang = () => { document.getElementById('kl').innerHTML = bangNha(g, w, best) + hoiTro(g, w); }; let t0 = Date.now(), nghi = 0; let saved = false, best = null; const thap = THAP.includes(g);
  const stop = G.run(document.getElementById('stage'), w, r => { best = best == null ? r.best : thap ? Math.min(best, r.best) : Math.max(best, r.best); bang(); });
  const iv = G.free || left === Infinity ? 0 : setInterval(() => { if ((Date.now() - t0) / 1000 >= left) { go('play'); toast('Cho mắt nghỉ chút nha, mai chơi tiếp!'); } }, 1000);
  bang();
  // Tắt màn hình hay đóng app giữa ván thì điểm vẫn được giữ, thời gian nghỉ không tính là chơi
  const an = () => { if (document.visibilityState === 'hidden') { nghi = Date.now(); if (best != null) { emit(w, 'game', { g, sec: 0, s: 0, best, low: thap }); } } else if (nghi) { t0 += Date.now() - nghi; nghi = 0; } };
  document.addEventListener('visibilitychange', an);
  clean = () => {
    document.removeEventListener('visibilitychange', an); stop?.(); clearInterval(iv); if (saved) return; saved = true;
    const giay = Math.round((Date.now() - t0) / 1000), cu = nhatNha(g), K = kid, truoc = K && state(K); if (best == null && giay < 20) return;
    emit(w, 'game', { g, sec: G.free ? 0 : Math.min(left, giay), s: giay, best, low: thap });
    if (best != null && cu && (thap ? best < cu[1] : best > cu[1])) emit(w, 'feat', { n: `lên nhất nhà trò ${G.n.replace(/[?!]$/, '')}: ${vn(best)} ${DONVI[g] || ''}` });
    if (K) { const S = state(K), m = awardNew(K); if (S.stage > truoc.stage) khoeMoi(truoc.stage); const t = S.stage > truoc.stage ? (K === 'k' ? `Robot có thêm ${ROBOT_PARTS[S.stage - 1].toLowerCase()}!` : `Có bạn mới: squishy ${SQ[S.stage - 1][0]}!`) : m[0] ? `Huy chương mới: ${m[0].n}!` : S.earned > truoc.earned ? `Lượm được ${S.earned - truoc.earned} sao` : ''; if (t) toast(t); }
  };
};

V.win = () => {
  const S = state(kid), M = medalsOf(kid);
  return shell(`<section class="shelf"><div><h1>${kid === 'k' ? 'Xưởng robot' : 'Kệ squishy'}</h1><p>Chơi gì cũng lượm được sao, tự nhiên sẽ đầy dần. Đổi quà không làm mất bộ sưu tập.</p></div>${kid === 'k' ? robot(S.stage) : `<div class="sqs">${SQ.map((s, i) => i < S.stage ? squishy(i) : `<span class="egg" aria-label="Chưa mở">?</span>`).join('')}</div>`}</section>
  ${toiTile()}<h2>Đổi sao lấy quà</h2><p>Con đang có ${S.stars} sao.</p><div class="tops">${S.set.rewards.map((r, i) => `<button data-rw="${i}" ${S.stars < r.c ? 'disabled' : ''}><b>${h(r.n)}</b><span>${S.stars < r.c ? 'Để dành thêm chút nữa' : 'Chạm để đổi'}</span><em>${+r.c} sao</em></button>`).join('')}</div>${Object.values(S.redeems).filter(r => r.status === 'wait').map(r => `<p class="reply">Ba mẹ đang chuẩn bị: ${h(r.n)}</p>`).join('')}
  <h2>Tủ huy chương</h2><div class="medals">${M.map((m, i) => `<div class="${m.got ? 'got' : ''}">${medal(m.got, i)}<b>${m.n}</b><span>${m.got ? 'Đã có' : ''}${m.gift ? `${m.got ? ', c' : 'C'}ó quà` : ''}</span></div>`).join('')}</div>`, 'win');
};

// ----- Phần của ba và phần của mẹ -----
// Ba mẹ: năm mục dưới đáy, mục nào có nhiều phần thì chọn ở thanh trên đầu
const CONTAB = [['rep', 'Dạo này'], ['lon', 'Lớn lên'], ['suc', 'Sức khỏe']], MINHTAB = [['hoc', 'Đọc và học'], ['anh', 'Tiếng Anh']], LMUC = { set: 'nha', khoe: 'nay', nghe: 'tivi', ich: 'cay' };
const BMNAV = [['now', 'Hôm nay', NAV[0][2]], ['nha', 'Chơi, cả nhà', NAV[2][2]], ['rep', 'Các con', 'M7 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 17c0-4 2-6 5-6s5 2 5 6zM14 10a2.500 2.500 0 1 0 0-5M14 12c2.500 0 4 2 4 5h-3'], ['hoc', 'Cho mình', 'M10 5C8 3 5 3 3 4v12c2-1 5-1 7 1 2-2 5-2 7-1V4c-2-1-5-1-7 1zM10 5v12'], ['ob', 'Ông bà', 'M10 17S3 12 3 7.500A3.500 3.500 0 0 1 10 6a3.500 3.500 0 0 1 7 1.500C17 12 10 17 10 17z']];
let tab = 'now', wk = 0, pk = 'k';
V.parent = () => {
  if (!adult) return V.who();
  const F = family(), N = h(nameOf(adult)), O = laLao(adult) ? (F.pin_m ? 'm' : 'b') : adult === 'b' ? 'm' : 'b', six = 'type="password" inputmode="numeric" minlength="6" maxlength="6" pattern="[0-9]{6}" required autocomplete="off"', back = '<button class="x" data-go="who">Đổi người</button>';
  if (!parentOk && F['pin_' + adult]) return `<div class="pin">${back}<h1>Chào ${N}</h1><form data-f="pin"><label for="p2">Nhập mã 6 số của ${N}</label><input id="p2" ${six}><button class="btn">Vào</button></form>${F['pin_' + O] ? `<p class="muted">Quên mã thì nhờ ${h(nameOf(O))} vào Cài đặt, bấm xóa mã của ${N}.</p>` : ''}</div>`;
  if (!parentOk) return `<div class="pin">${back}<h1>${N} tạo mã riêng</h1><p>${laLao(adult) ? `Mã này chỉ mở phần của ${N}. Tạo một lần, máy này nhớ luôn, lần sau mở ra là vào thẳng.` : `Mã này mở phần của ${N}, có những điều chỉ ba mẹ nên thấy. Đừng cho các con biết.`}</p><form data-f="newpin"><label for="p1">Mã mới, 6 số</label><input id="p1" ${six}><label for="p3">Nhập lại mã mới</label><input id="p3" ${six}><button class="btn">Tạo mã</button></form>${KKPP.api || NET().api ? '<p><button class="btn alt" data-go="join">Đã tạo mã ở máy khác? Kết nối máy này</button></p>' : ''}</div>`;
  if (laLao(adult)) return laoHtml();
  const con = CONTAB.some(x => x[0] === tab), minh = MINHTAB.some(x => x[0] === tab);
  return `<div class="par bm"><header><p class="me">${ava(adult)}<span><b>${N}</b><small>Đang vào với vai trò ${adult === 'b' ? 'ba' : 'mẹ'}</small></span></p><div class="phai"><button class="x ra" data-tab="set" aria-pressed="${tab === 'set'}">Cài đặt</button>${nutRa}</div></header>${con ? thanhMuc([['tab', tab, CONTAB], ['pk', pk, [['k', h(nameOf('k'))], ['p', h(nameOf('p'))]]]]) : minh ? thanhMuc([['tab', tab, MINHTAB]]) : tab === 'set' ? thanhMuc([['lm', LMUC.set, [['nha', 'Cả nhà'], ['con', 'Các con'], ['may', 'Máy này']]]]) : ''}${P[tab]()}${nutNav('tab', con ? 'rep' : minh ? 'hoc' : tab, BMNAV)}</div>`;
};
V.join = () => `<div class="pin">${mustJoin() ? '' : '<button class="x" data-go="who">Quay lại</button>'}<h1>Kết nối máy này</h1>${mustJoin() ? '<p>Nhờ ba mẹ nhập mã gia đình. Mỗi máy chỉ cần nhập một lần.</p>' : ''}${netForm()}</div>`;
const netForm = () => { if (KKPP.trial) return '<p>Đây là bản dùng thử nên kết quả chỉ nằm trên máy này. Bản chính thức sẽ nối các máy trong nhà với nhau ở mục này.</p>'; const n = NET(), last = LS.get('last', 0); return `<form data-f="net">${KKPP.api ? '' : `<label for="api">Địa chỉ bộ đồng bộ (bắt đầu bằng https://script.google.com)</label><input id="api" type="url" value="${h(n.api)}" autocomplete="off">`}<label for="code">Mã gia đình</label><input id="code" type="password" value="${h(n.code)}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"><button type="button" class="x" data-a="hienma" aria-pressed="false">Hiện mã để coi lại</button><button class="btn">${n.code ? 'Kết nối lại' : 'Kết nối'}</button></form><p class="muted">${syncErr ? `Chưa đồng bộ được: ${h(syncErr)}` : last ? `Đồng bộ lần cuối ${new Date(last).toLocaleString('vi-VN')}` : 'Chưa kết nối. Kết quả đang chỉ nằm trên máy này.'}</p>`; };
function todo() {
  const o = [];
  for (const k of ['k', 'p']) { const S = state(k);
    if (S.set.forgot && S.set.pin) o.push({ t: 'pin', k });
    for (const m of medalsOf(k)) if (m.got && m.gift && !S.gifts[m.id]) o.push({ t: 'gift', k, m });
    for (const r of Object.values(S.redeems)) if (r.status === 'wait') o.push({ t: 'red', k, r });
 }
  return o;
}
const two = f => `<div class="two">${['k', 'p'].map(k => `<section><h2>${h(nameOf(k))}</h2>${f(k)}</section>`).join('')}</div>`;
const kidPick = () => CONTAB.some(x => x[0] === tab) ? '' : `<div class="tabs small">${['k', 'p'].map(k => `<button data-pk="${k}" aria-pressed="${pk === k}">${h(nameOf(k))}</button>`).join('')}</div>`;
// Quà cần tặng và con quên mã. Không có gì thì không hiện.
const viecNho = () => { const T = todo(); return T.length ? `<h2 class="dau">Ba mẹ giúp con nha</h2><div class="mlist">${T.map(x => x.t === 'pin' ? `<article class="mis"><h3>${h(nameOf(x.k))} quên mã</h3><p>Xóa mã cũ để con tự tạo mã mới. Mọi thứ của con vẫn còn nguyên.</p><button class="btn" data-pinreset="1" data-k="${x.k}">Xóa mã cũ</button></article>` : x.t === 'gift' ? `<article class="mis gift"><h3>Tặng quà cho ${h(nameOf(x.k))}</h3><p>Con vừa có huy chương ${x.m.n}. Gợi ý: ${x.k === 'k' ? 'một mô hình nhỏ, một khối rubik loại khác, hoặc một buổi đá banh với ba' : 'một hộp đất nặn màu mới, một squishy con tự chọn, hoặc một buổi làm đồ thủ công'}.</p><button class="btn" data-gift="${x.m.id}" data-k="${x.k}">Đã tặng</button></article>` : `<article class="mis gift"><h3>${h(nameOf(x.k))} đổi sao lấy quà</h3><p>${h(x.r.n)}</p><button class="btn" data-red="1" data-k="${x.k}" data-m="${h(x.r.rid)}">Đã tặng</button></article>`).join('')}</div>` : ''; };
const P = {
  now: () => (chuaTen() ? `<h2 class="dau">Đặt tên cho cả nhà</h2>${tenForm()}<br>` : '') + laoNhanh() + lenLop() + nhaTiles() + viecNho() + `<h2 class="dau">Hôm nay các con sao rồi</h2>` + two(k => { const D = state(k).days[ymd()], tro = Object.keys(D?.choi || {}).map(g => GAMES[g]?.n).filter(Boolean); return `${D?.mood != null ? `<p class="moodline">${face(D.mood)} ${FACE[D.mood]}${D.note ? `: "${h(D.note)}"` : ''}</p>` : ''}<p>${tro.length ? `Vừa chơi ${h(tro.join(', '))}.` : D && coGhe(D) ? 'Hôm nay chưa chơi trò nào.' : 'Hôm nay chưa ghé.'}</p><p><b>Tiếng Anh:</b> ${anhXong(k) ? 'xong hôm nay rồi' : `${Math.floor(giayNay(k) / 60)} trên ${mucGiay(k) / 60} phút`}</p>${canhBao(k)}`; }) + khoeHtml() + `<h2>Chuyện để nói với con tối nay</h2>` + two(talkList),
  hoc: () => studyTab(),
  lon: () => lonHtml(),
  suc: () => healthTab(),
  rep: () => { if (per !== 'w') return longHtml(); const from = addDays(monday(ymd()), -7 * wk), W = report(pk, from); return `${kidPick()}${perTabs()}<div class="row between"><button class="btn alt" data-wk="1">Trước</button><b>${dm(from)} đến ${dm(addDays(from, 6))}</b><button class="btn alt" data-wk="-1" ${wk ? '' : 'disabled'}>Sau</button></div>${wk ? '' : lopHtml(pk)}${soLieu(W)}${wk ? '' : anhConHtml(pk)}<h2>Gợi ý cho ba mẹ</h2><ul>${advice(pk, W).map(x => `<li>${h(x)}</li>`).join('')}</ul>${renHtml(W)}<h2>Con thấy sao</h2><p>${W.moods.map(([d, m]) => `<span class="chip">${dayVN(d)}: ${FACE[m]}</span>`).join(' ')}</p>${saysHtml(W)}${tuSach(W, from, addDays(from, 6), wk > 0)}<p><button class="btn" data-a="copy">Sao chép để gửi Zalo</button></p>`; },
  set: () => { const S = state(pk).set; if (LMUC.set === 'may') return `<h2 class="dau">Thông báo trên máy này</h2>${pushHtml()}<h2>Đồng bộ các máy trong nhà</h2>${netForm()}`; if (LMUC.set === 'nha') return `${XEM ? '' : oXem()}${adultSet()}<h2>Đổi mã của ${h(nameOf(adult))}</h2><form data-f="newpin" class="form"><label for="p1">Mã mới, 6 số</label><input id="p1" type="password" inputmode="numeric" minlength="6" maxlength="6" pattern="[0-9]{6}" required autocomplete="off"><label for="p3">Nhập lại mã mới</label><input id="p3" type="password" inputmode="numeric" minlength="6" maxlength="6" pattern="[0-9]{6}" required autocomplete="off"><button class="btn alt">Đổi mã</button></form>`; return `${kidPick()}<form data-f="set" class="form"><label for="s0">Tên hiện trên trang</label><input id="s0" maxlength="20" value="${h(nameOf(pk))}"><div class="f2"><p><label for="s2">Phút chơi trò chơi mỗi ngày</label><select id="s2">${[20, 30, 45, 60, 90].map(x => `<option ${x === S.choiMin ? 'selected' : ''}>${x}</option>`).join('')}</select></p><p><label for="s3">Giờ đóng cửa buổi tối</label><input id="s3" type="time" value="${h(S.sleep)}"></p><p><label for="s4">Khóa sau giờ này</label><select id="s4"><option value="1">Có</option><option value="0" ${S.lock ? '' : 'selected'}>Không</option></select></p></div><label for="s5">Lời nhắn trên trang của con</label><textarea id="s5" rows="2" maxlength="300">${h(S.note)}</textarea><label for="s6">Quà đổi sao, mỗi dòng: tên quà = số sao</label><textarea id="s6" rows="5">${h(S.rewards.map(r => `${r.n} = ${r.c}`).join('\n'))}</textarea><button class="btn">Lưu cho ${h(nameOf(pk))}</button></form>
  ${caiAnh(pk)}<details><summary>Chương con đã học ở lớp</summary><p>Tủ sách và trò đoán chữ tiếng Anh tự theo lịch học thường gặp. Trường dạy nhanh hay chậm hơn thì bật tắt ở đây.</p>${Object.keys(SUBJ).filter(s => s !== 'logic').map(s => `<h3>${SUBJ[s]}</h3><div class="chips">${chuongCua(pk, s).map(t => `<button class="chip ${isOpen(pk, t[0]) ? 'on' : ''}" aria-pressed="${isOpen(pk, t[0])}" data-tp="${t[0]}">${h(t[2])}</button>`).join('')}</div>`).join('')}</details>${caiLop()}<h2>Mã của ${h(nameOf(pk))}</h2><p>${S.pin ? 'Con đã có mã riêng. Con quên thì xóa mã cũ để con tạo lại, bộ sưu tập không mất.' : 'Con chưa tạo mã. Lần vào đầu tiên trang sẽ cho con tự đặt.'}</p>${S.pin ? `<button class="btn alt" data-pinreset="1" data-k="${pk}">Xóa mã của ${h(nameOf(pk))}</button>` : ''}`; },
};
function reportText(k, from) { const W = report(k, from); return [`${nameOf(k)} tuần ${dm(from)} đến ${dm(addDays(from, 6))}`, `Ghé ${W.active} ngày, chơi ${W.game} phút, nghe ${W.cards.length} chuyện, chơi ${W.dau} trận với cả nhà.`, ...advice(k, W).map(x => '- ' + x)].join('\n'); }
const soLieu = W => `<div class="figs"><p><b>${W.active}</b>ngày ghé chơi</p><p><b>${W.game}</b>phút chơi trò chơi</p><p><b>${W.cards.length}</b>chuyện đã nghe</p><p><b>${W.dau}</b>trận với cả nhà</p></div>`;
// Con chơi trò nào thì đang luyện điều gì
const renHtml = W => { const L = Object.entries(W.choi).filter(([g]) => REN[g]).sort((a, b) => b[1] - a[1]); return `<h2>Con đang học gì mà không hay</h2>${L.length ? `<div class="ren">${L.map(([g, n]) => `<p><b>${GAMES[g].n}</b>, ${n} lần<br>${REN[g]}</p>`).join('')}</div>` : '<p>Chưa chơi trò nào trong thời gian này.</p>'}`; };
// Chỉ hiện khi con tự mở Tủ sách
const tuSach = (W, a, b, old) => W.n ? `<details><summary>Con có tự mở Tủ sách</summary><p>${Object.keys(W.sub).map(s => SUBJ[s]).filter(Boolean).join(', ')}.</p>${W.spots.length ? spotList(pk, a, b, old) : ''}</details>` : '';

// ----- Chỗ con còn vướng (ba mẹ chỉ cần biết, không cần giảng) -----
function spotList(k, from, to, old) {
  const A = spots(k, from, to), all = old ? [] : spots(k, addDays(ymd(), -30), ymd());
  return A.map(s => { const i = all.findIndex(x => x.topic === s.topic && x.idea === s.idea), x = s.last, L = x.st || []; return `<article class="spot ${s.ok ? 'fine' : s.hard ? 'hard' : ''}"><h3>${h(s.idea)}</h3><p>${h(topicName(k, s.topic))}. Đã giảng lại ${s.times} lần.</p><p><b>${s.ok ? 'Con đã tự làm đúng câu tương tự' : s.tried ? `Làm thử đúng ${+x.c} trên ${+x.n} câu, chưa vững` : 'Con xem giảng nhưng chưa làm thử'}</b></p><details><summary>Xem câu con sai và bài trang đã giảng</summary><p>${fmt(x.q)}<br>Con chọn: ${fmt(x.v || 'để trống')}<br>Đáp án: ${fmt(x.a)}</p>${L.length ? `<ol>${L.map(t => `<li>${fmt(t)}</li>`).join('')}</ol>` : ''}</details>${i >= 0 ? `<div class="row">${s.hard ? `<button class="btn" data-copyt="${i + 1}" data-k="${k}">Sao chép tin nhắn hỏi thầy cô</button>` : ''}<button class="btn alt" data-help="${h(s.ids.join())}" data-k="${k}">Con vững rồi, ẩn đi</button></div>` : ''}</article>`; }).join('') || '<p>Chưa có chỗ nào cần giảng lại.</p>';
}
const plain = s => String(s).replace(/\{(\w+)\/(\w+)\}/g, '$1/$2');
const teacherMsg = (k, s) => `Dạ chào thầy cô, con ${nameOf(k)} đang còn vướng phần "${s.idea}" (${topicName(k, s.topic)}). Con đã xem giảng lại ${s.times} lần ở nhà mà chưa vững. Ví dụ câu con làm sai: ${plain(s.last.q)} Con trả lời: ${plain(s.last.v || 'để trống')}. Nhờ thầy cô xem giúp con vướng ở bước nào. Em cảm ơn thầy cô.`;
async function copyText(t, b) { try { await navigator.clipboard.writeText(t); toast('Đã sao chép'); } catch { const a = document.createElement('textarea'); a.value = t; a.rows = 10; a.setAttribute('aria-label', 'Nội dung để sao chép'); b.replaceWith(a); a.select(); toast('Giữ để sao chép phần chữ này'); } }

// ----- Bắt sự kiện -----
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, val = id => document.getElementById(id)?.value || '';
  if (d.xem) return d.xem === 'ra' ? location.reload() : xemThu(d.xem);
  if (laoClick(d, b) || ketClick(d, b) || nhaClick(d, b) || onClick(d, b) || lonClick(d)) return;
  if (d.kid) { parentOk = false; unlocked = null; if (!anyPin()) return toast('Ba hoặc mẹ vào tạo mã trước, rồi con tạo mã của con nha'); kid = d.kid; adult = null; return go('home'); }
  if (d.adult) { parentOk = false; unlocked = null; adult = d.adult; tab = 'now'; C = F5 = null; DU = null; kid = null; return go('parent'); }
  if (d.n) return lockKey(d.n);
  if (d.go) { if (d.go === 'nha') sub = chuaDoc() ? 'chat' : tinChua().length ? 'tin' : 'dau'; C = F5 = DU = U = QZ = null; hush(); if (d.go === 'who') { parentOk = false; unlocked = null; } if (d.go === 'diary') return go('diary', { m: today().mood, t: today().note }); return go(d.go); }
  if (d.muon) return lamGi(d.muon);
  if (d.tq != null) { const p = T.ps[T.i]; T.ans = p.op[+d.tq]; const ok = T.ans === p.a; if (ok) T.c++; T.r.push([p.key, ok ? 1 : 0, p.subj, p.topic]); return render(); }
  if (d.copyt) { const s = spots(d.k, addDays(ymd(), -30), ymd())[+d.copyt - 1]; return copyText(teacherMsg(d.k, s), b); }
  if (d.op != null) return answer(Q.qs[Q.i].op[+d.op]);
  if (d.topic) return startQuiz(null, drawFrom(kid, [d.topic], 6), topicName(kid, d.topic));
  if (d.mood) { arg = { m: +d.mood, t: val('dn') }; return render(); }
  if (d.cham) { emit(kid || adult, 'cham', { g: arg, v: +d.cham }); b.closest('.cham').innerHTML = '<span>Ghi rồi, cảm ơn nha!</span>'; return; }
  if (d.game) return GAMES[d.game].free ? go('game', d.game) : moTro(d.game);
  if (d.rw) { const r = state(kid).set.rewards[+d.rw]; if (state(kid).stars < r.c) return; if (b.dataset.sure) { emit(kid, 'redeem', { rid: uid(), n: r.n, c: +r.c }); toast('Đã báo ba mẹ chuẩn bị quà rồi nha!'); return render(); } b.dataset.sure = 1; b.querySelector('span').textContent = 'Chạm lần nữa để chắc chắn'; return; }
  if (d.tab) { tab = d.tab; DOIO = NGAY = null; C = F5 = DU = U = QZ = null; hush(); render(); return scrollTo(0, 0); }
  if (d.lm) { LMUC[tab] = d.lm; hush(); render(); return scrollTo(0, 0); }
  if (d.dau) { DAU = d.dau; render(); return scrollTo(0, 0); }
  if (d.pk) { pk = d.pk; return render(); }
  if (d.wk) { wk = Math.max(0, wk + +d.wk); return render(); }
  if (view === 'parent' && parentOk) {
    if (d.pinreset) { emit(d.k, 'set', { v: { pin: null, forgot: 0 } }); LS.set('tries', {}); toast(`Đã xóa mã cũ. Lần vào tới ${nameOf(d.k)} sẽ tạo mã mới.`); return render(); }
    if (d.areset) { emit('*', 'fam', { v: { ['pin_' + d.areset]: null } }); toast(`Đã xóa. ${nameOf(d.areset)} vào tạo mã mới ở màn hình đầu.`); return render(); }
    if (d.gift) { emit(d.k, 'gift', { m: d.gift }); return render(); }
    if (d.red) { emit(d.k, 'rok', { rid: d.m, ok: +d.red }); return render(); }
    if (d.help) { d.help.split(',').forEach(id => emit(d.k, 'helpok', { id })); return render(); }
    if (d.tp) { emit(pk, 'set', { v: { topics: { ...state(pk).set.topics, [d.tp]: !isOpen(pk, d.tp) } } }); const y = scrollY; render(); return scrollTo(0, y); }
  }
  switch (d.a) {
    case 'hienma': { const o = document.getElementById('code'), mo = o.type === 'password'; o.type = mo ? 'text' : 'password'; b.textContent = mo ? 'Giấu mã' : 'Hiện mã để coi lại'; b.setAttribute('aria-pressed', mo); return; }
    case 'ra': if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Chạm lần nữa để thoát'; return; } return dangXuat();
    case 'forgot': if (!state(kid).set.forgot) emit(kid, 'set', { v: { forgot: 1 } }); K.msg = 'Đã báo ba mẹ. Nhờ ba hoặc mẹ vào mục Hôm nay, bấm xóa mã cũ rồi con tạo mã mới.'; return render();
    case 'quit': return go(Q.ve || 'more');
    case 'nghi': { const x = TUTRO || {}; TUTRO = null; DU = null; tab = kid ? tab : x.tab || 'nha'; sub = x.sub || 'dau'; DAU = x.DAU || 'mot'; go(kid ? (x.view && x.view !== 'lock' ? x.view : 'play') : 'parent'); return veChoCu(); }
    case 'say': return say(Q.qs[Q.i].sp);
    case 'next': Q.i++; Q.ans = null; Q.t = Date.now(); if (Q.i >= Q.qs.length) return finish(); render(); return scrollTo(0, 0);
    case 'teach': return startTeach();
    case 'tmore': T.step++; render(); return document.querySelector('.steps li:last-child')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    case 'tsay': return sayVN([T.L.t, ...T.L.s.slice(0, T.step), ...(T.step >= T.L.s.length && T.L.eg ? ['Ví dụ. ' + T.L.eg] : [])].join('. '));
    case 'ten': return say(T.i >= 0 ? T.ps[T.i].sp : T.L.sp);
    case 'ttry': T.i = 0; render(); return scrollTo(0, 0);
    case 'tnext': T.i++; T.ans = null; if (T.i >= T.ps.length) endTeach(); render(); return scrollTo(0, 0);
    case 'tagain': T.i = -1; T.ans = null; T.step = T.L.s.length; render(); return scrollTo(0, 0);
    case 'tback': return go('quiz');
    case 'diaried': if (arg?.m == null) return toast('Chọn một khuôn mặt trước nha'); { const truoc = state(kid).stage; emit(kid, 'session', { st: 'diary', r: [], mood: arg.m, note: val('dn'), sec: 0 }); awardNew(kid); khoeMoi(truoc); toast('Đã lưu, cảm ơn con đã kể'); return go('home'); }
    case 'copy': return copyText(reportText(pk, addDays(monday(ymd()), -7 * wk)), b);
  }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target.dataset.f, val = id => (document.getElementById(id)?.value || '').trim();
  if (laoSubmit(f, e.target, val) || ketSubmit(f, e.target, val) || nhaSubmit(f, e.target, val) || lonSubmit(f, e.target, val)) return;
  if (f === 'type') { const v = val('typed'); if (v) answer(v); return; }
  if (f === 'pin') { const w = waitLeft(adult); if (w > 0) return toast(`Nhập sai nhiều lần. Chờ ${w} giây nữa.`); const ok = hash(adult + val('p2')) === family()['pin_' + adult]; tried(adult, ok); if (ok) { parentOk = true; nhoVao(adult); vao(); } else toast('Mã chưa đúng'); return; }
  if (f === 'newpin') {
    if (!parentOk && family()['pin_' + adult]) return render();
    const p = val('p1'); if (p !== val('p3')) return toast('Hai lần nhập chưa giống nhau');
    if (easy(p)) return toast('Mã này dễ đoán quá, chọn mã khác');
    if (['k', 'p'].some(k => state(k).set.pin === hash(k + p)) || ['b', 'm', 'o', 'n'].some(w => w !== adult && family()['pin_' + w] === hash(w + p))) return toast('Mã này trùng mã của người khác trong nhà, chọn mã khác');
    emit('*', 'fam', { v: { ['pin_' + adult]: hash(adult + p) } }); parentOk = true; nhoVao(adult); toast(`Đã lưu mã của ${nameOf(adult)}`); return render();
  }
  if (f === 'net') { const a = val('api'); if (document.getElementById('api')) { if (a && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(a)) return toast('Địa chỉ phải có dạng https://script.google.com/macros/s/.../exec'); LS.set('api', a); } const old = NET().code; if (!val('code')) return toast('Nhập mã gia đình trước đã'); toast('Đang kết nối...');
    // Cùng một mã có dấu, mỗi loại máy gõ ra một kiểu chữ khác nhau, nên thử lần lượt
    const go1 = val('code'), hien = document.getElementById('code').type === 'text', nut = e.target.querySelector('.btn'); nut.disabled = true;
    return void (async () => {
      const cho = t => new Promise(r => setTimeout(r, t)); let co = go1; TRON = '';
      for (const m of new Set([go1, go1.normalize('NFC'), go1.normalize('NFD')])) { while (syncing) await cho(100); LS.set('code', co = m); syncErr = ''; let xong = false; sync().then(() => xong = true); while (!xong && TRON !== m) await cho(100); if (TRON === m || !/Sai mã/.test(syncErr)) break; }
      // Máy chủ đã nhận mã mà đang bận hoặc mạng chập chờn: tải tiếp, không bắt gõ lại
      for (let i = 0; i < 4 && MADUNG === co && TRON !== co; i++) { toast('Mã đúng rồi, đang tải dữ liệu nhà mình...'); await cho(1500); while (syncing) await cho(100); syncErr = ''; await sync(); }
      if (TRON === co) syncErr = '';
      const loi = /Sai mã/.test(syncErr) ? 'Mã gia đình chưa đúng. Mã phân biệt chữ hoa, chữ thường. Bấm Hiện mã để coi lại.' : /fetch|network|load failed|Mất mạng/i.test(syncErr) ? 'Máy không ra được mạng, hoặc trang đang mở trong Zalo, Messenger. Mở bằng Chrome hoặc Safari rồi thử lại.' : syncErr && MADUNG === co ? 'Mã đúng rồi, mà mạng đang chậm. Chờ chút rồi bấm Kết nối lại.' : syncErr;
      if (syncErr && MADUNG !== co) LS.set('code', old); if (loi) syncErr = loi; toast(loi || 'Đã kết nối'); if (view === 'join' && !loi) return go('who'); render(); const o = document.getElementById('code'); if (loi && o) { o.value = go1; if (hien) document.querySelector('[data-a=hienma]')?.click(); }
    })(); }
  if (view !== 'parent' || !parentOk) return;
  if (f === 'aname') { const v = {}; for (const w of ['k', 'p', 'b', 'm', 'o', 'n']) { const x = val('an-' + w); if (x && x !== nameOf(w)) v['name_' + w] = x; } if (Object.keys(v).length) emit('*', 'fam', { v }); toast('Đã lưu tên'); return render(); }
  if (f === 'set') {
    const rewards = val('s6').split('\n').map(l => l.match(/^(.+?)\s*=\s*(\d+)\s*$/)).filter(Boolean).map(m => ({ n: m[1].slice(0, 80), c: Math.max(1, +m[2]) }));
    emit(pk, 'set', { v: { choiMin: +val('s2'), sleep: val('s3') || '21:45', lock: val('s4') === '1', note: val('s5'), rewards } });
    if (val('s0')) emit('*', 'fam', { v: { ['name_' + pk]: val('s0') } });
    toast('Đã lưu'); render();
  }
});
addEventListener('kkpp-data', () => { if (view === 'lock') return render(); if (kid) awardNew(kid); const a = document.activeElement; if (['home', 'win', 'who', 'play', 'more', 'on'].includes(view) || (view === 'anh' && !AH && !KD) || (view === 'parent' && parentOk && tab === 'now' && !/INPUT|TEXTAREA/.test(a?.tagName))) render(); });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && document.querySelector('link[rel=manifest]') && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});

