/* DUELIT : toutes les configurations en trois onglets, comme Imposteur et Mini Foot */
(()=>{if(window.__dlTabs)return;window.__dlTabs=1;
const all=(q,r=document)=>[...r.querySelectorAll(q)];
/* « Comment on gagne ? » se déplie au toucher quand la place manque */
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dlfit]:not([data-dlfit="0"]) .box.rules');if(!b)return;b.toggleAttribute('data-open')});
const has=(e,q)=>e.matches(q)||!!e.querySelector(q);
const ds=(e,k)=>e.querySelector('[data-set='+k+']');
// chaque écran : racine, bouton de départ, éléments à répartir, page d'un élément (0 jeu, 1 joueurs, 2 réglages, -1 toujours)
const DEF=[
 {id:'kit',root:'.scroll:has(>.khero)',go:r=>r.querySelector(':scope>.go[data-act=start]')||r.parentElement.querySelector(':scope>.go[data-act=start]'),items:r=>all(':scope>*',r),
  page:e=>e.matches('.kmode')?-1:e.matches('.khero')||has(e,'[data-act=n],[data-act=size],[data-act=draw],[data-act=cat],[data-act=level]')?0:has(e,'.fleet')?2:has(e,'input,.who,.nm')?1:has(e,'[data-act*=join],[data-act*=code]')?0:2},
 {id:'duno',fixed:1,root:'.lob',go:r=>r.querySelector(':scope>.go'),items:r=>all(':scope>.panel>*',r),
  page:e=>ds(e,'mode')?-1:ds(e,'count')||ds(e,'level')?0:ds(e,'avatar')||has(e,'input[type=text],input:not([type]),.avs')?1:2},
 {id:'skip',fixed:1,root:'.menu:has(>[data-act=start])',go:r=>r.querySelector(':scope>[data-act=start]'),items:r=>all(':scope>:not([data-act=start]):not([data-act=exit])',r),
  page:e=>ds(e,'mode')?-1:e.matches('.fan,h1,.tag')||ds(e,'count')||ds(e,'level')?0:has(e,'input[type=text],input:not([type])')?1:2},
 {id:'ttt',fixed:1,root:'#ticTacToe',go:r=>r.querySelector('.ttt-start-button'),items:r=>all(':scope>.gk-hero,.ttt-settings>*',r),boxes:'.ttt-settings',
  page:e=>has(e,'#tttModeCards')?-1:e.matches('.gk-hero')||has(e,'#tttOnlinePanel,#tttDifficultyWrap')?0:has(e,'#tttLocalPlayersWrap,#tttSymbolWrap,.ttt-colors,#tttPlayer1Name')||e.matches('.ttt-colors')?1:2},
 {id:'c4',fixed:1,root:'#connectFour',go:r=>r.querySelector('#c4StartButton'),items:r=>all(':scope>.gk-hero,.c4-config-card>:not(#c4StartButton)',r),boxes:'.c4-config-card',
  page:e=>e.matches('.c4-mode-picker')?-1:e.matches('.gk-hero,#c4OnlinePanel,#c4DifficultyWrap,#c4Target,.dl-chips')?0:e.matches('#c4LocalNames,.c4-colors')?1:2,labels:true},
 {id:'db',fixed:1,root:'#dbSetup',go:r=>r.querySelector('#dbLocalStart'),items:r=>all(':scope>:not(.db-controls):not(#dbLocalStart),.db-controls>*',r).concat(all(':scope>.gk-hero',r.parentElement)),boxes:'.db-controls',
  page:e=>e.matches('.db-mode-picker')?-1:has(e,'.db-mode-picker,#dbOnlinePanel,#dbDifficulty,#dbVariant,#dbSize')||e.matches('.gk-hero,.db-mode-picker,#dbOnlinePanel')?0:has(e,'#dbP1,#dbP2,input[type=text]')||e.matches('#dbP1Wrap,#dbP2Wrap')?1:2},
 {id:'bid',fixed:1,root:'#setup',go:r=>r.querySelector('.setup-actions .cta'),items:r=>all(':scope>:not(.back):not(h2):not(.setup-card),.setup-card>:not(.setup-actions),.setup-actions>:not(.cta)',r).concat(all(':scope>#unoFriendsNotice,:scope>#botDifficultyWrap',r)),boxes:'.setup-card:not(#unoFriendsNotice):not(#botDifficultyWrap)',
  page:(e,r)=>{if(has(e,'#localModeCard'))return -1;if(e.parentElement===r)return 0;if(e.closest('.setup-actions'))return e.matches('.secondary')?-2:2;const s=e.parentElement,k=[...s.children],i=k.indexOf(e),b=k.findIndex(x=>x.matches('#budget'));return e.closest('#botDifficultyWrap,#unoFriendsNotice')?0:b>0&&i<b-1?1:2}}
];
const tab={};
const HOME='<button type="button" data-home aria-label="Accueil" title="Accueil">🏠</button>';
/* quitter la configuration et revenir à l'accueil, depuis n'importe quel jeu */
function goHome(id){
 if(window.parent!==window){const x=document.querySelector('[data-act=exit]')||document.querySelector('.top [data-act=quit],[data-act=quit]');if(x)x.click();window.parent.postMessage('duelit:home','*');return}
 if(id==='db')window.closeDuelitBoardGame&&window.closeDuelitBoardGame();
 else{const s={ttt:'#ticTacToe>button.back',c4:'#connectFour>button.back',bid:'#setup>button.back'}[id];const b=s&&document.querySelector(s);b&&b.click()}
 setTimeout(()=>window.navigateTo('home'),60);
}
if(window.parent===window)addEventListener('message',e=>{if(e.data!=='duelit:home')return;
 document.querySelectorAll('iframe[srcdoc]').forEach(f=>{if(f.contentWindow===e.source||f.getClientRects().length)f.removeAttribute('srcdoc')});setTimeout(()=>window.navigateTo('home'),60)});
const set=(e,k,v)=>{if(v){if(!e.hasAttribute(k))e.setAttribute(k,'')}else if(e.hasAttribute(k))e.removeAttribute(k)};
const seen=e=>e.getClientRects().length>0;
const plans={};
const BAR=92;
/* hauteur réellement occupée par les éléments montrés */
function bottom(r,items){
 let off=scrollY;for(let p=r;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement)off+=p.scrollTop;
 return Math.max(0,...items.filter(seen).map(e=>e.getBoundingClientRect().bottom))+off;
}
/* tout sur un écran si possible ; sinon on remplit chaque page avant d'en ouvrir une autre */
function choose(d,r,go,items,pg){
 const a=ranger(d,r,go,items,pg);if(a.pages.length<4||!pg.includes(-1))return a;
 /* trop de pages : « Comment jouer ? » n'est montré que sur la première, les autres ont plus de place */
 const b=ranger(d,r,go,items,pg.map(v=>v===-1?-.5:v));return b.pages.length<a.pages.length?b:ranger(d,r,go,items,pg);
}
function ranger(d,r,go,items,pg){
 const free=items.map((e,i)=>pg[i]>-1?i:-1).filter(i=>i>=0);
 const show=set_=>{items.forEach((e,i)=>set(e,'data-dloff',pg[i]===-2||pg[i]>-1&&!set_.has(i)));
  if(d.boxes)all(d.boxes,r).forEach(box=>set(box,'data-dlempty',![...box.children].some(c=>c!==go&&!c.classList.contains('dl-tabbar')&&!c.matches('.setup-actions')&&seen(c))));
  return bottom(r,items)<=innerHeight-BAR};
 set(go,'data-dlgo',true);
 for(const lv of [0,1,2]){r.setAttribute('data-dlfit',lv);if(show(new Set(free)))return {pages:[free],lv,pg}}
 r.setAttribute('data-dlfit',1);
 /* dans l'ordre jeu, joueurs, réglages ; un titre reste avec ce qu'il annonce */
 const units=[];let hold=[];
 for(const p of [-.5,0,1,2])for(const i of free)if(pg[i]===p){hold.push(i);if(!items[i].matches('.field-label')){units.push(hold);hold=[]}}
 if(hold.length)units.push(hold);
 const pages=[[]];
 for(const u of units){const cur=pages[pages.length-1];
  if(cur.length&&!show(new Set(cur.concat(u)))&&u.some(i=>!items[i].hidden&&items[i].textContent.trim()))pages.push(u.slice());else cur.push(...u)}
 return {pages,lv:1,pg};
}
/* ⭐ Classique : un seul bouton remet toutes les vraies règles */
const $i=id=>document.getElementById(id),val=(id,v)=>{const e=$i(id);if(!e||e.value===v)return;e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))};
const montre=id=>{const e=$i(id);return !!e&&e.style.display!=='none'};
const CLQ={
 c4:{ou:r=>r.querySelector('.c4-mode-picker'),ok:()=>$i('c4Target').value==='4',mettre:()=>val('c4Target','4')},
 db:{ou:r=>r.querySelector('.db-mode-picker'),ok:()=>(!montre('dbVariantWrap')||$i('dbVariant').value==='standard')&&(!montre('dbSizeWrap')||$i('dbSize').value==='5')&&(!montre('dbMandatoryWrap')||$i('dbMandatoryCapture').checked),
  mettre(){val('dbVariant','standard');val('dbSize','5');const m=$i('dbMandatoryCapture');if(montre('dbMandatoryWrap')&&!m.checked)m.click()}},
 ttt:{ou:r=>$i('tttModeCards'),ok:()=>true,mettre(){}},
 bid:{ou:r=>$i('localModeCard').parentElement,
  ok:()=>$i('budget').value==='50'&&$i('manualChoice').classList.contains('selected')&&$i('itemLimit').value==='5'&&$i('timerOnChoice').classList.contains('selected')&&$i('gameDuration').value==='10'&&$i('itemCount').value==='10',
  mettre(){window.setLimitMode('manual');window.setTimerMode(true);for(const [k,v] of [['budget','50'],['itemLimit','5'],['gameDuration','10'],['itemCount','10']]){const e=$i(k);if(e.value!==v){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}}}
};
const pareil=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const trier=o=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]])):o;
const jeuOk=()=>{const c=window.dlClassique,p=c.P(),v=c.val();return Object.keys(v).every(k=>pareil(trier(p[k]),trier(v[k])))};
function classique(ou,ok,mettre){
 if(!ou||!ou.parentElement)return;let b=ou.nextElementSibling;
 if(!b||!b.classList.contains('dl-clq')){
  ou.parentElement.querySelectorAll(':scope>.dl-clq').forEach(x=>x.remove());
  b=document.createElement('button');b.type='button';b.className='dl-clq';b.dataset.dlp='0';
  b.innerHTML='<i translate="no">⭐</i><span><strong>Classique</strong><small>Toutes les vraies règles en un clic</small></span><em translate="no" aria-hidden="true">✓</em>';ou.after(b);
  b.addEventListener('click',e=>{e.stopPropagation();if(b.getAttribute('aria-pressed')!=='true')b.__m();apply()});
 }
 b.__m=mettre;const v=String(!!ok());if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v);
}
function poserClassique(){
 if(window.dlClassique){
  let a=document.querySelector('.box:has([data-act=mode]),.modes,.lob .panel>div:has([data-set=mode]),.menu>.field:has([data-set=mode])');
  if(!a){const f=document.querySelector('.scroll>.box');a=f&&f.previousElementSibling;if(a&&a.classList.contains('dl-clq'))a=a.previousElementSibling}
  if(a)classique(a,jeuOk,()=>{const c=window.dlClassique;Object.assign(c.P(),c.val());c.maj()});return}
 for(const d of DEF){const c=CLQ[d.id],r=c&&document.querySelector(d.root);if(r&&seen(r))classique(c.ou(r),c.ok,c.mettre)}
}
function apply(){
 try{poserClassique()}catch(e){console.warn('DUELIT classique:',e)}
 document.querySelectorAll('.foot>.tabs').forEach(tl=>{if(tl.querySelector('[data-home]'))return;tl.insertAdjacentHTML('afterbegin',HOME);tl.firstElementChild.addEventListener('click',ev=>{ev.stopPropagation();goHome('foot')})});
 const live=new Set();
 for(const d of DEF){
  let r;try{r=document.querySelector(d.root)}catch(e){continue}
  const go=r&&d.go(r);if(!go){tab[d.id]=0;continue}
  let bar=go.previousElementSibling;if(!bar||!bar.classList.contains('dl-tabbar'))bar=null;
  const items=d.items(r).filter(e=>e!==go&&!e.classList.contains('dl-tabbar'));
 
  if(!seen(bar||r)&&!seen(r)){tab[d.id]=0;continue}
  const pg=items.map(e=>e.dataset.dlp?+e.dataset.dlp:d.page(e,r));
  if(d.labels)items.forEach((e,i)=>{if(e.matches('.field-label')&&items[i+1])pg[i]=pg[i+1];if(e.matches('.dl-chips')&&i)pg[i]=pg[i-1]});
  const typing=/^(INPUT|TEXTAREA)$/.test(document.activeElement&&document.activeElement.tagName)&&!/checkbox|radio|button/.test(document.activeElement.type);
  // on ne remesure que si l'écran a changé (sinon les animations repartiraient)
  const key=[innerWidth,innerHeight,document.documentElement.lang].concat(items.map((e,i)=>[pg[i],e.hidden,e.style.display,e.className,e.textContent.length,e.querySelectorAll('[hidden],[style*="display: none"]').length,[...e.querySelectorAll('img')].filter(x=>!x.complete).length].join('.'))).join('|');
  let plan=plans[d.id];
  if(!plan||(plan.key!==key&&!typing)){
   const sc=all('*',r).filter(e=>e.scrollLeft).map(e=>[e,e.scrollLeft]);
   plan=plans[d.id]=choose(d,r,go,items,pg);plan.key=key;sc.forEach(([e,x])=>e.scrollLeft=x)}
  set(go,'data-dlgo',true);if(r.getAttribute('data-dlfit')!==''+plan.lv)r.setAttribute('data-dlfit',plan.lv);
  const full=plan.pages.map((_,i)=>i);
  let t=tab[d.id]||0;if(t>=full.length)t=tab[d.id]=0;
  const on=new Set(plan.pages[t]);
  items.forEach((e,i)=>set(e,'data-dloff',plan.pg[i]===-2||plan.pg[i]>-1&&!on.has(i)));
  if(d.boxes)all(d.boxes,r).forEach(box=>set(box,'data-dlempty',![...box.children].some(c=>c!==go&&!c.classList.contains('dl-tabbar')&&!c.matches('.setup-actions')&&seen(c))));
  set(go,'data-dlgo',true);
  if(!bar){bar=document.createElement('div');bar.className='dl-tabbar';
   bar.innerHTML='<div class="dl-tabs" role="tablist"></div><button type="button" class="dl-next"></button>';
   if(d.fixed)bar.classList.add('dl-fixed');
   go.before(bar);
   bar.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('button');if(!b)return;if(b.dataset.home!==undefined){goHome(d.id);return}
    if(b.dataset.t!==undefined)tab[d.id]=+b.dataset.t;
    else{const f=bar.__full,i=f.indexOf(tab[d.id]||0);if(i<f.length-1)tab[d.id]=f[i+1];else{bar.nextElementSibling.click();return}}
    apply();for(let p=bar.parentElement;p;p=p.parentElement)if(p.scrollTop)p.scrollTop=0;scrollTo(0,0)})}
  bar.__full=full;
  const ico=[];plan.pages.forEach((p,i)=>{const n=p.length?pg[p[p.length-1]]:0;let c=['🎮','👥','⚙️'][n]||'🎮';if(ico.includes(c))c=['⚙️','👥','🎮','➕','🎨','🧩'].find(x=>!ico.includes(x))||String(i+1);ico.push(c)});
  const long=full.length>4,sig='h'+ico.join('')+':'+t;const tl=bar.firstChild;
  if(tl.dataset.sig!==sig){tl.dataset.sig=sig;tl.classList.toggle('cpt',long);tl.innerHTML=long?HOME+`<button type="button" class="prec" data-t="${Math.max(0,t-1)}" aria-label="Page précédente"${t?'':' disabled'}>‹</button><b translate="no">${t+1} / ${full.length}</b>`:HOME+(full.length>1?full:[]).map(p=>`<button type="button" role="tab" data-t="${p}" aria-selected="${p===t}">${ico[p]}</button>`).join('')}
  const n=bar.lastChild,last=t===full[full.length-1],want=last?go.textContent.trim():'Suivant';
  /* le jeu a-t-il lui-même caché son bouton (salon en ligne) ? */
  set(go,'data-dlgo',false);const off=go.hidden||getComputedStyle(go).display==='none';set(go,'data-dlgo',true);
  const nd=last&&off?'none':'';if(n.style.display!==nd)n.style.display=nd;
  if(n.dataset.want!==want){n.dataset.want=want;n.textContent=want;n.classList.toggle('longue',want.length>13)}
  if(n.disabled!==(last&&go.disabled))n.disabled=last&&go.disabled;
  live.add(bar);
 }
}
const css=document.createElement('style');css.id='dl-tabs-css';css.textContent=`
html body .dl-clq:not(#_):not(#_):not(#_):not(#_){grid-column:1/-1;display:flex;align-items:center;gap:12px;width:100%;max-width:100%;min-height:58px;margin:0 0 12px;padding:8px 14px;box-sizing:border-box;border:0;border-radius:18px;background:linear-gradient(#ffffff24,#ffffff12)!important;box-shadow:inset 0 0 0 2px #ffd85c99,0 6px 14px -8px #000a!important;color:#fff;backdrop-filter:none!important;font:inherit;text-align:left;cursor:pointer;text-transform:none;letter-spacing:0;flex:none}
html body .dl-clq:not(#_):not(#_):not(#_):not(#_) i{flex:none;font-size:26px;line-height:1;font-style:normal}
html body .dl-clq:not(#_):not(#_):not(#_):not(#_) span{flex:1;min-width:0;display:block;color:inherit;font-size:inherit}
html body .dl-clq:not(#_):not(#_):not(#_):not(#_) strong{display:block;font-weight:900;font-size:18px;line-height:1.15;color:inherit;-webkit-text-fill-color:currentColor}
html body .dl-clq:not(#_):not(#_):not(#_):not(#_) small{display:block;font-weight:700;font-size:13px;line-height:1.25;color:inherit;opacity:.92;margin-top:2px}
html body .dl-clq:not(#_):not(#_):not(#_):not(#_) em{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;box-shadow:inset 0 0 0 2px currentColor;font:900 17px/1 system-ui,sans-serif;color:transparent;opacity:.7}
html body .dl-clq[aria-pressed=true]:not(#_):not(#_):not(#_):not(#_){background:linear-gradient(#ffe07a,#ffb92e)!important;color:#3a2000!important;box-shadow:0 4px 0 #0004,inset 0 2px 0 #fff8!important}
html body .dl-clq[aria-pressed=true]:not(#_):not(#_):not(#_):not(#_) :is(span,strong,small){color:#3a2000!important;-webkit-text-fill-color:#3a2000!important;text-shadow:none!important}
html body .dl-clq[aria-pressed=true]:not(#_):not(#_):not(#_):not(#_) em{background:#3a2000;color:#ffe07a;opacity:1;box-shadow:none}
@media (min-width:900px) and (orientation:landscape){html body .scroll>.dl-clq:not(#_):not(#_):not(#_):not(#_):not(#_){grid-column:2;margin-bottom:14px}}
html body [data-dlfit="2"] .dl-clq:not(#_):not(#_):not(#_):not(#_){min-height:46px;padding-block:4px;margin-bottom:6px}
@media not all and (min-width:900px) and (min-height:500px) and (min-aspect-ratio:5/4){
html body [data-dlfit="1"] :is(.khero,.gk-hero,.hero):not(#_):not(#_){height:112px!important;min-height:0!important;max-height:112px!important;aspect-ratio:auto!important;overflow:hidden}
html body [data-dlfit="2"] :is(.khero,.gk-hero,.hero):not(#_):not(#_){height:66px!important;min-height:0!important;max-height:66px!important;aspect-ratio:auto!important;overflow:hidden}
html body [data-dlfit]:not([data-dlfit="0"]) :is(.khero,.gk-hero,.hero):not(#_) img{width:100%!important;height:100%!important;object-fit:cover!important}
html body [data-dlfit="2"] :is(.khero,.gk-hero,.hero):not(#_) p{display:none!important}
}
html body [data-dlfit]:not([data-dlfit="0"]) .box:not(#_){padding-block:8px!important;margin-block:6px!important}
html body [data-dlfit="2"] .box>label:not(#_){margin-bottom:4px!important}
html body [data-dlfit]:not([data-dlfit="0"]) .box.rules:not([data-open]) p:not(#_){display:none!important}
html body [data-dlfit]:not([data-dlfit="0"]) .box.rules>label:not(#_){cursor:pointer;margin:0!important}
html body [data-dlfit]:not([data-dlfit="0"]) .box.rules:not([data-open])>label::after{content:" ▾"}
html body [data-dlfit]:not([data-dlfit="0"]) :is(.seg button,.mode-card,.db-mode-card):not(#_){min-height:0!important;padding-top:7px!important;padding-bottom:7px!important}
html body [data-dlfit]:not([data-dlfit="0"]) .box.kmode:not(#_){padding:0!important}
html body [data-dlfit]:not([data-dlfit="0"]) .sw:not(#_){min-height:52px!important;padding-block:6px!important}
html body [data-dloff]:not(#_):not(#_):not(#_){display:none!important}
html body [data-dlgo]:not(#_):not(#_):not(#_){display:none!important}
html body #setup .mode-card.selected:not(#_):not(#_) :is(strong,.mode-icon){color:#1f055b!important;-webkit-text-fill-color:#1f055b!important}
html body [data-dlempty]:not(#_){background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important}
html body [data-dlempty]:not(#_)::before,html body [data-dlempty]:not(#_)::after{display:none!important}
html body .dl-tabbar.dl-fixed:not(#_){position:fixed;left:12px;right:12px;bottom:max(8px,env(safe-area-inset-bottom,0px));z-index:60;width:auto;max-width:540px;padding:6px 0;animation:none;transform:none}
@media (min-width:900px) and (min-height:500px) and (min-aspect-ratio:5/4){html body.kitcfg .dl-tabbar.dl-fixed:not(#_){left:calc(50% + 20px);right:auto;width:min(520px,calc(50% - 44px));margin:0}}
html body .dl-tabbar{grid-column:1/-1;display:flex;gap:10px;align-items:center;flex:none;width:min(560px,100%);margin:0 auto;padding:8px 0 calc(8px + env(safe-area-inset-bottom,0px));box-sizing:border-box}
html body .lob:has(.dl-tabbar),html body .menu:has(>.dl-tabbar){justify-content:flex-start;padding-bottom:96px}
html body .menu:has(>.dl-tabbar){margin-top:0;margin-bottom:0}
html body #app>.dl-tabbar{padding-inline:12px}
html body .scroll:has(>.dl-tabbar){display:flex;flex-direction:column;flex:1;min-height:0}
html body .scroll:has(>.dl-tabbar)>*{flex-shrink:0}
html body .scroll>.dl-tabbar{position:sticky;bottom:0;z-index:30;margin-top:auto;width:100%}
.dl-tabbar .dl-tabs{display:flex;gap:4px;padding:6px;border-radius:24px;background:#08032bd9;box-shadow:0 8px 18px -8px #000a}
.foot .tabs [data-home]{margin-right:4px}
.dl-tabbar .dl-tabs [data-home]{background:#ffffff14;margin-right:2px}
.dl-tabbar .dl-tabs button{width:42px;height:46px;border:0;border-radius:18px;background:transparent;font-size:22px;line-height:1;cursor:pointer;padding:0;margin:0;min-height:0;box-shadow:none;color:#fff}
.dl-tabbar .dl-tabs button[aria-selected=true]{background:#ffffff2e;box-shadow:inset 0 0 0 1px #ffffff40}
html body .dl-tabbar .dl-tabs{flex:0 1 auto;min-width:0}html body .dl-tabbar .dl-tabs button{flex:0 1 42px;min-width:26px}.dl-tabs.cpt b{display:grid;place-items:center;min-width:50px;padding:0 6px;color:#fff;font:900 15px system-ui,sans-serif;white-space:nowrap}.dl-tabs.cpt .prec{font-size:30px!important;font-weight:900;padding-bottom:5px!important}.dl-tabs.cpt .prec:disabled{opacity:.3}
html body .dl-tabbar .dl-next{flex:1 0 auto;min-width:112px;max-width:100%;padding:0 12px;white-space:nowrap;height:58px;margin:0;border:0;border-radius:24px;background:linear-gradient(#ffd85c,#ffb31f);color:#3a2000;font:900 18px/1.1 inherit;font-family:inherit;cursor:pointer;box-shadow:0 5px 0 #0005,0 12px 20px -8px #0008,inset 0 2px 0 #fff7}
html body .foot>.tabs{flex:0 1 auto;min-width:0}html body .foot>.tabs button{flex:0 1 48px;min-width:26px}html body .foot>.go{flex:1 0 auto;min-width:104px;padding-inline:10px;white-space:nowrap}
@media(max-width:380px){html body .klogo>span{letter-spacing:-.5px;font-size:min(30px,8vw)}html body .top>.logo>span{font-size:7.4vw}}
html body .dl-tabbar .dl-next.longue{font-size:15px;padding:0 8px}@media(max-width:400px){html body .dl-tabbar .dl-next.longue{flex-shrink:1;font-size:14px;white-space:normal}}
.dl-tabbar .dl-next:active{transform:translateY(3px)}
.dl-tabbar .dl-next:disabled{opacity:.55}`;
const start=()=>{document.head.appendChild(css);let q=0;const run=()=>{q=0;try{apply()}catch(e){console.warn(e)}};
 new MutationObserver(()=>{if(!q)q=requestAnimationFrame(run)}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','style','open']});
 addEventListener('resize',run);setInterval(run,600);run()};
document.body?start():addEventListener('DOMContentLoaded',start);
})();
