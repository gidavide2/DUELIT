
/* DUELIT: mémorisation locale des configurations de mini-jeux */
(()=>{
 const KEY='duelit-minigame-settings-v1';
 const ids=['tttMode','tttDifficulty','tttStarter','tttHumanSymbol','tttPlayer1Name','tttPlayer2Name','tttOColor','tttXColor','c4Mode','c4Difficulty','c4Player1Name','c4Player2Name','c4Color1','c4Color2','c4Target','unoPlayers','unoMode','unoDifficulty','unoPlayerName1','unoPlayerName2','unoPlayerName3'];
 const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}};
 const saved=read();
 ids.forEach(id=>{const el=document.getElementById(id);if(!el)return;const value=saved[id];if(value!==undefined&&[...el.options||[]].some(o=>o.value===String(value))||value!==undefined&&el.tagName!=='SELECT'){try{el.value=value;if(id==='tttHumanSymbol')tttHumanSymbol=value;if(id==='c4Color1')c4Colors[1]=value;if(id==='c4Color2')c4Colors[2]=value;if(id==='tttOColor')tttColors.O=value;if(id==='tttXColor')tttColors.X=value}catch(e){}}});
 const save=()=>{const data=read();ids.forEach(id=>{const el=document.getElementById(id);if(el)data[id]=el.value});try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}};
 ids.forEach(id=>{const el=document.getElementById(id);if(el){el.addEventListener('input',save);el.addEventListener('change',save)}});
 window.addEventListener('pageshow',save);
 const tttMode=document.getElementById('tttMode');if(tttMode&&typeof changeTicTacToeMode==='function')changeTicTacToeMode();
 const c4Mode=document.getElementById('c4Mode');if(c4Mode&&typeof changeConnectFourMode==='function')changeConnectFourMode();
 const unoPlayers=document.getElementById('unoPlayers');if(unoPlayers&&typeof renderUnoNameFields==='function'){renderUnoNameFields();['unoPlayerName1','unoPlayerName2','unoPlayerName3'].forEach(id=>{const el=document.getElementById(id);if(el&&saved[id]!==undefined)el.value=saved[id]});}
 document.addEventListener('input',e=>{if(e.target&&/^unoPlayerName[123]$/.test(e.target.id))save()});
 document.addEventListener('change',e=>{if(e.target&&['unoPlayers','unoMode','unoDifficulty'].includes(e.target.id))save()});
})();
