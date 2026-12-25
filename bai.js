// Hai trò đánh bài của cả nhà: Bài màu (kiểu uno) và Tiến lên miền Nam.
// Luật chạy theo hạt giống nên mọi máy trong nhà tính ra đúng một ván như nhau. Ghế 'x1','x2','x3' là máy.
const laMay = (S, w) => w[0] === 'x' || S.roi.includes(w);
const TENMAY = { x1: 'Máy Tí', x2: 'Máy Sửu', x3: 'Máy Dần' }, tenGhe = w => TENMAY[w] || nameOf(w);
const TENBAI = { uno: 'Bài màu', tl: 'Tiến lên' };
const xaoTheo = (S, L) => { const A = [...L]; for (let i = A.length - 1; i > 0; i--) { S.hat = (S.hat * 1103515245 + 12345) % 2147483648; const j = Math.floor(S.hat / 2147483648 * (i + 1)); [A[i], A[j]] = [A[j], A[i]]; } return A; };
const conTrongVan = S => S.ps.filter(w => !S.xep.includes(w));
const keTiep = (S, w, loc = () => true) => { const n = S.ps.length; let i = S.ps.indexOf(w); for (let k = 0; k < n; k++) { i = (i + S.chieu + n) % n; const x = S.ps[i]; if (!S.xep.includes(x) && loc(x)) return x; } return w; };
const ghi = (S, w, t, L = null) => { S.log.push({ w, t, L }); if (S.log.length > 8) S.log.shift(); };

