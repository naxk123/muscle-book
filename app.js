{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],main=$('#main'),root=document.documentElement;
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},load=k=>{try{return localStorage.getItem(k)}catch{return null}};
let L=load('book-lang')||'th',moving=load('book-motion')?load('book-motion')==='on':!matchMedia('(prefers-reduced-motion:reduce)').matches;
// Each part of the book has its own colour. The same four names are in PAL (fig.js), [data-c] (style.css) and recolor.py. The cover, glossary and papers use [data-c=book].
const GENRE={evidence:'start',muscle:'move',growth:'move',training:'move',cardio:'move',recovery:'move',energy:'eat',protein:'eat',food:'eat',body:'eat',supplements:'eat',longevity:'long',plan:'start'};
const swapped={W:'สีกรมท่า',V:'Navy',B:'สีขาว',b:'white'},INK={start:{R:'ฟ้า',r:'blue',Q:'Blue',...swapped},move:{R:'แดง',r:'red',Q:'Red',W:'สีขาว',V:'White',B:'สีกรมท่า',b:'navy'},eat:{R:'ทอง',r:'gold',Q:'Gold',...swapped},long:{R:'เขียว',r:'green',Q:'Green',...swapped}};
let hue='start';const say=s=>s.replace(/~([RrQWVBb])/g,(m,k)=>INK[hue][k]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),other=()=>L==='th'?'en':'th',t=k=>UI[k][L];
// [ไทย|English] in Thai text = tap to swap. [term] in English text = highlight only.
const rich=s=>esc(s).replace(/\[([^\]|]+)\|([^\]]+)\]/g,(m,a,b)=>`<span class="t" role="button" tabindex="0" data-a="${a}" data-b="${b}" aria-pressed="false">${a}</span>`).replace(/\[([^\]|]+)\]/g,(m,a)=>{const b=WORDS.term(a);return b?`<span class="t" role="button" tabindex="0" data-a="${a}" data-b="${esc(b)}" aria-pressed="false">${a}</span>`:`<b class="t">${a}</b>`});
// ¶ separates the short paragraphs of a topic: opening, explanation in steps, summary
const para=s=>`<div class="say">${s.split('¶').map(x=>`<p>${rich(x)}</p>`).join('')}</div>`;
const order=[];CH.forEach(c=>c.subs.forEach(s=>s.refs.forEach(r=>{if(!order.includes(r))order.push(r)})));
const missing=order.filter(r=>!REFS[r]);if(missing.length)console.error('missing refs',missing);
const num=r=>order.indexOf(r)+1,PRINT=['evidence','muscle'];         // these two chapters use a still print, the rest a loop

