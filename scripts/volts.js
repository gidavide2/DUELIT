/* DUELIT : les Volts ⚡ et la boutique.
   Le solde, les prix et les gains sont décidés par Supabase (application/supabase-volts.sql) ; ici, on affiche seulement. */
(()=>{
'use strict';
const $=s=>document.querySelector(s),T=s=>{try{return window.dlI18n?dlI18n.t(s):s}catch(e){return s}};
const GRATUITS=17,MAXJOUR=300;
const PRIX=item=>{const m=/^av:(\d+)$/.exec(item);if(m){const n=+m[1];return n<GRATUITS?0:n<24?300:100}return ({'pool:longue':400,'cadre:bois':150,'cadre:glace':250,'cadre:feu':250,'cadre:neon':400,'cadre:or':600,'cadre:volt':1000,'fond:ile':100,'fond:neige':100,'fond:foret':150,'fond:basket':150,'fond:neon':200,'fond:espace':250,'fond:lave':300,'fond:or':600,'fond:volt':1000})[item]||0};
const CADRES=[['bois','Bois'],['glace','Glace'],['feu','Feu'],['neon','Néon'],['or','Or'],['volt','Éclair']];
const FONDS=[['violet','Violet'],['ocean','Océan'],['coucher','Coucher de soleil'],['ile','Île au soleil'],['neige','Vallée de neige'],['foret','Forêt magique'],['basket','Salle de basket'],['neon','Ville néon'],['espace','Espace'],['lave','Volcans'],['or','Trésor'],['volt','Orage']];
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let W=Object.assign({u:'',volts:0,items:[],today:0},lire('duelit-volts',{}));
const moi=async()=>{try{if(!duelSupabase)return null;return (await duelSupabase.auth.getSession()).data.session?.user||null}catch(e){return null}};
const connecte=()=>{try{return !!duelProfileAuthenticated}catch(e){return false}};
const a=item=>PRIX(item)===0||connecte()&&W.items.includes(item);
function poser(d,u){if(!d||typeof d.volts!=='number')return;W={u:u||W.u,volts:d.volts,items:d.items||W.items,today:d.today??W.today};ecrire('duelit-volts',W);afficher()}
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
  else if(data.why==='alone')toast('⚡',T('Pas de Volts : ton adversaire n’est pas connecté à un compte.'));
 }catch(e){console.warn('DUELIT Volts:',e)}
}
function toast(gros,txt){$('#dlGain')?.remove();const d=document.createElement('div');d.id='dlGain';d.setAttribute('role','status');d.innerHTML='<b translate="no"></b><span></span>';d.firstChild.textContent=gros;d.lastChild.textContent=txt;document.body.append(d);setTimeout(()=>d.remove(),4200)}

/* morpion, Duel 4 et plateaux : suivis ici ; les autres jeux préviennent eux-mêmes */
let suivi=null;
setInterval(()=>{
 let g=null;
 try{if(tttOnlineRoom){const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];g={k:'ttt',c:tttOnlineRoom.code,over:tttOver,joue:tttBoard.some(Boolean),w:L.some(l=>l.every(i=>tttBoard[i]===tttOnlineSymbol))}}}catch(e){}
 try{if(!g&&c4OnlineRoom&&!c4OnlineWaiting)g={k:'connect',c:c4OnlineRoom.code,over:c4Done,joue:c4Grid.some(r=>r.some(Boolean)),w:!!(c4Done&&(c4FindWinningCells(c4OnlineSymbol)||[]).length)}}catch(e){}
 try{const b=window.dlBoard,c=b&&b.online();if(!g&&c)g={k:'board',c,over:b.over(),joue:true,w:b.gagnant&&b.gagnant()===b.side()}}catch(e){}
 try{if(!g&&onlineRoom&&onlinePlayer&&onlineRoom.status!=='lobby')g={k:'auction',c:onlineRoom.code,over:onlineRoom.status==='finished',joue:onlineRoom.status!=='waiting',w:false}}catch(e){}
 if(!g){suivi=null;return}
 const cle=g.k+'-'+g.c;if(!suivi||suivi.cle!==cle)suivi={cle,n:0,fini:g.over};
 const m='salon-'+cle+'-'+new Date().toISOString().slice(0,10)+'-'+suivi.n;
 if(!g.over){suivi.fini=false;if(g.joue)debut(m,g.k)}
 else if(!suivi.fini){suivi.fini=true;suivi.n++;fin(m,g.w)}
},1000);

