// Phần của ông nội (o) và bà nội (n): cơm nhà mỗi ngày, cây cảnh, sức khỏe, nghe và coi; và phần báo lại cho ba mẹ.
// Ông bà chơi, trò chuyện với cả nhà nhưng không thấy báo cáo của các cháu. Các cháu không thấy thuốc, huyết áp của ông bà.
const LAO = ['o', 'n'], laLao = w => LAO.includes(w);
// Ông bà chỉ có tên trong danh sách cả nhà sau khi đã tạo mã
function capNha() { const F = family(); NHA.length = 4; for (const w of LAO) if (F['pin_' + w]) NHA.push(w); }
const nha1 = () => { const F = family(); return { nguoi: F.songuoi || 8, be: F.be_ten || 'Em bé', coBe: F.be_co !== 0, sinh: F.be_sinh || '', chay: !!F.chay, kieng: F.kieng || ['bo', 'muc', 'bien'], sdt: { b: F.sdt_b || '', m: F.sdt_m || '' } }; };
const KYMON = { bo: 'thịt bò', muc: 'mực', bien: 'cá biển' };

// ----- Âm lịch Việt Nam (múi giờ 7), theo thuật toán của Hồ Ngọc Đức -----
const jdOf = (d, m, y) => { const a = Math.floor((14 - m) / 12), Y = y + 4800 - a, M = m + 12 * a - 3; return d + Math.floor((153 * M + 2) / 5) + 365 * Y + Math.floor(Y / 4) - Math.floor(Y / 100) + Math.floor(Y / 400) - 32045; };
const trangNon = k => {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180;
  const J = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3, P1 = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3, F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3, s = x => Math.sin(x * dr);
  const C = (0.1734 - 0.000393 * T) * s(M) + 0.0021 * s(2 * M) - 0.4068 * s(P1) + 0.0161 * s(2 * P1) - 0.0004 * s(3 * P1) + 0.0104 * s(2 * F) - 0.0051 * s(M + P1) - 0.0074 * s(M - P1) + 0.0004 * s(2 * F + M) - 0.0004 * s(2 * F - M) - 0.0006 * s(2 * F + P1) + 0.001 * s(2 * F - P1) + 0.0005 * s(2 * P1 + M);
  const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return Math.floor(J + C - dt + 0.5 + 7 / 24);
};
const cungMat = jd => { const T = (jd - 2451545.5 - 7 / 24) / 36525, T2 = T * T, dr = Math.PI / 180, M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2, L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2, DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M) + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M); let L = (L0 + DL) * dr; L -= Math.PI * 2 * Math.floor(L / (Math.PI * 2)); return Math.floor(L / Math.PI * 6); };
const thang11 = y => { const k = Math.floor((jdOf(31, 12, y) - 2415021) / 29.530588853), nm = trangNon(k); return cungMat(nm) >= 9 ? trangNon(k - 1) : nm; };
const amLich = (memo => s => {
  if (memo[s]) return memo[s];
  const [y, m, d] = s.split('-').map(Number), n = jdOf(d, m, y), k = Math.floor((n - 2415021.076998695) / 29.530588853); let bd = trangNon(k + 1); if (bd > n) bd = trangNon(k);
  let a = thang11(y), b = a, Y; if (a >= bd) { Y = y; a = thang11(y - 1); } else { Y = y + 1; b = thang11(y + 1); }
  const df = Math.floor((bd - a) / 29); let nhuan = 0, th = df + 11;
  if (b - a > 365) { const kk = Math.floor(0.5 + (a - 2415021.076998695) / 29.530588853); let last, i = 1, arc = cungMat(trangNon(kk + 1)); do { last = arc; i++; arc = cungMat(trangNon(kk + i)); } while (arc !== last && i < 14); const lech = i - 1; if (df >= lech) { th = df + 10; if (df === lech) nhuan = 1; } }
  if (th > 12) th -= 12; if (th >= 11 && df < 4) Y--;
  return memo[s] = { d: n - bd + 1, m: th, y: Y, nhuan };
})({});
const amNoi = s => { const a = amLich(s); return `${a.d === 15 ? 'rằm' : a.d <= 10 ? 'mùng ' + a.d : a.d} tháng ${a.m === 1 ? 'giêng' : a.m === 12 ? 'chạp' : a.m}${a.nhuan ? ' nhuận' : ''}`; };

// ----- Thực đơn: bà chọn món mặn, rồi món xào, rồi món canh. Mỗi bước gợi ý 3 món. -----
const MONID = Object.fromEntries([...MONAN, ...RIENG, ...CANH, ...RAU, ...CHAY.man, ...CHAY.canh].map(x => [x.id, x]));
const kyCua = x => x.loai === 'doi' ? x.id.replace(/\d/g, '') : null;
const ngon = (x, t) => !x.thang || x.thang.includes(+t.slice(5, 7));
const BUOC = ['man', 'rau', 'canh'], CACHNGAY = 6; // món đã ăn thì ít nhất một tuần sau mới gợi ý lại
const cachNhau = (a, b) => Math.round((dateOf(a) - dateOf(b)) / 864e5), ngaySo = t => Math.round(dateOf(t) / 864e5);
let TDN = { key: '' };
// Những gì nhà đã chọn, lần chọn sau cùng của mỗi ô là đúng
function soMon() {
  const L = EV.filter(e => e.kid === '*' && ['mon', 'boqua'].includes(e.t)), key = L.length + (L[L.length - 1]?.id || '');
  if (TDN.key === key) return TDN; TDN = { key, doi: {}, bo: {} };
  for (const e of L.sort((a, b) => a.ts - b.ts)) if (e.t === 'mon') (TDN.doi[e.d.ngay] ??= {})[e.d.o] = e.d.id; else if (e.d.v) TDN.bo[e.d.id] = 1; else delete TDN.bo[e.d.id];
  return TDN;
}
function thucDon(t) {
  const O = soMon().doi[t] || {}, H = nha1(), a = amLich(t), chay = H.chay && [1, 15].includes(a.d), T = { ngay: t, chay, ky: null, rieng: null };
  for (const o of BUOC) T[o] = MONID[O[o]] || null;
  // Món mắm là một nồi đủ đạm đủ rau, khỏi thêm món xào và canh
  T.tron = T.man?.loai === 'mam'; if (T.tron) T.rau = T.canh = null;
  T.ky = T.man && kyCua(T.man); if (T.ky && H.kieng.includes(T.ky)) T.rieng = MONID[O.rieng] || RIENG[ngaySo(t) % RIENG.length];
  const Q = QUA.filter(q => q.thang.includes(+t.slice(5, 7))); T.qua = QUA.find(q => q.n === O.qua) || Q[ngaySo(t) % Q.length];
  T.buoc = BUOC.find(o => !T[o] && !(T.tron && o !== 'man')) || null; T.du = !T.buoc; return T;
}
// Hai món cùng một thứ rau, hoặc món mặn và canh cùng một loại thịt cá, thì không để chung một ngày
const damTag = x => ({ ca: 'dam_ca', heo: 'dam_heo', ga: 'dam_ga' }[x.loai] || (/^bien/.test(x.id) ? 'dam_ca' : /^Tôm|^Tép/.test(x.n) ? 'dam_tom' : ''));
const trungNhau = (a, b) => { const A = [...a.x, damTag(a)], B = [...b.x, damTag(b)]; return A.some(k => k && B.includes(k)); };
// Xếp món cho một bước: đủ chất trước, rồi tới món lâu chưa ăn. Trả về cả danh sách, màn hình lấy mỗi lần 3 món.
function goiMon(t, o) {
  const S = soMon(), T = thucDon(t), kho = o === 'man' ? T.chay ? CHAY.man : MONAN : o === 'canh' ? T.chay ? CHAY.canh : CANH : o === 'rieng' ? RIENG : T.chay ? RAU.filter(x => !x.mua.some(m => m.g === 't')) : RAU;
  const gan = {}; let gannhom = {}, doiGan = false, mamGan = false;
  for (const [d, O] of Object.entries(S.doi)) { if (d === t) continue; const c = Math.abs(cachNhau(d, t)); for (const k of [...BUOC, 'rieng']) if (O[k]) gan[O[k]] = Math.min(gan[O[k]] ?? 999, c); const m = MONID[O.man]; if (m) { gannhom[m.loai] = Math.min(gannhom[m.loai] ?? 999, c); if (m.loai === 'doi' && c <= CACHNGAY) doiGan = true; if (m.loai === 'mam' && c < 14) mamGan = true; } }
  const khac = BUOC.filter(k => k !== o && T[k]).map(k => T[k]), them = Object.fromEntries(themMon().map(([x, w]) => [x.id, w]));
  const lan = x => hash(t + x.id), loc = [x => ngon(x, t) && !S.bo[x.id], x => T[o]?.id !== x.id, x => (gan[x.id] ?? 999) > CACHNGAY && !(x.loai === 'doi' && doiGan) && !(x.loai === 'mam' && mamGan), x => o === 'rieng' || !khac.some(y => trungNhau(x, y))];
  let L = kho.filter(x => loc.every(f => f(x))); if (L.length < 3) { const R1 = kho.filter(x => loc.slice(0, 3).every(f => f(x)) && !L.includes(x)); L = [...L, ...R1]; } if (!L.length) L = kho.filter(x => T[o]?.id !== x.id);
  // Phần chưa chọn thì tính tạm: món xào 3 g đạm và 140 g rau, canh 5 g đạm và 150 g rau
  const xaoRoi = T.man && /xào/.test(T.man.n), diem = x => {
    const co = k => k === o || T[k] || x.loai === 'mam', dam = 13 + damCua(x) + khac.reduce((a, y) => a + damCua(y), 0) + (co('rau') ? 0 : 3) + (co('canh') ? 0 : 5), rau = rauCua(x) + khac.reduce((a, y) => a + rauCua(y), 0) + (co('rau') ? 0 : 140) + (co('canh') ? 0 : 150);
    return (o !== 'rieng' && (dam < 38 || rau < 240) ? 100 : 0) + (o === 'rau' && /xào/.test(x.n) === !!xaoRoi ? 20 : 0) + (o === 'man' && gannhom[x.loai] === 1 ? 5 : 0) + ((gan[x.id] ?? 999) < 14 ? 3 : (gan[x.id] ?? 999) < 28 ? 1 : 0) - (them[x.id] ? 50 : 0);
  };
  const xep = A => A.map(x => [diem(x), lan(x), x]).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).map(x => x[2]);
  if (o !== 'man' || T.chay) return xep(L);
  // Món mặn: ba món mỗi lần là ba kiểu khác nhau (cá; heo, gà; tôm, trứng, bò...)
  const nhom = [x => x.loai === 'ca', x => ['heo', 'ga'].includes(x.loai), x => ['khac', 'doi', 'mam'].includes(x.loai)].map(f => xep(L.filter(f))), kq = [];
  while (nhom.some(A => A.length)) for (const A of nhom) if (A.length) kq.push(A.shift());
  const mong = kq.filter(x => them[x.id]).slice(0, 2); return [...mong, ...kq.filter(x => !mong.includes(x))];
}
// Danh sách đi chợ: cộng dồn cùng một thứ, nhân theo số người ăn
const DVI = { 'Trứng gà': 'trứng', 'Đậu hũ': 'miếng', 'Nước dừa tươi': 'trái' };
function diCho(T) {
  const n = nha1().nguoi, o = {}, them = (x, k) => x && x.mua.forEach(m => { const a = o[m.g + m.t] ??= { g: m.g, t: m.t, u: m.u, q: 0, v: [] }; if (m.q) { a.q += m.q * k; a.u = m.u; } if (!a.v.includes(x.n)) a.v.push(x.n); });
  them(T.man, T.rieng ? Math.max(1, n - 1) : n); them(T.rieng, 1); them(T.canh, n); them(T.rau, n);
  o['r' + T.qua.n] = { g: 'q', t: T.qua.n, u: 'g', q: T.qua.q * n, v: ['Tráng miệng'] };
  return Object.values(o);
}
const luong = m => { if (!m.q) return ''; if (m.u === 'c') return `${Math.ceil(m.q - 0.05)} ${DVI[m.t] || 'cái'}`; if (m.q >= 1000) return `${so(Math.ceil(m.q / 100 - 0.01) / 10).replace(',0', '')} kg`; const b = m.q < 100 ? 10 : 50; return `${Math.ceil(m.q / b - 0.01) * b} g`; };
const damCua = x => x ? x.mua.filter(m => m.g === 't' && m.q).reduce((a, m) => { const d = DAM.find(r => r[0].test(m.t))?.[1] || 0; return a + (m.u === 'c' ? m.q * d : m.q * d / 100); }, 0) : 0;
const rauCua = x => x ? x.mua.filter(m => m.g === 'r' && m.q).reduce((a, m) => a + m.q, 0) : 0;
// Mỗi người một ngày, hai bữa: đạm từ món và từ cơm (180 g gạo), rau, trái cây
const duChat = T => ({ dam: Math.round(damCua(T.man) + damCua(T.canh) + damCua(T.rau) + 13), damRieng: T.rieng ? Math.round(damCua(T.rieng) + damCua(T.canh) + damCua(T.rau) + 13) : null, rau: Math.round((rauCua(T.man) + rauCua(T.canh) + rauCua(T.rau)) / 10) * 10, qua: T.qua.q });
const thangBe = () => { const s = nha1().sinh; if (!/^\d{4}-\d\d$/.test(s)) return null; const [y, m] = s.split('-').map(Number), d = new Date(); return (d.getFullYear() - y) * 12 + d.getMonth() + 1 - m; };
const themMon = () => { const o = {}; for (const e of sortEV()) if (e.kid === '*' && e.t === 'them' && e.d.date >= addDays(ymd(), -10) && MONID[e.d.id]) { if (e.d.v) (o[e.d.id] ??= {})[e.d.w] = 1; else if (o[e.d.id]) delete o[e.d.id][e.d.w]; } return Object.entries(o).map(([id, w]) => [MONID[id], Object.keys(w)]).filter(x => x[1].length); };

