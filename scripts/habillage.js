
(()=>{
/* définitions communes aux pièces d'échecs */
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="dlIvory" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffefa"/><stop offset=".55" stop-color="#fbe9c1"/><stop offset="1" stop-color="#ddb677"/></linearGradient><linearGradient id="dlEbony" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7864a9"/><stop offset=".45" stop-color="#37285f"/><stop offset="1" stop-color="#120b26"/></linearGradient></defs></svg>');
const base='<path d="M9.5 41h26c.6 0 1-.5 1-1.2v-1.6c0-1.4-1.4-2.4-3-2.4h-22c-1.6 0-3 1-3 2.4v1.6c0 .7.4 1.2 1 1.2z"/>';
const P={
 p:'<path d="M17 20h11c1.3 0 1.3 2.6 0 2.6h-1.3c0 5.400 1.8 9.400 5.3 13.2H13c3.5-3.800 5.3-7.8 5.3-13.2H17c-1.3 0-1.3-2.6 0-2.6z"/><circle cx="22.5" cy="14" r="6.6"/>',
 r:'<path d="M11.5 8h5v4h3.5V8h5v4H29V8h4.5v8.500l-3.5 3 1.5 16.3h-18L15 19.5l-3.5-3z"/><path class="ln" d="M15.5 20h14M14.3 31.500h16.4"/>',
 n:'<path d="M13 36c0-7 3-10.5 7.500-14l-2 .3-4.2 4.2c-2.3 1.7-6.3-.4-5.3-3.6l6-10.400c.9-1.5 2.3-2.8 3.5-3.6l.3-5 4.200 3.8C31 9 35 16 34.5 24c-.3 5-1.500 8.5-1.5 12z"/><circle class="ln" cx="18.3" cy="14.500" r=".9"/><path class="ln" d="M25 11c4 2.5 6 7.5 5.500 13"/>',
 b:'<path d="M14.500 36c2.5-2.5 3.5-5 3.700-7.500h8.6c.2 2.500 1.2 5 3.700 7.500z"/><path d="M22.500 8.500c5 3.500 8 7.800 8 12 0 3.600-2.2 6.2-4.2 7.500h-7.6c-2-1.3-4.200-3.900-4.200-7.500 0-4.2 3-8.5 8-12z"/><circle cx="22.5" cy="6" r="3"/><path class="ln" d="M22.500 15v7.5M19 18.700h7"/>',
 q:'<path d="M12.5 36L8 14.500l7.5 9 1.500-14 5.5 13 5.500-13 1.5 14 7.5-9L32.500 36z"/><circle cx="8" cy="12" r="2.6"/><circle cx="17" cy="7" r="2.6"/><circle cx="28" cy="7" r="2.6"/><circle cx="37" cy="12" r="2.6"/><path class="ln" d="M13.500 31.500h18"/>',
 k:'<path d="M20.600 3h3.8v3.400h3.4v3.800h-3.4V15h-3.8v-4.800h-3.4V6.400h3.4z"/><path d="M13 36c0-4-6-8.500-6-14.500 0-5 3.800-7.500 7.500-7.500 3.500 0 6.500 2 8 5 1.500-3 4.500-5 8-5 3.700 0 7.500 2.500 7.500 7.500 0 6-6 10.500-6 14.500z"/><path class="ln" d="M13.500 31c5.500-2.400 12.500-2.400 18 0"/>'
};
window.dlPiece=(t,c)=>`<svg class="dl-piece ${c==='w'?'w':'b'}" viewBox="0 0 45 45" aria-hidden="true">${P[t]}${base}</svg>`;
window.dlCrown='<svg class="dl-crown" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18L2 6.5l5.500 4.5L12 3.500l4.5 7.5L22 6.5 21 18zM3.500 19.500h17v2.500h-17z"/></svg>';

/* ---------- vignettes en 3D ---------- */
const R3D={'skip':'images/vignettes/skipolit.webp','uno':'images/vignettes/duno.webp','dots':'images/vignettes/petits-carres.webp','pizza':'images/vignettes/pizza.webp','burger':'images/vignettes/burger.webp','garden':'images/vignettes/jardin.webp','bed':'images/vignettes/chambre.webp','house':'images/vignettes/maison.webp','crepe':'images/vignettes/crepe.webp','wolf':'images/vignettes/loup-garou.webp','impostor':'images/vignettes/imposteur.webp','undercover':'images/vignettes/undercover.webp'};
const shared=k=>{try{return homeFeaturedGames.find(g=>g.key===k)?.image}catch(e){return null}};
const map={'game-connect':'connect','game-tictactoe':'ttt','game-chess':'chess','game-checkers':'checkers','game-dots':'dots','game-cards-skip':'skip','game-cards-uno':'uno',pizza:'pizza',garden:'garden',bed:'bed',burger:'burger',house:'house',crepe:'crepe','game-werewolf':'wolf','game-impostor':'impostor','game-undercover':'undercover'};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('#home .tile,#discover .tile').forEach((tile,n)=>{
 const cls=Object.keys(map).find(c=>tile.classList.contains(c));if(!cls)return;
 const key=map[cls],src=R3D[key]||shared(key);const old=tile.firstElementChild,copy=tile.lastElementChild;if(!src||!old||old===copy)return;
 const art=document.createElement('span');art.className='dl-art';art.setAttribute('aria-hidden','true');
 const img=new Image();img.src=src;img.alt='';img.decoding='async';img.style.animationDelay=(-n*1.7)+'s';art.appendChild(img);
 old.replaceWith(art);copy.classList.add('dl-copy');tile.classList.add('dl-tile');tile.classList.remove('illustrated-game-tile');
 if(still||tile.disabled)return;
 /* relief : la carte s'incline sous le doigt ou la souris */
 tile.addEventListener('pointermove',e=>{const r=tile.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tile.style.transform=`perspective(600px) rotateX(${-y*14}deg) rotateY(${x*16}deg) translateY(-4px)`});
 ['pointerleave','pointerup','pointercancel'].forEach(ev=>tile.addEventListener(ev,()=>tile.style.transform=''));
});
/* ---------- fond animé ---------- */
const bg=document.createElement('div');bg.id='dl-bg';bg.setAttribute('aria-hidden','true');
bg.innerHTML='<i></i><i></i><i></i><i></i>'+Array.from({length:16},(_,i)=>`<b class="s${i%4}" style="left:${(i*61+7)%100}%;width:${14+(i*13)%30}px;animation-duration:${18+(i*7)%20}s;animation-delay:-${(i*11)%31}s"></b>`).join('');
document.body.prepend(bg);
})();
