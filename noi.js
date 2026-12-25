// ----- Nối thẳng hai máy khi đang thách đấu -----
// Google Sheet mất vài giây mỗi lượt, nên lúc hai người cùng mở một ván thì hai máy bắt tay qua Sheet một lần rồi gửi nước đi thẳng cho nhau.
// Mọi việc vẫn được ghi vào Sheet như cũ. Nối không được thì ván vẫn chạy, chỉ chậm hơn.
const MAYNOI = {}, NOIDA = new Set();
const NOILOAI = ['duel', 'dmove', 'dans', 'dquit', 'dend', 'chat', 'cre', 'cdel', 'vote'];
const noiMo = w => MAYNOI[w]?.ch?.readyState === 'open';
const noiCho = e => e?.kid === '*' && NOILOAI.includes(e.t) && !e.d.ph && !e.d.photo && !e.d.v;
let noiVan = '', noiTu = 0, noiThu = {};

function boNoi(w, dem) { const c = MAYNOI[w]; if (!c) return; delete MAYNOI[w]; if (dem) noiThu[w] = (noiThu[w] || 0) + 1; try { c.pc.close(); } catch { /* đã đóng */ } if (c.mo && DU && inNha() && !U) lamMoi(); }
function taoNoi(w, vai) {
  const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] }), c = MAYNOI[w] = { pc, w, vai, luc: Date.now(), ch: null };
  pc.onconnectionstatechange = () => {
    if (MAYNOI[w] !== c) return;
    if (['failed', 'closed'].includes(pc.connectionState)) boNoi(w, !c.mo);
    else if (pc.connectionState === 'disconnected') setTimeout(() => MAYNOI[w] === c && pc.connectionState === 'disconnected' && boNoi(w), 4000);
  };
  return c;
}
function noiKenh(c, ch) {
  c.ch = ch;
  ch.onopen = () => { if (MAYNOI[c.w] !== c) return; c.mo = true; noiThu[c.w] = 0; const cho = new Set(OUT); EV.filter(e => cho.has(e.id) && noiCho(e)).forEach(e => ch.send(JSON.stringify(e))); if (DU && inNha() && !U) lamMoi(); };
  ch.onclose = () => { if (MAYNOI[c.w] === c) boNoi(c.w); };
  ch.onmessage = m => { if (MAYNOI[c.w] === c) noiNhan(c.w, m.data); };
}
// Nhận một việc từ máy kia. Lát nữa Sheet gửi lại đúng việc này thì đã có mã nên không bị tính hai lần.
function noiNhan(w, s) {
  if (XEM) return; let e; try { e = JSON.parse(s); } catch { return; }
  if (!noiCho(e) || !/^[a-z0-9]{8,30}$/.test(e.id) || !Number.isFinite(e.ts) || e.ts > Date.now() + 864e5 || e.d.w !== w || EV.some(x => x.id === e.id)) return;
  EV.push(e); CACHE = {}; LS.set('ev', EV); dispatchEvent(new CustomEvent('kkpp-data', { detail: [e] }));
}
addEventListener('kkpp-emit', ({ detail: e }) => { if (!XEM && noiCho(e)) for (const w in MAYNOI) if (noiMo(w)) try { MAYNOI[w].ch.send(JSON.stringify(e)); } catch { boNoi(w); } });

const noiDiaChi = pc => new Promise(ok => { if (pc.iceGatheringState === 'complete') return ok(); const t = setTimeout(ok, 2000); pc.onicegatheringstatechange = () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }; });
const noiGui = (w, d) => { const e = emit('*', 'rtc', { w: me(), to: w, dev: may(), ...d }); sync(); return e; };
async function noiMoi(w) {
  const c = taoNoi(w, 'moi');
  try { noiKenh(c, c.pc.createDataChannel('van')); await c.pc.setLocalDescription(await c.pc.createOffer()); await noiDiaChi(c.pc); if (MAYNOI[w] === c) c.e = noiGui(w, { k: 'moi', s: c.pc.localDescription.sdp }); }
  catch { if (MAYNOI[w] === c) boNoi(w, true); }
}
async function noiDap(w, T) {
  boNoi(w); const c = taoNoi(w, 'dap'); c.dev = T.d.dev;
  try { c.pc.ondatachannel = e => noiKenh(c, e.channel); await c.pc.setRemoteDescription({ type: 'offer', sdp: T.d.s }); await c.pc.setLocalDescription(await c.pc.createAnswer()); await noiDiaChi(c.pc); if (MAYNOI[w] === c) { c.luc = Date.now(); noiGui(w, { k: 'dap', re: T.id, s: c.pc.localDescription.sdp }); } }
  catch { if (MAYNOI[w] === c) boNoi(w, true); }
}
function xetNoi() {
  const x = DU && trans()[DU], w0 = me();
  if (XEM || !w0 || !window.RTCPeerConnection) { Object.keys(MAYNOI).forEach(w => boNoi(w)); return; }
  if (noiVan !== (DU || '') + w0) { if (!noiVan.endsWith(w0)) Object.keys(MAYNOI).forEach(w => boNoi(w)); noiVan = (DU || '') + w0; noiTu = Date.now(); noiThu = {}; }
  if (!x || x.g === 'tri' || !inNha() || document.visibilityState !== 'visible') return;
  const R1 = EV.filter(e => e.t === 'rtc' && Date.now() - e.ts < 3e5 && e.d.s);
  for (const w of nguoiCua(x)) {
    if (w === w0) continue; let c = MAYNOI[w];
    if (c?.vai === 'moi' && c.e && !c.tl) { const a = R1.find(e => e.d.k === 'dap' && e.d.re === c.e.id && e.d.w === w); if (a) { c.tl = Date.now(); c.dev = a.d.dev; c.pc.setRemoteDescription({ type: 'answer', sdp: a.d.s }).catch(() => MAYNOI[w] === c && boNoi(w, true)); } }
    const lau = c && !c.mo && (c.vai === 'dap' ? c.luc : c.tl); if (lau && Date.now() - lau > 15000) { boNoi(w, true); c = null; }
    const da = new Set(R1.filter(e => e.d.k === 'dap').map(e => e.d.re));
    const T = R1.filter(e => e.d.k === 'moi' && e.d.w === w && e.d.to === w0 && !da.has(e.id) && !NOIDA.has(e.id)).sort((a, b) => b.ts - a.ts)[0];
    if (T) {
      NOIDA.add(T.id);
      // Hai máy cùng ngỏ lời một lúc thì chọn theo tên cho cả hai khỏi chờ nhau. Đang nối với máy khác của người này thì giữ nguyên.
      if (noiMo(w) && c.dev !== T.d.dev) continue;
      if (c?.vai === 'moi' && c.e && !c.tl && (Math.abs(T.ts - c.e.ts) < 15000 ? w0 < w : c.e.ts > T.ts)) continue;
      noiDap(w, T);
    } else if (!c && !x.done && (noiThu[w] || 0) < 4 && LS.get('last', 0) >= noiTu) noiMoi(w);
  }
}
setInterval(xetNoi, 500);
addEventListener('kkpp-data', e => { if (e.detail?.some(x => x.t === 'rtc')) xetNoi(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { noiTu = Date.now(); noiThu = {}; } });

// Dòng nhỏ dưới bàn cờ, để biết người kia có đang ngồi chơi không
const noiDong = x => { const L = nguoiCua(x).filter(w => w !== me() && noiMo(w)); return x.done || !L.length ? '' : `<p class="noithang" role="status">${L.map(w => h(nameOf(w))).join(', ')} đang ở trong ván, đi là thấy liền.</p>`; };
