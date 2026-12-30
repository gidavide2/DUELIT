
(()=>{
const $=id=>document.getElementById(id);let kind='chess',mode='local',turn=1,selected=null,game=null,over=false,clock=null,seconds=0,checkerMustContinue=false;
const names={chess:'Échecs',checkers:'Dames',dots:'Points et carrés'};const difficultyDepth={easy:1,medium:2,hard:3,expert:4};function botLevel(){return $('dbDifficulty').value||'medium'}function botMistakeChance(){return ({easy:.48,medium:.20,hard:.055,expert:.008})[botLevel()]||.20}
const rules={chess:'Règles classiques : déplacements légaux, échec, échec et mat, roque, prise en passant et promotion. Les cadences rapide, blitz et bullet règlent le temps de chaque joueur.',checkers:'Dames 8 × 8 : active ou désactive les prises obligatoires dans les options. Les prises multiples restent possibles et un pion arrivé au dernier rang devient dame.',dots:'À tour de rôle, relie deux points voisins. Le joueur qui ferme un carré marque un point et rejoue. La partie se termine lorsque toutes les arêtes sont tracées.'};
window.dbChooseMode=m=>{if(!['local','bot','online'].includes(m))return;$('dbMode').value=m;$('dbMode').dispatchEvent(new Event('change'));document.querySelectorAll('#duelitBoardPanel .db-mode-card').forEach(card=>{const active=card.dataset.mode===m;card.classList.toggle('active',active);card.setAttribute('aria-pressed',active?'true':'false');});};
window.openDuelitBoardGame=k=>{kind=k;window.dbChooseMode($('dbMode').value||'local'); $('dbTitle').textContent=names[k];$('dbRules').textContent=rules[k];$('dbVariantWrap').style.display=k==='chess'?'':'none';$('dbSizeWrap').style.display=k==='dots'?'':'none';$('dbMandatoryWrap').style.display=k==='checkers'?'':'none';$('dbSetup').hidden=false;$('dbPlay').hidden=true;$('dbDifficultyWrap').style.display=$('dbMode').value==='bot'?'':'none';$('dbP1Wrap').style.display=$('dbMode').value==='online'?'none':'';$('dbP2Wrap').style.display=$('dbMode').value==='bot'||$('dbMode').value==='online'?'none':'';$('dbOnlinePanel').style.display=$('dbMode').value==='online'?'block':'none';$('dbLocalStart').style.display=$('dbMode').value==='online'?'none':'block';$('duelitBoardModal').classList.add('open');document.body.style.overflow='hidden';};
window.closeDuelitBoardGame=()=>{$('duelitBoardModal').classList.remove('open');document.body.style.overflow='';if(clock)clearInterval(clock);};
$('dbMode').onchange=()=>{const m=$('dbMode').value;document.querySelectorAll('#duelitBoardPanel .db-mode-card').forEach(card=>{const active=card.dataset.mode===m;card.classList.toggle('active',active);card.setAttribute('aria-pressed',active?'true':'false');});$('dbDifficultyWrap').style.display=m==='bot'?'':'none';$('dbP1Wrap').style.display=m==='online'?'none':'';$('dbP2Wrap').style.display=m==='online'||m==='bot'?'none':'';$('dbOnlinePanel').style.display=m==='online'?'block':'none';$('dbLocalStart').style.display=m==='online'?'none':'block';};
function status(t){$('dbStatus').textContent=t}function score(t){$('dbScore').textContent=t}function playerName(n){return n===1?($('dbP1')?.value.trim()||'Joueur 1'):mode==='bot'?'Robot DUELIT':($('dbP2')?.value.trim()||'Joueur 2')}
window.startDuelitBoardGame=()=>{mode=$('dbMode').value;if(mode==='online'){return;}turn=1;selected=null;checkerMustContinue=false;over=false;if(clock)clearInterval(clock);$('dbSetup').hidden=true;$('dbPlay').hidden=false;if(kind==='chess'){chessFrom=null;initChess();}if(kind==='checkers'){selected=null;initCheckers();}if(kind==='dots')initDots();};

const dbWatch={
 online:()=>mode==='online'&&dbOnlineRoom&&!dbOnlineRoom.dn&&!$('dbPlay').hidden?dbOnlineRoom.code:null,
 over:()=>over,mine:()=>turn===dbOnlinePlayer,side:()=>dbOnlinePlayer,gagnant:()=>dbGagnant,sig:()=>JSON.stringify(dbOnlineState()),
 leave:()=>dbLeaveOnlineRoom(),
 play(){
  if(kind==='chess'){const ms=chess.moves({verbose:true});if(!ms.length)return;const white=chess.turn()==='w';
   const best=ms.map(m=>{chess.move({from:m.from,to:m.to,promotion:'q'});const v=chessSearch(chess,1,-Infinity,Infinity,chess.turn()==='w')*(white?1:-1)+Math.random()*8;chess.undo();return{m,v}}).sort((a,b)=>b.v-a.v)[0].m;
   chess.move({from:best.from,to:best.to,promotion:'q'});chessFrom=null;turn=chess.turn()==='w'?1:2;renderChess();dbPublishOnlineState()}
  else if(kind==='checkers'){const ms=turnMoves();if(!ms.length)return;const m=ms[Math.random()*ms.length|0];selected=m.from;moveChecker(m.from,m)}
  else{const e=[...document.querySelectorAll('#dbBoard .edge:not(.done)')];if(e.length){const p=dbOnlinePlayer;if(dbOnlineRoom&&dbOnlineRoom.dn)dbOnlinePlayer=turn;e[Math.random()*e.length|0].parentNode.click();if(dbOnlineRoom&&dbOnlineRoom.dn)dbOnlinePlayer=p}}
 }};
// DUELIT ONLINE — salons privés pour les jeux de plateau (2 joueurs).
let dbOnlineRoom=null,dbOnlinePlayer=0,dbOnlineChannel=null,dbOnlinePoll=null,dbApplyingRemote=false,dbOnlineHost=false;
function dbOnlineState(){if(kind==='chess')return {fen:chess?chess.fen():new window.Chess().fen()};if(kind==='checkers')return {board:game,turn};return {dots:game,turn};}
function dbApplyOnlineState(state,nextTurn){dbApplyingRemote=true;try{if(kind==='chess'&&state.fen&&chess){if(state.fen!=='start')chess.load(state.fen);turn=Number(nextTurn)||(chess.turn()==='w'?1:2);chessFrom=null;renderChess();}else if(kind==='checkers'&&state.board){game=state.board;turn=Number(nextTurn)||state.turn||1;selected=null;checkerMustContinue=false;renderCheckers();}else if(kind==='dots'&&state.dots){game=state.dots;turn=Number(nextTurn)||state.turn||1;renderDots();}}finally{dbApplyingRemote=false;}}
function dbOnlineNotice(message){const lobbyStatus=$('dbOnlineLobbyStatus');if(lobbyStatus)lobbyStatus.textContent=message;const feedback=$('dbOnlineFeedback');if(feedback){feedback.textContent=message||'';feedback.style.display=message?'block':'none';}}
async function dbOnlineReady(){if(typeof initializeDuelSupabase!=='function')throw new Error('Le module Supabase DUELIT est introuvable.');await initializeDuelSupabase();const {data:{session},error}=await duelSupabase.auth.getSession();if(error)throw error;if(!session)throw new Error('Connecte-toi à ton compte DUELIT avant de créer ou rejoindre un salon.');}
let dbMine=null;function dbRemember(){if(!dbMine)dbMine=[$('dbVariant').value,$('dbSize').value,$('dbMandatoryCapture').checked]}function dbRestoreMine(){if(dbMine){[$('dbVariant').value,$('dbSize').value]=dbMine;$('dbMandatoryCapture').checked=dbMine[2];dbMine=null}}
async function dbCreateOnlineRoom(classic){try{await dbOnlineReady();const settings=classic===true?{variant:'standard',size:5,mandatory_captures:true}:{variant:$('dbVariant').value,size:Number($('dbSize').value),mandatory_captures:$('dbMandatoryCapture').checked};let initial={};if(kind==='chess')initial={fen:'start'};if(kind==='checkers')initial={board:null,turn:1};if(kind==='dots')initial={dots:null,turn:1};const {data,error}=await duelSupabase.rpc('duelit_board_create_room',{p_game_key:kind,p_settings:settings,p_initial_state:initial});if(error)throw error;dbOnlineRoom={id:data.room_id,code:data.room_code||data.room_code};dbOnlinePlayer=1;dbOnlineHost=true;await dbOnlineEnterLobby();}catch(e){dbOnlineNotice(onlineError(e));console.error('DUELIT board create room',e)}}
async function dbJoinOnlineRoom(){try{await dbOnlineReady();const code=($('dbOnlineCode').value||'').replace(/\D/g,'');if(!/^\d{6}$/.test(code))throw new Error('Entre un code à 6 chiffres.');const {data,error}=await duelSupabase.rpc('duelit_board_join_room',{p_code:code});if(error)throw error;if(data.game_key!==kind)throw new Error('Ce code appartient à un autre jeu.');dbOnlineRoom={id:data.room_id,code:data.room_code};dbOnlinePlayer=Number(data.player)||2;dbOnlineHost=dbOnlinePlayer===1;await dbOnlineEnterLobby();}catch(e){dbOnlineNotice(onlineError(e));console.error('DUELIT board join room',e)}}
async function dbOnlineEnterLobby(){ $('dbOnlineLobby').style.display='block';if($('dbOnlineFeedback')){$('dbOnlineFeedback').textContent='';$('dbOnlineFeedback').style.display='none';}$('dbOnlineRoomCode').textContent=dbOnlineRoom.code||'—';$('dbOnlineStart').style.display=dbOnlineHost?'block':'none';dbOnlineNotice('Salon créé. En attente de ton ami…');if(dbOnlineChannel)await duelSupabase.removeChannel(dbOnlineChannel);dbOnlineChannel=duelSupabase.channel('duelit-board-'+dbOnlineRoom.id).on('postgres_changes',{event:'*',schema:'public',table:'duelit_board_rooms',filter:'id=eq.'+dbOnlineRoom.id},dbOnlineRefreshRoom).subscribe();if(dbOnlinePoll)clearInterval(dbOnlinePoll);dbOnlinePoll=setInterval(dbOnlineRefreshRoom,1800);await dbOnlineRefreshRoom();}
async function dbOnlineRefreshRoom(){if(!dbOnlineRoom)return;try{const {data,error}=await duelSupabase.from('duelit_board_rooms').select('*').eq('id',dbOnlineRoom.id).single();if(error)throw error;if(data.status==='playing'||data.status==='finished'){if(dbOnlinePoll){clearInterval(dbOnlinePoll);dbOnlinePoll=null;}$('dbOnlineLobby').style.display='none';$('dbSetup').hidden=true;$('dbPlay').hidden=false;mode='online';const authResult=await duelSupabase.auth.getUser();if(authResult.error)throw authResult.error;dbOnlinePlayer=data.host_user_id===authResult.data.user.id?1:2;dbOnlineHost=dbOnlinePlayer===1;dbStartBoardFromRoom(data);if(data.game_state&&Object.keys(data.game_state).length)dbApplyOnlineState(data.game_state,data.current_turn);if(data.status==='finished'){over=true;status(data.winner===1?'La partie est terminée. Joueur 1 gagne.':data.winner===2?'La partie est terminée. Joueur 2 gagne.':'La partie est terminée.');}return;}const guestJoined=!!data.guest_user_id;dbOnlineNotice(guestJoined?'Ton ami a rejoint le salon. Tu peux lancer la partie.':'En attente du deuxième joueur…');$('dbOnlineStart').style.display=dbOnlineHost&&guestJoined?'block':'none';if(data.expires_at&&new Date(data.expires_at)<new Date())dbOnlineNotice('Ce salon a expiré. Crée un nouveau salon.');}catch(e){dbOnlineNotice(onlineError(e));}}
async function dbStartOnlineRoom(){try{if(!dbOnlineHost)throw new Error('Seul le créateur du salon peut lancer la partie.');const {error}=await duelSupabase.rpc('duelit_board_start_room',{p_room_id:dbOnlineRoom.id});if(error)throw error;await dbOnlineRefreshRoom();}catch(e){dbOnlineNotice(onlineError(e));}}
function dbStartBoardFromRoom(room){const settings=room.settings||{};dbRemember();$('dbVariant').value=settings.variant||'standard';$('dbSize').value=String(settings.size||5);$('dbMandatoryCapture').checked=settings.mandatory_captures!==false;turn=Number(room.current_turn)||1;selected=null;over=false;if(clock)clearInterval(clock);if(kind==='chess'){chessFrom=null;initChess();}else if(kind==='checkers')initCheckers();else initDots();}
/* même salon que les autres jeux (salon-jeux.js) */
let dbImage=null;const dbCases=()=>kind==='chess'?(chess?chess.board().flat().map(p=>p?p.color+p.type:''):[]):kind==='checkers'?game.flat().map(p=>p||''):(()=>{const n=game.n,o=[];for(let r=0;r<2*n+1;r++)for(let c=0;c<2*n+1;c++)o.push(r%2===0&&c%2?String(game.h[r/2][(c-1)/2]||''):r%2&&c%2===0?String(game.v[(r-1)/2][c/2]||''):'');return o})();
const dbSalon={
 reglages:()=>({variant:$('dbVariant').value,size:Number($('dbSize').value),mandatory_captures:$('dbMandatoryCapture').checked}),
 demarrer(code,joueur,settings,noms){dbOnlineRoom={dn:1,code};dbOnlinePlayer=joueur;dbOnlineHost=joueur===1;mode='online';dbGagnant=0;if(!dbSalon.moi)dbSalon.moi=[$('dbP1').value,$('dbP2').value];dbSalon.noms(noms);$('dbSetup').hidden=true;$('dbPlay').hidden=false;dbStartBoardFromRoom({settings,current_turn:1});dbImage=null},
 noms(n){$('dbP1').value=n[0];$('dbP2').value=n[1]},
 pret:()=>kind!=='chess'||!!chess,
 appliquer(st,t){over=false;dbApplyOnlineState(st,t);dbImage=dbCases()},
 sel:()=>kind==='chess'?(chessFrom?(8-chessFrom[1])*8+'abcdefgh'.indexOf(chessFrom[0]):-1):kind==='checkers'&&selected?selected[0]*8+selected[1]:-1,
 quitter(){over=true;if(clock)clearInterval(clock);dbOnlineRoom=null;dbOnlinePlayer=0;dbOnlineHost=false;if(dbSalon.moi){[$('dbP1').value,$('dbP2').value]=dbSalon.moi;dbSalon.moi=null}$('dbSetup').hidden=false;$('dbPlay').hidden=true;dbRestoreMine()}};
function dbDepart(){return kind==='chess'?new window.Chess().board().flat().map(p=>p?p.color+p.type:''):kind==='checkers'?Array.from({length:64},(_,i)=>{const r=i>>3,c=i&7;return (r+c)%2&&r<3?'b':(r+c)%2&&r>4?'w':''}):dbCases().map(()=>'')}
async function dbPublishOnlineState(){if(dbOnlineRoom&&dbOnlineRoom.dn){if(mode!=='online'||dbApplyingRemote)return;const a=dbImage||dbDepart(),b=dbCases(),l=b.map((x,i)=>x!==a[i]?i:-1).filter(i=>i>=0);dbImage=b;window.dlPlateauJoue&&dlPlateauJoue(JSON.parse(JSON.stringify(dbOnlineState())),turn,over,dbGagnant-1,l);return}if(mode!=='online'||!dbOnlineRoom||dbApplyingRemote||!dbOnlinePlayer)return;try{const state=dbOnlineState();const ended=over;const {error}=await duelSupabase.rpc('duelit_board_publish_state',{p_room_id:dbOnlineRoom.id,p_game_state:state,p_current_turn:turn,p_status:ended?'finished':'playing',p_winner:null});if(error)throw error;}catch(e){console.error('DUELIT board publish state',e);status(onlineError(e));}}
async function dbLeaveOnlineRoom(){if(dbOnlineRoom&&dbOnlineRoom.dn)return window.dlSalonQuitter&&dlSalonQuitter();if(dbOnlinePoll)clearInterval(dbOnlinePoll);dbOnlinePoll=null;if(dbOnlineChannel&&duelSupabase)await duelSupabase.removeChannel(dbOnlineChannel);dbOnlineChannel=null;dbOnlineRoom=null;dbOnlinePlayer=0;dbOnlineHost=false;$('dbOnlineLobby').style.display='none';$('dbSetup').hidden=false;$('dbPlay').hidden=true;dbRestoreMine();}
window.dlKindNow=()=>kind;window.dlBoard={
 snap(){
  if(!$('duelitBoardModal').classList.contains('open')||$('dbPlay').hidden||mode==='online'||!kind)return null;
  if(kind==='chess'&&!chess)return null;
  if(over||(kind==='chess'&&chess.game_over()))return {kind,done:true};
  return {kind,data:{mode,turn,p1:$('dbP1').value,p2:$('dbP2').value,difficulty:$('dbDifficulty').value,variant:$('dbVariant').value,size:$('dbSize').value,mandatory:$('dbMandatoryCapture').checked,
   game:kind==='chess'?null:game,pgn:kind==='chess'?chess.pgn():null,clock:kind==='chess'?window.dlTimes?.():null,selected:kind==='checkers'?selected:null,more:checkerMustContinue}};
 },
 restore(k,d){
  $('dbMode').value=d.mode;window.dbChooseMode(d.mode);$('dbP1').value=d.p1;$('dbP2').value=d.p2;$('dbDifficulty').value=d.difficulty;$('dbVariant').value=d.variant;$('dbSize').value=d.size;$('dbMandatoryCapture').checked=d.mandatory;
  if(clock)clearInterval(clock);mode=d.mode;turn=d.turn;over=false;$('dbSetup').hidden=true;$('dbPlay').hidden=false;
  if(k==='chess'){chessFrom=null;chess=null;window.dlPgn=d.pgn;window.dlClock=d.clock;initChess()}
  else{game=d.game;selected=d.selected;checkerMustContinue=d.more;k==='checkers'?renderCheckers():renderDots();
   if(k==='checkers'&&botTurn())setTimeout(checkBot,400)}
 },
 ...dbWatch,salon:dbSalon,
 leave(){const playing=mode==='online'&&dbOnlineRoom&&!$('dbPlay').hidden;over=true;if(clock)clearInterval(clock);if(playing)return dbLeaveOnlineRoom();if(!dbOnlineRoom){$('dbSetup').hidden=false;$('dbPlay').hidden=true}},
 get kind(){return kind}
};
// Les boutons HTML utilisent onclick : ces fonctions doivent être exposées sur window car le moteur est encapsulé dans une IIFE.
window.dbCreateOnlineRoom=dbCreateOnlineRoom;window.dbJoinOnlineRoom=dbJoinOnlineRoom;window.dbStartOnlineRoom=dbStartOnlineRoom;window.dbLeaveOnlineRoom=dbLeaveOnlineRoom;

function botTurn(){return mode==='bot'&&turn===2;}function mandatoryCaptures(){return $('dbMandatoryCapture')?.checked!==false;}
let dbGagnant=0;function finish(text){dbGagnant=/Blancs gagnent|Joueur 1 gagne/.test(text)?1:/Noirs gagnent|Joueur 2 gagne/.test(text)?2:0;if(!over)try{const n=[1,2].map(i=>({name:($('dbP'+i)?.value||'Joueur '+i).trim(),bot:i===2&&mode==='bot'}));const w=/nul/i.test(text)?-1:/Blancs gagnent|Joueur 1 gagne/.test(text)?0:/Noirs gagnent|Joueur 2 gagne/.test(text)?1:-2;if(w>-2)window.dlRank&&dlRank(kind,n.filter(p=>!p.bot).map(p=>p.name),w<0?[]:[n[w].name])}catch(e){}over=true;status(text);}
// ÉCHECS : moteur légal chess.js chargé depuis CDN pour appliquer les règles complètes.
let chess=null;
function initChess(){const launch=()=>{if(!window.Chess){status('Impossible de charger le moteur d’échecs. Vérifie ta connexion internet puis réessaie.');return;}chess=new window.Chess();if(window.dlPgn){chess.load_pgn(window.dlPgn);window.dlPgn=null}const cadence=$('dbVariant').value;seconds=cadence==='rapid'?600:cadence==='blitz'?300:cadence==='bullet'?60:0;renderChess();if(seconds){let white=window.dlClock?.[0]??seconds,black=window.dlClock?.[1]??seconds;window.dlClock=null;window.dlTimes=()=>[white,black];clock=setInterval(()=>{if(over)return; if(chess.turn()==='w')white--;else black--;status(`${chess.turn()==='w'?'Blancs':'Noirs'} à jouer · ${fmt(chess.turn()==='w'?white:black)}`);if(white<=0||black<=0)finish(`${white<=0?'Les Noirs':'Les Blancs'} gagnent au temps.`);},1000);}};if(window.Chess){launch();return;}let s=document.createElement('script');s.src='bibliotheques/chess.js';s.onload=launch;s.onerror=()=>status('Moteur indisponible : connexion internet requise.');document.head.appendChild(s);}
function fmt(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function renderChess(){turn=chess.turn()==='w'?1:2;const b=$('dbBoard');const legal=chessFrom?chess.moves({square:chessFrom,verbose:true}):[];const targets=new Map(legal.map(m=>[m.to,m]));b.className='db-board db-chess';b.style.gridTemplateColumns='repeat(8,1fr)';b.innerHTML='';const board=chess.board(),glyph={p:'♟',r:'♜',n:'♞',b:'♝',q:'♛',k:'♚'};board.forEach((row,r)=>row.forEach((p,c)=>{let i=document.createElement('button');const sq='abcdefgh'[c]+(8-r),hint=targets.get(sq);i.className='db-cell '+((r+c)%2?'dark':'light')+(chessFrom===sq?' selected':'')+(hint?' hint':'');i.textContent=p?(p.color==='w'?glyph[p.type].replace(/[♟♜♞♝♛♚]/g,x=>({'♟':'♙','♜':'♖','♞':'♘','♝':'♗','♛':'♕','♚':'♔'}[x])):glyph[p.type]):'';if(p){i.innerHTML=window.dlPiece(p.type,p.color);i.setAttribute('aria-label',sq+' '+(p.color==='w'?'blanc ':'noir ')+({p:'pion',r:'tour',n:'cavalier',b:'fou',q:'dame',k:'roi'})[p.type])}else i.setAttribute('aria-label',sq);i.onclick=()=>chessClick(r,c);b.appendChild(i);}));status(chess.in_checkmate()?'Échec et mat !':chess.in_draw()?'Match nul.':(chess.turn()==='w'?'Blancs':'Noirs')+' à jouer'+(chess.in_check()?' · Échec':'')+(seconds?' · '+fmt(seconds):''));score('Blancs 0 — Noirs 0');if(chess.game_over())finish(chess.in_checkmate()?'Échec et mat — '+(chess.turn()==='w'?'Les Noirs':'Les Blancs')+' gagnent.':'Match nul.');if(botTurn()&&!over)setTimeout(chessBot,350);}
let chessFrom=null;function dbPromo(coul,suite){document.getElementById('dbPromo')?.remove();const d=document.createElement('div');d.id='dbPromo';d.setAttribute('role','dialog');d.innerHTML='<div><h3>Ton pion devient…</h3><p>'+[['q','Dame'],['r','Tour'],['b','Fou'],['n','Cavalier']].map(([k,t])=>`<button type="button" data-k="${k}"><i>${window.dlPiece(k,coul)}</i><span>${t}</span></button>`).join('')+'</p></div>';d.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;d.remove();suite(b.dataset.k)};document.getElementById('duelitBoardModal').append(d)}
function chessClick(r,c,promo){if(over||botTurn()||(mode==='online'&&turn!==dbOnlinePlayer))return;const sq='abcdefgh'[c]+(8-r),p=chess.get(sq);if(chessFrom){const legal=chess.moves({square:chessFrom,verbose:true}).some(m=>m.to===sq);if(legal){const de=chessFrom,pion=chess.get(de);/* vraie règle : seul un pion se transforme, arrivé au bout */if(!promo&&pion&&pion.type==='p'&&/[18]$/.test(sq)){dbPromo(pion.color,q=>{if(!over&&chess.get(de)&&chessFrom===de)chessClick(r,c,q)});return}const m=chess.move({from:de,to:sq,promotion:promo||'q'});if(m){chessFrom=null;turn=chess.turn()==='w'?1:2;renderChess();dbPublishOnlineState();return;}}}if(p&&p.color===chess.turn()){chessFrom=sq;renderChess();}else{chessFrom=null;renderChess();}}
function chessEval(g){if(g.in_checkmate())return g.turn()==='b'?-100000:100000;const val={p:100,n:320,b:335,r:500,q:900,k:0};let score=0,bd=g.board();for(let r=0;r<8;r++)for(let c=0;c<8;c++){let p=bd[r][c];if(!p)continue;let v=val[p.type];let advance=p.color==='w'?6-r:r-1;if(p.type==='p')v+=advance*7;if(p.type==='n'||p.type==='b')v+=Math.max(0,3.5-Math.abs(3.5-c))*5;score+=(p.color==='b'?-v:v);}return score;}
function chessSearch(g,depth,alpha,beta,maximizing){if(depth<=0||g.game_over())return chessEval(g);let ms=g.moves({verbose:true});ms.sort((a,b)=>(b.captured?1:0)-(a.captured?1:0));if(maximizing){let best=-Infinity;for(let m of ms){g.move(m);best=Math.max(best,chessSearch(g,depth-1,alpha,beta,false));g.undo();alpha=Math.max(alpha,best);if(beta<=alpha)break;}return best;}let best=Infinity;for(let m of ms){g.move(m);best=Math.min(best,chessSearch(g,depth-1,alpha,beta,true));g.undo();beta=Math.min(beta,best);if(beta<=alpha)break;}return best;}
function chessBot(){if(over||!chess||chess.turn()!=='b')return;let moves=chess.moves({verbose:true});if(!moves.length)return;let pick=moves[0];try{let depth=({easy:1,medium:2,hard:3,expert:4})[botLevel()]||2;let scored=moves.map(m=>{chess.move({from:m.from,to:m.to,promotion:m.promotion||'q'});let v=chessSearch(chess,depth-1,-Infinity,Infinity,true);chess.undo();return {m,v};});scored.sort((a,b)=>a.v-b.v);let pool=botLevel()==='easy'?scored.slice(Math.max(0,scored.length-Math.max(2,Math.ceil(scored.length*.65)))):botLevel()==='medium'?scored.slice(0,Math.min(4,scored.length)):scored.slice(0,Math.min(2,scored.length));pick=(Math.random()<botMistakeChance()?scored[Math.floor(Math.random()*scored.length)]:pool[0]).m;}catch(e){console.warn('DUELIT chess bot fallback:',e);}chess.move({from:pick.from,to:pick.to,promotion:pick.promotion||'q'});chessFrom=null;renderChess();}
// DAMES 8x8, prise obligatoire et rafles.
function initCheckers(){checkerMustContinue=false;selected=null;game=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>((r+c)%2&&r<3)?'b':((r+c)%2&&r>4)?'w':null));renderCheckers();}
function checkMoves(r,c,capturesOnly=false){let p=game[r][c];if(!p)return[];let king=p.toLowerCase()!==p,dirs=king?[-1,1]:(p==='w'?[-1]:[1]),out=[];for(let dr of dirs)for(let dc of [-1,1]){let y=r+dr,x=c+dc;if(y<0||y>7||x<0||x>7)continue;if(game[y][x]&&game[y][x].toLowerCase()!==p.toLowerCase()&&y+dr>=0&&y+dr<8&&x+dc>=0&&x+dc<8&&!game[y+dr][x+dc])out.push({r:y+dr,c:x+dc,cap:[y,x]});else if(!capturesOnly&&!game[y][x])out.push({r:y,c:x});}return out;}
function allCaptures(){let a=[];game.forEach((row,r)=>row.forEach((p,c)=>{if(p&&p.toLowerCase()===(turn===1?'w':'b'))a.push(...checkMoves(r,c).filter(m=>m.cap).map(m=>({...m,from:[r,c]})));}));return a;}
function renderCheckers(){let b=$('dbBoard');$('dbStop')?.remove();const legalHints=selected?turnMoves().filter(m=>m.from[0]===selected[0]&&m.from[1]===selected[1]):[];b.className='db-board db-checkers';b.style.gridTemplateColumns='repeat(8,1fr)';b.innerHTML='';game.forEach((row,r)=>row.forEach((p,c)=>{let x=document.createElement('button');const hint=legalHints.find(m=>m.r===r&&m.c===c);x.className='db-cell '+((r+c)%2?'dark':'light')+(selected&&selected[0]===r&&selected[1]===c?' selected':'')+(hint?' hint':'');if(p){let z=document.createElement('span');z.className='db-piece '+(p.toLowerCase()==='w'?'white':'black')+(p===p.toUpperCase()?' king':'');if(p===p.toUpperCase())z.innerHTML=window.dlCrown;x.appendChild(z);}x.onclick=()=>checkClick(r,c);b.appendChild(x);}));status((turn===1?playerName(1):playerName(2))+' · '+(turn===1?'Blancs':'Noirs')+' à jouer');score('Blancs : '+countPieces('w')+' · Noirs : '+countPieces('b'));if(!allMoves().length)finish((turn===1?'Noirs':'Blancs')+' gagnent !');if(botTurn()&&!over)setTimeout(checkBot,350);}
function countPieces(ch){return game.flat().filter(p=>p&&p.toLowerCase()===ch).length}function allMoves(){let cap=allCaptures();if(cap.length&&mandatoryCaptures())return cap;let a=[];game.forEach((row,r)=>row.forEach((p,c)=>{if(p&&p.toLowerCase()===(turn===1?'w':'b'))a.push(...checkMoves(r,c).map(m=>({...m,from:[r,c]})));}));return a;}
/* pendant une rafle, seule la pièce qui vient de prendre peut encore prendre */
function turnMoves(){return checkerMustContinue&&selected?checkMoves(selected[0],selected[1],true).map(m=>({...m,from:selected})):allMoves();}
function stopChain(){if(!checkerMustContinue)return;selected=null;checkerMustContinue=false;turn=3-turn;renderCheckers();dbPublishOnlineState();}
function checkClick(r,c){if(over||botTurn()||(mode==='online'&&turn!==dbOnlinePlayer))return;let p=game[r][c];if(selected){let moves=turnMoves().filter(m=>m.from[0]===selected[0]&&m.from[1]===selected[1]);let m=moves.find(m=>m.r===r&&m.c===c);if(m){moveChecker(selected,m);return;}}if(checkerMustContinue){renderCheckers();return;}if(p&&p.toLowerCase()===(turn===1?'w':'b')){const captures=allCaptures();const pieceCanCapture=captures.some(m=>m.from[0]===r&&m.from[1]===c);if(mandatoryCaptures()&&captures.length&&!pieceCanCapture){renderCheckers();return;}selected=[r,c];}else if(selected&&p===null){/* Keep the current selection when an empty, illegal square is tapped. */}renderCheckers();}
function moveChecker(from,m){let [r,c]=from,p=game[r][c];game[m.r][m.c]=p;game[r][c]=null;if(m.cap)game[m.cap[0]][m.cap[1]]=null;if((p==='w'&&m.r===0)||(p==='b'&&m.r===7))game[m.r][m.c]=p==='w'?'W':'B';if(m.cap&&checkMoves(m.r,m.c,true).length){selected=[m.r,m.c];checkerMustContinue=true;renderCheckers();if(!mandatoryCaptures()&&!botTurn()){const b=document.createElement('button');b.type='button';b.id='dbStop';b.className='db-action';b.textContent='Finir mon tour';b.onclick=stopChain;$('dbBoard').after(b);}return;}selected=null;checkerMustContinue=false;turn=3-turn;renderCheckers();dbPublishOnlineState();}
function checkerEval(){let z=0;for(let r=0;r<8;r++)for(let c=0;c<8;c++){let p=game[r][c];if(!p)continue;let v=p===p.toUpperCase()?180:100;v+=(p.toLowerCase()==='w'?(7-r):r)*3;z+=(p.toLowerCase()==='b'?-v:v);}return z;}
function checkerApply(m){let [r,c]=m.from,p=game[r][c],captured=m.cap?game[m.cap[0]][m.cap[1]]:null;game[m.r][m.c]=p;game[r][c]=null;if(m.cap)game[m.cap[0]][m.cap[1]]=null;if((p==='w'&&m.r===0)||(p==='b'&&m.r===7))game[m.r][m.c]=p==='w'?'W':'B';return {r,c,p,cap:m.cap,captured,promoted:game[m.r][m.c]};}
function checkerUndo(m,u){game[u.r][u.c]=u.p;game[m.r][m.c]=null;if(u.cap)game[u.cap[0]][u.cap[1]]=u.captured;}
function checkerSearch(depth,alpha,beta,maxSide){let ms=allMoves();if(depth===0||!ms.length)return checkerEval()*(turn===2?-1:1);let best=maxSide?-Infinity:Infinity;for(let m of ms){let u=checkerApply(m),oldTurn=turn;turn=3-turn;let val=checkerSearch(depth-1,alpha,beta,!maxSide);turn=oldTurn;checkerUndo(m,u);if(maxSide){best=Math.max(best,val);alpha=Math.max(alpha,best)}else{best=Math.min(best,val);beta=Math.min(beta,best)}if(beta<=alpha)break;}return best;}
function checkBot(){if(over||!botTurn())return;let ms=turnMoves();if(!ms.length)return;let depth=({easy:1,medium:3,hard:5,expert:7})[botLevel()]||3;let ranked=ms.map(m=>{let u=checkerApply(m),old=turn;turn=1;let v=checkerSearch(depth-1,-Infinity,Infinity,false);turn=old;checkerUndo(m,u);return {m,v};}).sort((a,b)=>a.v-b.v);let pick=Math.random()<botMistakeChance()?ms[Math.floor(Math.random()*ms.length)]:ranked[0].m;moveChecker(pick.from,pick);}
// POINTS ET CARRÉS
function initDots(){let n=Number($('dbSize').value);game={n,h:Array.from({length:n+1},()=>Array(n).fill(false)),v:Array.from({length:n},()=>Array(n+1).fill(false)),boxes:Array.from({length:n},()=>Array(n).fill(0)),scores:[0,0]};renderDots();}
function renderDots(){let {n,h,v,boxes}=game,b=$('dbBoard');b.className='db-board db-dots';b.style.gridTemplateColumns=b.style.gridTemplateRows=`repeat(${n},minmax(0,1fr) minmax(0,3.4fr)) minmax(0,1fr)`;b.dataset.turn=over?'':turn;const old=b._done||new Set(),now=new Set(),fresh=(k,o)=>{if(o)now.add(k);return o&&!old.has(k)?' new':''};b._done=now;b.innerHTML='';for(let r=0;r<2*n+1;r++)for(let c=0;c<2*n+1;c++){let cell=document.createElement('button');if(r%2===0&&c%2===0){cell.className='pt';cell.innerHTML='<span class="dot"></span>';cell.disabled=true;}else if(r%2===0){let y=r/2,x=(c-1)/2;cell.className='eh';cell.innerHTML=`<span class="edge h ${h[y][x]?'done owner-'+h[y][x]+fresh('h'+y+'_'+x,1):''}"></span>`;cell.onclick=()=>dotMove('h',y,x);}else if(c%2===0){let y=(r-1)/2,x=c/2;cell.className='ev';cell.innerHTML=`<span class="edge v ${v[y][x]?'done owner-'+v[y][x]+fresh('v'+y+'_'+x,1):''}"></span>`;cell.onclick=()=>dotMove('v',y,x);}else{let y=(r-1)/2,x=(c-1)/2;cell.className='bx'+(boxes[y][x]?' own-'+boxes[y][x]+fresh('b'+y+'_'+x,1):'');cell.disabled=true;}b.appendChild(cell);}status(playerName(turn)+' à jouer');score(playerName(1)+' : '+game.scores[0]+' · '+playerName(2)+' : '+game.scores[1]);if(game.scores[0]+game.scores[1]===n*n)finish(game.scores[0]===game.scores[1]?'Match nul !':(game.scores[0]>game.scores[1]?'Joueur 1':'Joueur 2')+' gagne !');if(botTurn()&&!over)setTimeout(dotsBot,350);}
function dotMove(axis,r,c,fromBot=false){if(over||(botTurn()&&!fromBot)||(mode==='online'&&turn!==dbOnlinePlayer)||game[axis][r][c])return;game[axis][r][c]=turn;let gained=0,n=game.n;for(let y=Math.max(0,r-1);y<=Math.min(n-1,r);y++)for(let x=Math.max(0,c-1);x<=Math.min(n-1,c);x++){if(!game.boxes[y][x]&&game.h[y][x]&&game.h[y+1][x]&&game.v[y][x]&&game.v[y][x+1]){game.boxes[y][x]=turn;game.scores[turn-1]++;gained++;}}if(!gained)turn=3-turn;renderDots();dbPublishOnlineState();}

