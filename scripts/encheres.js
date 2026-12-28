
/* enchères : l'objet en gros plan 3D et une mise plus vivante */
(()=>{
const $=id=>document.getElementById(id);
const vis=e=>!!e&&e.getClientRects().length>0;
const themeKind=()=>window.dlBuild?dlBuild.kind(typeof selectedTheme!=='undefined'?selectedTheme:''):'';
const euro=n=>n.toLocaleString(({de:'de-DE',es:'es-ES',en:'en-GB',lb:'lb-LU'})[typeof currentLanguage!=='undefined'?currentLanguage:'fr']||'fr-FR')+' €';

/* ---------- gros plan : seulement l'objet mis en vente ---------- */
const cache=new Map(),bases={};
function box(o){
 const P=o.mesh.p,M=o.t.M;let mb=o.mesh._bb;
 if(!mb){mb=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<P.length;i+=3)for(let a=0;a<3;a++){mb[a]=Math.min(mb[a],P[i+a]);mb[a+3]=Math.max(mb[a+3],P[i+a])}o.mesh._bb=mb}
 const out=[1e9,1e9,1e9,-1e9,-1e9,-1e9];
 for(let c=0;c<8;c++){const x=mb[c&1?3:0],y=mb[c&2?4:1],z=mb[c&4?5:2];
  for(let a=0;a<3;a++){const v=M[a]*x+M[4+a]*y+M[8+a]*z+M[12+a];out[a]=Math.min(out[a],v);out[a+3]=Math.max(out[a+3],v)}}
 return out;
}
/* les sauces et les crèmes se présentent dans un bol */
const BOWL=[[/Sauce tomate|Ketchup/,'#b81200','#f42f00'],[/Crème fraîche|Yaourt/,'#fff0c4','#fff8de'],[/Mayonnaise|Sauce à l/,'#ffeca7','#fff4cd'],[/Moutarde/,'#db9e00','#ffc30b'],[/Sauce barbecue/,'#500e00','#8a2200'],[/Sauce épicée/,'#c42800','#f85500'],[/Sauce burger/,'#fc891e','#ffb153'],
 [/Pâte à tartiner|Chocolat noir/,'#320e00','#572000'],[/Chocolat blanc|Lait concentré/,'#ffe7a9','#fff3d6'],[/Caramel/,'#9f4c00','#db7c00'],[/Miel|Sirop/,'#c67b00','#ffb007'],[/Confiture/,'#7e0017','#bc0020'],[/Marmelade/,'#cc5a00','#fe8b00'],[/marrons/,'#7c3a0e','#a05821'],[/cacahuète/,'#b76800','#ea9615'],[/Huile/,'#cc4900','#ff7905'],[/Beurre fondu/,'#ffb809','#ffd24c']];
function bowl(c1,c2,px){
 const {memo:m,model:T,mat,lathe,sheet,rbox,noise,paint}=R3D,objs=[],add=(mesh,t,mm)=>objs.push({mesh,t,m:mm});
 add(m('bwT',()=>rbox(9,.3,9,.02,2)),T(0,-.16,0),mat('#9a5824','#673711',{k:11,r:.45,sp:.22}));
 add(m('bwl',()=>lathe([[0,0],[.55,0],[.72,.05],[1.02,.4],[1.12,.72],[1.07,.74],[.96,.45],[.68,.16],[0,.13]],90)),T(0,0,0),mat('#f7f4ee','#eee7d9',{r:.14,sp:.65,w:.2}));
 const pale=parseInt(c1.slice(3,5),16)>200;const sauce=mat(c1,c2,pale?{k:1,q:.5,s:2.4,r:.3,sp:.35,w:.4,e:.22}:{k:12,s:2.4,r:.1,sp:.8,w:.3});
 add(m('bwsauce',()=>sheet(()=>.97,(x,z,t,a)=>{const rr=t*.97;return Math.sin(rr*11-a*2)*.022*(1-t)+noise(x*3,z*3,2)*.012+(1-t*t)*.04},.02,90,26)),T(0,.54,0),sauce);
 return paint({objs,at:[0,.42,0],dist:5.2,fov:.5,pitch:.72,yaw:.3,shadow:2.2,bg:['#693917','#231106'],light:[-.5,.8,.5],ao:.08},px).url;
}
function solo(k,name,px=440){
 if(k!=='apps'&&window.dl3D&&dl3D.has(k))return dl3D.item(k,name,Math.min(px,640));const key=k+'|'+name+'|'+px+(k==='apps'&&window.dlLay?dlLay.stamp:'');if(cache.has(key))return cache.get(key);
 let url=null;
 try{
  if(k==='apps'){url=dlPhone.icon(name,px);cache.set(key,url);return url}
  const liquid=(k==='pizza'||k==='burger'||k==='crepe')&&BOWL.find(x=>x[0].test(name))||k==='kebab'&&KSAUCE[name];
  if(liquid&&window.R3D&&R3D.init())url=bowl(liquid[1],liquid[2],px);
  else if(window.R3D&&R3D.init()){
   const base=bases[k]||(bases[k]=new Set(R3D.scenes[k]([]).objs.map(o=>o.mesh)));
   const sc=R3D.scenes[k]([name]);
   const mine=sc.objs.filter(o=>!base.has(o.mesh));
   if(mine.length){
    const b=mine.map(box).reduce((a,c)=>a.map((v,i)=>i<3?Math.min(v,c[i]):Math.max(v,c[i])));
    const at=[(b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2];
    const rad=Math.max(.3,Math.hypot(b[3]-b[0],b[4]-b[1],b[5]-b[2])/2);
    const food=['burger','pizza','crepe','mcdo','kebab','cake'].includes(k);
    const m=R3D.memo,T=R3D.model,y=b[1];
    const floor=food
     ?{mesh:m('soloBoard',()=>R3D.cyl(1,1,.08,90,.02)),t:T(at[0],y-.085,at[2],0,0,0,rad*1.12,1,rad*1.12),m:R3D.mat('#d48a40','#9e591b',{k:2,s:2.4,r:.45,sp:.25})}
     :{mesh:m('soloFloor',()=>R3D.rbox(2,.1,2,.02,2)),t:T(at[0],y-.06,at[2],0,0,0,rad*4,1,rad*4),m:R3D.mat('#ca8d52','#9b6331',{k:11,r:.45,sp:.2})};
    const fov=.42,dist=rad/Math.sin(fov/2)*1.02;
    url=R3D.paint({objs:[floor,...mine],at,dist,fov,pitch:food?.78:.42,yaw:.35,shadow:rad*1.7,bg:food?['#693917','#231106']:['#f4efff','#9583dc'],light:[-.5,.8,.5],ao:.06},px).url;
   }else url=R3D.paint(sc,px).url;
  }
 }catch(e){console.error(e)}
 cache.set(key,url);if(cache.size>80)cache.delete(cache.keys().next().value);return url;
}
const KSAUCE={'Sauce blanche':[0,'#fff4d6','#fff9ea'],'Sauce samouraï':[0,'#f55800','#ff882d'],'Harissa':[0,'#8c0800','#bc0f00'],'Ketchup':[0,'#b81200','#f42f00'],'Sauce algérienne':[0,'#dc9b00','#ffc40b']};
function show(host,name){
 const k=themeKind();if(!host||!k||!name)return;
 const P=window.dlPhoto,real=P&&P.mode==='photo'?P.item(k,name):null;
 const sig=k+'|'+name+(real?'|photo':'');if(host.dataset.solo===sig&&host.querySelector('.dl-solo'))return;
 const url=real||solo(k,name);if(!url)return;
 host.dataset.solo=sig;host.innerHTML='';
 const img=document.createElement('img');img.className=real?'dl-solo dl-real':'dl-solo';img.alt=name;img.src=url;
 host.append(img);
}

/* ---------- la mise ---------- */
window.dlSolo=solo;
/* entre deux objets, l'ancien nom reste affiché : l'image ne doit pas prendre de l'avance */
function current(){
 const it=auctionItems[auctionIndex];if(!it)return;
 const shown=$('itemName').textContent,n=typeof tObject==='function'?tObject(it[1]):it[1];
 if(window.dlI18n?dlI18n.eq(shown,n):shown===n)show($('itemArt'),it[1]);
}
const STEPS=[1,5,10,25];
let shownPrice=new WeakMap();
function roll(el,to){
 const from=shownPrice.has(el)?shownPrice.get(el):to;
 if(el.dataset.to===String(to))return;el.dataset.to=to;shownPrice.set(el,to);
 if(from===to){el.textContent=euro(to);return}
 const t0=performance.now();el.classList.remove('dl-bump');void el.offsetWidth;el.classList.add('dl-bump');
 (function step(now){if(el.dataset.to!==String(to))return;const p=Math.min(1,(now-t0)/450);el.textContent=euro(Math.round(from+(to-from)*p));if(p<1)requestAnimationFrame(step)})(t0);
 /* si l'écran est en arrière-plan, l'animation ne tourne pas */
 setTimeout(()=>{if(el.dataset.to===String(to))el.textContent=euro(to)},600);
}
function gavel(card){
 const g=document.createElement('b');g.className='dl-gavel';g.textContent='🔨';card.append(g);setTimeout(()=>g.remove(),900);
}
function quickRow(onPick){
 const row=document.createElement('div');row.className='dl-quick';
 row.innerHTML=STEPS.map(n=>`<button type="button" data-n="${n}"><span>+${n} €<\/span><small><\/small><\/button>`).join('');
 row.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)onPick(+b.dataset.n)};
 return row;
}
function paintQuick(row,price,budget,picked,can){
 [...row.children].forEach(b=>{const n=+b.dataset.n,total=price+n;
  b.disabled=!can||total>budget;b.classList.toggle('on',picked===n&&!b.disabled);
  const s=b.querySelector('small'),t='→ '+total+' €';if(s.textContent!==t)s.textContent=t});
}
function offline(){
 const card=$('auctionPanel');if(!card||typeof gamePlayers==='undefined'||!gamePlayers.length)return;
 let row=card.querySelector('.dl-quick');
 if(!row){
  row=quickRow(n=>{selectedBidIncrement=n;renderAuction()});
  card.querySelector('.bid-controls').before(row);card.classList.add('dl-sale');
 }
 const p=gamePlayers[currentTurnIndex],can=!!p&&!gameFinished&&playerCanBid(currentTurnIndex);
 paintQuick(row,currentPrice,p?p.budget:0,selectedBidIncrement,can);
 const b=$('bidSubmit'),t=can?`🔨 ${p.name} · ${typeof tr==='function'?tr('bid'):'ENCHÉRIR'} ${euro(currentPrice+selectedBidIncrement)}`:(typeof tr==='function'?tr('bid'):'ENCHÉRIR');
 if(b.textContent!==t)b.textContent=t;
}
if(typeof window.renderAuction==='function'){
 const r0=window.renderAuction;let last=0,lastItem='';
 window.renderAuction=function(){
  r0.apply(this,arguments);
  try{
   const card=$('auctionPanel');offline();current();roll($('currentPrice'),currentPrice);
   if(currentPrice>last&&lastItem===$('itemName').textContent)gavel(card);
   last=currentPrice;lastItem=$('itemName').textContent;
  }catch(e){console.error(e)}
 };
}
let onlinePick=1;
/* après une enchère, la mise repart à +1 */
window.dlMise1=()=>{onlinePick=1;const i=$('onlineCustomBid');if(i)i.value=1;setTimeout(online,0)};
function online(){
 const scr=$('onlineGame');if(!vis(scr))return;
 const input=$('onlineCustomBid'),wrap=input&&input.closest('.custom-bid');if(!wrap)return;
 const price=parseInt(String($('onlineCurrentPrice').dataset.to??$('onlineCurrentPrice').textContent).replace(/\D/g,''))||0;
 let row=scr.querySelector('.dl-quick');
 if(!row){row=quickRow(n=>{onlinePick=n;input.value=n;online()});wrap.before(row);wrap.closest('.auction-card').classList.add('dl-sale');wrap.firstElementChild.hidden=true;input.addEventListener('input',()=>{onlinePick=+input.value})}
 paintQuick(row,price,1e9,onlinePick,true);
 const go=wrap.lastElementChild,t='🔨 ENCHÉRIR · '+euro(price+(+input.value||0));if(go.textContent!==t)go.textContent=t;
}
const o0=window.onlineRenderGame;
if(o0)window.onlineRenderGame=function(room,players,items){
 o0.apply(this,arguments);
 try{
  const it=items.find(i=>i.item_index===room.current_item_index),el=$('onlineCurrentPrice'),v=room.current_price||0;
  if(it)show($('onlineItemIcon'),it.item_name);
  if(+el.dataset.to>=0&&v>+el.dataset.to)gavel(el.closest('.auction-card'));
  delete el.dataset.to;el.dataset.to=v;el.textContent=euro(v);online();
 }catch(e){console.error(e)}
};
/* le nom affiché peut être traduit : on lit le nom d'origine de l'objet en cours */
setInterval(()=>{
 try{
  const game=$('game');
  if(vis(game)&&auctionItems[auctionIndex]){current();offline()}
  online();
 }catch(e){console.error(e)}
},300);

