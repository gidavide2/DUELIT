/* DUELIT : un seul nom et un seul personnage pour tous les jeux.
   Le nom vient du compte (il se change tous les 14 jours) ; sans compte, il est gardé sur l'appareil. */
(()=>{
'use strict';
const $=s=>document.querySelector(s),D='images/personnages/',nn=n=>String(n).padStart(2,'0'),MAX=14;
/* les 8 premiers sont les personnages présents partout ; leur ordre ne doit jamais changer (les numéros voyagent en ligne) */
const FACES='abel ada agathe aicha ali alice amara anouk arthur ava axel basile ben bianca boris bruno capucine carla cedric chloe clara cyril dario david diane diego elena elise emile emma enzo eva farid fatou felix flora gaspard gina greta guy hana hector henri hugo igor ines ingrid iris ismael jade jeanne joris julie karim kenji kevin kiara kofi lea leila leo lina lola lou louis luca lucas lucie malik manon marco mateo max maya mei mia nadia nils nina nino noah nora olga omar ophelie oscar pablo paul paula pierre priya quentin rita robin romane rosa salma sam sarah simon sofia tao theo tina tom ulysse uma victor vincent violette walid wendy xavier yanis yara youri yuki zack zaza zoe'.split(' ');
const PREMIERS=[1,2,6,7,9,21,12,14],AUTRES=Array.from({length:24},(_,i)=>i+1).filter(n=>!PREMIERS.includes(n));
const ext=[...AUTRES.map(n=>D+'portrait-'+nn(n)+'.webp'),...FACES.map(n=>'images/qui-est-ce/'+n+'.webp')];
window.dlPersos=ext;
const TOUS=[...PREMIERS.map(n=>D+'portrait-'+nn(n)+'.webp'),...ext];
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const vieux=lire('duelit-net-profile',{})||{};
const moi=Object.assign({name:String(vieux.name||''),av:vieux.av<8?vieux.av|0:0},lire('duelit-moi',{}));
if(!(moi.av>=0&&moi.av<TOUS.length))moi.av=0;
const garder=()=>ecrire('duelit-moi',{name:moi.name,av:moi.av,...(moi.att?{att:moi.att}:{})});
const compte=()=>{try{return !!(duelProfileAuthenticated&&onlineProfile&&onlineProfile.display_name)}catch(e){return false}};
const nom=()=>compte()?onlineProfile.display_name.trim().slice(0,MAX).trim():moi.name;

/* ---------- donner le nom et le personnage à chaque jeu ---------- */
const N4=['Moi','Joueur 2','Joueur 3','Joueur 4'],duo={names:['Moi','Joueur 2'],avs:[0,3]},quatre={names:N4,avs:[0,3,1,6]},huit={names:['Moi',...Array.from({length:7},(_,i)=>'Joueur '+(i+2))],avs:[0,3,1,6,2,4,5,7]};
const simple=(cle,base)=>(n,av)=>{const p=lire(cle,{})||{};for(const k in base){if(!Array.isArray(p[k]))p[k]=base[k].slice();}if(n&&p.names)p.names[0]=n;if(base.avs)p.avs[0]=av;ecrire(cle,p)};
const bande=cle=>(n,av)=>{const p=lire(cle,{})||{};if(!Array.isArray(p.players)||p.players.length<3)p.players=[1,2,3,4].map((x,i)=>({name:'Joueur '+x,av:i}));if(n)p.players[0].name=n;p.players[0].av=av;ecrire(cle,p)};
const JEUX={
 'bataille-navale':simple('duelit-sea',duo),billard:simple('duelit-pool',duo),go:simple('duelit-go',duo),'mini-foot':simple('duelit-foot',duo),'gribouille':simple('duelit-gribouille',duo),'bombamots':simple('duelit-bombe',duo),'alphabac':simple('duelit-bac',duo),'mini-golf':simple('duelit-golf',duo),'air-hockey':simple('duelit-hockey',duo),'flechettes':simple('duelit-flechettes',duo),'memo-flip':simple('duelit-memo',duo),'reversi':simple('duelit-reversi',duo),'yams':simple('duelit-yams',duo),'dominos':simple('duelit-domino',duo),'duel-kart':simple('duelit-kart',{names:['Moi'],avs:[0]}),'duel-moto':simple('duelit-moto',duo),'duel-quiz':simple('duelit-quiz',duo),'duel-intrus':simple('duelit-intrus',duo),'duel-logo':simple('duelit-logo',duo),'duel-dunk':simple('duelit-dunk',duo),'duel-shoot':simple('duelit-shoot',duo),moulin:simple('duelit-moulin',duo),'qui-est-ce':simple('duelit-who',duo),
 'qui-suis-je':simple('duelit-head',{names:duo.names}),bowling:simple('duelit-bowl',quatre),ludo:simple('duelit-ludo',quatre),magnat:simple('duelit-mag',quatre),
 'qui-entre-nous':simple('duelit-qui',huit),'tu-preferes':simple('duelit-pref',huit),imposteur:bande('duelit-imposteur'),undercover:bande('duelit-undercover'),
 duno(n,av){const p=lire('duno-prefs',{})||{};if(!Array.isArray(p.names))p.names=['Toi','Joueur 2','Joueur 3','Joueur 4'];if(n)p.names[0]=n;p.avatar=av;ecrire('duno-prefs',p)},
 skipolit(n,av){const p=lire('skipolit-v2-prefs',{})||{};if(!Array.isArray(p.names))p.names=['Joueur 1','Joueur 2','Joueur 3','Joueur 4'];if(n)p.names[0]=n;p.av=av;ecrire('skipolit-v2-prefs',p)},
 'loup-garou'(n,av){const p=lire('duelit-loup',{})||{};if(!Array.isArray(p.names))p.names=['','','','','',''];if(!Array.isArray(p.avs))p.avs=[0,1,2,3,4,5];if(n)p.me=p.names[0]=n;p.av=p.avs[0]=av;ecrire('duelit-loup',p)}
};
/* les cases où s'écrit mon nom */
const MES_CASES='.dnet input[name=nick],input[data-name="0"],input[data-name="me"]';
function preparer(jeu,cadre){
 const n=nom();if(JEUX[jeu])JEUX[jeu](n,moi.av);ecrire('duelit-net-profile',{name:n,av:moi.av});
 if(!cadre||cadre.dlSuivi)return;cadre.dlSuivi=true;
 cadre.addEventListener('load',()=>{
  let d;try{d=cadre.contentDocument}catch(e){}if(!d||!d.body)return;
  const verrou=()=>{if(compte())d.querySelectorAll(MES_CASES).forEach(i=>{if(!i.readOnly){i.readOnly=true;i.value=nom();i.style.opacity='.85'}})};
  verrou();new MutationObserver(verrou).observe(d.body,{childList:true,subtree:true});
  d.addEventListener('click',e=>{if(e.target.matches&&e.target.matches(MES_CASES)&&e.target.readOnly)info(T('Ton nom est le même dans tous les jeux. Tu peux le changer dans ton profil.'))},true);
  /* sans compte : le nom écrit une fois sert ensuite partout */
  d.addEventListener('change',e=>{if(e.target.matches&&e.target.matches(MES_CASES)&&!compte()){const v=e.target.value.trim();if(v&&v!=='Moi'){moi.name=v.slice(0,MAX);garder();cases()}}},true);
 });
}
/* morpion, Duel 4, plateaux et enchères */
const CASES=['tttPlayer1Name','c4Player1Name','dbP1'];
let pose='';
function cases(){
 const n=nom();if(!n||salon())return;
 for(const id of CASES){const i=document.getElementById(id);if(i&&(compte()||!i.value||i.value==='Joueur 1'||i.value===pose)){i.value=n;i.readOnly=compte()}}
 try{const v=playerNameValues[0];if(compte()||!v||/^(Joueur|Player|Spieler|Jugador|Spiller) 1$/.test(v)||v===pose){playerNameValues[0]=n;const i=document.getElementById('playerName0');if(i){i.value=n;i.readOnly=compte()}}}catch(e){}
 pose=n;
}
const joueurs0=window.renderPlayers;
if(joueurs0)window.renderPlayers=function(){const r=joueurs0.apply(this,arguments);cases();return r};

/* ---------- petits messages et fenêtres ---------- */
const T=s=>{try{return window.dlI18n?dlI18n.t(s):s}catch(e){return s}};
function info(t){$('#dlInfo')?.remove();const d=document.createElement('div');d.id='dlInfo';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3800)}
function fenetre(html,cls){
 $('#dlFen')?.remove();const d=document.createElement('div');d.id='dlFen';d.className=cls||'';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML='<div class="in">'+html+'</div>';document.body.append(d);
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.remove()});
 const k=e=>{if(!d.isConnected)return removeEventListener('keydown',k,true);if(e.key==='Escape'){e.stopPropagation();d.remove()}};addEventListener('keydown',k,true);
 return d;
}
/* gratuit, acheté avec des Volts, ou déjà porté */
const libre=k=>!window.dlVolts||dlVolts.a('av:'+k)||k===moi.av;
/* le choix du personnage ; à moi = 0 : il est gardé pour tous les jeux */
window.dlChoix=(actuel,fait,qui)=>{
 const d=fenetre(`<div class="top"><h3>Choisis ton personnage</h3><button type="button" class="x" data-x aria-label="Fermer">✕</button></div>${qui?'':'<p>Il sera le même dans tous les jeux.</p>'}<div class="grille">${TOUS.map((u,i)=>libre(i)||i===actuel?`<button type="button" data-k="${i}" aria-label="Personnage ${i+1}" aria-pressed="${i===actuel}"><img src="${u}" alt="" loading="lazy" decoding="async"></button>`:'').join('')}</div>${window.dlVolts?'<button type="button" class="ok" data-bout>🛍️ <span>Voir les personnages du jour</span></button>':''}`,'choix');
 d.querySelector('[data-bout]')?.addEventListener('click',()=>{d.remove();dlVolts.ouvrir('jour')});
 if(qui)d.querySelector('h3').textContent='Choisis un personnage';
 d.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'center'});
 d.addEventListener('click',async e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=+b.dataset.k;
  if(!libre(k)&&!await dlVolts.acheter('av:'+k,`<img src="${TOUS[k]}" alt="">`,'Débloquer ce personnage'))return;d.remove();if(!qui)choisir(k);fait&&fait(k)});
};
async function choisir(k){
 moi.av=k;garder();peindre();
 const p=lire('duelit-net-profile',{})||{};p.av=k;ecrire('duelit-net-profile',p);
 try{const {data:{session}}=await duelSupabase.auth.getSession();if(session){moi.att=session.user.id;garder();await envoyerAv()}}catch(e){console.warn('DUELIT personnage:',e)}
}
/* le personnage choisi part sur le compte ; si la connexion coupe, il repart plus tard : tout le monde doit voir le même */
let envoi=null;
async function envoyerAv(){
 if(envoi)return envoi;
 envoi=(async()=>{for(let n=0;n<3&&moi.att;n++){const k=moi.av,{error}=await duelSupabase.auth.updateUser({data:{av:k}});if(error)throw error;if(moi.av===k){delete moi.att;garder()}}})();
 try{await envoi}finally{envoi=null}
}

