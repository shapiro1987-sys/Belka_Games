/* ---------- рисование: рыбка ---------- */
const COL={o:['#ff7a2f','#fff3e4'],w:['#fffaf0','#f2542d'],y:['#ffc928','#fff6cf'],b:['#3a4a78','#dfe7ff'],r:['#e23d4b','#ffe3df'],p:['#f59ac0','#fff0f6']};
function heart(c,x,y,r){c.beginPath();c.moveTo(x,y+r);c.bezierCurveTo(x-r*1.7,y-r*.2,x-r*.8,y-r*1.4,x,y-r*.45);c.bezierCurveTo(x+r*.8,y-r*1.4,x+r*1.7,y-r*.2,x,y+r);c.fill()}
function bubble(c,x,y,r){c.fillStyle='rgba(255,255,255,.94)';c.beginPath();c.arc(x,y,r,0,T);c.fill();c.beginPath();c.arc(x-r*.7,y+r*1.15,r*.2,0,T);c.fill()}
function pellet(c,x,y,r){c.fillStyle='#a8622c';c.beginPath();c.arc(x,y,r,0,T);c.fill();c.fillStyle='#d6965a';c.beginPath();c.arc(x-r*.3,y-r*.3,r*.35,0,T);c.fill()}
/* ---------- рисование: зверята, поезд, домик ---------- */
const AN=[{c:'#4fae4b',d:'#2f7d33',n:'frog'},{c:'#ff9fbe',d:'#d95f8b',n:'pig'},{c:'#ffcf33',d:'#dc9c00',n:'chick'},{c:'#6fa8f0',d:'#3569bd',n:'ele'},{c:'#f07a34',d:'#b84a12',n:'fox'}];
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function house(c,k,x,y,r,bob){const A=AN[k];c.save();c.translate(x,y+bob);c.fillStyle='rgba(20,50,20,.2)';c.beginPath();c.ellipse(r*.15,r*1.08-bob,r*1.35,r*.24,0,0,T);c.fill();
 c.fillStyle='#fff3da';rr(c,-r,-r*.35,r*2,r*1.45,r*.12);c.fillStyle='#ecd7ae';rr(c,r*.55,-r*.35,r*.45,r*1.45,r*.12);
 c.fillStyle=A.d;c.beginPath();c.moveTo(-r*1.3,-r*.28);c.lineTo(0,-r*1.28);c.lineTo(r*1.3,-r*.28);c.closePath();c.fill();c.fillStyle=A.c;c.beginPath();c.moveTo(-r*1.3,-r*.28);c.lineTo(0,-r*1.28);c.lineTo(r*.62,-r*.28);c.closePath();c.fill();
 face(c,k,0,r*.42,r*.52);c.restore()}
/* ---------- ведущие ---------- */
function drawHost(){for(const id of G?($('win').hidden?['gh']:['wh']):['hc']){const el=$(id),a=el.clientWidth,b=el.clientHeight;if(!a||!b)continue;const d=Math.min(2,devicePixelRatio||1);if(el.width!=(a*d|0)||el.height!=(b*d|0)){el.width=a*d;el.height=b*d}const c=soft(el.getContext('2d')),z=Math.min(a/3.1,b/3.05)*d;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,el.width,el.height);c.setTransform(z,0,0,z,el.width/2,el.height-z*1.48);host(c,S.who,now,mood)}
 $('gh').style.visibility=$('win').hidden?'':'hidden'}
