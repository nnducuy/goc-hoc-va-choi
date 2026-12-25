// Ba trò có màn khó dần: sút bật tường, mắt thần khối vuông, robot trượt băng.
// Màn nào cũng do máy tự giải trước rồi mới đưa ra, nên luôn có đường thắng.
const conLai = (n, ten) => `<p class="mang" aria-label="Còn ${n} ${ten}">${'<i></i>'.repeat(Math.max(0, n))}<span>còn ${n} ${ten}</span></p>`;

// ---- Sút bật tường: sân 300 x 380, khung thành ở cạnh trên, góc tính bằng độ, 90 là thẳng lên
const BT = { W: 300, H: 380, r: 6, rh: 13, x0: 150, y0: 350, g: 62 };
function btBay(M, goc) {
  const a = goc * Math.PI / 180, B = BT; let x = B.x0, y = B.y0, dx = Math.cos(a) * 2, dy = -Math.sin(a) * 2, n = 0; const P = [[x, y]];
  for (let i = 0; i < 1500; i++) {
    x += dx; y += dy;
    if (M.hv.some(h => Math.hypot(h[0] - x, h[1] - y) < B.r + B.rh)) { P.push([x, y]); return { kq: 'hv', n, P }; }
    if (y <= B.r) { if (Math.abs(x - M.gx) < B.g / 2 - 3) { P.push([x, y - 8]); return { kq: 'vao', n, P }; } y = B.r; dy = -dy; n++; P.push([x, y]); }
    if (x <= B.r || x >= B.W - B.r) { x = x <= B.r ? B.r : B.W - B.r; dx = -dx; n++; P.push([x, y]); }
    if (y >= B.H - B.r || n > 4) { P.push([x, y]); return { kq: 'het', n, P }; }
  }
  return { kq: 'het', n, P };
}
// Các khoảng góc ghi bàn: [từ, tới, số lần bật]. Gặp đường dội ít hơn `it` lần thì bỏ màn đó luôn cho nhanh.
function btGiai(M, buoc = 0.5, it = 0) {
  const L = []; let c = null;
  for (let g = 12; g <= 168; g += buoc) { const k = btBay(M, g); if (k.kq === 'vao' && k.n < it) return []; if (k.kq === 'vao' && c && c[2] === k.n) c[1] = g; else if (k.kq === 'vao') L.push(c = [g, g, k.n]); else c = null; }
  return L;
}
function btMan(lv) {
  const so = Math.min(7, 2 + (lv >> 1)), can = lv >= 7 ? 2 : 1, hep = lv < 4 ? 3 : lv < 8 ? 2 : 1.5; const t0 = performance.now();
  for (let t = 0; t < 4000; t++) {
    const it = performance.now() - t0 > 350 ? 1 : can, M = { gx: R(50, 250), hv: [] };
    // Một hậu vệ luôn đứng chắn đường sút thẳng, phần còn lại rải trên sân
    const k = R(35, 65) / 100; M.hv.push([BT.x0 + (M.gx - BT.x0) * k, BT.y0 - (BT.y0 - 6) * k]);
    for (let i = 0; M.hv.length < so && i < 60; i++) { const p = [R(20, 280), R(45, 280)]; if (M.hv.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > 34)) M.hv.push(p); }
    if (!btGiai(M, 2, it).length) continue;
    const L = btGiai(M, 0.5, it); if (!L.length || Math.max(...L.map(s => s[1] - s[0])) < hep) continue;
    M.giai = L.reduce((a, b) => b[1] - b[0] > a[1] - a[0] ? b : a); return M;
  }
  return btMan(1);
}

