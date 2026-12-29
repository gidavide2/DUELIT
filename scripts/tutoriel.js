/* ===== DUELIT : la visite guidée, juste après l'inscription : un doigt montre où toucher ===== */
(()=>{
'use strict';
const $=s=>document.querySelector(s);
const visible=e=>{if(!e)return null;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&getComputedStyle(e).visibility!=='hidden'?r:null};
/* où : ce que le doigt montre ; clic : il faut toucher pour continuer ; page : l'écran où l'étape commence */
const ETAPES=[
 {page:'home',ou:'.dl-zoom-btn',clic:1,t:'Touche ici pour voir plus ou moins de jeux.'},
 {page:'home',ou:'#themeToggle',clic:1,t:'Touche ici pour changer entre clair et sombre.'},
 {page:'home',ou:'.dl-card .pic,.dl-card',t:'Pour jouer, touche l’image d’un jeu.'},
 {ou:'#bottomNav [data-screen=discover]',clic:1,t:'Tous les jeux sont ici. Touche !'},
 {ou:'#bottomNav [data-shop]',clic:1,t:'Maintenant, la boutique.'},
 {ou:'#dlShop .solde',t:'Voici tes Volts : 200 offerts ! Tu en gagnes en jouant en ligne.'},
 {ou:'#bottomNav [data-screen=profile]',clic:1,t:'Va voir ton profil.'},
 {ou:'#profile .pf-moi button',t:'Ici, tu changes de personnage.'},
 {ou:'#profile .pf-act:not(.pf-moi) button',t:'Ici, tu ajoutes tes amis pour jouer avec eux.'},
 {ou:'#profile [data-a=settings]',t:'Ici, tu règles la langue, le son et le logo.'},
 {ou:'#bottomNav [data-screen=home]',clic:1,t:'C’est fini ! Touche ici et choisis ton premier jeu.'}];

/* ---------- le doigt : quatre voiles autour de l'endroit à toucher, un cercle, un doigt et une bulle ---------- */
function calque(){const d=document.createElement('div');d.id='dlGuide';d.innerHTML='<s></s><s></s><s></s><s></s><u></u><em aria-hidden="true"></em><div class="bu" role="status"></div>';document.body.append(d);return d}
function placer(d,cible){
 const r=visible(cible);if(!r)return false;const W=innerWidth,H=innerHeight,m=7,x=Math.max(0,r.left-m),y=Math.max(0,r.top-m),X=Math.min(W,r.right+m),Y=Math.min(H,r.bottom+m),v=d.querySelectorAll('s'),p=(e,a,b,c,f)=>{e.style.cssText=`left:${a}px;top:${b}px;width:${Math.max(0,c)}px;height:${Math.max(0,f)}px`};
 p(v[0],0,0,W,y);p(v[1],0,Y,W,H-Y);p(v[2],0,y,x,Y-y);p(v[3],X,y,W-X,Y-y);p(d.querySelector('u'),x,y,X-x,Y-y);
 const bas=(y+Y)/2<H*.5,cx=Math.max(34,Math.min(W-34,(x+X)/2)),e=d.querySelector('em'),b=d.querySelector('.bu');e.textContent=bas?'👆':'👇';e.className=bas?'h':'b';e.style.left=cx+'px';e.style.top=(bas?Y+4:y-70)+'px';
 const w=Math.min(340,W-28);b.style.width=w+'px';b.style.left=Math.max(14,Math.min(W-w-14,cx-w/2))+'px';const h=b.offsetHeight;b.style.top=(bas?Math.min(H-h-10,Y+76):Math.max(10,y-78-h))+'px';d.classList.add('ok');return true;
}
let actif=null;
function arreter(){if(!actif)return;clearInterval(actif.i);document.removeEventListener('click',actif.c,true);removeEventListener('keydown',actif.k,true);actif.d.remove();actif=null}

/* un seul doigt, par exemple sur le bouton d'inscription ; il part dès que l'on touche l'écran */
window.dlDoigt=(ou,texte)=>{
 arreter();const c=$(ou);if(!visible(c))return;c.scrollIntoView({block:'center'});const d=calque();d.className='seul';d.querySelector('.bu').innerHTML='<p></p>';d.querySelector('p').textContent=texte;
 actif={d,i:setInterval(()=>{if(!placer(d,c))arreter()},120),c:()=>setTimeout(arreter,0),k:()=>arreter()};document.addEventListener('click',actif.c,true);addEventListener('keydown',actif.k,true);placer(d,c);
};

/* ---------- la visite ---------- */
function visite(){
 arreter();if($('#dlTuto'))return;const nom=(()=>{try{return onlineProfile&&onlineProfile.display_name||''}catch(e){return ''}})();
 const d=document.createElement('div');d.id='dlTuto';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML='<div class="in"><b class="gros" aria-hidden="true">👋</b><h2><span>Bienvenue</span> <i translate="no"></i></h2><p>Suis le doigt : je te montre le jeu.</p><p class="tps">⏱️ <span>Ça prend seulement 30 secondes.</span></p><button type="button" class="ok">C’est parti !</button><button type="button" class="lien">Passer</button></div>';
 d.querySelector('i').textContent=nom?nom+' !':'!';d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;d.remove();if(b.classList.contains('ok'))suivre(0)});document.body.append(d);d.querySelector('.ok').focus({preventScroll:true});
}
function suivre(n){
 arreter();if(n>=ETAPES.length)return bravo();const E=ETAPES[n];
 if(E.page&&!$('#'+E.page+'.active'))navigateTo(E.page);
 const d=calque();d.querySelector('.bu').innerHTML=`<div class="ba"><i style="width:${(n+1)/ETAPES.length*100}%"></i></div><p>${E.t}</p><div class="pi"><button type="button" class="pa">Passer</button><button type="button" class="su"><span>Suivant</span></button></div>`;
 let cible=null,vide=0,bouge=false;
 const suite=()=>{const k=n+1;arreter();setTimeout(()=>{if(!actif)suivre(k)},E.clic?450:80)};
 const pas=()=>{const l=E.ou.split(',').map($).find(visible);if(!l){d.classList.remove('ok');if(++vide>25)suite();return}
  if(cible!==l){cible=l;bouge=false}if(!bouge){bouge=true;const r=l.getBoundingClientRect();if(!l.closest('#bottomNav')&&(r.top<70||r.bottom>innerHeight-110))l.scrollIntoView({block:'center'})}placer(d,l)};
 actif={d,i:setInterval(pas,100),k:e=>{if(e.key==='Escape')arreter()},c:e=>{
  if(e.target.closest('.pa')){e.preventDefault();e.stopPropagation();return arreter()}
  /* le gros bouton fait la même chose que toucher l'endroit montré */
  if(e.target.closest('.su')){e.preventDefault();e.stopPropagation();if(E.clic&&cible){const c=cible;suite();c.click()}else suite();return}
  if(cible&&cible.contains(e.target)&&E.clic)return suite();
  e.preventDefault();e.stopPropagation()}};
 document.addEventListener('click',actif.c,true);addEventListener('keydown',actif.k,true);pas();
}
function bravo(){try{dlVolts.toast('🎉',window.dlI18n?dlI18n.t('Bravo, tu connais le jeu. Amuse-toi bien !'):'Bravo, tu connais le jeu. Amuse-toi bien !')}catch(e){}}
window.dlTuto=visite;

