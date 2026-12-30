
/* ===== DUELIT : boîtes de dialogue, quitter, reprise, glisser à la souris, accueil animé ===== */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const LG=()=>{try{return ['fr','en','de','es','lb'].indexOf(currentLanguage)}catch(e){return 0}};
const T=a=>a[Math.max(0,LG())]||a[0];
/* les aperçus isolés bloquent confirm() et alert() : on affiche les nôtres */
function ask(o){
 return new Promise(done=>{
  document.querySelector('.dl-ask')?.remove();
  const w=document.createElement('div');w.className='dl-ask';
  w.innerHTML='<div role="dialog" aria-modal="true"><span class="ic"><\/span><h3><\/h3><p><\/p><\/div>';
  const box=w.firstChild;box.querySelector('.ic').textContent=o.icon||'❓';box.querySelector('h3').textContent=o.title;box.querySelector('p').textContent=o.text||'';
  o.buttons.forEach((b,i)=>{const e=document.createElement('button');e.type='button';e.className=b.kind||(i?'alt':'main');e.textContent=b.text;e.onclick=()=>{w.remove();done(b.value)};box.append(e)});
  w.onclick=e=>{if(e.target===w){w.remove();done(null)}};
  document.body.append(w);
 });
}
window.dlAsk=ask;
window.alert=msg=>{const n=document.createElement('div');n.className='dl-toast';n.setAttribute('role','alert');n.textContent=String(msg);document.body.append(n);setTimeout(()=>n.remove(),3800)};
const yesNo=(title,text,yes,icon)=>ask({icon,title,text,buttons:[{text:yes,value:true,kind:'danger'},{text:T(['Annuler','Cancel','Abbrechen','Cancelar','Ofbriechen']),value:false}]});

/* ---------- quitter ---------- */
window.confirmExitGame=async()=>{
 if(await yesNo(T(['Quitter la partie ?','Leave the game?','Spiel verlassen?','¿Salir de la partida?','Partie verloossen?']),gameMode==='online'?'':T(['Elle est gardée : tu pourras la reprendre.','It is saved: you can resume it.','Es wird gespeichert.','Se guarda: podrás reanudarla.','Se gëtt gespäichert.']),T(['Quitter','Leave','Verlassen','Salir','Verloossen']),'🚪')){
  window.dlSave?.();showScreen('home');clearGameTimers();gameFinished=true}
};
window.clearHistory=async()=>{
 if(!await yesNo(tr('clearConfirm'),'',T(['Effacer','Clear','Löschen','Borrar','Läschen']),'🗑️'))return;
 storageSet('duelit-history','[]');renderIdeas();renderProfile();alert(tr('historyCleared'));
};
window.confirmDuelitSignOut=async()=>{if(await yesNo(accountText('confirm'),'',T(['Se déconnecter','Sign out','Abmelden','Cerrar sesión','Ofmellen']),'👋'))await onlineSignOut(true)};
window.dlQuit=g=>{
 const frames={quiFrame:1,prefFrame:1,magFrame:1,bowlFrame:1,dunoFrame:1,skipolitFrame:1,imposteurFrame:1,undercoverFrame:1,loupFrame:1,moulinFrame:1,ludoFrame:1,goFrame:1,poolFrame:1,seaFrame:1,whoFrame:1,soliFrame:1,headFrame:1,footFrame:1,gribouilleFrame:1,bombeFrame:1,bacFrame:1,golfFrame:1,hockeyFrame:1,flechettesFrame:1,memoFrame:1,reversiFrame:1,yamsFrame:1,dominoFrame:1,kartFrame:1,motoFrame:1,quizFrame:1,intrusFrame:1,logoFrame:1,dunkFrame:1,shootFrame:1};
 if(frames[g]){$(g).removeAttribute('srcdoc');navigateTo('discover');return}
 window.dlSave?.();
 try{
  if(g==='dbPlay'){if(typeof dbOnlineRoom!=='undefined'&&dbOnlineRoom)dbLeaveOnlineRoom();closeDuelitBoardGame()}
  else if(g==='ticTacToeGame'){if(tttOnlineRoom)leaveTttOnlineGame();navigateTo('discover')}
  else if(g==='connectFourGame'){if(c4OnlineRoom)leaveC4OnlineGame();releaseGameOrientation();navigateTo('discover')}
  else if(g==='onlineGame')onlineLeaveGame();
  else showScreen('home');
 }catch(e){console.warn(e);showScreen('home')}
};

