/* ---------- игра 1: пруд ---------- */
const PL=[{n:2,same:0,v:.09},{n:3,same:0,v:.1},{n:3,same:1,v:.09},{n:4,same:0,v:.11},{n:4,same:1,v:.1},{n:5,same:0,v:.12},{n:5,same:1,v:.11},{n:6,same:1,v:.12}];
const pDesc=i=>{const l=PL[i];return l.n+(l.n<5?' рыбки, ':' рыбок, ')+(l.same?'все одинаковые: приходится следить глазами.':'все разные: помогает запомнить цвет.')};
function Pond(lv){const l=PL[lv],cols=['o','b','y','r','w','p'].sort(()=>Math.random()-.5),one=Math.random()<.5?'o':'w';
 const L=M*(l.n>4?.23:.27),g={kind:'pond',err:0,miss:0,idle:0,hint:0,cool:0,over:0,rip:[],fish:[]};
 for(let i=0;i<l.n;i++){const a=i/l.n*T+rnd(0,.6);g.fish.push({x:VW/2+Math.cos(a)*VW*.27,y:VH/2+Math.sin(a)*VH*.25,a:rnd(0,T),L,col:l.same?one:cols[i],ph:rnd(0,9),wag:5,fed:false,happy:0,full:0,open:0,tx:0,ty:0,tt:0})}
 g.ground=c=>water(c,VW,VH);const pads=c=>{const b=k=>Math.sin(now*.9+k)*M*.006;pad(c,VW*.97+b(1),VH*.95+b(2),M*.14,.4+b(3)*.01,1);pad(c,VW*.86+b(4),VH*1.01+b(5),M*.09,2);pad(c,VW*.02+b(6),VH*.6+b(7),M*.09,4.5);pad(c,VW*.99+b(8),VH*.3+b(9),M*.07,3,0)};
 g.step=dt=>{g.idle+=dt;g.hint-=dt;g.cool-=dt;if(g.idle>11&&!g.over){g.hint=2.200;g.idle=4}
  const mg=L*.75,v=l.v*Math.sqrt(VW*VH);
  for(const f of g.fish){f.tt-=dt;if(f.tt<0||Math.hypot(f.tx-f.x,f.ty-f.y)<L*.6){f.tx=rnd(mg,VW-mg);f.ty=rnd(mg+20,VH-mg-30);f.tt=rnd(3,6)}
   let dx=f.tx-f.x,dy=f.ty-f.y,d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;if(g.over){const q=Math.atan2(f.y-VH/2,f.x-VW/2);dx=-Math.sin(q);dy=Math.cos(q)}
   for(const o of g.fish)if(o!=f){const ex=f.x-o.x,ey=f.y-o.y,e=Math.hypot(ex,ey)||1;if(e<L*1.7){const k=(1.7-e/L)*2.2;dx+=ex/e*k;dy+=ey/e*k;const push=(L*1.7-e)*.5*dt;f.x+=ex/e*push;f.y+=ey/e*push}}
   let da=((Math.atan2(dy,dx)-f.a+Math.PI*3)%T)-Math.PI;f.a+=clamp(da,-1.700*dt,1.700*dt);
   const boost=f.happy>0?1.5:1;f.wag=5;f.x=clamp(f.x+Math.cos(f.a)*v*boost*dt,L*.4,VW-L*.4);f.y=clamp(f.y+Math.sin(f.a)*v*boost*dt,L*.4,VH-L*.4-20);f.happy-=dt;f.full-=dt;f.open-=dt;if(Math.random()<dt*.35)FX.burst(f.x,f.y,'bubble',1,.15)}
  g.rip=g.rip.filter(r=>(r.t+=dt)<1);
  if(g.over&&(g.over-=dt)<=0){g.over=Infinity;win(g.err<=(l.n>3?1:0),g.err>=l.n)}};
 g.draw=(c,t)=>{for(const r of g.rip){c.strokeStyle='rgba(255,255,255,'+(1-r.t)*.7+')';c.lineWidth=4;c.beginPath();c.arc(r.x,r.y,L*.6*r.t,0,T);c.stroke()}
  for(const f of g.fish){c.save();if(f.full>0){c.translate(Math.sin(t*28)*L*.03,0)}fish(c,f,t);c.restore()}
  for(const f of g.fish){const bx=clamp(f.x+L*.42,40,VW-40),by=Math.max(f.y-L*.5,44),r=L*.19;if(f.happy>0){c.fillStyle='#e23d4b';const k=1-f.happy/1.4;heart(c,f.x,f.y-L*.25-k*L*.35,L*.13*(1+Math.sin(k*9)*.12))}
   else if(f.full>0){bubble(c,bx,by,r);c.strokeStyle='#17302a';c.lineWidth=r*.12;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.arc(bx+s*r*.38,by-r*.1,r*.18,Math.PI*1.1,Math.PI*1.9);c.stroke()}c.beginPath();c.arc(bx,by+r*.15,r*.36,.3,Math.PI-.3);c.stroke()}
   else if(g.hint>0&&!f.fed){bubble(c,bx,by,r);pellet(c,bx,by,r*.42)}}
  pads(c);const left=g.fish.filter(f=>!f.fed).length,q=Math.max(11,M*.022),x0=VW/2-(left-1)*q*1.600;if(left){c.fillStyle='rgba(255,255,255,.92)';rr(c,x0-q*2.200,VH-q*4.600,(left-1)*q*3.200+q*4.400,q*3.600,q*1.800);for(let i=0;i<left;i++)pellet(c,x0+i*q*3.200,VH-q*2.800,q)}};
 g.tap=(x,y)=>{if(g.over||g.cool>0)return;let b=null,bd=L*.5+26;for(const f of g.fish){const d=Math.hypot(f.x-x,f.y-y);if(d<bd){bd=d;b=f}}g.rip.push({x,y,t:0});if(!b)return;g.idle=0;g.cool=.45;
  if(b.fed){b.full=1.500;g.err++;sfx.no();feel('sad');if(g.err%2)say(w('full'));else g.hint=2;return}
  b.fed=true;b.happy=1.400;b.open=.5;FX.fly((c,x,y)=>pellet(c,x,y,M*.02),VW/2,VH-M*.06,b.x,b.y,.3,()=>{FX.burst(b.x,b.y,'heart',9,.8);FX.burst(b.x,b.y,'drop',10,.9)},.2);sfx.eat(g.fish.filter(f=>f.fed).length);feel('joy',1);if(g.fish.every(f=>f.fed))g.over=1.800};
 return g}

/* ---------- игра 2: паровозики ---------- */
/* узел: [вдоль, поперёк, верхняя ветка, нижняя ветка]; ветка-число это домик */
const LAY=[
 {s:[[.88,.24],[.88,.76]],n:[[.5,.5,'0','1']]},
 {s:[[.88,.17],[.88,.5],[.88,.84]],n:[[.36,.5,'0','n1'],[.6,.66,'1','2']]},
 {s:[[.88,.13],[.88,.38],[.88,.63],[.88,.88]],n:[[.32,.5,'n1','n2'],[.58,.26,'0','1'],[.58,.75,'2','3']]},
 {s:[[.88,.1],[.88,.3],[.88,.5],[.88,.7],[.88,.9]],n:[[.28,.5,'n1','n2'],[.46,.27,'0','n3'],[.55,.8,'3','4'],[.65,.4,'1','2']]}];
