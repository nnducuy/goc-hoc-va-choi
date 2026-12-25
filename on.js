// Bài đang học ở lớp, góc ôn thi và thi thử. Con tự mở khi cần. Điểm thi thử chỉ con thấy, ba mẹ chỉ biết chương nào cần đỡ thêm.

// ----- Lịch năm học. Ưu tiên bản mới trong moi.json (khóa lich), rồi tới bản dưới đây, rồi tới ước tính. -----
const LICH_NAM = { 2026: { t1: '2026-09-07', hk2: '2027-01-18', tet: ['2027-02-01', '2027-02-08'] } };
function lichNam(y) {
  const x = NEWS.lich?.[y] || LICH_NAM[y]; if (x) return x;
  let d = `${y}-09-05`; while (dateOf(d).getDay() !== 1) d = addDays(d, 1);
  return { t1: d, hk2: addDays(d, 19 * 7), tet: [addDays(d, 21 * 7), addDays(d, 22 * 7)] };
}
const cachTuan = (a, b) => Math.round((dateOf(a) - dateOf(b)) / 6048e5);
// Tuần học thứ mấy, từ 1 tới 35. Trước khai giảng là 0, hết năm học là 36.
function tuanSo(ngay = ymd()) {
  const L = lichNam(namHoc(dateOf(ngay))), m = monday(ngay);
  if (m < L.t1) return 0;
  if (m < L.hk2) return Math.min(18, cachTuan(m, L.t1) + 1);
  return Math.min(36, 19 + cachTuan(m, L.hk2) - L.tet.filter(t => t <= m).length);
}
const dangNghi = (ngay = ymd()) => { const w = tuanSo(ngay); return w < 1 || w > 35 || lichNam(namHoc(dateOf(ngay))).tet.includes(monday(ngay)); };
const coKho = k => !!KHO[lopCua(k)];
const theoNam = (k, key) => { const x = state(k).set[key]; return x && x.y === namHoc() ? x.v : null; };
// Chưa có kho của lớp mới thì mở hết kho cũ để xem lại
const tuanCua = k => coKho(k) ? Math.max(1, tuanSo() + (theoNam(k, 'lech') || 0)) : 36;
const moBai = (k, id) => { const L = LICH[id]; return !L || L[0] <= tuanCua(k); };
const chuongCua = (k, mon) => TOPICS[k].filter(t => !GOP.has(t[0]) && (!mon || t[1] === mon));
const MON = ['toan', 'van', 'anh', 'khtn', 'sudia', 'gdcd', 'tin', 'cn'];

// ----- Các đợt thi. thi: tuần thường thi, ct: phần chương trình thường ra -----
const KY = { gk1: { n: 'Giữa kỳ 1', thi: [9, 11], ct: [1, 8] }, ck1: { n: 'Cuối kỳ 1', thi: [17, 18], ct: [1, 17] }, gk2: { n: 'Giữa kỳ 2', thi: [26, 28], ct: [19, 26] }, ck2: { n: 'Cuối kỳ 2', thi: [34, 35], ct: [19, 34] } };
function khungThi(ky) {
  const { t1 } = lichNam(namHoc()), [a, b] = KY[ky].thi; let tu = '', den = '';
  for (let i = 0; i < 42; i++) { const m = addDays(t1, i * 7), w = tuanSo(m); if (w === a && !tu) tu = m; if (w === b) den = addDays(m, 5); }
  return [tu, den];
}
const kyNay = () => Object.keys(KY).find(k => ymd() <= khungThi(k)[1]) || 'ck2';
const ngayThi = (k, ky, mon) => (theoNam(k, 'thi') || {})[`${ky}:${mon}`] || '';
const cachNgay = d => Math.round((dateOf(d) - dateOf(ymd())) / 864e5);
// Còn mấy ngày tới môn thi gần nhất. Chưa có lịch thật thì tính theo khung thường gặp.
function sapThi(k) {
  const ky = kyNay(), co = MON.map(m => [m, ngayThi(k, ky, m)]).filter(x => x[1]), toi = co.filter(x => x[1] >= ymd()).sort((a, b) => a[1] < b[1] ? -1 : 1), [tu, den] = khungThi(ky);
  if (co.length && !toi.length && co.length >= 5) return { ky, con: 99, mon: [] };
  return { ky, tu, den, con: toi.length ? cachNgay(toi[0][1]) : Math.max(0, cachNgay(tu)), mon: toi.map(x => x[0]), that: !!toi.length };
}

