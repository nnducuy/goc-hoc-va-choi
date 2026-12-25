// Hồ sơ lớn lên: gom điều con thích và làm tốt theo thời gian, gợi ý cho ba mẹ, mở ra các hướng ngành nghề.
// Chia theo 6 nhóm sở thích nghề nghiệp của Holland (RIASEC). Chỉ là gợi ý để con thử thêm, không phải kết luận.
const NHOM = {
  R: { n: 'Khéo tay, máy móc, vận động', mon: ['cn', 'tin'], nganh: 'Cơ khí, tự động hóa, ô tô, xây dựng, nông nghiệp công nghệ, thể thao', chon: 'Vật lí, Công nghệ, Tin học',
    lam: ['Mua một bộ lắp ráp vừa sức rồi để con tự đọc hướng dẫn, ba mẹ chỉ ngồi cạnh.', 'Khi sửa đồ trong nhà, đưa con cầm tua vít và để con tháo thử món đã hư.', 'Cho con chọn một môn vận động và giữ đều mỗi tuần một buổi.', 'Dẫn con ghé một xưởng, một gara hoặc phòng thực hành ngày mở cửa.'] },
  I: { n: 'Tìm tòi, giải đố', mon: ['toan', 'khtn'], nganh: 'Công nghệ thông tin, khoa học dữ liệu, y dược, công nghệ sinh học, nghiên cứu', chon: 'Vật lí, Hóa học, Sinh học, Tin học',
    lam: ['Con hỏi "tại sao" thì hỏi lại "con đoán sao?" rồi hai bên cùng tra.', 'Làm một thí nghiệm nhỏ trong bếp mỗi tháng, để con ghi lại điều thấy được.', 'Cho con thử lập trình kéo thả Scratch, miễn phí và chạy ngay trên trình duyệt.', 'Chơi cờ hoặc giải đố chung, thua thì nhờ con chỉ lại nước đi.'] },
  A: { n: 'Sáng tạo, cái đẹp', mon: ['van'], nganh: 'Thiết kế đồ họa, kiến trúc, nội thất, thời trang, làm phim, báo chí, âm nhạc', chon: 'Ngữ văn, Mĩ thuật, Âm nhạc, Tin học',
    lam: ['Dành một góc bàn cho đồ thủ công, được bừa trong lúc làm.', 'Trưng tác phẩm của con ở chỗ dễ thấy và hỏi con nghĩ gì lúc làm.', 'Nhờ con chọn màu, bày bàn hoặc vẽ thiệp cho dịp của gia đình.', 'Xem một triển lãm, một chỗ làm gốm hoặc một buổi nhạc cùng con.'] },
  S: { n: 'Hiểu người, giúp người', mon: ['gdcd', 'van'], nganh: 'Sư phạm, tâm lý, điều dưỡng, công tác xã hội, du lịch, nhân sự', chon: 'Ngữ văn, Lịch sử, Giáo dục kinh tế và pháp luật',
    lam: ['Giao con một vai chăm sóc thật: dạy em chơi trò mới, tiếp khách, chăm cây.', 'Hỏi ý kiến con khi nhà có chuyện nhỏ cần quyết.', 'Cùng con tham gia một buổi góp sách, tặng đồ hoặc dọn rác.', 'Nghe con kể chuyện bạn bè, khoan khuyên. Hỏi "bạn đó chắc thấy sao?".'] },
  E: { n: 'Rủ rê, dẫn dắt, buôn bán', mon: ['van', 'toan'], nganh: 'Quản trị kinh doanh, marketing, truyền thông, tổ chức sự kiện, luật', chon: 'Giáo dục kinh tế và pháp luật, Địa lí, Tin học',
    lam: ['Để con lên kế hoạch cho một buổi đi chơi, có số tiền và giờ giấc rõ ràng.', 'Cho con bán thử vài món tự làm, tự tính tiền vốn và tiền lời.', 'Để con giới thiệu một món ngon hoặc một chỗ hay với khách tới nhà.', 'Cho con thuyết phục cả nhà chọn phim, con phải nêu ba lý do.'] },
  C: { n: 'Ngăn nắp, con số, chi tiết', mon: ['toan', 'tin'], nganh: 'Kế toán, tài chính, kiểm toán, logistics, thư viện, quản trị dữ liệu', chon: 'Giáo dục kinh tế và pháp luật, Tin học, Địa lí',
    lam: ['Giao con giữ sổ tiền tiết kiệm hoặc danh sách đi chợ của nhà.', 'Để con tự sắp tủ, tự đặt nhãn theo cách của con.', 'Chỉ con làm một bảng tính nhỏ, ví dụ tiền điện từng tháng.', 'Cho con làm người giữ lịch, nhắc cả nhà các dịp sắp tới.'] },
};
// Dấu hiệu từ trò chơi và chuyện con chọn nghe
const TRO_NHOM = { battuong: { R: 1, I: 2 }, khoi: { I: 2, R: 1 }, truot: { I: 2 }, tiem: { C: 2, E: 1 }, mau: { A: 2 }, xao: { I: 2 }, chu: { C: 1 }, the: { C: 1 }, tinh: { S: 2 }, uno: { S: 1, C: 1 }, tl: { C: 1, I: 1 } };
const LOAI_NHOM = { congnghe: { I: 1, R: 1 }, khoahoc: { I: 2 }, thiennhien: { I: 1 }, thethao: { R: 1 }, nghethuat: { A: 2 }, cuocsong: { S: 1 }, thegioi: { S: 1 }, vietnam: { S: 1 }, que: { S: 1 } };
const MON_NHOM = { toan: { I: 1, C: 1 }, khtn: { I: 2 }, van: { A: 1, S: 1 }, anh: { S: 1 }, sudia: { I: 1, S: 1 }, gdcd: { S: 1 }, tin: { I: 1, C: 1 }, cn: { R: 2 } };
// Điều con tự chọn. Số cuối là lớp nhỏ nhất thì mới hiện, để danh sách lớn lên cùng con.
const THICH = [
  ['lap', 'Lắp ráp mô hình', 'R'], ['rubik', 'Xoay rubik', 'IR'], ['bong', 'Đá banh', 'R'], ['xe', 'Xe cộ, robot', 'RI'], ['sua', 'Tháo ra xem bên trong', 'R'], ['trong', 'Trồng cây', 'R'], ['tn', 'Làm thí nghiệm', 'I'], ['do', 'Giải đố', 'I'], ['vutru', 'Vũ trụ', 'I'], ['dv', 'Thú vật', 'IS'],
  ['dat', 'Nặn đất', 'A'], ['sq', 'Làm squishy', 'AR'], ['ve', 'Vẽ', 'A'], ['hat', 'Hát, nhảy', 'A'], ['viet', 'Viết truyện', 'A'], ['nau', 'Nấu ăn, làm bánh', 'AR'], ['phim', 'Quay clip', 'AE'], ['ban', 'Nói chuyện với bạn', 'S'], ['day', 'Chỉ bài cho người khác', 'S'], ['cham', 'Chăm em nhỏ', 'S'],
  ['buon', 'Bán hàng', 'E'], ['nhom', 'Rủ bạn, chia đội', 'E'], ['kechuyen', 'Đứng lên kể chuyện', 'EA'], ['xep', 'Sắp xếp đồ đạc', 'C'], ['tien', 'Tính tiền, để dành', 'C'], ['suutam', 'Sưu tầm', 'C'],
  ['code', 'Lập trình', 'IR', 7], ['tk', 'Thiết kế trên máy', 'A', 7], ['tranhluan', 'Tranh luận', 'E', 8], ['tinhnguyen', 'Làm tình nguyện', 'S', 8], ['kd', 'Thử kinh doanh nhỏ', 'EC', 9], ['nc', 'Đọc sâu một đề tài', 'I', 9],
];
// Điều ba mẹ kể lúc dựng trang, chỉ dùng khi con chưa tự chọn
const KE = { k: ['rubik', 'lap', 'xe', 'bong'], p: ['sq', 'dat', 'ban'] };
// Nghề để tò mò: [nhóm, tên, việc thật hằng ngày, thử liền]
const NGHE = `RI|Kỹ sư robot|Nghĩ ra cách cho máy tự làm việc nặng hoặc nguy hiểm, rồi thử đi thử lại tới khi chạy êm.|Viết ra giấy từng bước để một người bịt mắt đi từ cửa tới bàn. Thử thật coi có lạc không.
R|Thợ sửa xe|Nghe tiếng máy là đoán được bệnh, tháo đúng chỗ, lắp lại gọn gàng.|Tìm ba chỗ cần bơm hơi, tra dầu hoặc siết chặt trên chiếc xe đạp ở nhà.
RS|Huấn luyện viên thể thao|Lên bài tập, nhìn ra điểm mạnh của từng người và giữ tinh thần cả đội.|Nghĩ một bài khởi động 3 phút rồi dẫn cả nhà tập theo.
RI|Kỹ sư nông nghiệp|Đo đất, nước, thời tiết để cây khỏe mà ít tốn phân thuốc.|Trồng hai ly đậu, một ly ngoài nắng một ly trong bóng, ghi chiều cao mỗi ngày.
I|Lập trình viên|Chia một việc lớn thành nhiều bước nhỏ cho máy hiểu, phần nhiều thời gian là đi tìm lỗi.|Mở trò Robot về đích, cố giải một màn với ít lệnh nhất.
IS|Bác sĩ|Hỏi, nghe, tìm nguyên nhân, và học thêm suốt đời.|Đếm nhịp tim của mình lúc ngồi yên và sau 30 cái nhảy, coi chênh bao nhiêu.
I|Nhà sinh vật học|Quan sát loài vật ngoài thiên nhiên, ghi chép rất lâu mới ra một điều mới.|Ngồi yên 5 phút ngoài sân, đếm coi có mấy loài vật khác nhau.
IC|Người phân tích dữ liệu|Tìm ra câu chuyện nằm trong hàng ngàn con số.|Ghi giờ đi ngủ của cả nhà 5 ngày rồi vẽ thành biểu đồ.
A|Nhà thiết kế nhân vật|Vẽ, nặn, sửa hàng chục bản để ra một bạn mà ai cũng thương.|Nghĩ một bạn squishy mới: tên gì, tính sao, sợ cái gì? Vẽ thử ba kiểu mắt.
AR|Kiến trúc sư|Vẽ ra chỗ ở vừa đẹp, vừa mát, vừa vững, và nghe người ở kể họ sống ra sao.|Đo phòng mình bằng bước chân rồi vẽ lại nhìn từ trên xuống.
AE|Người làm phim|Kể chuyện bằng hình. Một phút phim có khi quay cả ngày.|Quay một chuyện 15 giây, chỉ dùng ba cảnh, không ai được nói.
AR|Thợ làm bánh|Cân đo thật chuẩn, rồi mới tới phần trang trí cho đẹp.|Phụ làm một món ngọt, tự tay đong hết các thứ.
S|Giáo viên|Tìm nhiều cách nói khác nhau cho tới khi người nghe hiểu.|Chỉ ba hoặc mẹ một trò con giỏi mà không được cầm tay làm giùm.
SI|Chuyên viên tâm lý|Lắng nghe và giúp người khác hiểu chính mình.|Hỏi một người trong nhà "hôm nay chuyện gì vui nhất?" và nghe hết, không chen vào.
SE|Hướng dẫn viên du lịch|Biến một chỗ bình thường thành chuyện đáng nhớ.|Dẫn cả nhà đi một vòng quanh xóm, kể ba điều mà ít ai để ý.
SI|Người chăm thú|Hiểu con vật cần gì dù nó không nói được.|Nhìn một con mèo hoặc con chó 3 phút, đoán coi cái đuôi đang nói gì.
E|Chủ tiệm nhỏ|Chọn món, tính vốn, nhớ mặt khách, và ngày nào cũng có chuyện phải xử lý.|Hỏi người bán một món em hay mua: vốn bao nhiêu, bán bao nhiêu, vì sao lấy giá đó?
EA|Người làm quảng cáo|Nói một điều thật ngắn mà người ta nhớ hoài.|Nghĩ một câu dưới 8 chữ để rủ cả nhà đi dạo tối nay.
ES|Người tổ chức sự kiện|Lo từ cái ghế tới giờ mở màn, và luôn có kế hoạch khi trời mưa.|Lên kế hoạch cho một buổi tối phim ở nhà: phim gì, ăn gì, mấy giờ?
CI|Kế toán|Giữ cho tiền vào tiền ra rõ ràng, nhờ vậy cả tiệm mới chạy được.|Ghi hết tiền mình có và đã xài trong một tuần.
CR|Người điều phối kho hàng|Sắp xếp để hàng ngàn món tới đúng chỗ, đúng giờ.|Sắp lại một ngăn tủ sao cho tìm món nào cũng dưới 5 giây.
CA|Thủ thư, người giữ bảo tàng|Giữ gìn, xếp loại và giúp người khác tìm ra thứ họ cần.|Chọn 5 món kỷ niệm trong nhà, viết cho mỗi món một tấm thẻ giới thiệu.`.split('\n').map((l, i) => { const [g, t, v, l2] = l.split('|'); return { i, g, t, v, thu: l2 }; });

