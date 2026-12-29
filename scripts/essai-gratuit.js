/* DUELIT : sans compte, une invitation à s'inscrire apparaît toutes les 2 parties. On peut toujours choisir « Plus tard » :
   Apple (règle 5.1.1) interdit d'obliger à créer un compte pour des jeux qui marchent sans compte. */
(()=>{
'use strict';
const MAX=2,CLE='duelit-essai',$=s=>document.querySelector(s);
/* on ne bloque jamais quelqu'un qui a déjà un compte sur cet appareil, même sans internet */
const jeton=()=>{try{return Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k)&&localStorage.getItem(k))}catch(e){return true}};
const membre=()=>{try{if(duelProfileAuthenticated)return true}catch(e){}return jeton()};
let memoire=0;const lire=()=>{try{return Math.max(memoire,+localStorage.getItem(CLE)||0)}catch(e){return memoire}},ecrire=n=>{memoire=n;try{localStorage.setItem(CLE,n)}catch(e){}};
const fini=()=>!membre()&&lire()>=MAX;
/* les pages où l'on peut toujours aller */
const LIBRES=new Set(['home','discover','ranking','ideas','profile','settings','online']);
const ecran=()=>(document.querySelector('.screen.active')||{}).id||'';
const enJeu=()=>!LIBRES.has(ecran())||!!$('#duelitBoardModal.open');

/* ---------- compter ---------- */
let dernier=0,ouvert=0,compte=false,attente=0;
function partie(){
 if(membre()||Date.now()-dernier<4000)return;dernier=Date.now();compte=true;const n=lire()+1;ecrire(n);
 clearTimeout(attente);
 /* on laisse d'abord le temps de voir le résultat */
 if(n>=MAX)attente=setTimeout(()=>{if(fini()&&!enJeu())montrer()},8000);
 else attente=setTimeout(()=>{if(!membre()&&window.dlVolts&&dlVolts.toast)dlVolts.toast('🎁',t('Avec un compte, tu gardes ton niveau et tes objets.'))},3500);
}
const t=s=>{try{return window.dlI18n?dlI18n.t(s):s}catch(e){return s}};
const rang0=window.dlRank;window.dlRank=function(){try{partie()}catch(e){}return rang0&&rang0.apply(this,arguments)};
/* une partie quittée avant la fin compte aussi, si elle a duré plus de 3 minutes */
let secondes=0;
setInterval(()=>{const j=enJeu();if(j&&!document.hidden)secondes++;if(!j){if(ouvert&&secondes>180&&!compte)partie();secondes=0;compte=false}ouvert=j},1000);

/* ---------- la fenêtre ---------- */
function montrer(suite){
 if($('#dlEssai')||!fini())return;clearTimeout(attente);
 const d=document.createElement('div');d.id='dlEssai';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML='<div class="in"><b class="gros" aria-hidden="true">🎉</b><h2>Tu as joué tes 2 parties !</h2><p>Crée ton compte : c’est gratuit et ça prend quelques secondes.</p><div class="li"><p><b><img class="vj" src="images/application/volt.webp" alt=""></b><span>200 Volts offerts</span></p><p><b>🌍</b><span>Joue en ligne avec tes amis</span></p><p><b>🏆</b><span>Garde ton niveau et tes objets</span></p></div><button type="button" class="ok">Créer mon compte</button><button type="button" class="lien" data-co>J’ai déjà un compte</button><button type="button" class="lien" data-x>Plus tard, je continue sans compte</button></div>';
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;d.remove();if('x' in b.dataset){ecrire(0);if(typeof suite==='function')suite();return}quitter();navigateTo('profile');if(!('co' in b.dataset)&&window.dlDoigt)setTimeout(()=>dlDoigt('#authSocialMethods button','Touche ici pour t’inscrire. C’est le plus rapide !'),700)});
 document.body.append(d);d.querySelector('.ok').focus({preventScroll:true});
}
function quitter(){
 document.querySelectorAll('iframe[srcdoc]').forEach(f=>f.removeAttribute('srcdoc'));
 try{window.__salon&&__salon.DNet.leave()}catch(e){}try{if($('#duelitBoardModal.open')&&window.closeDuelitBoardGame)closeDuelitBoardGame()}catch(e){}
}

/* ---------- ouvrir un jeu quand les 2 parties sont finies ---------- */
const voir0=window.showScreen;window.showScreen=function(id){if(!LIBRES.has(id)&&LIBRES.has(ecran())&&fini()){const a=arguments;return montrer(()=>voir0.apply(this,a))}return voir0.apply(this,arguments)};
const jeu0=window.dlJeu;if(jeu0)window.dlJeu=function(cadre){const f=document.getElementById(cadre);if(fini()&&f&&!f.closest('.screen.active'))return;return jeu0.apply(this,arguments)};
for(const k of Object.keys(window))if(/^open[A-Z]/.test(k)&&typeof window[k]==='function'&&!/^open(DuelitParty|ProfileLogin)$/.test(k)){const f=window[k];window[k]=function(){if(fini()&&!enJeu()){const a=arguments;return montrer(()=>f.apply(this,a))}return f.apply(this,arguments)}}
const rep0=window.dlResume;if(rep0)window.dlResume=function(){if(fini()&&!enJeu()){const a=arguments;return montrer(()=>rep0.apply(this,a))}return rep0.apply(this,arguments)};
/* le compte vient d'être créé pendant que la fenêtre est ouverte */
setInterval(()=>{if($('#dlEssai')&&membre())$('#dlEssai').remove()},1500);
window.dlEssai={get reste(){return membre()?Infinity:Math.max(0,MAX-lire())}};
})();