const TL=[{l:0,n:4,p:1,t:10,wait:1},{l:0,n:5,p:1,t:9},{l:1,n:5,p:1,t:11,wait:1},{l:1,n:6,p:1,t:10},{l:1,n:7,p:2,t:12},{l:2,n:7,p:1,t:11},{l:2,n:8,p:2,t:13},{l:3,n:9,p:2,t:13},{l:3,n:10,p:3,t:14}];
const tDesc=i=>{const l=TL[i];return LAY[l.l].s.length+(l.l<3?' домика, ':' домиков, ')+(l.p>1?'до '+l.p+' поездов сразу.':'поезда по одному.')+(l.wait?' Поезд ждёт у стрелки, пока её не повернут.':'')};
function mkPath(){return{p:[],c:[]}}
function addPts(P,pts){for(const q of pts){const l=P.p.length;if(l){const o=P.p[l-1],d=Math.hypot(q[0]-o[0],q[1]-o[1]);if(d<.01)continue;P.c.push(P.c[l-1]+d)}else P.c.push(0);P.p.push(q)}}
function at(P,s){const n=P.p.length;let i=1;while(i<n-1&&P.c[i]<s)i++;const a=P.p[i-1],b=P.p[i],k=(s-P.c[i-1])/(P.c[i]-P.c[i-1]);return{x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,a:Math.atan2(b[1]-a[1],b[0]-a[0])}}
function Train(lv){const l=TL[lv],D=LAY[l.l],port=VH>VW,ns=D.s.length;
 const pt=(u,v)=>port?[VW*(.03+v*.94),84+u*(VH-84)]:[u*VW,60+v*(VH-70)];
 const r=M*(ns>4?.034:ns>3?.04:.046),hr=Math.min(M*(ns>4?.068:.085),port?VW*.94/ns*.36:99999),sr=Math.max(30,M*.058);
 const kinds=[0,1,2,3,4].sort(()=>Math.random()-.5).slice(0,ns),nodes=D.n.map(([u,v,a,b])=>({p:pt(u,v),k:[a,b],dir:Math.random()*2|0,u,v,puls:0}));
 const curve=(u0,v0,u1,v1)=>{const A=pt(u0,v0),B=pt(u1,v1),m=(u0+u1)/2,C=pt(m,v0),E=pt(m,v1),o=[];for(let i=0;i<=40;i++){const t=i/40,q=1-t;o.push([0,1].map(j=>q*q*q*A[j]+3*q*q*t*C[j]+3*q*t*t*E[j]+t*t*t*B[j]))}return o};
 const tgt=k=>k[0]=='n'?[D.n[+k.slice(1)][0],D.n[+k.slice(1)][1]]:D.s[+k];
 for(const n of nodes)n.e=n.k.map(k=>curve(n.u,n.v,...tgt(k)));
 const inn=k=>k[0]=='n'?nodes[+k.slice(1)].k.flatMap(inn):[+k];
 const lead=curve(-.12,.5,D.n[0][0],.5),tun=pt(port?.045:.05,.5);
 const plan=[];let last=-1;while(plan.length<l.n){const o=[...Array(ns).keys()].filter(x=>x!=last||Math.random()<.25);last=o[Math.random()*o.length|0];plan.push({d:last,tries:0})}
 const per=(VW>VH?VW:VH)/l.t,g={kind:'train',err:0,over:0,tr:[],plan,done:0,since:9,bob:Array(ns).fill(0),st:D.s.map(q=>pt(...q)),smoke:[],nodes,kinds};
 const rail=(c,pts)=>{const P=mkPath();addPts(P,pts);const len=P.c[P.c.length-1];c.lineCap='butt';c.strokeStyle='#d9c59a';c.lineWidth=r*2.300;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();
  c.strokeStyle='#8a5f3a';c.lineWidth=r*.34;for(let s=0;s<len;s+=r*.85){const q=at(P,s),X=-Math.sin(q.a)*r*.95,Y=Math.cos(q.a)*r*.95;c.beginPath();c.moveTo(q.x-X,q.y-Y);c.lineTo(q.x+X,q.y+Y);c.stroke()}
  c.strokeStyle='#5c6672';c.lineWidth=Math.max(2.500,r*.14);for(const s of[-1,1]){c.beginPath();for(let i=0;i<=60;i++){const q=at(P,len*i/60),X=q.x-Math.sin(q.a)*r*.6*s,Y=q.y+Math.cos(q.a)*r*.6*s;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}};
 g.ground=c=>{meadow(c,VW,VH);for(const n of nodes)n.e.forEach(e=>rail(c,e));rail(c,lead);
  const T0=port?[[.1,.12],[.9,.14],[.08,.42],[.93,.4]]:[[.24,.17],[.34,.12],[.1,.86],[.22,.9],[.3,.88]];for(const[x,y]of T0)if(port?x>.5||y>.3:x>.2||y<.5)tree(c,x*VW,y*VH+(port?20:0),M*.05)};
 g.step=dt=>{g.since+=dt;g.smoke=g.smoke.filter(s=>(s.t+=dt)<1);g.bob=g.bob.map(b=>Math.max(0,b-dt));
  const gap=l.p>1?l.t*.36:.6;if(plan.length&&g.tr.length<l.p&&g.since>gap){const q=plan.shift(),P=mkPath();addPts(P,lead);g.tr.push({...q,P,s:r*3.200,node:0,sm:0});g.since=0;sfx.toot()}
  for(const n of nodes)n.puls=0;
  for(const t of g.tr){const end=t.P.c[t.P.c.length-1];
   if(t.node!=null){const n=nodes[t.node],good=inn(n.k[n.dir]).includes(t.d);if((l.wait||t.tries)&&!good&&end-t.s<sr+r*1.700){n.puls=1;t.stop=(t.stop||0)+dt;if(t.stop>5){t.stop=.01;sfx.toot()}continue}}
   t.stop=0;let v=per;if(t.node==null&&end-t.s<M*.12)v*=.65;t.s+=v*dt;t.sm+=dt;if(t.sm>.4){t.sm=0;const q=at(t.P,t.s);g.smoke.push({x:q.x,y:q.y,t:0})}
   if(t.s>=end){if(t.node!=null){const n=nodes[t.node],k=n.k[n.dir];addPts(t.P,n.e[n.dir]);t.node=k[0]=='n'?+k.slice(1):null;t.to=t.node==null?+k:null}
    else{t.out=1;if(t.to==t.d){g.done++;g.bob[t.d]=1.200;sfx.home();{const q=at(t.P,Math.max(.1,t.s-r*2.7)),z=g.st[t.d];FX.fly((c,x,y,u)=>face(c,kinds[t.d],x,y,r*(1+Math.sin(u*Math.PI)*.4),0,{joy:1}),q.x,q.y,z[0],z[1],.6,()=>{FX.burst(z[0],z[1]-hr,'heart',10);FX.burst(z[0],z[1]-hr,'star',10)});FX.punch()}feel('joy',1.2);if(g.done%3==2&&g.done<l.n)say(w('ok'))}else{g.err++;sfx.no();FX.shake(.7);{const z=g.st[t.to];FX.burst(z[0],z[1],'puff',8,.6)}feel('sad',2.5);say(w('lost'));plan.unshift({d:t.d,tries:1});g.since=-.8}}}}
  g.tr=g.tr.filter(t=>!t.out);
  if(!g.over&&!plan.length&&!g.tr.length)g.over=1.300;if(g.over&&(g.over-=dt)<=0){g.over=Infinity;win(g.err<=(l.n>6?1:0),g.err>=l.n/2)}};
 g.draw=(c,t)=>{
  for(const n of nodes){const e=n.e[n.dir];c.strokeStyle='rgba(255,212,59,.85)';c.lineWidth=r*.55;c.lineCap='round';c.setLineDash([r*.9,r*1.100]);c.lineDashOffset=-t*r*2;c.beginPath();e.slice(0,34).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();c.setLineDash([])}
  for(const s of g.smoke){c.fillStyle='rgba(255,255,255,'+(1-s.t)*.6+')';c.beginPath();c.arc(s.x,s.y-s.t*r*2,r*(.35+s.t*.7),0,T);c.fill()}
  for(const n of nodes){const[x,y]=n.p,a=port?Math.PI/2+(n.dir?-.75:.75):n.dir?.75:-.75,k=(n.puls?1+Math.sin(t*7)*.12:1)*(now-n.hit<.5?.7+.3*spring((now-n.hit)*2):1);c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='rgba(20,50,20,.25)';c.beginPath();c.arc(sr*.08,sr*.14,sr,0,T);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,0,sr,0,T);c.fill();c.fillStyle='#ffd43b';c.beginPath();c.arc(0,0,sr*.86,0,T);c.fill();
   n.sh=n.sh==null?a:n.sh+(a-n.sh)*.25;c.rotate(n.sh);c.strokeStyle='#17302a';c.lineWidth=sr*.2;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(-sr*.45,0);c.lineTo(sr*.45,0);c.moveTo(sr*.12,-sr*.36);c.lineTo(sr*.48,0);c.lineTo(sr*.12,sr*.36);c.stroke();c.restore()}
  for(const q of g.tr){const h=at(q.P,q.s),b=at(q.P,Math.max(.1,q.s-r*2.700));car(c,b,r,kinds[q.d],0);car(c,h,r,kinds[q.d],1);face(c,kinds[q.d],b.x,b.y,r*.95,q.tries)}
  g.st.forEach((q,i)=>house(c,kinds[i],q[0]+(port?0:hr*.35),q[1]+(port?hr*.2:0),hr,g.bob[i]>0?-Math.abs(Math.sin(g.bob[i]*9))*hr*.3:0));
  g.bob.forEach((b,i)=>{if(b>0){c.fillStyle='#e23d4b';heart(c,g.st[i][0],g.st[i][1]-hr*1.500,hr*.3)}});
  /* туннель */
  c.save();c.translate(...tun);if(port)c.rotate(Math.PI/2);const R=M*.115;c.fillStyle='#5f9d4a';c.beginPath();c.moveTo(-R*3,-R*1.300);c.quadraticCurveTo(R*.5,-R*1.500,R*.55,-R*.6);c.lineTo(R*.55,R*.6);c.quadraticCurveTo(R*.5,R*1.500,-R*3,R*1.300);c.fill();c.fillStyle='#9aa39b';rr(c,R*.2,-R*.85,R*.5,R*1.700,R*.14);c.fillStyle='#7d8780';for(let i=0;i<4;i++)rr(c,R*.25,-R*.78+i*R*.41,R*.4,R*.32,R*.07);c.restore();
  g.tot=l.n;bar(c,g)};
 g.tap=(x,y)=>{let b=null,bd=sr*1.700;for(const n of nodes){const d=Math.hypot(n.p[0]-x,n.p[1]-y);if(d<bd){bd=d;b=n}}if(b){b.dir^=1;b.hit=now;sfx.click();FX.ring(b.p[0],b.p[1],.12);FX.burst(b.p[0],b.p[1],'spark',7,.6)}};
 return g}


/* Девять игр поверх общего каркаса. Каждая игра: ground (фон), draw, tap, auto (верный ход: для подсказки и тестов). */
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},range=n=>[...Array(n).keys()];
const area=()=>{const p=VH>VW,s=Math.max(80,M*.24);return p?{x:16,y:84,w:VW-32,h:VH-84-M*.27,p}:{x:s,y:60,w:VW-2*s,h:VH-78,p}};
const line2=(c,co,wd,f)=>{c.strokeStyle=co;c.lineWidth=wd;c.lineCap=c.lineJoin='round';c.beginPath();f();c.stroke()},disc=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,T);c.fill()};
function bar(c,g){c.save();if(g.kind=='mech'&&VW<500)c.translate(-34,0);const q=Math.min(M*.02,(VW-190)/g.tot/2.5),w=g.tot*q*2.5+q*1.6;c.fillStyle='rgba(255,250,242,.86)';c.beginPath();c.roundRect(VW/2-w/2,36-q*1.6,w,q*3.2,q*1.6);CP.fill.call(c);g.pop=g.pop||[];for(let i=0;i<g.tot;i++){if(i<g.done&&!g.pop[i])g.pop[i]=now;const u=g.pop[i]?spring(Math.min(1,(now-g.pop[i])*1.8)):0;c.save();c.translate(VW/2+(i-(g.tot-1)/2)*q*2.5,36);c.fillStyle='rgba(150,130,175,.25)';starPath(c,q);CP.fill.call(c);if(u>0){c.scale(u,u);c.fillStyle='#ffc94f';starPath(c,q*1.15);c.fill()}c.restore()}c.restore()}
function mk(o){const g=Object.assign({err:0,over:0,done:0,idle:0,bad:0,busy:0,slack:1,fx:[],wait:[]},o),st=g.step,dr=g.draw,tp=g.tap;
 g.later=(s,f)=>{g.busy=Math.max(g.busy,s+.05);g.wait.push({s,f})};
 g.yes=(x,y)=>{g.done++;g.bad=0;g.idle=0;sfx.eat(g.done%5);feel('joy',1);FX.burst(x,y,'star',9);FX.ring(x,y,.14);FX.punch();if(g.done>=g.tot)g.over=1.4;else if(g.done%4==3)say(w('ok'))};
 g.no=(x,y,k)=>{FX.shake(.7);if(x)FX.burst(x,y,'puff',7,.5);g.err++;g.bad++;g.idle=0;sfx.no();feel('sad',2);if(k||g.err%2)say(w(k||'oops'))};
 g.step=dt=>{g.idle+=dt;g.busy=Math.max(0,g.busy-dt);for(const q of g.wait)q.s-=dt;const due=g.wait.filter(q=>q.s<=0);g.wait=g.wait.filter(q=>q.s>0);due.forEach(q=>q.f());for(const f of g.fx)f.t+=dt;g.fx=g.fx.filter(f=>f.t<1);if(st)st(dt);if(g.over&&(g.over-=dt)<=0){g.over=Infinity;win(g.err<=g.slack,g.err>=Math.max(3,g.tot*.6))}};
 g.draw=(c,t)=>{dr(c,t);for(const f of g.fx){c.globalAlpha=1-f.t;c.fillStyle='#e23d4b';heart(c,f.x,f.y-f.t*M*.13,M*.045);c.globalAlpha=1}if(g.thumb)return;
  bar(c,g);
  if((g.bad>1||g.idle>9)&&!g.over&&!g.busy){const p=g.auto();if(p)line2(c,'#ffd43b',M*.014,()=>c.arc(p.x,p.y,(p.r||M*.09)*(1+Math.sin(t*6)*.1),0,T))}};
 g.tap=(x,y)=>{if(g.over||g.busy>0)return;tp(x,y)};return g}
