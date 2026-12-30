/* DUELIT : les Volts ⚡ et la boutique.
   Le solde, les prix et les gains sont décidés par Supabase (application/supabase-volts.sql) ; ici, on affiche seulement. */
(()=>{
'use strict';
const $=s=>document.querySelector(s),T=s=>{try{return window.dlI18n?dlI18n.t(s):s}catch(e){return s}};
const GRATUITS=17,MAXJOUR=300;
const PRIX=item=>{const m=/^av:(\d+)$/.exec(item);if(m){const n=+m[1];return n<GRATUITS?0:n<24?300:100}return ({'app:rose':300,'app:neon':400,'app:lave':400,'app:galaxie':500,'app:pixel':500,'app:or':800,'img:pastel':200,'img:aquarelle':300,'img:dessin':400,'img:nuit':400,'img:pixel':500,'pool:longue':400,'cadre:bois':150,'cadre:glace':250,'cadre:feu':250,'cadre:neon':400,'cadre:or':600,'cadre:volt':1000,'fond:neige':100,'fond:foret':150,'fond:basket':150,'fond:neon':200,'fond:espace':250,'fond:lave':300,'fond:or':600,'fond:volt':1000,'kart:moteur1':150,'kart:moteur2':300,'kart:moteur3':500,'kart:moteur4':700,'kart:moteur5':900,'kart:moteur6':1200,'kart:moteur7':1500,'kart:turbo1':100,'kart:turbo2':200,'kart:turbo3':400,'kart:turbo4':500,'kart:turbo5':650,'kart:turbo6':800,'kart:turbo7':1000,'kart:volant1':100,'kart:volant2':200,'kart:volant3':400,'kart:volant4':500,'kart:volant5':650,'kart:volant6':800,'kart:volant7':1000,'kart:flamme':200,'kart:glace':200,'kart:neon':300,'kart:or':600,'ballon:bleu':100,'ballon:rose':100,'ballon:or':400,'tapis:violet':100,'tapis:nuit':100,'queue:feu':150,'queue:glace':150,'queue:or':400,'boule:saphir':100,'boule:bonbon':100,'boule:onyx':100,'bowl:longue':400,'boule:lave':150,'boule:galaxie':150,'boule:or':400,'dos:feu':100,'dos:glace':100,'dos:or':400,'dos:bois':250,'dos:cuir':300,'dos:velours':350,'dos:marbre':450,'dos:nuit':600,'fond:coucher':1500,'moto:rouge':200,'moto:verte':200,'moto:noire':300,'moto:feu':400,'moto:or':800,'moto:moteur1':150,'moto:moteur2':300,'moto:moteur3':500,'moto:moteur4':700,'moto:moteur5':900,'moto:moteur6':1200,'moto:moteur7':1500,'moto:freins1':100,'moto:freins2':200,'moto:freins3':400,'moto:freins4':500,'moto:freins5':650,'moto:freins6':800,'moto:freins7':1000,'moto:guidon1':100,'moto:guidon2':200,'moto:guidon3':400,'moto:guidon4':500,'moto:guidon5':650,'moto:guidon6':800,'moto:guidon7':1000,'pays:br':300,'pays:ar':300,'pays:es':250,'pays:eng':250,'pays:it':200,'pays:nl':200,'pays:ma':150,'pays:hr':150,'pays:sn':150,'pays:dk':100})[item]||0};
const VJ='<img class="vj" src="images/application/volt.webp" alt="⚡">';
const CADRES=[['bois','Bois'],['glace','Givre'],['feu','Feu'],['neon','Néon'],['or','Or'],['volt','Éclair']];
const FONDS=[['violet','Violet'],['ocean','Océan'],['ile','Île au soleil'],['coucher','Coucher de soleil'],['neige','Vallée de neige'],['foret','Forêt magique'],['basket','Salle de basket'],['neon','Ville néon'],['espace','Espace'],['lave','Volcans'],['or','Trésor'],['volt','Orage']];
/* le rayon des jeux : améliorations par niveau, et apparences (une seule portée par famille) */
const RAYONS=[
 {k:'kart',n:'Turbo Kart',v:'duel-kart',note:'Les améliorations marchent contre les robots et avec tes amis. Contre des joueurs au hasard, tous les karts sont pareils.',
  plus:[['moteur','🏎️','Moteur','Ton kart roule plus vite.'],['turbo','🚀','Turbo','Tes turbos durent plus longtemps.'],['volant','🕹️','Volant','Ton kart tourne mieux.']],
  looks:[['kart','Ton kart',[['','Classique'],['flamme','Flamme'],['glace','Givre'],['neon','Néon'],['or','Or']]]]},
 {k:'moto',n:'Moto Zigzag',v:'duel-moto',note:'Les améliorations marchent contre les robots, avec tes amis et pour ton record. Contre des joueurs au hasard, toutes les motos sont pareilles.',
  plus:[['moteur','🏍️','Moteur','Ta moto roule plus vite.'],['freins','🛑','Freins','Ta moto freine plus fort.'],['guidon','🕹️','Guidon','Ta moto tourne mieux.']],
  looks:[['moto','Ta moto',[['','Classique'],['rouge','Rouge'],['verte','Verte'],['noire','Noire'],['feu','Feu'],['or','Or']]]]},
 {k:'basket',n:'Sky Dunk et Swish',v:'duel-dunk',looks:[['ballon','Ton ballon',[['','Classique'],['bleu','Bleu'],['rose','Rose'],['or','Or']]]]},
 {k:'pool',n:'Duel Pool',v:'billard',objets:1,looks:[['queue','Ta queue de billard',[['','Classique'],['feu','Feu'],['glace','Givre'],['or','Or']]]],aussi:[['tapis','Couleurs du tapis',[['violet','Violet'],['nuit','Nuit']]]]},
 {k:'bowl',n:'Bowling',v:'bowling',aussi:[['boule','Boules spéciales',[['saphir','Saphir'],['bonbon','Bonbon'],['onyx','Onyx'],['lave','Lave'],['galaxie','Galaxie'],['or','Or']]]]},
 {k:'cartes',n:'DUNO, SkiPolit et Mémo Flip',v:'duno',looks:[['dos','Le dos de tes cartes',[['','Classique'],['feu','Feu'],['glace','Givre'],['or','Or'],['bois','Bois gravé'],['cuir','Cuir cousu'],['velours','Velours rouge'],['marbre','Marbre et or'],['nuit','Cuir de nuit']]]]}];
/* chaque amélioration a 7 niveaux */
const NMAX=7;
const niveau=(q,j)=>{j=j||'kart';let n=0;while(n<NMAX&&a(j+':'+q+(n+1))&&PRIX(j+':'+q+(n+1)))n++;return n};
/* les équipes payantes de Mini Foot */
const PAYS=[['br','Brésil'],['ar','Argentine'],['es','Espagne'],['eng','Angleterre'],['it','Italie'],['nl','Pays-Bas'],['ma','Maroc'],['hr','Croatie'],['sn','Sénégal'],['dk','Danemark']];
const vuePays=k=>`<i class="ob ob-pays"><img src="images/drapeaux/${k}.webp" alt="" loading="lazy" decoding="async"></i>`;
const equipe=f=>{const k=(lire('duelit-equipe',{})||{})[f]||'';return k&&PRIX(f+':'+k)&&a(f+':'+k)?k:''};
async function porter(f,k){const e=lire('duelit-equipe',{})||{};if(k)e[f]=k;else delete e[f];ecrire('duelit-equipe',e);dessiner();try{if(connecte())await duelSupabase.auth.updateUser({data:{equipe:e}})}catch(x){}}
/* l'image de chaque objet */
const vue=(f,k)=>f==='dos'&&/^(bois|cuir|velours|marbre|nuit)$/.test(k)?`<i class="ob ob-dos nu"><u style="background:url('images/cartes/dos-${k}.webp') center/100% 100%"></u></i>`:f==='kart'||f==='moto'?`<img class="ob" src="images/${f}s/${k||'classique'}.webp" alt="" loading="lazy" decoding="async">`:f==='ballon'?`<i class="ob"><u class="ba" style="background-image:url('images/basket/balle${k?'-'+k:''}.webp')"></u></i>`:`<i class="ob ob-${f} ${f}-${k||'classique'}"><u></u></i>`;
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let W=Object.assign({u:'',volts:0,items:[],today:0},lire('duelit-volts',{}));
const moi=async()=>{try{if(!duelSupabase)return null;return (await duelSupabase.auth.getSession()).data.session?.user||null}catch(e){return null}};
const connecte=()=>{try{return !!duelProfileAuthenticated}catch(e){return false}};
const a=item=>PRIX(item)===0||connecte()&&(W.items.includes(item)||!!W.test&&!W.liste);
function poser(d,u){if(!d||typeof d.volts!=='number')return;const avant=JSON.stringify([W.volts,W.items,W.test]);W={liste:d.liste??(W.u===(u||W.u)&&!!W.liste),u:u||W.u,volts:d.volts,items:d.items||W.items,today:d.today??W.today,test:d.test??(!!W.test&&W.u===(u||W.u))};ecrire('duelit-volts',W);afficher();if(JSON.stringify([W.volts,W.items,W.test])!==avant)prevenir()}
/* le jeu ouvert est prévenu tout de suite : les cadenas disparaissent */
const prevenir=()=>document.querySelectorAll('iframe[srcdoc]').forEach(f=>{try{f.contentWindow.dispatchEvent(new f.contentWindow.Event('dl-volts'))}catch(e){}});
let pret=false;
async function charger(){
 const u=await moi();if(!u){W={u:'',volts:0,items:[],today:0};pret=false;ecrire('duelit-volts',W);return afficher()}
 if(W.u!==u.id)W={u:u.id,volts:0,items:[],today:0};
 try{const {data,error}=await duelSupabase.rpc('duelit_wallet');if(error)throw error;pret=true;poser(data,u.id)}catch(e){console.warn('DUELIT Volts:',e);afficher()}
}

/* ---------- gains : le début et la fin d'une partie en ligne ---------- */
const debuts=new Map();let rappel=false;
function debut(match,jeu){
 if(debuts.has(match)||!connecte())return;
 debuts.set(match,Promise.resolve(duelSupabase.rpc('duelit_volts_start',{p_match:match,p_game:jeu})).then(r=>{if(r.error)console.warn('DUELIT Volts:',r.error)},()=>{}));
 if(debuts.size>30)debuts.delete(debuts.keys().next().value);
}
async function fin(match,gagne){
 if(!connecte()){if(!rappel){rappel=true;toast('⚡',T('Connecte-toi pour gagner des Volts en ligne.'))}return}
 const d=debuts.get(match);if(!d)return;await d;
 try{
  const {data,error}=await duelSupabase.rpc('duelit_volts_end',{p_match:match,p_won:!!gagne});if(error)throw error;
  poser(data);
  if(data.gain>0)toast('+'+data.gain+' ⚡',T(gagne&&data.gain>=30?'Victoire ! Tes Volts sont arrivés.':'Partie terminée : tes Volts sont arrivés.'));
  else if(data.why==='max')toast('⚡',T('Tu as gagné le maximum de Volts pour aujourd’hui.'));
  else if(data.why==='pair')toast('⚡',T('Tu as déjà gagné des Volts 5 fois aujourd’hui avec ce joueur. Joue avec quelqu’un d’autre !'));
  else if(data.why==='short')toast('⚡',T('Partie trop courte pour gagner des Volts.'));
  else if(data.why==='test')toast('🧪',T('Partie avec un compte de test : pas de Volts.'));
  else if(data.why==='alone')toast('⚡',T('Pas de Volts : ton adversaire n’est pas connecté à un compte.'));
 }catch(e){console.warn('DUELIT Volts:',e)}
}
const esc=s=>String(s).replace(/[&<>]/g,c=>'&#'+c.charCodeAt(0)+';');
function toast(gros,txt){$('#dlGain')?.remove();const d=document.createElement('div');d.id='dlGain';d.setAttribute('role','status');d.innerHTML='<b translate="no"></b><span></span>';d.firstChild.innerHTML=esc(gros).replace('⚡',VJ);d.lastChild.textContent=txt;document.body.append(d);setTimeout(()=>d.remove(),4200)}

/* morpion, Duel 4 et plateaux : suivis ici ; les autres jeux préviennent eux-mêmes */
let suivi=null;
setInterval(()=>{
 let g=null;
 try{if(tttOnlineRoom&&!tttOnlineRoom.dn){const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];g={k:'ttt',c:tttOnlineRoom.code,over:tttOver,joue:tttBoard.some(Boolean),w:L.some(l=>l.every(i=>tttBoard[i]===tttOnlineSymbol))}}}catch(e){}
 try{if(!g&&c4OnlineRoom&&!c4OnlineRoom.dn&&!c4OnlineWaiting)g={k:'connect',c:c4OnlineRoom.code,over:c4Done,joue:c4Grid.some(r=>r.some(Boolean)),w:!!(c4Done&&(c4FindWinningCells(c4OnlineSymbol)||[]).length)}}catch(e){}
 try{const b=window.dlBoard,c=b&&b.online();if(!g&&c)g={k:'board',c,over:b.over(),joue:true,w:b.gagnant&&b.gagnant()===b.side()}}catch(e){}
 try{if(!g&&onlineRoom&&onlinePlayer&&onlineRoom.status!=='lobby')g={k:'auction',c:onlineRoom.code,over:onlineRoom.status==='finished'&&onlineRoom.note!==false,joue:onlineRoom.status==='playing'||onlineRoom.status==='finished',w:!!onlineRoom.gagne}}catch(e){}
 if(!g){suivi=null;return}
 const cle=g.k+'-'+g.c;if(!suivi||suivi.cle!==cle)suivi={cle,n:0,fini:g.over};
 const m='salon-'+cle+'-'+new Date().toISOString().slice(0,10)+'-'+suivi.n;
 if(!g.over){suivi.fini=false;if(g.joue)debut(m,g.k)}
 else if(!suivi.fini){suivi.fini=true;suivi.n++;fin(m,g.w)}
},1000);

/* ---------- niveaux et boutique du jour ---------- */
const moiNiv=()=>Math.max(1,window.dlNiveau||0,window.dlNiveauGarde||0);
const suite=(s,n)=>{let h=2166136261;for(const c of s+n)h=Math.imul(h^c.charCodeAt(0),16777619);return(h^h>>>13)>>>0};
/* niveau demandé pour acheter : plus c'est cher, plus il faut avoir joué */
const requis=item=>{const p=PRIX(item);if(!p)return 1;const m=/^(?:kart|moto):(moteur|turbo|volant|freins|guidon)(\d)$/.exec(item);if(m)return[0,1,3,5,8,11,14,17][+m[2]];if(item==='pool:longue'||item==='bowl:longue')return 4;if(/^boule:(saphir|bonbon|onyx)$/.test(item))return 1;
 return p>=1000?20:p>=600?14:p>=400?9:p>=300?7:p>=250?6:p>=200?5:p>=150?3:1+suite('niv',item)%5};
const RAR=p=>p>=600?['leg','Légendaire']:p>=300?['epi','Épique']:p>=150?['rar','Rare']:['com','Commun'];
const jour=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const TIRAGE=[['av',Array.from({length:127},(_,i)=>'av:'+(i+17)),6],['cadre',CADRES.map(x=>'cadre:'+x[0]),2],['fond',FONDS.slice(3).map(x=>'fond:'+x[0]),2],['pays',PAYS.map(x=>'pays:'+x[0]),3],['objet',['moto:rouge','moto:verte','moto:noire','moto:feu','moto:or','kart:flamme','kart:glace','kart:neon','kart:or','ballon:bleu','ballon:rose','ballon:or','tapis:violet','tapis:nuit','queue:feu','queue:glace','queue:or','boule:lave','boule:galaxie','boule:or','dos:feu','dos:glace','dos:or','dos:bois','dos:cuir','dos:velours','dos:marbre','dos:nuit'],4]];
/* la même sélection pour tout le monde, différente chaque jour */
const duJour=()=>{const j=jour(),o={};for(const [k,l,n] of TIRAGE)o[k]=l.map(x=>[suite(j+k,x),x]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);return o};
const toujours=i=>/^(app|img):/.test(i)||/^(kart|moto):(moteur|turbo|volant|freins|guidon)/.test(i)||/^pays:/.test(i)||/^boule:(saphir|bonbon|onyx)$/.test(i)||/^(pool|bowl):longue$/.test(i);
const enVente=i=>toujours(i)||Object.values(duJour()).some(l=>l.includes(i));
const NOMS={kart:'Kart',moto:'Moto',ballon:'Ballon',tapis:'Tapis de billard',queue:'Queue de billard',boule:'Boule de bowling',dos:'Dos de cartes'};
const nomDe=(f,k)=>{for(const r of RAYONS)for(const [q,,l] of (r.looks||[]).concat(r.aussi||[]))if(q===f)for(const [a,b] of l)if(a===k)return b;return ''};

/* ---------- acheter ---------- */
function acheter(item,image,nom,bravo){
 return new Promise(ok=>{
  if(a(item))return ok(true);
  const p=PRIX(item),d=document.createElement('div');d.className='dlAchat';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  const fini=v=>{d.remove();ok(v)};
  const manque=p-W.volts,nv=requis(item),bas=connecte()&&!W.test&&moiNiv()<nv,absent=!W.test&&!enVente(item);
  d.innerHTML=`<div>${image||''}<h3></h3><p class="px"><b translate="no">${VJ} ${p}</b></p>${absent?'<p>Il n’est pas dans la boutique aujourd’hui. Reviens un autre jour !</p>':!connecte()?'<p>Connecte-toi pour acheter avec tes Volts.</p>':bas?`<p><span>Il faut être au niveau</span> <b translate="no">${nv}</b></p><p><span>Tu es au niveau</span> <b translate="no">${moiNiv()}</b></p><p>Joue à des jeux pour monter de niveau.</p>`:manque>0?`<p><span>Il te manque</span> <b translate="no">${VJ} ${manque}</b></p><p>Gagne des Volts en jouant en ligne.</p>`:`<p><span>Tu as</span> <b translate="no">${VJ} ${W.volts}</b></p>`}<p class="err" role="alert"></p><button type="button" class="ok">${absent?'D’accord':!connecte()?'Se connecter':bas||manque>0?'D’accord':'Acheter'}</button><button type="button" class="non">Annuler</button></div>`;
  d.querySelector('h3').textContent=T(nom||'Débloquer');
  if(absent||connecte()&&(bas||manque>0))d.querySelector('.non').remove();
  d.addEventListener('click',async e=>{
   if(e.target===d||e.target.closest('.non'))return fini(false);
   const b=e.target.closest('.ok');if(!b)return;
   if(absent)return fini(false);
   if(!connecte()){fini(false);$('#dlFen')?.remove();fermer();if(document.querySelector('iframe[srcdoc]')&&!$('#home.active,#profile.active,#discover.active'))return toast('⚡',T('Quitte la partie, puis connecte-toi dans ton profil.'));return navigateTo('profile')}
   if(bas||manque>0)return fini(false);
   b.disabled=true;
   try{const {data,error}=await duelSupabase.rpc('duelit_buy',{p_item:item});if(error)throw error;poser(data);fini(true);toast('✓',T(bravo||'C’est débloqué !'))}
   catch(x){b.disabled=false;d.querySelector('.err').textContent=/NOT_ENOUGH/.test(x.message||'')?'Tu n’as pas assez de Volts.':'L’achat n’a pas marché. Vérifie internet et réessaie.';charger()}
  });
  document.body.append(d);d.querySelector('.ok').focus();
 });
}

/* ---------- le cadre du profil ---------- */
const cadre=()=>{const c=lire('duelit-cadre','');return c&&a('cadre:'+c)?c:''};
function cadrer(){const p=$('#profile .profile-avatar');if(p){CADRES.forEach(([k])=>p.classList.toggle('cadre-'+k,k===cadre()))}}
async function mettreCadre(k){ecrire('duelit-cadre',k);cadrer();dessiner();try{if(connecte())await duelSupabase.auth.updateUser({data:{cadre:k}})}catch(e){}}

/* ---------- le fond de la carte du profil ---------- */
const fond=()=>{const c=lire('duelit-fond','');return FONDS.some(x=>x[0]===c)&&a('fond:'+c)?c:'violet'};
function habiller(){const h=$('#profile .pf-hero');if(!h)return;const k=fond();if(h.dataset.fond===k)return;h.dataset.fond=k;h.classList.toggle('dl-fond',k!=='violet');h.style.setProperty('--fond',k==='violet'?'none':`url("${new URL('images/fonds/'+k+'.webp',document.baseURI).href}")`)}
async function mettreFond(k){ecrire('duelit-fond',k);habiller();dessiner();try{if(connecte())await duelSupabase.auth.updateUser({data:{fond:k}})}catch(e){}}
const vueFond=k=>k==='violet'?'<i class="vf"></i>':`<img class="vf" src="images/fonds/${k}.webp" alt="" loading="lazy" decoding="async">`;

/* ---------- la boutique ---------- */
let page='jour',coll='persos',minut=0,engin='kart';
/* la boutique est un onglet de la barre du bas : la barre reste visible, l'onglet quitté est retrouvé en fermant */
const barre=$('#bottomNav'),onglet=barre&&barre.querySelector('.nav-shop');let avant=null;
const fermer=()=>{if(!$('#dlShop'))return;$('#dlShop').remove();clearInterval(minut);document.documentElement.classList.remove('dl-shop');if(onglet){onglet.classList.remove('active');avant&&avant.classList.add('active');avant=null}const r=retour;retour=null;try{r&&r()}catch(e){}};
if(barre)barre.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b===onglet)return $('#dlShop')?0:ouvrir();fermer()},true);
let retour=null;
function ouvrir(p,rayon,fin){if(p==='fonds'||p==='cadres'||p==='persos'){page='miens';coll=p}else if(p==='jeux'){if(rayon==='kart'||rayon==='moto')engin=rayon;page=rayon==='kart'||rayon==='moto'?'garage':'jour'}else if(p)page=p;retour=fin||null;if(!$('#dlShop')){const d=document.createElement('div');d.id='dlShop';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.addEventListener('click',clic);document.body.append(d);document.documentElement.classList.add('dl-shop');if(onglet){avant=barre.querySelector('.active');avant&&avant.classList.remove('active');onglet.classList.add('active')}let hier=jour();clearInterval(minut);minut=setInterval(()=>{const u=$('#dlShop .chrono u');if(u)u.textContent=reste();if(jour()!==hier){hier=jour();dessiner()}},15000)}dessiner();charger();}
const reste=()=>{const n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n;return Math.floor(m/36e5)+' h '+String(Math.floor(m/6e4)%60).padStart(2,'0')};
const longue=()=>`<button type="button" class="ligne" data-item="pool:longue"><i>🎯</i><span><strong>Longue visée</strong><small>La ligne va jusqu’à la boule et montre où elle part.</small></span>${prixH('pool:longue')}</button><button type="button" class="ligne" data-item="bowl:longue"><i>🎳</i><span><strong>Longue visée au Bowling</strong><small>La ligne montre toute la trajectoire de ta boule.</small></span>${prixH('bowl:longue')}</button>${tete3()}`;
const tete3=()=>`<div class="sg ob3">${[['saphir','Saphir'],['bonbon','Bonbon'],['onyx','Onyx']].map(([k,t])=>`<button type="button" data-f="boule" data-k="${k}">${vue('boule',k)}<strong>${t}</strong>${prixH('boule:'+k)}</button>`).join('')}</div>`;
const prixH=item=>a(item)?'<em class="eu">✓ <span>Acheté</span></em>':connecte()&&!W.test&&moiNiv()<requis(item)?`<em class="nv">🔒 <span>Niv.</span> <span translate="no">${requis(item)}</span></em>`:`<em translate="no">${VJ} ${PRIX(item)}</em>`;
function dessiner(){
 const d=$('#dlShop');if(!d)return;const y=d.querySelector('.corps')?.scrollTop||0,av=window.dlMoi?dlMoi.av:0;
 const J=duJour(),tete=(t,p)=>`<h4 class="tt"><span>${t}</span>${p||''}</h4>`;
 const carte=(item,img,nom,att,cls)=>{const p=PRIX(item),[r,rn]=RAR(p),nv=requis(item),bas=connecte()&&!W.test&&!a(item)&&moiNiv()<nv;return `<button type="button" class="ca ${r} ${cls||''} ${bas?'bas':''} ${a(item)?'acquis':''}" ${att}><span class="im">${img}</span><small>${rn}</small>${nom?`<strong>${nom}</strong>`:''}${a(item)?'<em class="eu">✓ <span>Acheté</span></em>':`<em translate="no">${VJ} ${p}</em>`}${bas?`<b class="nv">🔒 <span>Niveau</span> <span translate="no">${nv}</span></b>`:''}</button>`};
 const aMoi=l=>l.filter(x=>!x[0]||a(x[1]));
 const corps={
  jour:()=>`<div class="chrono"><span><b>La boutique du jour</b><small>Tout change à minuit.</small></span><i>⏳ <u translate="no">${reste()}</u></i></div>${tete('Personnages du jour')}<div class="cas p3">${J.av.map(x=>{const n=+x.slice(3);return carte(x,`<img src="${dlMoi.tous[n]}" alt="" loading="lazy" decoding="async">`,'',`data-av="${n}"`)}).join('')}</div>${tete('Pour tes jeux')}<div class="cas p2">${J.objet.map(x=>{const [f,k]=x.split(':');return carte(x,vue(f,k),`<span>${NOMS[f]}</span> <span>${nomDe(f,k)}</span>`,`data-f="${f}" data-k="${k}"`)}).join('')}</div>${tete('Équipes de Mini Foot')}<div class="cas p3">${J.pays.map(x=>{const k=x.slice(5);return carte(x,vuePays(k),PAYS.find(q=>q[0]===k)[1],`data-pays="${k}"`)}).join('')}</div>${tete('Pour ton profil')}<div class="cas p2">${J.fond.map(x=>{const k=x.slice(5);return carte(x,vueFond(k),FONDS.find(q=>q[0]===k)[1],`data-fond="${k}"`)}).join('')}${J.cadre.map(x=>{const k=x.slice(6);return carte(x,`<i class="apercu cadre-${k}"><img src="${dlMoi.tous[av]}" alt=""></i>`,`<span>Cadre</span> <span>${CADRES.find(q=>q[0]===k)[1]}</span>`,`data-cadre="${k}"`,'cd')}).join('')}</div>${tete('Toujours en vente')}${longue()}<button type="button" class="ligne" data-p="garage"><i>🔧</i><span><strong>Le garage</strong><small>Améliore ton kart et ta moto.</small></span><em>›</em></button>`,
  style:()=>window.dlApp?dlApp.boutique(carte):'',
  garage:()=>{const r=RAYONS.find(x=>x.k===engin),k=equipe(engin);return `<div class="sous">${[['kart','🏎️','Turbo Kart'],['moto','🏍️','Moto Zigzag']].map(([k,i,n])=>`<button type="button" data-engin="${k}" aria-pressed="${engin===k}">${i} <span>${n}</span></button>`).join('')}</div><div class="gar1"><img src="images/${engin}s/${k||'classique'}.webp" alt=""><b>${k?nomDe(engin,k):'Classique'}</b></div>${r.plus.map(([q,i,n,t])=>{const v=niveau(q,engin),it=engin+':'+q+(v+1);return `<button type="button" class="ligne am" data-plus="${q}"><i>${i}</i><span><strong>${n}</strong><small>${t}</small><u class="cr" aria-label="${v}/${NMAX}">${[1,2,3,4,5,6,7].map(x=>`<s class="${x<=v?'on':''}"></s>`).join('')}</u></span><b class="nvx" translate="no">${v}/${NMAX}</b>${v<NMAX?prixH(it):'<em class="eu" translate="no">MAX</em>'}</button>`}).join('')}${tete(engin==='kart'?'Tes karts':'Tes motos')}<div class="sg ob3">${aMoi(r.looks[0][2].map(([k,m])=>[k,engin+':'+k,m])).map(([k,,m])=>`<button type="button" data-f="${engin}" data-k="${k}" aria-pressed="${equipe(engin)===k}">${vue(engin,k)}<strong>${m}</strong></button>`).join('')}</div><p class="nt">${r.note}</p>`},
  miens:()=>`<div class="sous">${[['persos','🙂','Personnages'],['cadres','🖼️','Cadres'],['fonds','🌄','Fonds'],['objets','🎱','Objets']].map(([k,i,n])=>`<button type="button" data-coll="${k}" aria-pressed="${coll===k}">${i} <span>${n}</span></button>`).join('')}</div>`+{
   persos:()=>`<div class="sg">${dlMoi.tous.map((u,i)=>a('av:'+i)||i===av?`<button type="button" data-av="${i}" aria-pressed="${i===av}"><img src="${u}" alt="" loading="lazy" decoding="async"></button>`:'').join('')}</div>`,
   cadres:()=>`<div class="sg gr"><button type="button" data-cadre="" aria-pressed="${!cadre()}"><i class="apercu"><img src="${dlMoi.tous[av]}" alt=""></i><strong>Aucun</strong></button>${CADRES.filter(x=>a('cadre:'+x[0])).map(([k,n])=>`<button type="button" data-cadre="${k}" aria-pressed="${cadre()===k}"><i class="apercu cadre-${k}"><img src="${dlMoi.tous[av]}" alt=""></i><strong>${n}</strong></button>`).join('')}</div>`,
   fonds:()=>`<div class="sg fo">${FONDS.filter(x=>a('fond:'+x[0])).map(([k,n])=>`<button type="button" data-fond="${k}" aria-pressed="${fond()===k}">${vueFond(k)}<strong>${n}</strong></button>`).join('')}</div>`,
   objets:()=>RAYONS.map(r=>(r.looks||[]).concat(r.aussi||[]).map(([f,n,l],i)=>{const port=i<(r.looks||[]).length,m=l.filter(([k])=>!k||a(f+':'+k));return m.length?`${tete(n)}<div class="sg ob3">${m.map(([k,t])=>`<button type="button" data-f="${f}" data-k="${k}" aria-pressed="${port&&equipe(f)===k}">${vue(f,k)}<strong>${t}</strong></button>`).join('')}</div>`:''}).join('')).join('')
  }[coll]()+'<p class="nt">Tu trouves d’autres choses chaque jour dans la boutique.</p>',
  gagner:()=>`<div class="regles"><p><b translate="no">${VJ} 10</b><span>pour chaque partie en ligne terminée</span></p><p><b translate="no">${VJ} +20</b><span>si tu gagnes</span></p><p><b translate="no">${VJ} +30</b><span>pour ta première partie de la journée</span></p></div><p>Il faut un vrai adversaire connecté à son compte, au hasard ou avec un ami. Les parties contre les robots ne rapportent rien.</p><p>Maximum 300 Volts par jour, et 5 parties par jour avec la même personne.</p>${connecte()?`<div class="jauge"><i style="width:${Math.min(100,W.today/MAXJOUR*100)}%"></i><span translate="no">${W.today} / ${MAXJOUR}</span></div>`:''}`
 };
 d.innerHTML=`<header><button type="button" class="x" data-x aria-label="Fermer">✕</button><h2>Boutique</h2><b class="niv"><span>Niv.</span> <span translate="no">${moiNiv()}</span></b><b class="solde" translate="no">${VJ} ${connecte()?W.volts:0}</b></header><nav>${[['jour','🛍️','Aujourd’hui'],['style','🎨','Style'],['garage','🔧','Garage'],['miens','🎒','À moi'],['gagner',VJ,'Gagner']].map(([k,i,n])=>`<button type="button" data-p="${k}" aria-pressed="${page===k}"><i>${i}</i><span>${n}</span></button>`).join('')}</nav><div class="corps">${connecte()?(pret?'':'<p class="info">Les Volts arrivent bientôt.</p>'):'<button type="button" class="co" data-co>Connecte-toi : 200 Volts offerts</button>'}${corps[page]()}</div>`;
 d.querySelector('.corps').scrollTop=y;
}
async function clic(e){
 const b=e.target.closest('button');if(!b)return;const s=b.dataset;
 if('x' in s)return fermer();
 if('co' in s){fermer();return navigateTo('profile')}
 if(s.app!==undefined||s.img!==undefined||s.style){if(await dlApp.clic(s,acheter))dessiner();return}
 if(s.engin){engin=s.engin;dessiner();return}
 if(s.pays){if(a('pays:'+s.pays))return toast('✓',T('Choisis-la dans Mini Foot.'));if(await acheter('pays:'+s.pays,vuePays(s.pays),PAYS.find(x=>x[0]===s.pays)[1],'Choisis-la dans Mini Foot.'))dessiner();return}
 if(s.coll){coll=s.coll;dessiner();$('#dlShop .corps').scrollTop=0;return}
 if(s.p){page=s.p;dessiner();$('#dlShop .corps').scrollTop=0;return}
 if(s.av!==undefined){const i=+s.av;if(await acheter('av:'+i,`<img src="${dlMoi.tous[i]}" alt="">`,'Débloquer ce personnage')){dlMoi.choisir(i);dessiner()}return}
 if(s.cadre!==undefined){const k=s.cadre;if(!k||await acheter('cadre:'+k,`<i class="apercu cadre-${k}"><img src="${dlMoi.tous[dlMoi.av]}" alt=""></i>`,'Débloquer ce cadre'))mettreCadre(k);return}
 if(s.fond){const k=s.fond;if(await acheter('fond:'+k,vueFond(k),'Débloquer ce fond'))mettreFond(k);return}
 if(s.plus){const n=niveau(s.plus,engin);if(n>=NMAX)return toast('✓',T('Tu as le niveau maximum.'));const p=RAYONS.find(x=>x.k===engin).plus.find(x=>x[0]===s.plus);if(await acheter(engin+':'+s.plus+(n+1),`<i class="gros">${p[1]}</i>`,p[2],'C’est amélioré !')){dessiner();const l=$(`#dlShop [data-plus="${s.plus}"]`);if(l){l.classList.add('neuf');setTimeout(()=>l.classList.remove('neuf'),1400)}}return}
 if(s.f){const it=s.f+':'+s.k;if(s.k&&!await acheter(it,vue(s.f,s.k),'Débloquer cet objet'))return;if(s.f==='tapis'||s.f==='boule'){dessiner();return toast('✓',T('Choisis-le dans les réglages du jeu.'))}porter(s.f,s.k);return}
 if(s.item){if(a(s.item))return toast('✓',T('Tu l’as déjà.'));if(await acheter(s.item,'<i class="gros">🎯</i>',s.item==='bowl:longue'?'Longue visée au Bowling':'Longue visée'))dessiner()}
}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#dlShop')&&!$('.dlAchat'))fermer()});

