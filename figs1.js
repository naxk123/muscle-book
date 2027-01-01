// Lesson animations for chapters 1 to 6. u runs 0 to 1 over one loop, t is seconds.
{
/* 1 evidence */
const side=[...Array(36).keys()].sort((a,b)=>hs(a+3)-hs(b+3));
F('ev-types',9,'การสุ่มแบ่งคนที่หลากหลายเป็นสองกลุ่มที่คล้ายกัน ก่อนให้การรักษากับกลุ่มเดียว','Chance splits a mixed crowd into two similar groups before only one gets the treatment.',(u)=>{
 const g=sg(u,.72,.8);bx(28,190,150,84,null,wa(.6),1.5,10);bx(222,190,150,84,ra(.22*g),g>.5?R:wa(.6),1.5+g,10);
 side.forEach((id,i)=>{const L=i%2,k=Math.floor(i/2),a=i/36*.52,p=cl((u-a-.04)/.15),x0=200+((id%12)-5.5)*14,y0=34+Math.floor(id/12)*15,x1=(L?246:52)+(k%6)*20.4,y1=208+Math.floor(k/6)*24;let x,y;if(p<.45){const q=ez(p/.45);x=lp(x0,200,q);y=lp(y0,120,q)}else{const q=ez((p-.45)/.55);x=lp(200,x1,q);y=lp(120,y1,q*q*.4+q*.6)}
  const kd=id%3;ci(x,y,5.4,kd===0?W:kd===1?K:wa(.45),kd===1?W:null,1.8)});
 c.save();c.translate(200,120);c.rotate(u*TAU*3);bx(-13,-13,26,26,K,R,2.5,4);c.restore();tx(T('สุ่ม','Chance'),226,120,{a:'left',c:R});
 tx(T('กลุ่มเปรียบเทียบ','Control group'),103,290,{s:13});tx(T('กลุ่มทดลอง','Treatment group'),297,290,{s:13,c:g>.5?R:W})});
F('ev-numbers',8,'จุดหนึ่งจุดคือคนหนึ่งคนจาก 1,000 คน จุด~Rคือคนที่ป่วย','Each dot is one person in 1,000. ~Q dots fall ill.',(u)=>{
 const b=sg(u,.45,.55),p=.5+.5*Math.sin(u*TAU*6);for(let j=0;j<20;j++)for(let i=0;i<50;i++){const k=j*50+i;if(k===327||k===689)continue;ci(18+i*7.43,16+j*10,1.9,wa(sg(u,0,.12)>k/1000?.42:.08))}
 ci(18+27*7.43,16+6*10,5+p*2,R);ci(18+39*7.43,16+13*10,lp(5+p*2,2.2,b),b>.5?wa(.9):R);
 big(b<.5?T('2 ใน 1,000','2 in 1,000'):T('1 ใน 1,000','1 in 1,000'),16,240,28,W,'left');
 al(b,()=>{tx(T('พาดหัวข่าว: ลด 50%','Headline: 50% lower'),386,232,{a:'right',s:15,c:R});tx(T('ความจริง: ช่วยได้ 1 คนใน 1,000','Real life: 1 person in 1,000 helped'),386,256,{a:'right',s:13,m:205})});tx(T('คนที่ป่วย','People who fall ill'),16,270,{a:'left',s:13,c:wa(.75)})});
F('ev-limits',8,'ภาพจำลอง: งานเล็กแต่ละงานให้คำตอบกระโดดไปมา งานใหญ่เกาะใกล้ความจริง','Simulation: small studies jump around, large ones stay near the truth.',(u)=>{
 ln([[200,20],[200,268]],wa(.5),1.5,[4,5]);tx(T('คำตอบจริง','True answer'),200,284,{s:13,c:wa(.8)});
 [[T('งานละ 10 คน','10 people each'),38,52,W],[T('งานละ 400 คน','400 people each'),168,8.2,R]].forEach(([l,y,sd,col],r)=>{tx(l,14,y-16,{a:'left',s:14,c:col});for(let i=0;i<26;i++){const p=cl((u-.04-i*.027)/.05);if(p<=0)continue;const n=Math.sqrt(-2*Math.log(hs(i*3+r*91+2)*.98+.01))*Math.cos(TAU*hs(i*7+r*13+5)),x=200+cl(n,-2.6,2.6)*sd,yy=y+4+(i%9)*10;ci(x,yy,lp(12,4.6,ez(p)),col===R?ra(lp(.2,1,p)):wa(lp(.1,.95,p)))}})});
F('ev-use',8,'ฝึกโปรแกรมเดียวกัน 20 สัปดาห์ 481 คน แต่ละแท่งคือการตอบสนอง รูปทรงวาดให้เห็นภาพ','Same 20-week programme, 481 people. Each bar is a response. The shape is illustrative.',(u)=>{
 const N=44,b=236;for(let i=0;i<N;i++){const q=(i+.6)/(N+.2),v=cl(.4+.17*Math.log(q/(1-q)),.02,1.06),p=sg(u,.02+i*.009,.22+i*.009);bx(24+i*8.1,b,5.6,-v*170*p,v>.9||v<.1?R:wa(.85),null,0,2)}
 const g=sg(u,.6,.72);ln([[24,b-.4*170],[lp(24,378,g),b-.4*170]],W,2,[6,5]);al(g,()=>tx(T('เฉลี่ย +0.4 ลิตร/นาที','Average +0.4 L/min'),26,b-.4*170-16,{a:'left',s:15}));
 al(sg(u,.45,.55),()=>{tx(T('แทบไม่เพิ่ม','Almost nothing'),24,258,{a:'left',s:14,c:R});tx(T('เกิน 1 ลิตร','Over 1 litre'),378,36,{a:'right',s:14,c:R,})});tx(T('คนเดียวกันทุกอย่าง ผลไม่เท่ากัน','Same plan, different results'),200,284,{s:13,c:wa(.75)})});
/* 2 muscle */
const tube=(x0,x1,y,r,fill,st,face)=>{const e=r*.34;c.beginPath();c.moveTo(x0,y-r);c.lineTo(x1,y-r);c.ellipse(x1,y,e,r,0,-PI/2,PI/2);c.lineTo(x0,y+r);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st;c.lineWidth=2;c.stroke();el(x1,y,e,r,face,st,2)};
F('mu-structure',9,'กล้ามเนื้อคือมัดซ้อนในมัด ดึงออกมาทีละชั้นจนถึงซาร์โคเมียร์','A muscle is bundles inside bundles, pulled out layer by layer down to the sarcomere.',(u)=>{
 const y=128,a=sg(u,.05,.22),b=sg(u,.22,.4),d=sg(u,.4,.6),e=sg(u,.64,.72);
 tube(-20,92,y,70,R,W,dr(.4));for(let i=0;i<7;i++){const q=i*TAU/6,rr=i<6?40:0;el(92+Math.cos(q)*rr*.34,y+Math.sin(q)*rr,6.2,18,R,W,1.5)}
 tube(92,lp(94,186,a),y,30,K,W,gr(.133));const f=lp(94,186,a);for(let i=0;i<7;i++){const q=i*TAU/6,rr=i<6?18:0;el(f+Math.cos(q)*rr*.34,y+Math.sin(q)*rr,2.8,7.8,R,W,1)}
 if(a>.98){tube(186,lp(187,272,b),y,15,R,W,dr(.4))}
 if(b>.98){const x=lp(273,392,d);bx(272,y-6,x-272,12,W,null,0,3);for(let i=0;i<9;i++){const q=280+i*13;if(q<x-4)bx(q,y-6,4.5,12,K)}}
 al(e,()=>{ln([[318,y-16],[318,y-24],[332,y-24],[332,y-16]],R,2);tx(T('ซาร์โคเมียร์','Sarcomere'),328,y-42,{c:R,s:15});});
 tx(T('กล้ามเนื้อ','Muscle'),50,222,{s:15});al(a,()=>tx(T('มัดย่อย','Fascicle'),146,184,{s:15}));al(b,()=>tx(T('เส้นใย','Fibre'),232,222,{s:15}));al(d,()=>tx(T('เส้นใยฝอย','Myofibril'),332,184,{s:15}));
 ln([[232,150],[232,208]],wa(.4*b),1);tx(T('ใหญ่ไปเล็ก','Large to small'),200,276,{s:13,c:wa(.7)})});
F('mu-sarcomere',5,'เส้นหนาสี~R (ไมโอซิน) ดึงเส้นบางสีขาว (แอกติน) เข้าหากัน เส้นไม่ได้หดสั้นลงเอง','~Q thick filaments (myosin) pull the white thin ones (actin) together. The filaments themselves do not shorten.',(u,t)=>{
 const k=wv(u),s=lp(330,238,k),l=200-s/2,r=200+s/2;
 for(let i=0;i<5;i++){const y=62+i*36;ln([[l,y],[l+116,y]],W,3.2);ln([[r,y],[r-116,y]],W,3.2);for(let q=0;q<14;q++){ci(l+6+q*8.2,y-2.6,1.7,wa(.6));ci(r-6-q*8.2,y-2.6,1.7,wa(.6))}}
 for(let i=0;i<4;i++){const y=80+i*36;bx(122,y-5,156,10,R,null,0,5);for(let q=0;q<7;q++)for(const m of[-1,1])for(const v of[-1,1]){const x=200+m*(18+q*9),an=Math.sin(t*7+q*1.3+i)*.5*(u<.5?1:.3);ln([[x,y+v*4],[x+m*(5-an*5),y+v*12]],R,2)}}
 for(const x of[l,r])ln([[x,44],[x,224]],W,7);aw(l+8,28,l+34,28,W,2);aw(r-8,28,r-34,28,W,2);tx(T('ระยะหดสั้น','Whole unit shortens'),200,28,{s:14});
 bx(62,250,20,4,W);tx(T('แอกติน','Actin'),90,252,{a:'left',s:14});bx(222,247,20,9,R,null,0,4);tx(T('ไมโอซิน','Myosin'),250,252,{a:'left',s:14,c:R});tx(u<.5?T('หด','Contract'):T('คลาย','Relax'),200,284,{s:15})},{flow:1,still:.35});
F('mu-units',8,'งานเบาใช้หน่วยสั่งการเล็กก่อน พอต้องออกแรงมากขึ้น หน่วยใหญ่จึงเข้ามาช่วย','Light work uses small motor units first. Bigger ones join as you need more force.',(u,t)=>{
 const f=sg(u,.05,.82);[[52,5.5,2,.08],[118,8.5,4,.42],[206,12.5,7,.74]].forEach(([y,r,n,th],q)=>{const on=f>th,x0=52,x1=196;ci(x0,y,r,on?R:K,on?R:wa(.6),2);for(let k=0;k<6;k++){const a=k*TAU/6+.3;ln([[x0+Math.cos(a)*r,y+Math.sin(a)*r],[x0+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8)]],on?R:wa(.6),2)}ln([[x0+r,y],[x1,y]],on?R:wa(.35),2+q*.8);
  for(let i=0;i<n;i++){const yy=y+(i-(n-1)/2)*11.5;ln([[x1,y],[x1+22,yy]],on?R:wa(.35),1.4);bx(x1+22,yy-3.8,150,7.6,on?R:K,on?null:wa(.4),1.2,4);if(on)for(let z=0;z<9;z++)bx(x1+30+z*16+3*Math.sin(t*9+i),yy-3.8,1.6,7.6,ka(.5))}
  if(on)for(let i=0;i<3+q;i++){const p=(t*(.9+f)+i/(3+q))%1;ci(lp(x0+r,x1,p),y,3.4,W)}});
 tx(T('แรงที่ต้องใช้','Force needed'),16,270,{a:'left',s:14});bx(130,263,250,13,null,wa(.5),1.5,6);bx(130,263,250*f,13,R,null,0,6);tx(T('เซลล์ประสาท','Nerve cell'),14,22,{a:'left',s:13,c:wa(.75)});tx(T('เส้นใยกล้ามเนื้อ','Muscle fibres'),370,22,{a:'right',s:13,c:wa(.75)})});
