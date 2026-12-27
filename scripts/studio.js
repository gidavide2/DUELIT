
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
/* l'icône choisie s'affiche à l'accueil et au démarrage */
const sync=()=>{let v='duelit';try{const g=localStorage.getItem('duelit-app-icon');v=['blue','original'].includes(g)?g:'duelit'}catch(e){}document.documentElement.dataset.ic=v;
 const src=v==='duelit'?new URL('apple-touch-icon.png',document.baseURI).href:document.querySelector(v==='blue'?'#iconChoiceBlue img':'#iconChoiceOriginal img')?.src;
 if(src)for(const l of document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]'))l.href=src};
const pick=window.selectAppIcon;window.selectAppIcon=n=>{pick(n);sync()};sync();
})();
