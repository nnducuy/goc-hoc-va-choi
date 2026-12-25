// Trò chơi giải lao. run(root, kid, end) vẽ vào root và trả về hàm dọn dẹp; end({best, low}) khi có kỷ lục.
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => h(s).replace(/\{(\w+)\/(\w+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>').replace(/\^(-?\w+)/g, '<sup>$1</sup>');
const el = (root, q) => root.querySelector(q);
const GAMES = {
  rubik: {
    n: 'Bấm giờ rubik', d: 'Xáo theo công thức, bấm giờ và phá kỷ lục của chính mình',
    run(root, kid, end) {
      let t0 = 0, raf = 0, times = [];
      const scr = () => { const f = 'RLUDFB', o = []; while (o.length < 20) { const m = pick([...f]), l = o.at(-1)?.[0], l2 = o.at(-2)?.[0]; if (m === l || (m === l2 && 'RL UD FB'.split(' ').some(p => p.includes(m) && p.includes(l)))) continue; o.push(m + pick(['', "'", '2'])); } return o.join(' '); };
      root.innerHTML = `<p class="big scram"></p><button class="timer" id="rk"><b>0,00</b><span>Chạm để bắt đầu, chạm lại khi giải xong</span></button><p class="res" aria-live="polite"></p><p class="muted">Đọc: R phải, L trái, U trên, D dưới, F trước, B sau. Dấu ' là xoay ngược, số 2 là xoay hai lần.</p>`;
      const sh = x => x.toFixed(2).replace('.', ','), b = el(root, '#rk'), out = el(root, '#rk b'), s = el(root, '.scram'), S = state(kid);
      s.textContent = scr();
      const tick = () => { out.textContent = sh((performance.now() - t0) / 1000); raf = requestAnimationFrame(tick); };
      b.onclick = () => {
        if (!t0) { t0 = performance.now(); b.classList.add('on'); tick(); return; }
        const v = +((performance.now() - t0) / 1000).toFixed(2); cancelAnimationFrame(raf); t0 = 0; b.classList.remove('on');
        if (v < 3) { out.textContent = '0,00'; el(root, '.res').textContent = 'Nhanh quá, chắc là chạm nhầm. Lượt này không tính.'; return; }
        times.push(v); out.textContent = sh(v); s.textContent = scr();
        const best = Math.min(S.best.rubik ?? 1e9, ...times), last5 = times.slice(-5), avg = last5.reduce((a, x) => a + x, 0) / last5.length;
        el(root, '.res').textContent = `Lượt này ${sh(v)} giây. Trung bình ${last5.length} lượt gần nhất ${sh(avg)}. Kỷ lục ${sh(best)} giây.`;
        end({ best: v, low: true });
      };
      return () => cancelAnimationFrame(raf);
    },
  },
  sut: {
    n: 'Sút phạt đền', d: 'Tính nhanh để sút vào góc trống, 10 lượt sút',
    run(root, kid, end) {
      let i = 0, goal = 0, lock = false, to = 0;
      const tp = openTopics(kid, 'toan').filter(t => GEN[t]);
      const next = () => {
        if (i >= 10) { root.innerHTML = `<p class="big">Hết giờ! ${goal} trên 10 bàn thắng</p><button class="btn" id="again">Đá lại</button>`; end({ best: goal }); el(root, '#again').onclick = () => { i = goal = 0; next(); }; return; }
        const q = GEN[pick(tp)](), op = shuffle([q.a, ...q.w]), at = op.indexOf(q.a);
        root.innerHTML = `<p class="big">${fmt(q.q)}</p><div class="goal">${op.map((o, k) => `<button data-k="${k}" class="g${k}">${fmt(o)}</button>`).join('')}<div class="keeper"></div><div class="ball"></div></div><p class="res" aria-live="polite">Lượt ${i + 1} trên 10, đã ghi ${goal} bàn</p>`;
        lock = false;
        root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
          if (lock) return; lock = true; const k = +b.dataset.k, ok = k === at;
          el(root, '.ball').classList.add('to' + k); el(root, '.keeper').classList.add('to' + (ok ? (k + 1) % 4 : k));
          if (ok) goal++; i++; b.classList.add(ok ? 'yes' : 'no'); if (!ok) el(root, `[data-k="${at}"]`).classList.add('yes');
          el(root, '.res').innerHTML = (ok ? 'Vào! ' : 'Thủ môn bắt được. ') + fmt(q.ex);
          to = setTimeout(next, ok ? 1500 : 3500);
        });
      };
      next(); return () => clearTimeout(to);
    },
  },
  robot: {
    n: 'Lập trình robot', d: 'Xếp lệnh đưa robot tới cục pin, càng ít lệnh càng giỏi',
    run(root, kid, end) {
      let lv = 1, G, cmd = [], to = 0; const N = 5, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
      const solve = g => { const Q = [[g.x, g.y, g.r, 0]], seen = new Set([[g.x, g.y, g.r].join()]); while (Q.length) { const [x, y, r, n] = Q.shift(); if (x === g.tx && y === g.ty) return n; for (const [a, b, c] of [[x + DX[r], y + DY[r], r], [x, y, (r + 1) % 4], [x, y, (r + 3) % 4]]) { if (a < 0 || b < 0 || a >= N || b >= N || g.w.has(a + ',' + b)) continue; const k = [a, b, c].join(); if (!seen.has(k)) { seen.add(k); Q.push([a, b, c, n + 1]); } } } return 0; };
      const make = () => { for (;;) { const g = { x: R(0, 4), y: R(0, 4), r: R(0, 3), tx: R(0, 4), ty: R(0, 4), w: new Set() }; for (let i = 0; i < Math.min(8, 2 + lv); i++) g.w.add(R(0, 4) + ',' + R(0, 4)); g.w.delete(g.x + ',' + g.y); g.w.delete(g.tx + ',' + g.ty); const n = solve(g); if (n >= Math.min(9, 2 + lv) && n < 14) { g.best = n; return g; } } };
      const draw = (p = G, msg = '') => {
        root.innerHTML = `<p>Màn ${lv}. Đường ngắn nhất cần ${G.best} lệnh.</p><div class="board">${[...Array(25)].map((_, i) => { const x = i % 5, y = i / 5 | 0; return `<i class="${G.w.has(x + ',' + y) ? 'wall' : ''}">${x === p.x && y === p.y ? `<b style="transform:rotate(${p.r * 90}deg)">${svg('0 0 40 40', '<rect x="6" y="10" width="28" height="24" rx="6" fill="#ff6a13"/><path d="M20 1l9 10H11z" fill="#23262f"/><circle cx="14" cy="20" r="3" fill="#fff"/><circle cx="26" cy="20" r="3" fill="#fff"/>')}</b>` : x === G.tx && y === G.ty ? svg('0 0 40 40', '<rect x="11" y="8" width="18" height="28" rx="3" fill="#12a150"/><rect x="16" y="3" width="8" height="6" fill="#23262f"/><path d="M21 13l-6 10h5l-1 8 7-11h-5z" fill="#ffd21f"/>') : ''}</i>`; }).join('')}</div>
        <p class="cmds">${cmd.map(c => `<span>${{ F: 'Tiến', L: 'Trái', R: 'Phải' }[c]}</span>`).join('') || 'Chưa có lệnh nào'}</p><p class="res" aria-live="polite">${msg}</p>
        <div class="row"><button class="btn alt" data-c="F">Tiến</button><button class="btn alt" data-c="L">Quay trái</button><button class="btn alt" data-c="R">Quay phải</button><button class="btn alt" data-c="X">Xóa lệnh cuối</button><button class="btn" data-c="GO">Chạy</button></div>`;
        root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = b.dataset.c; if (c === 'GO') return go(); if (c === 'X') cmd.pop(); else if (cmd.length < 20) cmd.push(c); draw(); });
      };
      const go = () => {
        const p = { ...G }; let i = 0;
        const step = () => {
          if (p.x === G.tx && p.y === G.ty) { const perfect = cmd.length <= G.best; end({ best: lv }); lv++; const m = perfect ? 'Đường ngắn nhất! ' : `Tới rồi, dùng ${cmd.length} lệnh. `; cmd = []; G = make(); return draw(G, m + `Đây là màn ${lv}.`); }
          if (i >= cmd.length) return draw(G, 'Robot chưa tới cục pin. Thêm hoặc sửa lệnh rồi chạy lại.');
          const c = cmd[i++]; if (c === 'L') p.r = (p.r + 3) % 4; else if (c === 'R') p.r = (p.r + 1) % 4; else { const x = p.x + DX[p.r], y = p.y + DY[p.r]; if (x < 0 || y < 0 || x >= N || y >= N || G.w.has(x + ',' + y)) return draw(G, `Lệnh thứ ${i} làm robot đụng tường.`); p.x = x; p.y = y; }
          draw(p); root.querySelectorAll('button').forEach(b => b.disabled = true); to = setTimeout(step, 320);
        }; step();
      };
      G = make(); draw(); return () => clearTimeout(to);
    },
  },
  the: {
    n: 'Lật thẻ squishy', d: 'Ghép từ tiếng Anh với nghĩa, luyện trí nhớ',
    run(root, kid, end) {
      let open = [], hit = 0, turn = 0, to = 0;
      const start = () => {
        const V = shuffle(UNITS[kid].filter(u => isOpen(kid, u.id)).flatMap(u => u.v)).slice(0, 6), C = shuffle(V.flatMap(([a, b], i) => [[a, i], [b, i]]));
        open = []; hit = turn = 0;
        root.innerHTML = `<div class="cards">${C.map(([t, i], k) => `<button data-i="${i}" aria-label="Thẻ ${k + 1}"><span>${squishy(k)}</span><b hidden>${h(t)}</b></button>`).join('')}</div><p class="res" aria-live="polite">Tìm 6 cặp từ và nghĩa</p>`;
        root.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
          if (open.length === 2 || open.includes(b) || b.classList.contains('yes')) return;
          b.firstChild.hidden = true; b.lastChild.hidden = false; b.classList.add('up'); open.push(b); if (open.length < 2) return;
          turn++; const [x, y] = open;
          if (x.dataset.i === y.dataset.i) { x.classList.add('yes'); y.classList.add('yes'); open = []; hit++; if (hit === 6) { end({ best: turn, low: true }); el(root, '.res').innerHTML = `Xong trong ${turn} lượt lật! <button class="btn" id="again">Ván mới</button>`; el(root, '#again').onclick = start; } else el(root, '.res').textContent = `${hit} trên 6 cặp`; }
          else to = setTimeout(() => { for (const c of open) { c.firstChild.hidden = false; c.lastChild.hidden = true; c.classList.remove('up'); } open = []; }, 1100);
        });
      }; start(); return () => clearTimeout(to);
    },
  },
  tho: {
    n: 'Bóp squishy thở chậm', d: 'Hai phút thả lỏng khi mệt hoặc bực, lúc nào cũng mở', free: true,
    run(root) {
      let t = 0, i = R(0, 11); root.innerHTML = `<button class="puff" aria-label="Bóp squishy"></button><p class="big" aria-live="polite"></p><p class="muted">Chạm để bóp. Hít vào khi squishy phồng lên, thở ra khi xẹp xuống.</p>`;
      const b = el(root, '.puff'), m = el(root, '.big'); b.innerHTML = squishy(i);
      b.onclick = () => { b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 220); };
      const step = () => { const s = t % 12; if (s === 0) { b.classList.add('in'); m.textContent = 'Hít vào...'; } if (s === 4) m.textContent = 'Giữ nhẹ...'; if (s === 6) { b.classList.remove('in'); m.textContent = 'Thở ra thật chậm...'; } if (t === 120) { m.textContent = 'Xong hai phút. Con thấy nhẹ hơn chưa?'; clearInterval(iv); } t++; };
      const iv = setInterval(step, 1000); step(); return () => clearInterval(iv);
    },
  },
};
