const $=i=>document.getElementById(i),T=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
/* ---------- сохранение, слова, звук ---------- */
let S={lang:'en',snd:true,mus:true,tab:0,pond:0,train:0,stars:0,log:[],who:-1};
try{Object.assign(S,JSON.parse(localStorage.getItem('lg1')||'{}'))}catch(e){}
/* 29 декабря: игры на английском. Старый сохранённый русский один раз сбрасывается */
if(!S.en1){S.lang='en';S.en1=1}
const save=()=>{try{localStorage.setItem('lg1',JSON.stringify(S))}catch(e){}};
const W={ru:{pond:'Пруд',train:'Паровозики',adult:'Родителям',me:'Привет! Меня зовут ',ask:['Во что поиграем?','Выбирай игру!','Поиграем вместе?'],
  hPond:'Покорми каждую рыбку. Только один раз!',hTrain:'Отвези зверят домой. Нажимай на жёлтые стрелки!',
  full:['Эта рыбка уже поела. Поищи другую!','Она сыта. А кто ещё голодный?','Ничего страшного! Попробуй другую рыбку.'],
  lost:['Ой, не тот домик. Поезд вернётся, попробуем ещё!','Ничего страшного! Он сейчас приедет снова.','Бывает! Посмотри, куда показывает стрелка.'],
  ok:['Так держать!','Ура!','Вот это да!','Правильно!'],good:['Молодец! Всё получилось!','Отлично! Я так за тебя радуюсь!','Ура! Здорово вышло!'],hard:['Было трудно, но ты справляешься!','Мы не сдались, и всё получилось!','С каждым разом выходит лучше!'],end:'Здорово поиграли! Теперь можно отдохнуть.'},
 en:{pond:'Pond',train:'Trains',adult:'Parents',me:'Hi! My name is ',ask:['What shall we play?','Pick a game!','Shall we play together?'],
  hPond:'Feed every fish. Only one time!',hTrain:'Take the animals home. Tap the yellow arrows!',
  full:['This fish has eaten. Find another one!','She is full. Who is still hungry?','That is okay! Try another fish.'],
  lost:['Oops, wrong house. The train will come back!','That is okay! Here it comes again.','It happens! See where the arrow points.'],
  ok:['Keep going!','Hooray!','Wow!','That is right!'],good:['Well done! You did it!','Great job! I am so happy for you!','Hooray! That was wonderful!'],hard:['That was tricky, and you kept going!','We did not give up, and we did it!','You get better every time!'],end:'That was fun! Now it is time for a rest.'}};