F('mu-types',7,'เส้นใยช้าให้แรงน้อยกว่าแต่ทนนาน เส้นใยเร็วให้แรงมากแล้วล้าเร็ว ภาพวาดเพื่ออธิบาย','Slow fibres give less force but last. Fast fibres hit hard and tire. Drawn to explain.',(u)=>{
 const p=cl(u/.85),tw=(x,b,A,w,fade)=>b-A*Math.pow(Math.abs(Math.sin((x-20)/w)),1.3)*(fade?Math.exp(-Math.max(0,x-130)/75):1);
 [[118,46,13,0,W,T('ชนิดที่ 1: ช้าและทน','Type I: slow, lasting')],[250,96,7,1,R,T('ชนิดที่ 2: เร็วและแรง','Type II: fast, strong')]].forEach(([b,A,w,fd,col,l])=>{ln([[20,b],[382,b]],wa(.3),1);const a=fn(x=>tw(x,b,A,w,fd),20,382,p,col,2.6,260);if(p<1&&a.length){const q=a[a.length-1];ci(q[0],q[1],5,col);ci(q[0],q[1],10,null,col,1.2)}});
 tx(T('ชนิดที่ 1: ช้าและทน','Type I: slow, lasting'),20,54,{a:'left',s:15});tx(T('ชนิดที่ 2: เร็วและแรง แล้วล้า','Type II: fast and strong, then tired'),382,150,{a:'right',s:15,c:R});tx(T('เวลา','Time'),382,276,{a:'right',s:13,c:wa(.7)})});
