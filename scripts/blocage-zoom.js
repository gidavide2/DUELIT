(()=>{
const no=e=>{if(e.cancelable)e.preventDefault()},o={passive:false,capture:true};
['gesturestart','gesturechange','gestureend','dblclick'].forEach(t=>document.addEventListener(t,no,o));
['touchstart','touchmove'].forEach(t=>document.addEventListener(t,e=>{if(e.touches.length>1)no(e)},o));
document.addEventListener('wheel',e=>{if(e.ctrlKey)no(e)},o);
/* ordinateur : la molette fait défiler la page même si la souris est à côté de la colonne */
const room=(el,d)=>d>0?el.scrollTop+el.clientHeight<el.scrollHeight-1:el.scrollTop>0;
const scrolls=el=>el.scrollHeight>el.clientHeight+1&&(el===document.scrollingElement?getComputedStyle(el).overflowY!=='hidden':/auto|scroll/.test(getComputedStyle(el).overflowY));
document.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 const d=e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1);if(!d)return;
 let layer=null;
 for(let el=e.target;el&&el.nodeType===1;el=el.parentElement){
  if(el!==document.body&&scrolls(el)&&room(el,d))return;
  const r=el.getBoundingClientRect();
  if(!layer&&el!==document.body&&getComputedStyle(el).position==='fixed'&&r.width>innerWidth*.9&&r.height>innerHeight*.9&&el.querySelector('button'))layer=el;
 }
 if(!layer&&scrolls(document.scrollingElement))return;
 let best=null,size=0;
 for(const el of (layer||document.body).querySelectorAll('*')){
  if(el.clientHeight<120||!scrolls(el)||!room(el,d))continue;
  const r=el.getBoundingClientRect();if(!r.width||getComputedStyle(el).visibility==='hidden')continue;
  if(r.width*r.height>size){size=r.width*r.height;best=el}
 }
 if(best){best.scrollBy({top:d,behavior:'instant'});e.preventDefault()}
},{passive:false});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','_','0'].includes(e.key))no(e)},o);
})();