/* ---------- « continuer ou nouvelle partie ? » à l'entrée d'un jeu ---------- */
const NAMES={connect:'Duel 4',ttt:'Morpion',chess:'Échecs',checkers:'Dames',dots:'Points et carrés',skip:'SkiPolit',duno:'DUNO',imposteur:'Imposteur',undercover:'Undercover',loup:'Loup-Garou',go:'Go',foot:'Mini Foot',gribouille:'Gribouille',bombe:'Bombamots',bac:'Alphabac',golf:'Mini Golf',hockey:'Air Hockey',flechettes:'Dans le Mille',memo:'Mémo Flip',reversi:'Reversi',yams:'Yams',domino:'Dominos',kart:'Turbo Kart',moto:'Moto Zigzag',quiz:'Quizoo',intrus:'Lynxo',logo:'Logo Flash',dunk:'Sky Dunk',shoot:'Swish',head:'Qui suis-je ?',soli:'Solitaire',who:'Qui est-ce ?',sea:'Bataille navale',bowl:'Bowling',mag:'Magnat',qui:'Qui entre nous ?',pref:'Tu préfères ?',pool:'Duel Pool',moulin:'Moulin',ludo:'Ludo'};
const KEY=g=>g==='skip'?'skipolit-v2':'duelit-resume-'+g;
const has=g=>{try{return !!JSON.parse(localStorage.getItem(KEY(g)))}catch(e){return false}};
let quiet=false;
async function offer(g){
 if(!has(g))return;
 const name=g.startsWith('auction:')?tUniverse(g.slice(8)):NAMES[g];
 const v=await ask({icon:'⏸️',title:T(['Partie en cours','Game in progress','Laufendes Spiel','Partida en curso','Lafend Partie']),text:name,buttons:[
  {text:T(['▶ Continuer la partie','▶ Continue the game','▶ Spiel fortsetzen','▶ Continuar la partida','▶ Weiderspillen']),value:'go'},
  {text:T(['✨ Nouvelle partie','✨ New game','✨ Neues Spiel','✨ Nueva partida','✨ Nei Partie']),value:'new'}]});
 if(v==='go'){quiet=true;try{window.dlResume(g)}finally{quiet=false}}
 else if(v==='new'){if(g!=='skip')try{localStorage.removeItem(KEY(g))}catch(e){}document.querySelectorAll('.dl-resume-btn').forEach(b=>b.remove())}
}
const inner=window.dlResume;window.dlResume=g=>{const q=quiet;quiet=true;try{inner(g)}finally{quiet=q}};
const hook=(fn,key)=>{const f=window[fn];if(!f)return;window[fn]=function(...a){const out=f.apply(this,a);if(!quiet){const k=typeof key==='function'?key(...a):key;setTimeout(()=>offer(k),60)}return out}};
[['openConnectFour','connect'],['openTicTacToe','ttt'],['openSkipBo','skip'],['openUnoSetup','duno'],['openImposteur','imposteur'],['openUndercover','undercover'],['openLoup','loup'],['openMoulin','moulin'],['openLudo','ludo'],['openGo','go'],['openPool','pool'],['openSea','sea'],['openBowl','bowl'],['openMag','mag'],['openQui','qui'],['openPref','pref'],['openWho','who'],['openSoli','soli'],['openHead','head'],['openFoot','foot'],['openGribouille','gribouille'],['openBombe','bombe'],['openBac','bac'],['openGolf','golf'],['openHockey','hockey'],['openFlechettes','flechettes'],['openMemo','memo'],['openReversi','reversi'],['openYams','yams'],['openDomino','domino'],['openKart','kart'],['openMoto','moto'],['openQuiz','quiz'],['openIntrus','intrus'],['openLogo','logo'],['openDunk','dunk'],['openShoot','shoot'],['openDuelitBoardGame',k=>k],['pick',n=>'auction:'+n]].forEach(a=>hook(...a));

