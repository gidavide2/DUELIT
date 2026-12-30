
(()=>{
const $=id=>document.getElementById(id);
const KEY=g=>'duelit-resume-'+g;
const read=g=>{try{return JSON.parse(localStorage.getItem(KEY(g)))}catch(e){return null}};
const write=(g,data,label)=>{try{const old=read(g);if(old&&JSON.stringify(old.data)===JSON.stringify(data))return;localStorage.setItem(KEY(g),JSON.stringify({t:Date.now(),data,label}))}catch(e){}};
const drop=g=>{try{localStorage.removeItem(KEY(g))}catch(e){}};
const active=()=>document.querySelector('.screen.active')?.id;
const val=id=>{const e=$(id);return e?(e.type==='checkbox'?e.checked:e.value):undefined};
const put=(o)=>{for(const [id,v] of Object.entries(o)){const e=$(id);if(e&&v!==undefined)e.type==='checkbox'?e.checked=v:e.value=v}};
const vals=ids=>Object.fromEntries(ids.map(i=>[i,val(i)]));
const TTT=['tttMode','tttDifficulty','tttStarter','tttHumanSymbol','tttPlayer1Name','tttPlayer2Name','tttOColor','tttXColor','tttGameDifficulty'];
const C4=['c4Mode','c4Difficulty','c4Target','c4Player1Name','c4Player2Name','c4Color1','c4Color2','c4GameDifficulty'];
const AU=['budget','itemLimit','gameDuration','itemCount','botDifficulty'];
/* une sauvegarde par mode d'enchères : la crêpe n'écrase pas le burger */
try{const o=read('auction');if(o){localStorage.setItem(KEY('auction:'+o.data.theme),JSON.stringify(o));drop('auction')}}catch(e){}
window.dlSave=()=>save();
let gameId=null;

/* ---------- photo de la partie affichée ---------- */
function save(){
 try{
  const id=active();
  const b=window.dlBoard.snap();if(b){b.done?drop(b.kind):write(b.kind,b.data);return}
  if(id==='ticTacToeGame'&&val('tttMode')!=='online'){
   write('ttt',{f:vals(TTT),board:tttBoard,turn:tttTurn,over:tttOver,scores:tttScores,colors:tttColors,human:tttHumanSymbol,last:tttLastStarter});
  }else if(id==='connectFourGame'&&val('c4Mode')!=='online'){
   write('connect',{f:vals(C4),grid:c4Grid,turn:c4Turn,done:c4Done,scores:c4Scores,next:c4NextStarter,colors:c4Colors,rows:c4Rows,cols:c4Cols,target:c4Target,names:c4Names});
  }else if(id==='game'&&gameMode!=='online'&&!gameFinished&&gamePlayers.length){
   write('auction:'+selectedTheme,{id:gameId,f:vals(AU),theme:selectedTheme,art:selectedThemeArt,mode:gameMode,limitMode,timer:timerEnabled,left:timerEnabled?gameEndTime-Date.now():null,n:selectedPlayers,
    players:gamePlayers,items:auctionItems,index:auctionIndex,price:currentPrice,leader:currentLeader,turn:currentTurnIndex,next:nextStartingPlayerIndex,inc:selectedBidIncrement,passed:[...passedPlayers],history:auctionHistory,settings:lastGameSettings,between:!!auctionTransitionTimeout},selectedTheme);
  }else if(id==='results'&&gameId!==null){const k='auction:'+selectedTheme,sv=read(k);if(sv&&sv.data.id===gameId)drop(k)}
 }catch(e){console.warn('DUELIT sauvegarde',e)}
}
setInterval(save,600);
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});

