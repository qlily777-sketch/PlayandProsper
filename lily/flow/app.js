{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get:k=>{try{return JSON.parse(localStorage[k]||'null')}catch{return null}},set:(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}}};
// 收礼的人：网址后面加 ?to=名字
const to=(new URLSearchParams(location.search).get('to')||'').replace(/[<>\s]+/g,' ').trim().slice(0,12);
if(to){$('to').textContent=to+'，';document.title=to+'，送你一条河';$('nm').value=to}
// 十八个
const I=[['会动的画','拨一拨河水','top'],['短片','40 秒看完','film'],['漫画','六格，一件真事','story'],['一张图','看你在不在河里','pic'],['自测','三个开关','test'],['小游戏','追着光点，猜时间','game'],['专注钟','25 分钟，有音乐陪着','focus'],['播客','15 分钟，听懂这本书','cast'],['短文','读三分钟','read'],['小册子','十页，能印','read'],['讲给别人听','十页，带讲稿','read'],['英文版','给远方的朋友','read'],['封面','新年特刊','keepit'],['金句卡','六张','keepit'],['壁纸','四张','keepit'],['你的卡','写一句，变成图','mineit'],['七天练习','一天一小步','week'],['请 AI 陪你','一段话，复制就能用','coach']];
{const T=['短片','小游戏','你的卡'],li=([n,s,h])=>`<li><a href="#${h}"><b>${n}</b><span>${s}</span></a></li>`;$('top3').innerHTML=T.map(t=>li(I.find(i=>i[0]==t))).join('');$('idx').innerHTML=I.filter(i=>!T.includes(i[0])).map(li).join('')}

// 会动的画：光点沿着小河走，手一拨就散开
{const c=$('river'),x=c.getContext('2d'),W=1536,H=1024;let w,h,k,ox,oy,P=[],m=null,run=0;
const R=[[1052,800],[970,813],[890,842],[800,843],[680,836],[560,850],[430,852],[330,826],[292,800],[345,775],[425,757],[432,738],[330,726],[215,708],[210,688],[300,672],[380,662],[372,650],[300,648]];
const at=t=>{const n=R.length-1,i=Math.min(n-1,Math.floor(t*n)),u=t*n-i,p=j=>R[Math.max(0,Math.min(n,j))],q=d=>{const a=p(i-1)[d],b=p(i)[d],e=p(i+1)[d],f=p(i+2)[d];return .5*(2*b+(e-a)*u+(2*a-5*b+4*e-f)*u*u+(3*b-a-3*e+f)*u*u*u)};return[q(0),q(1)]};
const size=()=>{const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);w=c.width=r.width*d;h=c.height=r.height*d;k=Math.max(w/W,h/H);ox=(w-W*k)*.7;oy=(h-H*k)*.5};
const mk=()=>({t:Math.random(),v:.0005+Math.random()*.0008,o:(Math.random()+Math.random()-1),r:.8+Math.random()*2.6,p:Math.random()*6.3,dx:0,dy:0});
const step=n=>{x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';for(const p of P){p.t+=p.v;if(p.t>1)Object.assign(p,mk(),{t:0});const[a,b]=at(p.t),wd=p.t<.3?5+p.t*30:p.t<.55?14+(p.t-.3)*50:26*(1-p.t)*1.5+3;let X=ox+(a+Math.sin(n/900+p.p)*5)*k,Y=oy+(b+p.o*wd)*k;if(m){const dx=X+p.dx-m[0],dy=Y+p.dy-m[1],d=Math.hypot(dx,dy),q=90*k;if(d<q){p.dx+=dx/d*(q-d)*.12;p.dy+=dy/d*(q-d)*.12}}p.dx*=.95;p.dy*=.95;const f=Math.min(1,p.t*8,(1-p.t)*6)*(.45+.55*Math.sin(n/420+p.p*3));x.globalAlpha=Math.max(0,f)*.85;x.fillStyle=p.p>3?'#fff3bd':'#ffd76a';x.beginPath();x.arc(X+p.dx,Y+p.dy,p.r*k*1.15,0,7);x.fill()}if(run&&!calm)requestAnimationFrame(step)};
size();P=Array.from({length:innerWidth<700?170:300},mk);addEventListener('resize',()=>{size();if(calm)step(0)});
const mv=e=>{const r=c.getBoundingClientRect(),d=w/r.width;m=[(e.clientX-r.left)*d,(e.clientY-r.top)*d]};c.onpointermove=mv;c.onpointerdown=mv;c.onpointerleave=c.onpointerup=c.onpointercancel=()=>m=null;
if(calm)step(900);else new IntersectionObserver(e=>{const on=e[0].isIntersecting;if(on&&!run){run=1;requestAnimationFrame(step)}else if(!on)run=0}).observe(c)}

