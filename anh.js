// Góc tiếng Anh: mỗi ngày 15 phút, chia thành từng chặng ngắn khoảng 5 phút trộn nghe, nói, từ, ngữ pháp, đọc, trò chuyện.
// Kết quả là sự kiện `anh`: {k:'kq', sec, r:[[phần, khóa, cấp, đúng]], th} hoặc {k:'dv', lv}. Máy tự chọn cấp và phần đang yếu.
const DV_ANH = { tu: 'Từ vựng', nghe: 'Nghe', noi: 'Nói', np: 'Ngữ pháp', doc: 'Đọc hiểu' };
const MUC_ANH = ['', 'Mới bắt đầu (A1)', 'Vững A1', 'Đang lên A2', 'Vững A2', 'Đang lên B1', 'B1 tiến tới B2'];
const tachAnh = (t, lv, ai) => t.split('\n').map(l => { const [e, vi, nv] = l.split(' ~ '), m = e.match(/\[(.+?)\]/); return { w: m[1], k: m[1].toLowerCase(), lv: +lv, ai, en: e.replace(/[[\]]/g, ''), ho: e.replace(/\[.+?\]/, '___'), vi, nv }; });
const CAU = [...Object.entries(CAU_TXT).flatMap(([l, t]) => tachAnh(t, l, '')), ...Object.entries(CAU_LON).flatMap(([w, o]) => Object.entries(o).flatMap(([l, t]) => tachAnh(t, l, w)))];
const cauCua = w => CAU.filter(x => !x.ai || x.ai === w), cauKhoa = k => CAU.find(x => x.k === k);
const mucGiay = w => (nho(w) ? +state(w).set.anhMin || 15 : 10) * 60;
const xungA = w => nho(w) ? 'con' : 'mình';

// ----- Gộp kết quả của một người -----
let NHO_ANH = {};
function anhTT(w) {
  const key = EV.length + (EV[EV.length - 1]?.id || ''); if (NHO_ANH.key !== key) NHO_ANH = { key }; if (NHO_ANH[w]) return NHO_ANH[w];
  const goc = nho(w) ? (lopCua(w) >= 7 ? 2 : 1) : 2, S = { ngay: {}, d: Object.fromEntries(Object.keys(DV_ANH).map(k => [k, (goc - 1) * 100 + 30])), hop: {}, np: {}, dem: { noi: 0, thoai: 0, doc: 0 }, lam: {}, daDo: false };
  for (const e of sortEV()) {
    if (e.kid !== w || e.t !== 'anh') continue; const d = e.d;
    if (d.k === 'dv') { S.daDo = true; for (const k in S.d) S.d[k] = (Math.min(6, Math.max(1, d.lv)) - 1) * 100 + 20; continue; }
    const N = S.ngay[d.date] ??= { sec: 0, c: 0, n: 0 }; N.sec += d.sec || 0; if (d.th) { S.lam[d.th] = d.date; if (d.th[0] === 't') S.dem.thoai++; if (d.th[0] === 'd') S.dem.doc++; }
    for (const [p, k, lv, ok] of d.r || []) {
      N.n++; if (ok) N.c++; if (p === 'noi' && ok) S.dem.noi++;
      if (S.d[p] != null) { const muc = Math.floor(S.d[p] / 100) + 1; S.d[p] = Math.max(0, Math.min(599, S.d[p] + (ok ? (lv >= muc ? 1.2 : 0.3) : lv <= muc ? -3 : -0.8))); }
      if (p === 'np') { (S.np[k] ??= []).push(ok ? 1 : 0); if (S.np[k].length > 10) S.np[k].shift(); }
      else if (cauKhoa(k)) { const x = S.hop[k] ??= { b: 0, due: d.date }; if (!ok) Object.assign(x, { b: 0, due: addDays(d.date, 1) }); else if (d.date >= x.due) { x.b++; x.due = addDays(d.date, [1, 3, 7, 16, 35][Math.min(x.b, 5) - 1]); } }
    }
  }
  const g = mucGiay(w), xong = Object.keys(S.ngay).filter(d => S.ngay[d].sec >= g).sort(); S.xong = xong.length; S.ngayXong = new Set(xong);
  // Chuỗi ngày: mỗi tuần được nghỉ một ngày mà không đứt, để khỏi áp lực
  let dai = 0, max = 0, truoc = null, nghi = null; for (const d of xong) { const c = truoc ? Math.round((dateOf(d) - dateOf(truoc)) / 864e5) : 1; if (c === 1) dai++; else if (c === 2 && (!nghi || (dateOf(d) - dateOf(nghi)) / 864e5 >= 7)) { dai++; nghi = d; } else { dai = 1; nghi = null; } truoc = d; max = Math.max(max, dai); }
  S.chuoiMax = max; S.chuoi = truoc && truoc >= addDays(ymd(), -2) ? dai : 0;
  S.thuoc = Object.values(S.hop).filter(x => x.b >= 3).length; S.quen = Object.keys(S.hop).length;
  S.lv = Object.fromEntries(Object.entries(S.d).map(([k, v]) => [k, Math.floor(v / 100) + 1])); S.muc = Math.max(1, Math.floor(Object.values(S.d).reduce((a, x) => a + x, 0) / 500) + 1);
  S.yeu = Object.entries(S.np).filter(([k, L]) => NP[k] && L.length >= 3 && L.reduce((a, x) => a + x, 0) / L.length < 0.7).sort((a, b) => a[1].reduce((s, x) => s + x, 0) / a[1].length - b[1].reduce((s, x) => s + x, 0) / b[1].length).map(x => x[0]);
  return NHO_ANH[w] = S;
}
const giayNay = w => anhTT(w).ngay[ymd()]?.sec || 0;
const anhXong = w => giayNay(w) >= mucGiay(w);
// Huy chương tiếng Anh: [mã, tên, đang có, mốc, có quà]
const huyAnh = w => { const S = anhTT(w); return [['tan1', 'Ngày tiếng Anh đầu tiên', S.xong, 1], ['tan7', '7 ngày tiếng Anh', S.xong, 7, 1], ['tan30', '30 ngày tiếng Anh', S.xong, 30, 1], ['tan100', '100 ngày tiếng Anh', S.xong, 100, 1], ['tan200', '200 ngày tiếng Anh', S.xong, 200, 1], ['tac7', 'Giữ nhịp 7 ngày liền', S.chuoiMax, 7], ['tac30', 'Giữ nhịp 30 ngày liền', S.chuoiMax, 30, 1], ['taw30', '30 từ nhớ chắc', S.thuoc, 30], ['taw100', '100 từ nhớ chắc', S.thuoc, 100, 1], ['taw200', '200 từ nhớ chắc', S.thuoc, 200, 1], ['tas50', '50 câu nói thành tiếng', S.dem.noi, 50, 1], ['tas300', '300 câu nói thành tiếng', S.dem.noi, 300, 1], ['tat10', '10 cuộc trò chuyện', S.dem.thoai, 10, 1], ['tal3', 'Chạm mức A2', S.muc, 3, 1], ['tal5', 'Chạm mức B1', S.muc, 5, 1]]; };

