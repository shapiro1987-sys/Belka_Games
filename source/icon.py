from playwright.sync_api import sync_playwright
import base64
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':900,'height':900});pg.goto('file:///home/claude/belka/ui/index.html');pg.wait_for_timeout(500)
    r=pg.evaluate("""()=>{const N=432,mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;return[c,soft(c.getContext('2d'))]},[a,x]=mk(),[f,y]=mk();
     x.fillStyle=lin(x,0,0,0,N,'#d6dedb','#c9d3b4');CP.fillRect.call(x,0,0,N,N);hills(x,N,N,N*.68,N*.04,'#a9b98a','#86a070',2);now=1;
     y.translate(N*.5,N*.54);const q=N*.0029;y.scale(q,q);y.translate(-100,-108);beast(y,'squirrel',{t:1.2});
     const[c,z]=mk();CP.beginPath.call(z);z.save();CP.beginPath.call(z);CP.roundRect.call(z,0,0,N,N,N*.24);z.clip();z.drawImage(a,-N*.18,-N*.18,N*1.36,N*1.36);z.drawImage(f,-N*.18,-N*.18,N*1.36,N*1.36);z.restore();return[a,f,c].map(q=>q.toDataURL('image/png').split(',')[1])}""")
    for d,n in zip(r,['drawable-nodpi/icon_bg','drawable-nodpi/icon_fg','mipmap-xxxhdpi/icon']):open('/home/claude/belka/res/'+n+'.png','wb').write(base64.b64decode(d))