// 漫画
const C=['我访谈了一位茶人，录了 36 分钟。以前这种素材我碰都不碰：不会剪。','这回请 AI 来剪。它挑句子、切段、配字幕，我坐在旁边看。','剪着剪着，我偷懒了。它出什么，我都点确认。','回头一看，最好的那一句没了。我没在判断，只在按回车。','把它找回来，接着剪。哪一句是魂，这件事只有我知道。','再抬头，几个小时过去了，片子也成了。AI 接过执行，人回到心流。'];
$('comic').innerHTML=C.map((t,i)=>`<figure><img src="p${i+2}.webp" loading="lazy" width="768" height="1024" alt="第 ${i+1} 格：${t}"><figcaption>${t}</figcaption></figure>`).join('');

// 一张图
const map=$('map'),X=v=>50+v*3.3,Y=v=>300-v*2.8;
const draw=()=>{const a=+$('a').value,b=+$('b').value,d=a-b,t=d>18?'太难的岸上，心里会慌。先把它切小，只做第一步，或者请个帮手。':d<-18?'太容易的岸上，会闷。给自己加点难：快一点，好一点，换个没试过的做法。':a+b<50?'在河里了，水还浅。先做着，本事长了，难度也跟着加。':'就在河中间。别停，投进去。';
map.innerHTML=`<path d="M50 20H380V300H50Z" fill="#dfe8cf"/><path d="M50 300V250C110 215 130 170 190 142S270 60 322 20H380V70C330 105 300 140 250 178S150 262 109 300Z" fill="#174f42"/><path d="M62 290C130 240 150 205 205 168S310 76 372 28" fill="none" stroke="#efc765" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><g font-size="20" font-weight="700" fill="#7d1d0f"><text x="60" y="48">太难，慌</text><text x="268" y="268">太容易，闷</text></g><text transform="translate(150 215) rotate(-41)" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" dy="-11">心流</text><g font-size="15" fill="#14322b"><text x="380" y="326" text-anchor="end">越来越会 →</text><text x="50" y="14">↑ 越来越难</text></g><circle cx="${X(b)}" cy="${Y(a)}" r="14" fill="#efc765" stroke="#b5301b" stroke-width="5"/>`;$('say').textContent=t};
$('a').oninput=$('b').oninput=draw;map.onclick=e=>{const r=map.getBoundingClientRect(),c=v=>Math.max(0,Math.min(100,v));$('b').value=c(((e.clientX-r.left)/r.width*400-50)/3.3);$('a').value=c((300-(e.clientY-r.top)/r.height*340)/2.8);draw()};draw();

// 自测
const Q=[['难度刚刚好','这件事对我，是不是刚好有点难？','难度没调好。太难就切小一步，太容易就加点花样。'],['目标看得见','我说得清，做到什么样算做完吗？','目标还糊着。先写一句话：做完是什么样。'],['马上有回音','做的时候，我马上知道做得对不对吗？','回音太慢。做一小步就看一眼，或者找个人、找个 AI 当场回你。']],A=[];
$('asks').innerHTML=Q.map(([h,q],i)=>`<div class="ask"><div style="display:block"><h3>${h}</h3><span>${q}</span></div><div><button id="y${i}" aria-pressed="false">是</button><button id="n${i}" aria-pressed="false">还不是</button></div></div>`).join('');
Q.forEach((_,i)=>[['y',1],['n',0]].forEach(([k,v])=>$(k+i).onclick=()=>{A[i]=v;$('y'+i).setAttribute('aria-pressed',!!v);$('n'+i).setAttribute('aria-pressed',!v);if([0,1,2].every(j=>A[j]!=null)){const off=[0,1,2].filter(j=>!A[j]);$('res').textContent=!off.length?'三个都开了。你已经站在水边，跳下去吧。':(off.length==1?'只差一个。':'先调这一个：')+Q[off[0]][2]+(off.length==3?'要是还不行，换件事也没关系。':'')}}));

