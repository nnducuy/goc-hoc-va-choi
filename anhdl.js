// Kho tiếng Anh: câu mẫu, cặp âm, bài đọc, đoạn trò chuyện, kịch bốn vai. Tự soạn, tăng dần từ A1 tới B2.
// Câu mẫu: câu tiếng Anh, từ chính nằm trong [ ] ~ nghĩa cả câu ~ nghĩa của từ. Chỉ thêm, không sửa từ đã có vì kết quả ghi theo từ.
const CAU_TXT = {
1: `My [name] is Nam. ~ Mình tên là Nam. ~ tên
I [live] in Viet Nam. ~ Mình sống ở Việt Nam. ~ sống
This is my [family]. ~ Đây là gia đình mình. ~ gia đình
My [mother] makes good coffee. ~ Mẹ mình pha cà phê ngon. ~ mẹ
My [father] works in an office. ~ Ba mình làm việc ở văn phòng. ~ ba, cha
I have one [brother]. ~ Mình có một anh trai. ~ anh hoặc em trai
Her [sister] is very funny. ~ Chị của bạn ấy rất vui tính. ~ chị hoặc em gái
I am [hungry]. What's for lunch? ~ Mình đói rồi. Trưa nay ăn gì? ~ đói bụng
Can I have some [water], please? ~ Cho mình xin chút nước nha? ~ nước
We eat [rice] every day. ~ Nhà mình ăn cơm mỗi ngày. ~ cơm, gạo
I like [chicken] with rice. ~ Mình thích ăn gà với cơm. ~ thịt gà
The [soup] is too hot. ~ Canh nóng quá. ~ canh, súp
This [cake] is for you. ~ Cái bánh này cho bạn. ~ bánh ngọt
My favourite [colour] is blue. ~ Màu mình thích nhất là xanh dương. ~ màu
The [ball] is under the chair. ~ Trái banh ở dưới cái ghế. ~ trái banh
Open the [door], please. ~ Mở cửa giúp nha. ~ cửa ra vào
Please close the [window]. ~ Làm ơn đóng cửa sổ. ~ cửa sổ
My [bag] is heavy. ~ Cặp của mình nặng. ~ cặp, túi
I go to [school] by bike. ~ Mình đi học bằng xe đạp. ~ trường học
Our [teacher] is kind. ~ Cô giáo của tụi mình hiền. ~ thầy cô giáo
She is my best [friend]. ~ Bạn ấy là bạn thân nhất của mình. ~ bạn bè
I get up at six in the [morning]. ~ Mình thức dậy lúc sáu giờ sáng. ~ buổi sáng
We play outside in the [afternoon]. ~ Tụi mình chơi ngoài trời buổi chiều. ~ buổi chiều
Good [night]! Sleep well. ~ Chúc ngủ ngon! ~ ban đêm
It is [hot] today. ~ Hôm nay trời nóng. ~ nóng
Take your umbrella. It's [raining]. ~ Mang dù theo. Trời đang mưa. ~ đang mưa
The [sun] is very bright. ~ Mặt trời rất chói. ~ mặt trời
I can see a [bird] in the tree. ~ Mình thấy một con chim trên cây. ~ con chim
My [cat] sleeps all day. ~ Con mèo nhà mình ngủ cả ngày. ~ con mèo
The [dog] is behind the house. ~ Con chó ở sau nhà. ~ con chó
These [shoes] are new. ~ Đôi giày này mới. ~ đôi giày
I [wash] my hands before lunch. ~ Mình rửa tay trước khi ăn trưa. ~ rửa
Can you [help] me? ~ Bạn giúp mình được không? ~ giúp đỡ
I don't [know] the answer. ~ Mình không biết câu trả lời. ~ biết
[Listen] to this song. ~ Nghe bài hát này nè. ~ lắng nghe
He is [tired] after the game. ~ Bạn ấy mệt sau trận đấu. ~ mệt
We are [happy] today. ~ Hôm nay tụi mình vui. ~ vui vẻ
The box is [small] but heavy. ~ Cái hộp nhỏ mà nặng. ~ nhỏ
An elephant is a [big] animal. ~ Voi là con vật to. ~ to lớn
How [much] is this pen? ~ Cây viết này bao nhiêu tiền? ~ bao nhiêu (tiền)
See you [tomorrow]! ~ Mai gặp nha! ~ ngày mai
[Turn] left at the bank. ~ Rẽ trái ở chỗ ngân hàng. ~ rẽ, quẹo`,
2: `My brother [usually] plays football on Sundays. ~ Anh mình thường đá banh vào Chủ nhật. ~ thường xuyên
I [brush] my teeth twice a day. ~ Mình đánh răng hai lần một ngày. ~ chải, đánh (răng)
We have a [maths] test on Friday. ~ Thứ sáu tụi mình có bài kiểm tra toán. ~ môn toán
My room is [next to] the kitchen. ~ Phòng mình kế bên nhà bếp. ~ kế bên
There is a [bridge] near my house. ~ Gần nhà mình có một cây cầu. ~ cây cầu
The [market] opens at five a.m. ~ Chợ mở cửa lúc năm giờ sáng. ~ chợ
You can buy medicine at the [pharmacy]. ~ Bạn có thể mua thuốc ở nhà thuốc. ~ nhà thuốc
She is [wearing] a yellow dress. ~ Bạn ấy đang mặc đầm vàng. ~ mặc, đeo
He has short [curly] hair. ~ Bạn ấy có tóc ngắn, xoăn. ~ xoăn
My little sister is [shy]. ~ Em gái mình nhút nhát. ~ nhút nhát
I am [good at] drawing. ~ Mình vẽ giỏi. ~ giỏi về
He built a [robot] with his friends. ~ Bạn ấy ráp một con robot cùng bạn bè. ~ người máy
I can [solve] this cube in one minute. ~ Mình giải được khối này trong một phút. ~ giải (câu đố)
She makes animals from [clay]. ~ Bạn ấy nặn thú bằng đất sét. ~ đất nặn, đất sét
Our team [won] the match. ~ Đội mình thắng trận rồi. ~ đã thắng
They [lost] the game last week. ~ Tuần trước họ thua trận. ~ đã thua
The [goalkeeper] caught the ball. ~ Thủ môn bắt được banh. ~ thủ môn
Let's [meet] at the park at four. ~ Mình gặp nhau ở công viên lúc bốn giờ nha. ~ gặp
I'm [sorry] I'm late. ~ Xin lỗi mình tới trễ. ~ xin lỗi, tiếc
Could you [repeat] that, please? ~ Bạn nói lại giúp mình được không? ~ nói lại
Please speak more [slowly]. ~ Làm ơn nói chậm hơn. ~ một cách chậm
I [forgot] my homework at home. ~ Mình để quên bài tập ở nhà. ~ đã quên
What time does the film [start]? ~ Phim bắt đầu lúc mấy giờ? ~ bắt đầu
This T-shirt is too [expensive]. ~ Cái áo thun này mắc quá. ~ mắc, đắt
The noodles here are [cheap] and tasty. ~ Mì ở đây rẻ mà ngon. ~ rẻ
I'd like a glass of [orange juice]. ~ Mình muốn một ly nước cam. ~ nước cam
Lemons are [sour]. ~ Chanh thì chua. ~ chua
Fish sauce is very [salty]. ~ Nước mắm rất mặn. ~ mặn
My grandparents live in the [countryside]. ~ Ông bà mình sống ở miền quê. ~ miền quê
There are many boats on the [river]. ~ Có nhiều ghe trên sông. ~ dòng sông
It is [cloudy] this morning. ~ Sáng nay trời nhiều mây. ~ nhiều mây
I have a [headache]. ~ Mình bị nhức đầu. ~ nhức đầu
You should see a [doctor]. ~ Bạn nên đi khám bác sĩ. ~ bác sĩ
[Turn off] the lights before you go. ~ Tắt đèn trước khi đi nha. ~ tắt (điện, máy)
We [visited] our grandma last weekend. ~ Cuối tuần rồi nhà mình thăm bà. ~ đã thăm
I [learned] to swim when I was seven. ~ Mình học bơi lúc bảy tuổi. ~ đã học
My phone is [broken]. ~ Điện thoại mình bị hư. ~ bị hư, bể
Put the plates on the [table]. ~ Để mấy cái dĩa lên bàn. ~ cái bàn
He is [taller] than his father now. ~ Giờ bạn ấy cao hơn ba rồi. ~ cao hơn
The [library] is quiet today. ~ Hôm nay thư viện yên tĩnh. ~ thư viện
We are going to [travel] by train. ~ Nhà mình sắp đi chơi bằng xe lửa. ~ đi du lịch, di chuyển
Which bus goes to the [airport]? ~ Xe buýt nào đi ra sân bay? ~ sân bay`,
3: `I'm [looking for] a birthday present. ~ Mình đang tìm quà sinh nhật. ~ tìm kiếm
He [collects] old coins as a hobby. ~ Bạn ấy sưu tầm đồng xu cũ cho vui. ~ sưu tầm
Smoking is bad for your [health]. ~ Hút thuốc có hại cho sức khỏe. ~ sức khỏe
Drink more water to [avoid] headaches. ~ Uống nhiều nước hơn để tránh nhức đầu. ~ tránh
We [donated] our old books to a library. ~ Tụi mình tặng sách cũ cho thư viện. ~ quyên góp, tặng
She [volunteers] at an animal shelter. ~ Bạn ấy làm tình nguyện ở trạm cứu hộ thú. ~ làm tình nguyện
The museum has a new robot [exhibition]. ~ Bảo tàng có triển lãm robot mới. ~ triển lãm
This song is [similar] to that one. ~ Bài này giống bài kia. ~ tương tự
What are the [ingredients] for this dish? ~ Món này gồm những nguyên liệu gì? ~ nguyên liệu
Would you [prefer] tea or coffee? ~ Bạn thích trà hay cà phê hơn? ~ thích hơn
There was a long [traffic jam] this morning. ~ Sáng nay kẹt xe dài. ~ kẹt xe
You must wear a [helmet] on a motorbike. ~ Đi xe máy phải đội nón bảo hiểm. ~ nón bảo hiểm
The film was so [boring] that I fell asleep. ~ Phim chán tới mức mình ngủ quên. ~ chán
The ending was really [surprising]. ~ Đoạn kết thật bất ngờ. ~ gây bất ngờ
Thousands of people joined the [festival]. ~ Hàng ngàn người tham gia lễ hội. ~ lễ hội
[Solar] energy comes from the sun. ~ Năng lượng mặt trời đến từ mặt trời. ~ thuộc về mặt trời
Plastic bags [pollute] the ocean. ~ Túi nhựa làm ô nhiễm đại dương. ~ làm ô nhiễm
We should [recycle] paper and glass. ~ Mình nên tái chế giấy và thủy tinh. ~ tái chế
I [have never been] to London. ~ Mình chưa từng đến London. ~ chưa từng đến
She has [already] finished her project. ~ Bạn ấy đã làm xong dự án rồi. ~ đã, rồi
The [battery] is almost dead. ~ Pin sắp hết rồi. ~ cục pin
Please [charge] your phone tonight. ~ Tối nay nhớ sạc điện thoại. ~ sạc pin
He [practises] every day to get better. ~ Bạn ấy luyện mỗi ngày để giỏi hơn. ~ luyện tập
I was [nervous] before the speech. ~ Trước khi phát biểu mình hồi hộp. ~ hồi hộp, lo
Don't [give up]. You're almost there! ~ Đừng bỏ cuộc. Sắp tới rồi! ~ bỏ cuộc
Our flight was [delayed] for two hours. ~ Chuyến bay của mình bị trễ hai tiếng. ~ bị trễ
Excuse me, is this seat [free]? ~ Xin lỗi, chỗ này còn trống không? ~ còn trống, miễn phí
I'd like to [book] a table for four. ~ Tôi muốn đặt bàn bốn người. ~ đặt chỗ
Could I have the [bill], please? ~ Cho tôi xin tính tiền. ~ hóa đơn
Do you have this shirt in a larger [size]? ~ Áo này có cỡ lớn hơn không? ~ cỡ, kích cỡ
The shop gave me my [money back]. ~ Cửa hàng trả lại tiền cho mình. ~ tiền hoàn lại
What do you do in your [free time]? ~ Lúc rảnh bạn làm gì? ~ thời gian rảnh
My cousin is [interested in] space. ~ Anh họ mình mê vũ trụ. ~ quan tâm, thích
She [suddenly] started to laugh. ~ Bạn ấy bỗng dưng bật cười. ~ bỗng nhiên
We [got lost] in the old town. ~ Tụi mình bị lạc trong phố cổ. ~ bị lạc
The view from the top was [amazing]. ~ Cảnh nhìn từ trên đỉnh thật tuyệt. ~ tuyệt vời
He [apologised] for breaking the window. ~ Bạn ấy xin lỗi vì làm bể cửa sổ. ~ xin lỗi
It takes about twenty [minutes] to walk there. ~ Đi bộ tới đó mất khoảng hai mươi phút. ~ phút
You look [worried]. What's the matter? ~ Nhìn bạn có vẻ lo. Có chuyện gì vậy? ~ lo lắng
Let's [take turns]. You go first. ~ Mình chơi theo lượt nha. Bạn trước đi. ~ thay phiên nhau
I [agree] with you. ~ Mình đồng ý với bạn. ~ đồng ý
What does this word [mean]? ~ Từ này nghĩa là gì? ~ có nghĩa là`,
4: `I'm sorry, I didn't [catch] your name. ~ Xin lỗi, tôi chưa nghe rõ tên bạn. ~ nghe kịp, nghe rõ
We have been friends [since] primary school. ~ Tụi mình là bạn từ hồi tiểu học. ~ kể từ khi
He used to be [afraid of] the dark. ~ Hồi trước bạn ấy sợ bóng tối. ~ sợ
The bridge was [built] in 2010. ~ Cây cầu được xây năm 2010. ~ được xây
This cheese is [made from] milk. ~ Phô mai này làm từ sữa. ~ được làm từ
I [ran into] my old teacher yesterday. ~ Hôm qua mình tình cờ gặp thầy cũ. ~ tình cờ gặp
Can you [explain] how it works? ~ Bạn giải thích cách nó chạy được không? ~ giải thích
The instructions are easy to [follow]. ~ Hướng dẫn dễ làm theo. ~ làm theo
She [encouraged] me to try again. ~ Bạn ấy động viên mình thử lại. ~ động viên
He finally [achieved] his goal. ~ Cuối cùng bạn ấy cũng đạt mục tiêu. ~ đạt được
We need to [save] electricity. ~ Mình cần tiết kiệm điện. ~ tiết kiệm
The weather [forecast] says it will rain. ~ Dự báo thời tiết nói trời sẽ mưa. ~ dự báo
I'd [rather] stay home tonight. ~ Tối nay mình thà ở nhà. ~ thà, thích hơn
It [depends on] the weather. ~ Còn tùy thời tiết. ~ tùy thuộc vào
Many tourists come here to [relax]. ~ Nhiều du khách tới đây để thư giãn. ~ thư giãn
The food was delicious, but the [service] was slow. ~ Đồ ăn ngon nhưng phục vụ chậm. ~ sự phục vụ
I'm allergic to [seafood]. ~ Tôi bị dị ứng hải sản. ~ hải sản
Could you [recommend] a good restaurant? ~ Bạn gợi ý một quán ngon được không? ~ gợi ý, giới thiệu
The room [includes] breakfast. ~ Tiền phòng gồm bữa sáng. ~ bao gồm
Please [fill in] this form. ~ Vui lòng điền vào mẫu này. ~ điền vào
Traffic is much [heavier] than before. ~ Xe cộ đông hơn hồi trước nhiều. ~ đông hơn, nặng hơn
I [can't stand] loud music. ~ Mình chịu không nổi nhạc ồn. ~ không chịu nổi
She speaks English [fluently]. ~ Chị ấy nói tiếng Anh trôi chảy. ~ trôi chảy
Don't [waste] your time. ~ Đừng phí thời gian. ~ lãng phí
We ran out of milk, so I [borrowed] some. ~ Nhà hết sữa nên mình mượn đỡ một ít. ~ đã mượn
The two brothers [get along] well. ~ Hai anh em hòa thuận với nhau. ~ hòa hợp
He [pretended] to be asleep. ~ Bạn ấy giả bộ ngủ. ~ giả bộ
My parents are [proud of] me. ~ Ba mẹ tự hào về mình. ~ tự hào về
I'm [used to] getting up early. ~ Mình quen dậy sớm rồi. ~ quen với
The scientist [discovered] a new kind of bee. ~ Nhà khoa học phát hiện một loài ong mới. ~ phát hiện
Robots can do [dangerous] jobs for us. ~ Robot có thể làm việc nguy hiểm thay mình. ~ nguy hiểm
We should [protect] wild animals. ~ Mình nên bảo vệ thú hoang. ~ bảo vệ
The match was [cancelled] because of the storm. ~ Trận đấu bị hủy vì bão. ~ bị hủy
I couldn't find my keys [anywhere]. ~ Mình tìm khắp nơi không thấy chìa khóa. ~ bất cứ đâu
She is [responsible for] the money. ~ Chị ấy lo phần tiền bạc. ~ chịu trách nhiệm về
You'd better [hurry up]. ~ Bạn nên lẹ lên đi. ~ nhanh lên
To be [honest], I don't like it. ~ Nói thật là mình không thích. ~ thành thật
He [suggested] taking a taxi. ~ Bạn ấy đề nghị đi taxi. ~ đề nghị, gợi ý`,
5: `I [strongly] believe that kids need more sleep. ~ Tôi tin chắc rằng trẻ em cần ngủ nhiều hơn. ~ một cách mạnh mẽ
One [advantage] of living here is the fresh air. ~ Một lợi thế khi sống ở đây là không khí trong lành. ~ lợi thế, ưu điểm
The main [disadvantage] is the noise. ~ Bất lợi chính là tiếng ồn. ~ bất lợi, nhược điểm
Technology has [changed] the way we learn. ~ Công nghệ đã thay đổi cách chúng ta học. ~ đã thay đổi
Young people [spend] too much time on screens. ~ Người trẻ dành quá nhiều thời gian cho màn hình. ~ dành (thời gian), tiêu (tiền)
Playing music can [reduce] stress. ~ Chơi nhạc có thể giảm căng thẳng. ~ làm giảm
The number of visitors [increased] sharply. ~ Số khách tăng mạnh. ~ đã tăng
Prices [fell] slightly in May. ~ Giá giảm nhẹ trong tháng Năm. ~ đã giảm
Good teamwork is the [key to] success. ~ Làm việc nhóm tốt là chìa khóa thành công. ~ chìa khóa dẫn tới
Living abroad was a great [experience]. ~ Sống ở nước ngoài là một trải nghiệm tuyệt vời. ~ trải nghiệm, kinh nghiệm
She has a [positive] attitude. ~ Cô ấy có thái độ tích cực. ~ tích cực
Air pollution [affects] everyone. ~ Ô nhiễm không khí ảnh hưởng tới mọi người. ~ ảnh hưởng tới
We need to find a [solution] quickly. ~ Chúng ta cần tìm giải pháp nhanh. ~ giải pháp
[According to] the report, sales are growing. ~ Theo báo cáo, doanh số đang tăng. ~ theo như
He [managed to] finish on time. ~ Anh ấy xoay xở xong đúng giờ. ~ xoay xở được
The city is famous for its [traditional] food. ~ Thành phố nổi tiếng vì món ăn truyền thống. ~ truyền thống
I'm [looking forward to] seeing you. ~ Mình mong được gặp bạn. ~ mong chờ
Public [transport] is cheap and convenient. ~ Phương tiện công cộng rẻ và tiện. ~ sự đi lại, vận chuyển
The company [hired] fifty new workers. ~ Công ty tuyển năm mươi công nhân mới. ~ đã tuyển
Exercise [improves] both body and mind. ~ Tập thể dục giúp cả thân thể và đầu óc tốt hơn. ~ cải thiện
What [impressed] me most was the music. ~ Điều làm tôi ấn tượng nhất là âm nhạc. ~ gây ấn tượng
Many students [struggle with] writing. ~ Nhiều học sinh vất vả với phần viết. ~ vất vả với
You have to [apply for] a visa first. ~ Bạn phải xin visa trước. ~ nộp đơn xin
It's [worth] visiting in the dry season. ~ Nơi đó đáng đi vào mùa khô. ~ đáng để
The results were [better than expected]. ~ Kết quả tốt hơn mong đợi. ~ tốt hơn mong đợi
Climate change is a [global] problem. ~ Biến đổi khí hậu là vấn đề toàn cầu. ~ toàn cầu
She [gave me advice] about my future. ~ Cô ấy cho tôi lời khuyên về tương lai. ~ cho tôi lời khuyên
I [would like to] study abroad one day. ~ Một ngày nào đó tôi muốn đi du học. ~ muốn (lịch sự)
Reading helps you [expand] your vocabulary. ~ Đọc sách giúp bạn mở rộng vốn từ. ~ mở rộng
Children learn best when they feel [safe]. ~ Trẻ học tốt nhất khi thấy an toàn. ~ an toàn`,
6: `It is [widely] believed that sleep improves memory. ~ Nhiều người tin rằng ngủ giúp nhớ tốt hơn. ~ một cách rộng rãi
There is a growing [demand] for clean energy. ~ Nhu cầu năng lượng sạch ngày càng tăng. ~ nhu cầu
The government should [invest in] schools. ~ Nhà nước nên đầu tư vào trường học. ~ đầu tư vào
[In spite of] the rain, the concert went on. ~ Mặc dù trời mưa, buổi nhạc vẫn diễn ra. ~ mặc dù
The gap between rich and poor is [widening]. ~ Khoảng cách giàu nghèo đang rộng ra. ~ đang rộng ra
Remote work has become [increasingly] common. ~ Làm việc từ xa ngày càng phổ biến. ~ ngày càng
This raises [concerns] about privacy. ~ Điều này gây lo ngại về quyền riêng tư. ~ mối lo ngại
The figures [remained stable] for a decade. ~ Các con số giữ ổn định trong mười năm. ~ giữ ổn định
Not everyone can [afford] a new phone. ~ Không phải ai cũng đủ tiền mua điện thoại mới. ~ đủ tiền mua
The new law will [come into effect] in July. ~ Luật mới sẽ có hiệu lực vào tháng Bảy. ~ có hiệu lực
Social media has a huge [impact on] teenagers. ~ Mạng xã hội tác động rất lớn tới thiếu niên. ~ tác động tới
We must [take into account] the cost. ~ Chúng ta phải tính tới chi phí. ~ cân nhắc, tính tới
Parents play a [crucial] role in education. ~ Cha mẹ giữ vai trò rất quan trọng trong giáo dục. ~ rất quan trọng
The plan is [unlikely] to succeed. ~ Kế hoạch khó mà thành công. ~ khó có khả năng
Tourism [boosts] the local economy. ~ Du lịch thúc đẩy kinh tế địa phương. ~ thúc đẩy
She came up with a [creative] idea. ~ Cô ấy nghĩ ra một ý tưởng sáng tạo. ~ sáng tạo
Such habits are hard to [break]. ~ Những thói quen như vậy khó bỏ. ~ bỏ (thói quen), làm bể
The problem was [far more complex] than we thought. ~ Vấn đề phức tạp hơn mình nghĩ nhiều. ~ phức tạp hơn nhiều
He speaks with great [confidence]. ~ Anh ấy nói rất tự tin. ~ sự tự tin
Education should be [accessible] to all. ~ Giáo dục nên tới được với mọi người. ~ dễ tiếp cận
We [can't help] smiling at the baby. ~ Tụi mình không nhịn được cười với em bé. ~ không nhịn được
In the long [run], honesty pays off. ~ Về lâu dài, trung thực sẽ được đền đáp. ~ (về) lâu dài
The population is [expected to] double by 2050. ~ Dân số dự kiến tăng gấp đôi vào năm 2050. ~ được dự kiến
I'd appreciate it if you could [reply] soon. ~ Tôi rất cảm kích nếu bạn trả lời sớm. ~ trả lời`,
};
// Câu theo việc của ba mẹ, dùng được liền
const CAU_LON = {
m: { 1: `[Welcome]! Please come in. ~ Chào mừng! Mời vào. ~ chào mừng
Hot or [iced] coffee? ~ Cà phê nóng hay đá? ~ có đá
Here is the [menu]. ~ Đây là thực đơn. ~ thực đơn
The [toilet] is over there. ~ Nhà vệ sinh ở đằng kia. ~ nhà vệ sinh
Less [sugar]? No problem. ~ Ít đường hả? Được luôn. ~ đường
That is fifty [thousand] dong. ~ Của mình năm mươi ngàn đồng. ~ ngàn
Please [sit] anywhere you like. ~ Mời ngồi chỗ nào cũng được. ~ ngồi
Here is your [key]. ~ Chìa khóa của bạn đây. ~ chìa khóa`,
2: `Are you ready to [order]? ~ Bạn gọi món chưa? ~ gọi món
For here or [to go]? ~ Uống tại chỗ hay mang đi? ~ mang đi
Is it too [spicy] for you? ~ Có cay quá với bạn không? ~ cay
You can pay by [bank transfer]. ~ Bạn có thể chuyển khoản. ~ chuyển khoản
Here is your [change]. ~ Tiền thối của bạn đây. ~ tiền thối
The Wi-Fi [password] is on the wall. ~ Mật khẩu Wi-Fi ở trên tường. ~ mật khẩu
Your room is on the second [floor]. ~ Phòng của bạn ở lầu một. ~ tầng (second floor = lầu một theo kiểu Mỹ)
How many [nights] will you stay? ~ Bạn ở mấy đêm? ~ đêm`,
3: `May I see your [passport], please? ~ Cho tôi xem hộ chiếu nha? ~ hộ chiếu
[Check-out] time is twelve o'clock. ~ Giờ trả phòng là mười hai giờ. ~ trả phòng
We'll clean your room [every other day]. ~ Tụi tôi dọn phòng cách ngày. ~ cách ngày
I'm sorry for the [wait]. ~ Xin lỗi để bạn chờ. ~ sự chờ đợi
Would you like an extra [towel]? ~ Bạn cần thêm khăn không? ~ cái khăn
We are [fully booked] this weekend. ~ Cuối tuần này kín phòng rồi. ~ hết chỗ
This drink is our [best seller]. ~ Món này bán chạy nhất quán. ~ món bán chạy nhất`,
4: `I'm really sorry about that. Let me [fix] it for you. ~ Tôi rất tiếc. Để tôi sửa lại cho bạn. ~ sửa
We'd be grateful if you left us a [review]. ~ Bạn để lại đánh giá thì tụi tôi quý lắm. ~ bài đánh giá
Please [let me know] if you need anything. ~ Cần gì cứ nói tôi nha. ~ báo cho tôi biết
Can I offer you a drink [on the house]? ~ Quán mời bạn một ly nha? ~ quán mời, miễn phí
Please keep the noise [down] after ten p.m. ~ Sau mười giờ đêm giữ yên tĩnh giúp. ~ (giảm) xuống
We can [arrange] a boat trip for you. ~ Tụi tôi sắp xếp chuyến đi ghe cho bạn được. ~ sắp xếp` },
b: { 1: `[Nice to meet you], Mr. Lee. ~ Rất vui được gặp ông Lee. ~ rất vui được gặp
Here is my business [card]. ~ Đây là danh thiếp của tôi. ~ thẻ, danh thiếp
We work with many [customers]. ~ Chúng tôi làm việc với nhiều khách hàng. ~ khách hàng
The [meeting] is at nine. ~ Cuộc họp lúc chín giờ. ~ cuộc họp
Please [call] me back. ~ Gọi lại cho tôi nha. ~ gọi điện
I play [doubles] on Saturday. ~ Thứ bảy tôi đánh đôi. ~ đánh đôi (thể thao)`,
2: `I [work for] a technology company. ~ Tôi làm cho một công ty công nghệ. ~ làm việc cho
Let's [take a break]. ~ Mình nghỉ giải lao chút. ~ nghỉ giải lao
Can you send me the [file] by email? ~ Bạn gửi tệp qua email được không? ~ tệp tin
Our team is [busy] this week. ~ Tuần này đội tôi bận. ~ bận
Nice shot! That was [in]. ~ Cú đánh đẹp! Banh trong sân. ~ (banh) trong sân
Who do you [support] in the Premier League? ~ Ở Ngoại hạng Anh bạn theo đội nào? ~ cổ vũ, ủng hộ`,
3: `We need to meet the [deadline]. ~ Chúng ta cần kịp hạn chót. ~ hạn chót
Let me [share] my screen. ~ Để tôi chia sẻ màn hình. ~ chia sẻ
Could we [move] the meeting to Thursday? ~ Dời họp sang thứ năm được không? ~ dời
What is your [budget] for this project? ~ Ngân sách cho dự án này là bao nhiêu? ~ ngân sách
We offer free [training] for new users. ~ Chúng tôi đào tạo miễn phí cho người dùng mới. ~ đào tạo
The match ended in a [draw]. ~ Trận đấu kết thúc hòa. ~ trận hòa`,
4: `Let's [get back to] the main point. ~ Mình quay lại ý chính nha. ~ quay lại
Our sales [grew by] ten percent. ~ Doanh số tăng mười phần trăm. ~ tăng thêm
I'll [follow up] with an email. ~ Tôi sẽ gửi email nhắc lại sau. ~ theo dõi tiếp
We can offer a five percent [discount]. ~ Chúng tôi giảm được năm phần trăm. ~ sự giảm giá
Could you [clarify] what you need? ~ Bạn nói rõ mình cần gì được không? ~ làm rõ
Let's [set up] a trial for your team. ~ Mình cài bản dùng thử cho đội của bạn nha. ~ thiết lập` } };

