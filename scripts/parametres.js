(()=>{
const $=s=>document.querySelector(s),root=document.documentElement;
/* ---------- téléphone couché ---------- */
const mq=matchMedia('(orientation: landscape) and (pointer: coarse) and (max-height: 600px)');
const FRAMES=['quiFrame','prefFrame','magFrame','bowlFrame','dunoFrame','footFrame','gribouilleFrame','bombeFrame','bacFrame','golfFrame','hockeyFrame','flechettesFrame','memoFrame','reversiFrame','yamsFrame','dominoFrame','kartFrame','motoFrame','quizFrame','intrusFrame','logoFrame','dunkFrame','shootFrame','goFrame','headFrame','imposteurFrame','loupFrame','ludoFrame','moulinFrame','poolFrame','seaFrame','skipolitFrame','soliFrame','undercoverFrame','whoFrame'];
let turned=null,last='';
/* dans l'application Android ou iPhone, l'écran est bloqué à la verticale : jamais de message ni de rotation ici */
const appli=()=>{try{return !!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())}catch(e){return false}};
const shown=f=>{if(!f||!f.getClientRects().length)return false;for(let p=f;p&&p!==document.body;p=p.parentElement){const c=getComputedStyle(p);if(c.display==='none'||c.visibility==='hidden'||(p.classList.contains('screen')&&!p.classList.contains('active')))return false}return true};
/* seuls ces jeux se jouent couchés */
const wide=f=>{try{const d=f.contentDocument;if(f.id==='dunoFrame')return !!d.querySelector('#game.on');if(f.id==='poolFrame')return d.body.classList.contains('play')||d.documentElement.classList.contains('play');if(f.id==='motoFrame')return d.body.classList.contains('play');if(f.id==='kartFrame')return d.body.classList.contains('play')&&d.documentElement.classList.contains('couche')}catch(e){}return false};
/* Moto Zigzag se joue toujours couché : téléphone debout, l'image est tournée d'un quart de tour */
const debout=matchMedia('(orientation: portrait) and (pointer: coarse) and (max-width: 640px)');
const couche=()=>{if(!debout.matches)return null;return ['motoFrame','kartFrame'].map(i=>document.getElementById(i)).find(f=>shown(f)&&wide(f))||null};
function turn(){
 let f=null,up=false;
 if(mq.matches&&!appli()){f=FRAMES.map(id=>document.getElementById(id)).find(shown)||null;
  if(!f)up=true;else if(f.id==='skipolitFrame'||f.id==='headFrame'||wide(f))f=null}
 const moto=couche();if(moto)f=moto;window.dlCouche=!!moto;root.classList.toggle('dl-moto',!!moto);
 const a=(screen.orientation&&typeof screen.orientation.angle==='number')?screen.orientation.angle:(window.orientation||0),deg=moto||a===270||a===-90?90:-90;
 /* l'accueil et les pages restent dessinés à la verticale, sans message */
 if(window.dlVertical)dlVertical(up,deg);
 if(up)f=null;
 const sig=f?f.id+deg+innerWidth+'x'+innerHeight:'';
 if(sig===last)return;last=sig;
 if(turned){turned.classList.remove('dl-turned');document.querySelectorAll('[data-dlflat]').forEach(e=>e.removeAttribute('data-dlflat'))}
 turned=f;root.classList.toggle('dl-rot',!!f);root.classList.toggle('dl-p90',!!f&&deg===90);root.classList.toggle('dl-m90',!!f&&deg===-90);
 if(f){f.classList.add('dl-turned');for(let p=f.parentElement;p&&p!==document.body;p=p.parentElement)p.setAttribute('data-dlflat','');
  root.style.setProperty('--dlw',innerHeight+'px');root.style.setProperty('--dlh',innerWidth+'px');root.style.setProperty('--dla',deg+'deg')}
}
addEventListener('resize',turn);addEventListener('orientationchange',()=>setTimeout(turn,250));setInterval(turn,250);turn();

/* ---------- paramètres ---------- */
const box=$('#settings>.content-card'),lang=$('#languageSelect'),theme=$('#themeSelect');
if(!box||!lang||!theme)return;
const svg=(d,vb='0 0 32 32')=>`<svg viewBox="${vb}" aria-hidden="true">${d}</svg>`;
const ICON={
 lang:'<circle cx="16" cy="16" r="12" fill="#fff"/><g fill="none" stroke="#2f6bff" stroke-width="2"><circle cx="16" cy="16" r="12"/><ellipse cx="16" cy="16" rx="5" ry="12"/><path d="M4 16h24M6.500 9h19M6.500 23h19"/></g>',
 theme:'<path fill="#fff" d="M16 4C9 4 4 9 4 16s5 12 11 12c3 0 3-2 2-3.500s0-3.500 2.500-3.500H23c3 0 5-2.500 5-6C28 8.500 22.500 4 16 4z"/><g><circle cx="10" cy="13" r="2.400" fill="#ff4d8d"/><circle cx="15" cy="9.500" r="2.400" fill="#ffb31f"/><circle cx="21" cy="11" r="2.400" fill="#12eb78"/><circle cx="10.500" cy="20" r="2.400" fill="#2f9bff"/></g>',
 size:'<g fill="#fff"><rect x="5" y="5" width="10" height="10" rx="3"/><rect x="17" y="5" width="10" height="10" rx="3"/><rect x="5" y="17" width="10" height="10" rx="3"/><rect x="17" y="17" width="10" height="10" rx="3" opacity=".6"/></g>',
 user:'<g fill="#fff"><circle cx="16" cy="11" r="6"/><path d="M5 28c0-7 5-10 11-10s11 3 11 10z"/></g>',
 bolt:'<path fill="#fff" d="M18 3 7 18h7l-2 11 13-17h-8z"/>',
 trash:'<g fill="#fff"><path d="M7 10h18l-1.500 17a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2z"/><rect x="5" y="6" width="22" height="3.500" rx="1.700"/><rect x="12" y="3" width="8" height="4" rx="1.500"/></g>',
 bulb:'<path fill="#fff" d="M16 3a9 9 0 0 0-5 16.500V23h10v-3.500A9 9 0 0 0 16 3z"/><g fill="#fff"><rect x="11" y="24.500" width="10" height="2.500" rx="1"/><rect x="13" y="28" width="6" height="2" rx="1"/></g>',
 son:'<path fill="#fff" d="M4 12v8h5l8 7V5l-8 7z"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M21 11.500a6 6 0 0 1 0 9M24.500 7.500a12 12 0 0 1 0 17"/></g>',
 info:'<circle cx="16" cy="16" r="12" fill="#fff"/><g fill="#00b582"><circle cx="16" cy="10" r="2.300"/><rect x="14" y="14" width="4" height="11" rx="2"/></g>'};
const COLOR={son:'#ff3d9a',lang:'#2f6bff',theme:'#9b33ff',size:'#ff8a1f',user:'#00c3db',bolt:'#f5a300',trash:'#ff2476',bulb:'#ffb000',info:'#00cb87'};
const FLAG={fr:'<path fill="#0444da" d="M0 0h10v30H0z"/><path fill="#fff" d="M10 0h10v30H10z"/><path fill="#ff1b32" d="M20 0h10v30H20z"/>',
 en:'<path fill="#0a319d" d="M0 0h30v30H0z"/><path stroke="#fff" stroke-width="6" d="M0 0l30 30M30 0 0 30"/><path stroke="#f6002c" stroke-width="2.400" d="M0 0l30 30M30 0 0 30"/><path stroke="#fff" stroke-width="10" d="M15 0v30M0 15h30"/><path stroke="#f6002c" stroke-width="6" d="M15 0v30M0 15h30"/>',
 de:'<path fill="#222" d="M0 0h30v10H0z"/><path fill="#f60000" d="M0 10h30v10H0z"/><path fill="#ffcc00" d="M0 20h30v10H0z"/>',
 es:'<path fill="#d80023" d="M0 0h30v30H0z"/><path fill="#ffc400" d="M0 8h30v14H0z"/>',
 lb:'<path fill="#ff2332" d="M0 0h30v10H0z"/><path fill="#fff" d="M0 10h30v10H0z"/><path fill="#3bcbff" d="M0 20h30v10H0z"/>'};
const LANG={fr:'Français',en:'English',de:'Deutsch',es:'Español',lb:'Lëtzebuergesch'};
const rowOf=el=>el&&el.closest('.setting-row, .content-card');
const tag=(el,k)=>{if(!el)return;el.classList.add('st-card','st-'+k);el.style.setProperty('--c',COLOR[k]);
 let ic=el.querySelector('.st-ic');if(!ic){el.querySelectorAll('.dl-ic').forEach(x=>x.remove());ic=document.createElement('span');ic.className='st-ic dl-ic';ic.innerHTML=svg(ICON[k]);const h=el.querySelector(':scope>h3');h?h.prepend(ic):el.prepend(ic)}};
/* langue : un drapeau à toucher */
const langs=document.createElement('div');langs.className='st-langs';langs.setAttribute('translate','no');
langs.innerHTML=[...lang.options].map(o=>`<button type="button" data-v="${o.value}"><span>${svg(FLAG[o.value]||'','0 0 30 30')}</span>${LANG[o.value]}</button>`).join('');
lang.after(langs);lang.classList.add('st-hidden');
langs.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;lang.value=b.dataset.v;applyLanguage(b.dataset.v);paint()};
/* thème : un petit aperçu de chaque */
const themes=document.createElement('div');themes.className='st-themes';theme.after(themes);theme.classList.add('st-hidden');
themes.onclick=e=>{const q=e.target.closest('[data-app],[data-img],[data-style]');if(q)return window.dlApp&&dlApp.clicReglage(q.dataset,paint);const b=e.target.closest('[data-v]');if(!b)return;if(b.dataset.v==='fest'){window.dlApp&&dlApp.off();dlFest.choose();return paint()}theme.value=b.dataset.v;applyTheme(b.dataset.v);paint()};
function paint(){
 langs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===lang.value));
 const F=window.dlFest?.now(),aon=!!(window.dlApp&&dlApp.on()),fon=!!F&&!aon&&dlFest.on();
 const html=(F?`<button type="button" data-v="fest" aria-pressed="${fon}"><span class="pv pv-fest">${F.ic}</span><em>${F.name}</em></button>`:'')+[...theme.options].map(o=>`<button type="button" data-v="${o.value}" aria-pressed="${!fon&&!aon&&theme.value===o.value}"><span class="pv pv-${o.value}"><i></i><u></u><u></u></span><em>${o.textContent}</em></button>`).join('')+(window.dlApp?dlApp.reglage():'');
 if(themes.dataset.h!==html){themes.dataset.h=html;themes.innerHTML=html}
}
const hero=document.createElement('div');hero.className='st-hero';
hero.innerHTML=`<div class="st-gear">${svg('<path fill="#fff" d="M13.500 2h5l.800 4 2.600 1.100 3.400-2.300 3.500 3.500-2.300 3.400 1.100 2.600 4 .800v5l-4 .800-1.100 2.600 2.300 3.400-3.500 3.500-3.400-2.300-2.600 1.100-.800 4h-5l-.800-4-2.600-1.100-3.400 2.300-3.500-3.500 2.300-3.400-1.100-2.600-4-.800v-5l4-.800 1.100-2.600-2.300-3.400 3.500-3.500 3.400 2.300 2.600-1.100z"/><circle cx="16" cy="17.500" r="5" fill="#752cff"/>','0 0 33 34')}</div>`;
const title=$('#settings>.page-title');if(title){title.before(hero);hero.append(title)}
/* le son : une barre pour la musique, une pour les bruits des jeux */
const son=document.createElement('div');son.className='setting-row dl-son';
son.innerHTML='<div><strong>Son</strong><small>Règle le volume de la musique et des bruits séparément.</small></div><div class="st-son"></div>';
rowOf(theme).after(son);
const barresSon=()=>{const D=window.DAudio;if(!D)return;const z=son.querySelector('.st-son'),h='<p>Musique</p>'+D.barre('vm','Volume de la musique')+'<p>Sons du jeu</p>'+D.barre('vs','Volume des sons du jeu');if(z.dataset.h!==h&&!z.contains(document.activeElement)){z.dataset.h=h;z.innerHTML=h}};
if(window.DAudio)DAudio.barres(son);
function dress(){
 barresSon();tag(son,'son');
 tag(rowOf(lang),'lang');tag(rowOf(theme),'theme');tag($('#settings .dl-zoom-set')?.closest('.setting-row'),'size');
 tag($('#settingsAccountCard'),'user');tag($('#iconChoiceOriginal')?.closest('.content-card'),'bolt');
 tag($('#settings [onclick="clearHistory()"]')?.closest('.setting-row'),'trash');tag($('#settings .rk-open')?.closest('.setting-row'),'bulb');
 tag($('#settings .version-label')?.closest('.setting-row'),'info');
 const acc=$('#settingsAccountCard');
 if(acc&&!acc.querySelector('.st-login')){const b=document.createElement('button');b.type='button';b.className='st-login';b.textContent='Se connecter';b.onclick=()=>openProfileLogin();acc.append(b)}
 const out=$('#settingsSignOutButton'),lg=acc?.querySelector('.st-login');if(lg)lg.hidden=!!out&&out.style.display!=='none';
 /* la boîte à idées en haut (après la taille) ; le compte tout en bas, juste avant la ligne « Application » */
 const idea=$('#settings .st-bulb'),app=$('#settings .st-info'),taille=$('#settings .st-size')||son;if(idea&&taille&&taille.nextElementSibling!==idea)taille.after(idea);if(acc&&app&&app.previousElementSibling!==acc)app.before(acc);
 if(title)[...title.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.includes('⚙️'))n.textContent=n.textContent.replace('⚙️','').trim()});
 paint();
}
dress();
const nav=window.navigateTo;window.navigateTo=function(id){const r=nav.apply(this,arguments);if(id==='settings'){dress();setTimeout(dress,300)}return r};
setInterval(()=>{if($('#settings.active'))dress()},800);
})();
