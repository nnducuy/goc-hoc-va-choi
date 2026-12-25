// Kho nội dung. Mỗi dòng câu hỏi: câu hỏi | đáp án đúng | sai | sai | sai | giải thích
// Chỉ thêm câu mới vào CUỐI mỗi chủ đề, vì lịch ôn lại ghi nhớ theo số thứ tự câu.
const SUBJ = {
  toan: 'Toán', anh: 'Tiếng Anh', khtn: 'Khoa học tự nhiên', van: 'Ngữ văn', sudia: 'Lịch sử và Địa lí', logic: 'Đố tư duy',
};
// from: ngày mở mặc định (MM-DD) theo năm học. Không có from = đã học từ học kì 1. Ba mẹ bật tắt lại được.
const TOPICS = {
  k: [
    ['t7huuti', 'toan', 'Số hữu tỉ'], ['t7luythua', 'toan', 'Lũy thừa của số hữu tỉ'], ['t7canbac', 'toan', 'Căn bậc hai, giá trị tuyệt đối, làm tròn'],
    ['t7goc', 'toan', 'Góc và đường thẳng song song'], ['t7tamgiac', 'toan', 'Tam giác'], ['t7dulieu', 'toan', 'Thu thập và biểu diễn dữ liệu'],
    ['t7tile', 'toan', 'Tỉ lệ thức và đại lượng tỉ lệ', '01-18'], ['t7dathuc', 'toan', 'Biểu thức đại số và đa thức', '02-22'],
    ['t7canhgoc', 'toan', 'Quan hệ các yếu tố trong tam giác', '02-15'], ['t7xacsuat', 'toan', 'Biến cố và xác suất', '04-05'], ['t7khoi', 'toan', 'Hình khối trong thực tiễn', '04-12'],
    ['k7nguyentu', 'khtn', 'Nguyên tử và bảng tuần hoàn'], ['k7phantu', 'khtn', 'Phân tử và liên kết hóa học'], ['k7tocdo', 'khtn', 'Tốc độ'], ['k7amthanh', 'khtn', 'Âm thanh'],
    ['k7anhsang', 'khtn', 'Ánh sáng', '01-18'], ['k7tu', 'khtn', 'Từ', '02-08'], ['k7traodoi', 'khtn', 'Trao đổi chất ở sinh vật', '02-15'], ['k7sinhtruong', 'khtn', 'Cảm ứng, sinh trưởng, sinh sản', '03-29'],
    ['v7tiengviet', 'van', 'Tiếng Việt lớp 7'], ['v7doc', 'van', 'Đọc hiểu và viết lớp 7'],
    ['s7su', 'sudia', 'Lịch sử lớp 7'], ['s7dia', 'sudia', 'Địa lí lớp 7'],
  ],
  p: [
    ['t6tunhien', 'toan', 'Số tự nhiên và thứ tự phép tính'], ['t6luythua', 'toan', 'Lũy thừa với số mũ tự nhiên'], ['t6chiahet', 'toan', 'Tính chia hết, ước và bội'],
    ['t6nguyen', 'toan', 'Số nguyên'], ['t6hinhphang', 'toan', 'Chu vi và diện tích'], ['t6doixung', 'toan', 'Tính đối xứng của hình'],
    ['t6phanso', 'toan', 'Phân số', '01-18'], ['t6thapphan', 'toan', 'Số thập phân và phần trăm', '02-22'], ['t6coban', 'toan', 'Điểm, đoạn thẳng, góc', '03-15'], ['t6dulieu', 'toan', 'Dữ liệu và xác suất thực nghiệm', '04-12'],
    ['k6do', 'khtn', 'Các phép đo'], ['k6the', 'khtn', 'Các thể của chất, oxygen, không khí'], ['k6vatlieu', 'khtn', 'Vật liệu và tách chất'], ['k6tebao', 'khtn', 'Tế bào và cơ thể'],
    ['k6dadang', 'khtn', 'Đa dạng thế giới sống'], ['k6luc', 'khtn', 'Lực trong đời sống', '02-22'], ['k6nangluong', 'khtn', 'Năng lượng', '03-29'], ['k6bautroi', 'khtn', 'Trái Đất và bầu trời', '04-19'],
    ['v6tiengviet', 'van', 'Tiếng Việt lớp 6'], ['v6doc', 'van', 'Đọc hiểu và viết lớp 6'],
    ['s6su', 'sudia', 'Lịch sử lớp 6'], ['s6dia', 'sudia', 'Địa lí lớp 6'],
  ],
};
const UNITS = {
  k: [
    ['Hobbies', 'benefit:lợi ích,cardboard:bìa các-tông,dollhouse:nhà búp bê,gardening:làm vườn,glue:keo dán,horse riding:cưỡi ngựa,insect:côn trùng,jogging:chạy bộ,patient:kiên nhẫn'],
    ['Healthy living', 'affect:ảnh hưởng,avoid:tránh,disease:bệnh,fit:cân đối và khỏe,health:sức khỏe,indoors:trong nhà,protein:chất đạm,acne:mụn trứng cá'],
    ['Community service', 'collect:thu gom,community:cộng đồng,donate:quyên tặng,elderly:lớn tuổi,exchange:trao đổi,homeless:vô gia cư,nursing home:viện dưỡng lão,proud:tự hào,volunteer:tình nguyện viên'],
    ['Music and arts', 'anthem:quốc ca,compose:soạn nhạc,concert:buổi hòa nhạc,exhibition:triển lãm,gallery:phòng tranh,perform:biểu diễn,portrait:tranh chân dung,prefer:thích hơn,puppet:con rối'],
    ['Food and drink', 'beef:thịt bò,butter:bơ,dish:món ăn,flour:bột mì,ingredient:nguyên liệu,noodles:mì hoặc phở,omelette:trứng tráng,recipe:công thức nấu ăn,salt:muối'],
    ['A visit to a school', 'celebrate:kỉ niệm,entrance exam:kì thi đầu vào,equipment:thiết bị,gifted:có năng khiếu,laboratory:phòng thí nghiệm,midterm:giữa kì,outdoor:ngoài trời,projector:máy chiếu,talented:tài năng'],
    ['Traffic', 'distance:khoảng cách,fine:tiền phạt,lane:làn đường,passenger:hành khách,pavement:vỉa hè,pedestrian:người đi bộ,road sign:biển báo,seat belt:dây an toàn,vehicle:phương tiện', '01-18'],
    ['Films', 'acting:diễn xuất,comedy:phim hài,director:đạo diễn,documentary:phim tài liệu,fantasy:phim giả tưởng,review:bài phê bình,survey:cuộc khảo sát,wizard:phù thủy', '02-08'],
    ['Festivals around the world', 'carve:chạm khắc,costume:trang phục,decorate:trang trí,feast:bữa tiệc,float:xe diễu hành,folk dance:múa dân gian,parade:cuộc diễu hành,symbol:biểu tượng', '02-22'],
    ['Energy sources', 'available:sẵn có,electricity:điện năng,energy:năng lượng,light bulb:bóng đèn,nuclear:thuộc hạt nhân,produce:sản xuất,reduce:giảm,renewable:tái tạo được,replace:thay thế,solar:thuộc mặt trời', '03-15'],
    ['Travelling in the future', 'appear:xuất hiện,comfortable:thoải mái,convenient:tiện lợi,disappear:biến mất,driverless:không người lái,eco-friendly:thân thiện môi trường,function:chức năng,pedal:đạp', '04-05'],
    ['English-speaking countries', 'ancient:cổ xưa,capital:thủ đô,castle:lâu đài,coastline:đường bờ biển,culture:văn hóa,historic:thuộc lịch sử,landscape:phong cảnh,penguin:chim cánh cụt,tower:tháp', '04-19'],
  ],
  p: [
    ['My new school', 'activity:hoạt động,art:mĩ thuật,boarding school:trường nội trú,calculator:máy tính cầm tay,classmate:bạn cùng lớp,compass:com-pa,favourite:được yêu thích,help:giúp đỡ,remember:nhớ'],
    ['My house', 'between:ở giữa,cooker:bếp nấu,cupboard:tủ đựng chén,dishwasher:máy rửa chén,flat:căn hộ,furniture:đồ đạc trong nhà,hall:sảnh,in front of:ở đằng trước,next to:bên cạnh'],
    ['My friends', 'active:năng động,careful:cẩn thận,caring:chu đáo,cheek:má,clever:thông minh,confident:tự tin,creative:sáng tạo,friendly:thân thiện,funny:hài hước,hard-working:chăm chỉ,kind:tốt bụng'],
    ['My neighbourhood', 'busy:nhộn nhịp,cathedral:nhà thờ lớn,dislike:không thích,famous:nổi tiếng,faraway:xa xôi,narrow:hẹp,outdoor:ngoài trời,railway station:ga tàu hỏa,square:quảng trường'],
    ['Natural wonders of Viet Nam', 'amazing:tuyệt vời,backpack:ba lô,boat:con thuyền,desert:sa mạc,island:hòn đảo,join in:tham gia,landscape:phong cảnh,litter:xả rác bừa bãi,man-made:nhân tạo,mountain range:dãy núi'],
    ['Our Tet holiday', 'behave:cư xử,celebrate:kỉ niệm,cheer:reo mừng,decorate:trang trí,family gathering:sum họp gia đình,firework:pháo hoa,luck:điều may mắn,lucky money:tiền lì xì,relative:họ hàng,temple:ngôi đền'],
    ['Television', 'cartoon:phim hoạt hình,channel:kênh truyền hình,character:nhân vật,comedy:phim hài,compete:thi đấu,cute:dễ thương,dolphin:cá heo,educate:giáo dục,programme:chương trình,viewer:người xem', '01-18'],
    ['Sports and games', 'career:sự nghiệp,competition:cuộc thi,congratulation:lời chúc mừng,equipment:dụng cụ,fantastic:tuyệt vời,fit:khỏe mạnh,goggles:kính bơi,gym:phòng tập thể dục,racket:cây vợt', '02-08'],
    ['Cities of the world', 'crowded:đông đúc,floating market:chợ nổi,helpful:hay giúp đỡ,helmet:mũ bảo hiểm,landmark:công trình nổi bật,palace:cung điện,postcard:bưu thiếp,rent:thuê,shell:vỏ sò,tower:tháp', '02-22'],
    ['Our houses in the future', 'appliance:thiết bị gia dụng,cottage:nhà tranh,dry:làm khô,helicopter:trực thăng,housework:việc nhà,location:địa điểm,look after:chăm sóc,ocean:đại dương,solar energy:năng lượng mặt trời,wireless:không dây', '03-15'],
    ['Our greener world', 'charity:từ thiện,container:đồ đựng,environment:môi trường,exchange:trao đổi,fair:hội chợ,instead of:thay cho,pick up:nhặt lên,recycle:tái chế,reduce:giảm,reusable:dùng lại được', '04-05'],
    ['Robots', 'age:độ tuổi,broken:bị hỏng,choice:sự lựa chọn,do the dishes:rửa chén,feelings:cảm xúc,guard:canh gác,height:chiều cao,iron:ủi quần áo,planet:hành tinh,price:giá tiền,repair:sửa chữa', '04-19'],
  ],
};
// Ngữ pháp theo Unit: u7_1 = lớp 7 Unit 1
const BANK = {
u7_1:`My brother ___ model cars every weekend.|makes|make|making|is make|Chủ ngữ số ít (he), thì hiện tại đơn thêm s.
They ___ like horse riding.|don't|doesn't|aren't|isn't|They đi với don't.
She enjoys ___ stamps.|collecting|collect|collects|to collecting|Sau enjoy là động từ thêm -ing.
___ your father play football?|Does|Do|Is|Are|Your father là số ít nên dùng Does.`,
u7_2:`Câu nào là câu đơn (simple sentence)?|I drink a lot of water every day.|I like fish, but he likes meat.|Because it rained, we stayed home.|She sings and he dances.|Câu đơn chỉ có một mệnh đề độc lập.
To keep fit, you should eat more ___.|vegetables|soft drinks|fast food|sweets|Rau củ giúp giữ sức khỏe.
Too much sun can cause ___.|sunburn|flu|toothache|cough|Phơi nắng nhiều gây cháy nắng.
You should wash your hands ___.|regularly|regular|regularity|irregular|Bổ nghĩa cho động từ cần trạng từ.`,
u7_3:`Last summer we ___ books to poor children.|donated|donate|donates|donating|Last summer là quá khứ đơn.
They ___ rubbish on the beach yesterday.|picked up|pick up|picks up|picking up|Yesterday đi với quá khứ đơn.
___ you help the elderly last week?|Did|Do|Does|Are|Câu hỏi quá khứ đơn dùng Did.
We didn't ___ to the orphanage on Sunday.|go|went|goes|going|Sau didn't là động từ nguyên mẫu.`,
u7_4:`This painting is different ___ that one.|from|to|with|as|Cụm cố định: different from.
Folk music is not as ___ as pop music for him.|exciting|more exciting|most exciting|excite|as + tính từ nguyên cấp + as.
Your taste in music is ___ mine.|like|as|same|different|like + danh từ: giống như.
His camera is ___ expensive as my camera.|as|more|so than|like|Cấu trúc as ... as.`,
u7_5:`How ___ eggs do we need?|many|much|any|lot|Eggs đếm được nên dùng many.
How ___ milk is there in the fridge?|much|many|some|lots|Milk không đếm được nên dùng much.
There is ___ butter in the bowl.|some|many|any|a|Câu khẳng định, danh từ không đếm được dùng some.
We have a lot ___ oranges.|of|for|in|to|Cụm a lot of.`,
u7_6:`The exam is ___ Monday.|on|in|at|to|Dùng on với thứ trong tuần.
School starts ___ 7 o'clock.|at|on|in|of|Dùng at với giờ.
The school was built ___ 1980.|in|on|at|by|Dùng in với năm.
Our lab is ___ the second floor.|on|in|at|to|Dùng on với tầng nhà.`,
u7_7:`___ is about 5 km from my house to school.|It|This|There|That|Dùng It để nói khoảng cách.
You ___ ride your bike without a helmet.|shouldn't|should|do|are|Không đội mũ là không nên.
How ___ is it from here to the bus stop?|far|long|much|often|How far hỏi khoảng cách.
We ___ look both ways before crossing the road.|should|shouldn't|don't|aren't|Lời khuyên nên làm.`,
u7_8:`___ the film was long, we enjoyed it.|Although|However|But|So|Although nối hai mệnh đề trái ý.
The acting was good. ___, the story was boring.|However|Although|Because|So|However đứng đầu câu, có dấu phẩy sau.
A film that makes you laugh is a ___.|comedy|horror film|documentary|thriller|Phim hài là comedy.
Though he was tired, ___ watched the film.|he|but he|so he|and he|Đã có Though thì không dùng but.`,
u7_9:`___ they decorate the house last Christmas?|Did|Do|Were|Are|Có động từ decorate và last nên dùng Did.
___ Halloween in October?|Is|Does|Do|Are|Hỏi với to be.
Yes, she ___. (Does she like the parade?)|does|is|do|likes|Trả lời ngắn lặp lại trợ động từ.
___ you going to the festival now?|Are|Do|Did|Is|Hiện tại tiếp diễn với you dùng Are.`,
u7_10:`Look! They ___ solar panels on the roof.|are putting|put|puts|putting|Look! báo hiệu hiện tại tiếp diễn.
Coal is a ___ energy source.|non-renewable|renewable|solar|clean|Than đá dùng sẽ hết.
She ___ the lights off at the moment.|is turning|turns|turn|turned|At the moment dùng hiện tại tiếp diễn.
We can save energy by ___ off the TV.|turning|turn|turned|to turn|Sau giới từ by là V-ing.`,
u7_11:`People ___ travel by flying cars in 2100.|will|did|do|are|Dự đoán tương lai dùng will.
This bike is my bike. It is ___.|mine|my|me|I|mine thay cho my bike.
She ___ take the driverless bus tomorrow.|won't|doesn't|didn't|isn't|Phủ định của will là won't.
That scooter is their scooter. It's ___.|theirs|their|them|they|theirs là đại từ sở hữu.`,
u7_12:`Canberra is ___ capital of Australia.|the|a|an|không cần mạo từ|Thủ đô của một nước là duy nhất nên dùng the.
Wellington is the capital of ___.|New Zealand|Canada|Australia|Scotland|Wellington là thủ đô New Zealand.
She saw ___ elephant at the zoo.|an|a|the an|không cần mạo từ|Elephant bắt đầu bằng nguyên âm.
London is in ___.|England|Canada|Australia|New Zealand|London là thủ đô nước Anh.`,
u6_1:`She ___ to school by bike.|goes|go|going|is go|Chủ ngữ she, động từ thêm es.
I ___ late for school.|am never|never am|never|am be never|Trạng từ tần suất đứng sau to be.
___ you like your new uniform?|Do|Does|Is|Are|You đi với Do.
We ___ judo on Tuesdays.|do|play|have|make|do judo là cụm cố định.`,
u6_2:`This is ___ room. (Nam)|Nam's|Nam|Nams'|of Nam|Sở hữu cách: thêm 's.
The cat is ___ the table. (dưới)|under|on|behind|next to|under là ở dưới.
There ___ two lamps in my room.|are|is|be|am|Số nhiều dùng are.
The dog is ___ the sofa and the TV.|between|behind|on|in|between ... and ...: ở giữa.`,
u6_3:`Listen! She ___ a song.|is singing|sings|sing|singing|Listen! báo hiệu hiện tại tiếp diễn.
What ___ you doing now?|are|is|do|does|You đi với are.
Mai has long ___ hair.|black|tall|kind|active|Tóc dài màu đen.
He always finishes his homework. He is ___.|hard-working|lazy|funny|shy|Chăm chỉ là hard-working.`,
u6_4:`My street is ___ than your street.|noisier|noisy|more noisy|noisiest|Noisy đổi thành noisier.
This park is ___ beautiful than that one.|more|most|the more|very|Tính từ dài dùng more.
A village is ___ than a city.|quieter|quiet|quietest|the quiet|So sánh hơn của quiet là quieter.
Go straight and ___ left.|turn|take|cross|make|Rẽ trái là turn left.`,
u6_5:`You ___ litter in the park.|mustn't|must|are|do|Mustn't nghĩa là không được phép.
There isn't ___ water in the bottle.|much|many|a|an|Water không đếm được nên dùng much.
How ___ islands are there?|many|much|some|any|Islands đếm được nên dùng many.
You ___ bring a compass. It's very important.|must|mustn't|don't|isn't|Must là phải.`,
u6_6:`You ___ break things at Tet.|shouldn't|should|must|are|Lời khuyên không nên.
Are there ___ flowers in the vase?|any|some of|a|much|Câu hỏi thường dùng any.
Children ___ help their parents clean the house.|should|shouldn't|aren't|doesn't|Lời khuyên nên làm.
We eat ___ banh chung at Tet.|some|any|an|many of|Câu khẳng định dùng some.`,
u6_7:`___ do you watch TV? At 8 p.m.|What time|Where|Who|Why|Trả lời bằng giờ nên hỏi What time.
I like cartoons, ___ my brother likes sports.|but|so|because|or|Hai ý trái nhau dùng but.
___ is your favourite character? Doraemon.|Who|When|Where|How many|Hỏi về nhân vật dùng Who.
It was late, ___ I went to bed.|so|but|or|because|So chỉ kết quả.`,
u6_8:`We ___ football yesterday.|played|play|plays|playing|Yesterday dùng quá khứ đơn.
___ talk in the library.|Don't|Not|No|Doesn't|Câu mệnh lệnh phủ định bắt đầu bằng Don't.
She ___ to the gym last Sunday.|went|goes|go|gone|Quá khứ của go là went.
Did you ___ the match?|win|won|wins|winning|Sau Did là động từ nguyên mẫu.`,
u6_9:`This is my book. It's ___.|mine|my|me|I|mine thay cho my book.
Can Tho is famous for ___ floating market.|its|it's|it|his|its là tính từ sở hữu của vật.
They love ___ city.|their|theirs|them|they|Trước danh từ dùng tính từ sở hữu.
Is this map ___?|yours|your|you|you're|yours đứng một mình, không có danh từ theo sau.`,
u6_10:`In the future, we ___ live on the Moon.|might|did|does|are|might chỉ điều có thể xảy ra.
Robots ___ do the housework for us in 2050.|will|did|do|are|Dự đoán tương lai dùng will.
My house ___ have a TV. I don't like TV.|won't|will|might|does|Phủ định tương lai là won't.
___ you live in a hi-tech house?|Will|Are|Does|Is|Câu hỏi tương lai dùng Will.`,
u6_11:`If we ___ less paper, we will save trees.|use|used|will use|using|Mệnh đề If loại 1 dùng hiện tại đơn.
If it rains, we ___ at home.|will stay|stay will|stayed|staying|Mệnh đề chính dùng will.
I have ___ idea.|an|a|the an|some an|Idea bắt đầu bằng nguyên âm.
___ Sun gives us light.|The|A|An|không cần mạo từ|Mặt Trời là duy nhất nên dùng The.`,
u6_12:`This robot is the ___ of the three.|strongest|stronger|strong|most strong|So sánh nhất của tính từ ngắn thêm est.
She is the ___ girl in my class.|tallest|taller|tall|most tall|So sánh nhất: the tallest.
A robot can ___ the dishes.|do|does|doing|did|Sau can là động từ nguyên mẫu.
It is the ___ robot in the shop.|cheapest|cheaper|cheap|more cheap|So sánh nhất: the cheapest.`,
t7dulieu:`Biểu đồ hình quạt tròn thường dùng để biểu diễn điều gì?|Tỉ lệ phần trăm của từng phần so với toàn bộ|Sự thay đổi theo thời gian|Chiều cao từng người|Tọa độ điểm|Cả hình tròn ứng với 100%.
Muốn thấy nhiệt độ thay đổi trong một ngày, nên dùng biểu đồ nào?|Biểu đồ đoạn thẳng|Biểu đồ hình quạt tròn|Biểu đồ tranh|Bảng chữ cái|Biểu đồ đoạn thẳng thể hiện sự thay đổi theo thời gian.
Dữ liệu nào là dữ liệu số?|Số bàn thắng mỗi trận|Màu áo đội bóng|Tên cầu thủ|Vị trí thi đấu|Dữ liệu số là các con số đo đếm được.
Muốn khảo sát môn thể thao yêu thích của cả trường, cách chọn mẫu nào hợp lí nhất?|Chọn ngẫu nhiên học sinh ở mọi khối|Chỉ hỏi đội bóng đá|Chỉ hỏi bạn thân|Chỉ hỏi một lớp|Mẫu phải đại diện cho toàn trường.
Một phần chiếm 25% hình quạt tròn có góc ở tâm bằng bao nhiêu?|90°|25°|45°|100°|25% của 360° là 90°.`,
t7canhgoc:`Trong một tam giác, đối diện với góc lớn hơn là gì?|Cạnh lớn hơn|Cạnh nhỏ hơn|Cạnh bằng nhau|Đường cao|Góc lớn hơn thì cạnh đối diện lớn hơn.
Bộ ba độ dài nào là ba cạnh của một tam giác?|3 cm, 4 cm, 5 cm|1 cm, 2 cm, 4 cm|2 cm, 3 cm, 5 cm|1 cm, 1 cm, 3 cm|Tổng hai cạnh nhỏ phải lớn hơn cạnh lớn nhất.
Ba đường trung tuyến của tam giác cắt nhau tại điểm gọi là gì?|Trọng tâm|Trực tâm|Tâm đường tròn nội tiếp|Đỉnh|Trọng tâm là giao điểm ba trung tuyến.
Trọng tâm cách mỗi đỉnh bao nhiêu phần của đường trung tuyến qua đỉnh đó?|{2/3}|{1/3}|{1/2}|{3/4}|Tính từ đỉnh là hai phần ba.
Trong các đường kẻ từ một điểm đến một đường thẳng, đường nào ngắn nhất?|Đường vuông góc|Đường xiên|Đường cong|Đường nào cũng bằng nhau|Đường vuông góc luôn ngắn nhất.`,
t6doixung:`Hình nào có vô số trục đối xứng?|Hình tròn|Hình vuông|Hình chữ nhật|Tam giác đều|Mọi đường thẳng qua tâm đều là trục đối xứng của hình tròn.
Hình vuông có mấy trục đối xứng?|4|2|1|8|Hai đường chéo và hai đường qua trung điểm các cạnh đối.
Tam giác đều có mấy trục đối xứng?|3|1|6|0|Mỗi đỉnh cho một trục đối xứng.
Hình nào có tâm đối xứng?|Hình bình hành|Tam giác đều|Hình thang cân|Hình thang vuông|Tâm là giao điểm hai đường chéo.
Hình chữ nhật (không phải hình vuông) có mấy trục đối xứng?|2|4|1|0|Hai đường thẳng qua trung điểm các cặp cạnh đối.
Chữ cái in hoa nào có tâm đối xứng?|N|A|M|T|Quay chữ N nửa vòng vẫn ra chữ N.
Chữ cái in hoa nào có trục đối xứng thẳng đứng?|A|N|S|Z|Gấp đôi chữ A theo chiều dọc hai nửa trùng nhau.`,
t6coban:`Có bao nhiêu đường thẳng đi qua hai điểm phân biệt?|1|2|Vô số|0|Qua hai điểm phân biệt có đúng một đường thẳng.
M là trung điểm của AB, AB = 10 cm. MA dài bao nhiêu?|5 cm|10 cm|20 cm|2 cm|Trung điểm chia đoạn thẳng thành hai phần bằng nhau.
Góc có số đo 120° là góc gì?|Góc tù|Góc nhọn|Góc vuông|Góc bẹt|Góc tù lớn hơn 90° và nhỏ hơn 180°.
Góc bẹt có số đo bao nhiêu?|180°|90°|360°|100°|Góc bẹt có hai cạnh là hai tia đối nhau.
Hai đường thẳng song song có mấy điểm chung?|0|1|2|Vô số|Song song thì không cắt nhau.`,
t6dulieu:`Tung đồng xu 20 lần, có 12 lần mặt ngửa. Xác suất thực nghiệm của mặt ngửa là bao nhiêu?|{3/5}|{2/5}|{1/2}|{12/8}|12 chia 20 bằng ba phần năm.
Gieo một con xúc xắc, có mấy kết quả có thể xảy ra?|6|1|12|3|Các mặt từ 1 đến 6 chấm.
Muốn so sánh số học sinh giỏi của hai lớp qua từng năm, nên dùng biểu đồ nào?|Biểu đồ cột kép|Biểu đồ tranh một hàng|Trục số|Sơ đồ cây|Cột kép đặt hai lớp cạnh nhau.
Dữ liệu nào không hợp lí khi hỏi tuổi học sinh lớp 6?|120|11|12|13|Không ai lớp 6 mà 120 tuổi.`,
t7khoi:`Hình hộp chữ nhật có mấy đỉnh?|8|6|12|4|Có 8 đỉnh, 12 cạnh, 6 mặt.
Hình lập phương có mấy cạnh?|12|8|6|10|Giống khối rubik: 12 cạnh.
Thể tích hình lập phương cạnh 3 cm là bao nhiêu?|27 cm^3|9 cm^3|18 cm^3|54 cm^3|3 × 3 × 3 = 27.
Mặt bên của hình lăng trụ đứng là hình gì?|Hình chữ nhật|Hình tam giác|Hình tròn|Hình thang|Cạnh bên vuông góc với đáy.
Khối rubik 3x3x3 được tạo từ 27 khối nhỏ (tính cả khối ở tâm). Có mấy khối nhỏ ở góc?|8|12|6|9|Mỗi đỉnh của hình lập phương là một khối góc.`,
k7nguyentu:`Hạt nhân nguyên tử gồm những hạt nào?|Proton và neutron|Proton và electron|Neutron và electron|Chỉ có electron|Electron chuyển động quanh hạt nhân.
Hạt nào mang điện tích âm?|Electron|Proton|Neutron|Hạt nhân|Proton mang điện dương, neutron không mang điện.
Vì sao nguyên tử trung hòa về điện?|Số proton bằng số electron|Số proton bằng số neutron|Không có electron|Neutron mang điện dương|Điện dương và âm bằng nhau nên triệt tiêu.
Kí hiệu hóa học của sodium là gì?|Na|S|So|N|Na là kí hiệu của sodium.
Kí hiệu hóa học của iron (sắt) là gì?|Fe|Ir|I|F|Fe là kí hiệu của iron.
Nguyên tố hóa học được xác định bởi điều gì?|Số proton trong hạt nhân|Số neutron|Màu sắc|Khối lượng riêng|Các nguyên tử cùng số proton thuộc cùng một nguyên tố.
Các nguyên tố trong bảng tuần hoàn xếp theo chiều tăng dần của gì?|Điện tích hạt nhân|Bảng chữ cái|Năm tìm ra|Nhiệt độ sôi|Số thứ tự ô bằng số đơn vị điện tích hạt nhân.
Các nguyên tố cùng nhóm A có điểm gì giống nhau?|Số electron lớp ngoài cùng (trừ helium)|Số lớp electron|Số neutron|Khối lượng|Vì vậy tính chất hóa học của chúng gần giống nhau.`,
k7phantu:`Chất nào là đơn chất?|Khí oxygen (O2)|Nước (H2O)|Muối ăn (NaCl)|Khí carbon dioxide (CO2)|Đơn chất tạo từ một nguyên tố.
Chất nào là hợp chất?|Nước (H2O)|Khí hydrogen (H2)|Kim loại đồng (Cu)|Khí nitrogen (N2)|Nước tạo từ hydrogen và oxygen.
Khối lượng phân tử nước là bao nhiêu? (H = 1, O = 16)|18 amu|17 amu|16 amu|20 amu|2 × 1 + 16 = 18.
Liên kết trong phân tử nước là loại nào?|Liên kết cộng hóa trị|Liên kết ion|Liên kết kim loại|Không có liên kết|H và O dùng chung electron.
Liên kết trong muối ăn NaCl là loại nào?|Liên kết ion|Liên kết cộng hóa trị|Liên kết kim loại|Không có liên kết|Na nhường electron, Cl nhận electron.
Hóa trị của oxygen trong hợp chất thường là bao nhiêu?|II|I|III|IV|Trong H2O, một O liên kết với hai H.
Khối lượng phân tử CO2 là bao nhiêu? (C = 12, O = 16)|44 amu|28 amu|32 amu|40 amu|12 + 2 × 16 = 44.`,
k7tocdo:`Công thức tính tốc độ là gì?|v = s : t|v = s × t|v = t : s|v = s + t|Tốc độ bằng quãng đường chia thời gian.
Một cầu thủ chạy 100 m trong 20 s. Tốc độ là bao nhiêu?|5 m/s|2 m/s|20 m/s|2000 m/s|100 : 20 = 5.
36 km/h bằng bao nhiêu m/s?|10 m/s|36 m/s|3,6 m/s|129,6 m/s|Đổi km/h ra m/s thì chia cho 3,6.
Xe chạy 40 km/h trong 1,5 giờ đi được bao xa?|60 km|40 km|55 km|80 km|40 × 1,5 = 60.
Trên đồ thị quãng đường – thời gian, đoạn nằm ngang cho biết điều gì?|Vật đứng yên|Vật chạy nhanh dần|Vật chạy đều|Vật quay lại|Thời gian trôi mà quãng đường không đổi.
Dụng cụ nào dùng để đo tốc độ xe từ xa của cảnh sát giao thông?|Thiết bị bắn tốc độ|Đồng hồ bấm giây|Thước cuộn|Nhiệt kế|Thiết bị đo và ghi hình tốc độ xe.`,
k7amthanh:`Âm thanh được tạo ra nhờ điều gì?|Vật dao động|Vật phát sáng|Vật nóng lên|Vật đứng yên|Các vật phát ra âm đều dao động.
Âm không truyền được trong môi trường nào?|Chân không|Nước|Thép|Không khí|Chân không không có hạt để truyền dao động.
Âm truyền nhanh nhất trong môi trường nào?|Chất rắn như thép|Không khí|Nước|Chân không|Thông thường rắn nhanh hơn lỏng, lỏng nhanh hơn khí.
Đơn vị của tần số là gì?|Héc (Hz)|Mét (m)|Đề-xi-ben (dB)|Giây (s)|Tần số là số dao động trong một giây.
Âm phát ra càng cao khi nào?|Tần số dao động càng lớn|Biên độ càng lớn|Tần số càng nhỏ|Vật càng to|Độ cao của âm gắn với tần số.
Âm phát ra càng to khi nào?|Biên độ dao động càng lớn|Tần số càng nhỏ|Vật đứng yên|Ở trong chân không|Độ to của âm gắn với biên độ.
Vật nào phản xạ âm kém nhất?|Tấm xốp mềm|Tường gạch|Mặt gương|Tấm kim loại|Vật mềm, xốp hấp thụ âm tốt.`,
k7anhsang:`Theo định luật phản xạ, góc tới 30° thì góc phản xạ là bao nhiêu?|30°|60°|90°|15°|Góc phản xạ bằng góc tới.
Ảnh của vật qua gương phẳng có đặc điểm gì?|Ảnh ảo, bằng vật|Ảnh thật, bằng vật|Ảnh ảo, nhỏ hơn vật|Ảnh thật, lớn hơn vật|Ảnh không hứng được trên màn chắn và to bằng vật.
Bạn đứng cách gương phẳng 2 m thì ảnh cách bạn bao nhiêu?|4 m|2 m|1 m|3 m|Ảnh cách gương 2 m ở phía sau.
Vùng tối phía sau vật cản sáng là gì?|Vùng không nhận được ánh sáng từ nguồn|Vùng nhận nhiều ánh sáng nhất|Vùng phát sáng|Vùng có gương|Ánh sáng truyền thẳng nên bị vật cản chặn lại.
Vật nào là nguồn sáng?|Mặt Trời|Mặt Trăng|Cái gương|Quyển sách trắng|Mặt Trăng chỉ phản chiếu ánh sáng Mặt Trời.`,
k7tu:`Nam châm hút vật nào?|Đinh sắt|Thước nhựa|Vòng đồng|Que gỗ|Nam châm hút sắt, thép, nickel, cobalt.
Hai cực cùng tên của hai nam châm đặt gần nhau thì sao?|Đẩy nhau|Hút nhau|Không tác dụng|Nóng lên|Cùng cực đẩy, khác cực hút.
Kim la bàn chỉ theo hướng nào?|Bắc – Nam|Đông – Tây|Trên – dưới|Hướng gió|Kim la bàn là nam châm đặt trong từ trường Trái Đất.
Làm sao để nam châm điện mạnh hơn?|Tăng số vòng dây hoặc tăng dòng điện|Giảm số vòng dây|Tháo lõi sắt|Ngắt điện|Nhiều vòng, dòng lớn thì từ trường mạnh.
Từ trường tồn tại ở đâu?|Xung quanh nam châm và dòng điện|Chỉ trong pin|Chỉ trong nước|Chỉ ở Bắc Cực|Dây có dòng điện cũng tạo ra từ trường.`,
k7traodoi:`Quang hợp chủ yếu diễn ra ở bộ phận nào của cây?|Lá|Rễ|Hoa|Hạt|Lá có nhiều lục lạp chứa diệp lục.
Quang hợp lấy vào khí gì và thải ra khí gì?|Lấy carbon dioxide, thải oxygen|Lấy oxygen, thải carbon dioxide|Lấy nitrogen, thải oxygen|Lấy hydrogen, thải nước|Cây dùng ánh sáng để tạo chất hữu cơ và oxygen.
Hô hấp tế bào có vai trò gì?|Giải phóng năng lượng cho cơ thể|Tạo ra ánh sáng|Hút nước từ đất|Làm cây xanh hơn|Chất hữu cơ được phân giải để tạo năng lượng.
Khí khổng ở lá có chức năng gì?|Trao đổi khí và thoát hơi nước|Hút muối khoáng|Dẫn truyền thần kinh|Tạo hạt|Khí khổng mở đóng để điều tiết.
Mạch gỗ vận chuyển chủ yếu chất gì?|Nước và muối khoáng từ rễ lên|Đường từ lá xuống|Khí oxygen|Diệp lục|Mạch rây mới vận chuyển chất hữu cơ từ lá.
Sau khi đá banh ra nhiều mồ hôi, cơ thể cần gì trước nhất?|Bù nước từng ngụm|Nhịn uống|Uống nước ngọt thật nhiều|Tắm nước đá ngay|Mồ hôi làm mất nước và muối khoáng.`,
k7sinhtruong:`Ngọn cây mọc hướng về phía có ánh sáng gọi là gì?|Tính hướng sáng|Tính hướng nước|Tính hướng tiếp xúc|Ngủ đông|Đây là cảm ứng của thực vật.
Vòng đời của bướm theo thứ tự nào?|Trứng, sâu, nhộng, bướm|Trứng, nhộng, sâu, bướm|Sâu, trứng, bướm, nhộng|Bướm, sâu, trứng, nhộng|Sâu non hóa nhộng rồi mới thành bướm.
Mô phân sinh giúp cây làm gì?|Lớn lên nhờ phân chia tế bào|Hút nước|Bắt mồi|Thở|Tế bào mô phân sinh có khả năng phân chia.
Trồng cây bằng cách giâm cành là hình thức sinh sản nào?|Sinh sản vô tính|Sinh sản hữu tính|Đẻ trứng|Thụ phấn|Không có sự kết hợp giao tử.
Tập tính nào là tập tính học được?|Chó ngồi xuống khi nghe hiệu lệnh|Nhện giăng tơ|Trẻ sơ sinh bú mẹ|Ve kêu mùa hè|Học được là do rèn luyện mà có.`,
k6do:`Đơn vị đo chiều dài trong hệ đo lường hợp pháp của nước ta là gì?|Mét (m)|Kilôgam (kg)|Giây (s)|Lít (L)|Mét là đơn vị chuẩn của chiều dài.
Dụng cụ nào dùng để đo khối lượng?|Cân|Thước dây|Đồng hồ|Nhiệt kế|Cân dùng để đo khối lượng.
2,5 kg bằng bao nhiêu gam?|2500 g|250 g|25 g|25000 g|1 kg = 1000 g.
Nhiệt độ nước đá đang tan là bao nhiêu?|0 °C|100 °C|37 °C|10 °C|Nước sôi ở 100 °C, đá tan ở 0 °C.
Trước khi đo cần làm gì trước tiên?|Ước lượng để chọn dụng cụ phù hợp|Ghi kết quả|Đo thật nhanh|Đọc số bất kì|Chọn đúng giới hạn đo và độ chia nhỏ nhất.
Trong phòng thực hành, việc nào đúng?|Đeo kính bảo hộ khi làm thí nghiệm|Nếm thử hóa chất|Chạy đùa|Ăn uống trong phòng|An toàn luôn đặt lên đầu.
1 giờ 30 phút bằng bao nhiêu phút?|90 phút|130 phút|60 phút|100 phút|60 + 30 = 90.`,
k6the:`Chất ở thể nào có hình dạng và thể tích xác định?|Thể rắn|Thể lỏng|Thể khí|Không thể nào|Chất lỏng đổi hình dạng theo vật chứa.
Nước đá tan thành nước lỏng gọi là quá trình gì?|Nóng chảy|Đông đặc|Bay hơi|Ngưng tụ|Rắn chuyển sang lỏng là nóng chảy.
Giọt nước đọng ngoài ly nước đá là do đâu?|Hơi nước trong không khí ngưng tụ|Nước thấm qua ly|Ly bị nứt|Nước đá bay hơi|Hơi nước gặp lạnh chuyển thành lỏng.
Khí nào chiếm nhiều nhất trong không khí?|Nitrogen|Oxygen|Carbon dioxide|Hơi nước|Nitrogen chiếm khoảng 78% thể tích.
Oxygen chiếm khoảng bao nhiêu phần thể tích không khí?|Khoảng 21%|Khoảng 78%|Khoảng 1%|Khoảng 50%|Khoảng một phần năm không khí.
Việc nào giúp giảm ô nhiễm không khí?|Đi xe đạp, trồng cây|Đốt rác|Dùng nhiều xe máy|Đốt rơm rạ|Bớt khói bụi, thêm cây xanh.
Khi bóp, squishy đổi hình rồi trở lại như cũ. Đó là tính chất gì?|Tính đàn hồi|Tính tan|Tính cháy|Tính dẫn điện|Vật đàn hồi trở về hình dạng ban đầu khi thôi tác dụng lực.`,
k6vatlieu:`Vật liệu nào dẫn điện tốt?|Đồng|Cao su|Nhựa|Gỗ khô|Lõi dây điện thường làm bằng đồng.
Vỏ dây điện làm bằng nhựa vì sao?|Nhựa cách điện|Nhựa dẫn điện|Nhựa nặng|Nhựa tan trong nước|Để tay người không bị điện giật.
Nhiên liệu nào là nhiên liệu hóa thạch?|Than đá|Củi|Khí biogas|Cồn sinh học|Than, dầu, khí tự nhiên hình thành qua hàng triệu năm.
Tách cát ra khỏi nước bằng cách nào?|Lọc|Cô cạn|Dùng nam châm|Đông đặc|Cát không tan nên bị giữ lại trên giấy lọc.
Muốn lấy muối từ nước muối, làm cách nào?|Cô cạn|Lọc|Dùng nam châm|Chiết|Nước bay hơi, muối ở lại.
Dầu ăn và nước tách ra bằng cách nào?|Chiết|Lọc|Cô cạn|Nam châm|Hai chất lỏng không tan vào nhau.
Nước đường là gì?|Dung dịch|Chất tinh khiết|Nhũ tương|Huyền phù|Đường tan đều trong nước.
Nhóm chất nào cung cấp năng lượng chủ yếu trong cơm?|Carbohydrate (tinh bột)|Chất xơ|Vitamin|Muối khoáng|Cơm, bánh mì giàu tinh bột.`,
k6tebao:`Đơn vị cơ bản của sự sống là gì?|Tế bào|Mô|Cơ quan|Cơ thể|Mọi sinh vật đều cấu tạo từ tế bào.
Thành phần nào điều khiển hoạt động của tế bào nhân thực?|Nhân tế bào|Màng tế bào|Lục lạp|Thành tế bào|Nhân chứa vật chất di truyền.
Bào quan nào có ở tế bào thực vật mà tế bào động vật không có?|Lục lạp|Nhân|Màng tế bào|Tế bào chất|Lục lạp giúp cây quang hợp.
Tế bào vi khuẩn là loại tế bào nào?|Tế bào nhân sơ|Tế bào nhân thực|Tế bào thực vật|Tế bào động vật|Vi khuẩn chưa có nhân hoàn chỉnh.
Sắp xếp đúng cấp độ tổ chức từ nhỏ đến lớn.|Tế bào, mô, cơ quan, hệ cơ quan, cơ thể|Mô, tế bào, cơ quan, cơ thể, hệ cơ quan|Cơ thể, cơ quan, mô, tế bào, hệ cơ quan|Tế bào, cơ quan, mô, hệ cơ quan, cơ thể|Nhiều tế bào giống nhau tạo thành mô.
Một tế bào phân chia 3 lần liên tiếp tạo ra mấy tế bào?|8|6|3|9|Mỗi lần gấp đôi: 2, 4, 8.
Sinh vật nào là cơ thể đơn bào?|Trùng roi|Con mèo|Cây lúa|Con cá|Trùng roi chỉ có một tế bào.`,
k6dadang:`Virus có đặc điểm nào?|Chưa có cấu tạo tế bào|Là một tế bào hoàn chỉnh|Là thực vật|Nhìn được bằng mắt thường|Virus phải sống nhờ trong tế bào vật chủ.
Bệnh nào do virus gây ra?|Cúm|Lao|Tả|Sâu răng|Lao, tả do vi khuẩn gây ra.
Việc nào giúp phòng bệnh do vi khuẩn?|Rửa tay bằng xà phòng|Uống nước chưa đun sôi|Dùng chung khăn mặt|Ăn đồ ôi thiu|Rửa tay loại bỏ nhiều vi khuẩn.
Nấm nào ăn được?|Nấm rơm|Nấm độc đỏ|Nấm độc tán trắng|Nấm lạ mọc trong rừng|Tuyệt đối không ăn nấm lạ.
Cây nào thuộc nhóm hạt kín?|Cây xoài|Cây thông|Cây dương xỉ|Rêu|Hạt kín có hoa và hạt nằm trong quả.
Con vật nào là động vật có xương sống?|Cá lóc|Con tôm|Con ốc|Con giun đất|Cá có xương sống.
Dơi thuộc nhóm động vật nào?|Thú|Chim|Bò sát|Lưỡng cư|Dơi đẻ con và nuôi con bằng sữa.
Vật chủ trung gian truyền bệnh sốt rét là gì?|Muỗi Anopheles|Ruồi|Gián|Chuột|Trùng sốt rét lây qua vết muỗi đốt.`,
k6luc:`Đơn vị đo lực là gì?|Niutơn (N)|Kilôgam (kg)|Mét (m)|Giây (s)|Đo lực bằng lực kế, đơn vị N.
Quả táo rơi xuống đất là do lực nào?|Lực hấp dẫn của Trái Đất|Lực ma sát|Lực đẩy của gió|Lực từ|Trái Đất hút mọi vật.
Lực nào là lực không tiếp xúc?|Nam châm hút đinh sắt|Tay đẩy cửa|Chân đá banh|Kéo dây|Nam châm hút được khi chưa chạm.
Vì sao đế giày có rãnh?|Tăng ma sát để khỏi trượt|Cho nhẹ hơn|Giảm ma sát|Cho đẹp thôi|Ma sát lớn giúp bám đường.
Một vật có khối lượng 1 kg có trọng lượng khoảng bao nhiêu?|10 N|1 N|100 N|1000 N|Trọng lượng gần bằng 10 lần khối lượng tính theo kg.
Treo vật nặng gấp đôi vào lò xo (trong giới hạn đàn hồi), độ dãn thay đổi thế nào?|Tăng gấp đôi|Không đổi|Giảm một nửa|Tăng gấp bốn|Độ dãn tỉ lệ với khối lượng vật treo.`,
k6nangluong:`Quạt điện chủ yếu chuyển hóa điện năng thành dạng nào?|Động năng|Hóa năng|Quang năng|Thế năng hấp dẫn|Cánh quạt quay là động năng.
Nguồn năng lượng nào là tái tạo?|Gió|Than đá|Dầu mỏ|Khí đốt|Gió không bị cạn khi dùng.
Năng lượng hao phí ở bóng đèn thường là dạng nào?|Nhiệt năng|Quang năng|Hóa năng|Thế năng|Đèn nóng lên là hao phí.
Việc nào tiết kiệm điện?|Tắt quạt khi ra khỏi phòng|Mở tủ lạnh thật lâu|Bật đèn ban ngày|Để TV chạy cả đêm|Chỉ dùng khi cần.
Dây thun kéo căng dự trữ dạng năng lượng nào?|Thế năng đàn hồi|Nhiệt năng|Quang năng|Năng lượng âm|Buông ra thì chuyển thành động năng.`,
k6bautroi:`Vì sao có ngày và đêm?|Trái Đất tự quay quanh trục|Mặt Trời quay quanh Trái Đất|Mặt Trăng che Mặt Trời|Mây che nắng|Nửa hướng về Mặt Trời là ban ngày.
Mặt Trời mọc ở hướng nào?|Hướng đông|Hướng tây|Hướng nam|Hướng bắc|Vì Trái Đất quay từ tây sang đông.
Hành tinh nào gần Mặt Trời nhất?|Thủy tinh|Kim tinh|Trái Đất|Hỏa tinh|Thứ tự: Thủy, Kim, Trái Đất, Hỏa.
Hệ Mặt Trời có mấy hành tinh?|8|9|7|10|Diêm Vương tinh được xếp là hành tinh lùn.
Vì sao ta nhìn thấy Mặt Trăng?|Nó phản xạ ánh sáng Mặt Trời|Nó tự phát sáng|Nó rất nóng|Nó gần Mặt Trời|Mặt Trăng không tự phát sáng.`,
v7tiengviet:`Từ "ba" trong cụm "ba quyển sách" là loại từ gì?|Số từ|Phó từ|Danh từ|Tính từ|Số từ chỉ số lượng hoặc thứ tự của sự vật.
Từ "đã" trong câu "Em đã làm bài xong" là loại từ gì?|Phó từ|Động từ|Tính từ|Đại từ|Phó từ chỉ thời gian đi kèm động từ.
Câu "Uống nước nhớ nguồn" thuộc thể loại nào?|Tục ngữ|Ca dao|Truyện ngụ ngôn|Thơ tự do|Tục ngữ ngắn gọn, đúc kết kinh nghiệm và đạo lí.
"Bác đã đi rồi sao, Bác ơi!" dùng biện pháp tu từ nào?|Nói giảm nói tránh|Nói quá|Điệp ngữ|So sánh|"Đi" thay cho "mất" để giảm đau buồn.
"Nhanh như chớp" dùng để làm gì?|Nhấn mạnh tốc độ|Nói về thời tiết|Miêu tả màu sắc|Chỉ nơi chốn|So sánh có yếu tố cường điệu.
Dấu chấm lửng trong "Vườn có xoài, ổi, mận..." dùng để làm gì?|Cho biết còn nhiều thứ chưa kể hết|Kết thúc câu hỏi|Đánh dấu lời nói|Ngăn cách hai vế câu|Đây là công dụng liệt kê chưa hết.
Từ nào là từ Hán Việt?|Giang sơn|Sông núi|Cha mẹ|Nhà cửa|Giang là sông, sơn là núi.
Từ địa phương "heo" ở miền Nam tương ứng với từ toàn dân nào?|Lợn|Bò|Gà|Vịt|Heo và lợn cùng nghĩa.`,
v7doc:`Truyện ngụ ngôn thường nhằm mục đích gì?|Nêu bài học về cách sống|Ghi lại lịch sử|Giới thiệu cảnh đẹp|Hướng dẫn nấu ăn|Mượn chuyện loài vật, đồ vật để khuyên con người.
Truyện "Ếch ngồi đáy giếng" phê phán điều gì?|Hiểu biết hẹp mà kiêu ngạo|Lười biếng|Tham ăn|Nói dối|Ếch tưởng bầu trời chỉ bằng cái vung.
Trong văn nghị luận, phần nào làm sáng tỏ luận điểm?|Lí lẽ và bằng chứng|Tên bài|Hình minh họa|Số trang|Luận điểm cần lí lẽ và bằng chứng thuyết phục.
Khi tóm tắt văn bản, điều nào quan trọng nhất?|Giữ đúng ý chính bằng lời ngắn gọn|Chép lại toàn bộ|Thêm ý kiến riêng|Viết thật dài|Tóm tắt phải trung thành với văn bản gốc.
Bài thơ bốn chữ có đặc điểm gì?|Mỗi dòng có bốn tiếng|Mỗi khổ có bốn chữ|Có bốn câu cả bài|Có bốn vần|Tên thể thơ gọi theo số tiếng mỗi dòng.
Văn bản hướng dẫn luật chơi cần viết thế nào?|Rõ ràng, theo trình tự các bước|Nhiều hình ảnh so sánh|Bí ẩn|Theo cảm xúc|Người đọc phải làm theo được.`,
v6tiengviet:`Từ nào là từ láy?|Long lanh|Học hành|Quần áo|Sách vở|Từ láy có các tiếng lặp âm: l – l.
Từ nào là từ ghép?|Bánh kẹo|Lung linh|Rì rào|Mềm mại|Bánh và kẹo đều có nghĩa.
"Mặt trời như quả cầu lửa" dùng biện pháp tu từ nào?|So sánh|Nhân hóa|Ẩn dụ|Hoán dụ|Có từ so sánh "như".
"Ông mặt trời mỉm cười" dùng biện pháp tu từ nào?|Nhân hóa|So sánh|Hoán dụ|Điệp ngữ|Gán hành động của người cho vật.
"Áo nâu liền với áo xanh" (chỉ nông dân và công nhân) là biện pháp nào?|Hoán dụ|So sánh|Nhân hóa|Nói quá|Lấy trang phục để gọi người mặc.
Từ "chân" trong "chân bàn" được dùng theo nghĩa nào?|Nghĩa chuyển|Nghĩa gốc|Từ trái nghĩa|Từ đồng âm|Nghĩa gốc là bộ phận cơ thể người, động vật.
Từ nào viết đúng chính tả?|Sạch sẽ|Xạch xẽ|Sạch xẽ|Xạch sẽ|Từ láy âm s.
Cụm từ nào là cụm danh từ?|Những bông hoa đỏ|Đang chạy nhanh|Rất đẹp|Học chăm chỉ|Trung tâm của cụm là danh từ "bông hoa".`,
v6doc:`Truyện "Thánh Gióng" thuộc thể loại nào?|Truyền thuyết|Truyện cười|Truyện ngụ ngôn|Hồi kí|Truyền thuyết kể về nhân vật, sự kiện gắn với lịch sử.
Truyện "Thạch Sanh" thuộc thể loại nào?|Truyện cổ tích|Truyền thuyết|Hồi kí|Thơ lục bát|Kể về nhân vật dũng sĩ, có yếu tố kì ảo.
Thơ lục bát có cặp câu mấy chữ?|6 chữ và 8 chữ|5 chữ và 7 chữ|7 chữ và 7 chữ|4 chữ và 6 chữ|Lục là sáu, bát là tám.
Người kể chuyện xưng "tôi" là ngôi thứ mấy?|Ngôi thứ nhất|Ngôi thứ hai|Ngôi thứ ba|Không có ngôi|Xưng "tôi" kể lại điều mình trải qua.
"Dế Mèn phiêu lưu kí" là của nhà văn nào?|Tô Hoài|Nam Cao|Võ Quảng|Nguyễn Nhật Ánh|Dế Mèn học bài học đầu đời sau cái chết của Dế Choắt.
Khi viết bài văn tả cảnh sinh hoạt, nên làm gì trước?|Quan sát và ghi lại chi tiết|Viết kết bài|Chép bài mẫu|Đếm số chữ|Có quan sát mới có chi tiết sống động.`,
s7su:`Ai dẹp loạn 12 sứ quân, lập nước Đại Cồ Việt?|Đinh Bộ Lĩnh|Ngô Quyền|Lê Hoàn|Lý Công Uẩn|Năm 968 ông lên ngôi, đặt tên nước là Đại Cồ Việt.
Lý Công Uẩn dời đô về Đại La năm nào?|1010|938|1054|1225|Ông đổi tên Đại La thành Thăng Long.
Ai chỉ huy kháng chiến chống Tống trên sông Như Nguyệt?|Lý Thường Kiệt|Trần Hưng Đạo|Lê Lợi|Ngô Quyền|Cuộc kháng chiến năm 1075–1077.
Nhà Trần mấy lần đánh thắng quân xâm lược Mông – Nguyên?|3 lần|1 lần|2 lần|5 lần|Các năm 1258, 1285 và 1287–1288.
Trận Bạch Đằng năm 1288 gắn với vị tướng nào?|Trần Hưng Đạo|Ngô Quyền|Lê Hoàn|Quang Trung|Trận năm 938 mới là của Ngô Quyền.
Ai lãnh đạo khởi nghĩa Lam Sơn?|Lê Lợi|Trần Quốc Tuấn|Hồ Quý Ly|Mạc Đăng Dung|Khởi nghĩa 1418–1427, giành lại độc lập từ nhà Minh.
Ai đến châu Mỹ năm 1492?|Cô-lôm-bô|Ma-gien-lan|Va-xcô đơ Ga-ma|Mác-cô Pô-lô|C. Cô-lôm-bô mở đầu việc người châu Âu đến châu Mỹ.`,
s7dia:`Dãy núi nào là ranh giới tự nhiên giữa châu Âu và châu Á?|U-ran|An-pơ|Hi-ma-lay-a|An-đét|Dãy U-ran chạy theo hướng bắc – nam.
Châu lục nào có diện tích lớn nhất?|Châu Á|Châu Phi|Châu Mỹ|Châu Âu|Khoảng 44,4 triệu km² kể cả đảo.
Đỉnh núi cao nhất thế giới nằm ở dãy núi nào?|Hi-ma-lay-a|An-đét|Cooc-đi-e|An-pơ|Đỉnh Ê-vơ-rét.
Hoang mạc nóng lớn nhất thế giới là gì?|Xa-ha-ra|Gô-bi|Ca-la-ha-ri|A-ta-ca-ma|Nằm ở Bắc Phi.
Rừng A-ma-dôn nằm chủ yếu ở nước nào?|Bra-xin|Ấn Độ|Ca-na-đa|Ai Cập|Rừng nhiệt đới lớn nhất thế giới.
Châu lục nào lạnh nhất thế giới?|Châu Nam Cực|Châu Âu|Châu Á|Châu Mỹ|Gần như toàn bộ bề mặt phủ băng.`,
s6su:`Người tối cổ biết làm ra công cụ đầu tiên bằng gì?|Đá|Sắt|Nhựa|Thép|Công cụ đá ghè đẽo thô sơ.
Kim tự tháp là công trình nổi tiếng của nền văn minh nào?|Ai Cập cổ đại|La Mã cổ đại|Trung Quốc cổ đại|Hy Lạp cổ đại|Kim tự tháp là lăng mộ của các Pha-ra-ông.
Nền văn minh Ai Cập cổ đại hình thành bên con sông nào?|Sông Nin|Sông Hằng|Hoàng Hà|Sông Mê Kông|Phù sa sông Nin giúp trồng trọt.
Nhà nước đầu tiên của người Việt là gì?|Văn Lang|Âu Lạc|Đại Việt|Vạn Xuân|Đứng đầu là Hùng Vương.
Thành Cổ Loa gắn với vị vua nào?|An Dương Vương|Hùng Vương|Lý Nam Đế|Ngô Quyền|Kinh đô nước Âu Lạc.
Khởi nghĩa Hai Bà Trưng nổ ra năm nào?|Năm 40|Năm 248|Năm 542|Năm 938|Mùa xuân năm 40 tại Hát Môn.
Ngô Quyền thắng quân Nam Hán trên sông nào năm 938?|Bạch Đằng|Như Nguyệt|Hồng|Mê Kông|Chấm dứt thời kì Bắc thuộc.
Trống đồng Đông Sơn là hiện vật tiêu biểu của thời nào?|Văn Lang – Âu Lạc|Nhà Trần|Nhà Lý|Nhà Nguyễn|Hoa văn trên trống kể về đời sống người Việt cổ.`,
s6dia:`Đường vĩ tuyến gốc 0° còn gọi là gì?|Xích đạo|Chí tuyến Bắc|Vòng cực|Kinh tuyến gốc|Xích đạo chia Trái Đất thành hai nửa cầu Bắc, Nam.
Kinh tuyến gốc đi qua đài thiên văn nào?|Grin-uých (Anh)|Pa-ri (Pháp)|Hà Nội (Việt Nam)|Tô-ki-ô (Nhật)|Quy ước là 0° kinh độ.
Trên bản đồ tỉ lệ 1 : 100 000, 1 cm ứng với bao nhiêu ngoài thực tế?|1 km|100 m|10 km|100 km|100 000 cm = 1 km.
Trái Đất quay một vòng quanh Mặt Trời hết bao lâu?|Khoảng 365 ngày 6 giờ|24 giờ|30 ngày|7 ngày|24 giờ là thời gian tự quay quanh trục.
Lớp nào của Trái Đất ở trong cùng?|Lõi (nhân)|Vỏ|Man-ti|Khí quyển|Thứ tự: vỏ, man-ti, lõi.
Đồng bằng sông Cửu Long được bồi đắp chủ yếu bởi điều gì?|Phù sa sông Mê Kông|Cát sa mạc|Dung nham núi lửa|Băng tan|Sông mang phù sa lắng đọng thành đồng bằng.
Hiện tượng nào do nội lực sinh ra?|Núi lửa phun|Gió thổi mòn đá|Sóng vỗ bờ|Nước chảy xói đất|Nội lực sinh ra từ bên trong Trái Đất.`,
logic:`Khối rubik 3x3 có mấy ô màu ở mỗi mặt?|9|6|12|27|3 hàng, mỗi hàng 3 ô.
Có 3 quả bóng, 1 quả nặng hơn. Dùng cân thăng bằng ít nhất mấy lần để chắc chắn tìm ra?|1 lần|2 lần|3 lần|4 lần|Đặt mỗi bên 1 quả: lệch thì thấy ngay, bằng thì là quả còn lại.
An cao hơn Bình. Bình cao hơn Chi. Ai thấp nhất?|Chi|An|Bình|Không biết được|Chi thấp hơn Bình, Bình thấp hơn An.
Hôm qua là thứ Tư. Ngày mai là thứ mấy?|Thứ Sáu|Thứ Năm|Thứ Bảy|Thứ Ba|Hôm nay là thứ Năm.
Có 5 bạn, mỗi bạn bắt tay nhau đúng một lần. Có mấy cái bắt tay?|10|20|25|5|5 × 4 : 2 = 10.
Cây nến dài 12 cm cháy 2 cm mỗi giờ. Sau mấy giờ còn 4 cm?|4 giờ|6 giờ|2 giờ|8 giờ|Cháy mất 8 cm, mỗi giờ 2 cm.
Cưa một khúc gỗ thành 5 đoạn cần cưa mấy lần?|4 lần|5 lần|6 lần|10 lần|Mỗi lần cưa tăng thêm một đoạn.
Ba bạn đạp ba chiếc xe hết 30 phút đến công viên. Sáu bạn đạp sáu chiếc xe cùng tốc độ thì mất bao lâu?|30 phút|60 phút|15 phút|90 phút|Các bạn đi cùng lúc nên thời gian không đổi.
Nếu mọi robot đều cần pin, và Bíp là robot, thì điều nào đúng?|Bíp cần pin|Bíp không cần pin|Mọi thứ cần pin đều là robot|Bíp là con người|Suy luận từ cái chung ra cái riêng.
Trong hộp có 5 squishy hồng và 5 squishy xanh. Nhắm mắt lấy ít nhất mấy cái để chắc chắn có 2 cái cùng màu?|3|2|6|10|Hai cái đầu có thể khác màu, cái thứ ba chắc chắn trùng.`,
};
// Kỹ năng sống: tên | các ý (ngăn bằng ;) | câu hỏi | đúng | sai | sai | thử ngay hôm nay
const SKILLS = `Số điện thoại khẩn cấp|113: công an;114: cứu hỏa, cứu nạn;115: cấp cứu y tế;111: tổng đài bảo vệ trẻ em, gọi miễn phí|Thấy nhà hàng xóm bốc cháy, con gọi số nào?|114|113|115|Đọc thuộc bốn số này và số điện thoại ba mẹ cho người nhà nghe.
Sơ cứu khi bị bỏng nhẹ|Xả nước mát sạch từ 15 đến 20 phút;Không bôi kem đánh răng, nước mắm hay đá lạnh;Che bằng gạc sạch rồi báo người lớn|Bị bỏng nhẹ ở tay, việc đầu tiên là gì?|Xả nước mát sạch|Bôi kem đánh răng|Chườm đá lạnh|Chỉ cho người nhà cách xả nước đúng khi bị bỏng.
Thoát khỏi đám cháy|Báo động thật to rồi thoát ra ngay, không tiếc đồ;Cúi thấp người vì khói bay lên cao;Sờ cửa bằng mu bàn tay, nóng thì đừng mở;Không dùng thang máy|Trong phòng nhiều khói, con di chuyển thế nào?|Cúi thấp người và ra ngoài|Đứng thẳng chạy|Trốn dưới gầm giường|Cùng ba mẹ tìm hai lối thoát trong nhà và chọn điểm hẹn bên ngoài.
An toàn khi ở gần nước|Chỉ bơi khi có người lớn trông;Thấy bạn đuối nước, không nhảy xuống cứu;La to gọi người lớn, ném phao hoặc đưa sào, gọi 115|Thấy bạn đuối nước, con làm gì?|La to, ném phao hoặc vật nổi|Nhảy xuống cứu ngay|Chạy về nhà và im lặng|Kể tên ba vật quanh nhà có thể dùng làm phao cứu sinh.
Giữ bí mật mật khẩu|Mật khẩu dài, dễ nhớ với con nhưng khó đoán;Không đưa cho bạn bè, kể cả bạn thân;Không dùng ngày sinh hay tên mình|Bạn thân xin mật khẩu tài khoản game, con nên làm gì?|Từ chối nhẹ nhàng|Đưa vì là bạn thân|Đổi mật khẩu cho nhau|Cùng ba mẹ kiểm tra lại một mật khẩu đang dùng.
Người lạ nhắn tin trên mạng|Không gửi ảnh, địa chỉ, tên trường cho người lạ;Không hẹn gặp người chỉ quen qua mạng;Thấy khó chịu thì chụp màn hình, chặn và kể ba mẹ|Người lạ trong game hỏi địa chỉ nhà, con làm gì?|Không trả lời, chặn và kể ba mẹ|Gửi địa chỉ|Hỏi lại địa chỉ của họ|Kể ba mẹ nghe những ai đang có trong danh sách bạn trên game.
Chia tiền tiêu vặt|Chia ba phần: tiêu, để dành, chia sẻ;Ghi lại mỗi khoản đã mua;Chờ một ngày trước khi mua món không cần gấp|Muốn mua một món đồ chơi chưa cần gấp, con nên làm gì trước?|Chờ một ngày rồi nghĩ lại|Mua liền|Mượn tiền bạn|Ghi lại các khoản con đã tiêu trong tuần này.
Học tập trung theo quả cà chua|Chọn đúng một việc;Cất điện thoại, đặt giờ 15 đến 25 phút;Hết giờ nghỉ 5 phút, đứng dậy vận động|Trong lúc đang tính giờ tập trung, chợt nhớ chuyện khác thì sao?|Ghi ra giấy rồi làm tiếp|Bỏ đi làm chuyện đó|Mở điện thoại xem|Làm một lượt 15 phút với bài khó nhất hôm nay.
Ghi nhớ bằng cách tự kiểm tra|Đọc xong gấp sách lại và nói ra điều vừa học;Ôn lại sau 1 ngày, 3 ngày, 7 ngày;Giảng lại cho người khác là cách nhớ lâu nhất|Cách nào giúp nhớ bài lâu hơn?|Gấp sách và tự kể lại|Đọc đi đọc lại nhiều lần|Tô màu cả trang|Giảng lại một bài hôm nay cho người nhà trong 2 phút.
Khi con đang giận|Dừng lại, thở chậm 5 lần;Gọi tên cảm xúc: "Con đang bực vì...";Bình tĩnh rồi mới nói điều mình muốn|Đang giận anh chị em, con nên làm gì trước?|Dừng lại và thở chậm|Nói thật to|Ném đồ|Thử hít vào đếm 4, thở ra đếm 6, làm năm lần.
Xin lỗi cho đúng|Nói rõ mình sai gì;Không đổ lỗi, không nói "nhưng mà";Hỏi xem có thể sửa bằng cách nào|Lời xin lỗi nào tốt nhất?|Mình xin lỗi vì làm rách sách của bạn, mình sẽ dán lại|Thì xin lỗi là được chứ gì|Mình xin lỗi nhưng tại bạn trước|Nghĩ xem có ai con muốn xin lỗi hoặc cảm ơn không, rồi nói hôm nay.
Nói không khi bị rủ rê|Nhìn thẳng, nói ngắn gọn: "Mình không làm đâu";Đưa ra việc khác cùng làm;Bị ép tiếp thì đi chỗ khác và kể người lớn|Bạn rủ trốn học đi chơi, con trả lời sao?|Mình không đi đâu, tan học rồi mình chơi|Đi vì sợ bạn giận|Im lặng đi theo|Tập nói câu từ chối trước gương ba lần.
Khi bị bắt nạt|Đó không phải lỗi của con;Tránh đánh lại, đến chỗ có người lớn;Kể ngay cho ba mẹ, thầy cô, hoặc gọi 111|Bị bạn dọa không được kể ai, con làm gì?|Kể ngay cho người lớn tin cậy|Giữ bí mật|Tìm bạn khác đánh lại|Viết tên ba người lớn con có thể kể mọi chuyện.
Nấu cơm bằng nồi điện|Vo gạo nhẹ, đổ nước theo vạch;Lau khô đáy nồi trước khi đặt vào;Cơm chín để thêm 10 phút rồi xới|Trước khi đặt nồi vào bếp điện cần làm gì?|Lau khô đáy nồi|Đổ thêm muối|Cắm điện trước|Nấu cơm cho cả nhà với ba mẹ bên cạnh.
Giặt và xếp đồ|Tách đồ trắng và đồ màu;Lộn túi quần kiểm tra;Phơi chỗ thoáng, khô thì xếp ngay|Trước khi giặt cần kiểm tra gì?|Túi quần áo|Số nút áo|Giá tiền áo|Tự xếp quần áo của mình tối nay.
Đi đường an toàn|Đội mũ bảo hiểm và cài quai;Đi sát lề phải, nhìn trước sau khi rẽ;Không đùa giỡn, không nghe tai nghe khi chạy xe|Khi muốn rẽ xe đạp, con làm gì?|Quan sát, ra hiệu rồi mới rẽ|Rẽ thật nhanh|Vừa rẽ vừa xem điện thoại|Kiểm tra quai mũ bảo hiểm của mình có vừa không.
Ngủ đủ để học giỏi|Tới 12 tuổi cần 9 đến 12 giờ mỗi đêm, từ 13 tuổi cần 8 đến 10 giờ;Tắt màn hình trước khi ngủ một tiếng;Đi ngủ và thức dậy cùng một giờ|Việc nào giúp dễ ngủ?|Tắt màn hình sớm|Chơi game tới lúc ngủ|Uống trà sữa buổi tối|Tối nay để điện thoại ngoài phòng ngủ.
Đọc nhãn thực phẩm|Xem hạn sử dụng trước tiên;Nhìn lượng đường ở bảng thành phần;Bao bì phồng, rách thì không ăn|Nhìn gì đầu tiên trên bao bì?|Hạn sử dụng|Màu sắc|Quà tặng kèm|Đọc nhãn một món ăn vặt trong nhà và nói lượng đường.
Lập kế hoạch cho ngày mai|Viết ba việc quan trọng nhất;Làm việc khó trước khi còn tỉnh táo;Chuẩn bị cặp, đồng phục từ tối|Nên chuẩn bị cặp sách lúc nào?|Tối hôm trước|Lúc sắp trễ học|Khi đến lớp|Viết ba việc quan trọng của ngày mai.
Bắt chuyện với bạn mới|Bắt đầu bằng một điều hai người cùng thấy;Hỏi câu mở: "Bạn thích chơi gì?";Lắng nghe rồi hỏi thêm|Câu nào dễ bắt chuyện nhất?|Bạn cũng thích rubik hả, bạn chơi lâu chưa?|Sao bạn im vậy?|Tránh ra coi|Hỏi thăm một bạn trong lớp một câu mới.
Nhận biết tin giả|Xem ai đăng và đăng ngày nào;Tìm thêm một nguồn đáng tin nói cùng điều đó;Tựa đề càng giật gân càng phải nghi ngờ|Thấy tin "được nghỉ học cả tháng", con làm gì?|Hỏi thầy cô hoặc xem trang của trường|Chia sẻ ngay|Nghỉ học luôn|Tìm một tin đáng ngờ và cùng ba mẹ kiểm tra.
Bảo vệ cơ thể mình|Không ai được đụng vào vùng đồ lót của con;Thấy khó chịu thì nói "Không", bỏ đi và kể ngay;Bí mật làm con buồn hay sợ thì không cần giữ|Ai đó đụng chạm làm con khó chịu và bảo giữ bí mật, con làm gì?|Bỏ đi và kể ba mẹ ngay|Giữ bí mật|Tự trách mình|Nói cho ba mẹ biết con tin ai nhất khi cần giúp.
Cầm máu và chảy máu cam|Vết thương nhỏ: rửa sạch, ép gạc sạch;Chảy máu cam: ngồi cúi nhẹ về trước, bóp cánh mũi khoảng 10 phút;Không ngửa đầu ra sau|Bị chảy máu cam, con ngồi thế nào?|Cúi nhẹ về phía trước|Ngửa đầu ra sau|Nằm xuống|Tìm hộp y tế trong nhà và kiểm tra còn gạc không.
Dùng AI để học cho đúng|Hỏi để hiểu cách làm, không chép đáp án;AI có thể sai nên phải kiểm tra lại;Không đưa thông tin cá nhân, và dùng cùng người lớn|AI đưa lời giải bài Toán, con nên làm gì?|Đọc hiểu, kiểm tra rồi tự làm lại|Chép vào vở|Tin ngay vì máy không sai|Nói ba mẹ nghe một điều con nghĩ AI có thể trả lời sai.`;
const HABITS = {
  k: [['ngu', 'Ngủ đúng giờ tối qua'], ['nuoc', 'Uống đủ nước'], ['vandong', 'Vận động hoặc đá banh'], ['matnghi', 'Cho mắt nghỉ sau mỗi 20 phút'], ['tro', 'Trò chuyện với người nhà hoặc một bạn']],
  p: [['ngu', 'Lên giường đúng giờ tối qua'], ['sang', 'Ăn sáng trước khi đi học'], ['bua', 'Ăn trưa và tối đúng bữa'], ['cap', 'Soạn cặp từ tối'], ['baitap', 'Làm bài tập ở lớp trước khi chơi']],
};
const MOVES = ['Nhảy dang tay chân 20 cái', 'Đứng một chân mỗi bên 20 giây', 'Chạy tại chỗ nâng cao đùi', 'Vươn vai, xoay cổ và vai thật chậm', 'Ngồi xuống đứng lên 12 cái', 'Ném bắt banh hoặc squishy 20 lần', 'Đi uống một ly nước và nhìn ra xa'];
// Thử thách có ảnh: tên | cách làm | sao
const CATALOG = {
  k: `Giải rubik 5 lượt|Bấm giờ 5 lượt, chụp bảng thời gian và khối đã giải xong. Ghi lại lượt nhanh nhất.|15
Kỹ sư mô hình|Lắp một mô hình, viết 5 bước hướng dẫn cho người chưa biết lắp. Chụp mô hình và tờ hướng dẫn.|25
Đo tốc độ sút banh|Đo quãng đường và thời gian banh lăn 5 lần, tính tốc độ v = s : t. Chụp bảng số liệu.|25
Thiết kế robot giúp việc nhà|Vẽ robot, chú thích ít nhất 5 bộ phận và công dụng bằng tiếng Anh.|20
Sơ đồ tư duy một chương|Chọn chương sắp kiểm tra, vẽ sơ đồ trên một trang giấy.|20
Nấu một món cho cả nhà|Có người lớn bên cạnh. Chụp món ăn và ghi công thức.|25
Dạy em một bài|Giảng cho em một dạng Toán trong 10 phút. Chụp tờ nháp hai anh em làm.|20
Đọc sách 30 phút|Đọc sách giấy, viết 5 câu về điều con thích nhất.|15`,
  p: `Nặn tế bào bằng đất nặn|Nặn tế bào động vật hoặc thực vật, gắn nhãn màng, chất tế bào, nhân. Chụp ảnh khoe ba mẹ.|25
Tự làm squishy giấy|Vẽ, cắt, dán băng keo trong, nhồi bông. Tính diện tích tờ giấy đã dùng.|20
Nặn hệ Mặt Trời|Nặn 8 hành tinh đúng thứ tự, viết tên từng hành tinh.|25
Góc học tập gọn gàng|Dọn bàn học, chụp ảnh trước và sau.|15
Bảng từ vựng dễ thương|Vẽ 10 từ tiếng Anh của Unit đang học, mỗi từ một hình.|20
Phỏng vấn người nhà|Hỏi ông bà hoặc ba mẹ 5 câu về hồi nhỏ, viết lại 8 đến 10 câu.|20
Tập trung 3 quả cà chua|Làm 3 lượt, mỗi lượt 15 phút học và 5 phút nghỉ. Chụp phần bài đã làm.|20
Phụ bếp một bữa|Rửa rau, dọn chén, có người lớn bên cạnh. Chụp mâm cơm.|15`,
};
const REWARDS = {
  k: [['Chọn món cho bữa tối', 60], ['Thêm 30 phút chơi cuối tuần', 80], ['Ba mẹ đá banh cùng con một buổi', 120], ['Một mô hình lắp ráp nhỏ', 400]],
  p: [['Chọn món cho bữa tối', 60], ['Làm đồ thủ công cùng mẹ', 80], ['Rủ một bạn đến nhà chơi', 120], ['Một squishy hoặc hộp đất nặn mới', 300]],
};