/* ---------- glisser à la souris (ordinateur) ---------- */
const scroller=el=>{for(;el&&el!==document.body;el=el.parentElement){if(el.scrollWidth>el.clientWidth+4&&/auto|scroll/.test(getComputedStyle(el).overflowX))return el}return null};
let drag=null,eaten=0;
addEventListener('pointerdown',e=>{
 if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('input,select,textarea,#c4Board,#dbBoard'))return;
 drag={x:e.clientX,y:e.clientY,rail:scroller(e.target),hero:e.target.closest('#homeGameCarousel'),page:e.target.closest('#home,#discover,#ideas,#profile')?.id,moved:false};
 if(drag.rail)drag.from=drag.rail.scrollLeft;
},true);
addEventListener('pointermove',e=>{
 if(!drag)return;const dx=e.clientX-drag.x;
 if(!drag.moved&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(e.clientY-drag.y)){drag.moved=true;document.body.classList.add('dl-dragging')}
 if(drag.moved&&drag.rail){drag.rail.style.scrollSnapType='none';drag.rail.scrollLeft=drag.from-dx}
},true);
const end=e=>{
 if(!drag)return;const d=drag,dx=e.clientX-d.x;drag=null;document.body.classList.remove('dl-dragging');
 if(!d.moved)return;eaten=Date.now();
 if(d.rail){d.rail.style.scrollSnapType='';return}
 if(Math.abs(dx)<70)return;const step=dx<0?1:-1;
 if(d.hero)stepHomeFeatured(step);
 else if(d.page){const p=['home','discover','ideas','profile'],i=p.indexOf(d.page)+step;if(p[i])navigateTo(p[i])}
};
addEventListener('pointerup',end,true);addEventListener('pointercancel',end,true);
addEventListener('click',e=>{if(Date.now()-eaten<60){e.preventDefault();e.stopPropagation()}},true);
addEventListener('dragstart',e=>{if(e.target.closest?.('#home,.rail,.dl-modes'))e.preventDefault()},true);

