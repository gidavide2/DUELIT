/* DUELIT : Morpion, Duel 4, Échecs, Dames et Points et carrés en ligne, avec le même salon que tous les autres jeux.
   Le téléphone de l'hôte tient la partie ; l'autre envoie ses coups et voit tout en direct. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),T=s=>{try{return window.dlI18n?dlI18n.t(s):s}catch(e){return s}};
const AV=[1,2,3,4,5,6,7,8].map(i=>'images/personnages/petit-0'+i+'.webp').concat(window.dlPersos||[]);
/* le classement de l'appareil ; les plateaux l'écrivent déjà eux-mêmes */
if(!window.dlR)window.dlR=(g,pl,w)=>{if(g==='ttt'||g==='c4')try{window.dlRank&&dlRank(g==='c4'?'connect':g,pl.filter(p=>!p.bot).map(p=>p.name),w)}catch(e){}};
const DNet=(()=>{
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const myId=(()=>{try{let v=sessionStorage.getItem('duelit-net-id');if(!v){v=Math.random().toString(36).slice(2,10);sessionStorage.setItem('duelit-net-id',v)}return v}catch(e){return Math.random().toString(36).slice(2,10)}})();
const newCode=()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return String(a[0]%1000000).padStart(6,'0')};
let room=null,ui=null,cfg=null;

async function client(){
 let host=null;try{host=window.parent&&window.parent.initializeDuelSupabase?window.parent:null}catch(e){}
 if(!host)throw new Error('Le mode en ligne fonctionne dans l’application DUELIT.');
 let t;const late=new Promise((_,no)=>t=setTimeout(()=>no(new Error('Pas de connexion au serveur. Vérifie internet.')),12000));
 try{return await Promise.race([host.initializeDuelSupabase(),late])}catch(e){throw new Error('Pas de connexion au serveur. Vérifie internet.')}finally{clearTimeout(t)}
}
async function open(code,onMsg,nom){
 const sb=await client();
 const ch=sb.channel(nom||'duelit-party:'+cfg.game+':'+code,{config:{broadcast:{self:false}}});
 ch.on('broadcast',{event:'m'},e=>onMsg(e.payload));
 await new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('Le serveur ne répond pas.')),12000);
  ch.subscribe(s=>{if(s==='SUBSCRIBED'){clearTimeout(t);ok()}else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'){clearTimeout(t);no(new Error('Connexion au salon impossible.'))}})});
 return {send:p=>ch.send({type:'broadcast',event:'m',payload:p}),close:()=>{try{sb.removeChannel(ch)}catch(e){}}};
}

/* ---------- hôte ---------- */
async function host(me){
 const code=newCode();
 const R={code,isHost:true,id:myId,ch:Date.now(),pt:code+'-'+Math.random().toString(36).slice(2,12),vt:0,started:false,players:[{id:myId,name:me.name,av:me.av,on:true,seen:Date.now()}]};
 R.link=await open(code,m=>recu(R,m));tenir(R);room=R;return R;
}
const recu=(R,m,rep)=>{if(m)R.isHost?chezHote(R,m):chezInvite(R,m,rep||{ok(){},no(){}})};
/* ce que fait l'appareil qui tient le salon */
function tenir(R){
 const list=()=>R.players.map(({id,name,av,on})=>({id,name,av,on}));
 const lobby=()=>R.link.send({k:'lobby',h:myId,ch:R.ch,auto:Object.keys(auto),started:R.started,pt:R.pt,vt:R.vt,players:list(),team:!!(cfg.team&&cfg.team())});
 R.lobby=lobby;R.list=list;
 const changed=()=>{lobby();cfg.onPlayers&&cfg.onPlayers(list());paint();R.quick&&arm()};
 R.changed=changed;
 R.seq=Math.max(Date.now(),(R.seq||0)+1);R.views=fn=>{const v={};let any=false;for(const p of R.players.slice(1)){const x=fn(p.id);if(x){v[p.id]=x;any=true}}if(any)R.link.send({k:'views',v,n:++R.seq})};
 R.vue=v=>{if(watch[myId])watch[myId].t=Date.now();R.link.send({k:'vue',id:myId,v})};
 R.timer=setInterval(()=>{
  const now=Date.now();let ch=false;
  for(const p of R.players.slice(1)){
 if(p.on&&now-p.seen>12000){p.on=false;ch=true;if(R.started&&!cfg.afk&&enJeu())avis(p.name,1)}
   if(!R.started&&now-p.seen>45000){R.players.splice(R.players.indexOf(p),1);ch=true}
  }
  ch?changed():lobby();
 },3000);
 miss={};auto={};watch={};R.afk=setInterval(()=>tick(R),1000);
 /* annonce : le bouton « Amis » trouve ce salon avec le code seul */
 const jeu=cfg.game;open(R.code,m=>{if(m&&m.k==='ou'&&room===R&&R.isHost&&!R.quick&&R.annonce)R.annonce.send({k:'ici',game:jeu})},'duelit-salon:'+R.code).then(l=>{R.annonce=l;if(room!==R)l.close()}).catch(()=>{});
}
function chezHote(R,m){
  if(room!==R)return;const {changed}=R;
  /* un autre téléphone a repris la partie pendant notre absence : on redevient invité */
  if(m.k==='lobby'&&m.h!==myId&&(m.ch||0)>(R.ch||0))return ceder(R);
  const p=R.players.find(x=>x.id===m.id);
  if(m.k==='hello'){
   if(p){p.seen=Date.now();p.on=true;if(R.started&&auto[p.id])takeover(p.id,false);changed();if(R.started&&cfg.onRejoin)cfg.onRejoin(p.id);return}
   if(R.started)return R.link.send({k:'no',to:m.id,why:'La partie a déjà commencé.'});
   if(R.players.length>=(cfg.max))return R.link.send({k:'no',to:m.id,why:'Le salon est complet.'});
   let name=String(m.name||'Invité').slice(0,16),n=2;const base=name;while(R.players.some(x=>x.name===name))name=base+' '+n++;
   R.players.push({id:m.id,name,av:m.av|0,on:true,seen:Date.now()});changed();
  }else if(!p){return}
  else if(m.k==='vue'){p.seen=Date.now();if(watch[p.id])watch[p.id].t=Date.now();voirDirect(m.v,p.id)}
  else if(m.k==='ping'){p.seen=Date.now();if(!p.on){p.on=true;changed();R.started&&cfg.onRejoin&&cfg.onRejoin(p.id)}}
  else if(m.k==='act'){p.seen=Date.now();if(m.a&&m.a.t!=='react')miss[p.id]=0;cfg.onAct&&cfg.onAct(p.id,m.a)}
  else if(m.k==='back'){p.seen=Date.now();takeover(p.id,false)}
  else if(m.k==='bye'){if(R.started){p.on=false;p.seen=0;parti(R,p)}else R.players.splice(R.players.indexOf(p),1);changed()}
}

/* ---------- invité ---------- */
function chezInvite(R,m,answer){
  if(m.k==='lobby'){if(R.ch&&(m.ch||0)<R.ch&&m.h!==myId)return;R.ch=m.ch||R.ch;R.h=m.h;R.last=Date.now();banner(!!m.auto&&m.auto.includes(myId));R.players=m.players;R.team=!!m.team;const was=R.started;R.started=m.started;if(m.pt)R.pt=m.pt;if(!was&&m.started){R.vt=m.vt|0;debut(R)}if(was&&!m.started&&room===R){mode='wait';el().style.display='';cfg.onLobbyBack&&cfg.onLobbyBack()}if(m.players.some(p=>p.id===myId)){answer.ok();if(room===R){paint();cfg.onPlayers&&cfg.onPlayers(m.players)}}}
  else if(m.k==='vue'&&m.id!==myId&&room===R){if(m.id===R.h)R.last=Date.now();voirDirect(m.v,m.id)}
  else if(m.k==='parti'&&room===R)avis(m.n,m.on)
  else if(m.k==='fin'&&room===R){R.vt=m.vt|0;fin(m.w||[])}
  else if(m.k==='no'&&m.to===myId)answer.no(new Error(m.why));
  else if(m.k==='views'&&m.v[myId]&&room===R){R.played=true;R.last=Date.now();if(m.n<=R.seq)return;R.seq=m.n;hide();cfg.onView&&cfg.onView(m.v[myId])}
  else if(m.k==='kick'&&m.to===myId&&room===R){R.quick=false;lost('Tu as manqué deux tours : la partie continue sans toi.')}
  else if(m.k==='end'&&room===R&&(!m.id||m.id===R.h))hoteParti(R,'L’hôte a fermé le salon.',m.g);
}
async function join(code,me){
 const R={code,isHost:false,id:myId,players:[],started:false,last:Date.now(),seq:0};
 let answer;const first=new Promise((ok,no)=>answer={ok,no});
 R.link=await open(code,m=>recu(R,m,answer));
 const hello=()=>R.link.send({k:'hello',id:myId,name:me.name,av:me.av});
 room=R;hello();const again=setInterval(hello,1200);
 const t=setTimeout(()=>answer.no(new Error('Aucun salon avec ce code. Vérifie le code et que l’hôte est toujours là.')),9000);
 try{await first}catch(e){room=null;R.link.close();throw e}finally{clearInterval(again);clearTimeout(t)}
 R.moi=me;suivreHote(R);
 return R;
}
function suivreHote(R){
 R.act=a=>R.link.send({k:'act',id:myId,a});R.vue=v=>R.link.send({k:'vue',id:myId,v});
 R.timer=setInterval(()=>{R.link.send({k:'ping',id:myId});if(Date.now()-R.last>(enJeu()&&cfg.reprise?16000:25000))hoteParti(R,'La connexion avec l’hôte est perdue.')},3000);
}
/* ---------- l'hôte est parti : le téléphone d'un autre joueur reprend la partie ---------- */
const enJeu=()=>!!(cfg&&cfg.playing&&cfg.playing());
function hoteParti(R,why,g){
 if(room!==R||R.isHost)return;
 const h=R.players.find(p=>p.id===R.h)||R.players[0];
 if(!R.started||R.quick&&R.players.length<3||!R.played||!enJeu())return lost(why);
 if(!cfg.reprise||cfg.tout&&!g)return fini(h?h.name:'');
 const reste=R.players.filter(p=>p.id!==R.h&&p.on!==false);
 if(!reste.length)return lost(why);
 if(reste[0].id!==myId){R.players=R.players.filter(p=>p.id!==R.h);R.h=reste[0].id;R.last=Date.now();return}
 clearInterval(R.timer);R.isHost=true;R.ch=Date.now();delete R.act;
 const now=Date.now();R.players=[R.players.find(p=>p.id===myId),...R.players.filter(p=>p.id!==myId)].map(p=>({...p,seen:p.id===h.id?0:now,on:p.id===h.id?false:p.on}));
 tenir(R);R.lobby();
 const seats=pl=>pl.forEach(p=>{const q=R.players.find(x=>x.name===p.name);if(q){p.pid=q.id;p.auto=false}else p.auto=true});
 try{cfg.reprise(seats,h.id,g)}catch(e){console.warn('DUELIT reprise:',e);return fini(h.name)}
 parti(R,R.players.find(p=>p.id===h.id));
}
function ceder(R){
 clearInterval(R.timer);clearInterval(R.afk);R.annonce&&R.annonce.close();R.annonce=null;auto={};banner(false);
 const p=R.players.find(x=>x.id===myId);R.isHost=false;R.ch=0;R.seq=0;R.last=Date.now();delete R.views;delete R.lobby;R.played=true;
 suivreHote(R);R.link.send({k:'hello',id:myId,name:p?p.name:prof.name,av:p?p.av:prof.av});
}
/* un joueur est parti pour de bon : le robot joue tout de suite, sous le nom « Bot » */
function parti(R,p){if(!p||!enJeu())return;if(cfg.afk){if(!auto[p.id]&&!(R.quick&&R.players.slice(1).every(x=>x.on===false||x.out)))takeover(p.id,true)}else avis(p.name,1)}
const texte=(n,on)=>on?(cfg.afk?n+' a quitté. Un bot joue à sa place.':n+' a quitté la partie.'):n+' est revenu !';
function avis(n,on){
 if(!n||n==='Bot')return;document.querySelector('.dnavis')?.remove();el();
 const d=document.createElement('div');d.className='dnavis';d.setAttribute('role','status');d.textContent=(on?'👋 ':'✨ ')+texte(n,on);document.body.append(d);setTimeout(()=>d.remove(),5200);
}
function prevenir(n,on){avis(n,on);const R=room;if(R&&R.isHost)R.link.send({k:'parti',n,on:!!on})}
/* dans la partie, celui que le robot remplace s'appelle « Bot » */
function nommer(p,on){
 if(!p)return;
 if(on){if(p.vrai)return;p.vrai=p.name;p.name=autosN()>1?'Bot '+autosN():'Bot'}
 else if(p.vrai){p.name=p.vrai;delete p.vrai}
}
const autosN=()=>Object.keys(auto).length;
/* le jeu ne peut pas continuer sans cet appareil (cartes cachées) */
function fini(n){
 banner(false);stopFind();leave(true);hide();cfg.onClose&&cfg.onClose('');carton('👋',n?n+' a quitté la partie.':'La partie est terminée.','La partie s’arrête ici.');
}
function carton(ic,h,t){
 const v=document.createElement('div');v.className='dnwin';v.setAttribute('role','dialog');
 v.innerHTML=`<div><b>${ic}</b><h2></h2><p></p><button type="button">Continuer</button></div>`;v.querySelector('h2').textContent=h;v.querySelector('p').textContent=t;
 v.querySelector('button').onclick=()=>v.remove();document.body.append(v);
}
/* ---------- en direct : ce que l'autre vise, touche ou déplace ----------
   cfg.lire() renvoie ce que je fais pendant mon tour (ou null) ; cfg.voir(v,pid) le montre chez les autres */
let ditV='',ditT=0;
setInterval(()=>{
 const R=room;if(!R||!R.started||!R.vue||!cfg||!cfg.lire||!enJeu())return;
 let v=null;try{v=cfg.lire()}catch(e){}
 if(!v){ditV='';return}
 const t=JSON.stringify(v),now=Date.now();if(t===ditV&&now-ditT<2500)return;ditV=t;ditT=now;R.vue(v);
},140);
function voirDirect(v,pid){try{(cfg.voir||cfg.onVue||(()=>{}))(v,pid)}catch(e){}}
/* un doigt avec le nom du joueur, posé sur la case qu'il montre.
   o : q (ce qu'on peut toucher), cle(el), trouver(cle,v), tour() -> à moi ?, nom() -> qui joue */
function doigt(o){
 let k='',bas=false,vu=0,d=null,cible=null,rf=0;
 const suivre=e=>{const x=e.type==='pointermove'&&e.pointerType!=='mouse'&&!bas?null:document.elementFromPoint(e.clientX,e.clientY),t=x&&x.closest(o.q);if(t)k=o.cle(t)};
 addEventListener('pointerdown',e=>{bas=true;suivre(e)},true);addEventListener('pointermove',suivre,true);
 for(const ev of ['pointerup','pointercancel'])addEventListener(ev,()=>bas=false,true);
 const cacher=()=>{d&&d.remove();d=null;cible=null;cancelAnimationFrame(rf)};
 const placer=()=>{
  if(!d)return;if(Date.now()-vu>6500||o.tour()||!enJeu())return cacher();
  if(!cible||!cible.isConnected)cible=o.trouver(d.v.k,d.v);
  const r=cible&&cible.getBoundingClientRect();d.style.opacity=r&&r.width?1:0;
  if(r&&r.width)d.style.transform=`translate(${Math.max(20,Math.min(innerWidth-20,r.left+r.width/2))}px,${r.top+r.height*.55}px)`;
  rf=requestAnimationFrame(placer);
 };
 let dernier=false;
 return {
  lire(){const t=!!o.tour();if(t!==dernier){dernier=t;k=''}return t&&k?{k,b:bas?1:0,...(o.plus?o.plus():{})}:null},
  voir(v){
   if(!v||typeof v.k!=='string'||o.tour())return;const e=o.trouver(v.k,v);if(!e)return;vu=Date.now();cible=e;el();
   if(!d){d=document.createElement('div');d.className='dndoigt';d.setAttribute('aria-hidden','true');d.innerHTML='<i>👆</i><b translate="no"></b>';document.body.append(d);d.v=v;cancelAnimationFrame(rf);placer()}
   d.v=v;d.classList.toggle('bas',!!v.b);d.lastChild.textContent=o.nom();
  },cacher};
}
function lost(why){
 if(room&&room.quick&&room.played&&cfg.playing&&cfg.playing())return won();
 stopFind();leave(true);screen_('entry',why);cfg.onClose&&cfg.onClose(why);
}

/* ---------- Volts : début et fin d'une partie, annoncés à DUELIT ---------- */
const bourse=()=>{try{return window.parent.dlVolts}catch(e){return null}};
let finie='';
function debut(R){const b=bourse();if(b&&R.pt)b.debut(R.pt+'-'+R.vt,cfg.game)}
function fin(noms,seul){
 const R=room;if(!R||!R.started||!R.pt)return;const m=R.pt+'-'+R.vt;if(finie===m)return;finie=m;
 const moi=R.players.find(p=>p.id===myId),b=bourse();
 if(R.isHost&&!seul){R.link.send({k:'fin',vt:R.vt,w:noms});R.vt++;setTimeout(()=>{if(room===R&&R.started)debut(R)},1500)}
 else if(!R.isHost){const v=R.vt+1;setTimeout(()=>{if(room===R&&R.started){R.vt=v;debut(R)}},1500)}
 if(b)b.fin(m,!!(moi&&noms.includes(moi.name)));
}
{const r0=window.dlR;window.dlR=(g,pl,w)=>{r0&&r0(g,(pl||[]).map(p=>/^Bot( \d)?$/.test(p.name)?{...p,bot:true}:p),(w||[]).filter(n=>!/^Bot( \d)?$/.test(n)));if(room&&room.isHost)fin((w||[]).slice())}}

/* ---------- absents ----------
   entre amis : un premier tour manqué passe, au deuxième le robot joue jusqu'à « Annuler le robot » ;
   au hasard : quand les autres sont partis, on gagne. */
let miss={},auto={},watch={};
function takeover(pid,on){
 const quel=room&&room.players.find(p=>p.id===pid);
 if(on)auto[pid]=true;else{if(!auto[pid])return;delete auto[pid];miss[pid]=0;delete watch[pid]}
 if(quel&&enJeu())prevenir(quel.name,on);
 cfg.afk&&cfg.afk.auto(pid,on);
 if(pid===myId)banner(on);else room&&room.isHost&&room.lobby();
}
function tick(R){
 if(room!==R||!R.started||!cfg.playing)return;
 if(!cfg.playing()){if(Object.keys(auto).length){auto={};banner(false);R.lobby()}miss={};watch={};
  /* partie finie : les joueurs partis quittent le salon */
  if(R.players.some((p,i)=>i&&p.on===false)){R.players=R.players.filter((p,i)=>!i||p.on!==false);R.changed()}
  return}
 const others=R.players.slice(1);
 if(R.quick&&others.length&&others.every(p=>p.on===false||p.out))return won();
 const A=cfg.afk;if(!A)return;
 const now=Date.now(),seen=new Set();
 for(const {pid,key} of A.pending()||[]){
  if(!pid||auto[pid])continue;seen.add(pid);
  let w=watch[pid];
  if(!w||w.key!==key){if(w&&!w.skipped)miss[pid]=0;watch[pid]={key,t:now,skipped:false};continue}
  const p=R.players.find(x=>x.id===pid),limit=p&&p.on===false?12:(A.limit?A.limit():40);
  if(now-w.t<limit*1000)continue;
  if((miss[pid]||0)+1>=2){
   miss[pid]=2;delete watch[pid];
   if(R.quick&&p&&pid!==myId){p.out=true;R.link.send({k:'kick',to:pid})}
   takeover(pid,true);
  }else if(A.skip(pid)!==false){miss[pid]=1;w.skipped=true;w.t=now}
 }
 for(const pid in watch)if(!seen.has(pid)){if(!watch[pid].skipped)miss[pid]=0;delete watch[pid]}
}
function banner(on){
 let b=document.querySelector('.dnauto');
 if(!on){b&&b.remove();return}
 if(b)return;
 b=document.createElement('div');b.className='dnauto';b.setAttribute('role','status');
 b.innerHTML='<span>🤖 Le robot joue à ta place.</span><button type="button">Annuler le robot</button>';
 b.querySelector('button').onclick=()=>{const R=room;if(!R)return banner(false);if(R.isHost)takeover(myId,false);else{R.link.send({k:'back',id:myId});banner(false)}};
 document.body.append(b);
}
function won(){
 const qui=room&&room.players.find(p=>p.id!==myId);
 if(room){const m=room.players.find(p=>p.id===myId);if(m)fin([m.name],true)}
 banner(false);stopFind();leave(true);hide();cfg.onClose&&cfg.onClose('');
 carton('🏆','Tu as gagné !',(qui?qui.name:'Ton adversaire')+' a quitté la partie.');
}
/* contre des inconnus : tout le monde joue avec les règles classiques, puis chacun retrouve ses réglages */
let kept=null;
function classic(on){
 if(on){if(kept||!cfg||!cfg.classic)return;const p=cfg.prefs(),n=cfg.classic();kept={p,o:{},min:cfg.min,c:cfg};for(const k in n){kept.o[k]=p[k];p[k]=n[k]}if(cfg.quickMin)cfg.min=cfg.quickMin}
 else if(kept){const k=kept;kept=null;Object.assign(k.p,k.o);k.c.min=k.min;k.c.save&&k.c.save()}
}
function leave(silent){
 if(!finder)classic(false);
 const R=room;room=null;if(!R)return;clearInterval(R.timer);clearInterval(R.afk);auto={};banner(false);
 if(!silent){let g;try{g=R.isHost&&R.started&&!R.quick&&enJeu()&&cfg.tout?JSON.parse(JSON.stringify(cfg.tout())):undefined}catch(e){}try{R.link.send(R.isHost?{k:'end',id:myId,g}:{k:'bye',id:myId})}catch(e){}}
 setTimeout(()=>{R.link.close();R.annonce&&R.annonce.close()},300);
}
addEventListener('pagehide',()=>leave());

/* ---------- joueurs au hasard ---------- */
let finder=null,count=0,countT=null,status='';
const matcher=()=>{try{return window.parent.DMatch}catch(e){return null}};
function stopFind(){if(finder){finder.stop();finder=null}clearInterval(countT);countT=null;count=0}
/* dès que le minimum est atteint, on commence (5 secondes) ; un joueur de plus ne relance pas l'attente */
function arm(){
 const R=room;if(!R||!R.isHost||R.started)return;
 const n=R.players.filter(p=>p.on!==false).length;
 if(n<cfg.min){clearInterval(countT);countT=null;count=0;R.n=n;return paint()}
 R.n=n;if(n>=cfg.max&&count>3)count=3;
 if(!countT){count=n>=cfg.max?3:Math.min(cfg.wait||5,5);
  countT=setInterval(()=>{if(room!==R)return stopFind();if(--count<=0){go();return}paint()},1000)}
 paint();
}
function go(){const R=room;if(!R||R.started||R.players.length<cfg.min)return;stopFind();R.started=true;R.lobby();debut(R);hide();cfg.onStart(R.list())}
function quickSearch(me){
 const M=matcher();if(!M)throw new Error('Le mode en ligne fonctionne dans l’application DUELIT.');
 classic(true);mode='search';status='Connexion…';paint();
 const fresh=async()=>{const R=await host(me);R.quick=true;if(finder){mode='search';paint()}return R.code};
 finder=M.search(cfg.game+':classique',{
  create:fresh,
  join:async code=>{const R=await join(code,me);R.quick=true;finder=null;mode='wait';paint()},
  abandon:()=>{leave();if(finder)mode='search'},
  alone:()=>!room||room.players.length<2,
  onStatus:t=>{status=t;paint()},
  onError:e=>{finder=null;leave();screen_('entry',e.message)}
 });
}

/* ---------- écrans ---------- */
const CSS=`.dnet{position:fixed;inset:0;z-index:200;overflow:auto;padding:max(14px,env(safe-area-inset-top)) 16px max(18px,env(safe-area-inset-bottom));background:radial-gradient(ellipse at 15% 0,#dd097f99,transparent 55%),radial-gradient(ellipse at 100% 40%,#6426ff99,transparent 55%),linear-gradient(170deg,#25056d,#08144d 55%,#003b4b);color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center}
.dnet *{box-sizing:border-box;margin:0;-webkit-text-stroke:0}
.dnet .in{max-width:420px;margin:auto;display:flex;flex-direction:column;gap:14px}
.dnet h2{font-size:26px;font-weight:900}.dnet p{font-size:14px;line-height:1.5;color:#e4dcff}
.dnet .bk{align-self:flex-start;width:46px;height:46px;border-radius:50%;border:1px solid #ffffff3d;background:#ffffff1f;color:#fff;font-size:22px}
.dnet .box{background:#ffffff17;border:1px solid #ffffff2b;border-radius:24px;padding:16px;display:flex;flex-direction:column;gap:11px}
.dnet label{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#cfc3ff;font-weight:800}
.dnet input{font:inherit;font-weight:800;width:100%;min-width:0;padding:14px;border-radius:16px;border:2px solid #ffffff30;background:#0a032b99;color:#fff;text-align:center}
.dnet input:focus{outline:none;border-color:#ffd36b}
.dnet input.code{font-size:30px;letter-spacing:8px}
.dnet button{font:inherit;cursor:pointer}
.dnet .b{padding:15px;border:0;border-radius:40px;font-weight:900;font-size:17px;color:#3a1200;background:linear-gradient(180deg,#ffe27a,#ffab1f);box-shadow:0 5px 0 #c26700}
.dnet .b.ami{color:#fff;background:linear-gradient(180deg,#19c98d,#078058);box-shadow:0 5px 0 #045039}
.dnet .b.alt{color:#fff;background:#ffffff26;box-shadow:0 5px 0 #0005}
.dnet .b:disabled{opacity:.45;cursor:default}
.dnet .avs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.dnet .avs button{padding:0;aspect-ratio:1;border-radius:16px;overflow:hidden;border:3px solid #ffffff2b;background:none}
.dnet .avs button[aria-pressed=true]{border-color:#ffd36b}
.dnet img{width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block}
.dnet .dcode{font-size:52px;font-weight:900;letter-spacing:8px;color:#ffd36b;line-height:1.1}
.dnet .moi{display:flex;align-items:center;justify-content:center;gap:12px;padding:8px 14px}.dnet .moi img{width:62px;height:62px;border-radius:16px;flex:none}
.dnet .two{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.dnet .pl{display:flex;align-items:center;gap:11px;background:#0a032b66;border-radius:17px;padding:8px 10px;font-weight:800;text-align:left}
.dnet .pl span{width:42px;height:42px;border-radius:13px;overflow:hidden;flex:none}
.dnet .pl em{margin-left:auto;font-style:normal;font-size:12px;color:#80ffb6}
.dnet .pl.off em{color:#ff9aaa}
.dnet .err{color:#ffb3bf;font-weight:700}
.dnet .b.world{color:#fff;background:linear-gradient(180deg,#12f6a9,#00ae96);box-shadow:0 5px 0 #007668}
.dnet .spin{width:64px;height:64px;margin:6px auto;border-radius:50%;border:7px solid #ffffff26;border-top-color:#12f6a9;animation:dnspin 1s linear infinite}@keyframes dnspin{to{transform:rotate(1turn)}}
.dnet .pl i{font-style:normal;font-size:11px;font-weight:900;padding:3px 8px;border-radius:12px;background:#0c7dfe}.dnet .pl i.b1{background:#fc311e}
.dnauto{position:fixed;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));z-index:190;max-width:430px;margin:auto;display:flex;flex-direction:column;gap:9px;align-items:center;padding:14px;border-radius:22px;background:#13053af2;border:2px solid #ffd36b;color:#fff;font-weight:900;text-align:center;box-shadow:0 14px 34px #000a}
.dnauto button{font:inherit;font-weight:900;cursor:pointer;border:0;border-radius:30px;padding:13px 24px;color:#3a1200;background:linear-gradient(180deg,#ffe27a,#ffab1f);box-shadow:0 4px 0 #c26700}
.dnavis{position:fixed;left:14px;right:14px;top:max(70px,calc(env(safe-area-inset-top) + 60px));z-index:205;max-width:400px;margin:auto;padding:13px 18px;border-radius:20px;background:#13053af5;border:2px solid #ffd36b;color:#fff;font:800 15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center;box-shadow:0 12px 30px #000a;pointer-events:none;animation:dnav .3s ease-out}@keyframes dnav{from{transform:translateY(-20px);opacity:0}}
.dndoigt{position:fixed;left:0;top:0;z-index:180;pointer-events:none;transition:transform .16s linear,opacity .2s;will-change:transform}
.dndoigt i{position:absolute;left:-13px;top:-4px;font-style:normal;font-size:30px;line-height:1;filter:drop-shadow(0 3px 4px #000a);transition:transform .12s}.dndoigt.bas i{transform:scale(.82)}
.dndoigt b{position:absolute;left:0;top:28px;transform:translateX(-50%);max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:3px 10px;border-radius:12px;background:#ffd36b;color:#2a1200;font:900 12px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 3px 8px #0008}
.dnwin{position:fixed;inset:0;z-index:210;display:grid;place-items:center;padding:20px;background:#070025e6;color:#fff;text-align:center}
.dnwin>div{max-width:340px;width:100%;padding:26px 20px;border-radius:28px;background:linear-gradient(160deg,#351286,#160841);border:2px solid #ffd36b}
.dnwin b{font-size:64px;display:block}.dnwin h2{margin:6px 0;font-size:28px}.dnwin p{margin:0 0 16px;line-height:1.5}
.dnwin button{font:inherit;font-weight:900;cursor:pointer;border:0;border-radius:30px;padding:14px 30px;color:#3a1200;background:linear-gradient(180deg,#ffe27a,#ffab1f)}`;
function el(){
 if(ui)return ui;
 const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
 ui=document.createElement('div');ui.className='dnet';document.body.append(ui);
 ui.addEventListener('click',click);
 ui.addEventListener('input',e=>{if(e.target.name==='nick'){prof.name=e.target.value;keep()}if(e.target.name==='code')e.target.value=e.target.value.replace(/\D/g,'').slice(0,6)});
 return ui;
}
let prof={name:'',av:0},mode='entry';
const keep=()=>{try{localStorage.setItem('duelit-net-profile',JSON.stringify(prof))}catch(e){}};
try{Object.assign(prof,JSON.parse(localStorage.getItem('duelit-net-profile'))||{})}catch(e){}
const img=i=>`<img src="${cfg.avatars[i%cfg.avatars.length]}" alt="">`;
function screen_(m,err){
 mode=m;const u=el();u.hidden=false;u.style.display='';
 if(m==='entry')u.innerHTML=`<div class="in"><button class="bk" data-n="close" aria-label="Retour">‹</button><h2>${esc(cfg.title)} en ligne</h2><p>Chacun joue sur son téléphone.</p>
  <div class="box"><label>Ton pseudo</label><input name="nick" maxlength="14" value="${esc(prof.name)}" placeholder="Ton pseudo" aria-label="Ton pseudo">
  <label>Ton personnage</label><button class="b alt moi" data-n="av">${img(prof.av)}<span>Changer de personnage</span></button></div>
  <p class="err" role="alert">${esc(err||'')}</p>
  ${cfg.amis?'':`<button class="b world" data-n="quick">🌍 En ligne : joueurs au hasard</button>
  <p>Règles classiques, les mêmes pour tout le monde.</p>
  <p>Évite de mettre ton vrai nom comme pseudo.</p>
  <label>— ou entre amis, par code —</label>`}
  <button class="b" data-n="create">Créer un salon</button>
  <div class="box"><label>Ou rejoindre avec un code</label><input class="code" name="code" inputmode="numeric" maxlength="6" placeholder="000000" aria-label="Code d’invitation"><button class="b alt" data-n="join">Rejoindre</button></div></div>`;
 else paint();
}
function paint(){
 if(!ui||ui.style.display==='none')return;
 const n=room?room.players.length:0,quick=mode==='search'||(room&&room.quick&&!room.played);
 const team=room&&(room.isHost?cfg.team&&cfg.team():room.team);
 const rows=()=>room.players.map((p,i)=>`<div class="pl ${p.on===false?'off':''}"><span>${img(p.av)}</span>${esc(p.name)}${team?`<i class="b${i%2}">Équipe ${i%2?'B':'A'}</i>`:''}<em>${p.on===false?'absent':i===0?'hôte':'prêt'}</em></div>`).join('');
 if(quick){
  ui.innerHTML=`<div class="in"><button class="bk" data-n="quit" aria-label="Annuler">‹</button><h2>${esc(cfg.title)} en ligne</h2>${count?`<div class="dcode">${count}</div><p>La partie va commencer…</p>`:`<div class="spin"></div><p>${room?'En attente de joueurs ('+cfg.min+' minimum)':esc(status)}</p>`}
  ${room?`<div class="box"><label>Joueurs ${n}/${n<cfg.min?cfg.min:cfg.max}</label>${rows()}</div>`:''}
  ${room&&room.isHost&&n>=cfg.min?'<button class="b" data-n="start">Commencer maintenant</button>':''}<p>Règles classiques, les mêmes pour tout le monde.</p></div>`;
  return;
 }
 if(mode!=='wait'||!room)return;
 ui.innerHTML=`<div class="in"><button class="bk" data-n="quit" aria-label="Quitter le salon">‹</button><h2>Salon ${esc(cfg.title)}</h2>
  <div class="box"><label>Code d’invitation</label><div class="dcode">${room.code}</div><div class="two"><button class="b alt" data-n="copy">Copier</button><button class="b alt" data-n="share">Envoyer</button></div>${amis()?'<button class="b ami" data-n="amis">＋ <span>Inviter un ami</span></button>':''}</div>
  <div class="box"><label>Joueurs ${n}/${n<cfg.min?cfg.min:cfg.max}</label>${rows()}${team&&room.isHost&&n>2?'<button class="b alt" data-n="swap">Changer les équipes</button>':''}</div>
  ${room.isHost?`<button class="b" data-n="start" ${n<cfg.min?'disabled':''}>${n<cfg.min?'En attente de joueurs ('+cfg.min+' minimum)':'Lancer la partie'}</button><p>Garde l’application ouverte : ton téléphone fait tourner la partie.</p>`:'<p>En attente que l’hôte lance la partie…</p>'}</div>`;
}
let working=false;
/* les amis de DUELIT (page principale) */
function amis(){try{return window.parent.dlAmis||null}catch(e){return null}}
async function click(e){
 const b=e.target.closest('[data-n]');if(!b||b.disabled)return;const n=b.dataset.n;
 if(n==='av'){parent.dlChoix(prof.av,k=>{prof.av=k;keep();const q=b.querySelector('img');if(q)q.src=cfg.avatars[k%cfg.avatars.length]});return}
 if(n==='swap'){const p=room.players.splice(1,1)[0];room.players.push(p);room.lobby();paint();return}
 if(n==='close'){hide();cfg.onCancel&&cfg.onCancel();return}
 if(n==='quit'){stopFind();leave();working=false;return screen_('entry')}
 if(n==='copy'){const c=room.code;try{await navigator.clipboard.writeText(c)}catch(x){const t=document.createElement('textarea');t.value=c;ui.append(t);t.select();document.execCommand('copy');t.remove()}b.textContent='Copié ✓';return}
 if(n==='amis'){const A=amis();if(A&&room)A.inviter(cfg.game,room.code,cfg.title);return}
 if(n==='share'){const text=`Rejoins ma partie ${cfg.title} sur DUELIT avec le code ${room.code}`;try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);b.textContent='Message copié ✓'}}catch(x){}return}
 if(n==='start'){if(room.players.length<cfg.min)return;stopFind();room.started=true;room.lobby();debut(room);hide();cfg.onStart(room.list());return}
 if(working)return;
 const name=(prof.name||'').trim();
 const fail=m=>{const p=ui.querySelector('.err');if(p)p.textContent=m};
 if(!name)return fail('Écris d’abord ton pseudo.');
 let code='';if(n==='join'){code=ui.querySelector('[name=code]').value;if(!/^\d{6}$/.test(code))return fail('Le code contient 6 chiffres.')}
 if(n==='quick'){try{quickSearch({name,av:prof.av})}catch(x){fail(x.message)}return}
 working=true;fail('Connexion…');
 try{n==='create'?await host({name,av:prof.av}):await join(code,{name,av:prof.av});mode='wait';paint()}
 catch(x){fail(x.message)}finally{working=false}
}
function hide(){if(ui)ui.style.display='none'}
return {
 /* cfg : game,title,min,max,avatars,onStart,onView,onAct,onPlayers,onRejoin,onClose,onCancel */
 lobby(c){stopFind();leave();cfg=c;try{Object.assign(prof,JSON.parse(localStorage.getItem('duelit-net-profile'))||{})}catch(e){}if(!prof.name&&c.name)prof.name=c.name;screen_('entry');const q=parent.dlCode;if(q){parent.dlCode='';ui.querySelector('[name=code]').value=q;if((prof.name||'').trim())ui.querySelector('[data-n=join]').click()}},
 back(){if(room){stopFind();room.played=true;room.quick=false;mode='wait';room.started=false;const u=el();u.style.display='';paint();room.isHost&&room.link.send({k:'lobby',h:room.id,ch:room.ch,started:false,players:room.list()})}},
 leave(){stopFind();leave();hide()},
 get quick(){return !!(room&&room.quick)},
 doigt,nommer,
 get room(){return room}
};
})();
let G=null,online=null,me=0,file=null,choisi=-1;
const J=()=>JEUX[G.g],mine=()=>!!G&&!G.fini&&G.t===me&&!(G.pl[me]&&G.pl[me].auto);
const nomDe=i=>G&&G.pl[i]?G.pl[i].name:'';
const lignes=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const JEUX={
 ttt:{titre:'Morpion',
  reglages:()=>({}),neuf(){return Array(9).fill('')},
  ouvrir(){$('tttMode').value='online';tttHumanSymbol='O';showScreen('ticTacToeGame')},
  signe:s=>s?'X':'O',
  coup(s,a){const i=a.i;if(!Number.isInteger(i)||i<0||i>8||G.st[i])return false;G.st[i]=this.signe(s);G.l=[i];const w=tttWinner(G.st);if(w)finir(s);else if(G.st.every(Boolean))finir(-1);else G.t=1-s;return true},
  robot(s){const m=this.signe(s),o=this.signe(1-s),libre=G.st.map((v,i)=>v?-1:i).filter(i=>i>=0),gap=q=>{for(const l of lignes){const e=l.filter(i=>!G.st[i]);if(e.length===1&&l.filter(i=>G.st[i]===q).length===2)return e[0]}};
   return{i:gap(m)??gap(o)??(G.st[4]?libre[Math.random()*libre.length|0]:4)}},
  montrer(){
   tttOnlineRoom={dn:1,code:G.code};tttOnlineSymbol=this.signe(me);tttBoard=G.st.slice();tttTurn=this.signe(G.t);tttOver=!!G.fini;tttScores={O:G.sc[0],X:G.sc[1]};
   $('tttOnlineLeave').hidden=false;$('tttOnlineRoomBadge').hidden=true;renderTicTacToe();
   $('tttOName').textContent=nomDe(0);$('tttXName').textContent=nomDe(1);
   document.querySelectorAll('#tttBoard .ttt-cell').forEach((c,i)=>{c.classList.toggle('dl-dernier',!!G.l&&G.l.includes(i));if(!mine())c.disabled=true});
   $('tttStatus').textContent=phrase()},
  q:'#tttBoard .ttt-cell',cle:e=>e.dataset.cell,trouver:k=>document.querySelector(`#tttBoard [data-cell="${+k}"]`),
  sortir(){tttOnlineRoom=null;tttOnlineSymbol=null;$('tttOnlineLeave').hidden=true;$('tttOnlineRoomBadge').hidden=true;tttScores={O:0,X:0};showScreen('ticTacToe')}},
 c4:{titre:'Duel 4',
  reglages:()=>({n:Math.max(4,Math.min(6,+$('c4Target').value||4))}),neuf(r){return Array.from({length:r.n+2},()=>Array(2*r.n-1).fill(0))},
  ouvrir(){$('c4Mode').value='online';if(c4BotTimer)clearTimeout(c4BotTimer);if(c4RoundTimer)clearTimeout(c4RoundTimer);hideC4Result();showScreen('connectFourGame');releaseGameOrientation()},
  charger(){c4Target=G.r.n;c4Rows=G.r.n+2;c4Cols=2*G.r.n-1;c4Grid=G.st.map(l=>l.slice());c4Turn=G.t+1;c4Done=!!G.fini},
  coup(s,a){const c=a.c;if(!Number.isInteger(c)||c<0||c>=G.st[0].length||G.st[0][c])return false;let r=G.st.length-1;while(G.st[r][c])r--;G.st[r][c]=s+1;G.l=[r,c];this.charger();const w=c4Winner();if(w)finir(w-1);else if(G.st[0].every(Boolean))finir(-1);else G.t=1-s;return true},
  robot(s){const libre=G.st[0].map((v,i)=>v?-1:i).filter(i=>i>=0),mid=(G.st[0].length-1)/2,gagne=(c,q)=>{this.charger();let r=c4Rows-1;while(c4Grid[r][c])r--;c4Grid[r][c]=q;const w=c4Winner()===q;this.charger();return w};
   return{c:libre.find(c=>gagne(c,s+1))??libre.find(c=>gagne(c,2-s))??libre.sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid)+Math.random()*3-1.5)[0]}},
  montrer(neuf){
   c4OnlineRoom={dn:1,code:G.code};c4OnlineSymbol=me+1;c4OnlineWaiting=false;this.charger();c4Names={1:nomDe(0),2:nomDe(1)};c4Scores=G.sc.slice();c4OnlineCodeUi('');
   c4WinningCells=G.fini&&G.w>=0?c4FindWinningCells(G.w+1):[];renderConnectFour(neuf&&G.l?{r:G.l[0],c:G.l[1]}:null);
   if(G.l){const q=document.querySelectorAll('#c4Board .c4-cell')[G.l[0]*c4Cols+G.l[1]];if(q)q.classList.add('dl-dernier')}
   $('c4Status').textContent=phrase()},
  lire:()=>({c:c4PreviewCol??(window.dlJeton?dlJeton():3)}),voir(v){if(Number.isInteger(v.c)&&window.dlJeton)dlJeton(v.c)},
  sortir(){c4OnlineRoom=null;c4OnlineSymbol=null;c4OnlineWaiting=false;c4Scores=[0,0];c4WinningCells=[];c4OnlineCodeUi('');hideC4Result();releaseGameOrientation();showScreen('connectFour')}}
};
/* échecs, dames, points et carrés : le moteur du plateau reste le même */
const plateau=(k,titre)=>({titre,plateau:true,
 reglages:()=>dlBoard.salon.reglages(),neuf:()=>null,
 ouvrir(){if(!$('duelitBoardModal').classList.contains('open')||dlBoard.kind!==k)openDuelitBoardGame(k);dlBoard.salon.demarrer(G.code,me+1,G.r,G.pl.map(p=>p.name));this.vu=null},
 coup(s,a){if(a.st===undefined)return false;const avant=G.st;G.st=a.st;G.l=a.l||null;G.t=a.t===1?0:1;if(a.f)finir(a.w);return true},
 robot(){const n=G.n,id=G.id,t=()=>{if(!G||G.id!==id||G.n!==n||G.fini||!G.pl[G.t].auto)return;dlBoard.play();setTimeout(t,800)};t();return null},
 montrer(neuf){const B=dlBoard.salon;if(!B.pret())return setTimeout(()=>{if(G)this.montrer(neuf)},120);
  if(G.st&&this.vu!==G.n){this.vu=G.n;B.appliquer(G.st,G.t+1)}
  B.noms(G.pl.map(p=>p.name));const s=$('dbStatus');if(s&&!/·|échec/i.test(s.textContent)||G.fini)s.textContent=phrase()},
 q:'#dbBoard>button',cle:e=>String([...e.parentNode.children].indexOf(e)),trouver:n=>$('dbBoard').children[+n]||null,
 plus:()=>({s:dlBoard.salon.sel()}),
 apres(v){document.querySelectorAll('#dbBoard .dl-loin').forEach(x=>x.classList.remove('dl-loin'));const c=!mine()&&v&&v.s>=0&&$('dbBoard').children[v.s];if(c)c.classList.add('dl-loin')},
 sortir(){dlBoard.salon.quitter()}});