document.head.insertAdjacentHTML('beforeend',`<style>
#dlTuto,#dlEssai{position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;padding:18px;background:#05011dd9;overflow:auto;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
:is(#dlTuto,#dlEssai) .in{width:min(400px,100%);box-sizing:border-box;display:flex;flex-direction:column;gap:12px;padding:24px 20px 16px;border-radius:30px;background:linear-gradient(170deg,#5a1fd6,#150744);border:3px solid #ffd36b;box-shadow:0 24px 60px #000c;text-align:center;animation:dltu .35s cubic-bezier(.3,1.4,.5,1)}@keyframes dltu{from{transform:translateY(24px) scale(.94);opacity:0}}
:is(#dlTuto,#dlEssai) .gros{font-size:66px;line-height:1}:is(#dlTuto,#dlEssai) h2{margin:0;font-size:25px;line-height:1.2;font-weight:900;color:#fff;-webkit-text-fill-color:#fff}:is(#dlTuto,#dlEssai) h2 i{font-style:normal}:is(#dlTuto,#dlEssai) p{margin:0;font-size:16px;line-height:1.45;font-weight:700;color:#eae1ff;-webkit-text-fill-color:#eae1ff}
#dlTuto .tps{padding:11px;border-radius:18px;background:#ffd36b;font-weight:900}#dlTuto .tps,#dlTuto .tps span{color:#2a1400;-webkit-text-fill-color:#2a1400}
:is(#dlTuto,#dlEssai) button{font:900 17px system-ui,sans-serif;border:0;cursor:pointer}:is(#dlTuto,#dlEssai) .ok{margin-top:4px;padding:17px;border-radius:24px;background:linear-gradient(180deg,#ffe27a,#ffab1f);color:#3a1200;-webkit-text-fill-color:#3a1200;box-shadow:0 5px 0 #c26700}:is(#dlTuto,#dlEssai) .lien{padding:9px;background:none;font-size:15px;color:#d9ccff;-webkit-text-fill-color:#d9ccff}
#dlEssai .li{display:grid;gap:8px}#dlEssai .li p{display:grid;grid-template-columns:42px 1fr;gap:10px;align-items:center;padding:9px 12px;border-radius:16px;background:#ffffff1a;text-align:left}#dlEssai .li b{font-size:25px;text-align:center}
#dlGuide{position:fixed;inset:0;z-index:2147483500;pointer-events:none;opacity:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}#dlGuide.ok{opacity:1}
#dlGuide s{position:absolute;background:#05011dbd;pointer-events:auto}#dlGuide.seul s{background:#05011d8c;pointer-events:none}
#dlGuide u{position:absolute;box-sizing:border-box;border:4px solid #ffd36b;border-radius:18px;box-shadow:0 0 0 3px #ffd36b55,0 0 26px #ffd36b;animation:dlgc 1.1s ease-in-out infinite}@keyframes dlgc{50%{box-shadow:0 0 0 11px #ffd36b22,0 0 34px #ffd36b}}
#dlGuide em{position:absolute;width:60px;margin-left:-30px;text-align:center;font-style:normal;font-size:54px;line-height:66px;filter:drop-shadow(0 5px 5px #000a)}#dlGuide em.h{animation:dlgh .75s ease-in-out infinite alternate}#dlGuide em.b{animation:dlgb .75s ease-in-out infinite alternate}@keyframes dlgh{to{transform:translateY(13px)}}@keyframes dlgb{to{transform:translateY(-13px)}}
#dlGuide .bu{position:absolute;box-sizing:border-box;padding:14px 14px 12px;border-radius:24px;background:#fff;box-shadow:0 14px 34px #000a;pointer-events:auto}#dlGuide .bu p{margin:0;text-align:center;font-size:18px;line-height:1.35;font-weight:900;color:#22094f;-webkit-text-fill-color:#22094f}
#dlGuide .ba{height:7px;margin-bottom:11px;border-radius:5px;background:#e6dcff;overflow:hidden}#dlGuide .ba i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#8842ff,#ff4d9d)}
#dlGuide .pi{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px}#dlGuide .pi button{border:0;cursor:pointer;font:800 15px system-ui,sans-serif}#dlGuide .pa{padding:10px 8px;background:none;color:#6b5b91;-webkit-text-fill-color:#6b5b91}#dlGuide .su{padding:12px 20px;border-radius:18px;background:linear-gradient(180deg,#ffe27a,#ffab1f);color:#3a1200;-webkit-text-fill-color:#3a1200;box-shadow:0 4px 0 #c26700}
@media(prefers-reduced-motion:reduce){#dlGuide em,#dlGuide u,#dlTuto .in,#dlEssai .in{animation:none!important}}
</style>`);
/* dans les paramètres : revoir la visite */
const carte=$('#settings .content-card');
if(carte){const r=document.createElement('div');r.className='setting-row';r.innerHTML='<div><strong>Visite du jeu</strong><small>Revois les explications du début.</small></div><button type="button" class="st-login dl-revoir">Revoir la visite</button>';r.querySelector('button').onclick=visite;const a=$('.dl-zoom-set');(a?a.closest('.setting-row'):carte.lastElementChild).after(r)}
})();
