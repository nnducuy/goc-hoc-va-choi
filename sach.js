// Ghép kho bài theo lớp, lịch tuần học và câu tự luận. Mỗi con học lớp nào thì lấy kho lớp đó, sang năm học mới tự lên lớp.
const TLUAN = `t7huuti|Tính hợp lí: {5/13} + {7/9} + {8/13} + {2/9}|Nhóm ({5/13} + {8/13}) + ({7/9} + {2/9});Mỗi nhóm bằng 1;Kết quả: 2
t7huuti|Món hàng giá 150 nghìn đồng được giảm 20%, có thẻ giảm thêm 10% trên giá đã giảm. Tính số tiền phải trả.|Giá sau lần giảm đầu: 150 × 80% = 120 nghìn;Giá sau lần hai: 120 × 90% = 108 nghìn;Trả lời: 108 nghìn đồng
t7luythua|Tính 2^5 × 3^5 : 6^4|Gộp 2^5 × 3^5 = 6^5;6^5 : 6^4 = 6;Kết quả: 6
t7canbac|Mảnh vườn hình vuông có diện tích 144 m^2. Tính độ dài hàng rào quanh vườn.|Cạnh là căn bậc hai số học của 144, bằng 12 m;Chu vi: 12 × 4 = 48 m;Trả lời: 48 m
t7canbac|Tìm x biết giá trị tuyệt đối của (x − 2) bằng 5.|Chia hai trường hợp: x − 2 = 5 hoặc x − 2 = −5;x = 7;x = −3
t7goc|Hai đường thẳng phân biệt a và b cùng vuông góc với đường thẳng c. Chứng minh a // b.|a vuông góc c nên góc tạo thành bằng 90°;b vuông góc c nên góc tạo thành cũng bằng 90°;Hai góc này ở vị trí đồng vị và bằng nhau nên a // b
t7goc|Góc xOy = 80°, tia Oz là tia phân giác. Tính góc xOz và góc kề bù với góc xOy.|xOz = 80° : 2 = 40°;Góc kề bù bằng 180° − 80° = 100°;Ghi đủ lí do từng bước
t7tamgiac|Tam giác ABC có AB = AC, M là trung điểm BC. Chứng minh tam giác ABM bằng tam giác ACM và AM vuông góc BC.|AB = AC, BM = CM, AM là cạnh chung;Hai tam giác bằng nhau theo trường hợp c.c.c;Suy ra góc AMB = góc AMC;Hai góc này kề bù nên mỗi góc 90°, vậy AM vuông góc BC
t7tamgiac|Tam giác ABC có góc A = 70°, góc B = 50°. Tính góc C và góc ngoài tại đỉnh C.|Tổng ba góc bằng 180°;Góc C = 180° − 70° − 50° = 60°;Góc ngoài tại C = 180° − 60° = 120°
t7dulieu|Điểm của 5 bạn là 6, 8, 7, 9, 5. Tính điểm trung bình và nêu loại biểu đồ hợp để so sánh các bạn.|Tổng: 6 + 8 + 7 + 9 + 5 = 35;Trung bình: 35 : 5 = 7;Biểu đồ cột hợp để so sánh
t7tile|Ba lớp góp sách theo tỉ lệ 3 : 4 : 5, tổng 120 cuốn. Mỗi lớp góp bao nhiêu?|Tổng số phần: 3 + 4 + 5 = 12;Mỗi phần: 120 : 12 = 10 cuốn;Ba lớp: 30, 40, 50 cuốn
t7tile|6 người làm xong việc trong 10 ngày. 12 người cùng năng suất làm trong mấy ngày?|Số người và số ngày tỉ lệ nghịch;6 × 10 = 60;60 : 12 = 5 ngày
t7dathuc|Cho A = 3x^2 − 2x + 5 và B = x^2 + 4x − 1. Tính A + B và A − B.|A + B = 4x^2 + 2x + 4;A − B = 2x^2 − 6x + 6;Khi trừ phải đổi dấu mọi hạng tử của B
t7canhgoc|Ba độ dài 3 cm, 4 cm, 8 cm có là ba cạnh của một tam giác không? Vì sao?|So tổng hai cạnh nhỏ với cạnh lớn nhất;3 + 4 = 7, nhỏ hơn 8;Không tạo thành tam giác
t7xacsuat|Gieo một xúc xắc cân đối. Tính xác suất ra số chấm chia hết cho 3.|Có 6 kết quả có thể như nhau;Kết quả thuận lợi: 3 và 6;Xác suất: 2 trên 6, rút gọn {1/3}
t7khoi|Bể cá hình hộp chữ nhật dài 50 cm, rộng 30 cm, cao 40 cm. Tính thể tích ra lít.|50 × 30 × 40 = 60 000 cm^3;1 lít = 1000 cm^3;Đáp số: 60 lít
t6tunhien|Tính 120 − (15 + 5 × 3)|Trong ngoặc nhân trước: 5 × 3 = 15;15 + 15 = 30;120 − 30 = 90
t6tunhien|Một bạn mua 3 cuốn vở giá 12 nghìn và 2 cây viết giá 8 nghìn mỗi món, đưa 100 nghìn. Tính tiền thối.|Tiền vở: 3 × 12 = 36 nghìn;Tiền viết: 2 × 8 = 16 nghìn;Tổng 52 nghìn, thối 48 nghìn
t6luythua|Tính 2^3 × 5 + 3^2|2^3 = 8 và 3^2 = 9;8 × 5 = 40;40 + 9 = 49
t6chiahet|Có 24 cây viết và 36 cuốn vở, chia đều vào các phần quà như nhau. Được nhiều nhất bao nhiêu phần, mỗi phần có gì?|Số phần là ƯCLN(24, 36) = 12;Mỗi phần có 24 : 12 = 2 cây viết;Và 36 : 12 = 3 cuốn vở
t6chiahet|Hai xe buýt cùng rời bến lúc 6 giờ, xe A cứ 12 phút, xe B cứ 18 phút một chuyến. Lúc mấy giờ hai xe lại cùng rời bến?|Tìm BCNN(12, 18) = 36;Sau 36 phút hai xe lại cùng rời bến;Lúc 6 giờ 36 phút
t6nguyen|Tính (−25) + 40 − (−10) và giải thích từng bước.|Trừ số âm thành cộng: (−25) + 40 + 10;(−25) + 40 = 15;15 + 10 = 25
t6nguyen|Tìm x biết x − 7 = −12|Chuyển thành x = −12 + 7;x = −5;Thử lại: −5 − 7 = −12
t6hinhphang|Mảnh đất hình chữ nhật dài 20 m, rộng 12 m, ở giữa có hồ hình vuông cạnh 5 m. Tính diện tích đất còn lại.|Diện tích mảnh đất: 20 × 12 = 240 m^2;Diện tích hồ: 5 × 5 = 25 m^2;Còn lại 215 m^2
t6hinhphang|Phòng dài 6 m, rộng 4 m, lát gạch vuông cạnh 50 cm. Cần bao nhiêu viên?|Diện tích phòng: 24 m^2 = 240 000 cm^2;Diện tích một viên: 50 × 50 = 2500 cm^2;240 000 : 2500 = 96 viên
t6doixung|Kể tên hai hình có trục đối xứng và một hình có tâm đối xứng, nói rõ trục hoặc tâm.|Hình vuông có 4 trục đối xứng;Hình chữ nhật có 2 trục đối xứng;Hình bình hành có tâm là giao điểm hai đường chéo
t6phanso|Lớp có 40 bạn, {3/8} thích bóng đá, còn lại thích môn khác. Tính số bạn mỗi nhóm.|40 × {3/8} = 15 bạn thích bóng đá;40 − 15 = 25 bạn thích môn khác;Trả lời đủ hai số
t6thapphan|Một áo giá 200 nghìn đồng, giảm 15%. Tính giá sau khi giảm.|Tiền giảm: 200 × 15% = 30 nghìn;Giá mới: 200 − 30 = 170 nghìn;Trả lời: 170 nghìn đồng
t6coban|Điểm M nằm giữa A và B, AB = 10 cm, AM = 5 cm. M có là trung điểm AB không? Vì sao?|MB = 10 − 5 = 5 cm;AM = MB;M nằm giữa và cách đều A, B nên là trung điểm
t6dulieu|Tung đồng xu 20 lần, có 12 lần ngửa. Tính xác suất thực nghiệm ra mặt ngửa.|Lấy số lần ngửa chia tổng số lần;12 trên 20;Rút gọn {3/5}, tức 0,6
k7nguyentu|Nguyên tử sodium có 11 proton. Nguyên tử có bao nhiêu electron, mấy lớp và lớp ngoài cùng có mấy electron?|Số electron bằng số proton, là 11;Xếp 2, 8, 1 nên có 3 lớp;Lớp ngoài cùng có 1 electron
k7phantu|Tính khối lượng phân tử của nước, gồm 2 nguyên tử H và 1 nguyên tử O, biết H = 1 amu, O = 16 amu.|2 nguyên tử H: 2 × 1 = 2;1 nguyên tử O: 16;Tổng 18 amu
k7tocdo|Một bạn đạp xe 3 km tới trường hết 15 phút. Tính tốc độ ra km/h.|15 phút = 0,25 giờ;v = 3 : 0,25;v = 12 km/h
k7amthanh|Vì sao phòng thu âm thường có tường gắn mút xốp? Kể thêm một cách giảm tiếng ồn.|Mút xốp hấp thụ âm, phản xạ âm kém;Giảm tiếng vang;Cách khác: trồng cây, đóng cửa kính, treo rèm
k7anhsang|Tia sáng tới gương phẳng hợp với pháp tuyến góc 40°. Tính góc phản xạ và góc giữa tia tới với tia phản xạ.|Góc phản xạ bằng góc tới: 40°;Góc giữa hai tia: 40° + 40°;Bằng 80°
k7tu|Nêu cách làm một nam châm điện đơn giản và cách làm nó mạnh hơn.|Quấn dây điện có vỏ quanh đinh sắt, nối với pin;Có dòng điện thì hút được sắt;Mạnh hơn khi thêm vòng dây hoặc tăng dòng điện
k7traodoi|Viết sơ đồ quang hợp bằng chữ và cho biết vì sao nên trồng cây quanh nhà.|Nước + carbon dioxide thành glucose + oxygen;Cần ánh sáng và diệp lục;Cây cho oxygen, che mát, giảm bụi
k7sinhtruong|Vì sao cây trồng bên cửa sổ cong về phía sáng? Hiện tượng này gọi là gì?|Đó là tính hướng sáng;Là một dạng cảm ứng của thực vật;Giúp cây nhận nhiều ánh sáng để quang hợp
k6do|Nêu cách đo thể tích một viên đá nhỏ bằng bình chia độ.|Đổ nước vào bình, ghi thể tích ban đầu;Thả viên đá chìm hẳn, ghi thể tích mới;Lấy số sau trừ số trước
k6the|Kể ba thể của nước và tên quá trình chuyển từ đá thành nước, từ nước thành hơi.|Ba thể: rắn, lỏng, khí;Đá thành nước là nóng chảy;Nước thành hơi là bay hơi, hoặc sôi khi đủ nóng
k6vatlieu|Trình bày cách tách muối ra khỏi hỗn hợp muối và cát.|Cho nước vào khuấy cho muối tan;Lọc để giữ cát lại;Cô cạn nước lọc để thu muối
k6tebao|So sánh tế bào động vật và tế bào thực vật.|Giống: đều có màng, chất tế bào, nhân;Thực vật có thành tế bào, tế bào lá còn có lục lạp;Động vật không có hai phần đó
k6dadang|Nêu hai ích lợi của vi khuẩn và hai cách phòng bệnh do vi khuẩn.|Ích lợi: làm sữa chua, dưa muối, phân hủy xác sinh vật;Phòng: rửa tay, ăn chín uống sôi, tiêm vắc-xin;Dùng kháng sinh theo bác sĩ
k6luc|Một vật có khối lượng 2 kg. Tính trọng lượng gần đúng và nói trọng lực hướng về đâu.|Trọng lượng gần bằng 10 × khối lượng;10 × 2 = 20 N;Hướng thẳng đứng từ trên xuống
k6nangluong|Kể sự chuyển hóa năng lượng khi bật quạt điện.|Điện năng thành động năng của cánh quạt;Một phần thành nhiệt làm nóng máy;Một phần thành âm thanh, là hao phí
k6bautroi|Vì sao ta thấy Mặt Trăng có lúc tròn, có lúc khuyết?|Mặt Trăng không tự sáng, phản chiếu ánh sáng Mặt Trời;Mặt Trăng quay quanh Trái Đất;Từ Trái Đất ta thấy phần sáng khác nhau mỗi ngày
u7_1|Viết 5 câu tiếng Anh về sở thích của con.|Tên sở thích;Bắt đầu khi nào, làm với ai;Vì sao thích;Dùng đúng thì hiện tại đơn
u7_2|Viết 5 câu tiếng Anh khuyên bạn sống khỏe.|Ít nhất 3 lời khuyên;Dùng should, shouldn't;Có lí do;Đúng chính tả
u7_3|Viết 5 câu tiếng Anh về một việc giúp cộng đồng.|Dùng quá khứ đơn;Ở đâu, khi nào, với ai;Kết quả hoặc cảm xúc
u7_4|Viết 5 câu tiếng Anh về ca sĩ hoặc bài hát con thích.|Tên và thể loại;Vì sao thích;Có câu so sánh like, different from, as... as
u7_5|Viết 5 câu tiếng Anh về món ăn con thích.|Tên món;Nguyên liệu, dùng some, a lot of;Ăn khi nào, vị ra sao
u7_6|Viết 5 câu tiếng Anh giới thiệu một ngôi trường con muốn tới thăm.|Có gì trong trường;Con thích chỗ nào;Dùng đúng giới từ chỉ nơi chốn
u7_7|Viết 5 câu tiếng Anh về cách con đi học và luật giao thông.|Dùng how far, by bike, on foot;Có should hoặc shouldn't;Khoảng cách, thời gian
u7_8|Viết 5 câu tiếng Anh về bộ phim con thích.|Tên, thể loại;Nội dung ngắn;Ý kiến, có although hoặc however
u7_9|Viết 5 câu tiếng Anh về một lễ hội.|Ở đâu, khi nào;Người ta làm gì;Con thích điều gì
u7_10|Viết 5 câu tiếng Anh về cách tiết kiệm điện ở nhà.|Ít nhất 3 cách;Có hiện tại tiếp diễn hoặc lời khuyên;Lí do
u7_11|Viết 5 câu tiếng Anh về phương tiện trong tương lai.|Dùng will;Tên, chạy bằng gì;Vì sao tiện
u7_12|Viết 5 câu tiếng Anh về một nước nói tiếng Anh.|Thủ đô, vị trí;Cảnh hoặc món nổi tiếng;Mạo từ a, an, the đúng
u6_1|Viết 5 câu tiếng Anh về trường mới của con.|Có gì;Môn thích;Dùng hiện tại đơn
u6_2|Viết 5 câu tiếng Anh tả phòng của con.|Có there is, there are;Giới từ in, on, next to;Con thích gì ở đó
u6_3|Viết 5 câu tiếng Anh tả một người bạn.|Ngoại hình;Tính cách;Hay làm gì chung
u6_4|Viết 5 câu tiếng Anh về khu phố con ở.|Có gì;Thích và không thích;Có câu so sánh hơn
u6_5|Viết 5 câu tiếng Anh về một cảnh đẹp Việt Nam.|Tên, ở đâu;Đặc điểm;Có must hoặc mustn't
u6_6|Viết 5 câu tiếng Anh về Tết nhà con.|Làm gì trước Tết;Có should, some, any;Món ăn, cảm xúc
u6_7|Viết 5 câu tiếng Anh về chương trình tivi con thích.|Tên, kênh, giờ;Nói về gì;Có and, but, so
u6_8|Viết 5 câu tiếng Anh về môn thể thao con thích.|Chơi khi nào, với ai;Có quá khứ đơn;Vì sao thích
u6_9|Viết 5 câu tiếng Anh về một thành phố con muốn đi.|Ở đâu;Có gì nổi tiếng;Dùng its, their đúng
u6_10|Viết 5 câu tiếng Anh về ngôi nhà tương lai.|Dùng will, might;Ở đâu, có gì;Vì sao thích
u6_11|Viết 5 câu tiếng Anh về việc bảo vệ môi trường.|Có câu If... will;Ít nhất 3 việc;Đúng mạo từ
u6_12|Viết 5 câu tiếng Anh về con robot con mơ ước.|Tên, làm được gì (can);So sánh nhất;Vì sao cần`;

