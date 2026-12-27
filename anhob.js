// Tiếng Anh cho ông bà: mỗi ngày ba câu ngắn xài được liền, nghe, đọc theo, rồi đoán nghĩa. Không chấm điểm, không tính giờ.
// Mỗi câu đã học là một sự kiện `oanh`: {i: mã câu, ok, date}. Mã câu là chủ đề và số thứ tự, nên chỉ thêm câu vào cuối chủ đề, không chèn, không đổi chỗ.
// Dạng: câu tiếng Anh ~ cách đọc gần giống ~ nghĩa
const OB_ANH = {
chao: ['Chào hỏi', '', `Hello! ~ Hê-lô ~ Xin chào!
How are you? ~ Hao a diu ~ Bạn khỏe không?
I'm fine, thank you. ~ Am phai, thanh-kiu ~ Tôi khỏe, cảm ơn.
Nice to meet you. ~ Nai-xờ tu mít diu ~ Rất vui được gặp bạn.
My name is Nam. ~ Mai nêm i-dờ Nam ~ Tôi tên là Nam (thay bằng tên mình).
Goodbye! See you again. ~ Gút-bai! Xi diu ờ-ghen ~ Tạm biệt! Hẹn gặp lại.`],
cam: ['Cảm ơn, xin lỗi', '', `Thank you very much. ~ Thanh-kiu ve-ri mắt-chờ ~ Cảm ơn nhiều lắm.
You're welcome. ~ Do queo-cầm ~ Không có chi.
I'm sorry. ~ Am xo-ri ~ Tôi xin lỗi.
No problem. ~ Nô prop-blầm ~ Không sao đâu.
Excuse me. ~ Ịch-kiu-dờ mi ~ Xin lỗi cho tôi hỏi.
Please speak slowly. ~ Pli-dờ xpích xlô-li ~ Làm ơn nói chậm thôi.`],
caphe: ['Uống cà phê', 'o', `Coffee, please. ~ Cóp-phi, pli-dờ ~ Cho tôi cà phê.
With milk, please. ~ Quít miu-kờ, pli-dờ ~ Cho thêm sữa.
No sugar, please. ~ Nô su-gờ, pli-dờ ~ Đừng bỏ đường.
With ice, please. ~ Quít ai-xờ, pli-dờ ~ Cho thêm đá.
Please sit down. ~ Pli-dờ xít đao ~ Mời ngồi.
It's on me. ~ Ít on mi ~ Bữa này tôi trả tiền.
This is my wife. ~ Đít-xì mai quai-phờ ~ Đây là vợ tôi.`],
cho: ['Đi chợ', 'n', `How much is it? ~ Hao mắt-chờ i-dít ~ Cái này bao nhiêu?
One kilo, please. ~ Quăn ki-lô, pli-dờ ~ Cho tôi một ký.
It's very fresh. ~ Ít ve-ri phrét-sờ ~ Còn tươi lắm.
Too expensive! ~ Tu ích-xpen-xịp ~ Mắc quá!
Any discount? ~ E-ni đít-cao ~ Có bớt không?
I'll take it. ~ Ao tây-kít ~ Tôi lấy cái này.`],
nha: ['Khoe con cháu', '', `This is my family. ~ Đít-xì mai pham-li ~ Đây là gia đình tôi.
I love my grandchildren. ~ Ai lớp mai gren-chiu-đrần ~ Tôi thương mấy đứa cháu.
This is my grandson. ~ Đít-xì mai gren-xăn ~ Đây là cháu trai tôi.
This is my granddaughter. ~ Đít-xì mai gren-đo-tờ ~ Đây là cháu gái tôi.
He is a good boy. ~ Hi i-dờ gút boi ~ Thằng bé ngoan lắm.
She is a good girl. ~ Si i-dờ gút gơ-lờ ~ Con bé ngoan lắm.`],
cay: ['Cây cảnh trong vườn', 'o', `This is my garden. ~ Đít-xì mai ga-đừn ~ Đây là vườn của tôi.
I like flowers. ~ Ai lai-kờ phlao-ờ ~ Tôi thích hoa.
I water the plants. ~ Ai quo-tờ đờ plen ~ Tôi tưới cây.
This tree is old. ~ Đít tri i-dờ âu ~ Cây này lâu năm rồi.
It blooms at Tet. ~ Ít blum ét Tết ~ Nó nở vào dịp Tết.
Very beautiful! ~ Ve-ri biu-ti-phồ ~ Đẹp quá!`],
bep: ['Trong bếp', 'n', `Dinner is ready. ~ Đin-nờ i-dờ re-đi ~ Cơm tối xong rồi.
Let's eat! ~ Lét ít ~ Ăn cơm thôi!
It's hot. Be careful. ~ Ít hót. Bi ke-phồ ~ Nóng đó. Coi chừng.
More rice? ~ Mo rai-xờ ~ Thêm cơm không?
This is fish soup. ~ Đít-xì phít-sờ xúp ~ Đây là canh cá.
It's delicious! ~ Ít đì-lít-sợt ~ Ngon quá!
This is my husband. ~ Đít-xì mai hắt-bần ~ Đây là chồng tôi.`],
khoe: ['Khi không khỏe', '', `I feel tired. ~ Ai phiu tai-ợt ~ Tôi thấy mệt.
I have a headache. ~ Ai háp ờ hét-đây ~ Tôi nhức đầu.
My knee hurts. ~ Mai ni hớt ~ Đầu gối tôi đau.
I need a doctor. ~ Ai nít ờ đóc-tờ ~ Tôi cần bác sĩ.
Please help me. ~ Pli-dờ heo mi ~ Làm ơn giúp tôi.
Call my son, please. ~ Co mai xăn, pli-dờ ~ Làm ơn gọi con trai tôi.`],
bang: ['Chữ hay gặp trên bảng', '', `Exit ~ Éc-xịt ~ Lối ra
Entrance ~ En-trừn ~ Lối vào
Toilet ~ Toi-lịt ~ Nhà vệ sinh
Push ~ Pút-sờ ~ Đẩy cửa vào
Pull ~ Pu ~ Kéo cửa ra
No smoking ~ Nô xmâu-kinh ~ Cấm hút thuốc`],
sanbay: ['Ở sân bay', '', `Where is the gate? ~ Que-ri-dờ đờ ghết ~ Cửa lên máy bay ở đâu?
Here is my passport. ~ Hia-ri mai pát-xpọt ~ Hộ chiếu của tôi đây.
This is my bag. ~ Đít-xì mai béc ~ Đây là túi của tôi.
Window seat, please. ~ Quin-đâu xít, pli-dờ ~ Cho tôi ghế cạnh cửa sổ.
Water, please. ~ Quo-tờ, pli-dờ ~ Cho tôi xin nước.
I am lost. ~ Ai em lót ~ Tôi bị lạc.`],
khach: ['Gặp khách nước ngoài', '', `Welcome to Viet Nam! ~ Queo-cầm tu Việt Nam ~ Chào mừng tới Việt Nam!
Where are you from? ~ Que a diu phrom ~ Bạn từ đâu tới?
Do you like Viet Nam? ~ Đu diu lai-kờ Việt Nam ~ Bạn thích Việt Nam không?
Go straight. ~ Gô xtrây ~ Đi thẳng.
Turn left. ~ Tơn lép-phờ ~ Quẹo trái.
Turn right. ~ Tơn rai ~ Quẹo phải.`],
may: ['Chữ trên điện thoại, máy móc', '', `On ~ On ~ Mở, đang bật
Off ~ Óp-phờ ~ Tắt
Yes ~ Dét ~ Đồng ý, có
No ~ Nô ~ Không
Cancel ~ Ken-xồ ~ Hủy, thôi không làm
Message ~ Mét-xịt ~ Tin nhắn`],
kskhach: ['Ở khách sạn', '', `I have a booking. ~ Ai háp ờ búc-kinh ~ Tôi có đặt phòng rồi.
My room key, please. ~ Mai rum ki, pli-dờ ~ Cho tôi chìa khóa phòng.
What time is breakfast? ~ Quót tham i-dờ brét-phợt ~ Mấy giờ ăn sáng?
The room is cold. ~ Đờ rum i-dờ câu ~ Phòng lạnh quá.
One more blanket, please. ~ Quăn mo bleng-kịt, pli-dờ ~ Cho tôi thêm một cái mền.
Call a taxi, please. ~ Co ờ téc-xi, pli-dờ ~ Gọi giùm tôi xe taxi.`],
troi: ['Nói chuyện trời nắng mưa', '', `It's hot today. ~ Ít hót tu-đây ~ Hôm nay trời nóng.
It's raining. ~ Ít rên-ninh ~ Trời đang mưa.
Take an umbrella. ~ Tây-cờn ăm-bre-lờ ~ Mang theo cây dù.
Good morning. ~ Gút mo-ninh ~ Chào buổi sáng.
Good night. Sleep well. ~ Gút nai. Xlíp queo ~ Chúc ngủ ngon.
Happy New Year! ~ Hép-pi niu dia ~ Chúc mừng năm mới!`],
};
const OB_CAU = Object.entries(OB_ANH).flatMap(([c, [, ai, t]]) => t.split('\n').map((l, i) => { const [e, d, n] = l.split(' ~ '); return { i: c + i, c, ai, e, d, n }; }));
const obCau = w => OB_CAU.filter(x => !x.ai || x.ai === w);
const OB_HEN = [1, 3, 7, 15, 30, 60];