// ----- Màn hình cơm nhà -----
let NGAY = null, DOIO = null, TRANG = 0, TATCA = false;
const ngayCom = () => NGAY || (new Date().getHours() >= 13 ? addDays(ymd(), 1) : ymd());
const nhanNgay = t => t === ymd() ? 'Hôm nay' : t === addDays(ymd(), 1) ? 'Ngày mai' : dayVN(t);
const choTick = t => { const c = LS.get('cho', {}); return c.d === t ? c.l : []; };
const OMON = { man: 'Món mặn', rau: 'Món xào', canh: 'Món canh', qua: 'Trái cây', rieng: 'Phần riêng' };
const tenO = o => o === 'rieng' ? `Phần riêng của ${h(nameOf('n'))}` : OMON[o];
// Món đã chọn. Cách nấu chỉ có ở món lạ và chỉ hiện khi bấm.
function monHtml(T, o) {
  const x = T[o]; if (!x) return '';
  return `<article class="mon"><small>${tenO(o)}</small><h3>${h(x.n)}</h3>${x.lam ? `<details><summary>Cách nấu</summary><ol>${x.lam.map(s => `<li>${h(s)}</li>`).join('')}</ol></details>` : ''}<button class="btn alt" data-ob="doi" data-o="${o}">Chọn lại</button></article>`;
}
// Thứ chính phải mua mà tên món chưa nói
const chinhCua = x => x.mua.filter(m => m.q && m.g !== 'k').sort((a, b) => (a.g === 't' ? 0 : 1) - (b.g === 't' ? 0 : 1) || b.q - a.q).slice(0, 3).map(m => m.t.toLowerCase()).filter(t => !x.n.toLowerCase().includes(t.replace(/ (cắt khoanh|chặt miếng|nguyên con)$/, ''))).join(', ');
// Ba món cho một bước
function chonHtml(T, o) {
  const t = T.ngay, M = +t.slice(5, 7), nut = (id, n, s, tag) => `<button data-ob="chon" data-o="${o}" data-id="${h(id)}"><b>${h(n)}</b>${s ? `<span>${s}</span>` : ''}${tag ? `<em>${tag}</em>` : ''}</button>`;
  if (o === 'qua') return `<div class="tops goi3">${QUA.filter(q => q.thang.includes(M)).map(q => nut(q.n, q.n, 'Đang mùa')).join('')}</div>`;
  const them = Object.fromEntries(themMon().map(([x, w]) => [x.id, w])), L = goiMon(t, o), so3 = Math.ceil(L.length / 3), p = TRANG % so3, A = TATCA ? L : L.slice(p * 3, p * 3 + 3);
  const tag = x => them[x.id] ? `${them[x.id].map(y => h(nameOf(y))).join(', ')} đang thèm` : kyCua(x) && nha1().kieng.includes(kyCua(x)) ? `Có thêm phần riêng cho ${h(nameOf('n'))}` : x.loai === 'mam' ? 'Một nồi đủ món, khỏi xào, khỏi canh' : x.lam ? 'Món lạ, có chỉ cách nấu' : x.thang ? 'Đang mùa' : '';
  return `<div class="tops goi3">${A.map(x => nut(x.id, x.n, h(chinhCua(x)), tag(x))).join('')}</div><p class="row">${TATCA || so3 < 2 ? '' : '<button class="btn alt" data-ob="trang">Coi 3 món khác</button>'}${TATCA ? '' : `<button class="x" data-ob="tatca">Coi hết ${L.length} món</button>`}</p>`;
}
const NHACBUOC = { man: 'Chọn món mặn', rau: 'Chọn món xào', canh: 'Chọn món canh' };
function doiHtml(T) {
  const o = DOIO, x = T[o];
  return `<button class="x" data-ob="thoi">Thôi, giữ món cũ</button><h1>Đổi ${o === 'rieng' ? 'phần riêng' : OMON[o].toLowerCase()}</h1><p>Đang chọn: <b>${h(x?.n || '')}</b></p>${chonHtml(T, o)}${o === 'qua' || !x ? '' : `<p><button class="x" data-ob="bo" data-id="${x.id}">Đừng gợi ý ${h(x.n.toLowerCase())} nữa</button></p>`}`;
}
// Mấy bữa trước nhà đã ăn gì
function daAn() {
  const L = []; for (let i = 1; i <= 7; i++) { const T = thucDon(addDays(ymd(), -i)); if (T.man) L.push(`<li><b>${dayVN(T.ngay)}:</b> ${h([T.man, T.rau, T.canh].filter(Boolean).map(x => x.n).join(', '))}</li>`); }
  return L.length ? `<details><summary>Một tuần nay đã ăn gì</summary><ul class="cb">${L.join('')}</ul></details>` : '';
}
function beHtml(T) {
  const H = nha1(), a = thangBe(), B = h(H.be); if (!H.coBe || a >= 60) return '';
  const lon = a >= 36, tuKy = T.rieng && (T.ky === 'muc' || !T.man.be), ngayso = Math.round(dateOf(T.ngay) / 864e5);
  const phu = PHU[ngayso % PHU.length];
  return `<section class="note be"><h2>Phần của ${B}</h2><p><b>Trưa và chiều:</b> ${lon ? 'cơm mềm' : 'cơm nát'}, khoảng 3/4 tới 1 chén nhỏ mỗi bữa, đủ thịt cá, rau và chút dầu ăn.</p><ul><li><b>Món mặn:</b> ${h(tuKy ? T.rieng.be : T.man.be)}.</li>${T.canh ? `<li><b>Canh:</b> ${h(T.canh.be)}.</li>` : ''}${T.rau ? `<li><b>Món xào:</b> ${h(T.rau.be)}.</li>` : ''}<li><b>Trái cây (${h(T.qua.n.toLowerCase())}):</b> ${h(T.qua.be)}.</li><li><b>Bữa phụ:</b> ${phu}, thêm 1 tới 2 ly sữa trong ngày.</li></ul><p><b>Luôn nhớ:</b> múc phần của bé ra trước khi nêm. Sờ lại từng miếng cá, thịt cho hết xương. Không cho bé ăn đậu phộng nguyên hạt, kẹo cứng, trái tròn trơn còn nguyên. Bé ngồi yên ăn, có người lớn ngồi cạnh. Món mới thì cho một chút rồi coi có nổi mẩn không.</p>${a == null ? '' : `<p class="muted">${B} đang ${a} tháng tuổi.</p>`}</section>`;
}
function choHtml(T) {
  const L = diCho(T), t = T.ngay, tick = choTick(t), nh = [['t', 'Thịt, cá, trứng'], ['r', 'Rau, củ'], ['q', 'Trái cây'], ['k', 'Coi ở nhà còn không']];
  const conLai = L.filter(m => m.g !== 'k' && !tick.includes(m.g + m.t)).length;
  return `<h2>Đi chợ mua gì</h2><p>Mua cho ${nha1().nguoi} người, ăn đủ hai bữa. ${conLai ? `Còn ${conLai} thứ.` : 'Mua đủ rồi đó!'} Mua xong thứ nào chạm vào thứ đó.</p>${voiceOK ? '<button class="btn alt" data-ob="doccho">Đọc danh sách cho nghe</button>' : ''}
  ${nh.map(([g, n]) => { const A = L.filter(m => m.g === g).sort((a, b) => (b.q > 0) - (a.q > 0)); return A.length ? `<h3>${n}</h3><div class="cho">${A.map(m => { const k = m.g + m.t, on = tick.includes(k); return `<button data-ob="cho" data-id="${h(k)}" aria-pressed="${on}" class="${on ? 'on' : ''}"><i>${on ? '✓' : ''}</i><b>${h(m.t)}</b><span>${luong(m) || (g === 'k' ? '' : 'một ít')}</span></button>`; }).join('')}</div>` : ''; }).join('')}
  <p class="muted">Gạo nấu hai bữa: khoảng ${so(nha1().nguoi * 0.18)} kg. Lượng này là ước tính, nhà ăn nhiều hay ít hơn thì chỉnh số người ở cuối trang.</p>`;
}
function comBa() {
  const t = ngayCom(), T = thucDon(t), H = nha1(); if (DOIO) return doiHtml(T);
  const D = duChat(T), b = BUOC.indexOf(T.buoc);
  return `<div class="tabs small ba hai">${[ymd(), addDays(ymd(), 1)].map(x => `<button data-ob="ngay" data-id="${x}" aria-pressed="${x === t}">${nhanNgay(x)}</button>`).join('')}</div>
  <h1>${nhanNgay(t)} nấu gì</h1><p>${dayVN(t)} ${dm(t)}, ${amNoi(t)} âm lịch. Trưa và chiều ăn cùng thực đơn.${T.chay ? ' Hôm nay ăn chay.' : ''}</p>
  ${['man', 'rieng', 'rau', 'canh', ...(T.du ? ['qua'] : [])].map(o => monHtml(T, o)).join('')}
  ${T.tron ? '<p class="reply">Món mắm có đủ cá, thịt, rau rồi nên khỏi thêm món xào và canh. Mắm mặn sẵn: đừng nêm thêm, chan ít nước, ăn nhiều rau. Ai đang uống thuốc tim, huyết áp thì ăn ít thôi.</p>' : ''}
  ${T.buoc ? `<section class="chonmon"><small>Bước ${b + 1} trong 3</small><h2>${NHACBUOC[T.buoc]}</h2>${b ? `<p>Mấy món này hợp với ${h(T.man.n.toLowerCase())}, đủ chất cho cả nhà.</p>` : ''}${chonHtml(T, T.buoc)}<p><button class="x" data-ob="giup">Chọn giúp luôn${b ? ' phần còn lại' : ''}</button></p></section>` : `${choHtml(T)}
  ${beHtml(T)}
  <section class="note"><b>Có đủ chất không?</b><p>Mỗi người được khoảng ${D.dam} g đạm${D.damRieng ? ` (phần riêng ${D.damRieng} g)` : ''}, ${D.rau} g rau củ và ${D.qua} g trái cây từ hai bữa này, chưa tính bữa sáng. Nêm nhạt, để chén nước mắm riêng, ai cần thì chấm. Đồ ăn chiều múc riêng ra, nguội bớt thì cất tủ lạnh trong vòng 2 tiếng, chiều nấu sôi lại.</p></section>`}
  ${daAn()}
  <details class="caicom"><summary>Số người ăn, ${h(H.be)}, món không ăn</summary>${formNha()}${boHtml()}</details>`;
}
const boHtml = () => { const L = Object.keys(soMon().bo).filter(k => MONID[k]); return L.length ? `<p><b>Món đã bảo đừng gợi ý</b></p><div class="chips">${L.map(k => `<button class="chip" data-ob="bolai" data-id="${k}">Gợi ý lại ${h(MONID[k].n.toLowerCase())}</button>`).join('')}</div>` : ''; };
const formNha = () => { const H = nha1(); return `<form data-f="obnha" class="form"><div class="f2"><p><label for="on1">Số người ăn cơm (không tính em bé)</label><select id="on1">${[2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15].map(n => `<option ${n === H.nguoi ? 'selected' : ''}>${n}</option>`).join('')}</select></p><p><label for="on2">Tên em bé ở nhà</label><input id="on2" maxlength="20" autocomplete="off" value="${H.be === 'Em bé' ? '' : h(H.be)}"></p><p><label for="on3">Tháng sinh của bé</label><input id="on3" type="month" value="${h(H.sinh)}" placeholder="2025-06"></p><p><label for="on4">Có phần cho em bé</label><select id="on4"><option value="1">Có</option><option value="0" ${H.coBe ? '' : 'selected'}>Không</option></select></p><p><label for="on5">Ăn chay rằm, mùng một</label><select id="on5"><option value="0">Không</option><option value="1" ${H.chay ? 'selected' : ''}>Có</option></select></p></div><p><b>${h(nameOf('n'))} không ăn</b> (hôm có món này sẽ có phần riêng)</p>${Object.entries(KYMON).map(([k, n]) => `<label class="ck"><input type="checkbox" id="ok-${k}" ${H.kieng.includes(k) ? 'checked' : ''}> ${n}</label>`).join('')}<button class="btn">Lưu</button></form>`; };
const monPhu = T => [T.rau, T.canh, T.rieng].filter(Boolean).map(x => x.n).join(', ') + (T.du ? `. Tráng miệng ${T.qua.n.toLowerCase()}.` : '');
// Cả nhà xem thực đơn và nói mình thèm món gì
function comNha() {
  const w = me(), T = thucDon(ymd()), M = thucDon(addDays(ymd(), 1)), X = themMon(), cua = X.filter(x => x[1].includes(w)).map(x => x[0].id);
  const o = T => `<article class="mis"><small>${nhanNgay(T.ngay)}, ${dayVN(T.ngay).toLowerCase()}</small>${T.man ? `<h3>${h(T.man.n)}</h3><p>${h(monPhu(T))}</p>` : `<p>${h(nameOf('n'))} chưa chọn món. Thèm gì thì nói liền đi.</p>`}</article>`;
  const ds = MONAN.filter(x => ngon(x, ymd()));
  return `<h2 class="dau">Cơm nhà</h2><div class="mlist">${o(T)}${o(M)}</div><h2>Đang thèm món gì?</h2><p>Chọn món, ${h(nameOf('n'))} sẽ thấy lúc lên thực đơn.</p>${X.length ? `<p class="reply">Đang được mong: ${X.map(([x, y]) => `${h(x.n)} (${y.map(z => h(nameOf(z))).join(', ')})`).join('; ')}.</p>` : ''}<div class="chips">${ds.map(x => `<button class="chip ${cua.includes(x.id) ? 'on' : ''}" aria-pressed="${cua.includes(x.id)}" data-ob="them" data-id="${x.id}">${h(x.n)}</button>`).join('')}</div>`;
}

