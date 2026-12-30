/* haut-parleur en haut à droite de chaque configuration : coupe ou remet tout le son */
(()=>{
'use strict';
const CSS=`.dl-mute{display:grid;place-items:center;flex:none;box-sizing:border-box;width:46px;height:46px;min-height:0;margin:0;padding:0;border-radius:50%;border:1px solid #ffffff5c;background:#1b0b4a99;color:#fff;cursor:pointer;box-shadow:0 3px 10px #0005,inset 0 1px 0 #ffffff33;-webkit-tap-highlight-color:transparent}
.dl-mute svg{width:25px;height:25px;display:block;overflow:visible}.dl-mute .bar{display:none}
.dl-mute[aria-pressed=true] .bar{display:block}.dl-mute[aria-pressed=true] .waves{display:none}
.dl-mute:focus-visible{outline:3px solid #ffd36b;outline-offset:2px}
.dl-mute.abs{position:absolute;z-index:30}
.top.dl-two{gap:6px}.top.dl-two>:is(.logo,.klogo){flex:1;min-width:0;text-align:center}.top.dl-two>:is(.logo,.klogo) span{font-size:min(26px,6.7vw)!important;padding:0;white-space:nowrap}
@media (min-width:700px){.top.dl-two>:is(.logo,.klogo) span{font-size:32px!important}}
.top.dl-right>:nth-last-child(2){margin-left:auto}.top.dl-right>.dl-mute{margin-left:8px}`;
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.2v5.6h3.8L12 19V5L6.800 9.2z" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><path class="waves" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.300a8 8 0 0 1 0 11.400" stroke="currentColor" stroke-width="2.200"/><path class="bar" d="M3 3l18 18" stroke="#fff" stroke-width="5"/><path class="bar" d="M3 3l18 18" stroke="#ff1f3d" stroke-width="3"/></svg>';
const FRAMES=['quiFrame','prefFrame','magFrame','bowlFrame','footFrame','gribouilleFrame','bombeFrame','bacFrame','golfFrame','hockeyFrame','flechettesFrame','memoFrame','reversiFrame','yamsFrame','dominoFrame','kartFrame','motoFrame','quizFrame','intrusFrame','logoFrame','dunkFrame','shootFrame','headFrame','soliFrame','whoFrame','seaFrame','poolFrame','goFrame','ludoFrame','moulinFrame','dunoFrame','skipolitFrame','imposteurFrame','undercoverFrame','loupFrame'];
const $=id=>document.getElementById(id),shown=e=>!!e&&e.getClientRects().length>0,put=(o,k,v)=>{if(o[k]!==v)o[k]=v};
const known=new Set();
function paint(b){const off=!!window.DAudio.muted,p=String(off),l=(window.dlI18n?dlI18n.t:x=>x)(off?'Remettre le son':'Couper le son');if(b.getAttribute('aria-pressed')!==p)b.setAttribute('aria-pressed',p);if(b.getAttribute('aria-label')!==l)b.setAttribute('aria-label',l)}
function make(doc){
 const b=doc.createElement('button');b.type='button';b.className='dl-mute';b.innerHTML=ICON;
 b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();window.DAudio.toggleMute();for(const x of known)x.isConnected?paint(x):known.delete(x)});
 known.add(b);paint(b);return b;
}
function css(doc){if(doc.getElementById('dl-mute-css'))return;const s=doc.createElement('style');s.id='dl-mute-css';s.textContent=CSS;doc.head.append(s)}
/* jeux dans leur propre page : le bouton prend la place libre de la barre du haut */
function frame(d){
 const old=d.querySelector('.dl-mute');if(old&&old.isConnected){paint(old);return}
 const exit=[...d.querySelectorAll('.menu>.ghost[data-act=exit]')].find(shown);
 if(exit){css(d);const b=make(d);b.classList.add('abs');const host=exit.offsetParent||d.body,box=host.getBoundingClientRect(),m=exit.parentElement.getBoundingClientRect(),x=exit.getBoundingClientRect();
  b.style.top=x.top-box.top-host.clientTop+'px';b.style.right=Math.max(8,box.right-Math.max(...[...exit.parentElement.children].filter(e=>e!==b&&shown(e)&&e.matches('.field,.seg,.row')).map(e=>e.getBoundingClientRect().right),m.left+100))+'px';exit.after(b);return}
 const t=[...d.querySelectorAll('.top')].find(e=>shown(e)&&(e.querySelector('.klogo')||e.querySelector('[data-act=exit]')));if(!t)return;
 css(d);const b=make(d),sp=t.querySelector(':scope>.spacer');
 if(sp)sp.replaceWith(b);else{t.classList.add(t.querySelector('.logo,.klogo')?'dl-two':'dl-right');t.append(b)}
}
/* écrans de l'application : aligné sur le bouton retour */
let own=null;
function screenSpot(){
 const m=$('duelitBoardModal');
 if(m&&m.classList.contains('open')&&shown(m)){const p=$('duelitBoardPanel');return $('dbPlay').hidden&&shown($('dbSetup'))?{host:p,ref:p.querySelector('#dbTitle')?.closest('#duelitBoardPanel>div')}:null}
 for(const id of ['connectFour','ticTacToe','setup']){const e=$(id);if(e&&e.classList.contains('active')&&shown(e))return{host:e,ref:e.querySelector('.back')}}
 return null;
}
function tick(){
 if(!window.DAudio)return;
 const s=screenSpot();
 if(!s||!s.ref){if(own){own.remove();own=null}}
 else{
  css(document);if(!own){own=make(document);own.classList.add('abs')}
  if(own.parentElement!==s.host){if(getComputedStyle(s.host).position==='static')s.host.style.position='relative';s.host.append(own)}
  const h=s.host.getBoundingClientRect(),r=s.ref.getBoundingClientRect(),st=getComputedStyle(s.host);
  put(own.style,'top',Math.round(r.top-h.top+s.host.scrollTop+(r.height-46)/2)+'px');put(own.style,'right',st.paddingRight==='0px'?'12px':st.paddingRight);paint(own);
 }
 for(const id of FRAMES){const f=$(id);if(!shown(f))continue;try{const d=f.contentDocument;if(!d||!d.body)continue;
  if(!d.dlMuteWatch){d.dlMuteWatch=true;new f.contentWindow.MutationObserver(()=>frame(d)).observe(d.body,{childList:true,subtree:true})}
  frame(d)}catch(e){}}
}
setInterval(tick,300);tick();
})();