// Gộp lại: câu nào đã học, ngày nào nên gặp lại. Trong một ngày bấm nhiều lần cũng chỉ tính một bậc.
function obHoc(w) {
  const S = { cau: {}, ngay: new Set() };
  for (const e of sortEV()) {
    if (e.kid !== w || e.t !== 'oanh') continue; const { i, ok, date } = e.d, x = S.cau[i] ??= { b: 0, hen: date }; S.ngay.add(date);
    if (!ok) { x.b = 0; x.hen = addDays(date, 1); } else if (date >= x.hen) { x.hen = addDays(date, OB_HEN[Math.min(x.b, OB_HEN.length - 1)]); x.b++; }
  }
  return S;
}

let OBH = null, OBDO = '';
const obDo = (c, w) => ({ t: 'do', c, o: shuffle([c, ...shuffle([...new Map(obCau(w).filter(y => y.n !== c.n).map(y => [y.n, y])).values()]).slice(0, 1)]) });
// Một buổi: ba câu mới, xen vài câu cũ tới ngày gặp lại, rồi đoán nghĩa. Hết câu mới thì ôn câu lâu chưa gặp.
function obBuoi(w) {
  const S = obHoc(w), t = ymd(), D = obCau(w), moi = D.filter(x => !S.cau[x.i]).slice(0, 3), cu = D.filter(x => S.cau[x.i]).sort((a, b) => S.cau[a.i].hen < S.cau[b.i].hen ? -1 : 1);
  const on = moi.length ? cu.filter(x => S.cau[x.i].hen <= t).slice(0, 3) : cu.slice(0, 5);
  return [...moi.map(c => ({ t: 'hoc', c })), ...shuffle([...moi, ...on]).map(c => obDo(c, w))];
}
const obLoa = c => voiceOK ? `<div class="row"><button class="btn alt" data-ob="anhnghe" data-id="${c.i}">Nghe</button><button class="btn alt" data-ob="anhcham" data-id="${c.i}">Nghe chậm</button></div>` : '';
// Máy Android có khi chưa tải giọng tiếng Anh. Danh sách giọng còn trống thì chưa biết, không báo.
const obThieu = () => { try { const L = speechSynthesis.getVoices(); return L.length > 0 && !L.some(v => /^en/i.test(v.lang)); } catch { return false; } };
const obNoi = (c, r = 0.75) => { if (voiceOK) noiAnh(c.e, null, r, 'en-US'); };
const obVao = () => { const q = OBH?.L[OBH.i]; if (q) obNoi(q.c); };

