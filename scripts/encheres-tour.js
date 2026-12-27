
/* à qui le tour (impossible à manquer) et les objets vus de près */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const L={fr:['À toi de jouer','joue…'],en:['Your turn','is playing…'],de:['Du bist dran','ist am Zug…'],es:['Te toca','juega…'],lb:['Du bass drun','spillt…']};
let seen=null;
/* le nom, à côté de l'image de l'objet : impossible de le rater */
function card(artId,name,money,bot,done,autre){
 const art=$(artId);if(!art)return;
 let stage=art.parentElement;
 if(!stage.classList.contains('dl-stage')){stage=document.createElement('div');stage.className='dl-stage';art.before(stage);const n=document.createElement('div');n.className='dl-now';n.setAttribute('aria-live','polite');stage.append(n,art)}
 const n=stage.firstChild,t=L[typeof currentLanguage!=='undefined'?currentLanguage:'fr']||L.fr;
 const sig=JSON.stringify([name,money,bot,done,autre,t[0]]);if(n.dataset.sig===sig)return;n.dataset.sig=sig;
 n.hidden=done||!name;n.classList.toggle('bot',bot||!!autre);
 n.innerHTML='<small><\/small><strong><\/strong><span><\/span>';
 n.children[0].textContent=bot?'🤖 '+t[1]:autre?'⏳ '+t[1]:'👉 '+t[0];n.children[1].textContent=name||'';n.children[2].textContent=money===undefined?'':'💰 '+money+' €';
}
const o0=window.onlineRenderGame;
if(o0)window.onlineRenderGame=function(room,players){
 o0.apply(this,arguments);
 try{const p=players.find(x=>x.id===room.turn_player_id);card('onlineItemIcon',p&&p.nickname,p&&p.budget,false,room.status==='finished',!(p&&onlinePlayer&&p.id===onlinePlayer.id))}catch(e){console.error(e)}
};
function sync(){
 const game=$('game');if(!game||!game.classList.contains('active')||typeof gamePlayers==='undefined'||!gamePlayers.length){seen=null;return}
 const me=gamePlayers[currentTurnIndex];card('itemArt',me&&me.name,me&&me.budget,!!(me&&me.isBot),gameFinished);
 const bar=game.querySelector('.dl-build');if(!bar)return;
 const p=gamePlayers[currentTurnIndex],t=L[typeof currentLanguage!=='undefined'?currentLanguage:'fr']||L.fr;
 [...bar.children].forEach((b,i)=>{const s=b.querySelector('span');if(!s)return;
  const say=!gameFinished&&i===currentTurnIndex&&p?(p.isBot?'🤖 '+t[1]:'👉 '+t[0]):'';if(s.dataset.say!==say)s.dataset.say=say;b.classList.toggle('bot',!!(p&&p.isBot))});
 if(seen!==currentTurnIndex){
  const first=seen===null;seen=currentTurnIndex;
  const mine=bar.children[currentTurnIndex];if(mine&&bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:mine.offsetLeft-10,behavior:'smooth'});
  /* un court instant sans réaction : le doigt du joueur précédent ne mise pas à sa place */
  if(!first&&p&&!p.isBot){game.classList.add('dl-hold');setTimeout(()=>game.classList.remove('dl-hold'),600)}
 }
}
if(typeof window.renderAuction==='function'){const r0=window.renderAuction;window.renderAuction=function(){r0.apply(this,arguments);try{sync()}catch(e){console.error(e)}}}
setInterval(()=>{try{sync()}catch(e){console.error(e)}},250);