/* ---------- la page Profil ---------- */
const DELAI=14*864e5;let quand=0;
function peindre(){
 const a=$('#profile .profile-avatar');if(a&&a.dataset.k!==String(moi.av)){a.dataset.k=moi.av;a.innerHTML=`<img src="${TOUS[moi.av]}" alt="">`}
}
const jourDe=t=>new Date(t).toLocaleDateString(document.documentElement.lang||'fr',{day:'numeric',month:'long'});
const act=$('#profile .pf-act');
if(act){
 const b=document.createElement('div');b.className='pf-act pf-moi';
 b.innerHTML='<button type="button" data-m="av">🙂 <span>Changer de personnage</span></button><button type="button" data-m="nom">✏️ <span>Changer de nom</span></button>';
 act.before(b);b.addEventListener('click',e=>{const m=e.target.closest('[data-m]');if(!m)return;m.dataset.m==='av'?dlChoix(moi.av):changerNom()});
 const a=$('#profile .profile-avatar');a.style.cursor='pointer';a.addEventListener('click',()=>dlChoix(moi.av));
}
async function changerNom(){
 if(!compte())return;
 await dernier();
 const libre=quand+DELAI;
 if(quand&&Date.now()<libre&&!(window.dlVolts&&dlVolts.test))return void fenetre(`<div class="top"><h3>Changer de nom</h3><button type="button" class="x" data-x aria-label="Fermer">✕</button></div><p>Tu peux changer de nom toutes les 2 semaines.</p><p class="gros"><span>Prochain changement :</span> <b translate="no">${esc(jourDe(libre))}</b></p><button type="button" class="ok" data-x>OK</button>`);
 const d=fenetre(`<div class="top"><h3>Changer de nom</h3><button type="button" class="x" data-x aria-label="Fermer">✕</button></div><p>Ce nom sera visible dans tous les jeux.</p><input maxlength="${MAX}" autocomplete="off" aria-label="Ton nom" value="${esc(nom())}"><p>Après, tu ne pourras plus le changer pendant 2 semaines.</p><p class="err" role="alert"></p><button type="button" class="ok" data-ok>Enregistrer</button>`);
 const i=d.querySelector('input'),err=d.querySelector('.err'),ok=d.querySelector('[data-ok]');i.focus();
 const go=async()=>{
  const v=i.value.replace(/\s+/g,' ').trim();if(v===onlineProfile.display_name)return d.remove();
  if(v.length<2){err.textContent='Ton nom doit contenir au moins 2 caractères.';return}
  ok.disabled=true;err.textContent='';
  try{
   const {data,error}=await duelSupabase.rpc('duelit_save_profile',{p_display_name:v,p_username:onlineProfile.username,p_avatar_url:onlineProfile.avatar_url||null});if(error)throw error;
   onlineProfile=Object.assign({},onlineProfile,data&&data.display_name?data:{display_name:v});quand=0;d.remove();suivre();try{updateSettingsAccount();renderProfile()}catch(e){}
   info(T('Ton nom a été changé.'));
  }catch(e){ok.disabled=false;err.textContent=/NAME_TOO_SOON/.test(e.message||'')?'Tu peux changer de nom toutes les 2 semaines.':onlineError(e);console.warn('DUELIT nom:',e)}
 };
 ok.onclick=go;i.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
}
async function dernier(){
 try{const {data:{session}}=await duelSupabase.auth.getSession(),{data,error}=await duelSupabase.from('duelit_profiles').select('name_changed_at').eq('user_id',session.user.id).maybeSingle();if(!error)quand=data&&data.name_changed_at?+new Date(data.name_changed_at):0}catch(e){}
}
/* paramètres et profil : l'adresse e-mail du compte et la façon de se connecter */
const PAR={google:'Connecté avec Google',apple:'Connecté avec Apple',email:'Connecté par e-mail'};
async function adresse(){
 let u=null;try{if(compte())u=(await duelSupabase.auth.getSession()).data.session?.user||null}catch(e){}
 for(const [ou,avant] of [['#settingsAccountStatus','after'],['#profile .profile-name','apres']]){
  const c=$(ou);if(!c)continue;let d=c.parentNode.querySelector(':scope>.dl-mail');
  if(!u||!u.email){d&&d.remove();continue}
  if(!d){d=document.createElement('div');d.className='dl-mail';const id=avant==='apres'&&c.nextElementSibling&&/^@/.test(c.nextElementSibling.textContent.trim())?c.nextElementSibling:c;id.after(d)}
  const m=(u.app_metadata&&u.app_metadata.provider)||'email',cle=u.email+m;if(d.dataset.k===cle)continue;d.dataset.k=cle;
  d.innerHTML='<b translate="no"></b><small></small>';d.firstChild.textContent=/@privaterelay\.appleid\.com$/.test(u.email)?'Apple':u.email;d.lastChild.textContent=PAR[m]||PAR.email;
 }
}
/* à la connexion : le nom et le personnage du compte arrivent sur l'appareil */
let vu='';
async function suivre(){
 const n=$('#onlineDisplayName');if(n)n.maxLength=MAX;
 adresse();
 if(!compte()){vu='';CASES.concat('playerName0').forEach(id=>{const i=document.getElementById(id);if(i)i.readOnly=false});return peindre()}
 moi.name=nom();garder();cases();peindre();
 try{
  const {data:{session}}=await duelSupabase.auth.getSession();if(!session)return;
  if(moi.att===session.user.id){vu=session.user.id;return await envoyerAv()}
  if(moi.att){delete moi.att;garder()}
  if(vu===session.user.id)return;vu=session.user.id;
  const {data}=await duelSupabase.auth.getUser(),av=data&&data.user&&data.user.user_metadata&&data.user.user_metadata.av;if(moi.att)return;
  if(Number.isInteger(av)&&av>=0&&av<TOUS.length){moi.av=av;garder();peindre()}
 }catch(e){}
}
/* de retour dans DUELIT : le personnage a peut-être changé sur un autre appareil */
let revu=Date.now();document.addEventListener('visibilitychange',()=>{if(document.hidden||!compte()||Date.now()-revu<20000)return;revu=Date.now();vu='';suivre()});addEventListener('online',()=>{if(moi.att)suivre()});
/* ---------- nouveau compte : le nom, puis le pseudo, puis le personnage, avant de jouer ---------- */
const slug=t=>String(t).normalize('NFD').replace(/[^\w ]/g,'').toLowerCase().replace(/[ _]+/g,'_').replace(/^_|_$/g,'').slice(0,20);
let bienvenue=null;
async function accueillir(){
 let faut=false;try{faut=!!duelProfileAuthenticated&&!authRecovery&&!(onlineProfile&&onlineProfile.username)}catch(e){}
 if(!faut){if(bienvenue&&!bienvenue.pret){bienvenue.d.remove();bienvenue=null}return}
 if(bienvenue)return;
 const b=bienvenue={pret:false};let u=null;
 try{const {data:{session}}=await duelSupabase.auth.getSession();u=session&&session.user}catch(e){}
 if(!u||bienvenue!==b||(onlineProfile&&onlineProfile.username)){if(bienvenue===b)bienvenue=null;return}
 const m=u.user_metadata||{};
 let etape=0,name=String((onlineProfile&&onlineProfile.display_name)||m.display_name||m.given_name||String(m.full_name||m.name||'').split(' ')[0]||moi.name||'').trim().slice(0,MAX),user='',av=moi.av,essai=0,minuteur;
 $('#dlFen')?.remove();
 const d=b.d=document.createElement('div');d.id='dlBienvenue';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');document.body.append(d);
 const pris=async v=>{const {data,error}=await duelSupabase.rpc('duelit_check_username',{p_username:v});if(error)throw error;return !data};
 const dessine=(err='')=>{
  clearTimeout(minuteur);essai++;
  const tete=`<div class="pas" aria-hidden="true">${[0,1,2].map(i=>`<i${i<=etape?' class="on"':''}></i>`).join('')}</div>`,
   pied=(t,off)=>`<p class="err" role="alert"></p><button class="ok"${off?' disabled':''}>${t}</button>${etape?'<button type="button" class="lien" data-r>Retour</button>':'<button type="button" class="lien" data-q>Se déconnecter</button>'}`;
  d.innerHTML='<form class="in" novalidate>'+tete+[
   ()=>`<h2>Bienvenue sur DUELIT !</h2><label for="bvNom">Comment tu t’appelles ?</label><input id="bvNom" maxlength="${MAX}" autocomplete="nickname" enterkeyhint="next" placeholder="Ton nom"><p>Ce nom sera visible dans tous les jeux.</p>${pied('Suivant')}`,
   ()=>`<h2>Choisis ton pseudo</h2><label for="bvPseudo">Il est unique : tes amis te retrouvent avec.</label><div class="at"><b translate="no">@</b><input id="bvPseudo" maxlength="20" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off" enterkeyhint="next" placeholder="pseudo"></div><p class="etat" role="status">3 à 20 caractères : lettres, chiffres ou _</p><div class="idees" translate="no"></div>${pied('Suivant',true)}`,
   ()=>`<h2>Choisis ton personnage</h2><p>Il sera le même dans tous les jeux.</p><div class="grille">${TOUS.map((x,i)=>libre(i)?`<button type="button" data-k="${i}" aria-label="Personnage ${i+1}" aria-pressed="${i===av}"><img src="${x}" alt="" decoding="async"></button>`:'').join('')}</div>${pied('C’est parti !')}`
  ][etape]()+'</form>';
  d.querySelector('.err').textContent=err;
  const i=d.querySelector('input');
  if(etape===0){i.value=name;i.oninput=()=>{name=i.value;d.querySelector('.err').textContent=''}}
  if(etape===1){i.value=user;i.oninput=()=>{const v=i.value.toLowerCase().replace(/^@/,'').replace(/\s/g,'_');if(v!==i.value)i.value=v;user=v;verifie()};verifie();idees()}
  if(i)i.focus({preventScroll:true});
 };
 const verifie=()=>{
  clearTimeout(minuteur);const n=++essai,e=d.querySelector('.etat'),ok=d.querySelector('.ok'),dire=(t,c='')=>{e.textContent=t;e.className='etat '+c};
  ok.disabled=true;d.querySelector('.err').textContent='';
  if(!/^[a-z0-9_]{3,20}$/.test(user))return dire('3 à 20 caractères : lettres, chiffres ou _');
  dire('Vérification de la disponibilité…');
  minuteur=setTimeout(async()=>{let p,rate;try{p=await pris(user)}catch(x){rate=true}
   if(n!==essai||etape!==1)return;
   if(rate){dire('Impossible de vérifier pour le moment. Réessaie.','non');minuteur=setTimeout(verifie,3000);return}
   dire(p?'Ce pseudo est déjà utilisé.':'✓ Ce pseudo est disponible.',p?'non':'oui');ok.disabled=p},350);
 };
 const idees=async()=>{
  const base=(slug(name).length>1?slug(name):'joueur').slice(0,15),h=()=>10+Math.floor(Math.random()*989),l=[...new Set([base,base+h(),base+'_'+h(),base+h()])].filter(x=>x.length>2);
  const r=await Promise.all(l.map(x=>pris(x).then(p=>p?'':x,()=>'')));const z=d.querySelector('.idees');if(!z)return;
  z.innerHTML=r.filter(Boolean).slice(0,3).map(x=>`<button type="button" data-p="${x}">@${x}</button>`).join('');
 };
 const finir=async()=>{
  const ok=d.querySelector('.ok');ok.disabled=true;d.querySelector('.err').textContent='';
  try{
   const {data,error}=await duelSupabase.rpc('duelit_save_profile',{p_display_name:name,p_username:user,p_avatar_url:null});if(error)throw error;
   b.pret=true;onlineProfile=data&&data.username?data:{display_name:name,username:user,avatar_url:null};
   await choisir(av);try{await window.onlineRefreshAuth()}catch(e){}
   d.remove();bienvenue=null;try{updateSettingsAccount();renderProfile()}catch(e){}suivre();/* nouveau compte : la visite guidée commence */if(window.dlTuto)setTimeout(dlTuto,350);else info(T('Ton profil est prêt. Amuse-toi bien !'));
  }catch(e){
   console.warn('DUELIT bienvenue:',e);b.pret=false;
   let p=false;try{p=await pris(user)}catch(x){}
   if(p){etape=1;return dessine('Ce pseudo est déjà utilisé.')}
   ok.disabled=false;d.querySelector('.err').textContent='Ton profil n’a pas pu être enregistré. Vérifie ta connexion internet et réessaie.';
  }
 };
 d.addEventListener('submit',e=>{e.preventDefault();
  if(d.querySelector('.ok').disabled)return;
  if(etape===0){name=name.replace(/\s+/g,' ').trim();if(name.length<2){d.querySelector('.err').textContent='Ton nom doit contenir au moins 2 caractères.';d.querySelector('input').focus();return}etape=1;dessine()}
  else if(etape===1){etape=2;dessine()}
  else finir()});
 d.addEventListener('click',async e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.dataset.p){user=t.dataset.p;d.querySelector('input').value=user;verifie()}
  else if(t.dataset.k){av=+t.dataset.k;d.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x===t))}
  else if('r' in t.dataset){etape--;dessine()}
  else if('q' in t.dataset){t.disabled=true;await onlineSignOut(true);if(bienvenue===b&&!duelProfileAuthenticated){d.remove();bienvenue=null}t.disabled=false}
 });
 d.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation();
  if(e.key==='Tab'){const l=[...d.querySelectorAll('input,button:not(:disabled)')],a=document.activeElement;if(e.shiftKey&&a===l[0]){e.preventDefault();l[l.length-1].focus()}else if(!e.shiftKey&&a===l[l.length-1]){e.preventDefault();l[0].focus()}}});
 dessine();
}
const auth0=window.onlineRefreshAuth;
if(auth0)window.onlineRefreshAuth=function(){const p=auth0.apply(this,arguments);Promise.resolve(p).then(()=>{suivre();accueillir()},()=>{});return p};
const ecran0=window.showScreen;
if(ecran0)window.showScreen=function(){const r=ecran0.apply(this,arguments);cases();return r};