// 心流长什么样
{const L=['有点难，但做得来','心全在这一件上','知道要做成什么样','马上知道做得对不对','烦心事不见了','心里有数，不慌','忘了自己','时间变了样'],k=$('look');k.innerHTML=L.map(t=>`<button aria-pressed="false">${t}</button>`).join('');
k.onclick=e=>{const b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');const n=k.querySelectorAll('[aria-pressed=true]').length;$('lookr').textContent=!n?'不用八样都有，有几样就算。':n<3?`${n} 样。水已经到脚边了。`:n<6?`${n} 样。那一回，你在河里。`:`${n} 样。那件事，值得你多做几回。`}}

// 小游戏：固定 30 秒，难度跟着人走
{const ar=$('arena'),dot=$('dot'),msg=$('msg');let on=0,n=0,life=1300,tm;
const show=h=>{msg.innerHTML=h;msg.style.display='grid'},home=()=>{show('<p>准备好了吗？</p><button id="go">开始</button>');$('go').onclick=play};
const next=()=>{clearTimeout(tm);if(!on)return;const z=Math.max(48,32+life/20);dot.style.cssText=`display:block;width:${z}px;height:${z}px;left:${Math.random()*(ar.clientWidth-z)}px;top:${56+Math.random()*(ar.clientHeight-z-56)}px`;tm=setTimeout(()=>{life=Math.min(1700,life*1.13);next()},life)};
dot.onpointerdown=()=>{if(!on)return;n++;$('hit').textContent=n;life=Math.max(430,life*.94);next()};
function play(){on=1;n=0;life=1300;$('hit').textContent=0;msg.style.display='none';next();setTimeout(()=>{on=0;clearTimeout(tm);dot.style.display='none';show(`<p>停！点亮了 ${n} 个。<br>你觉得刚才过了多久？</p><div>${[15,20,30,45,60].map(s=>`<button data-s="${s}">${s} 秒</button>`).join('')}</div>`);msg.style.pointerEvents='none';setTimeout(()=>msg.style.pointerEvents='',700);msg.querySelectorAll('button').forEach(b=>b.onclick=()=>{const s=+b.dataset.s;show(`<p>其实是 30 秒。<br>${s<30?'时间被你玩没了。':s>30?'几十秒，也能过得很满。':'分毫不差，你心里有只表。'}</p><p class="s">这一局，三个开关都开着：难度跟着你走，目标就是点亮它，点没点中马上知道。</p><button id="go">再来一局</button>`);$('go').onclick=play})},30000)}
home()}

// 专注钟
{let len=25,end=0,iv,lock,ac;const mb=v=>document.querySelectorAll('#mins button').forEach(b=>{b.disabled=v;b.style.opacity=v?.4:''});const au=$('fa'),fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`,paint=f=>$('arc').style.strokeDashoffset=565.5*(1-f);
const idle=t=>{clearInterval(iv);end=0;mb(false);$('fs').hidden=false;$('fr').hidden=true;$('tm').textContent=fmt(len*60);$('ts').textContent=t||'只做这一件';paint(0);au.pause();au.currentTime=0;lock?.release?.().catch(()=>{});lock=null};
document.querySelectorAll('#mins button').forEach(b=>b.onclick=()=>{if(end)return;len=+b.dataset.m;document.querySelectorAll('#mins button').forEach(o=>o.setAttribute('aria-pressed',o==b));idle()});
$('fs').onclick=()=>{end=Date.now()+len*6e4;$('fs').hidden=true;$('fr').hidden=false;$('ts').textContent=$('job').value.trim()||'只做这一件';mb(true);try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}au.volume=.6;au.play().catch(()=>{});$('clock').scrollIntoView({block:'center',behavior:'smooth'});navigator.wakeLock?.request('screen').then(l=>lock=l).catch(()=>{});
iv=setInterval(()=>{const s=Math.max(0,Math.round((end-Date.now())/1e3));$('tm').textContent=fmt(s);paint(1-s/(len*60));if(!s){idle('到点了，抬头笑一个');bell()}},250)};
$('fr').onclick=()=>idle('歇一会儿也好');
document.addEventListener('pause',e=>{if(end&&e.target!=au&&![...document.querySelectorAll('video,audio')].some(m=>!m.paused))au.play().catch(()=>{})},true);
const bell=()=>{try{const c=ac=ac||new(window.AudioContext||webkitAudioContext)();c.resume();[523,659,784].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;o.connect(g).connect(c.destination);const t=c.currentTime+i*.5;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.25,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+2.4);o.start(t);o.stop(t+2.5)})}catch{}}}

// 弹出来看
const dlg=$('dlg'),box=$('box'),open_=(h,t,p)=>{box.className=p?'pic':'';box.innerHTML=h;$('bt').textContent=t||'';dlg.showModal();box.scrollTop=0;try{history.pushState({box:1},'')}catch{}};
window.addEventListener('popstate',()=>{if(dlg.open)dlg.close()});dlg.addEventListener('close',()=>{try{if(history.state&&history.state.box)history.back()}catch{}});
$('bx').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target==dlg)dlg.close()};
const T={zh:`<h3>抬头一看，天快亮了</h3><p>你有没有过这样的时候：手上做着一件事，再抬头，几个小时没了？</p><p>这个状态有名字，叫心流。心理学家米哈里研究了一辈子快乐，他看到，人回想起来最好的时刻，往往不是躺着，是整个人投进一件事里。</p><p>很多人说，心流就是忘了时间。其实忘了时间是结果，不是开关。开关只有三个。</p><p><b>第一个，难度刚刚好。</b>太难，心里慌；太容易，人就闷。刚好踮踮脚够得着，人就进去了。</p><p><b>第二个，目标看得见。</b>说不清做完是什么样，就会东摸摸西摸摸，一下午过去，手里什么也没有。</p><p><b>第三个，马上有回音。</b>做一步，看见一步。游戏让人停不下来，很大一部分靠的是这个。</p><p>十月里，我访谈了一位茶人，录了 36 分钟，想剪成一条短片。以前这种素材我碰都不碰，不会剪。这回我请 AI 来剪，它挑句子、切段、配字幕，我坐在旁边看。</p><p>剪着剪着，我偷懒了。它出什么，我都点确认。回头一看，最好的那一句没了。茶人说的是：「第一会死在沙滩上，唯一才不会消亡。」</p><p>我吓了一跳：我没在判断，我只在按回车。</p><p>把它找回来，接着剪。哪一句是魂，这件事只有我知道。再抬头，几个小时过去了，片子也成了。</p><p>那天我明白了一件事：杂活可以交出去，判断要留给自己。AI 接过执行，人才回得到心流里。</p><p>新的一年，愿你常常忘了时间。</p><p class="se">千百合</p>`,
en:`<div lang="en"><h3>I looked up, and it was almost dawn</h3><p>Has this happened to you? You start on something, look up, and hours are gone.</p><p>There is a name for it: flow. The psychologist Mihaly Csikszentmihalyi spent his life studying happiness. He found that the moments people look back on as their best are often not the restful ones, but the ones when they give themselves fully to one thing.</p><p>Losing track of time is the result, not the switch. There are only three switches.</p><p><b>Just hard enough.</b> Too hard, and you worry. Too easy, and you drift.</p><p><b>A goal you can see.</b> Can you say, in one line, what “done” looks like?</p><p><b>Feedback right away.</b> Take a step, and see how it went.</p><p>In October I interviewed a tea master and came home with 36 minutes of video. I didn't know how to edit video. This time I asked AI to cut it while I watched.</p><p>Then I got lazy. Whatever it gave me, I clicked OK. When I looked back, the best line was gone. I wasn't judging. I was only pressing Enter.</p><p>I found the line, put it back, and kept going. Which line was the heart of it? Only I could know that. When I looked up again, hours had passed, and the film was done.</p><p>Hand over the chores. Keep the judgment. That is how you get back into flow.</p><p>In the new year, may you often lose track of time.</p><p class="se">Lily</p></div>`};
document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>open_(T[b.dataset.r],''));
// 带走
const K=[['cover','封面'],...[1,2,3,4,5,6].map(i=>['card'+i,'金句卡']),...[1,2,3,4].map(i=>['wall'+i,'手机壁纸'])];
$('keep').innerHTML=K.map(([f,n],i)=>`<button data-k="${i}"><img src="${f}_s.webp?v=2" loading="lazy" alt="${n}"></button>`).join('');
$('keep').onclick=e=>{const b=e.target.closest('button');if(b){const[f,n]=K[+b.dataset.k];open_(`<img src="${f}.jpg?v=2" alt="${n}">`,(matchMedia('(hover:hover) and (pointer:fine)').matches?'右键点图片，存下来':'长按图片，存到手机'),1)}};
// 你的卡
{const c=$('cv'),x=c.getContext('2d'),im=new Image();const F='FlowAll,Flow,"Noto Serif SC","Songti SC","Noto Serif CJK SC",SimSun,serif';
const wrap=(t,w)=>{const L=[];let l='';for(const ch of t){if(x.measureText(l+ch).width>w&&!/[，。、！？；：]/.test(ch)){L.push(l);l=ch}else l+=ch}L.push(l);return L};
const paint=()=>{x.fillStyle='#eef0dc';x.fillRect(0,0,900,1200);if(im.complete&&im.naturalWidth){const k=900/im.naturalWidth,h=im.naturalHeight*k;x.drawImage(im,0,1200-h,900,h);const g=x.createLinearGradient(0,0,0,620);g.addColorStop(0,'rgba(250,246,230,.96)');g.addColorStop(.6,'rgba(250,246,230,.72)');g.addColorStop(1,'rgba(250,246,230,0)');x.fillStyle=g;x.fillRect(0,0,900,620)}
const t=$('q').value.trim()||'揉面，等它醒',n=$('nm').value.trim();x.textBaseline='top';x.fillStyle='#14322b';x.font=`900 34px ${F}`;x.fillText('我一做这件事，就忘了时间',70,76);x.fillStyle='#b5301b';let z=t.length>12?72:92;x.font=`900 ${z}px ${F}`;const L=wrap(t,760);L.slice(0,3).forEach((l,i)=>x.fillText(l,70,144+i*z*1.28));if(n){x.fillStyle='#14322b';x.font=`900 42px ${F}`;x.fillText(n,70,164+Math.min(3,L.length)*z*1.28)}};
im.onload=paint;im.src='p8.webp';let ff;const more=()=>{ff=ff||new FontFace('FlowAll','url(flow-all.woff2)',{weight:'900'}).load().then(f=>{document.fonts.add(f);paint()}).catch(()=>{})};$('q').onfocus=$('nm').onfocus=more;$('q').oninput=$('nm').oninput=paint;document.fonts?.ready.then(paint);paint();
$('mk').onclick=()=>{if(!$('q').value.trim()){$('q').placeholder='先写一句你的';$('q').focus();return}paint();let u;try{u=c.toDataURL('image/jpeg',.92)}catch{return}open_(`<img src="${u}" alt="你的心流卡">`,(matchMedia('(hover:hover) and (pointer:fine)').matches?'右键点图片，存下来':'长按图片，存到手机'),1)}}
// 七天
const D=[['挑一件事','一直想做、又有点难的。'],['写一句话','做完是什么样？写在纸上，贴起来。'],['切一小块','小到今天半小时就能做完。'],['关掉提醒','手机扣过去，只做这一件，半小时。'],['当场要回音','做一步，就请人或请 AI 看一眼。'],['加一点难','比昨天快一点，或者好一点。'],['回头看','哪一刻忘了时间？记下来，下周多做它。']],S=store.get('river27')||{};
$('days').innerHTML=D.map(([h,t],i)=>`<li><label for="d${i}"><input type="checkbox" id="d${i}" ${S[i]?'checked':''}><span><b>第 ${i+1} 天，${h}</b>${t}</span></label></li>`).join('');
D.forEach((_,i)=>$('d'+i).onchange=e=>{S[i]=e.target.checked;store.set('river27',S)});
// 给 AI 的话
$('ai').textContent=`我想在一件事里进入心流，请你陪我。一次只问我一个问题，等我回答了再问下一个。\n\n1. 先问我：手上想做的是哪一件事？\n2. 再问我：它有多难，我有多会，各打几分（1 到 10）？太难就帮我切小，太容易就帮我加一点难，调到踮踮脚刚好够得着。\n3. 帮我用一句话写清楚：做完是什么样。\n4. 给我今天半小时就能做完的第一小步。\n5. 我做完发给你，你马上告诉我：哪里好，下一步只改哪一处。\n\n别替我做完，把判断留给我。现在，问第一个问题。`;
$('cp').onclick=async()=>{const b=$('cp');try{await navigator.clipboard.writeText($('ai').textContent);b.textContent='复制好了'}catch{getSelection().selectAllChildren($('ai'));let ok=false;try{ok=document.execCommand('copy')}catch{}b.textContent=ok?'复制好了':'选好了，点复制'}setTimeout(()=>b.textContent='复制这段话',2600)};
document.addEventListener('play',e=>document.querySelectorAll('video,audio').forEach(m=>m!=e.target&&m.pause()),true);
}

{const $=i=>document.getElementById(i);
// 目录直达：收起来的先打开；封面、金句、壁纸各跳到自己那张
const goTo=id=>{const t=$(id);if(t&&t.closest('#more'))$('more').open=true;return t};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;goTo(a.getAttribute('href').slice(1));const n=a.querySelector('b')?.textContent,i={'封面':0,'金句卡':1,'壁纸':7}[n];if(i!=null){const k=$('keep'),im=[...k.querySelectorAll('img')];im.forEach(x=>x.loading='eager');Promise.all(im.map(x=>x.decode().catch(()=>{}))).then(()=>{const b=k.children[i];if(b)k.scrollTo({left:b.offsetLeft-k.children[0].offsetLeft})})}});
if(location.hash)goTo(location.hash.slice(1))?.scrollIntoView();}

{const g=i=>document.getElementById(i),m=g('au'),D=()=>isFinite(m.duration)&&m.duration||202,f=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');let drag=0;
const show=()=>{const p=m.paused;g('mi').setAttribute('d',p?'M7 4l13 8-13 8z':'M6 4h4v16H6zM14 4h4v16h-4z');g('mb').setAttribute('aria-label',p?'播放音乐':'暂停音乐')};
g('mb').onclick=()=>m.paused?m.play().catch(()=>{}):m.pause();m.onplay=m.onpause=show;m.onended=()=>{m.currentTime=0;show()};
m.ontimeupdate=()=>{if(!drag)g('ms').value=m.currentTime/D()*1000;g('mt').textContent=f(D()-m.currentTime)};
g('ms').oninput=()=>{drag=1};g('ms').onchange=()=>{drag=0;m.currentTime=g('ms').value/1000*D()};
g('cl').onclick=async()=>{const u=location.origin+location.pathname;let ok=1;try{await navigator.clipboard.writeText(u)}catch{const t=document.createElement('textarea');t.value=u;document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{ok=0}t.remove()}g('cl').textContent=ok?'复制好了':u;setTimeout(()=>g('cl').textContent='复制网址',2600)}}