document.head.insertAdjacentHTML('beforeend',`<style id="dl-bid-css">
#game #itemArt{height:auto!important;width:min(100%,290px,42vh);aspect-ratio:1;margin-left:auto!important;margin-right:auto!important;padding:0!important;overflow:hidden;animation:none!important;font-size:58px!important}
#game #itemArt .dl-solo,#onlineItemIcon .dl-solo{width:100%;height:100%!important;max-height:none!important;object-fit:contain;border-radius:inherit;display:block;animation:dlsolo .55s cubic-bezier(.3,1.5,.5,1) both}
#onlineItemIcon .dl-solo{aspect-ratio:1;max-width:240px;height:auto!important;margin:8px auto;border-radius:22px}
#game #itemArt .dl-solo.dl-real,#onlineItemIcon .dl-real{object-fit:cover}
@keyframes dlsolo{from{opacity:0;transform:scale(1.18)}to{opacity:1;transform:none}}
.auction-card.dl-sale{position:relative;overflow:hidden}
#currentPrice,#onlineCurrentPrice{display:block;margin:6px auto 12px!important;padding:8px 14px!important;max-width:280px;text-align:center;border-radius:20px;font-size:46px!important;font-weight:1000;font-variant-numeric:tabular-nums;color:#ffe9a8!important;-webkit-text-fill-color:#ffe9a8!important;background:linear-gradient(160deg,#27125c,#110831)!important;border:3px solid #ffc233;box-shadow:0 0 0 4px #ffc23326,0 12px 24px -10px #000a,inset 0 0 22px #000a}
.dl-bump{animation:dlbump .5s cubic-bezier(.3,1.8,.5,1)}
@keyframes dlbump{40%{transform:scale(1.12);box-shadow:0 0 34px #ffc94acc}}
.dl-quick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:14px}
.dl-quick button{display:grid;place-items:center;gap:1px;aspect-ratio:1;width:min(100%,86px);justify-self:center;border:0;border-radius:50%;cursor:pointer;font:inherit;color:#fff;
 background:radial-gradient(circle,var(--c) 0 56%,transparent 57%),repeating-conic-gradient(#fff 0 14deg,var(--c) 14deg 45deg);box-shadow:0 6px 0 #0004,0 10px 18px -6px #0008;transition:transform .15s}
.dl-quick button span,.dl-quick button small{color:#fff;-webkit-text-fill-color:#fff;line-height:1.1;text-shadow:0 1px 2px #0008}
.dl-quick button span{font-size:clamp(13px,4vw,17px);font-weight:1000;align-self:end}.dl-quick button small{font-size:clamp(8px,2.4vw,10px);font-weight:800;align-self:start}
.dl-quick button:nth-child(1){--c:#1387f2}.dl-quick button:nth-child(2){--c:#09b46b}.dl-quick button:nth-child(3){--c:#f22f4e}.dl-quick button:nth-child(4){--c:#7233f0}
@media (max-width:600px){html body :is(#game,#onlineGame,#x) .dl-quick.dl-quick button{width:52px!important;height:52px!important;min-height:0!important}html body :is(#game,#onlineGame,#x) .dl-quick.dl-quick button span{font-size:clamp(13px,3.6vw,15px)}}
.dl-quick button.on{transform:translateY(-6px) scale(1.06);outline:4px solid #ffcf4d;outline-offset:2px}
.dl-quick button:active{transform:translateY(3px)}
.dl-quick button:disabled{filter:grayscale(1);opacity:.35;box-shadow:none}
.dl-sale .bid-controls{flex-wrap:wrap}.dl-sale .bid-stepper{flex:1 1 100%}
.dl-sale .bid-submit,.dl-sale .custom-bid button:last-child{flex:1 1 100%;min-height:56px;font-size:17px!important;font-weight:1000;letter-spacing:.3px;border-radius:18px;color:#3a2200!important;-webkit-text-fill-color:#3a2200;background:linear-gradient(180deg,#ffdf7a,#ffac12)!important;box-shadow:0 6px 0 #a86a00,0 14px 22px -10px #000a}
.dl-sale .bid-submit:active{transform:translateY(5px);box-shadow:0 1px 0 #a86a00}
.dl-sale .bid-submit:disabled{opacity:.45}
.dl-sale .custom-bid{flex-wrap:wrap}
.dl-gavel{position:absolute;right:12%;top:42%;font-size:64px;pointer-events:none;transform-origin:80% 90%;animation:dlgavel .85s ease both;z-index:5}
@keyframes dlgavel{0%{opacity:0;transform:rotate(45deg) scale(.7)}25%{opacity:1;transform:rotate(55deg) scale(1.1)}45%{transform:rotate(-40deg) scale(1.1)}65%{transform:rotate(-25deg)}100%{opacity:0;transform:rotate(-30deg)}}
@media(prefers-reduced-motion:reduce){.dl-gavel{display:none}.dl-bump,.dl-solo{animation:none!important}}
<\/style>`);
})();
