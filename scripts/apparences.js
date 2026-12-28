/* DUELIT : les apparences (fond et couleurs) et les images des jeux.
   Deux achats séparés, que l'on mélange comme on veut. Clair, Sombre, les fêtes et les images normales restent gratuits. */
(()=>{
'use strict';
const T=s=>{try{return window.dlI18n?dlI18n.t(s):s}catch(e){return s}},H=document.documentElement;
/* clé, nom, base claire ou sombre, couleur du haut de l'écran */
const APP=[['rose','Rose bonbon','light','#ff9fce'],['neon','Néon','dark','#0a0426'],['lave','Volcan','dark','#160404'],['galaxie','Galaxie','dark','#050218'],['pixel','Rétro pixel','light','#5cc6ff'],['or','Or royal','dark','#17130d']];
const IMG=[['pastel','Pastel doux'],['aquarelle','Aquarelle'],['dessin','Dessin animé'],['nuit','Lumière de nuit'],['pixel','Rétro pixel']];
const lire=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},ecrire=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}};
const V=()=>window.dlVolts,debut=Date.now();
let app=APP.some(x=>x[0]===lire('duelit-app'))?lire('duelit-app'):'',img=IMG.some(x=>x[0]===lire('duelit-img'))?lire('duelit-img'):'';
/* sans compte connecté, un achat ne peut pas être vérifié : on attend un peu, puis on revient à l'apparence normale */
const permis=item=>{const v=V();if(v&&v.a(item))return true;if(v&&v.connecte())return !v.pret;return Date.now()-debut<9000};
const on=()=>!!app&&permis('app:'+app),fiche=()=>APP.find(x=>x[0]===app);
let fondEl=null,vuApp=null,vuImg=null;

