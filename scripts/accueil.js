
(()=>{
const $=s=>document.querySelector(s);
const lang=()=>['fr','en','de','es','lb'].includes(currentLanguage)?currentLanguage:'fr';
const L={
 resume:['Reprendre','Resume','Fortsetzen','Reanudar','Weiderspillen'],
 recent:['Joués récemment','Recently played','Zuletzt gespielt','Jugados hace poco','Kierzlech gespillt'],
 fresh:['Nouveaux jeux','New games','Neue Spiele','Juegos nuevos','Nei Spiller'],
 brain:['Réflexion & stratégie','Mind games','Denkspiele','Estrategia','Strategie'],
 modes:['Enchères : les modes','Auctions: modes','Auktionen: Modi','Subastas: modos','Versteigerungen: Modi'],
 friends:['Entre amis','With friends','Mit Freunden','Entre amigos','Mat Frënn'],
 cards:['Jeux de cartes','Card games','Kartenspiele','Juegos de cartas','Kaartespiller'],
 auction:['Enchères DUELIT','DUELIT Auctions','DUELIT Auktionen','Subastas DUELIT','DUELIT Versteigerungen'],
 pickMode:['Choisis ton mode','Choose your mode','Wähle deinen Modus','Elige tu modo','Wiel däi Modus']};
const t=k=>L[k][['fr','en','de','es','lb'].indexOf(lang())];
const MODES=[['pizza','Pizza délicieuse','🍕'],['crepe','Crêpe gourmande','🥞'],['burger','Burger parfait','🍔'],['house','Maison de rêve','🏡'],['bed','Chambre ultime','🛏️'],['garden','Jardin de rêve','🌴'],['apps','Téléphone idéal','📱'],['cake','Gâteau parfait','🎂'],['mcdo','Menu Duburger','🍟'],['kebab','Kebab parfait','🥙'],['island','Île de rêve','🏝️'],['outfit','Tenue parfaite','👗']];
/* images reprises des vignettes, avant de les regrouper */
const img=sel=>document.querySelector('#discover .tile'+sel+' .dl-art img')?.src||'';
const feat=k=>{try{return homeFeaturedGames.find(g=>g.key===k)?.image}catch(e){return ''}};
const ART={qui:img('.game-qui'),pref:img('.game-pref'),mag:img('.game-mag'),bowl:img('.game-bowl'),foot:img('.game-foot'),gribouille:img('.game-gribouille'),bombe:img('.game-bombe'),bac:img('.game-bac'),golf:img('.game-golf'),hockey:img('.game-hockey'),flechettes:img('.game-flechettes'),memo:img('.game-memo'),reversi:img('.game-reversi'),yams:img('.game-yams'),domino:img('.game-domino'),kart:img('.game-kart'),moto:img('.game-moto'),quiz:img('.game-quiz'),intrus:img('.game-intrus'),logo:img('.game-logo'),dunk:img('.game-dunk'),shoot:img('.game-shoot'),head:img('.game-head'),soli:img('.game-soli'),who:img('.game-who'),sea:img('.game-sea'),pool:img('.game-pool'),go:img('.game-go'),ludo:img('.game-ludo'),moulin:img('.game-moulin'),connect:img('.game-connect'),ttt:img('.game-tictactoe'),chess:img('.game-chess'),checkers:img('.game-checkers'),dots:img('.game-dots'),skip:img('.game-cards-skip'),duno:img('.game-cards-uno'),imposteur:img('.game-impostor'),undercover:img('.game-undercover'),loup:img('.game-werewolf'),auction:feat('auction')||img('.pizza')};
const NEWART=window.DL_ART5||{};MODES.forEach(([k])=>ART[k]=NEWART[k]||img('.'+k));
window.dlArt=ART;
const mode=name=>MODES.find(m=>m[1]===name);
const lastTheme=()=>{let b=null,t=0;for(const m of MODES)try{const v=JSON.parse(localStorage.getItem('duelit-resume-auction:'+m[1]));if(v&&v.t>t){t=v.t;b=m[1]}}catch(e){}return b||(mode(selectedTheme)?selectedTheme:'Pizza délicieuse')};
window.openAuction=(name)=>{const m=mode(name||lastTheme());pick(m[1],m[2])};
const G={
 pref:['Tu préfères ?',()=>openPref()],qui:['Qui entre nous ?',()=>openQui()],mag:['Magnat',()=>openMag()],bowl:['Bowling',()=>openBowl()],sea:['Bataille navale',()=>openSea()],who:['Qui est-ce ?',()=>openWho()],soli:['Solitaire',()=>openSoli()],head:['Qui suis-je ?',()=>openHead()],foot:['Mini Foot',()=>openFoot()],gribouille:['Gribouille',()=>openGribouille()],bombe:['Bombamots',()=>openBombe()],bac:['Alphabac',()=>openBac()],golf:['Mini Golf',()=>openGolf()],hockey:['Air Hockey',()=>openHockey()],flechettes:['Dans le Mille',()=>openFlechettes()],memo:['Mémo Flip',()=>openMemo()],reversi:['Reversi',()=>openReversi()],yams:['Yams',()=>openYams()],domino:['Dominos',()=>openDomino()],kart:['Turbo Kart',()=>openKart()],moto:['Moto Zigzag',()=>openMoto()],quiz:['Quizoo',()=>openQuiz()],intrus:['Lynxo',()=>openIntrus()],logo:['Logo Flash',()=>openLogo()],dunk:['Sky Dunk',()=>openDunk()],shoot:['Swish',()=>openShoot()],pool:['Duel Pool',()=>openPool()],go:['Go',()=>openGo()],ludo:['Ludo',()=>openLudo()],moulin:['Moulin',()=>openMoulin()],connect:['Duel 4',()=>openConnectFour()],ttt:['Morpion',()=>openTicTacToe()],chess:['Échecs',()=>openDuelitBoardGame('chess')],checkers:['Dames',()=>openDuelitBoardGame('checkers')],dots:['Points et carrés',()=>openDuelitBoardGame('dots')],
 auction:[null,()=>openAuction()],skip:['SkiPolit',()=>openSkipBo()],duno:['DUNO',()=>openUnoSetup()],imposteur:['Imposteur',()=>openImposteur()],undercover:['Undercover',()=>openUndercover()],loup:['Loup-Garou',()=>openLoup()]};
const name=k=>k==='auction'?t('auction'):G[k][0];

/* ---------- un seul jeu d'enchères dans Découvrir ---------- */
const cat=$('[data-discover-category="auction"]');
if(cat){
 const tiles=[...cat.querySelectorAll('.tile')],grid=cat.querySelector('.discover-cards');
 const one=document.createElement('button');one.type='button';one.className='tile dl-tile dl-auction';one.onclick=()=>openAuction();
 one.dataset.search='enchères encheres auction '+tiles.map(x=>x.dataset.search||'').join(' ');
 one.innerHTML=`<span class="dl-art" aria-hidden="true"><img alt="" src="${ART.auction}"></span><span class="dl-copy"><small>1 JEU · ${MODES.length} MODES</small><strong></strong><span class="soon-label ttt-ready-label">${MODES.map(m=>m[2]).join(' ')}</span></span>`;
 tiles.forEach(x=>x.remove());grid.append(one);
 const c=cat.querySelector('.category-count');if(c)c.textContent='1 JEU · '+MODES.length+' MODES';
}
try{const f=homeFeaturedGames.find(g=>g.key==='auction');if(f)f.action=()=>openAuction()}catch(e){}

/* ---------- choix du mode, en haut des réglages d'enchères ---------- */
const strip=document.createElement('div');strip.className='dl-modes';
function drawStrip(){
 const sub=$('#setup>.section-sub');if(!sub)return;
 const sig=selectedTheme+lang();if(strip.isConnected&&strip.dataset.sig===sig)return;
 const x=strip.querySelector('.rail')?.scrollLeft||0;strip.dataset.sig=sig;
 strip.innerHTML=`<h4>${t('pickMode')}</h4><div class="rail">${MODES.map(([k,n])=>`<button type="button" data-m="${n}" aria-pressed="${selectedTheme===n}"><img alt="" src="${ART[k]}"><span>${tUniverse(n)}</span></button>`).join('')}</div>`;
 sub.before(strip);const rail=strip.querySelector('.rail');rail.scrollLeft=x;
 const on=rail.querySelector('[aria-pressed=true]');if(on&&(on.offsetLeft<rail.scrollLeft||on.offsetLeft+on.offsetWidth>rail.scrollLeft+rail.clientWidth))rail.scrollLeft=on.offsetLeft-20;
}
strip.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){openAuction(b.dataset.m);drawStrip()}});

