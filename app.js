/* lưu ôn lại */
const KEY='gs-review';
const getRev=()=>{try{return (JSON.parse(localStorage.getItem(KEY))||[]).map(k=>k.includes(':')?k:k+':0')}catch(e){return []}};
const setRev=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}};

/* trục thời gian */
function wave(x0,x1,y){let d=`M${x0} ${y}`;for(let x=x0;x<=x1;x+=2)d+=` L${x} ${(y-6*Math.sin((x-x0)/5)).toFixed(1)}`;return d}
function tl(c,small){
  const col=C[c.t],R=[95,170,250][c.t],y=62,H=small?84:100;
  let g=`<line x1="12" y1="${y}" x2="326" y2="${y}" class="ax"/><path d="M332 ${y} l-10 -6 v12z" class="axh"/>`;
  g+=`<line x1="170" y1="${y-30}" x2="170" y2="${y+10}" class="nowl"/>`;
  if(!small)g+=`<text x="14" y="${y+30}" class="lb">Quá khứ</text><text x="170" y="${y+30}" class="lb" text-anchor="middle">Bây giờ</text><text x="326" y="${y+30}" class="lb" text-anchor="end">Tương lai</text>`;
  if(c.t!==1)g+=`<line x1="${R}" y1="${y-28}" x2="${R}" y2="${y+8}" stroke="${col}" stroke-width="2" stroke-dasharray="4 3"/>`;
  if(c.a===0){const xs=c.t===1?[45,105,170,235,295]:[R];xs.forEach(x=>g+=`<circle cx="${x}" cy="${y}" r="8" fill="${col}"/>`)}
  if(c.a===1)g+=`<path${small?'':' class="wv"'} d="${wave(R-42,R+42,y)}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
  if(c.a===3)g+=`<rect x="${R-80}" y="${y-9}" width="80" height="18" rx="4" fill="${col}" opacity=".22"/><path d="${wave(R-80,R-12,y)}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;
  if(c.a===2)g+=`<circle cx="${R-80}" cy="${y}" r="6" fill="${col}"/><line${small?'':' class="draw"'} x1="${R-80}" y1="${y}" x2="${R-12}" y2="${y}" stroke="${col}" stroke-width="4"/>`;
  if(c.a>=2)g+=`<g${small?'':' class="ckg"'}><circle cx="${R}" cy="${y}" r="12" fill="${col}"/><text x="${R}" y="${y+5}" class="ck" text-anchor="middle">✓</text></g>`;
  if(!small&&c.m)g+=`<text x="${Math.min(Math.max(R,50),290)}" y="${y-38}" class="m" fill="${col}" text-anchor="middle">${c.m}</text>`;
  return `<svg viewBox="0 ${small?18:0} 340 ${H}" role="img" aria-label="Trục thời gian ${c.vi}">${g}</svg>`;
}
const hl=s=>s.replace(/\{(.+?)\}/g,'<mark>$1</mark>');