// ---- Khối vuông: 54 ô, mỗi ô là [vị trí, hướng mặt, màu]
const KV_MAU = { U: '#fff', D: '#ffd21f', F: '#12a150', B: '#1b4fd8', R: '#e0242f', L: '#ff8a1f' };
const KV_MAT = { R: [0, 1, 'Mặt phải'], U: [1, 1, 'Mặt trên'], F: [2, 1, 'Mặt trước'] };
const KV_KIEU = { '': ' xoay theo kim đồng hồ', "'": ' xoay ngược kim đồng hồ', 2: ' xoay nửa vòng' };
function kvMoi() {
  const o = [], H = { R: [1, 0, 0], L: [-1, 0, 0], U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1] };
  for (const m in H) { const n = H[m], t = n.findIndex(v => v); for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) { const p = [0, 0, 0]; p[t] = n[t]; p[(t + 1) % 3] = a; p[(t + 2) % 3] = b; o.push([p, n, m]); } }
  return o;
}
function kvXoay(K, buoc) {
  const [t, lop1] = KV_MAT[buoc[0]], lan = buoc[1] === '2' ? 2 : buoc[1] ? 3 : 1;
  // Nhìn thẳng vào mặt, quay theo kim đồng hồ một phần tư vòng
  const q = v => { const r = [...v], a = (t + 1) % 3, b = (t + 2) % 3; r[a] = v[b]; r[b] = 0 - v[a]; return r; };
  for (let i = 0; i < lan; i++) K = K.map(([p, n, m]) => p[t] === lop1 ? [q(p), q(n), m] : [p, n, m]);
  return K;
}
const kvThay = K => K.filter(([, n]) => n[0] + n[1] + n[2] > 0).map(([p, n, m]) => [n.indexOf(1), p, m]).sort((a, b) => a[0] - b[0] || a[1][0] - b[1][0] || a[1][1] - b[1][1] || a[1][2] - b[1][2]);
const kvMa = K => kvThay(K).map(x => x[2]).join('');
function kvVe(K, chu, nhan = '') {
  const P = (x, y, z) => [60 + (x - z) * 17.3, 62 + (x + z) * 10 - y * 20], c = [[0, 0], [1, 0], [1, 1], [0, 1]];
  return svg('0 0 120 124', kvThay(K).map(([t, p, m]) => {
    const g = c.map(([a, b]) => { const v = p.map(x => x - 0.5); v[t] = 1.5; v[(t + 1) % 3] += a; v[(t + 2) % 3] += b; return P(...v).map(x => x.toFixed(1)).join(); }), giua = p.filter(x => !x).length === 2, v = [...p]; v[t] = 1.5; const [x, y] = P(...v);
    return `<path d="M${g.join('L')}z" fill="${KV_MAU[m]}" stroke="#16181f" stroke-width="2.200" stroke-linejoin="round"/>${chu && giua ? `<text x="${x}" y="${y + 4.500}" text-anchor="middle" font-size="13" font-weight="700" fill="${m === 'U' || m === 'D' ? '#16181f' : '#fff'}">${'RUF'[t]}</text>` : ''}`;
  }).join(''), 'khoi', nhan);
}
function kvCau(lv) {
  const n = lv < 4 ? 1 : lv < 9 ? 2 : lv < 13 ? 3 : R(2, 3), ro = lv >= 6 && lv % 2 === 0;
  const buoc = k => { const o = []; while (o.length < k) { const f = pick(['R', 'U', 'F']); if (f !== o.at(-1)?.[0]) o.push(f + pick(lv < 3 ? ['', "'"] : ['', "'", '2'])); } return o; };
  for (;;) {
    let dau = kvMoi(); if (ro) for (const b of buoc(3)) dau = kvXoay(dau, b);
    const lam = L => L.reduce(kvXoay, dau), B = buoc(n), dung = lam(B), co = new Set([kvMa(dung), kvMa(dau)]), sai = [];
    // Hình sai lấy từ lỗi hay gặp: xoay ngược chiều, lộn thứ tự, nhầm mặt
    const nguoc = b => b[0] + ({ '': "'", "'": '', 2: '' })[b[1] || ''], thu = shuffle([...B.map((_, i) => B.map((b, j) => i === j ? nguoc(b) : b)), [...B].reverse(), B.map(nguoc)]);
    for (let i = 0; sai.length < 3 && i < 60; i++) { const K = lam(thu[i] || buoc(n)), m = kvMa(K); if (!co.has(m)) { co.add(m); sai.push(K); } }
    if (sai.length === 3 && kvMa(dung) !== kvMa(dau)) return { dau, B, dung, o: shuffle([dung, ...sai]) };
  }
}

