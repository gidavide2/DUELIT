/* DUELIT : les amis. On ajoute quelqu'un avec son pseudo, il accepte, puis on l'invite dans un salon sans code. */
(()=>{
'use strict';
const $=s=>document.querySelector(s),T=s=>{try{return window.dlI18n?dlI18n.t(s):s}catch(e){return s}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const connecte=()=>{try{return !!(duelProfileAuthenticated&&onlineProfile&&onlineProfile.username)}catch(e){return false}};
const NOMS={auction:'Enchères',c4:'Duel 4',ttt:'Morpion',chess:'Échecs',checkers:'Dames',dots:'Points et carrés',skipolit:'SkiPolit',duno:'DUNO',imposteur:'Imposteur',undercover:'Undercover',loup:'Loup-Garou',moulin:'Moulin',ludo:'Ludo',go:'Go',pool:'Duel Pool',sea:'Bataille navale',bowl:'Bowling',mag:'Magnat',qui:'Qui entre nous ?',pref:'Tu préfères ?',who:'Qui est-ce ?',foot:'Mini Foot',gribouille:'Gribouille',bombe:'Bombamots',bac:'Alphabac',golf:'Mini Golf',hockey:'Air Hockey',flechettes:'Dans le Mille',memo:'Mémo Flip',reversi:'Reversi',yams:'Yams',domino:'Dominos',kart:'Turbo Kart',moto:'Moto Zigzag',quiz:'Quizoo',intrus:'Lynxo',logo:'Logo Flash',dunk:'Sky Dunk',shoot:'Swish'};
const ART={c4:'connect',skipolit:'skip'};
const vignette=k=>{const a=window.dlArt||{};return a[ART[k]||k]||(()=>{try{return homeFeaturedGames.find(g=>g.key===(ART[k]||k)).image}catch(e){return ''}})()};
const visage=av=>{const l=(window.dlMoi&&dlMoi.tous)||[];return l[+av]||l[0]||''};
/* des messages tout prêts seulement : rien de méchant ne peut être écrit. L'ordre ne doit jamais changer (c'est le numéro qui voyage). */
const MOTS=[['👋','Salut !'],['🎮','On joue ?'],['⏳','J’arrive dans 5 minutes.'],['👍','D’accord !'],['🙏','Pas maintenant, plus tard.'],['🔥','Revanche !'],['🏆','Bien joué !'],['😂','Trop drôle !'],['❤️','Merci !'],['😴','Je vais dormir, à demain !'],['🎁','Regarde la boutique du jour !'],['🎉','Bravo !']];
/* « il y a 5 min », dans la langue du jeu */
const ILYA={fr:['Vu à l’instant','Vu il y a # min','Vu il y a # h','Vu hier','Vu il y a # jours','Vu il y a longtemps'],en:['Seen just now','Seen # min ago','Seen # h ago','Seen yesterday','Seen # days ago','Seen a long time ago'],de:['Gerade eben online','Vor # Min. online','Vor # Std. online','Gestern online','Vor # Tagen online','Vor langer Zeit online'],es:['Visto ahora mismo','Visto hace # min','Visto hace # h','Visto ayer','Visto hace # días','Visto hace mucho tiempo'],lb:['Elo grad online','Virun # Min. online','Virun # St. online','Gëschter online','Virun # Deeg online','Virun laanger Zäit online']};
const vuIlYa=s=>{const L=ILYA[(window.dlI18n&&dlI18n.lang)||'fr']||ILYA.fr,m=Math.floor(s/60),h=Math.floor(m/60),j=Math.floor(h/24);return m<2?L[0]:m<60?L[1].replace('#',m):h<24?L[2].replace('#',h):j<2?L[3]:j<60?L[4].replace('#',j):L[5]};
const duree=s=>{const m=Math.floor((s||0)/60),h=Math.floor(m/60);return h?h+' h '+String(m%60).padStart(2,'0'):m+' min'};
let D={moi:'',amis:[],invitations:[],reponses:[]},charge=false,panne=false,occupe=null,dernier=0;
const vus=new Set(),refus=new Set(),reps=new Set();
let avant=null;
/* deux refus de suite pour le même ami : ses invitations ne s'affichent plus au milieu de l'écran,
   elles attendent dans Profil > Amis ; dès qu'on en accepte une, tout redevient normal */
const lireR=()=>{try{const o=JSON.parse(localStorage.getItem('duelit-invit-refus'));return o&&typeof o==='object'?o:{}}catch(e){return {}}};
const compte=(id,n)=>{const o=lireR(),k=D.moi+':'+id;if(n===undefined)return o[k]||0;if(n)o[k]=n;else delete o[k];try{localStorage.setItem('duelit-invit-refus',JSON.stringify(o))}catch(e){}return n};
const muet=id=>compte(id)>=2;

/* ---------- parler au serveur ---------- */
const rpc=async(n,a)=>{await initializeDuelSupabase();const {data,error}=await duelSupabase.rpc(n,a||{});if(error)throw error;return data};
/* un petit « regarde ! » envoyé directement à l'autre téléphone ; le contenu vient toujours du serveur */
let moiCh=null,moiId='';
const sonner=async id=>{try{const c=duelSupabase.channel('duelit-moi:'+id,{config:{broadcast:{self:false}}});await new Promise(ok=>{const t=setTimeout(ok,4000);c.subscribe(s=>{if(s==='SUBSCRIBED'){clearTimeout(t);ok()}})});await c.send({type:'broadcast',event:'m',payload:{k:'!'}});setTimeout(()=>{try{duelSupabase.removeChannel(c)}catch(e){}},600)}catch(e){}};
function ecouter(id){if(moiId===id)return;try{moiCh&&duelSupabase.removeChannel(moiCh)}catch(e){}moiCh=null;moiId=id;if(!id)return;try{moiCh=duelSupabase.channel('duelit-moi:'+id,{config:{broadcast:{self:false}}}).on('broadcast',{event:'m'},()=>setTimeout(charger,80));moiCh.subscribe()}catch(e){}}
async function charger(){
 if(!connecte()){if(charge){D={moi:'',amis:[],invitations:[],reponses:[]};charge=false;avant=null;ecouter('');peindre()}return}
 if(occupe)return occupe;
 occupe=(async()=>{try{const d=await rpc('duelit_mes_amis');dernier=Date.now();panne=false;if(!d)return;D=Object.assign({amis:[],invitations:[],reponses:[],mots:null},d);charge=true;ecouter(D.moi);nouvelles();peindre()}catch(e){panne=true;dernier=Date.now();console.warn('DUELIT amis:',e);peindre()}finally{occupe=null}})();
 return occupe;
}
const trouve=id=>D.amis.find(a=>a.id===id);
/* ce qui a changé depuis la dernière fois */
function nouvelles(){
 const etats=new Map(D.amis.map(a=>[a.id,a.etat]));
 if(avant){for(const a of D.amis){const v=avant.get(a.id);
   if(a.etat==='recu'&&v!=='recu')bulle(a,'veut devenir ton ami !',()=>ouvrir());
   if(a.etat==='ami'&&v==='envoye')bulle(a,'a accepté ta demande d’ami !',()=>ouvrir())}}
 else if(D.amis.some(a=>a.etat==='recu')){const a=D.amis.find(a=>a.etat==='recu');bulle(a,'veut devenir ton ami !',()=>ouvrir())}
 avant=etats;
 for(const i of D.invitations)if(!vus.has(i.id)&&!muet(i.de)){vus.add(i.id);invitation(i);break}
 for(const r of D.reponses)if(!reps.has(r.id)){reps.add(r.id);const a=trouve(r.vers);if(a&&r.etat==='non'&&invites.has(a.id)){bulle(a,'ne peut pas jouer maintenant.');invites.delete(a.id)}}
 mots();
 /* l'ami a annulé ou c'est trop tard */
 const c=$('#dlInvit');if(c&&!D.invitations.some(i=>i.id===c.dataset.id))c.remove();
}
setInterval(()=>{if(document.hidden||!connecte()){if(charge&&!connecte())charger();return}const vite=$('#dlAmis')||$('#dlInvit')||invites.size?6000:35000;if(Date.now()-dernier>vite)charger()},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(charger,300)});

/* les petits messages reçus : une bulle, puis ils sont marqués comme lus */
const dits=new Set();
function mots(){
 const L=(D.mots||[]).filter(m=>!dits.has(m.id)&&MOTS[m.mot]);if(!L.length||$('#dlBulle'))return;const m=L[0];dits.add(m.id);
 const a=trouve(m.de);if(a){a.dernier=m;recu.set(m.de,{mot:m.mot,t:Date.now()-m.age*1000});bulle(a,MOTS[m.mot][0]+' '+T(MOTS[m.mot][1]),()=>ouvrir());setTimeout(peindre,0)}
 rpc('duelit_mots_lus',{p_max:m.id}).catch(()=>{});if(L.length>1)setTimeout(mots,6500);
}
const recu=new Map(),envoi=new Map();let parle='';

/* ---------- messages à l'écran ---------- */
function bulle(a,txt,clic){
 $('#dlBulle')?.remove();const d=document.createElement('button');d.type='button';d.id='dlBulle';d.innerHTML=`<img src="${esc(visage(a.av))}" alt=""><span><b translate="no">${esc(a.nom||a.pseudo)}</b> <em></em></span>`;d.querySelector('em').textContent=T(txt);d.onclick=()=>{d.remove();clic&&clic()};document.body.append(d);setTimeout(()=>d.remove(),5500);
}
/* l'invitation, au milieu de l'écran */
function invitation(i){
 const a=trouve(i.de);if(!a)return;$('#dlInvit')?.remove();
 const d=document.createElement('div');d.id='dlInvit';d.dataset.id=i.id;d.setAttribute('role','alertdialog');d.setAttribute('aria-modal','true');const art=vignette(i.jeu),reste=Math.max(8,60-(i.age||0));
 d.innerHTML=`<div>${art?`<img class="fond" src="${esc(art)}" alt="">`:''}<i class="halo"></i><img class="av" src="${esc(visage(a.av))}" alt=""><h3 translate="no">${esc(a.nom||a.pseudo)}</h3><p><span>t’invite à jouer à</span> <b>${esc(i.nom||NOMS[i.jeu]||'DUELIT')}</b></p><u class="t"><s style="animation-duration:${reste}s"></s></u><div class="bt"><button type="button" class="non">Refuser</button><button type="button" class="oui">Accepter</button></div></div>`;
 document.body.append(d);try{window.DAudio&&DAudio.sfx&&DAudio.play&&DAudio.play('win')}catch(e){}try{navigator.vibrate&&navigator.vibrate([60,60,120])}catch(e){}
 const finir=(oui,absent)=>{d.remove();if(oui)compte(i.de,0);else if(!absent&&compte(i.de,compte(i.de)+1)===2)bulle(a,'t’invitera maintenant sans bruit : regarde dans Profil, puis Amis.',()=>ouvrir());rpc('duelit_invitation_repondre',{p_id:i.id,p_oui:oui}).then(()=>sonner(i.de)).catch(()=>{})};
 const t=setTimeout(()=>{if(d.isConnected)finir(false,document.hidden)},reste*1000);
 d.querySelector('.non').onclick=()=>{clearTimeout(t);finir(false)};
 d.querySelector('.oui').onclick=()=>{clearTimeout(t);finir(true);rejoindre(i.jeu,i.code)};
}
/* on quitte vraiment ce qu'on faisait, puis on entre dans le salon de l'ami */
async function rejoindre(jeu,code){
 $('#dlAmis')?.remove();document.getElementById('dlZoom')?.remove();document.getElementById('dlItem')?.remove();try{window.dlPlace&&dlPlace.fermer()}catch(e){}
 document.querySelectorAll('iframe[srcdoc]').forEach(f=>f.removeAttribute('srcdoc'));
 try{window.dlSalonQuitter&&dlSalonQuitter()}catch(e){}try{window.__salon&&__salon.DNet.leave()}catch(e){}try{if(window.closeDuelitBoardGame)closeDuelitBoardGame()}catch(e){}
 try{if(onlineRoom)await onlineLeaveLobby()}catch(e){}
 navigateTo('home');await new Promise(r=>setTimeout(r,120));
 if(jeu==='auction'){showScreen('online');await onlineRefreshAuth();document.getElementById('onlineRoomCode').value=code;return onlineJoinRoom()}
 return dlEntrerSalon(jeu,code);
}

/* ---------- la page des amis, et le choix d'un ami à inviter ---------- */
const invites=new Set();let salon=null;
const ligne=a=>{
 const inv=salon&&a.etat==='ami';
 const bt=a.etat==='recu'?`<button type="button" class="vert" data-oui="${a.id}">Accepter</button><button type="button" class="gris" data-non="${a.id}">Refuser</button>`
  :a.etat==='envoye'?`<small class="att">En attente…</small><button type="button" class="rond" data-non="${a.id}" aria-label="Annuler">✕</button>`
  :inv?(invites.has(a.id)?'<small class="att">✓ <span>Invité</span></small>':`<button type="button" class="vert" data-inv="${a.id}">＋ <span>Inviter</span></button>`)
  :`${muet(a.id)?`<button type="button" class="rond" data-son="${a.id}" aria-label="Afficher de nouveau ses invitations">🔕</button>`:''}<button type="button" class="rond" data-ret="${a.id}" aria-label="Retirer cet ami">🗑️</button>`;
 return `<div class="am ${a.ligne?'la':''}"><span class="ph"><img src="${esc(visage(a.av))}" alt=""><i></i></span><span class="nm"><b translate="no">${esc(a.nom||a.pseudo)}</b><small>${a.etat==='ami'?(a.ligne?'<em>En ligne</em>':a.vu>=0&&a.vu!==null&&a.vu!==undefined?`<span translate="no">${vuIlYa(a.vu)}</span>`:'<span>Hors ligne</span>'):`<span translate="no">@${esc(a.pseudo)}</span>`}</small></span>${a.etat==='ami'&&!salon&&D.mots?`<button type="button" class="rond ms" data-parle="${a.id}" aria-label="Envoyer un petit message" aria-expanded="${parle===a.id}">💬</button>`:''}${bt}</div>${parle===a.id&&!salon?choixMots(a):''}`};
const choixMots=a=>{const r=recu.get(a.id),e=envoi.get(a.id);return `<div class="mots">${r?`<p class="rc"><b translate="no">${esc(a.nom||a.pseudo)}</b> ${MOTS[r.mot][0]} <span>${MOTS[r.mot][1]}</span></p>`:''}${e?`<p class="ev">✓ <span>Envoyé :</span> ${MOTS[e][0]} <span>${MOTS[e][1]}</span></p>`:''}<div>${MOTS.map(([i,t],k)=>`<button type="button" data-mot="${k}" data-a="${a.id}">${i} <span>${t}</span></button>`).join('')}</div></div>`};
/* une invitation qui attend dans la page des amis */
const attente=i=>{const a=trouve(i.de);if(!a)return '';return `<div class="am la inv"><span class="ph"><img src="${esc(visage(a.av))}" alt=""><i></i></span><span class="nm"><b translate="no">${esc(a.nom||a.pseudo)}</b><small><em>🎮 ${esc(i.nom||NOMS[i.jeu]||'DUELIT')}</em></small></span><button type="button" class="vert" data-joue="${esc(i.id)}">Accepter</button><button type="button" class="rond" data-pas="${esc(i.id)}" aria-label="Refuser">✕</button></div>`};
function peindre(){
 const n=D.amis.filter(a=>a.etat==='recu').length+D.invitations.filter(i=>muet(i.de)&&trouve(i.de)).length;document.querySelectorAll('.dl-amisn').forEach(b=>{b.hidden=!n;b.textContent=n});
 const d=$('#dlAmis');if(!d)return;const c=d.querySelector('.liste');
 if(!connecte()){c.innerHTML='<div class="vide"><b>👥</b><p>Connecte-toi pour avoir des amis.</p><button type="button" class="vert" data-co>Se connecter</button></div>';d.querySelector('.aj').hidden=true;return}
 d.querySelector('.aj').hidden=false;
 if(!charge){c.innerHTML=panne?'<div class="vide"><p>Les amis ne marchent pas pour le moment. Réessaie plus tard.</p></div>':'<div class="vide"><p>Chargement…</p></div>';return}
 const L=e=>D.amis.filter(a=>a.etat===e),bloc=(t,l)=>l.length?`<h4><span>${t}</span> <i translate="no">${l.length}</i></h4>${l.map(ligne).join('')}`:'';
 const am=L('ami').sort((a,b)=>b.ligne-a.ligne);
 const iv=salon?[]:D.invitations.filter(i=>trouve(i.de));
 const h=(iv.length?`<h4><span>Invitations à jouer</span> <i translate="no">${iv.length}</i></h4>${iv.map(attente).join('')}`:'')+(salon?'':bloc('Demandes reçues',L('recu')))+bloc('Mes amis',am)+(salon?'':bloc('Demandes envoyées',L('envoye'))+(D.mots?`<h4><span>Pour toi</span></h4><div class="am tps"><span class="ic">⏱️</span><span class="nm"><b>Ton temps en ligne</b><small>Toi seul peux le voir.</small></span><strong translate="no">${duree(D.temps)}</strong></div><button type="button" class="am tps" data-cache="${D.cache?0:1}" aria-pressed="${!!D.cache}"><span class="ic">${D.cache?'🙈':'👀'}</span><span class="nm"><b>Cacher quand je suis en ligne</b><small>${D.cache?'Tes amis ne voient pas si tu es là.':'Tes amis voient quand tu étais là.'}</small></span><i class="int"></i></button>`:''))||'<div class="vide"><b>👋</b><p>Tu n’as pas encore d’amis. Écris le pseudo de quelqu’un pour l’ajouter.</p></div>';
 if(c.innerHTML!==h)c.innerHTML=h;
}
const REP={introuvable:'Personne n’a ce pseudo. Vérifie comment il s’écrit.',toi:'C’est ton propre pseudo !',deja:'Vous êtes déjà amis.',attend:'Ta demande est déjà envoyée.',envoye:'✓ Demande envoyée !',amis:'✓ Vous êtes amis maintenant !',trop:'Tu as trop de demandes en attente.'};
function ouvrir(s){
 salon=s||null;$('#dlAmis')?.remove();const d=document.createElement('div');d.id='dlAmis';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="in"><header><button type="button" class="x" data-x aria-label="Fermer">✕</button><h2>${salon?'Inviter un ami':'Mes amis'}</h2></header><form class="aj"><label>Ajouter avec le pseudo</label><div><span translate="no">@</span><input name="p" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="24" placeholder="pseudo" aria-label="Pseudo"><button class="vert">Ajouter</button></div><p class="et" role="status"></p>${salon?'':'<p class="mon"><span>Ton pseudo :</span> <b translate="no"></b></p>'}</form><div class="liste"></div></div>`;
 document.body.append(d);const m=d.querySelector('.mon b');if(m)try{m.textContent=onlineProfile?.username?'@'+onlineProfile.username:'—'}catch(e){}
 const et=(t,ko)=>{const e=d.querySelector('.et');e.textContent=t?T(t):'';e.classList.toggle('ko',!!ko)};
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();const i=d.querySelector('input'),b=d.querySelector('.aj .vert'),p=i.value.replace(/^[@\s]+|\s+$/g,'');if(!p)return et('Écris un pseudo.',1);b.disabled=true;et('');
  try{const r=await rpc('duelit_ami_ajouter',{p_pseudo:p});et(REP[r.r]||'',!['envoye','amis'].includes(r.r));if(r.id){i.value='';sonner(r.id)}await charger()}catch(x){console.warn(x);et('Ça n’a pas marché. Réessaie.',1)}b.disabled=false};
 d.addEventListener('click',async e=>{const b=e.target.closest('button');if(e.target===d||b&&'x' in b.dataset)return d.remove();if(!b)return;const s=b.dataset;
  if(s.son){compte(s.son,0);return peindre()}
  if(s.joue||s.pas){const i=D.invitations.find(i=>i.id===(s.joue||s.pas));if(!i)return charger();b.disabled=true;vus.add(i.id);if(s.joue)compte(i.de,0);D.invitations=D.invitations.filter(x=>x!==i);peindre();
   rpc('duelit_invitation_repondre',{p_id:i.id,p_oui:!!s.joue}).then(()=>sonner(i.de)).catch(()=>{});if(s.joue)rejoindre(i.jeu,i.code);return}
  if(s.parle){parle=parle===s.parle?'':s.parle;return peindre()}
  if(s.mot!==undefined){b.disabled=true;try{const r=await rpc('duelit_ami_mot',{p_id:s.a,p_mot:+s.mot});if(r==='trop')et('Doucement ! Attends un peu avant d’en envoyer un autre.',1);else{et('');envoi.set(s.a,+s.mot);sonner(s.a)}}catch(x){console.warn(x);et('Ça n’a pas marché. Réessaie.',1)}return peindre()}
  if(s.cache!==undefined){b.disabled=true;try{await rpc('duelit_cacher',{p_oui:s.cache==='1'});D.cache=s.cache==='1'}catch(x){console.warn(x);et('Ça n’a pas marché. Réessaie.',1)}return peindre()}
  if('co' in s){d.remove();return navigateTo('profile')}
  if(s.ret&&!b.dataset.sur){b.dataset.sur=1;b.classList.add('sur');b.textContent=T('Retirer ?');setTimeout(()=>{if(b.isConnected){delete b.dataset.sur;b.classList.remove('sur');b.textContent='🗑️'}},3000);return}
  const id=s.oui||s.non||s.ret||s.inv;if(!id)return;b.disabled=true;
  try{if(s.inv){await rpc('duelit_ami_inviter',{p_id:id,p_jeu:salon.jeu,p_nom:salon.nom||NOMS[salon.jeu]||'',p_code:String(salon.code)});invites.add(id);setTimeout(()=>{invites.delete(id);peindre()},60000)}
   else await rpc('duelit_ami_repondre',{p_id:id,p_oui:!!s.oui});sonner(id);await charger();peindre()}catch(x){console.warn(x);et('Ça n’a pas marché. Réessaie.',1);b.disabled=false}});
 peindre();charger();
}
window.dlAmis={ouvrir:()=>ouvrir(),charger,get D(){return D},rejoindre,
 /* appelé par les salons de tous les jeux */
 inviter(jeu,code,nom){invites.clear();ouvrir({jeu,code,nom})},
 fermer(){$('#dlAmis')?.remove()}};

/* ---------- les entrées : profil, bouton « Amis », salon des enchères ---------- */
const act=$('#profile .pf-act [data-a=ranking]');
if(act){act.removeAttribute('data-a');act.innerHTML='👥 <span>Amis</span> <b class="dl-amisn" translate="no" hidden></b>';act.addEventListener('click',e=>{e.stopPropagation();ouvrir()})}
const fab=$('#duelitPartyFab');if(fab){const b=document.createElement('b');b.className='dl-amisn';b.setAttribute('translate','no');b.hidden=true;fab.append(b)}
const mod=$('#duelitPartyModal');if(mod){const b=document.createElement('button');b.type='button';b.className='dl-amisb';b.innerHTML='👥 <span>Voir mes amis</span> <b class="dl-amisn" translate="no" hidden></b>';b.onclick=()=>{closeDuelitParty();ouvrir()};const t=mod.querySelector('h2,h3');t?t.after(b):mod.prepend(b)}
const cop=$('#onlineLobby .two');if(cop){const b=document.createElement('button');b.type='button';b.className='b ami';b.innerHTML='＋ <span>Inviter un ami</span>';b.onclick=()=>{if(onlineRoom)dlAmis.inviter('auction',onlineRoom.code,typeof tUniverse==='function'?tUniverse(selectedTheme):selectedTheme)};cop.after(b)}
const auth0=window.onlineRefreshAuth;if(auth0)window.onlineRefreshAuth=function(){const p=auth0.apply(this,arguments);Promise.resolve(p).then(()=>{if(connecte()&&!charge)charger()},()=>{});return p};
setTimeout(charger,2500);
})();
