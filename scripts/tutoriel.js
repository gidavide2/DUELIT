/* ===== DUELIT : la petite visite pour ceux qui découvrent le jeu ===== */
(()=>{
'use strict';
const CLE='duelit-tuto',vu=()=>{try{return localStorage.getItem(CLE)}catch(e){return '1'}},garde=()=>{try{localStorage.setItem(CLE,'1')}catch(e){}};
const tuiles=(n,k)=>`<span class="ec" style="--n:${n}">${Array.from({length:k},(_,i)=>`<i style="background:${['#ff4d8d','#2f9bff','#ffb31f','#12c97a','#9b5cff','#ff7a3a','#19c5d8','#ff5252','#5b7cff'][i%9]}"></i>`).join('')}</span>`;
const zoom=()=>document.documentElement.dataset.dlzoom==='out'?'out':'in',logo=()=>document.documentElement.dataset.ic||'duelit';
const choix=(nom,l,cur)=>`<div class="ch" data-nom="${nom}">${l.map(([v,im,t])=>`<button type="button" data-v="${v}" aria-pressed="${v===cur}">${im}<span>${t}</span></button>`).join('')}</div>`;
const PAGES=[
 ()=>`<div class="gros" aria-hidden="true">👋</div><h2>Bienvenue sur DUELIT !</h2><p>Voici ce que tu peux régler. Ça prend une minute, et tu peux tout changer plus tard.</p>`,
 ()=>`<h2>Plus ou moins de jeux à l’écran</h2><p>Choisis ce que tu préfères. Tu peux aussi pincer l’accueil avec deux doigts.</p>${choix('zoom',[['in',tuiles(2,4),'Grands'],['out',tuiles(3,9),'Petits']],zoom())}`,
 ()=>{const s=document.getElementById('themeSelect'),l=s?[...s.options].filter(o=>/^(light|dark|auto|system)$/.test(o.value)):[];const O=l.length?l.map(o=>[o.value,o.value==='light'?'☀️':o.value==='dark'?'🌙':'🌗',o.textContent]):[['light','☀️','Clair'],['dark','🌙','Sombre']];return `<h2>Clair ou sombre ?</h2><p>Touche un mode : l’écran change tout de suite. Le bouton est aussi en haut de l’accueil.</p>${choix('theme',O.map(([a,b,c])=>[a,`<b class="em">${b}</b>`,c]),s&&s.value)}`},
 ()=>{const L=['iconChoiceDuelit','iconChoiceOriginal','iconChoiceTexte'].map(id=>document.getElementById(id));return `<h2>Choisis ton logo</h2><p>C’est le logo affiché dans le jeu. Celui du téléphone se change dans les paramètres.</p>${choix('logo',[['duelit','DUELIT'],['original','Original'],['texte','Texte']].map(([v,t],i)=>{const im=L[i]&&L[i].querySelector('img');return [v,im?`<img alt="" src="${im.getAttribute('src')}">`:'<b class="em">⚡</b>',(L[i]&&(L[i].querySelector('strong,b,span')||{}).textContent||t).trim()]}),logo())}`},
 ()=>`<h2>Pendant une partie</h2><div class="li"><p><b>⚙️</b><span>Ce bouton règle la musique et les bruits.</span></p><p><b>🌍</b><span>« En ligne » : joue avec un ami grâce à un code, ou au hasard.</span></p><p><b>🤖</b><span>Seul ? Joue contre le robot.</span></p></div>`,
 ()=>`<h2>Ton profil et la boutique</h2><div class="li"><p><b>😎</b><span>Dans « Profil », choisis ton personnage et ajoute tes amis.</span></p><p><b>⚡</b><span>Gagne des Volts en jouant en ligne et dépense-les dans la boutique.</span></p><p><b>🔧</b><span>Dans « Paramètres » : la langue, la qualité des images, le son et cette visite.</span></p></div>`];
let ouvert=null;
function ouvrir(){
 if(ouvert)return;let i=0;const d=ouvert=document.createElement('div');d.id='dlTuto';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 const fini=()=>{garde();removeEventListener('keydown',esc);d.remove();ouvert=null},esc=e=>{if(e.key==='Escape')fini()};
 const dessine=()=>{d.innerHTML=`<div class="in"><div class="pas" aria-hidden="true">${PAGES.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><div class="pg">${PAGES[i]()}</div><div class="bas">${i?'<button type="button" class="av" data-p="-1">Retour</button>':'<button type="button" class="av" data-fin>Passer</button>'}<button type="button" class="ok" ${i<PAGES.length-1?'data-p="1"':'data-fin'}>${i<PAGES.length-1?'Suivant':'C’est parti !'}</button></div></div>`};
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('fin' in b.dataset)return fini();if(b.dataset.p){i+=+b.dataset.p;return dessine()}
  const c=b.closest('.ch');if(!c)return;const v=b.dataset.v;
  if(c.dataset.nom==='zoom')document.querySelector(`.dl-zoom-set [data-z="${v}"]`)?.click();
  if(c.dataset.nom==='theme'){const s=document.getElementById('themeSelect');if(s)s.value=v;window.applyTheme&&applyTheme(v)}
  if(c.dataset.nom==='logo')window.selectAppIcon&&selectAppIcon(v);
  c.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 addEventListener('keydown',esc);dessine();document.body.append(d)}
window.dlTuto=ouvrir;
document.head.insertAdjacentHTML('beforeend',`<style>
#dlTuto{position:fixed;inset:0;z-index:2147480000;display:grid;place-items:center;padding:18px;background:#05011dcc;overflow:auto}
#dlTuto .in{width:min(430px,100%);display:flex;flex-direction:column;gap:14px;padding:20px 18px 18px;border-radius:28px;background:linear-gradient(170deg,#3b16a8,#150744);border:2px solid #ffd36b;box-shadow:0 24px 60px #000c;color:#fff;font-weight:700;text-align:center;animation:dltu .3s cubic-bezier(.3,1.4,.5,1)}@keyframes dltu{from{transform:translateY(24px) scale(.96);opacity:0}}
#dlTuto .pas{display:flex;gap:6px}#dlTuto .pas i{flex:1;height:6px;border-radius:4px;background:#ffffff33}#dlTuto .pas .on{background:#ffd36b}
#dlTuto .pg{min-height:270px;display:flex;flex-direction:column;justify-content:center;gap:12px}
#dlTuto h2{margin:0;font-size:23px;line-height:1.2;color:#fff;-webkit-text-fill-color:#fff}#dlTuto p{margin:0;font-size:15px;line-height:1.45;color:#e6dcff;-webkit-text-fill-color:#e6dcff}#dlTuto .gros{font-size:74px;line-height:1}
#dlTuto .ch{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:10px;margin-top:6px}
#dlTuto .ch button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:9px;min-height:126px;padding:12px 6px;border-radius:20px;border:3px solid #ffffff30;background:#ffffff14;color:#fff;-webkit-text-fill-color:#fff;font:inherit;font-weight:850;font-size:14px;cursor:pointer}
#dlTuto .ch button[aria-pressed=true]{border-color:#ffd36b;background:#ffd36b2e}#dlTuto .ch img{width:70px;height:70px;object-fit:contain;border-radius:16px}#dlTuto .em{font-size:46px;line-height:70px}
#dlTuto .ec{width:62px;height:78px;padding:6px;border-radius:12px;background:#0a0326;border:2px solid #ffffff55;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:4px;align-content:start}#dlTuto .ec i{aspect-ratio:1;border-radius:5px}
#dlTuto .li{display:grid;gap:10px;text-align:left}#dlTuto .li p{display:grid;grid-template-columns:44px 1fr;gap:10px;align-items:center;padding:10px;border-radius:16px;background:#ffffff14}#dlTuto .li b{font-size:28px;text-align:center}
#dlTuto .bas{display:grid;grid-template-columns:auto 1fr;gap:10px}#dlTuto .bas button{border:0;border-radius:20px;padding:15px 20px;font:inherit;font-weight:900;font-size:16px;cursor:pointer}#dlTuto .av{background:#ffffff22;color:#fff;-webkit-text-fill-color:#fff}#dlTuto .ok{background:linear-gradient(180deg,#ffe27a,#ffab1f);color:#3a1200;-webkit-text-fill-color:#3a1200;box-shadow:0 4px 0 #c26700}
@media(max-height:560px){#dlTuto .pg{min-height:0}#dlTuto .gros{font-size:44px}}
</style>`);
/* dans les paramètres : revoir la visite */
const carte=document.querySelector('#settings .content-card');
if(carte){const r=document.createElement('div');r.className='setting-row';r.innerHTML='<div><strong>Visite du jeu</strong><small>Revois les explications du début.</small></div><button type="button" class="st-login dl-revoir">Revoir la visite</button>';r.querySelector('button').onclick=ouvrir;const a=document.querySelector('.dl-zoom-set');(a?a.closest('.setting-row'):carte.lastElementChild).after(r)}
/* une seule fois, quand l'accueil est prêt et que rien d'autre n'est ouvert */
if(!vu()){let calme=0;const t=setInterval(()=>{if(vu())return clearInterval(t);const libre=(!window.dlLoad||!dlLoad.on)&&document.querySelector('#home.active')&&![...document.querySelectorAll('#dlBienvenue,#dlFen,[role=dialog]')].some(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden')&&!document.hidden;let att=false;try{att=!!duelProfileAuthenticated&&!(onlineProfile&&onlineProfile.username)}catch(e){}
 calme=libre&&!att?calme+1:0;if(calme>4){clearInterval(t);ouvrir()}},400)}
})();