JEUX.chess=plateau('chess','Échecs');JEUX.checkers=plateau('checkers','Dames');JEUX.dots=plateau('dots','Points et carrés');

const phrase=()=>G.fini?(G.w<0?'Match nul !':nomDe(G.w)+' gagne !'):mine()?'À toi de jouer !':'Au tour de '+nomDe(G.t);
function finir(w){G.fini=true;G.w=w;if(w>=0)G.sc[w]++}
/* ---------- la partie ---------- */
function partie(suite){
 const l=DNet.room.players.slice(0,2),anciens=suite&&G&&G.g===actuel?G:null,j=JEUX[actuel],r=anciens?anciens.r:j.reglages();
 const n=anciens?anciens.round+1:0;let pl=l.map((p,i)=>({name:p.name,av:p.av,pid:p.id})),sc=[0,0];
 if(anciens){const gar=pl.map(p=>{const i=anciens.pl.findIndex(x=>x.pid===p.pid);return i<0?0:anciens.sc[i]});sc=gar}
 /* aux plateaux, celui qui commence change de couleur ; ailleurs, seul le tour change */
 if(j.plateau&&n%2){pl.reverse();sc.reverse()}
 G={g:actuel,id:Date.now(),code:DNet.room.code,pl,sc,round:n,r,t:j.plateau?0:n%2,n:0,st:null,l:null,fini:false,w:-1};G.st=j.neuf(r);
 me=pl.findIndex(p=>p.pid===DNet.room.players[0].id);
 fermerFin();j.ouvrir();apres(false);
}
function envoyer(){const R=DNet.room;if(online!=='host'||!R||!R.views||!G)return;R.views(pid=>({seat:G.pl.findIndex(p=>p.pid===pid),G:{...G,pl:G.pl.map(p=>({name:p.name,av:p.av,auto:!!p.auto}))}}))}
function apres(neuf){
 envoyer();J().montrer(neuf);
 if(G.fini)return fin();
 const s=G.t;if(G.pl[s].auto){const id=G.id,n=G.n;setTimeout(()=>{if(!G||G.id!==id||G.n!==n||G.fini||online!=='host'||!G.pl[s].auto)return;const a=J().robot(s);if(a)jouer(s,a)},1100)}
}
function jouer(s,a){if(!G||G.fini||s!==G.t||!J().coup(s,a))return false;G.n++;apres(true);return true}
/* mon coup */
function coup(a){if(!mine())return;if(online==='guest'){DNet.room.act({t:'c',id:G.id,n:G.n,a});return}jouer(me,a)}
let finT=0;
function fermerFin(){clearTimeout(finT);document.querySelector('.dlfin')?.remove()}
function fin(){
 const id=G.id;if(G.dit)return;G.dit=true;const w=G.w;try{dlR(G.g,G.pl,w<0?[]:[G.pl[w].name])}catch(e){}
 finT=setTimeout(()=>{if(!G||G.id!==id)return;fermerFin();
  const v=document.createElement('div');v.className='dnwin dlfin';v.setAttribute('role','dialog');
  v.innerHTML=`<div><b>${w<0?'🤝':w===me?'🏆':'🎯'}</b><h2></h2><p class="res" translate="no"></p><button type="button" data-f="encore">Rejouer</button><button type="button" class="alt" data-f="voir">Voir le plateau</button><button type="button" class="alt" data-f="quitter">Quitter</button></div>`;
  v.querySelector('h2').textContent=w<0?'Match nul !':w===me?'Tu as gagné !':nomDe(w)+' gagne !';v.querySelector('.res').textContent=`${nomDe(0)}  ${G.sc[0]} - ${G.sc[1]}  ${nomDe(1)}`;
  v.onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;if(f==='voir')return voirPlateau();if(f==='quitter')return quitter();
   if(online==='guest'){b.disabled=true;b.textContent='Un instant…';DNet.room.act({t:'encore',id:G.id})}else encore()};
  document.body.append(v)},1500);
}
/* on regarde le plateau : un bouton pour rejouer reste en bas */
function voirPlateau(){fermerFin();const v=document.createElement('div');v.className='dlfin dlrejouer';v.innerHTML='<button type="button">Rejouer</button>';v.firstChild.onclick=()=>{if(online==='guest'){v.firstChild.disabled=true;DNet.room.act({t:'encore',id:G.id})}else encore()};document.body.append(v)}
function encore(){if(online!=='host'||!DNet.room)return;if(DNet.room.players.filter(p=>p.on!==false).length>1)return partie(true);fermerFin();DNet.back()}
function nettoyer(){fermerFin();const g=G;G=null;online=null;me=0;if(doigt)doigt.cacher();if(g)try{JEUX[g.g].sortir()}catch(e){console.warn(e)}}
function quitter(){DNet.leave();nettoyer()}
let actuel='c4',doigt=null;
window.dlSalonJeu=(k,cle)=>{
 k=k||dlBoard.kind;actuel=k;const j=JEUX[k];
 doigt=j.q?DNet.doigt({q:j.q,cle:j.cle,trouver:j.trouver,plus:j.plus,tour:mine,nom:()=>G?nomDe(G.t):''}):null;
 try{dlMoi.preparer(k)}catch(e){}
 DNet.lobby({prefs:()=>({}),game:k,title:j.titre,min:2,max:2,wait:3,avatars:AV,name:window.dlMoi?dlMoi.nom():'',
  onStart(){online='host';G=null;partie(false)},
  onView(v){
   if(v.seat<0)return;const neuf=online!=='guest'||!G||G.id!==v.G.id,n=G&&G.n,dit=G&&G.dit;online='guest';me=v.seat;const l=G&&!neuf?G:null;G=v.G;if(l)G.dit=dit;
   if(neuf){fermerFin();j.ouvrir();j.montrer(false)}else j.montrer(n!==G.n);if(G.fini)fin()},
  onAct(pid,a){
   if(online!=='host'||!G||!a||a.id!==G.id)return;const s=G.pl.findIndex(p=>p.pid===pid);if(s<0)return;
   if(a.t==='encore'){if(G.fini)encore();return}
   if(a.t==='c'&&a.a&&a.n===G.n&&s===G.t&&!G.pl[s].auto&&!jouer(s,a.a))envoyer()},
  lire:()=>{if(!mine())return null;const v=j.lire?j.lire():doigt.lire();return v&&{...v,n:G.n}},
  voir(v){if(!G||mine()||G.fini||v.n!==G.n)return;j.voir?j.voir(v):doigt.voir(v);j.apres&&j.apres(v)},
  onRejoin(){envoyer()},playing:()=>!!(G&&!G.fini),
  reprise(lier){online='host';lier(G.pl);G.code=DNet.room.code},
  afk:{limit:()=>j.plateau?90:45,
   pending:()=>{if(online!=='host'||!G||G.fini)return[];const p=G.pl[G.t];return p.pid&&!p.auto?[{pid:p.pid,key:G.id+':'+G.n}]:[]},
   skip(){return true},
   auto(pid,on){const i=G?G.pl.findIndex(p=>p.pid===pid):-1;if(i<0)return;G.pl[i].auto=on;DNet.nommer(G.pl[i],on);apres(false)}},
  onLobbyBack(){nettoyer()},onClose(){nettoyer()}});
};
/* ---------- brancher les anciens boutons sur ce salon ---------- */
window.makeC4OnlineMove=c=>coup({c});
window.makeTttOnlineMove=i=>coup({i});
window.leaveC4OnlineGame=window.leaveTttOnlineGame=window.dlSalonQuitter=()=>{if(G)quitter()};
window.dlPlateauJoue=(st,t,f,w,l)=>{if(!G||!J().plateau||G.fini)return;const a={st,t,f,w,l};
 /* le robot de l'hôte joue avec le même moteur */
 if(online==='host'&&G.pl[G.t].auto){J().vu=G.n+1;return void jouer(G.t,a)}
 if(mine()){J().vu=G.n+1;coup(a)}};