/* ---------- remise en place ---------- */
const R={
 ttt(d){
  showScreen('ticTacToe');put(d.f);changeTicTacToeMode();put(d.f);
  tttColors=d.colors;tttHumanSymbol=d.human;tttScores=d.scores;tttLastStarter=d.last;tttBoard=d.board;tttTurn=d.turn;tttOver=d.over;
  $('tttGameDifficultyWrap').hidden=d.f.tttMode!=='bot';
  if(tttOver){tttBoard=Array(9).fill('');tttOver=false;tttLastStarter=tttTurn=d.last==='O'?'X':'O'}
  showScreen('ticTacToeGame');applyTicTacToeLanguage();renderTicTacToe();scheduleTicTacToeBotIfNeeded();
 },
 connect(d){
  openConnectFour();put(d.f);changeConnectFourMode();put(d.f);
  c4Grid=d.grid;c4Turn=d.turn;c4Done=d.done;c4Scores=d.scores;c4NextStarter=d.next;c4Colors=d.colors;c4Rows=d.rows;c4Cols=d.cols;c4Target=d.target;c4Names=d.names;c4WinningCells=[];
  showScreen('connectFourGame');releaseGameOrientation();
  if(c4Done)resetConnectFour();else{renderConnectFour();if(d.f.c4Mode==='bot'&&c4Turn===2)c4BotTimer=setTimeout(playConnectFourBot,500)}
 },
 auction(d){
  clearGameTimers();
  selectedTheme=d.theme;selectedThemeArt=d.art;selectedPlayers=d.n;limitMode=d.limitMode;timerEnabled=d.timer;setGameMode(d.mode);renderPlayers();put(d.f);window.duelitBotDifficulty=d.f.botDifficulty||'medium';
  gamePlayers=d.players;auctionItems=d.items;auctionIndex=d.index;currentPrice=d.price;currentLeader=d.leader;currentTurnIndex=d.turn;nextStartingPlayerIndex=d.next;selectedBidIncrement=d.inc;passedPlayers=new Set(d.passed);auctionHistory=d.history;lastGameSettings=d.settings;
  gameId=d.id;gameFinished=false;gameSaved=false;gameEndTime=d.timer?Date.now()+d.left:Infinity;
  $('gameTitle').textContent=tUniverse(selectedTheme);$('auctionPanel').style.display='block';document.querySelector('.players-box').style.display='block';$('timerBox').style.display=d.timer?'block':'none';
  showScreen('game');
  if(d.timer){gameTimerInterval=setInterval(updateGameTimer,1000);updateGameTimer()}else $('gameTimer').textContent='∞';
  if(gameFinished)return;
  if(d.between||auctionIndex>=auctionItems.length){auctionIndex<auctionItems.length?beginAuction():endGame();return}
  const it=auctionItems[auctionIndex];$('itemArt').textContent=it[0];$('itemName').textContent=tObject(it[1]);$('auctionProgress').textContent=tr('item')+' '+(auctionIndex+1)+' / '+auctionItems.length;$('auctionTheme').textContent=tUniverse(selectedTheme);$('auctionMessage').textContent='';
  renderAuction();scheduleBotTurn();
 }
};
const OPEN={skip:()=>openSkipBo(),duno:()=>openUnoSetup(),imposteur:()=>openImposteur(),undercover:()=>openUndercover(),loup:()=>openLoup(),moulin:()=>openMoulin(),ludo:()=>openLudo(),go:()=>openGo(),pool:()=>openPool(),sea:()=>openSea(),bowl:()=>openBowl(),mag:()=>openMag(),qui:()=>openQui(),pref:()=>openPref(),who:()=>openWho(),soli:()=>openSoli(),head:()=>openHead(),foot:()=>openFoot(),gribouille:()=>openGribouille(),bombe:()=>openBombe(),bac:()=>openBac(),golf:()=>openGolf(),hockey:()=>openHockey(),flechettes:()=>openFlechettes(),memo:()=>openMemo(),reversi:()=>openReversi(),yams:()=>openYams(),domino:()=>openDomino(),kart:()=>openKart(),moto:()=>openMoto(),quiz:()=>openQuiz(),intrus:()=>openIntrus(),logo:()=>openLogo(),dunk:()=>openDunk(),shoot:()=>openShoot()};
window.dlResume=g=>{
 if(OPEN[g]){window.dlAutoResume=g;OPEN[g]();return}
 const sv=read(g);if(!sv)return;
 if(g.startsWith('auction:')){R.auction(sv.data);return}
 if(g==='chess'||g==='checkers'||g==='dots'){openDuelitBoardGame(g);window.dlBoard.restore(g,sv.data)}
 else R[g](sv.data);
};

/* ---------- on sauvegarde avant de quitter ---------- */
const wrap=(name,before)=>{const f=window[name];if(f)window[name]=function(...a){before(...a);return f.apply(this,a)}};
wrap('showScreen',next=>{
 const prev=active();if(prev===next)return;save();
 if(prev==='ticTacToeGame'){clearTimeout(tttBotTimer);clearTimeout(tttRoundTimer)}
 if(prev==='connectFourGame'){clearTimeout(c4BotTimer);clearTimeout(c4RoundTimer)}
 if(prev==='game'&&next!=='results'&&gameMode!=='online'){clearGameTimers();gameFinished=true}
});
wrap('confirmExitGame',save);
wrap('closeDuelitBoardGame',()=>{save();window.dlBoard.leave()});
const sg=window.startGame;window.startGame=function(...a){const before=gamePlayers;const out=sg.apply(this,a);if(gamePlayers!==before)gameId=Date.now();return out};

/* ---------- bouton « Reprendre » sur les écrans de réglages ---------- */
const TXT={fr:'▶ Reprendre la partie',en:'▶ Resume game',de:'▶ Spiel fortsetzen',es:'▶ Reanudar partida',lb:'▶ Partie weiderspillen'};
function button(g,host){
 let have=host.querySelector(':scope>.dl-resume-btn');const sv=read(g);
 if(have&&have.dataset.g!==g){have.remove();have=null}
 if(!sv){have?.remove();return}
 const label=(TXT[currentLanguage]||TXT.fr)+(g.startsWith('auction:')?' · '+tUniverse(g.slice(8)):'');
 if(have){if(have.textContent!==label)have.textContent=label;return}
 const b=document.createElement('button');b.type='button';b.className='dl-resume-btn';b.dataset.g=g;b.textContent=label;b.onclick=()=>dlResume(g);host.prepend(b);
}
setInterval(()=>{
 const m=$('duelitBoardModal');
 if(m.classList.contains('open')){if(!$('dbSetup').hidden)button(window.dlBoard.kind,$('dbSetup'));return}
 const id=active();
 if(id==='ticTacToe')button('ttt',document.querySelector('#ticTacToe .content-card'));
 else if(id==='connectFour')button('connect',document.querySelector('#connectFour .content-card'));
 else if(id==='setup'){const card=document.querySelector('#setup .content-card');card&&button('auction:'+selectedTheme,card)}
},250);
})();