// ----- Bài màu -----
const MAU4 = [['Đỏ', 'red', '#d0202c'], ['Vàng', 'yellow', '#ffcf1a'], ['Xanh lá', 'green', '#14843f'], ['Xanh dương', 'blue', '#1b5fd8']];
const SO_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'skip', 'reverse', 'draw two'];
// 0-99: bốn màu, mỗi màu một số 0, hai lá từ 1 tới 9, hai lá mỗi loại cấm lượt (10), đổi chiều (11), rút 2 (12). 100-103 đổi màu, 104-107 đổi màu và rút 4.
const la = c => c >= 100 ? { m: null, v: c < 104 ? 13 : 14 } : { m: Math.floor(c / 25), v: c % 25 === 0 ? 0 : (c % 25 - 1) % 12 + 1 };
const diemLa = c => { const { v } = la(c); return v < 10 ? v : v < 13 ? 20 : 50; };
const tenLa = c => { const { m, v } = la(c); return v === 13 ? 'Đổi màu' : v === 14 ? 'Đổi màu, rút 4' : `${MAU4[m][0]} ${v < 10 ? v : ['cấm lượt', 'đổi chiều', 'rút 2'][v - 10]}`; };
const enLa = c => { const { m, v } = la(c); return v === 13 ? 'wild card' : v === 14 ? 'wild, draw four' : `${MAU4[m][1]} ${SO_EN[v]}`; };
function danhDuoc(S, w, c) { const x = la(c), t = la(S.tren); if (S.vuaRut != null && c !== S.vuaRut) return false; if (x.v === 14) return !S.H[w].some(y => la(y).m === S.mau); return x.v === 13 || x.m === S.mau || (t.m != null && x.v === t.v); }
function rutLa(S, w, n) { const L = []; for (let i = 0; i < n; i++) { if (!S.rut.length) { S.rut = xaoTheo(S, S.bo); S.bo = []; } if (!S.rut.length) break; const c = S.rut.pop(); S.H[w].push(c); L.push(c); } return L; }
function diUno(S, w, m) {
  const H = S.H[w];
  if (m.r) { if (S.vuaRut != null) return false; const [c] = rutLa(S, w, 1); ghi(S, w, 'rút 1 lá'); if (c != null) { S.vuaRut = c; if (danhDuoc(S, w, c)) return true; S.vuaRut = null; } S.turn = keTiep(S, w); return true; }
  if (m.q) { if (S.vuaRut == null) return false; S.vuaRut = null; S.turn = keTiep(S, w); return true; }
  if (!H.includes(m.c) || !danhDuoc(S, w, m.c)) return false; const x = la(m.c); if (x.m == null && !(m.m >= 0 && m.m < 4)) return false;
  H.splice(H.indexOf(m.c), 1); S.bo.push(S.tren); S.tren = m.c; S.mau = x.m ?? +m.m; S.vuaRut = null;
  ghi(S, w, `đánh ${tenLa(m.c)}${x.m == null ? `, chọn ${MAU4[S.mau][0].toLowerCase()}` : ''}`, [m.c]);
  if (H.length === 1) { if (m.u) ghi(S, w, 'hô UNO!'); else { rutLa(S, w, 2); ghi(S, w, 'quên hô UNO nên rút 2'); } }
  if (x.v === 11) S.chieu *= -1;
  let k = keTiep(S, w); if (x.v === 11 && S.ps.length === 2) k = w;
  if (x.v === 12 || x.v === 14) { const n = x.v === 12 ? 2 : 4; rutLa(S, k, n); ghi(S, k, `rút ${n}, mất lượt`); k = keTiep(S, k); } else if (x.v === 10) { ghi(S, k, 'bị cấm lượt'); k = keTiep(S, k); }
  S.turn = k;
  if (!H.length) { const d = y => S.H[y].reduce((a, c) => a + diemLa(c), 0); S.xep = [...S.ps].sort((a, b) => a === w ? -1 : b === w ? 1 : d(a) - d(b) || S.ps.indexOf(a) - S.ps.indexOf(b)); S.done = true; }
  return true;
}
function mayUno(S, w) {
  const H = S.H[w], D = H.filter(c => danhDuoc(S, w, c)), dem = [0, 1, 2, 3].map(m => H.filter(c => la(c).m === m).length), m = dem.indexOf(Math.max(...dem)); if (!D.length) return S.vuaRut != null ? { q: 1 } : { r: 1 };
  const gap = S.H[keTiep(S, w)].length <= 2, d = c => { const x = la(c); return (x.v >= 13 ? (gap ? 40 : -40) + x.v : 0) + (x.v >= 10 && x.v < 13 ? (gap ? 30 : 4) : 0) + (x.m != null ? dem[x.m] * 3 : 0) + (x.v < 10 ? x.v / 3 : 0); };
  const c = D.sort((a, b) => d(b) - d(a) || a - b)[0]; return { c, m: la(c).m ?? m, u: 1 };
}