/* ---------- morpion, Duel 4 et plateaux en ligne : le vrai nom de l'adversaire ---------- */
function salon(){
 try{if(tttOnlineRoom&&!tttOnlineRoom.dn)return{k:'ttt',code:tttOnlineRoom.code,s:tttOnlineSymbol==='O'?1:2}}catch(e){}
 try{if(c4OnlineRoom&&!c4OnlineRoom.dn)return{k:'c4',code:c4OnlineRoom.code,s:+c4OnlineSymbol}}catch(e){}
 try{const c=window.dlBoard&&dlBoard.online();if(c)return{k:'board',code:c,s:dlBoard.side()}}catch(e){}
 return null;
}
let lien=null;
function fermer(){if(!lien)return;const l=lien;lien=null;try{duelSupabase.removeChannel(l.ch)}catch(e){}
 for(const id of ['dbP1','dbP2']){const i=document.getElementById(id);if(i&&l.k==='board')i.value=id==='dbP1'?'Joueur 1':'Joueur 2'}cases()}
setInterval(()=>{
 const s=salon();if(!s||!s.code||!s.s)return fermer();
 const cle=s.k+':'+s.code;
 if(!lien||lien.cle!==cle){fermer();
  try{const l=lien={cle,k:s.k,noms:{},t:0};l.ch=duelSupabase.channel('duelit-noms:'+cle,{config:{broadcast:{self:false}}});
   l.ch.on('broadcast',{event:'n'},e=>{const p=e.payload;if(p&&(p.s===1||p.s===2)&&p.s!==s.s){if(!l.noms[p.s])l.t=0;l.noms[p.s]=String(p.n).slice(0,MAX)}});l.ch.subscribe(x=>{l.ok=x==='SUBSCRIBED'})}catch(e){lien=null;return}}
 lien.noms[s.s]=nom()||'Joueur';
 if(lien.ok&&Date.now()-lien.t>4000){lien.t=Date.now();try{lien.ch.send({type:'broadcast',event:'n',payload:{s:s.s,n:lien.noms[s.s]}})}catch(e){}}
 const mettre=(id,n,suite='')=>{const e=document.getElementById(id);if(!e||!n)return;if('value'in e){if(e.value!==n)e.value=n}else if(e.textContent!==n+suite&&!/attente/i.test(e.textContent)){e.setAttribute('translate','no');e.textContent=n+suite}};
 const [a,b]=[lien.noms[1],lien.noms[2]];
 if(s.k==='ttt'){mettre('tttOName',a,' · ◯');mettre('tttXName',b,' · ×')}
 else if(s.k==='c4'){mettre('c4P1',a);mettre('c4P2',b)}
 else{mettre('dbP1',a);mettre('dbP2',b)}
},400);

