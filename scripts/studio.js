
(()=>{
/* les listes déroulantes deviennent de grands boutons */
const skip=['tttMode','c4Mode','dbMode'];
function chips(){
 if(!document.body.dataset.gk)return;
 for(const sel of document.querySelectorAll('#dbSetup select,#ticTacToe select,#connectFour select,#setup select')){
  if(skip.includes(sel.id)||sel.options.length<2||sel.options.length>6)continue;
  let box=sel.nextElementSibling?.classList.contains('dl-chips')?sel.nextElementSibling:null;
  const sig=sel.value+'|'+[...sel.options].map(o=>o.value+o.text).join('~')+'|'+sel.disabled;
  if(box?.dataset.sig===sig)continue;
  if(!box){box=document.createElement('div');box.className='dl-chips';sel.after(box);sel.classList.add('dl-chipped');sel.tabIndex=-1}
  box.dataset.sig=sig;box.style.setProperty('--n',sel.options.length===4?2:Math.min(3,sel.options.length));
  box.replaceChildren(...[...sel.options].map(o=>{const b=document.createElement('button');b.type='button';b.textContent=o.text;b.disabled=sel.disabled;b.setAttribute('aria-pressed',o.value===sel.value);
   b.onclick=e=>{e.preventDefault();e.stopPropagation();sel.value=o.value;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}));chips()};return b}));
 }
}
setInterval(chips,200);
/* paramètres : une pastille par rubrique */
function badges(){
 const root=document.querySelector('#settings>.content-card');if(!root||root.querySelector('.st-card'))return;
 const put=(el,ic,c,at)=>{if(!el)return;el.style.setProperty('--c',c);if(!at.querySelector(':scope>.dl-ic'))at.insertAdjacentHTML('afterbegin',`<span class="dl-ic" aria-hidden="true">${ic}</span>`)};
 const rows=[...root.querySelectorAll('.setting-row')],cards=[...root.querySelectorAll(':scope>.content-card,:scope>div>.content-card')];
 const look=[['languageSelect','🌍','#3280ff'],['theme','🎨','#a84dff'],['history','🗂️','#ff3599'],['','✨','#00c986']];
 rows.forEach(r=>{const h=r.innerHTML,m=h.includes('languageSelect')?look[0]:/data-i18n="appearance|theme/i.test(h)?look[1]:h.includes('data-i18n="history"')?look[2]:look[3];put(r,m[1],m[2],r)});
 cards.forEach(c=>{const h=c.querySelector('h3'),icon=!!c.querySelector('.icon-choice-grid');if(!h)return;c.style.setProperty('--c',icon?'#ffa101':'#00bada');
  if(!h.querySelector('.dl-ic'))h.insertAdjacentHTML('afterbegin',`<span class="dl-ic" aria-hidden="true">${icon?'⚡':'👤'}</span>`)});
}
setInterval(()=>{if(document.querySelector('#settings.active'))badges()},300);
/* deux choix séparés : l'icône dans le jeu, et celle de l'écran d'accueil du téléphone */
const lireI=(k,l,d)=>{try{const g=localStorage.getItem(k);return l.includes(g)?g:d}catch(e){return d}};
const sync=()=>{document.documentElement.dataset.ic=lireI('duelit-app-icon',['original','texte'],'duelit')};
const TEL={duelit:'apple-touch-icon.png',eclair:'images/application/telephone-eclair.png',original:'images/application/telephone-original.png'};
const seul=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const tel=()=>{const v=lireI('duelit-tel-icon',Object.keys(TEL),'duelit'),u=new URL(TEL[v],document.baseURI).href;
 let l=document.querySelector('link[rel="apple-touch-icon"]');if(!l||l.href!==u){const n=document.createElement('link');n.rel='apple-touch-icon';n.href=u;l?l.replaceWith(n):document.head.append(n)}
 let i=document.querySelector('link[rel="icon"]');if(!i){i=document.createElement('link');i.rel='icon';document.head.append(i)}if(i.href!==u)i.href=u;
 for(const [k,id] of [['duelit','iconTelDuelit'],['eclair','iconTelEclair'],['original','iconTelOriginal']])document.getElementById(id)?.classList.toggle('selected',k===v);
 const m=document.getElementById('iconTelMessage');if(m)m.textContent=seul()?'Pour la changer : ouvre DUELIT dans Safari ou Chrome, choisis ici ton icône, puis ajoute de nouveau le jeu à l’écran d’accueil. Tu pourras supprimer l’ancienne.':'Choisis, puis ajoute DUELIT à l’écran d’accueil (menu « Partager » sur iPhone). S’il y est déjà, supprime l’ancienne icône et ajoute-le de nouveau.'};
window.dlIconeTel=v=>{if(!TEL[v])return;try{localStorage.setItem('duelit-tel-icon',v)}catch(e){}tel()};tel();
/* dans l'application installée depuis un magasin, l'icône vient du magasin */
if(window.dlQ&&dlQ.appli())document.getElementById('iconesTelephone')?.remove();
const pick=window.selectAppIcon;window.selectAppIcon=n=>{pick(n);sync()};sync();
})();
