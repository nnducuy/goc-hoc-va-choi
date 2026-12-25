// Trò chơi thư giãn của cả nhà. Kiến thức nằm trong luật chơi, không ghi ra màn hình là đang học.
const lop = w => w === 'p' && lopCua('p') < 7 ? 'p' : 'k';
// Mỗi trò rèn điều gì: chỉ ba mẹ thấy, trong mục Con dạo này
const REN = {
  xao: 'Khoa học, lịch sử, địa lý và cách nghi ngờ tin lạ', tiem: 'Tính nhẩm, tiền thối, phần trăm', mau: 'Tỉ lệ và phân số', sutxa: 'Góc, lực và đường bay', chu: 'Từ tiếng Anh và chính tả',
  the: 'Từ tiếng Anh và trí nhớ', robot: 'Tư duy lập trình, hình dung hướng', rubik: 'Không gian và kiên nhẫn', tinh: 'Kỹ năng sống', tho: 'Thở chậm, tự làm dịu mình', mua: 'Nghỉ ngơi',
};
// Câu | thật (1) hay xạo (0) | giải thích
const XAO = `Sao Kim nóng hơn Sao Thủy, dù nằm xa Mặt Trời hơn|1|Sao Kim có lớp khí dày như cái mền, giữ nhiệt lại nên nóng khoảng 465 độ.
Ngoài vũ trụ, hét thật to thì tàu bên cạnh nghe được|0|Âm thanh cần có gì đó để truyền đi, mà ngoài đó gần như trống rỗng.
Kim cương và ruột bút chì làm từ cùng một nguyên tố|1|Cả hai đều là carbon, chỉ khác cách các nguyên tử xếp với nhau.
Dơi bị mù nên phải dùng tiếng vang|0|Dơi vẫn nhìn được. Tiếng vang giúp chúng bay và bắt mồi trong đêm tối.
Cá heo thở bằng mang như cá|0|Cá heo là thú, thở bằng phổi nên phải ngoi lên mặt nước.
Âm thanh đi trong nước nhanh hơn trong không khí|1|Trong nước khoảng 1.500 mét một giây, trong không khí chỉ khoảng 340.
Nấu nước trên núi thật cao, nước sôi khi chưa tới 100 độ|1|Lên cao áp suất không khí thấp hơn nên nước sôi sớm hơn.
Trái Đất ở gần Mặt Trời nhất vào tháng 6|0|Gần nhất là đầu tháng 1. Có mùa là do trục Trái Đất nghiêng.
Một ngày trên Sao Kim dài hơn một năm của nó|1|Nó tự quay một vòng mất 243 ngày Trái Đất, còn đi quanh Mặt Trời chỉ mất 225.
Đứng trên Mặt Trăng nhìn thấy rõ Vạn Lý Trường Thành|0|Tường dài nhưng hẹp, từ Mặt Trăng mắt thường không thấy được.
Kiến không có phổi|1|Kiến lấy không khí qua những lỗ nhỏ dọc hai bên thân.
Nam châm hút được lon nước ngọt bằng nhôm|0|Nam châm hút sắt, niken, coban. Nhôm thì không.
Nhìn theo khoa học, cà chua là quả|1|Nó lớn lên từ hoa và có hạt bên trong, nên là quả.
Hươu cao cổ có số đốt sống cổ bằng con người|1|Đều có 7 đốt, chỉ là mỗi đốt của hươu dài hơn nhiều.
Con người chỉ xài 10% bộ não|0|Ảnh chụp não cho thấy ta dùng gần như toàn bộ não, kể cả lúc ngủ.
Ăn thật nhiều cà rốt thì nhìn được trong bóng tối|0|Vitamin A giúp mắt khỏe, nhưng không cho ai nhìn trong tối om.
Da là cơ quan lớn nhất của cơ thể người|1|Trải da của một người lớn ra được gần 2 mét vuông.
Muốn thấy cầu vồng thì phải quay lưng về phía Mặt Trời|1|Ánh sáng từ sau lưng đi vào giọt nước rồi dội lại mắt mình.
Sét không bao giờ đánh hai lần vào một chỗ|0|Tòa nhà cao có khi bị sét đánh nhiều lần trong một năm.
Cây chỉ thở vào ban đêm|0|Cây hô hấp suốt ngày đêm. Ban ngày cây còn quang hợp nên ta ít để ý.
Giảm giá 50% rồi giảm thêm 50% nữa là khỏi trả tiền|0|Lần sau giảm trên giá đã giảm, nên vẫn còn phải trả 25%.
Tăng giá 10% rồi giảm 10% thì về lại giá cũ|0|Món 100 nghìn lên 110, giảm 10% còn 99 nghìn.
Trong 23 người, khả năng có hai người trùng ngày sinh là hơn một nửa|1|Vì có tới 253 cặp để so với nhau, tính ra khoảng 50,7%.
Gấp đôi tờ giấy 10 lần thì được hơn 1.000 lớp|1|Mỗi lần gấp số lớp tăng gấp đôi, 10 lần là 1.024 lớp.
Hình vuông cũng là hình chữ nhật|1|Nó có bốn góc vuông, đủ điều kiện làm hình chữ nhật.
Số 1 là số nguyên tố|0|Số nguyên tố phải có đúng hai ước. Số 1 chỉ có một.
Trái banh đá kiểu cổ điển có cả hình 5 cạnh và 6 cạnh|1|12 miếng đen 5 cạnh và 20 miếng trắng 6 cạnh.
Khối rubik có hơn 43 tỉ tỉ cách xáo|1|Mỗi giây thử một cách thì từ khi có vũ trụ tới giờ vẫn chưa thử hết.
Xoay rubik kiểu gì, ô chính giữa sáu mặt cũng không đổi chỗ cho nhau|1|Nhờ vậy nhìn ô giữa là biết mặt đó phải màu gì.
Tung đồng xu ra mặt ngửa 5 lần liền thì lần sau dễ ra mặt sấp hơn|0|Đồng xu không nhớ gì hết, lần nào cũng nửa này nửa kia.
Ngô Quyền dùng cọc gỗ cắm dưới sông để đánh tàu giặc|1|Trận Bạch Đằng năm 938. Nước triều rút, tàu giặc mắc cọc.
Nhà Trần đánh thắng quân Mông Nguyên ba lần|1|Các năm 1258, 1285 và 1288.
Sông Mê Kông bắt nguồn từ Việt Nam|0|Sông bắt đầu từ cao nguyên Thanh Tạng, qua sáu nước rồi ra Biển Đông.
Đà Lạt mát vì nằm cao khoảng 1.500 mét|1|Cứ lên cao 100 mét thì mát hơn khoảng 0,6 độ.
Đồng bằng sông Cửu Long được bồi từ phù sa|1|Sông chở đất cát từ thượng nguồn về, bồi qua hàng ngàn năm.
Hoang mạc lớn nhất thế giới là nơi nóng nhất|0|Lớn nhất là Nam Cực. Hoang mạc là nơi rất ít mưa tuyết, không cần nóng.
Nước Nga nằm ở cả châu Âu và châu Á|1|Dãy núi Ural là ranh giới giữa hai phần.
Truyện Kiều có hơn 3.000 câu thơ|1|Có 3.254 câu, viết theo thể lục bát.
Trong tiếng Anh, pineapple là trái táo|0|Đó là trái khóm. Ngày xưa người ta thấy nó giống trái thông.
Chữ robot vốn từ một chữ có nghĩa là lao động nặng|1|Từ tiếng Séc robota, xuất hiện trong một vở kịch năm 1920.`.split('\n').map(l => { const [q, a, x] = l.split('|'); return { q, a: a === '1', x }; });
const khoXao = () => [...XAO, ...(NEWS.xao || [])];
// Ưu tiên câu lâu chưa gặp trên máy này
function layXao(n) { const D = LS.get('xao', {}), L = shuffle(khoXao()).sort((a, b) => (D[a.q] || 0) - (D[b.q] || 0)).slice(0, n); L.forEach(x => D[x.q] = Date.now()); LS.set('xao', D); return shuffle(L); }
const choi = (root, t, f) => { root.insertAdjacentHTML('beforeend', `<div class="row"><button class="btn" id="again">${t}</button></div>`); el(root, '#again').onclick = f; };
const tienK = n => `${n} nghìn`;

