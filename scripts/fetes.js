/* décor de Noël peint sur toile : nuit ou jour de neige, sapins, chalet, guirlande */
window.dlScene=(()=>{
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,TAU=Math.PI*2;
const canvas=(w,h,d)=>{const c=document.createElement('canvas');c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.scale(d,d);return[c,x]};
const glow=(x,cx,cy,r,col,a=1)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)};
const grad=(x,y0,y1,stops)=>{const g=x.createLinearGradient(0,y0,0,y1);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g};
function ball(x,cx,cy,r,col){const g=x.createRadialGradient(cx-r*.35,cy-r*.4,r*.05,cx,cy,r);g.addColorStop(0,'#fff');g.addColorStop(.18,col[0]);g.addColorStop(.75,col[1]);g.addColorStop(1,col[2]);x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill();
 x.fillStyle='#efbd44';x.fillRect(cx-r*.22,cy-r*1.22,r*.44,r*.3)}
const BALLS=[['#ff5a68','#d80023','#60000f'],['#ffe28a','#eba100','#6e4300'],['#8fd0ff','#016cef','#00276d'],['#f3f6ff','#b2c2df','#6b7690']];
/* un sapin : des centaines d'aiguilles, puis de la neige posée sur les branches */
function fir(x,cx,base,h,night,deco){
 const w=h*.56,dark=night?['#012a22','#034232','#0a5a42']:['#116543','#197d50','#28985f'];
 x.fillStyle=night?'#281409':'#653818';x.fillRect(cx-h*.035,base-h*.1,h*.07,h*.11);
 const tiers=8;
 for(let t=0;t<tiers;t++){
  const k=t/tiers,y=base-h*.08-k*h*.82,hw=w/2*(1-k*.86),th=h*.19*(1-k*.35);
  x.fillStyle=dark[0];x.beginPath();x.moveTo(cx,y-th);x.quadraticCurveTo(cx+hw*.45,y-th*.3,cx+hw,y);x.quadraticCurveTo(cx,y-th*.22,cx-hw,y);x.quadraticCurveTo(cx-hw*.45,y-th*.3,cx,y-th);x.fill();
  const n=Math.round(hw*th/9)+24;
  x.lineWidth=Math.max(.6,h/320);
  for(let i=0;i<n;i++){const u=R()*2-1,v=R(),px=cx+u*hw*(.25+.75*v),py=y-th+th*v*(1-.12*(1-Math.abs(u)))+R()*3,len=h*.018+R()*h*.02,s=u<0?-1:1;
   x.strokeStyle=dark[1+(R()*2|0)];x.beginPath();x.moveTo(px,py);x.lineTo(px+s*len,py+len*(.3+R()*.8));x.stroke()}
  for(let i=0;i<hw*.9;i++){const u=R()*2-1,a=Math.abs(u),px=cx+u*hw,py=y-th*.04-th*(1-a)*.18+R()*th*.1-th*.05;
   x.fillStyle=night?`rgba(${190+R()*30|0},${210+R()*25|0},255,${.35+R()*.4})`:`rgba(255,255,255,${.6+R()*.4})`;x.beginPath();x.ellipse(px,py,1+R()*h*.016,1+R()*h*.007,u*.45,0,TAU);x.fill()}
 }
 if(!deco)return;
 const top=base-h*.9;
 x.strokeStyle='rgba(255,214,110,.75)';x.lineWidth=1;
 for(let t=1;t<7;t++){const y=base-h*.08-t/8*h*.82,hw=w/2*(1-t/8*.86)*.9;x.beginPath();x.moveTo(cx-hw,y-h*.06);x.quadraticCurveTo(cx,y+h*.02,cx+hw,y-h*.03);x.stroke();
  for(let i=0;i<=5;i++){const u=i/5,px=cx-hw+2*hw*u,py=(1-u)*(1-u)*(y-h*.06)+2*u*(1-u)*(y+h*.02)+u*u*(y-h*.03);
   const c=['255,210,90','255,80,90','110,200,255','120,255,150'][(i+t)%4];glow(x,px,py,h*.035,c,night?.9:.5);x.fillStyle=`rgb(${c})`;x.beginPath();x.arc(px,py,h*.006+.6,0,TAU);x.fill()}
  for(let i=0;i<2;i++)ball(x,cx+(R()*1.6-.8)*hw,y+h*.015-R()*h*.04,h*.022,BALLS[(t+i)%4])}
 glow(x,cx,top-h*.02,h*.16,'255,220,110',.85);x.fillStyle='#ffd65a';x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?h*.022:h*.052;x.lineTo(cx+Math.cos(a)*r,top-h*.02+Math.sin(a)*r)}x.fill();
}
function hill(x,W,H,y,amp,c0,c1,ph){x.fillStyle=grad(x,y-amp,H,[c0,c1]);x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=6)x.lineTo(i,y+Math.sin(i/W*4.2+ph)*amp+Math.sin(i/W*11+ph*2)*amp*.25);x.lineTo(W,H);x.fill()}
function cabin(x,cx,y,s,night){
 x.fillStyle=night?'#412110':'#9a5223';x.fillRect(cx-s*.5,y-s*.45,s,s*.45);
 x.strokeStyle='#0004';x.lineWidth=1;for(let i=1;i<6;i++){x.beginPath();x.moveTo(cx-s*.5,y-s*.45+i*s*.075);x.lineTo(cx+s*.5,y-s*.45+i*s*.075);x.stroke()}
 x.fillStyle=night?'#522914':'#ae6831';x.fillRect(cx+s*.2,y-s*.88,s*.13,s*.3);
 x.fillStyle=night?'#c9d8ff':'#fff';x.beginPath();x.moveTo(cx-s*.66,y-s*.4);x.lineTo(cx,y-s*.86);x.lineTo(cx+s*.66,y-s*.4);x.quadraticCurveTo(cx+s*.3,y-s*.5,cx,y-s*.62);x.quadraticCurveTo(cx-s*.3,y-s*.5,cx-s*.66,y-s*.4);x.fill();
 for(const dx of [-.32,.14]){glow(x,cx+s*(dx+.09),y-s*.24,s*.5,'255,176,60',night?.55:.25);x.fillStyle=grad(x,y-s*.34,y-s*.14,['#fff0a8','#ff9d1f']);x.fillRect(cx+s*dx,y-s*.34,s*.18,s*.2);x.strokeStyle='#411e09';x.lineWidth=Math.max(1,s*.018);x.strokeRect(cx+s*dx,y-s*.34,s*.18,s*.2);x.beginPath();x.moveTo(cx+s*(dx+.09),y-s*.34);x.lineTo(cx+s*(dx+.09),y-s*.14);x.moveTo(cx+s*dx,y-s*.24);x.lineTo(cx+s*(dx+.18),y-s*.24);x.stroke()}
 for(let i=0;i<9;i++)glow(x,cx+s*.265+i*i*s*.006,y-s*.92-i*s*.09,s*(.07+i*.022),'220,228,245',night?.16:.45);
}
function night_or_day(W,H,d,night){
 seed=7;const[c,x]=canvas(W,H,d);
 x.fillStyle=grad(x,0,H,night?['#000823','#021850','#0f367e','#21519a']:['#a9d4ff','#d3eaff','#eef7ff','#fff6ee']);x.fillRect(0,0,W,H);
 if(night){for(let i=0;i<W*H/2600;i++){x.fillStyle=`rgba(255,255,255,${.25+R()*.7})`;x.fillRect(R()*W,R()*H*.72,R()<.06?2:1,R()<.06?2:1)}
  const mx=W*.82,my=H*.14,r=Math.min(W,H)*.055;glow(x,mx,my,r*5,'190,215,255',.4);x.fillStyle='#faf6db';x.beginPath();x.arc(mx,my,r,0,TAU);x.fill();x.fillStyle='rgba(150,155,170,.28)';for(const[a,b,s]of[[-.3,-.2,.22],[.25,.15,.3],[-.1,.45,.14],[.35,-.35,.12]]){x.beginPath();x.arc(mx+a*r,my+b*r,s*r,0,TAU);x.fill()}}
 else{glow(x,W*.8,H*.13,Math.min(W,H)*.45,'255,238,190',.95);glow(x,W*.8,H*.13,Math.min(W,H)*.09,'255,255,240',1)}
 const u=Math.min(H,W*1.6);
 hill(x,W,H,H*.7,u*.05,night?'#214c9a':'#c8e1ff',night?'#0e2b68':'#b0d1f9',.6);
 for(let i=0;i<W/13;i++){const px=R()*W;fir(x,px,H*.715+Math.sin(px/W*4.2+.6)*u*.05+R()*u*.02,u*(.04+R()*.035),night)}
 hill(x,W,H,H*.79,u*.035,night?'#5a81cd':'#ffffff',night?'#1e4188':'#d3e7ff',2.6);
 cabin(x,W*.6,H*.8+Math.sin(.6*4.2+2.6)*u*.035+u*.012,u*.17,night);
 hill(x,W,H,H*.9,u*.028,night?'#86a8e9':'#ffffff',night?'#3960b1':'#d9eaff',4.4);
 fir(x,W*.87,H*.945,u*.27,night);fir(x,W*.98,H*.99,u*.36,night);fir(x,W*.02,H*.985,u*.2,night);fir(x,W*.19,H*.955,u*.33,night,true);
 for(let i=0;i<W*H/900;i++){x.fillStyle=`rgba(255,255,255,${R()*(night?.45:.9)})`;x.fillRect(R()*W,H*.8+R()*H*.2,1.2,1.2)}
 return c;
}
/* branches de sapin le long du haut de l'écran, avec boules et nœud */
function garland(W,d){
 seed=11;const H=64,[c,x]=canvas(W,H,d),n=Math.max(2,Math.round(W/190)),step=W/n,at=px=>10+Math.sin((px%step)/step*Math.PI)*15;
 x.lineCap='round';
 for(let px=-6;px<W+6;px+=2.2)for(let i=0;i<5;i++){const a=R()*TAU,len=6+R()*11,py=at(Math.max(0,px))+R()*8-4;x.strokeStyle=['#02542b','#067239','#0f8d45','#024222','#1ca353'][R()*5|0];x.lineWidth=1.1+R();x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*len,py+Math.sin(a)*len*.75);x.stroke()}
 for(let px=0;px<W;px+=2.6){if(R()<.45){x.fillStyle=`rgba(255,255,255,${.5+R()*.5})`;x.beginPath();x.arc(px,at(px)-5+R()*5,.6+R()*1.8,0,TAU);x.fill()}}
 for(let k=0;k<n;k++){const px=k*step+step/2;x.strokeStyle='#efbd44';x.lineWidth=1;x.beginPath();x.moveTo(px,at(px));x.lineTo(px,at(px)+13);x.stroke();ball(x,px,at(px)+19,8,BALLS[k%3])}
 for(let k=0;k<=n;k++){const px=Math.min(W-16,Math.max(16,k*step)),py=14;x.fillStyle=grad(x,py-10,py+22,['#ff4658','#bd001d']);
  for(const s of [-1,1]){x.beginPath();x.moveTo(px,py);x.bezierCurveTo(px+s*20,py-15,px+s*22,py+9,px,py);x.fill();x.beginPath();x.moveTo(px,py);x.lineTo(px+s*4,py+2);x.lineTo(px+s*13,py+22);x.lineTo(px+s*8,py+19);x.lineTo(px+s*4,py+23);x.fill()}
  ball(x,px,py,4.5,BALLS[1])}
 return{c,at,H};
}
/* la neige : des flocons flous qui tombent à plusieurs profondeurs */
function snow(cv,night){
 const x=cv.getContext('2d'),sp=document.createElement('canvas');sp.width=sp.height=32;const s=sp.getContext('2d'),g=s.createRadialGradient(16,16,0,16,16,16);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.95)');g.addColorStop(.7,night?'rgba(220,235,255,.35)':'rgba(91,158,239,.55)');g.addColorStop(1,'rgba(101,168,249,0)');s.fillStyle=g;s.fillRect(0,0,32,32);
 let W=0,H=0,d=1,fl=[],raf=0,last=0;
 const q=()=>window.dlQ?dlQ.niveau:'haute';let vu=q();
 const size=()=>{vu=q();d=vu==='haute'?Math.min(1.5,devicePixelRatio||1):1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;fl=Array.from({length:Math.min(150,W*H/(q()==='moyenne'?9000:4200)|0)},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random(),p:Math.random()*TAU}))};
 /* « réduire les animations » activé sur l'appareil : la neige tombe plus lentement, sans se balancer */
 const doux=matchMedia('(prefers-reduced-motion:reduce)');
 const tick=t=>{raf=requestAnimationFrame(tick);const lent=doux.matches?.35:1,dt=Math.min(.05,(t-last)/1000||0)*lent;if(t-last<30||vu==='basse'&&q()===vu)return;last=t;
  if(innerWidth!==W||innerHeight!==H||vu!==q())size();x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
  const play=cv.parentNode&&cv.parentNode.classList.contains('playing')&&!document.documentElement.classList.contains('dl-loading');
  fl.forEach((f,i)=>{if(play&&i%3)return;f.y+=(18+f.z*f.z*55)*dt;f.p+=dt*(.6+f.z);if(lent===1)f.x+=Math.sin(f.p)*(6+f.z*10)*dt;if(f.y>H+8){f.y=-8;f.x=Math.random()*W}
   const r=1.6+f.z*f.z*f.z*6.5;x.globalAlpha=play?.45:(f.z>.85?.6:.9);x.drawImage(sp,f.x-r,f.y-r,r*2,r*2)})};
 size();raf=requestAnimationFrame(tick);
 return()=>cancelAnimationFrame(raf);
}
return{scene:night_or_day,garland,snow};
})();
/* thèmes de fête : activés tout seuls pendant la période, désactivables dans les paramètres */
(()=>{
const OFF='duelit-fest-off';
const easter=y=>{const a=y%19,b=y/100|0,c=y%100,d=b/4|0,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c/4|0,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return new Date(y,(n/31|0)-1,n%31+1)};
const FEST={
 noel:{ic:'🎄',name:'Noël',hi:'Joyeux Noël !',bits:['❄','❅','❆','❄','•'],c:['#ff3b4e','#ffd23f','#05e156','#3ea6ff'],bg:'#89001d,#420332 45%,#00402c'},
 valentin:{ic:'💝',name:'Saint-Valentin',hi:'Joyeuse Saint-Valentin !',bits:['💗','💖','❤️','💕'],c:['#ff4d8d','#ff8fb8','#fff','#ff2e63'],bg:'#b5004c,#65004a 50%,#2f003d'},
 paques:{ic:'🐣',name:'Pâques',hi:'Joyeuses Pâques !',bits:['🌸','🥚','🌷','🌼'],c:['#ffd6e7','#fff3a3','#aefcbe','#bfe3ff'],bg:'#4f24d6,#0c789e 50%,#0a7040'},
 musique:{ic:'🎶',name:'Fête de la musique',hi:'Bonne fête de la musique !',bits:['🎵','🎶','🎷','🎸'],c:['#ff4d8d','#ffd23f','#15ffd5','#8b6bff'],bg:'#4500bc,#002a8a 50%,#8a0070'},
 national:{ic:'🎆',name:'Fête nationale',hi:'Bonne fête nationale !',bits:['🎆','✨','🎇','✨'],c:['#ff2332','#fff','#3bcbff','#fff'],bg:'#a20013,#271153 50%,#005d91'},
 halloween:{ic:'🎃',name:'Halloween',hi:'Joyeux Halloween !',bits:['🎃','🦇','👻','🕸️'],c:['#ff8a1f','#9b33ff','#ff8a1f','#75ff4d'],bg:'#7a3300,#2b014f 50%,#0a0416'},
 nicolas:{ic:'🎁',name:'Saint-Nicolas',hi:'Bonne Saint-Nicolas !',bits:['🎁','⭐','🍊','🍫'],c:['#ff3b4e','#ffd23f','#fff','#ffd23f'],bg:'#9b0014,#52095d 50%,#071d6b'}
};
const day=(y,m,d)=>new Date(y,m-1,d);
function find(now){
 const q=new URLSearchParams(location.search).get('fete');
 const y=now.getFullYear(),t=day(y,now.getMonth()+1,now.getDate());
 if(q){return FEST[q]?{id:q,tag:q+'-essai'}:null}
 const md=(now.getMonth()+1)*100+now.getDate();
 /* Noël : du 15 décembre au 10 janvier. Les autres fêtes durent 10 jours. */
 if(md>=1215)return{id:'noel',tag:'noel'+y};
 if(md<=110)return{id:'noel',tag:'noel'+(y-1)};
 const E=easter(y),span=(id,a,b)=>t>=a&&t<=b?{id,tag:id+y}:null,near=n=>new Date(y,E.getMonth(),E.getDate()+n);
 return span('valentin',day(y,2,7),day(y,2,16))||span('paques',near(-7),near(2))||span('musique',day(y,6,12),day(y,6,21))||span('national',day(y,6,22),day(y,7,1))||span('halloween',day(y,10,24),day(y,11,2))||span('nicolas',day(y,11,29),day(y,12,8));
}
const get=()=>{try{return localStorage.getItem(OFF)}catch(e){return mem}};
let mem=null;
const put=v=>{mem=v;try{v?localStorage.setItem(OFF,v):localStorage.removeItem(OFF)}catch(e){}};
let cur=find(new Date()),layer=null,shownId='';
const on=()=>!!cur&&get()!==cur.tag;
const MODE='duelit-fest-mode';
let memMode=null,stop=null,size='';
const mode=()=>{try{return localStorage.getItem(MODE)==='light'?'light':'dark'}catch(e){return memMode||'dark'}};
const toggle=()=>{const v=mode()==='dark'?'light':'dark';memMode=v;try{localStorage.setItem(MODE,v)}catch(e){}refresh()};
let back=null;
/* le fond et la guirlande sont repeints quand l'écran change de taille ou de mode */
function paint(){
 if(!layer)return;const F=FEST[shownId],night=mode()==='dark',d=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;
 const key=shownId+night+W+'x'+H;if(key===size)return;
 /* le clavier qui s'ouvre ne doit pas faire bouger le décor */
 if(size.startsWith(shownId+night+W+'x')&&document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
 size=key;
 if(shownId!=='noel'){back.style.background=night?`linear-gradient(165deg,${F.bg})`:`linear-gradient(165deg,#fff6fb,#eef4ff 50%,#fffbe8)`;return}
 back.replaceChildren(window.dlScene.scene(W,H,d,night));
 const G=window.dlScene.garland(W,d),gar=layer.querySelector('.gar');gar.replaceChildren(G.c);
 for(let px=14,i=0;px<W-8;px+=31,i++){const e=document.createElement('i');e.style.cssText=`left:${px}px;top:${G.at(px)+2}px;--c:${F.c[i%F.c.length]};--d:${(i%4)*.35}s`;gar.append(e)}
}
function hi(id){
 if(!id||document.getElementById('dlFestHi'))return;const F=FEST[id];
 const home=document.getElementById('home');
 if(home){const c=document.createElement('div');c.id='dlFestHi';c.innerHTML=`<span>${F.ic}</span><strong>${F.hi}</strong><span>${F.ic}</span>`;
  const at=home.querySelector('#homeSlideTitle')?.closest('#home>*')||home.firstElementChild;at?at.before(c):home.prepend(c)}
}
/* l'iPhone colore la zone de l'heure avec la couleur de la page : on lui donne celle du haut du décor */
function ciel(){if(!shownId)return;const nuit=mode()==='dark',c=shownId==='noel'?(nuit?'#020726':'#b3d3fb'):nuit?(/#[0-9a-f]{3,6}/i.exec(FEST[shownId].bg)||['#1a0d55'])[0]:'#fff6fb';document.documentElement.style.setProperty('--ciel',c);const m=document.getElementById('duelitThemeColor');if(m)m.setAttribute('content',c)}
function deco(){
 const id=on()?cur.id:'';
 const r=document.documentElement;
 r.classList.toggle('dl-fest',!!id);r.classList.toggle('dl-noel',id==='noel');
 if(!document.body)return;
 if(id===shownId){hi(id);return paint()}
 shownId=id;stop?.();stop=null;layer?.remove();back?.remove();layer=back=null;size='';document.getElementById('dlFestHi')?.remove();
 if(!id)return;
 const F=FEST[id];
 r.style.setProperty('--fest-bg',F.bg);
 ciel();
 back=document.createElement('div');back.id='dlFestBg';back.setAttribute('aria-hidden','true');document.body.prepend(back);
 layer=document.createElement('div');layer.id='dlFest';layer.setAttribute('aria-hidden','true');
 let h='<div class="gar">';if(id!=='noel')for(let i=0;i<16;i++)h+=`<i style="--c:${F.c[i%F.c.length]};--d:${(i%4)*.35}s;left:${2+i*6.3}%;top:${[2,9,12,9][i%4]}px"></i>`;h+='</div>';
 if(id==='noel')h='<canvas></canvas>'+h;
 else for(let i=0;i<22;i++){const x=(i*47+13)%100,z=12+(i*7)%13,t=9+(i*5)%9;h+=`<b style="left:${x}%;font-size:${z}px;animation-duration:${t}s;animation-delay:-${(i*13)%17}s">${F.bits[i%F.bits.length]}</b>`}
 layer.innerHTML=h;document.body.append(layer);
 paint();if(id==='noel')stop=window.dlScene.snow(layer.querySelector('canvas'),mode()==='dark');
 hi(id)
}
function refresh(){if(shownId){shownId=null}deco();try{updateEffectiveTheme()}catch(e){}ciel()}
window.dlFest={early(){if(!layer)deco()},on,mode,toggle,now:()=>cur?{...FEST[cur.id],id:cur.id}:null,off(){if(cur){put(cur.tag);deco()}},choose(){put(null);refresh()}};
document.documentElement.classList.toggle('dl-fest',on());
/* mode nuit de la fête posé avant la première image : pas d'éclair blanc */
if(on())document.documentElement.setAttribute('data-duelit-theme',mode()==='dark'?'dark':'light');
const start=()=>{deco();let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(paint,250)});
 /* la guirlande se retire pendant les jeux */
 setInterval(()=>{const n=find(new Date());if((n&&n.tag)!==(cur&&cur.tag)){cur=n;refresh()}
  if(layer)layer.classList.toggle('playing',[...document.querySelectorAll('iframe[srcdoc],#dbPlay,#ticTacToeGame,#connectFourGame,#game,#onlineGame')].some(e=>e.getClientRects().length))},600)};
document.readyState==='loading'?addEventListener('DOMContentLoaded',start):start();
})();