function obAnhHtml(w) {
  if (OBH && OBH.w !== w) OBH = null;
  if (OBH && OBH.i < OBH.L.length) {
    const q = OBH.L[OBH.i], c = q.c, dem = `<p class="muted">Câu ${OBH.i + 1} trong ${OBH.L.length}</p>`, nghi = '<p><button class="x" data-ob="anhnghi">Nghỉ, bữa khác học tiếp</button></p>';
    if (q.t === 'hoc') return `${dem}<section class="obcau"><h1 lang="en">${h(c.e)}</h1><p class="doc">Đọc gần giống: <b>${h(c.d)}</b></p><p class="ngh">${h(c.n)}</p></section>${obLoa(c)}<button class="btn to" data-ob="anhtiep">Đọc theo rồi, tiếp</button>${nghi}`;
    const A = OBH.ans;
    return `${dem}<section class="obcau"><h1 lang="en">${h(c.e)}</h1>${A ? `<p class="doc">Đọc gần giống: <b>${h(c.d)}</b></p>` : ''}</section>${obLoa(c)}<h2>Câu này nghĩa là gì?</h2><div class="ops">${q.o.map(x => `<button data-ob="anhchon" data-id="${x.i}" ${A ? 'disabled' : ''} class="${A && x === c ? 'yes' : ''}">${h(x.n)}</button>`).join('')}</div>${A ? `<div role="status"><p class="ngh">${A.ok ? 'Đúng rồi!' : `Câu này là "${h(c.n.replace(/\.$/, ''))}". Bữa khác mình gặp lại.`}</p><button class="btn to" data-ob="anhtiep">Tiếp</button></div>` : ''}${nghi}`;
  }
  const S = obHoc(w), D = obCau(w), t = ymd(), nay = S.ngay.has(t), da = D.filter(x => S.cau[x.i]), dq = da.length ? da[soNgay() % da.length] : null;
  return `${OBH ? '<section class="note"><b>Xong bữa nay rồi.</b><p>Giỏi quá. Nghỉ uống miếng nước đi.</p></section>' : ''}<h1 class="dau">Mỗi ngày ba câu</h1><p>${da.length ? `Đã học ${da.length} câu trong ${S.ngay.size} ngày.` : 'Nghe máy đọc, đọc theo, rồi đoán nghĩa. Chừng năm phút, quên thì mai gặp lại.'}</p>
  <button class="btn to" data-ob="anhhoc">${nay ? 'Học thêm vài câu' : 'Học bữa nay'}</button>
  ${obThieu() ? '<section class="note"><b>Máy này chưa có giọng đọc tiếng Anh</b><p>Nhờ con cháu mở Cài đặt của điện thoại, tìm "chuyển văn bản thành giọng nói", rồi tải thêm tiếng Anh.</p></section>' : ''}
  ${dq ? `<section class="obdo"><h2>Đố các cháu một câu</h2><p lang="en" class="en">${h(dq.e)}</p>${OBDO === w + t ? '<p>Đã gửi vô chỗ trò chuyện, chờ coi đứa nào trả lời trước.</p>' : `<button class="btn alt" data-ob="anhdo" data-id="${dq.i}">Gửi cho cả nhà</button>`}</section>` : ''}
  <h2>Kiếm câu cần nói</h2>${Object.entries(OB_ANH).filter(([, x]) => !x[1] || x[1] === w).map(([k, x]) => `<details><summary>${x[0]}</summary><ul class="obds">${D.filter(y => y.c === k).map(y => `<li><p><b lang="en">${h(y.e)}</b><span>${h(y.d)}</span><span>${h(y.n)}</span></p>${voiceOK ? `<button class="btn alt" data-ob="anhnghe" data-id="${y.i}" aria-label="Nghe câu ${h(y.e)}">Nghe</button>` : ''}</li>`).join('')}</ul></details>`).join('')}
  <p class="muted">Chữ "đọc gần giống" chỉ để dễ nhớ. Nghe máy đọc mới đúng giọng.</p>`;
}
// Thẻ nhỏ ở trang Hôm nay, học rồi thì thôi không nhắc nữa
const obAnhThe = w => { if (obHoc(w).ngay.has(ymd())) return ''; const c = obBuoi(w)[0]?.c; return c ? `<section class="note"><small>Tiếng Anh, chừng năm phút</small><h3 lang="en">${h(c.e)}</h3><p>${h(c.n)}</p><button class="btn" data-ob="anhmo">Học ba câu</button></section>` : ''; };
const obAnhTuan = w => { const S = obHoc(w), t = ymd(), n = [...S.ngay].filter(d => d > addDays(t, -7)).length; return S.ngay.size ? `<h2>Học tiếng Anh</h2><p>7 ngày qua học ${n} ngày, đã gặp ${Object.keys(S.cau).length} câu. Gặp ${h(nameOf(w))} thì chào một câu tiếng Anh cho vui.</p>` : ''; };

