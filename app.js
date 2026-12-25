const $app = document.getElementById('app'), $toast = document.getElementById('toast');
// Đăng nhập một lần: máy nhớ vai trò kèm dấu của mã lúc đó. Mã bị đổi hay bị xóa thì phải đăng nhập lại.
const maCua = w => w === 'k' || w === 'p' ? state(w).set.pin : family()['pin_' + w];
const PHIEN = (x => x && x.p && maCua(x.w) === x.p ? x.w : null)(LS.get('vao', null)), PLON = PHIEN === 'b' || PHIEN === 'm';
let kid = PHIEN && !PLON ? PHIEN : null, adult = PLON ? PHIEN : null, view = PLON ? 'parent' : PHIEN ? 'home' : 'who', arg = null, clean = null, parentOk = PLON, unlocked = kid, Q = null, tt = 0;
function toast(m) { $toast.textContent = m; $toast.className = 'on'; clearTimeout(tt); tt = setTimeout(() => $toast.className = '', 3800); }
const other = k => k === 'k' ? 'p' : 'k';
const dayVN = s => ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][dateOf(s).getDay()];
const dm = s => `${+s.slice(8)}/${+s.slice(5, 7)}`;
const isDate = s => /^\d{4}-\d\d-\d\d$/.test(s || '');
const today = () => state(kid).days[ymd()] || { st: {}, sec: 0, c: 0, n: 0, hab: {}, game: 0, stars: 0, sub: {}, top: {}, mood: null };
const ROT = ['khtn', 'khtn', 'van', 'sudia', 'khtn', 'van', 'sudia'];
const stations = () => [['on', 'Ôn lại'], ['toan', 'Toán'], ['anh', 'Tiếng Anh'], ['xoay', { khtn: 'Khoa học', van: 'Ngữ văn', sudia: 'Sử Địa' }[ROT[new Date().getDay()]]], ['logic', 'Đố tư duy'], ['skill', 'Kỹ năng'], ['move', 'Vận động'], ['habit', 'Thói quen'], ['diary', 'Nhật ký']];

// ----- Chọn chủ đề và câu hỏi -----
const ord = md => { const [m, d] = md.split('-').map(Number); return ((m + 3) % 12) * 31 + d; };
function isOpen(k, id) { const t = TOPICS[k].find(x => x[0] === id); if (!t) return true; const s = state(k).set.topics[id]; return s != null ? s : !t[3] || ord(ymd().slice(5)) >= ord(t[3]); }
const openTopics = (k, sub) => TOPICS[k].filter(t => t[1] === sub && isOpen(k, t[0])).map(t => t[0]);
const voiceOK = 'speechSynthesis' in window;
function say(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.85; speechSynthesis.speak(u); } catch {} }
function makeQ(k, key) {
  const [type, topic, i] = key.split(':');
  const subj = topic === 'logic' ? 'logic' : (TOPICS[k].find(t => t[0] === topic) || [])[1];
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
  const w = topics.map((t, i) => { const [c, m] = S.topics[t] || [0, 0]; const ex = S.set.exams.some(e => e.t === t && e.d >= ymd()); return [t, 1 + (m ? (1 - c / m) * 3 : 1) + (i >= topics.length - 2 ? 1 : 0) + (ex ? 4 : 0)]; });
  const two = []; while (two.length < Math.min(2, topics.length)) { let r = Math.random() * w.reduce((a, x) => a + (two.includes(x[0]) ? 0 : x[1]), 0); for (const [t, x] of w) { if (two.includes(t)) continue; r -= x; if (r <= 0) { two.push(t); break; } } }
  const out = [], used = {};
  for (let i = 0; out.length < n && i < n * 6; i++) {
    const t = two[i % two.length], ks = keysOf(k, t).map(x => [x, (used[x] || 0) * 1e15 + (S.seen[x] || 0) * (x[0] === 'g' ? 0 : 1) + Math.random()]).sort((a, b) => a[1] - b[1]);
    const v = ks.find(x => x[0][0] === (i % 5 < 3 ? 'v' : 'b')) || ks[0], q = makeQ(k, v[0]); used[v[0]] = (used[v[0]] || 0) + 1;
    if (q && !out.some(o => o.q === q.q && o.a === q.a)) out.push(q);
  }
  return out;
}
const count = k => { const g = state(k).set.goal; return k === 'k' ? (g <= 30 ? 7 : g <= 45 ? 10 : 13) : (g <= 30 ? 5 : g <= 45 ? 6 : 8); };
function build(st) {
  const n = count(kid), S = state(kid), subj = st === 'xoay' ? ROT[new Date().getDay()] : st;
  if (st === 'on') {
    const due = Object.entries(S.box).filter(([, b]) => b.due <= ymd()).sort((a, b) => a[1].due < b[1].due ? -1 : 1).slice(0, n).map(([k]) => makeQ(kid, k)).filter(Boolean);
    const rest = shuffle(['toan', 'anh', 'khtn', 'van', 'sudia'].flatMap(s => drawFrom(kid, openTopics(kid, s), 2)));
    return [...due, ...rest].slice(0, n);
  }
  if (st === 'logic') { const o = []; const b = keysOf(kid, 'logic').filter(x => x[0] === 'b').sort((a, c) => (S.seen[a] || 0) - (S.seen[c] || 0)); o.push(makeQ(kid, b[0]), makeQ(kid, b[1]), makeQ(kid, 'g:logic')); if (kid === 'k') o.push(makeQ(kid, 'g:logic')); return o; }
  return drawFrom(kid, openTopics(kid, subj), n);
}