/* ---------- un objet vu de près, en 3D ---------- */
const CLOSE={fr:'Fermer',en:'Close',de:'Schließen',es:'Cerrar',lb:'Zoumaachen'};
window.dlItem=function(k,name,after){
 document.getElementById('dlItem')?.remove();
 const d=document.createElement('div');d.id='dlItem';d.setAttribute('role','dialog');let v=null;
 const live=window.dl3D&&k!=='apps'&&dl3D.has(k)&&dl3D.ready(k)&&!(window.dlPhoto&&dlPhoto.mode==='photo'&&dlPhoto.item(k,name)),url=live?null:(window.dlPhoto&&dlPhoto.mode==='photo'&&dlPhoto.item(k,name))||(window.dlSolo&&dlSolo(k,name,900));
 d.innerHTML=`<div>${live?'<div class="dl3-host"><em class="dl3-hint"><\/em><\/div>':url?'<img alt="">':''}<h4><\/h4><button type="button" data-c><\/button><\/div>`;
 if(url)d.querySelector('img').src=url;d.querySelector('h4').textContent=tObject(name);
 d.querySelector('[data-c]').textContent=CLOSE[typeof currentLanguage!=='undefined'?currentLanguage:'fr']||CLOSE.fr;
 d.onclick=e=>{if(e.target===d||e.target.closest('[data-c]')){v&&v.close();d.remove();after&&after()}};
 document.body.append(d);if(live){d.querySelector('.dl3-hint').textContent='👆 '+(window.dlT3?dlT3(0):'');v=dl3D.view(d.querySelector('.dl3-host'),k,[name],{item:name})}
};
const kindNow=()=>window.dlBuild?dlBuild.kind(selectedTheme):null;
addEventListener('click',e=>{
 if(!e.target.closest)return;const k=kindNow();if(!k)return;
 if(e.target.closest('#game #itemArt')&&auctionItems[auctionIndex])return dlItem(k,auctionItems[auctionIndex][1]);
 const li=e.target.closest('.dl-bought li');
 if(li&&li.dataset.item)return dlItem(k,li.dataset.item);
 const lost=e.target.closest('.dl-lost');if(lost&&lost.dataset.item)dlItem(k,lost.dataset.item);
},true);