function dotsOptions(){
 let a=[];
 for(let r=0;r<=game.n;r++)for(let c=0;c<game.n;c++)if(!game.h[r][c])a.push(['h',r,c]);
 for(let r=0;r<game.n;r++)for(let c=0;c<=game.n;c++)if(!game.v[r][c])a.push(['v',r,c]);
 return a;
}
function dotsAdjacentBoxes(axis,r,c){
 const out=[],n=game.n;
 if(axis==='h'){if(r>0)out.push([r-1,c]);if(r<n)out.push([r,c]);}
 else{if(c>0)out.push([r,c-1]);if(c<n)out.push([r,c]);}
 return out;
}
function dotsEdgeDanger(m){
 const [axis,r,c]=m;let danger=0,complete=0;
 for(const [y,x] of dotsAdjacentBoxes(axis,r,c)){
  if(game.boxes[y][x])continue;
  const sides=Number(game.h[y][x])+Number(game.h[y+1][x])+Number(game.v[y][x])+Number(game.v[y][x+1]);
  if(sides===2)danger++;
  if(sides===3)complete++;
 }
 return {danger,complete};
}
function dotsSafeMoves(){
 return dotsOptions().filter(m=>dotsEdgeDanger(m).danger===0);
}
function dotsApplyTemp(m){
 const [axis,r,c]=m;game[axis][r][c]=turn;
 let gained=0;
 for(const [y,x] of dotsAdjacentBoxes(axis,r,c)){
  if(!game.boxes[y][x]&&game.h[y][x]&&game.h[y+1][x]&&game.v[y][x]&&game.v[y][x+1]){
   game.boxes[y][x]=turn;game.scores[turn-1]++;gained++;
  }
 }
 return gained;
}
function dotsUndoTemp(m,gained,oldTurn){
 const [axis,r,c]=m;game[axis][r][c]=false;
 if(gained)for(const [y,x] of dotsAdjacentBoxes(axis,r,c))if(game.boxes[y][x]===turn){game.boxes[y][x]=0;game.scores[turn-1]--;}
 turn=oldTurn;
}
function dotsPositionKey(){
 const bits=[];
 for(let r=0;r<=game.n;r++)for(let c=0;c<game.n;c++)bits.push(game.h[r][c]?'1':'0');
 bits.push('|');
 for(let r=0;r<game.n;r++)for(let c=0;c<=game.n;c++)bits.push(game.v[r][c]?'1':'0');
 return bits.join('');
}
/* Solve the tactical endgame exactly when few edges remain. Capturing a box
   grants another move, as in the real rules. */