// ----- Điều hướng -----
function go(v, a = null) { clean?.(); clean = null; view = v; arg = a; render(); scrollTo(0, 0); }
const nhoVao = w => LS.set('vao', { w, p: maCua(w) });
const conPhien = () => { const w = parentOk ? adult : unlocked; return !w || LS.get('vao', null)?.p === maCua(w); };
function dangXuat() { LS.set('vao', null); parentOk = false; adult = kid = unlocked = null; C = F5 = DU = U = QZ = null; Q = T = null; hush(); go('who'); }
const nutRa = '<button class="x ra" data-a="ra">Đăng xuất</button>';
const V = {};
// Máy mới phải nối với gia đình trước, để dùng chung mã và kết quả đã có
const mustJoin = () => !!KKPP.api && !NET().code;
function render() {
  if (!conPhien()) { toast('Mã đã được đổi, đăng nhập lại nha'); return dangXuat(); }
  if (mustJoin()) view = 'join';
  if (!kid && !['who', 'pin', 'parent', 'join'].includes(view)) view = 'who';
  if (!['who', 'pin', 'parent', 'join', 'lock'].includes(view) && unlocked !== kid) { view = 'lock'; K = newLock(); }
  document.body.dataset.kid = ['who', 'pin', 'parent', 'join'].includes(view) ? 'x' : kid;
  if (kid && asleep() && ['home', 'more', 'quiz', 'card', 'world', 'fam', 'play', 'game', 'skill', 'move', 'break', 'nha'].includes(view)) return void ($app.innerHTML = V.night());
  $app.innerHTML = V[view]();
  after[view]?.();
}
const after = {};
// ----- Mã riêng của ba và mẹ -----
const anyPin = () => { const F = family(); return !!(F.pin_b || F.pin_m); };
const adultCode = p => { const F = family(); return ['b', 'm'].some(x => F['pin_' + x] && F['pin_' + x] === hash(x + p)); };
// Tên thật chỉ nằm trong bộ đồng bộ của gia đình, không ghi vào mã nguồn công khai
const chuaTen = () => ['k', 'p'].some(k => nameOf(k) === KKPP.names[k]);
const tenForm = () => `<p>Tên này hiện ở màn hình chọn người và mọi nơi trong trang, trên tất cả các máy.</p><form data-f="aname" class="form"><div class="f2">${[['k', 'Con lớp 7'], ['p', 'Con lớp 6'], ['b', 'Ba'], ['m', 'Mẹ']].map(([w, l]) => `<p><label for="an-${w}">${l}</label><input id="an-${w}" maxlength="20" autocomplete="off" value="${nameOf(w) === KKPP.names[w] ? '' : h(nameOf(w))}"></p>`).join('')}</div><button class="btn">Lưu tên</button></form>`;
const adultSet = () => { const O = adult === 'b' ? 'm' : 'b', o = h(nameOf(O)); return `<h2>Tên của cả nhà</h2>${tenForm()}${family()['pin_' + O] ? `<h2>${o} quên mã</h2><p>Xóa mã cũ, rồi ${o} tạo mã mới. Kết quả không mất.</p><button class="btn alt" data-areset="${O}">Xóa mã của ${o}</button>` : ''}`; };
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
function asleep() { const s = state(kid).set; if (!s.lock || !/^\d\d:\d\d$/.test(s.sleep)) return false; const n = new Date(), t = `${pad(n.getHours())}:${pad(n.getMinutes())}`; return t >= s.sleep || t < '05:00'; }
const NAV = [['home', 'Hôm nay', 'M4 4h5v5H4zM11 4h5v5h-5zM4 11h5v5H4zM11 11h5v5h-5z'], ['more', 'Học thêm', 'M3 4c3-1 5-1 7 1 2-2 4-2 7-1v11c-3-1-5-1-7 1-2-2-4-2-7-1z'], ['quest', 'Thử thách', 'M3 6h3l2-2h4l2 2h3v10H3zM10 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'], ['nha', 'Cả nhà', 'M3 4h14v9H9l-4 4v-4H3z'], ['play', 'Chơi', 'M5 6h10a4 4 0 0 1 3 8l-3-2H5l-3 2a4 4 0 0 1 3-8z'], ['win', 'Thành tích', 'M6 3h8v5a4 4 0 0 1-8 0zM9 12h2v3h3v2H6v-2h3zM3 4h3v4H4zM14 4h3l-1 4h-2z']];
const shell = (body, on) => { const S = state(kid); return `<header class="top"><p class="me">${kid === 'k' ? robot(12, 'ava') : squishy(4, 'vui', 'ava')}<span><b>${h(nameOf(kid))}</b><small>${kid === 'k' ? 'Lớp 7' : 'Lớp 6'}</small></span></p><div class="phai"><p class="purse">${star}<b>${S.stars}</b><span>sao</span></p>${nutRa}</div></header><main>${body}</main><nav>${NAV.map(([v, n, p]) => `<button data-go="${v}" ${v === on ? 'aria-current="page"' : ''}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${p}"/></svg>${n}${v === 'nha' ? `<span class="bdg">${huyHieu()}</span>` : ''}</button>`).join('')}</nav>`; };

V.who = () => `<div class="who"><h1>Ai đang dùng máy này?</h1><button class="pk" data-kid="k"><span>${robot(state('k').stage)}</span><b>${h(nameOf('k'))}</b><small>Lớp 7. ${state('k').stage} trên 12 bộ phận robot</small></button><button class="pp" data-kid="p"><span class="trio">${[0, 2, 4].map(i => squishy(i)).join('')}</span><b>${h(nameOf('p'))}</b><small>Lớp 6. ${state('p').stage} trên 12 bạn squishy</small></button><div class="pa">${['b', 'm'].map(x => `<button data-adult="${x}"><b>${h(nameOf(x))}</b><small>Theo dõi con, trò chuyện, học cùng</small></button>`).join('')}</div></div>`;
V.night = () => `<div class="night">${kid === 'k' ? robot(state(kid).stage) : squishy(0, 'ngu')}<h1>Tới giờ nghỉ rồi, ${h(nameOf(kid))}</h1><p>Góc học mở lại lúc 5 giờ sáng. Ngủ đủ giúp não cất những điều con học hôm nay.</p><button class="btn" data-a="ra">Đăng xuất</button></div>`;

V.home = () => {
  const S = state(kid), D = today(), done = Object.keys(D.st).length, min = Math.round(D.sec / 60), g = S.set.goal, st = stations();
  const nextI = st.findIndex(([id]) => !D.st[id]), miss = Object.values(S.missions).filter(m => ['new', 'redo'].includes(m.status)).length;
  const ex = S.set.exams.filter(e => isDate(e.d) && e.d >= ymd()).sort((a, b) => a.d < b.d ? -1 : 1).slice(0, 2);
  const cells = st.map(([id, n], i) => `<button data-st="${id}" class="${D.st[id] ? 'done' : ''} ${i === nextI ? 'next' : ''}" style="--c:${CUBE[[3, 5, 2, 4, 1, 2, 4, 3, 5][i]]}" aria-label="${n}${D.st[id] ? ', đã xong' : ''}">${kid === 'p' ? squishy(i, D.st[id] ? 'vui' : 'ngu') : ''}<b>${n}</b>${D.st[id] ? '<i>xong</i>' : ''}</button>`).join('');
  return shell(`<section class="hero"><div class="say"><h1>${done === 9 ? 'Trọn vẹn 9 ô!' : done ? `Còn ${9 - done} ô nữa` : kid === 'k' ? 'Giải mặt rubik hôm nay' : 'Đánh thức các bạn squishy'}</h1><p>${done === 9 ? min < g ? 'Con vừa nhận thêm 10 sao. Còn sức thì qua Học thêm, không thì nghỉ ngơi nhé.' : 'Con vừa nhận thêm 10 sao. Giờ nghỉ ngơi hoặc chơi nhé.' : kid === 'k' ? 'Xong ô nào, ô đó lên màu.' : 'Mỗi ô chỉ vài phút. Xong là một bạn thức dậy.'}</p>${nextI >= 0 ? `<button class="btn" data-st="${st[nextI][0]}">${done ? 'Làm tiếp' : 'Bắt đầu'}: ${st[nextI][1]}</button>` : `<button class="btn" data-go="play">Vào phòng chơi</button>`}<div class="bar"><i style="width:${Math.min(100, min / g * 100)}%"></i></div><p class="mini">${min} trên ${g} phút hôm nay. Chuỗi ${S.streak} ngày.</p></div><div class="face9">${cells}</div></section>
  ${S.set.note ? `<section class="note"><b>Ba mẹ nhắn</b><p>${h(S.set.note)}</p></section>` : ''}
  ${homeWorld()}${nhaTiles()}
  <section class="duo"><button class="tile" data-go="quest"><b>${miss ? `${miss} thử thách đang chờ` : 'Chọn một thử thách'}</b><span>Làm ngoài đời, chụp ảnh, nhận 15 đến 25 sao</span></button><button class="tile" data-go="win"><b>${S.next ? `Còn ${S.next - S.earned} sao` : 'Bộ sưu tập đã đủ'}</b><span>${S.next ? (kid === 'k' ? `để ráp ${ROBOT_PARTS[S.stage].toLowerCase()} cho robot` : `để gặp bạn squishy ${SQ[S.stage][0]}`) : 'Con làm được rồi!'}</span></button>${ex.map(e => { const n = Math.round((dateOf(e.d) - dateOf(ymd())) / 864e5); return `<button class="tile warn" data-topic="${h(e.t)}"><b>${n ? `Còn ${n} ngày` : 'Hôm nay'}: kiểm tra ${h(SUBJ[(TOPICS[kid].find(t => t[0] === e.t) || [])[1]] || '')}</b><span>${h(topicName(kid, e.t))}. Chạm để ôn</span></button>`; }).join('')}</section>`, 'home');
};

// ----- Làm bài -----
function startQuiz(st, qs, title) { if (!qs.length) return toast('Chưa có câu hỏi cho phần này. Nhờ ba mẹ mở chủ đề trong mục Cài đặt.'); Q = { st, title, qs: qs.map(q => ({ ...q, op: q.type ? null : shuffle([q.a, ...q.w]) })), i: 0, r: [], sec: 0, t: Date.now(), ans: null, rush: 0, total: qs.length }; go('quiz'); }
V.quiz = () => {
  const q = Q.qs[Q.i], A = Q.ans;
  return `<div class="quiz"><header><button class="x" data-a="quit">Thoát</button><div class="bar"><i style="width:${Q.i / Q.qs.length * 100}%"></i></div><span>${Math.min(Q.i + 1, Q.qs.length)}/${Q.qs.length}</span></header><p class="sub">${h(topicName(kid, q.topic))}${q.again ? '. Thử lại câu lúc nãy' : ''}</p><h1>${fmt(q.q)}</h1>${q.sp && voiceOK ? `<button class="btn alt" data-a="say">Nghe phát âm</button>` : ''}
  ${q.type ? `<form data-f="type"><p class="muted">Gợi ý: ${h(q.hint)}</p><input id="typed" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Từ tiếng Anh" ${A ? `disabled value="${h(A.v)}"` : ''}>${A ? '' : '<button class="btn">Trả lời</button>'}</form>` : `<div class="ops">${q.op.map((o, i) => `<button data-op="${i}" ${A ? 'disabled' : ''} class="${A ? (o === q.a ? 'yes' : o === A.v ? 'no' : '') : ''}">${fmt(o)}</button>`).join('')}</div>`}
  ${A ? `<div class="fb ${A.ok ? 'ok' : ''}" role="status"><b>${A.ok ? pick(['Đúng rồi!', 'Chính xác!', 'Con làm tốt lắm!']) : `Chưa đúng. Đáp án là ${fmt(q.a)}`}</b><p>${fmt(q.ex)}</p><div class="row"><button class="btn" data-a="next">Tiếp tục</button>${A.ok ? '' : `<button class="btn alt" data-a="teach">${A.asked ? 'Xem lại bài giảng' : 'Giảng lại cho con'}</button>`}</div></div>` : ''}</div>`;
};
after.quiz = () => { const q = Q.qs[Q.i]; if (q.auto && !Q.ans) say(q.sp); if (Q.ans) document.querySelector('[data-a=next]')?.focus({ preventScroll: true }), document.querySelector('.fb')?.scrollIntoView({ block: 'nearest' }); };
// ----- Giảng lại -----
let T = null;
function sayVN(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/\{(\w+)\/(\w+)\}/g, '$1 phần $2').replace(/\^/g, ' mũ ').replace(/−/g, ' âm ').replace(/×/g, ' nhân ').replace(/°/g, ' độ')); u.lang = 'vi-VN'; u.rate = 0.95; speechSynthesis.speak(u); } catch {} }
// Tìm câu tương tự: cùng một ý kiến thức, ưu tiên câu khác câu vừa sai
function similar(q, L, n = 2) {
  const out = [], add = x => { if (x && !x.type && out.length < n && !out.some(o => o.q === x.q)) out.push(x); };
  if (L.vocab) { for (let i = 0; i < 40 && out.length < n; i++) add(makeQ(kid, q.key)); return out; }
  const ks = shuffle(keysOf(kid, q.topic).filter(k => k[0] !== 'v')), same = x => x && lessonOf(x).t === L.t && x.q !== q.q;
  for (const k of ks) if (k[0] === 'b') { const x = makeQ(kid, k); if (same(x)) add(x); }
  if (GEN[q.topic]) for (let i = 0; i < 150 && out.length < n; i++) { const x = makeQ(kid, 'g:' + q.topic); if (same(x)) add(x); }
  add({ ...q, again: 0 });
  return out;
}
function startTeach() {
  const q = Q.qs[Q.i], L = lessonOf(q), e = emit(kid, 'help', { topic: q.topic, idea: L.t, q: q.q, a: q.a, v: Q.ans.v, st: [q.ex, ...L.s, ...(L.eg ? ['Ví dụ: ' + L.eg] : [])] });
  Q.ans.asked = 1; T = { q, L, id: e.id, step: 1, i: -1, c: 0, r: [], ans: null, t0: Date.now(), ps: similar(q, L).map(p => ({ ...p, op: shuffle([p.a, ...p.w]) })) };
  go('teach');
}
function endTeach() { emit(kid, 'helpres', { id: T.id, c: T.c, n: T.ps.length }); emit(kid, 'session', { st: null, sec: Math.min(420, Math.round((Date.now() - T.t0) / 1000)), r: T.r }); T.end = true; }
V.teach = () => {
  const { L, q, ps } = T, all = T.step >= L.s.length, buddy = kid === 'k' ? robot(12, 'tutor') : squishy(4, 'vui', 'tutor');
  if (T.end) return `<div class="end">${kid === 'k' ? robot(state(kid).stage) : squishy(4)}<h1>${T.c === ps.length ? 'Con hiểu rồi đó!' : 'Mình đang tiến bộ'}</h1><p>${T.c === ps.length ? `Làm đúng cả ${ps.length} câu thử. ` : `Đúng ${T.c} trên ${ps.length} câu thử. Phần này khó, chưa vững là chuyện bình thường. `}Câu này sẽ quay lại sau vài ngày để con nhớ lâu.</p><div class="row"><button class="btn" data-a="tback">Làm bài tiếp</button></div></div>`;
  if (T.i >= 0) { const p = ps[T.i], A = T.ans; return `<div class="quiz"><p class="sub">Thử câu tương tự ${T.i + 1} trên ${ps.length}</p><h1>${fmt(p.q)}</h1>${p.sp && voiceOK ? '<button class="btn alt" data-a="ten">Nghe phát âm</button>' : ''}<div class="ops">${p.op.map((o, i) => `<button data-tq="${i}" ${A != null ? 'disabled' : ''} class="${A != null ? (o === p.a ? 'yes' : o === A ? 'no' : '') : ''}">${fmt(o)}</button>`).join('')}</div>${A != null ? `<div class="fb ${A === p.a ? 'ok' : ''}" role="status"><b>${A === p.a ? 'Đúng rồi!' : `Chưa đúng. Đáp án là ${fmt(p.a)}`}</b><p>${fmt(p.ex)}</p><button class="btn" data-a="tnext">Tiếp tục</button></div>` : '<button class="x" data-a="tagain">Xem lại bài giảng</button>'}</div>`; }
  return `<div class="lesson"><button class="x" data-a="tback">Quay lại bài đang làm</button><div class="tut">${buddy}<div><p class="sub">Mình cùng xem lại nhé</p><h1>${fmt(L.t)}</h1></div></div>${voiceOK ? `<button class="btn alt" data-a="${L.vocab ? 'ten' : 'tsay'}">${L.vocab ? 'Nghe từ này' : 'Đọc cho con nghe'}</button>` : ''}<ol class="steps">${L.s.slice(0, T.step).map(s => `<li>${fmt(s)}</li>`).join('')}</ol>${all ? `${L.eg ? `<div class="eg"><b>${L.vocab ? 'Mẹo nhớ' : 'Ví dụ dễ hiểu'}</b><p>${fmt(L.eg)}</p></div>` : ''}<div class="eg mine"><b>Quay lại câu của con</b><p>${fmt(q.q)}</p><p>${fmt(q.ex)} Đáp án: ${fmt(q.a)}</p></div><button class="btn" data-a="ttry">Con thử câu tương tự</button>` : `<button class="btn" data-a="tmore">Con hiểu, rồi sao nữa?</button>`}</div>`;
};
const norm = s => s.trim().toLowerCase().replace(/[\s-]+/g, ' ');
function answer(v) {
  const q = Q.qs[Q.i], s = (Date.now() - Q.t) / 1000, ok = q.type ? norm(v) === norm(q.a) : v === q.a;
  Q.sec += Math.min(s, 90); Q.ans = { v, ok };
  if (!q.again) { Q.r.push([q.key, ok ? 1 : 0, q.subj, q.topic]); if (!ok) Q.qs.push({ ...q, again: 1, auto: 0, op: q.op && shuffle(q.op) }); }
  Q.rush = !ok && s < 2.5 ? Q.rush + 1 : 0;
  if (Q.rush >= 2) { toast('Chậm lại một nhịp nha. Hít thở, đọc hết câu hỏi rồi hãy chọn.'); Q.rush = 0; }
  render();
}
function finish() {
  const before = state(kid).stage; const c = Q.r.filter(x => x[1]).length, had = state(kid).earned;
  emit(kid, 'session', { st: Q.st, sec: Math.round(Q.sec), r: Q.r });
  done({ title: Q.title, c, n: Q.total, had, before, wrong: Q.qs.filter(q => q.again) });
}
function done(x) {
  const m = awardNew(kid), S = state(kid);
  if (S.stage > x.before) emit(kid, 'feat', { n: kid === 'k' ? `ráp thêm ${ROBOT_PARTS[S.stage - 1].toLowerCase()} cho robot` : `có bạn squishy mới: ${SQ[S.stage - 1][0]}` });
  if (Object.keys(today().st).length === 9 && !EV.some(e => e.kid === kid && e.t === 'feat' && e.d.k === 'du9' && e.d.date === ymd())) emit(kid, 'feat', { k: 'du9', n: 'học trọn vẹn 9 ô hôm nay' });
  go('end', { ...x, gain: S.earned - x.had, m, up: S.stage > x.before ? S.stage : 0 }); }
V.end = () => {
  const x = arg, D = today(), st = stations(), nx = st.find(([id]) => !D.st[id]);
  return `<div class="end">${x.up ? (kid === 'k' ? robot(x.up) : squishy(x.up - 1)) : kid === 'k' ? robot(state(kid).stage) : squishy(R(0, state(kid).stage - 1))}<h1>${x.up ? (kid === 'k' ? `Robot có thêm ${ROBOT_PARTS[x.up - 1].toLowerCase()}!` : `Bạn mới: squishy ${SQ[x.up - 1][0]}!`) : 'Xong một ô!'}</h1><p class="gain">${star} thêm ${x.gain} sao</p>${x.n ? `<p>Đúng ngay lần đầu ${x.c} trên ${x.n} câu.${x.c < x.n ? ' Câu chưa đúng sẽ quay lại vào ngày mai để con nhớ lâu.' : ''}</p>` : ''}${x.m.map((m, i) => `<div class="newm">${medal(true, i)}<p><b>Huy chương ${m.n}</b><br>${m.gift ? 'Mốc này có quà thật. Khoe ba mẹ đi con!' : 'Đã cất vào tủ huy chương.'}</p></div>`).join('')}
  <div class="row">${nx ? (kid === 'p' && x.n ? `<button class="btn" data-go="break">Nghỉ một phút rồi tiếp</button>` : `<button class="btn" data-st="${nx[0]}">Tiếp: ${nx[1]}</button>`) : ''}<button class="btn alt" data-go="home">Về trang hôm nay</button></div></div>`;
};
function countdown(sec, cb) { let t = sec; const b = document.getElementById('cd'); const iv = setInterval(() => { t--; if (b) b.textContent = t; if (t <= 0) { clearInterval(iv); cb(); } }, 1000); clean = () => clearInterval(iv); }
V.break = () => { const nx = stations().find(([id]) => !today().st[id]) || ['home', 'Về trang hôm nay']; return `<div class="end">${squishy(R(0, 11))}<h1>Nghỉ một phút</h1><p>${pick(MOVES)}</p><p class="cd" id="cd">60</p><button class="btn" ${nx[0] === 'home' ? 'data-go="home"' : `data-st="${nx[0]}"`}>Con sẵn sàng rồi</button></div>`; };
after.break = () => countdown(60, () => toast('Hết giờ nghỉ, mình làm tiếp nha'));
V.move = () => `<div class="end">${kid === 'k' ? robot(state(kid).stage) : squishy(R(0, 11))}<h1>Vận động 2 phút</h1><ul class="moves">${arg.map(m => `<li>${m}</li>`).join('')}</ul><p class="cd" id="cd">120</p><button class="btn" id="mvok" disabled data-a="moved">Con làm xong</button><button class="btn alt" data-go="home">Để lát nữa</button></div>`;
after.move = () => { const t = setTimeout(() => { const b = document.getElementById('mvok'); if (b) b.disabled = false; }, 60000); countdown(120, () => {}); const c = clean; clean = () => { c(); clearTimeout(t); }; };
V.skill = () => { const s = SKILL[arg.i]; return `<div class="lesson"><button class="x" data-go="home">Thoát</button><p class="sub">Kỹ năng sống ${arg.i + 1} trên ${SKILL.length}</p><h1>${h(s.t)}</h1><ol>${s.b.map(x => `<li>${h(x)}</li>`).join('')}</ol><h2>${h(s.q)}</h2><div class="ops">${arg.op.map(o => `<button data-sk="${h(o)}" class="${arg.v ? (o === s.a ? 'yes' : o === arg.v ? 'no' : '') : ''}" ${arg.v === s.a ? 'disabled' : ''}>${h(o)}</button>`).join('')}</div>${arg.v === s.a ? `<div class="fb ok"><b>Đúng rồi! Thử ngay hôm nay</b><p>${h(s.go)}</p><button class="btn" data-a="skilled">Con hiểu rồi</button></div>` : arg.v ? '<p>Chưa đúng, con đọc lại các ý ở trên rồi chọn lại nhé.</p>' : ''}</div>`; };
V.habit = () => { const D = today(); return `<div class="lesson"><button class="x" data-go="home">Thoát</button><h1>Thói quen hôm nay</h1><p>Đánh dấu thật lòng nha. Chưa làm được thì mai làm, không bị trừ sao.</p><div class="habs">${HABITS[kid].map(([k, n]) => `<button data-hab="${k}" aria-pressed="${!!D.hab[k]}">${n}</button>`).join('')}</div><button class="btn" data-a="habdone">${D.st.habit ? 'Quay lại' : 'Xong phần thói quen'}</button></div>`; };
V.diary = () => `<div class="lesson"><button class="x" data-go="home">Thoát</button><h1>Hôm nay con thấy thế nào?</h1><p>Ba mẹ sẽ đọc được phần này để hiểu và giúp con.</p><div class="moods">${FACE.map((n, i) => `<button data-mood="${i}" aria-pressed="${arg?.m === i}">${face(i)}<span>${n}</span></button>`).join('')}</div><label for="dn">Một điều con học được, hoặc một điều con muốn kể</label><textarea id="dn" rows="4" maxlength="500">${h(arg?.t || '')}</textarea><button class="btn" data-a="diaried">Lưu nhật ký</button></div>`;

function openStation(id) {
  if (id === 'skill') { const S = state(kid); let i = SKILL.findIndex((_, i) => !S.skills[i]); if (i < 0) i = R(0, SKILL.length - 1); return go('skill', { i, op: shuffle([SKILL[i].a, ...SKILL[i].w]) }); }
  if (id === 'move') return go('move', shuffle(MOVES).slice(0, 3));
  if (id === 'habit') return go('habit');
  if (id === 'diary') return go('diary', { m: today().mood, t: today().note });
  startQuiz(id, build(id), stations().find(s => s[0] === id)[1]);
}
const simple = (st, d = {}) => { const S = state(kid), x = { had: S.earned, before: S.stage, n: 0 }; emit(kid, 'session', { st, r: [], ...d }); done(x); };

V.more = () => { const S = state(kid), ex = Object.values(S.box).filter(b => b.due <= ymd()).length; return shell(`<h1>Học thêm chủ đề con chọn</h1><p>Mỗi 2 câu đúng được 1 sao. Đang có ${ex} câu tới hạn ôn lại.</p>${Object.keys(SUBJ).filter(s => s !== 'logic').map(s => `<section class="sub"><h2>${SUBJ[s]}</h2><div class="tops">${TOPICS[kid].filter(t => t[1] === s && isOpen(kid, t[0])).map(t => { const [c, n] = S.topics[t[0]] || [0, 0], p = n ? Math.round(c / n * 100) : 0; return `<button data-topic="${t[0]}"><b>${h(t[2])}</b><span>${n >= 5 ? `Đúng ${p}%` : 'Chưa luyện nhiều'}</span><i style="width:${n >= 5 ? p : 0}%"></i></button>`; }).join('')}</div></section>`).join('')}`, 'more'); };

V.quest = () => {
  const S = state(kid), M = Object.values(S.missions).reverse(), act = M.filter(m => m.status !== 'ok'), ok = M.filter(m => m.status === 'ok'), names = new Set(act.map(m => m.title));
  const card = m => `<article class="mis ${m.status}"><h3>${h(m.title)}</h3><p>${h(m.desc)}</p><p class="muted">${+m.stars} sao${isDate(m.due) ? `, hạn ${dm(m.due)}` : ''}${m.by === 'self' ? ', con tự chọn' : ', ba mẹ giao'}</p>${m.reply ? `<p class="reply">Ba mẹ: ${h(m.reply)}</p>` : ''}${m.photo ? `<img data-ph="${h(m.photo)}" alt="Ảnh con đã nộp">` : ''}${m.status === 'wait' ? '<p><b>Đang chờ ba mẹ xem</b></p>' : m.status === 'ok' ? `<p><b>Đã nhận ${+m.stars} sao</b></p>` : `<label for="s-${h(m.mid)}">Con làm thế nào?</label><textarea id="s-${h(m.mid)}" rows="2" maxlength="400"></textarea><label class="btn file">${m.status === 'redo' ? 'Chụp lại và nộp' : 'Chụp ảnh và nộp'}<input type="file" accept="image/*" data-mid="${h(m.mid)}"></label>`}</article>`;
  return shell(`<h1>Thử thách ngoài đời</h1><p>Làm xong, chụp ảnh sản phẩm rồi nộp. Ba mẹ xem xong là con nhận sao. Đừng chụp địa chỉ nhà hay giấy tờ nhé.</p><div class="mlist">${act.map(card).join('') || '<p class="empty">Chưa có thử thách nào đang làm. Chọn một cái bên dưới nha.</p>'}</div><h2>Kho thử thách</h2><div class="tops">${CATALOG[kid].filter(c => !names.has(c.t)).map(c => `<button data-cat="${h(c.t)}"><b>${h(c.t)}</b><span>${h(c.d)}</span><em>${c.s} sao</em></button>`).join('')}</div>${ok.length ? `<h2>Đã hoàn thành</h2><div class="mlist">${ok.slice(0, 12).map(card).join('')}</div>` : ''}`, 'quest');
};
const photos = () => document.querySelectorAll('img[data-ph]').forEach(async im => { const d = await photoGet(im.dataset.ph); if (d) im.src = d; else im.replaceWith(Object.assign(document.createElement('p'), { className: 'muted', textContent: 'Ảnh nằm ở máy khác. Kết nối đồng bộ để xem.' })); });
after.quest = photos;

const gameLeft = () => { const S = state(kid), D = today(); return Math.max(0, (S.set.gameMin + (Object.keys(D.st).length === 9 ? 5 : 0)) * 60 - D.game); };
V.play = () => { const D = today(), n = Object.keys(D.st).length, free = n >= 3, left = gameLeft(), o = kid === 'k' ? ['rubik', 'sut', 'robot', 'the', 'tho'] : ['the', 'tho', 'robot', 'sut', 'rubik'], S = state(kid); return shell(`<h1>Phòng giải lao</h1><p>${!free ? `Xong thêm ${3 - n} ô hôm nay là phòng chơi mở.` : left ? `Hôm nay con còn ${Math.ceil(left / 60)} phút chơi. Trọn 9 ô được thêm 5 phút.` : 'Hết giờ chơi hôm nay rồi. Mai mình chơi tiếp nha.'}</p><div class="games">${o.map(g => { const G = GAMES[g], ok = G.free || (free && left > 0); return `<button data-game="${g}" class="gm ${g}" ${ok ? '' : 'disabled'}><b>${G.n}</b><span>${G.d}</span>${S.best[g] != null ? `<em>Kỷ lục: ${vn(S.best[g])}${{ rubik: ' giây', sut: ' bàn', robot: ' màn', the: ' lượt lật' }[g] || ''}</em>` : ''}</button>`; }).join('')}</div>`, 'play'); };
V.game = () => `<div class="play"><header><button class="x" data-go="play">Nghỉ chơi</button><b>${GAMES[arg].n}</b><span id="gl"></span></header><div id="stage"></div></div>`;
after.game = () => {
  const G = GAMES[arg], g = arg, t0 = Date.now(), left = gameLeft(), K = kid; let saved = false, best = null, low = false;
  const stop = G.run(document.getElementById('stage'), kid, r => { best = best == null ? r.best : r.low ? Math.min(best, r.best) : Math.max(best, r.best); low = !!r.low; });
  const iv = G.free ? 0 : setInterval(() => { const s = left - (Date.now() - t0) / 1000, e = document.getElementById('gl'); if (e) e.textContent = `${Math.max(0, Math.ceil(s / 60))} phút`; if (s <= 0) { go('play'); toast('Hết giờ chơi hôm nay. Cho mắt nghỉ nha!'); } }, 1000);
  clean = () => { stop?.(); clearInterval(iv); if (saved) return; saved = true; const cu = state(K).best[g]; if (best != null && cu != null && (low ? best < cu : best > cu)) emit(K, 'feat', { n: `phá kỷ lục ${G.n}: ${vn(best)}${{ rubik: ' giây', sut: ' bàn', robot: ' màn', the: ' lượt lật' }[g] || ''}` }); emit(K, 'game', { g, sec: G.free ? 0 : Math.min(left, Math.round((Date.now() - t0) / 1000)), best, low }); };
};

V.win = () => {
  const S = state(kid), M = medalsOf(kid), R7 = report(kid, monday(ymd()));
  return shell(`<section class="shelf"><div><h1>${kid === 'k' ? 'Xưởng robot' : 'Kệ squishy'}</h1><p>${S.stage} trên 12${S.next ? `, còn ${S.next - S.earned} sao nữa là có thêm` : ''}. Đổi quà không làm mất bộ sưu tập.</p></div>${kid === 'k' ? robot(S.stage) : `<div class="sqs">${SQ.map((s, i) => i < S.stage ? squishy(i) : `<span class="egg" aria-label="Chưa mở">?</span>`).join('')}</div>`}</section>
  <h2>Tuần này của con</h2><div class="kid7">${bars(R7)}</div><p>${R7.min} phút học, ${R7.c} câu đúng, ${R7.stars} sao. ${R7.strong[0] ? `Con đang rất vững ${h(R7.strong[0].name)}.` : ''} ${R7.weak[0] ? `Luyện thêm ${h(R7.weak[0].name)} nha.` : ''}</p>${R7.weak[0] ? `<button class="btn" data-topic="${R7.weak[0].t}">Luyện ${h(R7.weak[0].name)}</button>` : ''}
  <h2>Đổi sao lấy quà</h2><p>Con đang có ${S.stars} sao.</p><div class="tops">${S.set.rewards.map((r, i) => `<button data-rw="${i}" ${S.stars < r.c ? 'disabled' : ''}><b>${h(r.n)}</b><span>${S.stars < r.c ? `Còn thiếu ${r.c - S.stars} sao` : 'Chạm để đổi'}</span><em>${+r.c} sao</em></button>`).join('')}</div>${Object.values(S.redeems).filter(r => r.status === 'wait').map(r => `<p class="reply">Đang chờ ba mẹ trao: ${h(r.n)}</p>`).join('')}
  <h2>Tủ huy chương</h2><div class="medals">${M.map((m, i) => `<div class="${m.got ? 'got' : ''}">${medal(m.got, i)}<b>${m.n}</b><span>${m.got ? 'Đã đạt' : `${m.v}/${m.max}`}${m.gift ? ', có quà' : ''}</span></div>`).join('')}</div>`, 'win');
};
const bars = W => { const mx = Math.max(30, ...W.days.map(d => d.min)); return `<div class="bars">${W.days.map((d, i) => `<div><em>${d.min || ''}</em><i style="height:${Math.max(2, d.min / mx * 76)}%" class="${d.st >= 4 ? 'on' : ''}"></i><span>${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][i]}</span></div>`).join('')}</div>`; };

// ----- Phần của ba và phần của mẹ -----
let tab = 'now', wk = 0, pk = 'k';
V.parent = () => {
  if (!adult) return V.who();
  const F = family(), N = h(nameOf(adult)), O = adult === 'b' ? 'm' : 'b', six = 'type="password" inputmode="numeric" minlength="6" maxlength="6" pattern="[0-9]{6}" required autocomplete="off"', back = '<button class="x" data-go="who">Đổi người</button>';
  if (!parentOk && F['pin_' + adult]) return `<div class="pin">${back}<h1>Chào ${N}</h1><form data-f="pin"><label for="p2">Nhập mã 6 số của ${N}</label><input id="p2" ${six}><button class="btn">Vào</button></form>${F['pin_' + O] ? `<p class="muted">Quên mã thì nhờ ${h(nameOf(O))} vào Cài đặt, bấm xóa mã của ${N}.</p>` : ''}</div>`;
  if (!parentOk) return `<div class="pin">${back}<h1>${N} tạo mã riêng</h1><p>Mã này mở phần của ${N}, báo cáo của hai con và chỗ duyệt thưởng. Đừng cho các con biết.</p><form data-f="newpin"><label for="p1">Mã mới, 6 số</label><input id="p1" ${six}><label for="p3">Nhập lại mã mới</label><input id="p3" ${six}><button class="btn">Tạo mã</button></form>${KKPP.api || NET().api ? '<p><button class="btn alt" data-go="join">Đã tạo mã ở máy khác? Kết nối máy này</button></p>' : ''}</div>`;
  const wait = todo().length;
  return `<div class="par"><header><p class="me">${ava(adult)}<span><b>${N}</b><small>Đang vào với vai trò ${adult === 'b' ? 'ba' : 'mẹ'}</small></span></p>${nutRa}</header><div class="tabs">${[['now', 'Hôm nay'], ['nha', `Cả nhà<span class="bdg">${huyHieu()}</span>`], ['hoc', 'Mình học'], ['ok', `Duyệt${wait ? ` (${wait})` : ''}`], ['give', 'Giao bài'], ['rep', 'Báo cáo'], ['suc', 'Sức khỏe'], ['set', 'Cài đặt']].map(([k, n]) => `<button data-tab="${k}" aria-pressed="${tab === k}">${n}</button>`).join('')}</div>${P[tab]()}</div>`;
};
after.parent = photos;
V.join = () => `<div class="pin">${mustJoin() ? '' : '<button class="x" data-go="who">Quay lại</button>'}<h1>Kết nối máy này</h1>${mustJoin() ? '<p>Nhờ ba mẹ nhập mã gia đình. Mỗi máy chỉ cần nhập một lần.</p>' : ''}${netForm()}</div>`;
const netForm = () => { if (KKPP.trial) return '<p>Đây là bản dùng thử nên kết quả chỉ nằm trên máy này. Bản chính thức sẽ nối các máy trong nhà với nhau ở mục này.</p>'; const n = NET(), last = LS.get('last', 0); return `<form data-f="net">${KKPP.api ? '' : `<label for="api">Địa chỉ bộ đồng bộ (bắt đầu bằng https://script.google.com)</label><input id="api" type="url" value="${h(n.api)}" autocomplete="off">`}<label for="code">Mã gia đình</label><input id="code" type="password" value="${h(n.code)}" autocomplete="off"><button class="btn">${n.code ? 'Kết nối lại' : 'Kết nối'}</button></form><p class="muted">${syncErr ? `Chưa đồng bộ được: ${h(syncErr)}` : last ? `Đồng bộ lần cuối ${new Date(last).toLocaleString('vi-VN')}` : 'Chưa kết nối. Kết quả đang chỉ nằm trên máy này.'}</p>`; };
function todo() {
  const o = [];
  for (const k of ['k', 'p']) { const S = state(k);
    if (S.set.forgot && S.set.pin) o.push({ t: 'pin', k });
    for (const m of Object.values(S.missions)) if (m.status === 'wait') o.push({ t: 'mis', k, m });
    for (const m of medalsOf(k)) if (m.got && m.gift && !S.gifts[m.id]) o.push({ t: 'gift', k, m });
    for (const r of Object.values(S.redeems)) if (r.status === 'wait') o.push({ t: 'red', k, r });
 }
  return o;
}
const two = f => `<div class="two">${['k', 'p'].map(k => `<section><h2>${h(nameOf(k))}</h2>${f(k)}</section>`).join('')}</div>`;
const kidPick = () => `<div class="tabs small">${['k', 'p'].map(k => `<button data-pk="${k}" aria-pressed="${pk === k}">${h(nameOf(k))}</button>`).join('')}</div>`;
const P = {
  now: () => (chuaTen() ? `<h2 class="dau">Đặt tên cho cả nhà</h2>${tenForm()}<br>` : '') + nhaTiles() + `<h2 class="dau">Cần để ý</h2>` + two(canhBao) + `<h2>Hôm nay của con</h2>` + two(k => { const S = state(k), D = S.days[ymd()], n = D ? Object.keys(D.st).length : 0; const w = report(k, monday(ymd())); return `<p class="huge">${n}<small> trên 9 ô</small></p><p>${D ? Math.round(D.sec / 60) : 0} trên ${S.set.goal} phút. ${D?.n ? `Đúng ${D.c} trên ${D.n} câu.` : 'Hôm nay chưa làm câu nào.'}</p><p>Chuỗi ${S.streak} ngày, tuần này học ${w.active} ngày. Đang có ${S.stars} sao.</p>${D?.mood != null ? `<p class="moodline">${face(D.mood)} ${FACE[D.mood]}${D.note ? `: "${h(D.note)}"` : ''}</p>` : ''}<p>Thói quen: ${HABITS[k].map(([i, t]) => `<span class="chip ${D?.hab[i] ? 'on' : ''}">${t}</span>`).join(' ')}</p>`; }) + `<h2>Chỗ con còn vướng</h2><p>Khi con bí, trang tự giảng lại và cho làm thử câu tương tự. Ba mẹ không cần giảng, xem ở đây để biết con yếu chỗ nào.</p>` + two(k => spotList(k, addDays(ymd(), -30), ymd())) + `<h2>Chuyện để nói với con tối nay</h2>` + two(talkList),
  ok: () => { const T = todo(); return `<div class="mlist">${T.map(x => x.t === 'pin' ? `<article class="mis gift"><h3>${h(nameOf(x.k))} quên mã</h3><p>Xóa mã cũ để con tự tạo mã mới. Sao và kết quả vẫn còn nguyên.</p><button class="btn" data-pinreset="1" data-k="${x.k}">Xóa mã cũ</button></article>` : x.t === 'mis' ? `<article class="mis"><h3>${h(nameOf(x.k))} nộp: ${h(x.m.title)}</h3>${x.m.photo ? `<img data-ph="${h(x.m.photo)}" alt="Ảnh con nộp">` : ''}<p>${h(x.m.say || 'Con không ghi thêm gì.')}</p><label for="r-${h(x.m.mid)}">Lời nhắn cho con (khen cách con làm, hoặc góp ý)</label><input id="r-${h(x.m.mid)}" maxlength="300"><div class="row"><button class="btn" data-rev="1" data-k="${x.k}" data-m="${h(x.m.mid)}">Duyệt, tặng ${+x.m.stars} sao</button><button class="btn alt" data-rev="0" data-k="${x.k}" data-m="${h(x.m.mid)}">Nhờ con làm lại</button></div></article>` : x.t === 'gift' ? `<article class="mis gift"><h3>Tới lúc tặng quà cho ${h(nameOf(x.k))}</h3><p>Con vừa đạt huy chương ${x.m.n}. Gợi ý: ${x.k === 'k' ? pick(['một mô hình lắp ráp nhỏ', 'một khối rubik loại khác', 'một buổi đá banh với ba']) : pick(['một hộp đất nặn màu mới', 'một squishy con tự chọn', 'một buổi làm đồ thủ công rủ thêm bạn'])}.</p><button class="btn" data-gift="${x.m.id}" data-k="${x.k}">Đã tặng quà</button></article>` : `<article class="mis"><h3>${h(nameOf(x.k))} đổi ${+x.r.c} sao</h3><p>${h(x.r.n)}</p><div class="row"><button class="btn" data-red="1" data-k="${x.k}" data-m="${h(x.r.rid)}">Đã trao</button><button class="btn alt" data-red="0" data-k="${x.k}" data-m="${h(x.r.rid)}">Trả lại sao</button></div></article>`).join('') || '<p class="empty">Không có gì chờ duyệt. Bài nộp và quà cần tặng sẽ hiện ở đây.</p>'}</div>`; },
  give: () => { const M = Object.values(state(pk).missions).filter(m => m.status !== 'ok').reverse(); return `${kidPick()}<form data-f="give" class="form"><label for="g0">Lấy từ mẫu</label><select id="g0"><option value="">Tự viết</option>${CATALOG[pk].map((c, i) => `<option value="${i}">${h(c.t)}</option>`).join('')}</select><label for="g1">Tên bài</label><input id="g1" required maxlength="80"><label for="g2">Hướng dẫn cho con</label><textarea id="g2" rows="3" maxlength="500"></textarea><div class="f2"><p><label for="g3">Số sao</label><input id="g3" type="number" min="1" max="100" value="20" required></p><p><label for="g4">Hạn nộp (có thể bỏ trống)</label><input id="g4" type="date"></p></div><button class="btn">Giao cho ${h(nameOf(pk))}</button></form><h2>Đang giao</h2>${M.map(m => `<p class="line">${h(m.title)}, ${+m.stars} sao${m.status === 'wait' ? ', chờ duyệt' : ''} <button class="btn alt" data-mdel="${h(m.mid)}">Bỏ</button></p>`).join('') || '<p class="muted">Chưa giao bài nào.</p>'}`; },
  hoc: () => studyTab(),
  suc: () => healthTab(),
  rep: () => { if (per !== 'w') return longHtml(); const from = addDays(monday(ymd()), -7 * wk), W = report(pk, from), B = report(pk, addDays(from, -7)); return `${kidPick()}${perTabs()}<div class="row between"><button class="btn alt" data-wk="1">Tuần trước</button><b>${dm(from)} đến ${dm(addDays(from, 6))}</b><button class="btn alt" data-wk="-1" ${wk ? '' : 'disabled'}>Tuần sau</button></div><div class="figs"><p><b>${W.active}</b>ngày học</p><p><b>${W.min}</b>phút học</p><p><b>${W.n ? Math.round(W.c / W.n * 100) + '%' : '0%'}</b>đúng trên ${W.n} câu</p><p><b>${W.missions}</b>thử thách xong</p></div><h2>Số phút học mỗi ngày</h2>${bars(W)}<h2>Theo môn</h2>${Object.entries(W.sub).map(([s, [c, n]]) => `<div class="hb"><span>${SUBJ[s] || ''}</span><i><u style="width:${c / n * 100}%"></u></i><b>${Math.round(c / n * 100)}% của ${n} câu</b></div>`).join('') || '<p class="muted">Tuần này chưa có câu trả lời nào.</p>'}<h2>Gợi ý cho ba mẹ</h2><ul>${advice(pk, W, B).map(x => `<li>${h(x)}</li>`).join('')}</ul><h2>Chỗ con được giảng lại tuần này</h2>${spotList(pk, from, addDays(from, 6), wk > 0)}<h2>Cảm xúc và thói quen</h2><p>${W.moods.map(([d, m]) => `<span class="chip">${dayVN(d)}: ${FACE[m]}</span>`).join(' ') || 'Con chưa ghi nhật ký tuần này.'}</p>${saysHtml(W)}<p>${HABITS[pk].map(([i, t]) => `<span class="chip ${(W.hab[i] || 0) >= 5 ? 'on' : ''}">${t}: ${W.hab[i] || 0}/7</span>`).join(' ')}</p><button class="btn" data-a="copy">Sao chép báo cáo để gửi Zalo</button>`; },
  set: () => { const S = state(pk).set; return `${kidPick()}<form data-f="set" class="form"><label for="s0">Tên hiện trên trang</label><input id="s0" maxlength="20" value="${h(nameOf(pk))}"><div class="f2"><p><label for="s1">Phút học mỗi ngày</label><select id="s1">${[30, 45, 60].map(x => `<option ${x === S.goal ? 'selected' : ''}>${x}</option>`).join('')}</select></p><p><label for="s2">Phút chơi mỗi ngày</label><select id="s2">${[0, 10, 15, 20, 30].map(x => `<option ${x === S.gameMin ? 'selected' : ''}>${x}</option>`).join('')}</select></p><p><label for="s3">Giờ đóng cửa buổi tối</label><input id="s3" type="time" value="${h(S.sleep)}"></p><p><label for="s4">Khóa sau giờ này</label><select id="s4"><option value="1">Có</option><option value="0" ${S.lock ? '' : 'selected'}>Không</option></select></p></div><label for="s5">Lời nhắn trên trang của con</label><textarea id="s5" rows="2" maxlength="300">${h(S.note)}</textarea><label for="s6">Quà đổi sao, mỗi dòng: tên quà = số sao</label><textarea id="s6" rows="5">${h(S.rewards.map(r => `${r.n} = ${r.c}`).join('\n'))}</textarea><button class="btn">Lưu cho ${h(nameOf(pk))}</button></form>
  <h2>Lịch kiểm tra</h2>${S.exams.map((e, i) => `<p class="line">${isDate(e.d) ? dm(e.d) : ''}: ${h(topicName(pk, e.t))} <button class="btn alt" data-xdel="${i}">Bỏ</button></p>`).join('')}<form data-f="exam" class="form f2"><p><label for="e1">Chủ đề</label><select id="e1">${TOPICS[pk].map(t => `<option value="${t[0]}">${h(SUBJ[t[1]])}: ${h(t[2])}</option>`).join('')}</select></p><p><label for="e2">Ngày</label><input id="e2" type="date" required></p><button class="btn alt">Thêm bài kiểm tra</button></form>
  <h2>Chủ đề con đã học ở lớp</h2><p>Trang tự mở theo lịch học thường gặp. Trường dạy nhanh hay chậm hơn thì bật tắt ở đây.</p>${Object.keys(SUBJ).filter(s => s !== 'logic').map(s => `<h3>${SUBJ[s]}</h3><div class="chips">${TOPICS[pk].filter(t => t[1] === s).map(t => `<button class="chip ${isOpen(pk, t[0]) ? 'on' : ''}" aria-pressed="${isOpen(pk, t[0])}" data-tp="${t[0]}">${h(t[2])}</button>`).join('')}</div>`).join('')}
  <h2>Thông báo trên máy này</h2>${pushHtml()}<h2>Đồng bộ iPhone, iPad</h2>${netForm()}<h2>Mã của ${h(nameOf(pk))}</h2><p>${S.pin ? 'Con đã có mã riêng. Con quên thì xóa mã cũ để con tạo lại, kết quả học không mất.' : 'Con chưa tạo mã. Lần vào đầu tiên trang sẽ cho con tự đặt.'}</p>${S.pin ? `<button class="btn alt" data-pinreset="1" data-k="${pk}">Xóa mã của ${h(nameOf(pk))}</button>` : ''}${adultSet()}<h2>Đổi mã của ${h(nameOf(adult))}</h2><form data-f="newpin" class="form"><label for="p1">Mã mới, 6 số</label><input id="p1" type="password" inputmode="numeric" minlength="6" maxlength="6" pattern="[0-9]{6}" required autocomplete="off"><label for="p3">Nhập lại mã mới</label><input id="p3" type="password" inputmode="numeric" minlength="6" maxlength="6" pattern="[0-9]{6}" required autocomplete="off"><button class="btn alt">Đổi mã</button></form>`; },
};
function reportText(k, from) { const W = report(k, from), B = report(k, addDays(from, -7)); return [`Báo cáo tuần của ${nameOf(k)} (${dm(from)} đến ${dm(addDays(from, 6))})`, `Học ${W.active} ngày, ${W.min} phút, đúng ${W.c}/${W.n} câu, ${W.missions} thử thách, ${W.stars} sao.`, ...Object.entries(W.sub).map(([s, [c, n]]) => `- ${SUBJ[s]}: đúng ${Math.round(c / n * 100)}% của ${n} câu`), 'Gợi ý:', ...advice(k, W, B).map(x => '- ' + x)].join('\n'); }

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
  if (ketClick(d, b) || nhaClick(d, b)) return;
  if (d.kid) { parentOk = false; unlocked = null; if (!anyPin()) return toast('Ba hoặc mẹ vào tạo mã trước, rồi con tạo mã của con nha'); kid = d.kid; adult = null; return go('home'); }
  if (d.adult) { parentOk = false; unlocked = null; adult = d.adult; tab = 'now'; C = F5 = null; DU = null; return go('parent'); }
  if (d.n) return lockKey(d.n);
  if (d.go) { C = F5 = DU = U = QZ = null; hush(); if (d.go === 'who') { parentOk = false; unlocked = null; } return go(d.go); }
  if (d.st) return openStation(d.st);
  if (d.tq != null) { const p = T.ps[T.i]; T.ans = p.op[+d.tq]; const ok = T.ans === p.a; if (ok) T.c++; T.r.push([p.key, ok ? 1 : 0, p.subj, p.topic]); return render(); }
  if (d.copyt) { const s = spots(d.k, addDays(ymd(), -30), ymd())[+d.copyt - 1]; return copyText(teacherMsg(d.k, s), b); }
  if (d.op != null) return answer(Q.qs[Q.i].op[+d.op]);
  if (d.topic) return startQuiz(null, drawFrom(kid, [d.topic], count(kid) + 2), topicName(kid, d.topic));
  if (d.sk) { arg.v = d.sk; return render(); }
  if (d.hab) { if (!today().hab[d.hab]) { emit(kid, 'habit', { k: d.hab }); render(); } return; }
  if (d.mood) { arg = { m: +d.mood, t: val('dn') }; return render(); }
  if (d.cat) { const c = CATALOG[kid].find(x => x.t === d.cat); emit(kid, 'mnew', { mid: uid(), title: c.t, desc: c.d, stars: c.s, by: 'self' }); toast('Đã nhận thử thách. Làm xong nhớ chụp ảnh nha!'); return go('quest'); }
  if (d.game) return go('game', d.game);
  if (d.rw) { const r = state(kid).set.rewards[+d.rw]; if (state(kid).stars < r.c) return; if (b.dataset.sure) { emit(kid, 'redeem', { rid: uid(), n: r.n, c: +r.c }); toast('Đã báo ba mẹ. Chờ ba mẹ trao quà nha!'); return render(); } b.dataset.sure = 1; b.querySelector('span').textContent = 'Chạm lần nữa để chắc chắn'; return; }
  if (d.tab) { tab = d.tab; C = F5 = DU = U = QZ = null; hush(); return render(); }
  if (d.pk) { pk = d.pk; return render(); }
  if (d.wk) { wk = Math.max(0, wk + +d.wk); return render(); }
  if (view === 'parent' && parentOk) {
    if (d.rev) { emit(d.k, 'mrev', { mid: d.m, ok: +d.rev, msg: val('r-' + d.m) }); awardNew(d.k); return render(); }
    if (d.pinreset) { emit(d.k, 'set', { v: { pin: null, forgot: 0 } }); LS.set('tries', {}); toast(`Đã xóa mã cũ. Lần vào tới ${nameOf(d.k)} sẽ tạo mã mới.`); return render(); }
    if (d.areset) { emit('*', 'fam', { v: { ['pin_' + d.areset]: null } }); toast(`Đã xóa. ${nameOf(d.areset)} vào tạo mã mới ở màn hình đầu.`); return render(); }
    if (d.gift) { emit(d.k, 'gift', { m: d.gift }); return render(); }
    if (d.red) { emit(d.k, 'rok', { rid: d.m, ok: +d.red }); return render(); }
    if (d.help) { d.help.split(',').forEach(id => emit(d.k, 'helpok', { id })); return render(); }
    if (d.mdel) { emit(pk, 'mdel', { mid: d.mdel }); return render(); }
    if (d.xdel) { emit(pk, 'set', { v: { exams: state(pk).set.exams.filter((_, i) => i !== +d.xdel) } }); return render(); }
    if (d.tp) { emit(pk, 'set', { v: { topics: { ...state(pk).set.topics, [d.tp]: !isOpen(pk, d.tp) } } }); const y = scrollY; render(); return scrollTo(0, y); }
  }
  switch (d.a) {
    case 'ra': if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Chạm lần nữa để thoát'; return; } return dangXuat();
    case 'forgot': if (!state(kid).set.forgot) emit(kid, 'set', { v: { forgot: 1 } }); K.msg = 'Đã báo ba mẹ. Nhờ ba hoặc mẹ vào phần của mình, mục Duyệt, bấm xóa mã cũ rồi con tạo mã mới.'; return render();
    case 'quit': return go('home');
    case 'say': return say(Q.qs[Q.i].sp);
    case 'next': Q.i++; Q.ans = null; Q.t = Date.now(); if (Q.i >= Q.qs.length) return finish(); render(); return scrollTo(0, 0);
    case 'teach': return startTeach();
    case 'tmore': T.step++; render(); return document.querySelector('.steps li:last-child')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    case 'tsay': return sayVN([T.L.t, ...T.L.s.slice(0, T.step), ...(T.step >= T.L.s.length && T.L.eg ? ['Ví dụ. ' + T.L.eg] : [])].join('. '));
    case 'ten': return say(T.L.sp);
    case 'ttry': T.i = 0; render(); return scrollTo(0, 0);
    case 'tnext': T.i++; T.ans = null; if (T.i >= T.ps.length) endTeach(); render(); return scrollTo(0, 0);
    case 'tagain': T.i = -1; T.ans = null; T.step = T.L.s.length; render(); return scrollTo(0, 0);
    case 'tback': return go('quiz');
    case 'moved': return today().st.move ? go('home') : simple('move', { sec: 120 });
    case 'skilled': return simple('skill', { skill: arg.i, sec: 120 });
    case 'habdone': return today().st.habit ? go('home') : Object.keys(today().hab).length ? simple('habit') : toast('Đánh dấu ít nhất một thói quen con đã làm nha');
    case 'diaried': if (arg?.m == null) return toast('Chọn một khuôn mặt trước nha'); return simple('diary', { mood: arg.m, note: val('dn'), sec: 60 });
    case 'copy': return copyText(reportText(pk, addDays(monday(ymd()), -7 * wk)), b);
  }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target.dataset.f, val = id => (document.getElementById(id)?.value || '').trim();
  if (ketSubmit(f, e.target, val) || nhaSubmit(f, e.target, val)) return;
  if (f === 'type') { const v = val('typed'); if (v) answer(v); return; }
  if (f === 'pin') { const w = waitLeft(adult); if (w > 0) return toast(`Nhập sai nhiều lần. Chờ ${w} giây nữa.`); const ok = hash(adult + val('p2')) === family()['pin_' + adult]; tried(adult, ok); if (ok) { parentOk = true; nhoVao(adult); vao(); } else toast('Mã chưa đúng'); return; }
  if (f === 'newpin') {
    if (!parentOk && family()['pin_' + adult]) return render();
    const p = val('p1'); if (p !== val('p3')) return toast('Hai lần nhập chưa giống nhau');
    if (easy(p)) return toast('Mã này dễ đoán quá, chọn mã khác');
    if (['k', 'p'].some(k => state(k).set.pin === hash(k + p)) || family()['pin_' + (adult === 'b' ? 'm' : 'b')] === hash((adult === 'b' ? 'm' : 'b') + p)) return toast('Mã này trùng mã của người khác trong nhà, chọn mã khác');
    emit('*', 'fam', { v: { ['pin_' + adult]: hash(adult + p) } }); parentOk = true; nhoVao(adult); toast(`Đã lưu mã của ${nameOf(adult)}`); return render();
  }
  if (f === 'net') { const a = val('api'); if (document.getElementById('api')) { if (a && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(a)) return toast('Địa chỉ phải có dạng https://script.google.com/macros/s/.../exec'); LS.set('api', a); } const old = NET().code; if (!val('code')) return toast('Nhập mã gia đình trước đã'); LS.set('code', val('code')); toast('Đang kết nối...'); return void sync().then(() => { if (syncErr) LS.set('code', old); toast(syncErr ? 'Chưa kết nối được: ' + syncErr : 'Đã kết nối'); if (view === 'join' && !syncErr) go('who'); else render(); }); }
  if (view !== 'parent' || !parentOk) return;
  if (f === 'aname') { const v = {}; for (const w of ['k', 'p', 'b', 'm']) { const x = val('an-' + w); if (x && x !== nameOf(w)) v['name_' + w] = x; } if (Object.keys(v).length) emit('*', 'fam', { v }); toast('Đã lưu tên'); return render(); }
  if (f === 'give') { emit(pk, 'mnew', { mid: uid(), title: val('g1'), desc: val('g2'), stars: Math.min(100, Math.max(1, +val('g3') || 10)), due: val('g4'), by: 'parent' }); toast('Đã giao bài'); return render(); }
  if (f === 'exam') { emit(pk, 'set', { v: { exams: [...state(pk).set.exams, { t: val('e1'), d: val('e2') }] } }); return render(); }
  if (f === 'set') {
    const rewards = val('s6').split('\n').map(l => l.match(/^(.+?)\s*=\s*(\d+)\s*$/)).filter(Boolean).map(m => ({ n: m[1].slice(0, 80), c: Math.max(1, +m[2]) }));
    emit(pk, 'set', { v: { goal: +val('s1'), gameMin: +val('s2'), sleep: val('s3') || '21:45', lock: val('s4') === '1', note: val('s5'), rewards } });
    if (val('s0')) emit('*', 'fam', { v: { ['name_' + pk]: val('s0') } });
    toast('Đã lưu'); render();
  }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'g0' && t.value !== '') { const c = CATALOG[pk][+t.value]; document.getElementById('g1').value = c.t; document.getElementById('g2').value = c.d; document.getElementById('g3').value = c.s; }
  if (t.dataset.mid && t.files[0]) {
    const mid = t.dataset.mid, sayTxt = document.getElementById('s-' + mid)?.value || ''; toast('Đang nộp ảnh...');
    try { const data = await shrink(t.files[0]), id = uid(); await photoPut(id, data); LS.set('ph', [...LS.get('ph', []), id]); emit(kid, 'msub', { mid, photo: id, say: sayTxt }); toast('Đã nộp! Chờ ba mẹ xem nha'); render(); } catch (x) { toast(x.message); }
  }
});
addEventListener('kkpp-data', () => { if (view === 'lock') return render(); if (kid) awardNew(kid); const a = document.activeElement; if (['home', 'win', 'who', 'play'].includes(view) || (view === 'parent' && parentOk && (tab === 'now' || (tab === 'ok' && !/INPUT|TEXTAREA/.test(a?.tagName))))) render(); });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && document.querySelector('link[rel=manifest]') && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});