function obAnhBam(d, w) {
  const a = d.ob; if (!a?.startsWith('anh') || !laLao(w)) return false; const c = OB_CAU.find(x => x.i === d.id), dau = () => { render(); scrollTo(0, 0); };
  if (a === 'anhnghe') { obNoi(c); return true; }
  if (a === 'anhcham') { obNoi(c, 0.45); return true; }
  if (a === 'anhmo') { tab = 'nghe'; LMUC.nghe = 'anh'; }
  if (a === 'anhmo' || a === 'anhhoc') { OBH = { w, L: obBuoi(w), i: 0, ans: null }; dau(); obVao(); return true; }
  if (a === 'anhnghi') { hush(); OBH = null; dau(); return true; }
  if (a === 'anhdo') { gui({ x: `Đố các cháu câu này nghĩa là gì: "${c.e}"` }); OBDO = w + ymd(); toast('Đã gửi cho cả nhà'); veLai(); return true; }
  const q = OBH?.L[OBH.i]; if (!q) return true;
  if (a === 'anhchon' && !OBH.ans) { const ok = d.id === q.c.i; OBH.ans = { ok }; emit(w, 'oanh', { i: q.c.i, ok: ok ? 1 : 0 }); veLai(); document.querySelector('.par [role=status]')?.scrollIntoView({ block: 'center' }); return true; }
  if (a === 'anhtiep') { hush(); OBH.i++; OBH.ans = null; dau(); obVao(); }
  return true;
}
