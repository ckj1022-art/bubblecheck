/* 訂正板的 100 隻夥伴：造型、動作都用程式畫（Design by Ray Chen） */
(function(){
/* 訂正板夥伴 100 隻：沒有外框、小短腿（自己畫的骨架；面向右，原點在腳底中間） */
const S=Math.sin,C=Math.cos,PI=Math.PI,TAU=PI*2;
const rgb=h=>{const n=parseInt(h.slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255];};
const shade=(h,k)=>{const v=rgb(h),w=[1.02,1,.97];return `rgb(${v.map((x,i)=>Math.min(255,Math.round(x*k*w[i])))})`;};
const lum=h=>{const v=rgb(h);return (v[0]*.3+v[1]*.59+v[2]*.11);};
function drawPet(c,o,st,t,opt){ opt=opt||{}; const INK='#3A2D33',FL=opt.flip?-1:1,cat=o.k==='c',B=o.b,W=o.w||'#FFFFFF',D=o.d||'#3D3640',BD=o.hood||o.body||B,night=lum(B)<95,LN=o.len||1;
 const blink=((t+1.3)%3.9)<.13; let hx=20,hy=-57,ht=0,e=0,sx=1,sy=1,lift=0,eye=blink?'shut':(o.face||'open'),mouth=o.tongue?1:0,tg=S(t*2.2)*4;
 const P2=()=>new Path2D(); let body=P2(),legs=[],back=[],arms=[],paws=[],tail=P2(),haunch=null,bc=[-8,-30,36,20],tilt=0,tailEnd=[0,0]; const sit=st==='sit'||st==='paw'||st==='happy';
 const el=(x,y,a,b,f,r)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,r||0,0,TAU);c.fill();},stk=(q,w,f)=>{c.strokeStyle=f;c.lineWidth=w;c.stroke(q);},fl=(q,f)=>{c.fillStyle=f;c.fill(q);};
 const seg=(x1,y1,x2,y2,qx,qy)=>{const q=P2();q.moveTo(x1,y1);qx===undefined?q.lineTo(x2,y2):q.quadraticCurveTo(qx,qy,x2,y2);return q;};
 const limb=(x1,y1,x2,y2,w1,w2,toe)=>{const a=Math.atan2(y2-y1,x2-x1),nx=-S(a),ny=C(a),q=P2(),mx=(x1+x2)/2,my=(y1+y2)/2,wm=(w1+w2)*.43;q.moveTo(x1+nx*w1,y1+ny*w1);q.quadraticCurveTo(mx+nx*wm,my+ny*wm,x2+nx*w2,y2+ny*w2);q.arc(x2,y2,w2,a+PI/2,a-PI/2,true);q.quadraticCurveTo(mx-nx*wm,my-ny*wm,x1-nx*w1,y1-ny*w1);q.arc(x1,y1,w1,a-PI/2,a+PI/2,true);q.closePath();q.foot=[x2+(toe||0)*2.2,y2+.6,w2+2.6,w2*.98];if(toe){const g=P2();g.ellipse(...q.foot,0,0,TAU,true);q.addPath(g);}return q;};
 const bean=(x,y,a,r)=>{const q=P2();q.moveTo(x-a,y);q.bezierCurveTo(x-a,y-r*1.3,x-a*.4,y-r,x,y-r);q.bezierCurveTo(x+a*.5,y-r,x+a,y-r*1.1,x+a,y);q.bezierCurveTo(x+a,y+r*1.15,x+a*.4,y+r,x,y+r);q.bezierCurveTo(x-a*.4,y+r,x-a,y+r*1.2,x-a,y);return q;};
 const T=o.tail||(cat?'cat':'up'),mkTail=(x,y,k,low)=>{ if(T==='curl'){tail.moveTo(x+3,y+3);tail.bezierCurveTo(x-20,y-2,x-16,y-25+k*.3,x-2,y-21+k*.3);tail.quadraticCurveTo(x+6,y-17,x-1,y-11);} else if(T==='stub'){tail.moveTo(x+4,y+2);tail.lineTo(x-5,y-5+k*.4);} else if(T==='pom'){tail.moveTo(x+4,y+2);tail.lineTo(x-9+k*.5,y-15);tailEnd=[x-10+k*.6,y-19];} else if(cat&&low){tail.moveTo(-28,-9);tail.bezierCurveTo(-54,-3,-56,-20,-50+k*.6,-36);tailEnd=[-50+k*.6,-36];} else if(cat){tail.moveTo(x+4,y+4);tail.bezierCurveTo(x-20,y+2,x-9+k,y-24,x-15+k*1.4,y-37);tailEnd=[x-15+k*1.4,y-37];} else if(low){tail.moveTo(-28,-9);tail.bezierCurveTo(-50,-4,-54,-16,-49+k*.6,-28);tailEnd=[-49+k*.6,-28];} else {tail.moveTo(x+4,y+2);tail.quadraticCurveTo(x-13,y-4,x-11+k,y-21);tailEnd=[x-11+k,y-21];} };
 if(st==='idle'||st==='walk'||st==='stop'){ const w=t*9,mv=st==='walk'?1:0;let k=0;if(st==='stop'){const z=Math.min(1,t/.5);k=Math.exp(-3*z)*C(z*9);sx=1+.2*k;sy=1-.24*k;e=5*k;if(k>.2)eye='squint';}
   const bob=mv?Math.abs(S(w))*2.4:0,X=(LN-1)*60;bc=[-8-X/2,-28-bob,35+X/2,19];body=bean(...bc);hy-=bob*1.2;ht=mv?S(w)*.05:S(t*1.1)*.02;if(!mv&&!k)sy=1+S(t*2.6)*.014;
   const L=(x,a)=>{const s=mv?S(w+a)*6.5:0,u=mv?Math.max(0,C(w+a))*5:0;return limb(x,-22,x+s+k*8,-6.2-u,10,5.2,1);};back=[L(-20-X,PI),L(19,0)];legs=[L(-32-X,0),L(6,PI)];mkTail(-39-X,-33-bob,mv?S(w*.5)*6:tg); }
 else if(st==='run'){ const w=t*14,g=S(w),X=(LN-1)*50;bc=[-8-X/2,-27,40+5*g+X/2,15.5-g];lift=Math.max(0,S(w+.6))*8;tilt=.07*C(w);body=bean(...bc);hx=34+3*g;hy=-47-2*g;e=-9;ht=-.04;const a=15*g;back=[limb(-32-X,-22,-46-a-X,-11-4*(1-g),10,5),limb(22,-22,40+a,-12-4*(1-g),9,5)];legs=[limb(-26-X,-20,-40-a-X,-7,11,5.4),limb(14,-20,32+a,-7,9.5,5.4)];tail.moveTo(-42-X,-30);tail.quadraticCurveTo(-60-X,-36+g*3,(T==='stub'?-50:-74)-X,-28+g*7);tailEnd=[-74-X,-28+g*7];if(!cat)mouth=1; }
 else if(st==='sleep'){ const b=S(t*1.7);bc=[-10,-20,44,20];body.moveTo(-54,-9);body.bezierCurveTo(-58,-34,-38,-43-b*1.6,-12,-43-b*1.6);body.bezierCurveTo(16,-43,38,-34,38,-10);body.quadraticCurveTo(36,-2,20,-2);body.lineTo(-40,-2);body.quadraticCurveTo(-53,-2,-54,-9);hx=26;hy=-32+b*.7;ht=.05;eye='shut';mouth=0;if(cat){tail.moveTo(-50,-12);tail.quadraticCurveTo(-68,-8,-60,-24);tailEnd=[-60,-24];}else{tail.moveTo(-50,-14);tail.lineTo(-61,-19);tailEnd=[-62,-20];} }
 else { hx=4;hy=-72;bc=[0,-24,33,26];const hp=st==='happy';if(hp){lift=Math.abs(S(t*6.5))*9;eye='happy';mouth=1;ht=S(t*6.5)*.07;}else{ht=S(t*1.1)*.025;sy=1+S(t*2.6)*.012;}
   body.moveTo(-15,-54);body.bezierCurveTo(-23,-42,-38,-31,-37,-15);body.bezierCurveTo(-36,-4,-24,-3,-10,-4);body.bezierCurveTo(4,-5,20,-3,26,-10);body.bezierCurveTo(31,-20,25,-42,20,-54);body.closePath();
   mkTail(-30,-16,hp?S(t*13)*7:tg,1);const pw=(x,a,b)=>[x,-b,a,b];if(hp)paws=[pw(-17,10,6),pw(15,10,6)];else{paws=[pw(-23,10.5,5.6),pw(st==='paw'?13:24,7.8,6)];if(st==='sit')paws.push(pw(10,7.8,6));haunch=seg(-20,-26,-9,-12,-7,-24);}
   if(st==='paw'){const z=S(t*9)*5;arms.push(limb(18,-36,46+z*.5,-59+z,8,6,.01));ht=.05;}if(hp){const z=S(t*13)*3;arms.push(limb(16,-37,45,-60+z,8,6,.01),limb(-14,-37,-42,-60-z,8,6,.01));} }
 const hm=new DOMMatrix().translate(hx,hy).rotate(ht*180/PI),inH=f=>{c.save();c.transform(hm.a,hm.b,hm.c,hm.d,hm.e,hm.f);f();c.restore();};
 // 頭型
 const EAR=o.ear||(cat?'cat':'flop'),tri={cat:[-43,27],point:[-37,27],big:[-53,25],bat:[-49,33],small:[-34,27]}[EAR],h=P2(),mkHead=(h,tri)=>{ if(!tri){h.moveTo(-36,3);h.bezierCurveTo(-37,-20,-20,-31,1,-31);h.bezierCurveTo(23,-31,37,-19,37,4);h.bezierCurveTo(37,21,21,28,0,28);h.bezierCurveTo(-22,28,-36,20,-36,3);return;} const [T,X]=tri;h.moveTo(-38,4);h.bezierCurveTo(-39,-6,-37,-13,-33,-18);h.quadraticCurveTo(-33+e*.5-(X-27)*.7,(T-18)/2-3,-X-2+e,T);h.quadraticCurveTo(-18+e*.6,T+5,-9,-28);h.quadraticCurveTo(1,-30,11,-28);h.quadraticCurveTo(19+e*.6,T+5,X+2+e,T);h.quadraticCurveTo(34+e*.5+(X-27)*.7,(T-18)/2-3,33,-18);h.bezierCurveTo(37,-13,39,-6,38,4);h.bezierCurveTo(38,21,22,28,0,28);h.bezierCurveTo(-22,28,-38,21,-38,4);};
 if(o.hood)mkHead(h);else mkHead(h,tri); const headW=P2();headW.addPath(h,hm);
 c.save();c.scale(FL,1);c.fillStyle=opt.noShadow?'transparent':'rgba(36,30,38,.13)';c.beginPath();c.ellipse(-4,0,(st==='sleep'?52:st==='run'?50:40)-lift,5,0,0,TAU);c.fill();c.translate(0,-lift);c.scale(sx,sy);c.lineCap='round';c.lineJoin='round';
 const A={c,el,stk,fl,seg,P2,t,st,sit,hx,hy,bc,INK,S,C,o}; (o.a||[]).forEach(([n,...v])=>{const f=ACC[n];if(f.back){c.save();f.back(A,...v);c.restore();}if(f.hback)inH(()=>f.hback(A,...v));});
 // 尾巴
 const TW=T==='stub'?20:T==='pom'?9:o.fur?20:o.pat==='york'?13:14.5,TC=o.hood||o.tailc||BD; stk(tail,TW,TC); if(T==='pom')for(const [x,y,r] of [[0,0,9],[-6,3,6],[5,4,6],[0,-6,6]])el(tailEnd[0]+x,tailEnd[1]+y,r,r,TC);
 if(o.pat==='tabby'&&!o.hood&&st!=='sleep'){c.save();c.setLineDash([4,7]);c.lineCap='butt';stk(tail,TW,D);c.restore();} if(o.tip&&T!=='stub'&&T!=='curl')el(tailEnd[0],tailEnd[1]+1,TW/2,TW/2+1,o.tip); if(o.pat==='star')for(const z of [.3,.75])el(tailEnd[0]+5*z,tailEnd[1]+20*z,1.6,1.6,'#FFF3B0');
 // 身體
 c.save();if(tilt){c.translate(-8,-27);c.rotate(tilt);c.translate(8,27);} const LC=o.legc||BD,PC=o.paw||(o.legc?o.legc:null),far=shade(LC,.86),fur=(x,y,a,b,n,r,f)=>{for(let i=0;i<n;i++){const z=i/n*TAU;el(x+C(z)*a,y+S(z)*b,r,r,f);}};
 const lim=(q,f)=>{stk(q,3,f);fl(q,f);if(PC&&PC!==f){c.save();c.beginPath();c.rect(q.foot[0]-14,q.foot[1]-(st==='run'?6:3),28,14);c.clip();stk(q,3,PC);fl(q,PC);c.restore();}};
 back.forEach(q=>{stk(q,3,far);fl(q,far);}); legs.forEach(q=>lim(q,LC)); if(o.fur&&!sit&&st!=='sleep')fur(bc[0],bc[1],bc[2]-5,bc[3]-5,16,8,BD); if(o.fur&&sit)fur(-3,-24,28,20,14,9,BD); stk(body,3,BD);fl(body,BD); arms.forEach(q=>{stk(q,3,LC);fl(q,LC);if(PC)el(q.foot[0],q.foot[1]-1,7.5,7.2,PC);});
 c.save();c.clip(body);const [bx,by,ba,br]=bc,p=o.pat; if(!o.hood)(PATB[p]||(()=>{}))(A,{bx,by,ba,br,B,D,W,sit,el,stk,seg}); if(o.belly&&!o.hood){if(sit)el(9,-20,15,24,o.belly);else el(bx+ba*.62,by+br*.9,ba*.75,br*.75,o.belly);} if(o.hood&&sit){el(9,-20,13,19,shade(o.hood,.92));}
 c.fillStyle=lum(BD)<95?'rgba(0,0,0,.32)':'rgba(110,65,55,.16)';c.save();c.translate(-1,6);c.fill(headW);c.restore();c.restore();
 const SHd=lum(BD)<95?'#5A5262':shade(BD,.82);if(haunch)stk(haunch,3.2,SHd);for(const v of paws){const f=PC||(o.hood?B:o.belly)||BD;c.fillStyle=f;c.beginPath();c.ellipse(...v,0,0,TAU);c.strokeStyle=lum(f)<95?'#5A5262':shade(f==='#FFFFFF'?'#F6F0EA':f,.84);c.lineWidth=3.6;c.stroke();c.fill();} c.restore();
 (o.a||[]).forEach(([n,...v])=>{const f=ACC[n];if(f.neck)inH(()=>f.neck(A,...v));});
 // 頭
 inH(()=>{ const HF=o.headc||B;
  if(o.hood){const q=P2();const m=new DOMMatrix().scale(1.13,1.13);q.addPath(h,m);fl(q,o.hood);(HOOD[o.hk]||(()=>{}))(A,o.hood);}
  if(o.fur&&!o.hood){for(let i=0;i<17;i++){const z=i/17*TAU,up=S(z)<-.45&&tri;if(!up)el(C(z)*33,S(z)*24+1,9,9,HF);}} if(o.curl){for(const [x,y,r] of [[-15,-29,12],[2,-35,14],[18,-29,12],[-26,-20,10],[28,-20,10]])el(x,y,r,r,HF);}
  if(o.ruff)for(const [x,y,r] of [[-37,8,8],[-33,18,9],[37,8,8],[33,18,9],[-22,27,8],[22,27,8],[0,30,9],[-11,30,8],[11,30,8]])el(x,y,r,r,o.ruff);
  if(!o.hood)fl(h,HF); c.save(); if(o.hood){c.beginPath();c.ellipse(4,3,32,23,0,0,TAU);c.fillStyle=HF;c.fill();c.clip();}else c.clip(h); if(o.earc&&tri){c.fillStyle=o.earc;c.beginPath();c.moveTo(-60,-14);c.quadraticCurveTo(-22,-20,-8,-30);c.lineTo(-8,-70);c.lineTo(-60,-70);c.moveTo(60,-14);c.quadraticCurveTo(24,-20,10,-30);c.lineTo(10,-70);c.lineTo(60,-70);c.fill();}
  (PATH[p]||(()=>{}))(A,{B,D,W,el,stk,seg});
  if(tri&&!o.hood){const TT={cat:-34,point:-29,big:-42,bat:-39,small:-27}[EAR],X=tri[1]-27;for(const s of [-1,1]){c.fillStyle=o.inner||(night?'#8D6070':'#F7B3B5');c.beginPath();c.moveTo(s*(27+X)+1,-20);c.quadraticCurveTo(s*(28+X)+e*.5,TT+6,s*(26+X)+1+e*.8,TT);c.quadraticCurveTo(s*(20+X*.6)+e*.5,TT+6,s*17+1,-24);c.closePath();c.fill();}} c.restore();
  // 垂耳
  if(!tri&&!o.hood){const sw=(st==='run'?22:0)+(st==='happy'?S(t*13)*6:0)+S(t*2.2)*1.5,ec=o.earc||shade(HF,.92),se=typeof ec==='string'&&ec[0]==='#'?shade(ec,lum(ec)<95?1.25:.9):ec;for(const s of [-1,1]){c.save();c.translate(s*27,-20);if(EAR==='fold'){c.rotate((s*6+(s<0?sw:-sw)*.3)*PI/180);const q=P2();q.moveTo(-s*10,-6);q.quadraticCurveTo(s*2,-17,s*13,-7);q.quadraticCurveTo(s*17,4,s*9,13);q.quadraticCurveTo(s*2,4,-s*10,-6);stk(q,3,se);fl(q,ec);}else if(EAR==='ball'){c.rotate((s<0?sw:-sw)*.3*PI/180);for(const [x,y,r] of [[8,8,11],[12,20,12],[4,24,9],[15,12,9]])el(s*x,y,r,r,ec);}else{const k=EAR==='long'?1.38:EAR==='tiny'?.66:1;c.rotate((s*-8+(s<0?sw:-sw*.4+(st==='run'?18:0)))*PI/180);c.scale(EAR==='tiny'?.85:1,k);const q=P2();q.moveTo(-s*7,-5);q.bezierCurveTo(s*8,-9,s*17,4,s*15,22);q.bezierCurveTo(s*13,33,s*1,33,-s*1,22);q.quadraticCurveTo(-s*3,8,-s*7,-5);stk(q,3,se);fl(q,ec);}c.restore();}}
  (POST[p]||(()=>{}))(A,{B,D,W,el,stk,seg});
  if(o.hood&&HOODF[o.hk])HOODF[o.hk](A);
  // 臉
  const lite=night&&!o.muz,f=lite?'#F3ECF4':INK,x0=6,e1=-9,e2=21,ey=3;
  const E=x=>{const L=o.eyef||(night?'#F3ECF4':INK); if(eye==='open'){if(o.eye){el(x,ey,5.6,6,o.eye);el(x+.6,ey,2.9,4.2,'#2A2028');el(x+1.7,ey-1.8,1.1,1.2,'#fff');}else{el(x,ey,3.6,4.4,INK);el(x+1.1,ey-1.5,1.2,1.2,'#fff');}return;} c.strokeStyle=L;c.lineWidth=3.1;c.beginPath();if(eye==='shut')c.arc(x,ey-2,5,.15*PI,.85*PI);else if(eye==='happy')c.arc(x,ey+3,5.4,1.15*PI,1.85*PI);else if(eye==='line'){c.moveTo(x-5,ey);c.lineTo(x+5,ey);}else{const d=x===e1?1:-1;c.moveTo(x-4*d,ey-4);c.lineTo(x+4*d,ey);c.lineTo(x-4*d,ey+4);}c.stroke();};
  E(e1);E(e2);const ck=night?'rgba(240,120,140,.36)':'rgba(242,120,125,.4)';el(e1-8,11,5,3.1,ck);el(e2+8,11,5,3.1,ck);
  c.strokeStyle=f;c.lineWidth=2.6;if(!cat)el(x0,7,4.2,3.1,lite&&p!=='tan'?'#1E171C':INK);else el(x0,7.4,2.2,1.6,night&&!o.muz?'#E9A0AC':'#E58B95');
  const my=cat?8.4:10;if(mouth){c.fillStyle='#D9606E';c.beginPath();c.moveTo(x0-6,my+1);c.quadraticCurveTo(x0,my+3,x0+6,my+1);c.quadraticCurveTo(x0+5,my+11,x0,my+11);c.quadraticCurveTo(x0-5,my+11,x0-6,my+1);c.fill();c.stroke();el(x0,my+8,3,2,'#F59AA4');}else{c.beginPath();c.moveTo(x0-6,my+1);c.quadraticCurveTo(x0-3,my+5.5,x0,my+1.2);c.quadraticCurveTo(x0+3,my+5.5,x0+6,my+1);c.stroke();}
  if(cat&&!o.hood){c.strokeStyle=night?'#A79EB0':'#8A6F66';c.lineWidth=2;for(const [s,x] of [[-1,-37],[1,37]])for(const y of [5,12]){c.beginPath();c.moveTo(x-s*3,y);c.lineTo(x+s*9,y+(y>8?1.5:-1));c.stroke();}}
  (o.a||[]).forEach(([n,...v])=>{const g=ACC[n];if(g.f){c.save();g.f(A,...v);c.restore();}}); });
 c.restore();
 c.save();c.lineCap='round';c.strokeStyle='#9A857B';c.lineWidth=3.4;const ln=(a,b,x,y)=>{c.beginPath();c.moveTo(FL*a,b);c.lineTo(FL*x,y);c.stroke();};
 if(st==='run'&&!opt.still){const d=(t*150)%16;ln(-84-d,-40,-98-d,-40);ln(-88-d,-26,-106-d,-26);ln(-82-d,-13,-94-d,-13);}
 if(st==='stop'&&!opt.still){const z=Math.min(1,t/.6);if(z<1){c.globalAlpha=1-z;for(const [x,y,r] of [[50+z*10,-6,6],[62+z*12,-13,4]]){c.beginPath();c.arc(FL*x,y-z*6,r,0,TAU);c.fillStyle='#fff';c.fill();}}}
 if(st==='paw'&&!opt.still){ln(58,-74,64,-81);ln(63,-64,72,-67);ln(63,-54,71,-52);}
 if(st==='happy'&&!opt.still)for(let i=0;i<2;i++){const z=(t*.7+i*.5)%1,x=FL*(i?56:-46),y=-88-z*24,s=7;c.globalAlpha=1-z;c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.7,y-s*.3,x-s*.8,y-s*1.3,x,y-s*.35);c.bezierCurveTo(x+s*.8,y-s*1.3,x+s*1.7,y-s*.3,x,y+s*.9);c.fillStyle='#F58A94';c.fill();}
 if(st==='sleep'&&!opt.still)for(let i=0;i<3;i++){const z=(t*.33+i/3)%1,s=4+z*4,x=FL*(50+z*20),y=-58-z*32;c.globalAlpha=Math.min(1,S(z*PI)*1.6);c.lineWidth=2.8;c.beginPath();c.moveTo(x-s,y-s);c.lineTo(x+s,y-s);c.lineTo(x-s,y+s);c.lineTo(x+s,y+s);c.stroke();}
 c.restore(); }
