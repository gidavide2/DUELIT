(()=>{
const mq=matchMedia('(orientation: landscape) and (pointer: coarse) and (max-height: 600px)');
let last='';
function apply(){const sec=document.getElementById('skipBo');const h=document.getElementById('headScreen');const on=!!sec&&sec.classList.contains('active')&&mq.matches,onH=!!h&&h.classList.contains('active')&&mq.matches;
 let a=(screen.orientation&&typeof screen.orientation.angle==='number')?screen.orientation.angle:(window.orientation||0);
 const deg=(a===270||a===-90)?'90deg':'-90deg';/* « Qui suis-je ? » : réglages à la verticale, partie à l'horizontale (comme on le tient sur le front) */
 const hf=document.getElementById('headFrame');let playing=false,side=90;
 try{playing=!!h&&h.classList.contains('active')&&hf.contentDocument.body.classList.contains('play');side=hf.contentWindow.__headSide||90}catch(e){}
 const land=playing&&matchMedia('(pointer: coarse)').matches&&innerHeight>innerWidth;
 const hdeg=land?side+'deg':deg,turnH=land||(onH&&!playing);
 const sig=(on||turnH)?deg+hdeg+on+land+innerWidth+'x'+innerHeight:'';
 if(sig===last)return;last=sig;const r=document.documentElement;r.classList.toggle('sk-rot',on);r.classList.toggle('sk-rot-h',turnH);r.classList.toggle('hd-p90',land&&side===90);r.classList.toggle('hd-m90',land&&side===-90);
 if(on||turnH){r.style.setProperty('--skw',innerHeight+'px');r.style.setProperty('--skh',innerWidth+'px');r.style.setProperty('--ska',deg);r.style.setProperty('--hda',hdeg)}}
addEventListener('resize',apply);addEventListener('orientationchange',()=>setTimeout(apply,250));mq.addEventListener&&mq.addEventListener('change',apply);setInterval(apply,200);apply();
})();