/* pages */
const table=T=>T?`<div class="scroll"><table><thead><tr>${T[L][0].map(x=>`<th>${rich(x)}</th>`).join('')}</tr></thead><tbody>${T[L].slice(1).map(r=>`<tr>${r.map(x=>`<td>${rich(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
const sub=s=>`<section class="sub" id="${s.id}"><div class="wrap"><div class="tx"><h2>${esc(s.t[L])}</h2>${para(s[L])}<p class="lim"><b>${t('lim')}</b> ${rich(s.lim[L])}</p><div class="foot"><button data-alt="${s.id}" aria-expanded="false">${t('alt')}</button>${s.refs.length?`<span>${t('src')}</span>`+s.refs.map(r=>`<a href="#ref-${num(r)}" title="${esc(REFS[r]?.title||'')}">${num(r)}</a>`).join(''):''}</div><div class="alt" hidden></div></div><div class="side"><figure class="stage"><canvas data-fig="${s.id}" role="img" aria-label="${esc(say(FIG[s.id].cap[L]))}"></canvas><figcaption>${esc(say(FIG[s.id].cap[L]))}</figcaption></figure></div>${table(s.table)}</div></section>`;
// put the side labels in the order whose lines cross least and miss the other pins
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const side=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x),away=(a,b,p)=>{const dx=b.x-a.x,dy=b.y-a.y,k=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)));return Math.hypot(a.x+k*dx-p.x,a.y+k*dy-p.y)};
const tidy=(q,x,all)=>{let best,low=1e9;for(const p of perms(q)){const at=p.map((_,k)=>({x,y:(k+.5)*300/p.length}));let z=0;p.forEach((a,i)=>{z+=Math.abs(at[i].y-a.y)/40;all.forEach(o=>{if(o!==a&&away(at[i],a,o)<13)z+=40});p.forEach((b,j)=>{if(j>i&&side(at[i],a,at[j])*side(at[i],a,b)<0&&side(at[j],b,at[i])*side(at[j],b,a)<0)z+=60})});if(z<low){low=z;best=p}}return best};
const map=c=>{const m=MAP[c.id],n=id=>c.subs.findIndex(s=>s.id===id),lab=m.at.map(a=>({x:a[0],y:a[1],id:a[2],i:n(a[2])})),xs=[...lab].sort((a,b)=>a.x-b.x),half=Math.ceil(lab.length/2),li=q=>`<li style="--n:${q.i+1}"><a href="#${q.id}" data-k="${q.id}"><b>${q.i+1}</b>${esc(c.subs[q.i].t[L])}</a></li>`,col=(q,x)=>tidy(q,x,lab).map(li).join('');
 return `<section class="map"><div class="wrap"><h2>${t('map')}</h2><div class="plate"><ul>${col(xs.slice(0,half),-25)}</ul><div class="art"><canvas data-map="${c.id}" aria-hidden="true"></canvas>${lab.map(q=>`<a class="pin" href="#${q.id}" data-k="${q.id}" style="left:${q.x/4}%;top:${q.y/3}%" tabindex="-1" aria-hidden="true">${q.i+1}</a>`).join('')}</div><svg class="ls" aria-hidden="true"></svg><ul>${col(xs.slice(half),425)}</ul></div><p class="cap">${esc(say(m.cap[L]))}</p></div></section>`};
const pic=(c,s='')=>`pic/${c.id}${s}.jpg`;
const chap=c=>{const i=CH.indexOf(c),n=CH[i+1],p=CH[i-1],pr=PRINT.includes(c.id);return `<section class="hero${pr?' pr':''}"><div class="med">${pr?`<img src="${pic(c)}" alt="">`:`<video src="${`vid/${c.id}.mp4`}" poster="${pic(c)}" muted playsinline preload="auto" aria-hidden="true"></video>`}</div><div class="ht"><p class="no">${t('ch')} ${i+1} <span>${t('part_'+hue)}</span></p><h1 class="rise">${esc(c.t[L])}</h1><p class="rise b">${rich(c.intro[L])}</p></div></section>${map(c)}${c.subs.map(sub).join('')}${p?`<a class="prev wrap" href="#${p.id}">${t('prev')}: ${esc(p.t[L])}</a>`:''}${n?`<a class="nx" href="#${n.id}" data-c="${GENRE[n.id]}"><img src="${pic(n)}" alt="" loading="lazy"><div><span>${t('next')}: ${t('ch')} ${i+2}</span><strong>${esc(n.t[L])}</strong></div></a>`:`<a class="nx last" href="#glossary"><div><span>${t('next')}</span><strong>${t('glo')}</strong></div></a>`}`};
const home=()=>`<section class="cover"><img src="pic/cover-muscle.jpg" alt=""><img class="skin" src="pic/cover-skin.jpg" alt=""><div class="dk"></div><div class="ct"><h1>${t('title')}</h1><p>${t('intro')}</p><a class="go" href="#${CH[0].id}">${t('start')}</a></div></section><section class="cont" id="contents"><div class="wrap"><h2>${t('toc')}</h2><p class="how">${t('how')}</p><ul class="key">${[...new Set(Object.values(GENRE))].map(g=>`<li data-c="${g}">${t('part_'+g)}</li>`).join('')}</ul><div class="wall">${CH.map((c,i)=>`<div class="f${i===0?' on':''}" data-c="${GENRE[c.id]}"><img src="${pic(c,'-s')}" alt="" loading="lazy"><h3><button aria-expanded="${i===0}" aria-label="${i+1}. ${esc(c.t[L])}"><b>${i+1}</b><span>${esc(c.t[L])}</span></button></h3><div class="in"><strong>${i+1}. ${esc(c.t[L])}</strong><ul>${c.subs.map(s=>`<li><a href="#${s.id}">${esc(s.t[L])}</a></li>`).join('')}</ul><a class="go" href="#${c.id}">${t('read')}</a></div></div>`).join('')}</div></div></section><section class="two"><a href="#glossary"><span>${t('glo')}</span><b>${GLOSS.length} <small>${t('words')}</small></b></a><a href="#references"><span>${t('refs')}</span><b>${order.length} <small>${t('papers')}</small></b></a></section>`;
const gl=()=>`<section class="paper"><div class="wrap"><h1>${t('glo')}</h1><p class="lead">${t('gloi')}</p><label for="find">${t('find')}</label><input id="find" type="search"><dl>${GLOSS.map(g=>`<dt>${esc(L==='th'?g[1]:g[0])}<span>${esc(L==='th'?g[0]:g[1])}</span></dt><dd>${esc(L==='th'?g[3]:g[2])}</dd>`).join('')}</dl></div></section>`;
const refs=()=>`<section class="paper"><div class="wrap"><h1>${t('refs')}</h1><p class="lead">${t('refi')}</p><ol class="refs">${order.map((k,i)=>{const r=REFS[k]||{};return `<li id="ref-${i+1}"><div>${esc(r.auth)} (${r.year}). <a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a>. <i>${esc(r.src)}</i>.<small>${t(r.read)}</small></div></li>`}).join('')}</ol></div></section>`;

/* canvas stages: only what is on screen is drawn */
let stages=[];
let inked='';const ink=m=>{const k=hue+m;if(k!==inked){FX.use(hue,m);inked=k}};
const paint=(s,sec)=>{const w=s.cv.clientWidth;if(!w)return;const d=Math.min(2,devicePixelRatio||1),W=Math.round(w*d),H=Math.round(w*.75*d);if(s.cv.width!==W||s.cv.height!==H){s.cv.width=W;s.cv.height=H}c=s.x;FX.pair.clear();FX.flip=s.flip;FX.big=w<560?1.12:1;ink(s.m);const f=s.f,z=f.end,q=moving?Math.min(sec,z):z,v=f.fin?moving?Math.min(1,Math.max(0,(sec-z)/.6)):1:0,k=W/400;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.setTransform(k,0,0,k,0,0);if(v<1){c.globalAlpha=1-v;c.save();f.draw(f.fin?Math.min(.9999,q/f.d):(q/f.d)%1,q);c.restore()}if(v){c.globalAlpha=v;c.save();f.fin();c.restore()}c.globalAlpha=1};
// every animation plays once, from when most of it is on the screen, and then stays as it ended. seenOnce keeps that until the page is loaded again
const seenOnce=new Set(),over=f=>f.end+(f.fin?.6:0);
const seen=new IntersectionObserver(es=>es.forEach(e=>{const s=stages.find(s=>s.cv===e.target);if(!s)return;s.on=e.isIntersecting;if(e.intersectionRatio>.55)s.go=true;if(s.on)paint(s,s.s)}),{rootMargin:'60px 0px 0px',threshold:[0,.56]});
const enter=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{rootMargin:'0px 0px -22% 0px'});
let last=0;const tick=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;if(moving)for(const s of stages)if(s.on&&s.go&&s.s<over(s.f)){s.s+=dt;paint(s,s.s);if(s.s>=over(s.f))seenOnce.add(s.f)}if(moving)lens(now/1000,dt);requestAnimationFrame(tick)};
const redraw=()=>stages.forEach(s=>s.on&&paint(s,s.s));

/* cover: a round light that shows the muscle under the marble skin */
let cov=null;
const lens=(now,dt)=>{if(!cov)return;const q=cov,W=q.el.clientWidth,H=q.el.clientHeight,small=W<=900;q.age+=dt;if(q.age<11&&now-q.last>2.6){q.tx=W*(small?.54+.2*Math.sin(now*.42):.71+.13*Math.sin(now*.42));q.ty=H*(small?.27+.12*Math.sin(now*.63+1):.42+.2*Math.sin(now*.63+1))}else if(q.age>=11&&!seenOnce.has('cover')){seenOnce.add('cover');if(q.last<0){q.tx=W*(small?.54:.71);q.ty=H*(small?.27:.42)}}const k=1-Math.exp(-dt*(now-q.last>2.6?1.6:9));q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;const R=small?W*.27:Math.min(W*.13,230),e=Math.min(1,Math.max(0,(q.age-.7)/1.5)),g=1-Math.pow(1-e,4),r=Math.hypot(W,H)*(1-g)+R*g;q.el.style.setProperty('--x',q.x.toFixed(1)+'px');q.el.style.setProperty('--y',q.y.toFixed(1)+'px');q.el.style.setProperty('--rad',r.toFixed(1)+'px')};
const cover=()=>{const el=$('.cover');if(!el){cov=null;return}const W=el.clientWidth,H=el.clientHeight,s=W<=900;cov={el,x:W*(s?.54:.71),y:H*(s?.27:.42),tx:0,ty:0,last:-9,age:0};cov.tx=cov.x;cov.ty=cov.y;if(!moving||seenOnce.has('cover')){cov.age=moving?11:9;lens(0,1)}el.addEventListener('pointermove',e=>{if(!cov)return;const b=el.getBoundingClientRect();cov.tx=e.clientX-b.left;cov.ty=e.clientY-b.top;cov.last=performance.now()/1000;if(!moving){cov.x=cov.tx;cov.y=cov.ty;lens(cov.last,0)}})};

/* leader lines from the labels to the numbered pins */
const lines=()=>{const p=$('.plate');if(!p)return;const sv=$('.ls',p),b=p.getBoundingClientRect();if(!sv.clientWidth)return;sv.innerHTML=$$('li a',p).map(a=>{const r=a.getBoundingClientRect(),d=$(`.pin[data-k="${a.dataset.k}"]`,p).getBoundingClientRect(),left=r.left<d.left,x1=(left?r.right+10:r.left-10)-b.left,y=r.top+r.height/2-b.top,x2=d.left+d.width/2-b.left,y2=d.top+d.height/2-b.top,x0=left?x1+18:x1-18,n=Math.hypot(x2-x0,y2-y)||1,k=1-14/n;return `<path data-k="${a.dataset.k}" d="M${x1} ${y}H${x0}L${x0+(x2-x0)*k} ${y+(y2-y)*k}"/>`}).join('')};

/* scroll: progress bar, hero drift */
let cur=null,wait=0;
const onScroll=()=>{wait=0;const y=scrollY;$('#top').classList.toggle('solid',y>40||!$('.cover,.hero'));const m=$('.hero .med');if(m&&moving&&y<innerHeight)m.style.transform=`translateY(${y*.28}px) scale(${1+y*.00012})`;if(cur)$$('#prog b').forEach((b,i)=>{const r=document.getElementById(cur.subs[i].id)?.getBoundingClientRect();if(r)b.style.setProperty('--p',Math.min(1,Math.max(0,(innerHeight*.5-r.top)/r.height)))});where(y)};
addEventListener('scroll',()=>{wait||=requestAnimationFrame(onScroll)},{passive:true});

/* turning pages: the buttons at the bottom or the arrow keys. A step brings up the first paragraph, picture or table row that is not fully on the screen yet. */
const HEAD=69,TOP=96,GAP=82,BAR=56;let tail=false,goal=null,rest=0;
const blocks=()=>{const y=scrollY,box=e=>{const r=e.getBoundingClientRect();return{top:r.top+y,bottom:r.bottom+y,h:r.height}},out=[];
 for(const s of $$('.map,.sub,.cont,.two,.paper')){const wide=innerWidth>900,whole=e=>e.closest('table').offsetHeight<innerHeight-BAR-GAP-10,q=$$('h1,h2,.lead,.art,.plate li,.cap,.stage,.say p,.lim,.alt>p,table,tr,.how,.key,.wall,.f,.two a,dt,dd,.refs li',s).filter(e=>!e.matches(wide?'.f,.stage':'.wall')&&!(e.matches('table')&&!whole(e)||e.matches('tr')&&whole(e))).map(e=>({...box(e),e})).filter(b=>b.h).sort((a,b)=>a.top-b.top);if(!q.length)continue;
  q.forEach(b=>{b.to=b.top-GAP;if(b.e.matches('.lim'))b.bottom=box(b.e.nextElementSibling).bottom});q[0].first=true;q[0].to=s.matches('.sub,.cont')?q[0].top-TOP:s.matches('.paper')?0:box(s).top-HEAD;out.push(...q)}return out};
const after=(y,all)=>{const page=innerHeight-BAR,max=document.documentElement.scrollHeight-innerHeight,ok=n=>Math.min(n,max)>y+2?Math.min(n,max):null;for(const b of all){if(b.first&&b.to>y+24)return ok(b.to);if(b.bottom>y+page-6)return ok(b.to>y+24?b.to:y+page-GAP-40)}return null};
const stops=()=>{const all=blocks(),s=[0];for(let n;s.length<400&&(n=after(s[s.length-1],all))!==null;)s.push(n);return s};
// beside a long topic the picture stays whole on the last page too
const fit=(S=$$('.sub'))=>{S.forEach(s=>$('.tx',s).style.paddingBottom='');if(innerWidth<=900)return;const all=blocks();S.map(s=>{const x=$('.tx',s),q=all.filter(b=>x.contains(b.e));let y=q[0].to;for(let n,i=0;i<9&&(n=after(y,q))!==null;i++)y=n;return[x,y+TOP+$('.stage',s).offsetHeight-x.getBoundingClientRect().bottom-scrollY]}).forEach(([x,d])=>{if(d>0)x.style.paddingBottom=d+'px'})};
const VIEWS=['home',...CH,'glossary','references'],turn=d=>{const y=goal??scrollY,n=d>0?after(y,blocks()):stops().filter(s=>s<y-24).pop()??null;
 if(n===null){const v=VIEWS[VIEWS.indexOf(view)+d];if(v){tail=d<0;goal=null;location.hash=v==='home'?'contents':v.id||v}else scrollTo({top:d>0?1e7:0,behavior:moving?'smooth':'instant'});return}
 goal=n;clearTimeout(rest);rest=setTimeout(()=>goal=null,1000);scrollTo({top:n,behavior:moving?'smooth':'instant'})};
let hand=false;for(const k of['wheel','touchstart','pointerdown','keydown'])addEventListener(k,e=>{hand=true;if(!e.key)goal=null},{passive:true});
addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest?.('input'))return;e.preventDefault();if(!e.repeat)turn(d)});
$('#back').onclick=()=>turn(-1);$('#fwd').onclick=()=>turn(1);
let here='';const where=y=>{const i=cur?cur.subs.findLastIndex(s=>document.getElementById(s.id)?.getBoundingClientRect().top<innerHeight*.5):-1,x=!cur?'':i<0?cur.t[L]:`${i+1}/${cur.subs.length} ${cur.subs[i].t[L]}`;if(here!==x)$('#at').textContent=here=x;$('#back').disabled=view==='home'&&y<24;$('#fwd').disabled=view==='references'&&y+innerHeight>document.documentElement.scrollHeight-4};

const viewOf=h=>h==='glossary'||h==='references'?h:h.startsWith('ref-')?'references':CH.find(c=>c.id===h||c.subs.some(s=>s.id===h))||'home';
let view=null;
const mount=()=>{seen.disconnect();enter.disconnect();FX.lang=L;const v=view;cur=typeof v==='object'?v:null;if(cur)hue=GENRE[cur.id];root.dataset.c=cur?hue:'book';main.innerHTML=v==='glossary'?gl():v==='references'?refs():cur?chap(cur):home();
 stages=$$('canvas[data-fig],canvas[data-map]').map(cv=>({cv,x:cv.getContext('2d'),f:cv.dataset.fig?FIG[cv.dataset.fig]:MAP[cv.dataset.map],s:0,on:false,go:false,flip:new Set(),m:!!cv.dataset.map}));stages.forEach(s=>{if(seenOnce.has(s.f))s.s=over(s.f);seen.observe(s.cv)});$$('.sub').forEach(s=>enter.observe(s));
 const pr=$('#prog');pr.hidden=!cur;pr.innerHTML=cur?cur.subs.map(s=>`<a href="#${s.id}" aria-label="${esc(s.t[L])}" title="${esc(s.t[L])}"><b></b></a>`).join(''):'';pr.setAttribute('aria-label',t('map'));cover();wallSize();lines();fit();film();document.title=cur?cur.t[L]:t('title')};
const land=h=>{const e=h&&document.getElementById(h);if(tail){tail=false;scrollTo({top:stops().pop(),behavior:'instant'})}else if(e&&h!==cur?.id)e.scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'});onScroll()};
const film=()=>{const v=$('.hero video');if(!v)return;const k=v.getAttribute('src');v.onended=()=>seenOnce.add(k);if(seenOnce.has(k)){v.removeAttribute('src');v.load()}else moving?v.play().catch(()=>{}):v.pause()};
let busy=0;
const route=async()=>{const h=location.hash.slice(1),v=viewOf(h),w=$('#wipe');if(v===view){const e=h&&document.getElementById(h);if(e)e.scrollIntoView({behavior:moving?'smooth':'instant'});else scrollTo({top:0,behavior:moving?'smooth':'instant'});return}
 const first=!view,id=++busy;w.dataset.c=GENRE[v.id]||'book';if(!first&&moving&&w.animate){await w.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:340,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).finished.catch(()=>{});if(id!==busy)return}
 view=v;mount();land(h);if(!first&&moving&&w.animate)w.animate([{transform:'none'},{transform:'translateY(-100%)'}],{duration:480,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'})};
addEventListener('hashchange',route);

/* language and motion */
const words=()=>{root.lang=L;$('#lth').setAttribute('aria-pressed',L==='th');$('#len').setAttribute('aria-pressed',L==='en');$('#home').textContent=t('home');$('#disc').textContent=t('disc');root.classList.toggle('still',!moving);$('#mo').setAttribute('aria-pressed',!moving);$('#mo span').textContent=t(moving?'pause':'play');$('#back span').textContent=t('back');$('#fwd span').textContent=t('fwd');};
const keep=change=>{const v=$$('.sub').find(s=>s.getBoundingClientRect().bottom>120),top=v?.getBoundingClientRect().top,y=scrollY,deep=v&&top<innerHeight;change();words();mount();if(cov)cov.age=Math.max(cov.age,9);$$('.rise').forEach(e=>e.classList.remove('rise'));if(deep){scrollTo({top:document.getElementById(v.id).getBoundingClientRect().top+scrollY-top,behavior:'instant'})}else scrollTo({top:y,behavior:'instant'});onScroll()};
const swap=l=>{if(l!==L)keep(()=>{L=l;save('book-lang',l)})};
$('#lth').onclick=()=>swap('th');$('#len').onclick=()=>swap('en');
$('#mo').onclick=()=>{moving=!moving;save('book-motion',moving?'on':'off');words();film();if(!moving)redraw()};

/* contents wall */
const open=f=>{$$('.f').forEach(e=>{const on=e===f;e.classList.toggle('on',on);$('h3 button',e).setAttribute('aria-expanded',on)})};
const wallSize=()=>$$('.f').forEach(f=>f.style.setProperty('--h',$('.in',f).offsetHeight+120+'px'));
main.addEventListener('pointerover',e=>{const f=e.target.closest('.f');if(f&&e.pointerType==='mouse'&&innerWidth>900&&!f.classList.contains('on'))open(f);const k=e.target.closest('.plate [data-k]')?.dataset.k;$$('.plate [data-k]').forEach(x=>x.classList.toggle('hot',!!k&&x.dataset.k===k))});
main.addEventListener('focusin',e=>{const f=e.target.closest('.f');if(f&&innerWidth>900)open(f)});
main.addEventListener('click',e=>{const b=e.target.closest('button,[data-a]');if(!b)return;const f=b.closest('.f');if(f){open(innerWidth<=900&&f.classList.contains('on')?null:f);return}
 if(b.dataset.a){const on=b.classList.toggle('on');b.textContent=on?b.dataset.b:b.dataset.a;b.lang=THAI.test(b.textContent)?'th':'en';b.setAttribute('aria-pressed',on)}
 if(b.dataset.alt){const s=CH.flatMap(c=>c.subs).find(s=>s.id===b.dataset.alt),d=$('.alt',b.closest('.sub')),op=d.hidden,o=other();d.hidden=!op;b.setAttribute('aria-expanded',op);b.textContent=t(op?'hide':'alt');if(op){d.lang=o;d.innerHTML=`${para(s[o])}<p><b>${UI.lim[o]}</b> ${rich(s.lim[o])}</p>`}fit([b.closest('.sub')])}});
/* tap any word to see it in the other language, tap again to go back. On a button or a link, press and hold. */
const THAI=/[\u0E00-\u0E7F]/,cuts=new Map();
const pieces=s=>{if(!cuts.has(s)){const out=[];for(const m of s.matchAll(/[\u0E00-\u0E7F]+|[A-Za-z0-9][A-Za-z0-9'’]*(?:-[A-Za-z0-9'’]+)*/g)){let i=m.index;if(THAI.test(m[0]))for(const[t,ok]of WORDS.cut(m[0])){if(ok)out.push([i,i+t.length,WORDS.TH[t]]);i+=t.length}else if(/[A-Za-z]/.test(m[0])){const w=WORDS.eng(m[0]);if(w)out.push([i,i+m[0].length,w]);else for(const p of m[0].split('-')){const q=/[A-Za-z]/.test(p)&&WORDS.eng(p);if(q)out.push([i,i+p.length,q]);i+=p.length+1}}}cuts.set(s,out)}return cuts.get(s)};
const wordAt=(el,x,y)=>{const r=document.createRange(),hit=()=>[...r.getClientRects()].some(q=>x>=q.left&&x<=q.right&&y>=q.top&&y<=q.bottom);for(const n of el.childNodes)if(n.nodeType===3){r.selectNodeContents(n);if(!hit())continue;for(const[a,b,to]of pieces(n.data)){r.setStart(n,a);r.setEnd(n,b);if(hit())return{r,to}}}return null};
const flip=(el,x,y)=>{const o=el.closest('.w');if(o){const p=o.parentNode;o.replaceWith(o.dataset.w);p.normalize();return true}const h=wordAt(el,x,y);if(!h)return false;const e=document.createElement('span');e.className='w';e.dataset.w=h.r.toString();e.textContent=h.to;e.lang=THAI.test(h.to)?'th':'en';h.r.deleteContents();h.r.insertNode(e);return true};
const label=(cv,x,y)=>{const s=stages.find(s=>s.cv===cv);if(!s)return;const b=cv.getBoundingClientRect(),X=(x-b.left)/b.width*400,Y=(y-b.top)/b.height*300;FX.log=[];paint(s,s.s);const q=FX.log.find(l=>X>l.x-6&&X<l.x+l.w+6&&Y>l.y-6&&Y<l.y+l.h+6);FX.log=null;if(!q||!FX.pair.has(q.own))return;const k=FX.key(q.own);if(!s.flip.delete(k))s.flip.add(k);paint(s,s.s)};
document.addEventListener('click',e=>{const el=e.target;if(el.closest('a,button,input,label,[data-a]')||String(getSelection()))return;if(el.matches('canvas'))label(el,e.clientX,e.clientY);else flip(el,e.clientX,e.clientY)});
let press=0,held=false,from=null;const drop=()=>{clearTimeout(press);press=0};
document.addEventListener('pointerdown',e=>{held=false;drop();if(e.button||!e.target.closest('a,button'))return;from=e;press=setTimeout(()=>{press=0;held=flip(e.target,e.clientX,e.clientY)},450)});
document.addEventListener('pointermove',e=>{if(press&&Math.hypot(e.clientX-from.clientX,e.clientY-from.clientY)>10)drop()});for(const k of['pointerup','pointercancel','scroll'])document.addEventListener(k,drop,{passive:true});
document.addEventListener('click',e=>{if(held){held=false;e.preventDefault();e.stopPropagation()}},true);
document.addEventListener('contextmenu',e=>{if((press||held)&&from?.pointerType==='touch')e.preventDefault()});document.addEventListener('dragstart',e=>{if(press||held)e.preventDefault()});
// with a mouse, the word under the pointer gets a dotted line
if(window.Highlight&&CSS.highlights){let wait=0;document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||wait)return;wait=requestAnimationFrame(()=>{wait=0;const h=e.target.closest?.('a,button,canvas,[data-a]')?null:wordAt(e.target,e.clientX,e.clientY);h?CSS.highlights.set('word',new Highlight(h.r)):CSS.highlights.delete('word')})})}
main.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.a){e.preventDefault();e.target.click()}});
main.addEventListener('input',e=>{if(e.target.id!=='find')return;const q=e.target.value.trim().toLowerCase();$$('dt').forEach(d=>{const x=d.nextElementSibling,ok=(d.textContent+x.textContent).toLowerCase().includes(q);d.style.display=x.style.display=ok?'':'none'})});
let rs=0;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{lines();wallSize();fit();redraw();if(cov&&!moving)cover()},80)});
Promise.all([document.fonts.load('600 14px "IBM Plex Sans Thai Looped"','กa'),document.fonts.load('700 20px Fahkwang','กa')]).catch(()=>{}).then(()=>{redraw();lines();wallSize();fit();if(!hand)land(location.hash.slice(1))});
words();route();requestAnimationFrame(tick);
}
