const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Preloader
addEventListener('load',()=>setTimeout(()=>$('#preloader').classList.add('done'),reduced?0:2000));
setTimeout(()=>$("#preloader").classList.add("done"),4200);
// Nav
const burger=$('.burger'),nav=$('.pillnav');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'×':'☰'};
$$('.pillnav a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
// Hero parallax
if(!reduced)addEventListener('scroll',()=>{
 const y=scrollY;if(y<innerHeight){$('.mega').style.transform=`translateY(${y*.22}px)`;$('.hero-portrait').style.transform=innerWidth<680?`translateY(${y*.1}px)`:`translateX(-50%) translateY(${y*.1}px)`}
},{passive:true});
// Reveal
$$('section h2,.feature-card,.about-card,.accordion details').forEach(el=>el.classList.add('reveal'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on')}),{threshold:.14});
$$('.reveal').forEach(el=>io.observe(el));
// Scramble role titles
(function(){const el=$('#scramble');const roles=['VIDEO CREATOR','PHOTOGRAPHER','CREATIVE TECHNOLOGIST','WEB DESIGNER'];
 const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ#/@';let i=0;
 function scrambleTo(word){let frame=0;const total=22;
  const t=setInterval(()=>{frame++;el.textContent=word.split('').map((c,j)=>c===' '?' ':(j<word.length*frame/total?c:chars[Math.floor(Math.random()*chars.length)])).join('');
   if(frame>=total){el.textContent=word;clearInterval(t)}},34)}
 if(!reduced)setInterval(()=>{i=(i+1)%roles.length;scrambleTo(roles[i])},3400);
})();
// Marquee duplicate for loop
const track=$('#track');if(track)track.innerHTML+=track.innerHTML;
// Works drum
(function(){const drum=$('#drum');if(!drum)return;const _drum=drum,cards=$$('.drum-card'),label=$('#drumLabel');
 const names=['ELITE TOURS','ORCHARD','ODDVERSEBLOX','DIAPREDICT','IGI 3: SALT LINE'];
 const n=cards.length,radius=innerWidth<680?300:430;let idx=0;
 cards.forEach((c,i)=>c.style.transform=`rotateY(${i*360/n}deg) translateZ(${radius}px)`);
 function go(d){idx=(idx+d+n)%n;drum.style.transform=`translateZ(-${radius}px) rotateY(${-idx*360/n}deg)`;label.textContent=names[idx]}
 drum.style.transform=`translateZ(-${radius}px)`;label.textContent=names[0];
 $('#drumNext').onclick=()=>go(1);$('#drumPrev').onclick=()=>go(-1);
 let sx=null;drum.addEventListener('pointerdown',e=>sx=e.clientX);
 drum.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;if(Math.abs(dx)>42)go(dx<0?1:-1);sx=null});
})();
// Accordion one open
$$('.accordion details').forEach(d=>d.addEventListener('toggle',()=>{
 if(d.open)$$('.accordion details').forEach(o=>{if(o!==d)o.open=false})}));
// Cursor trail on dark
(function(){if(reduced||!matchMedia('(pointer:fine)').matches)return;
 const cv=$('#trail'),ctx=cv.getContext('2d');let pts=[];
 function size(){cv.width=innerWidth;cv.height=innerHeight}size();addEventListener('resize',size);
 addEventListener('pointermove',e=>{pts.push({x:e.clientX,y:e.clientY,a:1});if(pts.length>42)pts.shift()},{passive:true});
 (function tick(){ctx.clearRect(0,0,cv.width,cv.height);ctx.lineWidth=1.4;
  for(let i=1;i<pts.length;i++){pts[i].a*=.94;ctx.beginPath();ctx.moveTo(pts[i-1].x,pts[i-1].y);ctx.lineTo(pts[i].x,pts[i].y);
   ctx.strokeStyle=`rgba(140,140,140,${pts[i].a*.55})`;ctx.stroke()}
  pts=pts.filter(p=>p.a>.03);requestAnimationFrame(tick)})();
})();


(function(){const cv=document.getElementById('particlePortrait');if(!cv)return;const ctx=cv.getContext('2d');const img=new Image();img.src='assets/about-photo.jpg';let pts=[],mouse={x:-999,y:-999},W=0,H=0,raf=0;
function build(){const r=cv.getBoundingClientRect();const DPR=Math.min(devicePixelRatio,1.5);W=cv.width=Math.round(r.width*DPR);H=cv.height=Math.round(r.height*DPR);
const off=document.createElement('canvas');const iw=400,ih=Math.round(iw*img.height/img.width);off.width=iw;off.height=ih;const o=off.getContext('2d');o.drawImage(img,0,0,iw,ih);const data=o.getImageData(0,0,iw,ih).data;
const scale=(innerWidth<680?Math.max(W/iw,H/ih):Math.min(W/iw,H/ih)*0.96),ox=(W-iw*scale)/2,oy=(H-ih*scale)/2;pts=[];
for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){const i=(y*iw+x)*4;if(data[i+3]<90)continue;const lum=data[i];pts.push({hx:ox+x*scale,hy:oy+y*scale,x:ox+x*scale,y:oy+y*scale,vx:0,vy:0,lum});}}
function tick(){ctx.clearRect(0,0,W,H);const R=140*devicePixelRatio;
for(const p of pts){const dx=p.x-mouse.x,dy=p.y-mouse.y,d2=dx*dx+dy*dy;if(d2<R*R&&d2>0.01){const d=Math.sqrt(d2),f=(1-d/R)*5*devicePixelRatio;p.vx+=dx/d*f;p.vy+=dy/d*f;}
p.vx+=(p.hx-p.x)*0.028;p.vy+=(p.hy-p.y)*0.028;p.vx*=0.86;p.vy*=0.86;p.x+=p.vx;p.y+=p.vy;
const s=Math.max(1.1*devicePixelRatio,(p.lum/255)*2.5*devicePixelRatio);ctx.fillStyle=`rgb(${p.lum},${p.lum},${p.lum})`;ctx.beginPath();ctx.arc(p.x,p.y,s,0,6.283);ctx.fill();}
raf=requestAnimationFrame(tick);}
img.onload=()=>{build();tick();};
addEventListener('resize',()=>{if(img.complete&&img.width)build();});
function pos(e){const r=cv.getBoundingClientRect();const t=e.touches?e.touches[0]:e;const DPR=Math.min(devicePixelRatio,1.5);mouse.x=(t.clientX-r.left)*DPR;mouse.y=(t.clientY-r.top)*DPR;}
cv.addEventListener('pointermove',pos);cv.addEventListener('pointerleave',()=>{mouse.x=-999;mouse.y=-999;});
cv.addEventListener('touchmove',pos,{passive:true});cv.addEventListener('touchend',()=>{mouse.x=-999;mouse.y=-999;});
})();