/* trang bản đồ */
function mini(c){return `<div class="mini"><i></i><s></s><em style="left:${['20%','50%','80%'][c.t]};color:${C[c.t]};animation-duration:${(1.8+c.t*.4+c.a*.2).toFixed(1)}s">${ASP[c.a][1]}</em></div>`}
function mapView(){
  const miss=new Set(getRev().map(k=>k.split(':')[0]).concat(getGen().map(x=>x.cid)));
  return `<section class="hero">
    <div class="pills"><button type="button" data-jump="tenses" class="on">12 thì</button><button type="button" data-jump="articles">Mạo từ</button><button type="button" data-jump="preps">Giới từ</button></div>
    <h1 class="up">12 thì tiếng Anh, nhìn là hiểu</h1>
    <p class="up">Nhớ 4 hình. Đổi mốc quá khứ, hiện tại, tương lai là ra 12 thì.</p>
    <div class="ctas"><a class="btn dark" href="#present-simple">Bắt đầu học</a><a class="btn ring" href="#practice">Luyện tập</a></div>
    <div class="legend">${ASP.map(a=>`<div><b>${a[1]}</b><span><strong>${a[0]}</strong><br>${a[2]}</span></div>`).join('')}</div>
  </section>
  <div id="tenses" class="cols">${TIME.map((x,i)=>`<div style="color:${C[i]}">${x}</div>`).join('')}</div>
  ${ASP.map((a,ai)=>`<div class="asp">${a[1]} ${a[0]} <span>· ${a[2]}</span></div>
    <div class="grid">${[0,1,2].map(ti=>{const c=find(ti,ai);return `<a class="tile t${ti}${miss.has(c.id)?' miss':''}" style="animation:pop ${(.45+(ai*3+ti)*.07).toFixed(2)}s cubic-bezier(.2,.8,.2,1)" href="#${c.id}">${mini(c)}<span class="lv" style="color:${C[ti]}">${c.lv}</span><b>${c.en}</b><small>${c.vi}</small></a>`}).join('')}</div>`).join('')}
  <div class="grid2 big2"><button type="button" data-jump="articles" class="tbig ta"><span class="bigw">a · the</span><b>Mạo từ</b><small>${ART.length} bài · a, an, the, không dùng</small></button><button type="button" data-jump="preps" class="tbig tp"><span class="bigw">in · on</span><b>Giới từ</b><small>${PREP.length} bài · có cặp hay nhầm</small></button></div>
  <section class="cheat"><h2>Chữ tiếng Việt → tiếng Anh</h2><p>Nghe trong đầu chữ tiếng Việt nào thì bấm vào dòng đó.</p>
  <div class="rows">${T.map(c=>`<a href="#${c.id}"><span class="vw">${c.vn.w}</span><span class="ef" style="color:${C[c.t]}">${c.vn.f}</span><small>${c.vi}</small></a>`).join('')}</div></section>
  <section class="cheat" id="articles"><h2>Mạo từ: a, an, the</h2><p>4 bài ngắn, cũng có tranh, giải thích tiếng Việt và bài tập.</p>
  <div class="grid2">${ART.map((c,i)=>`<a class="tile ta${miss.has(c.id)?' miss':''}" style="animation:up ${(.5+i*.1).toFixed(2)}s cubic-bezier(.2,.8,.2,1)" href="#${c.id}"><span class="bigw">${c.big}</span><b>${c.en}</b><small>${c.vi}</small></a>`).join('')}</div>
  <p><a class="cta" href="#practice-articles">Luyện mạo từ không giới hạn →</a></p></section>
  <section class="cheat" id="preps"><h2>Giới từ: in, on, at, to…</h2><p>Thời gian, nơi chốn, vị trí và chuyển động. Phần vị trí có tranh để nhìn rồi chọn.</p>
  <div class="grid2">${PREP.map((c,i)=>`<a class="tile tp${miss.has(c.id)?' miss':''}" style="animation:up ${(.5+i*.1).toFixed(2)}s cubic-bezier(.2,.8,.2,1)" href="#${c.id}"><span class="bigw">${c.big}</span><b>${c.en}</b><small>${c.vi}</small></a>`).join('')}</div>
  <p><a class="cta" href="#practice-preps">Luyện giới từ không giới hạn →</a></p></section>`;
}

