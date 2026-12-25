// Đi lại trong trang: nhớ chỗ đang xem, nút lên đầu trang, nút lùi của điện thoại Android và vuốt lùi trên iPhone.
const CHOXEM = {};
const khoaXem = () => [kid || adult, view, tab, sub, DAU, DU || '', C ? 'c' : '', view === 'game' ? arg : '', JSON.stringify(LMUC)].join('|');
const veChoCu = () => { const y = CHOXEM[khoaXem()] || 0; scrollTo(0, y); };
const nutLen = document.createElement('button');
nutLen.id = 'len'; nutLen.type = 'button'; nutLen.hidden = true; nutLen.setAttribute('aria-label', 'Lên đầu trang');
nutLen.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16V4M4 10l6-6 6 6"/></svg>';
document.body.append(nutLen); nutLen.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }));
addEventListener('scroll', () => { CHOXEM[khoaXem()] = scrollY; nutLen.hidden = scrollY < innerHeight * 1.1 || !!document.querySelector('.soan,.play,.quiz,.ban'); }, { passive: true });

// Trang gốc thì nút lùi thoát ra như thường. Trang trong thì lùi về một bước, không văng khỏi app.
const oGoc = () => !kid && !adult || ['who', 'join', 'lock'].includes(view) || (adult && !parentOk) || (kid ? view === 'home' : view === 'parent' && tab === 'now' && !DU && !C && !F5);
let giuLui = !!history.state?.trong;
const canhLui = () => { if (!oGoc() && !giuLui) { history.pushState({ trong: 1 }, ''); giuLui = true; } };
function luiLai() {
  const b = $app.querySelector('.play header .x, .quiz header .x, .tran .x[data-a=dve], .x[data-a=cquit], .x[data-a=fquit], .lesson .x:not(.ra)');
  if (b) return b.click(); if (kid) return go('home'); tab = 'now'; go('parent');
}
addEventListener('popstate', () => { giuLui = false; if (!oGoc()) luiLai(); canhLui(); });
new MutationObserver(canhLui).observe($app, { childList: true });