// Tuần học thường gặp của các chương có sẵn, theo phân phối chương trình phổ biến. Trường có thể lệch vài tuần nên ba mẹ chỉnh được.
const LICH = {
  t7huuti: [1, 4], t7luythua: [4, 7], t7goc: [1, 6], t7canbac: [8, 12], t7tamgiac: [7, 16], t7dulieu: [13, 17], t7tile: [19, 23], t7canhgoc: [19, 26], t7dathuc: [24, 29], t7khoi: [27, 32], t7xacsuat: [30, 34],
  t6tunhien: [1, 4], t6luythua: [4, 6], t6hinhphang: [3, 11], t6chiahet: [7, 11], t6nguyen: [12, 17], t6doixung: [12, 17], t6phanso: [19, 22], t6thapphan: [23, 25], t6coban: [25, 29], t6dulieu: [30, 33],
  k7nguyentu: [2, 5], k7phantu: [6, 9], k7tocdo: [10, 12], k7amthanh: [13, 15], k7anhsang: [16, 18], k7tu: [19, 21], k7traodoi: [21, 27], k7sinhtruong: [28, 34],
  k6do: [1, 4], k6the: [5, 7], k6vatlieu: [7, 11], k6tebao: [11, 14], k6dadang: [15, 22], k6luc: [22, 28], k6nangluong: [28, 31], k6bautroi: [32, 34],
};
for (const c of [7, 6]) [[1, 2], [3, 5], [6, 8], [10, 11], [12, 14], [14, 16], [19, 20], [21, 22], [23, 25], [28, 29], [30, 31], [32, 33]].forEach((w, i) => { LICH[`u${c}_${i + 1}`] = w; });