const near=(L,x,y,r)=>{let b=null,d0=r;L.forEach((p,i)=>{const d=Math.hypot(p.x-x,p.y-y);if(d<d0){d0=d;b=i}});return b};
const PR=[];function knob(c,x,y,r,co,d){const p=PR.find(p=>now-p.t<.3&&Math.hypot(p.x-x,p.y-y)<r*1.3),k=p?r*.1*(1-(now-p.t)/.3):0;c.fillStyle='rgba(60,50,90,.26)';c.beginPath();c.ellipse(x,y+r*.42,r*.98,r*.8,0,0,T);c.fill();c.fillStyle=css(mixc(hexc(co),[90,60,110],.35)).replace(/rgb\((\d+),(\d+),(\d+)\)/,(m,a,b,g)=>'#'+[a,b,g].map(v=>(+v).toString(16).padStart(2,'0')).join(''));c.beginPath();c.arc(x,y+r*.14,r,0,T);c.fill();c.fillStyle=co;c.beginPath();c.arc(x,y+k,r,0,T);c.fill();c.save();c.translate(x,y+k);line2(c,d.w||'#4a3f5c',r*.2,()=>d.f(c,r));c.restore()}

/* ---------- 1. Огоньки: место в памяти ---------- */
const L_LIGHT=[{c:2,r:2,n:1},{c:3,r:2,n:2},{c:3,r:2,n:3},{c:3,r:3,n:3},{c:3,r:3,n:4},{c:4,r:3,n:4},{c:4,r:3,n:5},{c:4,r:4,n:6}];
function Lights(lv){const l=L_LIGHT[lv],A=area(),n=l.r,m=l.c,cols=A.p?Math.min(n,m):m,rows=A.p?Math.max(n,m):n,s=Math.min(A.w/(cols+.7),(A.h-M*.03)/(rows+1.35)),W0=(cols+.4)*s,H0=(rows+.45)*s,x0=VW/2-W0/2,y0=A.y+A.h-H0,C=range(cols*rows).map(i=>({x:x0+s*(.7+i%cols),y:y0+s*(.65+(i/cols|0))}));
 let lit,found,show=0,wr={};const fresh=()=>{lit=mix(range(C.length)).slice(0,l.n);found=[];show=1.7+l.n*.35;g.busy=show};
 const g=mk({kind:'light',tot:l.n*3,ground(c){c.fillStyle=lin(c,0,0,0,VH,'#2f3d5c','#4a5a7c','#8a86a0','#c9a99c');c.fillRect(0,0,VW,VH);glow(c,VW*.86,M*.26,M*.4,'255,240,200',.55);hills(c,VW,VH,VH*.66,VH*.06,'#4f6078','#46566e',2);hills(c,VW,VH,VH*.8,VH*.05,'#3f5a5c','#37504f',5);for(const[x,q]of[[.05,.09],[.13,.07],[.9,.1],[.97,.08]])pine(c,x*VW,VH*.8,M*q);
   c.fillStyle='rgba(60,45,90,.3)';c.beginPath();c.ellipse(VW/2,y0+H0+4,W0*.62,s*.2,0,0,T);c.fill();c.fillStyle='#7d4a42';rr(c,x0+W0*.72,y0-s*.95,s*.3,s*.7,s*.05);c.fillStyle='#c9a285';rr(c,x0,y0,W0,H0+30,s*.12);for(let k=0;k<26;k++){c.fillStyle='rgba(110,60,45,.16)';c.fillRect(x0+((k*.37)%1)*(W0-s*.3),y0+((k*.61)%1)*H0,s*.26,s*.08)}c.fillStyle='#8a4f45';c.beginPath();c.moveTo(x0-s*.28,y0+s*.08);c.quadraticCurveTo(x0+s*.1,y0-s*.3,x0+s*.3,y0-s*.68);c.lineTo(x0+W0-s*.3,y0-s*.68);c.quadraticCurveTo(x0+W0-s*.1,y0-s*.3,x0+W0+s*.28,y0+s*.08);c.closePath();c.fill();for(let q=0;q<3;q++)for(let u=0;u<=cols*3;u++){c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=s*.025;c.beginPath();c.arc(x0+W0*(u/(cols*3)),y0-s*(.05+q*.2),s*.1,0,Math.PI);CP.stroke.call(c)}},
  step(dt){show-=dt;for(const k in wr)wr[k]-=dt;C.forEach((p,i)=>{const on=found.includes(i)||(show>.15&&lit.includes(i));p.o=(p.o||0)+((on?1:0)-(p.o||0))*(1-Math.exp(-dt*11))});if(Math.random()<dt*1.6)FX.p.push({k:'puff',x:x0+W0*.72+s*.15,y:y0-s,vx:M*.02,vy:-M*.07,g:0,t:0,l:2.4,r:M*.02,q:0,w:0,c:'#fff'})},
  draw(c,t){const mx=VW*.86,my=M*.26,R=M*.09,mh=now-(g.moon||-9)<1;c.save();c.translate(mx,my);if(mh)c.rotate(Math.sin((now-g.moon)*14)*.2);c.rotate(-.35);c.fillStyle='#efe3bd';c.beginPath();c.arc(0,0,R,-Math.PI*.5,Math.PI*.5);c.quadraticCurveTo(R*.75,0,0,-R);c.fill();c.restore();
   const kx=x0+W0*(.35+Math.sin(t*.25)*.2);c.save();c.beginPath();c.rect(0,0,VW,y0-s*.66);c.clip();face(c,8,kx,y0-s*.95,s*.26,0,{flip:Math.cos(t*.25)<0});c.restore();
   C.forEach((p,i)=>{const o=p.o||0,h=s*.34;c.fillStyle='#fffaf2';rr(c,p.x-h-s*.06,p.y-h-s*.06,h*2+s*.12,h*2+s*.12,s*.1);c.fillStyle=o>.05?'#ecc060':'#3d4c6b';rr(c,p.x-h,p.y-h,h*2,h*2,s*.06);if(o>.05){glow(c,p.x,p.y,h*2.6,'255,226,140',o*.5);c.save();c.beginPath();c.rect(p.x-h,p.y-h,h*2,h*2);c.clip();face(c,(i*3+l.n)%10,p.x,p.y+h*(1.7-1.6*o),h*.74,0,{joy:found.includes(i)});c.restore()}
     if(wr[i]>0){const w=Math.sin(wr[i]*30)*s*.03;c.save();c.translate(w,0)}for(const q of[-1,1]){const W1=h*(1-o*.82);c.fillStyle='#6f8f8a';rr(c,q<0?p.x-h-s*.02:p.x+h-W1+s*.02,p.y-h,W1,h*2,s*.05);c.fillStyle='rgba(80,80,130,.18)';for(let k=0;k<4;k++)c.fillRect(q<0?p.x-h+W1*.18:p.x+h-W1*.82,p.y-h*.72+k*h*.42,W1*.64,h*.14)}if(wr[i]>0){c.restore();c.fillStyle='#6d5a86';c.font='800 '+h*.7+'px Nunito,sans-serif';c.textAlign='center';c.fillText('z z z',p.x+Math.sin(t*3)*h*.1,p.y+h*.1-(1.2-wr[i])*h)}
     c.fillStyle='#fffaf2';rr(c,p.x-h-s*.1,p.y+h+s*.02,h*2+s*.2,s*.09,s*.04)})},
  tap(x,y){if(Math.hypot(x-VW*.86,y-M*.26)<M*.12){g.moon=now;tone(520,0,.2,.06);tone(780,.12,.3,.06);FX.burst(x,y,'star',8);return}const i=near(C,x,y,s*.62);if(i==null||found.includes(i))return;if(lit.includes(i)){found.push(i);g.yes(C[i].x,C[i].y);if(found.length==l.n&&g.done<g.tot)g.later(1.1,fresh)}else{wr[i]=1.2;g.no(C[i].x,C[i].y);if(g.bad==2){show=1.3;g.busy=1.3}}},
  auto(){const i=lit.find(i=>!found.includes(i));return i==null?null:{...C[i],r:s*.5}}});fresh();return g}

