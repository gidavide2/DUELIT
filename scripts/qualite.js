/* DUELIT : la qualité des images et des effets.
   Automatique : choisie selon l'appareil, puis abaissée si l'accueil n'est pas fluide. */
(()=>{
'use strict';
const root=document.documentElement,NIV=['basse','moyenne','haute'],lire=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},ecrire=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const appli=()=>{try{return !!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())}catch(e){return false}};
const android=/Android/i.test(navigator.userAgent);
/* mémoire et nombre de cœurs : seulement connus sur Android ; ailleurs on part de la qualité haute */
const devine=()=>{
 const deja=lire('duelit-qualite-auto');if(NIV.includes(deja))return deja;
 if(!android)return 'haute';
 const m=navigator.deviceMemory||4,c=navigator.hardwareConcurrency||4;
 return m<=3||c<=4?'basse':m<=4?'moyenne':'haute';
};
const choix=()=>{const c=lire('duelit-qualite');return NIV.includes(c)?c:'auto'};
const niveau=()=>choix()==='auto'?devine():choix();
const reel=window.devicePixelRatio||1,desc=Object.getOwnPropertyDescriptor(window,'devicePixelRatio');
const vrai=()=>desc&&desc.get?desc.get.call(window):reel;
/* basse : l'image reste nette ; ce sont les effets (ombres, reflets, décors qui bougent) qui partent */
const PLAF={basse:2,moyenne:2,haute:9};
const appliquer=()=>{
 const n=Q.niveau=niveau();NIV.forEach(k=>root.classList.toggle('q-'+k,k===n));
 window.dlOmbres=n!=='basse';
 try{Object.defineProperty(window,'devicePixelRatio',{configurable:true,get:()=>Math.min(PLAF[n],vrai())})}catch(e){}
};
/* la croix en haut à gauche répond toujours : si le téléphone n'envoie pas le « clic », on le fait nous-mêmes ;
   et toucher juste à côté du bouton suffit */
const coin=()=>{
 let b=null,x=0,y=0,vise=false,t=0;const Q='[data-act=quit],[data-act=exit],[data-act=pause],[data-n=close],[data-n=quit],button.back,.rb,.round,.bk';
 const vu=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.left<70&&r.top<110&&r.width<220?r:null};
 const chercher=e=>{const d=e.target.closest&&e.target.closest('button,a,input,select,[role=button]');if(d)return vu(d)&&d.matches(Q)?d:null;
  for(const q of document.querySelectorAll(Q)){const r=vu(q);if(r&&e.clientX<r.right+16&&e.clientY<r.bottom+14&&e.clientX>r.left-30&&e.clientY>r.top-30){const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(h&&(q===h||q.contains(h)))return q}}return null};
 addEventListener('pointerdown',e=>{b=chercher(e);x=e.clientX;y=e.clientY;vise=!!b&&b.contains(e.target)},true);
 const lever=(X,Y)=>{if(!b||Math.hypot(X-x,Y-y)>24){b=null;return}const q=b;b=null;clearTimeout(t);t=setTimeout(()=>{t=0;if(q.isConnected&&vu(q))q.click()},vise?320:20)};
 addEventListener('pointerup',e=>lever(e.clientX,e.clientY),true);
 addEventListener('touchend',e=>{const c=e.changedTouches[0];if(c)lever(c.clientX,c.clientY)},true);
 addEventListener('click',e=>{if(t&&vise){clearTimeout(t);t=0}},true);
};
coin();
const Q=window.dlQ={niveau:'haute',choix,appli,
 mettre(v){if(v==='auto'){ecrire('duelit-qualite','');ecrire('duelit-qualite-auto','')}else ecrire('duelit-qualite',v);appliquer();if(v==='auto')mesurer()},
 /* ajouté au début de chaque jeu */
 entete:()=>`<script>(()=>{const n='${Q.niveau}',m=${PLAF[Q.niveau]},r=window.devicePixelRatio||1;document.documentElement.classList.add('q-'+n);window.dlOmbres=${Q.niveau!=='basse'};(${coin})();if(m<r)try{Object.defineProperty(window,'devicePixelRatio',{configurable:true,get:()=>m})}catch(e){}})()<\/script><style>html.q-basse *,html.q-basse *::before,html.q-basse *::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html.q-basse #kitbg i,html.q-basse #kitbg b,html.q-basse .dl-amb,html.q-basse #bg b,html.q-basse #bg i{display:none!important}html.q-basse .khero,html.q-basse .khero *,html.q-basse .halo,html.q-basse .obj,html.q-basse .obj2{animation:none!important}</style>`
};
appliquer();
/* l'accueil est-il fluide ? sinon un niveau de moins, retenu pour la prochaine fois */
let mesure=false;
function mesurer(){
 if(!android||mesure||choix()!=='auto'||Q.niveau==='basse')return;mesure=true;
 const calme=()=>document.visibilityState==='visible'&&!root.classList.contains('dl-loading')&&document.querySelector('#home.active');
 setTimeout(function go(){
  if(choix()!=='auto'){mesure=false;return}
  if(!calme())return setTimeout(go,4000);
  let n=0,t0=performance.now(),bon=true;
  const f=t=>{n++;if(!calme())bon=false;if(t-t0<3000)return requestAnimationFrame(f);
   mesure=false;if(!bon||choix()!=='auto')return setTimeout(mesurer,6000);
   if(n/(t-t0)*1000<38){ecrire('duelit-qualite-auto',NIV[Math.max(0,NIV.indexOf(Q.niveau)-1)]);appliquer();dessiner();setTimeout(mesurer,3000)}};
  requestAnimationFrame(f);
 },6000);
}
/* rien ne bouge hors de l'écran */
const vus=new WeakSet();
const suivre=()=>{if(!window.IntersectionObserver)return;
 const io=Q.io||(Q.io=new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle('dl-dort',!e.isIntersecting)),{rootMargin:'40px'}));
 document.querySelectorAll('.dl-card,.dl-tile,#dlHero article').forEach(e=>{if(!vus.has(e)){vus.add(e);io.observe(e)}})};
/* le réglage dans les paramètres */
let boite=null;
const NOMS={auto:['✨','Auto'],basse:['🍃','Basse'],moyenne:['⚖️','Moyenne'],haute:['💎','Haute']};
function dessiner(){if(boite)boite.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q===choix()))}
function reglage(){
 const th=document.getElementById('themeSelect'),r=th&&th.closest('.setting-row');if(!r||boite)return;
 const d=document.createElement('div');d.className='setting-row st-qualite';
 d.innerHTML='<div><strong>Qualité</strong><small>Basse : l’image reste nette, sans ombres, reflets ni décors qui bougent.</small></div><div class="st-themes st-q">'+Object.entries(NOMS).map(([k,[i,n]])=>`<button type="button" data-q="${k}"><span class="qi" aria-hidden="true">${i}</span><em>${n}</em></button>`).join('')+'</div>';
 r.after(d);boite=d;
 d.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;Q.mettre(b.dataset.q);dessiner()});dessiner();
}
addEventListener('DOMContentLoaded',()=>{reglage();suivre();setInterval(suivre,1500);mesurer()});
})();