/* ---------- jeux joués récemment ---------- */
const recent=()=>{try{return JSON.parse(localStorage.getItem('duelit-recent'))||[]}catch(e){return []}};
const played=k=>{if(!G[k])return;try{localStorage.setItem('duelit-recent',JSON.stringify([k,...recent().filter(x=>x!==k)].slice(0,8)))}catch(e){}};
const track=(fn,key)=>{const f=window[fn];if(f)window[fn]=function(...a){played(typeof key==='function'?key(...a):key);return f.apply(this,a)}};
[['openConnectFour','connect'],['openTicTacToe','ttt'],['openSkipBo','skip'],['openUnoSetup','duno'],['openImposteur','imposteur'],['openUndercover','undercover'],['openLoup','loup'],['openMoulin','moulin'],['openLudo','ludo'],['openGo','go'],['openPool','pool'],['openSea','sea'],['openBowl','bowl'],['openMag','mag'],['openQui','qui'],['openPref','pref'],['openWho','who'],['openSoli','soli'],['openHead','head'],['openFoot','foot'],['openGribouille','gribouille'],['openBombe','bombe'],['openBac','bac'],['openGolf','golf'],['openHockey','hockey'],['openFlechettes','flechettes'],['openMemo','memo'],['openReversi','reversi'],['openYams','yams'],['openDomino','domino'],['openKart','kart'],['openMoto','moto'],['openQuiz','quiz'],['openIntrus','intrus'],['openLogo','logo'],['openDunk','dunk'],['openShoot','shoot'],['openDuelitBoardGame',k=>k],['pick','auction']].forEach(a=>track(...a));