// ----- Tiến lên miền Nam. Lá c: bậc c>>2 (0 là 3, 12 là heo), chất c&3: bích, chuồn, rô, cơ -----
const BAC = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2'], CHAT = ['♠', '♣', '♦', '♥'], TENCHAT = ['bích', 'chuồn', 'rô', 'cơ'];
const tenTl = c => BAC[c >> 2] + CHAT[c & 3];
function bo5(L) {
  const A = [...L].sort((a, b) => a - b), n = A.length, r = A.map(c => c >> 2), hi = A[n - 1]; if (!n) return null;
  if (r.every(x => x === r[0])) return n <= 4 ? { k: ['', 'le', 'doi', 'ba', 'tu'][n], n, hi } : null;
  if (r[n - 1] === 12) return null;
  if (n >= 3 && r.every((x, i) => !i || x === r[i - 1] + 1)) return { k: 'sanh', n, hi };
  if (n >= 6 && n % 2 === 0 && r.every((x, i) => i % 2 ? x === r[i - 1] : !i || x === r[i - 2] + 1)) return { k: 'thong', n, hi };
  return null;
}
const heo = b => b.hi >> 2 === 12;
function hon(a, b) {
  if (a.k === b.k && a.n === b.n) return a.hi > b.hi;
  if (a.k === 'tu') return heo(b) && ['le', 'doi'].includes(b.k) || b.k === 'thong' && b.n === 6;
  if (a.k === 'thong') return b.k === 'le' && heo(b) || a.n >= 8 && (b.k === 'doi' && heo(b) || b.k === 'tu' || b.k === 'thong' && b.n < a.n);
  return false;
}
const dungLuat = (S, w, L) => { const b = bo5(L); if (!b || new Set(L).size !== L.length || !L.every(c => S.H[w].includes(c))) return null; if (S.mo != null && !L.includes(S.mo)) return null; return !S.tren || hon(b, S.tren.b) ? b : null; };
const TENBO = { le: 'lá', doi: 'đôi', ba: 'ba lá', tu: 'tứ quý', sanh: 'sảnh', thong: 'đôi thông' };
function diTl(S, w, m) {
  if (m.q) { if (!S.tren) return false; S.bo.push(w); ghi(S, w, 'bỏ lượt'); }
  else {
    const L = [...(m.c || [])].sort((a, b) => a - b), b = dungLuat(S, w, L); if (!b) return false;
    const chat = S.tren && ['tu', 'thong'].includes(b.k); S.H[w] = S.H[w].filter(c => !L.includes(c)); S.tren = { w, L, b }; S.mo = null;
    ghi(S, w, `${chat ? 'chặt bằng' : 'đánh'} ${TENBO[b.k]} ${b.k === 'thong' || b.k === 'sanh' ? `${tenTl(L[0])} tới ${tenTl(b.hi)}` : L.map(tenTl).join(' ')}`, L);
    if (!S.H[w].length) { S.xep.push(w); ghi(S, w, S.xep.length === 1 ? 'về nhất!' : `về thứ ${S.xep.length}`); }
    const C = conTrongVan(S); if (C.length === 1) { S.xep.push(C[0]); S.done = true; return true; }
  }
  // Còn ai chưa bỏ lượt, ngoài người đang giữ bài trên bàn
  const con = conTrongVan(S).filter(x => !S.bo.includes(x) && x !== S.tren.w);
  if (con.length) S.turn = keTiep(S, w, x => con.includes(x)); else { const t = S.tren.w; S.tren = null; S.bo = []; S.turn = S.xep.includes(t) ? keTiep(S, t) : t; ghi(S, S.turn, 'được đánh trước'); }
  return true;
}
// Mọi cách đánh hợp luật, gọn lại: mỗi sảnh và đôi thông chỉ lấy lá nhỏ, trừ lá cuối
function cachTl(S, w) {
  const G = Array.from({ length: 13 }, () => []); [...S.H[w]].sort((a, b) => a - b).forEach(c => G[c >> 2].push(c)); const o = [];
  G.forEach(g => { g.forEach(c => o.push([c])); for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) o.push([g[i], g[j]]); if (g.length >= 3) o.push(g.slice(0, 3)); if (g.length === 4) o.push(g.slice(0, 2).concat(g[3]), [...g]); });
  for (let a = 0; a < 12; a++) { const L = [], D = []; for (let b = a; b < 12 && G[b].length; b++) { L.push(G[b][0]); if (b - a >= 2) for (const c of G[b]) o.push([...L.slice(0, -1), c]); } for (let b = a; b < 12 && G[b].length > 1; b++) { D.push(G[b][0], G[b][1]); if (b - a >= 2) o.push([...D], [...D.slice(0, -1), G[b][G[b].length - 1]]); } }
  return o.map(L => S.mo != null && !L.includes(S.mo) && L.some(c => c >> 2 === S.mo >> 2) ? L.map(c => c >> 2 === S.mo >> 2 && c === Math.min(...L.filter(y => y >> 2 === S.mo >> 2)) ? S.mo : c) : L).filter(L => dungLuat(S, w, L));
}
function mayTl(S, w) {
  const H = S.H[w], O = cachTl(S, w); if (!O.length) return { q: 1 };
  const het = O.find(L => L.length === H.length); if (het) return { c: het };
  const dem = {}; H.forEach(c => dem[c >> 2] = (dem[c >> 2] || 0) + 1); const it = Math.min(...conTrongVan(S).filter(x => x !== w).map(x => S.H[x].length)), gap = it <= 3;
  const gia = L => { const b = bo5(L); let x = b.hi / 4; if (heo(b)) x += gap ? 4 : 22 * L.length; if (['tu', 'thong'].includes(b.k)) x += S.tren ? 0 : 25; for (const r of new Set(L.map(c => c >> 2))) { const lay = L.filter(c => c >> 2 === r).length; if (lay < dem[r]) x += b.k === 'sanh' ? 3 : 5; } return x - (S.tren ? 0 : L.length * 4) + (!S.tren && it === 1 && L.length === 1 ? 30 - b.hi : 0); };
  const c = O.map(L => [L, gia(L)]).sort((a, b) => a[1] - b[1] || a[0][0] - b[0][0])[0]; if (S.tren && c[1] > (gap ? 40 : 20)) return { q: 1 }; return { c: c[0] };
}