// ----- Gợi ý hôm nay: ngày thường 5 phút, gần thi 10 tới 15 phút, ngày con mệt thì nghỉ -----
function phutHomNay(k) {
  const D = state(k).days[ymd()];
  if (!coKho(k) || dangNghi() || D?.mood >= 3) return 0;
  const { con } = sapThi(k);
  return con <= 7 ? 15 : con <= 14 ? 10 : new Date().getDay() ? 5 : 0;
}
function monHomNay(k) {
  const co = MON.filter(m => chuongCua(k, m).some(t => isOpen(k, t[0]))), T = (theoNam(k, 'tkb') || {})[new Date().getDay()] || [], S = sapThi(k), n = phutHomNay(k) > 5 ? 3 : 2;
  const ngay = Math.floor(dateOf(ymd()) / 864e5), xoay = co.map((_, i) => co[(ngay * 2 + i) % co.length]);
  return [...new Set([...(S.con <= 7 ? S.mon.slice(0, 1) : []), ...T.filter(m => co.includes(m)), ...xoay])].slice(0, n);
}
// Chương lớp đang dạy. Không có chương nào đúng tuần thì lấy chương vừa học gần nhất.
function dangHoc(k, mon) {
  const w = tuanCua(k), L = chuongCua(k, mon).filter(t => LICH[t[0]] && isOpen(k, t[0])), dung = L.filter(t => LICH[t[0]][0] <= w && w <= LICH[t[0]][1]);
  return dung.length ? dung : [...L].sort((a, b) => LICH[b[0]][1] - LICH[a[0]][1]).slice(0, 1);
}
function baiHomNay(k) {
  const phut = phutHomNay(k), mon = monHomNay(k);
  return { phut, mon, bai: mon.flatMap(m => dangHoc(k, m)), xong: !!state(k).days[ymd()]?.on };
}
function cauHomNay(k) {
  const B = baiHomNay(k), n = Math.round(Math.max(5, B.phut) * 1.2), S = state(k), out = [], them = q => { if (q && out.length < n && !out.some(o => o.q === q.q)) out.push(q); };
  // Chỗ lần trước chưa quen tới ngày gặp lại thì đi trước, nhiều nhất một phần ba
  Object.entries(S.box).filter(([, x]) => x.due <= ymd() && x.topic !== 'logic').sort((a, b) => a[1].due < b[1].due ? -1 : 1).slice(0, Math.floor(n / 3)).forEach(([key]) => them(makeQ(k, key)));
  for (let v = 0; v < 6 && out.length < n; v++) for (const t of B.bai) drawFrom(k, [t[0]], Math.ceil(n / B.bai.length)).forEach(them);
  return out;
}
function homeOn() {
  const B = baiHomNay(kid), T = sapThi(kid), o = [];
  if (B.phut && !B.xong && B.bai.length) o.push(`<button class="tile" data-o="homnay"><small>Ở lớp tuần này</small><b>${h(B.bai.slice(0, 2).map(t => t[2]).join(' · '))}</b><span>Chừng ${B.phut} phút, thích thì ghé</span></button>`);
  if (coKho(kid) && !dangNghi() && T.con <= 21) o.push(`<button class="tile" data-go="on"><small>Sắp tới ${KY[T.ky].n.toLowerCase()}</small><b>Góc ôn thi</b><span>Nhớ nhanh, thử sức, lúc nào cần thì vào</span></button>`);
  return o.length ? `<section class="duo world">${o.join('')}</section>` : '';
}

// ----- Tủ sách: hôm nay, góc ôn thi, rồi từng chương -----
const mucDo = (k, id) => { const [c, n] = state(k).topics[id] || [0, 0]; return n < 4 ? 0 : c / n >= 0.8 ? 2 : 1; };
const NHAN = ['chưa thử', 'đang quen', 'chắc rồi'];
V.more = () => {
  const B = baiHomNay(kid), S = sapThi(kid);
  return shell(`<h1>Tủ sách</h1><p>Lúc nào con tự muốn xem lại thì ghé. Không ai nhắc.</p><div class="duo">${B.bai.length && !dangNghi() ? `<button class="tile story" data-o="homnay"><small>Ở lớp tuần này</small><b>${h(B.bai.map(t => t[2]).join(' · '))}</b><span>${B.xong ? 'Hôm nay ghé rồi, muốn nữa thì cứ vào' : `Chừng ${B.phut || 5} phút`}</span></button>` : ''}<button class="tile story" data-go="on"><small>${KY[S.ky].n}</small><b>Góc ôn thi</b><span>Nhớ nhanh, luyện thử, thi thử</span></button></div>
  ${MON.map(m => { const L = chuongCua(kid, m).filter(t => isOpen(kid, t[0])); return L.length ? `<h2>${SUBJ[m]}</h2><div class="chips">${L.map(t => `<button class="chip" data-o="ch" data-id="${t[0]}">${h(t[2])}</button>`).join('')}</div>` : ''; }).join('')}`, 'play');
};
const theNho = id => (TEACH[id] || []).map(L => `<article class="nho"><h3>${fmt(L.t)}</h3><ul>${L.s.map(s => `<li>${fmt(s)}</li>`).join('')}</ul>${L.eg ? `<p><b>Ví dụ:</b> ${fmt(L.eg)}</p>` : ''}</article>`).join('') || (UNITS[kid].find(u => u.id === id)?.v || []).map(([en, vi]) => `<button class="chip" data-o="doc" data-en="${h(en)}"><b>${h(en)}</b> ${h(vi)}</button>`).join('');
// arg = { ids, t, ve }: xem nhanh một hay nhiều chương
V.nho = () => `<div class="lesson nhanh"><button class="x" data-o="ve" data-v="${arg.ve}">Quay lại</button><h1>${h(arg.t)}</h1>${arg.ids.map(id => { const t = TOPICS[kid].find(x => x[0] === id); return t ? `${arg.ids.length > 1 ? `<h2>${h(t[2])}</h2>` : ''}${theNho(id)}` : ''; }).join('')}${arg.ids.length === 1 ? `<p><button class="btn" data-topic="${arg.ids[0]}">Làm thử 6 câu</button></p>` : `<p><button class="btn" data-o="ve" data-v="${arg.ve}">Xong</button></p>`}</div>`;