const thichCua = k => { const L = EV.filter(e => e.kid === k && e.t === 'thich').sort((a, b) => a.ts - b.ts); return { L, nay: L[L.length - 1]?.d.v || null }; };
const ngheCua = k => { const o = {}; for (const e of [...EV].sort((a, b) => a.ts - b.ts)) if (e.kid === k && e.t === 'nghe') o[e.d.i] = e.d.m; return o; };
const ghiCua = k => EV.filter(e => e.kid === k && e.t === 'ghi').sort((a, b) => b.ts - a.ts);
// Cộng dấu hiệu trong một khoảng ngày. Lấy căn bậc hai để một trò chơi rất nhiều lần không lấn át mọi thứ khác.
function dauHieu(k, tu, den) {
  const D = Object.fromEntries(Object.keys(NHOM).map(g => [g, 0])), vi = Object.fromEntries(Object.keys(NHOM).map(g => [g, []])), S = state(k); let so1 = 0;
  const them = (w, x, chu) => { for (const g in w) { D[g] += w[g] * x; vi[g].push([w[g] * x, chu]); } }, trong = d => d >= tu && d <= den;
  const tro = {}, loai = {}, mon = {};
  for (const [d, x] of Object.entries(S.days)) { if (!trong(d)) continue; for (const g in x.choi) { tro[g] = (tro[g] || 0) + x.choi[g]; so1 += x.choi[g]; } for (const m in x.sub) mon[m] = (mon[m] || 0) + x.sub[m][1]; }
  for (const [id, d] of Object.entries(S.cards)) { const c = byId(id)?.cat; if (c && trong(d.date)) { loai[c] = (loai[c] || 0) + 1; so1++; } }
  for (const g in tro) if (TRO_NHOM[g] && GAMES[g]) them(TRO_NHOM[g], Math.sqrt(tro[g]), `chơi ${GAMES[g].n.replace(/[?!]$/, '')} ${tro[g]} lần`);
  for (const c in loai) if (LOAI_NHOM[c]) them(LOAI_NHOM[c], Math.sqrt(loai[c]), `nghe ${loai[c]} chuyện về ${CAT[c].toLowerCase()}`);
  for (const m in mon) if (MON_NHOM[m] && mon[m] >= 8) them(MON_NHOM[m], Math.sqrt(mon[m]) / 3, `tự mở bài ${SUBJ[m]}`);
  const T = thichCua(k), chon = [...T.L].reverse().find(e => e.d.date <= den)?.d.v || (den >= ymd() ? KE[k] : []), ke = !T.L.some(e => e.d.date <= den);
  for (const id of chon) { const x = THICH.find(t => t[0] === id); if (x) them(Object.fromEntries([...x[2]].map((g, i) => [g, i ? 1 : 1.5])), 1.6, ke ? `ba mẹ kể con thích ${x[1].toLowerCase()}` : `con tự chọn ${x[1].toLowerCase()}`); }
  for (const [i, m] of Object.entries(ngheCua(k))) if (m === 1 && NGHE[i] && den >= ymd()) { them(Object.fromEntries([...NGHE[i].g].map((g, j) => [g, j ? 0.6 : 1.2])), 1.5, `tò mò nghề ${NGHE[i].t.toLowerCase()}`); so1++; }
  const khen = EV.filter(e => e.kid === k && e.t === 'khen' && trong(e.d.date)).length; if (khen) them({ S: 1 }, Math.sqrt(khen), `gửi ${khen} lời khen`);
  for (const e of ghiCua(k)) if (NHOM[e.d.g] && trong(e.d.date)) { them({ [e.d.g]: 1.2 }, 1.5, `ba mẹ ghi: "${e.d.x.slice(0, 60)}"`); so1++; }
  const tong = Object.values(D).reduce((a, x) => a + x, 0) || 1, top = Object.keys(D).filter(g => D[g] > 0).sort((a, b) => D[b] - D[a]);
  for (const g in vi) vi[g] = vi[g].sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
  return { D, vi, tong, top, n: so1 + T.L.filter(e => trong(e.d.date)).length * 3 };
}
// Môn con làm chắc tay: đủ nhiều câu thì mới nói
const monManh = k => { const o = {}; for (const [t, [c, n]] of Object.entries(state(k).topics)) { const m = MOI_CHU_DE.find(x => x[0] === t)?.[1]; if (m) { const x = o[m] ??= [0, 0]; x[0] += c; x[1] += n; } } return Object.entries(o).filter(([, [c, n]]) => n >= 15 && c / n >= 0.75).sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1]).map(x => x[0]); };
const MOC = [
  [7, 'Lớp 6, 7: tuổi thử cho biết', 'Càng nhiều trải nghiệm càng tốt. Chưa cần chọn gì hết, con đổi sở thích liên tục là bình thường.'],
  [9, 'Lớp 8, 9: thử sâu hơn', 'Theo một hai thứ đủ lâu để thấy phần khó của nó. Cuối lớp 9 mới tính tới trường và nhóm môn lớp 10.'],
  [12, 'Lớp 10 tới 12: chọn môn, chọn ngành', 'Lên lớp 10 con chọn môn học riêng, nên lúc đó mới cần nối sở thích với ngành cụ thể.'],
];