/* ---------- 2. Самолётики: не отвлекаться на соседей ---------- */
const L_PLANE=[{k:3,d:2,mix:0,red:1},{k:3,d:2,mix:.6,red:1},{k:5,d:2,mix:.6,red:1},{k:3,d:2,mix:.6},{k:5,d:2,mix:.6},{k:5,d:4,mix:.6,red:1},{k:5,d:4,mix:.7}];
function plane(c,x,y,r,a,co,dk){c.save();c.translate(x+r*.1,y+r*.22);c.rotate(a);c.fillStyle='rgba(20,60,110,.18)';c.beginPath();c.moveTo(r,0);c.lineTo(-r*.8,-r*.75);c.lineTo(-r*.8,r*.75);c.fill();c.restore();c.save();c.translate(x,y);c.rotate(a);c.fillStyle=co;c.beginPath();c.moveTo(r,0);c.lineTo(-r*.8,-r*.75);c.lineTo(-r*.45,0);c.lineTo(-r*.8,r*.75);c.fill();c.fillStyle=dk;c.beginPath();c.moveTo(r,0);c.lineTo(-r*.8,r*.18);c.lineTo(-r*.45,0);c.lineTo(-r*.8,-r*.18);c.fill();c.restore()}
function Planes(lv){const l=L_PLANE[lv],A=area(),ang=[Math.PI,0,-Math.PI/2,Math.PI/2],B=l.d==2?[0,1]:[0,2,3,1],br=Math.min(M*.1,A.w/B.length*.42),r=Math.min(M*.085,A.w/l.k*.4),cy=A.y+A.h*.36,by=A.y+A.h-br*1.15,P=B.map((d,i)=>({x:VW/2+(i-(B.length-1)/2)*Math.min(br*2.9,A.w/B.length),y:by,d}));let dir,side,off=0,go=0;
 const fresh=()=>{dir=Math.random()*l.d|0;side=Math.random()<l.mix?any(range(l.d).filter(d=>d!=dir)):dir;off=1;go=0};
 const g=mk({kind:'plane',tot:l.d==2?8:9,ground(c){c.fillStyle=lin(c,0,0,0,VH,'#9fc0d3','#cbdadd','#eee2cd');c.fillRect(0,0,VW,VH);glow(c,VW*.14,VH*.2,M*.5,'255,246,214',.8);hills(c,VW,VH,VH*.9,VH*.04,'#c5dcc0','#a9cdb4',3);vignette(c,VW,VH)},
  step(dt){off=Math.max(0,off-dt*2.4);if(go){go+=dt*2.4;if(Math.random()<dt*30)FX.p.push({k:'puff',x:VW/2+Math.cos(ang[dir])*go*go*VW*.5-Math.cos(ang[dir])*r,y:cy+Math.sin(ang[dir])*go*go*VW*.5,vx:0,vy:0,g:0,t:0,l:.7,r:r*.22,q:0,w:0,c:'#fff'})}},
  draw(c,t){for(let i=0;i<l.k;i++){const mid=i==(l.k-1)/2,d=mid?dir:side,f=go*go*VW*.5,x=VW/2+(i-(l.k-1)/2)*r*2.35+Math.cos(ang[d])*(f-off*VW*.4),y=cy+Math.sin(ang[d])*(f-off*VH*.4)+Math.sin(t*2+i)*r*.08;plane(c,x,y,r*(1+Math.sin(t*3+i)*.02),ang[d]+Math.sin(t*1.8+i*2)*.05,mid&&l.red?'#ff6a5d':'#ffffff',mid&&l.red?'#d24a48':'#c3cfe6')}
   for(const p of P)knob(c,p.x,p.y,br,'#ffd43b',{f(c,r){c.rotate(ang[p.d]);c.moveTo(-r*.45,0);c.lineTo(r*.45,0);c.moveTo(r*.1,-r*.36);c.lineTo(r*.47,0);c.lineTo(r*.1,r*.36)}})},
  tap(x,y){const i=near(P,x,y,br*1.45);if(i==null)return;if(P[i].d==dir){g.yes(VW/2,cy);go=.01;if(g.done<g.tot)g.later(.8,fresh)}else g.no()},
  auto(){const p=P.find(p=>p.d==dir);return{...p,r:br*1.1}}});fresh();return g}

/* ---------- 3. Мышка и сыр: спланировать дорогу ---------- */
const L_MOUSE=[{w:4,c:0,m:4},{w:7,c:0,m:6},{w:4,c:1,m:5},{w:6,c:1,m:6},{w:5,c:2,m:6},{w:7,c:2,m:7},{w:6,c:3,m:7}];
function Mouse(lv){const l=L_MOUSE[lv],A=area(),nx=A.p?4:6,ny=A.p?6:4,s=Math.min(A.w/nx,A.h/ny),x0=VW/2-nx*s/2,y0=A.y+(A.h-ny*s)/2,N=nx*ny,XY=i=>({x:x0+s*(i%nx+.5),y:y0+s*((i/nx|0)+.5)});let wall,cats,st,goal,pos,tm,vis;
 const nb=i=>{const x=i%nx,y=i/nx|0,o=[];if(x)o.push(i-1);if(x<nx-1)o.push(i+1);if(y)o.push(i-nx);if(y<ny-1)o.push(i+nx);return o};
 const hit=(a,b,t)=>cats.some(q=>{const u=q[(t-1)%4],v=q[t%4];return v==b||(u==b&&v==a)});
 const solve=(p,t)=>{const seen={},Q=[[p,t%4,null,0]];while(Q.length){const[i,k,f,n]=Q.shift();if(i==goal)return{f,n};for(const j of nb(i)){const K=j*4+(k+1)%4;if(wall.has(j)||seen[K]||hit(i,j,k+1))continue;seen[K]=1;Q.push([j,(k+1)%4,f==null?j:f,n+1])}}return null};
 const fresh=()=>{for(let tr=0;tr<4000;tr++){const f=range(N),a=f.filter(i=>A.p?i<nx:i%nx==0),b=f.filter(i=>A.p?i>=N-nx:i%nx==nx-1);st=any(a);goal=any(b);wall=new Set(mix(f.filter(i=>i!=st&&i!=goal)).slice(0,l.w));cats=[];for(let q=0;q<60&&cats.length<l.c;q++){const m=any(f),d=any([1,nx]),z=[m-d,m,m+d];if(!nb(m).includes(z[0])||!nb(m).includes(z[2])||z.some(i=>wall.has(i)||i==st||i==goal||nb(st).includes(i)||cats.some(k=>k.includes(i))))continue;cats.push([z[0],z[1],z[2],z[1]])}if(cats.length<l.c)continue;const r=solve(st,0);if(r&&r.n>=l.m)break}pos=st;tm=0;vis={m:XY(st),c:cats.map(q=>XY(q[0]))}};
 const g=mk({kind:'mouse',tot:3,ground(c){meadow(c,VW,VH)},
  step(dt){const k=1-Math.exp(-dt*10),mv=(a,b)=>{a.x+=(b.x-a.x)*k;a.y+=(b.y-a.y)*k};mv(vis.m,XY(pos));cats.forEach((q,i)=>mv(vis.c[i],XY(q[tm%4])))},
  draw(c,t){c.fillStyle='rgba(30,70,30,.25)';rr(c,x0-6,y0-2,nx*s+16,ny*s+14,s*.2);for(let i=0;i<N;i++){const p=XY(i);c.fillStyle=(i%nx+(i/nx|0))%2?'#fbf0d2':'#f3e3c0';rr(c,p.x-s*.485,p.y-s*.485,s*.97,s*.97,s*.14)}
   cats.forEach(q=>{const a=XY(q[0]),b=XY(q[2]);c.setLineDash([1,s*.22]);line2(c,'#c98f5a',s*.09,()=>{c.moveTo(a.x,a.y);c.lineTo(b.x,b.y)});c.setLineDash([]);const n=XY(q[(tm+1)%4]);line2(c,'rgba(200,60,40,.55)',s*.05,()=>c.arc(n.x,n.y,s*.4,0,T))});
   for(const i of wall){const p=XY(i),w=now-(g.bump==i?g.bt:-9)<.4?Math.sin(now*40)*.04:0;bush(c,p.x+w*s,p.y+s*.06,s*1.02);if(i%3==0)bloom(c,p.x+(.15+w)*s,p.y-s*.12,s*.07,'#fbc4d6')}
   const q=XY(goal);glow(c,q.x,q.y,s*(.75+Math.sin(t*3)*.08),'255,240,170',.8);c.save();c.translate(q.x,q.y+Math.sin(t*2.4)*s*.04);c.rotate(Math.sin(t*1.7)*.08);c.scale(s,s);c.fillStyle='#ffc62b';c.beginPath();c.moveTo(-.36,.05);c.lineTo(.34,-.27);c.lineTo(.36,.05);c.fill();c.fillStyle='#f0a800';c.fillRect(-.36,.05,.72,.23);for(const[a,b,r]of[[-.15,.16,.06],[.14,.17,.07],[.15,-.07,.05]])disc(c,a,b,r,'#d98a00');c.restore();
   vis.c.forEach(p=>{c.fillStyle='rgba(60,50,80,.3)';c.beginPath();c.ellipse(p.x,p.y+s*.33,s*.32,s*.1,0,0,T);c.fill();{const q=cats[vis.c.indexOf(p)],to=XY(q[(tm+1)%4]);face(c,8,p.x,p.y-s*.03,s*.36,0,{flip:to.x<p.x-1||(Math.abs(to.x-p.x)<2&&q[0]%2)})}});if(!g.over&&!g.busy)for(const j of nb(pos))if(!wall.has(j)){const p=XY(j);disc(c,p.x,p.y,s*.07,'#b7a8c4')}const G0=XY(pos),hp=Math.min(1,Math.hypot(G0.x-vis.m.x,G0.y-vis.m.y)/s);c.fillStyle='rgba(60,50,80,.3)';c.beginPath();c.ellipse(vis.m.x,vis.m.y+s*.3,s*(.28-hp*.08),s*.09,0,0,T);c.fill();c.save();c.translate(vis.m.x,vis.m.y-Math.sin(hp*Math.PI)*s*.35);if(Math.abs(G0.x-vis.m.x)>2)g.fl=G0.x<vis.m.x;face(c,9,0,-s*.12,s*.36,0,{flip:g.fl});c.restore()},
  tap(x,y){const p=XY(pos),dx=x-p.x,dy=y-p.y;if(Math.hypot(dx,dy)<s*.35)return;const h=Math.abs(dx)>Math.abs(dy),j=pos+(h?Math.sign(dx):Math.sign(dy)*nx);g.idle=0;if(!nb(pos).includes(j)||wall.has(j)){tone(200,0,.08,.08);if(nb(pos).includes(j)){g.bump=j;g.bt=now;const p=XY(j);FX.burst(p.x,p.y,'leaf',7,.6)}return}tm++;const bad=hit(pos,j,tm);pos=j;if(bad){g.no(XY(j).x,XY(j).y,'caught');g.later(.9,()=>{pos=st;tm=0})}else if(j==goal){const q=XY(goal);g.yes(q.x,q.y);if(g.done<g.tot)g.later(1.2,fresh)}else sfx.click()},
  auto(){const r=solve(pos,tm);if(!r||r.f==null)return{...XY(st),r:s*.45};return{...XY(r.f),r:s*.45}}});fresh();return g}