// ----- Góc ôn thi -----
let ON = { ky: null, mon: null, bo: {} };
const kyOn = () => ON.ky || kyNay();
const trongKy = (k, ky, mon) => { const [a, b] = KY[ky].ct; return chuongCua(k, mon).filter(t => { const L = LICH[t[0]]; return L && L[0] <= b && L[1] > a; }); };
const daChon = (ky, mon) => trongKy(kid, ky, mon).filter(t => !ON.bo[ky + t[0]]);
const khoang = ky => { const [a, b] = khungThi(ky); return `${dm(a)} đến ${dm(b)}`; };
const dangDo = () => { const x = LS.get('thido', null); return x && x.w === kid && Date.now() - x.luc < 864e5 ? x : null; };
V.on = () => {
  const ky = kyOn(), D = dangDo();
  return shell(`<button class="x" data-go="more">Tủ sách</button><h1>Góc ôn thi</h1><div class="tabs small">${Object.keys(KY).map(x => `<button data-o="ky" data-v="${x}" aria-pressed="${x === ky}">${KY[x].n}</button>`).join('')}</div>
  <p>Các trường thường thi khoảng ${khoang(ky)}. Có lịch thật thì con ghi vào từng môn.</p>${D ? `<div class="note"><b>Đang làm dở đề ${SUBJ[D.mon]}</b><div class="row"><button class="btn" data-o="lamtiep">Làm tiếp</button><button class="x" data-o="boda">Bỏ đề này</button></div></div>` : ''}
  <div class="duo">${MON.map(m => { const L = trongKy(kid, ky, m), n = ngayThi(kid, ky, m), chac = L.filter(t => mucDo(kid, t[0]) === 2).length; return L.length ? `<button class="tile" data-o="mon" data-v="${m}"><b>${SUBJ[m]}</b><span>${n ? `Thi ngày ${dm(n)}` : `${L.length} phần`}${chac ? `, chắc ${chac}` : ''}</span></button>` : ''; }).join('')}</div>`, 'play');
};
V.onmon = () => {
  const ky = kyOn(), m = ON.mon, L = trongKy(kid, ky, m), C0 = daChon(ky, m), n = ngayThi(kid, ky, m), T = state(kid).thi.filter(x => x.mon === m && x.ky === ky && x.y === namHoc());
  return shell(`<button class="x" data-go="on">Góc ôn thi</button><h1>${SUBJ[m]}, ${KY[ky].n.toLowerCase()}</h1>
  <p>Chọn phần cô báo sẽ thi. Phần nào không thi thì chạm để bỏ ra.</p><div class="chuong">${L.map(t => { const on = !ON.bo[ky + t[0]], d = mucDo(kid, t[0]); return `<div><button class="chip ${on ? 'on' : ''}" aria-pressed="${on}" data-o="tick" data-id="${t[0]}">${h(t[2])}</button><em class="d${d}">${NHAN[d]}</em><button class="x" data-o="ch" data-id="${t[0]}" data-ve="onmon">Nhớ nhanh</button></div>`; }).join('')}</div>
  <div class="duo"><button class="tile" data-o="nhohet" ${C0.length ? '' : 'disabled'}><b>Nhớ nhanh cả phần này</b><span>Ý chính gom lại một trang</span></button><button class="tile" data-o="luyen" ${C0.length ? '' : 'disabled'}><b>Luyện 8 câu</b><span>Sai thì được giảng lại liền</span></button><button class="tile story" data-o="thi" data-v="nhanh" ${C0.length ? '' : 'disabled'}><b>Thử nhanh</b><span>10 câu, làm hết rồi mới xem đáp án</span></button><button class="tile story" data-o="thi" data-v="that" ${C0.length ? '' : 'disabled'}><b>Thi thử như thật</b><span>Đủ các phần giống đề ở trường, khoảng ${DE[m].ph} phút</span></button></div>
  ${T.length ? `<h2>Mấy lần con đã thử</h2><p>Chỗ này chỉ con thấy.</p><div class="lanthi">${T.slice(-8).map(x => `<p><b>${vn(x.diem)}</b><span>${dm(x.date)}<br>${x.kieu === 'that' ? 'như thật' : 'nhanh'}</span></p>`).join('')}</div>` : ''}
  <h2>Ngày thi thật</h2><label for="nt">Ngày cô báo thi ${SUBJ[m]}</label><input id="nt" type="date" data-nt="${ky}:${m}" value="${n}" class="ngan"><p class="muted">Câu hỏi ở đây do trang tự soạn theo chương trình, không phải đề của trường. Đề cương cô phát vẫn là số một.</p>`, 'play');
};