/* ===== Мягкий объём: любой заливке добавляется свет, тень и пастельный тон ===== */
const SOFT={sat:.86,lift:.1};/* насыщенность и осветление: общая настройка гаммы */
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(+r||0,Math.abs(w)/2,Math.abs(h)/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};/* старый WebView */
const CP=CanvasRenderingContext2D.prototype,_c={};
const mixc=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k)),css=a=>'rgb('+a.join(',')+')',hexc=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
function tones(s){let q=_c[s];if(q)return q;let[r,g,b]=hexc(s),m=Math.max(r,g,b),n=Math.min(r,g,b),l=(m+n)/510;const gr=(m+n)/2;let k=SOFT.sat;let v=[r,g,b].map(z=>gr+(z-gr)*k);if(l>.24)v=v.map(z=>z+(Math.max(z,238)-z)*SOFT.lift);else v=mixc(v,[74,60,96],.45);v=mixc(v,[255,246,234],l>.9?.35:.05);v=v.map(z=>clamp(Math.round(z),0,255));
 return _c[s]=q={mid:css(v),hi:css(mixc(v,[255,248,230],l<.24?.1:.2)),lo:css(mixc(v,[52,40,70],l>.9?.12:.2)),v}}
let SHD=null;function shadeSprite(){if(SHD)return SHD;const c=document.createElement('canvas');c.width=c.height=64;const x=CP.createRadialGradient.call(c.getContext('2d'),32,32,2,32,32,32);x.addColorStop(0,'rgba(74,56,96,1)');x.addColorStop(.55,'rgba(74,56,96,.62)');x.addColorStop(1,'rgba(74,56,96,0)');const g=c.getContext('2d');g.fillStyle=x;g.fillRect(0,0,64,64);return SHD=c}
function soft(c){if(c._soft)return c;c._soft=1;let x0,y0,x1,y1,n=0,el=0,dash=0;const A=(x,y)=>{if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y};
 c.beginPath=()=>{x0=y0=1e9;x1=y1=-1e9;n=el=0;CP.beginPath.call(c)};
 c.moveTo=(x,y)=>{A(x,y);n++;CP.moveTo.call(c,x,y)};c.lineTo=(x,y)=>{A(x,y);n++;CP.lineTo.call(c,x,y)};
 c.quadraticCurveTo=(a,b,x,y)=>{A((a+x)/2,(b+y)/2);A(x,y);n++;CP.quadraticCurveTo.call(c,a,b,x,y)};
 c.bezierCurveTo=(a,b,d,e,x,y)=>{A(x,y);A((a+d)/2,(b+e)/2);n++;CP.bezierCurveTo.call(c,a,b,d,e,x,y)};
 c.arc=(x,y,r,a,b,d)=>{A(x-r,y-r);A(x+r,y+r);n++;if(b-a>6)el++;CP.arc.call(c,x,y,r,a,b,d)};
 c.ellipse=(x,y,a,b,q,s,e,d)=>{const C=Math.cos(q),Z=Math.sin(q),w=Math.hypot(a*C,b*Z),h=Math.hypot(a*Z,b*C);A(x-w,y-h);A(x+w,y+h);n++;if(e-s>6)el++;CP.ellipse.call(c,x,y,a,b,q,s,e,d)};
 c.rect=(x,y,w,h)=>{A(x,y);A(x+w,y+h);n++;CP.rect.call(c,x,y,w,h)};c.roundRect=(x,y,w,h,r)=>{A(x,y);A(x+w,y+h);n++;CP.roundRect.call(c,x,y,w,h,r)};
 c.fill=(...a)=>{const s=c.fillStyle;if(typeof s!='string'||a[0] instanceof Path2D)return CP.fill.apply(c,a);if(s[0]!='#'){if(el==1&&n==1){const p=s.match(/[\d.]+/g);if(+p[0]+ +p[1]+ +p[2]<330&&p[3]<.45){const w=(x1-x0)*.72,h=(y1-y0)*.72,g=c.globalAlpha;c.globalAlpha=g*Math.min(1,p[3]*1.15);CP.drawImage.call(c,shadeSprite(),(x0+x1)/2-w,(y0+y1)/2-h,w*2,h*2);c.globalAlpha=g;return}}return CP.fill.apply(c,a)}
  const t=tones(s),m=c.getTransform(),d=m.a*m.d-m.b*m.c||1,z=Math.sqrt(Math.abs(d)),w=x1-x0,h=y1-y0,S=z*Math.max(w,h);if(S<6||!(S<1e6)){c.fillStyle=t.mid;CP.fill.apply(c,a);c.fillStyle=s;return}
  let lx=(m.d*-.5-m.c*-.8)/d,ly=(-m.b*-.5+m.a*-.8)/d;const q=Math.hypot(lx,ly)||1;lx/=q;ly/=q;const X=(x0+x1)/2,Y=(y0+y1)/2,g=c.createLinearGradient(X+lx*w*.5,Y+ly*h*.5,X-lx*w*.5,Y-ly*h*.5);g.addColorStop(0,t.hi);g.addColorStop(.48,t.mid);g.addColorStop(1,t.lo);c.fillStyle=g;CP.fill.apply(c,a);c.fillStyle=s};
 c.fillRect=(x,y,w,h)=>{const s=c.fillStyle;if(typeof s=='string'&&s[0]=='#'){c.fillStyle=tones(s).mid;CP.fillRect.call(c,x,y,w,h);c.fillStyle=s}else CP.fillRect.call(c,x,y,w,h)};
 c.setLineDash=a=>{dash=a.length;CP.setLineDash.call(c,a)};
 c.stroke=()=>{const s=c.strokeStyle;if(typeof s!='string'||s[0]!='#')return CP.stroke.call(c);const t=tones(s),w=c.lineWidth,m=c.getTransform(),z=Math.hypot(m.a,m.b)*w;if(dash||z<5){c.strokeStyle=t.mid;CP.stroke.call(c)}else{c.strokeStyle=t.lo;CP.stroke.call(c);c.strokeStyle=t.mid;c.lineWidth=w*.8;CP.stroke.call(c);c.strokeStyle=t.hi;const g=c.globalAlpha;c.globalAlpha=g*.55;c.lineWidth=w*.3;CP.stroke.call(c);c.globalAlpha=g;c.lineWidth=w}c.strokeStyle=s};
 return c}
