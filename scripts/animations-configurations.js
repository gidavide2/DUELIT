
(()=>{
const T={connect:['#063cbf','#0b1068','#660859','#ffcc33','#a86f00',['🔴','🟡','🔵']],
 ttt:['#00897f','#083059','#370480','#34f9d3','#02927a',['❌','⭕','✨']],
 chess:['#643d18','#1d1535','#043f54','#fbc667','#9b6517',['♞','♜','♝','♛']],
 checkers:['#9d071c','#2e0a36','#412409','#ff8a78','#b71e0c',['🔴','⚪','👑']],
 dots:['#007f40','#07324d','#220f73','#5afb9c','#0a8d47',['⬜','✏️','🔹']],
 auction:['#6c16b0','#28075b','#8a3700','#ffb347','#b25a00',['💰','🔨','🏷️','🎁']]};
const vis=q=>{const e=document.querySelector(q);return !!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'};
let board='chess',cur=null,host=null,queued=false;
const open0=window.openDuelitBoardGame;
if(open0)window.openDuelitBoardGame=function(k){board=k;const r=open0.apply(this,arguments);sync();return r};
const bg=document.createElement('div');bg.id='cfgBg';bg.setAttribute('aria-hidden','true');bg.setAttribute('translate','no');document.body.prepend(bg);
function state(){
 if(vis('#duelitBoardPanel'))return vis('#dbSetup')?[T[board]?board:'chess','#duelitBoardPanel']:null;
 if(vis('#connectFour.active .c4-config-card')&&vis('#c4StartButton, #connectFour .dl-tabbar'))return ['connect','#connectFour'];
 if(vis('#ticTacToe.active .ttt-settings'))return ['ttt','#ticTacToe'];
 if(vis('#setup.active'))return ['auction','#setup'];
 return null;
}
function sync(){
 queued=false;
 const st=state(),id=st?st.join():null,h=st&&document.querySelector(st[1]);
 if(id===cur&&h===host&&(!h||h.classList.contains('kit-host')))return;
 if(host&&host!==h)host.classList.remove('kit-host');
 cur=id;host=h||null;
 document.body.classList.toggle('kitcfg',!!st);
 if(!st)return;
 h.classList.add('kit-host');
 const [g1,g2,g3,acc,acc2,em]=T[st[0]],S=document.body.style;
 S.setProperty('--g1',g1);S.setProperty('--g2',g2);S.setProperty('--g3',g3);S.setProperty('--acc',acc);S.setProperty('--acc2',acc2);
 bg.innerHTML='<i></i><i></i><i></i>'+Array.from({length:9},(_,i)=>`<b style="left:${(i*37+6)%94}%;animation-duration:${18+i%5*4}s;animation-delay:-${i*3.1}s">${em[i%em.length]}</b>`).join('');
}
const later=()=>{if(!queued){queued=true;requestAnimationFrame(sync)}};
new MutationObserver(later).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','hidden']});
addEventListener('load',later);later();
})();
