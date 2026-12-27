
(()=>{const META={"connect": ["🔴🟡", "Aligne, bloque, gagne."], "ttt": ["❌⭕", "Trois à la suite."], "chess": ["♟♞♜♛", "Le duel des rois."], "checkers": ["⚫🔴👑", "Saute et deviens roi."], "dots": ["🟦🟪", "Un trait après l’autre."], "pizza": ["🍕🍅🧀🌿", "La pizzeria"], "crepe": ["🥞🍓🍫🍌", "La crêperie"], "burger": ["🍔🍟🥓🥤", "Le snack"], "house": ["🏡📐🔑🧱", "Le bureau d’architecte"], "bed": ["🌙⭐🛏️🧸", "La chambre des rêves"], "apps": ["📱💬🎮🎵", "Ton écran d’accueil"], "cake": ["🎂🍓🍫🕯️", "La pâtisserie"], "mcdo": ["🍔🍟🥤🍦", "Le fast-food"], "kebab": ["🥙🧅🍅🌶️", "Le snack turc"], "island": ["🏝️🌴🐬⛵", "L’île au trésor"], "outfit": ["👗👠🕶️👜", "Le défilé"], "garden": ["🌴🌷🦋🪴", "Le paysagiste"]};
const TH={"Téléphone idéal":"apps","Gâteau parfait":"cake","Menu Duburger":"mcdo","Kebab parfait":"kebab","Île de rêve":"island","Tenue parfaite":"outfit","Pizza délicieuse":"pizza","Crêpe gourmande":"crepe","Burger parfait":"burger","Maison de rêve":"house","Chambre ultime":"bed","Jardin de rêve":"garden"};
const TILE={connect:'game-connect',ttt:'game-tictactoe',chess:'game-chess',checkers:'game-checkers',dots:'game-dots'};
const art=k=>{if(window.dlArt?.[k]&&!homeFeaturedGames.some(x=>x.key===k))return window.dlArt[k];try{const g=homeFeaturedGames.find(x=>x.key===k);if(g)return g.image}catch(e){}return document.querySelector('#discover .tile.'+(TILE[k]||k)+' .dl-art img')?.src};
const modal=()=>document.getElementById('duelitBoardModal');let board=null,now=null;
const open0=window.openDuelitBoardGame;window.openDuelitBoardGame=k=>{board=k;open0(k);update()};
function find(){
 const m=modal();
 if(m&&m.classList.contains('open')){const su=document.getElementById('dbSetup'),b=board||window.dlKindNow?.();return b?[b,su.hidden?null:su]:[null]}
 const id=document.querySelector('.screen.active')?.id;
 if(id==='connectFourGame')return ['connect',null];
 if(id==='ticTacToeGame')return ['ttt',null];
 if(id==='game'||id==='onlineGame'||id==='results'||id==='onlineResults'){let t;try{t=selectedTheme}catch(e){}return [TH[t]||'pizza',null]}
 if(id==='connectFour')return ['connect',document.querySelector('#connectFour .content-card')];
 if(id==='ticTacToe')return ['ttt',document.querySelector('#ticTacToe .content-card')];
 if(id==='setup'){let t;try{t=selectedTheme}catch(e){}return [TH[t]||null,document.querySelector('#setup .content-card')]}
 return [null];
}
function update(){
 const [k,anchor]=find();
 if(!k){document.body.classList.remove('gk-play');if(now){now=null;delete document.body.dataset.gk;document.querySelectorAll('.gk-hero,#gk-fx').forEach(e=>e.remove())}return}
 document.body.classList.toggle('gk-play',!anchor);
 if(now===k&&(anchor?anchor.previousElementSibling?.classList.contains('gk-hero'):!document.querySelector('.gk-hero')))return;
 now=k;document.body.dataset.gk=k;document.querySelectorAll('.gk-hero,#gk-fx').forEach(e=>e.remove());
 const src=art(k),[icons,line]=META[k],list=[...new Intl.Segmenter().segment(icons)].map(x=>x.segment);
 if(anchor&&src){const h=document.createElement('div');h.className='gk-hero';h.innerHTML='<img alt=""><span></span>';h.firstChild.src=src;h.lastChild.textContent=line;anchor.before(h)}
 const fx=document.createElement('div');fx.id='gk-fx';fx.setAttribute('aria-hidden','true');
 fx.innerHTML=Array.from({length:10},(_,i)=>`<b style="left:${(i*37+5)%96}%;font-size:${18+(i*11)%24}px;animation-duration:${14+(i*5)%13}s;animation-delay:-${(i*7)%19}s">${list[i%list.length]}</b>`).join('');
 modal()?.classList.contains('open')?modal().prepend(fx):(document.getElementById('dl-bg')||document.body).append(fx);
}
const mo=new MutationObserver(update);
for(const el of [...document.querySelectorAll('.screen'),modal(),document.getElementById('dbSetup')])el&&mo.observe(el,{attributes:true,attributeFilter:['class','hidden']});
const tt=document.getElementById('themeTitle');tt&&mo.observe(tt,{childList:true,characterData:true,subtree:true});
})();