// ---- Robot trượt băng: trượt tới khi có gì chặn lại, phải dừng đúng ô có pin
const TB = { N: 7, D: [[0, -1], [1, 0], [0, 1], [-1, 0]], ten: ['lên', 'qua phải', 'xuống', 'qua trái'] };
const tbTruot = (da, x, y, d) => { const [a, b] = TB.D[d]; while (x + a >= 0 && y + b >= 0 && x + a < TB.N && y + b < TB.N && !da.has((y + b) * TB.N + x + a)) { x += a; y += b; } return [x, y]; };
// Đi loang từ (x, y): trả về bản đồ ô dừng -> [số lần trượt, hướng đầu tiên]
function tbLoang(da, x, y) {
  const co = new Map([[y * TB.N + x, [0, -1]]]), Q = [[x, y]];
  while (Q.length) { const [a, b] = Q.shift(), [n, h0] = co.get(b * TB.N + a); for (let d = 0; d < 4; d++) { const [c, e] = tbTruot(da, a, b, d), k = e * TB.N + c; if (!co.has(k)) { co.set(k, [n + 1, n ? h0 : d]); Q.push([c, e]); } } }
  return co;
}
function tbMan(lv) {
  const can = Math.min(9, 2 + Math.ceil(lv / 2)); let hay = null;
  for (let t = 0; t < 600; t++) {
    const da = new Set(), sl = R(6, 12); while (da.size < sl) da.add(R(0, TB.N * TB.N - 1));
    let x, y; do { x = R(0, 6); y = R(0, 6); } while (da.has(y * TB.N + x));
    const L = [...tbLoang(da, x, y)].map(([k, v]) => [k, v[0]]).filter(v => v[1] <= can).sort((a, b) => b[1] - a[1]); if (!L[0] || L[0][1] < 2) continue;
    if (!hay || L[0][1] > hay.min) hay = { da, x, y, k: L[0][0], min: L[0][1] };
    if (hay.min === can) break;
  }
  return hay;
}

