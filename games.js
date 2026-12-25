// Trò chơi giải lao. run(root, kid, end) vẽ vào root và trả về hàm dọn dẹp; end({best, low}) khi có kỷ lục.
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => h(s).replace(/\{(\w+)\/(\w+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>').replace(/\^(-?\w+)/g, '<sup>$1</sup>');
const el = (root, q) => root.querySelector(q);
const GAMES = {
  the: {
    n: 'Lật thẻ squishy', d: 'Lật tìm hai thẻ là một cặp, một bên tiếng Anh một bên tiếng Việt',
    run(root, kid, end) {
      let open = [], hit = 0, turn = 0, to = 0;
      const start = () => {
        const V = shuffle(UNITS[lop(kid)].filter(u => isOpen(lop(kid), u.id)).flatMap(u => u.v)).slice(0, 6), C = shuffle(V.flatMap(([a, b], i) => [[a, i], [b, i]]));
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
    n: 'Bóp squishy thở chậm', d: 'Hai phút thả lỏng khi mệt hoặc bực', free: true,
    run(root) {
      let t = 0, i = R(0, 11); root.innerHTML = `<button class="puff" aria-label="Bóp squishy"></button><p class="big" aria-live="polite"></p><p class="muted">Chạm để bóp. Hít vào khi squishy phồng lên, thở ra khi xẹp xuống.</p>`;
      const b = el(root, '.puff'), m = el(root, '.big'); b.innerHTML = squishy(i);
      b.onclick = () => { b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 220); };
      const step = () => { const s = t % 12; if (s === 0) { b.classList.add('in'); m.textContent = 'Hít vào...'; } if (s === 4) m.textContent = 'Giữ nhẹ...'; if (s === 6) { b.classList.remove('in'); m.textContent = 'Thở ra thật chậm...'; } if (t === 120) { m.textContent = 'Xong hai phút. Thấy nhẹ hơn chưa?'; clearInterval(iv); } t++; };
      const iv = setInterval(step, 1000); step(); return () => clearInterval(iv);
    },
  },
};