// ----- Sức khỏe của ông bà -----
const GIO = { s: ['sáng', '07:30'], t: ['trưa', '12:00'], c: ['chiều', '18:00'], d: ['tối', '20:30'] };
const CAM = ['Khỏe re', 'Bình thường', 'Hơi mệt', 'Không khỏe'];
const VIEC = { o: [['tuoi', 'Tưới cây'], ['don', 'Dọn nhà'], ['bo', 'Đi bộ, tập nhẹ'], ['caphe', 'Cà phê với bạn'], ['chau', 'Coi cháu'], ['choi', 'Đi chơi xa']], n: [['cho', 'Đi chợ'], ['nau', 'Nấu cơm'], ['bo', 'Đi bộ, tập nhẹ'], ['chau', 'Coi cháu'], ['tivi', 'Coi tivi, nghe nhạc'], ['ban', 'Gặp bạn bè']] };
const thuocCua = w => Object.entries(state(w).set.thuoc || {}).filter(([k, v]) => GIO[k] && v);
let LAOC = { key: '' };
// Gom mọi thứ ông bà ghi lại theo ngày
function laoNgay(w) {
  const key = EV.length + (EV[EV.length - 1]?.id || ''); if (LAOC.key !== key) LAOC = { key };
  if (LAOC[w]) return LAOC[w]; const o = { D: {}, ha: [], tuoi: {} };
  for (const e of sortEV()) if (e.kid === w) { const d = e.d, D = () => o.D[d.date] ??= { uong: {}, viec: {}, nhac: {} }; if (e.t === 'uong') { if (d.v) D().uong[d.g] = e.ts; else delete D().uong[d.g]; } else if (e.t === 'cam') D().cam = d.v; else if (e.t === 'viec') { if (d.v) D().viec[d.i] = 1; else delete D().viec[d.i]; } else if (e.t === 'ha') o.ha.push({ d: d.date, ts: e.ts, t: +d.t, m: +d.m, n: +d.n || 0 }); else if (e.t === 'nhac') D().nhac[d.g + (d.len || '')] = 1; else if (e.t === 'tuoi') o.tuoi[d.id] = d.date; }
  return LAOC[w] = o;
}
const nayCua = w => laoNgay(w).D[ymd()] || { uong: {}, viec: {}, nhac: {} };
const haMuc = x => x.t >= 180 || x.m >= 110 ? 3 : x.t >= 140 || x.m >= 90 ? 2 : x.t < 90 || x.m < 60 ? 1 : 0;
const HA = ['Trong khoảng ổn.', 'Hơi thấp. Ngồi hoặc nằm nghỉ, uống nước, đứng dậy từ từ. Thấy choáng thì gọi con cháu.', 'Hơi cao. Ngồi nghỉ 5 phút rồi đo lại. Nhiều ngày vẫn từ 140/90 trở lên thì đi khám.', 'Rất cao. Ngồi nghỉ 5 phút, đo lại. Vẫn cao thì đi khám ngay, gọi con cháu chở. Có đau ngực, khó thở, méo miệng, yếu tay chân thì gọi 115.'];
const goiHtml = () => { const s = nha1().sdt, L = ['b', 'm'].filter(x => s[x]); return `<div class="row goi"><a class="btn do" href="tel:115">Gọi cấp cứu 115</a>${L.map(x => `<a class="btn" href="tel:${h(s[x])}">Gọi ${h(nameOf(x))}</a>`).join('')}</div>`; };
const nguyHtml = () => `<section class="nguy"><h2>Gọi 115 ngay khi có một trong các dấu này</h2><ul><li>Đau thắt, nặng ngực, lan ra tay, cổ hoặc hàm.</li><li>Khó thở nhiều, vã mồ hôi, da tái.</li><li>Méo miệng, yếu một bên tay chân, nói khó.</li><li>Ngất, gọi không tỉnh.</li></ul><p>Đừng tự chạy xe đi bệnh viện. Đừng ngại phiền con cháu.</p>${goiHtml()}</section>`;
function thuocHtml(w) {
  const L = thuocCua(w), N = nayCua(w); if (!L.length) return '';
  return `<section class="thuoc"><h2>Thuốc hôm nay</h2>${L.map(([g, t]) => `<button data-ob="uong" data-id="${g}" aria-pressed="${!!N.uong[g]}" class="${N.uong[g] ? 'on' : ''}"><i>${N.uong[g] ? '✓' : ''}</i><b>${N.uong[g] ? 'Đã uống' : 'Chưa uống'} thuốc ${GIO[g][0]}</b><span>${h(t)}</span></button>`).join('')}</section>`;
}
function camHtml(w) {
  const c = nayCua(w).cam;
  return `<section class="cam"><h2>${c == null ? 'Hôm nay thấy trong người sao?' : `Hôm nay: ${CAM[c].toLowerCase()}`}</h2><div class="row">${CAM.map((n, i) => `<button data-ob="cam" data-id="${i}" aria-pressed="${c === i}">${face([0, 1, 3, 4][i])}<b>${n}</b></button>`).join('')}</div></section>${c === 3 ? nguyHtml() : c === 2 ? `<p class="reply">Nghỉ ngơi, uống nước, đo huyết áp nếu có máy. Mệt hoài không bớt thì gọi con cháu.</p>` : ''}`;
}
const viecHtml = w => { const N = nayCua(w); return `<h2>Hôm nay làm gì rồi</h2><div class="viec">${VIEC[w].map(([i, n]) => `<button data-ob="viec" data-id="${i}" aria-pressed="${!!N.viec[i]}" class="${N.viec[i] ? 'on' : ''}">${h(n)}</button>`).join('')}</div>`; };
const haForm = w => `<form data-f="obha" data-k="${w}" class="form"><div class="f2"><p><label for="h1">Số trên (tâm thu)</label><input id="h1" type="number" inputmode="numeric" min="60" max="260" required></p><p><label for="h2">Số dưới (tâm trương)</label><input id="h2" type="number" inputmode="numeric" min="30" max="160" required></p></div><button class="btn">Lưu huyết áp</button></form>`;
const haBang = (w, n) => { const L = laoNgay(w).ha.slice(-n).reverse(); return L.length ? `<div class="tblw"><table><thead><tr><th>Ngày</th><th>Giờ</th><th>Huyết áp</th><th></th></tr></thead><tbody>${L.map(x => `<tr><td>${dm(x.d)}</td><td>${hm(x.ts)}</td><td><b>${x.t}/${x.m}</b></td><td>${['Ổn', 'Hơi thấp', 'Hơi cao', 'Rất cao'][haMuc(x)]}</td></tr>`).join('')}</tbody></table></div>` : ''; };
const thuocForm = w => { const t = state(w).set.thuoc || {}, s = state(w).set; return `<form data-f="obthuoc" data-k="${w}" class="form"><p>Ghi đúng như toa bác sĩ. Buổi nào không uống thì để trống.</p>${Object.entries(GIO).map(([k, [n, g]]) => `<label for="tg-${k}">Buổi ${n} (khoảng ${g})</label><input id="tg-${k}" maxlength="120" autocomplete="off" value="${h(t[k] || '')}">`).join('')}<label for="tg-kham">Ngày tái khám</label><input id="tg-kham" type="date" value="${h(s.taikham || '')}"><button class="btn">Lưu thuốc</button></form>`; };
function khoeLao(w) {
  const l = laoNgay(w).ha.slice(-1)[0], T = thuocCua(w), kham = state(w).set.taikham;
  return `<h1>Sức khỏe</h1>${camHtml(w)}${kham >= ymd() ? `<p class="reply">Tái khám ${dayVN(kham).toLowerCase()} ${dm(kham)}. Nhớ mang toa thuốc và sổ huyết áp.</p>` : ''}${thuocHtml(w)}
  <details ${T.length ? '' : 'open'}><summary>${T.length ? 'Sửa thuốc, ngày tái khám' : 'Có uống thuốc mỗi ngày không? Ghi vào đây'}</summary>${thuocForm(w)}</details>
  ${T.length ? `<section class="note"><b>Uống thuốc cho đúng</b><p>Thấy khỏe cũng đừng tự bỏ thuốc hay đổi liều, hỏi bác sĩ trước. Quên một lần thì lần sau uống như bình thường, không uống gấp đôi. Đang uống thuốc tim, thuốc mỡ máu thì hỏi bác sĩ trước khi ăn bưởi chùm hay uống thêm thuốc nam, thuốc bổ.</p><p>Muốn điện thoại tự kêu đúng giờ: mở app Sức khỏe trên iPhone, chọn Thuốc, thêm giờ uống. Nhờ con cháu cài một lần là xong.</p></section>` : ''}
  <h2>Huyết áp</h2>${l ? `<p class="big"><b>${l.t}/${l.m}</b> đo ngày ${dm(l.d)}. ${HA[haMuc(l)]}</p>` : '<p>Có máy đo thì ghi vào đây, bác sĩ coi lại rất tiện.</p>'}${haForm(w)}<details><summary>Đo sao cho đúng</summary><ol><li>Nghỉ yên 5 tới 10 phút. Trước đó đừng uống cà phê, hút thuốc.</li><li>Ngồi ghế có tựa, tay để trên bàn, ngang tim. Không nói chuyện.</li><li>Đo hai lần, cách nhau 1 tới 2 phút.</li></ol></details>${haBang(w, 7)}
  ${tapHtml(w)}${thoiHtml(w)}${chamHtml(w)}
  ${nguyHtml()}<p class="srcs">Theo <a href="https://www.nhs.uk/conditions/heart-attack/symptoms/" target="_blank" rel="noopener noreferrer">NHS</a>, <a href="https://heartfoundation.org.au/your-heart/support/heart-medicines-faq" target="_blank" rel="noopener noreferrer">Heart Foundation</a>, <a href="https://www.vinmec.com/vi/tin-tuc/thong-tin-suc-khoe/cach-do-huyet-ap-theo-huong-dan-cua-bo-y-te/" target="_blank" rel="noopener noreferrer">quy trình đo của Bộ Y tế</a>. Không thay lời bác sĩ đang điều trị.</p>`;
}
// Mẹo mỗi ngày, xoay vòng: [câu ngắn, giải thích, nguồn, đường dẫn]
const MEO = [
  ['Uống nước dù chưa thấy khát', 'Lớn tuổi thì ít thấy khát. Để sẵn bình nước chỗ hay ngồi, uống từng ngụm cả ngày.', 'Đại học Nevada', 'https://www.unr.edu/nevada-today/news/2026/sanford-center-hydration-aging'],
  ['Tập mà vẫn nói chuyện được là đúng sức', 'Hụt hơi thì đi chậm lại. Đau ngực, chóng mặt thì ngừng liền.', 'British Heart Foundation', 'https://www.bhf.org.uk/informationsupport/heart-matters-magazine/activity/finding-safe-exercise-limits'],
  ['Đi ngủ và thức dậy đúng một giờ', 'Ban ngày đừng ngủ nhiều quá thì tối dễ ngủ hơn. Mất ngủ hoài thì đi khám, đừng tự mua thuốc.', 'Nhân Dân', 'https://nhandan.vn/phong-tranh-roi-loan-giac-ngu-o-nguoi-cao-tuoi-post789358.html'],
  ['Khám mắt mỗi một, hai năm', 'Nhìn rõ thì ít té. Nghe không rõ thì cũng đi đo tai luôn.', 'Bộ Y tế Hoa Kỳ', 'https://odphp.health.gov/myhealthfinder/healthy-living/physical-activity/protect-your-health-you-grow-older'],
  ['Ai gọi xưng công an, bảo hiểm, đòi mã OTP thì cúp máy', 'Cơ quan nhà nước không xin mật khẩu, mã OTP qua điện thoại. Cúp máy rồi gọi hỏi con cháu.', 'CafeF', 'https://cafef.vn/nguoi-dan-co-so-bhxh-the-bhyt-chu-y-thong-bao-quan-trong-tu-cong-an-188261217171458917.chn'],
  ['Tắm và vô nhà vệ sinh, chỗ dễ té nhất', 'Lót thảm chống trơn, gắn tay vịn, để đèn sáng. Dép phải ôm chân và có đế bám.', 'nidirect', 'https://www.nidirect.gov.uk/articles/how-reduce-falls'],
  ['Mỗi ngày nhúc nhích một chút là tốt rồi', 'Từ 65 tuổi nên vận động nhẹ mỗi ngày, cả tuần cộng lại 150 phút. Tưới cây, dọn nhà cũng tính là vận động nhẹ.', 'NHS', 'https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-older-adults/'],
  ['Từ năm 2026, người cao tuổi được khám miễn phí mỗi năm ít nhất một lần', 'Hỏi trạm y tế phường lịch khám. Đi buổi sáng, mang thẻ bảo hiểm y tế và toa thuốc đang uống.', 'VOV', 'https://vov.vn/xa-hoi/nguoi-cao-tuoi-duoc-kham-suc-khoe-dinh-ky-mien-phi-it-nhat-moi-nam-1-lan-post1309111.vov'],
  ['Ngừa cúm mỗi năm một mũi', 'Người từ 60 tuổi có loại liều cao riêng. Chích xong khoảng hai tuần mới đủ sức chống. Hỏi bác sĩ trước khi chích.', 'VnExpress', 'https://vnexpress.net/nguoi-cao-tuoi-nang-cap-vaccine-cum-dip-cuoi-nam-5158474.html'],
  ['Có người gọi báo con cháu cấp cứu, cần tiền gấp', 'Khoan chuyển. Cúp máy, tự bấm số của con cháu gọi lại. Kẻ gian giả được cả giọng nói lẫn hình ảnh.', 'Nhân Dân', 'https://nhandan.vn/ocop/canh-giac-truoc-cuoc-goi-lua-dao-deepfake-post767639.html'],
  ['Cất dây điện, thảm trơn khỏi lối đi', 'Dọn lối đi cho trống, nước đổ thì lau liền, ban đêm để đèn nhỏ dọc đường ra nhà vệ sinh.', 'nidirect', 'https://www.nidirect.gov.uk/articles/how-reduce-falls'],
  ['Uống thuốc chung với một việc ngày nào cũng làm', 'Để hộp thuốc cạnh bàn chải hoặc chỗ ăn sáng thì ít quên. Hộp chia theo ngày trong tuần cũng rất tiện.', 'Heart Foundation', 'https://heartfoundation.org.au/your-heart/support/heart-medicines-faq'],
  ['Ngồi coi tivi lâu thì đứng dậy giữa chừng', 'Hết một tập phim, đi một vòng trong nhà, uống miếng nước. Ngồi lâu quá không tốt cho người lớn tuổi.', 'NHS', 'https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-older-adults/'],
  ['Hấp, luộc nhiều hơn chiên', 'Bỏ bớt da, mỡ, nội tạng. Dầu chiên rồi đừng dùng lại. Gừng, tỏi, hành làm món nhạt vẫn thơm.', 'Vinmec', 'https://www.vinmec.com/vie/bai-viet/goi-y-thuc-don-cho-nguoi-bi-benh-mach-vanh-vi'],
];
const soNgay = () => Math.round((dateOf(ymd()) - dateOf('2026-12-21')) / 864e5);
const meoHtml = w => { const x = MEO[(soNgay() + (w === 'n' ? 5 : 0)) % MEO.length]; return `<section class="note"><small>Nhớ một điều</small><h3>${x[0]}</h3><p>${x[1]}</p><p class="srcs">Theo <a href="${x[3]}" target="_blank" rel="noopener noreferrer">${x[2]}</a></p></section>`; };