/* 身體花紋 */
const TAN='#C98549',PATB={
 tabby(A,{bx,by,br,D,sit,stk,seg}){for(const [x,y] of sit?[[-31,-30],[-35,-19]]:[[bx-22,by-br],[bx-11,by-br],[bx,by-br]])stk(sit?seg(x-6,y,x+9,y+2):seg(x,y-4,x+1,y+9),4.5,D);},
 calico(A,{bx,by,D,sit,el}){const s2=A.o.s||'#F2A45A';if(sit)el(-30,-22,13,14,s2);else{el(bx-20,by-15,15,13,s2);el(bx+4,by-18,10,8,D);}},
 tux(A,{bx,by,ba,br,W,sit,el}){if(sit){el(9,-24,13,26,W);}else el(bx+ba*.75,by+br*.6,ba*.55,br*.8,W);},
 blaze(A,{bx,by,ba,br,W,sit,el}){if(sit){el(12,-20,20,32,W);el(-8,-2,40,9,W);}else{el(bx+ba*.8,by,ba*.5,br*1.3,W);el(bx,by+br,ba,br*.6,W);}},
 husky(A,{bx,by,ba,br,W,sit,el}){if(sit)el(10,-20,17,28,W);else el(bx+6,by+br,ba*1.05,br*.9,W);},
 dalm(A,{bx,by,D,sit,el}){for(const [x,y,r] of sit?[[-24,-26,4.5],[-13,-37,3.2],[-31,-13,3.6],[2,-20,3.4],[17,-28,3.6],[-12,-12,2.6],[20,-15,2.6]]:[[-22,-8,4.6],[-8,-14,3.6],[4,-8,4],[-14,3,3.4],[-28,3,3],[16,2,3.6]])el(sit?x:bx+x,sit?y:by+y,r,r*.9,D);},
 cow(A,{bx,by,D,sit,el}){if(sit){el(-30,-25,14,13,D);el(22,-30,9,11,D);}else{el(bx-16,by-14,16,13,D);el(bx+12,by-2,9,8,D);}},
 beagle(A,{bx,by,ba,D,sit,el}){if(sit){el(-26,-32,20,19,D);el(-34,-12,10,10,'#B06E3C');}else{el(bx-6,by-14,ba*.75,15,D);el(bx-ba+4,by,12,14,'#B06E3C');}},
 border(A,{bx,by,ba,br,W,sit,el}){if(sit)el(9,-34,24,26,W);else el(bx+ba*.75,by-2,ba*.45,br*1.3,W);},
 tan(A,{bx,by,ba,br,sit,el}){if(sit)el(12,-36,14,11,TAN);else el(bx+ba*.85,by+br*.4,11,10,TAN);},
 bern(A,{bx,by,ba,br,W,sit,el}){if(sit)el(9,-28,14,24,W);else el(bx+ba*.8,by+br*.3,ba*.4,br,W);},
 merle(A,{bx,by,ba,br,D,W,sit,el}){for(const [x,y,a,b,r] of sit?[[-26,-28,9,6,.5],[-32,-14,5,6,0],[-12,-38,6,4,0],[-14,-16,5,3.4,.4]]:[[-22,-8,9,6,.4],[-4,-12,7,5,0],[-10,3,6,4,.3],[12,-10,6,5,0]])el(sit?x:bx+x,sit?y:by+y,a,b,D,r);if(sit)el(11,-26,14,26,W);else el(bx+ba*.8,by+br*.3,ba*.4,br,W);},
 cav(A,{bx,by,D,sit,el}){if(sit)el(-30,-26,16,15,D);else el(bx-14,by-14,20,14,D);},
 jack(A,{bx,by,D,sit,el}){if(sit)el(-33,-18,10,12,D);else el(bx-24,by-12,13,12,D);},
 spot(A,{bx,by,D,sit,el}){if(sit)el(-32,-28,12,13,D);else el(bx-15,by-17,15,11,D);},
 star(A,{bx,by,sit,el}){for(const [x,y,r,f] of sit?[[-24,-26,2.4,'#FFE680'],[-12,-14,1.6,'#fff'],[14,-30,2,'#FFE680'],[18,-16,1.5,'#fff'],[-30,-12,1.5,'#fff'],[2,-24,1.4,'#BFE6FF']]:[[-20,-6,2.4,'#FFE680'],[-6,4,1.6,'#fff'],[4,-10,2,'#FFE680'],[14,2,1.6,'#fff']])el(sit?x:bx+x,sit?y:by+y,r,r,f);},
 york(A,{bx,by,ba,br,sit,el}){if(sit)el(12,-40,17,13,A.o.headc);else el(bx+ba*.9,by-2,12,14,A.o.headc);}
};
/* 頭上花紋（畫在五官下面） */
const blz=(c,W,a,b)=>{c.fillStyle=W;c.beginPath();c.moveTo(6-a,-36);c.quadraticCurveTo(7-a*.4,-8,6-b,14);c.lineTo(6+b,14);c.quadraticCurveTo(7+a*.4,-8,6+a,-36);c.fill();};
const PATH={
 tabby(A,{D,stk,seg}){for(const [x,l] of [[-6,9],[2,12],[10,9]])stk(seg(x,-34,x,-28+l*.9),4.2,D);if(A.o.w)A.el(9,20,22,13,A.o.w);},
 calico(A,{D,el}){el(-29,-26,21,21,A.o.s2||D,-.2);el(31,-25,18,20,A.o.s||'#F2A45A',.2);},
 tux(A,{W}){const c=A.c;c.fillStyle=W;c.beginPath();c.moveTo(6,-10);c.quadraticCurveTo(2,6,-20,12);c.quadraticCurveTo(-26,34,6,34);c.quadraticCurveTo(38,34,32,12);c.quadraticCurveTo(10,6,6,-10);c.fill();},
 blaze(A,{W,el}){blz(A.c,W,5,15);el(7,21,28,17,W);},
 siam(A,{D,el}){el(6,8,25,19,D);el(6,14,22,16,D);},
 husky(A,{W,el}){el(-11,5,14,13,W);el(23,5,13,13,W);el(6,19,30,16,W);el(-10,-10,5,4,W,-.4);el(22,-10,5,4,W,.4);},
 dalm(A,{D,el}){for(const [x,y,r] of [[-24,-12,4.4],[-8,-23,3.6],[14,-20,4.4],[29,-7,3.4],[-29,8,3.2],[31,16,2.8],[-17,20,2.8]])el(x,y,r,r*.9,D);},
 cow(A,{D,el}){el(-28,-26,22,20,D,-.2);el(33,-18,13,20,D,.2);},
 beagle(A,{W,el}){el(-22,-10,28,30,'#C27A45');el(34,-10,24,30,'#C27A45');blz(A.c,W,3.5,14);el(7,21,28,16,W);},
 border(A,{W,el}){blz(A.c,W,4,13);el(7,21,25,15,W);},
 tan(A,{el}){el(8,18,22,13,TAN);el(-9,-8,4,2.8,TAN);el(21,-8,4,2.8,TAN);},
 bern(A,{W,el}){el(-15,14,13,10,TAN);el(29,14,12,10,TAN);blz(A.c,W,3.6,12);el(7,21,19,14,W);el(-9,-8,3.8,2.6,TAN);el(22,-8,3.8,2.6,TAN);},
 merle(A,{D,W,el}){el(-24,-12,11,8,D,.5);el(26,-16,10,7,D,-.4);el(-30,8,5,6,D);blz(A.c,W,3.6,12);el(7,21,22,14,W);el(-14,14,7,5,TAN);el(28,13,7,5,TAN);},
 pug(A,{D,el,stk,seg}){el(6,14,20,14,D);stk(seg(-3,-17,15,-17,6,-22),2.6,'#B08F66');stk(seg(0,-11,12,-11,6,-15),2.4,'#B08F66');},
 cav(A,{D,W,el}){el(-24,-12,26,26,D);el(37,-12,25,26,D);blz(A.c,W,5,15);el(7,21,28,16,W);},
 jack(A,{D,el}){el(26,-4,17,18,D,.3);},
 spot(A,{}){},
 mask(A,{W,el}){el(10,20,30,17,W);el(-10,-9,4.4,3,W);el(21,-9,4.2,3,W);},
 corgi(A,{W,el}){el(10,20,28,17,W);blz(A.c,W,4.5,9);},
 lite(A,{W,el}){el(7,18,20,13,W);},
 york(A,{el}){el(7,20,24,14,'#EBC08A');},
 schn(A,{}){},
 star(A,{el}){for(const [x,y,r,f] of [[-25,-14,2.6,'#FFE680'],[-10,-22,1.6,'#fff'],[14,-20,2.4,'#FFE680'],[29,-8,1.7,'#fff'],[-30,8,1.5,'#BFE6FF'],[30,17,1.8,'#FFE680'],[-18,20,1.7,'#fff']])el(x,y,r,r,f);el(6,-14,0,0,'#fff');}
};
/* 蓋在耳朵上面、五官下面 */
const POST={
 schn(A,{el}){const w='#F1F1F3';for(const [x,y,r] of [[-8,17,8],[0,22,9],[10,22,9],[19,17,8],[6,14,10],[5,29,7]])el(x,y,r,r,w);A.stk(A.seg(-18,-8,-4,-5,-12,-13),6,w);A.stk(A.seg(16,-5,30,-8,24,-13),6,w);},
 york(A,{el}){for(const [x,y] of [[-6,-29],[6,-31],[17,-28]])el(x,y,8,7,'#C98F52');}
};
const HOODF={duck(A){A.el(5,-20,12,5.4,'#F5963C');A.el(5,-22,9,1.4,'#FFB765');},shark(A){const c=A.c;c.fillStyle='#fff';c.beginPath();for(let i=0;i<7;i++){const x=-20+i*7,y=-19+Math.abs(i-3.4)**2*.75,y2=-19+Math.abs(i-2.4)**2*.75;c.moveTo(x,y);c.lineTo(x+3.5,(y+y2)/2+7.5);c.lineTo(x+7,y2);}c.fill();}};
/* 連帽裝 */
const HOOD={
 duck(A){const {el,c}=A;el(4,-24,0,0,'#fff');el(-10,-24,3,3.4,A.INK);el(20,-24,3,3.4,A.INK);el(5,-37,4,5,'#FFD84D');el(10,-39,4,5,'#FFD84D');},
 shark(A){const {el,c}=A;c.fillStyle='#5BA6E0';c.beginPath();c.moveTo(-10,-30);c.quadraticCurveTo(-4,-54,14,-52);c.quadraticCurveTo(8,-42,16,-30);c.fill();el(-20,-22,2.8,3.2,A.INK);el(28,-22,2.8,3.2,A.INK);},
 frog(A){const {el}=A;for(const x of [-18,26]){el(x,-31,11,11,'#7ED069');el(x,-32,7,7.4,'#fff');el(x+1,-32,3.6,4.2,A.INK);}},
 red(A){const {c}=A;c.fillStyle='#E2484D';c.beginPath();c.moveTo(-22,-26);c.quadraticCurveTo(-8,-50,2,-49);c.quadraticCurveTo(14,-47,26,-24);c.fill();},
 rain(A){const {c,stk,seg}=A;c.fillStyle='#F2BE2C';c.beginPath();c.ellipse(6,-19,42,9,0,PI,TAU);c.fill();c.fillStyle='#FFD84D';c.beginPath();c.ellipse(4,-22,32,15,0,PI,TAU);c.fill();},
 dino(A){const {c}=A;c.fillStyle='#F6C84A';for(const [x,y,s] of [[-26,-25,8],[-13,-33,9],[2,-36,10],[17,-33,9]]){c.beginPath();c.moveTo(x-s*.8,y+4);c.lineTo(x,y-s);c.lineTo(x+s*.8,y+4);c.fill();}A.el(-20,-20,2.6,3,A.INK);A.el(28,-20,2.6,3,A.INK);}
};
/* 配件（座標都跟著頭走） */
const fiveP=(c,x,y,r,f,m)=>{c.fillStyle=f;for(let i=0;i<5;i++){const z=i/5*TAU-PI/2;c.beginPath();c.ellipse(x+C(z)*r*.75,y+S(z)*r*.75,r*.62,r*.62,0,0,TAU);c.fill();}c.fillStyle=m||'#FFD75E';c.beginPath();c.arc(x,y,r*.48,0,TAU);c.fill();};
const star5=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<10;i++){const z=i/10*TAU-PI/2,q=i%2?r*.45:r;c.lineTo(x+C(z)*q,y+S(z)*q);}c.closePath();c.fill();};
const bowS=(c,x,y,s,f,r)=>{c.save();c.translate(x,y);c.rotate(r||0);c.scale(s,s);c.fillStyle=f;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-6,-10,-17,-10,-15,0);c.bezierCurveTo(-17,10,-6,10,0,0);c.bezierCurveTo(6,-10,17,-10,15,0);c.bezierCurveTo(17,10,6,10,0,0);c.fill();c.fillStyle=shade(f,.82);c.beginPath();c.ellipse(0,0,3.8,4.4,0,0,TAU);c.fill();c.restore();};
const wing=(c,f,g)=>{for(const s of [-1,1]){c.save();c.scale(s,1);c.fillStyle=f;c.beginPath();c.moveTo(10,0);c.bezierCurveTo(24,-26,50,-26,54,-16);c.quadraticCurveTo(56,-8,48,-6);c.quadraticCurveTo(50,2,40,4);c.quadraticCurveTo(38,12,26,10);c.quadraticCurveTo(16,12,10,0);c.fill();c.strokeStyle=g;c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(30,-8);c.lineTo(46,-7);c.moveTo(26,1);c.lineTo(38,3);c.stroke();c.restore();}};
const ACC={
 straw:{f:({c,el})=>{c.translate(2,-24);c.rotate(-.05);c.fillStyle='#F3CF7A';c.beginPath();c.moveTo(-20,0);c.bezierCurveTo(-20,-25,22,-25,22,0);c.fill();el(1,1,38,7.5,'#EABF62');el(1,-.4,36,6,'#F3CF7A');c.fillStyle='#E5484D';c.beginPath();c.moveTo(-20,-1);c.quadraticCurveTo(1,4,22,-1);c.lineTo(21.6,-7.5);c.quadraticCurveTo(1,-2.5,-19.6,-7.5);c.fill();}},
 bow:{f:({c},x,y,s,f,r)=>bowS(c,x,y,s,f,r)}, tie:{f:({c},f,s)=>bowS(c,3,33,s||.9,f)},
 flower:{f:({c},x,y,r,f,m)=>fiveP(c,x,y,r,f,m)},
 scarf:{neck:({c,el},f)=>{const g=shade(f,.86);c.fillStyle=g;c.beginPath();c.roundRect(12,28,11,24,4);c.fill();el(2,27,27,10,f);c.strokeStyle=g;c.lineWidth=2;c.beginPath();c.moveTo(14,48);c.lineTo(21,48);c.stroke();}},
 kerchief:{neck:({c,el},f)=>{el(2,26,27,8,f);c.fillStyle=f;c.beginPath();c.moveTo(-16,30);c.lineTo(22,30);c.lineTo(4,50);c.closePath();c.fill();el(-3,35,1.6,1.6,'#fff');el(9,36,1.6,1.6,'#fff');el(3,42,1.6,1.6,'#fff');}},
 bell:{neck:({el,c},f)=>{el(2,27,25,7.5,f);},f:({el,c})=>{el(4,35,6,6,'#F6C63E');el(4,37.5,1.5,1.5,'#7A5520');c.strokeStyle='#C9962A';c.lineWidth=1.6;c.beginPath();c.moveTo(-1.5,34);c.lineTo(9.5,34);c.stroke();}},
 lei:{neck:({c})=>{const f=['#FF9DBB','#FFD75E','#8CC8F5','#FF9DBB','#A9DE8C','#FFD75E'];for(let i=0;i<6;i++){const z=PI*(.06+i*.176);fiveP(c,2+C(z)*26,27+S(z)*12,6,f[i],'#fff');}}},
 glasses:{f:({c},f,sq)=>{c.strokeStyle=f;c.lineWidth=2.8;c.fillStyle='rgba(255,255,255,.28)';for(const x of [-9,21]){c.beginPath();sq?c.roundRect(x-10,-6,20,17,4):c.arc(x,3,10.5,0,TAU);c.fill();c.stroke();}c.beginPath();c.moveTo(1.5,1);c.lineTo(10.5,1);c.moveTo(-19.5,1);c.lineTo(-35,-3);c.moveTo(31.5,1);c.lineTo(36,-1);c.stroke();}},
 shades:{f:({c},f)=>{c.fillStyle=f||'#2B2530';for(const x of [-9,21]){c.beginPath();c.moveTo(x-12,-5);c.lineTo(x+12,-5);c.quadraticCurveTo(x+11,11,x,11);c.quadraticCurveTo(x-11,11,x-12,-5);c.fill();}c.fillRect(-1,-5,14,3.6);c.fillRect(-36,-5,18,3);c.fillStyle='rgba(255,255,255,.35)';for(const x of [-14,16]){c.beginPath();c.moveTo(x,-3);c.lineTo(x+5,-3);c.lineTo(x+1,6);c.fill();}}},
 tophat:{f:({c})=>{c.translate(2,-29);c.rotate(-.1);c.fillStyle='#352D42';c.beginPath();c.roundRect(-15,-27,30,27,4);c.fill();c.beginPath();c.roundRect(-25,-4,50,7,3.5);c.fill();c.fillStyle='#E2507E';c.fillRect(-15,-11,30,6);}},
 crown:{f:({c,el},g)=>{c.translate(2,-29);c.fillStyle=g||'#F6C63E';c.beginPath();c.moveTo(-18,2);c.lineTo(-20,-17);c.lineTo(-10,-8);c.lineTo(0,-21);c.lineTo(10,-8);c.lineTo(20,-17);c.lineTo(18,2);c.quadraticCurveTo(0,6,-18,2);c.fill();el(-20,-17,2.6,2.6,'#FFE58A');el(0,-21,3,3,'#FFE58A');el(20,-17,2.6,2.6,'#FFE58A');el(0,-4,3,3.4,'#E2507E');el(-10,-3,2,2,'#6BB7E8');el(10,-3,2,2,'#6BB7E8');}},
 cape:{back:({c,sit,bc,st},f)=>{c.fillStyle=f;c.beginPath();if(sit){c.moveTo(-14,-52);c.bezierCurveTo(-40,-40,-52,-18,-50,-1);c.lineTo(44,-1);c.bezierCurveTo(44,-18,34,-40,22,-52);}else{c.moveTo(14,-48);c.bezierCurveTo(-20,-56,-50,-46,-58,-22);c.lineTo(-20,-18);}c.fill();},neck:({el,c},f)=>{el(2,28,26,8,'#FFF7EA');for(const x of [-14,-3,8,18])el(x,31,1.5,2.2,'#3A2D33');}},
 captain:{f:({c,el})=>{c.translate(2,-26);c.fillStyle='#fff';c.beginPath();c.moveTo(-24,-4);c.quadraticCurveTo(-30,-20,0,-21);c.quadraticCurveTo(30,-20,24,-4);c.fill();c.fillStyle='#2F4B7C';c.beginPath();c.roundRect(-23,-7,46,9,3);c.fill();c.fillStyle='#22365A';c.beginPath();c.ellipse(4,2,22,6,0,0,PI);c.fill();el(1,-8,4.6,4.6,'#F6C63E');el(1,-8,2,2,'#2F4B7C');}},
 pirate:{f:({c,el,INK})=>{el(21,3,7.6,8,'#2B2530');c.strokeStyle='#2B2530';c.lineWidth=2.4;c.beginPath();c.moveTo(27,-3);c.lineTo(35,-12);c.moveTo(15,-3);c.lineTo(-20,-22);c.stroke();c.translate(0,-25);c.fillStyle='#2B2530';c.beginPath();c.moveTo(-34,2);c.quadraticCurveTo(-24,-10,-18,-20);c.quadraticCurveTo(0,-30,20,-20);c.quadraticCurveTo(26,-10,37,2);c.quadraticCurveTo(0,-9,-34,2);c.fill();el(1,-13,5,4.6,'#fff');el(-1,-13,1.1,1.4,'#2B2530');el(3,-13,1.1,1.4,'#2B2530');c.fillStyle='#fff';c.fillRect(-1.4,-9.6,5,2.4);}},
 wizard:{f:({c},f,b)=>{c.translate(1,-27);c.fillStyle=f;c.beginPath();c.moveTo(-20,0);c.quadraticCurveTo(-10,-16,-4,-36);c.quadraticCurveTo(6,-42,15,-37);c.quadraticCurveTo(8,-32,12,-22);c.quadraticCurveTo(16,-10,21,0);c.fill();c.beginPath();c.ellipse(0,0,33,7,0,0,TAU);c.fill();c.fillStyle=b||'#F6C63E';c.beginPath();c.moveTo(-18.5,-3);c.quadraticCurveTo(0,3,20,-3);c.lineTo(17.5,-9);c.quadraticCurveTo(0,-4,-15.5,-9);c.fill();star5(c,1,-19,5,'#FFE58A');}},
 space:{hback:({c,el})=>{el(2,-4,50,47,'rgba(190,222,240,.42)');},f:({c,el})=>{c.strokeStyle='#DCE8EF';c.lineWidth=5;c.beginPath();c.arc(2,-4,48,0,TAU);c.stroke();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=4;c.beginPath();c.arc(2,-4,40,-2.6,-2.0);c.stroke();el(-46,2,6,10,'#F2726B');el(50,2,6,10,'#F2726B');}},
 suit:{neck:({c,el})=>{el(2,40,17,6,'#C9D6DE');}},
 aviator:{f:({c,el},cap)=>{c.fillStyle=cap||'#8A5A3A';c.beginPath();c.moveTo(-31,-12);c.quadraticCurveTo(-24,-33,2,-33);c.quadraticCurveTo(28,-33,34,-12);c.quadraticCurveTo(2,-22,-31,-12);c.fill();c.strokeStyle='#5F3C26';c.lineWidth=3;c.beginPath();c.moveTo(-31,-13);c.quadraticCurveTo(2,-24,34,-13);c.stroke();for(const x of [-8,16]){el(x,-20,10,8,'#5F3C26');el(x,-20,7.4,5.6,'#9FDCF2');el(x-2,-22,2.4,1.6,'#fff');}}},
 beret:{f:({c,el},f)=>{c.translate(-2,-27);c.rotate(-.12);el(0,-4,27,11,f);el(-5,-8,20,9,f);el(0,3,19,4,shade(f,.82));c.fillStyle=shade(f,.82);c.beginPath();c.roundRect(-4,-22,4,8,2);c.fill();}},
 fcrown:{f:({c,el})=>{c.strokeStyle='#8DBB6A';c.lineWidth=4;c.beginPath();c.moveTo(-26,-19);c.quadraticCurveTo(2,-34,30,-19);c.stroke();const f=['#FF9DBB','#FFFFFF','#FFC95E','#FF9DBB','#A9C8FF'];[[-24,-20],[-11,-26],[2,-28.5],[15,-26],[28,-20]].forEach(([x,y],i)=>fiveP(c,x,y,6.6,f[i],i===2?'#fff':'#FFD75E'));}},
 beanie:{f:({c,el},f,g)=>{c.fillStyle=f;c.beginPath();c.moveTo(-26,-20);c.bezierCurveTo(-24,-48,28,-48,30,-20);c.closePath();c.fill();c.strokeStyle=shade(f,.88);c.lineWidth=2.4;for(const x of [-10,2,14]){c.beginPath();c.moveTo(x,-38);c.lineTo(x+(x-2)*.2,-24);c.stroke();}c.fillStyle=g||'#fff';c.beginPath();c.roundRect(-29,-26,62,10,5);c.fill();el(2,-44,7.5,7.5,g||'#fff');}},
 halo:{f:({c})=>{c.strokeStyle='#F9D65C';c.lineWidth=5;c.beginPath();c.ellipse(2,-51,19,5.5,0,0,TAU);c.stroke();c.strokeStyle='#FFF0A8';c.lineWidth=1.6;c.beginPath();c.ellipse(2,-52,18,4.6,0,PI,TAU);c.stroke();}},
 wings:{back:({c,sit,bc},f,g)=>{c.translate(sit?-4:-10,sit?-34:-46);c.scale(1.12,1.12);wing(c,f,g);}},
 devil:{back:({c,sit})=>{c.translate(sit?-4:-10,sit?-32:-44);for(const s of [-1,1]){c.save();c.scale(s,1);c.fillStyle='#8A56B8';c.beginPath();c.moveTo(12,2);c.lineTo(34,-24);c.lineTo(56,-14);c.quadraticCurveTo(46,-10,47,0);c.quadraticCurveTo(38,-6,34,6);c.quadraticCurveTo(26,-2,12,12);c.fill();c.restore();}},f:({c})=>{c.fillStyle='#E2507E';for(const s of [-1,1]){c.save();c.translate(2+s*9,-29);c.scale(s,1);c.beginPath();c.moveTo(-5,3);c.quadraticCurveTo(-3,-10,7,-15);c.quadraticCurveTo(7,-4,5,3);c.fill();c.restore();}}},
 santa:{f:({c,el})=>{c.fillStyle='#E2484D';c.beginPath();c.moveTo(-26,-20);c.bezierCurveTo(-18,-44,4,-54,30,-44);c.quadraticCurveTo(44,-38,43,-22);c.quadraticCurveTo(34,-34,28,-20);c.closePath();c.fill();c.fillStyle='#fff';c.beginPath();c.roundRect(-30,-26,64,10,5);c.fill();el(43,-18,7,7,'#fff');}},
 mane:{hback:({el},f,g)=>{for(let i=0;i<15;i++){const z=i/15*TAU;el(1+C(z)*39,-2+S(z)*33,13,13,f);}el(1,-2,42,36,f);for(let i=0;i<15;i++){const z=(i+.5)/15*TAU;el(1+C(z)*36,-2+S(z)*30,7,7,g);}}},
 phones:{f:({c,el},f)=>{c.strokeStyle=f;c.lineWidth=6;c.beginPath();c.moveTo(-37,2);c.bezierCurveTo(-42,-50,44,-50,39,2);c.stroke();for(const x of [-39,40]){el(x,5,8,13,f);el(x+(x<0?3:-3),5,4.5,9,shade(f,.75));}}},
 chick:{f:({c,el,t,INK})=>{c.translate(3,-37+S(t*3)*.6);el(0,0,11,9.5,'#FFD84D');el(-10,-2,4,3,'#FFD84D',.5);el(4,-6,7.5,7,'#FFD84D');el(6,-7,1.4,1.7,INK);c.fillStyle='#F5963C';c.beginPath();c.moveTo(10,-7);c.lineTo(16,-4.6);c.lineTo(10,-3);c.fill();el(-2,2,4.6,3,'#F2BE2C');}},
 hband:{f:({c,el},f)=>{c.fillStyle=f;c.beginPath();c.moveTo(-34,-15);c.quadraticCurveTo(2,-29,36,-15);c.lineTo(35,-7);c.quadraticCurveTo(2,-20,-35,-7);c.fill();c.beginPath();c.moveTo(-33,-12);c.lineTo(-50,-18);c.lineTo(-46,-9);c.lineTo(-52,-2);c.closePath();c.fill();for(const [x,y] of [[-20,-14],[-6,-18.5],[8,-19],[22,-16]])el(x,y,1.7,1.7,'#fff');}},
 cowboy:{f:({c,el},f)=>{c.translate(2,-25);c.fillStyle=f;c.beginPath();c.moveTo(-18,0);c.bezierCurveTo(-18,-20,-14,-28,-6,-24);c.quadraticCurveTo(0,-20,7,-24);c.bezierCurveTo(15,-28,19,-20,19,0);c.fill();c.beginPath();c.moveTo(-42,-9);c.quadraticCurveTo(-26,8,0,8);c.quadraticCurveTo(28,8,43,-9);c.quadraticCurveTo(26,0,0,0);c.quadraticCurveTo(-26,0,-42,-9);c.fill();c.fillStyle='#5F3C26';c.fillRect(-18,-6,37,5);star5(c,1,-4,4.6,'#F6C63E');}},
 safari:{f:({c,el},f)=>{c.translate(2,-24);c.fillStyle=f;c.beginPath();c.moveTo(-20,0);c.bezierCurveTo(-20,-24,22,-24,22,0);c.fill();el(1,1,37,7,shade(f,.92));c.fillStyle='#8A6B3F';c.beginPath();c.moveTo(-20,-1);c.quadraticCurveTo(1,4,22,-1);c.lineTo(22,-7);c.quadraticCurveTo(1,-2,-20,-7);c.fill();}},
 sailor:{f:({c,el})=>{c.translate(2,-26);el(0,-9,18,9,'#fff');c.fillStyle='#fff';c.beginPath();c.roundRect(-24,-9,48,11,5);c.fill();c.fillStyle='#4A7FD0';c.fillRect(-24,-5,48,3.4);},neck:({c,el})=>{el(2,28,26,8,'#4A7FD0');c.fillStyle='#fff';c.beginPath();c.moveTo(-10,33);c.lineTo(16,33);c.lineTo(3,44);c.fill();}},
 party:{f:({c,el})=>{c.translate(3,-28);c.fillStyle='#6BB7E8';c.beginPath();c.moveTo(-15,2);c.lineTo(1,-34);c.lineTo(17,2);c.quadraticCurveTo(1,7,-15,2);c.fill();el(-4,-6,2.6,2.6,'#FFD75E');el(7,-8,2.6,2.6,'#FF9DBB');el(1,-18,2.4,2.4,'#fff');el(1,-35,5.6,5.6,'#FF7FA6');}},
 ski:{f:({c,el},f)=>{ACC.beanie.f({c,el},f,'#fff');c.fillStyle='#3E5C94';c.beginPath();c.roundRect(-24,-9,60,19,9);c.fill();c.fillStyle='#8ED3F5';c.beginPath();c.roundRect(-20,-6,52,13,6.5);c.fill();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.moveTo(-12,-5);c.lineTo(-5,-5);c.lineTo(-11,6);c.lineTo(-17,5);c.fill();c.fillRect(-37,-3,14,4);}},
 swim:{f:({c,el})=>{for(const x of [-8,18]){el(x,-18,11,9,'#4F8FC7');el(x,-18,8,6.4,'#BDEBFA');el(x-2,-20,2.6,1.8,'#fff');}c.strokeStyle='#4F8FC7';c.lineWidth=4;c.beginPath();c.moveTo(-18,-18);c.lineTo(-33,-13);c.moveTo(28,-18);c.lineTo(35,-14);c.stroke();}},
 horn:{hback:({c,el})=>{const f=['#FFB3D1','#C9B3FF','#A9DCFF','#B8F0C8'];[[-31,-22,10],[-39,-8,11],[-40,8,10],[-34,21,9]].forEach(([x,y,r],i)=>el(x,y,r,r,f[i]));},f:({c,el})=>{c.fillStyle='#F9D65C';c.beginPath();c.moveTo(-5,-26);c.lineTo(5,-58);c.lineTo(12,-25);c.fill();c.strokeStyle='#E3AE2F';c.lineWidth=2;for(const y of [-33,-41,-48]){c.beginPath();c.moveTo(4-(y+58)*.33,y+2);c.lineTo(5+(y+58)*.2,y-1);c.stroke();}[['#FFB3D1',-7,-28],['#C9B3FF',14,-28]].forEach(([f,x,y])=>el(x,y,6,5,f));}},
 twinkle:{f:({c,t},f)=>{[[-50,-34,6],[50,-40,7],[56,6,5]].forEach(([x,y,r],i)=>star5(c,x,y,r*(1+S(t*3+i*2)*.12),f||'#FFD54F'));}},
 stars:{f:({c})=>{star5(c,-17,-23,7,'#FFD54F');star5(c,27,-26,5.5,'#FFE58A');}},
 moon:{back:({c,el})=>{c.fillStyle='#FBDD74';c.beginPath();c.arc(0,-48,62,.12*PI,1.02*PI);c.bezierCurveTo(-50,-16,30,0,58,-25);c.fill();},f:({c,el})=>{c.save();c.translate(5,-15);c.fillStyle='#F6C63E';c.beginPath();c.arc(0,0,5.6,.6,5.2);c.quadraticCurveTo(-2.4,0,4.6,3.2);c.fill();c.restore();}}
};
/* 100 隻：編號、名字照訂正板現在的 */
const G='#A9AEBE',GD='#777D92',OR='#F9BE74',OD='#DB8433',BK='#3A343F',WH='#FFFFFF',CR='#FFFDF8',LB='#FFF3E0';
const gt={k:'c',b:G,d:GD,w:'#EFF1F6',pat:'tabby',belly:'#EFF1F6'},ot={k:'c',b:OR,d:OD,w:LB,pat:'tabby',belly:LB},ob={k:'c',b:OR,w:LB,belly:LB},cal={k:'c',b:CR,d:'#4A3F47',s:'#F2A45A',pat:'calico'},wc={k:'c',b:WH},bc_={k:'c',b:BK,eye:'#F8D45C'},gc={k:'c',b:G},tx={k:'c',b:BK,eye:'#F8D45C',pat:'tux',muz:1,paw:WH};
const sh={k:'d',b:'#F2B269',w:'#FFF6E8',belly:'#FFF6E8',ear:'point',pat:'mask',tail:'curl'},pd={k:'d',ear:'ball',curl:1,tail:'pom'},hk={k:'d',b:'#7C879F',ear:'point',pat:'husky',eye:'#7CC8F2',muz:1,paw:WH,tail:'curl'},gd={k:'d',b:'#F3C877',w:'#FFF0D2',belly:'#FFF0D2',ear:'flop',earc:'#DFA850',pat:'lite'},wd={k:'d',b:WH,ear:'flop',earc:'#F1EBE4'},bg={k:'d',b:WH,d:'#4A3F47',pat:'beagle',earc:'#9C5D33',tip:WH},br={k:'d',b:'#A9744C',w:'#D9AE84',belly:'#D9AE84',earc:'#835432',pat:'lite'};
const PETS=[,gt,ot,cal,{...tx,eye:'#9FD68A'},{...wc,eye:'#7CC8F2',a:[['bow',27,-29,.95,'#FF9DBB',.25]]},{...gt,a:[['tie','#5AA7E6']]},{...ob,a:[['scarf','#E2484D']]},bc_,{...wc,a:[['flower',26,-27,8.5,'#FFB3CB']]},{...gc,b:'#9DA3B5',pat:'tux',muz:1,paw:WH},
 {...wc,a:[['tie','#E2484D']]},{...bc_,a:[['bell','#E2484D']]},{k:'c',b:'#F6E7CF',d:'#7A5846',pat:'siam',earc:'#6A4A3B',inner:'#A9796A',tailc:'#6A4A3B',legc:'#F6E7CF',paw:'#7A5846',eye:'#6FC3F5',eyef:'#F6E7CF'},{...gt,a:[['scarf','#4C8FD8']]},{...ob,pat:'blaze',belly:0,w:WH,paw:WH},{...tx,pat:'blaze',eye:0},{...wc,a:[['flower',26,-27,8.5,'#8CC8F5']]},{...cal,a:[['bow',-20,-32,.9,'#E2484D',-.25]]},{...gt,a:[['glasses','#2B2530',1]]},{...tx,a:[['tophat']]},
 {...wc,b:'#FFFEFB',fur:1,eye:'#7CC8F2'},{...ob,a:[['crown']]},{...gc,b:'#8B91A5',a:[['glasses','#2B2530']]},{...gc,b:'#C49A6C',hood:'#FFD84D',hk:'duck'},{...ob,hood:'#7CBDEB',hk:'shark'},{...gc,b:'#C3C7D4',hood:'#7ED069',hk:'frog'},{...cal,a:[['captain']]},{...ob,a:[['pirate']]},{...gt,a:[['wizard','#7B57C4']]},{...tx,a:[['suit'],['space']]},
 sh,{...sh,b:'#F4B873',w:WH,belly:WH,ear:'big',pat:'corgi',tail:'stub',len:1.25},{...wd,fur:1,b:'#FFFEFA',earc:'#F7F0E4',tongue:1},{...pd,b:'#C27B4E',earc:'#A9643A'},hk,{k:'d',b:'#4B3A38',ear:'long',earc:'#362826',pat:'tan',paw:TAN,len:1.5,eyef:'#F3ECF4'},bg,{k:'d',b:WH,d:'#37313B',pat:'dalm',earc:'#37313B'},{...gd,tongue:1},{k:'d',b:BK,w:WH,pat:'border',ear:'fold',earc:'#2A2530',muz:1,paw:WH,tip:WH,eye:'#C98A4A',tongue:1,fur:0},
 {k:'c',b:'#8693AB',eye:'#8FD18A',ear:'cat'},{...wd,a:[['bow',-28,-24,.8,'#FF9DBB',-.3],['bow',30,-24,.8,'#FF9DBB',.3]]},{k:'d',b:'#EBCB9C',d:'#4F4144',pat:'pug',ear:'tiny',earc:'#4F4144',tail:'curl',eyef:INKc()},{k:'d',b:'#8F95A3',pat:'schn',ear:'fold',earc:'#747A8A',tail:'stub',muz:1,paw:'#F1F1F3'},{k:'d',b:'#FFB65E',w:'#FFE9C8',ear:'small',pat:'lite',fur:1,tail:'curl',tongue:1},{...wd,b:'#FFFFFF',fur:1,curl:1,ear:'ball',earc:'#FFFFFF',tail:'pom'},{...pd,b:'#B98262',earc:'#9A6547',a:[['flower',26,-30,8,'#FFB3CB']]},{k:'d',b:'#E7BE8B',w:'#FFF1DC',belly:'#FFF1DC',ear:'bat',pat:'lite'},{k:'d',b:'#D9A262',headc:'#D9A262',body:'#6E7488',ear:'point',pat:'york',tailc:'#6E7488',paw:'#D9A262',a:[['bow',6,-37,.7,'#E2484D']]},{k:'d',b:WH,d:'#B9703E',pat:'cav',ear:'long',earc:'#A35F33'},
 {...gt,b:'#BFC4D2',a:[['kerchief','#62B5EA']]},{...cal,a:[['flower',29,-26,8,'#FF9DBB'],['flower',17,-31,6,'#FFD0DF']]},{k:'c',b:'#EBCB95',w:'#FFF3DC',belly:'#FFF3DC',face:'happy',pat:'lite'},{...bc_,a:[['scarf','#E2484D']]},{...wc,a:[['tie','#FF9DBB',1.35]]},{...gc,b:'#A2A8BA',a:[['chick']]},{...ob,a:[['glasses','#A8662A']]},{...cal,a:[['phones','#5B7FE0']]},{...bc_,eye:'#8FE0C8',a:[['scarf','#35B3A2']]},{k:'c',b:WH,d:'#37313B',pat:'cow',inner:'#F7B3B5'},
 {...gc,b:'#9DA3B5',pat:'tux',muz:1,paw:WH,a:[['wizard','#4F3D8F','#E2507E']]},{...ob,hood:'#E9565A',hk:'red'},{...ot,a:[['aviator']]},{...cal,a:[['beret','#E2484D']]},{...ob,a:[['fcrown']]},{...gc,b:'#A2A8BA',a:[['beanie','#6F8FC4','#fff']]},{k:'c',b:'#F1D9A9',w:'#FFF6E2',belly:'#FFF6E2',a:[['wings','#FFFFFF','#DDE6EE'],['halo']]},{...bc_,eye:'#FF8FA8',a:[['devil']]},{...tx,a:[['santa']]},{k:'c',b:'#F7BC68',w:'#FFF0D2',belly:'#FFF0D2',ear:'small',pat:'lite',tip:'#B9702F',a:[['mane','#C9813A','#DB9548']]},
 {...hk,a:[['scarf','#62B5EA']]},{...sh,a:[['aviator']]},{...pd,b:'#FFF7F0',earc:'#F6E6DA',a:[['tie','#FF9DBB',1.1]]},{...gd,face:'happy',tongue:1},{k:'d',b:BK,w:WH,pat:'bern',earc:'#28232D',muz:1,paw:TAN,a:[['bell','#E2484D']],eyef:'#F3ECF4',eye:'#B9703E'},{k:'d',b:WH,d:'#B9703E',pat:'jack',ear:'fold',earc:'#B9703E',tongue:1},{...sh,a:[['hband','#E2484D']]},{...wd,a:[['flower',27,-24,8.5,'#FFB3CB']]},{k:'d',b:'#A9B4C8',d:'#5E6680',w:WH,pat:'merle',ear:'fold',earc:'#5E6680',eye:'#6FC3F5',paw:WH},{...sh,b:'#F0A862',a:[['ski','#E2484D']]},
 {...br,a:[['cowboy','#A8703F']]},{...gd,hood:'#FFD84D',hk:'rain'},{...gd,a:[['safari','#D9C08A']]},{...gd,b:'#F0BE7C',earc:'#D3954B',a:[['sailor']]},{...wd,tongue:1,earc:'#EADFD3',a:[['party']]},{...bg,a:[['glasses','#2B2530',1]]},{...gd,b:'#E9C592',earc:'#C99A5D',a:[['fcrown'],['lei']]},{...gd,b:'#F2A45A',earc:'#D37F36',w:'#FFF0DC',belly:'#FFF0DC',a:[['shades']]},{...br,b:'#9A6844',a:[['swim']]},{...gd,hood:'#8AD36F',hk:'dino'},
 {...bc_,a:[['cape','#D8464F'],['crown'],['twinkle']]},{...wc,eye:'#7CC8F2',fur:1,a:[['flower',-22,-30,10,'#FF9DBB'],['flower',-34,-20,6.5,'#FFC9DA'],['twinkle','#FFB3CB']]},{...gt,b:'#CBD3E2',d:'#8E9AB5',w:'#F6F8FC',belly:'#F6F8FC',eye:'#7CC8A8',a:[['bell','#4C8FD8'],['twinkle','#C6D4F2']]},{...cal,a:[['stars'],['twinkle']]},{...wc,a:[['horn'],['twinkle','#C9B3FF']],tailc:'#D9C8FF'},{k:'c',b:'#5B4BB0',d:'#4536A0',pat:'star',eye:'#FFE680',inner:'#A58BE8',a:[['twinkle']]},{...wc,b:'#FDFBFF',face:'happy',a:[['moon'],['twinkle']]},{k:'c',b:'#FFC9D8',w:'#FFEAF0',belly:'#FFEAF0',eye:'#B25C86',a:[['wings','#FF9DBE','#E57FA3'],['twinkle','#FF9DBB']]},{...cal,eye:'#8CC98A',a:[['fcrown'],['bell','#8DBB6A'],['twinkle']]},{...ob,a:[['cape','#D8464F'],['crown'],['twinkle']]}];