// ----- Máy tạo câu hỏi Toán -----
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const vn = x => String(+(+x).toFixed(6)).replace('.', ',').replace('-', '−');
const par = x => x < 0 ? `(${vn(x)})` : vn(x);
const frac = (a, b) => { if (b < 0) { a = -a; b = -b; } const g = gcd(a, b) || 1; a /= g; b /= g; return b === 1 ? vn(a) : (a < 0 ? '−' : '') + `{${Math.abs(a)}/${b}}`; };
// Tạo câu trắc nghiệm số: bỏ đáp án nhiễu trùng, bù thêm số gần đúng.
function num(q, ans, wrongs, ex, unit = '') {
  const set = [vn(ans) + unit], step = Number.isInteger(ans) ? 1 : 0.5;
  for (const w of shuffle(wrongs)) { const s = vn(w) + unit; if (set.length < 4 && Number.isFinite(w) && !set.includes(s)) set.push(s); }
  for (let k = 1; set.length < 4; k++) { const v = ans + (k % 2 ? k : -k) * step; if (ans >= 0 && v < 0) continue; const s = vn(v) + unit; if (!set.includes(s)) set.push(s); }
  return { q, a: set[0], w: set.slice(1), ex };
}
function fra(q, [a, b], wrongs, ex) {
  const set = [frac(a, b)];
  for (const [x, y] of wrongs) { if (!y) continue; const s = frac(x, y); if (set.length < 4 && !set.includes(s)) set.push(s); }
  for (let k = 1; set.length < 4; k++) { const s = frac(a + k, b); if (!set.includes(s)) set.push(s); }
  return { q, a: set[0], w: set.slice(1), ex };
}
const GEN = {
  t6tunhien() {
    const a = R(3, 20), b = R(2, 9), c = R(2, 9);
    return pick([
      () => num(`Tính ${a} + ${b} × ${c}`, a + b * c, [(a + b) * c, a * b + c, a + b + c], `Nhân trước: ${b} × ${c} = ${b * c}, rồi cộng ${a}.`),
      () => num(`Tính (${a} + ${b}) × ${c}`, (a + b) * c, [a + b * c, a * c + b, (a + b) + c], `Trong ngoặc trước: ${a + b}, rồi nhân ${c}.`),
      () => { const x = R(5, 40), s = R(3, 30); return num(`Tìm x biết x + ${s} = ${x + s}`, x, [x + 2 * s, x + s, x + 10], `x = ${x + s} − ${s} = ${x}.`); },
      () => { const x = R(3, 15); return num(`Tìm x biết ${b} × x = ${b * x}`, x, [b * x - b, x + b, x + 1], `x = ${b * x} : ${b} = ${x}.`); },
      () => { const p = R(3, 12) * 1000, n = R(2, 6), t = Math.ceil((p * n + 1000) / 50000) * 50000; return num(`Mua ${n} cây viết giá ${vn(p / 1000)} nghìn đồng một cây, đưa ${t / 1000} nghìn đồng. Được thối lại bao nhiêu nghìn đồng?`, (t - p * n) / 1000, [t / 1000 - p / 1000, p * n / 1000, (t - p * n) / 1000 + 10], `Tiền viết: ${p * n / 1000} nghìn. Lấy ${t / 1000} − ${p * n / 1000}.`); },
    ])();
  },
  t6luythua() {
    return pick([
      () => { const a = R(2, 5), n = R(2, 4), v = a ** n; return num(`Tính ${a}^${n}`, v, [a * n, a ** (n - 1), n ** a, a + n], `${a}^${n} là ${n} thừa số ${a} nhân nhau, bằng ${v}.`); },
      () => { const a = pick([2, 3, 5, 7]), m = R(2, 6), n = R(2, 6); return { q: `Viết ${a}^${m} × ${a}^${n} thành một lũy thừa`, a: `${a}^${m + n}`, w: [...new Set([`${a}^${m * n}`, `${a * a}^${m + n}`, `${a}^${m + n + 1}`, `${a}^${m + n - 1}`])].filter(s => s !== `${a}^${m + n}`).slice(0, 3), ex: `Cùng cơ số thì cộng số mũ: ${m} + ${n}.` }; },
      () => { const a = pick([2, 3, 5, 7]), n = R(2, 4), m = n + R(2, 5), d = m - n; return { q: `Viết ${a}^${m} : ${a}^${n} thành một lũy thừa`, a: `${a}^${d}`, w: [`${a}^${m + n}`, `${a}^${d + 1}`, `1^${d}`], ex: `Cùng cơ số thì trừ số mũ: ${m} − ${n}.` }; },
    ])();
  },
  t6chiahet() {
    return pick([
      () => { const g = R(2, 9), [x, y] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]); return num(`ƯCLN(${g * x}, ${g * y}) là số nào?`, g, [g * x, g * y, g * x * y, 1, g * 2], `${g * x} = ${g} × ${x}; ${g * y} = ${g} × ${y}, mà ${x} và ${y} nguyên tố cùng nhau.`); },
      () => { const a = R(4, 12), b = a + R(1, 6), l = a * b / gcd(a, b); return num(`BCNN(${a}, ${b}) là số nào?`, l, [a * b, l * 2, gcd(a, b), a + b], `${l} là số nhỏ nhất khác 0 chia hết cho cả ${a} và ${b}.`); },
      () => { const d = pick([3, 9]), ok = d * R(30, 100); const w = []; while (w.length < 3) { const x = R(100, 900); if (x % d && !w.includes(vn(x))) w.push(vn(x)); } return { q: `Số nào chia hết cho ${d}?`, a: vn(ok), w, ex: `Tổng các chữ số của ${ok} chia hết cho ${d}.` }; },
      () => { const pr = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], co = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51]; const p = pick(pr); return { q: 'Số nào là số nguyên tố?', a: vn(p), w: shuffle(co).slice(0, 3).map(vn), ex: `${p} chỉ có hai ước là 1 và ${p}.` }; },
    ])();
  },
  t6nguyen() {
    const a = R(-15, 15) || 4, b = -R(2, 12);
    return pick([
      () => num(`Tính ${par(a)} + ${par(b)}`, a + b, [a - b, b - a, -(a + b), Math.abs(a) + Math.abs(b)], a < 0 ? 'Hai số âm: cộng phần số rồi đặt dấu trừ trước kết quả.' : 'Hai số trái dấu: lấy số lớn trừ số nhỏ (bỏ dấu), giữ dấu của số có phần số lớn hơn.'),
      () => num(`Tính ${par(a)} − ${par(b)}`, a - b, [a + b, b - a, -(a + b)], `Trừ số âm là cộng số đối: ${vn(a)} + ${-b}.`),
      () => { const x = R(2, 9) * pick([1, -1]), y = -R(2, 9); return num(`Tính ${par(x)} × ${par(y)}`, x * y, [-x * y, x + y, x - y], x * y > 0 ? 'Âm nhân âm ra dương.' : 'Khác dấu nhân nhau ra âm.'); },
      () => { const t = R(-5, 3), d = R(4, 10); return num(`Nhiệt độ buổi trưa là ${vn(t)} °C, đêm giảm ${d} °C. Nhiệt độ đêm là bao nhiêu?`, t - d, [t + d, d - t, -t - d], `${vn(t)} − ${d} = ${vn(t - d)}.`, ' °C'); },
    ])();
  },
  t6hinhphang() {
    const a = R(4, 15), b = R(3, 12), h = R(2, 5) * 2;
    return pick([
      () => num(`Hình chữ nhật dài ${a + 3} cm, rộng ${b} cm. Chu vi là bao nhiêu?`, 2 * (a + 3 + b), [(a + 3) * b, a + 3 + b, 2 * (a + 3) + b], `(${a + 3} + ${b}) × 2.`, ' cm'),
      () => num(`Hình vuông cạnh ${a} cm có diện tích bao nhiêu?`, a * a, [4 * a, 2 * a, a * a + a], `${a} × ${a} = ${a * a}.`, ' cm^2'),
      () => num(`Hình bình hành có cạnh đáy ${a} cm, chiều cao ${h} cm. Diện tích là bao nhiêu?`, a * h, [a * h / 2, 2 * (a + h), a + h], `Đáy nhân chiều cao: ${a} × ${h}.`, ' cm^2'),
      () => num(`Hình thoi có hai đường chéo ${a} cm và ${h} cm. Diện tích là bao nhiêu?`, a * h / 2, [a * h, a + h, 2 * (a + h)], `Tích hai đường chéo chia 2.`, ' cm^2'),
    ])();
  },
  t6phanso() {
    const b = R(2, 7), d = R(2, 7), a = R(1, b - 1), c = R(1, d - 1);
    return pick([
      () => fra(`Tính {${a}/${b}} + {${c}/${d}}`, [a * d + c * b, b * d], [[a + c, b + d], [a * c, b * d], [a + c, b * d]], `Quy đồng mẫu ${b * d / gcd(b, d)} rồi cộng tử.`),
      () => fra(`Tính {${a}/${b}} × {${c}/${d}}`, [a * c, b * d], [[a * d, b * c], [a + c, b + d], [a * c, b + d]], 'Tử nhân tử, mẫu nhân mẫu.'),
      () => fra(`Tính {${a}/${b}} : {${c}/${d}}`, [a * d, b * c], [[a * c, b * d], [b * c, a * d], [a + d, b + c]], `Nhân với phân số nghịch đảo {${d}/${c}}.`),
      () => { const n = b * R(3, 9); return num(`{${a}/${b}} của ${n} là bao nhiêu?`, n / b * a, [n / b, n - a, n * a], `${n} : ${b} × ${a}.`); },
    ])();
  },
  t6thapphan() {
    const x = R(11, 95) / 10, y = R(11, 95) / 10;
    return pick([
      () => num(`Tính ${vn(x)} + ${vn(y)}`, x + y, [x + y + 1, x + y - 1, (x + y) * 10], 'Đặt dấu phẩy thẳng cột rồi cộng.'),
      () => { const p = pick([10, 20, 25, 50]), n = R(2, 20) * 20; return num(`${p}% của ${n} là bao nhiêu?`, n * p / 100, [n / p, n - p, n * p / 10], `${n} × ${p} : 100.`); },
      () => { const g = R(5, 20) * 10, p = pick([10, 20, 30, 50]); return num(`Hộp đất nặn giá ${g} nghìn đồng, giảm ${p}%. Còn phải trả bao nhiêu nghìn đồng?`, g * (100 - p) / 100, [g * p / 100, g - p, g], `Giảm ${vn(g * p / 100)} nghìn, lấy ${g} trừ đi.`); },
    ])();
  },
  t7huuti() {
    const b = R(2, 6), d = R(2, 6), a = R(1, 7) * pick([1, -1]), c = R(1, 7), A = (a < 0 ? '−' : '') + `{${Math.abs(a)}/${b}}`;
    return pick([
      () => fra(`Tính ${A} + {${c}/${d}}`, [a * d + c * b, b * d], [[a + c, b + d], [a * d - c * b, b * d], [-a * d - c * b, b * d]], `Quy đồng mẫu ${b * d / gcd(b, d)} rồi cộng tử, để ý dấu.`),
      () => fra(`Tính ${A} − {${c}/${d}}`, [a * d - c * b, b * d], [[a * d + c * b, b * d], [c * b - a * d, b * d], [a - c, b + d]], `Quy đồng mẫu ${b * d / gcd(b, d)} rồi trừ tử.`),
      () => fra(`Tính ${A} × {${c}/${d}}`, [a * c, b * d], [[-a * c, b * d], [a * d, b * c], [a + c, b + d]], 'Tử nhân tử, mẫu nhân mẫu, xác định dấu trước.'),
      () => fra(`Tính ${A} : {${c}/${d}}`, [a * d, b * c], [[a * c, b * d], [-a * d, b * c], [b * c, a * d]], `Nhân với nghịch đảo {${d}/${c}}.`),
      () => fra(`Tìm x biết x − {${c}/${d}} = ${A}`, [a * d + c * b, b * d], [[a * d - c * b, b * d], [c * b - a * d, b * d], [a * c, b * d]], `Chuyển vế đổi dấu: x = ${A} + {${c}/${d}}.`),
    ])();
  },
  t7luythua() {
    return pick([
      () => { const a = R(1, 3), b = a + R(1, 3), n = R(2, 3); return fra(`Tính ({${a}/${b}})^${n}`, [a ** n, b ** n], [[a * n, b * n], [a ** n, b], [a, b ** n]], 'Lũy thừa cả tử lẫn mẫu.'); },
      () => { const a = -R(2, 4), n = R(2, 4); return num(`Tính (${vn(a)})^${n}`, a ** n, [-(a ** n), a * n, -a * n], n % 2 ? 'Số mũ lẻ thì kết quả âm.' : 'Số mũ chẵn thì kết quả dương.'); },
      () => { const m = R(2, 5), n = R(2, 4), k = m * n; return { q: `Viết (x^${m})^${n} thành một lũy thừa (x khác 0 và 1)`, a: `x^${k}`, w: [...new Set([`x^${m + n}`, `x^${k + 1}`, `x^${m ** n}`, `x^${k - 1}`, `x^${k + 2}`])].filter(s => s !== `x^${k}`).slice(0, 3), ex: `Lũy thừa của lũy thừa thì nhân số mũ: ${m} × ${n}.` }; },
    ])();
  },
  t7canbac() {
    return pick([
      () => { const n = R(4, 15); return num(`Căn bậc hai số học của ${n * n} là số nào?`, n, [-n, n * n / 2, n * 2], `Vì ${n}^2 = ${n * n} và ${n} không âm.`); },
      () => { const a = -R(2, 20), b = R(1, 15); return num(`Tính |${vn(a)}| + ${b}`, -a + b, [a + b, a - b, -a], `|${vn(a)}| = ${-a}.`); },
      () => { const x = R(1000, 9999) / 1000, r = Math.round(+(x * 10).toFixed(6)) / 10; return num(`Làm tròn ${vn(x)} đến hàng phần mười`, r, [r + 0.1, r - 0.1, Math.round(x)], 'Nhìn chữ số hàng phần trăm: từ 5 trở lên thì tăng 1.'); },
      () => { const s = pick([2, 3, 5, 6, 7, 10, 11]); return { q: 'Số nào là số vô tỉ?', a: `√${s}`, w: ['√16', '0,25', '{2/3}'], ex: `${s} không phải số chính phương nên √${s} là số vô tỉ.` }; },
    ])();
  },
  t7goc() {
    const a = R(25, 155); const A = a === 90 ? 70 : a;
    return pick([
      () => num(`Hai góc kề bù, một góc ${A}°. Góc kia bao nhiêu độ?`, 180 - A, [A, 360 - A, Math.abs(90 - A)], `Hai góc kề bù có tổng 180°.`, '°'),
      () => num(`Hai đường thẳng cắt nhau tạo góc ${A}°. Góc đối đỉnh với nó bao nhiêu độ?`, A, [180 - A, 360 - A, A / 2], 'Hai góc đối đỉnh bằng nhau.', '°'),
      () => num(`Hai đường thẳng song song bị cắt bởi đường thứ ba. Một góc so le trong bằng ${A}°. Góc so le trong còn lại?`, A, [180 - A, 90, A + 10], 'Song song thì hai góc so le trong bằng nhau.', '°'),
      () => num(`Tia Ot là tia phân giác của góc ${2 * R(20, 60)}°`.replace(/(\d+)°$/, (m, g) => { GEN._g = +g; return `${g}°. Mỗi góc tạo thành bao nhiêu độ?`; }), GEN._g / 2, [GEN._g, 180 - GEN._g, GEN._g * 2], 'Tia phân giác chia góc thành hai góc bằng nhau.', '°'),
    ])();
  },
  t7tamgiac() {
    const a = R(30, 80), b = R(30, 80), c = 180 - a - b;
    return pick([
      () => num(`Tam giác ABC có góc A = ${a}°, góc B = ${b}°. Góc C bằng bao nhiêu?`, c, [a + b, 180 - a, Math.abs(a - b)], `180 − ${a} − ${b} = ${c}.`, '°'),
      () => num(`Tam giác cân tại A có góc A = ${2 * (a >> 1)}°. Góc B bằng bao nhiêu?`, (180 - 2 * (a >> 1)) / 2, [180 - 2 * (a >> 1), 2 * (a >> 1), 60], 'Hai góc đáy bằng nhau: (180° − góc A) : 2.', '°'),
      () => num(`Tam giác vuông có một góc nhọn ${a}°. Góc nhọn còn lại?`, 90 - a, [180 - a, a, 90 + a], 'Hai góc nhọn của tam giác vuông phụ nhau.', '°'),
      () => pick([
        { q: 'Hai cạnh và góc xen giữa bằng nhau thì hai tam giác bằng nhau theo trường hợp nào?', a: 'c.g.c', w: ['c.c.c', 'g.c.g', 'g.g.g'], ex: 'Cạnh – góc – cạnh.' },
        { q: 'Trường hợp nào KHÔNG đủ kết luận hai tam giác bằng nhau?', a: 'g.g.g', w: ['c.c.c', 'c.g.c', 'g.c.g'], ex: 'Ba góc bằng nhau thì hai tam giác vẫn có thể to nhỏ khác nhau.' },
        { q: 'Điểm nằm trên đường trung trực của đoạn AB có tính chất gì?', a: 'Cách đều A và B', w: ['Gần A hơn', 'Là trung điểm AB', 'Nằm ngoài AB'], ex: 'Tính chất đường trung trực của một đoạn thẳng.' }]),
    ])();
  },
  t7tile() {
    const k = R(2, 6), a = R(2, 9), b = R(2, 9);
    return pick([
      () => num(`Tìm x biết {x/${a}} = {${b * k}/${a * k}}`, b, [b * k, a, b + k], `x = ${a} × ${b * k} : ${a * k}.`),
      () => num(`y tỉ lệ thuận với x theo hệ số ${k}. Khi x = ${a} thì y bằng bao nhiêu?`, k * a, [k + a, a, k * a + k], `y = ${k}x = ${k * a}.`),
      () => { const s = a * b * k; return num(`y tỉ lệ nghịch với x theo hệ số ${s}. Khi x = ${a} thì y bằng bao nhiêu?`, s / a, [s * a, s - a, a], `y = ${s} : ${a}.`); },
      () => { const n = R(2, 5), t = R(2, 6) * (n + 1); return num(`${n} robot sơn xong tường trong ${t} giờ. ${n + 1} robot như vậy làm hết mấy giờ?`, n * t / (n + 1), [t, t + 1, t * (n + 1) / n], `Số robot và thời gian tỉ lệ nghịch: ${n} × ${t} : ${n + 1}.`); },
    ])();
  },
  t7dathuc() {
    const a = R(2, 6), b = R(2, 9), x = R(-3, 4) || 2;
    const p = (m, n) => `${m}x ${n < 0 ? '−' : '+'} ${Math.abs(n)}`;
    return pick([
      () => num(`Tính giá trị ${a}x + ${b} tại x = ${vn(x)}`, a * x + b, [a + x + b, a * x - b, a * (x + b)], `Thay x: ${a} × ${par(x)} + ${b}.`),
      () => { const c = R(2, 6), d = R(1, 9); return { q: `Rút gọn (${p(a, b)}) + (${p(c, -d)})`, a: b === d ? `${a + c}x` : p(a + c, b - d), w: [p(a + c, b + d), p(a + c, -(b + d)), `${a + c + b + d}x`], ex: 'Cộng các hạng tử đồng dạng với nhau.' }; },
      () => { const r = R(1, 8); return num(`Nghiệm của đa thức ${a}x − ${a * r} là số nào?`, r, [-r, a * r, a], `${a}x = ${a * r} nên x = ${r}.`); },
      () => { const n = R(3, 6); return num(`Bậc của đa thức ${a}x^${n} − ${b}x^2 + 1 là mấy?`, n, [2, a, n + 2], 'Bậc là số mũ cao nhất của biến.'); },
    ])();
  },
  t7xacsuat() {
    return pick([
      () => { const n = R(1, 5); return fra(`Gieo xúc xắc cân đối. Xác suất ra số chấm không quá ${n} là bao nhiêu?`, [n, 6], [[1, 6], [6 - n, 6], [n + 1, 6], [1, n + 1]], `Có ${n} kết quả thuận lợi trên 6.`); },
      () => { const r = R(1, 5), b = R(1, 5); return fra(`Hộp có ${r} viên bi đỏ, ${b} viên bi xanh. Lấy ngẫu nhiên một viên, xác suất ra bi đỏ là bao nhiêu?`, [r, r + b], [[b, r + b], [r, b], [1, r + b], [1, 2]], `${r} viên đỏ trên tổng ${r + b} viên.`); },
      () => pick([{ q: '"Ngày mai Mặt Trời mọc ở hướng đông" là biến cố gì?', a: 'Chắc chắn', w: ['Không thể', 'Ngẫu nhiên', 'Không xác định'], ex: 'Biến cố chắc chắn luôn xảy ra.' }, { q: '"Gieo một xúc xắc được 7 chấm" là biến cố gì?', a: 'Không thể', w: ['Chắc chắn', 'Ngẫu nhiên', 'Rất dễ xảy ra'], ex: 'Xúc xắc chỉ có 1 đến 6 chấm nên xác suất bằng 0.' }]),
    ])();
  },
  logic() {
    return pick([
      () => { const s = R(1, 9), d = R(2, 7); const a = [0, 1, 2, 3].map(i => s + i * d); return num(`Số tiếp theo: ${a.join(', ')}, ...`, s + 4 * d, [s + 5 * d, a[3] + 1, a[3] + d + 1], `Mỗi số hơn số trước ${d}.`); },
      () => { const s = R(1, 4); const a = [0, 1, 2, 3].map(i => s * 2 ** i); return num(`Số tiếp theo: ${a.join(', ')}, ...`, s * 16, [a[3] + a[1], a[3] + s, s * 15], 'Mỗi số gấp đôi số trước.'); },
      () => { const a = R(1, 5), b = a + R(1, 4), f = [a, b]; while (f.length < 6) f.push(f.at(-1) + f.at(-2)); return num(`Số tiếp theo: ${f.slice(0, 5).join(', ')}, ...`, f[5], [f[4] * 2, f[4] + 1, f[4] + a], 'Mỗi số bằng tổng hai số đứng trước.'); },
      () => { const g = R(2, 6), c = R(2, 6); return num(`Có ${g + c} con vừa gà vừa mèo, đếm được ${2 * g + 4 * c} chân. Có mấy con mèo?`, c, [g, c + 2, g + c], `Nếu toàn gà thì có ${2 * (g + c)} chân, dư ${2 * c} chân, mỗi mèo thêm 2 chân.`); },
      () => { const n = R(3, 8); return num(`Tính 1 + 2 + 3 + ... + ${n * 2}`, n * (2 * n + 1), [n * 2 * n, n * (2 * n + 1) + n, 2 * n * (2 * n + 1)], `Ghép ${n} cặp, mỗi cặp có tổng ${2 * n + 1}.`); },
    ])();
  },
};
// Tách kho chữ
for (const k in BANK) BANK[k] = BANK[k].split('\n').map(l => { const p = l.split('|'); return { q: p[0], a: p[1], w: p.slice(2, 5), ex: p[5] }; });
const SKILL = SKILLS.split('\n').map(l => { const [t, b, q, a, x, y, go] = l.split('|'); return { t, b: b.split(';'), q, a, w: [x, y], go }; });
for (const k in CATALOG) CATALOG[k] = CATALOG[k].split('\n').map(l => { const [t, d, s] = l.split('|'); return { t, d, s: +s }; });
for (const kid of ['k', 'p']) UNITS[kid] = UNITS[kid].map(([n, v, from], i) => {
  const id = `u${kid === 'k' ? 7 : 6}_${i + 1}`;
  TOPICS[kid].push([id, 'anh', `Unit ${i + 1}: ${n}`, from]);
  return { id, n, v: v.split(',').map(x => x.split(':')) };
});
if (typeof module !== 'undefined') module.exports = { GEN, BANK, SKILL, CATALOG, TOPICS, UNITS, HABITS, REWARDS };