// ----- Trang của con -----
let LON = { chon: null, i: null };
V.toi = () => {
  const l = lopCua(kid), T = thichCua(kid), chon = LON.chon ??= [...(T.nay || [])], X = dauHieu(kid, addDays(ymd(), -180), ymd()), N = ngheCua(kid), conLai = NGHE.filter(x => N[x.i] == null), G = conLai.filter(x => X.top.slice(0, 3).includes(x.g[0])), ds = G.length ? G : conLai;
  if (LON.i == null || N[LON.i] != null) LON.i = ds.length ? ds[Math.floor(dateOf(ymd()) / 864e5) % ds.length].i : -1;
  const x = NGHE[LON.i], luu = Object.keys(N).filter(i => N[i] === 1);
  return shell(`<button class="x" data-go="win">Bộ sưu tập</button><h1>Chuyện của con</h1><p>Dạo này con thích gì? Đổi lúc nào cũng được, năm nay khác năm ngoái là chuyện thường.</p>
  <div class="chips">${THICH.filter(t => !t[3] || t[3] <= l).map(t => `<button class="chip ${chon.includes(t[0]) ? 'on' : ''}" aria-pressed="${chon.includes(t[0])}" data-l="thich" data-v="${t[0]}">${t[1]}</button>`).join('')}</div><button class="btn" data-l="luuthich">Lưu lại</button>
  <h2>Tò mò một nghề</h2>${x ? `<article class="mis nghe"><h3>${x.t}</h3><p>${x.v}</p><p><b>Thử liền:</b> ${x.thu}</p><div class="row"><button class="btn" data-l="nghe" data-v="1">Nghe hay đó</button><button class="btn alt" data-l="nghe" data-v="0">Không phải gu con</button></div></article>` : '<p class="empty">Con đã xem hết. Nghề mới sẽ thêm dần.</p>'}
  ${luu.length ? `<h2>Mấy nghề con thấy hay</h2><div class="duo">${luu.map(i => NGHE[i]).filter(Boolean).map(n => `<article class="mis"><h3>${n.t}</h3><p>${n.thu}</p><button class="x" data-l="bonghe" data-v="${n.i}">Hết thích rồi</button></article>`).join('')}</div>` : ''}`, 'win');
};
const toiTile = () => `<section class="duo world"><button class="tile" data-go="toi"><b>Chuyện của con</b><span>Dạo này thích gì, tò mò nghề nào</span></button></section>`;

