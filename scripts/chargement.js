/* Écran du logo avec sa barre : au démarrage, puis seulement si la connexion est trop lente */
window.dlLoad=(()=>{
 const el=document.getElementById('splashScreen'),root=document.documentElement,act=new Map([['app',{}]]);
 const T={fr:['Chargement…','C’est plus long que prévu.','Réessayer','Retour à l’accueil'],en:['Loading…','This is taking longer than expected.','Try again','Back to home'],de:['Wird geladen …','Das dauert länger als erwartet.','Erneut versuchen','Zur Startseite'],es:['Cargando…','Está tardando más de lo previsto.','Reintentar','Volver al inicio'],lb:['Gëtt gelueden…','Et dauert méi laang wéi erwaart.','Nach eng Kéier probéieren','Zeréck op d’Haaptsäit']};
 const say=i=>{let l='fr';try{l=currentLanguage}catch(e){try{l=localStorage.getItem('duelit-language')||'fr'}catch(_){}}return(T[l]||T.fr)[i]};
 const note=el.querySelector('.splash-note'),txt=note.querySelector('span'),btn=note.querySelector('button');
 /* barre : blanche en mode sombre, foncée en mode clair (elle suit la couleur du texte de l'écran) */
 const css=document.createElement('style');
 css.textContent='.splash-bar{position:absolute;left:50%;top:calc(50% + 122px);width:min(230px,62vw);height:6px;transform:translateX(-50%);border-radius:6px;overflow:hidden}.splash-bar::before{content:"";position:absolute;inset:0;background:currentColor;opacity:.16}.splash-bar i{position:absolute;inset:0;border-radius:6px;background:currentColor;transform-origin:0 50%;transform:scaleX(0);transition:transform .25s ease-out}body.dark-mode .splash-bar,html[data-duelit-theme="dark"] .splash-bar{color:#fff}.splash-note{top:calc(50% + 150px)!important}';
 document.head.append(css);
 const bar=document.createElement('div'),fill=document.createElement('i');bar.className='splash-bar';bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',say(0));bar.append(fill);note.before(bar);
 const total=+(document.currentScript&&document.currentScript.dataset.total)||0;
 let shown=true,since=performance.now(),shut=0,wait=0,pct=0,moved=since;
 const set=v=>{if(v<=pct+.002)return;pct=v;moved=performance.now();fill.style.transform='scaleX('+v+')';bar.setAttribute('aria-valuenow',Math.round(v*100))};
 /* avancement réel quand on le connaît (octets reçus), sinon la barre ralentit en approchant du bout */
 const part=f=>{try{const v=f&&f();if(v>=0)return v}catch(e){}};
 const lent=ms=>.92*(1-Math.exp(-(performance.now()-since)/ms));
 const where=()=>{
  if(act.has('app')){const n=total?performance.getEntriesByType('resource').filter(r=>/\/(scripts|styles)\//.test(r.name)).length/total*.9:0;return Math.max(Math.min(.95,n),total?lent(20000):lent(6000))}
  let m=1;for(const o of act.values()){const v=part(o.part);m=Math.min(m,v===undefined?lent(3000):v*.96)}return Math.min(.97,m)};
 const help=on=>{if(on===!btn.hidden)return;btn.hidden=!on;if(on){txt.textContent=say(1);btn.textContent=say(act.has('app')?2:3)}note.classList.toggle('on',on)};
 setInterval(()=>{if(!shown||shut||!act.size)return;set(where());const t=performance.now();help(act.has('app')?t-since>45000:t-moved>15000||t-since>60000)},100);
 const show=()=>{clearTimeout(shut);shut=0;if(shown)return;shown=true;since=moved=performance.now();pct=0;fill.style.transition='none';fill.style.transform='scaleX(0)';fill.offsetWidth;fill.style.transition='';help(false);root.classList.add('dl-loading');el.classList.add('again');el.classList.remove('hide')};
 const hide=()=>{shut=0;if(act.size||!shown)return;shown=false;help(false);el.classList.add('hide');root.classList.remove('dl-loading')};
 btn.onclick=()=>{if(act.has('app'))return location.reload();act.clear();clearTimeout(wait);wait=0;hide();document.querySelectorAll('iframe[srcdoc]').forEach(f=>f.removeAttribute('srcdoc'));try{navigateTo('home')}catch(e){}};
 root.classList.add('dl-loading');
 const api={
  /* déjà téléchargé : rien ne s'affiche. Encore en téléchargement après une demi-seconde : logo et barre. */
  start(k,part_){if(act.has(k))return;act.set(k,{part:part_});if(act.has('app')||shown||wait)return;
   wait=setTimeout(()=>{if([...act.values()].some(o=>part(o.part)<1)){wait=0;return show()}wait=setTimeout(()=>{wait=0;if(act.size)show()},1500)},500)},
  end(k){if(!act.delete(k)||act.size)return;clearTimeout(wait);wait=0;if(shown&&!shut){set(1);shut=setTimeout(hide,Math.max(320,(el.classList.contains('again')?600:1400)-(performance.now()-since)))}},
  has:k=>act.has(k),get on(){return shown},
  /* démarrage : on attend l'accueil, ses images et ses lettres, jamais plus de 6 s une fois le fichier entièrement arrivé */
  boot(){const dom=document.readyState==='loading'?new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true})):Promise.resolve(),full=document.readyState==='complete'?Promise.resolve():new Promise(r=>addEventListener('load',r,{once:true}));
   const ready=full.then(()=>Promise.all([document.fonts&&document.fonts.ready,...[...document.querySelectorAll('#home img')].filter(i=>{const b=i.getBoundingClientRect();return b.width&&b.top<innerHeight&&b.left<innerWidth}).slice(0,10).map(i=>i.decode?i.decode().catch(()=>{}):0)]));
   Promise.race([dom.then(()=>ready),dom.then(()=>new Promise(r=>setTimeout(r,6000)))]).catch(()=>{}).then(()=>requestAnimationFrame(()=>api.end('app')))}};
 /* un jeu qui s'ouvre */
 new MutationObserver(l=>{for(const m of l){const f=m.target;if(f.tagName!=='IFRAME')continue;const k='jeu:'+f.id;if(!f.hasAttribute('srcdoc')){api.end(k);continue}api.start(k);f.addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>api.end(k))),{once:true})}}).observe(root,{subtree:true,attributes:true,attributeFilter:['srcdoc']});
 /* une enchère dont les objets 3D ne sont pas encore prêts */
 setInterval(()=>{let w=false,src='';try{const g=document.querySelector('#game.active,#onlineGame.active'),k=g&&dlBuild.kind(selectedTheme);w=!!(k&&k!=='apps'&&window.dl3D&&dl3D.has(k)&&!dl3D.ready(k));if(w){const d=document.getElementById('dl3-'+k);src=d&&d.dataset.src||'';dl3D.load(k)}}catch(e){}w?api.start('3d',src?()=>dlPart(src):null):api.end('3d')},120);
 return api})();
/* le décor de fête est là dès la première image */
requestAnimationFrame(()=>setTimeout(()=>{try{dlFest.early()}catch(e){}}));