/* ---------- игрушки ---------- */
const TOY=['#e23d4b','#3f8fd8','#ffc928','#4aa35a','#f07a34','#ff8fb3','#7c6bd6','#2bb3a3','#d95f8b','#ffb347','#5a8bd0','#c8602b'];
function toy(c,k,x,y,r,col){const m=col||TOY[k],e=(X,Y,a,b=a,f)=>{if(f)c.fillStyle=f;c.beginPath();c.ellipse(X,Y,a,b,0,0,T);c.fill()},poly=(f,...p)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill()},box=(f,...a)=>{c.fillStyle=f;rr(c,...a)};c.save();c.translate(x,y);c.scale(r,r);e(0,.92,.75,.1,'rgba(30,30,50,.15)');
 [()=>{e(0,0,.85,.85,m);c.fillStyle='#fff';c.beginPath();c.moveTo(0,-.85);c.quadraticCurveTo(.5,0,0,.85);c.quadraticCurveTo(-.5,0,0,-.85);c.fill();e(-.35,-.4,.15,.1,'rgba(255,255,255,.6)')},
  ()=>{box(m,-.95,-.1,1.9,.6,.2);box(m,-.5,-.6,1,.65,.2);box('#dff3ff',-.38,-.45,.33,.36,.06);box('#dff3ff',.05,-.45,.33,.36,.06);for(const s of[-.52,.52]){e(s,.5,.25,.25,'#2b2f36');e(s,.5,.11,.11,'#cfd6dc')}e(.86,.12,.08,.1,'#fff3a8')},
  ()=>{e(.05,.35,.85,.5,m);e(-.4,-.35,.42,.42);poly(m,.6,.2,1.02,-.2,.85,.5);poly('#f0752b',-.78,-.42,-1.1,-.25,-.75,-.15);e(-.48,-.42,.07,.08,'#1d2430');e(.2,.32,.38,.22,'#f3b33f')},
  ()=>{poly(m,-.9,.25,.9,.25,.55,.8,-.55,.8);box('#7a4f2c',-.05,-.9,.1,1.15,.03);poly('#fff',.12,-.85,.12,.1,.8,.1);poly('#ffd43b',-.12,-.6,-.12,.1,-.62,.1)},
  ()=>{box(m,-.75,-.35,1.5,1.1,.12);e(0,-.35,.75,.26,'#fff6df');line2(c,'#fff',.07,()=>{for(let i=0;i<5;i++)c.lineTo(-.7+i*.35,i%2?.68:-.02)});line2(c,'#7a4f2c',.09,()=>{c.moveTo(-.15,-.4);c.lineTo(.55,-.95);c.moveTo(.1,-.35);c.lineTo(-.55,-.95)})},
  ()=>{line2(c,'#6b7785',.04,()=>{c.moveTo(0,.45);c.quadraticCurveTo(.2,.65,0,.9)});e(0,-.2,.62,.72,m);poly(m,-.12,.6,.12,.6,0,.45);e(-.25,-.45,.13,.2,'rgba(255,255,255,.55)')},
  ()=>{poly('#ffd43b',-.45,.45,-.15,.95,0,.6,.15,.95,.45,.45);c.fillStyle=m;c.beginPath();c.moveTo(0,-1);c.quadraticCurveTo(.55,-.4,.36,.55);c.lineTo(-.36,.55);c.quadraticCurveTo(-.55,-.4,0,-1);c.fill();poly('#e23d4b',-.36,.1,-.75,.65,-.34,.55);poly('#e23d4b',.36,.1,.75,.65,.34,.55);e(0,-.2,.2,.2,'#dff3ff')},
  ()=>{c.fillStyle=m;c.beginPath();c.arc(0,0,.9,Math.PI,0);c.quadraticCurveTo(.68,-.2,.45,0);c.quadraticCurveTo(.22,-.2,0,0);c.quadraticCurveTo(-.22,-.2,-.45,0);c.quadraticCurveTo(-.68,-.2,-.9,0);c.fill();line2(c,'#7a4f2c',.09,()=>{c.moveTo(0,0);c.lineTo(0,.7);c.arc(-.15,.7,.15,0,Math.PI)})},
  ()=>{c.fillStyle=m;c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,R=i%2?.42:.95;c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.fill()},
  ()=>{box(m,-.8,-.25,1.6,1.1,.1);box('#e23d4b',-.13,-.25,.26,1.1,0);box('#e23d4b',-.9,-.42,1.8,.3,.08);e(-.28,-.62,.28,.18);e(.28,-.62,.28,.18);e(0,-.55,.12,.12,'#b3261e')},
  ()=>{c.fillStyle=m;c.beginPath();c.moveTo(-.55,.6);c.quadraticCurveTo(-.5,-.75,0,-.8);c.quadraticCurveTo(.5,-.75,.55,.6);c.fill();box('#ffd43b',-.72,.52,1.44,.2,.1);e(0,.82,.15,.12,'#ffb347');e(0,-.85,.13,.13,'#ffd43b')},
  ()=>{line2(c,'#7a4f2c',.05,()=>{c.moveTo(0,.4);c.quadraticCurveTo(.5,.6,.1,.95)});poly(m,0,-.95,.62,-.3,0,.45,-.62,-.3);poly('#ffd43b',0,-.95,.62,-.3,0,-.3);poly('#ffd43b',0,.45,-.62,-.3,0,-.3);poly('#e23d4b',.3,.6,.55,.45,.55,.75);poly('#3f8fd8',.3,.6,.08,.48,.08,.76)}][k]();c.restore()}
function card(c,x,y,r,back){c.fillStyle='rgba(20,30,70,.22)';rr(c,x-r+r*.06,y-r*1.12+r*.12,r*2,r*2.24,r*.22);c.fillStyle=back?'#5f7d8c':'#fffdf8';rr(c,x-r,y-r*1.12,r*2,r*2.24,r*.22);if(back){c.fillStyle='#9d8fe8';for(let i=0;i<9;i++){c.save();c.translate(x+(i%3-1)*r*.55,y+((i/3|0)-1)*r*.62);c.fillStyle='#a9bfc6';starPath(c,r*.18);c.fill();c.restore()}}}

/* ---------- 4. Такая же?: сравнить с прошлой картинкой ---------- */
const L_SAME=[{k:2,s:3,n:7},{k:2,s:6,n:8},{k:1,s:3,n:7},{k:1,s:5,n:8},{k:1,s:8,n:9},{k:1,s:6,n:9,col:1},{k:1,s:9,n:10,col:1}];
function Same(lv){const l=L_SAME[lv],A=area(),r=Math.min(M*.17,A.w*.2,A.h*.24),cy=A.y+A.h*.36,br=Math.min(M*.1,A.h*.15),by=A.y+A.h-br*1.1,B=[{x:VW/2-br*1.7,y:by,v:1},{x:VW/2+br*1.7,y:by,v:0}],ks=mix(range(12)),cs=['#e23d4b','#3f8fd8','#ffc928'],set=l.col?range(l.s).map(i=>[ks[i/3|0],cs[i%3]]):range(l.s).map(i=>[ks[i]]);let a=any(range(l.s)),b=null,anim=0,peep=0;
 const next=()=>{if(b!=null)a=b;b=Math.random()<.45?a:any(range(l.s).filter(i=>i!=a));anim=1;peep=0};
 const g=mk({kind:'same',tot:l.n,ground(c){c.fillStyle=lin(c,0,0,0,VH,'#efe3cc','#e6d3b6','#d9bf9f');c.fillRect(0,0,VW,VH);for(let y=0;y<VH;y+=M*.09){c.fillStyle='rgba(120,90,60,.05)';c.fillRect(0,y,VW,M*.045)}glow(c,VW/2,A.y+A.h*.36,M*.6,'255,250,235',.7);vignette(c,VW,VH)},
  step(dt){anim=Math.max(0,anim-dt*3);peep-=dt},
  draw(c,t){const xa=VW/2-r*1.25,xb=VW/2+r*1.25,one=b==null,T1=(i,x)=>toy(c,set[i][0],x,cy,r*.66,set[i][1]);const show=one||l.k==2||peep>0;card(c,one?VW/2:xa,cy,r,!show);if(show)T1(a,one?VW/2:xa);if(!one){{const u=spring(1-anim),h=Math.max(.02,Math.abs(Math.cos((1-Math.min(1,u))*Math.PI*.5)));c.save();c.translate(xb+(1-u)*VW*.25,cy+Math.sin(t*2)*M*.004);c.rotate((1-u)*.5);c.scale(h,1);c.translate(-xb,-cy);card(c,xb,cy,r);T1(b,xb);c.restore()}
    for(const p of B)knob(c,p.x,p.y,br,p.v?'#3fae5c':'#ee5a4f',{w:'#fff',f(c,r){p.v?(c.moveTo(-r*.42,0),c.lineTo(-r*.1,r*.34),c.lineTo(r*.45,-r*.32)):(c.moveTo(-r*.34,-r*.34),c.lineTo(r*.34,r*.34),c.moveTo(r*.34,-r*.34),c.lineTo(-r*.34,r*.34))}})}},
  tap(x,y){const i=near(B,x,y,br*1.5);if(i==null||b==null)return;if(!!B[i].v==(a==b)){g.yes(VW/2+r*1.25,cy);if(g.done<g.tot)g.later(.6,next)}else{peep=1.8;g.no(VW/2+r*1.25,cy)}},
  auto(){return{...B[a==b?0:1],r:br*1.1}}});g.later(1.8,next);return g}