// Cặp âm người Việt hay lẫn: từ 1, từ 2, mẹo
const CAP_AM = [
['Âm cuối', 'Đọc ra tiếng gió ở cuối từ, đừng nuốt mất.', 'rice|rise nine|night life|light bus|but house|how five|fire price|pride ice|eye like|light place|play'],
['ship và sheep', 'Âm i ngắn đọc gọn, âm ee kéo dài và cười rộng miệng.', 'ship|sheep sit|seat live|leave chip|cheap fill|feel hit|heat slip|sleep bin|bean'],
['s và sh', 'Âm s đầu lưỡi sát răng, âm sh chu môi như bảo ai im lặng.', 'see|she sock|shock sea|she sell|shell save|shave sort|short seat|sheet'],
['th', 'Đặt đầu lưỡi giữa hai hàm răng rồi thổi nhẹ.', 'think|sink three|tree thank|tank thin|tin mouth|mouse path|pass'],
['r và l', 'Âm l lưỡi chạm nướu trên, âm r lưỡi cong lên mà không chạm đâu hết.', 'right|light road|load rice|lice wrong|long read|lead fry|fly'],
['bad và bed', 'Âm a trong bad mở miệng to, âm e trong bed mở vừa.', 'bad|bed man|men pan|pen sad|said dad|dead sat|set'],
['p và b', 'Âm p bật hơi mạnh, để tờ giấy trước miệng là nó bay.', 'pig|big pen|Ben pack|back pie|buy pea|bee'],
].map(([n, m, t]) => ({ n, m, c: t.split(' ').map(x => x.split('|')) }));