const seeded=s=>()=>(s=s*16807%2147483647)/2147483647;
const spring=t=>t<=0?0:t>=1?1:1-Math.exp(-6*t)*Math.cos(11*t);

/* ===== Мордочки: моргают, улыбаются, смотрят на палец ===== */
AN.push({c:'#f6f2ea',d:'#cbbfae',n:'bun'},{c:'#a9704a',d:'#7a4a2c',n:'bear'},{c:'#ffffff',d:'#4b4a5c',n:'panda'},{c:'#9aa3b5',d:'#69728a',n:'cat'},{c:'#cdb6de',d:'#9878b0',n:'mouse'});
const LP={x:0,y:0,t:-9};let DPR=1;
/* ===== Природа и фоны ===== */
const lin=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g},rad=(c,x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
function glow(c,x,y,r,rgb,a=.8){c.fillStyle=rad(c,x,y,r,`rgba(${rgb},${a})`,`rgba(${rgb},${a*.35})`,`rgba(${rgb},0)`);c.fillRect(x-r,y-r,r*2,r*2)}
function vignette(c,w,h){c.fillStyle=(()=>{const g=c.createRadialGradient(w/2,h*.45,Math.min(w,h)*.45,w/2,h/2,Math.hypot(w,h)*.6);g.addColorStop(0,'rgba(90,64,120,0)');g.addColorStop(1,'rgba(120,84,140,.1)');return g})();c.fillRect(0,0,w,h)}
function hills(c,w,h,y,amp,top,bot,sd=1){c.fillStyle=lin(c,0,y-amp,0,Math.min(h,y+amp*3.5),top,bot);c.beginPath();c.moveTo(0,h);for(let i=0;i<=40;i++){const u=i/40;c.lineTo(u*w,y+Math.sin(u*5+sd*2.1)*amp*.6+Math.sin(u*11+sd*5)*amp*.25)}c.lineTo(w,h);c.fill()}
function tuft(c,x,y,s,co){c.strokeStyle=co;c.lineWidth=s*.14;c.lineCap='round';for(const q of[-.5,0,.5]){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+q*s*.3,y-s*.5,x+q*s*.9,y-s*(1-Math.abs(q)*.4));c.stroke()}}
function bloom(c,x,y,s,co){for(let i=0;i<6;i++){c.fillStyle=co;c.beginPath();c.ellipse(x+Math.cos(i*T/6)*s*.5,y+Math.sin(i*T/6)*s*.5,s*.36,s*.26,i*T/6,0,T);c.fill()}c.fillStyle='#ffd77a';c.beginPath();c.arc(x,y,s*.26,0,T);c.fill()}
function shroom(c,x,y,s){c.fillStyle='rgba(60,50,80,.2)';c.beginPath();c.ellipse(x,y+s*.5,s*.7,s*.18,0,0,T);c.fill();c.fillStyle='#fff3e0';rr(c,x-s*.2,y-s*.1,s*.4,s*.62,s*.16);c.fillStyle='#ee8a82';c.beginPath();c.arc(x,y,s*.62,Math.PI,0);c.quadraticCurveTo(x,y+s*.22,x-s*.62,y);c.fill();for(const[a,b,r]of[[-.3,-.22,.11],[.1,-.38,.13],[.36,-.14,.09]]){c.fillStyle='#fff';c.beginPath();c.arc(x+a*s,y+b*s,r*s,0,T);c.fill()}}
function pine(c,x,y,r,snow){c.fillStyle='rgba(50,60,100,.2)';c.beginPath();c.ellipse(x,y+r*.86,r*.95,r*.24,0,0,T);c.fill();c.fillStyle='#8a664e';c.fillRect(x-r*.12,y+r*.45,r*.24,r*.42);for(const[a,b,f]of[[.62,.86,'#5f9c86'],[.16,.7,'#6fae94'],[-.28,.52,'#84bfa2']]){c.fillStyle=f;c.beginPath();c.moveTo(x-r*b,y+r*a);c.quadraticCurveTo(x-r*b*.3,y+r*(a-.35),x,y+r*(a-.95));c.quadraticCurveTo(x+r*b*.3,y+r*(a-.35),x+r*b,y+r*a);c.quadraticCurveTo(x,y+r*(a+.2),x-r*b,y+r*a);c.fill();if(snow){c.fillStyle='#fff';c.beginPath();c.moveTo(x-r*b*.42,y+r*(a-.42));c.quadraticCurveTo(x-r*b*.1,y+r*(a-.7),x,y+r*(a-.95));c.quadraticCurveTo(x+r*b*.1,y+r*(a-.7),x+r*b*.42,y+r*(a-.42));c.quadraticCurveTo(x+r*b*.2,y+r*(a-.25),x,y+r*(a-.4));c.quadraticCurveTo(x-r*b*.2,y+r*(a-.25),x-r*b*.42,y+r*(a-.42));c.fill()}}}
function meadow(c,w,h,a='#ccd9ac',b='#9dbb8c'){const m=Math.min(w,h),r=seeded(17);c.fillStyle=lin(c,0,0,w*.3,h,a,b);c.fillRect(0,0,w,h);for(let i=0;i<16;i++){const x=r()*w,y=r()*h,R=m*(.18+r()*.25);c.fillStyle=rad(c,x,y,R,i%2?'rgba(255,250,214,.42)':'rgba(140,196,150,.3)',i%2?'rgba(255,250,214,0)':'rgba(120,182,140,0)');c.fillRect(x-R,y-R,R*2,R*2)}
 for(let i=0;i<70;i++)tuft(c,r()*w,r()*h,m*(.018+r()*.014),r()<.5?'#7fa06f':'#afc490');for(let i=0;i<22;i++)bloom(c,r()*w,r()*h,m*(.012+r()*.009),['#f7f3e8','#d9a08f','#b9a9c9','#e3c26f'][i%4]);
 for(let i=0;i<7;i++){const x=r()*w,y=r()*h,s=m*(.012+r()*.012);c.fillStyle='#b8b2a8';c.beginPath();c.ellipse(x,y,s*1.3,s,0,0,T);c.fill()}shroom(c,w*.965,h*.93,m*.035);shroom(c,w*.93,h*.965,m*.024);vignette(c,w,h)}