Object.assign(GAMES, {
  xao: {
    n: 'Thật hay xạo?', d: 'Nghe một chuyện lạ rồi đoán coi có thiệt không',
    run(root, w, end) {
      let i, c, L;
      const moi = () => { L = layXao(8); i = c = 0; ve(); };
      const ve = v => {
        const x = L[i];
        if (!x) { root.innerHTML = `<p class="big">${c >= 7 ? 'Khó ai xạo được mình!' : c >= 4 ? 'Cũng bén đó nha!' : 'Bị xạo hơi nhiều, mà vui!'}</p><p>Đoán trúng ${c} trên ${L.length}. Giờ đem mấy câu này đi đố người khác.</p>`; end({ best: c }); return choi(root, 'Chơi mẻ nữa', moi); }
        root.innerHTML = `<p class="xao">${h(x.q)}</p>${v == null ? '<div class="hai"><button class="btn" data-v="1">Thật</button><button class="btn alt" data-v="0">Xạo</button></div>' : `<p class="big">${x.a ? 'Chuyện thật!' : 'Xạo đó!'} ${v === x.a ? 'Mình đoán trúng.' : 'Bị lừa rồi.'}</p><p class="giai">${h(x.x)}</p><button class="btn" id="tiep">${i < L.length - 1 ? 'Chuyện khác' : 'Xem kết quả'}</button>`}`;
        root.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const k = b.dataset.v === '1'; if (k === x.a) c++; ve(k); });
        const t = el(root, '#tiep'); if (t) t.onclick = () => { i++; ve(); };
      };
      moi();
    },
  },
  tiem: {
    n: 'Tiệm squishy', d: 'Khách ghé mua, mình lấy tiền rồi thối lại',
    run(root, w, end) {
      const GIA = [15, 12, 18, 9, 22, 25, 14, 16, 11, 19, 28, 35], TO = [1, 2, 5, 10, 20, 50, 100, 200];
      let n = 0, vui = 0, K, tra, lan;
      const khach = () => {
        n++; lan = 0; tra = [];
        // Tiệm của lớp 7 thỉnh thoảng giảm giá
        const giam = lop(w) === 'k' && n > 2 && Math.random() < 0.35 ? 20 : 0; let mon, tong;
        do { mon = shuffle([...GIA.keys()]).slice(0, R(1, n > 3 ? 3 : 2)).map(i => ({ i, sl: R(1, n > 2 ? 3 : 2) })); tong = mon.reduce((s, m) => s + GIA[m.i] * m.sl, 0); } while (giam && tong % 5);
        const phai = tong * (100 - giam) / 100, dua = [50, 100, 200, 500].find(x => x > phai);
        K = { mon, giam, phai, dua, ai: R(0, 11) }; ve();
      };
      const cong = () => tra.reduce((a, x) => a + x, 0);
      const ve = (msg = '', xong) => {
        root.innerHTML = `<div class="khach">${squishy(K.ai)}<p class="noi">${xong ? h(msg) : `Cho mình ${K.mon.map(m => `${m.sl} bạn ${SQ[m.i][0]}`).join(', ')} nha. Mình đưa ${tienK(K.dua)}.`}</p></div>
        <div class="ke">${K.mon.map(m => `<p>${squishy(m.i)}<b>${m.sl} × ${GIA[m.i]}</b></p>`).join('')}</div>${K.giam ? `<p class="big">Hôm nay tiệm giảm ${K.giam}%</p>` : ''}
        ${xong ? '<button class="btn" id="kn">Mời khách kế tiếp</button>' : `<p class="big">Thối lại: ${tienK(cong())}</p><p class="cmds">${tra.map(x => `<span>${x}</span>`).join('')}</p><p class="res" aria-live="polite">${h(msg)}</p><div class="tien">${TO.filter(x => x < K.dua).map(x => `<button data-t="${x}" class="t${x}">${x}<small>nghìn</small></button>`).join('')}</div><div class="row"><button class="btn alt" id="lay">Lấy lại tờ cuối</button><button class="btn" id="dua">Đưa khách</button></div>`}<p class="muted">${vui} khách ra về vui vẻ</p>`;
        const k = el(root, '#kn'); if (k) return void (k.onclick = khach);
        root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (tra.length < 14) tra.push(+b.dataset.t); ve(); });
        el(root, '#lay').onclick = () => { tra.pop(); ve(); };
        el(root, '#dua').onclick = () => {
          const d = cong() - (K.dua - K.phai);
          if (!d) { vui++; end({ best: vui }); return ve(pick(['Đúng y luôn, cảm ơn chủ tiệm!', 'Dễ thương quá, mai mình ghé nữa!', 'Đủ rồi nè, chúc tiệm đắt khách!']), true); }
          lan++; ve(d > 0 ? `Ủa, dư ${tienK(d)} nè chủ tiệm.` : lan > 1 ? `Hình như còn thiếu ${tienK(-d)}. Mấy bạn này hết ${tienK(K.phai)} thôi mà.` : 'Hình như còn thiếu một chút á.');
        };
      };
      khach();
    },
  },
  mau: {
    n: 'Pha màu đất nặn', d: 'Nhỏ từng giọt cho ra đúng màu của bạn squishy',
    run(root, w, end) {
      const M = [['Đỏ', [228, 42, 52]], ['Vàng', [255, 214, 40]], ['Xanh', [36, 96, 214]], ['Trắng', [255, 255, 255]]];
      const tron = a => { const s = a.reduce((x, y) => x + y, 0); return s ? [0, 1, 2].map(k => Math.round(Math.exp(a.reduce((t, n, i) => t + n * Math.log(M[i][1][k]), 0) / s))) : [238, 238, 242]; };
      const css = c => `rgb(${c.join()})`, cach = (a, b) => Math.hypot(...a.map((x, i) => x - b[i]));
      let dich, ta, dung = 0, xong;
      const moi = () => { const m = Math.min(5, 2 + (dung >> 1)); do { dich = [0, 0, 0, 0]; const [a, b, c] = shuffle([0, 1, 2, 3]); dich[a] = R(1, m - 1); dich[b] = R(1, m - 1); if (dung > 3 && Math.random() < 0.5) dich[c] = 1; } while (dich.filter(Boolean).length < 2); ta = [0, 0, 0, 0]; xong = false; ve(); };
      const cuc = (c, t) => `<figure>${svg('0 0 120 100', `<path d="M60 8c30 0 48 18 48 46S90 94 60 94 12 82 12 54 30 8 60 8z" fill="${css(c)}" stroke="#0002" stroke-width="2"/><ellipse cx="40" cy="28" rx="13" ry="6" fill="#fff" opacity=".6"/><circle cx="46" cy="54" r="5" fill="#23262f"/><circle cx="74" cy="54" r="5" fill="#23262f"/><path d="M53 64q7 7 14 0" fill="none" stroke="#23262f" stroke-width="3.500" stroke-linecap="round"/>`)}<figcaption>${t}</figcaption></figure>`;
      const ve = () => {
        const c = tron(ta), t = tron(dich), co = ta.some(Boolean), g = co ? Math.max(0, Math.round(100 - cach(c, t) / 2.2)) : 0;
        if (co && !xong && cach(c, t) < 2.5) { xong = true; dung++; end({ best: dung }); }
        root.innerHTML = `<div class="pha">${cuc(t, 'Màu cần pha')}${cuc(c, co ? (xong ? 'Y chang luôn!' : `Giống ${Math.min(g, 99)}%`) : 'Đất của mình')}</div><p class="res" aria-live="polite">${xong ? `Công thức: ${ta.map((n, i) => n ? `${n} ${M[i][0].toLowerCase()}` : '').filter(Boolean).join(' với ')}.` : 'Nhiều hay ít không sao, miễn phần màu này so với màu kia cho khéo.'}</p>
        <div class="giot">${M.map(([n, c], i) => `<div><button class="lo" data-c="${i}" style="--c:${css(c)}" aria-label="Thêm một giọt ${n.toLowerCase()}" ${xong ? 'disabled' : ''}></button><b>${n}: ${ta[i]}</b><button class="x" data-b="${i}" ${ta[i] && !xong ? '' : 'disabled'}>Bớt</button></div>`).join('')}</div><div class="row"><button class="btn alt" id="moi">${xong ? 'Pha màu khác' : 'Đổi màu khác'}</button></div>`;
        root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (ta[+b.dataset.c] < 12) ta[+b.dataset.c]++; ve(); });
        root.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { ta[+b.dataset.b]--; ve(); });
        el(root, '#moi').onclick = moi;
      };
      moi();
    },
  },
  sutxa: {
    n: 'Đá phạt qua hàng rào', d: 'Chỉnh góc, chỉnh lực, cho banh vòng qua đầu hàng rào',
    run(root, w, end) {
      const G = 9.81, CAO = 2.44, RAO = 9.15, NG = 1.9; let D, a = 30, v = 18, ban = 0, luot = 0, raf = 0, vet = '';
      const X = x => 14 + x * 11, Y = y => 176 - y * 17, bay = (x, A = a * Math.PI / 180) => x * Math.tan(A) - G * x * x / (2 * v * v * Math.cos(A) ** 2);
      const moi = () => { D = R(16, 27); vet = ''; ve('Kéo hai thanh rồi sút thử một trái.'); };
      const ve = msg => {
        root.innerHTML = `<p>Cách khung thành ${D} mét</p>${svg('0 0 340 196', `<rect width="340" height="176" fill="#cfeaf8"/><rect y="176" width="340" height="20" fill="#4bb35f"/><path d="${vet}" fill="none" stroke="#16181f" stroke-width="2" stroke-dasharray="3 5" opacity=".55"/>${[0, 7, 14].map((d, i) => `<g transform="translate(${X(RAO) - 7 + d} ${Y(NG)})"><rect y="8" width="6" height="${NG * 17 - 8}" rx="3" fill="${['#e0242f', '#ff6a13', '#e0242f'][i]}"/><circle cx="3" cy="5" r="4" fill="#7a4a2c"/></g>`).join('')}<path d="M${X(D)} 176V${Y(CAO)}h16V176" fill="none" stroke="#fff" stroke-width="4"/><path d="M${X(D) + 4} ${Y(CAO) + 6}h10M${X(D) + 4} ${Y(CAO) + 16}h10M${X(D) + 4} ${Y(CAO) + 26}h10" stroke="#fff"/><g transform="rotate(${-a} ${X(0)} ${Y(0) - 4})"><path d="M${X(0) + 8} ${Y(0) - 4}h${8 + v}" stroke="#1b4fd8" stroke-width="3.500" stroke-linecap="round"/></g><circle id="bong" cx="${X(0)}" cy="${Y(0) - 4}" r="5" fill="#fff" stroke="#16181f" stroke-width="2"/>`, 'san', 'Sân cỏ nhìn ngang')}
        <p class="res" aria-live="polite">${msg}</p><label for="ga">Góc sút: <b>${a}°</b></label><input id="ga" type="range" min="8" max="65" value="${a}"><label for="lu">Lực sút: <b>${v}</b></label><input id="lu" type="range" min="10" max="30" value="${v}"><div class="row"><button class="btn" id="sut">Sút!</button><button class="btn alt" id="cho">Đổi chỗ đá</button></div><p class="muted">Ghi ${ban} bàn sau ${luot} cú sút</p>`;
        for (const [id, f] of [['ga', x => a = x], ['lu', x => v = x]]) { const o = el(root, '#' + id); o.oninput = () => { f(+o.value); const s = o.previousElementSibling.querySelector('b'); s.textContent = id === 'ga' ? a + '°' : v; const g = el(root, '.san g[transform^=rotate]'); g.setAttribute('transform', `rotate(${-a} ${X(0)} ${Y(0) - 4})`); g.firstChild.setAttribute('d', `M${X(0) + 8} ${Y(0) - 4}h${8 + v}`); }; }
        el(root, '#cho').onclick = moi; el(root, '#sut').onclick = sut;
      };
      const sut = () => {
        root.querySelectorAll('button,input').forEach(b => b.disabled = true); luot++; vet = '';
        const b = el(root, '#bong'), t0 = performance.now(), nhanh = matchMedia('(prefers-reduced-motion:reduce)').matches ? 9 : 1.5; let kq = '';
        const step = () => {
          const x = Math.min(D, (performance.now() - t0) / 1000 * v * Math.cos(a * Math.PI / 180) * nhanh), y = bay(x);
          const cham = x >= RAO && bay(RAO) < NG && bay(RAO) > 0; const xe = cham ? RAO : x, ye = Math.max(0, bay(xe));
          vet = `M${X(0)} ${Y(0) - 4}` + [...Array(24)].map((_, i) => { const q = xe * (i + 1) / 24; return `L${X(q).toFixed(1)} ${(Y(Math.max(0, bay(q))) - 4).toFixed(1)}`; }).join(''); b.setAttribute('cx', X(xe)); b.setAttribute('cy', Y(ye) - 4);
          if (cham) kq = `Trúng hàng rào rồi! Qua đó banh mới cao ${vn(Math.round(bay(RAO) * 10) / 10)} mét, hàng rào cao 1,9 mét.`;
          else if (y <= 0 && x > 0.5) kq = 'Banh rớt xuống cỏ trước khi tới. Thêm lực hoặc nâng góc chút xíu.';
          else if (x >= D) { if (y < CAO) { ban++; end({ best: ban }); kq = y > 1.9 ? 'VÀO! Sát xà ngang luôn!' : 'VÀO! Đẹp quá trời!'; } else kq = `Vọt xà ${vn(Math.round((y - CAO) * 10) / 10)} mét. Hạ góc hoặc bớt lực thử coi.`; }
          if (kq) return ve(kq); raf = requestAnimationFrame(step);
        }; step();
      };
      moi(); return () => cancelAnimationFrame(raf);
    },
  },
  chu: {
    n: 'Giữ bong bóng', d: 'Đoán chữ tiếng Anh trước khi squishy hết bong bóng',
    run(root, w, end) {
      const k = lop(w), kho = () => UNITS[k].filter(u => isOpen(k, u.id)).flatMap(u => u.v).filter(x => /^[a-z -]{3,14}$/.test(x[0])); let tu, da, chuoi = 0;
      const MAU = ['#e0242f', '#ffd21f', '#1b4fd8', '#12a150', '#ff6a13', '#b79af0'];
      const moi = () => { tu = pick(kho()); da = new Set(); ve(); };
      const ve = () => {
        const sai = [...da].filter(c => !tu[0].includes(c)).length, con = 6 - sai, xong = [...tu[0]].every(c => !/[a-z]/.test(c) || da.has(c)), het = con <= 0;
        if (xong) { chuoi++; end({ best: chuoi }); }
        root.innerHTML = `<div class="bay">${svg('0 0 200 120', [...Array(Math.max(0, con))].map((_, i) => `<path d="M100 118L${34 + i * 26} 52" stroke="#8a8f9e" stroke-width="1.500"/><ellipse cx="${34 + i * 26}" cy="${32 + (i % 2) * 8}" rx="13" ry="17" fill="${MAU[i]}"/>`).join(''))}${squishy(chuoi + (k === 'p' ? 4 : 8), het ? 'ngu' : 'vui')}</div><p class="big">${h(tu[1])}</p><p class="otu">${[...tu[0]].map(c => /[a-z]/.test(c) ? `<i class="${da.has(c) ? 'co' : ''}">${da.has(c) || het ? c : ''}</i>` : '<span></span>').join('')}</p>
        ${xong || het ? `<p class="res" aria-live="polite">${xong ? pick(['Bay tiếp!', 'Giữ được bạn ấy rồi!', 'Đỉnh ghê!']) : 'Bạn ấy đáp xuống ngủ một giấc rồi. Chữ này lạ thiệt.'}</p><div class="row">${voiceOK ? '<button class="btn alt" id="nghe">Nghe đọc</button>' : ''}<button class="btn" id="kt">Chữ khác</button></div>` : `<div class="phim">${[...'abcdefghijklmnopqrstuvwxyz'].map(c => `<button data-l="${c}" class="${da.has(c) ? (tu[0].includes(c) ? 'yes' : 'no') : ''}" ${da.has(c) ? 'disabled' : ''}>${c}</button>`).join('')}</div>`}`;
        root.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { da.add(b.dataset.l); ve(); });
        const t = el(root, '#kt'); if (t) t.onclick = () => { if (het) chuoi = 0; moi(); }; const n = el(root, '#nghe'); if (n) n.onclick = () => say(tu[0]);
      };
      moi();
    },
  },
  tinh: {
    n: 'Nếu là bạn thì sao?', d: 'Một tình huống bất ngờ, chọn cách xử lý',
    run(root, w, end) {
      let n = 0;
      const moi = () => {
        const co = new Set(EV.filter(e => e.kid === w && e.t === 'tinh').map(e => e.d.i)), L = SKILL.map((_, i) => i), i = pick(L.filter(i => !co.has(i)).length ? L.filter(i => !co.has(i)) : L), s = SKILL[i];
        root.innerHTML = `<p class="xao">${h(s.q)}</p><div class="ops">${shuffle([s.a, ...s.w]).map(o => `<button data-o="${h(o)}">${h(o)}</button>`).join('')}</div>`;
        root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
          const ok = b.dataset.o === s.a; n++; emit(w, 'tinh', { i }); end({ best: n });
          root.innerHTML = `<p class="big">${ok ? 'Xử lý gọn!' : `Cách an toàn hơn: ${h(s.a)}`}</p><ul class="meo">${s.b.map(x => `<li>${h(x)}</li>`).join('')}</ul>`; choi(root, 'Tình huống khác', moi);
        });
      };
      moi();
    },
  },
  mua: {
    n: 'Nằm nghe mưa', d: 'Tiếng mưa, tiếng sóng, tiếng gió. Bật lên rồi nhắm mắt', free: true,
    run(root) {
      const K = [['mua', 'Mưa'], ['song', 'Sóng biển'], ['gio', 'Gió']]; let A = null, dang = null, dung = 0;
      const tat = () => { clearTimeout(dung); if (A) A.close(); A = null; dang = null; };
      const bat = k => {
        tat(); const C = window.AudioContext || window.webkitAudioContext; if (!C) return void toast('Máy này không phát được âm thanh'); dang = k; A = new C(); A.resume?.();
        const b = A.createBuffer(1, A.sampleRate * 4, A.sampleRate), x = b.getChannelData(0); let l = 0; for (let i = 0; i < x.length; i++) { const r = Math.random() * 2 - 1; l = (l + 0.02 * r) / 1.02; x[i] = k === 'mua' ? r * 0.35 + (Math.random() < 0.0006 ? r : 0) : l * 3.5; }
        const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = b; s.loop = true; f.type = k === 'mua' ? 'bandpass' : 'lowpass'; f.frequency.value = { mua: 2400, song: 900, gio: 420 }[k]; f.Q.value = 0.5; g.gain.value = k === 'mua' ? 0.35 : 0.5;
        s.connect(f).connect(g).connect(A.destination); s.start();
        if (k !== 'mua') { const o = A.createOscillator(), m = A.createGain(); o.frequency.value = k === 'song' ? 0.11 : 0.06; m.gain.value = k === 'song' ? 0.38 : 0.25; o.connect(m).connect(g.gain); o.start(); }
        dung = setTimeout(() => { tat(); ve(); }, 9e5);
      };
      const ve = () => { root.innerHTML = `<div class="mua ${dang || ''}">${squishy(3, 'ngu')}</div><p class="big">${dang ? 'Nằm xuống, thả lỏng vai.' : 'Muốn nghe gì?'}</p><div class="row">${K.map(([k, n]) => `<button class="btn ${dang === k ? '' : 'alt'}" data-am="${k}" aria-pressed="${dang === k}">${n}</button>`).join('')}</div><p class="muted">${dang ? 'Chạm lại để tắt. Tự tắt sau 15 phút.' : 'Để máy ở chế độ có tiếng, vặn nhỏ thôi.'}</p>`; root.querySelectorAll('[data-am]').forEach(b => b.onclick = () => { const k = b.dataset.am; dang === k ? tat() : bat(k); ve(); }); };
      ve(); return tat;
    },
  },
});