/* ---------- rejoindre n'importe quel jeu avec son code (bouton « Amis ») ---------- */
const OUVRE={sea:['openSea','seaFrame'],pool:['openPool','poolFrame'],bowl:['openBowl','bowlFrame'],duno:['openUnoSetup','dunoFrame'],go:['openGo','goFrame'],imposteur:['openImposteur','imposteurFrame'],undercover:['openUndercover','undercoverFrame'],loup:['openLoup','loupFrame'],ludo:['openLudo','ludoFrame'],mag:['openMag','magFrame'],foot:['openFoot','footFrame'],gribouille:['openGribouille','gribouilleFrame'],bombe:['openBombe','bombeFrame'],bac:['openBac','bacFrame'],golf:['openGolf','golfFrame'],hockey:['openHockey','hockeyFrame'],flechettes:['openFlechettes','flechettesFrame'],memo:['openMemo','memoFrame'],reversi:['openReversi','reversiFrame'],yams:['openYams','yamsFrame'],domino:['openDomino','dominoFrame'],kart:['openKart','kartFrame'],moto:['openMoto','motoFrame'],quiz:['openQuiz','quizFrame'],intrus:['openIntrus','intrusFrame'],logo:['openLogo','logoFrame'],dunk:['openDunk','dunkFrame'],shoot:['openShoot','shootFrame'],moulin:['openMoulin','moulinFrame'],qui:['openQui','quiFrame'],pref:['openPref','prefFrame'],who:['openWho','whoFrame'],skipolit:['openSkipBo','skipolitFrame']};
/* on appelle le salon : le téléphone de l'hôte répond avec le nom du jeu */
window.dlTrouverSalon=async code=>{
 const sb=await initializeDuelSupabase()||duelSupabase;let ch,rep,fin;
 const attente=new Promise(ok=>{fin=ok});
 ch=sb.channel('duelit-salon:'+code,{config:{broadcast:{self:false}}});
 ch.on('broadcast',{event:'m'},e=>{const p=e.payload;if(p&&p.k==='ici'&&(OUVRE[p.game]||window.dlSalonJeux&&dlSalonJeux[p.game]))fin(p.game)});
 const crier=()=>{try{ch.send({type:'broadcast',event:'m',payload:{k:'ou'}})}catch(e){}};
 ch.subscribe(s=>{if(s==='SUBSCRIBED'&&!rep){crier();rep=setInterval(crier,800)}});
 const t=setTimeout(()=>fin(''),6500);
 try{return await attente}finally{clearTimeout(t);clearInterval(rep);try{sb.removeChannel(ch)}catch(e){}}
};
window.dlEntrerSalon=async(jeu,code)=>{
 if(!OUVRE[jeu]){closeDuelitParty();return dlSalonOuvrir(jeu,code)}
 const [ouvrir,id]=OUVRE[jeu];closeDuelitParty();window.dlCode=code;window[ouvrir]();
 const f=document.getElementById(id),fin=Date.now()+60000;
 while(Date.now()<fin){
  await new Promise(r=>setTimeout(r,120));
  if(!f.closest('.screen').classList.contains('active')||window.dlCode!==code)return;
  try{const w=f.contentWindow;if(f.hasAttribute('srcdoc')&&w.dlSalon&&w.document.readyState==='complete'){w.dlSalon();return}}catch(e){}
 }
 window.dlCode='';
};
window.dlMoi={preparer,peindre,nom,choisir,tous:TOUS,get av(){return moi.av}};
peindre();cases();if(typeof duelProfileAuthenticated!=='undefined'&&duelProfileAuthenticated)suivre();
})();
