// Kho món cho phần "Cơm nhà hôm nay". Mỗi dòng một món, các phần cách nhau bằng dấu |
// mã | tên | tháng có ngon (trống = quanh năm) | rau, củ chính (để món trong ngày không trùng) | đi chợ | cách nấu, các bước cách nhau bằng dấu ; | phần cho em bé
// Đi chợ: nhóm:tên=lượng cho MỘT người trong cả ngày (hai bữa). g là gam, c là cái, trái, miếng. Không ghi lượng thì chỉ nhắc tên.
// Nhóm: t thịt cá, r rau củ, k đồ khô và gia vị. Đạm trong thịt cá tính theo bảng DAM ở dưới.
// Chỉ thêm món vào cuối mỗi nhóm, không đổi mã, vì món nhà đã chọn ghi theo mã.
const doc = (loai, s) => s.trim().split('\n').map(l => {
  const [id, n, th, x, mua, lam, be] = l.split('|').map(v => v.trim());
  const thang = !th ? null : th.split(',').flatMap(r => { const [a, b] = r.split('-').map(Number); if (b == null) return [a]; const o = []; for (let i = a; ; i = i % 12 + 1) { o.push(i); if (i === b) return o; } });
  return { id, n, loai, thang, x: x ? x.split(',') : [], mua: mua.split(',').map(m => { const [, g, t, q, u] = m.trim().match(/^([trk]):([^=]+?)(?:=([\d.]+)(g|c))?$/); return { g, t, q: q ? +q : null, u }; }), lam: lam.split(';').map(v => v.trim()), be };
});
const MONAN = [
  // Cá đồng, cá nuôi
  ...doc('ca', `
ca1|Cá lóc kho tộ|||t:Cá lóc=210g,k:Nước màu, k:Tiêu, r:Hành lá, r:Ớt|Ướp cá với hành, tiêu, chút nước mắm 20 phút; Kho lửa nhỏ tới khi nước sánh; Nêm nhạt tay, ai cần mặn thì chấm thêm|Lấy khúc cá luộc riêng trước khi kho, gỡ thịt, sờ lại từng miếng cho hết xương, tán với cơm nát
ca2|Cá điêu hồng hấp gừng hành|||t:Cá điêu hồng=250g,r:Gừng, r:Hành lá, k:Nước tương|Khía cá, nhét gừng vô bụng cho bớt tanh; Hấp 15 tới 20 phút, thịt cá trắng đục là chín; Rắc hành, chan nước hấp|Gỡ phần thịt lưng, sờ kỹ cho hết xương, tán với cơm, không chan nước tương
ca3|Cá rô phi sốt cà chua|||t:Cá rô phi=250g,r:Cà chua=60g,r:Hành lá, r:Tỏi|Áp chảo cá với ít dầu cho săn hai mặt; Xào cà chua thành sốt, thả cá vô rim 10 phút|Gỡ thịt cá phi lê, bỏ da và xương, trộn cà chua nấu mềm
ca4|Cá hú kho thơm|||t:Cá hú cắt khoanh=210g,r:Thơm=50g,k:Tiêu, r:Hành lá, r:Ớt|Ướp cá 20 phút; Lót thơm dưới nồi, xếp cá lên, kho lửa nhỏ 30 phút; Hớt bớt mỡ nổi trên mặt|Luộc riêng một khúc, gỡ thịt bỏ mỡ và xương, tán với cơm nát
ca5|Cá basa kho tiêu|||t:Cá basa cắt khoanh=200g,k:Tiêu, k:Nước màu, r:Hành lá|Rửa cá với chanh và muối cho bớt nhớt; Kho lửa nhỏ 30 phút, hớt mỡ nổi|Luộc riêng một khúc, gỡ thịt sạch xương, không lấy phần kho tiêu
ca6|Cá lóc hấp bầu|||t:Cá lóc=230g,r:Bầu=150g,r:Hành lá, r:Gừng, k:Nấm mèo=2g|Khoét ruột bầu, đặt cá vô; Hấp 30 tới 35 phút; Rắc hành, ăn với bánh tráng hoặc cơm|Bầu hấp mềm tán nhuyễn, thêm thịt cá đã sờ hết xương
ca7|Cá chép om cà chua thì là|||t:Cá chép=260g,r:Cà chua=60g,r:Thì là, r:Hành lá|Áp chảo cá cho săn; Om với cà chua và nước xâm xấp 20 phút; Cho thì là vô cuối cùng|Cá chép nhiều xương dăm, đừng cho bé ăn cá. Lấy nước om với trứng gà luộc chín tán nhỏ
ca8|Cá trê kho gừng|||t:Cá trê=210g,r:Gừng, r:Hành lá, k:Tiêu|Làm sạch nhớt cá bằng muối và giấm; Kho với gừng thái sợi 30 phút, nêm nhạt|Gỡ thịt lưng, sờ kỹ xương, tán với cơm. Lấy ra trước khi nêm
ca9|Chả cá thác lác hấp trứng|||t:Chả cá thác lác=110g,t:Trứng gà=0.8c,r:Hành lá, k:Nấm mèo=2g|Trộn chả cá, trứng, nấm băm; Hấp 20 phút; Quét lòng đỏ, hấp thêm 3 phút|Rất hợp cho bé: chả mềm, không xương. Cắt nhỏ bằng hạt bắp. Chả mua sẵn có muối nên ăn ít thôi
ca10|Cá linh kho lạt|9-11||t:Cá linh=190g,r:Thơm=40g,r:Ớt, r:Hành lá|Chọn cá non, làm sạch ruột; Kho lửa nhỏ, nước xâm xấp, nêm nhạt|Cá linh nhiều xương nhỏ, đừng cho bé ăn. Bé ăn trứng hấp thay
`),
  // Thịt heo
  ...doc('heo', `
heo1|Thịt kho trứng|||t:Thịt đùi heo=110g,t:Trứng gà=1c,k:Nước dừa tươi=0.25c,r:Hành tím|Ướp thịt 30 phút; Kho với nước dừa 60 phút; Thả trứng luộc vô 20 phút cuối; Hớt mỡ trước khi ăn|Tán nửa trứng luộc và ít thịt nạc xé nhỏ, lấy ra trước khi nêm
heo2|Thịt nạc rim tôm khô|||t:Thịt nạc heo=130g,k:Tôm khô=6g,r:Hành tím, k:Tiêu|Ngâm tôm khô cho nở, xả nước cho bớt mặn; Rim thịt với tôm lửa nhỏ 20 phút|Lấy thịt nạc băm nhuyễn nấu với cháo hoặc cơm nát, bỏ tôm khô
heo3|Khổ qua nhồi thịt kho||khoqua|t:Thịt nạc xay=110g,r:Khổ qua=100g,k:Nấm mèo=2g,r:Hành lá|Nhồi thịt với nấm vô khổ qua; Kho lửa nhỏ 30 phút tới khi mềm|Lấy phần nhân thịt, viên nhỏ, hấp riêng không nêm
heo4|Sườn non rim chua ngọt|||t:Sườn non=210g,r:Cà chua=40g,r:Hành tây=30g,r:Tỏi|Chần sườn cho sạch; Rim với cà chua 40 phút tới khi mềm, đừng để nhiều đường|Hầm riêng một miếng cho mềm, gỡ thịt khỏi xương, xé thật nhỏ
heo5|Thịt luộc chấm mắm nêm hoặc nước mắm||dualeo|t:Thịt đùi heo=140g,r:Dưa leo=60g,r:Rau sống=40g|Luộc thịt với hành tím 30 phút; Để nguội mới xắt cho đẹp; Để chén mắm riêng, chấm nhẹ tay|Xé nhỏ phần nạc, xắt ngang thớ, trộn cơm nát với nước luộc
heo6|Đậu hũ nhồi thịt sốt cà|||t:Thịt nạc xay=80g,t:Đậu hũ=1c,r:Cà chua=60g,r:Hành lá|Nhồi thịt vô đậu hũ; Áp chảo ít dầu; Rim với cà chua 15 phút|Đậu hũ mềm tán với nhân thịt, trộn cơm. Món này bé ăn rất dễ
heo7|Thịt băm chưng trứng|||t:Thịt nạc xay=80g,t:Trứng gà=1.2c,k:Nấm mèo=2g,k:Bún tàu=8g|Trộn thịt, trứng, nấm, bún tàu; Chưng cách thủy 30 phút, thử tăm thấy khô là chín|Để riêng một chén nhỏ không nêm, chưng chung nồi, cắt bún tàu thật ngắn
heo8|Thịt kho củ cải|11-3|cucai|t:Thịt đùi heo=130g,r:Củ cải trắng=120g,r:Hành lá, k:Tiêu|Kho thịt trước 30 phút; Cho củ cải vô kho thêm 25 phút cho thấm|Củ cải kho mềm tán nhuyễn với thịt nạc, lấy ra trước khi nêm
`),
  // Gà
  ...doc('ga', `
ga1|Gà kho gừng|||t:Gà ta chặt miếng=230g,r:Gừng, r:Hành lá, k:Tiêu|Bỏ bớt da; Ướp 20 phút; Kho với gừng 35 phút lửa nhỏ|Xé nhỏ phần ức, kiểm lại xương vụn vì gà chặt hay lẫn xương
ga2|Gà hấp hành|||t:Gà ta nguyên con=250g,r:Hành lá, r:Gừng, r:Rau răm|Xát gừng và chút muối; Hấp 35 tới 40 phút, chọc đũa thấy nước trong là chín; Xé hoặc chặt|Xé ức gà thật nhỏ, trộn cơm với nước hấp
ga3|Gà kho sả nghệ|||t:Gà ta chặt miếng=230g,r:Sả, r:Nghệ, r:Ớt|Bỏ bớt da; Ướp sả nghệ 20 phút; Kho 35 phút|Lấy miếng ức luộc riêng trước khi ướp, xé nhỏ
ga4|Gà nấu nấm và cà rốt||carot|t:Đùi gà=230g,r:Cà rốt=60g,r:Nấm rơm=50g,r:Hành tây=30g|Xào gà cho săn; Hầm với cà rốt 30 phút; Cho nấm vô 10 phút cuối|Cà rốt hầm nhừ tán nhuyễn, thêm gà xé nhỏ
ga5|Gỏi gà bắp cải|11-3|bapcai|t:Gà ta nguyên con=240g,r:Bắp cải=120g,r:Hành tây=30g,r:Rau răm, r:Chanh, k:Đậu phộng|Luộc gà 35 phút, giữ nước nấu canh; Xé thịt; Trộn với bắp cải bào ngay trước bữa ăn cho giòn|Xé gà thật nhỏ, trộn cháo nấu bằng nước luộc. Không cho bé ăn đậu phộng nguyên hạt và rau sống sợi dài
`),
  // Tôm, trứng, đậu hũ
  ...doc('khac', `
kh1|Tôm rim thịt nạc|||t:Tôm thẻ=110g,t:Thịt nạc heo=70g,r:Hành lá, r:Tỏi|Cắt râu, rút chỉ tôm; Rim thịt trước 10 phút, cho tôm vô thêm 7 phút|Lột sạch vỏ, băm nhuyễn tôm với thịt. Lần đầu ăn tôm thì cho một chút rồi coi có nổi mẩn không
kh2|Trứng chiên thịt băm|||t:Trứng gà=1.6c,t:Thịt nạc xay=60g,r:Hành lá|Đánh trứng với thịt, hành; Chiên ít dầu, lửa vừa, chín kỹ hai mặt|Cắt nhỏ bằng hạt bắp, để riêng một phần không nêm
kh3|Đậu hũ kho nấm rơm|||t:Đậu hũ=2c,t:Trứng gà=0.8c,r:Nấm rơm=70g,k:Tiêu, r:Hành lá|Áp chảo đậu hũ cho vàng; Kho với nấm và trứng luộc 20 phút|Đậu hũ mềm tán với lòng đỏ trứng, trộn cơm nát
kh4|Tôm hấp nước dừa|||t:Tôm thẻ=200g,k:Nước dừa tươi=0.2c,r:Sả, k:Muối tiêu chanh|Rút chỉ tôm; Hấp với nước dừa 7 phút, tôm đỏ đều là chín|Lột vỏ, băm thật nhuyễn. Lần đầu ăn tôm thì cho một chút rồi coi có nổi mẩn không
kh5|Trứng hấp nấm và cà rốt||carot|t:Trứng gà=1.6c,t:Thịt nạc xay=50g,r:Cà rốt=30g,k:Nấm mèo=2g|Bào nhuyễn cà rốt; Trộn hết rồi hấp 25 phút, lau nắp cho nước khỏi nhỏ xuống|Rất hợp cho bé, xúc bằng muỗng được. Để riêng một chén không nêm
`),
  // Bò, mực, cá biển: bữa đổi món. Ai không ăn thì có món riêng.
  ...doc('doi', `
bo1|Bò xào bông cải|11-3|bongcai|t:Thịt bò=100g,r:Bông cải=120g,r:Tỏi|Ướp bò 10 phút; Xào bò lửa lớn vừa chín, trút ra; Xào bông cải rồi trộn lại|Bò băm nhuyễn nấu kỹ, bông cải hấp mềm tán nhỏ
bo2|Bò kho cà rốt||carot|t:Bắp bò hoặc nạm=125g,r:Cà rốt=90g,r:Sả, k:Gói gia vị bò kho|Ướp 30 phút; Hầm 90 phút, cho cà rốt vô 25 phút cuối|Lấy bò hầm nhừ xé thật nhỏ với cà rốt tán, phần chưa nêm
bo3|Bò xào hành tây và cà chua|||t:Thịt bò=110g,r:Hành tây=70g,r:Cà chua=60g,r:Tỏi|Xào bò lửa lớn, trút ra; Xào hành tây, cà chua; Trộn lại rồi tắt bếp|Bò băm nhuyễn, nấu kỹ với cà chua thành sốt trộn cơm
bo4|Bò nấu đậu trắng khoai tây||khoaitay|t:Thịt bò=110g,r:Khoai tây=90g,k:Đậu trắng=20g,r:Cà chua=40g|Ngâm đậu từ tối; Hầm bò với đậu 70 phút; Cho khoai vô 20 phút cuối|Khoai và bò tán nhuyễn. Đậu phải tán nát, không để nguyên hạt
muc1|Mực xào thơm và cần|||t:Mực=130g,r:Thơm=60g,r:Cần tây=40g,r:Hành tây=30g,r:Tỏi|Làm sạch, khía mực; Xào lửa lớn 3 phút, lâu quá là dai; Cho rau vô cuối|Mực dai dễ hóc, đừng cho bé ăn. Bé ăn món riêng của bà với canh
muc2|Mực nhồi thịt sốt cà|||t:Mực=100g,t:Thịt nạc xay=60g,r:Cà chua=60g,k:Nấm mèo=2g|Nhồi thịt vô mực, đừng đầy quá; Hấp 10 phút; Rim với cà chua 10 phút|Chỉ lấy nhân thịt, băm nhỏ. Mực dai dễ hóc, đừng cho bé ăn
bien1|Cá thu sốt cà chua|||t:Cá thu cắt khoanh=130g,r:Cà chua=70g,r:Hành lá, r:Tỏi|Áp chảo cá cho vàng; Rim với cà chua 10 phút|Gỡ thịt cá, sờ kỹ xương, trộn sốt cà chưa nêm
bien2|Cá bạc má kho cà|||t:Cá bạc má=210g,r:Cà chua=60g,r:Hành lá, k:Tiêu|Chần cá với gừng cho bớt tanh; Kho cà chua 25 phút, nêm nhạt|Gỡ thịt lưng, bỏ phần sậm, sờ kỹ xương, tán với cơm
`),
];
// Món nhỏ nấu riêng cho người không ăn được món chính. Lượng cho một người ăn hai bữa.
const RIENG = doc('rieng', `
ri1|Cá lóc kho tộ nồi nhỏ|||t:Cá lóc=230g,k:Tiêu, r:Hành lá|Ướp 15 phút, kho lửa nhỏ 25 phút, nêm nhạt|Lấy khúc cá luộc riêng, gỡ sạch xương, tán với cơm nát
ri2|Thịt nạc hấp trứng|||t:Thịt nạc xay=80g,t:Trứng gà=1c,k:Nấm mèo=2g|Trộn đều, hấp 25 phút trong chén nhỏ|Xúc vài muỗng phần chưa nêm, tán mềm
ri3|Tôm rim nhạt|||t:Tôm thẻ=200g,r:Tỏi, r:Hành lá|Rút chỉ, rim ít dầu 7 phút|Lột vỏ, băm nhuyễn một con
ri4|Đùi gà kho gừng|||t:Đùi gà=230g,r:Gừng, r:Hành lá|Bỏ da, kho với gừng 30 phút|Xé nhỏ phần nạc, kiểm lại xương
ri5|Đậu hũ nhồi thịt hấp|||t:Đậu hũ=2c,t:Thịt nạc xay=70g,r:Hành lá|Nhồi thịt, hấp 15 phút, chan chút nước tương nhạt|Tán mềm một miếng, không chan nước tương
ri6|Cá điêu hồng phi lê áp chảo|||t:Cá điêu hồng phi lê=150g,r:Gừng, r:Hành lá|Ướp gừng, áp chảo ít dầu mỗi mặt 4 phút|Gỡ nhỏ, sờ kỹ xương, tán với cơm
`);
const CANH = doc('canh', `
c1|Canh chua cá lóc||bacha,dam_ca|t:Đầu và khúc đuôi cá lóc=70g,r:Bạc hà=50g,r:Đậu bắp=40g,r:Cà chua=40g,r:Thơm=30g,r:Giá=30g,k:Me, r:Ngò om|Nấu nước me; Thả cá, hớt bọt; Cho rau vô sau cùng, tắt bếp rồi mới thả ngò om|Cà chua và đậu bắp nấu mềm tán nhỏ, chan nước lấy ra trước khi nêm
c2|Canh bí đỏ thịt băm||bido,dam_heo|r:Bí đỏ=160g,t:Thịt nạc xay=30g,r:Hành lá|Nấu thịt trước, hớt bọt; Cho bí vô 12 phút|Bí đỏ tán nhuyễn với thịt, món bé hay ăn hết nhất
c3|Canh bầu nấu tôm||bau,dam_tom|r:Bầu=180g,t:Tôm thẻ=35g,r:Hành lá|Giã sơ tôm; Nước sôi thả tôm, rồi bầu, nấu 5 phút|Bầu nấu mềm cắt nhỏ, tôm băm nhuyễn
c4|Canh cải ngọt thịt băm||caingot,dam_heo|r:Cải ngọt=170g,t:Thịt nạc xay=30g,r:Gừng|Nấu thịt trước; Thả cải, sôi lại là tắt bếp|Lấy phần lá non, băm nhỏ, nấu thêm 5 phút cho mềm
c5|Canh mồng tơi mướp nấu tôm||mongtoi,muop,dam_tom|r:Mồng tơi=110g,r:Mướp=80g,t:Tôm thẻ=35g|Nấu tôm trước; Cho mướp rồi mồng tơi, sôi lại là tắt|Băm nhỏ rau, mướp cắt vụn, dễ nuốt
c6|Canh khoai mỡ tôm thịt|10-2|khoaimo,dam_tom|r:Khoai mỡ=130g,t:Tôm thẻ=30g,r:Ngò gai, r:Ngò om|Nạo khoai mỡ; Nước tôm sôi thì cho khoai, khuấy đều 10 phút|Khoai mỡ sền sệt rất hợp cho bé, lấy ra trước khi nêm
c7|Canh cải xanh cá rô||caixanh,dam_ca|r:Cải bẹ xanh=170g,t:Cá rô=70g,r:Gừng|Luộc cá, gỡ thịt, lọc nước bỏ xương; Nấu sôi lại, thả cải và gừng|Cá rô nhiều xương dăm. Bé chỉ ăn cải băm nhỏ với nước đã lọc
c8|Canh rau ngót thịt băm||raungot,dam_heo|r:Rau ngót=120g,t:Thịt nạc xay=35g|Vò nhẹ lá; Nấu thịt trước, thả rau 5 phút|Băm thật nhuyễn lá, nấu kỹ với thịt
c9|Canh củ dền cà rốt khoai tây||carot,khoaitay,dam_heo|r:Củ dền=50g,r:Cà rốt=60g,r:Khoai tây=60g,t:Thịt nạc heo=40g|Hầm thịt 30 phút; Cho củ vô 20 phút|Củ hầm nhừ tán nhuyễn, bé tự xúc được
c10|Canh chua bông điên điển cá linh|9-11|diendien,dam_ca|t:Cá linh=70g,r:Bông điên điển=90g,r:Cà chua=40g,r:Thơm=30g,k:Me, r:Ngò om|Nấu nước me sôi, thả cá 5 phút; Cho bông vô rồi tắt bếp liền|Cá linh nhiều xương, đừng cho bé ăn. Bé ăn cà chua và nước với cơm
c11|Canh chua bông so đũa nấu tôm|9-1|sodua,dam_tom|r:Bông so đũa=90g,t:Tôm thẻ=40g,r:Cà chua=40g,k:Me, r:Ngò om|Bỏ nhụy bông cho bớt đắng; Nấu nước me với tôm; Thả bông, sôi lại là tắt|Cà chua, tôm băm nhuyễn, nước chan lấy ra trước khi nêm
c12|Canh khổ qua nhồi cá thác lác||khoqua,dam_ca|r:Khổ qua=140g,t:Chả cá thác lác=40g,r:Hành lá|Nhồi chả vô khổ qua; Hầm 25 phút|Chỉ lấy nhân cá, cắt nhỏ. Khổ qua đắng, bé chưa ăn thì thôi
c13|Canh cải thảo nấu thịt viên|11-3|caithao,dam_heo|r:Cải thảo=170g,t:Thịt nạc xay=35g,r:Hành lá|Viên thịt thả vô nước sôi; Cho cải thảo 6 phút|Cải thảo nấu mềm băm nhỏ, dầm viên thịt ra
c14|Canh su hào cà rốt nấu thịt nạc|11-3|suhao,carot,dam_heo|r:Su hào=100g,r:Cà rốt=50g,t:Thịt nạc heo=35g|Hầm thịt 25 phút; Cho củ vô 15 phút|Củ nấu nhừ, tán nhuyễn
c15|Canh rau dền nấu tôm||rauden,dam_tom|r:Rau dền=160g,t:Tôm thẻ=35g,r:Tỏi|Giã tôm, nấu sôi; Thả rau 4 phút|Băm nhỏ lá dền, thêm tôm băm nhuyễn
c16|Canh bí đao nấu tôm||bidao,dam_tom|r:Bí đao=180g,t:Tôm thẻ=35g,r:Hành lá|Nấu tôm trước; Cho bí đao 8 phút, trong là chín|Bí đao mềm cắt vụn, tôm băm nhuyễn
c17|Canh tập tàng nấu tép|5-11|taptang,dam_tom|r:Rau tập tàng=160g,t:Tép=35g|Tép rửa sạch, giã sơ; Nước sôi thả rau, vừa chín là tắt|Băm nhỏ lá mềm, lọc nước cho hết vỏ tép
c18|Canh cua đồng rau đay mướp|5-10|rauday,muop,dam_cua|t:Cua đồng xay=60g,r:Rau đay=100g,r:Mướp=80g|Lọc cua xay lấy nước; Nấu lửa nhỏ cho gạch nổi; Thả rau|Rau băm nhỏ với gạch cua, lọc kỹ vỏ. Lần đầu cho ăn thử một chút
c19|Canh hẹ đậu hũ||he,dam_dau|r:Hẹ=70g,t:Đậu hũ=0.5c,t:Thịt nạc xay=25g|Nấu thịt trước; Cho đậu hũ, rồi hẹ, sôi lại là tắt|Đậu hũ dầm nát với thịt, hẹ cắt vụn
c20|Canh súp lơ cà rốt nấu thịt|11-3|bongcai,carot,dam_heo|r:Bông cải=110g,r:Cà rốt=50g,t:Thịt nạc heo=35g|Hầm thịt 25 phút; Cho cà rốt 10 phút, bông cải 5 phút|Bông cải, cà rốt hấp mềm tán nhỏ
c21|Canh bông súng nấu chua|8-12|bongsung,dam_ca|r:Bông súng=110g,t:Khúc đuôi cá lóc=60g,r:Cà chua=40g,k:Me, r:Ngò om|Tước vỏ bông súng; Nấu nước me với cá; Cho bông súng vô cuối|Cà chua tán, cá gỡ sạch xương, bỏ bông súng vì sợi dai
c22|Canh rong biển đậu hũ cà rốt||rongbien,carot,dam_dau|r:Cà rốt=60g,k:Rong biển khô=3g,t:Đậu hũ=0.6c,t:Thịt nạc xay=25g|Ngâm rong biển, xả cho bớt mặn; Nấu thịt trước, cho cà rốt 8 phút, rồi đậu hũ và rong biển 5 phút|Đậu hũ dầm với thịt, rong biển cắt thật vụn, ít thôi
`);
const RAU = doc('rau', `
r1|Rau muống xào tỏi||raumuong|r:Rau muống=170g,r:Tỏi|Chần nhanh; Xào lửa lớn 2 phút, ít dầu|Lấy lá non luộc mềm, băm nhỏ
r2|Rau muống luộc||raumuong|r:Rau muống=180g,r:Chanh|Nước sôi già mới thả rau; Vớt ra, vắt chanh vô nước luộc làm nước chan|Lá luộc mềm băm nhỏ
r3|Đậu que xào||dauque|r:Đậu que=150g,r:Tỏi|Tước xơ; Chần rồi xào 4 phút|Hấp thật mềm, cắt vụn
r4|Cải thìa xào nấm||caithia|r:Cải thìa=150g,r:Nấm rơm=30g,r:Tỏi|Xào nấm trước, cho cải vô 2 phút|Phần lá nấu mềm, băm nhỏ
r5|Bông cải luộc|11-3|bongcai|r:Bông cải=160g|Luộc 4 phút cho còn giòn|Hấp mềm, bé cầm tay ăn được
r6|Mướp xào giá||muop|r:Mướp=110g,r:Giá=60g,r:Hành lá|Xào mướp trước, cho giá vô cuối|Mướp mềm cắt nhỏ, giá cắt vụn nấu chín kỹ
r7|Bắp cải luộc|11-3|bapcai|r:Bắp cải=170g|Luộc 5 phút; nước luộc chan cơm được|Nấu mềm, băm nhỏ
r8|Rau lang luộc||raulang|r:Đọt rau lang=170g|Luộc 3 phút, vớt ra để ráo|Lá non luộc mềm băm nhỏ
r9|Khổ qua xào trứng||khoqua|r:Khổ qua=110g,t:Trứng gà=0.4c|Xào khổ qua 4 phút; Đổ trứng vô, đảo chín kỹ|Lấy phần trứng chín kỹ
r10|Su su xào cà rốt||susu,carot|r:Su su=110g,r:Cà rốt=40g,r:Tỏi|Thái sợi; Xào 5 phút|Nấu mềm, băm nhỏ
r11|Dưa leo và rau sống||dualeo|r:Dưa leo=110g,r:Rau sống=60g|Rửa từng lá dưới vòi nước, ngâm rồi rửa lại|Dưa leo gọt vỏ, bỏ hột, bào mỏng. Bé chưa ăn rau sống
r12|Đậu bắp luộc||dauba|r:Đậu bắp=150g|Luộc nguyên trái 4 phút rồi mới cắt cho đỡ nhớt|Luộc mềm, cắt vụn, nhớt nên dễ nuốt
r13|Bông bí xào tỏi|5-11|bongbi|r:Bông bí=140g,r:Tỏi|Bỏ nhụy; Xào lửa lớn 2 phút|Nấu mềm, băm nhỏ
r14|Cải ngồng xào tỏi|11-3|caingong|r:Cải ngồng=170g,r:Tỏi|Chần nhanh; Xào 2 phút|Lấy lá, nấu mềm băm nhỏ
r15|Cà tím nướng mỡ hành||catim|r:Cà tím=170g,r:Hành lá|Nướng hoặc hấp mềm, lột vỏ; Rưới hành phi ít dầu|Ruột cà tím mềm, tán nhuyễn
r16|Bông điên điển xào tép|9-11|diendien|r:Bông điên điển=110g,t:Tép=15g,r:Tỏi|Xào tép chín; Cho bông vô đảo 1 phút|Nấu mềm, băm nhỏ, bỏ tép còn vỏ
r17|Rau nhút, bông súng chấm kho|8-12|bongsung|r:Bông súng=90g,r:Rau nhút=60g|Rửa kỹ nhiều nước; chần sơ nước sôi rồi mới ăn|Bé chưa ăn món này, thay bằng rau trong canh
`);
// Ngày rằm, mùng một nếu nhà bật ăn chay
const CHAY = {
  man: doc('chay', `
ch1|Đậu hũ kho nấm rơm, nước tương|||t:Đậu hũ=2.4c,r:Nấm rơm=80g,k:Nước tương, k:Tiêu|Áp chảo đậu hũ; Kho với nấm 20 phút, nêm nhạt|Đậu hũ tán mềm, lấy ra trước khi nêm
ch2|Đậu hũ sốt cà, mì căn|||t:Đậu hũ=2c,t:Mì căn=50g,r:Cà chua=70g|Áp chảo đậu hũ; Rim với cà chua 15 phút|Đậu hũ tán với cà chua, bỏ mì căn vì dai
`),
  canh: doc('canh', `
cc1|Canh bí đỏ đậu phộng||bido|r:Bí đỏ=160g,k:Đậu phộng giã=12g|Hầm đậu phộng 30 phút; Cho bí vô 12 phút|Bí đỏ tán nhuyễn, không lấy đậu phộng nguyên hạt
cc2|Canh chua chay||bacha|r:Bạc hà=60g,r:Đậu bắp=40g,r:Cà chua=50g,r:Thơm=40g,t:Đậu hũ=0.6c,k:Me|Nấu nước me; Cho đậu hũ, rồi rau|Cà chua, đậu hũ tán mềm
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
const DAM = [[/^Trứng gà/, 6.5], [/^Đậu hũ/, 11], [/phi lê/, 18], [/^Chả cá/, 15], [/^Cá linh$/, 14], [/^Cá rô$/, 8], [/^Cá thu/, 17], [/^(Đầu|Khúc đuôi)/, 8], [/^Cá /, 10.5], [/^Tôm|^Tép/, 12], [/^Mực/, 14], [/^Cua/, 5], [/^Sườn/, 11], [/^(Gà|Đùi gà)/, 11.5], [/^Mì căn/, 20], [/^(Thịt|Bắp bò)/, 19.5]];