// ----- Giọng đọc và thu âm -----
const cham = { r: 0.9 };
function noiAnh(t, xong, r = cham.r, giong = 'en-GB') { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = giong; u.rate = r; if (xong) u.onend = xong; speechSynthesis.speak(u); } catch {} }
const THU = { m: null, url: null, t: 0, kq: null, loi: '' };
const coThu = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
function boThu() { clearTimeout(THU.t); if (THU.m && THU.m.state !== 'inactive') { THU.m.onstop = null; THU.m.stop(); } THU.s?.getTracks().forEach(x => x.stop()); if (THU.url) URL.revokeObjectURL(THU.url); try { THU.nd?.abort(); } catch {} Object.assign(THU, { m: null, s: null, url: null, kq: null, loi: '', nd: null }); }
async function thu(giay = 20) {
  if (THU.m) return void THU.m.stop(); boThu(); hush(); const luc = AH;
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true }); if (AH !== luc) return s.getTracks().forEach(x => x.stop());
    const m = new MediaRecorder(s), L = []; Object.assign(THU, { m, s }); m.ondataavailable = e => L.push(e.data);
    m.onstop = () => { clearTimeout(THU.t); s.getTracks().forEach(x => x.stop()); THU.m = THU.s = null; THU.url = URL.createObjectURL(new Blob(L, { type: m.mimeType || 'audio/mp4' })); veAnh(); };
    m.start(); THU.t = setTimeout(() => THU.m?.stop(), giay * 1000);
  } catch { THU.loi = 'Máy chưa cho dùng micro. Cứ đọc to theo mẫu rồi tự chấm cũng được.'; }
  veAnh();
}
// Máy chấm phát âm: chỉ khi ba mẹ bật, vì giọng nói sẽ gửi tới dịch vụ nhận giọng của Apple hoặc Google
const NhanGiong = window.SpeechRecognition || window.webkitSpeechRecognition;
const chamNoi = () => !!NhanGiong && LS.get('chamnoi', false);
const chuTron = s => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
function soGiong(mau, nghe) { const N = chuTron(nghe), L = []; let j = 0; for (const c of chuTron(mau)) { const i = N.indexOf(c, j); if (i >= 0 && i - j < 4) { L.push([c, 1]); j = i + 1; } else L.push([c, 0]); } return { L, p: L.length ? L.filter(x => x[1]).length / L.length : 0, nghe }; }
function chamGiong(mau) {
  hush(); try { THU.nd?.abort(); } catch {} const n = new NhanGiong(), luc = AH; THU.nd = n; n.lang = 'en-US'; n.maxAlternatives = 3; let co = false;
  n.onresult = e => { co = true; if (AH !== luc) return; THU.kq = [...e.results[0]].map(x => soGiong(mau, x.transcript)).sort((a, b) => b.p - a.p)[0]; veAnh(); };
  n.onerror = () => { THU.loi = 'Máy chưa nghe được. Nói to, gần máy hơn, hoặc thu âm rồi tự nghe lại.'; }; n.onend = () => { THU.nd = null; if (!co && AH === luc) { THU.loi ||= 'Máy chưa nghe được, thử lại nha.'; veAnh(); } };
  THU.loi = ''; n.start(); veAnh();
}

