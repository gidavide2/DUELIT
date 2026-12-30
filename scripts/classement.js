(()=>{
const $=s=>document.querySelector(s),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='duelit-ranking';
const load=()=>{try{const a=JSON.parse(localStorage.getItem(KEY));return Array.isArray(a)?a:[]}catch(e){return []}};
const essai=n=>/^@?jeuxtest$/i.test(n);
window.dlRank=(g,p,w)=>{p=(p||[]).map(x=>String(x).trim()).filter(Boolean);if(!p.length)return;
 /* le compte de test ne compte pas */
 if(window.dlVolts&&dlVolts.test||p.some(essai))return;
 const a=load(),last=a[a.length-1],r={g,p,w:(w||[]).filter(x=>p.includes(x)),d:!(w||[]).length,t:Date.now()};
 if(last&&last.g===g&&r.t-last.t<4000&&String(last.p)===String(r.p))return;
 a.push(r);try{localStorage.setItem(KEY,JSON.stringify(a.slice(-600)))}catch(e){}};
addEventListener('message',e=>{const r=e.data&&e.data.dlRes;if(r&&typeof r.g==='string')dlRank(r.g,r.p,r.w)});
const NAMES={auction:'Enchères',connect:'Duel 4',ttt:'Morpion',chess:'Échecs',checkers:'Dames',dots:'Points et carrés',skip:'SkiPolit',duno:'DUNO',imposteur:'Imposteur',undercover:'Undercover',loup:'Loup-Garou',moulin:'Moulin',ludo:'Ludo',go:'Go',pool:'Duel Pool',sea:'Bataille navale',bowl:'Bowling',mag:'Magnat',qui:'Qui entre nous ?',pref:'Tu préfères ?',who:'Qui est-ce ?',soli:'Solitaire',foot:'Mini Foot',gribouille:'Gribouille',bombe:'Bombamots',bac:'Alphabac',golf:'Mini Golf',hockey:'Air Hockey',flechettes:'Dans le Mille',memo:'Mémo Flip',reversi:'Reversi',yams:'Yams',domino:'Dominos',kart:'Turbo Kart',moto:'Moto Zigzag',quiz:'Quizoo',intrus:'Lynxo',logo:'Logo Flash',dunk:'Sky Dunk',shoot:'Swish'};
const art=k=>(window.dlArt||{})[k]||(()=>{try{return homeFeaturedGames.find(g=>g.key===k).image}catch(e){return ''}})();
const hue=n=>[...n].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,7);
const face=n=>`<i class="rk-face" style="--h:${hue(n)}" translate="no">${esc([...n][0]||'?').toUpperCase()}</i>`;
function table(list){
 const m={};
 for(const r of list)if(!r.p.some(essai))for(const n of r.p){const x=m[n]||(m[n]={n,pts:0,win:0,draw:0,play:0});x.play++;if(r.w.includes(n)){x.win++;x.pts+=3}else if(r.d){x.draw++;x.pts++}}
 return Object.values(m).sort((a,b)=>b.pts-a.pts||b.win-a.win||a.play-b.play);
}
let filter='';
window.dlRanking=()=>{
 const box=$('#rkBody');if(!box)return;const all=load(),games=[...new Set(all.map(r=>r.g))];
 if(filter&&!games.includes(filter))filter='';
 const rows=table(filter?all.filter(r=>r.g===filter):all),top=rows.slice(0,3);
 const step=(x,k)=>x?`<div class="rk-step p${k}">${face(x.n)}<b translate="no">${esc(x.n)}</b><span><em translate="no">${x.pts}</em> <small>pts</small></span><u>${k}</u></div>`:`<div class="rk-step p${k} empty"><i class="rk-face">?</i><b>—</b><span></span><u>${k}</u></div>`;
 box.innerHTML=`<p class="rk-sub">Les parties jouées sur cet appareil. Victoire : 3 points, égalité : 1 point.</p>
 ${games.length?`<div class="rk-chips"><button type="button" data-g="" aria-pressed="${!filter}">🌍 <span>Tous les jeux</span></button>${games.map(g=>`<button type="button" data-g="${g}" aria-pressed="${filter===g}">${art(g)?`<img alt="" src="${art(g)}">`:''}<span>${NAMES[g]||g}</span></button>`).join('')}</div>`:''}
 <div class="rk-podium">${step(top[1],2)}${step(top[0],1)}${step(top[2],3)}</div>
 ${rows.length?`<div class="rk-list">${rows.map((x,i)=>`<div class="rk-row"><strong translate="no">${i+1}</strong>${face(x.n)}<div><b translate="no">${esc(x.n)}</b><small><span>Victoires</span> <i translate="no">${x.win}</i> · <span>Parties</span> <i translate="no">${x.play}</i></small></div><em translate="no">${x.pts}</em></div>`).join('')}</div><button type="button" class="rk-reset">Effacer le classement</button>`:'<div class="rk-empty">Termine une partie et ton nom apparaîtra ici.</div><button type="button" class="rk-play" onclick="navigateTo(\'discover\')">Choisir un jeu</button>'}`;
};
document.addEventListener('click',e=>{
 const c=e.target.closest('#rkBody [data-g]');if(c){filter=c.dataset.g;return dlRanking()}
 if(e.target.closest('.rk-reset')&&confirm('Effacer le classement ?')){localStorage.removeItem(KEY);dlRanking()}
});

/* ---------- paramètres : les idées sont ici ---------- */
const card=$('#settings .content-card');
if(card){const row=document.createElement('div');row.className='setting-row rk-ideas';
 row.innerHTML='<div><strong>Boîte à idées</strong><small>Propose une idée pour améliorer DUELIT.</small></div><button type="button" class="rk-open">💡 <span>Ouvrir</span></button>';
 row.querySelector('button').onclick=()=>navigateTo('ideas');card.append(row)}

/* ---------- page des idées ---------- */
const ideas=$('#ideas'),input=$('#ideaInput');
if(ideas&&input){
 const hero=document.createElement('div');hero.className='id-hero';hero.innerHTML='<div class="id-bulb">💡</div><div><b>Ton idée compte</b><span>Un nouveau jeu, un détail à changer, un bug : écris-le ici.</span></div>';
 ideas.querySelector('.page-title').after(hero);
 const chips=document.createElement('div');chips.className='id-chips';
 chips.innerHTML=[['🎮','Nouveau jeu'],['🎨','Design'],['🛠️','Bug']].map(([i,t])=>`<button type="button" data-i="${i}">${i} <span>${t}</span></button>`).join('');
 input.before(chips);
 const n=document.createElement('small');n.className='id-count';n.setAttribute('translate','no');input.after(n);
 const count=()=>{n.textContent=input.value.length+' / 500'};
 chips.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.textContent.trim()+' : ';input.value=t+input.value.replace(/^(🎮|🎨|🛠️)[^:]*: /u,'');input.focus();count()};
 input.addEventListener('input',count);count();
 const pub=window.publishIdea;window.publishIdea=function(){pub.apply(this,arguments);count()};
}