/* une pendule qui tombe à zéro : l'hôte le dit aux deux */
setInterval(()=>{if(online==='host'&&G&&!G.fini&&J().plateau&&dlBoard.salon.pret()&&J().vu===G.n&&dlBoard.over()){finir((dlBoard.gagnant()||0)-1);G.n++;J().vu=G.n;apres(false)}},500);
setInterval(()=>{if(!G||!J().plateau||!G.l)return;const c=$('dbBoard').children;G.l.forEach(i=>c[i]&&c[i].classList.add('dl-dernier'))},150);
/* avec un compte, le nom est celui du compte */
setInterval(()=>{const i=document.querySelector('body>.dnet [name=nick]');if(i&&i.getClientRects().length&&!i.readOnly)try{if(duelProfileAuthenticated&&onlineProfile&&onlineProfile.display_name){i.value=dlMoi.nom();i.readOnly=true}}catch(e){}},300);
const bouton=k=>`<button type="button" class="cta full-width dl-salonb" onclick="dlSalonJeu('${k}')"><span>Créer ou rejoindre un salon</span> 🌍</button><p class="dl-salonp">Joue avec un ami par code, ou avec un joueur au hasard.</p>`;
for(const [id,k] of [['tttOnlinePanel','ttt'],['c4OnlinePanel','c4'],['dbOnlinePanel','']]){const p=$(id);if(!p)continue;[...p.children].forEach(x=>x.classList.add('dl-vieux'));p.insertAdjacentHTML('afterbegin',bouton(k))}
for(const [f,id,k] of [['startTicTacToe','tttMode','ttt'],['startConnectFour','c4Mode','c4']]){const f0=window[f];window[f]=function(){return $(id).value==='online'?dlSalonJeu(k):f0.apply(this,arguments)}}
window.createC4OnlineRoom=async()=>{openConnectFour();chooseConnectFourMode('online');dlSalonJeu('c4')};
window.createTttOnlineRoom=async()=>dlSalonJeu('ttt');
window.dbCreateOnlineRoom=async()=>dlSalonJeu(dlBoard.kind);
/* bouton « Amis » : entrer avec un code */
window.dlSalonOuvrir=(k,code)=>{window.dlCode=code||'';if(k==='ttt'){openTicTacToe();window.chooseTttMode?chooseTttMode('online'):($('tttMode').value='online',changeTicTacToeMode())}else if(k==='c4'){openConnectFour();chooseConnectFourMode('online')}else{openDuelitBoardGame(k);dbChooseMode('online')}dlSalonJeu(k)};
window.dlSalonJeux=JEUX;window.__salon={get G(){return G},get me(){return me},get online(){return online},coup,mine,DNet};
document.head.insertAdjacentHTML('beforeend',`<style>
body>.dnet{z-index:100200}body>.dnavis{z-index:100300}body>.dndoigt{z-index:100100}body>.dnwin{z-index:100250!important}body>.dnauto{z-index:100150!important}
.dl-vieux{display:none!important}.dl-salonp{margin:22px 0 4px!important;font-size:14px;line-height:1.45;text-align:center;opacity:.85}
.dlfin>div .res{font-weight:900;font-size:19px}.dlfin>div button{display:block;width:100%;margin-top:10px}.dlfin>div button.alt{background:#ffffff26!important;color:#fff!important;box-shadow:0 4px 0 #0006}
.dlrejouer{position:fixed;left:0;right:0;bottom:max(22px,env(safe-area-inset-bottom));z-index:100150;display:grid;place-items:center;pointer-events:none}.dlrejouer button{pointer-events:auto;font:900 17px system-ui,sans-serif;padding:14px 34px;border:0;border-radius:30px;color:#3a1200;background:linear-gradient(180deg,#ffe27a,#ffab1f);box-shadow:0 5px 0 #c26700;cursor:pointer}
html body #connectFourGame#connectFourGame #c4Board .c4-cell.dl-dernier:not(.c4-winning-disc)::after{content:"";display:block;position:absolute;z-index:5;inset:35%;width:auto;height:auto;border:0;transform:none;border-radius:50%;background:#fff;box-shadow:0 0 0 4px #0003,0 0 14px #fff;animation:dlder 1.1s ease-in-out infinite alternate}#c4Board .c4-cell{position:relative}
@keyframes dlder{from{opacity:.55}to{opacity:1}}
#tttBoard .dl-dernier{box-shadow:inset 0 0 0 5px #ffd36b,0 0 16px #ffd36b88!important}
html body #dbBoard#dbBoard.db-board .db-cell.dl-dernier{outline:4px solid #ffd34d!important;outline-offset:-4px}#dbBoard .dl-loin{outline:4px solid #37c8ff;outline-offset:-4px;border-radius:8px}#dbBoard .dl-dernier .edge{box-shadow:0 0 0 3px #fff,0 0 14px #fff}
.dl-chip.autre{opacity:.72}html body #connectFourGame#connectFourGame .dl-chip::after{content:attr(data-nom);display:block;border:0;inset:auto;position:absolute;left:50%;top:-9px;transform:translate(-50%,-100%);max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:3px 11px;border-radius:12px;background:#ffd36b;color:#2a1200;font:900 13px/1.4 system-ui,sans-serif;box-shadow:0 3px 8px #0007}html body #connectFourGame#connectFourGame .dl-chip:is(:not([data-nom]),[data-nom=""])::after{content:none}
html.dl-salon-on [onclick*="resetTicTacToe"],html.dl-salon-on [onclick*="restartDuelitBoardGame"]{display:none!important}html body #connectFourGame#connectFourGame .dl-chip{overflow:visible!important}
</style>`);
setInterval(()=>document.documentElement.classList.toggle('dl-salon-on',!!G),300);
})();