function dotsExactEndgame(maxEdges=9){
 const opts=dotsOptions();if(opts.length>maxEdges)return null;
 const memo=new Map();
 function solve(side,alpha,beta){
  const moves=dotsOptions();if(!moves.length)return 0;
  const key=dotsPositionKey()+'|'+side;
  if(memo.has(key))return memo.get(key);
  let best=side===2?-Infinity:Infinity;
  for(const m of moves){
   const oldTurn=turn;turn=side;
   const gained=dotsApplyTemp(m);
   const nextSide=gained?side:3-side;
   const value=(side===2?gained:-gained)+solve(nextSide,alpha,beta);
   dotsUndoTemp(m,gained,oldTurn);
   if(side===2){best=Math.max(best,value);alpha=Math.max(alpha,best);}
   else{best=Math.min(best,value);beta=Math.min(beta,best);}
   if(beta<=alpha)break;
  }
  memo.set(key,best);
  return best;
 }
 let best=-Infinity,chosen=[];
 for(const m of opts){
  const oldTurn=turn;turn=2;
  const gained=dotsApplyTemp(m);
  const nextSide=gained?2:1;
  const value=gained+solve(nextSide,-Infinity,Infinity);
  dotsUndoTemp(m,gained,oldTurn);
  if(value>best){best=value;chosen=[m];}
  else if(value===best)chosen.push(m);
 }
 return chosen;
}
function dotsMoveHeuristic(m,level){
 const oldTurn=turn,gained=dotsApplyTemp(m);
 const nextTurn=gained?2:1;
 let score=gained*10000;
 const options=dotsOptions();
 let safe=0, gifts=0, immediate=0;
 for(const q of options){
  const d=dotsEdgeDanger(q);
  if(d.danger===0)safe++;
  gifts+=d.danger;
  immediate=Math.max(immediate,d.complete);
 }
 // Never give away a box if a genuinely safe edge exists.
 score+=Math.min(safe,12)*({easy:8,medium:32,hard:90,expert:145}[level]||32);
 score-=gifts*({easy:10,medium:100,hard:260,expert:420}[level]||100);
 // If forced to open a chain, prefer the move that gives the opponent the
 // smallest haul; the exact endgame solver handles the final tactical phase.
 if(!safe)score-=immediate*120;
 dotsUndoTemp(m,gained,oldTurn);
 return score;
}
function dotsBot(){
 if(over||!botTurn())return;
 const opts=dotsOptions();if(!opts.length)return;
 const level=botLevel();
 let pick=null;

 // Hard now receives the former Expert strength. Expert searches deeper
 // with alpha-beta pruning and makes no intentional random blunders.
 if(level==='expert'||level==='hard'){
  const exact=dotsExactEndgame(level==='expert'?11:9);
  if(exact&&exact.length)pick=exact[Math.floor(Math.random()*exact.length)];
 }
 if(!pick){
  const ranked=opts.map(m=>({m,v:dotsMoveHeuristic(m,level)})).sort((a,b)=>b.v-a.v);
  let pool;
  if(level==='easy')pool=ranked.slice(Math.max(0,ranked.length-Math.max(2,Math.ceil(ranked.length*.55))));
  else if(level==='medium')pool=ranked.slice(0,Math.min(3,ranked.length));
  else pool=ranked.slice(0,1);
  const mistake=({easy:.42,medium:.10,hard:.001,expert:0}[level]??.10);
  pick=Math.random()<mistake?opts[Math.floor(Math.random()*opts.length)]:pool[Math.floor(Math.random()*pool.length)].m;
 }
 dotMove(...pick,true);
}
window.restartDuelitBoardGame=()=>startDuelitBoardGame();
})();