// Bài đọc: cấp, tên, đoạn, câu hỏi [hỏi, đúng, sai, sai], lời giải
const BAI_DOC = [
[1, 'My cube', `I have a small cube. It has six colours: red, blue, green, yellow, white and orange. I play with it after dinner. My sister likes it too, but she is slow. My father says, "Let me try!" He tries for ten minutes. Now the cube is a big mess!`, [['When does he play with the cube?', 'After dinner', 'Before school', 'At lunch'], ['Who is slow?', 'His sister', 'His father', 'His friend'], ['What happens in the end?', 'The cube is a mess', 'Father finishes the cube', 'The cube is lost']]],
[1, 'Coco the cat', `Coco is a white cat. She lives in a coffee shop. In the morning she sits near the door and looks at people. In the afternoon she sleeps on a chair. The chair is for customers, but nobody asks her to move. Everybody takes a photo of Coco.`, [['Where does Coco live?', 'In a coffee shop', 'In a school', 'In a park'], ['When does she sleep?', 'In the afternoon', 'In the morning', 'At noon only'], ['What do people do?', 'Take photos of her', 'Ask her to move', 'Give her a name']]],
[2, 'A rainy match', `Last Saturday our class played football against class 7B. It started to rain after five minutes. The ground was wet and everyone fell down. Our goalkeeper lost one shoe, but he still caught the ball with his hands. We won 2-1. After the match, all the players looked like chocolate. My mum laughed and took a photo before she washed my shirt.`, [['When did it start to rain?', 'After five minutes', 'Before the match', 'At the end'], ['What did the goalkeeper lose?', 'A shoe', 'A glove', 'The match'], ['Why did they look like chocolate?', 'They were covered in mud', 'They ate chocolate', 'They wore brown shirts']]],
[2, 'The clay shop', `Mai makes small animals from clay. She started two years ago with a yellow duck. The duck looked more like a potato, but her brother loved it. Now she can make cats, whales and even tiny noodle bowls. On Sundays she sells them at a school market. The cheapest one is ten thousand dong. She gives half of the money to an animal shelter.`, [['What was her first animal?', 'A duck', 'A cat', 'A whale'], ['What did it look like?', 'A potato', 'A noodle bowl', 'Her brother'], ['What does she do with half the money?', 'Gives it to an animal shelter', 'Buys more clay', 'Saves it for school']]],
[3, 'Why octopuses are strange', `An octopus has three hearts and blue blood. Two hearts send blood to the gills, and one sends it to the rest of the body. When an octopus swims, the main heart stops, so swimming makes it tired. That is why it prefers to walk along the sea floor. It has no bones, so a large octopus can go through a hole that is only a little bigger than its eye.`, [['How many hearts send blood to the gills?', 'Two', 'One', 'Three'], ['Why does an octopus prefer walking?', 'Swimming makes it tired', 'It cannot swim', 'It has no bones'], ['How can it go through small holes?', 'It has no bones', 'It has blue blood', 'It is always small']]],
[3, 'Lost in the old town', `Two tourists stopped at our shop yesterday. They were looking for the bus station, but their phone was dead. I was nervous because my English is not perfect. I drew a small map on a napkin and said, "Go straight, cross the bridge, then turn right." They smiled and bought two iced teas. An hour later they came back. They were not lost this time. They just wanted another iced tea.`, [['Why couldn\'t the tourists use a map app?', 'Their phone was dead', 'They had no money', 'They couldn\'t read'], ['What did the writer draw on?', 'A napkin', 'A phone', 'A bus ticket'], ['Why did they come back?', 'For another iced tea', 'Because they were lost', 'To ask for a map']]],
[4, 'The robot that learned to fall', `Engineers wanted to build a robot that could walk on rough ground. At first they tried to stop it from falling. It moved so carefully that it was slower than a turtle. Then one engineer had a different idea: what if the robot learned how to fall? In a computer program, it fell thousands of times and discovered how to protect itself and stand up again. After that, it walked much faster, because it was no longer afraid of making mistakes.`, [['What was the problem at first?', 'The robot was too slow', 'The robot was too heavy', 'The robot was too expensive'], ['Where did it practise falling?', 'In a computer program', 'On a mountain', 'In a swimming pool'], ['What is the main idea?', 'Learning from mistakes helps you improve', 'Robots should never fall', 'Turtles are faster than robots']]],
[4, 'One hour without a phone', `For one week, the Miller family put all their phones in a box from seven to eight every evening. On the first night, nobody knew what to do. The father cleaned the kitchen twice. On the third night, the daughter found an old card game, and they played until nine. By the end of the week, they had almost forgotten about the box. The mother said the best part was not the games. It was hearing her children argue about something real.`, [['What did they do with their phones?', 'Put them in a box for an hour', 'Sold them', 'Used them only at night'], ['What happened on the third night?', 'They played cards', 'They cleaned the kitchen', 'They watched a film'], ['What did the mother enjoy most?', 'Hearing her children talk for real', 'Winning the games', 'A clean kitchen']]],
[5, 'Should homework be shorter?', `Some schools have reduced homework to thirty minutes a day. Supporters say that tired students learn less, and that sleep helps the brain keep new information. They also believe families should have time together. However, not everyone agrees. Some parents worry that children will simply spend the extra time on screens. Teachers at one school found a middle way: they gave fewer exercises, but asked students to explain one idea to someone at home. Test results stayed the same, while students reported feeling less stressed.`, [['What do supporters say about sleep?', 'It helps the brain keep information', 'It wastes study time', 'It is only for young children'], ['What are some parents worried about?', 'More screen time', 'Less sleep', 'Higher costs'], ['What was the result of the "middle way"?', 'Same results, less stress', 'Better results, more stress', 'Lower results, less stress']]],
[5, 'A city that bikes', `In the 1970s, the streets of many Dutch cities were full of cars. After a rise in accidents and fuel prices, people asked for safer roads. The government built separate paths for bicycles, and slowly habits changed. Today many children in the Netherlands cycle to school by themselves. Experts say the change did not happen because people there love bikes more than others do. It happened because cycling became the easiest choice.`, [['What problem did the cities have?', 'Too many cars and accidents', 'Too many bicycles', 'Too few roads'], ['What did the government do?', 'Built separate bike paths', 'Stopped selling cars', 'Paid children to cycle'], ['According to experts, why did people start cycling?', 'It became the easiest choice', 'They loved bikes more', 'Fuel was free']]],
[6, 'Can machines be creative?', `When a computer program writes a song, who is the artist? Some argue that the program merely rearranges patterns it has seen, so it cannot be called creative. Others point out that human artists also learn by copying before they find their own style. Perhaps the more useful question is not whether machines are creative, but how people respond to what they make. A melody written without feeling may still make someone cry. What the machine lacks, at least for now, is a reason to write the song in the first place.`, [['What do some people argue?', 'Programs only rearrange patterns', 'Programs feel emotions', 'Artists never copy'], ['What is said about human artists?', 'They also learn by copying', 'They dislike computers', 'They are always original'], ['According to the writer, what does the machine lack?', 'A reason to create', 'A good melody', 'Enough patterns']]],
[6, 'The price of cheap clothes', `A T-shirt that costs less than a cup of coffee seems like a bargain. Yet growing enough cotton for a single shirt requires a very large amount of water, and dyeing the cloth can pollute rivers if waste is not treated. Because the clothes are cheap, people wear them fewer times before throwing them away. Some brands now offer to repair old items instead of selling new ones. Critics remain unconvinced, claiming that such programmes are mostly advertising. Still, the simplest solution is in our own hands: buy less, and wear it longer.`, [['What can happen when cloth is dyed?', 'Rivers may be polluted', 'Shirts become cheaper', 'Cotton grows faster'], ['How do critics see repair programmes?', 'As mostly advertising', 'As the best solution', 'As too expensive'], ['What does the writer suggest?', 'Buy less and wear clothes longer', 'Buy only cotton', 'Stop drinking coffee']]],
];