// ----- Thi thử. Cấu trúc theo mẫu đề Bộ GD&ĐT gợi ý ở Công văn 7991: trắc nghiệm, đúng sai, trả lời ngắn, tự luận -----
const DE = { toan: { ph: 90, tn: 12, ds: 2, ngan: 4, tl: 3 }, khtn: { ph: 90, tn: 12, ds: 2, ngan: 4, tl: 3 }, sudia: { ph: 90, tn: 12, ds: 4, ngan: 0, tl: 3 }, gdcd: { ph: 45, tn: 12, ds: 4, ngan: 0, tl: 2 }, tin: { ph: 45, tn: 12, ds: 4, ngan: 0, tl: 2 }, cn: { ph: 45, tn: 12, ds: 4, ngan: 0, tl: 2 }, anh: { ph: 60 }, van: { ph: 90 } };
const soNgan = a => { const m = /^([−-]?\d+(?:,\d+)?)\s?([^\d,.{}]{0,10})$/.exec(a); return m ? [m[1], m[2].trim()] : null; };
const doSo = s => { s = String(s).trim().replace(/[−–]/g, '-').replace(/\s/g, '').replace(/[^\d]+$/, ''); if (!/^-?\d+([.,]\d+)*$/.test(s)) return []; return [Number(s.replace(',', '.')), /^-?\d{1,3}(\.\d{3})+$/.test(s) ? Number(s.replace(/\./g, '')) : NaN]; };
const dungSo = (v, a) => { const x = Number(soNgan(a)[0].replace('−', '-').replace(',', '.')); return doSo(v).some(y => Math.abs(y - x) < 1e-9); };
// Kho câu của các chương, xáo đều. Phần mới học ở cuối kỳ được ra nhiều hơn.
function khoDe(ids, cuoi) {
  const S = state(kid), o = ids.map(id => {
    const L = keysOf(kid, id).filter(x => x[0] === 'b').map(x => [S.seen[x] || 0, Math.random(), x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => makeQ(kid, x[2])), g = [];
    if (GEN[id]) for (let i = 0; i < 40 && g.length < 10; i++) { const q = makeQ(kid, 'g:' + id); if (![...L, ...g].some(x => x.q === q.q)) g.push(q); }
    const Z = []; while (L.length || g.length) { if (g.length) Z.push(g.shift()); if (L.length) Z.push(L.shift()); }
    return { id, Z, w: cuoi && LICH[id][0] >= (cuoi === 1 ? 9 : 27) ? 2 : 1 };
  }), out = [];
  while (o.some(x => x.Z.length)) for (const x of shuffle([...o])) for (let i = 0; i < x.w && x.Z.length; i++) out.push(x.Z.shift());
  return out;
}
const goi = q => ({ k: q.key, tp: q.topic, q: q.q, a: q.a, ex: q.ex, ...(q.en ? { en: q.en } : {}) });
const caiTN = q => ({ loai: 'tn', ...goi(q), op: shuffle([q.a, ...q.w]), ...(q.auto ? { nghe: q.sp } : {}) });
function deNhanh(ids, cuoi) {
  if (ON.mon === 'anh') return [{ t: 'Chọn câu trả lời đúng', d: 10, L: cauAnh(ids, 10, q => !q.type && !q.auto).map(caiTN) }];
  return [{ t: 'Chọn câu trả lời đúng', d: 10, L: khoDe(ids, cuoi).slice(0, 10).map(caiTN) }];
}
function cauAnh(ids, n, loc) { const o = []; for (let i = 0; i < 400 && o.length < n; i++) { const id = ids[i % ids.length], q = makeQ(kid, pick(keysOf(kid, id))); if (q && loc(q) && !o.some(x => x.q === q.q && x.a === q.a || q.en && x.en === q.en)) o.push(q); } return o; }
const tuLuan = (ids, n) => { const o = []; for (let v = 0; v < 3; v++) for (const id of shuffle([...ids])) { const x = shuffle([...(TU_LUAN[id] || [])]).find(x => !o.some(y => y.q === x.q)); if (x && o.length < n) o.push({ loai: 'tl', tp: id, q: x.q, y: x.y }); } return o; };
function deThat(ids, mon, ky) {
  const cuoi = ky === 'ck1' ? 1 : ky === 'ck2' ? 2 : 0;
  if (mon === 'anh') {
    const nghe = voiceOK ? cauAnh(ids, 4, q => q.auto) : [], co = new Set(nghe.map(q => q.en)), tn = cauAnh(ids, 14, q => !q.type && !q.auto && !co.has(q.en));
    return [{ t: 'Nghe', g: 'Chạm nút để nghe, nghe lại mấy lần cũng được.', d: 1.5, L: nghe.map(caiTN) }, { t: 'Từ vựng và ngữ pháp', d: 4, L: tn.map(caiTN) }, { t: 'Viết từ', d: 2, L: cauAnh(ids, 6, q => q.type).map(q => ({ loai: 'tu', ...goi(q), hint: q.hint })) }, { t: 'Viết', g: 'Viết ra giấy. Nộp bài rồi con tự soát.', d: 2.5, L: tuLuan(ids, 1) }];
  }
  const K0 = khoDe(ids, cuoi);
  if (mon === 'van') {
    const D = DOC[khoLop(lopCua(kid))].filter(d => d.ky.includes(ky)), x = D[state(kid).thi.filter(t => t.mon === 'van' && t.ky === ky && t.kieu === 'that').length % D.length];
    return [{ t: 'Đọc hiểu', doc: { t: x.t, p: x.p }, d: 6, L: [...x.qs.map(q => ({ loai: 'tn', k: '', tp: ids[0], q: q.q, a: q.a, ex: q.ex, op: shuffle([q.a, ...q.w]) })), ...K0.slice(0, 3).map(caiTN)] }, { t: 'Viết', g: 'Viết ra giấy. Nộp bài rồi con tự soát.', d: 4, L: [{ loai: 'tl', tp: ids[ids.length - 1], q: x.de[0], y: x.de[1].split(';') }] }];
  }
  const C1 = DE[mon], dung = new Set(), lay = (n, f) => { const o = []; for (const q of K0) if (o.length < n && !dung.has(q) && f(q)) { o.push(q); dung.add(q); } return o; };
  const ngan = lay(C1.ngan, q => soNgan(q.a) && !/nào|sau đây|nhất/.test(q.q)), con = K0.length - ngan.length, nds = Math.min(C1.ds, Math.floor(con / 4 / 2.4)), nhom = [];
  // Mỗi câu đúng sai gồm 4 ý, ưu tiên cùng một chương
  for (let i = 0; i < nds; i++) { const dem = {}; K0.forEach(q => { if (!dung.has(q)) dem[q.topic] = (dem[q.topic] || 0) + 1; }); const tp = Object.keys(dem).filter(t => dem[t] >= 6 && !nhom.some(x => x.tp === t)).sort((a, b) => dem[b] - dem[a])[0], y = lay(4, q => !tp || q.topic === tp); if (y.length === 4) nhom.push({ loai: 'ds', tp: tp || y[0].topic, y: y.map(q => { const d = Math.random() < 0.5; return { ...goi(q), noi: d ? q.a : pick(q.w), d }; }) }); }
  const P = [{ t: 'Trắc nghiệm', d: 3, L: lay(C1.tn, () => true).map(caiTN) }, { t: 'Đúng hay sai', g: 'Mỗi ý là một câu hỏi kèm câu trả lời. Câu trả lời đó đúng hay sai?', d: C1.ngan ? 2 : nhom.length, L: nhom }, { t: 'Trả lời ngắn', g: 'Chỉ ghi số.', d: 2, L: ngan.map(q => ({ loai: 'ngan', ...goi(q), dv: soNgan(q.a)[1] })) }, { t: 'Tự luận', g: 'Làm ra giấy. Nộp bài rồi con tự soát theo từng ý.', d: 3, L: tuLuan(ids, C1.tl) }].filter(x => x.L.length);
  P[0].d += 10 - P.reduce((a, x) => a + x.d, 0);
  return P;
}
let TH = null;
const luuTH = () => { if (TH && !TH.xong) LS.set('thido', { ...TH, luc: Date.now() }); };
function moDe(kieu) {
  const ky = kyOn(), mon = ON.mon, ids = daChon(ky, mon).map(t => t[0]);
  TH = { w: kid, ky, mon, kieu, P: (kieu === 'that' ? deThat(ids, mon, ky) : deNhanh(ids, ky === 'ck1' ? 1 : ky === 'ck2' ? 2 : 0)).filter(p => p.L.length), tl: {}, sec: 0, xong: false };
  if (!TH.P.length) { TH = null; return toast('Phần này chưa đủ câu để ra đề.'); }
  luuTH(); go('thi');
}
const chamDS = n => [0, 0.1, 0.25, 0.5, 1][n];
// Phần đạt của một câu, từ 0 tới 1
function dat(x, v) {
  if (x.loai === 'tn') return v != null && x.op[v] === x.a ? 1 : 0;
  if (x.loai === 'tu') return norm(v || '') === norm(x.a) ? 1 : 0;
  if (x.loai === 'ngan') return v && dungSo(v, x.a) ? 1 : 0;
  if (x.loai === 'ds') return chamDS(x.y.filter((y, i) => (v || {})[i] != null && !!v[i] === y.d).length);
  return (v || []).length / x.y.length;
}
const cauTH = () => TH.P.flatMap((p, a) => p.L.map((x, b) => ({ x, p, id: a + '_' + b, v: TH.tl[a + '_' + b] })));
const diemTH = () => Math.round(cauTH().reduce((s, c) => s + dat(c.x, c.v) * c.p.d / c.p.L.length, 0) / TH.P.reduce((s, p) => s + p.d, 0) * 40) / 4;
const trongTH = () => cauTH().filter(c => c.x.loai !== 'tl' && (c.v == null || c.v === '' || c.x.loai === 'ds' && Object.keys(c.v).length < 4)).length;
const giayPhut = s => `${Math.floor(s / 60)}:${pad(s % 60)}`;
function cauHtml(c, so) {
  const { x, id, v } = c, D = `<p class="cau"><b>Câu ${so}.</b> ${x.loai === 'ds' ? '' : fmt(x.q)}</p>`;
  if (x.loai === 'tn') return `<article>${D}${x.nghe ? `<button class="btn alt" data-o="doc" data-en="${h(x.nghe)}">Nghe</button>` : ''}<div class="ops nhot">${x.op.map((o, i) => `<button data-o="tl" data-id="${id}" data-v="${i}" aria-pressed="${v === i}"><b>${'ABCD'[i]}</b> ${fmt(o)}</button>`).join('')}</div></article>`;
  if (x.loai === 'ds') return `<article>${D}${x.y.map((y, i) => `<div class="yds"><p>${'abcd'[i]}) ${fmt(y.q)} <b>${fmt(y.noi)}</b></p><span>${[[1, 'Đúng'], [0, 'Sai']].map(([z, t]) => `<button class="chip" data-o="ds" data-id="${id}" data-i="${i}" data-v="${z}" aria-pressed="${(v || {})[i] === z}">${t}</button>`).join('')}</span></div>`).join('')}</article>`;
  if (x.loai === 'tl') return `<article>${D}</article>`;
  return `<article>${D}<label for="i${id}">${x.loai === 'tu' ? `Gợi ý: ${h(x.hint)}` : `Đáp số${x.dv ? ` (${h(x.dv)})` : ''}`}</label><input id="i${id}" class="ngan" data-nhap="${id}" ${x.loai === 'ngan' ? 'inputmode="text"' : ''} autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" value="${h(v || '')}"></article>`;
}
V.thi = () => {
  if (!TH) return V.on();
  if (TH.xong) return kqHtml();
  let so = 0;
  if (TH.soat) return `<div class="lesson dethi"><h1>Tự soát phần làm ra giấy</h1><p>So bài của con với từng ý. Có ý nào thì chạm vào ý đó. Thật lòng thì mới biết mình đang ở đâu.</p>${cauTH().filter(c => c.x.loai === 'tl').map(c => `<article><p class="cau">${fmt(c.x.q)}</p><div class="habs">${c.x.y.map((y, i) => `<button data-o="y" data-id="${c.id}" data-i="${i}" aria-pressed="${(c.v || []).includes(i)}">${fmt(y)}</button>`).join('')}</div></article>`).join('')}<button class="btn" data-o="xemkq">Xem kết quả</button></div>`;
  return `<div class="lesson dethi"><header class="row between"><button class="x" data-o="nghithi">Để đó, làm sau</button><b id="dh">${giayPhut(TH.sec)}</b></header><h1>${SUBJ[TH.mon]}, ${KY[TH.ky].n.toLowerCase()}</h1><p>${TH.kieu === 'that' ? `Đề này ở trường làm khoảng ${DE[TH.mon].ph} phút. Quá giờ vẫn làm tiếp được.` : 'Làm thong thả, xong hết mới xem đáp án.'}</p>
  ${TH.P.map((p, a) => `<h2>${TH.P.length > 1 ? `Phần ${a + 1}. ` : ''}${p.t}${TH.kieu === 'that' ? ` (${vn(p.d)} điểm)` : ''}</h2>${p.g ? `<p>${p.g}</p>` : ''}${p.doc ? `<div class="docvan"><h3>${h(p.doc.t)}</h3>${p.doc.p.split('\n').map(s => `<p>${h(s)}</p>`).join('')}</div>` : ''}${p.L.map((x, b) => cauHtml({ x, id: a + '_' + b, v: TH.tl[a + '_' + b] }, ++so)).join('')}`).join('')}
  <button class="btn" data-o="nop">Nộp bài</button></div>`;
};
after.thi = () => { if (!TH || TH.xong || TH.soat) return; const iv = setInterval(() => { if (document.visibilityState !== 'visible') return; TH.sec++; const e = document.getElementById('dh'); if (e) e.textContent = giayPhut(TH.sec); if (TH.sec % 15 === 0) luuTH(); }, 1000); clean = () => { clearInterval(iv); luuTH(); }; };
function xongThi() {
  const ct = {}, r = [], cong = (t, d, n = 1) => { const x = ct[t] ??= [0, 0]; x[0] += d; x[1] += n; };
  for (const { x, v } of cauTH()) {
    if (x.loai === 'ds') x.y.forEach((y, i) => { const ok = (v || {})[i] != null && !!v[i] === y.d; cong(y.tp, +ok); r.push([y.k, +ok, TH.mon, y.tp]); });
    else { const d = dat(x, v); cong(x.tp, d); if (x.k) r.push([x.k, +(d === 1), TH.mon, x.tp]); }
  }
  for (const t in ct) ct[t][0] = Math.round(ct[t][0] * 10) / 10;
  TH.diem = diemTH(); TH.ct = ct; TH.truoc = state(kid).thi.filter(x => x.mon === TH.mon && x.ky === TH.ky && x.kieu === TH.kieu && x.y === namHoc()).pop();
  // Câu máy tự ra số thì không gặp lại y hệt, nên ghi theo chủ đề
  emit(kid, 'session', { st: null, thi: 1, sec: Math.min(TH.sec, 7200), r });
  emit(kid, 'thi', { y: namHoc(), ky: TH.ky, mon: TH.mon, kieu: TH.kieu, diem: TH.diem, ct, sec: TH.sec });
  TH.xong = true; TH.soat = false; LS.set('thido', null); go('thi');
}
function kqHtml() {
  const L = Object.entries(TH.ct).map(([t, [c, n]]) => ({ t, p: c / n, c, n })).sort((a, b) => a.p - b.p), yeu = L.filter(x => x.p < 0.7), chac = L.filter(x => x.p >= 0.8), d = TH.truoc ? TH.diem - TH.truoc.diem : 0, giang = x => { if (!TEACH[x.tp] && !x.en) return ''; const l = lessonOf({ ...x, topic: x.tp }); return `<details><summary>Giảng lại</summary><ul>${l.s.map(s => `<li>${fmt(s)}</li>`).join('')}</ul></details>`; };
  let so = 0;
  const dong = cauTH().map(({ x, v }) => { so++;
    if (x.loai === 'tl') return '';
    if (x.loai === 'ds') return x.y.map((y, i) => (v || {})[i] != null && !!v[i] === y.d ? '' : `<article class="spot"><p><b>Câu ${so}${'abcd'[i]}.</b> ${fmt(y.q)} ${fmt(y.noi)}</p><p>${y.d ? 'Ý này đúng.' : `Ý này sai. Đúng ra là: ${fmt(y.a)}`} ${fmt(y.ex)}</p>${giang(y)}</article>`).join('');
    return dat(x, v) === 1 ? '' : `<article class="spot"><p><b>Câu ${so}.</b> ${fmt(x.q)}</p><p>Con trả lời: ${v == null || v === '' ? 'để trống' : fmt(x.loai === 'tn' ? x.op[v] : v)}<br>Đáp án: <b>${fmt(x.a)}</b></p><p>${fmt(x.ex)}</p>${giang(x)}</article>`;
  }).join('');
  return `<div class="lesson dethi"><p class="sub">${SUBJ[TH.mon]}, ${KY[TH.ky].n.toLowerCase()}, làm ${giayPhut(TH.sec)}</p><p class="diem"><b>${vn(TH.diem)}</b> trên 10</p><p>${TH.truoc ? d > 0 ? `Hơn lần trước ${vn(Math.round(d * 100) / 100)}.` : d < 0 ? `Lần trước ${vn(TH.truoc.diem)}. Đề mỗi lần mỗi khác, lên xuống là bình thường.` : 'Bằng lần trước.' : 'Đây là lần đầu, lấy làm mốc để so với lần sau.'} Chỉ con thấy số này.</p>
  ${chac.length ? `<h2>Chỗ con đã chắc</h2><p>${chac.map(x => `<span class="chip on">${h(topicName(kid, x.t))}</span>`).join(' ')}</p>` : ''}${yeu.length ? `<h2>Nên ghé lại trước khi thi</h2><div class="duo">${yeu.slice(0, 4).map(x => `<button class="tile" data-o="ch" data-id="${x.t}" data-ve="onmon"><b>${h(topicName(kid, x.t))}</b><span>Nhớ nhanh rồi làm thử lại</span></button>`).join('')}</div>` : ''}
  ${dong ? `<h2>Xem lại câu chưa đúng</h2>${dong}` : '<p class="reply">Không sai câu nào!</p>'}<div class="row"><button class="btn" data-o="ve" data-v="onmon">Xong</button>${TH.khoe ? '' : '<button class="btn alt" data-o="khoe">Khoe cả nhà</button>'}</div></div>`;
}

