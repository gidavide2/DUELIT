/* Site ouvert sur un téléphone couché : la page garde exactement son dessin vertical, comme si l'écran n'avait pas tourné.
   La page est retournée d'un quart de tour ; tailles d'écran, positions et règles de style sont lues « à la verticale ». */
(()=>{
const root=document.documentElement,d=(o,k)=>Object.getOwnPropertyDescriptor(o,k);
const lW=()=>root.clientWidth;
const dW=d(window,'innerWidth'),dH=d(window,'innerHeight'),vraiW=()=>dW&&dW.get?dW.get.call(window):lW(),vraiH=()=>dH&&dH.get?dH.get.call(window):root.clientHeight;
let on=false,deg=0,W=0,H=0;/* W, H : largeur et hauteur à la verticale */
/* ---- lectures ---- */
const px=(x,y)=>deg===-90?W-y:y,py=(x,y)=>deg===-90?x:H-x;
const prop=(o,k,get)=>{const a=d(o,k);if(!a||!a.get||!a.configurable)return;Object.defineProperty(o,k,{configurable:true,enumerable:a.enumerable,set:a.set,get(){return on?get.call(this,a.get):a.get.call(this)}})};
prop(window,'innerWidth',()=>W);prop(window,'innerHeight',()=>H);
for(const k of ['scrollY','pageYOffset'])prop(window,k,()=>document.body.scrollTop);
const st=window.scrollTo;window.scrollTo=function(...a){return on?document.body.scrollTo(...a):st.apply(window,a)};
const gr=Element.prototype.getBoundingClientRect;
Element.prototype.getBoundingClientRect=function(){const r=gr.call(this);if(!on)return r;return deg===-90?new DOMRect(W-r.bottom,r.left,r.height,r.width):new DOMRect(r.top,H-r.right,r.height,r.width)};
for(const P of [window.MouseEvent,window.Touch])if(P){const X=d(P.prototype,'clientX'),Y=d(P.prototype,'clientY');if(!X||!Y||!X.get)continue;
 const lx=e=>X.get.call(e),ly=e=>Y.get.call(e);
 for(const k of ['clientX','x','pageX'])prop(P.prototype,k,function(){return px(lx(this),ly(this))});
 for(const k of ['clientY','y'])prop(P.prototype,k,function(){return py(lx(this),ly(this))});
 prop(P.prototype,'pageY',function(){return py(lx(this),ly(this))+document.body.scrollTop})}
const ef=document.elementFromPoint;document.elementFromPoint=function(x,y){return on?(deg===-90?ef.call(document,y,W-x):ef.call(document,H-y,x)):ef.call(document,x,y)};
/* ---- conditions de taille ---- */
const mm=window.matchMedia.bind(window);
const cond=q=>q.toLowerCase().split(',').some(p=>{let t=p.trim(),non=false;if(/^not\b/.test(t)){non=true;t=t.replace(/^not\s+/,'')}
 const ok=t.replace(/^only\s+/,'').split(/\s+and\s+/).every(c=>{c=c.trim();const m=c.match(/^\(\s*(min|max)-(width|height)\s*:\s*([\d.]+)(px|em|rem)\s*\)$/);
  if(m){const v=m[3]*(m[4]==='px'?1:16),t=m[2]==='width'?W:H;return m[1]==='min'?t>=v:t<=v}
  const o=c.match(/^\(\s*orientation\s*:\s*(\w+)\s*\)$/);return o?o[1]==='portrait':mm(c).matches});return non?!ok:ok});
window.matchMedia=q=>{const l=mm(q);if(!on||!/width|height|orientation/.test(q))return l;return new Proxy(l,{get(t,k){if(k==='matches')return cond(q);const v=t[k];return typeof v==='function'?v.bind(t):v}})};
/* ---- règles de style ---- */
const vus=new Map();
const UN=/(\d)([dsl]?)v([hw])\b/g,EN=/env\(\s*safe-area-inset-(top|left|right)\s*(?:,[^()]*)?\)/g;
const trad=c=>c.replace(UN,(m,n,p,a)=>n+p+'v'+(a==='h'?'w':'h')).replace(EN,(m,c)=>c==='top'?'env(safe-area-inset-left,0px)':'0px');
function regles(l){for(const r of l){
 if(r.media&&r.cssRules){if(!vus.has(r)&&/width|height|orientation/.test(r.media.mediaText)){vus.set(r,r.media.mediaText)}if(vus.has(r))r.media.mediaText=cond(vus.get(r))?'all':'not all'}
 else if(r.style&&r.selectorText&&!vus.has(r)){const c=r.style.cssText;if(/\d[dsl]?v[hw]\b|safe-area/.test(c)){vus.set(r,c);r.style.cssText=trad(c)}}
 if(r.cssRules)regles(r.cssRules)}}
let nf=0;const feuilles=()=>{nf=document.styleSheets.length;for(const s of document.styleSheets)try{regles(s.cssRules)}catch(e){}};
const rendre=()=>{for(const [r,t] of vus)try{if(r.media)r.media.mediaText=t;else r.style.cssText=t}catch(e){}vus.clear()};
/* ---- tourner ---- */
const base=document.createElement('style');base.textContent=`html.dl-page{position:fixed!important;left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;margin:0!important;width:var(--pgw)!important;height:var(--pgh)!important;min-width:0!important;max-width:none!important;overflow:hidden!important;transform:translate(-50%,-50%) rotate(var(--pga))!important;scroll-behavior:auto!important}
html.dl-page body{height:100%!important;min-height:0!important;overflow:hidden auto!important;-webkit-overflow-scrolling:touch}
html.dl-page,html.dl-page body,html.dl-page :is(#homeGameCarousel,.hero-game-carousel){touch-action:pan-x pan-y!important}`;document.head.append(base);
window.dlVertical=(oui,angle)=>{
 const w=vraiH(),h=vraiW();
 if(!oui){if(!on)return;const y=document.body.scrollTop;on=false;root.classList.remove('dl-page');rendre();dispatchEvent(new Event('resize'));st.call(window,{top:y,behavior:'instant'});return}
 if(on&&deg===angle&&W===w&&H===h){if(document.styleSheets.length!==nf)feuilles();return}
 const y=on?document.body.scrollTop:(d(window,'scrollY')?window.scrollY:0);
 on=true;deg=angle;W=w;H=h;root.style.setProperty('--pgw',W+'px');root.style.setProperty('--pgh',H+'px');root.style.setProperty('--pga',deg+'deg');root.classList.add('dl-page');feuilles();document.body.scrollTop=y;dispatchEvent(new Event('resize'))};
})();