/* ---------- connexion : l'écran suit tout de suite ---------- */
const stored=()=>{try{return Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k)&&localStorage.getItem(k))}catch(e){return false}};
function gate(on){
 const g=$('#profileGuestGate'),m=$('#profileMemberContent');if(!g||!m)return;
 /* connecté mais pseudo ou nouveau mot de passe à choisir : la carte reste affichée */
 const todo=on&&(!$('#authNewPassword').hidden||$('#onlineProfileSetup').style.display==='block');if(todo)on=false;
 g.style.display=on?'none':'block';m.style.display=on?'block':'none';
 if(on){renderProfile();head()}
}
const refresh0=window.onlineRefreshAuth;let running=null,again=false,fromProfile=false;
window.onlineRefreshAuth=function(){
 /* une demande arrivée pendant une autre n'est plus perdue : on refait un tour */
 if(running){again=true;return running}
 running=(async()=>{try{do{again=false;try{await refresh0()}finally{gate(duelProfileAuthenticated);updateSettingsAccount()}}while(again)}finally{running=null}
  if(duelProfileAuthenticated&&fromProfile&&$('#online.active')&&onlineProfile?.username){fromProfile=false;navigateTo('profile')}})();
 return running;
};
window.refreshProfileGate=async function(){
 gate(duelProfileAuthenticated||stored());
 try{await initializeDuelSupabase();const {data:{session}}=await duelSupabase.auth.getSession();duelProfileAuthenticated=!!session;gate(!!session);
  if(session&&!onlineProfile)await window.onlineRefreshAuth()}catch(e){}
};
const login0=window.openProfileLogin;window.openProfileLogin=function(){return login0.apply(this,arguments)};
const resume=()=>{if(window.duelSupabase!==undefined||stored())window.onlineRefreshAuth().catch(()=>{})};
addEventListener('pageshow',resume);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&stored())window.onlineRefreshAuth().catch(()=>{})});
if(stored())setTimeout(()=>window.onlineRefreshAuth().catch(()=>{}),400);