/* ---------- l'entrée du profil ---------- */
function afficher(){
 document.querySelectorAll('.dl-solde').forEach(b=>{if(b.closest('.nav-shop')){b.hidden=!(connecte()&&pret);b.textContent=W.volts}else b.innerHTML=VJ+' '+(connecte()?+W.volts:0)});cadrer();try{window.dlApp&&dlApp.verifier()}catch(e){}habiller();essai();dessiner();
}
/* le compte de test (décidé par Supabase) : tout est ouvert, rien ne compte */
function essai(){const p=$('#profile .pf-at');if(!p)return;let e=$('#profile .pf-test');if(!(connecte()&&W.test)){e&&e.remove();return}if(!e){e=document.createElement('p');e.className='pf-test';e.style.cssText='display:inline-block;margin:6px 0 0;padding:4px 12px;border-radius:14px;background:#ffd21e;color:#221100;-webkit-text-fill-color:#221100;font-weight:900;font-size:14px';e.innerHTML='🧪 <span>Compte de test</span><br><button type="button" data-t="1">Tout débloquer</button> <button type="button" data-t="0">Tout remettre à zéro</button>';e.querySelectorAll('button').forEach(b=>{b.style.cssText='margin:6px 3px 2px;padding:8px 12px;border:0;border-radius:14px;background:#221100;color:#ffe14d;-webkit-text-fill-color:#ffe14d;font:inherit;font-size:13px;cursor:pointer';b.onclick=async()=>{b.disabled=true;try{const {data,error}=await duelSupabase.rpc('duelit_test',{p_tout:b.dataset.t==='1'});if(error)throw error;poser(data);toast('🧪',T(b.dataset.t==='1'?'Tout est débloqué.':'Tout est remis à zéro : tu peux essayer d’acheter.'))}catch(x){console.warn(x);toast('🧪',T('Ça n’a pas marché. Réessaie.'))}b.disabled=false}});p.after(e)}}
const pm=$('#profile .pf-moi');
if(pm){const c=document.createElement('button');c.type='button';c.innerHTML='🌄 <span>Changer de fond</span>';c.onclick=()=>ouvrir('fonds');pm.append(c);const b=document.createElement('button');b.type='button';b.className='dl-shopb';b.innerHTML='🛍️ <span>Boutique</span> <b class="dl-solde" translate="no">'+VJ+' 0</b>';b.onclick=()=>ouvrir();pm.append(b)}
const auth0=window.onlineRefreshAuth;let dernier=null;
if(auth0)window.onlineRefreshAuth=function(){const p=auth0.apply(this,arguments);Promise.resolve(p).then(async()=>{const u=await moi(),id=u?u.id:'';
 if(u&&u.user_metadata&&typeof u.user_metadata.cadre==='string')ecrire('duelit-cadre',u.user_metadata.cadre);if(u&&u.user_metadata&&typeof u.user_metadata.fond==='string')ecrire('duelit-fond',u.user_metadata.fond);if(u&&u.user_metadata&&u.user_metadata.equipe&&typeof u.user_metadata.equipe==='object')ecrire('duelit-equipe',u.user_metadata.equipe);if(u&&u.user_metadata&&window.dlApp)dlApp.compte(u.user_metadata);
 /* le niveau est gardé avec le compte */
 if(u){const g=+(u.user_metadata&&u.user_metadata.niv)||0;window.dlNiveauGarde=g;const l=window.dlNiveau||0;if(l>g)duelSupabase.auth.updateUser({data:{niv:l}}).catch(()=>{})}if(id!==dernier||!pret){dernier=id;charger()}else afficher()},()=>{});return p};
window.dlVolts={toast,get pret(){return pret},connecte,get test(){return connecte()&&!!W.test},a,vuePays,enVente,requis,equipe,niveau,vue,prix:PRIX,acheter,debut,fin,ouvrir,charger,get solde(){return connecte()?W.volts:0}};
afficher();if(connecte())charger();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&connecte())charger()});
})();