function INKc(){return '#3A2D33';}

const HEAD=new Set(['tophat','crown','captain','pirate','wizard','aviator','beret','fcrown','beanie','santa','cowboy','safari','sailor','party','ski','swim','chick','hband','horn']),EYES=new Set(['glasses','shades','ski']);
const WEAR={bow:{a:['bow',26,-28,.95,'#FF8FB3',.25],no:()=>false},glasses:{a:['shades'],no:n=>EYES.has(n)&&n!=='ski'},hat:{a:['straw'],no:n=>HEAD.has(n)},crown:{a:['crown'],no:n=>HEAD.has(n)}};
const cache={},pet=(id,w)=>{const o=PETS[id];if(!o)return PETS[1];const W=WEAR[w];if(!W)return o;const k=id+w;return cache[k]||(cache[k]={...o,a:[...(o.a||[]).filter(x=>!W.no(x[0])),W.a]});};
const U=150,urls={};
function url(id,w,st,size){const k=[id,w||'',st||'sit',size||200].join();if(urls[k])return urls[k];const n=size||200,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),s=n/U;x.setTransform(s,0,0,s,n/2-2*s,n-5*s);drawPet(x,pet(id,w),st||'sit',1,{still:1});return urls[k]=c.toDataURL();}
const MODE={walk:'walk',chase:'run',scratch:'paw',play:'paw',sit:'sit',sleep:'sleep',happy:'happy'};
function paint(el,id,mode,t,w){let c=el._c;if(!c||c.parentNode!==el){c=el._c=document.createElement('canvas');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';el.style.backgroundImage='none';el.insertBefore(c,el.firstChild);el._d=0;}
 const n=performance.now();if(el._d&&n-el._d<30&&el._m===mode)return;el._d=n;el._m=mode;const px=Math.min(340,Math.round((el.offsetWidth||128)*Math.min(2,window.devicePixelRatio||1)));if(c.width!==px)c.width=c.height=px;const x=c.getContext('2d'),s=px/U;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,px,px);x.setTransform(s,0,0,s,px/2,px-5*s);drawPet(x,pet(id,w),MODE[mode]||'sit',Math.max(0,t),{still:1,flip:1});}
function patch(L){for(const o of L){if(!PETS[o.id])continue;const id=o.id;Object.defineProperty(o,'sit',{get:()=>url(id)});Object.defineProperty(o,'th',{get:()=>url(id,'','sit',112)});}return L;}
/* 小屋：整套主題的價錢和外框需要的資料（家具清單在 house/house.js） */
const PRICE=80,FREE=['base','wood'],SETS=['cream','japan','retro','kinmen','sea','magic','space','school','xmas'];
const TH=k=>'house/th/'+k+'.webp',now=r=>(r&&r.v3&&r.v3.now)||{};
window.BCP={PETS,drawPet,pet,url,paint,patch,PRICE,FREE,SETS,w:null,
 thumb(r,k){const id=now(r)[k]||'';return TH(id&&!/^o_/.test(id)?id:'0'+k);}};
})();