// ----- Trang của ba mẹ -----
function lonHtml() {
  const k = pk, N = h(nameOf(k)), l = lopCua(k), nay = ymd(), X = dauHieu(k, addDays(nay, -180), nay), C2 = dauHieu(k, addDays(nay, -545), addDays(nay, -181)), top = X.top.slice(0, 2), manh = monManh(k), it = X.n < 25, thang = new Date().getMonth(), T = thichCua(k), G = ghiCua(k), M = Object.values(state(k).days).filter(d => d.mood >= 3).length;
  const viec = [...top.map((g, i) => [NHOM[g].n, NHOM[g].lam[(thang + i) % 4]]), ...canDo(k).slice(0, 1).map(t => [`Đang vướng ${t.ten}`, GIUP[t.mon]]), ...(manh[0] ? [[`Chắc tay môn ${SUBJ[manh[0]]}`, 'Khen đúng việc con làm, ví dụ "con kiên nhẫn đọc hết đề", thay vì khen thông minh.']] : [])];
  // Một nhóm ít xuất hiện để rủ con thử, tránh đóng khung quá sớm
  const la = X.top.concat(Object.keys(NHOM)).filter((g, i, a) => a.indexOf(g) === i).slice(2)[thang % 4], mx = Math.max(...Object.values(X.D), 1);
  const cu = C2.n >= 25 ? C2.top[0] : null;
  return `${kidPick()}<h2 class="dau">${N} dạo này</h2>${it ? `<div class="note"><b>Mới là phỏng đoán ban đầu</b><p>Trang mới có ít dữ liệu về ${N}, phần lớn dựa trên điều ba mẹ đã kể. Dùng vài tuần rồi xem lại sẽ rõ hơn.</p></div>` : ''}
  <div class="nhom">${X.top.map(g => `<div><b>${NHOM[g].n}</b><i><u style="width:${Math.round(X.D[g] / mx * 100)}%"></u></i><p>${h(X.vi[g].join(', '))}</p></div>`).join('')}</div>
  ${manh.length ? `<p>Môn con đang làm chắc tay: ${manh.map(m => SUBJ[m]).join(', ')}.</p>` : ''}${cu ? `<p>${cu === X.top[0] ? `So với nửa năm trước, con vẫn nghiêng về "${NHOM[cu].n.toLowerCase()}". Giữ lâu là một dấu hiệu đáng để ý.` : `Nửa năm trước con nghiêng về "${NHOM[cu].n.toLowerCase()}", giờ đã khác. Cứ để con thử.`}</p>` : ''}
  <h2>Tháng này ba mẹ làm gì giúp con</h2><div class="mlist">${viec.map(([a, b]) => `<article class="mis"><h3>${h(a)}</h3><p>${b}</p></article>`).join('')}<article class="mis"><h3>Rủ con thử thứ lạ</h3><p>${NHOM[la].lam[thang % 4]} Con chưa quen "${NHOM[la].n.toLowerCase()}", thử một lần cho biết.</p></article></div>${M >= 5 ? '<p class="reply">Con ghi buồn hoặc căng thẳng nhiều lần. Lo phần đó trước, chuyện học tính sau.</p>' : ''}
  <h2>Hướng ngành nghề để dành xem</h2><p>Nhìn từ hai nhóm nổi nhất lúc này. Đây là gợi ý để con được thử, chưa phải lời khuyên chọn ngành.</p><div class="mlist">${top.map(g => `<article class="mis"><h3>${NHOM[g].n}</h3><p><b>Ngành gần:</b> ${NHOM[g].nganh}.</p><p><b>Môn ở lớp nên để ý:</b> ${NHOM[g].mon.map(m => SUBJ[m]).join(', ')}.</p>${l >= 8 ? `<p><b>Môn lựa chọn ở lớp 10:</b> ${NHOM[g].chon}.</p>` : ''}</article>`).join('')}</div>
  ${(L => L.length ? `<p style="margin-top:12px">Nghề con tự bấm thấy hay: ${L.join(', ')}.</p>` : '')(Object.entries(ngheCua(k)).filter(([i, m]) => m === 1 && NGHE[i]).map(([i]) => NGHE[i].t.toLowerCase()))}
  <h2>Đường dài</h2><div class="moc">${MOC.map(([den, t, s], i) => `<div class="${l <= den && (!i || l > MOC[i - 1][0]) ? 'on' : ''}"><b>${t}</b><p>${s}</p></div>`).join('')}</div>
  <h2>Ba mẹ thấy gì ở con</h2><p>Trang chỉ biết lúc con dùng máy. Chuyện ngoài đời ba mẹ ghi vào đây thì gợi ý mới sát.</p><form data-f="ghi" class="form"><label for="gx">Điều ba mẹ để ý được</label><textarea id="gx" rows="2" maxlength="200" placeholder="Ví dụ: ngồi sửa cái quạt cả buổi không chán"></textarea><label for="gg">Gần nhóm nào</label><select id="gg"><option value="">Không chắc</option>${Object.entries(NHOM).map(([g, x]) => `<option value="${g}">${x.n}</option>`).join('')}</select><button class="btn">Ghi lại</button></form>${G.slice(0, 6).map(e => `<p class="reply">${dm(e.d.date)}/${e.d.date.slice(0, 4)}: ${h(e.d.x)}</p>`).join('')}
  ${T.L.length > 1 ? `<h2>Sở thích theo thời gian</h2>${T.L.slice(-6).reverse().map(e => `<p><b>${dm(e.d.date)}/${e.d.date.slice(0, 4)}:</b> ${e.d.v.map(i => THICH.find(t => t[0] === i)?.[1]).filter(Boolean).join(', ') || 'chưa chọn gì'}</p>`).join('')}` : ''}
  <p class="srcs">Sáu nhóm theo mô hình Holland (RIASEC). Một <a href="https://experts.illinois.edu/en/publications/normative-changes-in-interests-from-adolescence-to-adulthood-a-me/" target="_blank" rel="noopener noreferrer">tổng hợp 49 nghiên cứu</a> năm 2018 cho thấy sở thích còn đổi nhiều từ tuổi thiếu niên, và ở đầu tuổi này các em dễ nghĩ theo khuôn nghề của con trai, con gái nhất. Vì vậy trang không chia nghề theo giới tính. Về chọn môn từ lớp 10: <a href="https://www.sggp.org.vn/chuong-trinh-giao-duc-pho-thong-2018-doi-moi-cong-tac-huong-nghiep-de-ho-tro-thi-sinh-post762733.html" target="_blank" rel="noopener noreferrer">báo Sài Gòn Giải Phóng</a>. Trang con không thấy phần này.</p>`;
}
// Sang năm học mới thì báo ba mẹ một lần
function lenLop() {
  const y = namHoc(), m = new Date().getMonth(); if (m < 7 || m > 9 || y <= 2026 || family().lenlop === y) return '';
  return `<div class="note"><b>Năm học mới ${y}-${y + 1}</b><p>${['k', 'p'].map(k => `${h(nameOf(k))} lên lớp ${lopCua(k)}${coKho(k) ? '' : ' (bài lớp này đang được soạn)'}`).join(', ')}. Trang đã tự đổi bài theo lớp mới. Ba mẹ vào Cài đặt ghi lại thời khóa biểu, và rủ con cập nhật "Chuyện của con".</p><button class="btn" data-l="lenlop">Đã biết</button></div>`;
}
function lonClick(d) {
  if (!d.l) return false;
  if (d.l === 'lenlop' && view === 'parent' && parentOk) { emit('*', 'fam', { v: { lenlop: namHoc() } }); render(); return true; }
  if (!kid || view !== 'toi') return true;
  if (d.l === 'thich') { LON.chon = LON.chon.includes(d.v) ? LON.chon.filter(x => x !== d.v) : [...LON.chon, d.v]; giuCho(); }
  if (d.l === 'luuthich') { emit(kid, 'thich', { v: LON.chon }); toast('Đã nhớ. Đổi ý thì ghé lại nha.'); }
  if (d.l === 'nghe') { emit(kid, 'nghe', { i: LON.i, m: +d.v }); LON.i = null; giuCho(); }
  if (d.l === 'bonghe') { emit(kid, 'nghe', { i: +d.v, m: 0 }); giuCho(); }
  return true;
}
function lonSubmit(f, form, val) {
  if (f !== 'ghi') return false;
  if (view !== 'parent' || !parentOk) return true;
  if (!val('gx')) { toast('Viết một chút rồi lưu nha'); return true; }
  emit(pk, 'ghi', { x: val('gx').slice(0, 200), g: val('gg'), ai: adult }); toast('Đã ghi lại'); render(); return true;
}