F('mu-tendon',5,'เอ็นที่ฝึกมาหลายเดือนยืดน้อยกว่าเมื่อแบกน้ำหนักเท่ากัน จึงส่งแรงได้ไวขึ้น','After months of training a tendon stretches less under the same load, so force passes faster.',(u)=>{
 const k=Math.pow(wv(u),.8);bx(40,22,320,8,W,null,0,3);[[120,52,W,T('ก่อนฝึก','Before'),1],[280,20,R,T('ฝึกหนัก 8 ถึง 14 สัปดาห์','Heavy, 8 to 14 weeks'),1.5]].forEach(([x,s,col,l,w])=>{const y1=130+s*k;for(let i=-3;i<=3;i++){const a=[];for(let j=0;j<=30;j++){const q=j/30;a.push([x+i*4.4*(1-.25*k)+Math.sin(q*26+i)*2.6*(1-k)*(.4+.6*Math.sin(q*PI)),lp(30,y1,q)])}ln(a,col,1.6*w)}
  bx(x-22,y1-2,44,9,W,null,0,3);plate(x,y1+42,36);ci(x,y1+42,13,W);tx('20',x,y1+43,{s:15,m:19,c:K,w:700});al(1,()=>tx(l,x,284,{s:14,c:col}));const xx=x+44;ln([[xx,130],[xx+16,130]],wa(.5),1.5);if(k>.1)aw(xx+8,130,xx+8,y1+3,col,2,6)});
 },{flow:1,still:.5});
const FB={quad:'f',ham:'b',glute:'b',calf:'b',chest:'f',lat:'b',delt:'f',bi:'f',tri:'b',core:'f'};
const body=(X,Y,back,on)=>{const q=wa(.2),H=n=>on.includes(n)?R:null,L=(n,...a)=>{limb(...a,H(n)||q,H(n)?R:wa(.55))};c.save();c.translate(X,Y);
 el(0,14,9.5,12,q,wa(.55),1.5);limb(0,26,5,0,36,7,q);po([[-24,40],[24,40],[18,78],[13,104],[-13,104],[-18,78]],q,wa(.55),1.5);
 for(const m of[-1,1]){L('fore',m*38,88,5.6,m*45,122,3.2);ci(m*46,128,4,q);L(back?'tri':'bi',m*31,52,7.6,m*37,82,5.6);el(m*27,45,9.5,9,H('delt')||q,H('delt')?R:wa(.55),1.5);
  if(!back){el(m*11.5,54,12,9,H('chest')||q,H('chest')?R:wa(.55),1.5);L('quad',m*12,118,11.5,m*12,164,7);L('x',m*12,176,6.4,m*11,220,3.6)}
  else{po([[m*2,58],[m*21,50],[m*17,78],[m*3,98]],H('lat')||q,H('lat')?R:wa(.55),1.5);po([[m*2,36],[m*20,42],[m*3,58]],H('lat')||q,H('lat')?R:wa(.55),1.5);el(m*10.5,112,11,11,H('glute')||q,H('glute')?R:wa(.55),1.5);L('ham',m*12.5,130,10,m*12,164,6.6);L('calf',m*12,182,8.2,m*11,206,4.4);L('x',m*11,208,4,m*11,222,3.4)}
  ln([[m*11,225],[m*(back?12:16),230]],wa(.6),5)}
 if(!back)for(let i=0;i<4;i++)for(const m of[-1,1])bx(m<0?-10:1,68+i*9.5,9,8,H('core')||q,H('core')?R:wa(.55),1.2,2);c.restore()};
const MM=[['quad','ต้นขาหน้า','Quadriceps','สควอต เลกเพรส ลันจ์','Squat, leg press, lunge'],['ham','ต้นขาหลัง','Hamstrings','โรมาเนียนเดดลิฟต์','Romanian deadlift'],['glute','ก้น','Glutes','ฮิปทรัสต์ สควอต','Hip thrust, squat'],['calf','น่อง','Calves','เขย่งปลายเท้า','Calf raise'],['chest','อก','Chest','วิดพื้น เบนช์เพรส','Push-up, bench press'],['lat','หลัง','Lats and upper back','โรว์ พูลอัป','Row, pull-up'],['delt','ไหล่','Shoulders','ดันเหนือศีรษะ','Overhead press'],['bi','แขนด้านหน้า','Biceps','เคิร์ล โรว์','Curl, row'],['tri','แขนด้านหลัง','Triceps','พุชดาวน์','Pushdown'],['core','แกนกลาง','Core','แพลงก์','Plank']];
F('mu-map',20,'กล้ามเนื้อสิบกลุ่มหลัก และท่าที่ฝึกแต่ละกลุ่ม','The ten main muscle groups and a move for each.',(u)=>{
 const i=Math.floor(u*10)%10,m=MM[i],p=(u*10)%1;body(112,8,false,FB[m[0]]==='f'||m[0]==='delt'?[m[0]]:[]);body(288,8,true,FB[m[0]]==='b'||m[0]==='delt'?[m[0]]:[]);
 tx(T('ด้านหน้า','Front'),22,20,{s:13,c:wa(.75),a:'left'});tx(T('ด้านหลัง','Back'),378,20,{s:13,c:wa(.75),a:'right'});al(cl(p*6)*cl((1-p)*10+.4),()=>{big(T(m[1],m[2]),200,256,24,R);tx(T(m[3],m[4]),200,284,{s:14})})},{flow:1,still:.02});
/* 3 growth */
F('gr-tension',9,'น้ำหนักเบาก็เรียกเส้นใยมาใช้ได้หมด ถ้าทำจนครั้งท้าย ๆ ช้าและหนัก','Even a light load calls in every fibre when the last reps turn slow and hard.',(u)=>{
 const p=cl(u/.84),q=1-Math.pow(1-p,1.75),rep=Math.min(25,Math.floor(q*25)+1),y=1-Math.pow(Math.sin(q*25*PI),2),n=lp(3.4,12.01,Math.pow(q,1.25));
 ln([[84,20],[84,lp(72,150,y)]],W,2);bx(46,14,76,7,W,null,0,3);const yy=lp(92,170,y);for(let i=0;i<3;i++)bx(52,yy-18+i*13,64,11,i===0?R:W,null,0,2);
 big(rep,84,232,40,rep>20?R:W);tx(T('ครั้งที่','Rep'),84,203,{s:13,c:wa(.75)});tx(rep>20?T('ช้าและหนัก','Slow and hard'):T('ยังสบาย','Still easy'),84,268,{s:14,c:rep>20?R:W,m:150});
 for(let i=0;i<12;i++){const on=i<Math.floor(n),yy=34+i*17.6,s=on?1.5*Math.sin(p*160+i):0;bx(176,yy,206,11,on?R:K,on?null:wa(.4),1.4,5.5);if(on)for(let z=0;z<11;z++)bx(186+z*18+s,yy,2,11,ka(.45))}
 tx(T(`เส้นใยที่ช่วยออกแรง ${Math.min(12,Math.floor(n))} จาก 12`,`Fibres working: ${Math.min(12,Math.floor(n))} of 12`),279,268,{s:14,m:210})});