// Các chủ đề gộp cả năm đã tách thành chương nhỏ ở lop6.js, lop7.js nên không dùng nữa, chỉ giữ tên cho kết quả cũ
const GOP = new Set(['s7su', 's7dia', 's6su', 's6dia', 'v7tiengviet', 'v7doc', 'v6tiengviet', 'v6doc']);
const TU_LUAN = {}, DOC = { 6: DOC6, 7: DOC7 }, KHO = { 6: { t: TOPICS.p, u: UNITS.p }, 7: { t: TOPICS.k, u: UNITS.k } };
const tachCau = l => { const p = l.split('|'); return { q: p[0], a: p[1], w: p.slice(2, 5), ex: p[5] }; };
const themTL = (t, q, y) => (TU_LUAN[t] ??= []).push({ q, y: y.split(';') });
Object.assign(SUBJ, { gdcd: 'GDCD', tin: 'Tin học', cn: 'Công nghệ' });
for (const [lop, chu] of [[7, LOP7], [6, LOP6], [0, LOPTHEM]]) {
  let t = '';
  for (const l of chu.split('\n')) {
    const s = l.slice(2);
    if (l.startsWith('? ')) BANK[t].push(tachCau(s));
    else if (l.startsWith('! ')) { const p = s.split(' ~ '); TEACH[t].push({ re: new RegExp(p[0], 'u'), t: p[1], s: p[2].split(';'), eg: p[3] || '' }); }
    else if (l.startsWith('# ')) themTL(t, s.slice(0, s.lastIndexOf('|')), s.slice(s.lastIndexOf('|') + 1));
    else if (!l.includes('|')) t = l;
    else { const [mon, id, ten, a, b] = l.split('|'); t = id; KHO[lop].t.push([id, mon, ten]); LICH[id] = [+a, +b]; BANK[id] = []; TEACH[id] = []; }
  }
}
for (const l of TLUAN.split('\n')) themTL(l.slice(0, l.indexOf('|')), l.slice(l.indexOf('|') + 1, l.lastIndexOf('|')), l.slice(l.lastIndexOf('|') + 1));
for (const L of Object.values(DOC)) for (const d of L) d.qs = d.q.split('\n').map(tachCau);

// ----- Lên lớp: năm học bắt đầu từ tháng 8. Năm 2026-2027 hai bạn học lớp 7 và lớp 6. -----
const namHoc = (d = new Date()) => d.getFullYear() - (d.getMonth() < 7 ? 1 : 0);
const lopCua = (k, d) => (k === 'k' ? 7 : 6) + namHoc(d) - 2026;
// Chưa có kho của lớp mới thì tạm dùng kho lớp gần nhất
const khoLop = l => KHO[l] ? l : Object.keys(KHO).map(Number).filter(x => x <= l).pop() || 6;
for (const k of ['k', 'p']) { const x = KHO[khoLop(lopCua(k))]; TOPICS[k] = x.t; UNITS[k] = x.u; }
const MOI_CHU_DE = Object.values(KHO).flatMap(x => x.t);
