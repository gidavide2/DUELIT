
(()=>{
const $=s=>document.querySelector(s),root=document.documentElement,KEY='duelit-zoom';
const out=()=>root.dataset.dlzoom==='out';
/* l'icône montre ce que fera le toucher : beaucoup de petits jeux, ou quelques grands */
const grid=n=>{const w=(20-(n-1)*2)/n;let r='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)r+=`<rect x="${2+x*(w+2)}" y="${2+y*(w+2)}" width="${w}" height="${w}" rx="${w/4}"/>`;return `<svg viewBox="0 0 24 24" aria-hidden="true">${r}</svg>`};
const btns=[];
function paint(){
 for(const b of btns){b.innerHTML=grid(out()?2:3);const t=out()?'Voir les jeux en grand':'Voir plus de jeux';b.setAttribute('aria-label',t);b.title=t}
 document.querySelectorAll('.dl-zoom-set button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.z==='out')===out()));
}
function set(z){root.dataset.dlzoom=z;try{localStorage.setItem(KEY,z)}catch(e){}paint()}
const mk=()=>{const b=document.createElement('button');b.type='button';b.className='theme-toggle dl-zoom-btn';b.onclick=()=>set(out()?'in':'out');btns.push(b);return b};
const th=$('#themeToggle');if(th)th.before(mk());
const disc=$('#discover');if(disc)disc.append(mk());
const card=$('#settings .content-card');
if(card){const row=document.createElement('div');row.className='setting-row';
 row.innerHTML='<div><strong>Taille des jeux</strong><small>Choisis combien de jeux tu vois à l’écran.</small></div><div class="dl-zoom-set"><button type="button" data-z="in">Grands</button><button type="button" data-z="out">Petits</button></div>';
 row.addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(b)set(b.dataset.z)});
 card.children[0].after(row)}
/* pincer à deux doigts fait la même chose */
let d0=0;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
addEventListener('touchstart',e=>{d0=e.touches.length===2&&e.target.closest&&e.target.closest('#home,#discover')?dist(e.touches):0},{passive:true});
addEventListener('touchmove',e=>{if(!d0||e.touches.length!==2)return;const k=dist(e.touches)/d0;if(k<.8){set('out');d0=0}else if(k>1.25){set('in');d0=0}},{passive:true});
let z='in';try{z=localStorage.getItem(KEY)||'in'}catch(e){}set(z);

/* ---------- iPhone, jeu posé sur l'écran d'accueil : au lancement, l'iPhone annonce un écran trop petit.
   Tout est décalé d'un doigt : toucher « Profil » appuyait sur « Amis ». On fait remesurer l'écran, et en attendant on rend l'appui au bon bouton. ---------- */
(()=>{
 const pose=navigator.standalone===true;if(!pose)return;
 const manque=()=>{const a=screen.orientation&&screen.orientation.angle||window.orientation||0,h=Math.abs(a)%180===90?Math.min(screen.width,screen.height):Math.max(screen.width,screen.height),e=h-document.documentElement.clientHeight;return innerWidth<innerHeight&&e>12&&e<120?e:0};
 const vp=document.querySelector('meta[name=viewport]'),bon=vp&&vp.content;
 const remesurer=()=>{if(!vp||!manque())return;vp.content=bon.replace('viewport-fit=cover','viewport-fit=auto');requestAnimationFrame(()=>requestAnimationFrame(()=>{vp.content=bon}))};
 [60,700,1600,2600,4500].forEach(t=>setTimeout(remesurer,t));document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(remesurer,250)});
 addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('#duelitPartyFab'),m=manque();if(!f||!m||!e.isTrusted)return;
  const nav=document.getElementById('bottomNav'),y=e.clientY+m;if(!nav)return;const r=nav.getBoundingClientRect();if(y<r.top)return;
  const b=[...nav.querySelectorAll('button')].find(b=>{const q=b.getBoundingClientRect();return e.clientX>=q.left&&e.clientX<=q.right});if(b){e.preventDefault();e.stopImmediatePropagation();b.click()}},true);
})();
/* changer de page ferme toujours la fenêtre des salons */
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#bottomNav button'))try{const o=document.getElementById('duelitPartyOverlay');if(o&&o.classList.contains('open'))closeDuelitParty()}catch(_){}} ,true);

/* ---------- bouton « Amis » et salon ---------- */
const fab=$('#duelitPartyFab');
if(fab)fab.innerHTML='<span class="orb"><svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#4307b4"><circle cx="12" cy="11" r="5.4"/><path d="M2.5 27c0-6 4.2-9.4 9.5-9.4s9.5 3.4 9.5 9.4z"/></g><g fill="#ff0aa8" stroke="#fff3" stroke-width="1"><circle cx="22" cy="12.5" r="4.5"/><path d="M15.5 27c.2-5.200 3-8 6.800-8s7.200 2.800 7.200 8z"/></g></svg></span><b>Amis</b>';
const sel=$('#duelitPartyGame'),modal=$('#duelitPartyModal');
if(sel&&modal){
 const art=k=>(window.dlArt||{})[{c4:'connect',checkers:'checkers'}[k]||k]||(()=>{try{return homeFeaturedGames.find(g=>g.key===k||g.key==={c4:'connect'}[k]).image}catch(e){return ''}})();
 const box=document.createElement('div');box.id='dlPartyGames';sel.after(box);
 const faces=document.createElement('div');faces.id='dlFaces';modal.querySelector('.party-logo').before(faces);
 const draw=()=>{
  const pics=['ludo','pool','chess'].map(art).filter(Boolean);
  faces.innerHTML=pics.map(x=>`<img alt="" src="${x}">`).join('');
  const opts=[...sel.options];if(!opts.every(o=>art(o.value)))return;
  sel.classList.add('dl-hidden');
  box.innerHTML=opts.map(o=>`<button type="button" data-v="${o.value}" aria-pressed="${sel.value===o.value}"><img alt="" src="${art(o.value)}">${o.textContent}</button>`).join('')};
 box.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;sel.value=b.dataset.v;sel.dispatchEvent(new Event('change',{bubbles:true}));box.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 const open=window.openDuelitParty;window.openDuelitParty=function(...a){const r=open.apply(this,a);draw();setTimeout(draw,150);return r};
}
})();