F('gr-signal',8,'แรงดึงปลุกสวิตช์ในเซลล์ โรงงานโปรตีนเริ่มทำงาน และเซลล์ข้างเคียงเติมนิวเคลียสให้','A pull flips the switch inside the cell, protein factories start, and a neighbour cell adds a nucleus.',(u,t)=>{
 const pull=Math.max(0,Math.sin(u*TAU*4))*(u<.5?1:.3),on=sg(u,.16,.26),h=lp(74,96,sg(u,.45,.9)),y=170,s=sg(u,.4,.62);
 bx(30-pull*8,y-h/2,340+pull*16,h,dr(.25),R,2.5,h/2);for(let i=0;i<17;i++)bx(52+i*18.5+(i-8)*pull*.9,y-h/2+3,1.6,h-6,ra(.4));
 aw(26-pull*8,y,6-pull*3,y,W,3,8);aw(374+pull*8,y,394+pull*3,y,W,3,8);
 for(const[x]of[[84],[316]])el(x,y+h/2-13,15,6,W);
 al(on,()=>{ci(200,y,29+2*Math.sin(t*6),R);ci(200,y,36+3*Math.sin(t*6),null,ra(.6),2)});ci(200,y,26,on>.5?W:K,W,2);tx('mTORC1',200,y+.5,{s:12,c:on>.5?K:W,w:700,m:46});
 for(let i=0;i<6;i++){const[ox,oy]=[[-66,-19],[-66,19],[-112,0],[66,-19],[66,19],[112,0]][i],x=200+ox,yy=y+oy,g=sg(u,.3+i*.03,.6+i*.03);ln([[lp(200,x,on)*1,lp(y,yy,on)],[200,y]],ra(.5*on),1.4);ci(x,yy,6,on>.8?R:K,W,1.8);const n=Math.floor(g*6);for(let k=0;k<n;k++)ci(x+(ox>0?1:-1)*(11+k*6),yy+Math.sin(k*1.2+t*2)*2.6,2.6,W)}
 const sx=lp(268,262,s),sy=lp(y-h/2-16,y-h/2+14,s);el(sx,sy,lp(24,15,s),lp(11,6,s),s<.6?K:W,W,2);if(s<.6)el(sx,sy,11,5,W);
 tx(T('แรงดึง','Pull'),16,104,{a:'left',s:14});tx(T('เซลล์แซทเทลไลต์','Satellite cell'),268,72,{s:14});ln([[268,82],[268,100]],wa(.5*(1-s)),1);tx(T('โรงงานโปรตีน (ไรโบโซม)','Protein factories (ribosomes)'),200,250,{s:14});tx(u<.4?T('แรงดึง','Tension'):u<.65?T('สัญญาณ','Signal'):T('เส้นใยหนาขึ้น','A thicker fibre'),200,28,{s:18,f:1,c:R})});
F('gr-mps',8,'หนึ่งวันที่ฝึกและกินสี่มื้อ พื้นที่สี~Rคือช่วงที่สร้างมากกว่าสลาย ภาพวาดเพื่ออธิบาย','One day with training and four meals. ~Q is when building beats breaking. Drawn to explain.',(u)=>{
 const p=cl(u/.86),B=x=>{const h=(x-24)/14.6;let v=.24;[[2,.42],[7,.5],[11,.62],[15,.5]].forEach(([m,a])=>{const d=h-m;if(d>0)v+=a*(d/1.1)*Math.exp(1-d/1.1)*.95});return 228-v*150},D=x=>228-(.42+.05*Math.sin(x/22))*150,x1=lp(24,376,p);
 c.save();c.beginPath();c.rect(0,0,x1,300);c.clip();for(let x=24;x<376;x+=2){const b=B(x),d=D(x);c.fillStyle=b<d?R:wa(.2);c.fillRect(x,Math.min(b,d),2.4,Math.abs(b-d))}c.restore();fn(B,24,376,p,W,3,150);fn(D,24,376,p,wa(.7),2,60);ln([[24,238],[376,238]],wa(.4),1.4);
 [2,7,11,15].forEach((m,i)=>{const x=24+m*14.6,on=x1>x;plate(x,254,8,K,on?W:wa(.3));if(i===2){ln([[x-16,30],[x-16,238]],wa(on?.5:0),1.4,[3,4]);al(on?1:0,()=>tx(T('ฝึก','Train'),x-16,20,{s:14}))}});
 tx(T('มื้ออาหาร','Meals'),376,254,{a:'right',s:13,c:wa(.75)});tx(T('สร้างโปรตีน','Building'),24,60,{a:'left',s:15});tx(T('สลายโปรตีน','Breaking down'),24,206,{a:'left',s:13,c:wa(.8)});tx(T('ส่วนที่ได้กำไร','Net gain'),24,82,{a:'left',s:14,c:R});tx(T('เช้า','Morning'),24,282,{a:'left',s:13,c:wa(.6)});tx(T('กลางคืน','Night'),376,282,{a:'right',s:13,c:wa(.6)})});
F('gr-stress',8,'ความเสียหายลดลงเร็วเมื่อร่างกายปรับตัว แต่การโตยังเดินต่อ ภาพวาดเพื่ออธิบาย','Damage falls fast as the body adapts, while growth keeps going. Drawn to explain.',(u)=>{
 const p=cl(u/.8),X=w=>44+w*32,dm=x=>60+150*(1-Math.exp(-(x-44)/62)),gr=x=>232-150*Math.pow(cl((x-44)/330),.9);ax(44,236,336,196,T('สัปดาห์','Weeks'),'',36);
 [1,3,10].forEach(w=>{ln([[X(w),232],[X(w),240]],W,2);tx(w,X(w),252,{s:14})});fn(dm,X(.6),X(10.2),p,W,3.4);const a=fn(gr,X(.6),X(10.2),p,R,5);if(a.length){const q=a[a.length-1];ci(q[0],q[1],7,R)}
 al(sg(u,.1,.2),()=>tx(T('ความเสียหายและปวด','Damage and soreness'),98,58,{a:'left',s:15}));al(sg(u,.6,.7),()=>tx(T('กล้ามเนื้อโต','Muscle growth'),268,92,{a:'right',s:16,c:R}))});
F('gr-hormones',7,'ฮอร์โมนพุ่งสูงหรือต่ำหลังฝึก ไม่ได้บอกว่าใครโตมากกว่า จุดเป็นภาพจำลอง ไม่ใช่ข้อมูลดิบ','A big or small hormone spike does not tell who grows more. Dots are illustrative, not raw data.',(u)=>{
 ax(48,232,326,190,T('ฮอร์โมนพุ่งหลังฝึกมากขึ้น','Bigger hormone spike'),T('กล้ามเนื้อที่เพิ่ม','Muscle gained'));for(let i=0;i<56;i++){const p=cl((u-i*.0085)/.07),x=64+hs(i*2+1)*296,y=136+(hs(i*5+9)+hs(i*3+4)-1)*82;ci(x,lp(y-40,y,ez(p)),4.6,wa(.9*p))}
 const g=sg(u,.56,.72);ln([[56,136],[lp(56,370,g),134]],R,4);al(g,()=>{bx(142,262,0,0);tx(T('เส้นราบ: ไม่สัมพันธ์กัน','Flat line: no link'),200,276,{s:17,c:R,f:1})})});