// ----- Phần của ba mẹ -----
const GIUP = {
  toan: 'Nhờ con giảng lại một bài cho ba mẹ nghe. Giảng được là hiểu.', van: 'Hỏi con thích nhân vật nào trong truyện đang học và vì sao. Nói ra được thì viết dễ hơn.', anh: 'Dán vài từ tiếng Anh lên đồ vật trong nhà, thi nhau gọi tên lúc ăn cơm.', khtn: 'Tìm một thứ trong bếp hoặc ngoài sân giống bài đang học rồi hỏi con vì sao nó như vậy.', sudia: 'Mở bản đồ hoặc một đoạn phim ngắn về chỗ đó, để con làm người kể.', gdcd: 'Kể một chuyện có thật ở chỗ làm rồi hỏi con sẽ xử lý sao.', tin: 'Nhờ con chỉ ba mẹ một việc trên máy.', cn: 'Rủ con làm chung một món hoặc sửa một thứ nhỏ trong nhà.',
};
// Chương con làm thử nhiều mà chưa quen, chỉ tính năm học này
const canDo = k => chuongCua(k).map(t => ({ id: t[0], mon: t[1], ten: t[2], x: state(k).topics[t[0]] || [0, 0] })).filter(t => t.x[1] >= 5 && t.x[0] / t.x[1] < 0.65).sort((a, b) => a.x[0] / a.x[1] - b.x[0] / b.x[1]);
function lopHtml(k) {
  const N = h(nameOf(k)), l = lopCua(k), S = sapThi(k), B = baiHomNay(k), C2 = canDo(k), w = tuanSo();
  if (!coKho(k)) return `<h2>Ở lớp</h2><p>${N} đã lên lớp ${l}. Bài lớp ${l} đang được soạn, trong lúc chờ Tủ sách mở hết bài lớp ${khoLop(l)} để con xem lại.</p>`;
  const T = state(k).thi.filter(x => x.ky === S.ky && x.y === namHoc()), mon = [...new Set(T.map(x => SUBJ[x.mon]))];
  return `<h2>${dangNghi() ? `Lớp ${l}, đang nghỉ` : `Lớp ${l}, khoảng tuần học ${w}`}</h2>${dangNghi() ? '' : `<div class="tuanlop">${MON.map(m => { const L = dangHoc(k, m); return L.length ? `<p><b>${SUBJ[m]}</b>${h(L.map(t => t[2]).join(', '))}</p>` : ''; }).join('')}</div><p class="muted">Ước tính theo khung năm học chung và phân phối chương trình phổ biến. Lệch với lớp thì chỉnh trong Cài đặt.</p>`}
  <p>${B.phut ? `Hôm nay trang gợi ý chừng ${B.phut} phút: ${B.mon.map(m => SUBJ[m]).join(', ')}. ${B.xong ? `${N} đã ghé.` : `${N} chưa ghé, không cần nhắc.`}` : 'Hôm nay trang để con nghỉ, không gợi ý bài.'}</p>
  ${S.tu ? `<p><b>${KY[S.ky].n}</b> ${S.that ? `gần nhất là ngày ${dm(addDays(ymd(), S.con))} (${S.mon.map(m => SUBJ[m])[0]})` : `thường rơi vào ${khoang(S.ky)}, chờ lịch của trường`}. ${mon.length ? `Con đã tự thi thử ${mon.join(', ')}.` : 'Con chưa thi thử môn nào.'}</p>` : ''}
  ${C2.length ? `<h3>Chỗ con đang cần đỡ thêm</h3>${C2.slice(0, 3).map(t => `<article class="spot"><h3>${h(t.ten)}</h3><p>${SUBJ[t.mon]}. Trang đã giảng lại và sẽ cho con gặp lại vài lần nữa.</p><p><b>Ba mẹ giúp được gì:</b> ${GIUP[t.mon]}</p></article>`).join('')}` : ''}<p class="muted">Điểm thi thử chỉ con thấy, để con dám thử và dám sai. Muốn khoe thì con tự bấm.</p>`;
}
const caiLop = () => {
  const T = theoNam(pk, 'tkb') || {}, l = theoNam(pk, 'lech') || 0, ky = kyNay();
  return `<details><summary>Thời khóa biểu và lịch thi</summary><p>Có thời khóa biểu thì gợi ý mỗi ngày đúng môn con học hôm đó. Để trống thì trang tự xoay vòng các môn.</p>${[1, 2, 3, 4, 5, 6].map(d => `<h3>Thứ ${d + 1}</h3><div class="chips">${MON.map(m => `<button class="chip ${T[d]?.includes(m) ? 'on' : ''}" aria-pressed="${!!T[d]?.includes(m)}" data-o="tkb" data-d="${d}" data-v="${m}">${SUBJ[m]}</button>`).join('')}</div>`).join('')}
  <label for="lech">Lớp con dạy so với lịch chung</label><select id="lech">${[[-2, 'Chậm hơn 2 tuần'], [-1, 'Chậm hơn 1 tuần'], [0, 'Đúng lịch'], [1, 'Nhanh hơn 1 tuần'], [2, 'Nhanh hơn 2 tuần']].map(([v, n]) => `<option value="${v}" ${v === l ? 'selected' : ''}>${n}</option>`).join('')}</select>
  <h3>Lịch thi ${KY[ky].n.toLowerCase()}</h3><div class="f2">${MON.map(m => `<p><label for="nt-${m}">${SUBJ[m]}</label><input id="nt-${m}" type="date" data-nt="${ky}:${m}" value="${ngayThi(pk, ky, m)}"></p>`).join('')}</div></details>`;
};