(function(){const cv=document.getElementById('morphCanvas');if(!cv)return;const ctx=cv.getContext('2d');const N=1500,pts=[];const cols=['#f5a623','#ff7a1a','#2ec4b6','#e63946','#f2ede6'];
for(let i=0;i<N;i++)pts.push({t:Math.random()*6.283,u:Math.random(),v:Math.random(),c:cols[i%5],x:0,y:0});
let W,H,shape=0,prog=0,last=performance.now(),mx=-9999,my=-9999;
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
cv.parentElement.addEventListener('pointerleave',()=>{mx=my=-9999;});
function resize(){const r=cv.parentElement.getBoundingClientRect();W=cv.width=r.width;H=cv.height=r.height;}resize();addEventListener('resize',resize);
function target(p,s,time){const cx=W*0.72,cy=H*0.5,R=Math.min(W,H)*0.34;
if(s===0){const a=p.t+time*0.0002,r=R*Math.sqrt(p.u);return[cx+Math.cos(a)*r,cy+Math.sin(a)*r*0.92];}
if(s===1){const a=p.t,rr=R*(0.45+0.55*Math.abs(Math.sin(a*2.5)))*Math.sqrt(p.u);return[cx+Math.cos(a+time*0.00015)*rr,cy+Math.sin(a+time*0.00015)*rr];}
if(s===2){const k=p.u;return[cx+R*0.7-k*R*2.1,cy+R*0.55-k*R*1.25+(p.v-0.5)*R*0.55*k];}
const a=p.t+p.u*5+time*0.00025,r=R*1.25*p.u;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r*0.42];}
function tick(now){const sec=cv.parentElement.getBoundingClientRect();const total=document.documentElement.scrollHeight-innerHeight;const sc=Math.min(1,Math.max(0,scrollY/total));const f=(window.__shape!=null?window.__shape:sc*3);shape=Math.floor(f);prog=f-shape;
ctx.clearRect(0,0,W,H);
for(const p of pts){const a=target(p,Math.min(3,shape),now),b=target(p,Math.min(3,shape+1),now);const e=prog*prog*(3-2*prog);const x=a[0]+(b[0]-a[0])*e,y=a[1]+(b[1]-a[1])*e;const dx=p.x-mx,dy=p.y-my,dist=Math.hypot(dx,dy);if(dist<150&&dist>0.1){const f=(150-dist)/150*7;p.x+=dx/dist*f;p.y+=dy/dist*f;}p.x+=(x-p.x)*0.045;p.y+=(y-p.y)*0.045;ctx.fillStyle=p.c;ctx.globalAlpha=0.75;ctx.fillRect(p.x,p.y,1.8,1.8);}
ctx.globalAlpha=1;requestAnimationFrame(tick);}requestAnimationFrame(tick);})();

if(matchMedia('(pointer:coarse)').matches){const h=document.querySelector('.particle-hint');if(h)h.textContent='TOUCH AND DRAG OVER ME';}


addEventListener('pointermove',e=>{if(innerWidth<680)return;const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);const m=document.querySelector('.mega');if(m&&scrollY<innerHeight)m.style.translate=`${x*-18}px ${y*-10}px`;});


(function(){const pts=document.querySelectorAll('.cols>div');const words=['VIDEO CREATOR','WEB DESIGNER','CREATIVE TECHNOLOGIST'];const el=document.getElementById('scramble');
const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){const i=[...pts].indexOf(en.target);window.__shape=i;pts.forEach(p=>p.classList.toggle('active',p===en.target));
if(el){let fr=0;const word=words[i],chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ#*';const iv=setInterval(()=>{el.textContent=word.split('').map((c,j)=>j<fr?c:(c===' '?' ':chars[Math.random()*chars.length|0])).join('');fr+=0.7;if(fr>word.length){el.textContent=word;clearInterval(iv);}},40);}}});},{threshold:.55});
pts.forEach(p=>io.observe(p));})();