/* ведущие: свои персонажи. имя, любимое словечко, высота и скорость голоса */
const HO=[{ru:['Белка-Шмелка','Орешки-кренделёшки!'],en:['Belka-Shmelka','Nutty-nuts!'],p:1.35,s:1},{ru:['ёжик Пуговкин','Пых-пых-пых!'],en:['Button the hedgehog','Puff, puff!'],p:1,s:.88},{ru:['осьминожка Буля','Буль-буль!'],en:['Bloop the octopus','Blub, blub!'],p:1.5,s:.92},{ru:['дракончик Чих','Ап-чхи! Ой!'],en:['Achoo the dragon','A-choo! Oops!'],p:1.15,s:1},{ru:['сова Угуша','Угу-угу!'],en:['Hoolie the owl','Hoo-hoo!'],p:.9,s:.85},{ru:['робот Дзынь','Дзынь-дзынь!'],en:['Ding the robot','Ding-ding!'],p:.7,s:.95},{ru:['улитка Ракета','Вжу-у-ух!'],en:['Rocket the snail','Whoosh!'],p:1.25,s:.9}];
const w=k=>{const v=W[S.lang][k];return Array.isArray(v)?v[Math.random()*v.length|0]:v},me=()=>HO[S.who],nm=()=>me()[S.lang][0],pet=()=>me()[S.lang][1];
let mood='hi',mt=2.5,talk=0;const feel=(m,t=1.6)=>{mood=m;mt=t};
/* Записанные голоса: voice/<ведущий><язык>.mp3, в voice/index.json начало и длина каждой фразы. Нет записи: читает голос устройства. */
let VI=null,vt=0,src=null;const VB={};
fetch('voice/index.json').then(r=>r.json()).then(j=>{VI=j;voice()}).catch(()=>{});
const actx=()=>{ac=ac||new AudioContext();if(ac.state=='suspended')ac.resume();return ac};
let VW=0,VH=0,M=0,G=null,now=0;
function voice(){const k=S.who+S.lang;if(!VI||!VI[k])return null;if(!VB[k]){for(const o in VB)if(o[0]!=S.who)delete VB[o];VB[k]=fetch('voice/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new OfflineAudioContext(1,1,44100).decodeAudioData(b)).catch(()=>{delete VB[k];return null})}return VB[k]}
function hush(){vt++;try{speechSynthesis.cancel()}catch(e){}if(src){try{src.forEach(q=>q.stop())}catch(e){}src=null}}
function robot(t){try{const u=new SpeechSynthesisUtterance(t);u.lang=S.lang=='ru'?'ru-RU':'en-CA';u.rate=me().s*.95;u.pitch=me().p;speechSynthesis.speak(u)}catch(e){}}
function say(...a){a=a.filter(Boolean);const t=a.join(' ');talk=Math.min(4,.5+t.length*.06);hush();if(!S.snd)return;const my=vt,k=S.who+S.lang,V=voice(),c=V&&a.map(q=>VI[k][q]);
 if(!V||c.some(q=>!q))return robot(t);
 V.then(b=>{if(my!=vt)return;if(!b)return robot(t);try{const x=actx();let n=x.currentTime+.04;talk=c.reduce((s,q)=>s+q[1]+.12,0);src=c.map(q=>{const s=x.createBufferSource(),g=x.createGain();s.buffer=b;g.gain.value=1.1;s.connect(g).connect(x.destination);s.start(n,Math.max(0,q[0]-.03),q[1]+.09);n+=q[1]+.14;return s})}catch(e){}})}
let ac;
function tone(f,t=0,d=.18,v=.12,type='sine',f2){if(!S.snd)return;try{ac=ac||new AudioContext();if(ac.state=='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.015);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.05)}catch(e){}}
function hiss(d=.2,f=1800,v=.1,t=0,f2){if(!S.snd)return;try{const x=actx(),n=x.currentTime+t,b=x.createBuffer(1,x.sampleRate*d|0,x.sampleRate),q=b.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=(Math.random()*2-1)*(1-i/q.length);const o=x.createBufferSource(),g=x.createGain(),l=x.createBiquadFilter();l.type='bandpass';l.Q.value=.8;l.frequency.setValueAtTime(f,n);if(f2)l.frequency.exponentialRampToValueAtTime(f2,n+d);o.buffer=b;g.gain.value=v;o.connect(l).connect(g).connect(x.destination);o.start(n)}catch(e){}}
const bell=(f,t=0,v=.1)=>{tone(f,t,.5,v);tone(f*2.01,t,.25,v*.35);tone(f*3,t,.09,v*.2,'triangle')},SC=[523,587,659,784,880,1047];
const sfx={eat(k){bell(SC[k%6],0,.11);bell(SC[(k+2)%6],.08,.09);hiss(.12,3000,.03)},no(){tone(330,0,.14,.09,'sine',240);tone(262,.13,.22,.09,'sine',190)},click(){tone(620,0,.07,.1,'sine',900);hiss(.04,2600,.05)},home(){[0,2,3,5].forEach((k,i)=>bell(SC[k],i*.08,.09))},win(){[0,2,3,5,3,5].forEach((k,i)=>bell(SC[k],i*.12,.11));hiss(.5,2400,.04,.5,5200)},toot(){tone(440,0,.25,.045,'triangle');tone(554,0,.25,.035,'triangle');hiss(.25,1200,.04)},pop(){tone(420,0,.08,.12,'sine',1100);hiss(.05,1800,.06)}};
/* музыка: тихая музыкальная шкатулка, у каждой игры своя тональность */
const MU={t:0,i:0,k:0,seed:1,tick(){if(!S.mus||!S.snd||!ac||ac.state!='running'||document.hidden)return;const n=ac.currentTime;if(this.t<n-.5)this.t=n+.1;while(this.t<n+.25){const b=this.i%16,base=[262,294,247,220,277][this.k%5],pn=[0,2,4,7,9,12,14],ch=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]][(this.i>>4)%4],q=talk>0?.35:1,f=s=>base*Math.pow(2,s/12);this.seed=(this.seed*73+41)%997;if(b%4==0)this.n(f(ch[(b/4)%3]-12),.03*q,1.1);if(b%2==0?this.seed%5<3:this.seed%9<2)this.n(f(pn[this.seed%7]+12),.022*q,.7);if(b==0)this.n(f(ch[0]-24),.035*q,1.8);this.t+=.21;this.i++}},n(f,v,d){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,this.t);g.gain.linearRampToValueAtTime(v,this.t+.012);g.gain.exponentialRampToValueAtTime(.0004,this.t+d);o.connect(g).connect(ac.destination);o.start(this.t);o.stop(this.t+d+.05)}};

