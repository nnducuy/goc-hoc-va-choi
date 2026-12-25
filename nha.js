// Cả nhà cùng học: chuyện hay mỗi ngày, đố vui cả nhà, sức khỏe của con, báo cáo tháng và năm.
// Nội dung nằm trong moi.json, được cập nhật định kỳ. Mỗi mục đều ghi nguồn.
const CAT = { thegioi: 'Thế giới', vietnam: 'Việt Nam', que: 'Miền Tây', khoahoc: 'Khoa học', thiennhien: 'Thiên nhiên', congnghe: 'Công nghệ', thethao: 'Thể thao', nghethuat: 'Khéo tay', cuocsong: 'Cuộc sống', vieccuaba: 'Việc của ba', quan: 'Quán của mẹ', nuoicon: 'Nuôi con' };
const WHOM = { k: '', p: '', b: 'Ba', m: 'Mẹ' }, ALL = ['k', 'p', 'b', 'm'];
const LIKE = { k: ['congnghe', 'thethao', 'khoahoc'], p: ['nghethuat', 'thiennhien'] };
const so = (x, n = 1) => x.toFixed(n).replace('.', ',');
const who4 = w => WHOM[w] || nameOf(w);
let NEWS = { updated: '', items: [], quiz: {} }, newsAt = 0;
async function loadNews() {
  if (Date.now() - newsAt < 36e5) return;
  try {
    const r = await fetch('moi.json', { cache: 'no-cache' }); if (!r.ok) return;
    const j = await r.json(); if (!Array.isArray(j.items)) return;
    NEWS = { updated: j.updated, quiz: j.quiz || {}, items: j.items }; newsAt = Date.now();
    if (['home', 'world'].includes(view) || (view === 'parent' && parentOk && ['now', 'hoc'].includes(tab) && !C)) render();
  } catch {}
}
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && loadNews());

