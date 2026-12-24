// 遇见地图：每位作者一条专属链接（#m-编号），读者选个城市就点亮一盏灯
{
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
// 存灯接口（Cloudflare Pages + D1）。先走自己的域名，不通再走 Cloudflare 自带地址
const APIS=['https://lights.playandprosper.com/api/lights','https://playandprosper-lights.pages.dev/api/lights'];
let API=APIS[0];
const PREVIEW='https://claude.ai/artifact/YNaVXFdsHX3wkoTF34abGF';
const base=/(^|\.)playandprosper\.com$/.test(location.hostname)?location.origin+location.pathname:PREVIEW;
const xy=c=>{const p=CITY[c];return p&&[(p[0]+30+360)%360,110-Math.log(Math.tan(Math.PI/4+p[1]*Math.PI/360))*180/Math.PI]};
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(_){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}};
const me=ls.get('light-me')||(()=>{const i=(self.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2)).replace(/[^\w-]/g,'');ls.set('light-me',i);return i})();

// 三种存法：预览页用共享库；官网用接口；都没有就只亮在自己手机上，并如实告诉读者
let lights=[], mode='wait', db=null, cur=null, view='world', fresh='';
const mine=()=>ls.get('light-mine')||{};
const setLights=l=>{if(mode!=='local')document.body.classList.add('maplive');lights=l.filter(x=>x&&typeof x.a==='string'&&typeof x.c==='string'&&CITY[x.c]);if(cur!==null&&!$('#page').hidden)paint()};
const local=()=>Object.entries(mine()).map(([a,c])=>({a,c,id:me}));
const ready=(async()=>{
 try{
  const u=self.claude?.use&&await Promise.race([claude.use('db'),new Promise(r=>setTimeout(r,8000,null))]);
  if(u){db=u;mode='db';db.collection('lights').limit(1000).onSnapshot(s=>setLights(s.docs.map(d=>d.data())),()=>{});return}
 }catch(_){}
 for(const u of APIS){const k=new AbortController(),t=setTimeout(()=>k.abort(),8000);try{const r=await fetch(u,{cache:'no-store',signal:k.signal});if(r.ok){const j=await r.json();if(Array.isArray(j)){API=u;mode='api';setLights(j);return}}}catch(_){}finally{clearTimeout(t)}}
 mode='local';setLights(local());
})();
async function save(a,c){
 const row={a,c,id:me};
 if(mode==='db') await db.doc('lights/'+a+'_'+me).set(row);
 else if(mode==='api'){const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(row)});if(!r.ok)throw 0}
 ls.set('light-mine',{...mine(),[a]:c});
 if(mode!=='db') setLights([...lights.filter(x=>!(x.a===a&&x.id===me)),row]);
}
function svg(){
 const list=cur?lights.filter(l=>l.a===cur.id):lights, n={}; list.forEach(l=>n[l.c]=(n[l.c]||0)+1);
 const vb=view==='world'?[0,2,360,166]:[95,41,88,55], u=vb[2]/360, home=cur&&HOME[cur.id], h=home&&xy(home);
 const dot=(c,k,g)=>{const p=xy(c),r=(g?3.4:2.2+Math.min(3,Math.sqrt(k)*.7))*u*(view==='world'?1:1.5);return `<g class="${g?'home':'lit'}${c===fresh?' new':''}" style="transform-origin:${p[0]}px ${p[1]}px"><circle cx="${p[0]}" cy="${p[1]}" r="${r*3}" class="halo"/><circle cx="${p[0]}" cy="${p[1]}" r="${r}"/><title>${esc(c)}</title></g>`};
 const arc=c=>{const p=xy(c);if(!h||c===home)return '';const d=Math.hypot(p[0]-h[0],p[1]-h[1]);return `<path class="arc${c===fresh?' draw':''}" pathLength="1" style="stroke-width:${.8*u}" d="M${h}Q${(h[0]+p[0])/2} ${(h[1]+p[1])/2-d*.28} ${p}"/>`};
 const cs=Object.keys(n), homes=cur?[]:[...new Set(AUTHORS.map(a=>HOME[a.id]))].filter(c=>!n[c]);
 const label=[...new Set([home,fresh].filter(c=>c&&(n[c]||c===home)))].map(c=>{const p=xy(c);return `<text x="${p[0]}" y="${p[1]+(c===home?-7:14)*u}" style="font-size:${10*u}px">${esc(c)}</text>`}).join('');
 return `<svg viewBox="${vb.join(' ')}" preserveAspectRatio="xMidYMid meet" style="aspect-ratio:${vb[2]}/${vb[3]}" role="img" aria-label="亮了 ${cs.length} 座城市"><path class="land" d="${LAND}"/>${cs.map(arc).join('')}${homes.map(c=>dot(c,1,1)).join('')}${home&&!n[home]?dot(home,1,1):''}${cs.map(c=>dot(c,n[c],c===home)).join('')}${label}</svg>`;
}
function paint(){
 const list=cur?lights.filter(l=>l.a===cur.id):lights, cs=new Set(list.map(l=>l.c));
 $('#globe').innerHTML=svg();
 $('#sum').innerHTML=list.length?`<b>${list.length}</b>位朋友，亮了<b>${cs.size}</b>座城市`:cur?`${HOME[cur.id]?'第一盏，是'+esc(cur.name)+'自己。第二盏':'第一盏'}，等你来点`:'每一盏灯，都是一位作者';
 const c=cur&&mine()[cur.id]; const w=$('#who'); if(w) w.textContent=c?`${c}这盏，是你点的`:'你在哪座城市？';
 const t=$('#top'); if(t){const by={};lights.forEach(l=>by[l.a]=(by[l.a]||0)+1);t.innerHTML=Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([i,k])=>{const a=[...AUTHORS,...MORE].find(x=>x.id===i);return a?`<a href="#m-${i}"><img src="img/f${i}.webp" alt="">${esc(a.name)}<br>${k} 盏</a>`:''}).join('')}
}
const HOT=['上海','北京','深圳','广州','杭州','达拉斯','多伦多','纽约'];
function find(q){q=q.trim().replace(/市$/,'');if(!q)return HOT;const k=Object.keys(CITY);return [...k.filter(c=>c.startsWith(q)),...k.filter(c=>c.includes(q)&&!c.startsWith(q))].slice(0,8)}
const chips=q=>{const r=find(q);return r.length?r.map(c=>`<button data-city="${c}">${c}</button>`).join(''):'<p class="from">没找到这座城市，换个离你最近的大城市试试</p>'};
self.showMap=a=>{
 cur=a||false; fresh=''; view='world';
 $('#page').innerHTML=`<article class="sheet map"><div class="sky"><h1 class="hand${a&&/[堃琇]/.test(a.name)?' alt':''}">${a?esc(a.name)+'的遇见地图':'边玩边赚遇见地图'}</h1><div id="globe"></div><p id="sum" aria-live="polite"></p><div class="sw"><button data-v="world" aria-pressed="true">看世界</button><button data-v="china" aria-pressed="false">看中国</button></div></div>
 ${a?`<div class="in pick"><h2 id="who">你在哪座城市？</h2><p>你因为${esc(a.name)}，遇见了这本书。点一下你的城市，地图上就多一盏灯。</p>
 <input id="cityq" type="search" placeholder="输入城市名，比如 成都" autocomplete="off" enterkeyhint="search" aria-label="城市名"><div id="chips" class="chips">${chips('')}</div><p id="msg" class="say" hidden></p></div>`:`<div class="in"><div id="top" class="grid dark"></div></div>`}</article>
 <div class="acts">${a?`<a class="go" href="#a-${a.id}">去${esc(a.name)}的主页看看</a><button class="link" data-key>我是${esc(a.name)}，复制我的专属链接</button><p id="keymsg" class="tip" hidden></p><a class="link" href="#map">看看所有人的灯</a>`:'<a class="go" href="#quiz">测一测，今天跟谁最像</a>'}</div>`;
 paint();
 $('#cityq')?.addEventListener('input',e=>$('#chips').innerHTML=chips(e.target.value));
};
let busy=0;
$('#page').addEventListener('click',async e=>{
 const v=e.target.closest('[data-v]'), c=e.target.closest('[data-city]'), k=e.target.closest('[data-key]');
 if(v){view=v.dataset.v;document.querySelectorAll('.sw button').forEach(b=>b.setAttribute('aria-pressed',b===v));paint()}
 if(k){
  const u=base+'#m-'+cur.id, t=`我有一张遇见地图，你在哪座城市？点一下，亮一盏灯：${u}`, m=$('#keymsg'); m.hidden=false;
  try{await navigator.clipboard.writeText(t);m.textContent='复制好了，发给收到书的朋友吧'}catch(_){m.textContent=u}
 }
 if(c&&!busy){
  busy=1; const a=cur, city=c.dataset.city, m=$('#msg'); m.hidden=false; m.textContent='正在点灯……';
  await ready;
  try{
   await save(a.id,city); if(cur!==a){busy=0;return}
   fresh=city; const p=CITY[city]; view=p[0]>73&&p[0]<135&&p[1]>17&&p[1]<54&&HOME[a.id]&&(q=>q[0]>73&&q[0]<135&&q[1]>10)(CITY[HOME[a.id]])?'china':'world';
   document.querySelectorAll('.sw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===view)); paint();
   m.textContent=`${city}亮了。因为${a.name}，我们在这儿遇见。`+(mode==='local'?'（试用版：这盏灯暂时只亮在你这台手机上）':'');
   $('.sky').scrollIntoView({behavior:'smooth'});
  }catch(_){m.textContent='这盏灯没点上，等一下再试一次'}
  busy=0;
 }
});
}