/* ---------- 5. Новая игрушка: помнить, что уже взято ---------- */
const L_TOYS=[{n:3},{n:4},{n:5},{n:6},{n:7},{n:8},{n:10}];
function Toys(lv){const l=L_TOYS[lv],A=area(),ks=mix(range(12));let got=[],on=ks.slice(0,2),P=[],an=1,sz=0;
 const lay=()=>{const m=on.length,cols=Math.max(2,Math.min(m,Math.round(Math.sqrt(m*A.w/A.h*1.05)))),rows=Math.ceil(m/cols);sz=Math.min(A.w/cols,A.h/rows,M*.36);on=mix(on);P=on.map((k,i)=>({k,x:VW/2+(i%cols-(Math.min(cols,m-(i/cols|0)*cols)-1)/2)*sz,y:A.y+A.h/2+((i/cols|0)-(rows-1)/2)*sz}));an=1};lay();
 const g=mk({kind:'toys',tot:l.n,ground(c){c.fillStyle=lin(c,0,0,0,VH,'#f0e2c6','#e3cba8');c.fillRect(0,0,VW,VH);for(let i=0;i*M*.13<VW;i+=2){c.fillStyle='rgba(255,255,255,.22)';c.fillRect(i*M*.13,0,M*.13,VH)}c.save();c.translate(VW*.7,-M*.1);c.rotate(.5);c.fillStyle=lin(c,0,0,0,VH*1.3,'rgba(255,252,225,.6)','rgba(255,252,225,0)');c.fillRect(-M*.12,0,M*.34,VH*1.4);c.restore();for(let i=0;i<=16;i++){const x=VW*i/16,y=M*.02+Math.sin(i/16*Math.PI*3)**2*M*.05;c.fillStyle=PAL[i%6];c.beginPath();c.moveTo(x-M*.025,y);c.lineTo(x+M*.025,y);c.lineTo(x,y+M*.06);c.fill()}c.fillStyle='#d9a985';c.fillRect(0,VH-M*.07,VW,M*.07);vignette(c,VW,VH)},
  step(dt){an=Math.max(0,an-dt*2.2)},
  draw(c,t){const ys=[...new Set(P.map(p=>p.y))];for(const y of ys){c.fillStyle='rgba(90,50,20,.25)';rr(c,A.x,y+sz*.45,A.w,sz*.08,4);c.fillStyle='#c9946c';rr(c,A.x-8,y+sz*.4,A.w+16,sz*.1,sz*.04)}P.forEach((p,i)=>{const q=spring(clamp((1-an)*1.5-i*.05,0,1)),h=now-(p.hit||-9)<.6?Math.sin((now-p.hit)/.6*Math.PI):0;if(q>0){c.save();c.translate(p.x,p.y+sz*.36-h*sz*.3);c.rotate(Math.sin(t*1.6+i*1.3)*.035+h*.25);c.scale(q*(1-h*.08),q*(1+h*.12));toy(c,p.k,0,-sz*.31,sz*.36);c.restore()}})},
  tap(x,y){const i=near(P,x,y,sz*.55);if(i==null)return;const p=P[i];p.hit=now;if(got.includes(p.k)){g.no(p.x,p.y,'took');return}got.push(p.k);g.yes(p.x,p.y);if(g.done<g.tot)g.later(.55,()=>{if(on.length<12)on.push(ks[on.length]);lay()})},
  auto(){const p=P.find(p=>!got.includes(p.k));return p&&{...p,r:sz*.45}}});return g}

/* ---------- 6. Лесные гости: кто был на прошлом экране ---------- */
const L_GUEST=[{k:2,n:5},{k:2,n:7},{k:2,n:9},{k:3,n:6},{k:3,n:8},{k:3,n:10}];
function Guests(lv){const l=L_GUEST[lv],A=area();let old=[],cur=[any(range(10))],ans=cur[0],up=0,P=[],R=0;
 const lay=()=>{const m=cur.length,s=Math.min(A.w/3,A.h*.62,M*.4);R=s*.34;P=cur.map((k,i)=>({k,x:VW/2+(i-(m-1)/2)*s,y:A.y+A.h*.5}));up=0};lay();
 const g=mk({kind:'guest',tot:l.n,ground(c){c.fillStyle=lin(c,0,0,0,VH*.7,'#ecd3b0','#f1e2c4','#dcd9c9');c.fillRect(0,0,VW,VH);glow(c,VW*.75,VH*.2,M*.55,'255,240,205',.9);hills(c,VW,VH,VH*.42,VH*.05,'#b3b9b4','#a5afaa',1);for(let i=0;i<11;i++)tree(c,VW*(i/10),VH*.5+(i%3)*6,M*.1,['#b9764a','#c79a4e','#a88a52'][i%3]);hills(c,VW,VH,A.y+A.h*.6,VH*.03,'#a9b87c','#869f6c',4);const r=seeded(9);for(let i=0;i<30;i++)tuft(c,r()*VW,A.y+A.h*(.72+r()*.3),M*.03,'#8cbd84');tree(c,VW*.03,VH*.6,M*.24,'#6b9468');tree(c,VW*.98,VH*.58,M*.26,'#b9764a');shroom(c,VW*.9,VH*.9,M*.05);vignette(c,VW,VH)},
  step(dt){up=Math.min(1,up+dt*2.6)},
  draw(c,t){for(const p of P){const q=spring(up);c.save();c.beginPath();c.rect(p.x-R*1.6,0,R*3.2,p.y+R*1.25);c.clip();face(c,p.k,p.x,p.y+(1-up*(2-up))*R*2.8+R*.1,R*1.15,0,{joy:p.k==ans&&g.fx.length});c.restore();const wb=(1-up)*Math.sin(now*24)*.05;bush(c,p.x+wb*R,p.y+R*1.55,R*3.1);bloom(c,p.x-R*.7,p.y+R*1.5,R*.13,'#fff');bloom(c,p.x+R*.5,p.y+R*1.65,R*.12,'#fbc4d6')}},
  tap(x,y){const i=near(P,x,y,R*1.6);if(i==null||up<1)return;if(P[i].k==ans){g.yes(P[i].x,P[i].y);FX.burst(P[i].x,P[i].y+R,'leaf',12);if(g.done<g.tot)g.later(.8,()=>{old=cur;ans=any(old);cur=mix([ans,...mix(range(10).filter(k=>!old.includes(k))).slice(0,l.k-1)]);lay();if(g.done==1)say(w('who'))})}else g.no()},
  auto(){const p=P.find(p=>p.k==ans);return{...p,r:R*1.3}}});return g}

/* ---------- 7. Почта: придумать удобный маршрут ---------- */
const L_POST=[{n:1,cap:1,cut:0},{n:2,cap:1,cut:0},{n:2,cap:2,cut:3},{n:2,cap:2,cut:3,f:3},{n:3,cap:3,cut:3,f:3},{n:3,cap:2,cut:4,f:2},{n:4,cap:2,cut:3,f:2},{n:4,cap:2,cut:4,f:0}];
function Post(lv){const l=L_POST[lv],A=area(),nx=A.p?3:4,ny=A.p?4:3,sx=(A.w-(l.f!=null?30:0))/nx,sy=A.h/ny,s=Math.min(sx,sy),N=12,XY=i=>({x:A.x+sx*(i%nx+.5),y:A.y+sy*((i/nx|0)+.56)});let E,pk,hs,kd,st0,pos,p,fuel,board=0,route=[],V,memo={},xtra=0;
 const adj=i=>{const o=[];for(const[a,b]of E){if(a==i)o.push(b);if(b==i)o.push(a)}return o},path=(a,b)=>{const pr={[a]:-1},Q=[a];while(Q.length){const i=Q.shift();if(i==b){const o=[];for(let j=b;j!=a;j=pr[j])o.unshift(j);return o}for(const j of adj(i))if(!(j in pr)){pr[j]=i;Q.push(j)}}return null};
 const arrive=(i,q)=>{q=[...q];q.forEach((v,k)=>{if(v==1&&hs[k]==i)q[k]=2});q.forEach((v,k)=>{if(!v&&pk[k]==i&&q.filter(z=>z==1).length<l.cap)q[k]=1});return q};
 const solve=(i,q)=>{const key=i+':'+q;if(memo[key])return memo[key];const seen={[key]:1},Q=[[i,q,null,0]];while(Q.length){const[a,z,f,n]=Q.shift();if(z.every(v=>v==2))return memo[key]={f,n};for(const b of adj(a)){const y=arrive(b,z),k=b+':'+y;if(!seen[k]){seen[k]=1;Q.push([b,y,f==null?b:f,n+1])}}}return null};
 const reset=()=>{pos=st0;p=arrive(pos,range(l.n).map(()=>0));fuel=l.f!=null?solve(pos,p).n+l.f+xtra:null;route=[];V={...XY(pos)}};
 const fresh=()=>{E=[];for(let i=0;i<N;i++){if(i%nx<nx-1)E.push([i,i+1]);if(i+nx<N)E.push([i,i+nx])}for(const e of mix(E)){if(E.length<=17-l.cut)break;const k=E;E=E.filter(q=>q!=e);if(range(N).some(i=>!path(0,i)))E=k}const z=mix(range(N));st0=z[0];pk=z.slice(1,1+l.n);hs=z.slice(5,5+l.n);kd=mix(range(10)).slice(0,l.n);memo={};xtra=0;reset()};
 const g=mk({kind:'post',tot:l.n*2,slack:l.f!=null?0:9,ground(c){meadow(c,VW,VH)},
  step(dt){if(!route.length)return;g.busy=.05;const q=XY(route[0]),d=Math.hypot(q.x-V.x,q.y-V.y),v=M*.62*dt;if(Math.random()<dt*14)FX.p.push({k:'puff',x:V.x-s*.22,y:V.y+s*.1,vx:-M*.05,vy:-M*.03,g:0,t:0,l:.7,r:M*.012,q:0,w:0,c:'#fff'});if(d>v){V.x+=(q.x-V.x)/d*v;V.y+=(q.y-V.y)/d*v;return}V={...q};pos=route.shift();const o=p;p=arrive(pos,p);if(fuel!=null)fuel--;p.forEach((v,k)=>{if(v!=o[k]){if(v==2)g.yes(q.x,q.y);else{sfx.click();FX.burst(q.x,q.y,'spark',8,.7);FX.ring(q.x,q.y,.12)}}});if(g.over){route=[];return}if(p.every(v=>v==2)){route=[];board++;g.later(1.2,fresh)}else if(fuel===0){route=[];g.no(0,0,'fuel');g.done=board*l.n;xtra+=2;g.later(1.3,reset)}},
  draw(c,t){for(const[wd,co]of[[.34,'#948b80'],[.29,'#b5ada2']])for(const[a,b]of E){const x=XY(a),y=XY(b);line2(c,co,s*wd,()=>{c.moveTo(x.x,x.y);c.lineTo(y.x,y.y)})}c.setLineDash([s*.08,s*.1]);for(const[a,b]of E){const x=XY(a),y=XY(b);line2(c,'#fff',s*.018,()=>{c.moveTo(x.x,x.y);c.lineTo(y.x,y.y)})}c.setLineDash([]);
   const box=(x,y,r,k)=>{c.fillStyle='rgba(20,40,20,.2)';rr(c,x-r*.9,y-r*.7,r*2,r*1.8,r*.15);c.fillStyle='#d9a566';rr(c,x-r,y-r,r*2,r*1.8,r*.15);c.fillStyle='#b98146';c.fillRect(x-r,y-r,r*2,r*.28);c.fillStyle='#fff';rr(c,x-r*.7,y-r*.6,r*1.4,r*1.25,r*.12);face(c,k,x,y+r*.08,r*.48)};
   for(let i=0;i<N;i++){const q=XY(i);disc(c,q.x,q.y,s*.145,'#b5ada2')}hs.forEach((i,k)=>{const q=XY(i);house(c,kd[k],q.x,q.y-s*.1,s*.24,0);if(p[k]==2){c.fillStyle='#e23d4b';heart(c,q.x+s*.25,q.y-s*.32,s*.07)}});pk.forEach((i,k)=>{if(!p[k]){const q=XY(i);box(q.x,q.y+Math.sin(t*3+k)*s*.015,s*.18,kd[k])}});
   const z=s*.2;c.save();c.translate(V.x,V.y+(route.length?Math.abs(Math.sin(t*16))*-z*.14:Math.sin(t*3)*z*.03));c.fillStyle='rgba(20,40,20,.25)';c.beginPath();c.ellipse(0,z*.95,z*1.4,z*.25,0,0,T);c.fill();c.fillStyle='#e8453c';rr(c,-z*1.35,-z*.95,z*1.85,z*1.7,z*.2);c.fillStyle='#ffd43b';rr(c,z*.4,-z*.45,z*.95,z*1.2,z*.25);c.fillStyle='#dff3ff';rr(c,z*.68,-z*.28,z*.5,z*.45,z*.1);for(const x of[-.75,.75]){disc(c,x*z,z*.75,z*.3,'#2b2f36');disc(c,x*z,z*.75,z*.13,'#cfd6dc')}c.fillStyle='#fff';rr(c,-z*1.1,-z*.65,z*1.3,z*.85,z*.1);line2(c,'#e8453c',z*.09,()=>{c.moveTo(-z*1.05,-z*.6);c.lineTo(-z*.45,-z*.15);c.lineTo(z*.15,-z*.6)});c.restore();
   p.map((v,k)=>v==1?k:-1).filter(k=>k>=0).forEach((k,i)=>box(V.x-z*.8+i*z*1.1,V.y-z*1.45,z*.55,kd[k]));
   if(fuel!=null){const h=Math.min(22,A.h/20),x=VW-34;c.fillStyle='rgba(255,255,255,.92)';rr(c,x-16,A.y+A.h-h*(fuel+1)-34,40,h*(fuel+1)+38,14);for(let i=0;i<fuel;i++){c.fillStyle=fuel<3?'#e23d4b':'#3f8fd8';rr(c,x-8,A.y+A.h-h*(i+1)-28,24,h-5,5)}c.fillStyle='#17302a';c.beginPath();c.moveTo(x+4,A.y+A.h-24);c.quadraticCurveTo(x+15,A.y+A.h-8,x+4,A.y+A.h-3);c.quadraticCurveTo(x-7,A.y+A.h-8,x+4,A.y+A.h-24);c.fill()}},
  tap(x,y){const i=near(range(N).map(XY),x,y,s*.6);if(i==null||i==pos)return;g.idle=0;route=path(pos,i)},
  auto(){if(route.length)return null;const r=solve(pos,p);return r&&r.f!=null?{...XY(r.f),r:s*.3}:null}});fresh();return g}

