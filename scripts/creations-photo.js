
/* DUELIT : créations des enchères en images 3D, assemblées couche par couche */
window.dlLay=(()=>{
const P={"apps":{"L":{"tel":["images/encheres-applications/tel.jpg"],"icones":["images/encheres-applications/icones.webp"]},"ic":{"Duchat":[0,0],"Duflash":[1,0],"Duphoto":[2,0],"Dumail":[3,0],"Duvoix":[4,0],"Duamis":[5,0],"Duvidéo":[0,1],"Duclip":[1,1],"Duciné":[2,1],"Dumagic":[3,1],"Dusérie":[4,1],"Dulive":[5,1],"Dumusic":[0,2],"Durythme":[1,2],"Dunuage":[2,2],"Duville":[3,2],"Duroyaume":[4,2],"Dubattle":[5,2],"Duludo":[0,3],"Dublocs":[1,3],"Ducubes":[2,3],"Dufoot":[3,3],"Dubonbon":[4,3],"Duplan":[5,3],"Dushop":[0,4],"Ducherche":[1,4],"Appareil photo":[2,4],"Météo":[3,4],"Calculatrice":[4,4],"Assistant IA":[5,4]},"quad":[[0.35747,0.05557],[0.73416,0.0968],[0.25908,0.87377]]}},st={},im={};let n=0;
const has=k=>!!P[k],ready=k=>st[k]===2;
function load(k){if(!P[k]||st[k])return;st[k]=1;const L=Object.entries(P[k].L);im[k]={};let left=L.length;
 for(const [name,v] of L){const i=new Image();i.onload=i.onerror=()=>{if(!--left){st[k]=2;n++;dispatchEvent(new Event('dl-photos'))}};i.src=v[0];im[k][name]=i}}
const key=s=>s.replace(/\//g,'');
function list(k,names){
 const u=[...new Set(names.map(key))],o=P[k].ord,by=(a,b)=>(o[a]||0)-(o[b]||0),L=P[k].L;
 if(k==='pizza'){const d=u.find(x=>/^Pâte/.test(x))||'base';return['fond',d,...u.filter(x=>!/^Pâte/.test(x)).sort(by)]}
 if(k==='kebab'){const br=['Pain pita','Pain turc','Galette dürüm'],side=['Boisson fraîche','Frites'],b=u.find(x=>br.includes(x))||'base',s=u.includes('Salade verte');
  return['fond',...side.filter(x=>u.includes(x)),b,...(s?['Salade verte lit']:[]),...u.filter(x=>!br.includes(x)&&!side.includes(x)).sort(by),b+' avant']}
 if(k==='cake'){const F=u.filter(x=>/^Fourrage/.test(x)),C=u.filter(x=>o[x]===50),T=u.filter(x=>o[x]>=100).sort(by);return['fond','base',...F,...C.map((c,i)=>i?c+' coulures':c),...T,...T.map(t=>t+' avant')]}
 return['fond',...u.sort(by)]}
function shot(k,names,px){
 const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.imageSmoothingQuality='high';
 const up=k==='kebab'&&names.some(n=>/^(Tomates|Concombre|Chou)/.test(n))?.075:0;
 for(const q of list(k,names)){const v=P[k].L[q],i=im[k][q];if(v&&i&&i.naturalWidth)x.drawImage(i,v[1]*px,(v[2]-(q==='Falafels'?up:0))*px,v[3]*px,v[4]*px)}
 return{url:c.toDataURL('image/jpeg',.9),labels:[]}}
/* ---------- le téléphone ---------- */
const OLD={"WhatsApp": "Duchat", "Snapchat": "Duflash", "Instagram": "Duphoto", "Telegram": "Dumail", "Discord": "Duvoix", "Facebook": "Duamis", "YouTube": "Duvidéo", "TikTok": "Duclip", "Netflix": "Duciné", "Disney+": "Dumagic", "Prime Video": "Dusérie", "Twitch": "Dulive", "Spotify": "Dumusic", "Apple Music": "Durythme", "SoundCloud": "Dunuage", "GTA Online": "Duville", "Clash Royale": "Duroyaume", "Fortnite": "Dubattle", "Ludo King": "Duludo", "Roblox": "Dublocs", "Minecraft": "Ducubes", "EA Sports FC": "Dufoot", "Candy Crush": "Dubonbon", "Google Maps": "Duplan", "Amazon": "Dushop", "Google": "Ducherche"};
function put(x,name,X,Y,S){const v=P.apps.ic[OLD[name]||name]||P.apps.ic['Assistant IA'],i=im.apps.icones;if(!v)return;const z=i.naturalWidth/6;x.save();x.shadowColor='#1a0550aa';x.shadowBlur=S*.10;x.shadowOffsetY=S*.05;x.drawImage(i,v[0]*z,v[1]*z,z,z,X-S*.08,Y-S*.08,S*1.16,S*1.16);x.restore()}
function phone(names,px){
 const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im.apps.tel,0,0,px,px);
 const [a,b,d]=P.apps.quad,W=300,H=640;x.save();x.setTransform((b[0]-a[0])*px/W,(b[1]-a[1])*px/W,(d[0]-a[0])*px/H,(d[1]-a[1])*px/H,a[0]*px,a[1]*px);
 x.beginPath();x.roundRect(0,0,W,H,40);x.clip();
 x.fillStyle='#0a0618';x.beginPath();x.roundRect(110,11,80,21,11);x.fill();
 x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='center';x.font='800 17px system-ui,sans-serif';x.fillText('9:41',56,23);
 x.beginPath();for(let i=0;i<4;i++)x.roundRect(218+i*6,27-4-i*3,4,5+i*3,1);x.roundRect(250,16,24,12,4);x.fill();
 const n_=names.length,cols=n_>15?4:3,cell=(W-26)/cols,rows=Math.max(1,Math.ceil(n_/cols)),h=Math.min(cell*1.16,(H-150)/rows),S=Math.min(cell*.78,h*.74);
 names.forEach((q,i)=>{const X=13+(i%cols)*cell+(cell-S)/2,Y=52+Math.floor(i/cols)*h;put(x,q,X,Y,S);
  const t=window.dlBuild&&typeof tObject==='function'?tObject(q):q;let f=cols===3?14.5:12;x.font=`800 ${f}px system-ui,sans-serif`;while(x.measureText(t).width>cell-3&&f>7){f-=.5;x.font=`800 ${f}px system-ui,sans-serif`}
  x.save();x.shadowColor='#1a0550';x.shadowBlur=5*px/900;x.fillStyle='#fff';x.fillText(t,X+S/2,Y+S+S*.16);x.restore()});
 /* barre du bas en verre */
 x.fillStyle='#ffffff33';x.beginPath();x.roundRect(14,H-84,W-28,62,24);x.fill();x.strokeStyle='#ffffff66';x.lineWidth=1.5;x.stroke();
 if(!n_){x.fillStyle='#fff';x.font='900 24px system-ui,sans-serif';x.fillText('+',W/2,H/2)}
 x.fillStyle='#fff';x.beginPath();x.roundRect(100,H-13,100,5,3);x.fill();
 const top=names.slice(0,4);top.forEach((q,i)=>put(x,q,W/2+(i-(top.length-1)/2)*62-22,H-75,44));
 const g=x.createLinearGradient(0,0,W,H*.8);g.addColorStop(0,'#ffffff3d');g.addColorStop(.30,'#ffffff14');g.addColorStop(.302,'#fff0');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.restore();return c.toDataURL('image/jpeg',.9)}
/* l'écran seul, pour la vue qui tourne */
function screen(names,w){
 const c=document.createElement('canvas');const px=900;c.width=w;c.height=Math.round(w*640/300);const x=c.getContext('2d');x.imageSmoothingQuality='high';{const g=x.createLinearGradient(0,0,c.width,c.height);g.addColorStop(0,'#ff6ab0');g.addColorStop(.45,'#8a4bff');g.addColorStop(1,'#22c8ff');x.fillStyle=g;x.fillRect(0,0,c.width,c.height)}
 const W=300,H=640;x.save();x.scale(w/W,w/W);
 x.fillStyle='#0a0618';x.beginPath();x.roundRect(110,11,80,21,11);x.fill();
 x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='center';x.font='800 17px system-ui,sans-serif';x.fillText('9:41',56,23);
 x.beginPath();for(let i=0;i<4;i++)x.roundRect(218+i*6,27-4-i*3,4,5+i*3,1);x.roundRect(250,16,24,12,4);x.fill();
 const n_=names.length,cols=n_>15?4:3,cell=(W-26)/cols,rows=Math.max(1,Math.ceil(n_/cols)),h=Math.min(cell*1.16,(H-150)/rows),S=Math.min(cell*.78,h*.74);
 names.forEach((q,i)=>{const X=13+(i%cols)*cell+(cell-S)/2,Y=52+Math.floor(i/cols)*h;put(x,q,X,Y,S);
  const t=window.dlBuild&&typeof tObject==='function'?tObject(q):q;let f=cols===3?14.5:12;x.font=`800 ${f}px system-ui,sans-serif`;while(x.measureText(t).width>cell-3&&f>7){f-=.5;x.font=`800 ${f}px system-ui,sans-serif`}
  x.save();x.shadowColor='#1a0550';x.shadowBlur=5*px/900;x.fillStyle='#fff';x.fillText(t,X+S/2,Y+S+S*.16);x.restore()});
 /* barre du bas en verre */
 x.fillStyle='#ffffff33';x.beginPath();x.roundRect(14,H-84,W-28,62,24);x.fill();x.strokeStyle='#ffffff66';x.lineWidth=1.5;x.stroke();
 if(!n_){x.fillStyle='#fff';x.font='900 24px system-ui,sans-serif';x.fillText('+',W/2,H/2)}
 x.fillStyle='#fff';x.beginPath();x.roundRect(100,H-13,100,5,3);x.fill();
 const top=names.slice(0,4);top.forEach((q,i)=>put(x,q,W/2+(i-(top.length-1)/2)*62-22,H-75,44));
 const g=x.createLinearGradient(0,0,W,H*.8);g.addColorStop(0,'#ffffff3d');g.addColorStop(.30,'#ffffff14');g.addColorStop(.302,'#fff0');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.restore();return c}
function icon(name,px){
 const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.imageSmoothingQuality='high';
 let g=x.createRadialGradient(px*.5,px*.36,0,px*.5,px*.4,px*.75);g.addColorStop(0,'#a56bff');g.addColorStop(.55,'#5a22d8');g.addColorStop(1,'#26087a');x.fillStyle=g;x.fillRect(0,0,px,px);
 for(const [a,b,r,q] of [[.12,.16,.035,'#ffb4ee'],[.88,.12,.05,'#9fe0ff'],[.9,.52,.025,'#ffe3a0'],[.08,.56,.045,'#ffe3a0'],[.76,.05,.02,'#fff']]){x.save();x.filter=`blur(${px*.006}px)`;x.globalAlpha=.75;x.fillStyle=q;x.beginPath();x.arc(a*px,b*px,r*px,0,7);x.fill();x.restore()}
 g=x.createLinearGradient(0,px*.80,0,px);g.addColorStop(0,'#3a10a8');g.addColorStop(1,'#1c0560');x.fillStyle=g;x.fillRect(0,px*.80,px,px*.2);
 const S=px*.60;x.save();x.translate(0,px*1.665);x.scale(1,-1);x.globalAlpha=.22;put(x,name,px*.2,px*.03+px*.2,S);x.restore();
 put(x,name,px*.2,px*.19,S);return c.toDataURL('image/jpeg',.92)}
const plan=(k,name)=>P[k]&&P[k].plan&&P[k].plan[key(name)]||null;
const GK={pizza:'pizza',kebab:'kebab',island:'island',cake:'cake',apps:'apps'};
setInterval(()=>{const k=GK[document.body.dataset.gk];if(k)load(k)},400);
return{screen,has,ready,load,shot,phone,icon,plan,get stamp(){return n}}
})();