Object.assign(GAMES, {
  battuong: {
    n: 'Sút bật tường', d: 'Hậu vệ chắn hết rồi, cho banh dội tường mà vào',
    run(root, w, end) {
      let lv, banh, ban, M, goc, meo, truot, bay = null, raf = 0; const B = BT;
      const duong = P => 'M' + P.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
      const san = (them = '') => svg(`-8 -14 ${B.W + 16} ${B.H + 22}`, `<rect x="-8" y="-14" width="316" height="402" rx="10" fill="#7a4a2c"/><rect width="300" height="380" fill="#4bb35f"/><path d="M0 190h300M60 0v46h180V0" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><circle cx="150" cy="190" r="38" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><rect x="${M.gx - B.g / 2}" y="-12" width="${B.g}" height="14" fill="#fff"/><path d="M${M.gx - B.g / 2 + 8} -12v14m12-14v14m12-14v14m12-14v14M${M.gx - B.g / 2} -5h${B.g}" stroke="#9aa3b5"/>${M.hv.map((p, i) => `<g transform="translate(${p[0]} ${p[1]})"><ellipse cy="10" rx="13" ry="5" fill="#0003"/><circle r="${B.rh}" fill="#e0242f" stroke="#fff" stroke-width="2"/><text y="4.500" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${i + 2}</text></g>`).join('')}${them}<path id="tia" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round" fill="none"/><circle id="qb" cx="${B.x0}" cy="${B.y0}" r="${B.r}" fill="#fff" stroke="#16181f" stroke-width="2"/>`, 'san doc', `Sân nhìn từ trên xuống, ${M.hv.length} hậu vệ áo đỏ`);
      const tia = () => { const P = btBay(M, goc).P; el(root, '#tia').setAttribute('d', duong([P[0], P[1]])); el(root, '#gs').textContent = `${Math.round(goc)}°`; };
      const ve = (msg, them = '', nut = '') => {
        const x = M.giai, giua = btBay(M, (x[0] + x[1]) / 2).P[1];
        root.innerHTML = `<div class="tt"><b>Màn ${lv}</b>${conLai(banh, 'trái banh')}</div>${san((meo ? `<circle cx="${giua[0]}" cy="${giua[1]}" r="11" fill="none" stroke="#ffd21f" stroke-width="4"/>` : '') + them)}<p class="res" aria-live="polite">${msg}</p>${nut || `<div class="row"><button class="btn alt" id="tr" aria-label="Xoay hướng sút qua trái">◀</button><b id="gs"></b><button class="btn alt" id="ph" aria-label="Xoay hướng sút qua phải">▶</button><button class="btn" id="sut">Sút!</button><button class="btn alt" id="meo" ${meo ? 'disabled' : ''}>Mẹo</button></div>`}`;
        if (nut) return;
        tia(); const s = el(root, '.san'), ngam = e => { if (bay) return; const r = s.getBoundingClientRect(), k = (B.W + 16) / r.width, x = (e.clientX - r.left) * k - 8 - B.x0, y = B.y0 - ((e.clientY - r.top) * k - 14); if (y > 4) { goc = Math.min(168, Math.max(12, Math.atan2(y, x) * 180 / Math.PI)); tia(); } };
        s.onpointerdown = e => { s.setPointerCapture?.(e.pointerId); ngam(e); }; s.onpointermove = e => { if (e.buttons) ngam(e); };
        el(root, '#tr').onclick = () => { goc = Math.min(168, goc + 0.5); tia(); }; el(root, '#ph').onclick = () => { goc = Math.max(12, goc - 0.5); tia(); };
        el(root, '#meo').onclick = () => { meo = true; ve('Nhắm vào vòng vàng. Tường giống cái gương: banh tới xéo bao nhiêu thì dội ra xéo y bấy nhiêu.'); };
        el(root, '#sut').onclick = sut;
      };
      const man = msg => { M = btMan(lv); goc = 90; meo = false; truot = 0; ve(msg); };
      const moi = () => { lv = 1; banh = 5; ban = 0; man('Chạm hoặc kéo trên sân để nhắm, rồi bấm Sút.'); };
      const sut = () => {
        const K = btBay(M, goc), dai = K.P.slice(1).map((p, i) => Math.hypot(p[0] - K.P[i][0], p[1] - K.P[i][1])), tong = dai.reduce((a, b) => a + b, 0), t0 = performance.now(), nhanh = matchMedia('(prefers-reduced-motion:reduce)').matches ? 3 : 0.55, b = el(root, '#qb');
        bay = K; root.querySelectorAll('button').forEach(x => x.disabled = true); el(root, '#tia').setAttribute('d', '');
        const step = () => {
          let s = Math.min(tong, (performance.now() - t0) * nhanh), i = 0; const het = s >= tong; while (i < dai.length - 1 && s > dai[i]) s -= dai[i++];
          const [p, q] = [K.P[i], K.P[i + 1]], f = dai[i] ? Math.min(1, s / dai[i]) : 1; b.setAttribute('cx', p[0] + (q[0] - p[0]) * f); b.setAttribute('cy', p[1] + (q[1] - p[1]) * f);
          if (!het) return void (raf = requestAnimationFrame(step));
          bay = null; xong(K);
        };
        step();
      };
      const xong = K => {
        const vet = `<path d="${duong(K.P)}" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="3 6" opacity=".9"/>`;
        if (K.kq === 'vao') {
          ban++; end({ best: ban }); const them = !truot && !meo && banh < 5; if (them) banh++;
          ve(`<b>VÀO!</b> Banh dội ${K.n} lần.${them ? ' Vào ngay cú đầu, được thêm một trái.' : ''}`, vet, `<div class="row"><button class="btn" id="kt">Màn ${lv + 1}</button></div>`); lv++;
          return void (el(root, '#kt').onclick = () => man(lv === 7 ? 'Từ màn này phải dội hai lần trở lên mới vào.' : 'Nhắm đi, hậu vệ đổi chỗ rồi.'));
        }
        banh--; truot++; const loi = K.kq === 'hv' ? 'Hậu vệ chặn mất rồi.' : 'Chưa trúng khung thành.';
        if (banh > 0) return ve(`${loi} ${truot > 1 && !meo ? 'Thử bấm Mẹo coi.' : 'Nhìn vệt banh rồi chỉnh lại chút.'}`, vet);
        const giai = btBay(M, (M.giai[0] + M.giai[1]) / 2);
        ve(`<b>Hết banh, ghi được ${ban} bàn.</b> Vệt vàng là một đường vào được nè.`, `<path d="${duong(giai.P)}" fill="none" stroke="#ffd21f" stroke-width="4"/>`, '<span></span>'); choi(root, 'Đá trận nữa', moi);
      };
      moi(); return () => cancelAnimationFrame(raf);
    },
  },
  khoi: {
    n: 'Mắt thần khối vuông', d: 'Xoay khối trong đầu, đoán coi nó ra hình nào',
    run(root, w, end) {
      let lv, mang, C;
      const moi = () => { lv = 1; mang = 3; cau(); };
      const cau = () => { C = kvCau(lv); ve(); };
      const buoc = b => `<li><b>${h(b)}</b> ${KV_MAT[b[0]][2]}${KV_KIEU[b[1] || '']}</li>`;
      const ve = chon => {
        const tt = `<div class="tt"><b>Khối thứ ${lv}</b>${conLai(mang, 'lần sai')}</div>`;
        if (chon == null) {
          root.innerHTML = `${tt}<div class="de">${kvVe(C.dau, true, 'Khối lúc đầu')}<ol>${C.B.map(buoc).join('')}</ol></div><p class="big">Xoay xong ra hình nào?</p><div class="bon">${C.o.map((K, i) => `<button data-v="${i}">${kvVe(K, false, `Hình ${'ABCD'[i]}`)}<b>${'ABCD'[i]}</b></button>`).join('')}</div><p class="muted">Chữ R, U, F ghi ngay trên mặt phải, mặt trên, mặt trước. Theo kim đồng hồ là khi nhìn thẳng vào mặt đó.</p>`;
          return root.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const d = C.o[+b.dataset.v] === C.dung; if (d) end({ best: lv }); else mang--; ve(d); });
        }
        let K = C.dau; const hinh = [`<figure>${kvVe(K, true)}<figcaption>Lúc đầu</figcaption></figure>`, ...C.B.map(b => { K = kvXoay(K, b); return `<figure>${kvVe(K, false)}<figcaption>Sau ${h(b)}</figcaption></figure>`; })];
        root.innerHTML = `${tt}<p class="big" aria-live="polite">${chon ? pick(['Mắt thần thiệt!', 'Đúng y chang!', 'Trúng rồi!']) : `Chưa đúng, hình ${'ABCD'[C.o.indexOf(C.dung)]} mới phải.`}</p><p>Coi lại từng bước nè:</p><div class="tung">${hinh.join('')}</div>${mang ? `<div class="row"><button class="btn" id="kt">Khối kế tiếp</button></div>` : `<p class="big">Đoán đúng ${chon ? lv : lv - 1} khối</p>`}`;
        if (!mang) return choi(root, 'Chơi lại', moi);
        el(root, '#kt').onclick = () => { if (chon) lv++; cau(); };
      };
      moi();
    },
  },
  truot: {
    n: 'Robot trượt băng', d: 'Robot trượt là không thắng lại được, tính đường cho nó tới cục pin',
    run(root, w, end) {
      let lv, dp, M, x, y, di, dang = false, to = 0; const N = TB.N, o = 100 / N;
      const ROBO = svg('0 0 40 40', '<rect x="6" y="11" width="28" height="22" rx="6" fill="#ff6a13" stroke="#16181f" stroke-width="2"/><circle cx="14" cy="21" r="3.500" fill="#fff"/><circle cx="26" cy="21" r="3.500" fill="#fff"/><path d="M15 28h10M20 11V5" stroke="#16181f" stroke-width="2.500"/><circle cx="20" cy="4" r="3" fill="#ffd21f"/><path d="M5 36h30" stroke="#16181f" stroke-width="3" stroke-linecap="round"/>');
      const PIN = svg('0 0 40 40', '<rect x="11" y="8" width="18" height="28" rx="3" fill="#12a150"/><rect x="16" y="3" width="8" height="6" fill="#23262f"/><path d="M21 13l-6 10h5l-1 8 7-11h-5z" fill="#ffd21f"/>');
      const cho = () => { const r = el(root, '.rb'); r.style.left = x * o + '%'; r.style.top = y * o + '%'; };
      const conDi = () => M.min + 3 - di;
      const ve = msg => {
        root.innerHTML = `<div class="tt"><b>Màn ${lv}</b>${conLai(dp, 'pin dự phòng')}</div><div class="bang" tabindex="0" role="img" aria-label="Sân băng 7 nhân 7">${[...Array(N * N)].map((_, i) => `<i class="${M.da.has(i) ? 'da' : ''}">${i === M.k ? PIN : ''}</i>`).join('')}<b class="rb">${ROBO}</b></div><p class="big" id="cd"></p><p class="res" aria-live="polite">${msg}</p><div class="huong">${[['3', '◀'], ['0', '▲'], ['2', '▼'], ['1', '▶']].map(([d, m]) => `<button class="btn alt" data-d="${d}" aria-label="Trượt ${TB.ten[d]}">${m}</button>`).join('')}</div><div class="row"><button class="btn alt" id="lai">Về chỗ cũ</button><button class="btn alt" id="meo">Mẹo</button></div>`;
        cho(); dem(); root.querySelectorAll('[data-d]').forEach(b => b.onclick = () => truot(+b.dataset.d));
        el(root, '#lai').onclick = () => { if (!dang && di) hong('Quay lại từ đầu màn.'); };
        el(root, '#meo').onclick = () => { if (dang) return; const g = duongDi(); noi(g < 0 ? 'Từ chỗ này hết đường tới cục pin rồi, bấm Về chỗ cũ nha.' : `Thử trượt ${TB.ten[g]} coi.`); };
        const s = el(root, '.bang'); let p = null;
        s.onpointerdown = e => { p = [e.clientX, e.clientY]; s.setPointerCapture?.(e.pointerId); };
        s.onpointerup = e => { if (!p) return; const a = e.clientX - p[0], b = e.clientY - p[1]; p = null; if (Math.max(Math.abs(a), Math.abs(b)) > 18) truot(Math.abs(a) > Math.abs(b) ? (a > 0 ? 1 : 3) : b > 0 ? 2 : 0); };
        s.onkeydown = e => { const d = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(e.key); if (d >= 0) { e.preventDefault(); truot(d); } };
      };
      const noi = m => el(root, '.res').textContent = m, dem = () => el(root, '#cd').textContent = `Còn đủ điện cho ${conDi()} lần trượt`;
      // Hướng đầu tiên của đường ngắn nhất từ chỗ đang đứng tới cục pin, -1 nếu hết đường
      const duongDi = () => tbLoang(M.da, x, y).get(M.k)?.[1] ?? -1;
      const dau = msg => { x = M.x; y = M.y; di = 0; ve(msg); };
      const man = msg => { M = tbMan(lv); dau(msg); };
      const moi = () => { lv = 1; dp = 3; man('Vuốt trên băng hoặc bấm mũi tên. Robot phải dừng đúng ô có cục pin.'); };
      const hong = m => { dp--; if (dp >= 0) return dau(`${m} Dùng một cục pin dự phòng.`); dp = 0; const c = lv - 1; root.innerHTML = `<p class="big">Hết pin, robot ngủ một giấc.</p><p>Qua được ${c} màn.</p>`; choi(root, 'Đánh thức robot', moi); };
      const truot = d => {
        if (dang) return; const [a, b] = tbTruot(M.da, x, y, d); if (a === x && b === y) return noi('Hướng đó bị chặn rồi.');
        x = a; y = b; di++; dang = true; cho(); dem(); noi('');
        to = setTimeout(() => {
          dang = false;
          if (y * N + x === M.k) { end({ best: lv }); lv++; return man(`${di <= M.min ? 'Tới rồi, đường ngắn nhất luôn!' : `Tới rồi, ${di} lần trượt. Đường ngắn nhất là ${M.min}.`} Đây là màn ${lv}.`); }
          if (conDi() <= 0) hong('Hết điện giữa đường.');
        }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 30 : 280);
      };
      moi(); return () => clearTimeout(to);
    },
  },
});
