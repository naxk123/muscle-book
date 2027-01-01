// Drawing kit for the lesson animations. Every figure is drawn on a 400 x 300 stage in navy, white and the colour of its part of the book.
const FIG={},MAP={},FX={lang:'th',log:null,pair:new Map(),flip:null,key:s=>s.replace(/[\d.,:]+/g,'#')};
// One set per part of the book: k ground, w structure, r accent, s = r on the navy stage if it must be lighter, on = what is written on the accent.
// On a light accent the maps swap ground and structure. Muscle (MC) is red in every part.
const PAL={};for(const[n,r,on,s]of[['start',[91,184,255],'k'],['move',[230,24,36],'w',[244,50,58]],['eat',[245,184,46],'k'],['long',[60,203,127],'k']])PAL[n]={k:[10,20,48],w:[255,255,255],r,on,s:s||r};
let W,K,R,O,MC,wa,ra,ka,dr,gr,dm;
FX.use=(name,map)=>{const p=PAL[name],s=map&&p.on==='k',k=s?p.w:p.k,w=s?p.k:p.w,r=map?p.r:p.s,m=map?[208,24,38]:[244,50,58],f=(q,a)=>`rgba(${q},${a})`,mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`;W=f(w,1);K=f(k,1);R=f(r,1);O=f(p[p.on],1);MC=f(m,1);wa=a=>f(w,a);ra=a=>f(r,a);ka=a=>f(k,a);dr=t=>mix(k,r,t);gr=t=>mix(k,w,t);dm=t=>mix(k,m,t)};
FX.use('move');
let c;                                              // current canvas context
const T=(th,en)=>{FX.pair.set(th,en).set(en,th);return FX.lang==='th'?th:en};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,t)=>a+(b-a)*t,ez=x=>x*x*(3-2*x),sg=(u,a,b)=>ez(cl((u-a)/(b-a))),hs=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)},wv=u=>.5-.5*Math.cos(u*Math.PI*2),PI=Math.PI,TAU=PI*2;
const ln=(p,col=W,lw=2,dash)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=lw;c.lineCap=dash?'butt':'round';c.lineJoin='round';c.setLineDash(dash||[]);c.stroke();c.setLineDash([])};
const ci=(x,y,r,fill,st,lw=2)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}};
const el=(x,y,rx,ry,fill,st,lw=2,rot=0)=>{c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}};
const bx=(x,y,w,h,fill,st,lw=2,r=0)=>{if(h<0){y+=h;h=-h}if(w<0){x+=w;w=-w}c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}};
const po=(p,fill,st,lw=2)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.lineJoin='round';c.stroke()}};
const pa=(d,fill,st,lw=2)=>{const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(st){c.strokeStyle=st;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke(p)}};
const ac=(x,y,r,a,b,col,lw)=>{c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='butt';c.stroke()};
const pie=(x,y,r,a,b,fill)=>{c.beginPath();c.moveTo(x,y);c.arc(x,y,r,a,b);c.closePath();c.fillStyle=fill;c.fill()};
const aw=(x1,y1,x2,y2,col=W,lw=2,h=7)=>{const a=Math.atan2(y2-y1,x2-x1);ln([[x1,y1],[x2-h*.7*Math.cos(a),y2-h*.7*Math.sin(a)]],col,lw);po([[x2,y2],[x2-h*1.4*Math.cos(a-.45),y2-h*1.4*Math.sin(a-.45)],[x2-h*1.4*Math.cos(a+.45),y2-h*1.4*Math.sin(a+.45)]],col)};
// Text shrinks to stay on the stage. o: s size, c colour, a align, w weight, m max width, f display face
const tx=(s,x,y,o={})=>{s=String(s);const own=s;if(FX.flip?.has(FX.key(s)))s=FX.pair.get(s)||s;const a=o.a||'center',size=(o.s||14)*((o.s||14)<17?FX.big||1:1),m=o.m||(a==='center'?2*Math.min(x,400-x)-10:a==='left'?396-x:x-4);const face=o.f?'Fahkwang,"IBM Plex Sans Thai Looped",sans-serif':'"IBM Plex Sans Thai Looped","Noto Sans Thai",sans-serif';const L=s.split('\n'),set=z=>c.font=`${o.w||(o.f?700:600)} ${z}px ${face}`;set(size);const wd=Math.max(...L.map(l=>c.measureText(l).width));let z=size;if(wd>m){z=Math.max(9,size*m/wd);set(z)}c.textAlign=a;c.textBaseline='middle';c.fillStyle=o.c||W;L.forEach((l,i)=>{const yy=y+(i-(L.length-1)/2)*z*1.45;c.fillText(l,x,yy);if(FX.log&&c.globalAlpha>.3){const w=c.measureText(l).width;FX.log.push({own,l,x:a==='center'?x-w/2:a==='left'?x:x-w,y:yy-z*.55,w,h:z*1.1,z})}})};
const big=(s,x,y,z=34,col=W,a='center')=>tx(s,x,y,{s:z,c:col,a,f:1});
const al=(v,f)=>{const g=c.globalAlpha;c.globalAlpha=g*cl(v);f();c.globalAlpha=g};
// tapered limb between two joints
const limb=(x1,y1,r1,x2,y2,r2,fill,st)=>{const a=Math.atan2(y2-y1,x2-x1),d=Math.hypot(x2-x1,y2-y1)||1,b=Math.acos(cl((r1-r2)/d,-1,1));c.beginPath();c.arc(x1,y1,r1,a+b,a-b+TAU);c.arc(x2,y2,r2,a-b,a+b);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=1.5;c.stroke()}};
// A side-view figure. Angles in degrees: 0 hangs down, positive swings to the right. p.foot pins the near foot, else hip at x,y.
const man=(x,y,s,p,hot=[],col=W,far=wa(.42))=>{const d=a=>a*PI/180,v=(a,l)=>[Math.sin(d(a))*l*s,Math.cos(d(a))*l*s],H=n=>hot.includes(n)?n==='torso'?R:MC:col;
 const th=v(p.l1??0,36),sh=v(p.k1??0,36);let hx=x,hy=y;if(p.foot){hx=p.foot[0]-th[0]-sh[0];hy=p.foot[1]-th[1]-sh[1]-4*s}
 const t=p.t??0,sx=hx+Math.sin(d(t))*44*s,sy=hy-Math.cos(d(t))*44*s,n=p.n??t,ex=sx+Math.sin(d(n))*18*s,ey=sy-Math.cos(d(n))*18*s;
 const leg=(l,k,f1,f2,ft)=>{const a=v(l,36),b=v(k,36),kx=hx+a[0],ky=hy+a[1],ax=kx+b[0],ay=ky+b[1];limb(kx,ky,5.6*s,ax,ay,3*s,f2);const m=.3;limb(kx+b[0]*m,ky+b[1]*m,6*s,ax,ay,3*s,f2);limb(hx,hy,9*s,kx,ky,5.8*s,f1);const g=v((ft??90),11);limb(ax,ay+1*s,3.2*s,ax+g[0],ay+g[1]+1.5*s,2*s,f2);return[kx,ky,ax,ay]};
 const arm=(a,f,f1,f2)=>{const q=v(a,26),r=v(f,24),jx=sx+q[0],jy=sy+q[1],wx=jx+r[0],wy=jy+r[1];limb(jx,jy,4*s,wx,wy,2.4*s,f2);limb(sx,sy,5.8*s,jx,jy,4.1*s,f1);ci(wx,wy,3.2*s,f2);return[wx,wy,jx,jy]};
 leg(p.l2??p.l1??0,p.k2??p.k1??0,far,far,p.ft2??p.ft);arm(p.a2??p.a1??0,p.f2??p.f1??0,far,far);
 const L=leg(p.l1??0,p.k1??0,H('thigh'),H('shin'),p.ft);limb(sx,sy+3*s*Math.cos(d(t)),10.5*s,hx,hy,8.6*s,H('torso'));if(hot.includes('glute'))ci(hx-Math.cos(d(t))*3*s,hy-Math.sin(d(t))*3*s,8*s,MC);if(hot.includes('back'))limb(sx-4*s*Math.cos(d(t)),sy-4*s*Math.sin(d(t))+4*s,7*s,(sx+hx)/2-4*s*Math.cos(d(t)),(sy+hy)/2-4*s*Math.sin(d(t)),5*s,MC);if(hot.includes('chest'))limb(sx+4*s*Math.cos(d(t)),sy+4*s*Math.sin(d(t))+5*s,6.5*s,sx+4*s*Math.cos(d(t))-Math.sin(d(t))*12*s,sy+4*s*Math.sin(d(t))+Math.cos(d(t))*14*s,5*s,MC);if(hot.includes('core'))limb((sx+hx)/2,(sy+hy)/2,7.5*s,hx,hy,7*s,R);
 ln([[sx,sy],[ex,ey]],col,6*s);el(ex+1*s,ey-2*s,7.6*s,9*s,col,null,0,d(n)*.6);
 const A=arm(p.a1??0,p.f1??0,H('arm'),H('fore'));return{hand:A,hip:[hx,hy],sh:[sx,sy],head:[ex,ey],knee:L}};
const run=(ph,k=1)=>{const s=Math.sin(ph),q=Math.sin(ph+PI);return{t:6+6*k,l1:38*k*s+6,k1:38*k*s-(28+34*k)*cl(.55-.6*Math.cos(ph-.9)),l2:38*k*q+6,k2:38*k*q-(28+34*k)*cl(.55-.6*Math.cos(ph+PI-.9)),a1:-36*k*s,f1:-36*k*s+30+50*k,a2:-36*k*q,f2:-36*k*q+30+50*k}};
const walk=ph=>{const s=Math.sin(ph),q=-s;return{t:3,l1:24*s,k1:24*s-20*cl(.5-.6*Math.cos(ph-.8)),l2:24*q,k2:24*q-20*cl(.5-.6*Math.cos(ph+PI-.8)),a1:-20*s,f1:-20*s+14,a2:-20*q,f2:-20*q+14}};
const bar=(x,y,len,r=9,n=2,col=W)=>{ln([[x-len/2,y],[x+len/2,y]],col,2.4);for(const k of[-1,1])for(let i=0;i<n;i++)bx(x+k*(len/2-4-i*4)-1.6,y-r+i*2,3.2,(r-i*2)*2,col,null,0,1)};
const plate=(x,y,r,col=K,ed=W)=>{ci(x,y,r,col,ed,2);ci(x,y,r*.72,null,ed===W?wa(.35):ed,1.2);ci(x,y,r*.22,ed)};
const ax=(x,y,w,h,xl,yl,xd)=>{ln([[x,y-h],[x,y],[x+w,y]],wa(.45),1.5);if(xl)tx(xl,x+w,y+(xd||16),{a:'right',s:13,c:wa(.75)});if(yl)tx(yl,x-2,y-h-13,{a:'left',s:13,c:wa(.75)})};
const fn=(f,x0,x1,p=1,col=W,lw=3,n=70)=>{const a=[];for(let i=0;i<=n*p;i++){const x=lp(x0,x1,i/n);a.push([x,f(x)])}if(p>0&&p<1){const x=lp(x0,x1,p);a.push([x,f(x)])}if(a.length>1)ln(a,col,lw);return a};
// still: where in its run a picture is complete. It plays up to there once and stays. Looping drawings with an early complete point run once round first.
const F=(id,d,th,en,draw,o={})=>{const q=o.still??.86;FIG[id]={d,cap:{th,en},draw,end:(o.flow&&q<.5?1+q:q)*d}};
const M=(id,th,en,at,draw)=>MAP[id]={d:8,cap:{th,en},at,draw,end:id==='protein'?8:11.2};
// The finished picture of an animation that shows its parts one after another: all of them side by side.
const Z=(id,draw)=>Object.assign(FIG[id],{fin:draw,end:FIG[id].d});
