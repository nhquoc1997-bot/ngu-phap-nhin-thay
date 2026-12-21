
const MORE={
'article-a-an':{ex2:[['There is {a} pharmacy near here.','Gần đây có một hiệu thuốc.'],['Can I get {an} extra towel?','Cho tôi xin thêm một cái khăn được không?']],
 pairs:[['I need {a} taxi.','Chiếc nào cũng được, chưa đặt trước.','I need {the} taxi.','Chiếc taxi đã đặt hoặc đã nói tới trước đó.','Khách chỉ cần một chiếc bất kỳ → a.'],
  ['She is {a} teacher.','Nói nghề của cô ấy.','She is {the} teacher.','Chính là cô giáo mà cả hai đang nói tới.','Nói nghề nghiệp → a/an.'],
  ['There is {a} cat in the garden.','Lần đầu nhắc tới con mèo.','{The} cat is sleeping.','Nhắc lại đúng con mèo đó.','Lần đầu giới thiệu → a. Nhắc lại → the.'],
  ['I have {a} car.','Có một chiếc xe.','I have car.','Sai: danh từ đếm được số ít không được đứng một mình.','car đếm được, số ít → phải có a/an hoặc the.',1]]},
'article-an':{ex2:[['It takes {an} hour by car.','Đi xe hơi mất một tiếng.'],['She has {a} European passport.','Cô ấy có hộ chiếu châu Âu (European đọc "iu").']],
 pairs:[['{an} umbrella','umbrella đọc "ăm-bre-lơ", âm đầu là nguyên âm.','{a} uniform','uniform đọc "iu-ni-phom", âm đầu là phụ âm.','Cùng bắt đầu bằng chữ u nhưng đọc khác → chọn theo âm.'],
  ['{an} hour','h câm, đọc "ao-ơ".','{a} house','h đọc rõ "hau".','Có nghe tiếng h không? Không nghe → an.'],
  ['{an} old car','Chữ ngay sau là old (nguyên âm).','{a} car','Chữ ngay sau là car (phụ âm).','a/an theo chữ đứng ngay sau nó, không theo danh từ.'],
  ['{an} MC','MC đọc "em-xi", âm đầu là nguyên âm.','{a} manager','manager đọc "ma-", âm đầu là phụ âm.','Chữ viết tắt cũng chọn theo cách đọc.']]},
'article-the':{ex2:[['Your room is on {the} third floor.','Phòng của bạn ở tầng ba.'],['{The} manager will call you back.','Quản lý sẽ gọi lại cho bạn.']],
 pairs:[['Can you close {the} door?','Cái cửa của phòng này, cả hai đều biết.','Can you close {a} door?','Nghe như "đóng cửa nào cũng được", rất lạ.','Cả hai cùng biết là cửa nào → the.',1],
  ['I ordered a pizza. {The} pizza was cold.','Đúng cái pizza vừa gọi.','I ordered a pizza. {A} pizza was cold.','Nghe như một cái pizza khác, không liên quan.','Nhắc lại thứ đã nói → the.',1],
  ["I'm going to {the} bank.",'Ngân hàng quen, người nghe biết là cái nào.','Is there {a} bank near here?','Hỏi có ngân hàng nào không, cái nào cũng được.','Cái quen, đã biết → the. Cái nào cũng được → a.'],
  ['{The} best hotel in Da Nang','Chỉ có một cái tốt nhất.','{A} good hotel in Da Nang','Một khách sạn tốt nào đó, có nhiều cái.','So sánh nhất (the best, the biggest) → luôn dùng the.'],
  ['{The} sun is hot.','Chỉ có một mặt trời.','{A} sun is hot.','Sai: không có "một mặt trời nào đó".','Chỉ có một trên đời → the.',1]]},
'article-zero':{ex2:[['{Children} love ice cream.','Trẻ con thích kem.'],['She speaks {English} and {Japanese}.','Cô ấy nói tiếng Anh và tiếng Nhật.']],
 pairs:[['I like {coffee}.','Cà phê nói chung.','I like {the coffee} here.','Cà phê của quán này.','Nói chung → bỏ mạo từ. Có "here" chỉ rõ chỗ → the.'],
  ['{Dogs} are friendly.','Chó nói chung.','{The dogs} next door are noisy.','Mấy con chó nhà bên.','Có chỉ rõ là con nào (next door) → the.'],
  ['We have {lunch} at noon.','Bữa trưa nói chung.','We had {a} big lunch.','Có tính từ mô tả bữa ăn (big) → a.','Bữa ăn thường không có mạo từ, trừ khi có tính từ mô tả.'],
  ['She plays {football}.','Môn bóng đá.','She bought {a} football.','Quả bóng, là đồ vật đếm được.','Môn thể thao → không mạo từ. Đồ vật → a.'],
  ['I go to work by {bus}.','by + phương tiện, nói chung.',"I'm on {the} bus.",'Chiếc xe buýt mình đang ngồi.','by + xe → không mạo từ. Chiếc xe cụ thể → the.']]},
'prep-time':{ex2:[['Check-out is {at} 12 noon.','Trả phòng lúc 12 giờ trưa.'],['We were very busy {in} 2024.','Năm 2024 bọn tôi rất bận.']],
 pairs:[['{at} 7 a.m.','Giờ chính xác.','{in} the morning','Cả buổi sáng.','Giờ → at. Buổi → in.'],
  ['{on} Monday','Thứ, ngày cụ thể.','{in} May','Cả tháng.','Ngày, thứ → on. Tháng, năm → in.'],
  ['{at} night','Cụm cố định.','{in} the evening','Cụm cố định.','Nhớ riêng: at night nhưng in the morning / afternoon / evening.'],
  ["I'll see you {on} Friday.",'Có giới từ on.',"I'll see you {next} Friday.",'Có next thì bỏ giới từ.','next, last, this, every đứng trước → không dùng in/on/at.'],
  ['{on} my birthday','Ngày sinh nhật là một ngày → on.','{in} my birthday','Sai.','Ngày cụ thể (sinh nhật, Tết, Christmas Day) → on.',1]]},
'prep-place':{ex2:[['Breakfast is {in} the restaurant {on} the first floor.','Bữa sáng ở nhà hàng trên tầng một.'],['Your taxi is waiting {at} the entrance.','Taxi của bạn đang chờ ở lối vào.']],
 pairs:[['The menu is {on} the table.','Nằm trên mặt bàn.','The menu is {in} the drawer.','Nằm bên trong ngăn kéo.','Trên mặt → on. Bên trong → in.'],
  ['She is {at} the airport.','Một điểm, một nơi để đến.','She is {in} Da Nang.','Bên trong một thành phố.','Địa điểm như một điểm hẹn → at. Thành phố, đất nước → in.'],
  ["I'm {on} the bus.",'Xe lớn, đứng đi lại được (bus, train, plane).',"I'm {in} the car.",'Xe nhỏ, chỉ ngồi được (car, taxi).','Xe lớn → on. Xe nhỏ → in.'],
  ['{at} home','Cụm cố định, không có the.','{in} the house','Nhấn vào bên trong ngôi nhà.','Ở nhà → at home. Nói "in home" là sai.'],
  ['{on} the second floor','Tầng lầu → on.','{in} the room','Bên trong phòng → in.','Tầng → on. Phòng → in.']]},
'prep-position':{ex2:[['The lift is {next to} the stairs.','Thang máy ở cạnh cầu thang bộ.'],['There is a pool {behind} the hotel.','Phía sau khách sạn có hồ bơi.']],
 pairs:[['The cat is {under} the table.','Dưới gầm bàn.','The cat is {on} the table.','Trên mặt bàn.','Dưới → under. Trên mặt → on.'],
  ['The bag is {next to} the door.','Đặt bên cạnh cửa, nhìn thấy rõ.','The bag is {behind} the door.','Bị cánh cửa che, phải mở ra mới thấy.','Cạnh → next to. Bị che phía sau → behind.'],
  ['The bank is {between} the café and the hotel.','Kẹp giữa hai chỗ.','The bank is {near} the hotel.','Chỉ là ở gần, không nói rõ phía nào.','Có hai vật hai bên → between A and B.'],
  ['The taxi is {in front of} the hotel.','Ở bên ngoài, phía trước khách sạn.','She sits {in the front of} the car.','Ngồi phần đầu bên trong xe (ghế trước).','in front of = bên ngoài phía trước. in the front of = phần trước bên trong.']]},
'prep-movement':{ex2:[['Put your bags {into} the car.','Cho túi vào xe đi.'],['The guests came {from} Korea.','Khách đến từ Hàn Quốc.']],
 pairs:[['I go {to} work.','Đi tới chỗ làm.','I go {home}.','home không cần to.','go to + nơi chốn, nhưng go home không có to.'],
  ["I'm {from} Vietnam.",'Quê ở Việt Nam.',"I'm {in} Vietnam.",'Đang ở Việt Nam lúc này.','Quê quán → from. Đang ở đâu → in.'],
  ['Get {out of} the taxi.','Xe nhỏ: into / out of.','Get {off} the bus.','Xe lớn: on / off.','Taxi, car → into / out of. Bus, train, plane → on / off.'],
  ['He arrived {at} the hotel.','arrive at + một chỗ.','He went {to} the hotel.','go to + nơi đến.','arrive đi với at/in, không dùng arrive to.']]}
};
const DICT=[['in','trong','được bao quanh, nằm bên trong'],['on','trên','chạm vào mặt, nằm trên bề mặt'],['at','tại','một chấm trên bản đồ, một điểm hẹn'],['under','dưới','nằm dưới gầm'],['next to','cạnh','sát bên cạnh'],['behind','sau','sau lưng, bị che khuất'],['in front of','trước','ngay trước mặt'],['between','giữa','kẹp giữa hai vật'],['to','tới','hướng về một nơi'],['into','vào','chui từ ngoài vào trong'],['out of','ra khỏi','chui từ trong ra ngoài'],['from','từ','rời khỏi một nơi']];
const CF=[
['Trong khách sạn','in the lobby','at the lobby','~','Sảnh là một căn phòng lớn, mình đứng bên TRONG nó → in.',"Let's meet ___ the lobby at 9.",['in','at']],
['Trong khách sạn','at the front desk','in the front desk','x','Quầy lễ tân là một điểm. Mình đứng TẠI quầy, chứ không chui vào trong quầy.','Please leave your key ___ the front desk.',['at','in']],
['Trong khách sạn','on the second floor','in the second floor','x','Tầng lầu giống một mặt sàn, mình đứng TRÊN sàn → on.','Your room is ___ the second floor.',['on','in']],
['Trong khách sạn','in the corner','at the corner','≠','Góc phòng: mình ở TRONG góc → in. Góc phố, ngã tư là một điểm → at the corner.','There is a plant ___ the corner of the room.',['in','at']],
['Trong khách sạn','on the wall','in the wall','≠','Tranh treo TRÊN mặt tường → on. "in the wall" là gắn chìm vào trong tường, như ổ điện.','There is a nice painting ___ the wall.',['on','in']],
['Trong khách sạn','on the menu','in the menu','~','Món ăn được in TRÊN trang thực đơn → on.','Is pho ___ the menu?',['on','in']],
['Xe cộ','on the bus','in the bus','~','Xe buýt to, mình đứng đi lại TRÊN sàn xe → on. Train, plane, boat cũng vậy.','I left my umbrella ___ the bus.',['on','in']],
['Xe cộ','in the taxi','on the taxi','x','Taxi nhỏ, mình ngồi gọn TRONG xe → in. Car cũng vậy.','Your bags are ___ the taxi.',['in','on']],
['Xe cộ','at the bus stop','in the bus stop','x','Trạm xe buýt là một điểm bên đường → at.','Wait for me ___ the bus stop.',['at','in']],
['Xe cộ','on foot','by foot','~','"Đi bộ" là đi TRÊN đôi chân → on foot.','The beach is ten minutes ___ foot.',['on','by']],
['Thời gian','in the morning','at the morning','x','Buổi sáng là một khoảng dài, như cái hộp chứa nhiều giờ → in.','I go jogging ___ the morning.',['in','at']],
['Thời gian','at night','in the night','~','Cụm cố định nghĩa là "ban đêm" → at night.','The pool is closed ___ night.',['at','in']],
['Thời gian','on time','in time','≠','on time = đúng giờ hẹn, không trễ. in time = kịp lúc, trước khi quá muộn.','The bus left exactly ___ time, at 8:00.',['on','in']],
['Thời gian','at the weekend','in the weekend','x','Anh-Anh nói at the weekend, Anh-Mỹ nói on the weekend. Không nói in the weekend.','What do you do ___ the weekend?',['at','in']],
['Khác','in the photo','on the photo','x','Người trong ảnh nằm TRONG khung ảnh → in.','Who is the man ___ the photo?',['in','on']],
['Khác','on the phone','in the phone','≠','"Đang nghe điện thoại" → on the phone. "in the phone" là bên trong cái máy.','Sorry, the manager is ___ the phone right now.',['on','in']],
['Khác','in the sky','on the sky','x','Bầu trời là khoảng không bao quanh mọi thứ → in.','There are no clouds ___ the sky today.',['in','on']],
['Khác','in English','by English','x','"Bằng tiếng Anh" → in English. Đừng dịch chữ "bằng" thành by.','Can you say it ___ English?',['in','by']],
['Khác','at home','in home','x','"Ở nhà" là cụm cố định: at home, không có the.','I stayed ___ home last night.',['at','in']],
['Động từ + giới từ','wait for the bus','wait the bus','x','"Chờ ai, chờ cái gì" → wait for.','We are waiting ___ the bus.',['for','to']],
['Động từ + giới từ','listen to music','listen music','x','"Nghe cái gì" → listen to.','I like listening ___ music.',['to','for']],
['Động từ + giới từ','arrive in Da Nang','arrive to Da Nang','x','arrive in + thành phố, arrive at + một chỗ (the hotel). Không dùng arrive to.','We arrived ___ Da Nang at 9 p.m.',['in','to']],
['Động từ + giới từ','good at English','good in English','x','"Giỏi về cái gì" → good at.','She is very good ___ English.',['at','in']],
['Động từ + giới từ','married to her','married with her','x','"Cưới ai" → married to.','He is married ___ a nurse.',['to','with']],
['Động từ + giới từ','interested in music','interested about music','x','"Quan tâm, thích cái gì" → interested in.','Are you interested ___ cooking?',['in','about']]
];
const LV={x:['✗ sai','bad'],'~':['△ ít tự nhiên','meh'],'≠':['≠ khác nghĩa','diff']};
const cfItem=r=>{const o=r[6].slice().sort();return {t:'m',q:r[5],o,k:o.indexOf(r[6][0]),w:r[4],fixed:1}};
PREP.push({id:'prep-confuse',big:'✓ ✗',en:'Cặp giới từ hay nhầm',vi:'in the lobby hay at the lobby?',sit:'Khách ngồi chờ trong sảnh (in the lobby). Bob đứng tại quầy lễ tân (at the front desk).',
 vn:{w:'trong · trên · tại',f:'in · on · at',vi:'Gặp nhau {trong} sảnh nhé.',en:"Let's meet {in} the lobby.",n:'Đừng học thuộc lý thuyết. Hãy tự hỏi bằng tiếng Việt: mình đang ở TRONG nó, TRÊN mặt nó, hay TẠI một điểm? Rồi chọn in, on, at.',sg:['trong → in','trên → on','tại → at']},
 exp:'Mỗi giới từ là một <b>hình ảnh</b>. Nhìn bảng hình dung bên dưới, rồi xem các cặp hay nhầm: mỗi cặp đều giải thích bằng hình ảnh tiếng Việt.',
 ex:[["Let's meet {in} the lobby.",'Gặp nhau trong sảnh nhé.'],['Please wait {at} the front desk.','Vui lòng chờ tại quầy lễ tân.']],
 vs:{o:null,on:'at',a:"Let's meet {in} the lobby.",am:'Sảnh là căn phòng, mình ở bên trong.',b:"Let's meet {at} the lobby.",bm:'Hiểu được, nhưng người bản xứ ít nói vậy.',k:'Phòng, sảnh, khu vực có tường bao quanh → in.'},
 rule:'trong → in · trên mặt → on · tại một điểm → at',bad:'Your room is in the second floor.',why:'Tầng lầu là mặt sàn mình đứng lên → <b>on</b> the second floor.',
 items:[cfItem(CF[0]),cfItem(CF[6]),cfItem(CF[19]),{t:'o',s:"Let's meet in the lobby at 9",vi:'Gặp nhau trong sảnh lúc 9 giờ nhé.',w:'Sảnh là căn phòng → in.'}]});