// ----- Chung -----
function chiaVan(g, hat, ps) {
  const S = { g, hat: Math.abs(hat) % 2147483648 || 7, ps, H: {}, xep: [], roi: [], chieu: 1, n: 0, log: [], done: false, tren: null, bo: [] };
  if (g === 'uno') { S.rut = xaoTheo(S, [...Array(108).keys()]); ps.forEach(w => S.H[w] = S.rut.splice(0, 7)); const i = S.rut.findIndex(c => la(c).v < 10); [S.tren] = S.rut.splice(i, 1); S.mau = la(S.tren).m; S.vuaRut = null; S.turn = ps[S.hat % ps.length]; }
  else { const B = xaoTheo(S, [...Array(52).keys()]); ps.forEach((w, i) => S.H[w] = B.slice(i * 13, i * 13 + 13).sort((a, b) => a - b)); S.mo = Math.min(...ps.map(w => S.H[w][0])); S.turn = ps.find(w => S.H[w][0] === S.mo); }
  return S;
}
const diBai = (S, w, m) => { if (S.done || S.turn !== w || !m || typeof m !== 'object') return false; const ok = (S.g === 'uno' ? diUno : diTl)(S, w, m); if (ok) S.n++; return ok; };
const mayDi = S => (S.g === 'uno' ? mayUno : mayTl)(S, S.turn);
const chayMay = S => { for (let i = 0; i < 2000 && !S.done && laMay(S, S.turn); i++) if (!diBai(S, S.turn, mayDi(S))) break; return S; };