F('gr-time',9,'คนอายุน้อยรักษากล้ามเนื้อไว้ได้ถึง 32 สัปดาห์ ด้วยสัปดาห์ละ 1 ครั้ง ท่าละ 1 เซต ถ้ายังยกหนัก','Younger adults kept muscle for up to 32 weeks on 1 session a week, 1 set per exercise, if it stayed heavy.',(u)=>{
 const n=Math.floor(cl(u/.8)*32);for(let i=0;i<32;i++){const x=20+(i%8)*26,y=46+Math.floor(i/8)*40,on=i<n;bx(x,y,21,32,on?wa(.12):null,wa(on?.8:.25),1.3,4);if(on)ci(x+10.5,y+16,i===n-1?6.5:4.6,R)}
 const r=52+1.4*Math.sin(u*TAU*8);ci(306,116,r+8,null,wa(.5),1.5);for(let i=0;i<37;i++){let q=0,m=0,k=i;if(k){let s=1;while(k>6*s){k-=6*s;s++}q=s;m=k/(6*s)*TAU}ci(306+Math.cos(m)*q*15.6,116+Math.sin(m)*q*15.6,6.9,R)}
 tx(T('ขนาดยังอยู่','Size is kept'),306,196,{s:16});big(n,20,240,38,W,'left');tx(T('สัปดาห์ผ่านไป','weeks later'),20,272,{a:'left',s:14});tx(T('1 ครั้งต่อสัปดาห์\nท่าละ 1 เซต ยังหนักเท่าเดิม','1 session a week,\n1 set each, still heavy'),388,250,{a:'right',s:14,m:230})});
/* 4 training */
F('tr-volume',9,'แผ่นหนึ่งแผ่นคือหนึ่งเซตที่หนักจริง ต่อกล้ามเนื้อหนึ่งมัด ต่อสัปดาห์','Each plate is one hard set, per muscle, per week.',(u)=>{
 const n=cl(u/.82)*24,m=Math.min(24,Math.floor(n+.001)),X=i=>40+i*13.4;ln([[10,130],[390,130]],wa(.7),5);bx(28,116,7,28,W,null,0,2);
 for(let i=0;i<24;i++){if(i>=n)break;const p=ez(cl(n-i)),x=lp(400,X(i),p),z=i<5?0:i<10?1:i<20?2:3;bx(x,130-48,10.6,96,z===1?R:z===3?K:W,z===3?wa(.7):null,1.5,3)}
 const z=m<=5?0:m<=10?1:m<=20?2:3;big(m,200,32,42,z===1?R:W);tx(T('เซตต่อสัปดาห์','sets per week'),200,67,{s:13,c:wa(.75)});
 const br=(a,b,on,s,col)=>al(on?1:.3,()=>{ln([[X(a),196],[X(a),203],[X(b)+10,203],[X(b)+10,196]],col,2);});br(5,9,z===1,'',R);br(11,19,z===2,'',W);br(20,23,z===3,'',W);
 tx(z===0?T('น้อยก็ยังดีกว่าไม่ฝึก','Few is still better than none'):z===1?T('มือใหม่เริ่มที่ 6 ถึง 10','Beginners: start at 6 to 10'):z===2?T('12 ถึง 20 เหมาะกับคนที่ฝึกมานาน','12 to 20 suits trained lifters'):T('เกิน 20 ไม่เห็นประโยชน์เพิ่มชัดเจน','Above 20: no clear extra gain'),200,238,{s:18,f:1,c:z===1?R:W});tx(T('เพิ่มเมื่อฟื้นตัวดีและผลเริ่มนิ่ง','Add sets only when you recover well and stall'),200,272,{s:13,c:wa(.7)})});
F('tr-load',8,'ถ้าทุกเซตหนักจนเกือบหมดแรง ขนาดโตใกล้กัน แต่ความแข็งแรงเพิ่มมากกว่าเมื่อยกหนัก แท่งวาดเพื่ออธิบาย','When every set is hard, size grows alike, but strength rises more with heavy loads. Bars are illustrative.',(u,t)=>{
 const a=wv(t*.9),b=wv(t*.34);[[108,a,15,1,T('เบา หลายครั้ง','Light, many reps')],[292,b,27,3,T('หนัก น้อยครั้ง','Heavy, few reps')]].forEach(([x,k,r,n,l])=>{const y=lp(86,46,k);bar(x,y,116,r,n);tx(l,x,122,{s:15})});ln([[200,24],[200,270]],wa(.2),1);
 const p=sg(u,.1,.4),q=sg(u,.45,.75);[[108,.8,.45],[292,.8,.88]].forEach(([x,s,f])=>{bx(x-52,252,42,-96*s*p,W,null,0,3);bx(x+10,252,42,-96*f*q,R,null,0,3);tx(T('ขนาด','Size'),x-31,268,{s:13});tx(T('ความแรง','Strength'),x+31,268,{s:13,c:R})});ln([[30,252],[370,252]],wa(.4),1.4)});
F('tr-effort',9,'ความสูงคือเวลาที่ใช้ต่อครั้ง ยิ่งใกล้หมดแรงยิ่งช้า ส่วนใหญ่ควรหยุดในช่วงสี~R','Height is how long each rep takes. Reps slow as you near failure. Stop most sets in the ~r zone.',(u)=>{
 const n=cl(u/.8)*10;ln([[28,216],[376,216]],wa(.4),1.4);for(let i=0;i<10;i++){const p=ez(cl(n-i)),h=26+Math.pow(i/9,2.6)*124,x=32+i*34.6,z=i>=6&&i<=8;bx(x,216,25,-h*p,z?R:i===9?K:W,i===9&&p>0?W:null,2,4);if(p>.1)tx(9-i,x+12.5,234,{s:15,c:z?R:W})}
 tx(T('ทำได้อีกกี่ครั้ง (RIR)','Reps left in the tank (RIR)'),200,260,{s:14});al(sg(u,.66,.74),()=>{tx(T('หยุดตรงนี้','Stop here'),lp(200,226,1),46,{s:20,f:1,c:R,a:'right'});aw(232,48,254,72,R,2.5)});al(sg(u,.76,.84),()=>tx(T('หมดแรง','Failure'),378,44,{s:14,a:'right'}));
 const k=Math.min(9,Math.floor(n));tx(T(`ครั้งที่ ${k+1}`,`Rep ${k+1}`),32,30,{a:'left',s:18,f:1})});
F('tr-frequency',7,'10 เซตในวันเดียว หรือแบ่งสองวัน วันละ 5 เซต รวมเท่ากัน โตใกล้กัน แต่แบ่งแล้วทำได้ดีกว่า','Ten sets in one day or five on two days: same total, similar growth, but easier to do well.',(u)=>{
 const D=T('จ อ พ พฤ ศ ส อา','M T W T F S S').split(' '),k=sg(u,.3,.52)-sg(u,.9,.99);for(let i=0;i<7;i++){const x=24+i*51.5;bx(x,228,43,3,wa(.5));tx(D[i],x+21.5,246,{s:15,c:(i===0||(i===3&&k>.5))?R:wa(.7)})}
 for(let i=0;i<10;i++){const mv=i>=5,p=mv?ez(cl(k*1.6-(i-5)*.12)):0,x=lp(24,24+3*51.5,p),y=lp(210-i*17.4,210-(i-5)*17.4,p)-Math.sin(p*PI)*46;bx(x,y,43,14,R,null,0,3)}
 al(1-k,()=>tx(T('10 เซตวันเดียว ท้าย ๆ เริ่มแย่','10 sets in one day: the last ones suffer'),84,60,{a:'left',s:15,m:300}));al(k,()=>{tx(T('5 เซต + 5 เซต สดกว่า','5 + 5 sets: fresher'),230,120,{a:'left',s:16,m:165});});tx(T('รวม 10 เซตเท่ากัน','Total: 10 sets either way'),200,278,{s:15})});