ART.forEach(c=>c.g='articles');PREP.forEach(c=>c.g='preps');
[...ART,...PREP].forEach(c=>Object.assign(c,MORE[c.id]));
const GR={articles:{name:'Mạo từ',list:ART,color:'var(--art)',flow:[
  ['Người nghe đã biết là cái nào chưa? (nhắc lần 2, chỉ có một, đang cùng thấy)',['Biết rồi → the','Chưa biết → sang bước 2']],
  ['Danh từ đếm được và số ít không?',['Đúng → a / an, sang bước 3','Số nhiều hoặc không đếm được, nói chung → không dùng mạo từ']],
  ['Đọc to âm đầu của chữ đứng ngay sau',['Âm nguyên âm → an','Âm phụ âm → a']]]},
 preps:{name:'Giới từ',list:PREP,color:'var(--prep)',flow:[
  ['Có chuyển động không? (đi tới, đi vào, ra khỏi, từ đâu)',['Có → to / into / out of / from','Không → sang bước 2']],
  ['Đang nói về thời gian?',['Giờ → at','Thứ, ngày → on','Tháng, năm, buổi → in']],
  ['Đang nói về chỗ?',['Bên trong → in','Trên bề mặt → on','Một điểm, chỗ hẹn → at','So với vật khác → under, next to, behind, in front of, between']]]}};