/* ---------- 8. Санки: вовремя свернуть ---------- */
const L_SLED=[{n:8,v:.17,g:.62,two:0},{n:9,v:.2,g:.56,two:.3},{n:10,v:.24,g:.54,two:.6},{n:12,v:.28,g:.52,two:.7},{n:13,v:.33,g:.5,two:.8},{n:15,v:.38,g:.48,two:.9}];
function Sled(lv){const l=L_SLED[lv],p=VH>VW,LN=p?VH:VW,CR=p?VW:VH,m=p?CR*.06:64,lane=(CR-m-(p?m:16))/3,cp=i=>m+lane*(i+.5),SP=p?VH*.76:VW*.2,at2=(u,i)=>p?{x:cp(i),y:SP-u*LN}:{x:SP+u*LN,y:cp(i)},r=Math.min(lane*.36,M*.12);let ln=1,vis=1,rows=[],slow=0,run=0,b0=1;
 for(let i=0;i<l.n;i++){const one=i<2?ln:Math.random()*3|0,bl=Math.random()<l.two&&i>1?mix([0,1,2]).slice(0,2):[i<2?(i?0:1):one];rows.push({u:.75+i*l.g,bl,k:bl.map(()=>Math.random()*3|0)})}
 const g=mk({kind:'sled',tot:l.n,ground(c){c.fillStyle=lin(c,0,0,p?0:VW,p?VH:0,'#f4f2ec','#e0e7ec','#cbd8e2');c.fillRect(0,0,VW,VH);const r=seeded(5);for(let i=0;i<14;i++){const x=r()*VW,y=r()*VH,R=M*(.1+r()*.2);c.fillStyle=rad(c,x,y,R,'rgba(255,255,255,.8)','rgba(255,255,255,0)');c.fillRect(x-R,y-R,R*2,R*2)}vignette(c,VW,VH)},
  step(dt){g.idle=0;slow-=dt;const v=(g.over?.12:slow>0?l.v*.25:l.v)*dt;run+=v;if(Math.random()<dt*26){const z=at2(-.03,vis);FX.p.push({k:'puff',x:z.x+rnd(-6,6),y:z.y+r*.8,vx:p?0:-LN*.12,vy:p?LN*.12:-8,g:0,t:0,l:.5,r:M*.005,q:0,w:0,c:'#fff'})}vis+=(ln-vis)*(1-Math.exp(-dt*11));for(const o of rows){o.u-=v;if(!o.d&&!o.hit&&Math.abs(o.u)<.05&&o.bl.includes(Math.round(vis))){o.hit=1;slow=.9;{const z=at2(0,vis);g.no(z.x,z.y);FX.burst(z.x,z.y,'puff',8,.8);FX.shake(1.3)}}
    if(!o.d&&o.u<-.09){o.d=1;g.done++;if(!o.hit){g.bad=0;tone(700+g.done*20,0,.08,.06)}if(g.done>=g.tot){g.over=1.5;feel('joy',3)}}}},
  draw(c,t){c.lineWidth=1;for(let i=0;i<2;i++){const z=m+lane*(i+1);c.setLineDash([LN*.03,LN*.03]);c.lineDashOffset=p?-run*LN:run*LN;line2(c,'#c3cfe8',6,()=>p?(c.moveTo(z,0),c.lineTo(z,VH)):(c.moveTo(0,z),c.lineTo(VW,z)));c.setLineDash([])}
   for(let i=0;i<14;i++){const u=((i*.137-run)%1.3+1.3)%1.3-.25,q=at2(u,(i*1.7)%3-.5);disc(c,q.x,q.y,M*.008,'#fff')}
   const it=rows.filter(o=>o.u<1.2&&o.u>-.45).sort((a,b)=>b.u-a.u);const ob=o=>o.bl.forEach((i,j)=>{const q=at2(o.u,i),k=o.k[j],x=q.x,y=q.y;c.fillStyle='rgba(40,80,130,.18)';c.beginPath();c.ellipse(x,y+r*.85,r*.9,r*.22,0,0,T);c.fill();
     if(k==0)pine(c,x,y,r*1.12,1);
     if(k==1){disc(c,x,y+r*.35,r*.55,'#fff');line2(c,'#a9c6e4',r*.05,()=>c.arc(x,y+r*.35,r*.55,0,T));disc(c,x,y-r*.4,r*.4,'#fff');line2(c,'#a9c6e4',r*.05,()=>c.arc(x,y-r*.4,r*.4,0,T));disc(c,x-r*.13,y-r*.46,r*.05,'#1d2430');disc(c,x+r*.13,y-r*.46,r*.05,'#1d2430');c.fillStyle='#f0752b';c.beginPath();c.moveTo(x,y-r*.42);c.lineTo(x+r*.35,y-r*.3);c.lineTo(x,y-r*.28);c.fill();c.fillStyle='#e23d4b';rr(c,x-r*.36,y-r*.12,r*.72,r*.16,r*.06)}
     if(k==2){c.fillStyle='#8f9dad';c.beginPath();c.moveTo(x-r*.85,y+r*.8);c.lineTo(x-r*.55,y-r*.1);c.lineTo(x-r*.05,y-r*.5);c.lineTo(x+r*.6,y);c.lineTo(x+r*.85,y+r*.8);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(x-r*.55,y-r*.1);c.lineTo(x-r*.05,y-r*.5);c.lineTo(x+r*.6,y);c.quadraticCurveTo(x+r*.2,y+r*.15,x,y-r*.05);c.quadraticCurveTo(x-r*.3,y+r*.2,x-r*.55,y-r*.1);c.fill()}});
   it.filter(o=>p?o.u>0:1).forEach(ob);const q=at2(0,vis);c.save();c.translate(q.x+(slow>0?Math.sin(t*40)*r*.08:0),q.y);c.fillStyle='rgba(40,80,130,.2)';c.beginPath();c.ellipse(0,r*.95,r*1.1,r*.2,0,0,T);c.fill();line2(c,'#b5723c',r*.14,()=>{c.moveTo(-r*.9,r*.9);c.lineTo(r*.75,r*.9);c.quadraticCurveTo(r*1.2,r*.85,r*1.1,r*.5)});c.fillStyle='#e8453c';rr(c,-r*.85,r*.6,r*1.7,r*.18,r*.08);c.translate(0,-r*.32);c.scale(r*.74,r*.74);host(c,Math.max(0,S.who),t,slow>0?'sad':g.over?'joy':'ok');c.restore();if(slow>0)for(let i=0;i<7;i++)disc(c,q.x+Math.cos(i*.9)*r*(1.6-slow),q.y+r*.5+Math.sin(i*.9)*r*(1.6-slow)*.6,r*.16*slow+1,'#fff');it.filter(o=>p&&o.u<=0).forEach(ob)},
  tap(x,y){const i=clamp(Math.floor(((p?x:y)-m)/lane),0,2);if(i!=ln){ln=i;sfx.click()}},
  auto(){const o=rows.find(o=>!o.d&&!o.hit);if(!o||o.u>.5||!o.bl.includes(ln))return null;const f=[0,1,2].filter(i=>!o.bl.includes(i)).sort((a,b)=>Math.abs(a-ln)-Math.abs(b-ln))[0];return{...at2(0,f),r:r*1.1}}});return g}