/* ---------- le décor ---------- */
function poser(){
 const k=on()?app:'';
 if(k!==vuApp){vuApp=k;H.classList.toggle('dl-app',!!k);k?H.setAttribute('data-app',k):H.removeAttribute('data-app');
  if(k&&!fondEl){fondEl=document.createElement('div');fondEl.id='dlAppBg';fondEl.setAttribute('aria-hidden','true');document.body.prepend(fondEl)}
  if(!k&&fondEl){fondEl.remove();fondEl=null}
  if(fondEl)fondEl.style.backgroundImage=`url("${new URL('images/apparences/'+k+'.webp',document.baseURI).href}")`;
  if(k)try{window.dlFest&&dlFest.on()&&dlFest.off()}catch(e){}
  try{updateEffectiveTheme()}catch(e){}}
 if(k){const m=document.getElementById('duelitThemeColor'),c=fiche()[3];if(m&&m.getAttribute('content')!==c)m.setAttribute('content',c);H.style.setProperty('--app-haut',c)}
 const i=img&&permis('img:'+img)?img:'';if(i!==vuImg){vuImg=i;document.querySelectorAll('img').forEach(habiller)}
}
/* ---------- les images des jeux : chaque vignette est remplacée par la même, dans le style choisi ---------- */
const SRC=/images\/(?:vignettes|styles\/[a-z]+)\/([a-z0-9-]+)\.(webp|jpg)$/;
function habiller(e){
 if(e.closest&&e.closest('.dl-vrai'))return;const s=e.getAttribute('src')||'',m=SRC.exec(s);if(!m)return;
 if(/images\/vignettes\//.test(s))e.dataset.vraie=s;const v=e.dataset.vraie;if(!v)return;
 const but=vuImg?s.slice(0,m.index)+'images/styles/'+vuImg+'/'+m[1]+'.webp':v;if(but!==s)e.setAttribute('src',but);
}
new MutationObserver(l=>{if(!vuImg)return;for(const m of l){if(m.type==='attributes')habiller(m.target);else for(const n of m.addedNodes)if(n.nodeType===1){if(n.tagName==='IMG')habiller(n);else n.querySelectorAll('img').forEach(habiller)}}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});

/* ---------- choisir ---------- */
const garder=o=>{try{if(V()&&V().connecte())duelSupabase.auth.updateUser({data:o}).catch(()=>{})}catch(e){}};
function mettreApp(k){app=k;ecrire('duelit-app',k);garder({app:k});poser();try{updateEffectiveTheme()}catch(e){}poser()}
function mettreImg(k){img=k;ecrire('duelit-img',k);garder({img:k});poser()}
const off=()=>{if(app)mettreApp('')};
const EX=['duel-kart','echecs','bowling','mini-foot'];
const vueApp=k=>`<img class="ap" src="images/apparences/${k}-petit.webp" alt="" loading="lazy" decoding="async">`;
const vueImg=k=>`<i class="q4 dl-vrai">${EX.map(n=>`<img src="images/${k?'styles/'+k:'vignettes'}/${n}.webp" alt="" loading="lazy" decoding="async">`).join('')}</i>`;

/* ---------- le rayon « Style » de la boutique ---------- */
let rayon='app';
const mis=x=>x?'<b class="mis">✓ <span>Utilisé</span></b>':'';
function boutique(carte){
 const s=`<div class="sous">${[['app','🎨','Apparences'],['img','🖼️','Images des jeux']].map(([k,i,n])=>`<button type="button" data-style="${k}" aria-pressed="${rayon===k}">${i} <span>${n}</span></button>`).join('')}</div>`;
 if(rayon==='app')return s+`<p>Le fond et les couleurs de l’application. Les images des jeux ne changent pas.</p><div class="cas p2 sty">${APP.map(([k,n])=>carte('app:'+k,vueApp(k)+mis(on()&&app===k),n,`data-app="${k}"`)).join('')}</div>${on()?'<button type="button" class="ligne" data-app=""><i>↩️</i><span><strong>Apparence normale</strong><small>Clair ou Sombre, gratuit.</small></span></button>':''}`;
 return s+`<p>Le dessin des images de tous les jeux. Ça marche avec toutes les apparences.</p><div class="cas p2 sty"><button type="button" class="ca com acquis" data-img=""><span class="im">${vueImg('')}${mis(!vuImg)}</span><small>Gratuit</small><strong>Images normales</strong></button>${IMG.map(([k,n])=>carte('img:'+k,vueImg(k)+mis(vuImg===k),n,`data-img="${k}"`)).join('')}</div>`;
}
async function clic(s,acheter){
 if(s.style){rayon=s.style;document.querySelector('#dlShop .corps').scrollTop=0;return true}
 if(s.app!==undefined){const k=s.app;if(k&&!await acheter('app:'+k,vueApp(k),APP.find(x=>x[0]===k)[1],'Ta nouvelle apparence est mise !'))return false;mettreApp(k);return true}
 const k=s.img;if(k&&!await acheter('img:'+k,vueImg(k),IMG.find(x=>x[0]===k)[1],'Les images des jeux ont changé !'))return false;mettreImg(k);return true;
}
/* ---------- dans les réglages : seulement ce qui est à toi, et un bouton vers la boutique ---------- */
function reglage(){
 const v=V();if(!v)return '';const A=APP.filter(x=>v.a('app:'+x[0])),I=IMG.filter(x=>v.a('img:'+x[0]));
 return A.map(([k,n])=>`<button type="button" data-app="${k}" aria-pressed="${on()&&app===k}"><span class="pv pv-ap" style="background-image:url(images/apparences/${k}-petit.webp)"></span><em>${n}</em></button>`).join('')+`<button type="button" data-style="app"><span class="pv pv-plus">🎨</span><em>Voir plus</em></button><p class="ti">Images des jeux</p><button type="button" data-img="" aria-pressed="${!vuImg}">${vueImg('')}<em>Images normales</em></button>${I.map(([k,n])=>`<button type="button" data-img="${k}" aria-pressed="${vuImg===k}">${vueImg(k)}<em>${n}</em></button>`).join('')}<button type="button" data-style="img"><span class="pv pv-plus">🖼️</span><em>Voir plus</em></button>`;
}
function clicReglage(d,fini){if(d.style){rayon=d.style;return V()&&V().ouvrir('style')}if(d.app!==undefined)mettreApp(d.app);else mettreImg(d.img);fini&&fini()}
/* le choix est gardé avec le compte */
function compte(m){if(typeof m.app==='string'&&m.app!==app&&(!m.app||APP.some(x=>x[0]===m.app))){app=m.app;ecrire('duelit-app',app)}if(typeof m.img==='string'&&m.img!==img&&(!m.img||IMG.some(x=>x[0]===m.img))){img=m.img;ecrire('duelit-img',img)}}
window.dlApp={on,base:()=>fiche()[2],off,verifier:poser,boutique,clic,reglage,clicReglage,compte,get app(){return on()?app:''},get img(){return vuImg||''}};
poser();setTimeout(poser,9200);
})();