[...ART,...PREP].forEach(c=>c.items.forEach((it,i)=>{it.c=c;it.key=c.id+':'+i;ITEMS[it.key]=it}));
const byId=Object.fromEntries([...T,...ART,...PREP].map(x=>[x.id,x]));

/* máy tạo câu */
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SUBJ=[['I',1],['You',2],['We',2],['They',2],['He',3],['She',3],['The chef',3],['My friends',2],['Lan',3]];
const VB=[['clean','cleans','cleaned','cleaned','cleaning','the rooms'],['cook','cooks','cooked','cooked','cooking','dinner'],['answer','answers','answered','answered','answering','the phone'],['check','checks','checked','checked','checking','the emails'],['serve','serves','served','served','serving','the guests'],['make','makes','made','made','making','coffee'],['write','writes','wrote','written','writing','a report'],['eat','eats','ate','eaten','eating','lunch'],['drink','drinks','drank','drunk','drinking','tea'],['watch','watches','watched','watched','watching','TV'],['read','reads','read','read','reading','the news'],['learn','learns','learned','learned','learning','English'],['teach','teaches','taught','taught','teaching','English'],['wash','washes','washed','washed','washing','the dishes'],['carry','carries','carried','carried','carrying','the bags'],['take','takes','took','taken','taking','photos'],['buy','buys','bought','bought','buying','fruit'],['do','does','did','done','doing','the homework'],['fix','fixes','fixed','fixed','fixing','the lights'],['pay','pays','paid','paid','paying','the bills'],['send','sends','sent','sent','sending','messages'],['prepare','prepares','prepared','prepared','preparing','breakfast'],['play','plays','played','played','playing','football'],['sing','sings','sang','sung','singing','songs'],['study','studies','studied','studied','studying','grammar'],['paint','paints','painted','painted','painting','the walls'],['plan','plans','planned','planned','planning','the trip'],['iron','irons','ironed','ironed','ironing','the uniforms']];
const MK={'present-simple':['every day','every morning','every weekend','twice a week'],'present-continuous':['right now','at the moment','now'],'present-perfect':['twice this week','three times today','already'],'present-perfect-continuous':['for two hours','since 7 a.m.','all morning'],'past-simple':['yesterday','last night','two days ago','last weekend'],'past-continuous':['at 8 p.m. yesterday','when the manager called','at this time yesterday'],'past-perfect':['by the time the guests arrived','by the time the manager came','by the time we got home'],'past-perfect-continuous':['for an hour before the guests arrived','for two hours when the manager came','for 30 minutes before the lights went out'],'future-simple':['tomorrow','next week','next Monday'],'future-continuous':['at this time tomorrow','at 9 a.m. tomorrow','at 8 p.m. tonight'],'future-perfect':['by 5 p.m. tomorrow','by next Friday','by the end of the day'],'future-perfect-continuous':['for two hours by noon','for three hours by 6 p.m.','for an hour by the time you arrive']};
function conj(id,p,v){
  const be=p===1?'am':p===3?'is':'are',was=p===2?'were':'was',hv=p===3?'has':'have';
  return {'present-simple':p===3?v[1]:v[0],'present-continuous':be+' '+v[4],'present-perfect':hv+' '+v[3],'present-perfect-continuous':hv+' been '+v[4],'past-simple':v[2],'past-continuous':was+' '+v[4],'past-perfect':'had '+v[3],'past-perfect-continuous':'had been '+v[4],'future-simple':'will '+v[0],'future-continuous':'will be '+v[4],'future-perfect':'will have '+v[3],'future-perfect-continuous':'will have been '+v[4]}[id];
}
const CONTR=[[/^am /,"'m "],[/^is /,"'s "],[/^are /,"'re "],[/^have /,"'ve "],[/^has /,"'s "],[/^will /,"'ll "],[/^had /,"'d "]];
function accept(id,p,v){
  const f=conj(id,p,v),a=[f];CONTR.forEach(([r,x])=>{if(r.test(f))a.push(f.replace(r,x))});
  if(id==='future-simple'){const be=p===1?'am':p===3?'is':'are',g=be+' going to '+v[0];a.push(g,g.replace(be+' ',{am:"'m ",is:"'s ",are:"'re "}[be]))}
  return a;
}
function tenseEntries(id){
  const c=byId[id],out=[];
  SUBJ.forEach(sj=>VB.forEach(v=>MK[id].forEach(m=>{
    const core=`${sj[0]} ___ ${v[5]} ${m}.`;
    out.push({key:'g|'+id+'|'+core,mk(){
      const it={gen:1,cid:id,key:this.key,w:`Dấu hiệu "<b>${m}</b>" → ${c.vi}: ${c.rule}.`};
      if(Math.random()<.55){it.t='f';it.q=`${core} (${v[0]})`;it.a=accept(id,sj[1],v)}
      else{const right=conj(id,sj[1],v),d=shuffle([...new Set(T.filter(x=>x!==c&&(x.t===c.t||x.a===c.a)).map(x=>conj(x.id,sj[1],v)))].filter(x=>x!==right)).slice(0,2);it.t='m';it.q=core;it.o=[right,...d];it.k=0}
      return it;
    }});
  })));
  return out;
}
const NOUN=[['apple',1],['umbrella',1],['orange',1],['egg',1],['onion',1],['ice cream',1],['English book',1],['old phone',1],['uniform',0,'u đọc là "iu" (âm phụ âm) → a.'],['useful app',0,'u đọc là "iu" (âm phụ âm) → a.'],['one-way ticket',0,'one đọc là "oan" (âm phụ âm) → a.'],['banana',0],['key',0],['towel',0],['pen',0],['map',0],['menu',0]];
const JOB=[['receptionist',0],['waiter',0],['chef',0],['engineer',1],['English teacher',1],['artist',1],['accountant',1],['tour guide',0],['office worker',1],['nurse',0],['housekeeper',0],['university student',0,'university đọc "iu" (âm phụ âm) → a.']];
const snd=n=>n[2]||(n[1]?`"${n[0]}" bắt đầu bằng âm nguyên âm → an.`:`"${n[0]}" bắt đầu bằng âm phụ âm → a.`);
function artEntries(){
  const out=[],add=(q,k,w,cid)=>out.push({_cid:cid,key:'g|art|'+q,mk(){return {gen:1,cid,key:this.key,t:'m',q,o:AO,k,w,fixed:1}}});
  ['Can I have ___ {n}, please?','I need ___ {n}.','She bought ___ {n} yesterday.','There is ___ {n} on the table.','He is looking for ___ {n}.'].forEach(t=>NOUN.forEach(n=>add(t.replace('{n}',n[0]),n[1],'Nhắc lần đầu, cái nào cũng được → a/an. '+snd(n),n[1]?'article-an':'article-a-an')));
  ['She is','He is','My brother is','Lan is'].forEach(sj=>JOB.forEach(n=>add(`${sj} ___ ${n[0]}.`,n[1],'Nói nghề nghiệp → a/an. '+snd(n),'article-a-an')));
  ['I bought {a} {n} yesterday. ___ {n} was very cheap.','There is {a} {n} on the table. Can you give me ___ {n}?'].forEach(t=>NOUN.forEach(n=>add(t.replace('{a}',n[1]?'an':'a').replace(/\{n\}/g,n[0]).replace('. ___','. ___'),2,`"${n[0]}" đã nhắc ở câu trước, cả hai đều biết → the.`,'article-the')));
  [['___ sun is very hot today.','Chỉ có một mặt trời → the.'],['___ moon is beautiful tonight.','Chỉ có một mặt trăng → the.'],['Can you open ___ window? It is hot in here.','Cái cửa sổ trong phòng, cả hai đều biết → the.'],['Where is ___ manager? I need to talk to him.','Người quản lý ở đây, ai cũng biết là ai → the.'],['Please turn off ___ lights when you leave.','Đèn trong phòng này → the.'],['Can you pass me ___ salt?','Lọ muối trên bàn, cả hai cùng thấy → the.'],['___ Internet is very slow today.','Chỉ có một Internet → the.'],['Your room is on ___ third floor.','Số thứ tự (first, second, third) → the.'],['Who is ___ best cook in your family?','So sánh nhất (the best) → the.'],['I left my bag in ___ car.','Chiếc xe nhà mình, cả hai đều biết → the.'],['Did you lock ___ door?','Cái cửa nhà mình → the.']].forEach(x=>add(x[0],2,x[1],'article-the'));
  ['cats','dogs','apples','coffee','tea','music','rice','flowers','books','movies','seafood','chocolate'].forEach(x=>['I like ___ {x}.','My mother loves ___ {x}.'].forEach(t=>add(t.replace('{x}',x),3,`${x} nói chung → không dùng mạo từ.`,'article-zero')));
  [['breakfast','7 a.m.'],['lunch','noon'],['dinner','7 p.m.']].forEach(m=>['We have ___ {m} at {t}.','The guests have ___ {m} at {t}.'].forEach(t=>add(t.replace('{m}',m[0]).replace('{t}',m[1]),3,'Bữa ăn (breakfast, lunch, dinner) → không dùng mạo từ.','article-zero')));
  ['football','tennis','badminton','pickleball','volleyball'].forEach(x=>['He plays ___ {x} every weekend.','My friends and I play ___ {x} on Sundays.'].forEach(t=>add(t.replace('{x}',x),3,'Môn thể thao → không dùng mạo từ.','article-zero')));
  ['English','Japanese','Korean','French','Chinese'].forEach(x=>['She speaks ___ {x} very well.','I am learning ___ {x}.'].forEach(t=>add(t.replace('{x}',x),3,'Ngôn ngữ → không dùng mạo từ.','article-zero')));
  ['bus','motorbike','bike','taxi','train'].forEach(x=>add(`I go to work by ___ ${x}.`,3,'by + phương tiện → không dùng mạo từ.','article-zero'));
  return out;
}
function prepEntries(){
  const out=[],add=(q,o,k,w,cid,img)=>out.push({_cid:cid,key:'g|prep|'+q+(img?'|'+img:''),mk(){return {gen:1,cid,key:this.key,t:'m',q,o,k,w,fixed:1,img:img?SCENES.pos(...img.split('/')):undefined}}});
  [[2,['7 a.m.','6:30','noon','midnight','night'],'Giờ chính xác (noon, night...) → at.'],[1,['Monday','Friday','Sunday morning','my birthday','Christmas Day','May 5th'],'Thứ, ngày cụ thể → on.'],[0,['May','2019','the morning','the evening','summer','December'],'Tháng, năm, mùa, buổi → in.']]
   .forEach(([k,xs,w])=>xs.forEach(x=>['The meeting is ___ {x}.','She was born ___ {x}.','The restaurant is busy ___ {x}.'].forEach(t=>add(t.replace('{x}',x),PT,k,w,'prep-time'))));
  [[2,['the bus stop','the airport','the front desk','home','work'],'Một điểm, một chỗ hẹn → at.'],[0,['the kitchen','the lobby','Da Nang','Vietnam','the garden'],'Bên trong một khu vực, thành phố, đất nước → in.'],[1,['the bus','the second floor','the beach','the plane'],'Trên xe buýt, máy bay, tầng lầu, bãi biển → on.']]
   .forEach(([k,xs,w])=>xs.forEach(x=>['She is ___ {x}.','I will wait for you ___ {x}.','We met ___ {x}.'].forEach(t=>add(t.replace('{x}',x),PT,k,w,'prep-place'))));
  [[0,['my bag','the drawer','the box','the fridge'],'Nằm bên trong → in.'],[1,['the table','the floor','the bed','the shelf'],'Nằm trên bề mặt → on.']]
   .forEach(([k,xs,w])=>xs.forEach(x=>['The keys are ___ {x}.','I left my phone ___ {x}.'].forEach(t=>add(t.replace('{x}',x),PT,k,w,'prep-place'))));
  ['ball','cat','phone','key'].forEach(o=>PP.forEach(p=>[`The ${o} is ___ ${POSREF[p]}.`,`Where is the ${o}? It is ___ ${POSREF[p]}.`].forEach(q=>add(q,PP,PP.indexOf(p),'Nhìn tranh: '+POSW[p],'prep-position',o+'/'+p))));
  const MV=[[0,'went ___ work at 8.','Hướng tới nơi đến → to.'],[0,'sent an email ___ the manager.','Gửi tới ai → to.'],[0,'drove ___ Hoi An last weekend.','Hướng tới nơi đến → to.'],[0,'walked ___ the beach after dinner.','Hướng tới nơi đến → to.'],[2,'came back ___ Japan yesterday.','Điểm xuất phát → from.'],[2,'got a message ___ the manager.','Nhận từ ai → from.'],[2,'borrowed a pen ___ Lan.','Mượn từ ai → from.'],[1,'jumped ___ the pool.','Từ ngoài vào trong → into.'],[1,'put the milk ___ the fridge.','Cho vào bên trong → into.'],[1,'walked ___ the lobby from the street.','Từ ngoài đi vào trong → into.'],[3,'took the cake ___ the oven.','Lấy ra khỏi → out of.'],[3,'took the keys ___ the bag.','Lấy ra khỏi → out of.'],[3,'ran ___ the room when the fire alarm rang.','Đi ra khỏi → out of.']];
  ['I','She','The guest','My friend','We'].forEach(sj=>MV.forEach(m=>add(`${sj} ${m[1]}`,PM,m[0],m[2],'prep-movement')));
  CF.forEach(r=>{const it=cfItem(r);add(it.q,it.o,it.k,it.w,'prep-confuse')});
  return out;
}
const POOLS={};
function entries(pool){
  if(POOLS[pool])return POOLS[pool];
  let e=[];
  if(pool==='articles'||pool==='all')e=e.concat(artEntries());
  if(pool==='preps'||pool==='all')e=e.concat(prepEntries());
  if(pool==='tenses'||pool==='all')T.forEach(c=>e=e.concat(tenseEntries(c.id)));
  if(byId[pool]&&byId[pool].t!==undefined)e=tenseEntries(pool);
  if(pool.startsWith('cid:')){const id=pool.slice(4);e=entries(byId[id].g).filter(x=>x.key&&x.mk&&x._cid===id)}
  return POOLS[pool]=e;
}
const SEENK={p:'gs-seen',c:'gs-seen-card'},SEEN={};
for(const w in SEENK){try{SEEN[w]=new Set(JSON.parse(localStorage.getItem(SEENK[w]))||[])}catch(e){SEEN[w]=new Set()}}
const saveSeen=w=>{try{localStorage.setItem(SEENK[w],JSON.stringify([...SEEN[w]].slice(-20000)))}catch(e){}};
function genQ(pool,w='p'){
  const seen=SEEN[w],e=entries(pool);let fresh=e.filter(x=>!seen.has(x.key)),reset=false;
  if(!fresh.length){e.forEach(x=>seen.delete(x.key));fresh=e;reset=true}
  const en=pick(fresh);seen.add(en.key);saveSeen(w);
  const it=en.mk();it.c=byId[it.cid];ITEMS[it.key]=it;
  return {it,left:fresh.length-1,reset};
}
/* bộ 10 câu trong thẻ */
function setHTML(c,fresh){
  const pool=c.t!==undefined?c.id:'cid:'+c.id,its=fresh?[]:c.items.slice();
  for(let n=0;its.length<10&&n<30;n++){const it=genQ(pool,'c').it;if(!its.some(x=>x.key===it.key))its.push(it)}
  return its.map((it,i)=>exHTML(it,i+1)).join('');
}
/* câu sai do máy tạo */
const GKEY='gs-gen-rev';
const getGen=()=>{try{return JSON.parse(localStorage.getItem(GKEY))||[]}catch(e){return []}};
const setGen=v=>{try{localStorage.setItem(GKEY,JSON.stringify(v))}catch(e){}};
getGen().forEach(it=>{it.c=byId[it.cid];if(it.c)ITEMS[it.key]=it});
const find=(t,a)=>T.find(x=>x.t===t&&x.a===a);