F('tr-rest',9,'พักสั้นเกินไป จำนวนครั้งในเซตหลัง ๆ จะหาย ตัวเลขครั้งวาดเพื่ออธิบาย','Rest too little and later sets lose reps. Rep counts are illustrative.',(u,t)=>{
 [[T('พัก 1 นาที','Rest 1 min'),[10,8,6,5],W,84,.33],[T('พัก 3 นาที','Rest 3 min'),[10,10,9,9],R,214,1]].forEach(([l,r,col,y,fr],q)=>{tx(l,16,y-50,{a:'left',s:16,c:col});const v=cl(u/.8)*4;r.forEach((n,i)=>{const x=20+i*98,p=cl((v-i)*2.4);for(let j=0;j<10;j++){const on=j<n&&p*10>j;bx(x+(j%5)*10.4,y+Math.floor(j/5)*15-22,8.4,12.5,on?col:null,on?null:wa(.22),1,2)}if(p>=1)tx(n,x+25,y+22,{s:16,c:col});if(i<3){const g=cl((v-i-.45)/.5);ci(x+75,y-8,11.5,null,wa(.3),2);if(g>0)pie(x+75,y-8,10,-PI/2,-PI/2+TAU*g*fr,col)}})});ln([[16,142],[384,142]],wa(.2),1);tx(T('วงกลมคือเวลาพักก่อนเซตถัดไป','Circles show the rest before the next set'),200,276,{s:13,c:wa(.75)})});
F('tr-rom',5,'น่องด้านในของหญิงสาว 42 คนโตขึ้นเท่าไรใน 8 สัปดาห์ ตามช่วงที่ขยับ','Inner calf growth in 42 young women after 8 weeks, by the part of the range they used.',(u,t)=>{
 const g=sg(u,.02,.35);[[72,-26,-4,15.2,T('ช่วงล่าง\nยืดลึก','Bottom half,\ndeep stretch'),R],[200,-26,30,6.7,T('เต็มช่วง','Full range'),W],[328,6,30,3.4,T('ช่วงบน','Top half'),W]].forEach(([x,a0,a1,v,l,col])=>{const a=lp(a0,a1,wv(t*.45))*PI/180,hx=-34*Math.cos(a),hy=34*Math.sin(a);bx(x-2,80,44,14,wa(.35),null,0,2);limb(x+6,76,4.5,x+hx+6,76+hy,6,W);limb(x+hx+10,70+hy,5,x+hx+16,24+hy,8,col===R?R:W);limb(x+hx+14,44+hy,9.5,x+hx+16,20+hy,7.5,col===R?R:W);
  const h=v*6.6*g;bx(x-26,236,52,-h,col,null,0,3);big(`${(v*g).toFixed(1)}%`,x,236-h-16,22,col);tx(l,x,262,{s:14,m:120,c:col})});ln([[20,236],[380,236]],wa(.4),1.4)},{flow:1,still:.6});
F('tr-progress',10,'ทำจนครบ 12 ครั้งทุกเซต แล้วเพิ่มแผ่นเล็กสุด กลับไปเริ่มใกล้ 8 ครั้ง','Reach 12 reps in every set, add the smallest plate, then start again near 8.',(u)=>{
 const n=cl(u/.84)*15,X=i=>38+i*23.6,Y=r=>150-(r-8)*24;for(const r of[8,12]){ln([[30,Y(r)],[384,Y(r)]],wa(.3),1,[3,4]);tx(r,16,Y(r),{s:15,c:r===12?R:W})}const pts=[];for(let i=0;i<15;i++){const q=Math.floor(i/5),r=8+i%5;if(i<n){pts.push([X(i),Y(r)]);bx(X(i)-8,250,16,-(26+q*20)*ez(cl(n-i)),q&&i%5===0?R:W,null,0,2)}}if(pts.length>1)ln(pts,W,2.4);pts.forEach((p,i)=>ci(p[0],p[1],i%5===4?7:5,i%5===4?R:W));
 tx(T('ครั้งต่อเซต','Reps per set'),30,24,{a:'left',s:14});tx(T('น้ำหนัก','Weight'),30,176,{a:'left',s:14});tx(T('ครั้งที่ฝึก','Sessions'),384,270,{a:'right',s:13,c:wa(.7)});if(n>5)al(cl(n-5),()=>tx(T('+ แผ่นเล็กสุด','+ smallest plate'),X(5)-8,192,{a:'left',s:13,c:R}))});
/* 5 cardio */
F('ca-vo2',9,'การทดสอบ: เพิ่มความเร็วไปเรื่อย ๆ จนออกซิเจนที่ใช้ไม่เพิ่มอีก จุดนั้นคือ VO2max','The test: speed rises until oxygen use stops rising. That ceiling is VO2max.',(u,t)=>{
 const p=cl(u/.82),X=x=>158+x*222,V=q=>226-160*(1-Math.exp(-Math.pow(q*1.75,2.1)))/(1-Math.exp(-Math.pow(1.75,2.1)))*1;
 bx(16,226,124,7,W,null,0,3);for(let i=0;i<7;i++){const x=16+((i*18-t*(40+p*150))%126+126)%126;bx(x,235,9,3,wa(.6))}const m=man(74,150,.98,run(t*(5+p*8),.55+p*.45),[],W);bx(m.head[0]+3,m.head[1]-3,10,10,R,null,0,3);ln([[m.head[0]+12,m.head[1]+2],[132,60],[158,44]],R,2);
 ax(158,226,226,180,T('ความเร็ว','Speed'),'');const a=fn(x=>V((x-158)/222),158,380,p,R,4.5);if(a.length){const q=a[a.length-1];ci(q[0],q[1],7,R);ci(q[0],q[1],7+8*((t*1.4)%1),null,ra(1-(t*1.4)%1),2)}
 const g=sg(u,.72,.8);ln([[158,66],[lp(158,384,g),66]],W,1.6,[5,5]);al(g,()=>big('VO2max',376,44,26,W,'right'));tx(T('ออกซิเจนที่ใช้','Oxygen used'),168,30,{a:'left',s:13,c:wa(.8),m:86});tx(T('หน้ากากวัดอากาศ','Mask measures air'),78,264,{s:13,c:wa(.8)})});