function water(c,w,h){const m=Math.min(w,h),r=seeded(7);c.fillStyle=lin(c,0,0,w*.5,h,'#b7d8cd','#86b9b8','#6a9fad');c.fillRect(0,0,w,h);glow(c,w*.3,h*.2,m*.7,'255,252,230',.5);
 for(let i=0;i<26;i++){const x=r()*w,y=r()*h,s=m*(.03+r()*.05);c.fillStyle=`rgba(90,130,170,${.1+r()*.08})`;c.beginPath();c.ellipse(x,y,s*1.4,s,r()*3,0,T);CP.fill.call(c)}
 for(const[x,y]of[[.08,.9],[.93,.12],[.5,.04],[.62,.97]])for(let i=0;i<5;i++){c.strokeStyle='rgba(98,160,140,.5)';c.lineWidth=m*.012;c.lineCap='round';c.beginPath();c.moveTo(x*w+i*m*.02,y*h+m*.06);c.quadraticCurveTo(x*w+i*m*.03-m*.03,y*h,x*w+i*m*.028,y*h-m*.07);c.stroke()}
 const st=(x,y)=>{const q=m*(.05+r()*.035);c.fillStyle='rgba(60,70,110,.3)';c.beginPath();c.ellipse(x+q*.12,y+q*.3,q*1.4,q*1.1,0,0,T);c.fill();c.fillStyle=['#b9b4ab','#c9c0b2','#a9a8a4','#bfb0a2'][r()*4|0];c.beginPath();c.ellipse(x,y,q*1.25,q,r(),0,T);c.fill();if(r()<.3){c.fillStyle='#9ccc9a';c.beginPath();c.ellipse(x-q*.2,y-q*.4,q*.8,q*.4,-.2,0,T);c.fill()}};
 for(let x=0;x<w+m*.1;x+=m*.1){st(x,r()*m*.015-m*.018);st(x,h+m*.018)}for(let y=0;y<h;y+=m*.1){st(-m*.018,y);st(w+m*.018,y)}vignette(c,w,h)}