// ----- Cây cảnh -----
// Việc theo tháng dương ở miền Nam; riêng mai tính theo âm lịch
const VUON = { kho: ['Mùa khô, đất mau ráo', ['Tưới sáng sớm hoặc chiều mát, tưới gốc cho thấm sâu. Giữa trưa nắng gắt thì đừng tưới.', 'Phủ rơm hoặc lá khô quanh gốc để giữ ẩm.', 'Lau bụi lá, coi mặt dưới lá có rầy, nhện đỏ không.']], mua: ['Mùa mưa, coi chừng úng', ['Chậu nào đọng nước thì khoan thêm lỗ hoặc kê cao lên.', 'Tỉa bớt cành rậm cho thoáng, lá bệnh thì ngắt bỏ.', 'Đổ nước trong dĩa lót chậu, chum vại mỗi tuần để khỏi có lăng quăng.']] };
const MAI = a => a.m === 12 ? (a.d < 10 ? 'Tháng chạp rồi. Coi nụ mai: nụ còn nhỏ thì chuẩn bị lặt lá sớm, nụ đã lớn thì lặt trễ hơn.' : a.d <= 20 ? 'Đang trong khoảng lặt lá mai. Nụ nhỏ thì lặt trước rằm, nụ lớn thì lặt sau rằm vài ngày. Năm nóng hoa nở sớm hơn.' : 'Mai đã lặt lá thì giữ ẩm đều, để chỗ nắng. Nở chậm thì tưới nước hơi ấm, nở sớm quá thì đưa vào mát.') : a.m === 1 ? (a.d <= 7 ? 'Hết Tết đưa mai ra chỗ râm mát sớm, lặt bỏ hoa và nụ còn sót cho cây nghỉ.' : a.d <= 20 ? 'Tỉa cành mai trước rằm, trễ nhất là 20 tháng giêng. Cắt bớt khoảng một phần ba.' : 'Mai ra chồi non, coi chừng bọ trĩ.') : a.m === 2 ? 'Đưa mai dần ra nắng, bón phân hữu cơ.' : a.m === 3 || a.m === 4 ? 'Thay đất cho mai nếu cần. Thay xong đừng bón phân liền.' : 'Mai đang nuôi nụ cho Tết sau: rửa rong rêu trên thân, giữ đủ nắng, đủ nước.';
function cayHtml() {
  const L = state('o').set.cay || [], T = laoNgay('o').tuoi, t = ymd(), m = new Date().getMonth() + 1, V0 = VUON[m >= 5 && m <= 11 ? 'mua' : 'kho'];
  const con = c => { const l = T[c.id]; return l ? Math.round((dateOf(addDays(l, c.k)) - dateOf(t)) / 864e5) : 0; };
  return `<h1>Cây cảnh</h1>${L.length ? `<h2>Cây của ${h(nameOf('o'))}</h2><div class="cho cay">${[...L].sort((a, b) => con(a) - con(b)).map(c => { const n = con(c), xong = T[c.id] === t; return `<button data-ob="tuoi" data-id="${h(c.id)}" class="${xong ? 'on' : n <= 0 ? 'can' : ''}" ${xong ? 'disabled' : ''}><i>${xong ? '✓' : ''}</i><b>${h(c.n)}</b><span>${xong ? 'Tưới rồi' : n <= 0 ? 'Tới lượt tưới' : `Còn ${n} ngày`}</span></button>`; }).join('')}</div>` : '<p>Ghi tên mấy cây trong nhà, trang nhắc cây nào tới lượt tưới.</p>'}
  <form data-f="obcay" class="form"><div class="f2"><p><label for="cy1">Tên cây</label><input id="cy1" maxlength="30" required autocomplete="off" placeholder="Mai trước sân"></p><p><label for="cy2">Mấy ngày tưới một lần</label><select id="cy2">${[1, 2, 3, 5, 7, 14].map(n => `<option value="${n}">${n === 1 ? 'Mỗi ngày' : n + ' ngày'}</option>`).join('')}</select></p></div><button class="btn">Thêm cây</button></form>
  ${L.length ? `<details><summary>Bỏ bớt cây khỏi danh sách</summary><div class="chips">${L.map(c => `<button class="chip" data-ob="bocay" data-id="${h(c.id)}">Bỏ ${h(c.n)}</button>`).join('')}</div></details>` : ''}
  <h2>${V0[0]}</h2><ul class="buoc">${V0[1].map(x => `<li>${x}</li>`).join('')}</ul>
  <section class="note"><b>Cây mai, ${amNoi(t)} âm lịch</b><p>${MAI(amLich(t))}</p><p class="srcs">Phần sau Tết theo <a href="https://vnexpress.net/cham-soc-cay-mai-sau-tet-2426091.html" target="_blank" rel="noopener noreferrer">VnExpress</a>. Ngày lặt lá là kinh nghiệm chung, coi nụ cây nhà mình mà canh.</p></section>
  <section class="note"><b>Giữ lưng, giữ gối</b><p>Bưng chậu nặng thì nhờ con cháu. Tưới bằng vòi nhẹ hơn xách thùng. Ngồi ghế thấp khi nhổ cỏ, đội nón, mang nước theo uống.</p></section>`;
}