F('ca-energy',9,'สัดส่วนพลังงานจากสามระบบเปลี่ยนตามเวลาที่ออกแรง ภาพวาดเพื่ออธิบาย','The share from each system shifts with how long you go. Drawn to explain.',(u)=>{
 const p=cl(u/.84),X=s=>30+Math.log10(s)/Math.log10(7200)*350,S=x=>Math.pow(7200,(x-30)/350),pc=s=>1/(1+Math.pow(s/8,1.6)),ae=s=>1/(1+Math.pow(70/s,1.2)),x1=lp(30,380,p),y0=236,h=186;
 for(let x=30;x<x1;x+=1.5){const s=S(x),a=pc(s),b=ae(s),g=Math.max(0,1-a-b);c.fillStyle=W;c.fillRect(x,y0-h,1.9,h*a);c.fillStyle=R;c.fillRect(x,y0-h+h*a,1.9,h*g);c.fillStyle=gr(.29);c.fillRect(x,y0-h+h*(a+g),1.9,h*b)}
 [[10,T('10 วิ','10 s')],[60,T('1 นาที','1 min')],[600,T('10 นาที','10 min')],[7200,T('2 ชม.','2 h')]].forEach(([s,l])=>{ln([[X(s),y0],[X(s),y0+6]],W,1.5);tx(l,Math.min(X(s),366),y0+20,{s:13})});ln([[x1,y0-h-6],[x1,y0+4]],W,2);
 al(sg(u,.18,.25),()=>tx(T('ฟอสโฟ-\nครีเอทีน','Phospho-\ncreatine'),72,84,{s:14,c:K,m:84}));al(sg(u,.48,.55),()=>tx(T('ไกลโคไลซิส','Glycolysis'),188,112,{c:O,s:15,m:90}));al(sg(u,.7,.77),()=>tx(T('ใช้ออกซิเจน','Aerobic'),310,150,{s:18,f:1}));tx(T('ออกแรงนานแค่ไหน','How long you go'),200,284,{s:13,c:wa(.75)});tx(T('พลังงานมาจากไหน','Where the energy comes from'),30,30,{a:'left',s:14})});
F('ca-train',10,'หนัก 4 นาที เบา 3 นาที ทำ 4 รอบ','Four minutes hard, three easy, four rounds.',(u,t)=>{
 const S=[];let x=20;for(let i=0;i<4;i++){S.push([x,52,1]);x+=54;if(i<3){S.push([x,40,0]);x+=42}}const tot=x-20,px=20+cl(u/.92)*tot;let cur=0;S.forEach(([a,w,h],i)=>{const on=px>=a;if(px>=a)cur=h;const h1=h?92:36;bx(a,236,w,-h1,null,wa(.35),1.3,4);if(on)bx(a,236,Math.min(w,px-a),-h1,h?R:W,null,0,4)});
 const hard=u<.92&&cur;man(cl(px,40,360),76,.8,run(t*(hard?13:6),hard?1:.55),hard?['thigh','shin']:[]);tx(hard?T('หนัก: พูดได้ไม่กี่คำ','Hard: only a few words'):T('เบา: หายใจกลับมา','Easy: catch your breath'),px<200?384:16,24,{a:px<200?'right':'left',s:16,f:1,c:hard?R:W,m:230});
 tx(T('4 นาที','4 min'),46,256,{s:13,c:R});tx(T('3 นาที','3 min'),94,256,{s:13});tx(T('รวม 25 นาที ไม่นับวอร์มอัป','25 minutes, warm-up not counted'),200,284,{s:14,c:wa(.8)})});
F('ca-zones',10,'ใช้การพูดวัดความหนัก หนักหนึ่งนาทีนับเท่าปานกลางราวสองนาที','Use speech to judge effort. One hard minute counts for about two moderate ones.',(u,t)=>{
 const h=u>.5,m=man(92,150,1.02,run(t*(h?12:6.4),h?1:.5),h?['thigh']:[]);ln([[20,228],[170,228]],wa(.5),2);for(let i=0;i<6;i++){const x=170-((t*(h?150:70)+i*30)%150);ln([[x,234],[x-12,234]],wa(.5),2)}
 const s=h?T('ไหว... อยู่','Still... ok'):T('วันนี้อากาศดี เย็นนี้\nไปกินข้าวกันไหม','Nice day today.\nDinner later?'),w=h?104:206;bx(166,42,w,h?42:62,W,null,0,12);po([[172,78],[140,92],[190,h?80:98]],W);tx(s,166+w/2,h?63:73,{c:K,s:15,m:w-18});
 big(h?T('หนัก','Vigorous'):T('ปานกลาง','Moderate'),384,140,26,h?R:W,'right');tx(h?T('75 ถึง 150 นาทีต่อสัปดาห์','75 to 150 min a week'):T('150 ถึง 300 นาทีต่อสัปดาห์','150 to 300 min a week'),384,168,{a:'right',s:14,m:205});
 bx(180,190,204,16,null,wa(.4),1.4,8);const k=h?[.25,.5]:[.5,1];bx(180+204*k[0]*0,190,204*k[1]*sg((u*2)%1,0,.3),16,h?R:W,null,0,8);tx(T('คำแนะนำขององค์การอนามัยโลก','World Health Organization advice'),200,276,{s:13,c:wa(.75)})},{flow:1,still:.2});
F('ca-mix',7,'รวม 43 งานวิจัย 1,090 คน แท่งวาดเพื่อบอกทิศทาง ไม่ใช่ค่าจริง','43 studies, 1,090 people. Bars show direction, not exact values.',(u)=>{
 [[T('ขนาดกล้าม','Muscle size'),1,1],[T('แรงสูงสุด','Max strength'),1,1],[T('แรงระเบิด','Explosive power'),1,.88]].forEach(([l,a,b],i)=>{const x=36+i*120,p=sg(u,.05+i*.12,.3+i*.12);bx(x,220,38,-150*a*p,W,null,0,4);bx(x+44,220,38,-150*b*p,R,null,0,4);tx(l,x+41,238,{s:14,m:114});if(p>.95)tx(b<1?T('ลดเล็กน้อย','Slightly lower'):T('เท่ากัน','Same'),x+41,54,{s:14,c:b<1?R:W,m:114})});ln([[24,220],[376,220]],wa(.4),1.4);
 bx(60,266,12,12,W);tx(T('เวทอย่างเดียว','Weights only'),78,272,{a:'left',s:13});bx(212,266,12,12,R);tx(T('เวทบวกคาร์ดิโอ','Weights plus cardio'),230,272,{a:'left',s:13})});
F('ca-steps',9,'เทียบกับวันละ 2,000 ก้าว คนที่เดิน 7,000 ก้าวเสี่ยงเสียชีวิตต่ำกว่า 47% เส้นระหว่างจุดวาดโดยประมาณ','Against 2,000 steps a day, 7,000 went with 47% lower risk of death. The line between points is approximate.',(u,t)=>{
 const p=cl(u/.8),X=s=>40+(s-2)*33,f=x=>{const s=(x-40)/33+2;return 232-160*(.5+.5*Math.exp(-(s-2)/1.78))};ax(40,232,340,180,T('ก้าวต่อวัน (พัน)','Steps a day (thousands)'),T('ความเสี่ยงเสียชีวิต','Risk of death'),36);
 const a=fn(f,40,372,p,R,4.5),q=a[a.length-1]||[40,72];man(q[0],q[1]-46,.52,walk(t*6));[2,7,10].forEach(s=>{ln([[X(s),232],[X(s),238]],W,2);tx(s,X(s),250,{s:14})});
 const g=sg(u,.46,.56);ln([[X(7),232],[X(7),lp(232,f(X(7)),g)]],wa(.6),1.4,[4,4]);al(g,()=>{big('−47%',X(7)+8,196,30,W,'left')});al(sg(u,.7,.8),()=>tx(T('จากนี้ได้เพิ่มน้อยลง','Smaller gains from here'),372,60,{a:'right',s:14}))});