/* ---------- accueil animé ---------- */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm){
 const seen=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('dl-in');seen.unobserve(x.target)}}),{threshold:.15});
 setInterval(()=>{document.querySelectorAll('#dl-rows .dl-row:not([data-fx])').forEach(r=>{r.dataset.fx=1;r.classList.add('dl-wait');r.querySelectorAll('.dl-card').forEach((c,i)=>c.style.setProperty('--i',Math.min(i,6)));seen.observe(r)})},250);
 /* les vignettes suivent la souris en 3D */
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||drag)return;const c=e.target.closest?.('.dl-card,.dl-tile');document.querySelectorAll('.dl-tilt').forEach(x=>{if(x!==c){x.classList.remove('dl-tilt');x.style.removeProperty('--rx');x.style.removeProperty('--ry')}});
  if(!c)return;const r=c.getBoundingClientRect();c.classList.add('dl-tilt');c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*16+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*16+'deg')},{passive:true});
 const hero=$('homeGameCarousel');
 hero&&hero.insertAdjacentHTML('afterbegin','<div class="dl-sparks" aria-hidden="true">'+Array.from({length:14},(_,i)=>`<i style="left:${(i*47+7)%97}%;animation-delay:-${(i*.9)%7}s;animation-duration:${5+(i*3)%5}s;--s:${5+(i*5)%11}px"><\/i>`).join('')+'<\/div>');
}
document.head.insertAdjacentHTML('beforeend',`<style>
.dl-ask{position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;padding:20px;background:#080224b8;backdrop-filter:blur(6px);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.dl-ask>div{width:min(360px,100%);padding:22px 18px;border-radius:30px;text-align:center;background:linear-gradient(165deg,#331288,#0c1257 60%,#014151);border:1px solid #fff4;box-shadow:0 30px 60px -20px #000;animation:dlPop .35s cubic-bezier(.2,1.5,.4,1)}
.dl-ask .ic{display:block;font-size:46px}.dl-ask h3{margin:6px 0 4px;font-size:21px;color:#fff}.dl-ask p{margin:0 0 14px;color:#d8ceff;font-size:15px}
.dl-ask button{display:block;width:100%;margin-top:10px;padding:15px;border-radius:20px;border:2px solid #ffffff30;font:inherit;font-weight:900;font-size:16px;cursor:pointer;background:#ffffff18;color:#fff}
.dl-ask button.main{background:linear-gradient(180deg,#8dffc0,#06e46e);color:#00341a;border-color:#fff}
.dl-ask button.danger{background:linear-gradient(180deg,#ff7a7a,#fd1327);border-color:#fff8}
.dl-toast{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483601;width:max-content;max-width:88vw;padding:13px 18px;border-radius:18px;background:#190a48;color:#fff;font:800 14px system-ui,sans-serif;box-shadow:0 10px 30px #0008;animation:dlPop .3s}
@keyframes dlPop{from{opacity:0;scale:.85}}
@media (pointer:fine){.dl-row .rail,.dl-modes .rail{cursor:grab}}
body.dl-dragging,body.dl-dragging *{cursor:grabbing!important;user-select:none!important}
@media (prefers-reduced-motion:no-preference){
 .dl-row.dl-wait:not(.dl-in) .dl-card,.dl-row.dl-wait:not(.dl-in) h3{opacity:0}
 .dl-row.dl-in h3{animation:dlSide .6s cubic-bezier(.2,1.3,.4,1) backwards}
 .dl-row.dl-in .dl-card{animation:dlRise .7s cubic-bezier(.2,1.4,.4,1) backwards;animation-delay:calc(var(--i)*90ms)}
 .dl-card .pic img{animation:dlKen 7s ease-in-out infinite alternate;animation-delay:calc(var(--i,0)*-1.3s)}
 .dl-card .pic::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,#0000 38%,#ffffff66 50%,#0000 62%);translate:-110% 0;animation:dlShineC 5.5s ease-in-out infinite;animation-delay:calc(var(--i,0)*.35s)}
 .dl-card .pic{animation:dlFloat 4.2s ease-in-out infinite;animation-delay:calc(var(--i,0)*-.7s)}
 .dl-card em{animation:dlPulse 1.6s ease-in-out infinite}
 .dl-tilt .pic,.dl-tilt .dl-art{transform:perspective(600px) rotateX(var(--rx)) rotateY(var(--ry)) scale(1.05);animation:none!important}
 #homeGameCarousel{animation:dlGlow 6s ease-in-out infinite}
 #homeGameCarousel .hero-game-art img{animation:dlHero 4s ease-in-out infinite;filter:drop-shadow(0 18px 18px #17045a66)}
 .dl-sparks{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit}
 .dl-sparks i{position:absolute;bottom:-14px;width:var(--s);height:var(--s);border-radius:50%;background:radial-gradient(circle,#fff,#fff0 70%);animation:dlUp linear infinite}
}
@keyframes dlSide{from{opacity:0;transform:translateX(-28px)}}
@keyframes dlRise{from{opacity:0;transform:translateY(34px) rotateY(-35deg) scale(.8)}}
@keyframes dlKen{from{scale:1;translate:0 0}to{scale:1.13;translate:0 -3%}}
@keyframes dlShineC{0%,55%{translate:-110% 0}85%,100%{translate:110% 0}}
@keyframes dlFloat{50%{transform:translateY(-5px)}}
@keyframes dlPulse{50%{scale:1.14}}
@keyframes dlGlow{0%,100%{box-shadow:0 14px 34px -10px #8653ff99}50%{box-shadow:0 18px 44px -8px #ff5fb4aa}}
@keyframes dlHero{0%,100%{translate:0 0;rotate:-2deg}50%{translate:0 -10px;rotate:2deg}}
@keyframes dlUp{to{transform:translateY(-440px);opacity:0}}
<\/style>`);
})();
