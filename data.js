
const C=['var(--past)','var(--now)','var(--fut)'];
const TIME=['Quá khứ','Hiện tại','Tương lai'];
const ASP=[['Đơn','●','một lần hoặc lặp lại'],['Tiếp diễn','～','đang diễn ra'],['Hoàn thành','✓','xong, có kết quả'],['Hoàn thành tiếp diễn','▬','kéo dài bao lâu']];

const T=[
{id:'present-simple',en:'Present Simple',vi:'Hiện tại đơn',t:1,a:0,lv:'A1',m:'mỗi ngày',
 sit:'Sáng nào Bob cũng uống cà phê lúc 7 giờ.',
 exp:'Việc <b>lặp đi lặp lại</b> hoặc <b>sự thật</b>. Giống "thường", "mỗi ngày" trong tiếng Việt.',
 ex:[['I {drink} coffee every morning.','Sáng nào tôi cũng uống cà phê.'],['She {works} at a hotel.','Cô ấy làm ở khách sạn.']],
 rule:'S + V  (he/she/it thêm -s)',bad:'She work at a hotel.',why:'Với he/she/it phải thêm -s: she <b>works</b>.',
 q:'"Ngày nào Lan cũng đi bộ đến trường."',o:['Lan walks to school every day.','Lan is walking to school every day.'],k:0,qw:'"Ngày nào cũng" là thói quen → hiện tại đơn.'},
{id:'present-continuous',en:'Present Continuous',vi:'Hiện tại tiếp diễn',t:1,a:1,lv:'A1',m:'ngay lúc này',
 sit:'Bob đang nấu ăn thì bạn gọi tới hỏi.',
 exp:'Việc <b>đang diễn ra ngay lúc nói</b>. Giống "đang" trong tiếng Việt.',
 ex:[["I{'m cooking} now.",'Tôi đang nấu ăn.'],["Look! It{'s raining}.",'Nhìn kìa! Trời đang mưa.']],
 rule:'am / is / are + V-ing',bad:'I cooking now.',why:'Thiếu <b>am</b>: I\'m cooking.',
 q:'"Nhìn kìa! Em bé đang ngủ."',o:['Look! The baby is sleeping.','Look! The baby sleeps.'],k:0,qw:'"Đang" ngay lúc nói → am/is/are + V-ing.'},
{id:'present-perfect',en:'Present Perfect',vi:'Hiện tại hoàn thành',t:1,a:2,lv:'B1',m:'bây giờ',
 sit:'Bob đứng trước cửa, lục túi mà không thấy chìa khóa.',
 exp:'Chuyện <b>đã xảy ra</b>, nhưng người nói quan tâm <b>kết quả bây giờ</b>. Giống "mất chìa <b>rồi</b>".',
 ex:[["I{'ve lost} my keys.",'Tôi mất chìa rồi (giờ không vào nhà được).'],['She {has finished} her homework.','Cô ấy làm xong bài rồi.']],
 cmp:['I lost my keys yesterday.','Chỉ kể chuyện hôm qua, đã xong. Không nói gì về bây giờ.'],
 rule:'have / has + V3',bad:'I have seen him yesterday.',why:'Có mốc quá khứ rõ (yesterday) → quá khứ đơn: I <b>saw</b> him yesterday.',
 q:'"Tôi làm mất ví rồi, giờ không có tiền trả."',o:["I've lost my wallet.",'I lose my wallet.'],k:0,qw:'Kết quả còn ở bây giờ → have/has + V3.'},
{id:'present-perfect-continuous',en:'Present Perfect Continuous',vi:'Hiện tại hoàn thành tiếp diễn',t:1,a:3,lv:'B1',m:'đến giờ',
 sit:'Bob chờ xe buýt từ 7 giờ. Giờ đã 8 giờ, vẫn đang chờ.',
 exp:'Bắt đầu từ trước, <b>kéo dài đến bây giờ</b>, nhấn vào <b>bao lâu</b>. Giống "chờ <b>suốt</b> một tiếng <b>rồi</b>".',
 ex:[["I{'ve been waiting} for an hour.",'Tôi chờ suốt một tiếng rồi.'],["She{'s been studying} English since May.",'Cô ấy học tiếng Anh từ tháng 5 đến giờ.']],
 rule:'have / has been + V-ing',bad:"I'm waiting for an hour.",why:'Có "for an hour" tính đến bây giờ → I\'<b>ve been waiting</b>.',
 q:'"Tôi học bài suốt 3 tiếng rồi, mệt quá."',o:["I've been studying for 3 hours.","I'm studying for 3 hours."],k:0,qw:'Kéo dài đến giờ + bao lâu → have been + V-ing.'},
{id:'past-simple',en:'Past Simple',vi:'Quá khứ đơn',t:0,a:0,lv:'A2',m:'hôm qua',
 sit:'Hôm qua Bob đi biển với bạn.',
 exp:'Việc <b>đã xong</b> ở một lúc <b>rõ ràng trong quá khứ</b>. Giống "hôm qua... đã".',
 ex:[['I {went} to the beach yesterday.','Hôm qua tôi đi biển.'],['We {watched} a film last night.','Tối qua bọn tôi xem phim.']],
 rule:"V2 / V-ed   (phủ định: didn't + V)",bad:"I didn't went there.",why:"Sau did/didn't dùng V nguyên mẫu: didn't <b>go</b>.",
 q:'"Năm ngoái tôi đến Hà Nội."',o:['I went to Hanoi last year.','I go to Hanoi last year.'],k:0,qw:'"Năm ngoái" là mốc quá khứ rõ → V2.'},
{id:'past-continuous',en:'Past Continuous',vi:'Quá khứ tiếp diễn',t:0,a:1,lv:'A2',m:'8h tối qua',
 sit:'8 giờ tối qua Bob đang ăn tối thì mất điện.',
 exp:'Việc <b>đang làm dở</b> ở một lúc trong quá khứ, thường bị việc khác <b>chen vào</b>.',
 ex:[['I {was eating} dinner when the lights went out.','Tôi đang ăn tối thì mất điện.'],['They {were sleeping} at 11 p.m.','Lúc 11 giờ đêm họ đang ngủ.']],
 rule:'was / were + V-ing',bad:'When I was eating, the lights were going out.',why:'Việc chen ngang (ngắn) dùng quá khứ đơn: the lights <b>went out</b>.',
 q:'"Lúc bạn gọi, tôi đang tắm."',o:['When you called, I was taking a shower.','When you called, I took a shower.'],k:0,qw:'Đang làm dở thì bị gọi → was/were + V-ing.'},
{id:'past-perfect',en:'Past Perfect',vi:'Quá khứ hoàn thành',t:0,a:2,lv:'B1',m:'lúc tới ga',
 sit:'Bob chạy đến ga thì tàu đã chạy mất rồi.',
 exp:'Việc xảy ra <b>trước</b> một việc khác trong quá khứ. Giống "<b>đã</b>... <b>trước đó rồi</b>".',
 ex:[['When I arrived, the train {had left}.','Lúc tôi tới, tàu đã chạy rồi.'],['She {had eaten} before I came.','Tôi đến thì cô ấy ăn xong rồi.']],
 rule:'had + V3',bad:'When I arrived, the train left.',why:'Câu này nghĩa là tới nơi rồi tàu mới chạy. Muốn nói tàu đi trước → <b>had left</b>.',
 q:'"Khi tôi đến bữa tiệc, mọi người đã về hết rồi."',o:['When I got to the party, everyone had gone home.','When I got to the party, everyone goes home.'],k:0,qw:'Việc xảy ra trước một mốc quá khứ → had + V3.'},
{id:'past-perfect-continuous',en:'Past Perfect Continuous',vi:'Quá khứ hoàn thành tiếp diễn',t:0,a:3,lv:'B2',m:'lúc mưa',
 sit:'Bob chạy bộ suốt một tiếng, rồi trời mới đổ mưa.',
 exp:'Việc <b>kéo dài một lúc</b> trước một mốc trong quá khứ. Giống "đã... suốt... trước khi".',
 ex:[['I {had been running} for an hour when it started to rain.','Tôi chạy suốt một tiếng thì trời mưa.'],['She was tired because she {had been working} all day.','Cô ấy mệt vì đã làm suốt cả ngày.']],
 rule:'had been + V-ing',bad:'I had been run for an hour.',why:'Sau had been dùng V-ing: had been <b>running</b>.',
 q:'"Anh ấy chờ suốt 2 tiếng thì xe buýt mới đến."',o:['He had been waiting for 2 hours when the bus came.','He waits for 2 hours when the bus came.'],k:0,qw:'Kéo dài trước một mốc quá khứ → had been + V-ing.'},
{id:'future-simple',en:'Future Simple',vi:'Tương lai đơn',t:2,a:0,lv:'A2',m:'sẽ',
 sit:'Điện thoại reo. Bob nói ngay: "Để tôi nghe."',
 exp:'Quyết định <b>ngay lúc nói</b>, lời hứa, hoặc đoán tương lai. Giống "<b>sẽ</b>", "để tôi".',
 ex:[["I{'ll answer} it.",'Để tôi nghe.'],['It {will rain} tomorrow.','Mai trời sẽ mưa.']],
 note:"Kế hoạch đã định từ trước thường dùng <b>be going to</b>: I'm going to visit Hue next week.",
 rule:'will + V',bad:'I will to call you.',why:'Sau will dùng V nguyên mẫu, không có to: I will <b>call</b> you.',
 q:'"Túi nặng quá à? Để tôi xách cho."',o:["I'll carry it for you.",'I carry it for you.'],k:0,qw:'Quyết định ngay lúc nói → will + V.'},
{id:'future-continuous',en:'Future Continuous',vi:'Tương lai tiếp diễn',t:2,a:1,lv:'B2',m:'8h tối mai',
 sit:'8 giờ tối mai Bob đang ngồi trên máy bay ra Hà Nội.',
 exp:'Việc <b>sẽ đang diễn ra</b> ở một lúc trong tương lai. Giống "giờ này ngày mai <b>đang</b>...".',
 ex:[["This time tomorrow, I{'ll be flying} to Hanoi.",'Giờ này ngày mai tôi đang bay ra Hà Nội.'],["Don't call at 9. I{'ll be teaching}.",'Đừng gọi lúc 9 giờ. Lúc đó tôi đang dạy.']],
 rule:'will be + V-ing',bad:'I will being working.',why:'Đúng là will <b>be</b> working.',
 q:'"Đừng gọi lúc 8 giờ tối mai nhé, lúc đó tôi đang ăn tối."',o:["I'll be having dinner then.",'I have dinner then.'],k:0,qw:'Đang làm dở ở một lúc tương lai → will be + V-ing.'},
{id:'future-perfect',en:'Future Perfect',vi:'Tương lai hoàn thành',t:2,a:2,lv:'B2',m:'5h chiều mai',
 sit:'Sếp hỏi bao giờ xong báo cáo. Bob nói trước 5 giờ chiều mai là xong.',
 exp:'Việc <b>sẽ xong trước</b> một mốc tương lai. Hay đi với "<b>by</b> + mốc".',
 ex:[["I{'ll have finished} the report by 5 p.m.",'Trước 5 giờ chiều tôi sẽ làm xong báo cáo.'],["By next year, she{'ll have saved} enough money.",'Đến năm sau cô ấy sẽ để dành đủ tiền.']],
 rule:'will have + V3',bad:'I will have finish it by Friday.',why:'Sau will have dùng V3: will have <b>finished</b>.',
 q:'"Trước 10 giờ tối nay, tôi sẽ đọc xong cuốn sách."',o:["I'll have finished the book by 10 tonight.",'I finish the book by 10 tonight.'],k:0,qw:'Xong trước một mốc tương lai (by...) → will have + V3.'},
{id:'future-perfect-continuous',en:'Future Perfect Continuous',vi:'Tương lai hoàn thành tiếp diễn',t:2,a:3,lv:'B2',m:'tháng 6 tới',
 sit:'Đến tháng 6 tới, Bob dạy tiếng Anh được tròn 5 năm.',
 exp:'Tính xem đến một mốc tương lai thì việc đã <b>kéo dài bao lâu</b>. Ít dùng trong giao tiếp hằng ngày.',
 ex:[["By June, I{'ll have been teaching} for 5 years.",'Đến tháng 6, tôi dạy được 5 năm.'],["By 6 p.m., we{'ll have been working} for 10 hours.",'Đến 6 giờ chiều, bọn tôi làm suốt 10 tiếng.']],
 rule:'will have been + V-ing',bad:'By June, I will have teaching for 5 years.',why:'Thiếu <b>been</b>: will have been teaching.',
 q:'"Đến cuối năm nay, tôi sống ở Đà Nẵng được 3 năm."',o:["By the end of this year, I'll have been living in Da Nang for 3 years.",'By the end of this year, I live in Da Nang for 3 years.'],k:0,qw:'Kéo dài đến một mốc tương lai → will have been + V-ing.'}
];
const EXTRA={
'present-simple':{sit:'Sáng nào Bob cũng mở cửa nhà hàng lúc 7 giờ.',ex0:['I {open} the restaurant at 7 every morning.','Sáng nào tôi cũng mở cửa nhà hàng lúc 7 giờ.'],
 vs:{o:'present-continuous',a:'I {open} the restaurant at 7.',am:'Việc lặp lại mỗi ngày, là lịch quen thuộc.',b:"I{'m opening} the restaurant.",bm:'Chỉ nói việc đang làm ngay lúc này, không nói gì về mỗi ngày.',k:'Nói về thói quen, lịch làm việc → hiện tại đơn.'}},
'present-continuous':{sit:'Bob đang nấu ăn trong bếp thì bạn gọi tới hỏi.',
 vs:{o:'present-simple',a:"I{'m cooking}.",am:'Đang nấu ngay lúc bạn gọi.',b:'I {cook}.',bm:'Nghĩa là "tôi (thường) nấu ăn". Không trả lời được câu "đang làm gì?".',k:'"What are you doing?" hỏi ngay lúc này → tiếp diễn.'}},
'present-perfect':{sit:'Khách ra quầy lễ tân, lục túi mà không thấy thẻ phòng.',ex0:["I{'ve lost} my key card.",'Tôi làm mất thẻ phòng rồi (giờ không vào phòng được).'],cmp:null,
 vs:{o:'past-simple',a:"I{'ve lost} my key card.",am:'Giờ vẫn chưa có thẻ, cần lễ tân giúp ngay.',b:'I {lost} my key card yesterday.',bm:'Kể chuyện hôm qua. Có thể đã tìm lại được rồi.',k:'Kết quả còn đến bây giờ → hiện tại hoàn thành.'}},
'present-perfect-continuous':{sit:'Khách gọi món từ 7 giờ. Giờ đã 8 giờ mà món vẫn chưa ra.',
 vs:{o:'present-continuous',a:"I{'ve been waiting} for an hour.",am:'Nhấn vào thời gian: chờ suốt 1 tiếng rồi, giờ vẫn chờ.',b:"I{'m waiting}.",bm:'Chỉ nói đang chờ. Không nói được đã chờ bao lâu.',k:'Muốn nói "bao lâu rồi" (for, since) → hoàn thành tiếp diễn.'}},
'past-simple':{sit:'Hôm qua Bob đi biển Mỹ Khê với bạn.',
 vs:{o:'present-perfect',a:'I {went} to the beach yesterday.',am:'Có mốc rõ: hôm qua. Chuyện đã xong.',b:"I{'ve been} to the beach.",bm:'"Tôi từng đi biển rồi", không nói khi nào.',k:'Có mốc thời gian rõ (yesterday, last week) → quá khứ đơn.'}},
'past-continuous':{
 vs:{o:'past-simple',a:'I {was eating} when the lights went out.',am:'Đang ăn dở thì mất điện.',b:'I {ate} when the lights went out.',bm:'Mất điện rồi mới bắt đầu ăn. Nghĩa khác hẳn.',k:'Việc đang làm dở bị chen ngang → quá khứ tiếp diễn.'}},
'past-perfect':{
 vs:{o:'past-simple',a:'When I arrived, the train {had left}.',am:'Tàu đi trước, Bob tới sau → lỡ tàu.',b:'When I arrived, the train {left}.',bm:'Bob tới rồi tàu mới chạy → có thể vẫn kịp lên.',k:'Muốn nói việc nào xảy ra trước → had + V3.'}},
'past-perfect-continuous':{
 vs:{o:'past-perfect',a:'I {had been running} for an hour.',am:'Nhấn vào quá trình kéo dài, nên mới mệt, ướt mồ hôi.',b:'I {had run} 5 km.',bm:'Nhấn vào kết quả: chạy xong 5 km.',k:'Nhấn "suốt bao lâu" trước một mốc quá khứ → had been + V-ing.'}},
'future-simple':{sit:'Điện thoại ở quầy lễ tân reo. Bob nói ngay: "Để tôi nghe."',
 vs:{o:null,on:'be going to',a:"I{'ll answer} it.",am:'Vừa quyết định ngay khi điện thoại reo.',b:"I{'m going to answer} it.",bm:'Nghe như đã định từ trước, không hợp khi chuông vừa reo.',k:'Quyết định ngay lúc nói → will.'}},
'future-continuous':{
 vs:{o:'future-simple',a:"At 8 tomorrow, I{'ll be flying}.",am:'Lúc 8 giờ, Bob đang ở trên máy bay.',b:"At 8 tomorrow, I{'ll fly}.",bm:'8 giờ máy bay mới cất cánh.',k:'Muốn nói "lúc đó đang làm" → will be + V-ing.'}},
'future-perfect':{sit:'Quản lý hỏi bao giờ xong báo cáo. Bob nói trước 5 giờ chiều mai là xong.',
 vs:{o:'future-simple',a:"I{'ll have finished} it by 5.",am:'Trước 5 giờ đã xong, có thể xong lúc 3 hay 4 giờ.',b:"I{'ll finish} it at 5.",bm:'Đúng 5 giờ mới xong.',k:'Xong trước một mốc (by + giờ) → will have + V3.'}},
'future-perfect-continuous':{
 vs:{o:'future-perfect',a:"I{'ll have been teaching} for 5 years.",am:'Nhấn khoảng thời gian, và vẫn còn dạy tiếp.',b:"I{'ll have taught} 500 students.",bm:'Nhấn con số đã làm được.',k:'Đếm "bao lâu" (for 5 years) → will have been + V-ing.'}}
};
T.forEach(c=>{const e=EXTRA[c.id];if(!e)return;if(e.sit)c.sit=e.sit;if(e.ex0)c.ex[0]=e.ex0;if('cmp' in e)c.cmp=e.cmp;c.vs=e.vs});
const VN={
'present-simple':{w:'thường, hay, mỗi ngày, luôn luôn',f:'V / V-s',vi:'Ngày nào tôi {cũng} mở cửa lúc 7 giờ.',en:'I {open} the restaurant at 7 every day.',n:'Tiếng Việt hay không có chữ nào ("Cô ấy làm ở khách sạn"), nhưng tiếng Anh vẫn phải thêm -s: She works.',sg:['every day','usually','often','always','never']},
'present-continuous':{w:'đang',f:'am / is / are + V-ing',vi:'Tôi {đang} nấu ăn.',en:"I{'m cooking}.",n:'Chữ "đang" → luôn cần đủ 2 phần: am/is/are + V-ing.',sg:['now','right now','at the moment','Look!','Listen!']},
'present-perfect':{w:'... rồi, vừa mới, từng, chưa',f:'have / has + V3',vi:'Tôi làm mất thẻ phòng {rồi}.',en:"I{'ve lost} my key card.",n:'"Vừa mới" → just. "Chưa" → not ... yet. "Chưa bao giờ" → never.',sg:['just','already','yet','ever','never']},
'present-perfect-continuous':{w:'... suốt ... rồi, ... được (bao lâu) rồi',f:'have / has been + V-ing',vi:'Tôi chờ {suốt một tiếng rồi}.',en:"I{'ve been waiting} for an hour.",n:'Câu tiếng Việt có "suốt", "được ... rồi" và vẫn còn tiếp tục → dùng thì này.',sg:['for','since','all day','how long']},
'past-simple':{w:'đã, hồi, hôm qua, năm ngoái',f:'V2 / V-ed',vi:'{Hôm qua} tôi đi biển.',en:'I {went} to the beach yesterday.',n:'Tiếng Việt có "hôm qua" là đủ, không cần chữ "đã". Tiếng Anh vẫn phải đổi động từ: go → went.',sg:['yesterday','last week','ago','in 2020']},
'past-continuous':{w:'(lúc đó) đang ... thì',f:'was / were + V-ing',vi:'Tôi {đang} ăn tối thì mất điện.',en:'I {was eating} dinner when the lights went out.',n:'"Đang ... thì ..." → phần "đang" dùng was/were + V-ing, phần "thì" dùng quá khứ đơn.',sg:['when','while','at 8 last night']},
'past-perfect':{w:'đã ... (trước đó) rồi',f:'had + V3',vi:'Lúc tôi tới, tàu {đã chạy rồi}.',en:'When I arrived, the train {had left}.',n:'Hai việc trong quá khứ: việc nào xảy ra trước thì dùng had + V3.',sg:['before','by the time','already']},
'past-perfect-continuous':{w:'đã ... suốt ... (thì / trước khi)',f:'had been + V-ing',vi:'Tôi {đã chạy suốt} một tiếng thì trời mưa.',en:'I {had been running} for an hour when it started to rain.',n:'Giống "suốt ... rồi" nhưng lùi về quá khứ.',sg:['for','since','before','when']},
'future-simple':{w:'sẽ, để tôi',f:'will + V',vi:'{Để tôi} nghe.',en:"I{'ll answer} it.",n:'"Sắp", "định" (đã có kế hoạch) thì thường dùng be going to: Tôi định đi Huế → I\'m going to visit Hue.',sg:['tomorrow','next week','I think','probably']},
'future-continuous':{w:'(lúc đó) sẽ đang',f:'will be + V-ing',vi:'Giờ này ngày mai tôi {đang bay} ra Hà Nội.',en:"This time tomorrow, I{'ll be flying} to Hanoi.",n:'"Sẽ" + "đang" ghép lại → will + be + V-ing.',sg:['this time tomorrow','at 8 tomorrow']},
'future-perfect':{w:'sẽ ... xong (trước)',f:'will have + V3',vi:'Trước 5 giờ tôi {sẽ làm xong}.',en:"I{'ll have finished} it by 5.",n:'"Sẽ" + "xong rồi" ghép lại → will + have + V3.',sg:['by 5 p.m.','by then','by next year']},
'future-perfect-continuous':{w:'đến lúc đó ... được (bao lâu)',f:'will have been + V-ing',vi:'Đến tháng 6, tôi dạy {được 5 năm}.',en:"By June, I{'ll have been teaching} for 5 years.",n:'"Sẽ" + "suốt ... rồi" ghép lại. Ít dùng khi nói chuyện hằng ngày.',sg:['by ... for ...']}
};
T.forEach(c=>c.vn=VN[c.id]);
const X={
'present-simple':[['f','She ___ at a hotel. (work)',['works'],'She/he/it → thêm -s.'],['f','We ___ the restaurant at 7 every day. (open)',['open']],['f','He ___ coffee in the morning. (not drink)',["doesn't drink",'does not drink'],"Phủ định với he/she/it: doesn't + V."],['o','She works at a hotel every weekend','Cuối tuần nào cô ấy cũng làm ở khách sạn.']],
'present-continuous':[['f','Look! It ___. (rain)',['is raining',"'s raining"]],['f','The guests ___ dinner now. (have)',['are having']],['f','I ___ TV right now. (not watch)',['am not watching',"'m not watching"]],['o','The chef is cooking in the kitchen','Đầu bếp đang nấu ăn trong bếp.']],
'present-perfect':[['f','I ___ my key card. (lose)',['have lost',"'ve lost"]],['f','She ___ her homework. (just finish)',['has just finished',"'s just finished"],'"Vừa mới" → has just + V3.'],['f','They ___ to Hanoi. (never be)',['have never been',"'ve never been"],'"Chưa bao giờ" → have never + V3.'],['o','I have already booked a room','Tôi đặt phòng rồi.']],
'present-perfect-continuous':[['f','I ___ for an hour. (wait)',['have been waiting',"'ve been waiting"]],['f','She ___ English since May. (study)',['has been studying',"'s been studying"]],['f','We ___ here since 2020. (live)',['have been living',"'ve been living"]],['o','He has been cleaning the rooms all morning','Anh ấy dọn phòng suốt cả buổi sáng.']],
'past-simple':[['f','I ___ to the beach yesterday. (go)',['went'],'go → went (động từ bất quy tắc).'],['f','We ___ a film last night. (watch)',['watched']],['f','She ___ the email yesterday. (not send)',["didn't send",'did not send'],"Phủ định: didn't + V nguyên mẫu."],['o','The guest checked out two days ago','Khách trả phòng cách đây hai ngày.']],
'past-continuous':[['f','I ___ dinner when the lights went out. (eat)',['was eating']],['f','They ___ at 11 p.m. last night. (sleep)',['were sleeping'],'They → were.'],['f','When you called, I ___ a shower. (take)',['was taking']],['o','She was cooking when the phone rang','Cô ấy đang nấu ăn thì điện thoại reo.']],
'past-perfect':[['f','When I arrived, the train ___. (leave)',['had left']],['f','She ___ before I came. (eat)',['had eaten']],['f','By the time we got there, the shop ___. (close)',['had closed']],['o','The guests had left when we arrived','Lúc bọn tôi đến thì khách về rồi.']],
'past-perfect-continuous':[['f','I ___ for an hour when it started to rain. (run)',['had been running']],['f','She was tired because she ___ all day. (work)',['had been working']],['f','We ___ for 30 minutes before the bus came. (wait)',['had been waiting']],['o','He had been working there for five years','Anh ấy đã làm ở đó suốt năm năm.']],
'future-simple':[['f','The phone is ringing. I ___ it. (answer)',['will answer',"'ll answer"]],['f','I think it ___ tomorrow. (rain)',['will rain',"'ll rain"]],['f',"Don't worry. I ___ you. (help)",['will help',"'ll help"]],['o','I will call you back later','Tôi sẽ gọi lại cho bạn sau.']],
'future-continuous':[['f','This time tomorrow, I ___ to Hanoi. (fly)',['will be flying',"'ll be flying"]],['f',"Don't call at 9. I ___. (teach)",['will be teaching',"'ll be teaching"]],['f','At 8 tonight, we ___ dinner. (have)',['will be having',"'ll be having"]],['o','At 10 tomorrow she will be working','10 giờ sáng mai cô ấy đang làm việc.']],
'future-perfect':[['f','I ___ the report by 5 p.m. (finish)',['will have finished',"'ll have finished"]],['f','By next year, she ___ enough money. (save)',['will have saved',"'ll have saved"]],['f','The guests ___ by noon. (leave)',['will have left',"'ll have left"],'leave → left (V3).'],['o','We will have cleaned all the rooms by 3','Trước 3 giờ, bọn tôi sẽ dọn xong hết các phòng.']],
'future-perfect-continuous':[['f','By June, I ___ for 5 years. (teach)',['will have been teaching',"'ll have been teaching"]],['f','By 6 p.m., we ___ for 10 hours. (work)',['will have been working',"'ll have been working"]],['f','By December, she ___ here for 3 years. (live)',['will have been living',"'ll have been living"]],['o','By noon I will have been waiting for three hours','Đến trưa là tôi chờ được ba tiếng rồi.']]
};
const ITEMS={};
T.forEach(c=>{
  c.items=[{t:'m',q:c.q,o:c.o,k:c.k,w:c.qw}].concat((X[c.id]||[]).map(a=>a[0]==='f'?{t:'f',q:a[1],a:a[2],w:a[3]||'Công thức: '+c.rule}:{t:'o',s:a[1],vi:a[2],w:'Công thức: '+c.rule}));
  c.items.forEach((it,i)=>{it.c=c;it.key=c.id+':'+i;ITEMS[it.key]=it});
});
const AO=['a','an','the','Ø (không dùng)'];
const am=(q,k,w)=>({t:'m',q,o:AO,k,w,fixed:1});
const ART=[
{id:'article-a-an',big:'a',en:'a / an',vi:'Một cái bất kỳ',sit:'Khách ngồi vào bàn, gọi phục vụ xin thực đơn. Cuốn nào cũng được.',
 vn:{w:'một (cái, chiếc, cuốn...)',f:'a / an + danh từ số ít',vi:'Cho tôi {một cuốn} thực đơn.',en:'Can I have {a} menu?',n:'Tiếng Việt nói "Cho tôi thực đơn" vẫn được. Tiếng Anh thì danh từ đếm được số ít không đứng một mình: phải có a/an hoặc the.',sg:['nhắc lần đầu','một cái bất kỳ','nói nghề nghiệp']},
 exp:'Một cái <b>bất kỳ</b>, người nghe chưa biết là cái nào. Chỉ dùng với danh từ <b>đếm được, số ít</b>.',
 ex:[['I need {a} taxi.','Tôi cần một chiếc taxi (chiếc nào cũng được).'],['She is {a} receptionist.','Cô ấy là lễ tân.']],
 vs:{o:'article-the',a:'Can I have {a} menu?',am:'Cuốn nào cũng được.',b:'Can I have {the} menu?',bm:'Cuốn thực đơn cả hai đã biết, ví dụ cuốn đang nằm trên bàn kia.',k:'Người nghe chưa biết là cái nào → a/an.'},
 rule:'a / an + danh từ đếm được số ít',bad:'She is receptionist.',why:'Nói nghề nghiệp phải có a/an: She is <b>a</b> receptionist.',
 items:[am('Can I have ___ menu, please?',0,'Cuốn nào cũng được, nhắc lần đầu → a.'),am('She is ___ receptionist.',0,'Nói nghề nghiệp → a/an.'),am('I need ___ taxi to the airport.',0,'Chiếc nào cũng được → a.'),{t:'o',s:'He is a waiter at a hotel',vi:'Anh ấy là phục vụ ở một khách sạn.',w:'Nghề nghiệp và nhắc lần đầu → a.'}]},
{id:'article-an',big:'an?',en:'a hay an?',vi:'Nghe âm đầu',sit:'Bob viết lên bảng: bên trái dùng an, bên phải dùng a.',
 vn:{w:'(đọc to) âm đầu là a, e, i, o, u',f:'an',vi:'Chờ {một} tiếng.',en:'Wait for {an} hour.',n:'Nhìn âm, không nhìn chữ: an hour (h câm), a university (đọc "iu"), a one-way ticket (đọc "oan").',sg:['an egg','an apple','an hour','a uniform','a university']},
 exp:'Âm đầu là nguyên âm → <b>an</b>. Âm đầu là phụ âm → <b>a</b>. Nghe bằng tai, không nhìn mặt chữ.',
 ex:[['I eat {an} egg every morning.','Sáng nào tôi cũng ăn một quả trứng.'],['He works at {a} university.','Anh ấy làm ở một trường đại học.']],
 vs:{o:null,on:'a',a:'{an} hour',am:'h câm, đọc bắt đầu bằng "ao" → an.',b:'{a} house',bm:'h đọc rõ → a.',k:'Đọc thành tiếng rồi chọn: âm nguyên âm → an.'},
 rule:'an + âm nguyên âm · a + âm phụ âm',bad:'I waited for a hour.',why:'hour đọc bằng âm nguyên âm → <b>an</b> hour.',
 items:[am('I waited for ___ hour.',1,'hour: h câm, âm đầu là nguyên âm → an.'),am('She studies at ___ university.',0,'university đọc "iu" (âm phụ âm) → a.'),am('Can I have ___ orange juice?',1,'orange bắt đầu bằng âm nguyên âm → an.'),{t:'o',s:'I eat an egg every morning',vi:'Sáng nào tôi cũng ăn một quả trứng.',w:'egg bắt đầu bằng âm nguyên âm → an.'}]},
{id:'article-the',big:'the',en:'the',vi:'Cái mà cả hai đều biết',sit:'Trời mưa tạt vào phòng. Khách nhờ Bob đóng cửa sổ. Phòng chỉ có một cửa sổ.',
 vn:{w:'cái ... đó, cái ... ấy, cái ... này',f:'the',vi:'Đóng {cái cửa sổ} lại giùm.',en:'Close {the} window, please.',n:'Chữ "cái ... đó/ấy" trong tiếng Việt thường ứng với the. Nhắc lại lần thứ hai cũng dùng the: I bought a cake. The cake was great.',sg:['nhắc lần 2','chỉ có một: the sun','đang cùng nhìn thấy','the best, the first']},
 exp:'Cả người nói và người nghe <b>đều biết là cái nào</b>: nhắc lần thứ hai, chỉ có một, hoặc đang cùng nhìn thấy.',
 ex:[['I ordered a pizza. {The} pizza was cold.','Tôi gọi một cái pizza. Cái pizza đó nguội.'],['{The} sun is very hot today.','Hôm nay nắng gắt quá.']],
 vs:{o:'article-a-an',a:'I bought a cake. {The} cake was great.',am:'Cái bánh vừa nói tới.',b:'I bought a cake. {A} cake was great.',bm:'Nghe như một cái bánh khác, không liên quan → sai nghĩa.',k:'Đã biết là cái nào → the.'},
 rule:'the + danh từ (số ít, số nhiều, không đếm được)',bad:'Can you pass me salt?',why:'Lọ muối trên bàn, cả hai cùng thấy → pass me <b>the</b> salt.',
 items:[am('I bought a cake. ___ cake was delicious.',2,'Cái bánh vừa nhắc → the.'),am('___ sun is very hot today.',2,'Chỉ có một mặt trời → the.'),am('Can you close ___ window, please?',2,'Cái cửa sổ cả hai đang thấy → the.'),{t:'o',s:'Please pass me the salt',vi:'Đưa giùm tôi lọ muối.',w:'Lọ muối cả hai cùng thấy → the.'}]},
{id:'article-zero',big:'Ø',en:'Không dùng mạo từ',vi:'Nói chung chung',sit:'Bob pha cà phê và nói: "Tôi mê cà phê." Ý là cà phê nói chung, không phải ly nào cụ thể.',
 vn:{w:'nói chung chung, không chỉ cái nào',f:'không dùng mạo từ',vi:'Tôi mê {cà phê}.',en:'I love {coffee}.',n:'Tiếng Việt cũng không có chữ nào ở đây, nên đừng tự thêm the. Bữa ăn, môn thể thao, ngôn ngữ, "đi bằng xe..." cũng không có mạo từ.',sg:['số nhiều nói chung','breakfast, lunch','football','English','by bus']},
 exp:'Nói về một loại <b>nói chung</b>, không chỉ cái cụ thể nào → bỏ mạo từ. Dùng với danh từ <b>số nhiều</b> hoặc <b>không đếm được</b>.',
 ex:[['{Coffee} is my favourite drink.','Cà phê là đồ uống tôi thích nhất.'],['We have {breakfast} at 7.','Bọn tôi ăn sáng lúc 7 giờ.']],
 vs:{o:'article-the',a:'I like {cats}.',am:'Mèo nói chung.',b:'I like {the cats}.',bm:'Mấy con mèo cụ thể, ví dụ mèo nhà hàng xóm.',k:'Nói chung chung → không dùng mạo từ.'},
 rule:'Ø + số nhiều / không đếm được (nói chung)',bad:'She plays the football.',why:'Môn thể thao không có mạo từ: plays <b>football</b>.',
 items:[am('I love ___ coffee.',3,'Cà phê nói chung → không dùng mạo từ.'),am('We have ___ breakfast at 7.',3,'Bữa ăn → không dùng mạo từ.'),am('He plays ___ football every weekend.',3,'Môn thể thao → không dùng mạo từ.'),{t:'o',s:'Cats are very cute animals',vi:'Mèo là loài vật rất dễ thương.',w:'Mèo nói chung → không dùng mạo từ.'}]}
];
const PT=['in','on','at'],PP=['in','on','under','next to','behind','in front of','between'],PM=['to','into','from','out of'];
const POSREF={on:'the table',under:'the table','next to':'the box',behind:'the box','in front of':'the box',in:'the box',between:'the two boxes'};
const POSW={in:'Nằm bên trong hộp → in.',on:'Nằm trên mặt bàn → on.',under:'Nằm dưới gầm bàn → under.','next to':'Nằm ngay cạnh hộp → next to.',behind:'Bị hộp che, ở phía sau → behind.','in front of':'Ở phía trước hộp, gần mình hơn → in front of.',between:'Kẹp giữa hai cái hộp → between.'};
const posItem=(o,p,q)=>({t:'m',q:q||`The ${o} is ___ ${POSREF[p]}.`,o:PP,k:PP.indexOf(p),w:POSW[p],fixed:1,img:SCENES.pos(o,p)});
const pm=(o)=>(q,k,w)=>({t:'m',q,o,k,w,fixed:1});
const PREP=[
{id:'prep-time',big:'at·on·in',en:'in / on / at (thời gian)',vi:'Lúc, vào, trong',sit:'Hình phễu: khoảng thời gian càng lớn thì ở trên, càng nhỏ càng cụ thể thì ở dưới.',
 vn:{w:'lúc (giờ) · vào (thứ, ngày) · vào/trong (tháng, năm, buổi)',f:'at · on · in',vi:'Ăn sáng {lúc} 7 giờ.',en:'Breakfast is {at} 7.',n:'Tiếng Việt chỉ nói "vào" cho mọi thứ: vào thứ Hai, vào tháng 6. Tiếng Anh tách ra: on Monday, in June.',sg:['at 7 a.m.','at night','on Monday','on May 5th','in June','in 2025','in the morning']},
 exp:'<b>in</b> cho khoảng lớn (tháng, năm, mùa, buổi). <b>on</b> cho thứ, ngày. <b>at</b> cho giờ chính xác.',
 ex:[['The party is {on} Saturday.','Tiệc vào thứ Bảy.'],['The hotel is busy {in} summer.','Khách sạn đông vào mùa hè.']],
 vs:{o:null,on:'in',a:'{on} Monday morning',am:'Có thứ cụ thể (Monday) → on.',b:'{in} the morning',bm:'Chỉ nói buổi sáng chung chung → in.',k:'Có thứ hoặc ngày đứng trước → on, dù có chữ "morning".'},
 rule:'at + giờ · on + thứ, ngày · in + tháng, năm, buổi',bad:'I was born on 1998.',why:'Năm → <b>in</b> 1998.',
 items:[pm(PT)('Breakfast is served ___ 7 a.m.',2,'Giờ chính xác → at.'),pm(PT)('We are closed ___ Sunday.',1,'Thứ → on.'),pm(PT)('The hotel opened ___ 2019.',0,'Năm → in.'),{t:'o',s:'I will call you on Monday morning',vi:'Tôi sẽ gọi bạn vào sáng thứ Hai.',w:'Có thứ cụ thể → on.'}]},
{id:'prep-place',big:'in·on·at',en:'in / on / at (nơi chốn)',vi:'Trong, trên, tại',sit:'Chìa khóa ở trong túi, điện thoại ở trên bàn, còn Bob đứng chờ ở trạm xe buýt.',
 vn:{w:'ở trong · ở trên (mặt) · ở tại (một điểm)',f:'in · on · at',vi:'Chìa khóa ở {trong} túi.',en:'The key is {in} the bag.',n:'Tiếng Việt hay chỉ nói "ở". Tiếng Anh phải chọn: ở bên trong (in), ở trên mặt (on), ở tại một điểm hẹn (at).',sg:['in the room','on the table','on the bus','at the door','at the airport']},
 exp:'<b>in</b> là nằm bên trong. <b>on</b> là chạm trên bề mặt. <b>at</b> là tại một điểm, một chỗ hẹn hay chỗ làm việc.',
 ex:[['Your phone is {on} the table.','Điện thoại của bạn ở trên bàn.'],["I'll meet you {at} the front desk.",'Tôi gặp bạn ở quầy lễ tân.']],
 vs:{o:null,on:'in',a:"I'm {at} the hotel.",am:'Đang ở khu khách sạn, như một điểm trên bản đồ.',b:"I'm {in} the hotel.",bm:'Nhấn là đang ở bên trong tòa nhà, không phải ngoài sân.',k:'Nói chỗ như một điểm hẹn → at. Nhấn bên trong → in.'},
 rule:'in + bên trong · on + bề mặt · at + một điểm',bad:'The menu is in the table.',why:'Thực đơn nằm trên mặt bàn → <b>on</b> the table.',
 items:[pm(PT)('The towels are ___ the bathroom.',0,'Bên trong phòng tắm → in.'),pm(PT)('There is a picture ___ the wall.',1,'Trên bề mặt tường → on.'),pm(PT)('Please wait ___ the bus stop.',2,'Một điểm hẹn → at.'),{t:'o',s:'The guests are waiting at the front desk',vi:'Khách đang chờ ở quầy lễ tân.',w:'Một điểm trong khách sạn → at.'}]},
{id:'prep-position',big:'↕ ↔',en:'Vị trí: under, next to, behind…',vi:'Dưới, cạnh, sau, trước, giữa',sit:'Nhìn quanh phòng: cốc trên bàn, mèo dưới gầm bàn, ghế phía sau, chậu cây bên cạnh, túi ở phía trước.',
 vn:{w:'dưới · cạnh · đằng sau · đằng trước · ở giữa',f:'under · next to · behind · in front of · between',vi:'Con mèo ở {dưới} cái bàn.',en:'The cat is {under} the table.',n:'"Đằng trước" là in front of (đủ 3 chữ). "Ở giữa hai cái" → between A and B.',sg:['under','next to','behind','in front of','between']},
 exp:'Tưởng tượng mình đứng nhìn vào: <b>behind</b> là bị che phía sau, <b>in front of</b> là ở phía trước gần mình, <b>between</b> là kẹp giữa hai vật.',
 ex:[['The car park is {behind} the hotel.','Bãi đỗ xe ở phía sau khách sạn.'],['The bank is {between} the café and the hotel.','Ngân hàng nằm giữa quán cà phê và khách sạn.']],
 vs:{o:null,on:'opposite',a:'The taxi is {in front of} the hotel.',am:'Taxi đậu ngay trước cửa khách sạn.',b:'The taxi is {opposite} the hotel.',bm:'Taxi ở bên kia đường, đối diện khách sạn.',k:'Sát ngay phía trước → in front of. Bên kia đường → opposite.'},
 rule:'in front of + vật · between + A and B',bad:'The bag is in front the door.',why:'Phải đủ 3 chữ: in front <b>of</b> the door.',
 items:[posItem('cat','under'),posItem('ball','behind'),posItem('phone','between'),{t:'o',s:'The bank is between the café and the hotel',vi:'Ngân hàng nằm giữa quán cà phê và khách sạn.',w:'between A and B.'}]},
{id:'prep-movement',big:'→',en:'to / into / from / out of',vi:'Đi tới, vào, từ, ra khỏi',sit:'Khách bước ra khỏi taxi, đi tới khách sạn, rồi bước vào sảnh.',
 vn:{w:'đến · vào trong · từ · ra khỏi',f:'to · into · from · out of',vi:'Khách bước {vào} sảnh.',en:'The guest walked {into} the lobby.',n:'"Đi vào" có chuyển động → into, không dùng in. "Ra khỏi" → out of (đủ 2 chữ).',sg:['go to work','walk into the room','come from Japan','get out of the taxi']},
 exp:'Có <b>chuyển động</b>: <b>to</b> là hướng tới, <b>into</b> là đi vào bên trong, <b>from</b> là xuất phát từ, <b>out of</b> là ra khỏi.',
 ex:[['I go {to} work by bus.','Tôi đi làm bằng xe buýt.'],['She comes {from} Korea.','Cô ấy đến từ Hàn Quốc.']],
 vs:{o:'prep-place',a:'She walked {into} the room.',am:'Đang từ ngoài đi vào trong.',b:'She is {in} the room.',bm:'Đã ở trong phòng, không có chuyển động.',k:'Có động tác đi vào → into. Chỉ vị trí → in.'},
 rule:'to: tới · into: vào trong · from: từ · out of: ra khỏi',bad:'I go to home.',why:'home không cần to: I go <b>home</b>.',
 items:[pm(PM)('She comes ___ Japan.',2,'Nơi xuất phát, quê quán → from.'),pm(PM)('He jumped ___ the pool.',1,'Từ ngoài nhảy vào trong → into.'),pm(PM)('Take the cake ___ the oven.',3,'Lấy ra khỏi → out of.'),{t:'o',s:'The guest got out of the taxi',vi:'Khách bước ra khỏi taxi.',w:'Ra khỏi → out of.'}]}
];