// ----- Nút bấm -----
const aiDang = () => view === 'parent' ? (parentOk ? pk : null) : kid;
const datNam = (k, key, v) => emit(k, 'set', { v: { [key]: { y: namHoc(), v } } });
function onClick(d, b) {
  if (!d.o) return false;
  switch (d.o) {
    case 'homnay': startQuiz(null, cauHomNay(kid), 'Ở lớp tuần này'); if (Q && view === 'quiz') Q.on = 1; return true;
    case 'ch': go('nho', { ids: [d.id], t: topicName(kid, d.id), ve: d.ve || 'more' }); return true;
    case 've': hush(); if (d.v === 'onmon' && !ON.mon) d.v = 'on'; TH = TH?.xong ? null : TH; go(d.v); return true;
    case 'doc': say(d.en); return true;
    case 'ky': ON.ky = d.v; giuCho(); return true;
    case 'mon': ON.mon = d.v; go('onmon'); return true;
    case 'tick': { const x = kyOn() + d.id; ON.bo[x] = !ON.bo[x]; giuCho(); return true; }
    case 'nhohet': go('nho', { ids: daChon(kyOn(), ON.mon).map(t => t[0]), t: `${SUBJ[ON.mon]}: nhớ nhanh`, ve: 'onmon' }); return true;
    case 'luyen': { const L = shuffle(daChon(kyOn(), ON.mon).map(t => t[0])), o = []; for (let v = 0; v < 5 && o.length < 8; v++) for (const id of L) for (const q of drawFrom(kid, [id], Math.ceil(8 / L.length))) if (o.length < 8 && !o.some(x => x.q === q.q)) o.push(q); startQuiz(null, o, SUBJ[ON.mon]); if (Q) Q.ve = 'onmon'; return true; }
    case 'thi': if (dangDo() && !b.dataset.sure) { b.dataset.sure = 1; b.querySelector('span').textContent = 'Đang có đề làm dở. Chạm lần nữa để bỏ đề đó và làm đề mới'; return true; } moDe(d.v); return true;
    case 'lamtiep': TH = dangDo(); if (TH) { ON.ky = TH.ky; ON.mon = TH.mon; go('thi'); } return true;
    case 'boda': LS.set('thido', null); render(); return true;
    case 'nghithi': luuTH(); toast('Đã cất đề. Trong hôm nay quay lại Góc ôn thi là làm tiếp được.'); go('on'); return true;
    case 'tl': case 'ds': {
      const n = +d.v; if (d.o === 'tl') TH.tl[d.id] = n; else TH.tl[d.id] = { ...TH.tl[d.id], [d.i]: n };
      b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); luuTH(); return true;
    }
    case 'nop': { const n = trongTH(); if (n && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = `Còn ${n} câu trống. Chạm lần nữa để nộp`; return true; } if (cauTH().some(c => c.x.loai === 'tl')) { TH.soat = true; luuTH(); go('thi'); } else xongThi(); return true; }
    case 'y': { const L = TH.tl[d.id] || [], i = +d.i; TH.tl[d.id] = L.includes(i) ? L.filter(x => x !== i) : [...L, i]; b.setAttribute('aria-pressed', TH.tl[d.id].includes(i)); luuTH(); return true; }
    case 'xemkq': xongThi(); return true;
    case 'khoe': emit(kid, 'feat', { n: `thi thử ${SUBJ[TH.mon]} được ${vn(TH.diem)}` }); TH.khoe = 1; toast('Đã khoe cả nhà'); b.remove(); return true;
    case 'tkb': { const W = aiDang(); if (!W || view !== 'parent') return true; const T = { ...(theoNam(W, 'tkb') || {}) }, L = T[d.d] || []; T[d.d] = L.includes(d.v) ? L.filter(x => x !== d.v) : [...L, d.v]; datNam(W, 'tkb', T); const on = T[d.d].includes(d.v); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); return true; }
  }
  return false;
}
document.addEventListener('input', e => { const i = e.target.dataset?.nhap; if (i && TH) { TH.tl[i] = e.target.value.slice(0, 40); luuTH(); } });
document.addEventListener('change', e => {
  const t = e.target, W = aiDang(); if (!W) return;
  if (t.dataset?.nt) { if (t.value && !isDate(t.value)) return; const L = { ...(theoNam(W, 'thi') || {}) }; if (t.value) L[t.dataset.nt] = t.value; else delete L[t.dataset.nt]; datNam(W, 'thi', L); toast(t.value ? 'Đã ghi ngày thi' : 'Đã bỏ ngày thi'); }
  if (t.id === 'lech' && view === 'parent') { datNam(W, 'lech', +t.value); toast('Đã lưu'); }
});
