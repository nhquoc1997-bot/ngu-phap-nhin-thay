
const SCENES=(()=>{
const SK='#f2c6a0',HR='#2b2b2b',BOB='#0f766e',GU='#c2410c',PT='#334155',INK='#1e293b',W='#ffffff';
const L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const T=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`;
const C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const F=c=>R(0,196,360,24,c);
const ARMS={down:['M-13 -76 L-19 -48','M13 -76 L19 -48'],up:['M-13 -76 L-19 -48','M13 -76 L22 -108'],hold:['M-13 -76 L-19 -48','M13 -76 L36 -62'],run:['M-13 -76 L-28 -62','M13 -76 L26 -92'],pocket:['M-13 -76 L-18 -52 L-9 -48','M13 -76 L18 -52 L9 -48']};
function P(x,y,o={}){
  const s=o.s||1,c=o.c||BOB,pose=o.pose||'stand',face=o.face||'smile',u=pose==='sit'?20:0;
  const shoe=(a,b)=>`<ellipse cx="${a}" cy="${b}" rx="7" ry="3.5" fill="${INK}"/>`;
  let g='';
  if(pose==='stand')g+=L('M-6 -46 L-7 -4',PT,10)+L('M6 -46 L7 -4',PT,10)+shoe(-9,-2)+shoe(9,-2);
  if(pose==='sit')g+=L('M-4 -26 L18 -28 L18 -4',PT,10)+L('M6 -26 L26 -28 L26 -4',PT,10)+shoe(21,-2)+shoe(29,-2);
  if(pose==='run')g+=L('M-5 -46 L-16 -26 L-28 -14',PT,10)+L('M5 -46 L16 -24 L14 -4',PT,10)+shoe(18,-2)+shoe(-31,-12);
  g+=`<g transform="translate(0 ${u})">`;
  g+=R(-15,-84,30,42,c,'rx="10"');
  if(o.apron)g+=R(-10,-66,20,24,W,'rx="2"');
  if(o.badge)g+=R(3,-76,8,5,'#facc15','rx="1"');
  (ARMS[o.arm||(pose==='run'?'run':'down')]).forEach(d=>{const m=d.match(/(-?\d+) (-?\d+)$/);g+=L(d,c,8)+C(m[1],m[2],5,SK)});
  g+=R(-5,-88,10,6,SK)+C(0,-100,15,SK)+`<path d="M-15.5 -101 a15.5 15.5 0 0 1 31 0 c-5 -6 -11 -7 -16 -4 c-5 -2 -10 -1 -15 4z" fill="${o.hair||HR}"/>`;
  g+=C(-5,-99,1.9,INK)+C(5,-99,1.9,INK);
  g+=({smile:L('M-5 -92 q5 4 10 0',INK,2),open:`<ellipse cy="-91" rx="3" ry="3.6" fill="${INK}"/>`,sad:L('M-5 -90 q5 -4 10 0',INK,2),flat:L('M-4 -91 h8',INK,2)})[face];
  if(o.sweat)g+=`<path d="M19 -110 q3 5 0 8 q-3 -3 0 -8z" fill="#3b82f6"/><path d="M-20 -102 q3 5 0 8 q-3 -3 0 -8z" fill="#3b82f6"/>`;
  g+='</g>';
  return `<g transform="translate(${x} ${y}) scale(${o.flip?-s:s} ${s})">${g}</g>`;
}
function CK(x,y,r,h,m){
  const a=(h%12+m/60)*Math.PI/6,b=m*Math.PI/30,p=(k,l)=>`${(x+Math.sin(k)*r*l).toFixed(1)} ${(y-Math.cos(k)*r*l).toFixed(1)}`;
  return C(x,y,r,W,`stroke="${INK}" stroke-width="3"`)+[0,3,6,9].map(i=>`<circle cx="${p(i*Math.PI/6,.8).replace(' ','" cy="')}" r="1.8" fill="${INK}"/>`).join('')+L(`M${x} ${y} L${p(a,.5)}`,INK,3.5)+L(`M${x} ${y} L${p(b,.76)}`,INK,2.2)+C(x,y,2.5,INK);
}
function B(x,y,t,tx,ty,o={}){
  const w=Math.round(t.length*7.2+24),f=o.f||W;
  return `<path d="M${x-7} ${y+26} L${tx} ${ty} L${x+7} ${y+26}z" fill="${f}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`+R(x-w/2,y,w,28,f,`rx="14" stroke="${INK}" stroke-width="2"`)+R(x-6,y+24,12,5,f)+T(x,y+19,t,`text-anchor="middle" font-size="13" font-weight="800" fill="${INK}"`);
}
function G(x,y,t,c=INK){const w=Math.round(t.length*6.9+20);return R(x,y,w,22,c,'rx="11"')+T(x+w/2,y+15.5,t,'text-anchor="middle" font-size="12" font-weight="800" fill="#fff"')}
const RING=(x,y)=>[14,21].map(d=>L(`M${x-d} ${y-d*.6} q-${d*.35} ${d*.6} 0 ${d*1.2}`,'#dc2626',2.5)+L(`M${x+d} ${y-d*.6} q${d*.35} ${d*.6} 0 ${d*1.2}`,'#dc2626',2.5)).join('');
const PH=(x,y)=>R(x-8,y-13,16,26,INK,'rx="3"')+R(x-6,y-10,12,17,'#38bdf8')+RING(x,y);
const TB=(a,b,y,c='#7c4a2d')=>R(a,y,b-a,8,c,'rx="3"')+R(a+8,y+8,6,188-y,c)+R(b-14,y+8,6,188-y,c);
const CH=(x,c='#a16207')=>R(x-24,120,7,76,c,'rx="3"')+R(x-24,168,42,6,c,'rx="2"')+R(x+12,174,5,22,c);
const SIGN=(x,t)=>R(x,18,140,28,'#312e81','rx="6"')+T(x+70,37,t,'text-anchor="middle" font-size="13" font-weight="800" fill="#fff" letter-spacing="2"');
const DESK=(a,b,y=150)=>R(a,y,b-a,196-y,'#7c4a2d')+R(a-6,y-6,b-a+12,10,'#a16207','rx="3"');
const S={};

S['present-simple']=()=>R(0,0,360,220,'#cfe8ff')+C(140,26,13,'#fbbf24')
 +R(160,46,200,150,'#fde7d9')+Array.from({length:11},(_,i)=>R(160+i*19,38,19,22,i%2?W:'#dc2626')).join('')
 +T(305,86,"BOB'S KITCHEN",'text-anchor="middle" font-size="12" font-weight="800" fill="#7c2d12"')
 +R(270,96,70,56,'#bfdbfe','stroke="#7c2d12" stroke-width="3"')+R(196,96,56,100,'#7c4a2d')+R(206,120,36,16,W,'rx="3"')
 +T(224,132,'OPEN','text-anchor="middle" font-size="10" font-weight="800" fill="#15803d"')
 +F('#cbd5e1')+P(170,196,{arm:'hold',badge:1})
 +CK(62,58,32,7,0)+G(24,98,'7:00 sáng')
 +['T2','T3','T4','T5','T6'].map((d,i)=>R(12+i*28,134,24,36,W,'rx="5" stroke="#94a3b8"')+T(24+i*28,148,d,'text-anchor="middle" font-size="10" fill="#5b6b7a"')+T(24+i*28,165,'✓','text-anchor="middle" font-size="13" font-weight="800" fill="#15803d"')).join('')
 +G(10,198,'ngày nào cũng vậy','#15803d');

S['present-continuous']=()=>R(0,0,360,220,'#fef3c7')+Array.from({length:6},(_,i)=>L(`M0 ${18+i*20} H360`,'#fde68a',1)).join('')+F('#d6b98c')
 +P(80,196,{apron:1,arm:'hold'})
 +R(0,140,230,56,'#94a3b8')+R(0,132,230,10,'#64748b','rx="2"')+R(108,126,64,6,INK,'rx="2"')
 +`<ellipse cx="140" cy="122" rx="30" ry="7" fill="#475569"/>`+L('M112 124 L116 132',INK,5)
 +[124,142,160].map(x=>L(`M${x} 108 q-6 -8 0 -16 q6 -8 0 -16`,'#94a3b8',3)).join('')
 +R(240,150,120,46,'#cbd5e1')+R(240,142,120,10,'#94a3b8','rx="2"')+PH(296,128)
 +B(278,78,'What are you doing?',296,112)+B(80,14,"I'm cooking!",82,78)
 +G(10,198,'đang nấu ngay lúc này','#15803d');

S['present-perfect']=()=>R(0,0,360,220,'#e0e7ff')+F('#a5b4fc')+SIGN(204,'RECEPTION')
 +P(285,196,{c:'#7c3aed',badge:1,face:'flat'})+DESK(214,360)+`<path d="M244 144 a10 9 0 0 1 20 0z" fill="#facc15"/>`
 +P(140,196,{c:GU,arm:'pocket',face:'sad'})+T(106,104,'?','font-size="28" font-weight="800" fill="#dc2626"')+T(166,124,'?','font-size="22" font-weight="800" fill="#dc2626"')
 +R(10,12,100,74,W,'rx="10" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"')+T(60,30,'lúc nãy','text-anchor="middle" font-size="11" font-weight="800" fill="#5b6b7a"')
 +`<g transform="translate(58 58) rotate(-25)">${R(-16,-10,32,20,'#fbbf24',`rx="3" stroke="${INK}" stroke-width="2"`)}${R(-11,-3,14,3,INK)}</g>`+L('M82 42 l8 -7',INK,2)+L('M86 54 l10 -5',INK,2)
 +B(196,50,"I've lost my key card.",150,82)
 +G(10,198,'bây giờ: không vào phòng được',GU);

S['present-perfect-continuous']=()=>R(0,0,360,220,'#fde7d9')+F('#e9c9b4')
 +CK(304,52,28,8,0)+G(260,90,'7:00 → 8:00')
 +CH(84)+P(84,196,{pose:'sit',c:GU,face:'flat',arm:'hold'})+TB(118,250,146)
 +`<ellipse cx="190" cy="143" rx="26" ry="5" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>`+R(224,122,10,24,'#bae6fd','rx="2"')
 +B(146,30,"I've been waiting for an hour!",96,98)
 +G(10,198,'chờ suốt 1 tiếng, vẫn đang chờ',GU);

S['past-simple']=()=>R(0,0,360,220,'#e2e8f0')+`<g transform="rotate(-3 180 110)">`
 +R(46,8,268,204,W,'rx="6" stroke="#cbd5e1"')+R(58,20,244,150,'#93c5fd')+R(58,108,244,32,'#3b82f6')+R(58,140,244,30,'#fcd34d')
 +C(262,50,16,'#fbbf24')+[118,128].map(y=>L(`M70 ${y} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0`,W,2)).join('')
 +L('M120 168 L122 98',INK,3)+`<path d="M84 104 Q122 66 160 104z" fill="#ef4444"/>`
 +P(200,166,{s:.55,arm:'up'})+P(236,166,{s:.55,c:GU,hair:'#7c2d12',arm:'up'})
 +T(180,196,'Hôm qua · biển Mỹ Khê','text-anchor="middle" font-size="15" font-weight="800" fill="#334155"')+'</g>';

function half(ox,dark){
  let g=R(ox,0,180,196,'#fde7d9')+R(ox,196,180,24,'#e9c9b4')+L(`M${ox+110} 0 V20`,INK,2)+C(ox+110,32,12,dark?'#64748b':'#fde047');
  if(!dark)g+=[-1,0,1].map(i=>L(`M${ox+110+i*20} ${i?48:52} l${i*6} 9`,'#f59e0b',3)).join('');
  g+=CH(ox+46)+P(ox+46,196,{pose:'sit',arm:'hold',face:dark?'open':'smile'})+TB(ox+78,ox+172,146)
   +`<path d="M${ox+112} 132 h40 a20 12 0 0 1 -40 0z" fill="#fff" stroke="#94a3b8" stroke-width="2"/>`;
  if(!dark)g+=[122,136].map(x=>L(`M${ox+x} 124 q-5 -7 0 -14 q5 -7 0 -14`,'#94a3b8',2.5)).join('');
  if(dark)g+=R(ox,0,180,220,'#0b1220','opacity=".8"');
  return g;
}
S['past-continuous']=()=>half(0,0)+half(180,1)+L('M180 0 V220',W,4)
 +G(8,198,'8 giờ tối qua: đang ăn')+G(190,198,'mất điện! (chen vào)','#dc2626')+B(270,60,'Ơ!',236,98,{f:'#fde047'});

S['past-perfect']=()=>R(0,0,360,220,'#dbeafe')+R(0,146,360,8,'#475569')+R(0,154,360,66,'#94a3b8')
 +R(236,78,150,66,'#dc2626','rx="14"')+[256,294,332].map(x=>R(x,90,26,22,'#bfdbfe','rx="4"')).join('')+R(236,122,150,6,W)+[262,300,338].map(x=>C(x,146,7,INK)).join('')
 +[96,108,120,132].map((y,i)=>L(`M${188+i%2*12} ${y} h36`,'#64748b',3)).join('')
 +R(12,16,128,42,INK,'rx="6"')+T(76,34,'Tàu SE1','text-anchor="middle" font-size="12" fill="#fff" font-weight="800"')+T(76,51,'chạy lúc 9:00','text-anchor="middle" font-size="11" fill="#fde047" font-weight="800"')
 +CK(190,42,22,9,5)+P(110,196,{pose:'run',face:'open',sweat:1})
 +G(6,198,'tàu chạy 9:00 (trước)','#dc2626')+G(190,198,'Bob tới 9:05 (sau)');

S['past-perfect-continuous']=()=>R(0,0,360,220,'#e2e8f0')+R(0,168,360,52,'#86efac')+R(0,182,360,14,'#d6d3d1')
 +R(302,104,10,66,'#7c4a2d')+C(307,96,30,'#22c55e')
 +[214,236,258].map((x,i)=>C(x,36+(i===1?-8:0),20,'#64748b')).join('')+[204,220,236,252,268].map(x=>L(`M${x} 62 l-6 18`,'#3b82f6',2.5)).join('')
 +C(60,66,26,W,`stroke="${INK}" stroke-width="3"`)+R(55,34,10,6,INK)+T(60,72,"60'",'text-anchor="middle" font-size="16" font-weight="800" fill="#1e293b"')
 +P(150,196,{pose:'run',face:'open',sweat:1})
 +G(8,198,'chạy suốt 1 tiếng')+G(170,198,'rồi trời mới mưa','#2563eb');

S['future-simple']=()=>R(0,0,360,220,'#e0e7ff')+F('#a5b4fc')+SIGN(16,'RECEPTION')
 +P(200,196,{badge:1,arm:'up'})+DESK(80,360)+PH(300,130)
 +B(240,24,"I'll answer it!",206,80)
 +G(10,198,'quyết định ngay lúc nói','#ea580c');

S['future-continuous']=()=>R(0,0,360,220,'#e2e8f0')+R(0,196,360,24,'#94a3b8')
 +`<ellipse cx="272" cy="96" rx="54" ry="70" fill="#cbd5e1"/><ellipse cx="272" cy="96" rx="42" ry="58" fill="#1e3a8a"/>`
 +C(288,68,11,'#fef9c3')+[[252,60],[262,92],[296,110],[248,120]].map(p=>C(p[0],p[1],1.6,W)).join('')+`<ellipse cx="262" cy="134" rx="30" ry="8" fill="#475569"/>`
 +R(54,92,28,84,'#1d4ed8','rx="10"')+R(54,166,64,10,'#1d4ed8','rx="4"')
 +P(86,196,{pose:'sit',arm:'hold'})+R(116,150,40,5,'#64748b')+R(124,138,9,12,W,'rx="2"')
 +CK(168,44,22,8,0)+G(126,76,'8:00 tối mai')
 +G(10,198,'lúc đó: đang bay','#ea580c');

S['future-perfect']=()=>R(0,0,360,220,'#f1f5f9')+F('#cbd5e1')
 +CH(70)+P(70,196,{pose:'sit',arm:'hold'})+TB(100,300,146)
 +R(150,86,96,58,INK,'rx="5"')+R(156,92,84,46,W)+[102,110,118,126].map(y=>R(164,y,46,3,'#94a3b8')).join('')
 +C(226,118,10,'#16a34a')+T(226,123,'✓','text-anchor="middle" font-size="13" fill="#fff" font-weight="800"')+R(140,142,116,5,'#475569','rx="2"')
 +CK(318,70,26,5,0)+G(232,104,'5:00 chiều mai')
 +B(150,16,"I'll have finished it by 5!",80,98)
 +G(10,198,'xong trước mốc 5 giờ','#ea580c');

S['future-perfect-continuous']=()=>R(0,0,360,220,'#fef9c3')+F('#d6b98c')
 +R(110,18,238,108,'#1f2937','rx="6" stroke="#7c4a2d" stroke-width="6"')
 +T(229,46,'Thầy Bob dạy tiếng Anh','text-anchor="middle" font-size="13" fill="#fff" font-weight="800"')
 +R(134,66,188,10,'#fb923c','rx="5"')+[134,171.6,209.2,246.8,284.4,322].map(x=>L(`M${x} 62 v18`,W,2)).join('')
 +T(134,96,'6/2022','text-anchor="middle" font-size="11" fill="#cbd5e1"')+T(322,96,'6/2027','text-anchor="middle" font-size="11" fill="#cbd5e1"')
 +T(229,116,'= 5 năm','text-anchor="middle" font-size="15" fill="#fde047" font-weight="800"')
 +P(66,196,{arm:'hold'})
 +[200,252,304].map((x,i)=>`<path d="M${x-24} 220 q0 -26 24 -26 q24 0 24 26z" fill="${['#0ea5e9','#f43f5e','#8b5cf6'][i]}"/>`+C(x,182,15,i===1?'#7c2d12':HR)).join('')
 +G(10,198,'tháng 6 tới: tròn 5 năm','#ea580c');

const CUP=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${R(-9,-11,18,18,W,`rx="3" stroke="${INK}" stroke-width="2"`)}${L('M9 -7 q7 0 7 5 q0 5 -7 5',INK,2)}${L('M-3 -15 q-3 -4 0 -8 M3 -15 q-3 -4 0 -8','#94a3b8',1.5)}</g>`;
S['article-a-an']=()=>R(0,0,360,220,'#fde7d9')+F('#e9c9b4')
 +CH(84)+P(84,196,{pose:'sit',c:GU,arm:'hold'})+TB(118,232,146)+`<ellipse cx="190" cy="143" rx="24" ry="5" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>`
 +P(290,196,{badge:1})+[0,1,2].map(i=>R(262-i*3,120+i*4,24,32,['#7c2d12','#9a3412','#c2410c'][i],`rx="2" stroke="${INK}" stroke-width="1.5"`)).join('')
 +T(268,140,'MENU','text-anchor="middle" font-size="7" font-weight="800" fill="#fff"')
 +B(170,30,'Can I have a menu?',98,98)
 +G(10,198,'cuốn nào cũng được → a','#7c3aed');
S['article-an']=()=>R(0,0,360,220,'#fef9c3')+F('#d6b98c')
 +R(92,12,258,160,'#1f2937','rx="6" stroke="#7c4a2d" stroke-width="6"')+L('M221 30 V150','#475569',2)
 +T(156,46,'an','text-anchor="middle" font-size="26" font-weight="800" fill="#fb923c"')+T(286,46,'a','text-anchor="middle" font-size="26" font-weight="800" fill="#60a5fa"')
 +['an egg','an apple','an hour'].map((x,i)=>T(156,78+i*24,x,'text-anchor="middle" font-size="15" fill="#fff" font-weight="600"')).join('')
 +['a menu','a uniform','a university'].map((x,i)=>T(286,78+i*24,x,'text-anchor="middle" font-size="15" fill="#fff" font-weight="600"')).join('')
 +T(156,158,'âm đầu: nguyên âm','text-anchor="middle" font-size="11" fill="#fde047"')+T(286,158,'âm đầu: phụ âm','text-anchor="middle" font-size="11" fill="#fde047"')
 +P(46,196,{arm:'hold'})
 +G(10,198,'nghe âm đầu, không nhìn mặt chữ','#7c3aed');
S['article-the']=()=>R(0,0,360,220,'#e0e7ff')+F('#c7d2fe')
 +R(224,30,112,92,'#93c5fd',`stroke="#7c4a2d" stroke-width="5"`)+[240,262,284,306,326].map(x=>L(`M${x} 40 l-8 22 M${x+4} 76 l-8 22`,'#2563eb',2)).join('')
 +`<path d="M224 30 l-18 8 v84 l18 -6z" fill="#e2e8f0" stroke="#7c4a2d" stroke-width="3"/>`
 +R(14,112,12,84,'#7c4a2d','rx="3"')+R(20,146,130,36,W,`rx="6" stroke="#cbd5e1" stroke-width="2"`)+R(30,134,40,16,'#e0e7ff','rx="6"')
 +P(120,196,{c:GU,arm:'hold'})+P(206,196,{badge:1,arm:'up'})
 +B(112,14,'Close the window, please.',118,80)
 +G(10,198,'chỉ có 1 cửa sổ, ai cũng biết → the','#7c3aed');
S['article-zero']=()=>R(0,0,360,220,'#fef3c7')+F('#d6b98c')
 +P(90,196,{apron:1,arm:'hold'})+CUP(130,128)+R(0,150,360,46,'#92400e')+R(0,144,360,8,'#78350f')
 +C(258,78,52,W,`stroke="${INK}" stroke-width="2"`)+C(196,128,7,W,`stroke="${INK}" stroke-width="2"`)+C(182,142,4,W,`stroke="${INK}" stroke-width="2"`)
 +CUP(232,62,.9)+CUP(268,58,.9)+CUP(250,94,.9)+CUP(286,92,.9)
 +B(92,14,'I love coffee!',94,78)
 +G(10,198,'cà phê nói chung → không có a/an/the','#7c3aed');
const PC='#0e7490';
const CAT=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="-9" rx="15" ry="9" fill="#f59e0b"/>${C(-13,-20,8,'#f59e0b')}<path d="M-20 -25 l3 -9 l4 6z M-10 -26 l3 -8 l3 7z" fill="#f59e0b"/>${C(-15,-21,1.4,INK)}${L('M14 -10 q10 -6 6 -18','#f59e0b',4).replace('<path','<path class="tail"')}</g>`;
function OBJ(o,x,y,k=1){
  const g={ball:C(0,-11,11,'#ef4444')+L('M-8 -16 q8 6 16 0',W,2),cat:'',phone:R(-8,-26,16,26,INK,'rx="3"')+R(-6,-23,12,18,'#38bdf8'),key:`<circle cx="-8" cy="-8" r="7" fill="none" stroke="#ca8a04" stroke-width="4"/>`+L('M-1 -8 H14 M10 -8 v5 M14 -8 v5','#ca8a04',4)}[o];
  return o==='cat'?CAT(x,y,k):`<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
}
function posSVG(o,p){
  const table=R(95,80,110,8,'#7c4a2d','rx="3"')+R(103,88,6,52,'#7c4a2d')+R(191,88,6,52,'#7c4a2d');
  const box=x=>R(x,85,90,55,'#b45309','rx="3" stroke="#78350f" stroke-width="2"')+L(`M${x} 100 H${x+90}`,'#78350f',1.5);
  let g=R(0,0,300,160,'#f1f5f9')+R(0,140,300,20,'#cbd5e1');
  if(p==='on')g+=table+OBJ(o,150,80);
  if(p==='under')g+=table+OBJ(o,150,140);
  if(p==='next to')g+=box(95)+OBJ(o,225,140);
  if(p==='behind')g+=OBJ(o,155,92,.85)+box(105);
  if(p==='in front of')g+=box(105)+OBJ(o,150,154,1.15);
  if(p==='in')g+=R(105,85,90,55,'#d97706','rx="3"')+OBJ(o,150,114)+R(105,108,90,32,'#b45309','stroke="#78350f" stroke-width="2"');
  if(p==='between')g+=box(30)+box(180)+OBJ(o,150,140);
  return `<svg viewBox="20 52 260 108" role="img" aria-label="Tranh vị trí đồ vật">${g}</svg>`;
}
S['prep-time']=()=>R(0,0,360,220,'#ecfeff')
 +`<path d="M20 14 H340 L300 70 H60z" fill="#0e7490"/><path d="M66 76 H294 L254 132 H106z" fill="#0891b2"/><path d="M112 138 H248 L210 192 H150z" fill="#22d3ee"/>`
 +T(180,42,'in','text-anchor="middle" font-size="24" font-weight="800" fill="#fff"')+T(180,61,'tháng · năm · mùa · buổi','text-anchor="middle" font-size="12" fill="#fff" font-weight="600"')
 +T(180,104,'on','text-anchor="middle" font-size="24" font-weight="800" fill="#fff"')+T(180,123,'thứ · ngày','text-anchor="middle" font-size="12" fill="#fff" font-weight="600"')
 +T(180,163,'at','text-anchor="middle" font-size="22" font-weight="800" fill="#083344"')+T(180,181,'giờ','text-anchor="middle" font-size="12" fill="#083344" font-weight="800"')
 +CK(316,150,26,7,0)+R(14,124,56,52,W,`rx="5" stroke="${INK}" stroke-width="2"`)+R(14,124,56,14,'#dc2626','rx="4"')+T(42,166,'T2','text-anchor="middle" font-size="18" font-weight="800" fill="#1e293b"')
 +G(10,198,'khoảng càng nhỏ, càng cụ thể → at',PC);
S['prep-place']=()=>R(0,0,360,220,'#f1f5f9')+F('#cbd5e1')+L('M120 10 V190 M240 10 V190','#cbd5e1',2)
 +`<path d="M22 110 h76 l-6 80 h-64z" fill="#c2410c"/>`+L('M40 110 q20 -36 40 0','#7c2d12',4)+`<g transform="translate(60 132) rotate(-30)">${OBJ('key',0,0)}</g>`+R(22,140,76,50,'#c2410c')
 +TB(136,224,140)+OBJ('phone',180,140)
 +R(296,40,6,156,'#475569')+R(276,28,46,26,'#2563eb','rx="4"')+T(299,46,'BUS','text-anchor="middle" font-size="11" fill="#fff" font-weight="800"')+P(270,196,{s:.8})
 +G(12,198,'in the bag',PC)+G(132,198,'on the table',PC)+G(244,198,'at the bus stop',PC);
S['prep-position']=()=>R(0,0,360,220,'#fef9c3')+F('#d6b98c')
 +R(148,96,40,8,'#a16207','rx="3"')+R(152,104,6,92,'#a16207')+R(176,104,6,92,'#a16207')
 +TB(110,250,132)+CUP(180,132)+CAT(186,196,.9)
 +R(290,150,34,46,'#b45309','rx="4"')+`<path d="M307 150 q-24 -30 -10 -60 q10 20 10 60 q0 -40 16 -60 q8 30 -16 60z" fill="#22c55e"/>`
 +`<path d="M60 222 h60 l-6 -44 h-48z" fill="#2563eb"/>`+L('M74 178 q16 -20 32 0','#1e3a8a',4)
 +G(196,96,'on',PC)+G(146,70,'behind',PC)+G(214,166,'under',PC)+G(268,112,'next to',PC)+G(8,150,'in front of',PC);
S['prep-movement']=()=>R(0,0,360,220,'#e0f2fe')+F('#94a3b8')
 +R(232,40,128,156,'#fde7d9')+R(262,50,72,20,'#7c2d12','rx="3"')+T(298,65,'HOTEL','text-anchor="middle" font-size="12" fill="#fff" font-weight="800"')+R(278,120,42,76,'#7c4a2d')+R(286,128,26,40,'#bfdbfe')
 +`<path d="M8 186 v-26 q4 -22 30 -24 h44 q22 2 28 24 v26z" fill="#facc15"/>`+R(34,142,26,16,'#bfdbfe','rx="3"')+R(66,142,26,16,'#bfdbfe','rx="3"')+C(32,188,10,INK)+C(96,188,10,INK)
 +P(160,196,{c:GU,s:.85})
 +L('M104 132 q16 -26 34 -6','#0e7490',4)+`<path d="M140 120 l2 12 l-12 -2z" fill="#0e7490"/>`
 +L('M186 170 H252','#0e7490',4)+`<path d="M262 170 l-12 -7 v14z" fill="#0e7490"/>`
 +L('M268 108 q12 -4 24 14','#0e7490',4)+`<path d="M296 130 l-10 -4 l9 -7z" fill="#0e7490"/>`
 +G(6,96,'out of the taxi',PC)+G(170,198,'to the hotel',PC)+G(240,80,'into the lobby',PC);
function ICON(k){
  const bx=(x,y=24,w=28,h=24)=>R(x,y,w,h,'#b45309','rx="2"'),ball=(x,y,r=6)=>C(x,y,r,'#ef4444','class="ball"'),ar=(d,c='#0e7490')=>L(d,c,3).replace('<path','<path class="arr"');
  const head=(x,y,a)=>`<path d="M${x} ${y} l${-7*Math.cos(a)+4*Math.sin(a)} ${-7*Math.sin(a)-4*Math.cos(a)} l${-8*Math.sin(a)} ${8*Math.cos(a)}z" fill="#0e7490"/>`;
  const g={
   in:R(26,22,28,26,'#d97706','rx="2"')+ball(40,30)+R(26,32,28,16,'#b45309'),
   on:bx(26)+ball(40,17),
   at:L('M6 44 H74','#94a3b8',3)+C(40,44,3,INK)+`<path d="M40 40 q-10 -12 0 -22 q10 10 0 22z" fill="#ef4444"/>`+C(40,26,3,W),
   under:R(18,22,44,4,'#7c4a2d')+R(20,26,3,24,'#7c4a2d')+R(57,26,3,24,'#7c4a2d')+ball(40,43),
   'next to':bx(16)+ball(58,42),
   behind:ball(40,22)+bx(24,24,32,24),
   'in front of':bx(24,18,32,22)+ball(40,44,8),
   between:bx(6,26,22,22)+bx(52,26,22,22)+ball(40,42),
   to:ball(10,36)+ar('M20 36 H46')+head(52,36,0)+bx(54,24,22,24),
   into:R(44,26,28,22,'#d97706')+ar('M8 14 Q40 4 54 26')+head(57,32,1.2)+R(44,34,28,14,'#b45309'),
   'out of':R(8,26,28,22,'#d97706')+R(8,34,28,14,'#b45309')+ar('M22 28 Q34 4 60 14')+head(66,18,.5),
   from:bx(6,24,22,24)+ar('M32 36 H62')+head(70,36,0)+ball(74,36,5)};
  return `<svg viewBox="0 0 80 56" aria-hidden="true">${R(0,0,80,56,'#f1f5f9','rx="8"')}${g[k]}</svg>`;
}
S['prep-confuse']=()=>R(0,0,360,220,'#fef3c7')+F('#d6b98c')
 +R(24,116,104,44,'#6d28d9','rx="10"')+R(18,166,118,22,'#7c3aed','rx="6"')+P(66,196,{pose:'sit',c:GU})+R(18,186,10,10,'#4c1d95')+R(126,186,10,10,'#4c1d95')
 +C(170,150,16,'#22c55e')+R(162,160,16,36,'#b45309','rx="3"')
 +SIGN(206,'RECEPTION')+P(292,196,{badge:1})+DESK(214,360)
 +T(76,40,'trong sảnh','text-anchor="middle" font-size="14" font-weight="800" fill="#0e7490"')+L('M76 48 V100','#0e7490',2)
 +T(286,76,'tại quầy','text-anchor="middle" font-size="14" font-weight="800" fill="#0e7490"')
 +G(8,198,'in the lobby',PC)+G(200,198,'at the front desk',PC);
const f=id=>S[id]?S[id]():'';f.pos=posSVG;f.icon=ICON;return f;
})();
