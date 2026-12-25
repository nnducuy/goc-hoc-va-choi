// Kho món cho phần "Cơm nhà hôm nay". Mỗi dòng một món, các phần cách nhau bằng dấu |
// mã | tên | tháng có ngon (trống = quanh năm) | rau, củ chính (để món trong ngày không trùng) | đi chợ | cách nấu (trống = món quen), các bước cách nhau bằng dấu ; | phần cho em bé
// Đi chợ: nhóm:tên=lượng cho MỘT người trong cả ngày (hai bữa). g là gam, c là cái, trái, miếng. Không ghi lượng thì chỉ nhắc tên.
// Nhóm: t thịt cá, r rau củ, k đồ khô và gia vị. Đạm trong thịt cá tính theo bảng DAM ở dưới.
// Chỉ thêm món mới, không đổi mã và không dùng lại mã đã bỏ, vì món nhà đã chọn ghi theo mã.
const doc = (loai, s) => s.trim().split('\n').map(l => {
  const [id, n, th, x, mua, lam, be] = l.split('|').map(v => v.trim());
  const thang = !th ? null : th.split(',').flatMap(r => { const [a, b] = r.split('-').map(Number); if (b == null) return [a]; const o = []; for (let i = a; ; i = i % 12 + 1) { o.push(i); if (i === b) return o; } });
  return { id, n, loai, thang, x: x ? x.split(',') : [], mua: mua.split(',').map(m => { const [, g, t, q, u] = m.trim().match(/^([trk]):([^=]+?)(?:=([\d.]+)(g|c))?$/); return { g, t, q: q ? +q : null, u }; }), lam: lam ? lam.split(';').map(v => v.trim()) : null, be };
});
// Nhà ăn kiểu miền Tây: chỉ để món miền Tây, tên gọi và cách nấu cũng vậy. Không có thịt vịt.
// Món quen thì bỏ trống phần cách nấu; chỉ món lạ mới ghi, và trang chỉ hiện khi bấm vào.
const MONAN = [
  // Cá đồng, cá sông
  ...doc('ca', `
ca1|Cá lóc kho tộ|||t:Cá lóc=210g,k:Nước màu, k:Tiêu, r:Hành lá, r:Ớt||Lấy khúc cá luộc riêng trước khi kho, gỡ thịt, sờ lại từng miếng cho hết xương, tán với cơm nát
ca4|Cá hú kho khóm|||t:Cá hú cắt khoanh=210g,r:Khóm=50g,k:Tiêu, r:Hành lá, r:Ớt||Luộc riêng một khúc, gỡ thịt bỏ mỡ và xương, tán với cơm nát
ca5|Cá basa kho tộ|||t:Cá basa cắt khoanh=200g,k:Tiêu, k:Nước màu, r:Hành lá||Luộc riêng một khúc, gỡ thịt sạch xương, không lấy phần kho tiêu
ca9|Chả cá thác lác chiên|||t:Chả cá thác lác=130g,r:Hành lá, r:Thì là, k:Tiêu||Chả mềm, không xương. Hấp riêng một miếng thay vì chiên, cắt nhỏ bằng hạt bắp. Chả mua sẵn có muối nên ăn ít thôi
ca10|Cá linh kho lạt|8-11||t:Cá linh=190g,r:Khóm=40g,r:Ớt, r:Hành lá||Cá linh nhiều xương nhỏ, đừng cho bé ăn. Bé ăn trứng gà hấp thay
ca11|Cá điêu hồng chưng tương|||t:Cá điêu hồng=250g,k:Tương hột, k:Nấm mèo=2g,k:Bún tàu=5g,r:Cà chua=40g,r:Gừng, r:Hành lá|Khía cá, xếp gừng với hành dưới đáy dĩa; Rửa sơ tương hột cho bớt mặn, trộn nấm mèo, bún tàu, cà chua rồi phủ lên cá; Chưng 20 phút, thịt cá trắng đục là chín|Gỡ phần thịt lưng trước khi rưới tương, sờ kỹ cho hết xương, tán với cơm
ca13|Cá rô đồng kho tộ|9-1||t:Cá rô đồng=230g,k:Nước màu, k:Tiêu, r:Hành lá, r:Ớt||Cá rô đồng nhiều xương dăm, đừng cho bé ăn. Bé ăn trứng gà hấp thay
ca15|Cá bống dừa kho tiêu|||t:Cá bống dừa=200g,k:Tiêu, k:Nước màu, r:Hành lá||Luộc riêng, gỡ thịt trắng, sờ kỹ xương, tán với cơm nát
ca16|Cá trê chiên chấm mắm gừng|||t:Cá trê=220g,r:Gừng, r:Ớt, r:Chanh||Hấp riêng một khúc, gỡ thịt lưng, sờ kỹ xương, không chấm mắm
ca17|Cá rô phi chiên chấm mắm me|||t:Cá rô phi=250g,k:Me, r:Tỏi, r:Ớt||Gỡ thịt lưng, bỏ da, sờ kỹ xương, tán với cơm nát
ca18|Cá lóc kho khóm|||t:Cá lóc=210g,r:Khóm=60g,r:Hành lá, r:Ớt||Lấy khúc cá luộc riêng trước khi kho, gỡ sạch xương, tán với cơm nát
ca20|Cá kèo kho kẹo|||t:Cá kèo=200g,k:Nước màu, k:Tiêu, r:Hành lá, r:Ớt||Luộc riêng một con trước khi kho, gỡ hai bên thịt, rút xương sống, sờ kỹ rồi tán với cơm
ca21|Cá kèo kho lạt với dưa cải||caixanh|t:Cá kèo=200g,r:Dưa cải=70g,r:Cà chua=30g,r:Hành lá, r:Ớt||Luộc riêng một con, gỡ hai bên thịt, rút xương sống, sờ kỹ rồi tán với cơm. Dưa cải mặn, đừng cho bé ăn
ca22|Cá xác sọc kho tiêu|||t:Cá xác sọc=210g,k:Tiêu, k:Nước màu, r:Hành lá, r:Ớt||Cá nhỏ nhiều xương, đừng cho bé ăn. Bé ăn trứng gà hấp thay
ca23|Cá xác sọc chiên giòn chấm mắm me|||t:Cá xác sọc=210g,k:Me, r:Tỏi, r:Ớt||Cá nhỏ nhiều xương, đừng cho bé ăn. Bé ăn đậu hũ hấp với trứng gà thay
ca24|Cá he kho lạt|||t:Cá he=220g,r:Cà chua=40g,r:Hành lá, r:Ớt||Cá he nhiều xương nhỏ, đừng cho bé ăn. Bé ăn trứng gà hấp thay
ca25|Cá he chiên giòn chấm mắm gừng|||t:Cá he=220g,r:Gừng, r:Ớt, r:Chanh||Cá he nhiều xương nhỏ, đừng cho bé ăn. Bé ăn đậu hũ hấp với trứng gà thay
ca26|Cá cơm kho tiêu|||t:Cá cơm sông=190g,k:Tiêu, k:Nước màu, r:Hành lá, r:Ớt||Cá ăn cả xương, đừng cho bé ăn. Bé ăn trứng gà hấp thay
ca27|Cá cơm lăn bột chiên giòn|||t:Cá cơm sông=190g,k:Bột chiên giòn, r:Rau sống=30g,r:Chanh||Cá chiên giòn cả xương, đừng cho bé ăn. Bé ăn trứng gà hấp thay
`),
  // Thịt heo
  ...doc('heo', `
heo1|Thịt kho trứng nước dừa|||t:Thịt đùi heo=110g,t:Trứng gà=1c,k:Nước dừa tươi=0.25c,r:Hành tím||Tán nửa trứng luộc và ít thịt nạc xé nhỏ, lấy ra trước khi nêm
heo2|Thịt nạc kho tôm khô|||t:Thịt nạc heo=130g,k:Tôm khô=6g,r:Hành tím, k:Tiêu||Lấy thịt nạc bằm nhuyễn nấu với cơm nát, bỏ tôm khô
heo3|Khổ qua dồn thịt kho||khoqua|t:Thịt nạc bằm=110g,r:Khổ qua=100g,k:Nấm mèo=2g,r:Hành lá||Lấy phần nhân thịt, viên nhỏ, hấp riêng không nêm
heo5|Thịt luộc cuốn bánh tráng rau sống||dualeo,rausong|t:Thịt đùi heo=140g,r:Dưa leo=60g,r:Rau sống=60g,k:Bánh tráng||Xé nhỏ phần nạc, xắt ngang thớ, trộn cơm nát với nước luộc
heo6|Đậu hũ dồn thịt sốt cà|||t:Thịt nạc bằm=80g,t:Đậu hũ=1c,r:Cà chua=60g,r:Hành lá||Đậu hũ mềm tán với nhân thịt, trộn cơm. Món này bé ăn rất dễ
heo7|Thịt bằm chưng trứng|||t:Thịt nạc bằm=80g,t:Trứng gà=1.2c,k:Nấm mèo=2g,k:Bún tàu=8g||Để riêng một chén nhỏ không nêm, chưng chung nồi, cắt bún tàu thật ngắn
heo8|Thịt kho củ cải|||t:Thịt đùi heo=130g,r:Củ cải trắng=120g,r:Hành lá, k:Tiêu||Củ cải kho mềm tán nhuyễn với thịt nạc, lấy ra trước khi nêm
heo9|Thịt kho tiêu|||t:Thịt đùi heo=145g,k:Tiêu, k:Nước màu, r:Hành lá||Luộc riêng miếng nạc trước khi kho, xé thật nhỏ, trộn cơm nát
heo10|Sườn non ram nước dừa|||t:Sườn non=220g,k:Nước dừa tươi=0.25c,r:Tỏi, r:Hành tím||Hầm riêng một miếng cho mềm, gỡ thịt khỏi xương, xé thật nhỏ
heo11|Thịt kho măng tươi|5-10|mang|t:Thịt đùi heo=130g,r:Măng tươi=90g,k:Tiêu, r:Hành lá||Lấy thịt nạc luộc riêng, xé nhỏ. Măng nhiều xơ, đừng cho bé ăn
heo12|Thịt cốt lết ram sả|||t:Thịt cốt lết=160g,r:Sả, r:Tỏi, r:Ớt||Lấy một miếng nạc luộc riêng trước khi ướp, xé thật nhỏ
`),
  // Gà
  ...doc('ga', `
ga1|Gà kho gừng|||t:Gà ta chặt miếng=230g,r:Gừng, r:Hành lá, k:Tiêu||Xé nhỏ phần ức, kiểm lại xương vụn vì gà chặt hay lẫn xương
ga3|Gà kho sả ớt|||t:Gà ta chặt miếng=230g,r:Sả, r:Nghệ, r:Ớt||Lấy miếng ức luộc riêng trước khi ướp, xé nhỏ
ga6|Gà hấp cải bẹ xanh||caixanh|t:Gà ta nguyên con=250g,r:Cải bẹ xanh=130g,r:Gừng, r:Hành lá|Ướp gà với gừng, hành, chút muối 30 phút; Lót cải dưới nồi, đặt gà lên, hấp 35 tới 40 phút, chọc đũa thấy nước trong là chín; Cho thêm cải vô 3 phút cuối, ăn chung với nước ngọt trong nồi|Xé ức gà thật nhỏ, cải lấy phần lá bằm nhuyễn, trộn cơm với nước hấp
ga7|Gà nấu nấm rơm nước dừa||namrom|t:Đùi gà=230g,r:Nấm rơm=80g,k:Nước dừa tươi=0.25c,r:Hành tím||Xé nhỏ thịt gà, nấm bằm nhuyễn, trộn cơm với nước nấu chưa nêm
ga8|Gỏi gà bắp chuối||bapchuoi|t:Gà ta nguyên con=240g,r:Bắp chuối=110g,r:Rau răm, r:Chanh, k:Đậu phộng|Luộc gà 35 phút, giữ nước nấu canh; Bào bắp chuối thật mỏng, ngâm nước chanh cho khỏi thâm, vắt ráo; Xé gà, trộn với bắp chuối, rau răm, nước mắm chanh ngay trước bữa ăn|Xé gà thật nhỏ, trộn cơm với nước luộc. Không cho bé ăn gỏi và đậu phộng nguyên hạt
ga9|Cà ri gà nước cốt dừa||khoailang|t:Đùi gà=220g,r:Khoai lang=80g,r:Sả, k:Bột cà ri, k:Nước cốt dừa|Ướp gà với bột cà ri, tỏi, sả 30 phút; Xào săn, cho nước xâm xấp nấu 20 phút; Cho khoai lang vô thêm 15 phút; Tắt bếp rồi mới cho ít nước cốt dừa cho nhẹ béo|Khoai lang hấp tán với gà luộc riêng, chưa có cà ri
`),
  // Tôm tép, trứng, đậu hũ, lươn, ếch
  ...doc('khac', `
kh1|Tôm rim thịt|||t:Tôm thẻ=110g,t:Thịt nạc heo=70g,r:Hành lá, r:Tỏi||Lột sạch vỏ, bằm nhuyễn tôm với thịt. Lần đầu ăn tôm thì cho một chút rồi coi có nổi mẩn không
kh2|Trứng chiên thịt bằm|||t:Trứng gà=1.6c,t:Thịt nạc bằm=60g,r:Hành lá||Cắt nhỏ bằng hạt bắp, để riêng một phần không nêm
kh3|Đậu hũ kho nấm rơm||namrom|t:Đậu hũ=2c,t:Trứng gà=0.8c,r:Nấm rơm=70g,k:Tiêu, r:Hành lá||Đậu hũ mềm tán với lòng đỏ trứng, trộn cơm nát
kh4|Tôm hấp nước dừa|||t:Tôm thẻ=200g,k:Nước dừa tươi=0.2c,r:Sả, k:Muối tiêu chanh||Lột vỏ, bằm thật nhuyễn. Lần đầu ăn tôm thì cho một chút rồi coi có nổi mẩn không
kh6|Tép ram nước cốt dừa|||t:Tép=190g,k:Nước cốt dừa, r:Hành lá, r:Tỏi|Cắt đầu tép, rửa ráo, ướp chút nước mắm, tỏi; Ram lửa vừa cho tép săn đỏ; Rưới 2 muỗng nước cốt dừa, đảo tới khi sánh rồi tắt bếp, rắc hành|Tép còn vỏ, đừng cho bé ăn. Bé ăn trứng gà hấp thay
kh7|Trứng chiên bông điên điển|8-11|diendien|t:Trứng gà=1.8c,t:Thịt nạc bằm=40g,r:Bông điên điển=60g||Lấy phần trứng chín kỹ, cắt nhỏ, bông bằm vụn
kh8|Lươn um nước cốt dừa|||t:Lươn=170g,r:Sả, r:Nghệ, r:Ngò gai, k:Nước cốt dừa, k:Đậu phộng|Tuốt lươn với muối và giấm cho hết nhớt, cắt khúc; Ướp sả, nghệ, tỏi 20 phút; Xào săn, cho nước xâm xấp um 20 phút tới khi mềm; Cho ít nước cốt dừa, nấu sôi lại, lươn phải chín kỹ|Lươn phải chín thật kỹ. Gỡ thịt khỏi xương sống, tán với cơm, lấy ra trước khi nêm
kh9|Ếch xào sả ớt|||t:Ếch làm sẵn=200g,r:Sả, r:Ớt, r:Tỏi||Xương ếch nhỏ dễ hóc, đừng cho bé ăn. Bé ăn trứng gà hấp thay
kh10|Trứng dồn khổ qua hấp||khoqua|t:Trứng gà=1.3c,t:Thịt nạc bằm=60g,r:Khổ qua=90g,k:Nấm mèo=2g|Cắt khổ qua khoanh dày, bỏ ruột; Trộn trứng, thịt, nấm mèo rồi đổ vô từng khoanh; Hấp 25 phút tới khi trứng chín hẳn|Chỉ lấy phần nhân trứng thịt, cắt nhỏ
`),
  // Món mắm: một nồi đủ đạm, đủ rau, nên khỏi thêm món xào và canh. Mắm mặn nên hai tuần mới gợi ý một lần.
  ...doc('mam', `
mam1|Mắm kho, bông súng, rau sống||rausong,bongsung,catim|k:Mắm cá linh hoặc cá sặc=30g,t:Cá lóc=130g,t:Thịt ba rọi=45g,t:Tôm thẻ=50g,r:Cà tím=60g,r:Bông súng=90g,r:Rau sống=100g,r:Sả, r:Ớt||Mắm mặn, đừng cho bé ăn. Lấy cá, tôm luộc riêng trước khi bỏ vô mắm, gỡ sạch xương, bằm nhuyễn, trộn cơm nát với cà tím hấp mềm
mam2|Lẩu mắm||rausong,catim|k:Mắm cá linh hoặc cá sặc=35g,t:Cá lóc=100g,t:Cá hú cắt khoanh=60g,t:Thịt ba rọi=40g,t:Tôm thẻ=50g,r:Cà tím=60g,r:Rau nhúng đủ loại=220g,r:Khổ qua=30g,r:Sả, r:Ớt, k:Nước dừa tươi=0.25c, k:Bún||Nước lẩu mặn, đừng cho bé ăn. Lấy cá, tôm luộc riêng, gỡ sạch xương, bằm nhuyễn, trộn cơm nát với rau luộc mềm bằm nhỏ
`),
  // Bò, mực, cá biển: bữa đổi món. Ai không ăn thì có món riêng.
  ...doc('doi', `
bo2|Bò kho||carot|t:Bắp bò hoặc nạm=125g,r:Cà rốt=90g,r:Sả, k:Gói gia vị bò kho||Lấy bò hầm nhừ xé thật nhỏ với cà rốt tán, phần chưa nêm
bo5|Bò xào lá cách|||t:Thịt bò=115g,r:Lá cách=60g,r:Sả, r:Tỏi, k:Nước cốt dừa|Ướp bò với sả, tỏi 10 phút; Lá cách rửa sạch, xắt sợi; Xào bò lửa lớn vừa chín, cho lá cách vô đảo nhanh, thêm muỗng nước cốt dừa rồi tắt bếp|Bò bằm nhuyễn, nấu chín kỹ, không lấy lá cách
bo6|Bò xào bông thiên lý||thienly|t:Thịt bò=115g,r:Bông thiên lý=90g,r:Tỏi||Bò bằm nhuyễn nấu kỹ, bông thiên lý nấu mềm bằm nhỏ
bo7|Bò xào củ hành|||t:Thịt bò=120g,r:Hành tây=80g,r:Cần tàu=30g,r:Tỏi||Bò bằm nhuyễn, nấu kỹ với hành tây cho mềm, trộn cơm
muc3|Mực xào dưa leo||dualeo|t:Mực=140g,r:Dưa leo=90g,r:Cần tàu=30g,r:Hành tây=30g,r:Tỏi||Mực dai dễ hóc, đừng cho bé ăn
muc2|Mực dồn thịt sốt cà|||t:Mực=100g,t:Thịt nạc bằm=60g,r:Cà chua=60g,k:Nấm mèo=2g||Chỉ lấy nhân thịt, bằm nhỏ. Mực dai dễ hóc, đừng cho bé ăn
bien3|Cá ngừ kho khóm|||t:Cá ngừ cắt khoanh=150g,r:Khóm=60g,r:Hành lá, r:Ớt||Gỡ thịt cá, bỏ phần sậm, sờ kỹ xương, lấy trước khi nêm
bien4|Cá bạc má kho lạt|||t:Cá bạc má=210g,r:Cà chua=50g,r:Hành lá, r:Ớt||Gỡ thịt lưng, bỏ phần sậm, sờ kỹ xương, tán với cơm
`),
];
// Món nhỏ nấu riêng cho người không ăn được món chính. Lượng cho một người ăn hai bữa.
const RIENG = doc('rieng', `
ri1|Cá lóc kho tộ nồi nhỏ|||t:Cá lóc=230g,k:Tiêu, r:Hành lá||Lấy khúc cá luộc riêng, gỡ sạch xương, tán với cơm nát
ri2|Thịt bằm chưng trứng|||t:Thịt nạc bằm=80g,t:Trứng gà=1c,k:Nấm mèo=2g||Xúc vài muỗng phần chưa nêm, tán mềm
ri3|Tôm rim|||t:Tôm thẻ=200g,r:Tỏi, r:Hành lá||Lột vỏ, bằm nhuyễn một con
ri4|Gà kho gừng nồi nhỏ|||t:Đùi gà=230g,r:Gừng, r:Hành lá||Xé nhỏ phần nạc, kiểm lại xương
ri5|Đậu hũ dồn thịt hấp|||t:Đậu hũ=2c,t:Thịt nạc bằm=70g,r:Hành lá||Tán mềm một miếng, không chan nước tương
ri6|Cá điêu hồng hấp gừng|||t:Cá điêu hồng=250g,r:Gừng, r:Hành lá||Gỡ nhỏ, sờ kỹ xương, tán với cơm
`);
// Món xào đứng trước, rau luộc và rau sống để dành khi món mặn đã xào hoặc khi muốn đổi
const RAU = doc('rau', `
r1|Rau muống xào tỏi||raumuong|r:Rau muống=170g,r:Tỏi||Lấy lá non luộc mềm, bằm nhỏ
r4|Cải thìa xào nấm rơm||caithia,namrom|r:Cải thìa=140g,r:Nấm rơm=40g,r:Tỏi||Phần lá nấu mềm, bằm nhỏ
r6|Mướp xào giá||muop|r:Mướp=110g,r:Giá=60g,r:Hành lá||Mướp mềm cắt nhỏ, giá cắt vụn nấu chín kỹ
r9|Khổ qua xào trứng||khoqua|r:Khổ qua=110g,t:Trứng gà=0.4c||Lấy phần trứng chín kỹ
r13|Bông bí xào tỏi|5-11|bongbi|r:Bông bí=140g,r:Tỏi||Nấu mềm, bằm nhỏ
r16|Bông điên điển xào tép|8-11|diendien|r:Bông điên điển=120g,t:Tép=30g,r:Tỏi||Nấu mềm, bằm nhỏ, bỏ tép còn vỏ
r18|Đậu đũa xào thịt bằm||daudua|r:Đậu đũa=140g,t:Thịt nạc bằm=25g,r:Tỏi||Hấp đậu thật mềm, cắt vụn, trộn thịt bằm
r19|Su su xào tôm||susu|r:Su su=140g,t:Tôm thẻ=35g,r:Tỏi||Su su nấu mềm cắt nhỏ, tôm lột vỏ bằm nhuyễn
r20|Bồn bồn xào tép||bonbon|r:Bồn bồn=130g,t:Tép=30g,r:Tỏi, r:Hành lá|Chọn bồn bồn non, tước bỏ bẹ già, cắt khúc rồi rửa lại; Xào tép với tỏi cho săn; Cho bồn bồn vô, lửa lớn 2 phút là tắt để còn giòn|Bồn bồn nhiều xơ, bé chưa ăn được. Bé ăn rau trong canh
r21|Giá hẹ xào đậu hũ||he|r:Giá=90g,r:Hẹ=50g,t:Đậu hũ=0.5c,r:Tỏi||Đậu hũ dầm nát, giá hẹ cắt vụn nấu chín kỹ
r23|Bầu xào trứng||bau|r:Bầu=150g,t:Trứng gà=0.4c,r:Hành lá||Bầu nấu mềm cắt nhỏ, trộn trứng chín kỹ
r24|Bông thiên lý xào thịt||thienly|r:Bông thiên lý=120g,t:Thịt nạc heo=30g,r:Tỏi||Nấu mềm, bằm nhỏ với thịt
r25|Củ sắn xào tôm khô||cusan|r:Củ sắn=150g,k:Tôm khô=5g,r:Hành lá||Củ sắn xắt sợi nấu mềm, cắt ngắn, bỏ tôm khô
r26|Rau nhút xào tỏi|5-12|raunhut|r:Rau nhút=140g,r:Tỏi||Rau nhút dai, bé chưa ăn được. Bé ăn rau trong canh
r27|Ngó sen xào tôm||ngosen|r:Ngó sen=130g,t:Tôm thẻ=40g,r:Hành tây=30g,r:Tỏi|Ngó sen cắt khúc, ngâm nước pha chanh cho trắng; Xào tôm chín tái rồi trút ra; Xào ngó sen với hành tây 3 phút, cho tôm vô đảo lại|Tôm bằm nhuyễn. Ngó sen giòn dễ hóc, đừng cho bé ăn
r29|Đọt bí xào tỏi||dotbi|r:Đọt bí=150g,r:Tỏi||Lấy lá non nấu mềm, bằm nhỏ
r31|Bắp cải xào trứng||bapcai|r:Bắp cải=150g,t:Trứng gà=0.4c,r:Tỏi||Nấu mềm, bằm nhỏ, lấy trứng chín kỹ
r33|Dưa leo xào thịt||dualeo|r:Dưa leo=150g,t:Thịt nạc heo=30g,r:Tỏi||Dưa leo nấu mềm cắt nhỏ, thịt bằm nhuyễn
r35|Đậu rồng xào tỏi|10-4|daurong|r:Đậu rồng=140g,r:Tỏi||Hấp thật mềm, bằm nhỏ
r37|Đậu bắp xào tỏi||dauba|r:Đậu bắp=150g,r:Tỏi||Đậu bắp nấu thật mềm, cắt vụn
r38|Đậu bắp xào tôm||dauba|r:Đậu bắp=130g,t:Tôm thẻ=35g,r:Tỏi||Đậu bắp nấu thật mềm cắt vụn, tôm lột vỏ bằm nhuyễn
r36|Bông súng xào tép|8-12|bongsung|r:Bông súng=130g,t:Tép=30g,r:Tỏi|Tước vỏ bông súng, ngắt khúc, rửa kỹ, để ráo; Xào tép với tỏi cho thơm; Cho bông súng vô đảo lửa lớn 1 phút rồi tắt liền cho khỏi ra nước|Bông súng nhiều sợi, bé chưa ăn được. Bé ăn rau trong canh
r2|Rau muống luộc||raumuong|r:Rau muống=180g,r:Chanh||Lá luộc mềm bằm nhỏ
r7|Bắp cải luộc chấm nước mắm trứng||bapcai|r:Bắp cải=170g,t:Trứng gà=0.4c||Bắp cải nấu mềm bằm nhỏ, trứng tán nhuyễn, không lấy nước mắm
r8|Đọt lang luộc||raulang|r:Đọt rau lang=170g||Lá non luộc mềm bằm nhỏ
r11|Dưa leo, rau sống||dualeo,rausong|r:Dưa leo=110g,r:Rau sống=60g||Dưa leo gọt vỏ, bỏ hột, bào mỏng. Bé chưa ăn rau sống
r12|Đậu bắp luộc||dauba|r:Đậu bắp=150g||Luộc mềm, cắt vụn, nhớt nên dễ nuốt
r15|Cà tím nướng mỡ hành||catim|r:Cà tím=170g,r:Hành lá||Ruột cà tím mềm, tán nhuyễn
r17|Bông súng, rau nhút chấm cá kho|8-12|bongsung,raunhut|r:Bông súng=90g,r:Rau nhút=60g||Bé chưa ăn món này, thay bằng rau trong canh
`);
const CANH = doc('canh', `
c1|Canh chua cá lóc||bacha,dauba,dam_ca|t:Đầu và khúc đuôi cá lóc=70g,r:Bạc hà=50g,r:Đậu bắp=40g,r:Cà chua=40g,r:Khóm=30g,r:Giá=30g,k:Me, r:Ngò om||Cà chua và đậu bắp nấu mềm tán nhỏ, chan nước lấy ra trước khi nêm
c2|Canh bí đỏ thịt bằm||bido,dam_heo|r:Bí đỏ=160g,t:Thịt nạc bằm=30g,r:Hành lá||Bí đỏ tán nhuyễn với thịt, món này bé hay ăn hết
c3|Canh bầu nấu tôm||bau,dam_tom|r:Bầu=180g,t:Tôm thẻ=35g,r:Hành lá||Bầu nấu mềm cắt nhỏ, tôm bằm nhuyễn
c4|Canh cải ngọt thịt bằm||caingot,dam_heo|r:Cải ngọt=170g,t:Thịt nạc bằm=30g,r:Gừng||Lấy phần lá non, bằm nhỏ, nấu thêm 5 phút cho mềm
c5|Canh mồng tơi mướp nấu tôm||mongtoi,muop,dam_tom|r:Mồng tơi=110g,r:Mướp=80g,t:Tôm thẻ=35g||Bằm nhỏ rau, mướp cắt vụn, dễ nuốt
c6|Canh khoai mỡ tôm thịt|10-2|khoaimo,dam_tom|r:Khoai mỡ=130g,t:Tôm thẻ=30g,r:Ngò gai, r:Ngò om||Khoai mỡ sền sệt rất hợp cho bé, lấy ra trước khi nêm
c7|Canh cải xanh cá rô||caixanh,dam_ca|r:Cải bẹ xanh=170g,t:Cá rô=70g,r:Gừng||Cá rô nhiều xương dăm. Bé chỉ ăn cải bằm nhỏ với nước đã lọc
c8|Canh bồ ngót thịt bằm||bongot,dam_heo|r:Bồ ngót=120g,t:Thịt nạc bằm=35g||Bằm thật nhuyễn lá, nấu kỹ với thịt
c10|Canh chua bông điên điển cá linh|8-11|diendien,dam_ca|t:Cá linh=70g,r:Bông điên điển=90g,r:Cà chua=40g,r:Khóm=30g,k:Me, r:Ngò om||Cá linh nhiều xương, đừng cho bé ăn. Bé ăn cà chua và nước với cơm
c11|Canh chua bông so đũa nấu tôm|10-1|sodua,dam_tom|r:Bông so đũa=90g,t:Tôm thẻ=40g,r:Cà chua=40g,k:Me, r:Ngò om|Bỏ nhụy bông so đũa cho bớt đắng, rửa nhẹ; Nấu nước me với cà chua, thả tôm; Nêm xong mới thả bông, sôi lại là tắt, rắc ngò om|Cà chua, tôm bằm nhuyễn, nước chan lấy ra trước khi nêm
c12|Canh khổ qua dồn cá thác lác||khoqua,dam_ca|r:Khổ qua=140g,t:Chả cá thác lác=40g,r:Hành lá||Chỉ lấy nhân cá, cắt nhỏ. Khổ qua đắng, bé chưa ăn thì thôi
c15|Canh rau dền nấu tôm||rauden,dam_tom|r:Rau dền=160g,t:Tôm thẻ=35g,r:Tỏi||Bằm nhỏ lá dền, thêm tôm bằm nhuyễn
c16|Canh bí đao nấu tôm||bidao,dam_tom|r:Bí đao=180g,t:Tôm thẻ=35g,r:Hành lá||Bí đao mềm cắt vụn, tôm bằm nhuyễn
c17|Canh tập tàng nấu tép|5-11|taptang,dam_tom|r:Rau tập tàng=160g,t:Tép=35g||Bằm nhỏ lá mềm, lọc nước cho hết vỏ tép
c19|Canh hẹ đậu hũ||he,dam_dau|r:Hẹ=80g,t:Đậu hũ=0.5c,t:Thịt nạc bằm=25g||Đậu hũ dầm nát với thịt, hẹ cắt vụn
c21|Canh chua bông súng|8-12|bongsung,dam_ca|r:Bông súng=110g,t:Khúc đuôi cá lóc=60g,r:Cà chua=40g,k:Me, r:Ngò om||Cà chua tán, cá gỡ sạch xương, bỏ bông súng vì sợi dai
c24|Canh chua gà lá giang||lagiang,dam_ga|t:Gà ta chặt miếng=80g,r:Lá giang=50g,r:Cà chua=50g,r:Sả, r:Ngò gai|Vò sơ lá giang cho ra chất chua; Xào gà với sả, cho nước nấu 20 phút; Thả lá giang và cà chua nấu 5 phút, nêm rồi rắc ngò gai|Xé nhỏ thịt gà, kiểm kỹ xương, trộn cà chua tán, không lấy lá
c25|Canh đu đủ nấu thịt||dudu,dam_heo|r:Đu đủ hườm=170g,t:Thịt nạc bằm=35g,r:Hành lá||Đu đủ mềm tán nhuyễn với thịt, bé ăn rất dễ
c28|Canh chua rau nhút nấu tôm|5-12|raunhut,dam_tom|r:Rau nhút=110g,t:Tôm thẻ=40g,r:Cà chua=40g,k:Me||Cà chua, tôm bằm nhuyễn. Rau nhút dai, đừng cho bé ăn
c32|Canh cải xanh cá thác lác||caixanh,dam_ca|r:Cải bẹ xanh=170g,t:Chả cá thác lác=40g,r:Gừng||Chả cá cắt nhỏ, cải lấy lá bằm nhuyễn
c33|Canh rau má thịt bằm||rauma,dam_heo|r:Rau má=130g,t:Thịt nạc bằm=35g||Bằm thật nhuyễn rau má, nấu kỹ với thịt, cho ăn ít một
c34|Canh mướp nấu nấm rơm thịt bằm||muop,namrom,dam_heo|r:Mướp=140g,r:Nấm rơm=40g,t:Thịt nạc bằm=30g,r:Hành lá||Mướp và nấm nấu mềm, bằm nhỏ với thịt
c35|Canh củ cải trắng thịt bằm||cucai,dam_heo|r:Củ cải trắng=170g,t:Thịt nạc bằm=35g,r:Hành lá||Củ cải nấu nhừ, tán nhuyễn với thịt
c37|Canh xà lách son thịt bằm||xalachson,dam_heo|r:Xà lách son=160g,t:Thịt nạc bằm=35g,r:Hành lá||Lấy lá non bằm nhỏ, nấu kỹ thêm 5 phút với thịt
c38|Canh xà lách son nấu tôm khô||xalachson,dam_tom|r:Xà lách son=170g,k:Tôm khô=8g,r:Hành lá||Lấy lá non bằm nhỏ nấu mềm, bỏ tôm khô, thêm chút đậu hũ dầm nát
c36|Canh bí rợ nấu tôm khô nước cốt dừa||bido,dam_tom|r:Bí đỏ=170g,k:Tôm khô=5g,t:Đậu hũ=0.3c,k:Nước cốt dừa|Ngâm tôm khô cho nở, nấu 10 phút lấy nước ngọt; Cho bí vô nấu mềm; Cho đậu hũ, rưới ít nước cốt dừa rồi tắt bếp|Bí đỏ và đậu hũ tán nhuyễn, bỏ tôm khô
`);
// Ngày rằm, mùng một nếu nhà bật ăn chay
const CHAY = {
  man: doc('chay', `
ch1|Đậu hũ kho nấm rơm chay||namrom|t:Đậu hũ=2.4c,r:Nấm rơm=80g,k:Nước tương, k:Tiêu||Đậu hũ tán mềm, lấy ra trước khi nêm
ch2|Đậu hũ sốt cà, mì căn|||t:Đậu hũ=2c,t:Mì căn=50g,r:Cà chua=70g||Đậu hũ tán với cà chua, bỏ mì căn vì dai
ch3|Mì căn xào sả ớt, đậu hũ chiên|||t:Mì căn=70g,t:Đậu hũ=1.6c,r:Sả, r:Ớt||Đậu hũ hấp riêng, dầm nát với cơm
`),
  canh: doc('canh', `
cc1|Canh kiểm||bido,khoailang|r:Bí đỏ=90g,r:Khoai lang=70g,t:Đậu hũ=0.5c,k:Nước cốt dừa, k:Đậu phộng giã=8g|Cắt bí, khoai lang miếng vừa ăn; Nấu với nước vừa ngập tới khi mềm; Cho đậu hũ chiên, nước cốt dừa, nêm nhạt; Rắc đậu phộng giã khi ăn|Bí và khoai tán nhuyễn, không lấy đậu phộng nguyên hạt
cc2|Canh chua chay||bacha,dauba|r:Bạc hà=60g,r:Đậu bắp=40g,r:Cà chua=50g,r:Khóm=40g,t:Đậu hũ=0.6c,k:Me||Cà chua, đậu hũ tán mềm
cc3|Canh bầu nấu nấm rơm||bau|r:Bầu=170g,r:Nấm rơm=40g,t:Đậu hũ=0.5c||Bầu nấu mềm cắt nhỏ, đậu hũ dầm nát
`),
};
// Trái cây: tên | tháng ngon | gam một người | cho em bé
const QUA = `Chuối|1-12|130|Bé ăn được liền, dầm hoặc cắt miếng nhỏ
Đu đủ chín|1-12|180|Cắt nhỏ, bỏ sạch hột
Ổi|1-12|150|Bỏ hột, bào mỏng, vì ổi cứng dễ hóc
Thanh long|1-12|180|Cắt miếng nhỏ, mềm dễ ăn
Cam|10-2|180|Lột màng, bỏ hột, cắt nhỏ
Quýt|11-2|160|Lột màng, bỏ hột, cắt nhỏ
Vú sữa|11-3|180|Chỉ lấy ruột mềm, bỏ hột
Dưa hấu|12-4|220|Bỏ hết hột, cắt miếng nhỏ
Sa bô chê|11-3|140|Lấy ruột mềm, bỏ hột
Xoài|3-6|170|Lấy phần thật chín, cắt nhỏ
Mận|3-5|140|Bỏ hột, bào mỏng vì mận giòn dễ hóc
Chôm chôm|5-8|180|Trơn dễ hóc: gỡ thịt khỏi hột, xé thật nhỏ
Măng cụt|5-7|200|Bỏ hột, xé nhỏ
Nhãn|6-8|150|Trơn dễ hóc: gỡ thịt khỏi hột, xé thật nhỏ
Bơ|5-8|120|Dầm với chút sữa, bé rất dễ ăn`.split('\n').map(l => { const [n, th, q, be] = l.split('|'), [a, b] = th.split('-').map(Number), thang = []; for (let i = a; ; i = i % 12 + 1) { thang.push(i); if (i === b) break; } return { n, thang, q: +q, be }; });
const PHU = ['Sữa chua không đường với chuối dầm', 'Khoai lang hấp tán mềm', 'Bánh mì mềm xé nhỏ với trứng chín kỹ', 'Đu đủ chín cắt nhỏ', 'Bí đỏ hấp dầm sữa', 'Cháo loãng với lòng đỏ trứng chín', 'Đậu hũ non hấp dầm trái cây'];
// Đạm (gam) trong 100 gam mua về, đã trừ xương, vỏ. Loại đếm theo cái thì tính một cái. Số làm tròn để ước lượng, không phải số đo.
const DAM = [[/^Trứng gà/, 6.5], [/^Đậu hũ/, 11], [/phi lê/, 18], [/^Chả cá/, 15], [/^Cá linh$/, 14], [/^Cá rô( đồng)?$/, 8], [/^Cá ngừ/, 20], [/^Lươn/, 12], [/^Ếch/, 11], [/^Cá thu/, 17], [/^(Đầu|Khúc đuôi)/, 8], [/^Cá /, 10.5], [/^Tôm|^Tép/, 12], [/^Mực/, 14], [/^Cua/, 5], [/^Sườn/, 11], [/^Thịt ba rọi/, 15], [/^(Gà|Đùi gà)/, 11.5], [/^Thịt cốt lết/, 16], [/^Mì căn/, 20], [/^(Thịt|Bắp bò)/, 19.5]];