/* ---------- accueil : rangées à faire glisser ---------- */
const home=$('#home');
home.querySelectorAll(':scope>.section,:scope>.cards').forEach(e=>e.style.setProperty('display','none','important'));
const box=document.createElement('div');box.id='dl-rows';home.append(box);
const card=(act,src,title,tag)=>`<button type="button" class="dl-card" data-act="${act}"><span class="pic"><img alt="" loading="lazy" src="${src}">${tag?`<em>${tag}</em>`:''}</span><strong>${title}</strong></button>`;
const row=(title,cards)=>cards.length?`<section class="dl-row"><header><h3>${title}</h3><span><button type="button" data-scroll="-1" aria-label="‹">‹</button><button type="button" data-scroll="1" aria-label="›">›</button></span></header><div class="rail">${cards.join('')}</div></section>`:'';
const saves=()=>['connect','ttt','chess','checkers','dots',...MODES.map(m=>'auction:'+m[1]),'skip','duno','imposteur','undercover','loup','moulin','ludo','go','pool','sea','bowl','mag','pref','qui','who','soli','head','foot','gribouille','bombe','bac','golf','hockey','flechettes','memo','kart','moto','quiz','intrus','logo','dunk','shoot'].map(k=>{
 try{const raw=localStorage.getItem(k==='skip'?'skipolit-v2':'duelit-resume-'+k);if(!raw)return null;const v=JSON.parse(raw);return v?{k,t:v.t||0,label:v.label}:null}catch(e){return null}}).filter(Boolean).sort((a,b)=>b.t-a.t);
const game=(k,tag)=>card('g:'+k,ART[k],name(k),tag);
/* même ordre toute la journée, un autre le lendemain */
const jour=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const melange=(l,n)=>{let g=(jour()*31+n*977+7)>>>0;l=[...l];for(let i=l.length-1;i>0;i--){g=(g*1103515245+12345)>>>0;const j=(g>>>8)%(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
let last='';
function draw(){
 if(!home.classList.contains('active'))return;
 const rc=recent(),sig=JSON.stringify([rc,lang(),jour()]);if(sig===last)return;last=sig;const used=new Set(),one=(l,tag)=>l.filter(k=>G[k]&&!used.has(k)&&used.add(k)).map(k=>game(k,tag));
 box.innerHTML=
  row('🕘 '+t('recent'),one(rc.slice(0,6)))+
  row('✨ '+t('fresh'),one(['yams','domino','reversi','gribouille','bombe','bac','golf','hockey','flechettes','memo','kart','moto','quiz','intrus','logo','dunk','shoot','mag','bowl','foot','head','who','soli','sea'],'NOUVEAU'))+
  /* « Joués récemment » et « Nouveaux jeux » ne bougent pas ; les autres rangées changent d'ordre chaque jour */
  melange([
   ()=>row('🎭 '+t('friends'),melange(one(['pref','qui','loup','imposteur','undercover','auction']),1)),
   ()=>row('🧠 '+t('brain'),melange(one(['connect','domino','reversi','yams','ludo','pool','chess','checkers','moulin','go','ttt','dots','mag','sea','who','soli']),2)),
   ()=>row('🃏 '+t('cards'),melange(one(['duno','skip']),3)),
   ()=>row('🔨 '+t('modes'),melange(MODES.map(([k,n])=>card('m:'+n,ART[k],tUniverse(n))),4))
  ],0).map(f=>f()).join('');
}
box.addEventListener('click',e=>{
 const s=e.target.closest('[data-scroll]');
 if(s){const r=s.closest('.dl-row').querySelector('.rail');r.scrollBy({left:+s.dataset.scroll*r.clientWidth*.8,behavior:'smooth'});return}
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,v=a.slice(2);
 if(a[0]==='g')G[v][1]();else if(a[0]==='m')openAuction(v);else{played(v.split(':')[0]);dlResume(v)}
});
setInterval(()=>{draw();
 const n=$('.dl-auction strong');if(n&&n.textContent!==t('auction'))n.textContent=t('auction');
 if($('#setup.active')){drawStrip()}},300);
draw();
})();