// ----- Vẽ bàn. B: {S, w, sel:[lá đang chọn], mau: lá đang chờ chọn màu, uno: đã hô} -----
const laUno = (c, them = '') => { const { m, v } = la(c), k = v < 10 ? v : ['⊘', '⇄', '+2', '★', '+4'][v - 10]; return `<span class="lau ${them}" style="--c:${m == null ? '#16181f' : MAU4[m][2]}" ${m === 1 ? 'data-v="1"' : ''}><i>${k}</i></span>`; };
const laTl = c => `<span class="lat ${(c & 3) > 1 ? 'do' : ''}"><i>${BAC[c >> 2]}</i><u>${CHAT[c & 3]}</u></span>`;
const veLa = (g, c) => g === 'uno' ? laUno(c) : laTl(c);
const LUAT = {
  uno: ['Đánh lá cùng màu, cùng số hoặc cùng hình với lá trên bàn.', '⊘ cấm lượt người kế. ⇄ đổi chiều. +2 người kế rút 2 và mất lượt. ★ đổi sang màu mình chọn.', '+4 chỉ đánh được khi mình không còn lá nào đúng màu trên bàn.', 'Không có lá để đánh thì rút 1, lá vừa rút đánh được thì đánh luôn.', 'Sắp còn 1 lá thì bấm Hô UNO trước khi đánh. Quên là rút 2.', 'Hết bài trước là thắng.'],
  tl: ['Mỗi người 13 lá. Nhỏ nhất là 3, lớn nhất là 2 (heo). Cùng số thì cơ lớn hơn rô, rô hơn chuồn, chuồn hơn bích.', 'Ván mở màn: ai có lá nhỏ nhất thì đi trước và phải đánh kèm lá đó.', 'Đánh lẻ, đôi, ba lá, tứ quý, hoặc sảnh từ 3 lá liền nhau (sảnh không có heo). Người sau phải đánh cùng kiểu, cùng số lá và lớn hơn.', 'Bỏ lượt thì chờ tới vòng mới. Mọi người bỏ hết thì người đánh cuối được đi trước.', 'Chặt: 3 đôi thông chặt 1 heo. Tứ quý chặt 1 heo, đôi heo, 3 đôi thông. 4 đôi thông chặt được hết các bộ đó, phải đợi tới lượt.', 'Hết bài trước thì về nhất. Chơi vui thôi, không ăn tiền.'],
};
function banBai(B, tt, duoi = '') {
  const { S, w } = B, g = S.g, H = [...(S.H[w] || [])].sort((a, b) => g === 'uno' ? a - b : a - b), luot = !S.done && S.turn === w && !B.khoa, n = S.log.slice(-4), kiem = g === 'tl' && B.sel.length ? dungLuat(S, w, B.sel) : null, duoc = g === 'uno' && luot ? H.filter(c => danhDuoc(S, w, c)) : [];
  return `<div class="ban"><h1 role="status">${tt}</h1><div class="ghe">${S.ps.filter(x => x !== w).map(x => `<p class="${S.turn === x && !S.done ? 'nay' : ''} ${S.g === 'tl' && S.bo.includes(x) ? 'boi' : ''}"><b>${h(tenGhe(x))}</b><span>${S.xep.includes(x) && g === 'tl' ? `hạng ${S.xep.indexOf(x) + 1}` : `${S.H[x].length} lá${g === 'uno' && S.H[x].length === 1 ? ', UNO!' : ''}`}</span></p>`).join('')}</div>
  <div class="mat">${g === 'uno' ? `<div class="giua2">${laUno(S.tren, 'lon')}<p><b style="--c:${MAU4[S.mau][2]}" class="mauh">${MAU4[S.mau][0]}</b><span>${MAU4[S.mau][1]}</span></p></div>` : S.tren ? `<div class="bai">${S.tren.L.map(laTl).join('')}</div><p>${h(tenGhe(S.tren.w))} đánh ${TENBO[S.tren.b.k]}</p>` : `<p class="trong2">${S.done ? 'Hết ván' : S.turn === w ? 'Bàn trống, mình đánh gì trước cũng được' : `${h(tenGhe(S.turn))} được đánh trước`}</p>`}<ul>${n.map(x => `<li>${h(tenGhe(x.w))} ${h(x.t)}</li>`).join('')}</ul></div>
  ${B.mau != null ? `<div class="chonm"><b>Chọn màu</b><div>${MAU4.map((m, i) => `<button data-bm="${i}" style="--c:${m[2]}" ${i === 1 ? 'class="v"' : ''}>${m[0]}<small>${m[1]}</small></button>`).join('')}</div></div>` : ''}
  ${S.done ? '' : `<div class="tay ${g}">${H.map(c => `<button data-bc="${c}" aria-pressed="${B.sel.includes(c)}" aria-label="${g === 'uno' ? tenLa(c) : `${BAC[c >> 2]} ${TENCHAT[c & 3]}`}" class="${g === 'uno' && luot && !duoc.includes(c) ? 'ko' : ''}">${veLa(g, c)}</button>`).join('')}</div>
  <div class="row nutb">${!luot ? '' : g === 'uno' ? `${S.vuaRut != null ? '<button class="btn" data-ba="q">Giữ lá này, qua lượt</button>' : '<button class="btn alt" data-ba="r">Rút 1 lá</button>'}${H.length === 2 ? `<button class="btn ${B.uno ? '' : 'hou'}" data-ba="u" aria-pressed="${!!B.uno}">${B.uno ? 'Đã hô UNO!' : 'Hô UNO!'}</button>` : ''}` : `<button class="btn" data-ba="d" ${kiem ? '' : 'disabled'}>${B.sel.length ? kiem ? `Đánh ${TENBO[kiem.k]}` : 'Bộ này chưa đánh được' : 'Chọn bài để đánh'}</button>${S.tren ? '<button class="btn alt" data-ba="q">Bỏ lượt</button>' : ''}<button class="x" data-ba="meo">Gợi ý</button>`}</div>`}${duoi}<details><summary>Luật chơi</summary><ul>${LUAT[g].map(x => `<li>${h(x)}</li>`).join('')}</ul></details></div>`;
}
// Bấm trên bàn: trả về nước đi, hoặc 1 nếu chỉ cần vẽ lại
function bamBai(B, d) {
  const { S, w } = B, luot = !S.done && S.turn === w && !B.khoa;
  if (d.bc != null) {
    const c = +d.bc; if (S.g === 'tl') { B.sel = B.sel.includes(c) ? B.sel.filter(x => x !== c) : [...B.sel, c]; return 1; }
    if (!luot) return 0; if (!danhDuoc(S, w, c)) { toast(la(c).v === 14 ? 'Còn lá đúng màu thì chưa được đánh +4' : S.vuaRut != null ? 'Chỉ được đánh lá vừa rút' : 'Lá này chưa hợp màu hay số trên bàn'); return 0; }
    if (la(c).m == null) { B.mau = B.mau === c ? null : c; return 1; } return { c, ...(B.uno && { u: 1 }) };
  }
  if (!luot) return 0;
  if (d.bm != null && B.mau != null) return { c: B.mau, m: +d.bm, ...(B.uno && { u: 1 }) };
  if (d.ba === 'u') { B.uno = !B.uno; if (B.uno) noiAnh('Uno!'); return 1; }
  if (d.ba === 'r') return { r: 1 }; if (d.ba === 'q') return { q: 1 };
  if (d.ba === 'd') return dungLuat(S, w, B.sel) ? { c: [...B.sel] } : 0;
  if (d.ba === 'meo') { const m = mayTl(S, w); if (m.q) { toast(cachTl(S, w).length ? 'Đánh được, nhưng nên giữ bài lớn. Bỏ lượt cũng khôn.' : 'Không có bộ nào lớn hơn, bỏ lượt thôi'); return 0; } B.sel = m.c; return 1; }
  return 0;
}
const banMoi = (S, w) => ({ S, w, sel: [], mau: null, uno: false });