/* ---------- 9. Пчёлка: повторить дорогу ---------- */
const L_BEE=[{f:4,n:2,a:9,b:3},{f:4,n:3,a:9,b:2},{f:5,n:3,a:9,b:3},{f:5,n:4,a:9,b:2},{f:6,n:4,a:9,b:3},{f:6,n:8,a:2,b:1},{f:7,n:5,a:9,b:2},{f:7,n:9,a:3,b:1}];
function Bee(lv){const l=L_BEE[lv],A=area(),cols=A.p?3:4,rows=A.p?4:3,cs=['#e23d4b','#7c6bd6','#ff8fb3','#ffffff','#f07a34','#3f8fd8','#ffd43b'],cw=A.w/cols,ch=A.h/rows,R=Math.min(cw,ch)*.36;let F,path,i,sh,lead,kid,q=0,board=0;
 const home0={x:A.x+cw*.2,y:A.y+R*.4},at3=j=>j<0?home0:F[path[j]];
 const show=from=>{sh=from;q=.5;Object.assign(lead,at3(from-1))},want=()=>Math.min(i+l.a,l.n);
 const fresh=()=>{F=mix(range(cols*rows)).slice(0,l.f).map((k,j)=>({x:A.x+cw*(k%cols+.5)+rnd(-.08,.08)*cw,y:A.y+ch*((k/cols|0)+.5)+rnd(-.05,.05)*ch,c:cs[j]}));path=[];while(path.length<l.n){const z=Math.random()*l.f|0;if(z!=path[path.length-1]&&(l.n>5||!path.includes(z)))path.push(z)}i=0;lead={...home0};kid={...home0};show(0)};
 const g=mk({kind:'bee',tot:l.n*l.b,ground(c){meadow(c,VW,VH);for(let k=0;k<26;k++){const x=((k+1)*.7549%1)*VW,y=((k+1)*.5698%1)*VH;line2(c,'rgba(60,130,60,.45)',3,()=>{c.moveTo(x,y);c.lineTo(x-5,y-13);c.moveTo(x,y);c.lineTo(x+5,y-15)})}},
  step(dt){const k=1-Math.exp(-dt*7),mv=(a,b,o)=>{a.x+=(b.x+o-a.x)*k;a.y+=(b.y-R*.35-a.y)*k};if(sh<want()&&!g.over){g.busy=.15;q-=dt;if(q<=0){sh++;q=sh==want()?.6:.85;tone(500+path[sh-1]*70,0,.2)}}mv(lead,at3(sh-1),R*.25);if(Math.random()<dt*12)FX.p.push({k:'spark',x:lead.x,y:lead.y,vx:0,vy:M*.03,g:0,t:0,l:.9,r:M*.007,q:0,w:2,c:'#ffd98a'});mv(kid,at3(i-1),-R*.3)},
  draw(c,t){F.forEach((f,j)=>{line2(c,'#3f8f45',R*.13,()=>{c.moveTo(f.x,f.y);c.quadraticCurveTo(f.x+R*.1,f.y+R*.7,f.x,f.y+R*1.15)});c.fillStyle='rgba(20,60,20,.15)';c.beginPath();c.ellipse(f.x,f.y+R*1.15,R*.4,R*.1,0,0,T);c.fill();const fh=now-(f.hit||-9)<.8?spring((now-f.hit)/.8)*.25+.85:1,on=sh&&g.busy&&path[sh-1]==j&&sh<=want()&&Math.hypot(lead.x-f.x,lead.y-f.y)<R*.8,z=(on?1.22:1)*fh*(1+Math.sin(t*1.8+j)*.025);for(let a=0;a<8;a++){c.save();c.translate(f.x,f.y);c.rotate(a*T/8+Math.sin(t*.7+j)*.05);c.fillStyle=f.c;c.beginPath();c.ellipse(R*.5*z,0,R*.36*z,R*.25*z,0,0,T);c.fill();c.restore()}disc(c,f.x,f.y,R*.32,f.c=='#ffd43b'?'#e8a05a':'#ffd77a')});bee(c,kid.x,kid.y,R*.32,t+1,1);bee(c,lead.x,lead.y,R*.42,t)},
  tap(x,y){const j=near(F,x,y,R*1.25);if(j==null)return;F[j].hit=now;if(j==path[i]){i++;g.yes(F[j].x,F[j].y);if(i==l.n&&g.done<g.tot)g.later(1,fresh)}else{g.no(F[j].x,F[j].y);const s0=i;setTimeout(()=>{if(G==g)show(s0)},0)}},
  auto(){return path[i]==null?null:{...F[path[i]],r:R}}});fresh();return g}

/* ---------- список игр ---------- */
Object.assign(W.ru,{oops:['Ничего страшного! Попробуй ещё.','Почти! Давай ещё разок.','Бывает! Я рядом, пробуй снова.'],caught:['Котик тебя заметил! Начнём дорожку сначала.','Ой, котик! Попробуй пройти по-другому.'],took:['Эту игрушку ты уже брал в руки. Найди новую!','Она уже была. Поищи другую!'].map(s=>s.replace('ты уже брал в руки','мы уже взяли')),fuel:['Бензин кончился! Попробуем дорогу покороче.','Ой, машинка устала. Давай сначала!'],who:'А теперь: кто был здесь только что?'});
Object.assign(W.en,{oops:['That is okay! Try again.','Almost! One more time.','It happens! I am here, try again.'],caught:['The kitty saw you! Let us start again.','Oops, a kitty! Try another way.'],took:['We already took this toy. Find a new one!','We have that one. Look for another!'],fuel:['No more fuel! Let us try a shorter way.','Oops, the van is tired. Try again!'],who:'And now: who was here a moment ago?'});
const pl=(n,a,b,c)=>n+' '+(n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c);
const GAMES={
 pond:{n:['Пруд','Pond'],h:[W.ru.hPond,W.en.hPond],L:PL,d:pDesc,make:Pond,t:'Внимание'},
 train:{n:['Паровозики','Trains'],h:[W.ru.hTrain,W.en.hTrain],L:TL,d:tDesc,make:Train,t:'Внимание'},
 light:{n:['Огоньки','Night Lights'],h:['Запомни, где горел свет, и найди эти окошки!','Remember the bright windows, then find them!'],L:L_LIGHT,make:Lights,t:'Память',d:i=>{const l=L_LIGHT[i];return pl(l.c*l.r,'окно','окна','окон')+', запомнить '+l.n+'.'}},
 plane:{n:['Самолётики','Paper Planes'],h:['Куда летит самолётик посередине? Нажми стрелку!','Where is the middle plane flying? Tap the arrow!'],L:L_PLANE,make:Planes,t:'Внимание',d:i=>{const l=L_PLANE[i];return pl(l.k,'самолётик','самолётика','самолётиков')+', '+(l.d==2?'влево или вправо':'в четыре стороны')+(l.red?', нужный красный.':', все белые.')+(l.mix?' Соседи путают.':'')}},
 mouse:{n:['Мышка и сыр','Mouse and Cheese'],h:['Проведи мышку к сыру. Не попадись котику!','Take the mouse to the cheese. Watch out for the kitty!'],L:L_MOUSE,make:Mouse,t:'Планирование',d:i=>{const l=L_MOUSE[i];return(l.c?pl(l.c,'котик ходит','котика ходят','котиков ходят')+' туда-сюда':'Без котиков')+', '+pl(l.w,'куст','куста','кустов')+'. Котик шагает вместе с мышкой.'}},
 same:{n:['Такая же?','Same or Not?'],h:['Картинка такая же, как прошлая? Зелёная кнопка: да. Красная: нет.','Is it the same as the last picture? Green is yes. Red is no.'],L:L_SAME,make:Same,t:'Быстрота',d:i=>{const l=L_SAME[i];return pl(l.s,'картинка','картинки','картинок')+', '+(l.k==2?'прошлая видна.':'прошлую надо помнить.')+(l.col?' Отличаются и цветом.':'')}},
 toys:{n:['Новая игрушка','New Toy'],h:['Бери каждый раз новую игрушку! Одну и ту же нельзя.','Pick a new toy every time! Never the same one.'],L:L_TOYS,make:Toys,t:'Память',d:i=>'Взять '+pl(L_TOYS[i].n,'игрушку','игрушки','игрушек')+' и ни разу не повториться.'},
 guest:{n:['Лесные гости','Forest Friends'],h:['Нажми на зверька и запомни его!','Tap the animal and remember it!'],L:L_GUEST,make:Guests,t:'Память',d:i=>{const l=L_GUEST[i];return'По '+pl(l.k,'зверьку','зверька','зверей')+' на экране, '+pl(l.n,'ход','хода','ходов')+'. Узнать того, кто был на прошлом экране.'}},
 post:{n:['Почта','Parcel Post'],h:['Собери посылки и отвези каждую в её домик!','Pick up the parcels and take each one to its house!'],L:L_POST,make:Post,t:'Планирование',d:i=>{const l=L_POST[i];return pl(l.n,'посылка','посылки','посылок')+', в машину влезает '+l.cap+'. '+(l.f==null?'Бензин не кончается.':l.f?'Бензина с запасом '+l.f+'.':'Бензина ровно на лучший путь.')}},
 sled:{n:['Санки','Sled Run'],h:['Объезжай ёлки и снеговиков! Нажимай на свободную дорожку.','Go around the trees and snowmen! Tap a free lane.'],L:L_SLED,make:Sled,t:'Быстрота',d:i=>{const l=L_SLED[i];return pl(l.n,'препятствие','препятствия','препятствий')+', скорость '+(i+1)+' из '+L_SLED.length+'.'}},
 bee:{n:['Пчёлка','Busy Bee'],h:['Смотри, куда летает пчёлка, и повтори!','Watch where the bee flies, then do the same!'],L:L_BEE,make:Bee,t:'Память',d:i=>{const l=L_BEE[i];return pl(l.f,'цветок','цветка','цветков')+', '+(l.a>l.n?'повторить '+pl(l.n,'перелёт','перелёта','перелётов')+'.':'пчёлка всё время впереди на '+l.a+'.')}}};