// Kỷ lục của từng người trong nhà
const THAP = ['rubik', 'the'], DONVI = { rubik: 'giây', the: 'lượt lật', robot: 'màn', xao: 'câu trúng', tiem: 'khách vui', mau: 'màu', sutxa: 'bàn', chu: 'chữ liền', tinh: 'tình huống' };
const kyLuc = (w, g) => EV.reduce((b, e) => e.kid === w && e.t === 'game' && e.d.g === g && e.d.best != null ? (b == null ? e.d.best : THAP.includes(g) ? Math.min(b, e.d.best) : Math.max(b, e.d.best)) : b, null);
const nhatNha = g => NHA.map(w => [w, kyLuc(w, g)]).filter(x => x[1] != null).sort((a, b) => THAP.includes(g) ? a[1] - b[1] : b[1] - a[1])[0];
// Thứ tự gợi ý theo người. Trò ở nhóm nghỉ mở hoài, không tính giờ.
const THU = { k: ['sutxa', 'xao', 'robot', 'rubik', 'chu', 'mau', 'tiem', 'tinh', 'the'], p: ['mau', 'tiem', 'the', 'xao', 'chu', 'tinh', 'sutxa', 'robot', 'rubik'], b: ['sutxa', 'xao', 'rubik', 'robot', 'tiem', 'mau', 'chu', 'tinh', 'the'], m: ['tiem', 'mau', 'xao', 'the', 'chu', 'tinh', 'sutxa', 'robot', 'rubik'] };
const oTro = (g, mo = true) => { const G = GAMES[g], n = nhatNha(g); return `<button data-game="${g}" class="gm ${g}" ${mo ? '' : 'disabled'}><b>${G.n}</b><span>${G.d}</span>${n ? `<em>Nhất nhà: ${h(nameOf(n[0]))}, ${vn(n[1])} ${DONVI[g] || ''}</em>` : ''}</button>`; };
const phongTro = (w, mo = true) => `<div class="games">${THU[w].map(g => oTro(g, mo)).join('')}</div><h2>Nghỉ một chút</h2><div class="games">${oTro('mua')}${oTro('tho')}</div>`;