/* ---------- profil ---------- */
const member=$('#profileMemberContent');
function head(){
 const name=(typeof onlineProfile!=='undefined'&&onlineProfile?.display_name)||'';
 const all=load(),mine=name||'Moi',court=window.dlMoi&&dlMoi.nom()||mine,played=all.length,won=all.filter(r=>r.w.includes(mine)||r.w.includes(court)||r.w.includes('Moi')||r.w.includes('Joueur 1')).length;
 const set=(q,v)=>{const e=$(q);if(e&&e.textContent!==''+v)e.textContent=v};
 if(name)set('#profile .profile-name',name);
 window.dlMoi&&dlMoi.peindre();
 const at=$('#profile .pf-at');if(at)at.textContent=onlineProfile?.username?'@'+onlineProfile.username:'';
 set('#profileGames',played);set('#profileWins',won);
 const lv=Math.max(1+Math.floor((played+won)/5),window.dlNiveauGarde||0);window.dlNiveau=lv;set('#pfLevel',lv);
 const bar=$('#pfBar');if(bar)bar.style.width=((played+won)%5)*20+'%';
}
if(member){
 const av=member.querySelector('.profile-avatar'),nm=member.querySelector('.profile-name'),sub=member.querySelector('.profile-name+p');
 const hero=document.createElement('div');hero.className='pf-hero';av.before(hero);
 hero.append(av,nm);nm.insertAdjacentHTML('afterend','<p class="pf-at" translate="no"></p><div class="pf-level"><b><span>Niveau</span> <i id="pfLevel" translate="no">1</i></b><u><s id="pfBar"></s></u></div>');
 sub?.remove();
 const act=document.createElement('div');act.className='pf-act';
 act.innerHTML='<button type="button" data-a="ranking">🏆 <span>Classement</span></button><button type="button" data-a="settings">⚙️ <span>Paramètres</span></button>';
 act.onclick=e=>{const b=e.target.closest('[data-a]');if(b)navigateTo(b.dataset.a)};
 hero.after(act);
 ['🎮','🎁','💰','🏆'].forEach((ic,i)=>{const c=member.querySelectorAll('.stat-card')[i];if(c)c.insertAdjacentHTML('afterbegin',`<i class="pf-ic" aria-hidden="true">${ic}</i>`)});
 const rp=window.renderProfile;window.renderProfile=function(){rp.apply(this,arguments);head()};
}
const nav=window.navigateTo;window.navigateTo=function(id){const r=nav.apply(this,arguments);if(id==='ranking')dlRanking();return r};
dlRanking();
})();