function pad(c,x,y,r,a,fl){c.save();c.translate(x,y);c.fillStyle='rgba(40,60,110,.3)';c.beginPath();c.ellipse(r*.1,r*.2,r*1.08,r*1.02,0,0,T);c.fill();c.fillStyle='#86c48e';c.beginPath();c.moveTo(0,0);c.arc(0,0,r,a,a+T-.5);c.closePath();c.fill();c.fillStyle='#9dd3a0';c.beginPath();c.moveTo(0,0);c.arc(0,0,r*.86,a+.06,a+T-.56);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=r*.035;for(let i=1;i<8;i++){const q=a+i*.72;c.beginPath();c.moveTo(Math.cos(q)*r*.14,Math.sin(q)*r*.14);c.lineTo(Math.cos(q)*r*.74,Math.sin(q)*r*.74);c.stroke()}
 if(fl){const o=1+Math.sin(now*1.4)*.05;for(const[k,n,co]of[[.66,9,'#f7b3cb'],[.46,7,'#fbd0de'],[.28,5,'#ffe9ef']])for(let i=0;i<n;i++){c.save();c.rotate(i/n*T+k*3);c.fillStyle=co;c.beginPath();c.ellipse(r*k*.6*o,0,r*k*.5*o,r*k*.27,0,0,T);c.fill();c.restore()}c.fillStyle='#ffd77a';c.beginPath();c.arc(0,0,r*.13,0,T);c.fill()}c.restore()}

