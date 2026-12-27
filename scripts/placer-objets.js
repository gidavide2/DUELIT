/* enchères : déplacer ses objets (maison, chambre, jardin, île) et copier sa création pour une IA */
(()=>{
'use strict';
const T=s=>{try{return window.dlI18n?dlI18n.t(s):s}catch(e){return s}},langue=()=>typeof currentLanguage!=='undefined'?currentLanguage:'fr',dire=n=>typeof tObject==='function'?tObject(n):n;
const SORTES=['house','bedroom','garden','island'],CLE='duelit-places';
let M={};try{M=JSON.parse(localStorage.getItem(CLE))||{}}catch(e){}
const garder=()=>{try{const k=Object.keys(M);while(k.length>6)delete M[k.shift()];localStorage.setItem(CLE,JSON.stringify(M))}catch(e){}};
const lire=(s,j)=>M[s]&&M[s][j]||null;
const net=o=>{const r={};let n=0;for(const [k,v] of Object.entries(o||{}))if(n<60&&typeof k==='string'&&k.length<60&&!k.includes('§')&&Array.isArray(v)&&v.length===3&&v.every(x=>Number.isFinite(x)&&Math.abs(x)<15)){r[k]=v.map(x=>Math.round(x*1000)/1000);n++}return n?r:null};
function ecrire(s,j,o){const v=net(o);M[s]=M[s]||{};if(v)M[s][j]=v;else delete M[s][j];garder();window.dlRedraw&&dlRedraw()}
const vider=s=>{if(M[s]){delete M[s];garder()}};

/* en ligne : chacun envoie ses emplacements aux autres */
let canal=null,salon='';
const mienne=()=>{try{return onlinePlayer&&onlinePlayer.id}catch(e){return null}};
const envoyer=m=>{try{canal&&canal.send({type:'broadcast',event:'place',payload:m})}catch(e){}};
const publier=()=>{const j=mienne();if(j&&salon)envoyer({j,o:lire(salon,j)||{}})};
setInterval(()=>{try{
 const id=onlineRoom&&typeof onlinePlayed!=='undefined'&&onlinePlayed===onlineRoom.id?onlineRoom.id:'';
 if(id!==salon){if(canal)try{duelSupabase.removeChannel(canal)}catch(e){}canal=null;salon=id;
  if(id){canal=duelSupabase.channel('duelit-places-'+id);canal.on('broadcast',{event:'place'},e=>{const m=e.payload||{};if(m.q)return publier();if(m.v){if(String(m.j)!==String(mienne()))regarder(m);return}if(m.j&&String(m.j)!==String(mienne())&&String(m.j).length<60)ecrire(salon,String(m.j),m.o)});canal.subscribe(s=>{if(s==='SUBSCRIBED'){envoyer({q:1});publier()}})}}
 if(typeof gamePlayers!=='undefined'&&gamePlayers.length&&M.local&&gamePlayers.every(p=>!p.items.length))vider('local');
}catch(e){}},700);

/* ---------- en direct : une petite fenêtre montre l'autre qui déplace ses objets ---------- */
let direct=null;
const finDirect=()=>{if(!direct)return;const x=direct;direct=null;clearInterval(x.t);try{x.G.close()}catch(e){}x.d.remove()};
function regarder(m){
 if(m.f){if(direct&&direct.j===m.j)finDirect();return}
 if(ouvert||!SORTES.includes(m.k)||!Array.isArray(m.v)||!m.v.length||m.v.length>60||m.v.some(n=>typeof n!=='string'||n.length>60||n.includes('§')))return;
 if(!dlPlace.sait(m.k)||document.hidden||!document.querySelector('#onlineGame.active,#onlineResults.active'))return;
 const o=net(m.o)||{},cle=m.j+m.k+m.v.join();
 if(!direct||direct.cle!==cle){
  finDirect();const d=document.createElement('div');d.id='dlDirect';d.setAttribute('role','status');
  d.innerHTML='<p><b translate="no"></b> <span>déplace ses objets</span></p><div class="dl3-host"></div><button type="button" aria-label="Fermer">✕</button>';d.querySelector('b').textContent=String(m.nom||'').slice(0,20);document.body.append(d);
  const G=dl3D.view(d.querySelector('.dl3-host'),m.k,dlBuild.mis(m.k,{names:m.v,pos:Object.fromEntries(m.v.map(n=>[n,o[n]||[0,0,0]]))}),{});if(!G){d.remove();return}
  G.turn(0);d.querySelector('button').onclick=()=>{const c=direct;finDirect();if(c)regarder.non=Date.now()};
  if(regarder.non&&Date.now()-regarder.non<8000){G.close();d.remove();return}
  const x=direct={j:m.j,cle,d,G,but:{},la:{},t:0};for(const n of m.v)x.la[n]=(o[n]||[0,0,0]).slice();
  x.t=setInterval(()=>{if(Date.now()-x.vu>5000||ouvert)return finDirect();let b=false;for(const q of x.G.v.L){const v=x.but[q.n],l=x.la[q.n];if(!v||!l)continue;let ch=false;for(let i=0;i<3;i++){const e=v[i]-l[i];if(Math.abs(e)>.002){l[i]+=e*.35;ch=true}else l[i]=v[i]}if(ch||!q.dlvu){q.dlvu=1;dl3D.move(q.g,l);b=true}}if(b)x.G.dirty()},33);
 }
 direct.vu=Date.now();for(const n of m.v)direct.but[n]=o[n]||[0,0,0];
}

/* ---------- déplacer les objets avec le doigt ---------- */
let ouvert=null;
const fermer=()=>ouvert&&ouvert();
function placer(k,p){
 fermer();document.getElementById('dlZoom')?.remove();
 const V=dl3D.T,o=Object.assign({},lire(p.cle[0],p.cle[1])||{}),d=document.createElement('div');d.id='dlPlacer';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<header><button type="button" data-f aria-label="Fermer">✕</button><strong>Place tes objets</strong><button type="button" data-dessus aria-pressed="false">Vue de dessus</button></header><div class="dl3-host"></div><p class="aide"><span>Touche un objet et fais-le glisser. Glisse à côté pour tourner la vue.</span></p><div class="objs"></div><div class="outils"><button type="button" data-t="-1" aria-label="Tourner à gauche">↺</button><button type="button" data-t="1" aria-label="Tourner à droite">↻</button><button type="button" data-o>Remettre</button><button type="button" class="ok" data-f>Terminé</button></div><button type="button" class="tour" data-f hidden>👉 <span>À toi de jouer</span></button>`;
 document.body.append(d);document.documentElement.classList.add('dl-placer');
 const host=d.querySelector('.dl3-host'),G=dl3D.view(host,k,dlBuild.mis(k,{names:p.names,pos:Object.fromEntries(p.names.map(n=>[n,o[n]||[0,0,0]]))}),{});
 if(!G){d.remove();document.documentElement.classList.remove('dl-placer');return}
 G.turn(0);const v=G.v,box=v.C.box;let choix=null,drag=null,change=false,dit='';
 const montrer=()=>{if(p.cle[0]!==salon||!salon)return;const t=JSON.stringify(o);if(t===dit&&Date.now()-montrer.t<2000)return;dit=t;montrer.t=Date.now();envoyer({v:p.names,k,j:mienne(),nom:p.name,o})},diffuse=setInterval(montrer,130);
 const an=new V.Mesh(new V.RingGeometry(.93,1.06,56),new V.MeshBasicMaterial({color:'#ffe14d',transparent:true,opacity:.95,depthTest:false,side:V.DoubleSide}));an.renderOrder=20;an.visible=false;v.spin.add(an);
 const L=v.L.filter(x=>p.names.includes(x.n)),pos=n=>o[n]||(o[n]=[0,0,0]);
 const poser=x=>{const c=dl3D.move(x.g,o[x.n]||[0,0,0]),z=o[x.n]||[0,0,0];if(choix===x){an.position.set(c[0]+z[0],c[1]+z[1],.06);an.scale.setScalar(Math.max(.28,Math.hypot(c[2],c[3])/2*1.05))}G.dirty()};
 const borner=x=>{const c=x.g.userData.c0,z=pos(x.n);z[0]=Math.max(-box[0]-c[0],Math.min(box[0]-c[0],z[0]));z[1]=Math.max(-box[1]-c[1],Math.min(box[1]-c[1],z[1]))};
 const liste=d.querySelector('.objs');L.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.dataset.i=i;b.textContent=dire(x.n);liste.append(b)});
 const choisir=x=>{choix=x;an.visible=!!x;if(x)poser(x);liste.querySelectorAll('button').forEach((b,i)=>{const on=L[i]===x;b.setAttribute('aria-pressed',on);if(on)b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});d.querySelectorAll('.outils [data-t],.outils [data-o]').forEach(b=>b.disabled=!x);G.dirty()};
 const ray=new V.Raycaster(),rayon=e=>{const r=host.querySelector('canvas').getBoundingClientRect();ray.setFromCamera(new V.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),v.camera);return r};
 const bas=e=>{if(!e.isPrimary||!v.camera||e.target.nodeName!=='CANVAS')return;const r=rayon(e);v.scene.updateMatrixWorld(true);let h=null,x=null;
  for(const q of ray.intersectObjects(L.map(q=>q.g),true)){let u=q.object;while(u&&!L.some(z=>z.g===u))u=u.parent;if(u){h=q.point;x=L.find(z=>z.g===u);break}}
  /* petit objet : on prend le plus proche du doigt */
  if(!x){let m=38;for(const q of L){const c=new V.Box3().setFromObject(q.g).getCenter(new V.Vector3()),s=c.clone().project(v.camera),D=Math.hypot((s.x*.5+.5)*r.width+r.left-e.clientX,(.5-s.y*.5)*r.height+r.top-e.clientY);if(D<m){m=D;x=q;h=c}}}
  if(!x)return;e.stopPropagation();e.preventDefault();host.classList.add('used');choisir(x);if(!x.g.userData.c0)poser(x);
  const pl=new V.Plane().setFromNormalAndCoplanarPoint(new V.Vector3(0,1,0),h);drag={id:e.pointerId,x,pl,a:v.spin.worldToLocal(h.clone()),z:pos(x.n).slice()};try{host.setPointerCapture(e.pointerId)}catch(_){}};
 const va=e=>{if(!drag||e.pointerId!==drag.id)return;e.stopPropagation();rayon(e);const h=ray.ray.intersectPlane(drag.pl,new V.Vector3());if(!h)return;v.spin.worldToLocal(h);const z=pos(drag.x.n);z[0]=drag.z[0]+h.x-drag.a.x;z[1]=drag.z[1]+h.y-drag.a.y;borner(drag.x);change=true;poser(drag.x)};
 const haut=e=>{if(drag&&e.pointerId===drag.id){e.stopPropagation();drag=null;sauver()}};
 host.addEventListener('pointerdown',bas,true);host.addEventListener('pointermove',va,true);host.addEventListener('pointerup',haut,true);host.addEventListener('pointercancel',haut,true);
 const sauver=()=>{for(const n in o)if(!o[n].some(Boolean))delete o[n];ecrire(p.cle[0],p.cle[1],o);if(p.cle[0]===salon)publier()};
 const veille=setInterval(()=>{let t=false;try{t=p.cle[0]===salon&&salon&&onlineRoom.myTurn}catch(e){}d.querySelector('.tour').hidden=!t},400);
 const esc=e=>{if(e.key==='Escape')fermer()};addEventListener('keydown',esc);
 ouvert=()=>{ouvert=null;clearInterval(veille);clearInterval(diffuse);if(p.cle[0]===salon&&salon)envoyer({v:1,f:1,j:mienne()});removeEventListener('keydown',esc);if(change)sauver();G.close();d.remove();document.documentElement.classList.remove('dl-placer')};
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if('f' in b.dataset)return fermer();
  if('dessus' in b.dataset){const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);v.el=on?84:v.lk.el;if(on)v.az=0;G.dirty();return}
  if(b.dataset.i)return choisir(L[+b.dataset.i]);
  if(!choix)return;
  if(b.dataset.t){const z=pos(choix.n);z[2]=(z[2]-(+b.dataset.t)*Math.PI/4)%(Math.PI*2);change=true;poser(choix);sauver()}
  if('o' in b.dataset){o[choix.n]=[0,0,0];change=true;poser(choix);sauver()}});
 choisir(null);
}
const bouton=(k,p,nom)=>{const b=document.createElement('button');b.type='button';b.className='dl-placeb';b.innerHTML='🛋️ <span>Déplacer mes objets</span>'+(nom?' · <b translate="no"></b>':'');if(nom)b.querySelector('b').textContent=p.name;b.addEventListener('click',e=>{e.stopPropagation();setTimeout(()=>placer(k,p),0)});return b};
window.dlPlace={lire,ecrire,vider,placer,bouton,fermer,sait:k=>SORTES.includes(k)&&!!(window.dl3D&&dl3D.T&&dl3D.has(k)&&dl3D.ready(k))};

/* ---------- copier sa création pour une intelligence artificielle ---------- */
const QUOI={
 fr:{burger:'un burger',pizza:'une pizza vue de dessus',crepe:'une crêpe dans une assiette',kebab:'un kebab',cake:'un gâteau',mcdo:'un menu de fast-food sur un plateau',apps:'l’écran d’accueil d’un téléphone avec des applications inventées',house:'une maison moderne vue de haut, comme une maquette sans toit',bedroom:'une chambre',garden:'un jardin',island:'une île tropicale vue du ciel',outfit:'une personne debout dans un studio photo, qui porte une tenue'},
 en:{burger:'a burger',pizza:'a pizza seen from above',crepe:'a crêpe on a plate',kebab:'a kebab',cake:'a cake',mcdo:'a fast-food meal on a tray',apps:'a phone home screen with made-up apps',house:'a modern house seen from above, like a model without a roof',bedroom:'a bedroom',garden:'a garden',island:'a tropical island seen from the sky',outfit:'a person standing in a photo studio, wearing an outfit'},
 de:{burger:'einem Burger',pizza:'einer Pizza von oben',crepe:'einem Crêpe auf einem Teller',kebab:'einem Kebab',cake:'einem Kuchen',mcdo:'einem Fast-Food-Menü auf einem Tablett',apps:'einem Handy-Startbildschirm mit erfundenen Apps',house:'einem modernen Haus von oben, wie ein Modell ohne Dach',bedroom:'einem Schlafzimmer',garden:'einem Garten',island:'einer tropischen Insel aus der Luft',outfit:'einer Person in einem Fotostudio, die ein Outfit trägt'},
 es:{burger:'una hamburguesa',pizza:'una pizza vista desde arriba',crepe:'una crepe en un plato',kebab:'un kebab',cake:'una tarta',mcdo:'un menú de comida rápida en una bandeja',apps:'la pantalla de inicio de un móvil con aplicaciones inventadas',house:'una casa moderna vista desde arriba, como una maqueta sin tejado',bedroom:'un dormitorio',garden:'un jardín',island:'una isla tropical vista desde el cielo',outfit:'una persona de pie en un estudio de fotos, con un conjunto de ropa'},
 lb:{burger:'engem Burger',pizza:'enger Pizza vun uewen',crepe:'engem Crêpe op engem Teller',kebab:'engem Kebab',cake:'engem Kuch',mcdo:'engem Fast-Food-Menü op engem Tablett',apps:'engem Handy-Startecran mat erfonnten Appen',house:'engem modernen Haus vun uewen, wéi e Modell ouni Daach',bedroom:'enger Schlofkummer',garden:'engem Gaart',island:'enger tropescher Insel aus der Loft',outfit:'enger Persoun an engem Fotostudio, déi en Outfit unhuet'}};
const TXT={
 fr:{a:q=>`Crée une image très réaliste, comme une vraie photo, de ${q}.`,c:l=>`Elle doit montrer exactement ces éléments : ${l}.`,f:'N’ajoute rien d’autre et n’écris aucun texte sur l’image. Si je joins une image, garde la même disposition.',v:'Lumière naturelle, beaux détails, haute qualité.',t:(n,q)=>`Crée une seule image très réaliste, comme une vraie photo, avec ${n} créations côte à côte. Chaque création montre ${q}.`,n:i=>`Création ${i}`,s:'seulement la base'},
 en:{a:q=>`Create a very realistic image, like a real photo, of ${q}.`,c:l=>`It must show exactly these elements: ${l}.`,f:'Do not add anything else and do not write any text on the image. If I attach a picture, keep the same layout.',v:'Natural light, fine details, high quality.',t:(n,q)=>`Create a single very realistic image, like a real photo, with ${n} creations side by side. Each creation shows ${q}.`,n:i=>`Creation ${i}`,s:'only the base'},
 de:{a:q=>`Erstelle ein sehr realistisches Bild, wie ein echtes Foto, von ${q}.`,c:l=>`Es muss genau diese Dinge zeigen: ${l}.`,f:'Füge nichts anderes hinzu und schreibe keinen Text auf das Bild. Wenn ich ein Bild anhänge, behalte die gleiche Anordnung bei.',v:'Natürliches Licht, schöne Details, hohe Qualität.',t:(n,q)=>`Erstelle ein einziges sehr realistisches Bild, wie ein echtes Foto, mit ${n} Kreationen nebeneinander, jeweils von ${q}.`,n:i=>`Kreation ${i}`,s:'nur die Grundlage'},
 es:{a:q=>`Crea una imagen muy realista, como una foto de verdad, de ${q}.`,c:l=>`Debe mostrar exactamente estos elementos: ${l}.`,f:'No añadas nada más ni escribas texto en la imagen. Si adjunto una imagen, mantén la misma disposición.',v:'Luz natural, buenos detalles, alta calidad.',t:(n,q)=>`Crea una sola imagen muy realista, como una foto de verdad, con ${n} creaciones una al lado de la otra. Cada creación muestra ${q}.`,n:i=>`Creación ${i}`,s:'solo la base'},
 lb:{a:q=>`Maach e ganz realistescht Bild, wéi eng richteg Foto, vun ${q}.`,c:l=>`Et muss genee dës Saache weisen: ${l}.`,f:'Setz näischt anescht derbäi a schreif keen Text op d’Bild. Wann ech e Bild uhänken, behal déi selwecht Uerdnung.',v:'Natierlecht Liicht, schéin Detailer, héich Qualitéit.',t:(n,q)=>`Maach een eenzegt ganz realistescht Bild, wéi eng richteg Foto, mat ${n} Kreatioune niefteneen, all Kéier vun ${q}.`,n:i=>`Kreatioun ${i}`,s:'nëmmen d’Basis'}};
const phrase=(k,l)=>{const x=TXT[langue()]||TXT.fr,q=(QUOI[langue()]||QUOI.fr)[k]||'',el=p=>p.names.length?p.names.map(dire).join(', '):x.s;return l.length===1?[x.a(q),x.c(el(l[0])),x.f,x.v].join(' '):[x.t(l.length,q),...l.map((p,i)=>`${x.n(i+1)} : ${el(p)}.`),x.f,x.v].join('\n')};
const image=(k,p)=>{const m=/src="([^"]+)"/.exec(dlBuild.svg(k,dlBuild.mis(k,p),720)||'');return m&&m[1]};
async function copierTexte(t,zone){try{await navigator.clipboard.writeText(t);return true}catch(e){try{zone.focus();zone.select();return document.execCommand('copy')}catch(_){return false}}}
const enPng=u=>new Promise((ok,non)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);c.toBlob(b=>b?ok(b):non(),'image/png')};i.onerror=non;i.src=u});
function ouvrir(k,joueurs,quel=0){
 document.getElementById('dlIA')?.remove();const d=document.createElement('div');d.id='dlIA';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');let n=quel;
 d.innerHTML=`<div><button type="button" class="x" data-x aria-label="Fermer">✕</button><h3>Ta création en vraie photo</h3><p>Copie ce texte, puis colle-le dans une IA comme ChatGPT ou Gemini.</p>${joueurs.length>1?`<div class="qui">${joueurs.map((p,i)=>`<button type="button" data-n="${i}"><b translate="no"></b></button>`).join('')}<button type="button" data-n="-1">Tous ensemble</button></div>`:''}<img alt=""><textarea readonly translate="no" rows="6"></textarea><button type="button" class="gros" data-c>📋 <span>Copier le texte</span></button><button type="button" data-i>🖼️ <span>Copier aussi l’image</span></button><div class="liens"><a href="https://chatgpt.com/" target="_blank" rel="noopener">Ouvrir ChatGPT</a><a href="https://gemini.google.com/" target="_blank" rel="noopener">Ouvrir Gemini</a></div><p class="etat" role="status"></p></div>`;
 d.querySelectorAll('.qui b').forEach((b,i)=>b.textContent=joueurs[i].name);
 const z=d.querySelector('textarea'),im=d.querySelector('img'),et=t=>{d.querySelector('.etat').textContent=t},voir=()=>{const l=n<0?joueurs:[joueurs[n]];z.value=phrase(k,l);const u=n<0?null:image(k,l[0]);im.hidden=!u;if(u)im.src=u;d.querySelector('[data-i]').hidden=!u;d.querySelectorAll('.qui button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));et('')};
 d.addEventListener('click',async e=>{if(e.target===d)return d.remove();const b=e.target.closest('button');if(!b)return;
  if('x' in b.dataset)return d.remove();if(b.dataset.n!==undefined){n=+b.dataset.n;return voir()}
  if('c' in b.dataset){const ok=await copierTexte(z.value,z);et(ok?'✓ Texte copié ! Colle-le dans ton IA.':'Garde le doigt sur le texte pour le copier.');return}
  if('i' in b.dataset){try{const p=enPng(im.src);await navigator.clipboard.write([new ClipboardItem({'image/png':p})]);et('✓ Image copiée ! Colle-la avec le texte.')}catch(x){const a=document.createElement('a');a.href=im.src;a.download='duelit.jpg';document.body.append(a);a.click();a.remove();et('L’image a été enregistrée. Ajoute-la avec le texte.')}}});
 document.body.append(d);voir();
}
const bout=(k,l,q)=>{const b=document.createElement('button');b.type='button';b.className='dl-phrase';b.innerHTML='📋 <span>Copier pour une IA</span>';b.addEventListener('click',e=>{e.stopPropagation();ouvrir(k,l,q)});return b};
window.dlPhrase={button:(k,p)=>bout(k,[p]),bloc:(k,l)=>bout(k,l.filter(p=>p.names.length).length?l:l,Math.max(0,l.findIndex(p=>p.moi&&p.names.length))),ouvrir,phrase};
})();