document.head.insertAdjacentHTML('beforeend',`<style id="dl-turn-css">
#game.dl-hold .bid-controls,#game.dl-hold .dl-quick,#game.dl-hold #bidSubmit,#game.dl-hold #skipButton{pointer-events:none}
#game #itemArt{cursor:zoom-in}
.dl-stage{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,auto) minmax(0,1fr);gap:8px;align-items:center;margin:0 0 8px}
.dl-stage>#itemArt,.dl-stage>#onlineItemIcon{grid-column:2;grid-row:1;margin:0!important;justify-self:center}
#game .dl-stage>#itemArt{width:clamp(140px,40vw,290px)!important}
.dl-now{grid-column:1;grid-row:1;justify-self:end;display:flex;flex-direction:column;align-items:center;gap:5px;min-width:0;max-width:100%;padding:10px 7px;border-radius:18px;text-align:center;background:linear-gradient(150deg,#ff8a1f,#f6106f);border:3px solid #ffd36b;box-shadow:0 6px 0 #9d0947,0 0 20px #ffb34788}
body:has(#game.active) #gk-fx,body:has(#setup.active) #gk-fx{display:none!important}
.dl-now[hidden]{display:none}
.dl-now.bot{background:linear-gradient(150deg,#433a7a,#251e4d);border-color:#857bc3;box-shadow:0 6px 0 #140f31;animation:none}
.dl-now>*{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 2px 5px #0007;max-width:100%}
.dl-now small{font-size:11px;font-weight:900;text-transform:uppercase;line-height:1.25}
.dl-now strong{font-size:clamp(17px,4.6vw,28px);font-weight:1000;line-height:1.05;overflow-wrap:anywhere}
.dl-now span{font-size:13px;font-weight:850;background:#0004;border-radius:20px;padding:3px 8px;white-space:nowrap}
#game .dl-build button.turn{border-width:4px;box-shadow:0 0 18px #ffb34799}
#game .dl-build button.turn span{background:linear-gradient(100deg,#ff8a1f,#f6106f);border-radius:10px;margin-top:4px;padding:5px 4px;font-size:15px;font-weight:1000}
#game .dl-build button.turn span{white-space:normal;line-height:1.2}
#game .dl-build button.turn span::before{content:attr(data-say);display:block;text-transform:uppercase;font-size:11px}
@media(max-width:520px){.dl-stage{gap:5px}.dl-now{padding:8px 2px;border-radius:14px}.dl-now small{font-size:9.5px}.dl-now strong{font-size:14px;overflow-wrap:break-word;word-break:normal}.dl-now span{font-size:11px;padding:2px 5px}}
@keyframes dlnow{to{box-shadow:0 6px 0 #9d0947,0 0 34px #ffd36b;transform:scale(1.03)}}
@media(prefers-reduced-motion:reduce){.dl-now{animation:none}}
.dl-bought li,.dl-lost{cursor:zoom-in}
.dl-bought li span::after{content:' 🔍';opacity:.55}
#dlItem{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;padding:18px;background:#080224f5;text-align:center;overflow:auto}
#dlItem>div{width:min(100%,520px)}
#dlItem img{width:100%;max-height:60vh;object-fit:contain;border-radius:22px}
#dlItem h4{margin:12px 0;font-size:22px;color:#fff!important;-webkit-text-fill-color:#fff}
#dlItem nav{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#dlItem button{font:inherit;font-weight:900;padding:13px 10px;border-radius:16px;border:3px solid #ffffff2b;background:#ffffff18;color:#fff;-webkit-text-fill-color:#fff;cursor:pointer}
#dlItem button[aria-pressed=true]{border-color:#ffd36b;background:#ffd36b40}
#dlItem button:disabled{opacity:.4;cursor:default}
#dlItem p{color:#fff!important;-webkit-text-fill-color:#fff;font-size:13px;opacity:.8}
#dlItem [data-c]{margin-top:12px;width:100%}
<\/style>`);
/* ---------- qui a passé : un petit « SKIP » sur l'image ---------- */
document.head.insertAdjacentHTML('beforeend',`<style id="dl-skip-css">
html body :is(#game,#onlineGame,#x) u.dl-skiptag.dl-skiptag.dl-skiptag.dl-skiptag{display:block!important;position:absolute!important;inset:auto 0 5px 0!important;width:max-content!important;max-width:min(128px,96%)!important;height:20px!important;min-height:0!important;max-height:20px!important;margin:0 auto!important;padding:0 8px!important;transform:none!important;animation:none!important;border:0!important;border-radius:20px!important;box-shadow:none!important;aspect-ratio:auto!important;flex:none!important;z-index:6;background:#f6104fe8!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font:900 11px/20px system-ui,sans-serif!important;letter-spacing:.03em;text-decoration:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
html body :is(#game,#onlineGame,#x) .dl-build button>u.dl-skiptag.dl-skiptag.dl-skiptag.dl-skiptag{inset:8px 8px auto auto!important}
html body :is(#game,#onlineGame,#x) :is(#itemArt,#onlineItemIcon,#itemArt.item-art){position:relative!important}
<\/style>`);
function tag(host,text){
 if(!host)return;let t=host.querySelector(':scope>.dl-skiptag');
 if(!text){t?.remove();return}
 if(!t){t=document.createElement('u');t.className='dl-skiptag';host.append(t)}
 if(t.textContent!==text)t.textContent=text;
}
function cards(screen,flags){screen?.querySelectorAll('.dl-build>button').forEach(b=>tag(b,flags[+b.dataset.i]?'SKIP':''))}
function skips(){
 const g=document.getElementById('game');if(!g||!g.getClientRects().length||gameFinished)return;
 const names=gamePlayers.filter((p,i)=>passedPlayers.has(i)).map(p=>p.name);
 tag(document.getElementById('itemArt'),names.length?'⏭ SKIP'+(names.length>1?' ×'+names.length:' · '+names[0]):'');
 cards(g,gamePlayers.map((p,i)=>passedPlayers.has(i)));
}
setInterval(()=>{try{skips()}catch(e){console.error(e)}},200);
const skip0=window.onlineRenderGame;
if(skip0)window.onlineRenderGame=function(room,players,items){
 skip0.apply(this,arguments);
 const show=()=>{try{
  const names=room.status==='finished'?[]:players.filter(p=>p.passed).map(p=>p.nickname);
  tag(document.getElementById('onlineItemIcon'),names.length?'⏭ SKIP'+(names.length>1?' ×'+names.length:' · '+names[0]):'');
  cards(document.getElementById('onlineGame'),players.map(p=>room.status!=='finished'&&p.passed));
 }catch(e){console.error(e)}};
 show();setTimeout(show,450);
};
})();