// Trò chuyện: cấp, ai xem, tên, bối cảnh, lượt [câu người kia nói, câu hợp nhất, câu chưa hợp, câu chưa hợp, vì sao]
const THOAI = [
[1, '', 'Bạn mới', 'Một bạn nước ngoài ngồi cạnh con ở công viên.', [['Hi! What\'s your name?', 'Hi! I\'m An. What\'s yours?', 'I\'m fine, thank you.', 'It\'s a pen.', 'Hỏi tên thì nói tên, rồi hỏi lại cho lịch sự.'], ['I\'m Tom. How old are you?', 'I\'m twelve. And you?', 'It\'s twelve o\'clock.', 'I have twelve.', 'Nói tuổi dùng I am, không dùng I have.'], ['I\'m eleven. Do you like football?', 'Yes, I love it! Do you want to play?', 'Yes, it is.', 'No, I\'m not.', 'Câu hỏi có Do thì trả lời Yes, I do hoặc kể thêm.'], ['Sure! Let\'s go!', 'Great! You kick first.', 'Goodbye forever!', 'Where is my book?', 'Rủ chơi tiếp thì nói một câu mời.']]],
[1, '', 'Mua kem', 'Con đứng trước xe kem ở nước ngoài.', [['Hello! What would you like?', 'A chocolate ice cream, please.', 'I like you.', 'I\'m from Viet Nam.', 'Gọi món: tên món rồi thêm please.'], ['Small or large?', 'Small, please.', 'Yes, please.', 'It\'s hot today.', 'Câu hỏi chọn một trong hai thì phải chọn, không nói yes.'], ['That\'s two dollars.', 'Here you are.', 'You\'re welcome.', 'See you two.', 'Đưa tiền thì nói Here you are.'], ['Thank you. Enjoy!', 'Thanks! Have a nice day.', 'Sorry, no.', 'How much?', 'Chào lại nhẹ nhàng trước khi đi.']]],
[2, '', 'Hỏi đường', 'Khách du lịch hỏi đường gần nhà.', [['Excuse me, is there a market near here?', 'Yes, there is. It\'s near the river.', 'Yes, I am.', 'No, I don\'t like it.', 'Is there thì trả lời there is.'], ['How do I get there?', 'Go straight and turn left at the bridge.', 'I go there every day.', 'By my mother.', 'Chỉ đường: go straight, turn left, turn right.'], ['Is it far?', 'No, it\'s about five minutes on foot.', 'Yes, it is five years.', 'It is very big.', 'Nói xa gần bằng thời gian đi bộ là dễ hiểu nhất.'], ['Thank you so much!', 'No problem. Have a good trip!', 'Yes, thank you me.', 'I\'m sorry to hear that.', 'Được cảm ơn thì nói No problem hoặc You\'re welcome.']]],
[2, '', 'Ở phòng khám', 'Con thấy không khỏe khi đi du lịch.', [['What\'s the matter?', 'I have a stomachache.', 'I am a matter.', 'It\'s mine.', 'Nói bệnh: I have + tên bệnh.'], ['When did it start?', 'Last night, after dinner.', 'I will start tomorrow.', 'At the hospital.', 'Hỏi When thì trả lời thời gian.'], ['What did you eat?', 'I ate a lot of seafood.', 'I eat at seven.', 'I\'m eating now.', 'Hỏi bằng did thì kể bằng quá khứ: ate.'], ['Take this twice a day and drink water.', 'Twice a day. Got it, thank you.', 'I don\'t like twice.', 'Two thousand, please.', 'Nhắc lại lời dặn để chắc mình nghe đúng.']]],
[3, '', 'Bạn cùng lớp mới', 'Lớp con có bạn mới tới từ Úc.', [['So, what do you do in your free time?', 'I build models, and sometimes I play football.', 'I am free on Monday.', 'My time is seven o\'clock.', 'Kể một hai việc, thêm một chi tiết là câu chuyện có đà.'], ['Models? That sounds cool. What kind?', 'Mostly cars and robots. I\'m working on a big one now.', 'It is kind.', 'Yes, I like kinds.', 'What kind là hỏi loại nào.'], ['Can I see it some day?', 'Of course! You can come over this weekend.', 'You can see with eyes.', 'I saw it yesterday.', 'Of course rồi rủ cụ thể ngày nào.'], ['Awesome. Should I bring anything?', 'Just bring yourself. My mum makes great snacks.', 'Yes, you should bring me money.', 'I bring my homework.', 'Just bring yourself là câu mời rất thân thiện.']]],
[3, '', 'Đi máy bay', 'Con ở quầy làm thủ tục sân bay.', [['Good morning. May I see your passport?', 'Sure, here it is.', 'I pass the port.', 'No, thank you.', 'Đưa đồ cho ai thì nói Here it is.'], ['Are you checking any bags?', 'Just this one. I\'ll keep my backpack with me.', 'Yes, I check my homework.', 'My bag is blue.', 'Check a bag là ký gửi hành lý.'], ['Window or aisle seat?', 'Window, please, if possible.', 'I like both windows.', 'The window is closed.', 'Thêm if possible nghe lịch sự hơn.'], ['Here\'s your boarding pass. Gate 12, boarding at ten.', 'Gate 12 at ten. Which way is it?', 'I am not boring.', 'Twelve people, please.', 'Nhắc lại cổng, giờ rồi hỏi đường đi.']]],
[4, '', 'Nhà hàng có chuyện', 'Món ăn đem ra không đúng.', [['Here\'s your chicken curry. Enjoy!', 'Excuse me, I think there\'s a mistake. I ordered fish.', 'This is wrong! Take it!', 'I am not a chicken.', 'I think there\'s a mistake lịch sự hơn You are wrong.'], ['Oh, I\'m so sorry. I\'ll change it right away.', 'That\'s all right. Thank you.', 'You should be sorry.', 'Right or left?', 'Người ta xin lỗi thì That\'s all right.'], ['It may take ten minutes. Is that okay?', 'That\'s fine. Could we have some water while we wait?', 'Ten is my number.', 'I waited yesterday.', 'Đồng ý rồi nhờ thêm một việc bằng Could we.'], ['How was everything?', 'The fish was worth the wait. Could we have the bill?', 'Everything was everything.', 'It will be good.', 'Khen một câu cụ thể, rồi xin tính tiền.']]],
[4, '', 'Nhóm làm dự án', 'Họp nhóm với bạn nước ngoài qua mạng.', [['I think our project should be about plastic waste. What do you think?', 'I like it. Maybe we could focus on our own school.', 'I think, therefore I am.', 'No. Bad idea.', 'Khen ý bạn trước rồi thêm ý mình bằng Maybe we could.'], ['Good point. Who can take photos?', 'I can do that. I\'m quite good at it.', 'The photos can.', 'I was taking a shower.', 'Nhận việc: I can do that.'], ['We only have a week. Is that enough?', 'It\'ll be tight, but if we start today, we can make it.', 'A week has seven days.', 'It is enough of you.', 'It\'ll be tight nghĩa là hơi gấp.'], ['Great. Let\'s talk again on Wednesday.', 'Wednesday works for me. I\'ll send you the first photos.', 'Wednesday is working.', 'I don\'t know Wednesday.', 'Works for me nghĩa là giờ đó mình rảnh.']]],
[5, '', 'Phỏng vấn kiểu IELTS: quê mình', 'Tập trả lời phần 1 của bài nói.', [['Can you describe your hometown?', 'Sure. It\'s a city on a big river, and it\'s known for its friendly people.', 'It is good.', 'Yes, I can.', 'Trả lời rồi thêm một chi tiết. Đừng dừng ở một chữ.'], ['What do you like most about it?', 'Probably the food, because it\'s fresh and there\'s so much to choose from.', 'I like most.', 'The most is food very.', 'Nêu ý rồi giải thích bằng because.'], ['Has it changed much in recent years?', 'Yes, quite a lot. More bridges have been built, so travelling is much faster now.', 'Yes, it changes money.', 'It was changing.', 'Hỏi Has it thì dùng have been, rồi nêu kết quả bằng so.'], ['Would you like to live there in the future?', 'I think so. I\'d love to study somewhere else first, but I\'d come back.', 'I would like a coffee.', 'Yes, future.', 'Would you like thì trả lời I\'d love to.']]],
[5, '', 'Xử lý sự cố khách sạn', 'Phòng khách sạn có vấn đề.', [['Front desk, how can I help you?', 'Hi, this is room 205. The air conditioner isn\'t working.', 'I need cold.', 'You can help the desk.', 'Nói phòng nào trước, rồi nói vấn đề.'], ['I\'m sorry about that. Have you tried the remote?', 'Yes, I have, but nothing happens.', 'Yes, I tried tomorrow.', 'Remote is far away.', 'Have you thì trả lời I have.'], ['We can send someone up, or move you to another room.', 'We\'d rather move, if that\'s not too much trouble.', 'We rather trouble.', 'Someone is up.', 'Would rather là thích cách này hơn.'], ['Certainly. Someone will help with your bags.', 'I really appreciate it. Thank you.', 'My bags don\'t need help.', 'Appreciate you go.', 'I appreciate it là lời cảm ơn trang trọng.']]],
[6, '', 'Tranh luận: mạng xã hội', 'Tập nêu ý kiến như phần 3 của bài nói IELTS.', [['Do you think teenagers should use social media?', 'Within limits, yes. It keeps them connected, but it can easily take over their day.', 'Teenagers are thirteen to nineteen.', 'Social media is a media.', 'Nêu ý chính kèm hai mặt.'], ['Some people say it should be banned for under-16s.', 'I see their point, but a ban may be hard to enforce. Teaching kids to use it wisely might work better.', 'Some people always say.', 'I am banned.', 'I see their point rồi mới phản biện.'], ['Whose responsibility is that, parents or schools?', 'I\'d say both, though parents have more influence in the early years.', 'It is whose.', 'Nobody, bye.', 'I\'d say mở đầu ý kiến một cách mềm.'], ['How might this change in the next ten years?', 'It\'s hard to predict, but I suspect stricter rules will become common.', 'Ten years is long.', 'It might changed.', 'Nói về tương lai không chắc: I suspect, might, is likely to.']]],
[1, 'm', 'Khách gọi nước', 'Khách nước ngoài vào quán.', [['Hi, do you have iced coffee?', 'Yes, we do. With milk or without?', 'Yes, I am iced.', 'No coffee is ice.', 'Do you have thì trả lời Yes, we do, rồi hỏi thêm.'], ['With milk, please. Not too sweet.', 'Sure, less sugar.', 'Yes, too sweet.', 'You are sweet.', 'Less sugar là ít đường.'], ['How much is it?', 'It\'s twenty-five thousand.', 'It\'s coffee.', 'Twenty-five years.', 'Nói số tiền, có thể gõ số lên điện thoại cho khách xem.'], ['Thanks! It\'s really good.', 'Thank you! Come again.', 'Yes, I know good.', 'Go again.', 'Come again là mời ghé lại.']]],
[2, 'm', 'Khách nhận phòng', 'Khách tới chỗ ở của mình.', [['Hello, we have a booking for tonight.', 'Welcome! Can I have your name, please?', 'Book is on the table.', 'Tonight is dark.', 'Chào trước rồi hỏi tên.'], ['It\'s Anna Smith. Two nights.', 'Yes, I found it. May I see your passports?', 'Two nights is long.', 'You are passport.', 'May I see nghe lịch sự hơn Give me.'], ['Here you go. Is there Wi-Fi?', 'Yes, the password is on the card in your room.', 'Wi-Fi is here you go.', 'Yes, I like Wi-Fi.', 'Chỉ luôn mật khẩu ở đâu.'], ['Great. Any good places to eat nearby?', 'There\'s a nice noodle shop on the corner. It\'s very popular.', 'Yes, I eat.', 'Nearby is near.', 'Gợi ý một chỗ cụ thể, kèm một lý do.']]],
[3, 'm', 'Khách chưa hài lòng', 'Khách nói phòng có vấn đề.', [['Excuse me, the shower isn\'t very hot.', 'I\'m sorry about that. Let me check it right now.', 'You are not hot.', 'It\'s your problem.', 'Xin lỗi, rồi nói mình làm gì liền.'], ['Thank you. We\'re going out soon, though.', 'No worries. I\'ll fix it while you\'re out.', 'Don\'t go out.', 'Out is over there.', 'While you\'re out là trong lúc bạn đi vắng.'], ['That\'s very kind.', 'It\'s the least I can do. Would you like some tea?', 'I am kind of tea.', 'Kind is very.', 'The least I can do là chút xíu vậy thôi mà.'], ['Everything works now. Thanks!', 'I\'m glad to hear that. Enjoy your evening!', 'I hear nothing.', 'Works tomorrow.', 'Glad to hear that khi nghe tin vui.']]],
[2, 'b', 'Gặp đối tác', 'Gặp khách nước ngoài lần đầu.', [['Hi, I\'m David from the Singapore office.', 'Nice to meet you, David. How was your flight?', 'I am flight.', 'Singapore is small.', 'Chào xong hỏi chuyến đi là cách mở chuyện an toàn.'], ['A bit long, but fine. What do you do here?', 'I manage the sales team.', 'I do here.', 'I\'m doing fine.', 'What do you do là hỏi công việc.'], ['How big is your team?', 'About twenty people, mostly young and very keen.', 'It is a big.', 'Two metres.', 'Cho con số rồi thêm một nét tả.'], ['Shall we start?', 'Yes, let\'s. This way, please.', 'I started smoking.', 'Shall yes.', 'This way, please khi mời đi trước.']]],
[3, 'b', 'Họp qua mạng', 'Cuộc họp có trục trặc nhỏ.', [['Hello? Can everyone hear me?', 'Yes, loud and clear.', 'I hear ears.', 'Everyone is me.', 'Loud and clear là nghe rất rõ.'], ['Great. Could you walk us through the numbers?', 'Of course. Let me share my screen.', 'I walk to work.', 'Numbers can\'t walk.', 'Walk us through là trình bày từng bước.'], ['Sorry, you\'re breaking up a bit.', 'Is this better? I\'ll turn off my camera.', 'I\'m not breaking up with you.', 'You break it.', 'Breaking up ở đây là tiếng bị ngắt quãng.'], ['Much better. When can we see the final report?', 'I\'ll send it by Friday afternoon.', 'Friday sends it.', 'It was final.', 'By Friday là trễ nhất thứ sáu.']]],
[4, 'b', 'Nói chuyện bóng đá', 'Bắt chuyện với khách mê bóng đá.', [['Did you catch the match last night?', 'I did! That last-minute goal was unbelievable.', 'I catch fish.', 'Yes, I match.', 'Catch the match là xem trận đấu.'], ['Right? I thought it was going to be a draw.', 'So did I. The keeper had no chance.', 'So I did.', 'Draw is with pencil.', 'So did I là tôi cũng vậy.'], ['Do you play yourself?', 'Not any more. These days I\'m more into pickleball.', 'I play myself.', 'Yes, yourself.', 'Be into là mê cái gì.'], ['Pickleball? I\'ve never tried it.', 'You should! Join us this weekend if you\'re free.', 'Never is bad.', 'I tried you.', 'You should rồi mời luôn.']]],
];