// ----- Đặt câu hỏi -----
const khacNghia = (x, w, f, n = 3) => { const L = shuffle(cauCua(w).filter(y => y.k !== x.k && Math.abs(y.lv - x.lv) <= 1)), out = []; for (const y of L) { const v = f(y); if (v !== f(x) && !out.includes(v)) out.push(v); if (out.length === n) break; } return out; };
const DAT = {
  moi: x => ({ t: 'moi', x }),
  nghia: (x, w) => Math.random() < 0.5 ? { t: 'chon', p: 'tu', k: x.k, lv: x.lv, h: `"${x.w}" nghĩa là gì?`, a: x.nv, o: shuffle([x.nv, ...khacNghia(x, w, y => y.nv)]), sp: x.w, ex: `${x.en} (${x.vi})` } : { t: 'chon', p: 'tu', k: x.k, lv: x.lv, h: `Từ nào nghĩa là "${x.nv}"?`, a: x.w, o: shuffle([x.w, ...khacNghia(x, w, y => y.w)]), ex: `${x.en} (${x.vi})` },
  dien: (x, w) => ({ t: 'chon', p: 'tu', k: x.k, lv: x.lv, h: x.ho, g: x.vi, a: x.w, o: shuffle([x.w, ...khacNghia(x, w, y => y.w)]), sauDoc: x.en, ex: `${x.w}: ${x.nv}.` }),
  nghe: (x, w) => ({ t: 'chon', p: 'nghe', k: x.k, lv: x.lv, h: 'Nghe rồi chọn nghĩa đúng', an: x.en, a: x.vi, o: shuffle([x.vi, ...khacNghia(x, w, y => y.vi, 2)]), ex: x.en }),
  chep: x => ({ t: 'go', p: 'nghe', k: x.k, lv: x.lv, h: 'Nghe rồi gõ chữ còn thiếu', cau: x.ho, an: x.en, a: x.w, ex: `${x.en} (${x.vi})` }),
  xep: x => { const L = x.en.replace(/[.!?]$/, '').split(' '); let o = shuffle(L.map((c, i) => [c, i])); if (o.every((c, i) => c[1] === i)) o.reverse(); return { t: 'xep', p: 'tu', k: x.k, lv: x.lv, h: x.vi, L, o, chon: [], en: x.en }; },
  noi: x => ({ t: 'noi', p: 'noi', k: x.k, lv: x.lv, en: x.en, vi: x.vi }),
  np: k => { const n = NP[k], q = n.f(); return { t: 'chon', p: 'np', k, lv: n.lv, h: q.q, a: q.a, o: shuffle([q.a, ...q.w]), ex: q.ex, giang: k }; },
  am: () => { const N = pick(CAP_AM), c = pick(N.c), i = R(0, 1); return { t: 'chon', p: 'nghe', k: 'am:' + N.n, lv: 2, h: 'Nghe thấy từ nào?', an: c[i], a: c[i], o: shuffle([...c]), ex: `${N.n}: ${N.m}`, cap: c }; },
  doc: b => ({ t: 'doc', p: 'doc', b, i: 0, k: b[1], lv: b[0], q: b[3].map(q => ({ h: q[0], a: q[1], o: shuffle(q.slice(1)) })) }),
  thoai: t => ({ t: 'thoai', p: 'noi', b: t, i: 0, lv: t[0], q: t[4].map(l => ({ ho: l[0], a: l[1], o: shuffle(l.slice(1, 4)), ex: l[4] })) }),
  tudo: n => ({ t: 'tudo', p: 'noi', b: n, lv: n[0] }),
};
const gan = (L, lv) => { const S = [...L].sort((a, b) => Math.abs(a[0] - lv) - Math.abs(b[0] - lv)), d = Math.abs(S[0][0] - lv); return S.filter(x => Math.abs(x[0] - lv) <= Math.max(d, 1) && x[0] <= lv + 1); };
const itGap = (L, pre, ten, S) => [...shuffle(L)].sort((a, b) => (S.lam[pre + ten(a)] || '') < (S.lam[pre + ten(b)] || '') ? -1 : 1)[0];
const chonThoai = w => { const S = anhTT(w), L = gan(THOAI.filter(t => !t[1] || t[1] === w), S.lv.noi); return DAT.thoai(itGap(L.some(t => t[1]) && Math.random() < 0.6 ? L.filter(t => t[1]) : L, 't:', t => t[2], S)); };
const chonDoc = w => { const S = anhTT(w); return DAT.doc(itGap(gan(BAI_DOC, S.lv.doc), 'd:', t => t[1], S)); };
const chonTuDo = w => { const S = anhTT(w); return DAT.tudo(itGap(gan(NOI, S.lv.noi), 'n:', t => t[1], S)); };
// Ngữ pháp: một phần ba là ý đang yếu, còn lại là ý ít gặp ở cấp hiện tại
function chonNP(w, n) {
  const S = anhTT(w), lv = S.lv.np, ung = shuffle(Object.keys(NP).filter(k => NP[k].lv <= lv && NP[k].lv >= lv - 1)).sort((a, b) => (S.np[a]?.length || 0) - (S.np[b]?.length || 0)), out = [];
  for (const k of shuffle(S.yeu.slice(0, 4)).slice(0, Math.max(1, Math.round(n / 3)))) out.push(k); for (const k of ung) { if (out.length >= n) break; if (!out.includes(k)) out.push(k); } return out.slice(0, n).map(DAT.np);
}
const hopDang = (x, w, S) => { const L = ['nghia', 'dien', 'nghe', ...(x.en.split(' ').length <= 9 ? ['xep'] : []), ...(S.lv.nghe >= 2 && !/[' ]/.test(x.w) ? ['chep'] : [])].filter(k => voiceOK || !['nghe', 'chep'].includes(k)); return DAT[pick(L)](x, w); };
function onTu(w, n) { const S = anhTT(w), t = ymd(); return shuffle(Object.entries(S.hop).filter(([, x]) => x.due <= t && x.b < 6)).sort((a, b) => a[1].b - b[1].b).slice(0, n).map(([k]) => cauKhoa(k)).filter(x => x && (!x.ai || x.ai === w)); }
function tuMoi(w, n) { const S = anhTT(w), L = cauCua(w).filter(x => !S.hop[x.k]), lv = S.lv.tu; const gan1 = L.filter(x => x.lv === lv), du = gan1.length >= n ? gan1 : L.sort((a, b) => Math.abs(a.lv - lv) - Math.abs(b.lv - lv)).slice(0, n * 3); const rieng = shuffle(du.filter(x => x.ai)), chung = shuffle(du.filter(x => !x.ai)); return rieng.length ? [rieng[0], ...chung].slice(0, n) : chung.slice(0, n); }
const deNghe = (w, n) => { const S = anhTT(w); return shuffle(cauCua(w).filter(x => x.lv <= S.lv.nghe && x.lv >= S.lv.nghe - 1)).slice(0, n); };
const deNoi = (w, n) => { const S = anhTT(w); return shuffle(cauCua(w).filter(x => x.lv <= S.lv.noi && x.lv >= S.lv.noi - 1)).slice(0, n).map(DAT.noi); };
function taoBuoi(w, k) {
  const S = anhTT(w), V = voiceOK;
  if (k === 'tu') { const M = tuMoi(w, 5), O = onTu(w, 8 - M.length + 3); return [...M.flatMap(x => [DAT.moi(x)]), ...shuffle([...M, ...O]).map(x => hopDang(x, w, S)), ...shuffle(M).map(x => DAT.dien(x, w))]; }
  if (k === 'nghe') return [...deNghe(w, 5).map(x => DAT.nghe(x, w)), DAT.am(), DAT.am(), DAT.am(), ...deNghe(w, 4).filter(x => !/[' ]/.test(x.w)).map(DAT.chep)];
  if (k === 'noi') return [...deNoi(w, 6), chonTuDo(w)];
  if (k === 'np') return chonNP(w, 10);
  if (k === 'doc') return [chonDoc(w)];
  if (k === 'thoai') return [chonThoai(w)];
  // Chặng trộn: mỗi chặng kết bằng một món khác nhau
  const luot = LS.get('anhluot', 0), M = tuMoi(w, 3), O = onTu(w, 4); LS.set('anhluot', luot + 1);
  const giua = shuffle([...O.map(x => hopDang(x, w, S)), ...M.map(x => DAT.nghia(x, w)), ...chonNP(w, 3), ...(V ? [DAT.am(), ...deNghe(w, 2).map(x => DAT.nghe(x, w))] : [])]);
  return [...M.map(DAT.moi), ...giua, ...deNoi(w, 2), ...M.slice(0, 2).map(x => DAT.xep(x)).filter(x => x.L.length <= 9), [chonThoai, chonDoc, chonTuDo][luot % 3](w)];
}
// Dò cấp: 12 câu, đúng thì khó lên, sai thì dễ lại
function cauDo(w, lv, i) { const L = cauCua(w).filter(x => x.lv === lv && !x.ai); if (i % 3 === 0) return DAT.np(pick(Object.keys(NP).filter(k => NP[k].lv === lv))); return i % 3 === 1 && voiceOK ? DAT.nghe(pick(L), w) : DAT.dien(pick(L), w); }

// ----- Chạy một chặng -----
let AH = null;
const nguoiAnh = () => me();
const oAnh = () => view === 'anh' || (view === 'parent' && parentOk && tab === 'anh');
const veAnh = () => { if (oAnh()) { render(); } };
function moAnh(k, L) { const w = nguoiAnh(); boThu(); hush(); const DS = L || (k === 'do' ? [cauDo(w, 2, 0)] : taoBuoi(w, k)); if (!DS.length) return toast('Phần này đang hết câu, thử phần khác nha'); AH = { w, k, L: DS, i: 0, ans: null, r: [], sec: 0, t: Date.now(), dung: 0, tong: 0, giay0: giayNay(w), lv: 2, qua: [], hoc: null }; vaoCau(); render(); scrollTo(0, 0); }
// Chỉ tính lúc thật sự bấm, nghe, nói. Để máy đó đi chơi thì không tính.
function nhip(max = 40) { if (!AH) return; const n = Date.now(); AH.sec += Math.min(max, Math.max(0, (n - AH.t) / 1000)); AH.t = n; }
const tranGiay = () => { const q = AH?.L[AH.i]; return q?.t === 'doc' || q?.t === 'tudo' ? 120 : 45; };
function luuAnh(th) {
  if (!AH || (AH.sec < 2 && !AH.r.length && !th)) return; const { w } = AH, truoc = anhXong(w), S0 = nho(w) ? state(w).stage : 0;
  emit(w, 'anh', { k: 'kq', sec: Math.round(AH.sec), r: AH.r, ...(th && { th }) }); AH.sec = 0; AH.r = [];
  if (!truoc && anhXong(w)) { AH.vua = true; emit(w, 'feat', { n: `xong ${mucGiay(w) / 60} phút tiếng Anh hôm nay` }); }
  if (nho(w)) { const M = awardNew(w); if (M.length) AH.huy = [...(AH.huy || []), ...M]; khoeMoi(S0, w); } else if (view === 'parent') soat();
}
// Rời góc tiếng Anh giữa chừng thì vẫn giữ thời gian và kết quả
function roiAnh() { if (AH && !oAnh()) { boThu(); hush(); nhip(15); luuAnh(); AH = null; } }
document.addEventListener('visibilitychange', () => { if (!AH) return; if (document.visibilityState === 'hidden') { nhip(15); luuAnh(); } else AH.t = Date.now(); });
function vaoCau() { const q = AH.L[AH.i]; AH.ans = null; AH.t0 = Date.now(); if (!q || !voiceOK) return; if (q.t === 'moi') noiAnh(`${q.x.w}. ${q.x.en}`); else if (q.an) noiAnh(q.an); else if (q.t === 'noi') noiAnh(q.en); else if (q.t === 'thoai') noiAnh(q.q[q.i].ho, null, cham.r, 'en-US'); }
function ghiAnh(p, k, lv, ok) { AH.r.push([p, k, lv, ok ? 1 : 0]); AH.tong++; if (ok) AH.dung++; }
function traLoiAnh(v) {
  const q = AH.L[AH.i]; if (AH.ans) return; nhip(tranGiay());
  if (q.t === 'doc' || q.t === 'thoai') { const c = q.q[q.i], ok = v === c.a; AH.ans = { v, ok }; ghiAnh(q.p, (q.t === 'doc' ? 'd:' : 't:') + q.b[q.t === 'doc' ? 1 : 2], q.lv, ok); if (q.t === 'thoai') noiAnh(c.a); return veAnh(); }
  const ok = q.t === 'go' ? chuTron(v).join(' ') === chuTron(q.a).join(' ') : v === q.a; AH.ans = { v, ok };
  if (AH.k === 'do') { AH.qua.push([q.lv, ok]); AH.lien = ok ? (AH.lien || 0) + 1 : 0; if (AH.lien >= 2) { AH.lv = Math.min(6, AH.lv + 1); AH.lien = 0; } else if (!ok) AH.lv = Math.max(1, AH.lv - 1); if (AH.qua.length < 12) AH.L.push(cauDo(AH.w, AH.lv, AH.qua.length)); return veAnh(); }
  ghiAnh(q.p, q.k, q.lv, ok);
  // Sai thì lát sau gặp lại bằng câu khác, không lặp câu cũ
  if (!ok && (q.lai || 0) < 2) { let m = null; if (q.giang) m = khacCau(q); else if (cauKhoa(q.k)) { const x = cauKhoa(q.k); m = q.t === 'chon' && q.p === 'nghe' ? DAT.dien(x, AH.w) : q.h.includes('___') ? DAT.nghia(x, AH.w) : DAT.dien(x, AH.w); } else if (q.cap) m = DAT.am(); if (m) { m.lai = (q.lai || 0) + 1; AH.L.splice(Math.min(AH.L.length, AH.i + 3), 0, m); } }
  if (q.sauDoc && voiceOK) noiAnh(q.sauDoc);
  veAnh();
}
const khacCau = q => { let m; for (let i = 0; i < 40; i++) { m = DAT.np(q.giang); if (m.h !== q.h) return m; } return null; };
function tiepAnh() {
  nhip(tranGiay()); hush(); boThu(); AH.hoc = null; const q = AH.L[AH.i];
  if ((q.t === 'doc' || q.t === 'thoai') && q.i < q.q.length - 1) { q.i++; vaoCau(); veAnh(); return scrollTo(0, 0); }
  if (q.t === 'thoai') luuAnh('t:' + q.b[2]); else if (q.t === 'doc') luuAnh('d:' + q.b[1]); else if (q.t === 'tudo') luuAnh('n:' + q.b[1]);
  AH.i++; if (AH.i >= AH.L.length) { if (AH.k === 'do') { const T = AH.qua.slice(-6).map(x => x[0]), lv = Math.max(1, Math.round(T.reduce((a, x) => a + x, 0) / T.length)); emit(AH.w, 'anh', { k: 'dv', lv }); AH.kq = lv; } luuAnh(); AH.het = true; } else vaoCau();
  veAnh(); scrollTo(0, 0);
}

// ----- Vẽ -----
const loa = (t, ten = 'Nghe') => voiceOK ? `<button class="btn alt" data-e="loa" data-t="${h(t)}">${ten}</button><button class="btn alt" data-e="cham" data-t="${h(t)}">Chậm</button>` : '';
const thuHtml = (mau, tuDo) => `<div class="thu">${THU.kq ? `<p class="giong">${THU.kq.L.map(([c, k]) => `<span class="${k ? 'ro' : 'mo'}">${h(c)}</span>`).join(' ')}</p><p><b>${THU.kq.p >= 0.8 ? 'Rõ lắm!' : THU.kq.p >= 0.5 ? 'Gần được rồi, đọc kỹ chữ màu đỏ' : 'Thử lại chậm hơn nha'}</b></p>` : ''}<div class="row">${!tuDo && chamNoi() ? `<button class="btn" data-e="mayc" ${THU.nd ? 'disabled' : ''}>${THU.nd ? 'Đang nghe...' : 'Nói cho máy chấm'}</button>` : ''}${coThu() ? `<button class="btn ${THU.m ? 'ghi' : 'alt'}" data-e="thu">${THU.m ? 'Dừng thu' : THU.url ? 'Thu lại' : 'Thu giọng mình'}</button>` : ''}</div>${THU.url ? `<p class="muted">Nghe lại giọng mình${mau ? ', rồi so với mẫu' : ''}. Bản thu chỉ nằm trên máy này, qua câu sau là mất.</p><audio controls src="${THU.url}"></audio>` : ''}${THU.loi ? `<p class="reply">${h(THU.loi)}</p>` : ''}</div>`;
const opAnh = (q, a) => `<div class="ops">${q.o.map((o, i) => `<button data-e="chon" data-i="${i}" ${AH.ans ? 'disabled' : ''} class="${AH.ans ? (o === a ? 'yes' : o === AH.ans.v ? 'no' : '') : ''}">${h(o)}</button>`).join('')}</div>`;
function fbAnh(q, them = '') {
  const A = AH.ans; if (!A) return ''; if (AH.k === 'do') return `<div class="fb ${A.ok ? 'ok' : ''}" role="status"><button class="btn" data-e="tiep">Tiếp</button></div>`;
  const G = AH.hoc && NP[AH.hoc];
  return `<div class="fb ${A.ok ? 'ok' : ''}" role="status"><b>${A.ok ? pick(['Great!', 'Well done!', 'Nice!', 'Exactly!']) : `Chưa đúng. Đáp án: ${h(q.a)}`}</b><p>${h(them || q.ex || '')}</p>${G ? `<div class="gnp"><h3>${h(G.n)}</h3><ol>${G.s.map(s => `<li>${h(s)}</li>`).join('')}</ol><p><b>Ví dụ:</b> ${h(G.eg)}</p></div>` : ''}<div class="row"><button class="btn" data-e="tiep">Tiếp</button>${q.giang && !G ? '<button class="btn alt" data-e="giang">Giảng cho mình hiểu</button>' : ''}</div>${!A.ok && (q.giang || cauKhoa(q.k)) ? '<p class="muted">Lát nữa sẽ gặp lại ý này bằng một câu khác.</p>' : ''}</div>`;
}
function veCauAnh() {
  const q = AH.L[AH.i], A = AH.ans;
  if (q.t === 'moi') return `<p class="sub">Từ mới</p><div class="tumoi"><h1>${h(q.x.w)}</h1><p class="big">${h(q.x.nv)}</p><p class="en">${h(q.x.en)}</p><p>${h(q.x.vi)}</p></div><div class="row">${loa(`${q.x.w}. ${q.x.en}`)}<button class="btn" data-e="tiep">Đọc theo rồi, tiếp</button></div>`;
  if (q.t === 'chon') return `<p class="sub">${q.cap ? 'Luyện tai' : DV_ANH[q.p]}</p><h1>${h(q.h)}</h1>${q.g ? `<p class="big">${h(q.g)}</p>` : ''}${q.an ? `<div class="row">${loa(q.an, 'Nghe lại')}${A ? '' : '<button class="x" data-e="bo">Không nghe được</button>'}</div>` : q.sp ? `<div class="row">${loa(q.sp)}</div>` : ''}${opAnh(q, q.a)}${A && q.cap ? `<div class="row">${q.cap.map(c => `<button class="btn alt" data-e="loa" data-t="${c}">${c}</button>`).join('')}</div><br>` : ''}${fbAnh(q)}`;
  if (q.t === 'go') return `<p class="sub">Nghe</p><h1>${h(q.h)}</h1><p class="en">${h(q.cau)}</p><div class="row">${loa(q.an, 'Nghe lại')}${A ? '' : '<button class="x" data-e="bo">Không nghe được</button>'}</div>${A ? '' : `<form data-f="agog"><label for="ago">Chữ còn thiếu</label><input id="ago" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en"><button class="btn">Kiểm tra</button></form>`}${fbAnh(q)}`;
  if (q.t === 'xep') { const het = q.chon.length === q.L.length; return `<p class="sub">Xếp thành câu</p><h1>${h(q.h)}</h1><div class="xepo" aria-label="Câu đang xếp">${q.chon.map((j, i) => `<button class="chip" data-e="xbo" data-i="${i}" ${A ? 'disabled' : ''}>${h(q.o[j][0])}</button>`).join('') || '<span class="muted">Chạm từng chữ bên dưới</span>'}</div><div class="xepk">${q.o.map((c, j) => `<button class="chip" data-e="xchon" data-i="${j}" ${q.chon.includes(j) || A ? 'disabled' : ''}>${h(c[0])}</button>`).join('')}</div>${A ? fbAnh({ ...q, a: q.en }, q.en) : `<button class="btn" data-e="xxong" ${het ? '' : 'disabled'}>Kiểm tra</button>`}`; }
  if (q.t === 'noi') return `<p class="sub">Nói theo</p><h1 class="en">${h(q.en)}</h1><p class="big">${h(q.vi)}</p><div class="row">${loa(q.en, 'Nghe mẫu')}</div>${thuHtml(q.en)}<h3>Nghe lại thấy sao?</h3><div class="row"><button class="btn" data-e="noiok">Giống rồi</button><button class="btn alt" data-e="noichua">Chưa giống lắm</button></div>`;
  if (q.t === 'doc') { const c = q.q[q.i]; return `<p class="sub">Đọc, câu ${q.i + 1} trên ${q.q.length}</p><h1>${h(q.b[1])}</h1><p class="baidoc" lang="en">${h(q.b[2])}</p><div class="row">${loa(q.b[2], 'Nghe cả bài')}</div><h2>${h(c.h)}</h2>${opAnh(c, c.a)}${A ? fbAnh({ ...c, ex: A.ok ? '' : 'Tìm lại chỗ này trong bài rồi hãy qua câu sau.' }) : ''}`; }
  if (q.t === 'thoai') { const c = q.q[q.i]; return `<p class="sub">${h(q.b[2])}</p><p>${h(q.b[3])}</p>${q.q.slice(0, q.i).map(x => `<p class="loi ho">${h(x.ho)}</p><p class="loi ta">${h(x.a)}</p>`).join('')}<p class="loi ho big">${h(c.ho)}</p><div class="row">${loa(c.ho, 'Nghe lại')}</div><h3>${xungA(AH.w) === 'con' ? 'Con' : 'Mình'} trả lời sao?</h3>${opAnh(c, c.a)}${A ? `${fbAnh(c)}<h3>Nói lại câu đúng thành tiếng</h3><div class="row">${loa(c.a, 'Nghe mẫu')}</div>${thuHtml(c.a)}` : ''}`; }
  const b = q.b; return `<p class="sub">Nói tự do, khoảng 30 tới 60 giây</p><h1 class="en">${h(b[1])}</h1><p class="big">${h(b[2])}</p><details><summary>Xem câu mẫu</summary><p class="en">${h(b[3])}</p><div class="row">${loa(b[3])}</div></details>${thuHtml('', 1)}<p class="muted">Nói sai cũng nói tiếp. Nói hết ý quan trọng hơn nói đúng từng chữ.</p><button class="btn" data-e="tudo">Mình nói xong rồi</button>`;
}
const phutA = s => Math.floor(s / 60);
const vongAnh = w => { const s = giayNay(w), g = mucGiay(w), p = Math.min(1, s / g), c = 2 * Math.PI * 42; return `<svg viewBox="0 0 100 100" class="vong" role="img" aria-label="${phutA(s)} trên ${g / 60} phút"><circle cx="50" cy="50" r="42" fill="none" stroke="#dfe3ec" stroke-width="11"/><circle cx="50" cy="50" r="42" fill="none" stroke="${p >= 1 ? '#12a150' : '#1b4fd8'}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${p * c} ${c}" transform="rotate(-90 50 50)" ${p ? '' : 'opacity="0"'}/><text x="50" y="53" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor">${phutA(s)}</text><text x="50" y="69" text-anchor="middle" font-size="11" fill="currentColor">trên ${g / 60} phút</text></svg>`; };
function hetChang() {
  const w = AH.w, S = anhTT(w), xong = anhXong(w), con = Math.max(1, Math.ceil((mucGiay(w) - giayNay(w)) / 60));
  if (AH.kq) return `<div class="end"><h1>Bắt đầu ở: ${MUC_ANH[AH.kq]}</h1><p>Đây chỉ là điểm khởi hành. Làm quen tay rồi máy tự nâng lên, khó quá thì tự hạ xuống.</p><div class="row"><button class="btn" data-e="mo" data-k="mix">Vào chặng đầu tiên</button><button class="btn alt" data-e="ra">Để lát nữa</button></div></div>`;
  const noi = NOI_DEN[(Math.max(1, S.xong) - 1) % NOI_DEN.length];
  return `<div class="end">${vongAnh(w)}<h1>${AH.vua ? `${noi[0]}!` : xong ? 'Hôm nay xong rồi!' : 'Xong một chặng'}</h1>${AH.vua ? `<div class="tem">${temSvg(noi[0], S.xong)}</div><p class="en">${h(noi[1])}</p><p>${h(noi[2])}</p>` : ''}<p>${AH.tong ? `Đúng ${AH.dung} trên ${AH.tong} câu. ` : ''}${xong ? 'Muốn làm thêm thì cứ làm, không thì đi chơi thôi.' : `Còn khoảng ${con} phút nữa là đủ hôm nay. Nghỉ một chút rồi quay lại cũng được.`}</p>${(AH.huy || []).map((m, i) => `<div class="newm">${medal(true, i)}<p><b>Huy chương ${h(m.n)}</b><br>${m.gift ? 'Mốc này có quà thật. Khoe ba mẹ đi con!' : 'Đã cất vào bộ sưu tập.'}</p></div>`).join('')}<div class="row"><button class="btn ${xong ? 'alt' : ''}" data-e="mo" data-k="mix">Làm tiếp một chặng</button><button class="btn ${xong ? '' : 'alt'}" data-e="ra">Về góc tiếng Anh</button></div></div>`;
}
const temSvg = (ten, i) => { const m = ['#1b4fd8', '#c8102e', '#0b7a3b', '#8a3ffc', '#c25700'][i % 5]; return svg('0 0 120 120', `<g transform="rotate(${[-7, 5, -3, 8][i % 4]} 60 60)" fill="none" stroke="${m}"><circle cx="60" cy="60" r="52" stroke-width="3"/><circle cx="60" cy="60" r="45" stroke-width="1.500"/><path d="M22 47h76M22 74h76" stroke-width="2"/><path d="M50 32l24-8-10 20-5-8z" fill="${m}"/><text x="60" y="66" text-anchor="middle" font-size="${ten.length > 10 ? 10.5 : 15}" font-weight="800" fill="${m}" stroke="none">${ten.toUpperCase()}</text><text x="60" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="${m}" stroke="none">ngày ${i}</text></g>`, 'temi', `Dấu ${ten}`); };
const cauNay = d => CAU_NHA[((Math.round(dateOf(d).getTime() / 864e5) % CAU_NHA.length) + CAU_NHA.length) % CAU_NHA.length];
const daNoi = d => { const o = new Set(); for (const e of EV) if (e.t === 'cnha' && e.d.q === d) o.add(e.kid); return o; };
const phutTuan = w => { const S = anhTT(w), t = monday(ymd()); return Math.round(Object.entries(S.ngay).filter(([d]) => d >= t).reduce((a, [, x]) => a + x.sec, 0) / 60); };
function caNhaAnh(w) {
  const c = cauNay(ymd()), N = daNoi(ymd()), P = NHA.map(x => [x, phutTuan(x)]).sort((a, b) => b[1] - a[1]), mx = Math.max(1, P[0][1]), tuan = monday(ymd()), kich = KICH[Math.round(dateOf(tuan).getTime() / 6048e5) % KICH.length], daDien = EV.some(e => e.t === 'kich' && monday(e.d.date) === tuan);
  return `<h2>Cả nhà nói tiếng Anh</h2><section class="note"><b>Câu của cả nhà hôm nay</b><p class="big en">${h(c[0])}</p><p>${h(c[1])} ${h(c[2])}</p><div class="row">${loa(c[0])}${N.has(w) ? '' : '<button class="btn" data-e="cnha">Mình nói với cả nhà rồi</button>'}</div>${N.size ? `<p>${[...N].map(x => h(nameOf(x))).join(', ')} đã nói.</p>` : ''}</section>
  <div class="duo"><button class="tile" data-e="dau"><b>Thách đấu tiếng Anh</b><span>5 câu, mỗi người một đề đúng sức mình</span></button><button class="tile" data-e="kich"><b>Kịch bốn vai: ${h(kich.t)}</b><span>${daDien ? 'Tuần này diễn rồi, diễn lại cũng vui' : 'Cả nhà đọc to cùng nhau, 3 phút'}</span></button></div>
  <h3>Số phút tiếng Anh tuần này</h3><div class="fboard">${P.map(([x, n]) => `<div class="hb"><span>${h(nameOf(x))}</span><i><u style="width:${n / mx * 100}%"></u></i><b>${n} phút</b></div>`).join('')}</div>`;
}
let KD = null;
function kichHtml() { const K = KD.k; return `<button class="x" data-e="kra">Quay lại</button><h1>${h(K.t)}</h1><p>Chia vai rồi đọc to theo thứ tự. Vai màu đậm là câu đang tới lượt. Vui là chính, đọc sai thì cười.</p><div class="vai">${K.v.map((v, i) => `<label>${h(v)}<select data-vai="${i}">${NHA.map(x => `<option value="${x}" ${KD.v[i] === x ? 'selected' : ''}>${h(nameOf(x))}</option>`).join('')}</select></label>`).join('')}</div><div class="kich">${K.c.map(([v, en, vi], i) => `<button data-e="kc" data-i="${i}" class="${i === KD.i ? 'nay' : i < KD.i ? 'qua' : ''}"><small>${h(K.v[v])}, ${h(nameOf(KD.v[v]))}</small><b lang="en">${h(en)}</b><span>${h(vi)}</span></button>`).join('')}</div><div class="row dinh">${KD.i < K.c.length ? `${loa(K.c[KD.i][1])}<button class="btn" data-e="ktiep">Câu kế</button>` : '<button class="btn" data-e="kxong">Diễn xong, vỗ tay!</button>'}</div>`; }
function anhChinh() {
  const w = nguoiAnh(), S = anhTT(w), xong = anhXong(w), t = ymd(), T = monday(t), con = xungA(w), noi = NOI_DEN[S.xong % NOI_DEN.length], M = huyAnh(w).map(([id, n, v, max, g]) => ({ id, n, v, max, g, got: v >= max || EV.some(e => e.t === 'medal' && e.kid === w && e.d.m === id) }));
  const o = [['tu', 'Từ vựng', `${S.quen} từ đã gặp, ${S.thuoc} từ nhớ chắc`], ['nghe', 'Luyện tai', 'Nghe câu, phân biệt âm dễ lẫn'], ['noi', 'Luyện nói', 'Nghe mẫu, thu giọng, nghe lại'], ['thoai', 'Trò chuyện', w === 'm' ? 'Tiếp khách, nhận phòng, bạn mới' : w === 'b' ? 'Gặp đối tác, họp, bóng đá' : 'Mua kem, chỉ đường, sân bay'], ['np', 'Ngữ pháp', S.yeu.length ? `Đang cần thêm: ${NP[S.yeu[0]].n}` : 'Câu mới liên tục, sai thì được giảng'], ['doc', 'Đọc truyện ngắn', 'Đoạn ngắn rồi ba câu hỏi']];
  return `<section class="ahero">${vongAnh(w)}<div><h1>${xong ? 'Hôm nay xong rồi!' : giayNay(w) ? 'Tiếp tục nha' : 'Tiếng Anh hôm nay'}</h1><p>${xong ? `Mai mình bay tới ${h(noi[0])}.` : `${nho(w) ? `Mỗi ngày ${mucGiay(w) / 60} phút, chia làm mấy lần cũng được.` : 'Mỗi ngày khoảng 10 phút là có đà.'} Xong hôm nay là tới <b>${h(noi[0])}</b>.`}</p><div class="row"><button class="btn" data-e="mo" data-k="mix">${xong ? 'Làm thêm một chặng' : giayNay(w) ? 'Làm tiếp' : 'Bắt đầu, khoảng 5 phút'}</button></div></div></section>
  <div class="tuan" role="img" aria-label="Tuần này xong ${[0, 1, 2, 3, 4, 5, 6].filter(i => S.ngayXong.has(addDays(T, i))).length} ngày">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((n, i) => { const d = addDays(T, i); return `<span class="${S.ngayXong.has(d) ? 'ok' : d === t ? 'nay' : ''}">${n}</span>`; }).join('')}<b>${S.chuoi > 1 ? `Giữ nhịp ${S.chuoi} ngày` : `${S.xong} ngày đã xong`}</b></div>
  ${S.daDo ? '' : `<section class="note"><b>Chưa biết ${con} đang ở mức nào</b><p>Làm 12 câu nhanh để chọn đúng sức. Không phải bài thi, không tính điểm.</p><button class="btn" data-e="mo" data-k="do">Dò mức, khoảng 3 phút</button></section>`}
  <h2>Muốn luyện riêng phần nào</h2><div class="duo">${o.map(([k, n, d]) => `<button class="tile" data-e="mo" data-k="${k}"><b>${n}</b><span>${h(d)}</span></button>`).join('')}</div>
  ${caNhaAnh(w)}
  <h2>Hộ chiếu của ${con}</h2>${S.xong ? `<div class="hochieu">${Array.from({ length: Math.min(S.xong, 12) }, (_, i) => { const n = S.xong - Math.min(S.xong, 12) + i + 1; return temSvg(NOI_DEN[(n - 1) % NOI_DEN.length][0], n); }).join('')}</div>` : `<p>Mỗi ngày xong là được đóng một con dấu. Chặng đầu tiên là ${h(noi[0])}.</p>`}
  <h2>${nho(w) ? 'Con' : 'Mình'} đang ở đâu</h2><div class="fboard">${Object.entries(DV_ANH).map(([k, n]) => `<div class="hb"><span>${n}</span><i><u style="width:${Math.max(3, S.d[k] / 6)}%"></u></i><b>${MUC_ANH[S.lv[k]]}</b></div>`).join('')}</div>${S.yeu.length ? `<p class="reply">Nên luyện thêm: ${S.yeu.slice(0, 3).map(k => h(NP[k].n)).join(', ')}. Mấy ý này sẽ tự xuất hiện nhiều hơn.</p>` : ''}<p class="muted">Mức này do máy ước lượng từ bài đã làm, không phải điểm thi.</p>
  <h2>Huy chương tiếng Anh</h2><div class="medals">${M.map((m, i) => `<div class="${m.got ? 'got' : ''}">${medal(m.got, i)}<b>${m.n}</b><span>${m.got ? 'Đã có' : `${Math.min(m.v, m.max)}/${m.max}`}${m.g && nho(w) ? ', có quà' : ''}</span></div>`).join('')}</div>`;
}
function anhHtml() {
  if (KD) return `<div class="lesson">${kichHtml()}</div>`; if (!AH) return anhChinh(); if (AH.het) return hetChang();
  return `<div class="quiz anhq"><header><button class="x" data-e="ra">Nghỉ</button><div class="bar"><i style="width:${AH.i / AH.L.length * 100}%"></i></div><span>${AH.k === 'do' ? `${AH.i + 1}/12` : `${phutA(giayNay(AH.w) + AH.sec)} phút`}</span></header>${veCauAnh()}</div>`;
}
V.anh = () => AH && !AH.het || KD ? anhHtml() : shell(anhHtml(), 'anh');
P.anh = anhHtml;
// Ô ở trang chính của con: việc duy nhất mỗi ngày
const oAnhNha = () => { const x = anhXong(kid), s = giayNay(kid), S = anhTT(kid); return `<button class="tile anhnha ${x ? 'roi' : ''}" data-go="anh">${vongAnh(kid)}<span><b>${x ? 'Tiếng Anh hôm nay xong rồi' : s ? `Còn ${Math.ceil((mucGiay(kid) - s) / 60)} phút tiếng Anh` : `${mucGiay(kid) / 60} phút tiếng Anh hôm nay`}</b>${x ? `Đã đi ${S.xong} chặng` : `Xong là tới ${NOI_DEN[S.xong % NOI_DEN.length][0]}, được 10 sao`}</span></button>`; };
// Con chưa xong tiếng Anh thì trò chơi đợi, chỉ khi ba mẹ bật
const choAnh = () => !!kid && !XEM && state(kid).set.anhTruoc && !anhXong(kid);

// ----- Phần ba mẹ xem -----
function anhConHtml(k) {
  const S = anhTT(k), D = [...Array(7)].map((_, i) => addDays(ymd(), i - 6)), g = mucGiay(k), N = h(nameOf(k)), du = D.filter(d => S.ngayXong.has(d)).length, mx = Math.max(g, ...D.map(d => S.ngay[d]?.sec || 0));
  return `<h2>Tiếng Anh của ${N}</h2><p>${du ? `7 ngày qua đủ ${g / 60} phút được ${du} ngày.` : `7 ngày qua chưa ngày nào đủ ${g / 60} phút.`} ${S.quen ? `Đã gặp ${S.quen} từ, nhớ chắc ${S.thuoc}.` : ''}</p><div class="bars">${D.map(d => { const s = S.ngay[d]?.sec || 0; return `<div><em>${Math.round(s / 60)}</em><i style="height:${s / mx * 90}px;${s >= g ? 'background:#12a150' : ''}"></i><span>${dayVN(d).replace('Chủ nhật', 'CN').replace('Thứ ', '')}</span></div>`; }).join('')}</div>${S.quen || S.daDo ? `<ul><li>Mức chung máy ước lượng: ${MUC_ANH[S.muc]}.</li>${S.yeu.length ? `<li>Còn vướng: ${S.yeu.slice(0, 3).map(x => h(NP[x].n)).join(', ')}. Trang tự giảng và cho làm lại bằng câu mới, có thể nhờ cô dạy thêm lướt lại giúp.</li>` : ''}<li>Đã nói thành tiếng ${S.dem.noi} câu, trò chuyện ${S.dem.thoai} lần.</li></ul>` : ''}`;
}
const caiAnh = k => { const S = state(k).set; return `<h2>Tiếng Anh mỗi ngày của ${h(nameOf(k))}</h2><form data-f="caianh" class="form"><div class="f2"><p><label for="am1">Số phút tối thiểu</label><select id="am1">${[15, 20, 30].map(x => `<option ${x === (+S.anhMin || 15) ? 'selected' : ''}>${x}</option>`).join('')}</select></p><p><label for="am2">Xong tiếng Anh rồi mới mở trò chơi</label><select id="am2"><option value="0">Không</option><option value="1" ${S.anhTruoc ? 'selected' : ''}>Có</option></select></p></div><button class="btn">Lưu</button></form>${NhanGiong ? `<h3>Máy chấm phát âm trên máy này</h3><p>Đang ${LS.get('chamnoi', false) ? 'bật' : 'tắt'}. Bật thì khi bấm "Nói cho máy chấm", giọng nói được gửi tới dịch vụ nhận giọng của Apple hoặc Google để chấm. Tắt thì vẫn thu âm và nghe lại được, không gửi đi đâu.</p><button class="btn alt" data-e="batcham">${LS.get('chamnoi', false) ? 'Tắt' : 'Bật'}</button>` : ''}<details><summary>Đường dài tới IELTS</summary><p>Theo Cambridge, học từ số không tới A2 cần khoảng 180 tới 200 giờ, B1 khoảng 350 tới 400 giờ, B2 khoảng 500 tới 600 giờ. Muốn thi IELTS thoải mái thì nên vững B1 rồi hãy luyện đề.</p><p>15 phút mỗi ngày là hơn 90 giờ một năm. Cộng với giờ ở trường và cô dạy ở nhà thì đủ để có nền chắc. Góc này lo nghe, nói, từ và phản xạ mỗi ngày. Nói chuyện với người thật thì máy chưa thay được, nên lâu lâu cho con gặp người nước ngoài hoặc học một khóa nói khi đã vững A2.</p><p class="srcs"><a href="https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours" target="_blank" rel="noopener">Cambridge English, số giờ học</a></p></details>`; };

// Đề đấu tiếng Anh đúng sức từng người
const deDauAnh = w => { const S = anhTT(w), L = cauCua(w).filter(x => x.lv <= S.muc && x.lv >= S.muc - 1), T = [...shuffle(L).slice(0, 3).map(x => DAT[pick(['nghia', 'dien'])](x, w)), ...chonNP(w, 2)]; return shuffle(T).map(q => ({ key: q.k, topic: 'nhaanh', subj: 'anh', p: q.p, lv: q.lv, q: q.g ? `${q.h} (${q.g})` : q.h, a: q.a, ex: q.ex, op: q.o })); };

// ----- Nút bấm -----
document.addEventListener('click', e => {
  const b = e.target.closest('[data-e]'); if (!b || !me()) return; const d = b.dataset, a = d.e;
  if (a === 'batcham') { if (!adult || !parentOk) return; LS.set('chamnoi', !LS.get('chamnoi', false)); const y = scrollY; render(); return scrollTo(0, y); }
  if (!oAnh()) return; const q = AH?.L[AH.i], w = me();
  if (a === 'loa' || a === 'cham') { const t = d.t; return noiAnh(t, null, a === 'cham' ? 0.6 : cham.r, q?.t === 'thoai' && t === q.q[q.i].ho ? 'en-US' : 'en-GB'); }
  if (a === 'mo') { if (AH) { luuAnh(); AH = null; } return moAnh(d.k); }
  if (a === 'cnha') { if (!daNoi(ymd()).has(w)) emit(w, 'cnha', { q: ymd() }); soat(); const y = scrollY; render(); return scrollTo(0, y); }
  if (a === 'dau') { TD.g = 'tri'; TD.top = 'nhaanh'; TD.b = TD.b || khac()[0]; sub = 'dau'; DAU = 'ru'; DU = null; if (adult) { tab = 'nha'; return render(), scrollTo(0, 0); } return go('nha'); }
  if (a === 'kich') { const t = monday(ymd()); KD = { k: KICH[Math.round(dateOf(t).getTime() / 6048e5) % KICH.length], i: 0, v: [w, ...khac()], t0: Date.now() }; render(); return scrollTo(0, 0); }
  if (KD) {
    if (a === 'kc') { KD.i = +d.i; const y = scrollY; render(); scrollTo(0, y); return noiAnh(KD.k.c[KD.i][1]); }
    if (a === 'ktiep') { KD.i++; render(); return document.querySelector('.kich .nay,.dinh')?.scrollIntoView({ block: 'center' }); }
    if (a === 'kxong') { emit('*', 'kich', { w, id: KD.k.id }); emit(w, 'anh', { k: 'kq', sec: Math.min(300, Math.round((Date.now() - KD.t0) / 1000)), r: [] }); toast('Hay quá! Cả nhà được cộng điểm chung.'); KD = null; soat(); render(); return scrollTo(0, 0); }
    if (a === 'kra') { KD = null; hush(); render(); return scrollTo(0, 0); }
    return;
  }
  if (a === 'ra') { hush(); boThu(); if (AH) { nhip(15); luuAnh(); if (AH.huy && !AH.het) toast(`Huy chương mới: ${AH.huy[0].n}!`); } AH = null; render(); return scrollTo(0, 0); }
  if (!AH || !q) return;
  if (a === 'chon') return traLoiAnh((q.q ? q.q[q.i] : q).o[+d.i]);
  if (a === 'tiep') return tiepAnh();
  if (a === 'giang') { AH.hoc = q.giang; nhip(); render(); return document.querySelector('.gnp')?.scrollIntoView({ block: 'nearest' }); }
  if (a === 'bo') { hush(); AH.L[AH.i] = AH.k === 'do' ? DAT.np(pick(Object.keys(NP).filter(k => NP[k].lv === q.lv))) : cauKhoa(q.k) ? DAT.dien(cauKhoa(q.k), w) : chonNP(w, 1)[0]; vaoCau(); return render(); }
  if (a === 'xchon') { q.chon.push(+d.i); return render(); }
  if (a === 'xbo') { q.chon.splice(+d.i, 1); return render(); }
  if (a === 'xxong') { nhip(); const c = q.chon.map(j => q.o[j][0]).join(' '), ok = c === q.L.join(' '); AH.ans = { v: c, ok }; ghiAnh('tu', q.k, q.lv, ok); if (voiceOK) noiAnh(q.en); return render(); }
  if (a === 'thu') return void thu(q.t === 'tudo' ? 120 : 20);
  if (a === 'mayc') return chamGiong(q.t === 'thoai' ? q.q[q.i].a : q.en);
  if (a === 'noiok' || a === 'noichua') { const c = THU.kq ? THU.kq.p >= 0.6 : a === 'noiok'; ghiAnh('noi', q.k, q.lv, c); if (a === 'noichua' && !q.lai) AH.L.push({ ...DAT.noi(cauKhoa(q.k)), lai: 1 }); return tiepAnh(); }
  if (a === 'tudo') { if (Date.now() - AH.t0 < 8000) return toast('Nói thử vài câu đã nha'); nhip(120); ghiAnh('noi', 'n:' + q.b[1], q.lv, 1); return tiepAnh(); }
});
document.addEventListener('change', e => { const v = e.target.dataset?.vai; if (v == null || !KD) return; const i = +v, moi = e.target.value, j = KD.v.indexOf(moi); if (j >= 0) KD.v[j] = KD.v[i]; KD.v[i] = moi; const y = scrollY; render(); scrollTo(0, y); });
document.addEventListener('submit', e => { const f = e.target.dataset.f; if (f === 'agog' && AH) { const v = document.getElementById('ago').value.trim(); if (v) traLoiAnh(v); } if (f === 'caianh' && adult && parentOk) { emit(pk, 'set', { v: { anhMin: +document.getElementById('am1').value, anhTruoc: document.getElementById('am2').value === '1' } }); toast('Đã lưu'); const y = scrollY; render(); scrollTo(0, y); } });
