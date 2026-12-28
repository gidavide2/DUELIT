/* morpion, puissance 4, plateaux et enchères en ligne : robot remplaçant entre amis, victoire si l'adversaire au hasard part */
(()=>{
'use strict';
const $=id=>document.getElementById(id),pick=a=>a[Math.random()*a.length|0];
const shown=id=>{const e=$(id);return !!e&&e.getClientRects().length>0};
const tryRead=fn=>{try{return fn()}catch(e){return null}};
const GAMES={
 ttt:()=>{if(!tttOnlineRoom||tttOnlineRoom.dn||!shown('ticTacToeGame'))return null;
  return{code:tttOnlineRoom.code,over:tttOver,mine:!tttOver&&tttTurn===tttOnlineSymbol&&!/attente/i.test($('tttOnlineStatus')?.textContent||''),sig:tttTurn+tttBoard.join(),limit:45,
   leave:()=>leaveTttOnlineGame(),
   play(){const me=tttOnlineSymbol,free=tttBoard.map((v,i)=>v?-1:i).filter(i=>i>=0),W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],
     gap=who=>{for(const l of W){const e=l.filter(i=>!tttBoard[i]);if(e.length===1&&l.filter(i=>tttBoard[i]===who).length===2)return e[0]}};
    const i=gap(me)??gap(me==='O'?'X':'O')??(tttBoard[4]?pick(free):4);if(i!==undefined)makeTttOnlineMove(i)}}},
 c4:()=>{if(!c4OnlineRoom||c4OnlineRoom.dn||c4OnlineWaiting)return null;
  return{code:c4OnlineRoom.code,over:c4Done,mine:!c4Done&&c4Turn===c4OnlineSymbol,sig:c4Turn+JSON.stringify(c4Grid),limit:45,
   leave:()=>leaveC4OnlineGame(),
   play(){const free=c4Grid[0].map((v,i)=>v?-1:i).filter(i=>i>=0),mid=(c4Grid[0].length-1)/2;free.sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid)+Math.random()*3-1.5);if(free.length)makeC4OnlineMove(free[0])}}},
 board:()=>{const b=window.dlBoard,code=b&&b.online();if(!code)return null;
  return{code,over:b.over(),mine:!b.over()&&b.mine(),sig:b.sig(),limit:90,leave:()=>{dbLeave()},play:()=>b.play()}},
 auction:()=>{if(!onlineRoom||!onlinePlayer||!shown('onlineGame'))return null;
  const r=onlineRoom,over=r.status==='finished';
  return{code:r.code,over,mine:!over&&r.turn_player_id===onlinePlayer.id,sig:[r.current_item_index,r.current_price,r.turn_player_id].join(),limit:45,
   leave:()=>onlineLeaveLobby(),
   skip:()=>onlinePass(),
   play(){if((r.current_price||0)<60&&Math.random()<.4)onlineBid(1);else onlinePass()}}}
};
const dbLeave=()=>{window.dlBoard&&dlBoard.leave();window.closeDuelitBoardGame&&closeDuelitBoardGame()};
window.dlQuickRooms=window.dlQuickRooms||new Set();
document.head.insertAdjacentHTML('beforeend',`<style>
.dnauto{position:fixed;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));z-index:100000;max-width:430px;margin:auto;display:flex;flex-direction:column;gap:9px;align-items:center;padding:14px;border-radius:22px;background:#13053af2;border:2px solid #ffd36b;color:#fff;font-weight:900;text-align:center;box-shadow:0 14px 34px #000a}
.dnauto button,.dnwin button{font:inherit;font-weight:900;cursor:pointer;border:0;border-radius:30px;padding:13px 26px;color:#3a1200!important;background:linear-gradient(180deg,#ffe27a,#ffab1f)!important;box-shadow:0 4px 0 #c26700}
.dnavis{position:fixed;left:14px;right:14px;top:max(70px,calc(env(safe-area-inset-top) + 60px));z-index:100300;max-width:400px;margin:auto;padding:13px 18px;border-radius:20px;background:#13053af5;border:2px solid #ffd36b;color:#fff;font:800 15px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 12px 30px #000a;pointer-events:none}
.dnwin{position:fixed;inset:0;z-index:100001;display:grid;place-items:center;padding:20px;background:#070025e6;color:#fff;text-align:center}
.dnwin>div{max-width:340px;width:100%;padding:26px 20px;border-radius:28px;background:linear-gradient(160deg,#351286,#160841);border:2px solid #ffd36b}
.dnwin b{font-size:64px;display:block}.dnwin h2{margin:6px 0;font-size:28px;color:#fff}.dnwin p{margin:0 0 16px;line-height:1.5;color:#fff}
</style>`);
let cur=null,link=null,linkKey='',seen=0,since=0,sig='',miss=0,auto=false,waiting=0;
const LIMITS={k:1};
function banner(on){
 document.querySelector('body>.dnauto')?.remove();if(!on)return;
 const b=document.createElement('div');b.className='dnauto';b.setAttribute('role','status');
 b.innerHTML='<span>🤖 Le robot joue à ta place.</span><button type="button">Annuler le robot</button>';
 b.querySelector('button').onclick=()=>{auto=false;miss=0;since=Date.now();banner(false)};
 document.body.append(b);
}
/* on part : les autres le savent tout de suite */
window.dlParti=r=>{if(link&&linkKey==='auction:'+r.code)tryRead(()=>link.ch.send({type:'broadcast',event:'a',payload:{id:link.id,bye:1,n:onlineNickname()}}))};
let robotA=0;
/* le tour d'une personne partie : un des téléphones présents demande au serveur de jouer pour elle */
function robot(){
 const r=onlineRoom&&onlineRoom.live;if(!r||r.status!=='playing'||!r.turn_player_id||onlineRoom.myTurn)return;
 const parti=onlineRoom.partis&&onlineRoom.partis.has(String(r.turn_player_id)),muet=[...vus.values()].some(x=>x.parti);
 if(!parti&&!muet||Date.now()<robotA)return;robotA=Date.now()+(parti?1700+Math.random()*1300:9000);
 Promise.resolve(duelSupabase.rpc('duelit_online_robot',{p_room:String(r.id),p_index:r.current_item_index,p_price:r.current_price||0,p_bid:(r.current_price||0)<25&&Math.random()<.45})).then(()=>onlineLoadRoom()).catch(()=>{});
}
function reset(){auto=false;miss=0;sig='';banner(false)}
/* un ami ferme l'application : tout le monde le sait */
const vus=new Map();
function avis(t){document.querySelector('body>.dnavis')?.remove();const d=document.createElement('div');d.className='dnavis';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),5200)}
function unlink(){vus.clear();if(link){try{duelSupabase.removeChannel(link.ch)}catch(e){}link=null}linkKey='';seen=0}
function watch(key){
 if(linkKey===key)return;unlink();linkKey=key;
 try{if(!duelSupabase||!duelSupabase.channel)return;
  const id=Math.random().toString(36).slice(2),ch=duelSupabase.channel('duelit-alive:'+key,{config:{broadcast:{self:false}}});
  ch.on('broadcast',{event:'a'},e=>{if(e.payload.id!==id){if(e.payload.bye){const x=vus.get(e.payload.id)||{n:String(e.payload.n||'').slice(0,20)};if(!x.parti){x.parti=1;x.t=0;vus.set(e.payload.id,x);if(window.dlQuickRooms.has(String(key.split(':')[1])))seen=1;else avis('👋 '+x.n+' a quitté. Un bot joue à sa place.')}if(typeof onlineRoom!=='undefined'&&onlineRoom)setTimeout(onlineLoadRoom,500);return}seen=Date.now();if(e.payload.n){const x=vus.get(e.payload.id);if(x&&x.parti)avis('✨ '+x.n+' est revenu !');vus.set(e.payload.id,{t:seen,n:String(e.payload.n).slice(0,20)})}}});ch.subscribe();link={ch,id};
 }catch(e){link=null}
}
function won(g){
 reset();unlink();tryRead(g.leave);
 const v=document.createElement('div');v.className='dnwin';v.setAttribute('role','dialog');
 v.innerHTML='<div><b>🏆</b><h2>Tu as gagné !</h2><p>Ton adversaire a quitté la partie.</p><button type="button">Continuer</button></div>';
 v.querySelector('button').onclick=()=>v.remove();document.body.append(v);
}
function tick(){
 let g=null,kind='';for(const k in GAMES){g=tryRead(GAMES[k]);if(g){kind=k;break}}
 if(!g){if(cur){cur=null;reset();unlink()}return}
 const key=kind+':'+g.code,now=Date.now(),quick=window.dlQuickRooms.has(String(g.code));
 if(key!==cur){cur=key;reset();since=now}
 if(g.over){reset();unlink();return}
 if(!quick&&kind==='auction'){watch(key);if(link)tryRead(()=>link.ch.send({type:'broadcast',event:'a',payload:{id:link.id,n:onlinePlayer.nickname||onlineNickname()}}));if(!document.hidden)for(const x of vus.values())if(!x.parti&&now-x.t>15000){x.parti=1;avis('👋 '+x.n+' a quitté la partie.')}robot()}
 if(quick){watch(key);
  if(link){tryRead(()=>link.ch.send({type:'broadcast',event:'a',payload:{id:link.id}}));
   if(seen&&now-seen>(window.dlAliveLimit||18000)&&!document.hidden)return won(g)}
 }
 if(!g.mine){sig='';return}
 if(g.sig!==sig){sig=g.sig;since=now;if(!auto&&!waiting)miss=miss}
 if(auto){if(now-since>(window.dlBotDelay||1400)){since=now;tryRead(g.play)}return}
 if(now-since<(window.dlAfkLimit||g.limit*1000))return;
 since=now;
 if(++miss>=2){
  if(quick){const l=g.leave;reset();unlink();tryRead(l);return}
  auto=true;banner(true);since=0;
 }else{if(g.skip)tryRead(g.skip)}
}
setInterval(tick,1000);
/* un coup joué soi-même remet le compte à zéro */
addEventListener('pointerdown',e=>{if(cur&&!auto&&!e.target.closest('.dnauto')){miss=0;since=Date.now()}},true);
})();