// Nói tự do: cấp, chủ đề, gợi ý, câu mẫu
const NOI = [
[1, 'Introduce yourself.', 'Tên, tuổi, thích gì', 'Hi, I\'m An. I\'m twelve. I like football and noodles.'],
[1, 'Talk about your favourite food.', 'Món gì, ai nấu, vị sao', 'My favourite food is fried rice. My mum makes it. It is delicious.'],
[1, 'Describe your room.', 'Có gì, màu gì', 'My room is small. There is a bed and a blue desk. I like it.'],
[2, 'What do you do on Sundays?', 'Sáng, chiều, với ai', 'On Sundays I get up late. In the afternoon I play with my friends.'],
[2, 'Describe a person in your family.', 'Nhìn sao, tính sao, hay làm gì', 'My dad is tall and funny. He often tells bad jokes, but we laugh.'],
[2, 'Talk about a game you like.', 'Tên trò, chơi sao, vì sao thích', 'I like chess. You need two players. I like it because I have to think.'],
[3, 'Describe a trip you enjoyed.', 'Đi đâu, khi nào, chuyện gì vui', 'Last summer we went to the beach. My brother lost his hat in the sea and a dog brought it back.'],
[3, 'Explain how to make your favourite drink.', 'First, then, finally', 'First, squeeze two oranges. Then add some honey. Finally, put in lots of ice.'],
[3, 'Tell a story about a mistake you made.', 'Chuyện gì, rồi sao, học được gì', 'I once put salt in the coffee. Everyone laughed. Now I always check the label.'],
[4, 'Describe something you want to learn.', 'Học gì, vì sao, sẽ làm sao', 'I\'d like to learn the guitar because music helps me relax. I\'m going to practise ten minutes a day.'],
[4, 'What makes a good friend?', 'Nêu hai điều, cho ví dụ', 'A good friend listens. For example, when I was sad, my friend sat with me and said nothing.'],
[5, 'Describe a skill that took you a long time to learn.', 'IELTS phần 2: là gì, học sao, khó chỗ nào, thấy sao', 'It took me almost a year to learn to swim. The hardest part was breathing. When I finally crossed the pool, I felt really proud.'],
[5, 'Is it better to live in a city or in the countryside?', 'Chọn một bên, nêu lý do, nói mặt kia', 'In my opinion, the countryside is better for families because it is quieter. On the other hand, cities offer more jobs.'],
[6, 'Describe a change that would improve your town.', 'IELTS phần 2: đổi gì, ai lợi, khó gì', 'I would add more trees along the main roads. It would cool the streets and make walking pleasant. The main challenge would be finding enough space.'],
[6, 'Will robots replace teachers one day?', 'IELTS phần 3: đồng ý tới đâu, vì sao', 'I doubt it. Robots may handle routine tasks, but students also need someone who understands how they feel.'],
];

