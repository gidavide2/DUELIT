(()=>{
const S={
p:'<circle cx="50" cy="31" r="13"/><path d="M38 46h24l-5 5c1 13 7 19 13 26H30c6-7 12-13 13-26z"/>',
r:'<path d="M27 18h11v9h7v-9h10v9h7v-9h11v20l-8 7 3 32H32l3-32-8-7z"/>',
n:'<path d="M34 77c0-20 17-22 17-35l-13 9c-6 3-13 0-13-6l16-21 2-12 9 9c17 2 24 18 22 56z"/><circle class="eye" cx="46" cy="30" r="3"/>',
b:'<circle cx="50" cy="14" r="6"/><path d="M50 21c14 10 20 21 13 33l-4 5c2 8 6 13 10 18H31c4-5 8-10 10-18l-4-5c-7-12-1-23 13-33z"/><path class="line" d="M50 32v17M42 40h16"/>',
q:'<circle cx="19" cy="27" r="6"/><circle cx="34" cy="18" r="6"/><circle cx="50" cy="14" r="6"/><circle cx="66" cy="18" r="6"/><circle cx="81" cy="27" r="6"/><path d="M21 33l15 18-2-27 14 25 2-28 2 28 14-25-2 27 15-18-10 44H31z"/>',
k:'<path d="M46 6h8v7h7v8h-7v9h-8v-9h-7v-8h7z"/><path d="M50 32c6-10 30-8 30 9 0 10-9 15-13 24l2 12H31l2-12c-4-9-13-14-13-24 0-17 24-19 30-9z"/><path class="line" d="M35 66h30"/>'};
const url=(t,c)=>{const w=c==='w',f=w?'#fffaf0':'#2b2522',o=w?'#2b2522':'#0d0b0a',d=w?'#2b2522':'#f9ead3';
return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><style>.line{fill:none;stroke:${d};stroke-width:4;stroke-linecap:round}.eye{fill:${d};stroke:none}</style><g fill="${f}" stroke="${o}" stroke-width="3.5" stroke-linejoin="round">${S[t]}<rect x="23" y="78" width="54" height="13" rx="4"/></g></svg>`)};
let flat=false;try{flat=localStorage.getItem('duelit-chess-view')==='2d'}catch(e){}
const P3=window.dlPiece;
window.dlPiece=(t,c)=>P3(t,c).replace('class="dl3"',`class="dl3" data-p="${c+t}"`).replace(/src="[^"]*"/,m=>flat?`data-3d="1" src="${url(t,c)}"`:m);
const eye='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
function init(){const play=document.getElementById('dbPlay'),board=document.getElementById('dbBoard');if(!play||!board)return;
 const b=document.createElement('button');b.type='button';b.className='dl-view';
 const paint=()=>{document.body.classList.toggle('dl-chess2d',flat);b.innerHTML=eye+'<b>'+(flat?'3D':'2D')+'</b>';b.setAttribute('aria-label',flat?'Voir en 3D':'Voir de dessus');
  board.querySelectorAll('img.dl3[data-p]').forEach(i=>{const c=i.dataset.p[0],t=i.dataset.p[1],src=flat?url(t,c):P3(t,c).match(/src="([^"]*)"/)[1];if(i.getAttribute('src')!==src)i.setAttribute('src',src)})};
 b.onclick=()=>{flat=!flat;try{localStorage.setItem('duelit-chess-view',flat?'2d':'3d')}catch(e){}paint()};
 play.prepend(b);const vis=()=>{const h=!board.classList.contains('db-chess');if(b.hidden!==h)b.hidden=h};
 new MutationObserver(vis).observe(board,{attributes:true,attributeFilter:['class']});paint();vis()}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