// ----- Nghe và coi -----
const NHAC = [['Dạ cổ hoài lang', 'Cao Văn Lầu'], ['Tình anh bán chiếu', 'Viễn Châu'], ['Còn thương rau đắng mọc sau hè', 'Bắc Sơn'], ['Hình bóng quê nhà', 'Thanh Sơn'], ['Thành phố buồn', 'Lam Phương'], ['Chiếc áo bà ba', 'Trần Thiện Thanh'], ['Em đi trên cỏ non', 'Bắc Sơn'], ['Duyên kiếp', 'Lam Phương'], ['Áo mới Cà Mau', 'Thanh Sơn'], ['Lòng mẹ', 'Y Vân'], ['Hành trình trên đất phù sa', 'Thanh Sơn'], ['Nỗi buồn hoa phượng', 'Thanh Sơn'], ['Rước tình về với quê hương', 'Hoàng Thi Thơ'], ['Sầu tím thiệp hồng', 'Minh Kỳ, Hoài Linh']];
const lk = (u, t, c = 'btn') => `<a class="${c}" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
function ngheHtml(w) {
  const i = soNgay(), B = [0, 1, 2].map(k => NHAC[(i * 3 + k + (w === 'o' ? 6 : 0)) % NHAC.length]);
  return `<h1>${w === 'n' ? 'Coi tivi, nghe nhạc' : 'Coi, đọc và nghe'}</h1>${tiviHtml()}
  <h2>Ba bài hôm nay</h2><div class="cho">${B.map(([t, a]) => lk('https://www.youtube.com/results?search_query=' + encodeURIComponent(`${t} ${a}`), `<b>${t}</b><span>${a}</span>`, 'bai')).join('')}</div>
  ${truyenHtml(w)}
  <h2>Đi chơi xa nhớ mang</h2><ul class="buoc"><li>Thuốc đủ ngày, dư thêm vài ngày, để túi xách tay. Mang theo toa.</li><li>Căn cước, thẻ bảo hiểm y tế, điện thoại sạc đầy.</li><li>Giày êm đã mang quen, nón, áo khoác mỏng, bình nước.</li><li>Nhắn con cháu biết đi đâu, ở đâu, chừng nào về.</li><li>Đi xe lâu thì cứ một hai tiếng xuống đi lại cho đỡ tê chân.</li></ul>${meoHtml(w)}`;
}

// ----- Trang của ông, trang của bà -----
const LTAB = { o: [['now', 'Hôm nay', 'M3 10l7-6 7 6v7h-5v-4H8v4H3z'], ['cay', 'Cây cảnh', 'M10 18V9M10 9c0-4 3-6 7-6 0 4-3 6-7 6zM10 12c0-3-3-5-7-5 0 3 3 5 7 5z'], ['khoe', 'Sức khỏe', 'M10 17S3 12 3 7.500A3.500 3.500 0 0 1 10 6a3.500 3.500 0 0 1 7 1.500C17 12 10 17 10 17z'], ['nghe', 'Đọc, nghe', 'M7 15V4l9-2v11M7 15a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM16 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0z'], ['nha', 'Cả nhà', 'M5 6h10a4 4 0 0 1 3 8l-3-2H5l-3 2a4 4 0 0 1 3-8z']], n: [['now', 'Cơm nhà', 'M3 9h14a7 7 0 0 1-14 0zM7 6V3M10 6V3M13 6V3'], ['khoe', 'Sức khỏe', 'M10 17S3 12 3 7.500A3.500 3.500 0 0 1 10 6a3.500 3.500 0 0 1 7 1.500C17 12 10 17 10 17z'], ['nghe', 'Nghe, coi', 'M3 4h14v10H3zM7 17h6'], ['nha', 'Cả nhà', 'M5 6h10a4 4 0 0 1 3 8l-3-2H5l-3 2a4 4 0 0 1 3-8z']] };
const LAOTAB = w => LTAB[w].some(x => x[0] === tab) ? tab : 'now';
function laoHtml() {
  const w = adult, t = tab = LAOTAB(w), N = h(nameOf(w)), g = new Date().getHours(), chaoL = g < 11 ? 'Chào buổi sáng' : g < 14 ? 'Trưa rồi' : g < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  const dau = `<p class="chaol"><b>${chaoL}, ${N}.</b> ${dayVN(ymd())} ${dm(ymd())}, ${amNoi(ymd())}.</p>`, T = thucDon(ymd());
  const lan1 = LS.get('laobiet_' + w, 0) ? '' : `<section class="note"><b>Nói trước để ${N} biết</b><p>Thuốc, huyết áp và chuyện trong người ghi ở đây thì ba mẹ của các cháu xem được, để còn chăm. Các cháu không thấy.</p><button class="btn" data-ob="biet">Biết rồi</button></section>`;
  const nhanh = `${thuocHtml(w)}${camHtml(w)}`;
  const than = t === 'nha' ? nhaHtml() : t === 'khoe' ? khoeLao(w) : t === 'cay' ? cayHtml() : t === 'nghe' ? ngheHtml(w) : w === 'n' ? (DOIO ? comBa() : `${dau}${lan1}${nhanh}${comBa()}${viecHtml(w)}${meoHtml(w)}`)
    : `${dau}${lan1}${nhanh}${viecHtml(w)}<article class="mon"><small>Cơm nhà hôm nay</small>${T.man ? `<h3>${h(T.man.n)}</h3><p>${h(monPhu(T))}</p>` : `<p>${h(nameOf('n'))} chưa chọn món.</p>`}</article>${nhaTiles()}${meoHtml(w)}${goiHtml()}`;
  return `<div class="par lao"><header><p class="me">${ava(w)}<span><b>${N}</b></span></p>${nutRa}</header>${than}<nav>${LTAB[w].map(([k, n, p]) => `<button data-tab="${k}" ${k === t ? 'aria-current="page"' : ''}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${p}"/></svg>${n}${k === 'nha' ? `<span class="bdg">${huyHieu()}</span>` : ''}</button>`).join('')}</nav></div>`;
}

// ----- Ba mẹ xem để hỗ trợ -----
function laoTuan(w) {
  const o = laoNgay(w), t = ymd(), ds = [...Array(7)].map((_, i) => addDays(t, i - 6)), th = thuocCua(w), dau = LS.get ? EV.filter(e => e.kid === w && ['uong', 'cam', 'viec', 'ha'].includes(e.t)).reduce((m, e) => e.d.date < m ? e.d.date : m, t) : t;
  // Chỉ tính từ ngày bắt đầu dùng; hôm nay chỉ tính buổi đã qua giờ
  const batThuoc = EV.filter(e => e.kid === w && e.t === 'set' && e.d.v?.thuoc).reduce((m, e) => e.d.date < m ? e.d.date : m, t);
  let can = 0, da = 0; const quen = [];
  for (const d of ds) if (d >= batThuoc) for (const [g] of th) { if (d === t && hm(Date.now()) < GIO[g][1]) continue; if (d === batThuoc && d !== t) { if (o.D[d]?.uong[g]) { can++; da++; } continue; } can++; if (o.D[d]?.uong[g]) da++; else quen.push([d, g]); }
  const viec = {}; for (const d of ds) for (const i in o.D[d]?.viec || {}) viec[i] = (viec[i] || 0) + 1;
  const cam = ds.map(d => [d, o.D[d]?.cam]).filter(x => x[1] != null), ghi = Object.keys(o.D).sort().pop() || o.ha.slice(-1)[0]?.d;
  return { ds, can, da, quen, viec, cam, ghi, dau, th, ha: o.ha };
}
function goiYLao(w) {
  const W = laoTuan(w), N = nameOf(w), a = [], t = ymd(), S = state(w).set, ngaydung = Math.round((dateOf(t) - dateOf(W.dau)) / 864e5) + 1;
  if (!family()['pin_' + w]) return [`${N} chưa vào trang lần nào. Mở máy của ${N}, chọn "${N}" ở màn hình đầu, đặt mã rồi thêm vào màn hình chính.`];
  if (W.cam.slice(-1)[0]?.[0] === t && W.cam.slice(-1)[0][1] === 3) a.push(`Hôm nay ${N} ghi là không khỏe. Gọi hỏi ngay.`);
  if (!W.th.length) a.push(`Chưa ghi thuốc cho ${N}. Hỏi xem có uống thuốc hằng ngày không, rồi nhập giúp ở dưới theo toa.`);
  else if (W.quen.length >= 2) a.push(`7 ngày qua có ${W.quen.length} lần chưa bấm đã uống thuốc. Có khi uống rồi mà quên bấm, hỏi lại nhẹ nhàng. Quên thiệt thì mua hộp chia thuốc theo ngày, và cài nhắc giờ trong app Sức khỏe trên iPhone.`);
  const H = W.ha.filter(x => x.d >= addDays(t, -14)), cao = H.slice(-3); if (cao.length && Math.max(...cao.map(haMuc)) === 3) a.push('Có lần đo huyết áp rất cao (từ 180/110). Đưa đi khám sớm. Có đau ngực, khó thở, méo miệng, yếu tay chân thì gọi 115.');
  else if (cao.length >= 3 && cao.every(x => haMuc(x) === 2)) a.push('3 lần đo gần nhất đều từ 140/90 trở lên. Nên hẹn bác sĩ, mang theo bảng huyết áp ở dưới.');
  else if (!H.length) a.push(`2 tuần nay chưa ghi huyết áp. Cuối tuần ghé đo giúp ${N} một lần, sẵn ngồi nói chuyện.`);
  if (W.cam.filter(x => x[1] >= 2).length >= 3) a.push(`Tuần này ${N} ghi mệt ${W.cam.filter(x => x[1] >= 2).length} ngày. Hỏi kỹ chuyện ngủ, ăn, thuốc mới đổi, rồi tính chuyện đi khám.`);
  if (S.taikham) { const n = Math.round((dateOf(S.taikham) - dateOf(t)) / 864e5); if (n >= 0 && n <= 7) a.push(`Còn ${n} ngày nữa tái khám. Sắp người chở và chuẩn bị toa cũ.`); else if (n < 0) a.push('Ngày tái khám đã qua. Đi rồi thì nhập ngày hẹn mới.'); else if (n <= 0) a.push('Hôm nay tái khám.'); }
  if ((W.viec.chau || 0) >= 5) a.push(`${N} coi cháu ${W.viec.chau} ngày trong tuần. Sắp xếp cho ${N} nghỉ trọn một buổi.`);
  if (w === 'n' && (W.viec.nau || 0) >= 6) a.push(`${N} nấu cơm ${W.viec.nau} ngày liền. Chủ nhật này đổi phiên: cả nhà nấu, hoặc ra ngoài ăn.`);
  if (w === 'n' && (W.viec.cho || 0) >= 5) a.push('Mấy món nặng như gạo, nước mắm, dầu ăn thì vợ chồng mình mua sẵn, để sáng đi chợ chỉ xách rau với cá.');
  if (ngaydung >= 7 && !(W.viec.bo > 0)) a.push(`Tuần này chưa thấy ${N} đi bộ hay tập. Rủ đi cùng 15 phút buổi chiều, có cháu đi theo càng vui.`);
  if (w === 'o' && ngaydung >= 7 && !(W.viec.caphe > 0)) a.push(`Tuần này ${N} chưa ghi lần nào gặp bạn. Hỏi xem có gì không, có khi chỉ cần chở đi một bữa cà phê.`);
  if (W.ghi && W.ghi < addDays(t, -1)) a.push(`Từ ${dm(W.ghi)} tới giờ ${N} chưa ghi gì. Gọi hỏi thăm một câu.`);
  return a.length ? a : [`${N} đang ổn. Khen một câu, tối kể ${w === 'o' ? 'ông' : 'bà'} nghe chuyện các cháu.`];
}
const VGAN = [['o', 'Rủ các cháu tưới cây cùng ông, mỗi đứa nhận nuôi một chậu.'], ['n', 'Cho một cháu đi chợ với bà cuối tuần, tự cầm danh sách và tính tiền.'], ['n', 'Nhờ bà dạy một món. Quay clip lại, sau này quý lắm.'], ['o', 'Hỏi ông về hồi nhỏ, mấy cháu ghi lại ba câu.'], ['n', 'Tối coi chung với bà một chương trình ca nhạc.'], ['o', 'Rủ ông đánh cờ caro trong mục Chơi và thách đấu.']];
let lw = 'n';
function laoBaMe() {
  const w = lw, N = h(nameOf(w)), W = laoTuan(w), N0 = nayCua(w), Hn = nha1(), v = [...VIEC[w], ...THOI].filter(([i]) => W.viec[i]), g = VGAN[(Math.floor(soNgay() / 7) % VGAN.length)];
  return `<div class="tabs small">${LAO.map(x => `<button data-ob="lw" data-id="${x}" aria-pressed="${x === w}">${h(nameOf(x))}</button>`).join('')}</div>
  <h2 class="dau">Nên giúp gì</h2><ul class="cb">${goiYLao(w).map(x => `<li>${h(x)}</li>`).join('')}</ul>
  <div class="figs"><p><b>${N0.cam == null ? 'Chưa ghi' : CAM[N0.cam]}</b>trong người hôm nay</p>${W.th.length ? `<p><b>${W.da}/${W.can}</b>lần uống thuốc, 7 ngày qua</p>` : ''}${W.ha.length ? `<p><b>${W.ha.slice(-1)[0].t}/${W.ha.slice(-1)[0].m}</b>huyết áp ngày ${dm(W.ha.slice(-1)[0].d)}</p>` : ''}</div>
  ${W.th.length ? `<h2>Thuốc hôm nay</h2><p>${W.th.map(([k]) => `<span class="chip ${N0.uong[k] ? 'on' : ''}">Thuốc ${GIO[k][0]}: ${N0.uong[k] ? `uống lúc ${hm(N0.uong[k])}` : 'chưa bấm'}</span>`).join(' ')}</p>${W.th.some(([k]) => !N0.uong[k]) && family()['pin_' + w] ? `<button class="btn" data-ob="nhac">Nhắc ${N} uống thuốc</button>` : ''}` : ''}
  <h2>7 ngày qua</h2><p>${W.cam.length ? W.cam.map(([d, c]) => `<span class="chip">${dayVN(d)}: ${CAM[c].toLowerCase()}</span>`).join(' ') : 'Chưa ghi trong người thế nào.'}</p><p>${v.length ? v.map(([i, n]) => `<span class="chip">${n}: ${W.viec[i]} ngày</span>`).join(' ') : 'Chưa ghi việc làm trong ngày.'}</p>${haBang(w, 20)}
  <h2>Cả nhà vui với ông bà</h2><p>${h(g[1])}</p>
  ${w === 'n' ? `<h2>Cơm nhà</h2>${[0, 1].map(i => { const T = thucDon(addDays(ymd(), i)), D = duChat(T); return `<p><b>${nhanNgay(T.ngay)}:</b> ${T.man ? `${h([T.man, T.rieng, T.rau, T.canh].filter(Boolean).map(x => x.n).join(', '))}.${T.du ? ` Mỗi người khoảng ${D.dam} g đạm, ${D.rau + D.qua} g rau và trái cây.` : ''}` : 'chưa chọn món.'}</p>`; }).join('')}${daAn()}<details><summary>Số người ăn, em bé, món không ăn</summary>${formNha()}</details>` : ''}
  <details><summary>Thuốc và ngày tái khám của ${N}</summary>${thuocForm(w)}</details><details><summary>Ghi huyết áp giúp ${N}</summary>${haForm(w)}</details>
  <details><summary>Số điện thoại để ông bà bấm gọi</summary><form data-f="obsdt" class="form"><div class="f2">${['b', 'm'].map(x => `<p><label for="dt-${x}">${h(nameOf(x))}</label><input id="dt-${x}" type="tel" autocomplete="off" pattern="[0-9+ ]{8,15}" value="${h(Hn.sdt[x])}"></p>`).join('')}</div><button class="btn">Lưu số</button></form></details>
  <p class="muted">Các con không thấy trang này. ${N} biết ba mẹ xem được.</p>`;
}
P.ob = laoBaMe;
// Dòng ngắn ở trang Hôm nay của ba mẹ, chỉ khi có việc cần để ý
function laoNhanh() {
  const a = [], gio = hm(Date.now());
  for (const w of LAO) { if (!family()['pin_' + w]) continue; const N = nayCua(w), T = h(nameOf(w)); if (N.cam === 3) a.push(`${T} ghi hôm nay không khỏe. Gọi hỏi ngay.`); const q = thuocCua(w).filter(([g]) => !N.uong[g] && gio >= cong(GIO[g][1], 60)); if (q.length) a.push(`${T} chưa bấm uống thuốc ${q.map(([g]) => GIO[g][0]).join(', ')}.`); const l = laoNgay(w).ha.slice(-1)[0]; if (l?.d === ymd() && haMuc(l) >= 2) a.push(`${T} đo huyết áp ${l.t}/${l.m}, ${haMuc(l) === 3 ? 'rất cao' : 'hơi cao'}.`); }
  return a.length ? `<h2 class="dau">Ông bà</h2><ul class="cb">${a.map(x => `<li>${x}</li>`).join('')}</ul><p><button class="btn alt" data-tab="ob">Xem ông bà dạo này</button></p>` : '';
}
const cong = (s, p) => { const [a, b] = s.split(':').map(Number), x = Math.min(1439, a * 60 + b + p); return `${pad(Math.floor(x / 60))}:${pad(x % 60)}`; };
// Quá giờ thuốc mà chưa bấm: máy nào trong nhà đang mở cũng nhắc giúp ông bà, trễ nữa thì báo ba mẹ. Mỗi buổi một lần.
function nhacThuoc() {
  if (XEM || !me() || (adult ? !parentOk : unlocked !== kid) || !NET().code || syncErr || Date.now() - LS.get('last', 0) > 12e4) return;
  const gio = hm(Date.now());
  for (const w of LAO) { if (!family()['pin_' + w]) continue; const N = nayCua(w); for (const [g] of thuocCua(w)) { if (N.uong[g] || state(w).set.thuocTu > cong(GIO[g][1], 0) && state(w).set.thuocNgay === ymd()) continue; const a = cong(GIO[g][1], 30), b = cong(GIO[g][1], 120), c = cong(GIO[g][1], 240); if (gio >= a && gio < b && !N.nhac[g]) emit(w, 'nhac', { g }); else if (gio >= b && gio < c && !N.nhac[g + 2]) emit(w, 'nhac', { g, len: 2 }); } }
}
setInterval(nhacThuoc, 6e4); addEventListener('kkpp-data', () => setTimeout(nhacThuoc, 1500));
// Báo ra màn hình khóa. Không ghi tên thuốc, số đo.
function baoLao(e) {
  const d = e.d, n = nameOf(e.kid), lon = ['b', 'm'], t = 'Góc nhà mình';
  if (e.t === 'cam' && d.v === 3) return { to: lon, t: `${n} thấy không khỏe`, b: 'Gọi hỏi thăm liền nha.', go: 'ob', tag: 'cam' + e.kid };
  if (e.t === 'ha' && haMuc({ t: +d.t, m: +d.m }) === 3) return { to: lon, t: `Xem ${n} giúp nha`, b: 'Có số đo cần chú ý.', go: 'ob', tag: 'ha' + e.kid };
  if (e.t === 'nhac') return d.len ? { to: lon, t, b: `${n} chưa bấm uống thuốc ${GIO[d.g]?.[0] || ''}. Gọi hỏi một câu nha.`, go: 'ob', tag: 'nt' + e.kid + d.g } : { to: [e.kid], t: 'Tới giờ uống thuốc rồi', b: 'Uống xong nhớ bấm vô trang nha.', go: 'now', tag: 'nt' + e.kid + d.g };
  return null;
}

// Ghi món đã chọn; ai đang thèm món đó thì coi như đã được chiều
function chonMon(o, id) { emit('*', 'mon', { ngay: ngayCom(), o, id, w: me() }); for (const [x, y] of themMon()) if (x.id === id) y.forEach(z => emit('*', 'them', { w: z, id, v: 0 })); }

// ----- Nút bấm, biểu mẫu. Trả về true nếu đã xử lý -----
const veLai = () => { const y = scrollY; render(); scrollTo(0, y); };
function laoClick(d, b) {
  const a = d.ob; if (!a) return false; const w = me(); if (!w || (adult ? !parentOk : unlocked !== kid)) return true;
  if (a === 'them') { const co = themMon().some(([x, y]) => x.id === d.id && y.includes(w)); emit('*', 'them', { w, id: d.id, v: co ? 0 : 1 }); veLai(); return true; }
  const T = () => thucDon(ngayCom()), ba = w === 'n';
  if (ba && a === 'ngay') { NGAY = d.id; DOIO = null; TRANG = 0; TATCA = false; veLai(); return true; }
  if (ba && a === 'doi') { DOIO = d.o; TRANG = 0; TATCA = false; render(); scrollTo(0, 0); return true; }
  if (ba && a === 'thoi') { DOIO = null; TATCA = false; render(); scrollTo(0, 0); return true; }
  if (ba && a === 'trang') { TRANG++; veLai(); return true; }
  if (ba && a === 'tatca') { TATCA = true; veLai(); return true; }
  if (ba && a === 'chon') { chonMon(d.o, d.id); const doi = DOIO; DOIO = null; TRANG = 0; TATCA = false; render(); const x = T(); if (doi || x.du) { if (x.du) toast(doi ? 'Đã đổi, danh sách chợ cũng đổi theo' : 'Xong thực đơn, coi danh sách đi chợ ở dưới nha'); scrollTo(0, 0); } else document.querySelector('.chonmon')?.scrollIntoView({ block: 'start' }); return true; }
  if (ba && a === 'giup') { for (let o; (o = T().buoc);) { const x = goiMon(ngayCom(), o)[0]; if (!x) break; chonMon(o, x.id); } TRANG = 0; TATCA = false; render(); scrollTo(0, 0); toast('Chọn xong rồi, món nào không ưng thì bấm Chọn lại'); return true; }
  if (ba && a === 'bo') { const x = MONID[d.id], o = DOIO; emit('*', 'boqua', { id: d.id, v: 1, w }); emit('*', 'mon', { ngay: ngayCom(), o, id: null, w }); DOIO = null; TRANG = 0; toast(`Từ nay không gợi ý ${x.n.toLowerCase()} nữa`); render(); scrollTo(0, 0); return true; }
  if (ba && a === 'bolai') { emit('*', 'boqua', { id: d.id, v: 0, w }); veLai(); return true; }
  if (a === 'cho') { const t = ngayCom(), L = choTick(t); LS.set('cho', { d: t, l: L.includes(d.id) ? L.filter(x => x !== d.id) : [...L, d.id] }); veLai(); return true; }
  if (a === 'doccho') { sayVN(diCho(T()).filter(m => m.g !== 'k').map(m => `${m.t}${luong(m) ? ', ' + luong(m).replace('kg', 'ký').replace(' g', ' gam') : ''}`).join('. ')); return true; }
  if (a === 'lw' && !laLao(w)) { lw = d.id; render(); return true; }
  if (a === 'nhac' && ['b', 'm'].includes(w)) { const g = thuocCua(lw).find(([k]) => !nayCua(lw).uong[k])?.[0]; if (g) { emit(lw, 'nhac', { g }); toast('Đã nhắc. Máy có bật thông báo thì hiện ngay.'); } return true; }
  if (!laLao(w)) return true;
  if (a === 'uong') { emit(w, 'uong', { g: d.id, v: nayCua(w).uong[d.id] ? 0 : 1 }); veLai(); return true; }
  if (a === 'cam') { emit(w, 'cam', { v: +d.id }); veLai(); if (+d.id === 3) document.querySelector('.nguy')?.scrollIntoView({ block: 'center' }); return true; }
  if (a === 'viec') { emit(w, 'viec', { i: d.id, v: nayCua(w).viec[d.id] ? 0 : 1 }); veLai(); return true; }
  if (a === 'biet') { LS.set('laobiet_' + w, 1); render(); return true; }
  if (a === 'tuoi') { emit('o', 'tuoi', { id: d.id }); if (!nayCua('o').viec.tuoi) emit('o', 'viec', { i: 'tuoi', v: 1 }); veLai(); return true; }
  if (a === 'bocay') { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Chạm lần nữa để bỏ'; return true; } emit('o', 'set', { v: { cay: (state('o').set.cay || []).filter(c => c.id !== d.id) } }); veLai(); return true; }
  return true;
}
function laoSubmit(f, form, val) {
  if (!/^ob/.test(f || '')) return false; const w = me(); if (!adult || !parentOk) return true; const k = laLao(w) ? w : form.dataset.k;
  if (f === 'obnha') { emit('*', 'fam', { v: { songuoi: +val('on1'), be_ten: val('on2') || null, be_sinh: /^\d{4}-\d\d$/.test(val('on3')) ? val('on3') : '', be_co: +val('on4'), chay: +val('on5'), kieng: Object.keys(KYMON).filter(x => document.getElementById('ok-' + x).checked) } }); toast('Đã lưu'); veLai(); return true; }
  if (f === 'obthuoc' && laLao(k)) { const o = {}; for (const g in GIO) if (val('tg-' + g)) o[g] = val('tg-' + g); emit(k, 'set', { v: { thuoc: o, taikham: isDate(val('tg-kham')) ? val('tg-kham') : '', thuocTu: hm(Date.now()), thuocNgay: ymd() } }); toast('Đã lưu thuốc'); veLai(); return true; }
  if (f === 'obha' && laLao(k)) { const t = +val('h1'), m = +val('h2'); if (!(t > m)) { toast('Số trên phải lớn hơn số dưới, coi lại máy'); return true; } emit(k, 'ha', { t, m, w }); toast('Đã lưu huyết áp'); render(); return true; }
  if (f === 'obcay' && w === 'o') { const n = val('cy1'); if (n) emit('o', 'set', { v: { cay: [...(state('o').set.cay || []), { id: uid(), n, k: +val('cy2') }] } }); render(); return true; }
  if (f === 'obsdt' && !laLao(w)) { emit('*', 'fam', { v: { sdt_b: val('dt-b').replace(/ /g, ''), sdt_m: val('dt-m').replace(/ /g, '') } }); toast('Đã lưu số'); veLai(); return true; }
  return true;
}