// ----- Chơi tại chỗ: đấu với máy, hoặc chuyền tay một máy cho cả nhà -----
function choiBai(g) {
  return (root, w0, end) => {
    let S, B, to = 0, che = null, chuoi = 0, maxc = 0, dam = LS.get('baids', { n: 3, tay: [] }); const bang = {}; dam = { n: dam.n || 3, tay: (dam.tay || []).filter(x => x !== w0) };
    const doc = () => g === 'uno' && LS.get('baidoc', true) && voiceOK, nguoi = () => [w0, ...dam.tay];
    const mo = () => { clearTimeout(to); S = null; const may = dam.n + 1 - nguoi().length; root.innerHTML = `<div class="moban"><h2>Chơi với ai</h2><h3>Số người</h3><div class="chips">${[1, 2, 3].map(n => `<button class="chip ${dam.n === n ? 'on' : ''}" aria-pressed="${dam.n === n}" data-bn="${n}">${n + 1} người</button>`).join('')}</div><h3>Ai ngồi chung, chuyền tay máy này</h3><div class="chips">${NHA.filter(x => x !== w0).map(x => `<button class="chip ${dam.tay.includes(x) ? 'on' : ''}" aria-pressed="${dam.tay.includes(x)}" data-bt="${x}">${h(nameOf(x))}</button>`).join('')}</div><p class="muted">${may > 0 ? `Còn thiếu ${may} người thì máy ngồi vào.` : 'Đủ người rồi, tới lượt ai thì đưa máy cho người đó.'} Muốn mỗi người cầm một máy thì vào Cả nhà, Thách đấu.</p><button class="btn" data-ba="chia">Chia bài</button></div>`; };
    const chia = () => { const N = nguoi(), ps = [...N]; for (let i = 1; ps.length < dam.n + 1; i++) ps.splice(Math.min(ps.length, i * 2 - 1), 0, 'x' + i); LS.set('baids', dam); S = chiaVan(g, Math.floor(Math.random() * 2e9), ps); che = null; B = banMoi(S, w0); tiep(); };
    const xong = () => {
      const nhat = S.xep[0]; bang[nhat] = (bang[nhat] || 0) + 1; if (!dam.tay.length) { if (nhat === w0) { chuoi++; maxc = Math.max(maxc, chuoi); } else chuoi = 0; if (maxc) end({ best: maxc }); }
      const kq = `<ol class="hang">${S.xep.map((x, i) => `<li><b>${h(tenGhe(x))}</b>${i ? g === 'uno' ? `, còn ${S.H[x].length} lá` : '' : ', nhất!'}</li>`).join('')}</ol>${Object.keys(bang).length > 1 || bang[nhat] > 1 ? `<p>Số ván nhất: ${Object.entries(bang).sort((a, b) => b[1] - a[1]).map(([x, n]) => `${h(tenGhe(x))} ${n}`).join(', ')}</p>` : ''}<div class="row"><button class="btn" data-ba="chia">Ván nữa</button><button class="btn alt" data-ba="mo">Đổi người chơi</button></div>`;
      root.innerHTML = banBai(B, nhat === w0 && !dam.tay.length ? 'Thắng rồi!' : `${h(tenGhe(nhat))} về nhất!`, kq);
    };
    const ve = () => {
      if (S.done) return xong();
      if (che) return void (root.innerHTML = `<div class="moban giua3">${ava(che)}<h1>Đưa máy cho ${h(nameOf(che))}</h1><p>Người khác quay mặt đi chỗ khác nha.</p><button class="btn" data-ba="lat">Tôi là ${h(nameOf(che))}, lật bài</button></div>`);
      root.innerHTML = banBai(B, S.turn === B.w ? (dam.tay.length ? `Tới lượt ${h(nameOf(B.w))}` : 'Tới lượt mình') : `${h(tenGhe(S.turn))} đang nghĩ...`, g === 'uno' && voiceOK ? `<p><button class="chip ${doc() ? 'on' : ''}" data-ba="doc" aria-pressed="${doc()}">${doc() ? 'Đang đọc tên lá bằng tiếng Anh' : 'Đọc tên lá bằng tiếng Anh: tắt'}</button></p>` : '');
    };
    const tiep = () => {
      clearTimeout(to); if (S.done || laMay(S, S.turn)) { ve(); if (!S.done) to = setTimeout(() => di(S.turn, mayDi(S)), 1000); return; }
      if (S.turn !== B.w) { che = S.turn; B = banMoi(S, S.turn); } else B = banMoi(S, B.w); ve();
    };
    const di = (w, m) => { if (!diBai(S, w, m)) return; if (doc() && m.c != null) noiAnh(enLa(m.c) + (la(m.c).m == null ? `. ${MAU4[S.mau][1]}` : '')); tiep(); };
    root.onclick = e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
      if (d.bn) { dam.n = +d.bn; dam.tay = dam.tay.slice(0, dam.n); return mo(); }
      if (d.bt) { dam.tay = dam.tay.includes(d.bt) ? dam.tay.filter(x => x !== d.bt) : [...dam.tay, d.bt]; dam.n = Math.max(dam.n, dam.tay.length); return mo(); }
      if (d.ba === 'chia') return chia(); if (d.ba === 'mo') return mo(); if (d.ba === 'lat') { che = null; return ve(); } if (d.ba === 'doc') { LS.set('baidoc', !doc()); hush(); return ve(); }
      if (!S || che) return; const m = bamBai(B, d); if (m === 1) return ve(); if (m) di(B.w, m);
    };
    mo(); return () => { clearTimeout(to); root.onclick = null; hush(); };
  };
}
GAMES.uno = { n: 'Bài màu kiểu uno', d: 'Đánh theo màu, theo số, nghe luôn tên màu bằng tiếng Anh', run: choiBai('uno') };
GAMES.tl = { n: 'Tiến lên miền Nam', d: '13 lá, chặt heo, về nhất. Với máy hoặc chuyền tay cả nhà', run: choiBai('tl') };