// ----- Ai đã xem gì -----
function seen(w) { const o = {}; for (const e of EV) if (e.kid === w && e.t === 'card' && !o[e.d.id]) o[e.d.id] = e.d; return o; }
const byId = id => NEWS.items.find(x => x.id === id);
// Mỗi ngày 2 chuyện cho con, 3 mục cho ba mẹ. Tin mới đi trước, chuyện không cũ đi lấp chỗ trống.
function todayCards(w) {
  const S = seen(w), t = ymd(), n = 'bm'.includes(w) ? 3 : 2, doneN = Object.values(S).filter(d => d.date === t).length;
  const own = x => 'bm'.includes(w) && x.for.length === 1 ? 0 : 1, fresh = x => x.until ? 0 : 1;
  const left = NEWS.items.filter(x => x.for.includes(w) && !S[x.id] && x.d <= t && (!x.until || x.until >= t)).sort((a, b) => fresh(a) - fresh(b) || (fresh(a) ? 0 : a.until < b.until ? -1 : a.until > b.until ? 1 : 0) || (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
  // Con: một chuyện đúng gu trước, rồi một chuyện chung để hai anh em có cái nói với nhau
  const like = left.find(x => (LIKE[w] || []).includes(x.cat));
  const list = 'bm'.includes(w) ? [...left.filter(x => !own(x)).slice(0, 1), ...left.filter(own)] : doneN || !like ? left : [like, ...left.filter(x => x !== like)];
  return { doneN, n, next: list.slice(0, Math.max(0, n - doneN)), more: list.slice(Math.max(0, n - doneN)) };
}

// ----- Một chuyện: đoán trước, nghe kể từng ý, trả lời lại, rồi nói chuyện -----
let C = null;
const mix = g => shuffle(g.slice(1));
// Con thì tự đọc sẵn, ba mẹ thì tắt sẵn
const docKey = () => C && 'bm'.includes(C.w) ? 'tudoc_lon' : 'tudoc';
const autoOn = () => voiceOK && LS.get(docKey(), docKey() === 'tudoc');
function openCard(w, id) {
  const x = byId(id); if (!x) return;
  C = { w, x, step: -1, g: null, c: null, go: mix(x.g), co: mix(x.c), t: Date.now(), old: !!seen(w)[id] };
  return w === kid && view !== 'parent' ? go('card') : (render(), scrollTo(0, 0));
}
const opsOf = (op, a, v, k) => `<div class="ops">${op.map((o, i) => `<button data-${k}="${i}" ${v != null ? 'disabled' : ''} class="${v != null ? (o === a ? 'yes' : o === v ? 'no' : '') : ''}">${h(o)}</button>`).join('')}</div>`;
function cardHtml() {
  const { x, step, g, c, w } = C, n = x.s.length, bm = 'bm'.includes(w);
  const top = `<div class="row between"><button class="x" data-a="cquit">Thoát</button>${voiceOK ? `<button class="chip ${autoOn() ? 'on' : ''}" data-a="ctudoc" aria-pressed="${autoOn()}">${autoOn() ? 'Đang tự đọc' : 'Tự đọc: tắt'}</button>` : ''}</div><p class="sub">${h(CAT[x.cat] || '')}</p>`;
  if (step < 0) return `<div class="lesson story">${top}<p>Đoán thử trước, sai cũng không sao.</p><h1>${h(x.g[0])}</h1>${opsOf(C.go, x.g[1], null, 'cg')}</div>`;
  if (step < n) return `<div class="lesson story">${top}<h1>${h(x.t)}</h1><p class="guess ${g === x.g[1] ? 'ok' : ''}">${g === x.g[1] ? 'Đoán trúng!' : `Đáp án: ${h(x.g[1])}.`}</p><div class="pips" role="img" aria-label="Ý ${step + 1} trên ${n}">${x.s.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div><p class="big">${h(x.s[step])}</p><div class="row"><button class="btn" data-a="cnext">${step < n - 1 ? 'Rồi sao nữa?' : 'Thử lại xem nhớ không'}</button>${voiceOK ? '<button class="btn alt" data-a="cdoc">Đọc lại</button>' : ''}</div></div>`;
  if (c == null || step === n) return `<div class="lesson story">${top}<h1>${h(x.c[0])}</h1>${opsOf(C.co, x.c[1], c, 'cc')}${c != null ? `<div class="fb ${c === x.c[1] ? 'ok' : ''}"><b>${c === x.c[1] ? 'Chính xác!' : `Đáp án là: ${h(x.c[1])}`}</b><p></p><button class="btn" data-a="cend">Tiếp</button></div>` : ''}</div>`;
  return `<div class="lesson story">${top}<h1>${bm ? 'Mang chuyện này ra bàn ăn' : 'Kể lại cho cả nhà nghe'}</h1><p class="talk">${h(x.talk)}</p>${C.old ? '' : `<label for="csay">${bm ? 'Ghi chú cho mình (không bắt buộc)' : 'Con nghĩ sao? Ba mẹ sẽ đọc được (không bắt buộc)'}</label><textarea id="csay" rows="3" maxlength="300"></textarea>`}<div class="row"><button class="btn" data-a="cdone">Xong</button></div><p class="srcs">Nguồn: ${(x.src || []).filter(s => /^https:\/\//.test(s[1])).map(s => `<a href="${h(s[1])}" target="_blank" rel="noopener noreferrer">${h(s[0])}</a>`).join(', ')}. Ngày soạn ${dm(x.d)}/${x.d.slice(0, 4)}.</p></div>`;
}
V.card = () => C ? cardHtml() : V.world();
const docCard = () => { if (!C) return; const { x, step } = C; sayVN(step < 0 ? x.g[0] : step < x.s.length ? x.s[step] : step === x.s.length ? x.c[0] : x.talk); };
const autoDoc = () => { if (autoOn()) docCard(); };
const hush = () => { try { speechSynthesis.cancel(); } catch {} };

const cardTile = x => `<button class="tile story" data-card="${h(x.id)}"><small>${h(CAT[x.cat] || '')}${x.until ? ', mới' : ''}</small><b>${h(x.g[0])}</b><span>Chạm để đoán</span></button>`;
function homeWorld() {
  const T = todayCards(kid), x = T.next[0], q = quizNow(), out = [];
  if (x) out.push(`<button class="tile story" data-card="${h(x.id)}"><small>Chuyện hay hôm nay, ${T.doneN + 1} trên ${Math.min(T.n, T.doneN + T.next.length)}</small><b>${h(x.g[0])}</b><span>Đoán, nghe kể 2 phút, nhận 2 sao</span></button>`);
  else if (NEWS.items.length) out.push(`<button class="tile" data-go="world"><b>Đã nghe hết chuyện hôm nay</b><span>Xem lại hoặc nghe thêm</span></button>`);
  if (q && !q.done[kid]) out.push(`<button class="tile" data-quiz="${kid}"><b>Đố cả nhà tuần này</b><span>5 câu, ${Object.keys(q.done).length ? `${Object.keys(q.done).map(who4).join(', ')} chơi rồi` : 'chưa ai chơi'}</span></button>`);
  if (needBody(kid)) out.push('<button class="tile" data-go="body"><b>Đo chiều cao, cân nặng tuần này</b><span>Mỗi tuần một lần, nhận 5 sao</span></button>');
  return out.length ? `<section class="duo world">${out.join('')}</section>` : '';
}
V.world = () => {
  const T = todayCards(kid), S = seen(kid), old = Object.keys(S).map(byId).filter(Boolean).reverse(), q = quizNow();
  return shell(`<h1>Chuyện hay mỗi ngày</h1><p>Không cần đọc nhiều. Con đoán, nghe kể vài ý rồi thử lại xem nhớ không.</p><div class="duo">${T.next.map(cardTile).join('') || '<p class="empty">Con nghe hết chuyện hôm nay rồi. Mai có chuyện mới nha.</p>'}</div>
  ${q ? `<h2>Đố cả nhà</h2>${quizBoard(q, kid)}` : ''}
  ${T.more.length ? `<h2>Nghe thêm</h2><div class="duo">${T.more.slice(0, 6).map(cardTile).join('')}</div>` : ''}
  ${old.length ? `<h2>Đã nghe</h2><div class="tops">${old.map(x => `<button data-card="${h(x.id)}"><b>${h(x.t)}</b><span>${h(CAT[x.cat] || '')}</span></button>`).join('')}</div>` : ''}`, 'home');
};

// ----- Đố cả nhà: mỗi tuần 5 câu giống nhau cho bốn người -----
function quizNow() {
  const w = monday(ymd()), k = Object.keys(NEWS.quiz).filter(x => x <= w).sort().pop(); if (!k) return null;
  const items = NEWS.quiz[k].map(byId).filter(Boolean); if (items.length < 3) return null;
  const done = {}; for (const e of EV) if (e.t === 'famq' && e.d.w === k && !done[e.kid]) done[e.kid] = e.d;
  return { w: k, items, done };
}
let F5 = null;
function quizBoard(q, w) {
  const mine = q.done[w];
  if (!mine) return `<div class="fboard"><p>5 câu từ các chuyện gần đây. Ai chơi rồi mới xem được điểm của cả nhà.</p><p>${ALL.map(x => `<span class="chip ${q.done[x] ? 'on' : ''}">${h(who4(x))}: ${q.done[x] ? 'chơi rồi' : 'chưa chơi'}</span>`).join(' ')}</p><button class="btn" data-quiz="${w}">Chơi ngay</button></div>`;
  const sum = ALL.reduce((a, x) => a + (q.done[x]?.c || 0), 0), all = ALL.every(x => q.done[x]);
  return `<div class="fboard">${ALL.map(x => { const d = q.done[x]; return `<div class="hb"><span>${h(who4(x))}</span><i><u style="width:${d ? d.c / d.n * 100 : 0}%"></u></i><b>${d ? `${+d.c} trên ${+d.n}` : 'chưa chơi'}</b></div>`; }).join('')}<p>${all ? `Cả nhà được ${sum} trên ${ALL.length * q.items.length} điểm tuần này.` : `Rủ ${ALL.filter(x => !q.done[x]).map(who4).join(', ')} chơi cho đủ nhà nha.`}</p></div>`;
}
function openQuiz(w) { const q = quizNow(); if (!q || q.done[w]) return; F5 = { w, k: q.w, qs: q.items.map(x => ({ q: x.c[0], a: x.c[1], op: mix(x.c), t: x.t })), i: 0, v: null, c: 0 }; return view === 'parent' ? render() : go('fam'); }
function quizHtml() {
  const q = F5.qs[F5.i];
  if (!q) return `<div class="lesson story"><h1>Đúng ${F5.c} trên ${F5.qs.length} câu</h1>${quizBoard(quizNow(), F5.w)}<p></p><button class="btn" data-a="fquit">Xong</button></div>`;
  return `<div class="lesson story"><button class="x" data-a="fquit">Thoát</button><p class="sub">Đố cả nhà, câu ${F5.i + 1} trên ${F5.qs.length}</p><h1>${h(q.q)}</h1>${opsOf(q.op, q.a, F5.v, 'fq')}${F5.v != null ? `<div class="fb ${F5.v === q.a ? 'ok' : ''}"><b>${F5.v === q.a ? 'Đúng rồi!' : `Đáp án: ${h(q.a)}`}</b><p>Trong chuyện "${h(q.t)}".</p><button class="btn" data-a="fnext">Tiếp</button></div>` : ''}</div>`;
}
V.fam = () => F5 ? quizHtml() : V.world();

// ----- Chiều cao, cân nặng. Con chỉ thấy lời động viên, phần nhận xét chỉ có trong Góc ba mẹ -----
// Chuẩn tăng trưởng WHO 5-19 tuổi, mốc từng năm từ 10 đến 19 tuổi. bmi: [L, M, S]. cao: [M, S].
const WHO = {bmi:{f:[[-1.4864,16.6133,0.12307],[-1.4606,17.2459,0.12748],[-1.4006,17.9966,0.13129],[-1.3195,18.8012,0.13445],[-1.2266,19.5647,0.137],[-1.1311,20.2125,0.13904],[-1.0368,20.7008,0.1407],[-0.9423,21.0367,0.14208],[-0.8462,21.2603,0.1433],[-0.7496,21.4269,0.14441]],m:[[-1.7407,16.4433,0.10566],[-1.7862,16.9392,0.1107],[-1.7751,17.5334,0.11522],[-1.7168,18.233,0.11898],[-1.6211,19.005,0.12191],[-1.4961,19.7744,0.12412],[-1.3529,20.4951,0.12579],[-1.1962,21.1423,0.12715],[-1.026,21.7077,0.12836],[-0.8419,22.1883,0.12948]]},cao:{f:[[138.6363,0.04614],[144.9929,0.04584],[151.2327,0.04523],[156.3748,0.04439],[159.789,0.04345],[161.6692,0.04255],[162.5156,0.04176],[162.8545,0.04109],[163.0595,0.04053],[163.1548,0.04009]],m:[[137.7795,0.04626],[143.1126,0.04703],[149.0807,0.04753],[156.0426,0.0476],[163.1816,0.04714],[168.958,0.04619],[172.8967,0.04495],[175.1609,0.04364],[176.1449,0.04241],[176.5432,0.04134]]}};
const bodyOf = k => { const o = {}; for (const e of [...EV].sort((a, b) => a.ts - b.ts)) if (e.kid === k && e.t === 'body' && e.d.h > 0 && e.d.w > 0) o[monday(e.d.date)] = { d: e.d.date, h: +e.d.h, w: +e.d.w }; return Object.values(o).sort((a, b) => a.d < b.d ? -1 : 1); };
const needBody = k => { const B = bodyOf(k), l = B[B.length - 1]; return !l || monday(l.d) < monday(ymd()); };
const bodyForm = k => { const B = bodyOf(k), l = B[B.length - 1]; return `<form data-f="body" data-k="${k}" class="form"><div class="f2"><p><label for="bh">Chiều cao (cm)</label><input id="bh" type="number" inputmode="decimal" step="0.1" min="100" max="210" required value="${l ? l.h : ''}"></p><p><label for="bw">Cân nặng (kg)</label><input id="bw" type="number" inputmode="decimal" step="0.1" min="15" max="150" required></p></div><button class="btn">Lưu số đo</button></form>`; };
V.body = () => `<div class="lesson"><button class="x" data-go="home">Thoát</button><h1>Đo cùng con mỗi tuần</h1><p>Mỗi người lớn theo nhịp riêng, không cần so với bạn. Số này để ba mẹ chăm con đúng cách.</p><ol><li>Bỏ giày, đứng sát tường, gót chân và lưng chạm tường, mắt nhìn thẳng.</li><li>Nhờ người khác đánh dấu và đo giúp.</li><li>Cân vào cùng một buổi mỗi tuần, mặc đồ nhẹ.</li></ol>${bodyForm(kid)}</div>`;
function whoAt(tab, m) { const i = (m - 120) / 12, a = Math.floor(i), f = i - a, T = tab; if (i < 0 || a > T.length - 1) return null; const x = T[a], y = T[Math.min(a + 1, T.length - 1)]; return x.map((v, j) => v + (y[j] - v) * f); }
function bodyCheck(k) {
  const B = bodyOf(k), l = B[B.length - 1], s = state(k).set; if (!l) return null;
  const R0 = { all: B, l, bmi: l.w / (l.h / 100) ** 2 };
  if (!/^\d{4}-\d\d$/.test(s.born || '')) return R0;
  const [y, m] = s.born.split('-').map(Number), age = (+l.d.slice(0, 4) - y) * 12 + (+l.d.slice(5, 7) - m), sex = s.sex || (k === 'k' ? 'm' : 'f');
  const b = whoAt(WHO.bmi[sex], age), c = whoAt(WHO.cao[sex], age); if (!b || !c) return { ...R0, age };
  const old = [...B].reverse().find(x => (dateOf(l.d) - dateOf(x.d)) / 864e5 >= 90);
  return { ...R0, age, zb: ((R0.bmi / b[1]) ** b[0] - 1) / (b[0] * b[2]), zc: (l.h / c[0] - 1) / c[1], mid: c[0], ok: [-2, 1].map(z => b[1] * (1 + b[0] * b[2] * z) ** (1 / b[0]) * (l.h / 100) ** 2), rate: old ? (l.h - old.h) / ((dateOf(l.d) - dateOf(old.d)) / 864e5) * 365 : null };
}
function bodyAdvice(k) {
  const X = bodyCheck(k), N = nameOf(k), W = report(k, addDays(ymd(), -6)), a = []; if (!X || X.zb == null) return a;
  if (X.zb > 2) a.push(`Cân nặng của ${N} đang ở mức cao so với chiều cao và tuổi (WHO xếp vào mức béo phì). Nên đưa con khám dinh dưỡng để có hướng dẫn riêng. Đừng cho con nhịn ăn hay tự ăn kiêng.`);
  else if (X.zb > 1) a.push(`Cân nặng của ${N} hơi cao so với chiều cao và tuổi (WHO xếp vào mức thừa cân). Giữ cân trong lúc con cao lên là đủ: thay nước ngọt bằng nước lọc, thêm rau, vận động mỗi ngày. Đừng cho con ăn kiêng.`);
  else if (X.zb < -2) a.push(`Cân nặng của ${N} đang thấp so với chiều cao và tuổi (WHO xếp vào mức gầy). Nên đưa con khám dinh dưỡng, và xem con có bỏ bữa hay mệt mỏi không.`);
  else a.push(`Cân nặng của ${N} nằm trong khoảng bình thường so với chiều cao và tuổi. Giữ nếp ăn đủ bữa và vận động như hiện tại.`);
  if (X.zc < -2) a.push(`Chiều cao của ${N} thấp hơn khoảng bình thường theo tuổi. Nên hỏi bác sĩ nhi để kiểm tra tăng trưởng.`);
  if (X.rate != null && X.rate < 4) a.push(`Vài tháng qua con cao thêm chậm, tính ra ${so(X.rate)} cm một năm. Đo lại cho chắc. Nếu vẫn vậy thì hỏi bác sĩ, riêng bé gái đã qua dậy thì lớn chậm lại là chuyện thường.`);
  const p = X.all[X.all.length - 2]; if (p && (dateOf(X.l.d) - dateOf(p.d)) / 864e5 <= 35 && X.l.w < p.w * 0.97) a.push(`${N} sụt ${so(p.w - X.l.w)} kg so với lần đo trước. Cân lại, rồi hỏi nhẹ xem con ăn uống và ngủ thế nào.`);
  const need = X.age >= 156 ? '8 đến 10' : '9 đến 12', ngu = W.hab.ngu || 0;
  a.push(`Ở tuổi này con cần ngủ ${need} tiếng mỗi đêm. ${ngu >= 5 ? `Tuần rồi con ngủ đúng giờ ${ngu} ngày, giữ như vậy nha.` : `Tuần rồi con chỉ đánh dấu ngủ đúng giờ ${ngu} trên 7 ngày, nên ưu tiên chỗ này trước.`}`);
  a.push(k === 'k' ? 'Con cần ít nhất 60 phút vận động mỗi ngày. Một buổi đá banh hoặc đạp xe là đủ, thêm nhảy dây hay leo trèo để chắc xương.' : 'Con cần ít nhất 60 phút vận động mỗi ngày. Rủ thêm bạn nhảy dây, cầu lông, đạp xe sẽ dễ giữ hơn tập một mình.');
  if (k === 'p' && (W.hab.sang || 0) < 4) a.push(`Con đánh dấu ăn sáng ${W.hab.sang || 0} trên 7 ngày. Để sẵn món con tự lấy được như trứng luộc, chuối, sữa thì con ít bỏ bữa hơn.`);
  return a;
}
function healthTab() {
  const s = state(pk).set, X = bodyCheck(pk), N = h(nameOf(pk)), kg = so, born = /^\d{4}-\d\d$/.test(s.born || '');
  return `${kidPick()}${X ? `<div class="figs"><p><b>${kg(X.l.h)}</b>cm, đo ngày ${dm(X.l.d)}</p><p><b>${kg(X.l.w)}</b>kg</p>${X.zb != null ? `<p><b>${X.zb > 2 ? 'Cao' : X.zb > 1 ? 'Hơi cao' : X.zb < -2 ? 'Thấp' : 'Bình thường'}</b>cân nặng theo chiều cao và tuổi</p><p><b>${kg(X.ok[0])}-${kg(X.ok[1])}</b>kg là khoảng bình thường với chiều cao này</p>` : ''}</div>` : `<p>${N} chưa có số đo nào. Trang sẽ nhắc con đo mỗi tuần, ba mẹ cũng nhập được ở dưới.</p>`}
  ${born ? '' : `<div class="note"><b>Cần tháng sinh để so với chuẩn</b><p>Nhập một lần. Thông tin này chỉ nằm trên máy của gia đình và trong Google của ba mẹ.</p></div>`}
  ${X && X.zb != null ? `<h2>Gợi ý chăm sóc</h2><ul>${bodyAdvice(pk).map(x => `<li>${h(x)}</li>`).join('')}</ul><p class="muted">Đừng nhận xét cân nặng trước mặt con. Trên trang của con chỉ có lời động viên, không có đánh giá này.</p>` : ''}
  <h2>Nhập số đo tuần này</h2>${bodyForm(pk)}
  ${X ? `<h2>Các lần đo</h2><div class="tblw"><table><thead><tr><th>Ngày</th><th>Cao (cm)</th><th>Nặng (kg)</th><th>Cao thêm</th></tr></thead><tbody>${X.all.map((x, i) => `<tr><td>${dm(x.d)}/${x.d.slice(0, 4)}</td><td>${kg(x.h)}</td><td>${kg(x.w)}</td><td>${i ? `${x.h >= X.all[i - 1].h ? '+' : ''}${kg(x.h - X.all[i - 1].h)}` : ''}</td></tr>`).reverse().slice(0, 30).join('')}</tbody></table></div><p class="muted">Chiều cao thay đổi rất ít trong một tuần, lệch dưới 1 cm thường là do cách đo.</p>` : ''}
  <h2>Thông tin để so với chuẩn</h2><form data-f="born" class="form"><div class="f2"><p><label for="bm">Tháng sinh</label><input id="bm" type="month" min="2007-01" max="2020-12" value="${h(s.born || '')}" placeholder="2014-05" pattern="[0-9]{4}-[0-9]{2}" required></p><p><label for="bs">Giới tính</label><select id="bs"><option value="m">Nam</option><option value="f" ${(s.sex || (pk === 'k' ? 'm' : 'f')) === 'f' ? 'selected' : ''}>Nữ</option></select></p></div><button class="btn alt">Lưu</button></form>
  <p class="srcs">So theo <a href="https://www.who.int/tools/growth-reference-data-for-5to19-years/indicators/bmi-for-age" target="_blank" rel="noopener noreferrer">chuẩn tăng trưởng WHO 5-19 tuổi</a>. Giờ ngủ theo <a href="https://www.cdc.gov/sleep/about/index.html" target="_blank" rel="noopener noreferrer">CDC</a>. Đây là gợi ý chung, không thay cho lời khuyên của bác sĩ.</p>`;
}

// ----- Phần học của ba mẹ -----
function studyTab() {
  if (C) return cardHtml(); if (F5) return quizHtml();
  const w = LS.get('nguoilon', 'b'), T = todayCards(w), S = seen(w), old = Object.keys(S).map(byId).filter(Boolean).reverse(), q = quizNow();
  return `<div class="tabs small">${['b', 'm'].map(x => `<button data-nl="${x}" aria-pressed="${w === x}">${WHOM[x]}</button>`).join('')}</div>
  <h2>Hôm nay ${WHOM[w].toLowerCase()} xem gì</h2><p>Mỗi mục khoảng 2 phút: một mục cho công việc, còn lại là chuyện các con cũng đang nghe.</p><div class="duo">${T.next.map(cardTile).join('') || '<p class="empty">Hôm nay xem đủ rồi. Nội dung mới nhất ngày ' + (isDate(NEWS.updated) ? dm(NEWS.updated) : '') + '.</p>'}</div>
  ${q ? `<h2>Đố cả nhà</h2>${quizBoard(q, w)}` : ''}<h2>Chuyện để nói với con</h2>${two(talkList)}
  ${T.more.length ? `<h2>Xem thêm</h2><div class="duo">${T.more.slice(0, 6).map(cardTile).join('')}</div>` : ''}
  ${old.length ? `<h2>Đã xem</h2><div class="tops">${old.map(x => `<button data-card="${h(x.id)}"><b>${h(x.t)}</b><span>${h(CAT[x.cat] || '')}</span></button>`).join('')}</div>` : ''}`;
}
// Gợi ý mở chuyện dựa trên điều con vừa nghe và cảm xúc con ghi
function talkList(k) {
  const from = addDays(ymd(), -3), S = Object.entries(seen(k)).filter(([, d]) => d.date >= from).reverse().map(([id, d]) => [byId(id), d]).filter(x => x[0]).slice(0, 3), D = Object.entries(state(k).days).filter(([d, x]) => d >= from && x.mood >= 3);
  return `${D.length ? '<p class="reply">Mấy hôm nay con có lúc buồn hoặc căng thẳng. Hỏi "hôm nay chuyện gì làm con mệt nhất?", nghe hết rồi hãy góp ý.</p>' : ''}${S.map(([x, d]) => `<article class="spot fine"><h3>${h(x.t)}</h3><p>${h(x.talk)}</p>${d.say ? `<p><b>Con viết:</b> "${h(d.say)}"</p>` : ''}</article>`).join('') || '<p>Mấy hôm nay con chưa nghe chuyện nào. Rủ con mở một chuyện rồi cùng đoán.</p>'}`;
}

// ----- Báo cáo tháng và năm -----
let per = 'w';
const mNum = i => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); return d; };
function span(p, off) {
  if (p === 'm') { const a = mNum(off), b = new Date(a.getFullYear(), a.getMonth() + 1, 0); return { from: ymd(a), n: b.getDate(), name: `Tháng ${a.getMonth() + 1}/${a.getFullYear()}` }; }
  const y = new Date().getFullYear() - off; return { from: `${y}-01-01`, n: Math.round((new Date(y + 1, 0, 1) - new Date(y, 0, 1)) / 864e5), name: `Năm ${y}` };
}
const pct = ([c, n]) => Math.round(c / n * 100);
function longView(k, p, off) {
  const A = span(p, off), B = span(p, off + 1), W = report(k, A.from, A.n), O = report(k, B.from, B.n), N = nameOf(k), a = [];
  const to = addDays(A.from, A.n - 1), last = to < ymd() ? to : ymd(), first = EV.filter(e => e.kid === k && e.t === 'session').reduce((m, e) => e.d.date < m ? e.d.date : m, '9999'), start = first > A.from ? first : A.from;
  const run = Math.max(1, Math.round((dateOf(last) - dateOf(start)) / 864e5) + 1), rate = W.active / run, old = p === 'm' ? 'tháng trước' : 'năm trước';
  if (!W.n) a.push(`Chưa có dữ liệu học của ${N} trong thời gian này.`);
  else {
    a.push(rate >= 0.6 ? `${N} học đều: ${W.active} trên ${run} ngày.` : `${N} học ${W.active} trên ${run} ngày. Đặt một giờ cố định mỗi ngày sẽ giúp con đều hơn.`);
    if (O.n >= 20 && W.n >= 20) { const x = pct([W.c, W.n]) - pct([O.c, O.n]); a.push(Math.abs(x) < 3 ? `Tỉ lệ đúng giữ ngang ${old}.` : x > 0 ? `Tỉ lệ đúng tăng ${x} điểm phần trăm so với ${old}.` : `Tỉ lệ đúng giảm ${-x} điểm phần trăm so với ${old}. Có thể do vào chủ đề khó hơn, xem mục còn yếu ở dưới.`); }
    const up = Object.keys(W.sub).filter(s => O.sub[s]?.[1] >= 10 && W.sub[s][1] >= 10).map(s => [SUBJ[s], pct(W.sub[s]) - pct(O.sub[s])]).sort((x, y) => y[1] - x[1])[0];
    if (up && up[1] >= 5) a.push(`Tiến bộ rõ nhất là môn ${up[0]}, tăng ${up[1]} điểm phần trăm. Khen con cụ thể chỗ này.`);
    if (W.strong.length) a.push(`Đang vững: ${W.strong.map(t => t.name).join(', ')}.`);
    if (W.weak.length) a.push(`Còn yếu: ${W.weak.map(t => `${t.name} (${t.p}%)`).join(', ')}.`);
  }
  const M = W.moods, sad = M.filter(m => m[1] >= 3).length;
  if (M.length >= 4) { const mid = Math.floor(M.length / 2), avg = L => L.reduce((s, x) => s + x[1], 0) / L.length, dif = avg(M.slice(mid)) - avg(M.slice(0, mid)); a.push(`Con ghi cảm xúc ${M.length} lần, ${M.filter(m => m[1] <= 1).length} lần vui, ${sad} lần buồn hoặc căng thẳng.${dif >= 0.6 ? ' Nửa sau con có vẻ nặng nề hơn nửa đầu, nên dành thời gian nói chuyện riêng.' : dif <= -0.6 ? ' Nửa sau con vui hơn nửa đầu.' : ''}`); }
  if (M.length >= 7 && sad / M.length >= 0.4) a.push('Số ngày buồn hoặc căng thẳng khá nhiều. Nếu kéo dài trên 2 tuần, con bỏ ăn, mất ngủ hoặc không muốn đi học, nên gặp giáo viên chủ nhiệm hoặc bác sĩ tâm lý.');
  if (W.cards.length) { const by = {}; W.cards.forEach(d => { const x = byId(d.id); if (x) by[CAT[x.cat]] = (by[CAT[x.cat]] || 0) + 1; }); const top = Object.entries(by).sort((x, y) => y[1] - x[1])[0]; a.push(`Con nghe ${W.cards.length} chuyện, nhớ lại đúng ${W.cards.filter(d => d.c).length}.${top && W.cards.length >= 5 ? ` Nhiều nhất là chủ đề ${top[0]}.` : ''}`); }
  const Bd = bodyOf(k).filter(x => x.d >= A.from && x.d <= to); if (Bd.length >= 2) a.push(`Cao thêm ${so(Bd[Bd.length - 1].h - Bd[0].h)} cm, cân nặng thay đổi ${so(Bd[Bd.length - 1].w - Bd[0].w)} kg.`);
  const G = []; if (p === 'm') for (let i = 0; i < A.n; i += 7) G.push([`${i + 1}-${Math.min(i + 7, A.n)}`, W.days.slice(i, i + 7)]); else for (let i = 0; i < 12; i++) G.push([`T${i + 1}`, W.days.filter(d => +d.d.slice(5, 7) === i + 1)]);
  return { A, W, a, G: G.map(([l, D]) => [l, D.reduce((s, x) => s + x.min, 0)]) };
}
const perTabs = () => `<div class="tabs small">${[['w', 'Tuần'], ['m', 'Tháng'], ['y', 'Năm']].map(([i, n]) => `<button data-per="${i}" aria-pressed="${per === i}">${n}</button>`).join('')}</div>`;
function saysHtml(W) { return `${W.notes.map(([d, t]) => `<p class="reply">Nhật ký ${dm(d)}: ${h(t)}</p>`).join('')}${W.cards.filter(d => d.say).map(d => `<p class="reply">${dm(d.date)}, về chuyện "${h(byId(d.id)?.t || 'đã nghe')}": ${h(d.say)}</p>`).join('')}` || '<p class="muted">Con chưa viết gì trong thời gian này.</p>'; }
function longHtml() {
  const { A, W, a, G } = longView(pk, per, wk), mx = Math.max(30, ...G.map(g => g[1]));
  return `${kidPick()}${perTabs()}<div class="row between"><button class="btn alt" data-wk="1">Trước đó</button><b>${A.name}</b><button class="btn alt" data-wk="-1" ${wk ? '' : 'disabled'}>Sau đó</button></div><div class="figs"><p><b>${W.active}</b>ngày học</p><p><b>${W.min}</b>phút học</p><p><b>${W.n ? pct([W.c, W.n]) : 0}%</b>đúng trên ${W.n} câu</p><p><b>${W.missions}</b>thử thách xong</p></div>
  <h2>Nhận xét</h2><ul>${a.map(x => `<li>${h(x)}</li>`).join('')}</ul>
  <h2>Số phút học theo ${per === 'm' ? 'tuần' : 'tháng'}</h2><div class="bars nho" style="grid-template-columns:repeat(${G.length},minmax(0,1fr))">${G.map(([l, v]) => `<div><em>${v || ''}</em><i style="height:${Math.max(2, v / mx * 76)}%" class="on"></i><span>${l}</span></div>`).join('')}</div>
  <h2>Theo môn</h2>${Object.entries(W.sub).map(([s, x]) => `<div class="hb"><span>${SUBJ[s] || ''}</span><i><u style="width:${pct(x)}%"></u></i><b>${pct(x)}% của ${x[1]} câu</b></div>`).join('') || '<p class="muted">Chưa có câu trả lời nào.</p>'}
  <h2>Suy nghĩ và cảm nhận của con</h2><p>${FACE.map((f, i) => { const n = W.moods.filter(m => m[1] === i).length; return n ? `<span class="chip">${f}: ${n} lần</span>` : ''; }).join(' ')}</p>${saysHtml(W)}<button class="btn" data-a="copylong">Sao chép báo cáo để gửi Zalo</button>`;
}
function longText() { const { A, W, a } = longView(pk, per, wk); return [`Báo cáo ${A.name.toLowerCase()} của ${nameOf(pk)}`, `Học ${W.active} ngày, ${W.min} phút, đúng ${W.c}/${W.n} câu.`, ...a.map(x => '- ' + x)].join('\n'); }