const col=c=>c.t!==undefined?C[c.t]:GR[c.g].color;
function vsView(c){
  const v=c.vs;if(!v)return '';const o=v.o?byId[v.o]:null,isT=c.t!==undefined;
  return `<section class="sec" id="s-vs"><h2>${isT?'Vì sao dùng thì này mà không dùng thì khác?':'Vì sao dùng cái này mà không dùng cái kia?'}</h2>
  <div class="vs"><div class="vsa"><div class="vh" style="color:${col(c)}">✓ ${c.en}</div>${isT?tl(c,true):''}<div class="en">${hl(v.a)}</div><p>${v.am}</p></div>
  <div class="vsb"><div class="vh">Nếu dùng ${o?o.en:v.on}</div>${o&&isT?tl(o,true):''}<div class="en">${hl(v.b)}</div><p>${v.bm}</p>${o?`<a href="#${o.id}">Xem ${isT?'thẻ':'bài'} ${o.en} →</a>`:''}</div></div>
  <p class="key">→ ${v.k}</p></section>`;
}
function vnView(c){
  const v=c.vn;if(!v)return '';
  return `<section class="sec" id="s-vn"><h2>Nói kiểu tiếng Việt</h2>
  <div class="map2"><span class="vw">${v.w}</span><span class="arr">→</span><span class="ef" style="background:${col(c)}">${v.f}</span></div>
  <div class="pair"><div><small>Tiếng Việt</small>${hl(v.vi)}</div><div><small>Tiếng Anh</small>${hl(v.en)}</div></div>
  <p class="note">${v.n}</p>
  <div class="sig"><small>${c.t!==undefined?'Thấy những chữ này là nghĩ tới thì này:':'Dấu hiệu:'}</small>${v.sg.map(x=>`<span>${x}</span>`).join('')}</div></section>`;
}
const norm=s=>s.toLowerCase().replace(/[’‘`]/g,"'").replace(/[.!?,]/g,'').replace(/\s+/g,' ').replace(/ '/g,"'").trim();
const KIND={m:'Chọn đáp án đúng',f:'Điền dạng đúng của động từ',o:'Sắp xếp thành câu'};
function exHTML(it,n){
  let b='';
  if(it.t==='m'){const o0=it.o.map((s,j)=>({s,j})),o=it.fixed?o0:shuffle(o0);b=`${it.img?`<div class="pimg">${it.img}</div>`:''}<p>${it.q}</p><div class="opts${o.length>4?' many':''}">${o.map(x=>`<button type="button" data-j="${x.j}">${x.s}</button>`).join('')}</div>`}
  if(it.t==='f'){const p=it.q.split('___');b=`<form class="fill"><p class="en">${p[0]}<input id="in-${it.key.replace(':','-')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Chỗ trống">${p[1]}</p><button type="submit" class="chk">Kiểm tra</button></form>`}
  if(it.t==='o'){const w=shuffle(it.s.split(' '));b=`<p>${it.vi}</p><div class="line" aria-label="Câu của bạn"></div><div class="pool">${w.map(x=>`<button type="button" class="wt">${x}</button>`).join('')}</div><button type="button" class="chk" data-chk>Kiểm tra</button>`}
  return `<div class="ex1" data-x="${it.key}"><div class="xn">Câu ${n} · ${KIND[it.t]}</div>${b}<div class="why"></div></div>`;
}
function score(){
  const el=document.getElementById('score');if(!el)return;
  const all=[...app.querySelectorAll('.ex1')],d=all.filter(b=>b.dataset.done),g=d.filter(b=>b.classList.contains('good'));
  el.textContent=`Đã làm ${d.length}/${all.length} · Đúng ${g.length}`;
  const dt=document.getElementById('dots');if(dt)dt.innerHTML=all.map(b=>`<i class="${b.classList.contains('good')?'g':b.classList.contains('bad')?'b':''}"></i>`).join('');
}
function updRev(){const n=getRev().length+getGen().length;document.getElementById('revN').textContent=n?`Ôn lại (${n})`:'Ôn lại'}
function done(box,it,ok,ans){
  box.classList.add(ok?'good':'bad');box.dataset.done=1;
  if(it.gen){const g=getGen().filter(x=>x.key!==it.key);if(!ok){const{c,...o}=it;g.push(o)}setGen(g.slice(-300))}
  else{const r=getRev().filter(k=>k!==it.key);if(!ok)r.push(it.key);setRev(r)}
  updRev();
  if(box.closest('#pbox')){ps.done++;if(ok){ps.ok++;ps.streak++}else ps.streak=0;stats()}
  const link=box.closest('.mix')?` <a href="#${it.c.id}">${it.c.t!==undefined?'Đây là thì '+it.c.en:'Xem bài '+it.c.en} →</a>`:'';
  box.querySelector('.why').innerHTML=(ok?'Đúng rồi! ':'Chưa đúng. ')+(ans?`Đáp án: <b>${ans}</b>. `:'')+it.w+link;
  score();
}
let ps={done:0,ok:0,streak:0},ppool='all';
const POOLNAME={all:'Trộn tất cả',tenses:'12 thì (trộn)',articles:'Mạo từ a / an / the',preps:'Giới từ (thời gian, nơi chốn, vị trí, chuyển động)'};
function practiceView(pool){
  ppool=pool;ps={done:0,ok:0,streak:0};
  const chips=[['all','Trộn tất cả'],['tenses','12 thì'],['articles','Mạo từ'],['preps','Giới từ']];
  return `<section class="hero"><h1 class="up">Luyện tập</h1><p>Bấm "Câu tiếp" là có câu mới. Câu đã làm sẽ không lặp lại cho tới khi làm hết cả kho.</p></section>
  <div class="pills">${chips.map(c=>`<a href="#practice-${c[0]}" class="${c[0]===pool?'on':''}">${c[1]}</a>`).join('')}</div>
  <label class="pick">Hoặc một thì <select id="poolSel">${Object.entries(POOLNAME).map(o=>`<option value="${o[0]}"${o[0]===pool?' selected':''}>${o[1]}</option>`).join('')}<optgroup label="Từng thì">${T.map(c=>`<option value="${c.id}"${c.id===pool?' selected':''}>${c.en} · ${c.vi}</option>`).join('')}</optgroup></select></label>
  <div class="stats" id="stats"></div>
  <div class="mix" id="pbox"></div>
  <button type="button" id="next" class="btn nxt">Câu tiếp <span class="nd">→</span></button>
  <p class="left" id="left"></p>`;
}
function stats(){const el=document.getElementById('stats');if(el)el.innerHTML=`<div><small>Đã làm</small><b>${ps.done}</b></div><div class="sg"><small>Đúng</small><b>${ps.ok}</b></div><div class="so"><small>Chuỗi đúng</small><b class="${ps.streak?'hopnow':''}">${ps.streak}</b></div>`}
function nextQ(){
  const box=document.getElementById('pbox');if(!box)return;
  const r=genQ(ppool);
  box.innerHTML=(r.reset?'<p class="note">Bạn đã làm hết các câu của chủ đề này. Bắt đầu vòng mới!</p>':'')+exHTML(r.it,ps.done+1);
  document.getElementById('left').textContent=`Còn ${r.left} câu mới chưa làm`;
  stats();const inp=box.querySelector('input');if(inp&&matchMedia('(hover:hover)').matches)inp.focus();
}
function topbar(label,pct,color){return `<div class="topbar"><a href="#map" class="bk" aria-label="Về trang chủ"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a><span>${label}</span><div class="prog"><i style="width:${pct}%;background:${color}"></i></div></div>`}
const JUMP=`<div class="pills jump"><button type="button" data-goto="s-scene" class="on">Tình huống</button><button type="button" data-goto="s-vn">Hiểu</button><button type="button" data-goto="s-vs">So sánh</button><button type="button" data-goto="bt">Bài tập</button></div>`;
/* trang một thẻ */
function cardView(c){
  const i=T.indexOf(c),prev=T[(i+11)%12],next=T[(i+1)%12];
  return `${topbar(`Thì ${i+1} / 12`,Math.round((i+1)/12*100),C[c.t])}
  <div class="top"><span class="chip" style="background:${C[c.t]}">${c.lv} · ${TIME[c.t]} · ${ASP[c.a][0]} ${ASP[c.a][1]}</span><h1 class="up">${c.en}</h1><p>${c.vi}</p></div>
  ${JUMP}
  <section class="sec" id="s-scene"><h2>Tình huống</h2>
    <div class="scene"><svg viewBox="0 0 360 220" role="img" aria-label="${c.sit}">${SCENES(c.id)}</svg><p>${c.sit}</p></div></section>
  <section class="sec big"><h2>Nhìn hình</h2>${tl(c)}</section>
  ${vnView(c)}
  <section class="sec"><h2>Hiểu ý nghĩa</h2><p class="say">${c.exp}</p>
    <ul class="ex">${c.ex.map(e=>`<li><div class="en">${hl(e[0])}</div><div class="vi">${e[1]}</div></li>`).join('')}</ul>
    ${c.cmp?`<div class="cmp"><strong>So sánh:</strong> <span class="en">${c.cmp[0]}</span><div class="vi" style="color:var(--mute)">${c.cmp[1]}</div></div>`:''}
    ${c.note?`<p class="note">${c.note}</p>`:''}</section>
  ${vsView(c)}
  <section class="sec ft"><div class="rule" style="background:${C[c.t]}"><small>Công thức</small>${c.rule}</div><div class="trap"><small>Bẫy hay sai</small><div class="no">${c.bad}</div><div>${c.why}</div></div></section>
  <section class="sec"><h2>Đổi thời điểm</h2>
    <div class="sw" id="sw">${[0,1,2].map(t=>`<button type="button" data-t="${t}" class="${t===c.t?'on':''}" style="${t===c.t?'background:'+C[t]:''}">${TIME[t]}</button>`).join('')}</div>
    <div class="swout" id="swout"></div></section>
  <section class="sec" id="bt"><div class="bth"><h2>Bài tập</h2><span id="score"></span></div><div class="dots" id="dots"></div><div id="exs">${setHTML(c,false)}</div>
    <button type="button" id="newset" class="gen">Tạo 10 câu mới <span class="sp">↻</span></button></section>
  <nav class="pager"><a href="#${prev.id}"><small>← Trước</small>${prev.en}</a><a href="#${next.id}"><small>Tiếp →</small>${next.en}</a></nav>`;
}
function confuseView(){
  const groups=[...new Set(CF.map(r=>r[0]))];
  return `<section class="sec"><h2>Hình dung bằng tiếng Việt</h2><div class="dict">${DICT.map((d,i)=>`<div style="animation:up ${(.4+i*.06).toFixed(2)}s cubic-bezier(.2,.8,.2,1)">${SCENES.icon(d[0])}<b>${d[0]}</b><span class="vw">${d[1]}</span><small>${d[2]}</small></div>`).join('')}</div></section>
  <section class="sec"><h2>Các cặp hay nhầm</h2><p class="note">✗ sai · △ hiểu được nhưng ít tự nhiên · ≠ cả hai đúng nhưng khác nghĩa</p>
  ${groups.map(g=>`<h3 class="cfh">${g}</h3><div class="cfl">${CF.filter(r=>r[0]===g).map((r,i)=>`<div class="cf" style="animation:up ${(.45+i*.1).toFixed(2)}s cubic-bezier(.2,.8,.2,1)"><div class="cfp"><span class="ok">✓ ${r[1]}</span><span class="${LV[r[3]][1]}">${LV[r[3]][0].split(' ')[0]} ${r[2]}</span></div><p>${r[4]}</p></div>`).join('')}</div>`).join('')}</section>`;
}
function artView(c){
  const g=GR[c.g],Lst=g.list,i=Lst.indexOf(c),prev=Lst[(i+Lst.length-1)%Lst.length],next=Lst[(i+1)%Lst.length];
  return `${topbar(`${g.name} · bài ${i+1} / ${Lst.length}`,Math.round((i+1)/Lst.length*100),g.color)}
  <div class="top"><span class="chip" style="background:${g.color}">${g.name}</span><h1 class="up">${c.en}</h1><p>${c.vi}</p></div>
  ${JUMP}
  <section class="sec" id="s-scene"><h2>Tình huống</h2>
    <div class="scene"><svg viewBox="0 0 360 220" role="img" aria-label="${c.sit}">${SCENES(c.id)}</svg><p>${c.sit}</p></div></section>
  ${vnView(c)}
  ${c.id==='prep-confuse'?confuseView():c.g==='preps'?'<p><a class="cta alt" href="#prep-confuse">Bảng hình dung tiếng Việt &amp; các cặp hay nhầm →</a></p>':''}
  <section class="sec"><h2>Hiểu ý nghĩa</h2><p class="say">${c.exp}</p>
    <ul class="ex">${c.ex.concat(c.ex2||[]).map(e=>`<li><div class="en">${hl(e[0])}</div><div class="vi">${e[1]}</div></li>`).join('')}</ul></section>
  <section class="sec"><h2>Cách chọn nhanh: hỏi 3 câu</h2><ol class="flow">${g.flow.map(f=>`<li><b>${f[0]}</b><div>${f[1].map(a=>`<span>${a}</span>`).join('')}</div></li>`).join('')}</ol></section>
  ${vsView(c)}
  ${c.pairs?'':'<!--'}<section class="sec"><h2>So sánh từng cặp: vì sao dùng chữ này?</h2>${(c.pairs||[]).map(p=>`<div class="pr"><div class="vs"><div class="vsa"><div class="en">${hl(p[0])}</div><p>${p[1]}</p></div><div class="vsb${p[5]?' wrong':''}"><div class="en">${p[5]?'✗ ':''}${hl(p[2])}</div><p>${p[3]}</p></div></div><p class="why2">→ ${p[4]}</p></div>`).join('')}</section>${c.pairs?'':'-->'}
  <section class="sec ft"><div class="rule" style="background:${g.color}"><small>Công thức</small>${c.rule}</div><div class="trap"><small>Bẫy hay sai</small><div class="no">${c.bad}</div><div>${c.why}</div></div></section>
  <section class="sec" id="bt"><div class="bth"><h2>Bài tập</h2><span id="score"></span></div><div class="dots" id="dots"></div><div id="exs">${setHTML(c,false)}</div>
    <button type="button" id="newset" class="gen">Tạo 10 câu mới <span class="sp">↻</span></button></section>
  <nav class="pager"><a href="#${prev.id}"><small>← Trước</small>${prev.en}</a><a href="#${next.id}"><small>Tiếp →</small>${next.en}</a></nav>`;
}
function swOut(c,t){
  const s=find(t,c.a),el=document.getElementById('swout');
  el.innerHTML=`${tl(s,true)}<div class="en">${hl(s.ex[0][0])}</div><div style="color:var(--mute)">${s.ex[0][1]}</div>${s!==c?`<a href="#${s.id}">Mở thẻ ${s.en} →</a>`:''}`;
  document.querySelectorAll('#sw button').forEach(b=>{const on=+b.dataset.t===t;b.classList.toggle('on',on);b.style.background=on?C[t]:''});
}

/* trang ôn lại */
function reviewView(){
  const its=getRev().map(k=>ITEMS[k]).concat(getGen().map(x=>ITEMS[x.key])).filter(Boolean);
  return `<section class="hero"><h1>Ôn lại câu sai</h1><p>Những câu bạn làm sai nằm ở đây. Làm đúng thì câu đó tự biến mất.</p></section>
  ${its.length?`<div class="mix">${its.map((it,i)=>exHTML(it,i+1)).join('')}</div><div class="scorebar"><span id="score"></span></div>`
  :`<div class="empty">Chưa có câu sai nào. <a href="#practice">Luyện tập không giới hạn</a></div>`}`;
}

const app=document.getElementById('app');
let cur=null;
function render(){
  const h=decodeURIComponent(location.hash.slice(1));
  cur=byId[h]||null;const isT=cur&&cur.t!==undefined,pr=h.startsWith('practice');
  let pool=pr?(h.slice(9)||'all'):'';if(pr&&!POOLNAME[pool]&&!(byId[pool]&&byId[pool].t!==undefined))pool='all';
  app.innerHTML=cur?(isT?cardView(cur):artView(cur)):h==='review'?reviewView():pr?practiceView(pool):mapView();
  updRev();score();
  const tab=pr?'practice':h==='review'?'review':'map';document.querySelectorAll('.tabbar a').forEach(a=>a.classList.toggle('on',a.dataset.tab===tab));
  if(isT)swOut(cur,cur.t);
  if(pr)nextQ();
  window.scrollTo(0,0);
}
app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.t!==undefined&&cur)return swOut(cur,+b.dataset.t);
  if(b.id==='again')return render();
  if(b.id==='next')return nextQ();
  if(b.dataset.jump){document.getElementById(b.dataset.jump)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});b.parentNode.querySelectorAll('[data-jump]').forEach(x=>x.classList.toggle('on',x===b));return}
  if(b.dataset.goto){document.getElementById(b.dataset.goto)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));return}
  if(b.id==='newset'&&cur){document.getElementById('exs').innerHTML=setHTML(cur,true);score();document.getElementById('bt').scrollIntoView();return}
  const box=b.closest('.ex1');if(!box||box.dataset.done)return;
  const it=ITEMS[box.dataset.x];
  if(b.dataset.j!==undefined){const ok=+b.dataset.j===it.k;box.querySelectorAll('.opts button').forEach(x=>{if(+x.dataset.j===it.k)x.classList.add('ok')});if(!ok)b.classList.add('no');return done(box,it,ok,'')}
  if(b.classList.contains('wt')){const line=box.querySelector('.line'),pool=box.querySelector('.pool');(b.parentNode===pool?line:pool).appendChild(b);return}
  if(b.dataset.chk!==undefined){const got=[...box.querySelectorAll('.line .wt')].map(x=>x.textContent).join(' ');if(!got)return;const ok=norm(got)===norm(it.s);return done(box,it,ok,ok?'':it.s)}
});
app.addEventListener('submit',e=>{
  e.preventDefault();const box=e.target.closest('.ex1');if(!box||box.dataset.done)return;
  const it=ITEMS[box.dataset.x],inp=box.querySelector('input'),v=norm(inp.value);if(!v)return;
  const ok=it.a.some(a=>norm(a)===v);inp.readOnly=true;done(box,it,ok,ok?'':it.a[0]);
});
app.addEventListener('change',e=>{if(e.target.id==='poolSel')location.hash='practice-'+e.target.value});
addEventListener('hashchange',render);
addEventListener('keydown',e=>{
  const pb=document.getElementById('pbox');
  if(pb&&e.key==='Enter'){const bx=pb.querySelector('.ex1');if(bx&&bx.dataset.done){e.preventDefault();return nextQ()}}
  if(!cur||cur.t===undefined||e.target.closest('input,textarea,select'))return;
  const i=T.indexOf(cur);
  if(e.key==='ArrowRight')location.hash=T[(i+1)%12].id;
  if(e.key==='ArrowLeft')location.hash=T[(i+11)%12].id;
});
const tb=document.getElementById('teachBtn');
tb.addEventListener('click',async()=>{
  const on=document.body.classList.toggle('teach');tb.classList.toggle('on',on);
  try{if(on&&!document.fullscreenElement)await document.documentElement.requestFullscreen();else if(!on&&document.fullscreenElement)await document.exitFullscreen()}catch(e){}
});
render();