// Câu cả nhà dùng hôm nay: câu, nghĩa, dùng lúc nào
const CAU_NHA = `Dinner's ready! ~ Cơm xong rồi! ~ Người dọn cơm hô to câu này.
Could you pass me the fish sauce? ~ Đưa giùm chén nước mắm. ~ Trong bữa ăn, ai cần gì cũng phải hỏi bằng câu này.
How was your day? ~ Hôm nay sao rồi? ~ Hỏi người vừa về tới nhà.
I'm home! ~ Con về rồi! ~ Nói lúc bước vào cửa.
Whose turn is it to wash the dishes? ~ Tới lượt ai rửa chén? ~ Sau bữa tối.
It smells so good! ~ Thơm quá! ~ Khi có người nấu ăn.
Can I have a bite? ~ Cho cắn một miếng nha? ~ Khi ai đó đang ăn ngon.
Hurry up, we're going to be late! ~ Lẹ lên, trễ bây giờ! ~ Trước giờ ra khỏi nhà.
Have you seen my keys? ~ Có ai thấy chìa khóa đâu không? ~ Khi đang tìm đồ.
Good job! ~ Giỏi lắm! ~ Khen một người trong nhà hôm nay.
What's for dinner? ~ Tối nay ăn gì? ~ Hỏi người nấu cơm.
Turn it down, please. ~ Vặn nhỏ giùm. ~ Khi ti vi hoặc nhạc to.
Let me help you with that. ~ Để giúp một tay. ~ Khi thấy ai đang làm việc nhà.
I'm full, thank you. ~ No rồi, cảm ơn nha. ~ Ăn xong bữa.
Sweet dreams! ~ Ngủ ngon nha! ~ Câu cuối trong ngày.
Don't forget your helmet. ~ Đừng quên nón bảo hiểm. ~ Lúc ra xe.
Who wants some fruit? ~ Ai ăn trái cây không? ~ Khi gọt trái cây.
That was funny! ~ Vui ghê! ~ Khi có ai kể chuyện cười.
I need a hug. ~ Cần ôm một cái. ~ Nói xong phải được ôm.
What are you up to? ~ Đang làm gì đó? ~ Hỏi khi đi ngang phòng.
Take your time. ~ Cứ từ từ. ~ Khi ai đó đang làm mà vội.
It's your turn. ~ Tới lượt bạn. ~ Lúc chơi chung.
Let's go for a walk. ~ Đi dạo đi. ~ Rủ một người đi vòng quanh nhà.
I'm sorry, my bad. ~ Xin lỗi, lỗi tại mình. ~ Khi lỡ làm sai chuyện nhỏ.
Can you give me a hand? ~ Giúp một tay được không? ~ Khi cần người phụ.
Keep it up! ~ Cứ vậy phát huy nha! ~ Khi ai đó đang cố gắng.
It's freezing in here! ~ Trong này lạnh cóng! ~ Khi máy lạnh để thấp quá.
I can't wait! ~ Nôn quá! ~ Khi nói về chuyến đi sắp tới.
Never mind. ~ Thôi không sao. ~ Khi ai đó xin lỗi chuyện nhỏ.
You look great today! ~ Hôm nay nhìn đẹp quá! ~ Khen ai mặc đẹp.
What do you think? ~ Bạn nghĩ sao? ~ Khi bàn chuyện cả nhà.`.split('\n').map(l => l.split(' ~ '));