/* ===== Частицы, дрожание, бросок предмета ===== */
const FX={p:[],a:[],sh:0,pu:0,
 burst(x,y,k='star',n=10,s=1){if(this.p.length>220)n=n>>1;for(let i=0;i<n;i++){const a=Math.random()*T,v=M*(.12+Math.random()*.5)*s;this.p.push({k,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(k=='bubble'?M*.1:M*.18*s),g:k=='bubble'?-M*.25:k=='puff'||k=='spark'?0:M*1.1,t:0,l:.55+Math.random()*.6,r:M*(.009+Math.random()*.012)*(k=='puff'?2.4:1),q:Math.random()*T,w:rnd(-7,7),c:any(PAL)})}},
 ring(x,y,r=.09,c='255,255,255'){this.p.push({k:'ring',x,y,vx:0,vy:0,g:0,t:0,l:.5,r:M*r,c,q:0,w:0})},
 shake(k=1){this.sh=Math.max(this.sh,k*.35)},punch(k=1){this.pu=.22*k},
 fly(d,x0,y0,x1,y1,s=.55,end,h=.22){this.a.push({d,x0,y0,x1,y1,s,end,h:h*M,t:0})},
 step(dt){for(const p of this.p){p.t+=dt/p.l;p.vy+=p.g*dt;p.vx*=1-dt*1.5;if(p.k=='puff'||p.k=='spark')p.vy*=1-dt*2.5;p.x+=p.vx*dt;p.y+=p.vy*dt;p.q+=p.w*dt}this.p=this.p.filter(p=>p.t<1);for(const f of this.a){f.t+=dt/f.s;if(f.t>=1&&f.end){const e=f.end;f.end=0;e()}}this.a=this.a.filter(f=>f.t<1);this.sh=Math.max(0,this.sh-dt);this.pu=Math.max(0,this.pu-dt)},
 cam(c){if(this.sh>0){const k=this.sh*M*.03;c.translate(Math.sin(now*71)*k,Math.cos(now*83)*k)}if(this.pu>0){const z=1+Math.sin(this.pu/.22*Math.PI)*.012;c.translate(VW/2,VH/2);c.scale(z,z);c.translate(-VW/2,-VH/2)}},
 draw(c){for(const f of this.a){const u=f.t,x=f.x0+(f.x1-f.x0)*u,y=f.y0+(f.y1-f.y0)*u-Math.sin(u*Math.PI)*f.h;f.d(c,x,y,u)}
  for(const p of this.p){const a=1-p.t,r=p.r;c.save();c.globalAlpha=Math.min(1,a*1.6);c.translate(p.x,p.y);c.rotate(p.q);c.fillStyle=p.c;
   if(p.k=='ring'){c.strokeStyle=`rgba(${p.c},${a*.8})`;c.lineWidth=r*.14*a+1;c.beginPath();c.arc(0,0,r*(.3+p.t),0,T);CP.stroke.call(c)}
   else if(p.k=='star'||p.k=='spark')starPath(c,r*(p.k=='spark'?.8:1.3)),CP.fill.call(c);
   else if(p.k=='heart')heart(c,0,0,r);
   else if(p.k=='puff'){c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(0,0,r*(.5+p.t),0,T);CP.fill.call(c)}
   else if(p.k=='bubble'){c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=r*.2;c.beginPath();c.arc(0,0,r,0,T);CP.stroke.call(c);c.fillStyle='rgba(255,255,255,.35)';CP.fill.call(c)}
   else if(p.k=='leaf'){c.fillStyle=any2(p,['#a9d2a0','#c4dfa6','#8fc59c']);c.beginPath();c.ellipse(0,0,r*1.4,r*.65,0,0,T);CP.fill.call(c)}
   else if(p.k=='drop'){c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(0,0,r*.7,0,T);CP.fill.call(c)}
   else if(p.k=='crumb'){c.fillStyle=any2(p,['#f3dcae','#fff4dd','#e8bf8c']);c.beginPath();c.arc(0,0,r*.8,0,T);CP.fill.call(c)}
   else CP.fillRect.call(c,-r,-r*.5,r*2,r);c.restore()}}};