// ----- Ván bài trong Thách đấu, mỗi người một máy -----
let BD = null;
const nguoiCua = x => x.ps ? x.ps.filter(w => w[0] !== 'x') : [x.a, x.b];
const LAU = 6e5; // Chờ quá 10 phút thì ai cũng có thể nhờ máy đi giúp
function baiHtml(x) {
  const S = x.S, w = me(), kqua = x.xep || S?.xep || [];
  if (!S) return `<div class="tran"><button class="x" data-a="dve">Về danh sách</button><h1>${x.win ? x.win === w ? 'Mình về nhất!' : `${h(nameOf(x.win))} về nhất!` : kqua.length ? 'Máy thắng ván này' : 'Ván này đã dừng'}</h1><ol class="hang">${kqua.map(y => `<li>${h(tenGhe(y))}</li>`).join('')}</ol><p class="row"><button class="btn" data-lai="${x.id}">Ván nữa</button></p></div>`;
  if (!BD || BD.id !== x.id || BD.n !== S.n) BD = { id: x.id, n: S.n, ...banMoi(S, w), sel: BD?.id === x.id ? BD.sel.filter(c => S.H[w].includes(c)) : [] }; BD.S = S;
  const cho = !S.done && S.turn !== w && Date.now() - x.at > LAU;
  return `<div class="tran"><button class="x" data-a="dve">Về danh sách</button>${banBai(BD, S.done ? (S.xep[0] === w ? 'Mình về nhất!' : `${h(tenGhe(S.xep[0]))} về nhất!`) : S.turn === w ? 'Tới lượt mình' : S.xep.includes(w) ? `Mình về thứ ${S.xep.indexOf(w) + 1}, chờ mọi người` : `Chờ ${h(nameOf(S.turn))} đánh`, `${S.done ? `<ol class="hang">${S.xep.map(y => `<li>${h(tenGhe(y))}</li>`).join('')}</ol><p class="row"><button class="btn" data-lai="${x.id}">Ván nữa</button></p>` : `<p class="row">${cho ? `<button class="btn alt" data-ba="ho">${h(nameOf(S.turn))} đang bận, để máy đi giúp</button>` : ''}<button class="x" data-a="dquit">Mình nghỉ, để máy ngồi thay</button></p>`}${noiDong(x)}`)}</div>`;
}
function baiClick(d) {
  const x = trans()[DU]; if (!x?.S || (d.bc == null && d.bm == null && !d.ba)) return false;
  if (d.ba === 'ho') { if (!x.S.done && x.S.turn !== me() && Date.now() - x.at > LAU) emit('*', 'dmove', { w: me(), id: DU, n: x.S.n, ho: x.S.turn }); soat(); giuCho(); nhanh(); return true; }
  const m = bamBai(BD, d); if (m === 1) giuCho(); else if (m) { emit('*', 'dmove', { w: me(), id: DU, n: x.S.n, m }); BD.sel = []; soat(); giuCho(); nhanh(); } return true;
}
