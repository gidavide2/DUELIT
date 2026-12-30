/* DUELIT : affiche l'accueil tout de suite, puis prépare les jeux et la 3D en arrière-plan.
   Jeux : dossier « jeux ». Modèles 3D des enchères : dossier « modeles-3d ». */
(()=>{
'use strict';
/* une image n'est pas arrivée (coupure, site juste mis à jour) : on la redemande, trois fois au plus */
document.addEventListener('error',e=>{
 const i=e.target;if(!(i instanceof HTMLImageElement))return;
 const u=(i.getAttribute('src')||'').replace(/[?]r=\d+$/,''),n=+(i.dataset.essai||0)+1;
 if(!/(^|\/)images\//.test(u)||n>3)return;
 i.dataset.essai=n;setTimeout(()=>{if((i.getAttribute('src')||'').replace(/[?]r=\d+$/,'')===u)i.src=u+'?r='+n},n*1200);
},true);
const pret=new Map(),pause=ms=>new Promise(r=>setTimeout(r,ms));
/* poids de chaque fichier, pour la barre de chargement (une valeur approchée suffit) */
const POIDS={"jeux/gribouille.html":629523,"jeux/bombamots.html":482898,"jeux/alphabac.html":484868,"jeux/mini-golf.html":516961,"jeux/air-hockey.html":482058,"jeux/flechettes.html":488483,"jeux/memo-flip.html":476332,"jeux/reversi.html":474008,"jeux/yams.html":478226,"jeux/dominos.html":481299,"jeux/bataille-navale.html":420290,"jeux/billard.html":451491,"jeux/bowling.html":1799749,"jeux/duel-moto.html":470232,"jeux/duel-quiz.html":668878,"jeux/duel-intrus.html":437419,"jeux/duel-logo.html":445085,"jeux/duel-dunk.html":430182,"jeux/duel-kart.html":501123,"jeux/duel-shoot.html":428168,"jeux/duno.html":447824,"jeux/go.html":423606,"jeux/imposteur.html":476105,"jeux/loup-garou.html":491628,"jeux/ludo.html":442634,"jeux/magnat.html":1072735,"jeux/mini-foot.html":446803,"jeux/moulin.html":411815,"jeux/qui-entre-nous.html":479895,"jeux/qui-est-ce.html":464319,"jeux/qui-suis-je.html":421440,"jeux/skipolit.html":441758,"jeux/solitaire.html":411771,"jeux/tu-preferes.html":533544,"jeux/undercover.html":475837,"modeles-3d/burger.json":1494921,"modeles-3d/chambre.json":1031844,"modeles-3d/crepe.json":863653,"modeles-3d/fast-food.json":1640266,"modeles-3d/gateau.json":1246620,"modeles-3d/ile.json":52,"modeles-3d/jardin.json":1624713,"modeles-3d/kebab.json":897013,"modeles-3d/maison.json":1165160,"modeles-3d/pizza.json":1021771,"modeles-3d/tenue.json":3639154};
const avance=new Map();
window.dlPart=url=>avance.get(url)||0;
async function lire(url){
 for(let essai=0;;essai++){
  try{
   const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status);
   let b;
   if(r.body&&r.body.getReader){
    const flux=r.body.getReader(),bouts=[];let n=0;
    for(;;){const {done,value}=await flux.read();if(done)break;bouts.push(value);n+=value.length;avance.set(url,Math.min(.99,n/(POIDS[url]||2e6)))}
    b=new Blob(bouts);
   }else b=await r.blob();
   avance.set(url,1);return b;
  }catch(e){if(essai>=2)throw e;await pause(500*(essai+1))}
 }
}
/* chaque fichier n'est téléchargé qu'une fois */
const recus=new Map();
const modele=url=>{if(!recus.has(url))recus.set(url,lire(url).catch(e=>{recus.delete(url);throw e}));return recus.get(url)};
window.dlModele=async url=>JSON.parse(await(await modele(url)).text());
const demandes=new Map();
const jeu=nom=>{if(!demandes.has(nom))demandes.set(nom,lire('jeux/'+nom+'.html').then(b=>b.text()).then(t=>{pret.set(nom,t);return t}).catch(e=>{demandes.delete(nom);throw e}));return demandes.get(nom)};
/* une fois l'accueil affiché, le reste arrive discrètement : les jeux d'abord, puis la 3D.
   Rien à l'avance si le téléphone est en économie de données. */
const JEUX=['duno','skipolit','loup-garou','imposteur','undercover','ludo','moulin','qui-est-ce','qui-suis-je','tu-preferes','qui-entre-nous','mini-foot','gribouille','bombamots','alphabac','mini-golf','air-hockey','flechettes','memo-flip','reversi','yams','dominos','duel-kart','duel-moto','duel-quiz','duel-intrus','duel-logo','duel-dunk','duel-shoot','billard','bataille-navale','solitaire','go','magnat','bowling'];
addEventListener('load',()=>setTimeout(async()=>{
 if(navigator.connection&&navigator.connection.saveData)return;
 /* dans l'application, tout est déjà sur le téléphone : on garde la mémoire libre */
 if(window.dlQ&&dlQ.appli())return;
 for(const n of JEUX)await jeu(n).catch(()=>{});
 for(const e of document.querySelectorAll('script[data-src^="modeles-3d/"]'))await modele(e.dataset.src).catch(()=>{});
},1500));
const MSG={fr:'Le jeu n’a pas pu être chargé. Vérifie ta connexion internet et réessaie.',en:'The game could not be loaded. Check your internet connection and try again.',de:'Das Spiel konnte nicht geladen werden. Prüfe deine Internetverbindung und versuche es erneut.',es:'No se pudo cargar el juego. Comprueba tu conexión a internet e inténtalo de nuevo.',lb:'D’Spill konnt net geluede ginn. Kuck deng Internetverbindung no a probéier nach eng Kéier.'};
/* tous les bruits d'un jeu passent par un seul bouton de volume, réglé dans les paramètres */
const SON=`<script>(()=>{const N=window.AudioNode;if(!N)return;const c0=N.prototype.connect,M=new Map(),lu=()=>{try{const v=parent.DAudio.fort;return Number.isFinite(v)?v:1}catch(e){return 1}};
N.prototype.connect=function(d,...r){if(window.AudioDestinationNode&&d instanceof AudioDestinationNode&&!(window.OfflineAudioContext&&this.context instanceof OfflineAudioContext)){let g=M.get(this.context);if(!g){g=this.context.createGain();g.gain.value=lu();c0.call(g,d);M.set(this.context,g)}c0.call(this,g,...r);return d}return c0.call(this,d,...r)};
window.dlVolume=v=>M.forEach((g,c)=>g.gain.setTargetAtTime(v,c.currentTime,.03))})()<\/script>`;
/* les emojis derrière les réglages des jeux montent en se balançant, comme des ballons */
const EMOJIS='<style>#kitbg b,#bg b{opacity:.34!important;animation-timing-function:ease-in-out!important}'+['kitRise','rise'].map(n=>'@keyframes '+n+'{0%{transform:translate(0,0) rotate(-14deg)}10%{transform:translate(28px,-12vh) rotate(13deg)}20%{transform:translate(2px,-24vh) rotate(-15deg)}30%{transform:translate(-26px,-35vh) rotate(9deg)}40%{transform:translate(4px,-47vh) rotate(16deg)}50%{transform:translate(30px,-58vh) rotate(-10deg)}60%{transform:translate(0,-70vh) rotate(-16deg)}70%{transform:translate(-28px,-81vh) rotate(12deg)}80%{transform:translate(2px,-93vh) rotate(14deg)}90%{transform:translate(26px,-104vh) rotate(-12deg)}100%{transform:translate(0,-115vh) rotate(-14deg)}}').join('')+'<\/style>';
window.dlJeu=(cadre,nom)=>{
 const f=document.getElementById(cadre),ecran=f.closest('.screen'),n=f.dlDemande=(f.dlDemande||0)+1,cle='jeu:'+cadre;
 try{window.dlMoi&&dlMoi.preparer(nom,f)}catch(e){console.warn('DUELIT profil',e)}
 /* le cadre du jeu commence déjà sous l'heure de l'iPhone : le jeu ne doit pas laisser cette place une deuxième fois */
 const page=t=>{t=t.replace(/env\(safe-area-inset-top(?:\s*,[^()]*)?\)/g,'0px');const h=t.replace('<head>',()=>'<head>'+SON+(window.dlQ?dlQ.entete():''));return /#(kit)?bg b\{/.test(t)?h+EMOJIS.replace(/@keyframes rise\{.*(?=<\/style>)/,m=>/#bg b\{/.test(t)?m:''):h};
 window.dlNomJeu=nom;
 if(pret.has(nom)){dlLoad.start(cle);/* l'image du jeu s'affiche d'abord, puis le jeu démarre */const lancer=()=>{if(f.dlDemande===n&&ecran.classList.contains('active'))f.srcdoc=page(pret.get(nom))};requestAnimationFrame(()=>setTimeout(lancer,30));return}
 const encore=()=>f.dlDemande===n&&ecran.classList.contains('active');
 /* image, nom et barre du jeu */
 dlLoad.start(cle,()=>dlPart('jeux/'+nom+'.html'));
 jeu(nom).then(t=>{if(encore())f.srcdoc=page(t);else if(f.dlDemande===n)dlLoad.end(cle)})
  .catch(e=>{console.warn('DUELIT jeu',e);if(f.dlDemande===n)dlLoad.end(cle);if(encore()){navigateTo('discover');alert(MSG[document.documentElement.lang]||MSG.fr)}});
};
})();