const PAL=['#e3b95c','#c9705a','#8fae88','#7f9fb8','#a58fb0','#d9a08f'],any=a=>a[Math.random()*a.length|0],any2=(p,a)=>p.cc||(p.cc=any(a));
function starPath(c,r){c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,R=i%2?r*.48:r;c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.closePath()}
function party(){for(let i=0;i<5;i++)setTimeout(()=>{if(!$('win').hidden){const x=rnd(.15,.85)*VW,y=rnd(.12,.5)*VH;FX.burst(x,y,any(['star','conf','leaf']),14,1.1);FX.ring(x,y,.2)}},i*380);for(let i=0;i<26;i++)FX.p.push({k:'conf',x:rnd(0,VW),y:rnd(-VH*.5,0),vx:rnd(-30,30),vy:rnd(40,160),g:60,t:0,l:rnd(2.5,4.5),r:M*rnd(.008,.014),q:rnd(0,6),w:rnd(-6,6),c:any(PAL)})}

/* ===== Живой мир вокруг игры ===== */
let caus=null;function caustics(){if(caus)return caus;const n=200,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n),k=T/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=Math.sin(i*k*2+Math.sin(j*k*3)*1.3)+Math.sin(j*k*2+Math.sin(i*k*3+1)*1.4)+Math.sin((i+j)*k*2+Math.sin((i-j)*k*2));const e=Math.pow(1-Math.min(1,Math.abs(v)*.85),3);const q=(j*n+i)*4;d.data[q]=d.data[q+1]=d.data[q+2]=255;d.data[q+3]=e*150}x.putImageData(d,0,0);return caus=c}
function insect(c,x,y,r,t,co){const f=Math.abs(Math.sin(t*2.2));c.save();c.translate(x,y);c.rotate(Math.sin(t*.4)*.3);for(const s of[-1,1]){c.fillStyle=co;c.beginPath();c.ellipse(s*r*.55*(.25+f*.75),-r*.25,r*.6*(.25+f*.75),r*.65,s*.5,0,T);c.fill();c.beginPath();c.ellipse(s*r*.42*(.25+f*.75),r*.45,r*.42*(.25+f*.75),r*.45,-s*.4,0,T);c.fill()}c.fillStyle='#6a5575';c.beginPath();c.ellipse(0,0,r*.12,r*.62,0,0,T);c.fill();c.restore()}
const AMB={pond:['caus','bug'],train:['shade','fly','cloud0'],mouse:['shade','fly'],post:['shade','fly'],bee:['shade','fly'],light:['twinkle','fire'],plane:[],same:[],toys:[],guest:['leaf','fly'],sled:['snow'],bake:[],mech:[],shape:[],sub:[],mole:[],home:['cloudy','fly']};
function Ambient(kind){const L=AMB[kind]||[],A=[],add=(k,n,f)=>{for(let i=0;i<n;i++)A.push(Object.assign({k,ph:rnd(0,9),x:rnd(0,1),y:rnd(0,1),vx:0,vy:0,h:0,c:any(PAL),i},f?f(i):{}))};
 if(L.includes('fly'))add('fly',2);if(L.includes('bug'))add('fly',2);if(L.includes('fire'))add('fire',6);if(L.includes('twinkle'))add('tw',26);if(L.includes('snow'))add('snow',46);if(L.includes('leaf'))add('leaf',12);if(L.includes('bokeh'))add('bok',12);if(L.includes('cloudy'))add('cl',4,i=>({x:i/4+rnd(0,.15),y:rnd(.06,.3),s:rnd(.1,.17)}));if(L.includes('steam'))add('bok',7);
 return{back(c,t,dt){if(L.includes('caus')){const s=M*.62,im=caustics();c.save();for(const[o,a,z]of[[t*.03,.5,1],[-t*.022,.38,1.5]]){c.globalAlpha=a;const S=s*z,ox=((o*S*2)%S+S)%S,oy=((o*S*1.3)%S+S)%S;for(let x=-S+ox;x<VW;x+=S)for(let y=-S+oy;y<VH;y+=S)c.drawImage(im,x,y,S+1,S+1)}c.restore()}
   if(L.includes('shade'))for(let i=0;i<2;i++){const x=((t*.012+i*.55)%1.5-.25)*VW,s=M*.5;c.globalAlpha=.09;c.drawImage(shadeSprite(),x-s,VH*(.25+i*.45)-s*.4,s*2,s*.8);c.globalAlpha=1}
   for(const a of A){if(a.k=='cl'){a.x+=dt*.006*(1+a.i*.3);if(a.x>1.2)a.x=-.2;a.h=Math.max(0,a.h-dt*1.6);cloud(c,a.x*VW,a.y*VH,a.s*M*1.4,a.i,.92,'#e2d8ec',Math.sin(a.h*12)*a.h)}
    if(a.k=='tw'){const q=.35+.65*Math.abs(Math.sin(t*.9+a.ph));c.fillStyle=`rgba(255,246,214,${q})`;c.save();c.translate(a.x*VW,a.y*VH*.55);starPath(c,M*(.004+(a.i%4)*.002));CP.fill.call(c);c.restore()}
    if(a.k=='bok'){const y=((a.y-t*.012*(1+a.i%3*.4))%1+1)%1,x=a.x+Math.sin(t*.3+a.ph)*.02;c.globalAlpha=.22;c.fillStyle=a.c;c.beginPath();c.arc(x*VW,y*VH,M*(.015+(a.i%5)*.012),0,T);CP.fill.call(c);c.globalAlpha=1}}},
  front(c,t,dt){for(const a of A){if(a.k=='fly'){a.vx*=1-dt*1.4;a.vy*=1-dt*1.4;a.x+=(Math.sin(t*.13+a.ph)*.009+a.vx)*dt;a.y+=(Math.cos(t*.17+a.ph*2)*.008+a.vy)*dt;if(a.x>1.05)a.x-=1.1;else if(a.x<-.05)a.x+=1.1;a.y=clamp(a.y,.05,.95);insect(c,a.x*VW,a.y*VH+Math.sin(t*.8+a.ph)*M*.006,M*.018,t+a.ph,a.c)}
    if(a.k=='fire'){const x=(a.x+Math.sin(t*.25+a.ph)*.06)*VW,y=(.55+a.y*.42+Math.sin(t*.4+a.ph*2)*.03)*VH,q=.35+.65*Math.abs(Math.sin(t*1.3+a.ph));glow(c,x,y,M*.03,'255,240,170',q*.8)}
    if(a.k=='snow'){a.y+=dt*(.05+(a.i%5)*.018);if(a.y>1.02){a.y=-.02;a.x=Math.random()}c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(((a.x+Math.sin(t*.6+a.ph)*.015-(a.i%5)*t*.004)%1+1)%1*VW,a.y*VH,M*(.003+(a.i%5)*.0016),0,T);CP.fill.call(c)}
    if(a.k=='leaf'){a.y+=dt*.045;if(a.y>1.03){a.y=-.03;a.x=Math.random()}c.save();c.translate((a.x+Math.sin(t*.8+a.ph)*.04)*VW,a.y*VH);c.rotate(Math.sin(t*1.2+a.ph)*1.2);c.fillStyle=['#efb48a','#f3cf8f','#e39a86'][a.i%3];c.beginPath();c.ellipse(0,0,M*.014,M*.007,0,0,T);c.fill();c.restore()}}},
  tap(x,y){for(const a of A){const ax=a.x*VW,ay=a.y*VH,d=Math.hypot(ax-x,ay-y);if(a.k=='fly'&&d<M*.22){a.vx=(ax-x)/(d+1)*.03;a.vy=(ay-y)/(d+1)*.03}if(a.k=='cl'&&d<a.s*M*1.3){a.h=1;FX.burst(x,y+a.s*M*.4,'drop',8,.5);tone(700,0,.12,.06,'sine',420)}}}}}