/* 6 recovery */
F('re-warm',7,'สมรรถภาพทันทีหลังยืดเปลี่ยนไปเท่าไรโดยเฉลี่ย','Average change in performance right after each kind of stretching.',(u)=>{
 const z=262;ln([[z,26],[z,226]],W,2);[[T('ยืดค้างเกิน 60 วินาที','Hold over 60 s'),-4.6],[T('ยืดค้างไม่ถึง 60 วินาที','Hold under 60 s'),-1],[T('ยืดแบบเคลื่อนไหว','Moving stretch'),1.3]].forEach(([l,v],i)=>{const y=58+i*68,p=sg(u,.05+i*.16,.28+i*.16),w=v*46*p;bx(z,y-4,w,30,v>0?R:W,null,0,3);tx(l,v<0?z-6:z+6,y-18,{a:v<0?'right':'left',s:14,m:v<0?250:128});al(p,()=>big(`${v>0?'+':'−'}${Math.abs(v)}%`,v<0?z+10:z+w+10,y+11,22,v>0?R:W,'left'))});
 tx(T('แย่ลง','Worse'),z-14,250,{a:'right',s:14});tx(T('ดีขึ้น','Better'),z+14,250,{a:'left',s:14,c:R});aw(z-8,268,z-90,268,W,2);aw(z+8,268,z+90,268,R,2)});
F('re-sleep',8,'วันถัดมาหลังไม่ได้นอนเลยหนึ่งคืน ในคนหนุ่มสาว 13 คน','The day after one night without sleep, in 13 young adults.',(u,t)=>{
 ci(56,56,30,W);ci(lp(110,70,sg(u,0,.14)),48,29,K);for(let i=0;i<14;i++)ci(120+hs(i)*264,16+hs(i+40)*44,1+hs(i+9),wa(.25+.5*wv(t*.3+hs(i))));const y=162;ln([[24,y],[380,y]],W,1.6,[5,5]);tx(T('หลับปกติ','Normal'),394,y-14,{a:'right',s:13,c:wa(.75),m:54});
 [[T('สร้างกล้ามเนื้อ','Muscle building'),-18],[T('เทสโทสเตอโรน','Testosterone'),-24],[T('คอร์ติซอล (เครียด)','Cortisol (stress)'),21]].forEach(([l,v],i)=>{const x=72+i*118,p=sg(u,.18+i*.14,.4+i*.14),h=-v*2.9*p;bx(x-27,y,54,h,v>0?R:W,null,0,3);al(p,()=>big(`${v>0?'+':'−'}${Math.round(Math.abs(v)*p)}%`,x,v>0?y+20:y-18,24,v>0?R:W));tx(l,x,254,{s:13.5,m:114,c:v>0?R:W})});},{still:.9});
F('re-soreness',9,'ฝึกแบบเดิมซ้ำ ความเสียหายลดลงเอง จำนวนรอยวาดเพื่ออธิบาย','Repeat the same training and the damage shrinks. The number of tears is illustrative.',(u,t)=>{
 const S=[[1,16],[3,6],[10,1]],i=Math.min(2,Math.floor(u*3)),p=(u*3)%1,[w,n]=S[i],pull=Math.sin(cl(p/.4)*PI)*5;for(let j=0;j<6;j++){bx(24-pull,40+j*27,352+pull*2,20,R,null,0,10);for(let z=0;z<20;z++)bx(36+z*17.6,40+j*27,1.8,20,ka(.35))}
 for(let k=0;k<n;k++){const g=sg(p,.12+k*.012,.3+k*.012);if(!g)continue;const x=44+hs(k*3+i*17)*310,y=40+Math.floor(hs(k*5+i*7)*6)*27,s=5*g;po([[x-s,y-1],[x+s*.4,y+6],[x-s*.4,y+12],[x+s,y+21],[x+s+3,y+21],[x+s*.6,y+12],[x+s*1.6,y+6],[x+s*.5,y-1]],K,W,1.1)}
 big(T(`สัปดาห์ที่ ${w}`,`Week ${w}`),24,236,28,W,'left');tx([T('เสียหายมากที่สุด','Most damage'),T('ลดลงมาก','Much less'),T('แทบไม่มี','Almost none')][i],376,236,{a:'right',s:17,c:R,m:180});tx(T('ร่างกายเรียนรู้ที่จะป้องกันตัว','The body learns to protect itself'),200,276,{s:13,c:wa(.75)})},{flow:1,still:.2});
F('re-cold',8,'ชาย 21 คน ยกเวท 12 สัปดาห์ คนที่แช่น้ำเย็นหลังฝึกทุกครั้งโตน้อยกว่า ขนาดวาดเพื่ออธิบาย','21 men lifted for 12 weeks. Those who took a cold bath each time grew less. Sizes are illustrative.',(u,t)=>{
 const p=sg(u,.06,.8),fib=(x,y,r0,r1,col)=>{const r=lp(r0,r1,p),k=r/52;ci(x,y,r+7*k,null,col===R?R:W,2);for(let i=0;i<37;i++){let q=0,m=0,n=i;if(n){let s=1;while(n>6*s){n-=6*s;s++}q=s;m=n/(6*s)*TAU}ci(x+Math.cos(m)*q*15.6*k,y+Math.sin(m)*q*15.6*k,6.9*k,col)}ci(x,y,r0+7*r0/52,null,wa(.8),1.4)};
 fib(106,124,40,47,W);fib(294,124,40,66,R);for(let i=0;i<26;i++){const y=(hs(i)*230+t*22)%230;ci(20+hs(i+50)*172,12+y,1.6+hs(i+7)*1.4,wa(.75))}
 tx(T('แช่น้ำเย็น 10 นาที','10 min cold bath'),106,232,{s:15});tx(T('ขยับเบา ๆ แทน','Light movement'),294,232,{s:15,c:R});tx(T(`สัปดาห์ที่ ${Math.round(p*12)}`,`Week ${Math.round(p*12)}`),200,270,{s:18,f:1})});
F('re-injury',7,'ถ้าปกติบาดเจ็บ 100 ครั้ง นักกีฬาที่ฝึกความแข็งแรงบาดเจ็บราว 34 ครั้ง','For every 100 sports injuries, athletes who did strength training had about 34.',(u)=>{
 const k=sg(u,.2,.72)*66,o=[...Array(100).keys()].sort((a,b)=>hs(a+21)-hs(b+21));o.forEach((id,i)=>{const x=26+(id%10)*22,y=30+Math.floor(id/10)*22,off=i<k;if(off)ci(x,y,7,null,wa(.35),1.4);else ci(x,y,7.6,R)});
 big(Math.round(100-k),312,92,62,R);tx(T('การบาดเจ็บ','injuries'),312,134,{s:15});al(sg(u,.7,.8),()=>{big('−66%',312,186,30);tx(T('เมื่อฝึกความแข็งแรง','with strength training'),312,212,{s:13,m:150})});tx(T('ยืดเหยียดอย่างเดียวไม่ช่วยชัดเจน','Stretching alone gave no clear protection'),200,274,{s:13,c:wa(.75)})});
}