// Kịch bốn vai, đọc to cùng nhau. Mỗi câu: vai, tiếng Anh, tiếng Việt
const KICH = [
{ id: 'nhahang', t: 'Con ruồi trong tô súp', v: ['Waiter', 'Mum', 'Dad', 'Kid'], c: [[0, 'Good evening! Welcome to Fly Restaurant.', 'Chào buổi tối! Mời vào nhà hàng Con Ruồi.'], [1, 'What a strange name!', 'Tên lạ ghê!'], [0, 'You will understand soon, madam.', 'Lát nữa bà hiểu liền.'], [2, 'Can we have four soups, please?', 'Cho bốn tô súp nha.'], [0, 'Four soups. Here you are!', 'Bốn tô súp. Mời dùng!'], [3, 'Excuse me! There is a fly in my soup!', 'Xin lỗi! Có con ruồi trong tô súp của con!'], [0, 'Shh! Everybody will want one.', 'Suỵt! Ai cũng đòi bây giờ.'], [2, 'My fly is swimming very well.', 'Con ruồi của ba bơi giỏi quá.'], [1, 'Can I have the bill, please?', 'Cho tôi xin tính tiền.'], [0, 'Of course. The flies are free!', 'Dạ. Ruồi thì miễn phí!']] },
{ id: 'sanbay', t: 'Ai giữ hộ chiếu?', v: ['Officer', 'Dad', 'Mum', 'Kid'], c: [[0, 'Passports, please.', 'Cho xem hộ chiếu.'], [1, 'Sure. Honey, where are the passports?', 'Có liền. Em ơi, hộ chiếu đâu?'], [2, 'I gave them to you!', 'Em đưa anh rồi mà!'], [1, 'No, I put them in the blue bag.', 'Đâu, anh bỏ trong túi xanh.'], [3, 'The blue bag is on that plane.', 'Túi xanh đang ở trên máy bay kia kìa.'], [2, 'What? Stop that plane!', 'Hả? Dừng máy bay lại!'], [0, 'Sir, what is in your hand?', 'Thưa ông, cái gì trong tay ông vậy?'], [1, 'Oh. Four passports.', 'Ờ. Bốn cuốn hộ chiếu.'], [3, 'Dad, you are amazing.', 'Ba đỉnh thiệt.'], [0, 'Have a nice trip. Good luck to you all!', 'Đi vui nha. Chúc cả nhà may mắn!']] },
{ id: 'thutai', t: 'Thú cưng bí mật', v: ['Mum', 'Dad', 'Brother', 'Sister'], c: [[0, 'What is that noise?', 'Tiếng gì vậy?'], [2, 'What noise? I can\'t hear anything.', 'Tiếng gì đâu? Con có nghe gì đâu.'], [1, 'It is coming from your room.', 'Nó từ phòng con ra kìa.'], [3, 'It\'s my stomach. I\'m hungry!', 'Bụng con kêu đó. Con đói!'], [0, 'Does your stomach say "quack"?', 'Bụng con kêu "cạp cạp" hả?'], [2, 'Sometimes.', 'Lâu lâu.'], [1, 'Why is the bathroom full of water?', 'Sao nhà tắm đầy nước vậy?'], [3, 'Okay, okay. This is Bob. He is a duck.', 'Thôi được. Đây là Bob. Nó là con vịt.'], [0, 'He is so cute! But he can\'t live in the bathroom.', 'Dễ thương quá! Nhưng nó đâu ở nhà tắm được.'], [1, 'Right. That is my office.', 'Đúng rồi. Đó là văn phòng của ba mà.']] },
{ id: 'robotnha', t: 'Robot làm việc nhà', v: ['Robot', 'Mum', 'Dad', 'Kid'], c: [[3, 'Everyone, meet my new robot!', 'Cả nhà ơi, robot mới của con nè!'], [0, 'Hello, humans. I love cleaning.', 'Chào loài người. Tôi mê dọn dẹp.'], [1, 'Finally! Somebody in this house loves cleaning.', 'Cuối cùng cũng có người trong nhà mê dọn dẹp.'], [0, 'I will throw away all the old things.', 'Tôi sẽ vứt hết đồ cũ.'], [2, 'Wait! That is my favourite T-shirt!', 'Khoan! Đó là áo thun ruột của ba!'], [0, 'It has seven holes.', 'Nó có bảy cái lỗ.'], [2, 'Yes. One for my head, two for my arms.', 'Ừ. Một cho đầu, hai cho tay.'], [1, 'And four for the wind.', 'Còn bốn cái cho gió vô.'], [0, 'Who is the next old thing?', 'Món đồ cũ kế tiếp là ai?'], [2, 'Turn it off! Turn it off!', 'Tắt nó đi! Tắt nó đi!']] },
];
// Hộ chiếu tiếng Anh: mỗi ngày xong là đi thêm một chặng
const NOI_DEN = `London ~ Big Ben is the name of the bell, not the tower. ~ Big Ben là tên quả chuông, không phải tên tòa tháp.
Edinburgh ~ There is a real castle in the city centre. ~ Có một lâu đài thật ngay giữa thành phố.
Dublin ~ Ireland has no wild snakes. ~ Ireland không có rắn hoang.
New York ~ People call it the Big Apple. ~ Người ta gọi nơi này là Trái Táo Lớn.
Toronto ~ Maple syrup comes from trees. ~ Si rô lá phong lấy từ thân cây.
San Francisco ~ The Golden Gate Bridge is orange. ~ Cầu Cổng Vàng lại có màu cam.
Honolulu ~ Surfing has a long history here. ~ Lướt ván có lịch sử lâu đời ở đây.
Auckland ~ A kiwi can be a bird, a fruit or a person. ~ Kiwi có thể là con chim, trái cây hoặc người New Zealand.
Sydney ~ The Opera House looks like sails. ~ Nhà hát Opera nhìn như những cánh buồm.
Canberra ~ It is the capital of Australia, not Sydney. ~ Đây mới là thủ đô nước Úc, không phải Sydney.
Singapore ~ English is one of its four official languages. ~ Tiếng Anh là một trong bốn ngôn ngữ chính thức.
Cape Town ~ Penguins live on a beach near here. ~ Có chim cánh cụt sống ở bãi biển gần đây.`.split('\n').map(l => l.split(' ~ '));