/* ---------- acheter ---------- */
function acheter(item,image,nom){
 return new Promise(ok=>{
  if(a(item))return ok(true);
  const p=PRIX(item),d=document.createElement('div');d.className='dlAchat';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  const fini=v=>{d.remove();ok(v)};
  const manque=p-W.volts;
  d.innerHTML=`<div>${image||''}<h3></h3><p class="px"><b translate="no">⚡ ${p}</b></p>${!connecte()?'<p>Connecte-toi pour acheter avec tes Volts.</p>':manque>0?`<p><span>Il te manque</span> <b translate="no">⚡ ${manque}</b></p><p>Gagne des Volts en jouant en ligne.</p>`:`<p><span>Tu as</span> <b translate="no">⚡ ${W.volts}</b></p>`}<p class="err" role="alert"></p><button type="button" class="ok">${!connecte()?'Se connecter':manque>0?'D’accord':'Acheter'}</button><button type="button" class="non">Annuler</button></div>`;
  d.querySelector('h3').textContent=T(nom||'Débloquer');
  if(connecte()&&manque>0)d.querySelector('.non').remove();
  d.addEventListener('click',async e=>{
   if(e.target===d||e.target.closest('.non'))return fini(false);
   const b=e.target.closest('.ok');if(!b)return;
   if(!connecte()){fini(false);$('#dlFen')?.remove();fermer();if(document.querySelector('iframe[srcdoc]')&&!$('#home.active,#profile.active,#discover.active'))return toast('⚡',T('Quitte la partie, puis connecte-toi dans ton profil.'));return navigateTo('profile')}
   if(manque>0)return fini(false);
   b.disabled=true;
   try{const {data,error}=await duelSupabase.rpc('duelit_buy',{p_item:item});if(error)throw error;poser(data);fini(true);toast('✓',T('C’est débloqué !'))}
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
let page='persos';
/* la boutique est un onglet de la barre du bas : la barre reste visible, l'onglet quitté est retrouvé en fermant */
const barre=$('#bottomNav'),onglet=barre&&barre.querySelector('.nav-shop');let avant=null;
const fermer=()=>{if(!$('#dlShop'))return;$('#dlShop').remove();document.documentElement.classList.remove('dl-shop');if(onglet){onglet.classList.remove('active');avant&&avant.classList.add('active');avant=null}};
if(barre)barre.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b===onglet)return $('#dlShop')?0:ouvrir();fermer()},true);
function ouvrir(p){if(p)page=p;if(!$('#dlShop')){const d=document.createElement('div');d.id='dlShop';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.addEventListener('click',clic);document.body.append(d);document.documentElement.classList.add('dl-shop');if(onglet){avant=barre.querySelector('.active');avant&&avant.classList.remove('active');onglet.classList.add('active')}}dessiner();charger()}
const prixH=item=>a(item)?'<em class="eu">✓</em>':`<em translate="no">⚡ ${PRIX(item)}</em>`;
function dessiner(){
 const d=$('#dlShop');if(!d)return;const y=d.querySelector('.corps')?.scrollTop||0,av=window.dlMoi?dlMoi.av:0;
 const corps={
  persos:()=>`<p>17 personnages sont gratuits. Débloque les autres : tu les gardes pour toujours, dans tous les jeux.</p><div class="sg">${dlMoi.tous.map((u,i)=>`<button type="button" data-av="${i}" class="${a('av:'+i)?'':'ferme'}" aria-pressed="${i===av}"><img src="${u}" alt="" loading="lazy" decoding="async">${i<GRATUITS?'':prixH('av:'+i)}</button>`).join('')}</div>`,
  cadres:()=>`<p>Un cadre autour de ton personnage, dans ton profil.</p><div class="sg gr">${`<button type="button" data-cadre="" aria-pressed="${!cadre()}"><i class="apercu"><img src="${dlMoi.tous[av]}" alt=""></i><strong>Aucun</strong></button>`+CADRES.map(([k,n])=>`<button type="button" data-cadre="${k}" aria-pressed="${cadre()===k}"><i class="apercu cadre-${k}"><img src="${dlMoi.tous[av]}" alt=""></i><strong>${n}</strong>${prixH('cadre:'+k)}</button>`).join('')}</div>`,
  fonds:()=>`<p>Le décor derrière ton personnage, dans ton profil. 3 sont gratuits.</p><div class="sg fo">${FONDS.map(([k,n])=>`<button type="button" data-fond="${k}" aria-pressed="${fond()===k}">${vueFond(k)}<strong>${n}</strong>${PRIX('fond:'+k)?prixH('fond:'+k):''}</button>`).join('')}</div>`,
  jeux:()=>`<p>Des objets pour tes jeux.</p><button type="button" class="ligne" data-item="pool:longue"><i>🎯</i><span><strong>Longue visée</strong><small>Duel Pool : la ligne va jusqu’à la boule et montre où elle part.</small></span>${prixH('pool:longue')}</button>`,
  gagner:()=>`<div class="regles"><p><b translate="no">⚡ 10</b><span>pour chaque partie en ligne terminée</span></p><p><b translate="no">⚡ +20</b><span>si tu gagnes</span></p><p><b translate="no">⚡ +50</b><span>pour ta première partie de la journée</span></p></div><p>Il faut un vrai adversaire connecté à son compte, au hasard ou avec un ami. Les parties contre les robots ne rapportent rien.</p><p>Maximum 300 Volts par jour, et 5 parties par jour avec la même personne.</p>${connecte()?`<div class="jauge"><i style="width:${Math.min(100,W.today/MAXJOUR*100)}%"></i><span translate="no">${W.today} / ${MAXJOUR}</span></div>`:''}`
 };
 d.innerHTML=`<header><button type="button" class="x" data-x aria-label="Fermer">✕</button><h2>Boutique</h2><b class="solde" translate="no">⚡ ${connecte()?W.volts:0}</b></header><nav>${[['persos','🙂','Personnages'],['cadres','🖼️','Cadres'],['fonds','🌄','Fonds'],['jeux','🎱','Jeux'],['gagner','⚡','Gagner']].map(([k,i,n])=>`<button type="button" data-p="${k}" aria-pressed="${page===k}"><i>${i}</i><span>${n}</span></button>`).join('')}</nav><div class="corps">${connecte()?(pret?'':'<p class="info">Les Volts arrivent bientôt.</p>'):'<button type="button" class="co" data-co>Connecte-toi : 200 Volts offerts</button>'}${corps[page]()}</div>`;
 d.querySelector('.corps').scrollTop=y;
}
async function clic(e){
 const b=e.target.closest('button');if(!b)return;const s=b.dataset;
 if('x' in s)return fermer();
 if('co' in s){fermer();return navigateTo('profile')}
 if(s.p){page=s.p;dessiner();$('#dlShop .corps').scrollTop=0;return}
 if(s.av!==undefined){const i=+s.av;if(await acheter('av:'+i,`<img src="${dlMoi.tous[i]}" alt="">`,'Débloquer ce personnage')){dlMoi.choisir(i);dessiner()}return}
 if(s.cadre!==undefined){const k=s.cadre;if(!k||await acheter('cadre:'+k,`<i class="apercu cadre-${k}"><img src="${dlMoi.tous[dlMoi.av]}" alt=""></i>`,'Débloquer ce cadre'))mettreCadre(k);return}
 if(s.fond){const k=s.fond;if(await acheter('fond:'+k,vueFond(k),'Débloquer ce fond'))mettreFond(k);return}
 if(s.item){if(a(s.item))return toast('✓',T('Tu l’as déjà.'));if(await acheter(s.item,'<i class="gros">🎯</i>','Longue visée'))dessiner()}
}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#dlShop')&&!$('.dlAchat'))fermer()});

/* ---------- l'entrée du profil ---------- */
function afficher(){
 document.querySelectorAll('.dl-solde').forEach(b=>{if(b.closest('.nav-shop')){b.hidden=!(connecte()&&pret);b.textContent=W.volts}else b.textContent='⚡ '+(connecte()?W.volts:0)});cadrer();habiller();dessiner();
}
const pm=$('#profile .pf-moi');
if(pm){const c=document.createElement('button');c.type='button';c.innerHTML='🌄 <span>Changer de fond</span>';c.onclick=()=>ouvrir('fonds');pm.append(c);const b=document.createElement('button');b.type='button';b.className='dl-shopb';b.innerHTML='🛍️ <span>Boutique</span> <b class="dl-solde" translate="no">⚡ 0</b>';b.onclick=()=>ouvrir();pm.append(b)}
const auth0=window.onlineRefreshAuth;let dernier=null;
if(auth0)window.onlineRefreshAuth=function(){const p=auth0.apply(this,arguments);Promise.resolve(p).then(async()=>{const u=await moi(),id=u?u.id:'';
 if(u&&u.user_metadata&&typeof u.user_metadata.cadre==='string')ecrire('duelit-cadre',u.user_metadata.cadre);if(u&&u.user_metadata&&typeof u.user_metadata.fond==='string')ecrire('duelit-fond',u.user_metadata.fond);if(id!==dernier||!pret){dernier=id;charger()}else afficher()},()=>{});return p};
window.dlVolts={a,prix:PRIX,acheter,debut,fin,ouvrir,charger,get solde(){return connecte()?W.volts:0}};
afficher();if(connecte())charger();
})();
