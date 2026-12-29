/* Écran du logo avec sa barre : au démarrage, puis seulement si la connexion est trop lente */
window.dlLoad=(()=>{
 const el=document.getElementById('splashScreen'),root=document.documentElement,act=new Map([['app',{}]]);
 const T={fr:['Chargement…','C’est plus long que prévu.','Réessayer','Retour à l’accueil'],en:['Loading…','This is taking longer than expected.','Try again','Back to home'],de:['Wird geladen …','Das dauert länger als erwartet.','Erneut versuchen','Zur Startseite'],es:['Cargando…','Está tardando más de lo previsto.','Reintentar','Volver al inicio'],lb:['Gëtt gelueden…','Et dauert méi laang wéi erwaart.','Nach eng Kéier probéieren','Zeréck op d’Haaptsäit']};
 const say=i=>{let l='fr';try{l=currentLanguage}catch(e){try{l=localStorage.getItem('duelit-language')||'fr'}catch(_){}}return(T[l]||T.fr)[i]};
 const note=el.querySelector('.splash-note'),txt=note.querySelector('span'),btn=note.querySelector('button');
 /* barre : blanche en mode sombre, foncée en mode clair (elle suit la couleur du texte de l'écran) */
 const css=document.createElement('style');
 css.textContent='.splash-bar{position:absolute;left:50%;top:calc(50% + 152px);width:min(230px,62vw);height:6px;transform:translateX(-50%);border-radius:6px;overflow:hidden}.splash-bar::before{content:"";position:absolute;inset:0;background:currentColor;opacity:.16}.splash-bar i{position:absolute;inset:0;border-radius:6px;background:currentColor;transform-origin:0 50%;transform:scaleX(0);transition:transform .25s ease-out}body.dark-mode .splash-bar,html[data-duelit-theme="dark"] .splash-bar{color:#fff}.splash-note{top:calc(50% + 180px)!important}';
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
 const hide=()=>{shut=0;if(act.size||!shown)return;shown=false;help(false);el.classList.add('hide');root.classList.remove('dl-loading');if(mt&&voulu)mt.content=voulu};
 btn.onclick=()=>{if(act.has('app'))return location.reload();act.clear();clearTimeout(wait);wait=0;hide();document.querySelectorAll('iframe[srcdoc]').forEach(f=>f.removeAttribute('srcdoc'));try{navigateTo('home')}catch(e){}};
 root.classList.add('dl-loading');
 /* pendant le chargement, le haut et le bas de l'écran ont la couleur du fond : aucune bande visible */
 const mt=document.getElementById('duelitThemeColor'),fond=()=>getComputedStyle(el).backgroundColor;let voulu=mt&&mt.content;
 const couleur=()=>{if(!mt||!root.classList.contains('dl-loading'))return;const c=fond();if(mt.content!==c){voulu=mt.content;mt.content=c}};
 if(mt)new MutationObserver(couleur).observe(mt,{attributes:true,attributeFilter:['content']});couleur();
 /* iPhone, jeu posé sur l'écran d'accueil : au lancement, l'écran est annoncé trop petit. On le fait remesurer UNE seule fois,
    pendant que l'écran est encore uni ; le logo n'apparaît qu'après. Rien ne bouge plus ensuite. */
 const mesure=navigator.standalone!==true?Promise.resolve():new Promise(fin=>{
  const vp=document.querySelector('meta[name=viewport]'),bon=vp&&vp.content;root.classList.add('dl-mesure');let fait=false;
  const montrer=()=>{if(fait)return;fait=true;if(vp)vp.content=bon;root.classList.remove('dl-mesure');since=performance.now()-300;fin()};
  const go=()=>setTimeout(()=>{if(fait||!vp)return montrer();vp.content=bon.replace('viewport-fit=cover','viewport-fit=auto');
   requestAnimationFrame(()=>requestAnimationFrame(()=>{vp.content=bon;setTimeout(montrer,320)}))},Math.max(60,480-(performance.now()-since)));
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go,{once:true}):go();setTimeout(montrer,4000)});
 /* ouverture d'un jeu : son image, son nom et la barre blanche, tout de suite, jusqu'à ce qu'il soit prêt */
 const porte=(()=>{let quoi='',d=null,t0=0,suivi=0,bout=0;
  const css=document.createElement('style');css.textContent=`#dlPorte{position:fixed;inset:0;z-index:2147483200;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;overflow:hidden;color:#fff;background:#120840;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;opacity:1;transition:opacity .25s}#dlPorte.fin{opacity:0;pointer-events:none}#dlPorte .fd{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(26px) brightness(.5) saturate(1.2)}#dlPorte>*:not(.fd){position:relative}#dlPorte img{width:min(58vw,40vh,270px);aspect-ratio:1;object-fit:cover;border-radius:44px;border:4px solid #ffffffd9;box-shadow:0 18px 44px #000a}#dlPorte b{font-size:clamp(30px,8.5vw,44px);font-weight:900;font-style:italic;text-align:center;line-height:1.05;padding:0 18px;text-shadow:0 4px 0 #0007}#dlPorte u{display:block;width:min(260px,66vw);height:9px;border-radius:9px;background:#ffffff38;overflow:hidden;text-decoration:none}#dlPorte s{display:block;height:100%;border-radius:9px;background:#fff;transform-origin:0 50%;transform:scaleX(.04);transition:transform .35s ease-out}#dlPorte small{font-size:14px;min-height:44px;text-align:center;opacity:0;transition:opacity .3s}#dlPorte small.on{opacity:1}#dlPorte button{display:block;margin:8px auto 0;padding:9px 18px;border-radius:20px;border:0;background:#fff;color:#1a0b55;font:800 14px system-ui}`;document.head.append(css);
  const image=nom=>{const i=[...document.querySelectorAll('.dl-tile img')].find(i=>(i.getAttribute('src')||'').includes('vignettes/'+nom+'.')||nom==='duno'&&/vignettes\/duno/.test(i.src)||nom==='skipolit'&&/vignettes\/skipolit/.test(i.src));return i?{u:i.src,n:(i.closest('.dl-tile').querySelector('strong')||{}).textContent||''}:{u:new URL('images/application/icone-duelit.webp',document.baseURI).href,n:'DUELIT'}};
  const avancer=()=>{if(!d)return;const v=part(d.part),t=performance.now()-t0,l=.93*(1-Math.exp(-t/1500));d.querySelector('s').style.transform='scaleX('+Math.max(.04,Math.min(.97,v===undefined||v>=1?l:v*.9)).toFixed(3)+')';if(t>15000){const m=d.querySelector('small');if(!m.firstChild){m.textContent=say(1);const b=document.createElement('button');b.textContent=say(3);b.onclick=()=>{document.querySelectorAll('iframe[srcdoc]').forEach(f=>f.removeAttribute('srcdoc'));oter();try{navigateTo('home')}catch(e){}};m.append(b);m.classList.add('on')}}};
  const oter=()=>{clearInterval(suivi);clearTimeout(bout);if(d){const x=d;x.classList.add('fin');setTimeout(()=>x.remove(),260)}d=null;quoi=''};
  return{get quoi(){return quoi},
   ouvrir(k,p){if(act.has('app'))return;clearTimeout(bout);if(quoi===k){if(p)d.part=p;return}if(d){d.remove();d=null;clearInterval(suivi)}
    quoi=k;t0=performance.now();const im=image(window.dlNomJeu||'');d=document.createElement('div');d.id='dlPorte';d.part=p;d.setAttribute('role','status');d.innerHTML='<div class="fd"></div><img alt=""><b></b><u><s></s></u><small></small>';d.querySelector('img').src=im.u;d.querySelector('.fd').style.backgroundImage='url("'+im.u+'")';d.querySelector('b').textContent=im.n;document.body.append(d);d.offsetWidth;avancer();suivi=setInterval(avancer,90)},
   fermer(k){if(quoi!==k||!d)return;d.querySelector('s').style.transform='scaleX(1)';clearInterval(suivi);clearTimeout(bout);bout=setTimeout(oter,Math.max(260,700-(performance.now()-t0)))}}})();
 const api={
  /* déjà téléchargé : rien ne s'affiche. Encore en téléchargement après une demi-seconde : logo et barre. */
  start(k,part_){if(/^jeu:/.test(k))return porte.ouvrir(k,part_);if(act.has(k))return;act.set(k,{part:part_});if(act.has('app')||shown||wait)return;
   wait=setTimeout(()=>{if([...act.values()].some(o=>part(o.part)<1)){wait=0;return show()}wait=setTimeout(()=>{wait=0;if(act.size)show()},1500)},500)},
  end(k){if(/^jeu:/.test(k))return porte.fermer(k);if(!act.delete(k)||act.size)return;clearTimeout(wait);wait=0;if(shown&&!shut){set(1);shut=setTimeout(hide,Math.max(320,(el.classList.contains('again')?600:1400)-(performance.now()-since)))}},
  has:k=>act.has(k)||porte.quoi===k,get on(){return shown},
  /* démarrage : on attend l'accueil, ses images et ses lettres, jamais plus de 6 s une fois le fichier entièrement arrivé */
  boot(){const dom=document.readyState==='loading'?new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true})):Promise.resolve(),full=document.readyState==='complete'?Promise.resolve():new Promise(r=>addEventListener('load',r,{once:true}));
   const ready=full.then(()=>Promise.all([document.fonts&&document.fonts.ready,...[...document.querySelectorAll('#home img')].filter(i=>{const b=i.getBoundingClientRect();return b.width&&b.top<innerHeight&&b.left<innerWidth}).slice(0,10).map(i=>i.decode?i.decode().catch(()=>{}):0)]));
   Promise.race([dom.then(()=>ready),dom.then(()=>new Promise(r=>setTimeout(r,6000)))]).catch(()=>{}).then(()=>mesure).then(()=>requestAnimationFrame(()=>api.end('app')))}};
 /* un jeu qui s'ouvre */
 new MutationObserver(l=>{for(const m of l){const f=m.target;if(f.tagName!=='IFRAME')continue;const k='jeu:'+f.id;if(!f.hasAttribute('srcdoc')){api.end(k);continue}api.start(k);f.addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>api.end(k))),{once:true})}}).observe(root,{subtree:true,attributes:true,attributeFilter:['srcdoc']});
 /* une enchère dont les objets 3D ne sont pas encore prêts */
 setInterval(()=>{let w=false,src='';try{const g=document.querySelector('#game.active,#onlineGame.active'),k=g&&dlBuild.kind(selectedTheme);w=!!(k&&k!=='apps'&&window.dl3D&&dl3D.has(k)&&!dl3D.ready(k));if(w){const d=document.getElementById('dl3-'+k);src=d&&d.dataset.src||'';dl3D.load(k)}}catch(e){}w?api.start('3d',src?()=>dlPart(src):null):api.end('3d')},120);
 return api})();
/* le décor de fête est là dès la première image */
requestAnimationFrame(()=>setTimeout(()=>{try{dlFest.early()}catch(e){}}));