// ----- Nút bấm của phần này. Trả về true nếu đã xử lý -----
function nhaClick(d, b) {
  const sayTxt = () => (document.getElementById('csay')?.value || '').trim();
  const ro = view === 'parent';
  if (ro && !parentOk) return false;
  if (d.card) { openCard(ro ? LS.get('nguoilon', 'b') : kid, d.card); autoDoc(); return true; }
  if (d.quiz) { openQuiz(d.quiz); return true; }
  if (d.nl) { LS.set('nguoilon', d.nl); render(); return true; }
  if (d.per) { per = d.per; wk = 0; render(); return true; }
  if (d.cg != null && C) { C.g = C.go[+d.cg]; C.step = 0; render(); scrollTo(0, 0); autoDoc(); return true; }
  if (d.cc != null && C) { C.c = C.co[+d.cc]; render(); return true; }
  if (d.fq != null && F5) { const q = F5.qs[F5.i]; F5.v = q.op[+d.fq]; if (F5.v === q.a) F5.c++; render(); return true; }
  switch (d.a) {
    case 'cnext': C.step++; render(); scrollTo(0, 0); autoDoc(); return true;
    case 'cdoc': docCard(); return true;
    case 'ctudoc': LS.set(docKey(), !autoOn()); hush(); render(); return true;
    case 'cend': C.step++; render(); scrollTo(0, 0); autoDoc(); return true;
    case 'cquit': hush(); C = null; ro ? render() : go('home'); return true;
    case 'cdone': {
      hush(); const { w, x, g, c, t, old } = C;
      if (!old) { emit(w, 'card', { id: x.id, g: +(g === x.g[1]), c: +(c === x.c[1]), say: sayTxt(), sec: Math.min(300, Math.round((Date.now() - t) / 1000)) }); if (!ro) toast(Object.values(seen(w)).filter(d => d.date === ymd()).length <= 3 ? 'Con được thêm 2 sao!' : 'Hôm nay con đã nhận đủ sao phần này, nghe thêm cho vui nha'); }
      C = null; ro ? render() : go('home'); return true;
    }
    case 'fnext': F5.i++; F5.v = null; if (F5.i >= F5.qs.length) emit(F5.w, 'famq', { w: F5.k, c: F5.c, n: F5.qs.length }); render(); scrollTo(0, 0); return true;
    case 'fquit': F5 = null; ro ? render() : go('world'); return true;
    case 'copylong': copyText(longText(), b); return true;
  }
  return false;
}
function nhaSubmit(f, form, val) {
  if (f === 'body') {
    const k = view === 'parent' ? (parentOk ? pk : null) : kid, H = +val('bh').replace(',', '.'), W = +val('bw').replace(',', '.'); if (!k) return true;
    if (!(H >= 100 && H <= 210 && W >= 15 && W <= 150)) { toast('Số đo chưa hợp lý, xem lại giúp nha'); return true; }
    const B = bodyOf(k).filter(x => monday(x.d) < monday(ymd())), p = B[B.length - 1]; if (p && Math.abs(H - p.h) > 5 && form.dataset.sure !== String(H)) { form.dataset.sure = String(H); toast(`Lần trước là ${p.h} cm. Đo lại cho chắc, đúng rồi thì bấm Lưu lần nữa.`); return true; }
    const had = !needBody(k); emit(k, 'body', { h: Math.round(H * 10) / 10, w: Math.round(W * 10) / 10 });
    if (view === 'parent') { toast('Đã lưu số đo'); render(); } else { toast(p && H > p.h ? `Con cao thêm ${so(H - p.h)} cm rồi!` : had ? 'Đã sửa số đo tuần này' : 'Đã lưu, con được 5 sao!'); go('home'); }
    return true;
  }
  if (f === 'born' && view === 'parent' && parentOk) { if (!/^\d{4}-\d\d$/.test(val('bm'))) { toast('Nhập tháng sinh dạng 2014-05'); return true; } emit(pk, 'set', { v: { born: val('bm'), sex: val('bs') } }); toast('Đã lưu'); render(); return true; }
  return false;
}

render(); sync(); loadNews();
