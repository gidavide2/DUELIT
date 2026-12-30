
/* ===== DUELIT : musique, paramètres en jeu et matchs au hasard ===== */
(()=>{
'use strict';
/* ---------- son ---------- */
const AK='duelit-audio';
const A={music:1,sfx:true,vm:1,vs:1};
try{Object.assign(A,JSON.parse(localStorage.getItem(AK))||{})}catch(e){}
A.music=A.music?1:0;
const keep=()=>{try{localStorage.setItem(AK,JSON.stringify(A))}catch(e){}};
/* Chaque jeu a sa mélodie, jouée par deux instruments doux. Aucun bruit, seulement des notes.
   p : partiels [rapport, volume, durée relative] · a : attaque · d : résonance · s : note tenue */
const INS={
 koto:{n:'Koto',p:[[1,1,1],[2,.55,.55],[3,.34,.4],[4,.1,.25],[5,.12,.15],[7,.04,.1]],a:.003,d:1.2},
 marimba:{n:'Marimba',p:[[1,1,1],[4,.22,.18],[10,.04,.06]],a:.005,d:.9},
 glock:{n:'Glockenspiel',p:[[1,1,1],[2.76,.16,.35],[5.4,.05,.15]],a:.004,d:1.3},
 kalimba:{n:'Kalimba',p:[[1,1,1],[3,.14,.3],[5.95,.06,.12]],a:.004,d:1.1},
 musicbox:{n:'Boîte à musique',p:[[1,1,1],[2,.25,.6],[4.1,.1,.25]],a:.003,d:1.8},
 vibes:{n:'Vibraphone',p:[[1,1,1],[4,.16,.4],[10,.02,.1]],a:.008,d:2,trem:5},
 celesta:{n:'Célesta',p:[[1,1,1],[2,.12,.5],[3,.08,.3],[6,.03,.1]],a:.004,d:1.4},
 piano:{n:'Piano',p:[[1,1,1],[2,.42,.7],[3,.18,.45],[4,.1,.3],[5,.05,.2]],a:.006,d:1.6},
 guitar:{n:'Guitare',p:[[1,1,1],[2,.5,.6],[3,.28,.4],[4,.14,.25],[5,.07,.18]],a:.005,d:1.1},
 uke:{n:'Ukulélé',p:[[1,1,1],[2,.55,.45],[3,.2,.3],[4,.1,.2]],a:.004,d:.6},
 harp:{n:'Harpe',p:[[1,1,1],[2,.3,.6],[3,.12,.4]],a:.01,d:1.9},
 mandolin:{n:'Mandoline',p:[[1,1,1],[2,.6,.7],[3,.35,.5],[4,.15,.3]],a:.004,d:.45},
 bass:{n:'Contrebasse',p:[[1,1,1],[2,.3,.5],[3,.08,.3]],a:.015,d:.8},
 flute:{n:'Flûte',p:[[1,1,1],[2,.1,1],[3,.04,1]],a:.07,s:true,vib:5},
 clarinet:{n:'Clarinette',p:[[1,1,1],[3,.28,1],[5,.1,1],[7,.03,1]],a:.05,s:true,vib:4},
 accordion:{n:'Accordéon',p:[[1,1,1],[1.004,.7,1],[2,.3,1],[3,.14,1],[4,.06,1]],a:.08,s:true}
};
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10];
/* m : deux phrases de 4 mesures (chiffre = note de la gamme, - = tenue, . = silence)
   c : accords des 8 mesures · forme jouée : A A B A */
const SONGS={
 ttt:{i:['marimba','bass'],root:60,sc:MAJ,bpm:104,style:'walk',c:[0,5,3,4,3,4,2,5],
  m:['4 . 2 . 4 5 4 .|2 . 0 . 2 - . .|3 . 5 . 3 2 1 .|4 - . 2 1 . . .','5 . 7 . 5 3 5 .|6 . 4 . 6 - . .|4 . 2 . 4 6 4 .|5 - 4 - 2 - . .']},
 c4:{i:['glock','uke'],root:67,sc:MAJ,bpm:108,style:'strum',c:[0,3,4,0,5,3,1,4],
  m:['0 2 4 . 7 - 4 .|5 . 3 . 5 - . .|4 6 8 . 6 - 4 .|7 - - . 4 . . .','7 . 5 . 2 . 5 .|5 . 7 . 5 - 3 .|3 . 5 . 8 - 5 .|6 - 4 - 1 - . .']},
 chess:{i:['piano','harp'],root:62,sc:MIN,bpm:70,style:'arp',c:[0,5,3,4,2,6,3,4],
  m:['4 - - - 2 - 3 4|5 - - - 4 - 2 -|3 - - - 5 - 7 -|4 - - - - - . .','6 - 4 - 2 - 4 -|8 - - 6 3 - - -|7 - 5 - 3 - 5 -|4 - - - 1 - . .']},
 checkers:{i:['clarinet','guitar'],root:65,sc:MAJ,bpm:92,style:'strum',c:[0,0,3,4,5,1,3,4],
  m:['2 - 4 - 7 - 4 -|2 - - 1 0 - . .|3 - 5 - 7 - 5 -|4 - - - 1 - . .','5 - 4 - 2 - 4 -|3 - - 2 1 - . .|3 - 4 5 7 - 5 -|4 - - - . . . .']},
 dots:{i:['kalimba','vibes'],root:62,sc:MAJ,bpm:94,style:'pads',c:[0,4,5,3,0,2,3,4],
  m:['0 . 4 . 2 . 4 .|1 . 4 . 6 . 4 .|0 . 2 . 5 . 2 .|3 . 5 7 5 - . .','7 . 4 2 0 - 2 .|6 . 4 . 2 - 4 .|5 . 3 . 7 . 5 .|4 6 8 - 6 - . .']},
 duno:{i:['flute','uke'],root:72,sc:MAJ,bpm:112,style:'strum',c:[0,4,5,3,3,0,1,4],
  m:['4 . 4 5 4 2 0 .|1 . 4 . 6 - . .|5 . 5 7 5 4 2 .|3 - 5 - 3 - . .','5 7 5 3 5 - . .|4 7 4 2 4 - . .|3 . 5 . 3 . 1 .|4 - 6 - 8 - . .']},
 skipolit:{i:['vibes','bass'],root:70,sc:MAJ,bpm:96,style:'walk',swing:.62,c:[0,5,1,4,2,5,1,4],
  m:['2 - 4 6 . 4 2 .|5 - 4 2 0 - . .|1 - 3 5 . 7 5 .|4 - 6 - 8 - . .','6 . 4 . 2 - 4 -|5 . 7 . 9 - 7 -|8 . 5 . 3 - 5 -|6 - 4 - 1 - . .']},
 moulin:{i:['kalimba','harp'],root:62,sc:DOR,bpm:74,style:'arp',c:[0,3,4,0,2,6,3,0],
  m:['0 - 2 - 4 - 3 2|3 - - - 0 - . .|4 - 6 - 7 - 6 4|4 - - - 2 - . .','7 - 6 - 4 - 6 -|3 - 4 - 6 - . .|5 - 4 - 3 - 1 -|0 - - - . . . .']},
 pref:{i:['glock','bass'],root:62,sc:[0,2,4,5,7,9,11],bpm:118,style:'bounce',swing:.56,c:[0,3,1,4,0,5,3,4],
  m:['4 . 7 . 4 . 2 .|. 5 . 3 5 - . .|3 . 6 . 3 . 1 .|. 4 . 6 8 - . .','9 . 7 4 . 7 . .|7 . 5 2 . 5 . .|3 5 . 7 . 5 3 .|4 . . 1 4 - . .']},
 qui:{i:['uke','flute'],root:69,sc:[0,2,4,5,7,9,10],bpm:108,style:'strum',swing:.6,c:[0,6,3,0,0,4,6,0],
  m:['0 2 . 4 . 7 . 4|6 . 4 . 3 - . .|5 . 3 5 . 7 . 5|4 - . 2 . - . .','7 . 7 9 . 7 4 .|8 . 6 . 4 - . .|6 . 8 6 . 3 . 1|0 - . . . . . .']},
 mag:{i:['vibes','uke'],root:67,sc:[0,2,4,6,7,9,11],bpm:104,style:'bounce',swing:.58,c:[0,1,4,0,5,1,3,4],
  m:['2 . 6 . 4 1 . 3|. 5 . 1 3 - . .|6 . 3 1 . 4 . 8|5 - . 3 . . . .','9 . 7 . 5 . 8 6|. 3 5 . 1 - . .|3 . 6 . 10 . 7 5|. 8 . 6 4 - . .']},
 bowl:{i:['piano','bass'],root:60,sc:[0,2,4,5,7,9,10],bpm:112,style:'walk',swing:.64,c:[0,3,0,0,3,3,0,4],
  m:['0 . 2 . 4 . 5 .|6 . 5 . 4 . 2 .|0 . 2 4 . 5 4 .|7 - . . 4 - . .','3 . 5 . 7 . 8 .|9 . 8 . 7 . 5 .|4 . 7 . 5 4 2 .|4 - 2 . 0 - . .']},
 sea:{i:['flute','harp'],root:57,sc:[0,2,3,5,7,8,10],bpm:74,style:'arp',c:[0,5,3,4,0,3,4,0],
  m:['4 - - - 2 - 4 -|5 - - - 3 - . .|2 - - 3 4 - 7 -|4 - - - . . . .','7 - - 6 4 - - -|5 - 3 - 2 - . .|3 - 4 - 6 - 4 -|0 - - - . . . .']},
 who:{i:['celesta','uke'],root:65,sc:[0,2,4,5,7,9,11],bpm:94,style:'strum',c:[0,3,4,0,5,1,4,0],
  m:['0 . 2 . 4 . . 5|4 - . 2 0 - . .|1 . 3 . 5 . . 7|6 - 4 - . . . .','7 . 5 . 4 . 2 .|3 - 5 - 4 - . .|6 . 4 . 2 . 1 .|0 - - - . . . .']},
 soli:{i:['piano','celesta'],root:60,sc:[0,2,4,5,7,9,11],bpm:66,style:'arp',c:[0,5,3,4,0,3,4,0],
  m:['4 - - 2 - - 0 -|5 - - - 3 - . .|2 - - 4 - - 6 -|4 - - - . . . .','7 - - 4 - - 2 -|3 - 5 - 4 - . .|6 - 4 - 2 - 1 .|0 - - - . . . .']},
 head:{i:['uke','kalimba'],root:62,sc:[0,2,4,5,7,9,11],bpm:104,style:'strum',c:[0,3,4,0,5,3,4,0],
  m:['0 . 4 . 2 . 5 .|4 - 2 - 0 - . .|3 . 5 . 4 . 2 .|1 - - - . . . .','7 . 4 . 5 . 2 .|3 - 4 - 6 - . .|5 . 4 . 2 . 1 .|0 - - - . . . .']},
 gribouille:{i:['uke','flute'],root:67,sc:[0,2,4,5,7,9,11],bpm:112,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 2 . 4 - 2 .|4 . 5 . 7 - . .|7 . 5 . 4 . 2 .|0 - - - . . . .','4 . 4 . 5 - 4 .|2 . 4 . 2 - . .|0 . 2 . 4 . 5 .|7 - - - . . . .']},
 bombe:{i:['marimba','uke'],root:57,sc:[0,2,4,5,7,9,11],bpm:132,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 0 . 3 0 0 . 3|5 . 3 . 2 . 0 .|0 0 . 3 5 . 7 .|5 . 3 . 0 - . .','7 . 7 5 3 . 3 .|5 . 5 3 2 . 2 .|3 . 2 . 0 . 2 .|0 - - - . . . .']},
 bac:{i:['uke','marimba'],root:62,sc:[0,2,4,5,7,9,11],bpm:120,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['4 . 5 4 2 . 0 .|2 . 4 2 0 - . .|4 . 5 7 5 . 4 .|2 - - - . . . .','7 . 5 . 4 . 5 .|2 . 4 . 0 - . .|5 . 4 . 2 . 1 .|0 - - - . . . .']},
 golf:{i:['flute','uke'],root:65,sc:[0,2,4,5,7,9,11],bpm:100,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 2 4 - . 2 .|4 . 5 7 - . . .|9 . 7 . 5 . 4 .|2 - - - . . . .','4 . 5 . 7 - 5 .|4 . 2 . 4 - . .|2 . 4 . 5 . 2 .|0 - - - . . . .']},
 hockey:{i:['marimba','flute'],root:59,sc:[0,2,4,5,7,9,11],bpm:136,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 0 3 5 . 3 .|7 . 5 3 5 - . .|0 . 0 3 5 . 7 .|5 - . 3 0 . . .','7 . 7 9 7 . 5 .|3 . 5 . 7 - . .|5 . 3 . 2 . 3 .|0 - . . 0 . . .']},
 flechettes:{i:['uke','marimba'],root:60,sc:[0,2,4,5,7,9,11],bpm:104,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 4 . 2 . 5 .|4 - . 2 0 - . .|2 . 5 . 4 . 7 .|5 - - - . . . .','7 . 4 . 5 . 2 .|4 . 2 . 0 - . .|2 . 4 . 5 . 6 .|7 - - - . . . .']},
 memo:{i:['flute','marimba'],root:64,sc:[0,2,4,5,7,9,11],bpm:92,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 - 4 - 2 . 5 .|4 - . . 2 - . .|0 - 4 - 7 . 5 .|4 - - - . . . .','7 - 5 - 4 . 2 .|5 - 4 - 2 . . .|4 - 2 - 1 . 2 .|0 - - - . . . .']},
 kart:{i:['marimba','flute'],root:64,sc:[0,2,4,5,7,9,11],bpm:138,style:'strum',c:[0,3,4,0,5,3,4,0],
  m:['4 . 4 5 7 . 5 4|5 . 5 7 9 . 7 .|7 5 4 . 5 . 2 .|4 - . 2 4 . . .','7 . 9 7 5 . 4 .|3 . 5 3 2 . 4 .|5 . 7 5 4 . 2 .|0 - . 2 0 . . .']},
 moto:{i:['uke','marimba'],root:57,sc:[0,2,4,5,7,9,11],bpm:132,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 4 . 7 - 4 .|5 . 7 . 5 - . .|3 . 5 . 7 - 5 .|4 - - - . . . .','7 . 5 . 4 - 7 .|3 . 5 . 6 - . .|4 . 2 . 1 . 2 .|0 - - - . . . .']},
 quiz:{i:['uke','marimba'],root:62,sc:[0,2,4,5,7,9,11],bpm:108,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 4 . 7 - 4 .|5 . 7 . 5 - . .|3 . 5 . 7 - 5 .|4 - - - . . . .','7 . 5 . 4 - 7 .|3 . 5 . 6 - . .|4 . 2 . 1 . 2 .|0 - - - . . . .']},
 intrus:{i:['uke','marimba'],root:64,sc:[0,2,4,5,7,9,11],bpm:120,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 4 . 7 - 4 .|5 . 7 . 5 - . .|3 . 5 . 7 - 5 .|4 - - - . . . .','7 . 5 . 4 - 7 .|3 . 5 . 6 - . .|4 . 2 . 1 . 2 .|0 - - - . . . .']},
 logo:{i:['uke','marimba'],root:60,sc:[0,2,4,5,7,9,11],bpm:104,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 4 . 7 - 4 .|5 . 7 . 5 - . .|3 . 5 . 7 - 5 .|4 - - - . . . .','7 . 5 . 4 - 7 .|3 . 5 . 6 - . .|4 . 2 . 1 . 2 .|0 - - - . . . .']},
 dunk:{i:['uke','marimba'],root:65,sc:[0,2,4,5,7,9,11],bpm:118,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 4 . 7 - 4 .|5 . 7 . 5 - . .|3 . 5 . 7 - 5 .|4 - - - . . . .','7 . 5 . 4 - 7 .|3 . 5 . 6 - . .|4 . 2 . 1 . 2 .|0 - - - . . . .']},
 shoot:{i:['uke','marimba'],root:60,sc:[0,2,4,5,7,9,11],bpm:108,style:'strum',c:[0,5,3,4,0,3,4,0],
  m:['0 . 4 . 7 - 4 .|5 . 7 . 5 - . .|3 . 5 . 7 - 5 .|4 - - - . . . .','7 . 5 . 4 - 7 .|3 . 5 . 6 - . .|4 . 2 . 1 . 2 .|0 - - - . . . .']},
 foot:{i:['uke','flute'],root:67,sc:[0,2,4,5,7,9,11],bpm:100,style:'strum',c:[0,3,4,0,5,3,4,0],
  m:['0 . 2 . 4 - 4 .|5 . 4 . 2 - . .|3 . 5 . 7 - 5 .|4 - - - . . . .','7 . 7 . 5 - 4 .|2 . 4 . 3 - . .|1 . 2 . 4 . 6 .|0 - - - . . . .']},
 pool:{i:['piano','marimba'],root:55,sc:[0,2,3,5,7,9,10],bpm:80,style:'arp',c:[0,3,4,3,0,5,4,0],
  m:['4 - . 2 4 - 6 -|5 - 3 - 0 - . .|2 . 4 . 6 - 5 4|4 - - - . . . .','7 - 6 4 . 2 4 -|5 - . 3 5 - . .|6 - 4 - 1 - 3 -|0 - - - . . . .']},
 go:{i:['koto','flute'],root:62,sc:DOR,bpm:72,style:'pads',c:[0,3,4,0,1,4,3,0],
  m:['0 - 2 3 4 - . .|3 - 2 - 0 - . .|4 - 5 7 5 - 4 -|3 - - - . . . .','7 - 5 4 3 - . .|4 - 3 - 2 - . .|5 - 4 2 3 - 1 -|0 - - - . . . .']},
 ludo:{i:['accordion','marimba'],root:65,sc:MAJ,bpm:100,style:'bounce',c:[0,3,4,0,5,1,4,0],
  m:['0 . 2 . 4 . 5 4|3 . 5 . 7 - . .|4 . 6 . 8 . 6 4|2 - 4 - 0 - . .','7 . 5 . 4 . 2 .|1 . 3 . 5 - . .|4 . 2 . 6 . 4 .|7 - - - 4 - . .']},
 loup:{i:['harp','clarinet'],root:57,sc:MIN,bpm:64,style:'arp',c:[0,0,5,3,0,6,3,4],
  m:['4 - - - 2 - . .|3 - 2 - 0 - . .|5 - - 4 3 - 2 -|4 - - - . . . .','7 - - - 5 - 4 -|6 - - 4 2 - . .|3 - 5 - 4 - 2 -|0 - - - . . . .']},
 imposteur:{i:['clarinet','piano'],root:57,sc:MIN,bpm:86,style:'tiptoe',c:[0,0,3,4,5,3,4,0],
  m:['0 . 2 . 4 . 3 2|4 - - . . . . .|3 . 5 . 7 . 5 3|4 - . 6 4 - . .','5 . 4 . 2 . 4 .|3 . 2 . 0 . 2 .|1 . 4 . 6 . 4 .|0 - - - . . . .']},
 undercover:{i:['vibes','guitar'],root:64,sc:DOR,bpm:82,style:'arp',c:[0,3,0,3,2,6,3,4],
  m:['4 - . 2 4 - 6 -|5 - - - 3 - . .|4 - . 2 4 - 7 -|7 - 5 - 3 - . .','6 - 4 - 2 - 4 -|8 - 6 - 3 - . .|7 - 5 - 3 - 2 -|4 - - - 1 - . .']},
 pizza:{i:['mandolin','guitar'],root:67,sc:MAJ,bpm:126,beat:6,style:'waltz',c:[0,0,4,4,3,0,4,0],
  m:['4 - 2 - 4 -|7 - - - 4 -|6 - 4 - 6 -|8 - - - . .','5 - 7 - 5 -|4 - 2 - 0 -|1 - 4 - 6 -|7 - - - . .']},
 crepe:{i:['accordion','piano'],root:65,sc:MAJ,bpm:104,beat:6,style:'waltz',c:[0,5,1,4,3,0,1,4],
  m:['2 - - 4 7 -|7 - 5 - 2 -|3 - - 5 8 -|6 - - - 4 -','5 - 4 - 3 -|4 - 2 - 0 -|1 - 3 - 5 -|4 - - - . .']},
 burger:{i:['guitar','marimba'],root:64,sc:MAJ,bpm:98,style:'bounce',c:[0,3,0,4,5,3,1,4],
  m:['0 . 0 2 4 - 2 .|3 . 3 5 7 - 5 .|4 . 2 . 0 2 4 .|1 - 4 - . . . .','5 . 7 . 5 4 2 .|3 . 5 . 3 2 0 .|1 . 3 . 5 7 5 .|4 - 6 - 4 - . .']},
 house:{i:['flute','piano'],root:63,sc:MAJ,bpm:80,style:'arp',c:[0,2,3,4,5,2,3,4],
  m:['4 - - - 7 - 6 4|6 - - - 4 - 2 -|3 - - - 5 - 7 -|8 - - - 6 - . .','7 - 5 - 2 - 5 -|6 - 4 - 2 - . .|5 - 3 - 5 - 7 -|4 - - - . . . .']},
 bedroom:{i:['musicbox','celesta'],root:69,sc:MAJ,bpm:68,style:'arp',c:[0,3,0,4,5,3,1,4],
  m:['4 - 2 - 4 - 7 -|5 - 3 - 0 - . .|2 - 4 - 7 - 9 -|8 - - - 6 - . .','7 - 5 - 2 - 5 -|3 - 5 - 7 - . .|5 - 3 - 1 - 3 -|4 - - - . . . .']},
 garden:{i:['flute','harp'],root:67,sc:MAJ,bpm:78,style:'arp',c:[0,5,3,4,0,2,3,0],
  m:['2 - 4 - 5 4 2 -|0 - - - 2 - 4 -|3 - 5 - 7 8 7 -|6 - - - 4 - . .','4 - 7 - 9 - 7 -|6 - 4 - 2 - 4 -|5 - 3 - 5 - 3 -|0 - - - . . . .']},
 cake:{i:['celesta','harp'],root:67,sc:MAJ,bpm:90,beat:6,style:'waltz',c:[0,3,4,0,5,1,4,0],
  m:['4 . 4 5 . 4|7 - . 6 - .|3 . 3 4 . 3|6 - . 4 - .','4 . 4 9 . 7|5 - . 3 - .|8 . 8 7 . 5|7 - - . . .']},
 mcdo:{i:['glock','guitar'],root:65,sc:MAJ,bpm:106,style:'bounce',c:[0,0,3,4,5,3,4,0],
  m:['0 . 2 4 . 4 5 .|4 - . 2 . . 0 .|3 . 5 7 . 7 5 .|4 - - . . . . .','7 . 5 4 . 2 4 .|5 - . 3 . . 5 .|4 . 6 4 . 2 1 .|0 - - . . . . .']},
 kebab:{i:['uke','clarinet'],root:62,sc:DOR,bpm:92,style:'strum',c:[0,3,0,4,0,3,6,0],
  m:['0 - 2 3 4 - 3 2|3 - 5 - 4 - . .|4 - 6 7 6 - 4 3|4 - - - . . . .','7 - 6 4 5 - 4 2|3 - 2 - 3 - . .|1 - 3 2 1 - 0 -|0 - - - . . . .']},
 island:{i:['uke','vibes'],root:70,sc:MAJ,bpm:84,style:'strum',swing:.6,c:[0,3,4,0,5,3,4,0],
  m:['2 - 4 . 7 - 4 .|5 - - . 3 - . .|4 - 6 . 8 - 6 .|7 - - - 4 - . .','9 - 7 . 4 - 7 .|8 - 7 . 5 - . .|6 - 4 . 1 - 4 .|2 - - - 0 - . .']},
 outfit:{i:['vibes','uke'],root:67,sc:MAJ,bpm:112,style:'bounce',c:[0,5,3,4,0,5,3,4],
  m:['4 . 4 2 . 4 7 .|5 . 5 4 . 2 . .|3 . 3 5 . 7 5 .|4 - . 2 4 . . .','7 . 7 9 . 7 5 .|4 . 4 5 . 4 2 .|3 . 5 7 . 5 3 .|4 - 2 . 0 - . .']},
 apps:{i:['vibes','marimba'],root:64,sc:MAJ,bpm:100,style:'arp',c:[0,4,5,3,0,4,3,0],
  m:['0 . 4 . 2 . 7 .|6 . 4 . 1 - . .|2 . 5 . 7 . 9 .|8 - 7 . 5 - . .','4 . 7 . 9 . 7 .|6 - 4 . 1 . 4 .|5 . 3 . 7 . 5 .|4 - - - . . . .']}
};
const hz=m=>440*Math.pow(2,(m-69)/12);
const midi=(S,d,oct=0)=>S.root+12*(Math.floor(d/7)+oct)+S.sc[((d%7)+7)%7];
/* une note : quelques sinus avec une attaque et une résonance propres à l'instrument */
function tone(c,dest,ins,m,at,len,vol){
 const I=INS[ins],total=I.p.reduce((a,p)=>a+p[1],0),f=hz(m);
 for(const [r,v,dr] of I.p){
  if(f*r>9000)continue;
  const o=c.createOscillator(),g=c.createGain(),peak=vol*v/total;o.type='sine';o.frequency.value=f*r;
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(peak,at+I.a);
  let end;
  if(I.s){g.gain.setValueAtTime(peak,at+Math.max(I.a,len-.05));g.gain.linearRampToValueAtTime(0,at+len+.12);end=at+len+.15}
  else{end=at+I.d*dr+I.a;g.gain.exponentialRampToValueAtTime(.0001,end)}
  if(I.vib&&len>.5){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=I.vib;lg.gain.setValueAtTime(0,at);lg.gain.linearRampToValueAtTime(f*r*.006,at+.45);l.connect(lg);lg.connect(o.frequency);l.start(at);l.stop(end)}
  if(I.trem){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=I.trem;lg.gain.value=peak*.12;l.connect(lg);lg.connect(g.gain);l.start(at);l.stop(end)}
  o.connect(g);g.connect(dest);o.start(at);o.stop(end+.02);
 }
}
/* toute la chanson sous forme de liste : [temps en croches, instrument, note, durée en croches, volume] */
function score(S){
 const N=S.beat||8,phr=S.m.map(p=>p.split('|').map(b=>b.split(' '))),ev=[];
 [0,0,1,0].forEach((ph,sec)=>{for(let bar=0;bar<4;bar++){
  const t0=(sec*4+bar)*N,cells=phr[ph][bar],d=S.c[ph*4+bar],[a,b]=S.i;
  cells.forEach((x,k)=>{if(x==='-'||x==='.')return;let len=1;while(cells[k+len]==='-')len++;ev.push([t0+k,a,midi(S,+x),len,.16])});
  const ch=(i,dg,len,v,oct=-1)=>ev.push([t0+i,b,midi(S,dg,oct),len,v]);
  const triad=(i,len,v,oct)=>[0,2,4].forEach((s,j)=>ev.push([t0+i+j*.09,b,midi(S,d+s,oct),len,v]));
  switch(S.style){
   case 'walk':[[0,d],[2,d+2],[4,d+4],[6,d+2]].forEach(([i,n])=>ch(i,n,2,.15,-2));break;
   case 'strum':ch(0,d,2,.1,-2);ch(4,d+4,2,.08,-2);triad(2,1,.045,-1);triad(6,1,.045,-1);break;
   case 'arp':[0,4,7,9,7,4,2,4].forEach((s,i)=>ch(i,d+s,2,i?.05:.09));break;
   case 'pads':triad(0,8,.05,-1);ch(4,d+4,4,.04);break;
   case 'tiptoe':ch(0,d,1,.1,-2);ch(3,d+2,1,.05);ch(4,d+4,1,.08,-2);ch(7,d+2,1,.05);break;
   case 'waltz':ch(0,d,2,.11,-2);triad(2,2,.04,-1);triad(4,2,.04,-1);break;
   case 'bounce':[[0,d,-1],[2,d+4,-1],[3,d+4,-1],[4,d,0],[6,d+4,-1]].forEach(([i,n,o])=>ch(i,n,1,.08,o));break;
  }
 }});
 return {ev:ev.sort((x,y)=>x[0]-y[0]),len:16*N,N};
}
/* joue les notes un peu à l'avance ; renvoie de quoi remplir la suite */
function player(c,dest,key){
 const S=SONGS[key],sc=score(S),step=60/Math.min(88,S.bpm*.82)/2,swing=S.swing||.5;let loop=0,i=0;const t0=c.currentTime+.15;
 const when=b=>{const whole=Math.floor(b),odd=whole%2;return t0+(b+(odd?(swing-.5)*2:0))*step};
 return until=>{for(;;){const e=sc.ev[i],at=when(loop*sc.len+e[0]);if(at>until)return;tone(c,dest,e[1],e[2],Math.max(at,c.currentTime),e[3]*step,e[4]);if(++i===sc.ev.length){i=0;loop++}}};
}
/* un écho léger pour adoucir */
function room(c,sortie=c.destination){
 const bus=c.createGain(),lp=c.createBiquadFilter(),echo=c.createDelay(1),back=c.createGain(),wet=c.createGain();
 lp.type='lowpass';lp.frequency.value=3200;echo.delayTime.value=.27;back.gain.value=.25;wet.gain.value=.2;
 bus.connect(lp);lp.connect(sortie);bus.connect(echo);echo.connect(back);back.connect(echo);echo.connect(wet);wet.connect(lp);
 return bus;
}
let ac=null,bus=null,playing='',timers=[];
function unlock(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)()}if(ac.state==='suspended')ac.resume()}catch(e){}sync()}
function stopMusic(){timers.forEach(clearInterval);timers=[];const old=bus;bus=null;playing='';if(!old)return;
 try{old.gain.cancelScheduledValues(ac.currentTime);old.gain.setTargetAtTime(0,ac.currentTime,.12)}catch(e){}
 setTimeout(()=>{try{old.disconnect()}catch(e){}},900)}
/* le volume : une barre pour la musique, une barre pour les bruits (l'oreille entend mieux un réglage au carré) */
const net=v=>Math.max(0,Math.min(1,Number.isFinite(+v)?+v:1)),force=v=>net(v)**2;
let vmus=null;
function volMus(){if(!vmus){vmus=ac.createGain();vmus.gain.value=force(A.vm);vmus.connect(ac.destination)}return vmus}
function volume(k,v){
 v=net(v);const on=k==='vm'?'music':'sfx',avant=!!A[on];
 if(v>0){A[k]=v;A[on]=k==='vm'?1:true}else A[on]=k==='vm'?0:false;
 keep();
 if(k==='vm'){if(v>0&&vmus)vmus.gain.setTargetAtTime(force(v),ac.currentTime,.03);if(v>0)unlock();sync()}
 else for(const id of FRAMES)try{const w=document.getElementById(id).contentWindow;w.dlVolume&&w.dlVolume(force(A.vs))}catch(e){}
 return avant!==!!A[on];
}
/* un petit « toc » pour entendre le réglage */
function toc(){
 unlock();if(!ac||!A.sfx)return;
 try{const t=ac.currentTime+.02,o=ac.createOscillator(),g=ac.createGain(),v=ac.createGain();v.gain.value=force(A.vs);o.type='triangle';o.frequency.setValueAtTime(880,t);o.frequency.exponentialRampToValueAtTime(440,t+.16);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g).connect(v).connect(ac.destination);o.start(t);o.stop(t+.22)}catch(e){}
}
const barre=(k,nom)=>{const on=k==='vm'?A.music:A.sfx,v=on?Math.max(1,Math.round(net(A[k])*100)):0;return `<div class="dl-vol" data-v="${k}" style="--v:${v}%"><span aria-hidden="true">${v?(k==='vm'?'🎵':'🔊'):'🔇'}<\/span><input type="range" min="0" max="100" step="1" value="${v}" aria-label="${nom}"><b translate="no">${v} %<\/b><\/div>`};
/* branche les barres d'une fenêtre ; fait(clé) quand un son vient d'être coupé ou remis */
function barres(ou,fait){
 ou.addEventListener('input',e=>{const d=e.target.closest('.dl-vol');if(!d)return;const v=+e.target.value,k=d.dataset.v,ch=volume(k,v/100);
  d.style.setProperty('--v',v+'%');d.lastChild.textContent=v+' %';d.firstChild.textContent=v?(k==='vm'?'🎵':'🔊'):'🔇';if(ch)fait&&fait(k)});
 ou.addEventListener('change',e=>{const d=e.target.closest('.dl-vol');if(d&&d.dataset.v==='vs')toc()});
}
function startMusic(k){
 stopMusic();if(!ac||!SONGS[k])return;playing=k;
 bus=room(ac,volMus());const fill=player(ac,bus,k),run=()=>{if(ac.state==='running')fill(ac.currentTime+.4)};
 run();timers.push(setInterval(run,100));
}
/* la musique ne joue que pendant une partie */
const vis=e=>!!e&&e.getClientRects().length>0;
const FRAMES=['quiFrame','prefFrame','magFrame','bowlFrame','footFrame','gribouilleFrame','bombeFrame','bacFrame','golfFrame','hockeyFrame','flechettesFrame','memoFrame','reversiFrame','yamsFrame','dominoFrame','kartFrame','motoFrame','quizFrame','intrusFrame','logoFrame','dunkFrame','shootFrame','headFrame','soliFrame','whoFrame','seaFrame','poolFrame','goFrame','ludoFrame','moulinFrame','dunoFrame','skipolitFrame','imposteurFrame','undercoverFrame','loupFrame'];
function inGame(){
 for(const id of FRAMES){const f=document.getElementById(id);if(vis(f)&&f.hasAttribute('srcdoc'))return id}
 for(const id of ['dbPlay','ticTacToeGame','connectFourGame','game','onlineGame','results']){if(vis(document.getElementById(id)))return id}
 return '';
}
/* quelle mélodie pour l'écran affiché ? */
function songKey(){
 const g=inGame();
 /* dès les réglages, la mélodie du jeu */
 if(!g){const k=document.body.dataset.gk||(vis(document.querySelector('#setup.active'))?'pizza':'');return k?({connect:'c4',bed:'bedroom'}[k]||k):''}
 const fixed={quiFrame:'qui',prefFrame:'pref',magFrame:'mag',bowlFrame:'bowl',footFrame:'foot',gribouilleFrame:'gribouille',bombeFrame:'bombe',bacFrame:'bac',golfFrame:'golf',hockeyFrame:'hockey',flechettesFrame:'flechettes',memoFrame:'memo',reversiFrame:'reversi',yamsFrame:'yams',dominoFrame:'domino',kartFrame:'kart',motoFrame:'moto',quizFrame:'quiz',intrusFrame:'intrus',logoFrame:'logo',dunkFrame:'dunk',shootFrame:'shoot',headFrame:'head',soliFrame:'soli',whoFrame:'who',seaFrame:'sea',poolFrame:'pool',goFrame:'go',ludoFrame:'ludo',moulinFrame:'moulin',dunoFrame:'duno',skipolitFrame:'skipolit',imposteurFrame:'imposteur',undercoverFrame:'undercover',loupFrame:'loup',ticTacToeGame:'ttt',connectFourGame:'c4'}[g];
 if(fixed)return fixed;
 if(g==='dbPlay')return window.dlKindNow?.()||'chess';
 try{return window.dlBuild.kind(selectedTheme)||'pizza'}catch(e){return 'pizza'}
}
const names=k=>SONGS[k]?SONGS[k].i.map(i=>INS[i].n).join(' et '):'';
function sync(){const want=document.hidden||!A.music?'':songKey();if(want!==playing)want?startMusic(want):stopMusic()}
/* couper ou remettre tout le son d'un coup, en gardant le choix précédent */
const muted=()=>!A.music&&!A.sfx;
function toggleMute(){if(muted()){const w=A.was||{};A.music=w.sfx&&!w.music?0:1;A.sfx=w.music&&!w.sfx?false:true}else{A.was={music:A.music,sfx:A.sfx};A.music=0;A.sfx=false}keep();if(A.music)unlock();sync();paintPanel()}
function set(k,v){A[k]=v;keep();if(k==='music')unlock();sync();paintPanel()}

/* ---------- panneau de paramètres ---------- */
const CSS=`.dl-ingame #duelitPartyFab{display:none!important}#dlGear{position:fixed;z-index:2147481000;width:40px;height:40px;border-radius:50%;border:2px solid #fff7;background:linear-gradient(180deg,#8f6bff,#4d1af1);color:#fff;font-size:19px;line-height:1;box-shadow:0 4px 12px #0006;cursor:pointer;padding:0}
#dlSheet{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:18px;background:#080224b8;backdrop-filter:blur(5px);color:#fff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
#dlSheet .in{width:min(360px,100%);border-radius:28px;padding:18px;background:linear-gradient(165deg,#331288,#0c1257 60%,#014151);border:1px solid #fff3;display:flex;flex-direction:column;gap:11px;text-align:center}
#dlSheet h3{margin:0;font-size:23px;font-weight:900;color:#fff}
#dlSheet p{margin:4px 0 0;font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#cfc3ff}
#dlSheet .tr{display:grid;grid-template-columns:1fr 1fr;gap:9px}
#dlSheet button{font:inherit;font-weight:850;font-size:15px;padding:13px 8px;border-radius:18px;border:2px solid #ffffff2e;background:#ffffff18;color:#fff;cursor:pointer}
#dlSheet button[aria-pressed=true]{background:linear-gradient(180deg,#ffe27a,#ffab1f);color:#3a1200;border-color:#fff}
#dlSheet .in{max-height:100%;overflow:auto;overscroll-behavior:contain}
.dl-vol{display:flex;align-items:center;gap:10px;min-height:44px}.dl-vol span{flex:none;width:28px;font-size:21px;text-align:center}.dl-vol b{flex:none;width:52px;font-size:14px;font-weight:800;text-align:right;font-variant-numeric:tabular-nums}
.dl-vol input[type=range]{-webkit-appearance:none;appearance:none;flex:1;min-width:0;width:100%;height:44px;margin:0;padding:0;border:0;background:none;cursor:pointer;touch-action:pan-y;--plein:#fff;--vide:#ffffff3d}
.dl-vol input::-webkit-slider-runnable-track{height:10px;border-radius:10px;background:linear-gradient(90deg,var(--plein) var(--v),var(--vide) var(--v))}
.dl-vol input::-moz-range-track{height:10px;border-radius:10px;background:linear-gradient(90deg,var(--plein) var(--v),var(--vide) var(--v))}
.dl-vol input::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-9px;border-radius:50%;border:3px solid #ffb000;background:#fff;box-shadow:0 2px 6px #0007}
.dl-vol input::-moz-range-thumb{width:22px;height:22px;border-radius:50%;border:3px solid #ffb000;background:#fff;box-shadow:0 2px 6px #0007}
.dl-vol input:focus-visible{outline:3px solid #ffd36b;outline-offset:0;border-radius:14px}
#dlSheet .ok{background:#fff;color:#25056d}
.dl-random{display:block;width:100%;margin:0 0 14px;padding:16px;border:0;border-radius:22px;font:inherit;font-weight:900;font-size:17px;color:#fff;background:linear-gradient(180deg,#12f6a9,#00ae96);box-shadow:0 5px 0 #007668;cursor:pointer}
.dl-random small{display:block;font-size:12px;font-weight:700;opacity:.9;margin-top:3px}
.dl-or{text-align:center;font-size:12px;font-weight:900;letter-spacing:2px;text-transform:uppercase;opacity:.75;margin:0 0 10px}
#dlSearch{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;background:#080224d9;color:#fff;text-align:center;padding:22px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
#dlSearch .spin{width:74px;height:74px;margin:0 auto 18px;border-radius:50%;border:8px solid #ffffff26;border-top-color:#12f6a9;animation:dlspin 1s linear infinite}
#dlSearch h3{margin:0 0 8px;font-size:21px;color:#fff}#dlSearch p{margin:0 0 20px;color:#d8ceff;font-size:14px}
#dlSearch button{font:inherit;font-weight:900;padding:13px 28px;border-radius:30px;border:0;background:#fff;color:#25056d;cursor:pointer}
@keyframes dlspin{to{transform:rotate(1turn)}}`;
document.head.insertAdjacentHTML('beforeend',`<style>${CSS}<\/style>`);
let sheet=null,extra=null,closed=null;
function paintPanel(){
 if(!sheet)return;
 sheet.innerHTML=`<div class="in" role="dialog" aria-label="Paramètres"><h3>⚙️ Paramètres<\/h3><p>Musique de ce jeu<\/p><button data-m aria-pressed="${!!A.music}">${A.music?'🎵 Activée':'🔇 Coupée'}${names(songKey())?`<small style="display:block;font-size:12px;opacity:.8">${names(songKey())}<\/small>`:''}<\/button>${barre('vm','Volume de la musique')}
 <p>Sons du jeu<\/p><button data-s aria-pressed="${A.sfx}">${A.sfx?'🔊 Activés':'🔈 Coupés'}<\/button>${barre('vs','Volume des sons du jeu')}
 ${extra?extra.map(g=>`<p>${g.label}<\/p><div class="tr" style="grid-template-columns:repeat(${g.items.length},1fr)">${g.items.map(i=>`<button data-x="${i.id}" aria-pressed="${!!i.on}" style="font-size:13px">${i.text}<\/button>`).join('')}<\/div>`).join(''):''}
 <button class="ok" data-c>Continuer à jouer<\/button>${inGame()&&window.dlQuit?'<button data-q style="background:linear-gradient(180deg,#ff7a7a,#fd1327);border-color:#fff8">🚪 Quitter le jeu<\/button>':''}<\/div>`;
}
/* more : fonction qui renvoie les réglages propres au jeu ; pick : leur action */
function panel(more,pick,onClose){
 unlock();if(sheet)return;sheet=document.createElement('div');sheet.id='dlSheet';document.body.append(sheet);
 const draw=()=>{extra=more?more():null;paintPanel()};closed=onClose;draw();
 const bouton=k=>{const m=k==='vm',b=sheet&&sheet.querySelector(m?'[data-m]':'[data-s]');if(!b)return;const on=!!(m?A.music:A.sfx);b.setAttribute('aria-pressed',on);b.firstChild.textContent=m?(on?'🎵 Activée':'🔇 Coupée'):(on?'🔊 Activés':'🔈 Coupés')};
 barres(sheet,bouton);
 sheet.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target===sheet)return close();if(!b)return;
  if(b.dataset.m!==undefined)return set('music',A.music?0:1);
  if(b.dataset.s!==undefined)return set('sfx',!A.sfx);
  if(b.dataset.q!==undefined){const g=inGame();close();return window.dlQuit(g)}
  if(b.dataset.x!==undefined){const id=b.dataset.x;if(pick(id)===false)return close();draw();return}
  close()});
}
function close(){if(!sheet)return;sheet.remove();sheet=null;extra=null;const f=closed;closed=null;f&&f()}
window.DAudio={get music(){return A.music},get sfx(){return A.sfx},songs:SONGS,score,player,room,songKey,set,volume,barre,barres,get fort(){return force(A.vs)},toggleMute,get muted(){return muted()},unlock,panel,close,get playing(){return playing},get open(){return !!sheet}};

/* bouton ⚙ des jeux qui n'ont pas le leur */
const gear=document.createElement('button');gear.id='dlGear';gear.type='button';gear.textContent='⚙️';gear.setAttribute('aria-label','Paramètres du jeu');gear.hidden=true;document.body.append(gear);
/* toujours en haut à droite ; H = au niveau de l'en-tête du jeu */
const H=(n=2,r=10)=>`right:max(${r}px,env(safe-area-inset-right));top:calc(max(10px,env(safe-area-inset-top)) + ${n}px)`,HAUT=H(),mince=()=>innerWidth<=760;
const POS={get poolFrame(){return innerHeight>innerWidth*1.02?'right:6px;bottom:8px':H(-1)},get headFrame(){return innerHeight>innerWidth*1.02?'right:8px;bottom:8px':HAUT},get connectFourGame(){return mince()?H(26):HAUT},get dbPlay(){return mince()?H(14,12):HAUT},get kartFrame(){return HAUT},loupFrame:'right:64px;top:12px',goFrame:'right:12px;top:12px',ludoFrame:'right:12px;top:10px',moulinFrame:'right:12px;top:12px',game:'right:12px;top:12px',onlineGame:'right:12px;top:12px',results:'right:12px;top:12px'};
for(const k of ['prefFrame','quiFrame','magFrame','whoFrame','seaFrame','soliFrame','footFrame','bowlFrame','motoFrame','quizFrame','intrusFrame','logoFrame','dunkFrame','shootFrame','gribouilleFrame','bombeFrame','bacFrame','golfFrame','hockeyFrame','flechettesFrame','memoFrame','reversiFrame','yamsFrame','dominoFrame','imposteurFrame','undercoverFrame','ticTacToeGame'])POS[k]=HAUT;
/* chaque jeu laisse la place du bouton dans son en-tête */
const PLACE=(()=>{const o={},m=s=>`@media(max-width:760px){${s}}`,q='html.dl-roue ',t=m(q+'.tete{padding-right:58px!important}'+q+'.tete .sc{flex-wrap:nowrap!important;gap:4px!important;min-width:0}'+q+'.tete .j{min-width:0;padding-right:9px!important;gap:5px!important}'+q+'.tete .j span{min-width:0;overflow:hidden;text-overflow:ellipsis}'+'@media(max-width:400px){'+q+'.tete .j img{width:28px!important;height:28px!important}'+q+'.tete .j{gap:4px!important;padding-left:3px!important}}'),h=m(q+'.hud{padding-right:56px!important}');
 for(const k of ['quizFrame','intrusFrame','logoFrame','dunkFrame','shootFrame','gribouilleFrame','bombeFrame','bacFrame','golfFrame','hockeyFrame','flechettesFrame','memoFrame','reversiFrame','yamsFrame','dominoFrame','motoFrame'])o[k]=t;
 for(const k of ['prefFrame','quiFrame','bowlFrame','footFrame'])o[k]=h;
 for(const k of ['whoFrame','seaFrame','soliFrame'])o[k]=m(q+'.hud{padding-right:44px!important}'+(k==='soliFrame'?'':q+'.hud .logo{display:none!important}'));
 o.footFrame+=m(q+'.hud{gap:5px!important}'+q+'.mid{padding:3px 5px 4px!important;min-width:0}'+q+'.mid small{font-size:9px!important;white-space:normal!important;max-width:72px;text-align:center;line-height:1.15}'+q+'.face,'+q+'.face>img:first-child{width:36px!important;height:36px!important}'+q+'.pp{gap:4px!important}'+q+'.pp b{font-size:11.5px!important}');
 o.motoFrame+=q+'.jauges{top:calc(max(10px,env(safe-area-inset-top)) + 58px)!important}';
 o.magFrame=q+'.hud{padding-right:58px!important}'+m(q+'.hud{gap:4px!important}'+q+'.pp{padding:3px 4px 3px 3px!important;gap:3px!important}'+q+'.pp img{width:24px!important;height:24px!important;border-radius:8px!important}'+q+'.pp em{font-size:12.5px!important;letter-spacing:-.5px!important}'+q+'.pp span b{font-size:10px!important}');
 o.bowlFrame+=m(q+'.pp{padding:4px 8px 4px 4px!important;gap:5px!important}'+q+'.pp img{width:30px!important;height:30px!important}');
 o.seaFrame+=m(q+'.pp img{width:28px!important;height:28px!important}'+q+'.pp{padding-inline:5px!important;gap:5px!important}'+q+'.pp span{letter-spacing:-1px}');
 o.poolFrame=q+'.hud{padding-right:48px!important}';
 o.kartFrame=q+'.mini{margin-right:52px!important}';
 o.imposteurFrame=o.undercoverFrame=q+'.top{flex-direction:row-reverse!important}';
 return o})();
{const c=document.createElement('style');c.textContent='@media(max-width:760px){.c4-game-top{padding-right:34px!important}#duelitBoardPanel:has(#dbPlay:not([hidden]))>div:has(>button.db-controls){padding-right:46px!important}}';document.head.append(c)}
/* ---------- le clavier de la personne ---------- */
const CL='duelit-clavier';let clAuto='';
const clavierVu=(q,y)=>q==='a'?'azerty':y==='z'?'qwertz':q==='q'?'qwerty':'';
const clNote=v=>{if(!v||v===clAuto)return;clAuto=v;try{localStorage.setItem(CL+'-vu',v)}catch(e){}clRefaire()};
const clLire=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}};
const clRefaire=()=>{for(const k of ['bombeFrame','gribouilleFrame'])try{document.getElementById(k).contentWindow.dlClavierRefaire?.()}catch(e){}};
/* d'après la langue du téléphone : le web ne dit pas quel clavier est affiché */
const clLangue=()=>{for(const l of navigator.languages||[navigator.language||'']){const [a,b='']=String(l).split('-'),r=b.toUpperCase();if(/^(de|lb|cs|sk|sl|hr|hu)$/.test(a)||r==='CH'||r==='LU')return'qwertz';if(a==='fr')return r==='CA'?'qwerty':'azerty';if(a==='nl'&&r==='BE')return'azerty';if(a)return'qwerty'}return'qwerty'};
clAuto=clLire(CL+'-vu');
const clLu=()=>{try{navigator.keyboard?.getLayoutMap?.().then(m=>clNote(clavierVu(m.get('KeyQ'),m.get('KeyY'))),()=>{})}catch(e){}};clLu();addEventListener('focus',clLu);
/* une vraie touche appuyée suffit pour reconnaître le clavier */
const clTouche=e=>{if(e.ctrlKey||e.metaKey||e.altKey||!e.key||e.key.length!==1)return;const k=e.key.toLowerCase();
 if(e.code==='KeyQ'&&k==='a'||e.code==='KeyA'&&k==='q'||e.code==='KeyW'&&k==='z'||e.code==='KeyZ'&&k==='w'||e.code==='Semicolon'&&k==='m')clNote('azerty');
 else if(e.code==='KeyY'&&k==='z'||e.code==='KeyZ'&&k==='y')clNote('qwertz');
 else if(e.code==='KeyY'&&k==='y'&&clVal()==='qwertz'||e.code==='KeyZ'&&k==='z'||(e.code==='KeyQ'&&k==='q'||e.code==='KeyA'&&k==='a'||e.code==='KeyW'&&k==='w')&&clVal()==='azerty')clNote(e.code==='KeyY'||e.code==='KeyZ'?'qwerty':clLangue()==='qwertz'?'qwertz':'qwerty')};
addEventListener('keydown',clTouche,true);
const clVal=()=>{const v=clLire(CL);return v&&v!=='auto'?v:clAuto||clLangue()};
window.dlClavier={type:clVal};
const clPlus=()=>[{label:'Clavier',items:[['auto','Auto'],['azerty','AZERTY'],['qwertz','QWERTZ'],['qwerty','QWERTY']].map(([id,text])=>({id,text,on:(clLire(CL)||'auto')===id}))}];
const clChoix=v=>{try{localStorage.setItem(CL,v)}catch(e){}clRefaire()};
gear.onclick=()=>{const g=inGame();g==='bombeFrame'||g==='gribouilleFrame'?panel(clPlus,clChoix):panel()};
function tick(){
 let g=inGame();
 /* sur les écrans de réglages, le bouton gênerait */
 if(g==='imposteurFrame'||g==='undercoverFrame'){const d=document.getElementById(g).contentDocument;if(!d||d.querySelector('.hero')||[...d.querySelectorAll('.dnet')].some(x=>x.getClientRects().length))g=''}
 if(g==='moulinFrame'){const d=document.getElementById(g).contentDocument;if(d?.querySelector('.klogo')||[...(d?.querySelectorAll('.dnet,.veil')||[])].some(x=>x.getClientRects().length))g=''}
 if(g==='poolFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.board')||[...d.querySelectorAll('.dnet,.veil')].some(x=>x.getClientRects().length))g=''}
 if(g==='prefFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.hud')||[...d.querySelectorAll('.dnet,.veil')].some(x=>x.getClientRects().length))g=''}
 if(g==='quiFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.hud')||[...d.querySelectorAll('.dnet,.veil')].some(x=>x.getClientRects().length))g=''}
 if(g==='magFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.hud')||[...d.querySelectorAll('.dnet,.veil')].some(x=>x.getClientRects().length))g=''}
 if(g==='bowlFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.hud')||[...d.querySelectorAll('.dnet,.veil')].some(x=>x.getClientRects().length))g=''}
 if(g==='seaFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.hud')||[...d.querySelectorAll('.dnet,.veil,.pass')].some(x=>x.getClientRects().length))g=''}
 if(g==='whoFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.hud')||[...d.querySelectorAll('.dnet,.veil,.pass')].some(x=>x.getClientRects().length))g=''}
 if(g==='soliFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.hud')||[...d.querySelectorAll('.dnet,.veil,.pass')].some(x=>x.getClientRects().length))g=''}
 if(g==='headFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.hud')||[...d.querySelectorAll('.dnet,.veil,.pass')].some(x=>x.getClientRects().length))g=''}
 if(g==='kartFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.mini')||[...d.querySelectorAll('.dnet,.veil')].some(x=>x.getClientRects().length))g=''}
 if(g==='gribouilleFrame'||g==='bombeFrame'||g==='bacFrame'||g==='golfFrame'||g==='hockeyFrame'||g==='flechettesFrame'||g==='memoFrame'||g==='reversiFrame'||g==='yamsFrame'||g==='dominoFrame'||g==='motoFrame'||g==='quizFrame'||g==='intrusFrame'||g==='logoFrame'||g==='dunkFrame'||g==='shootFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.sc')||[...d.querySelectorAll('.dnet,.veil')].some(x=>x.getClientRects().length))g=''}
 if(g==='footFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.hud')||[...d.querySelectorAll('.dnet,.veil,.pass')].some(x=>x.getClientRects().length))g=''}
 if(g==='goFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.board')||[...d.querySelectorAll('.dnet,.veil')].some(x=>x.getClientRects().length))g=''}
 if(g==='ludoFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.board')||[...d.querySelectorAll('.dnet,.veil')].some(x=>x.getClientRects().length))g=''}
 if(g==='loupFrame'){const d=document.getElementById(g).contentDocument;if(!d?.querySelector('.ring')||[...d.querySelectorAll('.dnet')].some(x=>x.getClientRects().length))g=''}
 const p=POS[g];
 gear.hidden=!p||!!sheet;
 const place=inGame();
 for(const id in PLACE){const r=document.getElementById(id)?.contentDocument?.documentElement;if(!r)continue;/* la place est gardée dès l'ouverture : l'en-tête ne bouge plus pendant la partie */const on=id===g||id===place&&!/^(imposteur|undercover)/.test(id);if(on&&!r.querySelector('#dlPlace')){const c=r.ownerDocument.createElement('style');c.id='dlPlace';c.textContent=PLACE[id];r.ownerDocument.head.append(c)}if(r.classList.contains('dl-roue')!==on){r.classList.toggle('dl-roue',on);try{r.ownerDocument.defaultView.dispatchEvent(new Event('resize'))}catch(e){}}}
 document.body.classList.toggle('dl-ingame',!!inGame());
 if(p&&gear.dataset.at!==g+p){gear.dataset.at=g+p;gear.style.cssText=p.replace(/(top|bottom):(\d+)px/,(m,s,n)=>`${s}:calc(${n}px + env(safe-area-inset-${s}))`)}
 sync();
 /* un toucher dans un jeu isolé doit aussi débloquer le son */
 for(const id of FRAMES){const d=document.getElementById(id)?.contentDocument;if(d&&!d.dlSnd){d.dlSnd=true;d.addEventListener('pointerdown',unlock,true);d.addEventListener('keydown',clTouche,true)}}
}
addEventListener('pointerdown',unlock,true);document.addEventListener('visibilitychange',sync);setInterval(tick,350);

/* ---------- joueurs au hasard ---------- */
const uid=()=>Math.random().toString(36).slice(2,10);
/* o : create()->code · join(code) (échoue si plein) · abandon() · onStatus(texte) */
function search(key,o){
 const id=uid();let ch=null,sb=null,stopped=false,hosting=null,busy=false,found=new Map(),bad=new Set(),timers=[];
 const send=p=>{try{ch&&ch.send({type:'broadcast',event:'m',payload:{...p,id}})}catch(e){}};
 const announce=()=>hosting&&send({t:'open',code:hosting.code,born:hosting.born});
 const api={
  get hosting(){return hosting&&hosting.code},
  stop(){if(stopped)return;stopped=true;timers.forEach(clearTimeout);timers.forEach(clearInterval);const c=ch;ch=null;setTimeout(()=>{try{c&&sb.removeChannel(c)}catch(e){}},400)}
 };
 async function tryJoin(code){
  busy=true;o.onStatus&&o.onStatus('Adversaire trouvé, connexion…');
  try{await o.join(code);send({t:'joined',code});api.stop();return true}
  catch(e){bad.add(code);busy=false;return false}
 }
 async function step(){
  if(stopped||busy||hosting)return;
  const list=[...found.values()].filter(x=>!bad.has(x.code)).sort((a,b)=>a.born-b.born);
  if(list.length){if(!await tryJoin(list[0].code)&&!stopped)step();return}
  busy=true;o.onStatus&&o.onStatus('Recherche de joueurs…');
  try{const code=await o.create();if(stopped){o.abandon&&o.abandon();return}hosting={code,born:Date.now()};busy=false;o.onHost&&o.onHost(code);announce();timers.push(setInterval(announce,1800))}
  catch(e){api.stop();o.onError&&o.onError(e)}
 }
 async function onMsg(m){
  if(stopped||!m||m.id===id)return;
  if(m.t==='who')return announce();
  if(m.t==='joined'&&hosting&&m.code===hosting.code){o.onJoined&&o.onJoined();return}
  if(m.t!=='open')return;
  found.set(m.code,m);
  /* deux salons créés en même temps : le plus récent rejoint le plus ancien */
  if(hosting&&!busy&&!bad.has(m.code)&&o.alone()&&(m.born<hosting.born||(m.born===hosting.born&&m.id<id))){
   const mine=hosting;hosting=null;busy=true;o.abandon&&await o.abandon();busy=false;
   if(!await tryJoin(m.code)&&!stopped){hosting=null;step()}
  }
 }
 (async()=>{
  try{
   o.onStatus&&o.onStatus('Connexion…');
   let t;sb=await Promise.race([window.initializeDuelSupabase(),new Promise((_,no)=>t=setTimeout(()=>no(new Error('Pas de connexion au serveur.')),12000))]);clearTimeout(t);
   if(stopped)return;
   ch=sb.channel('duelit-match:'+key,{config:{broadcast:{self:false}}});
   ch.on('broadcast',{event:'m'},e=>onMsg(e.payload));
   await new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('Le serveur ne répond pas.')),12000);ch.subscribe(s=>{if(s==='SUBSCRIBED'){clearTimeout(t);ok()}else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'){clearTimeout(t);no(new Error('Connexion impossible.'))}})});
   if(stopped)return;
   o.onStatus&&o.onStatus('Recherche de joueurs…');send({t:'who'});
   timers.push(setTimeout(step,1800+Math.random()*1400));
  }catch(e){api.stop();o.onError&&o.onError(e&&e.message?e:new Error('Pas de connexion au serveur.'))}
 })();
 return api;
}
window.DMatch={search};

/* ---------- les jeux à salon (morpion, puissance 4, plateaux, enchères) ---------- */
const $=id=>document.getElementById(id);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,ms=10000){const end=Date.now()+ms;for(;;){const v=fn();if(v)return v;if(Date.now()>end)return null;await wait(200)}}
const msgOf=id=>($(id)?.textContent||'').trim();
const boardKind=()=>window.dlKindNow();
const ADAPT={
 ttt:{name:'Morpion',
  async create(){await createTttOnlineRoom();const c=typeof tttOnlineRoom!=='undefined'&&tttOnlineRoom?.code;if(!c)throw new Error(msgOf('tttOnlineStatus'));return c},
  async join(c){$('tttRoomCode').value=c;await joinTttOnlineRoom();if(tttOnlineRoom?.code!==c)throw new Error(msgOf('tttOnlineStatus'))},
  async abandon(){leaveTttOnlineGame()},alone:()=>true},
 c4:{name:'Duel 4',key:()=>'c4:'+($('c4Target')?.value||4),
  async create(){await createC4OnlineRoom();const c=c4OnlineRoom?.code;if(!c)throw new Error(msgOf('c4OnlineFeedback'));return c},
  async join(c){await joinC4OnlineRoom(c);if(c4OnlineRoom?.code!==c)throw new Error(msgOf('c4OnlineFeedback'))},
  async abandon(){leaveC4OnlineGame()},alone:()=>true},
 board:{get name(){return msgOf('dbTitle')},key:()=>'board:'+boardKind()+':classique',
  async create(){$('dbOnlineRoomCode').textContent='—';await dbCreateOnlineRoom(true);const c=await until(()=>msgOf('dbOnlineRoomCode').match(/^\d{6}$/),4000);if(!c)throw new Error(msgOf('dbOnlineFeedback'));return c[0]},
  async join(c){$('dbOnlineCode').value=c;$('dbOnlineRoomCode').textContent='—';await dbJoinOnlineRoom();if(!await until(()=>msgOf('dbOnlineRoomCode')===c||!$('dbPlay').hidden,3000))throw new Error(msgOf('dbOnlineFeedback'))},
  async abandon(){await dbLeaveOnlineRoom()},alone:()=>true,
  async start(){for(let i=0;i<8;i++){await dbStartOnlineRoom();if(await until(()=>!$('dbPlay').hidden,1500))return}}},
 auction:{get name(){return 'Enchères'},key:()=>'auction:'+selectedTheme+':classique',
  async create(){await onlineCreateRoom(true);if(!onlineRoom?.code)throw new Error(msgOf('onlineRoomMessage'));return onlineRoom.code},
  async join(c){$('onlineRoomCode').value=c;await onlineJoinRoom();if(onlineRoom?.code!==c)throw new Error(msgOf('onlineAuthMessage'))},
  async abandon(){await onlineLeaveLobby()},alone:()=>true,
  async start(){for(let i=0;i<8;i++){await onlineStartGame();await wait(900);if($('onlineGame').classList.contains('active'))return}}}
};
let run=null;
function random(kind){
 const a=ADAPT[kind];if(run)return;
 const ui=document.createElement('div');ui.id='dlSearch';
 ui.innerHTML=`<div><div class="spin"><\/div><h3>${a.name} en ligne<\/h3><p role="status">Connexion…<\/p><button type="button">Annuler<\/button><\/div>`;
 document.body.append(ui);
 const p=ui.querySelector('p'),b=ui.querySelector('button');
 const end=()=>{run&&run.stop();run=null;ui.remove()};
 let hosted=false,done=false;
 b.onclick=async()=>{const h=hosted;end();if(h)await a.abandon()};
 run=search(a.key?a.key():kind,{
  create:async()=>{const c=await a.create();hosted=true;(window.dlQuickRooms=window.dlQuickRooms||new Set()).add(String(c));return c},
  join:async c=>{await a.join(c);(window.dlQuickRooms=window.dlQuickRooms||new Set()).add(String(c));run=null;ui.remove()},
  abandon:async()=>{hosted=false;await a.abandon()},
  alone:a.alone,
  onStatus:t=>p.textContent=t,
  onHost:()=>p.textContent='En attente d’un adversaire…',
  onJoined:async()=>{if(done)return;done=true;p.textContent='Adversaire trouvé !';b.hidden=true;await wait(900);if(a.start)await a.start();end()},
  onError:e=>{p.textContent=e.message||'Impossible de chercher pour le moment.';ui.querySelector('.spin').hidden=true;b.textContent='Fermer';run=null;b.onclick=()=>ui.remove()}
 });
}
window.dlRandom=random;
const btn=(kind,who)=>`<button type="button" class="dl-random" data-random="${kind}">🌍 En ligne : ${who}<small>${/board|auction/.test(kind)?'Règles classiques, les mêmes pour tout le monde.':'Un joueur au hasard, trouvé automatiquement'}<\/small><\/button><div class="dl-or">ou avec un ami, par code<\/div>`;
function addButtons(){
 for(const [sel,kind] of [['#onlineRoomActions','auction']]){
  const host=document.querySelector(sel);if(!host||host.querySelector('.dl-random'))continue;
  (host.querySelector('[data-hasard]')||host).insertAdjacentHTML('afterbegin',btn(kind,'jouer maintenant'));
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-random]');if(b)random(b.dataset.random)});
addButtons();
})();
/* cinq nouveaux modes d'enchères : téléphone, gâteau, Duburger, kebab, île */
(()=>{
'use strict';
/* kind : [nom du thème, icône, question, [langues en,de,es,lb], objets "icône|nom|article|note(2 top,0 faible,1 normal)|catégorie"] */
const D={
apps:['Téléphone idéal','📱','Qui a le meilleur téléphone ?',['Dream Phone','Traumhandy','Móvil ideal','Traum-Handy'],['de quoi parler à ses amis','des vidéos ou des séries','de la musique','des jeux','des applis utiles'],`
💬|Duchat||2|0
⚡|Duflash||2|0
📸|Duphoto||2|0
✈️|Dumail||1|0
🎙️|Duvoix||1|0
👥|Duamis||0|0
🎬|Duvidéo||2|1
🎵|Duclip||2|1
🍿|Duciné||2|1
🏰|Dumagic||1|1
📺|Dusérie||1|1
🟪|Dulive||1|1
🎧|Dumusic||2|2
🎶|Durythme||1|2
☁️|Dunuage||0|2
🚗|Duville||2|3
👑|Duroyaume||2|3
🪂|Dubattle||2|3
🎲|Duludo||1|3
🟦|Dublocs||1|3
⛏️|Ducubes||2|3
⚽|Dufoot||1|3
🍬|Dubonbon||0|3
🗺️|Duplan||2|4
🛒|Dushop||1|4
🔍|Ducherche||1|4
📷|Appareil photo||1|4
🌦️|Météo||0|4
🧮|Calculatrice||0|4
🤖|Assistant IA||1|4`],
cake:['Gâteau parfait','🎂','Qui a le plus beau gâteau ?',['Perfect Cake','Perfekte Torte','Tarta perfecta','Perfekte Kuch'],['une crème ou un glaçage','un fourrage','des fruits','une décoration','un petit plus'],`
🤍|Crème au beurre vanille|Buttercream|2|0
🍫|Glaçage au chocolat|Ganache|2|0
☁️|Chantilly maison|Whipped cream|2|0
🌸|Glaçage à la fraise|Icing (food)|1|0
🧀|Crème cheese frosting|Cream cheese|1|0
🍋|Glaçage citron|Lemon curd|0|0
🍓|Fourrage à la fraise|Fruit preserves|1|1
🍮|Fourrage au caramel|Caramel|2|1
🥜|Fourrage praliné|Praline|2|1
🍨|Fourrage vanille|Custard|1|1
🍓|Fraises fraîches|Strawberry|2|2
🫐|Myrtilles|Blueberry|1|2
🔴|Framboises|Raspberry|2|2
🥝|Kiwi en tranches|Kiwifruit|0|2
🍒|Cerises|Cherry|1|2
🌈|Vermicelles colorés|Sprinkles|1|3
🍪|Biscuits au cacao|Cookie|2|3
🍫|Copeaux de chocolat|Chocolate|1|3
🌰|Noisettes|Hazelnut|1|3
🕯️|Bougies d’anniversaire|Birthday cake|1|3
🟡|Feuille d’or|Gold leaf|2|3
🌹|Roses en crème|Cake decorating|2|3
🧁|Macarons|Macaron|2|4
🍬|Guimauves|Marshmallow|0|4
🥒|Cornichons sucrés|Pickled cucumber|0|4`],
mcdo:['Menu Duburger','🍟','Qui a le meilleur menu ?',['Duburger Menu','Duburger-Menü','Menú Duburger','Duburger-Menü'],['un burger ou du poulet','un accompagnement','une boisson','un dessert','une sauce ou un extra'],`
🍔|Big Duel|Hamburger|2|0
🧀|Cheeseburger|Cheeseburger|1|0
🍔|Double Cheeseburger|Cheeseburger|2|0
🥩|Duroyal|Cheeseburger|2|0
🐔|Duchicken|Chicken sandwich|2|0
🐟|Dufish|Fish sandwich|0|0
🌯|Duwrap poulet|Wrap (food)|1|0
🍗|Dunuggets x6|Chicken nugget|1|0
🍗|Dunuggets x20|Chicken nugget|2|0
🔥|Chicken Wings|Buffalo wing|2|0
🍟|Petite frite|French fries|0|1
🍟|Grande frite|French fries|2|1
🥔|Potatoes|Potato wedges|2|1
🥗|Salade|Salad|0|1
🥤|Cola|Cola|1|2
🧃|Jus d’orange|Orange juice|1|2
🥤|Milkshake vanille|Milkshake|2|2
💧|Eau|Bottled water|0|2
☕|Café|Coffee|0|2
🍦|Duglace|Ice cream|2|3
🍨|Sundae chocolat|Sundae|2|3
🥧|Chausson aux pommes|Apple pie|1|3
🧁|Muffin chocolat|Muffin|1|3
🥫|Sauce barbecue|Barbecue sauce|1|4
🥫|Sauce curry|Curry ketchup|1|4
🎁|Jouet surprise|Toy|1|4`],
kebab:['Kebab parfait','🥙','Qui a le meilleur kebab ?',['Perfect Kebab','Perfekter Kebab','Kebab perfecto','Perfekte Kebab'],['un pain ou une galette','une viande','des crudités','une sauce','un petit plus'],`
🫓|Pain pita|Pita|1|0
🥖|Pain turc|Pide|2|0
🌯|Galette dürüm|Dürüm|2|0
🥩|Viande de veau|Doner kebab|2|1
🍗|Viande de poulet|Shawarma|2|1
🧆|Falafels|Falafel|1|1
🥓|Double viande|Gyro (food)|2|1
🥬|Salade verte|Lettuce|1|2
🍅|Tomates|Tomato|1|2
🧅|Oignons|Onion|1|2
🥒|Concombre|Cucumber|1|2
🥕|Chou rouge|Red cabbage|0|2
🌶️|Piments|Chili pepper|0|2
🤍|Sauce blanche|Tzatziki|2|3
🔥|Sauce samouraï|Mayonnaise|2|3
🌶️|Harissa|Harissa|0|3
🍅|Ketchup|Ketchup|1|3
🟨|Sauce algérienne|Sauce|1|3
🍟|Frites|French fries|2|4
🧀|Fromage fondu|Cheese sauce|2|4
🫒|Olives noires|Olive|0|4
🌽|Maïs|Maize|0|4
🥤|Boisson fraîche|Soft drink|1|4`],
island:['Île de rêve','🏝️','Qui a la plus belle île ?',['Dream Island','Trauminsel','Isla soñada','Traum-Insel'],['un logement','de la verdure','un coin baignade','un bateau','un plaisir en plus'],`
🛖|Cabane sur la plage|Beach hut|1|0
🏡|Villa de luxe|Villa|2|0
🌳|Cabane dans les arbres|Tree house|2|0
⛺|Tente de camping|Tent|0|0
🌴|Grand palmier|Coconut|2|1
🌴|Petit palmier|Arecaceae|0|1
🌺|Fleurs tropicales|Hibiscus|1|1
🌿|Jungle|Jungle|1|1
🏊|Piscine à débordement|Infinity pool|2|2
💦|Cascade|Waterfall|2|2
🪵|Ponton en bois|Jetty|1|2
🏖️|Parasol et transats|Deck chair|1|2
🛥️|Yacht de luxe|Yacht|2|3
⛵|Petit voilier|Sailboat|1|3
🚤|Jet-ski|Personal watercraft|1|3
🛶|Barque|Rowing (sport)|0|3
🔥|Feu de camp|Campfire|1|4
🍹|Bar de plage|Tiki bar|2|4
🌋|Volcan|Volcano|0|4
🗼|Phare|Lighthouse|1|4
🚁|Héliport|Helipad|2|4
🐢|Tortues|Sea turtle|1|4
🐬|Dauphins|Dolphin|2|4
🪢|Hamac|Hammock|1|4
🏰|Méga villa|Mega villa|2|0
🕌|Palais blanc à coupoles|White domed palace|2|0
🛖|Bungalow sur l’eau|Overwater bungalow|2|0
🔮|Igloo de verre|Glass dome|1|0
🚐|Caravane rétro|Retro caravan|1|0
🏚️|Vieille cabane abîmée|Run-down old shack|0|0
🌴|Allée de cocotiers|Row of coconut palms|2|1
🍌|Bananiers|Banana trees|1|1
🌳|Grand arbre tropical|Giant tropical tree|2|1
🥕|Potager|Vegetable patch|0|1
🛝|Méga piscine à toboggans|Mega pool with slides|2|2
🦆|Piscine gonflable|Inflatable pool|0|2
🤢|Petite piscine toute sale|Dirty little pool|0|2
🛁|Jacuzzi|Hot tub|1|2
🤿|Plongeoir sur rocher|Diving rock|1|2
🦩|Bouée flamant rose|Flamingo float|1|2
⛵|Catamaran|Catamaran|2|3
🏴‍☠️|Bateau pirate|Pirate ship|2|3
🚢|Petit sous-marin|Small submarine|2|3
🦢|Pédalo cygne|Swan pedal boat|0|3
🪵|Radeau bricolé|Home-made raft|0|3
🛩️|Hydravion|Seaplane|2|3
🏄|Planches de surf|Surfboards|1|3
🎡|Grande roue|Ferris wheel|2|4
🏐|Terrain de volley|Beach volleyball court|1|4
🎤|Scène de concert|Concert stage|2|4
💰|Coffre au trésor|Treasure chest|2|4
🗿|Statues de pierre|Stone statues|1|4
🎈|Montgolfière|Hot-air balloon|2|4
🐋|Baleine|Whale|2|4
🏖️|Château de sable|Sandcastle|0|4
🪨|Arche rocheuse|Rock arch|1|4
🦩|Flamants roses|Flamingos|1|4
🛕|Temple ancien|Ancient temple|2|4
🗑️|Tas de déchets|Pile of rubbish|0|4`],
outfit:['Tenue parfaite','👗','Qui a la plus belle tenue ?',['Perfect Outfit','Perfektes Outfit','Conjunto perfecto','Perfekten Outfit'],['une veste ou un manteau','un haut ou une robe','des chaussures','un bas','un accessoire'],`
🧥|Blouson en cuir|Leather jacket|2|0
🧥|Long manteau|Overcoat|2|0
🤵|Veste de costume|Suit|2|0
🧥|Doudoune verte|Down jacket|1|0
🧥|Veste en jean|Jean jacket|1|0
👕|T-shirt blanc|T-shirt|1|1
👕|Marinière|Breton shirt|1|1
👔|Chemise bleue|Dress shirt|2|1
🧶|Pull en laine|Sweater|1|1
👕|Sweat à capuche|Hoodie|1|1
🎽|Maillot de sport|Sports jersey|0|1
🎽|Débardeur noir|Sleeveless shirt|0|1
👗|Robe rouge|Dress|2|1
👗|Robe de soirée dorée|Evening gown|2|1
👟|Baskets blanches|Sneakers|1|2
👞|Chaussures en cuir|Dress shoe|2|2
🥾|Bottes noires|Boot|1|2
👠|Talons rouges|High-heeled shoe|2|2
👡|Sandales en cuir|Sandal|0|2
👖|Jean bleu|Jeans|1|3
👖|Pantalon noir|Trousers|2|3
🩳|Short beige|Shorts|0|3
👖|Jogging gris|Sweatpants|0|3
🩷|Jupe plissée|Skirt|1|3
🧢|Casquette bleue|Baseball cap|1|4
🎩|Chapeau élégant|Fedora|2|4
🧶|Bonnet à pompon|Knit cap|0|4
🕶️|Lunettes de soleil|Sunglasses|2|4
🧣|Écharpe rouge|Scarf|1|4
👜|Sac à main|Handbag|2|4
🎒|Sac à dos|Backpack|0|4
⌚|Montre en or|Watch|2|4
📿|Collier de perles|Necklace|2|4
👔|Cravate|Necktie|1|4
🟤|Ceinture en cuir|Belt (clothing)|1|4`]
};
const more={},byName={};
for(const [k,[theme,icon,question,tr,cats,list]] of Object.entries(D)){
 const items=list.trim().split('\n').map(l=>{const [e,n,w,q,c]=l.split('|');return{e,n,w,q:+q,c:+c}});
 items.forEach(it=>byName[k+'|'+it.n]=it);
 more[k]={theme,icon,question,items,
  cat:Object.fromEntries(cats.map((c,i)=>[c,items.filter(x=>x.c===i).map(x=>x.n)])),
  top:items.filter(x=>x.q===2).map(x=>x.n),low:items.filter(x=>x.q===0).map(x=>x.n),
  one:k==='cake'?[items.filter(x=>x.c===0).map(x=>x.n)]:k==='kebab'?[items.filter(x=>x.c===0).map(x=>x.n)]:[]};
 itemCatalog[theme]=items.map(x=>[x.e,x.n]);themeIcons[theme]=icon;
 ['fr','en','de','es','lb'].forEach((l,i)=>{if(UNIVERSE_TRANSLATIONS[l])UNIVERSE_TRANSLATIONS[l][theme]=i?tr[i-1]:theme});
}
window.DL_MORE=more;

/* ---------- le téléphone : un écran d'accueil qui se remplit ---------- */
const HUE=['#09b46b','#f22f4e','#7233f0','#1387f2','#e38c00'];
const cache=new Map();
function tile(x,it,X,Y,S){
 const g=x.createLinearGradient(X,Y,X+S,Y+S),c=HUE[it.c];g.addColorStop(0,c);g.addColorStop(1,'#170b3f');
 x.save();x.shadowColor='#0008';x.shadowBlur=S*.12;x.shadowOffsetY=S*.06;x.fillStyle=g;x.beginPath();x.roundRect(X,Y,S,S,S*.24);x.fill();x.restore();
 x.strokeStyle='#ffffff55';x.lineWidth=S*.02;x.stroke();
 x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font=`${S*.56}px system-ui,sans-serif`;x.fillText(it.e,X+S/2,Y+S*.53);
}
function phone(names,px){
 const key=px+'|'+names.join();if(cache.has(key))return cache.get(key);
 const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d'),u=px/100;
 const bg=x.createLinearGradient(0,0,px,px);bg.addColorStop(0,'#341e76');bg.addColorStop(1,'#0b0424');x.fillStyle=bg;x.fillRect(0,0,px,px);
 const n=names.length,cols=n>12?4:3,W=cols===4?66:56,L=(100-W)/2;
 x.fillStyle='#090910';x.beginPath();x.roundRect((L-2)*u,1*u,(W+4)*u,98*u,11*u);x.fill();
 const s=x.createLinearGradient(0,0,0,px);s.addColorStop(0,'#6fb6ff');s.addColorStop(.5,'#b58cff');s.addColorStop(1,'#ff9bb0');x.fillStyle=s;x.beginPath();x.roundRect(L*u,3*u,W*u,94*u,9*u);x.fill();
 x.fillStyle='#090910';x.beginPath();x.roundRect(40*u,4.5*u,20*u,5*u,3*u);x.fill();
 x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`800 ${3.4*u}px system-ui,sans-serif`;x.fillText('9:41',(L+9)*u,7*u);
 const cell=(W-4)/cols,S=cell*.72,rows=Math.max(1,Math.ceil(n/cols)),H=Math.min(cell*1.12,80/rows);
 names.forEach((name,i)=>{const it=byName['apps|'+name];if(!it)return;const size=Math.min(S,H*.72),X=(L+2+(i%cols)*cell+(cell-size)/2)*u,Y=(14+Math.floor(i/cols)*H)*u;
  tile(x,it,X,Y,size*u);x.fillStyle='#fff';x.shadowColor='#000a';x.shadowBlur=u;let f=2.7*u;x.font=`700 ${f}px system-ui,sans-serif`;while(x.measureText(name).width>cell*.98*u&&f>1.5*u){f*=.93;x.font=`700 ${f}px system-ui,sans-serif`}
  x.fillText(name,X+size*u/2,Y+(size+2.3)*u);x.shadowBlur=0});
 if(!n){x.font=`800 ${4.4*u}px system-ui,sans-serif`;x.fillText('📱 Aucune appli',50*u,48*u)}
 const url=c.toDataURL('image/png');cache.set(key,url);if(cache.size>60)cache.delete(cache.keys().next().value);return url;
}
function icon(name,px){
 const it=byName['apps|'+name];if(!it)return null;const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');
 x.fillStyle='#140a37';x.fillRect(0,0,px,px);tile(x,it,px*.2,px*.14,px*.6);x.fillStyle='#fff';x.textBaseline='middle';let f=px*.09;x.font=`800 ${f}px system-ui,sans-serif`;x.fillText(name,px/2,px*.86,px*.9);return c.toDataURL('image/png');
}
const L_=()=>window.dlLay&&dlLay.ready('apps');try{const K='duelit-resume-auction:Téléphone idéal',v=localStorage.getItem(K);if(v){let n=v;for(const [a,b] of Object.entries({"WhatsApp": "Duchat", "Snapchat": "Duflash", "Instagram": "Duphoto", "Telegram": "Dumail", "Discord": "Duvoix", "Facebook": "Duamis", "YouTube": "Duvidéo", "TikTok": "Duclip", "Netflix": "Duciné", "Disney+": "Dumagic", "Prime Video": "Dusérie", "Twitch": "Dulive", "Spotify": "Dumusic", "Apple Music": "Durythme", "SoundCloud": "Dunuage", "GTA Online": "Duville", "Clash Royale": "Duroyaume", "Fortnite": "Dubattle", "Ludo King": "Duludo", "Roblox": "Dublocs", "Minecraft": "Ducubes", "EA Sports FC": "Dufoot", "Candy Crush": "Dubonbon", "Google Maps": "Duplan", "Amazon": "Dushop", "Google": "Ducherche"}))n=n.split(JSON.stringify(a)).join(JSON.stringify(b));if(n!==v)localStorage.setItem(K,n)}}catch(e){}window.dlPhone={phone:(n,p)=>L_()?dlLay.phone(n,p):phone(n,p),icon:(n,p)=>L_()?dlLay.icon(n,p):icon(n,p)};
window.dlWikiTitle=(k,n)=>byName[k+'|'+n]?.w;
})();
/* ===== DUELIT 3D : les créations des enchères, en relief, avec lumière et ombres ===== */
(()=>{
'use strict';
const TAU=Math.PI*2,has=(n,...w)=>w.some(x=>n.includes(x));
const rnd=seed=>{let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507)+0x6d2b79f5|0;return((h>>>0)%100000)/100000}};
/* bruit doux pour déformer les formes */
const hash=(x,y,z)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(z,1274126177)|0;h=Math.imul(h^(h>>>13),1103515245);return((h^(h>>>16))>>>0)/4294967295};
const noise=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-X),v=f(y-Y),w=f(z-Z),l=(a,b,t)=>a+(b-a)*t,H=(i,j,k)=>hash(X+i,Y+j,Z+k);
 return l(l(l(H(0,0,0),H(1,0,0),u),l(H(0,1,0),H(1,1,0),u),v),l(l(H(0,0,1),H(1,0,1),u),l(H(0,1,1),H(1,1,1),u),v),w)*2-1};

/* ---------- formes ---------- */
function mesh(P,I){
 const N=new Float32Array(P.length);
 for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
  for(const i of [a,b,c]){N[i]+=x;N[i+1]+=y;N[i+2]+=z}}
 return {p:new Float32Array(P),n:N,i:new Uint32Array(I)};
}
const grid=(I,base,cols,rows,wrap,flip)=>{for(let r=0;r<rows-1;r++)for(let c=0;c<(wrap?cols:cols-1);c++){const a=base+r*cols+c,b=base+r*cols+(c+1)%cols,d=a+cols,e=b+cols;flip?I.push(a,b,d,b,e,d):I.push(a,d,b,b,d,e)}};
/* solide de révolution : profil [rayon,hauteur] du bas vers le haut */
function lathe(prof,seg=56,wob){
 const P=[],I=[];
 prof.forEach(([r,y],k)=>{for(let s=0;s<seg;s++){const a=s/seg*TAU,c=Math.cos(a),n=Math.sin(a);let R=r,Y=y;if(wob){const d=wob(c,n,r,y,k);R+=d[0];Y+=d[1]}P.push(c*R,Y,n*R)}});
 grid(I,0,seg,prof.length,true,false);return mesh(P,I);
}
/* galette arrondie : rayon, épaisseur, arrondi du bord, irrégularité */
function puck(R,h,e=.4,rough=0,seed=0,seg=64){
 const pr=[];for(let i=0;i<=6;i++)pr.push([R*(1-e*h/R)*i/6,0]);
 for(let i=1;i<8;i++){const a=-Math.PI/2+Math.PI*i/8;pr.push([R-e*h+Math.cos(a)*e*h,h/2+Math.sin(a)*h/2])}
 for(let i=6;i>=0;i--)pr.push([R*(1-e*h/R)*i/6,h]);
 return lathe(pr,seg,rough?(c,n,r,y)=>{const k=noise(c*r*9+seed,y*14,n*r*9);return[r>R*.3?k*rough*R*.5:0,noise(c*r*11,y*9+seed,n*r*11)*rough*h*(r>0?1:0)]}:null);
}
const ball=(seg=24,wob)=>{const pr=[];for(let i=0;i<=14;i++){const a=-Math.PI/2+Math.PI*i/14;pr.push([Math.cos(a),Math.sin(a)])}return lathe(pr,seg,wob)};
/* feuille d'épaisseur fine : contour rad(angle) et relief haut(x,z) */
function sheet(rad,height,th,seg=72,rings=14){
 const P=[],I=[];
 for(const [off,flip] of [[th,false],[0,true]]){const base=P.length/3;
  for(let r=0;r<=rings;r++)for(let s=0;s<seg;s++){const a=s/seg*TAU,R=rad(a)*r/rings,x=Math.cos(a)*R,z=Math.sin(a)*R;P.push(x,height(x,z,r/rings,a)+off*(1-.75*Math.pow(r/rings,8)),z)}
  grid(I,base,seg,rings+1,true,!flip)}
 const t=rings*seg,b=(rings+1)*seg+rings*seg;for(let s=0;s<seg;s++){const n=(s+1)%seg;I.push(t+s,b+s,t+n,t+n,b+s,b+n)}
 return mesh(P,I);
}
/* tube le long d'un chemin */
function tube(path,radius,len=60,sides=10,closed=false,flat=1){
 const P=[],I=[],at=t=>path(closed?t%1:Math.max(0,Math.min(1,t)));
 for(let k=0;k<len+(closed?0:1);k++){const t=k/len,p=at(t),q=at(t+.004),o=at(t-.004);let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2];const l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
  let ux=-tz,uy=0,uz=tx;const m=Math.hypot(ux,uz);if(m<.001){ux=1;uz=0}else{ux/=m;uz/=m}
  const vx=ty*uz-tz*uy,vy=tz*ux-tx*uz,vz=tx*uy-ty*ux,r=typeof radius==='function'?radius(t):radius;
  for(let s=0;s<sides;s++){const a=s/sides*TAU,c=Math.cos(a)*r,d=Math.sin(a)*r*flat;P.push(p[0]+ux*c+vx*d,p[1]+uy*c+vy*d,p[2]+uz*c+vz*d)}}
 const rows=len+(closed?0:1);grid(I,0,sides,rows,true,true);
 if(closed){const a=(rows-1)*sides;for(let s=0;s<sides;s++){const n=(s+1)%sides;I.push(a+s,a+n,s,a+n,n,s)}}
 else for(const [base,flip] of [[0,false],[(rows-1)*sides,true]]){for(let s=1;s<sides-1;s++)flip?I.push(base,base+s,base+s+1):I.push(base,base+s+1,base+s)}
 return mesh(P,I);
}
/* ruban (bacon) : large, plat et ondulé */
function ribbon(len,wid,th,wave,seed){
 const P=[],I=[],n=60,m=8;
 for(const [off,flip] of [[th,false],[0,true]]){const base=P.length/3;
  for(let k=0;k<=n;k++){const t=k/n-.5;for(let j=0;j<=m;j++){const u=j/m-.5,x=t*len,z=u*wid*(1+noise(x*6,seed,1)*.18)+noise(x*3,seed,2)*.05;P.push(x,Math.sin(x*9+seed+u*1.6)*wave+noise(x*8,u*5,seed)*wave*.5+off,z)}}
  grid(I,base,m+1,n+1,false,flip)}
 const up=P.length/6,row=m+1;
 for(let k=0;k<n;k++)for(const j of [0,m]){const a=k*row+j,b=a+row,c=a+up,d=b+up;j?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}
 return mesh(P,I);
}
/* boîte aux bords arrondis */
function rbox(w,h,d,r=.04,k=5){
 r=Math.min(r,w/2,h/2,d/2);const P=[],I=[],ex=[w/2-r,h/2-r,d/2-r],half=[w/2,h/2,d/2];
 const axis=(a,i)=>{const e=ex[a];return i<=k?-half[a]+r*(i/k):e+r*((i-k-1)/k)};
 const n=2*k+2;
 for(const [u,v,q,s] of [[0,1,2,1],[1,0,2,-1],[1,2,0,1],[2,1,0,-1],[2,0,1,1],[0,2,1,-1]]){
  const base=P.length/3;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const p=[0,0,0];p[u]=axis(u,i);p[v]=axis(v,j);p[q]=s*half[q];
   const c=p.map((x,a)=>Math.max(-ex[a],Math.min(ex[a],x))),dx=p[0]-c[0],dy=p[1]-c[1],dz=p[2]-c[2],l=Math.hypot(dx,dy,dz)||1;
   P.push(c[0]+dx/l*r,c[1]+dy/l*r,c[2]+dz/l*r)}
  grid(I,base,n,n,false,true);
 }
 return mesh(P,I);
}
const cyl=(r1,r2,h,seg=32,e=.02)=>lathe([[0,0],[r1-e,0],[r1,e],[r2,h-e],[r2-e,h],[0,h]],seg);

/* ---------- mathématiques ---------- */
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const persp=(f,asp,n,far)=>{const t=1/Math.tan(f/2);return new Float32Array([t/asp,0,0,0,0,t,0,0,0,0,(far+n)/(n-far),-1,0,0,2*far*n/(n-far),0])};
const ortho=(s,n,far)=>new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,-2/(far-n),0,0,0,-(far+n)/(far-n),1]);
const norm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function look(eye,at){const z=norm([eye[0]-at[0],eye[1]-at[1],eye[2]-at[2]]),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])}
/* placement : position, rotation (y puis x puis z), échelle */
function model(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){
 const a=Math.cos(rx),b=Math.sin(rx),c=Math.cos(ry),d=Math.sin(ry),e=Math.cos(rz),f=Math.sin(rz);
 const R=[c*e+d*b*f,a*f,-d*e+c*b*f, -c*f+d*b*e,a*e,d*f+c*b*e, d*a,-b,c*a];
 const M=new Float32Array([R[0]*sx,R[1]*sx,R[2]*sx,0,R[3]*sy,R[4]*sy,R[5]*sy,0,R[6]*sz,R[7]*sz,R[8]*sz,0,x,y,z,1]);
 const Nm=new Float32Array([R[0]/sx,R[1]/sx,R[2]/sx,R[3]/sy,R[4]/sy,R[5]/sy,R[6]/sz,R[7]/sz,R[8]/sz]);
 return {M,N:Nm,s:[sx,sy,sz]};
}

/* ---------- matières ---------- */
const lin=h=>h.length===4?lin('#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]):[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));
/* k motif · s grain · b relief · r rugosité · sp brillance · w lumière traversante · q réglage du motif */
const mat=(c1,c2=c1,o={})=>({c1:lin(c1),c2:lin(c2),p:[o.k||0,o.s??9,o.b??0,o.r??.6],x:[o.sp??.25,o.w??.15,o.e??0,o.q??0]});

/* ---------- rendu ---------- */
const VS=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;uniform mat4 M,VP,LP;uniform mat3 NM;uniform vec3 S;
out vec3 wp,wn,lp_,ln;out vec4 sp_;
void main(){vec4 w=M*vec4(p,1.);wp=w.xyz;wn=NM*n;lp_=p*S;ln=normalize(n*S);sp_=LP*w;gl_Position=VP*w;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 wp,wn,lp_,ln;in vec4 sp_;uniform vec3 C1,C2,EYE,LD;uniform vec4 P,X;uniform sampler2DShadow SH;out vec4 o;
float h(vec3 p){p=fract(p*.3183099+vec3(.1,.2,.3));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float nz(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*nz(p)+.3*nz(p*2.13+7.)+.2*nz(p*4.37+3.);}
void main(){
 int k=int(P.x);float s=P.y,q=X.w;vec3 l=lp_,n=normalize(wn);
 float a=fb(l*s);
 vec3 c=mix(C1,C2,smoothstep(.35,.65,a));
 if(k==1){float sp=fb(l*s*1.7+11.);c=mix(C1,C2,smoothstep(q-.02,q+.17,sp));c*=.9+.2*a;}
 else if(k==2){float g=sin((l.z+fb(l*vec3(1.5,9.,9.))*.16)*s*6.);c=mix(C1,C2,smoothstep(-.2,.9,g)*.8+.2*a);}
 else if(k==3){float g=abs(fract((l.x+l.z*.55)*3.6)-.5);c=mix(C1,C2,smoothstep(.35,.62,a));c=mix(c,C1*.18,smoothstep(.16,.08,g)*step(.5,ln.y));}
 else if(k==4){float r=length(l.xz)/q,an=atan(l.z,l.x);if(ln.y>.5){float seg=smoothstep(.25,.7,sin(an*5.+fb(l*7.)*2.));float in_=smoothstep(.78,.68,r)*smoothstep(.16,.28,r);
   c=mix(C1,C2,in_*seg);float sd=step(.74,nz(l*46.))*in_*seg;c=mix(c,vec3(.85,.66,.22),sd);c=mix(c,C1*1.25,smoothstep(.2,.1,r));c=mix(c,C2*1.3,smoothstep(.05,.0,abs(r-.83))*.5);}else c=C1*(.85+.3*a);}
 else if(k==5){float r=length(l.xz)/q,an=atan(l.z,l.x);if(ln.y>.5){c=C2*(.92+.16*a);float sd=step(.6,sin(an*9.))*smoothstep(.1,.02,abs(r-.45));c=mix(c,C2*.55,sd);c=mix(c,C1,smoothstep(.82,.9,r));}else c=C1*(.8+.4*a);}
 else if(k==6){float r=length(l.xz)/q,an=atan(l.z,l.x);if(ln.y>.5){float w=abs(fract(an*8./6.2832)-.5);c=mix(C2,C1*1.05,.25+.35*fb(l*28.));c=mix(c,vec3(.93,.9,.72),max(smoothstep(.42,.48,w),smoothstep(.14,.06,r)));c=mix(c,vec3(.9,.86,.65),smoothstep(.8,.84,r));c=mix(c,C1,smoothstep(.9,.93,r));}else c=C1;}
 else if(k==7){c*=.9+.2*nz(l*140.);}
 else if(k==8){float t=smoothstep(q,q+.22,l.y+(a-.5)*.1);c=mix(C2,C1,t);c*=.86+.28*fb(l*s*2.6);}
 else if(k==9){float g=step(.93,fract(l.x*4.5))+step(.93,fract(l.z*4.5));c=mix(c,C2*.6,min(g,1.)*step(.5,ln.y));}
 else if(k==10){float r=length(l.xz)/q;float big=fb(l*2.1+3.),mid=fb(l*6.+9.),fine=nz(l*26.),tiny=nz(l*60.);
   c=mix(C1,C1*vec3(1.08,1.06,.95),smoothstep(.3,.7,mid));
   float br=smoothstep(.47,.66,big+mid*.34-.17);c=mix(c,C2,br*.82);
   c=mix(c,C2*vec3(.62,.5,.4),smoothstep(.6,.76,fine)*br*.85);
   float hole=smoothstep(.66,.8,tiny)*(1.-br*.6);c=mix(c,C2*vec3(1.05,.95,.8),hole*.55);
   c=mix(c,C2*vec3(.8,.62,.45),smoothstep(.8,.99,r+(mid-.5)*.22));}
 else if(k==11){float pl=floor((l.x+20.)/1.15);float o=h(vec3(pl,2.,5.));float g=fb(vec3(l.x*11.,l.z*.9+o*30.,o*9.));float line=sin(g*38.);c=mix(C1,C2,smoothstep(-.3,.95,line)*.55+g*.45);c*=.82+.34*o;c*=1.-.55*smoothstep(.47,.5,abs(fract((l.x+20.)/1.15)-.5));c*=.92+.16*nz(l*vec3(60.,1.,7.));}
 else if(k==12){float r=length(l.xz),an=atan(l.z,l.x);float w=fb(l*2.6+5.);float st=sin(r*19.+w*19.-an*2.)*.5+.5;float st2=nz(vec3(r*38.,an*2.2,w*3.));c=mix(C1,C2,clamp(smoothstep(.45,1.,st)*.55+smoothstep(.55,.85,st2)*.35+(w-.5)*.8,0.,1.));}
 c*=.93+.14*fb(lp_*21.);c*=.97+.06*nz(lp_*70.);
 if(P.z>0.){float e=.012;float b=fb(l*s*3.);vec3 g=vec3(fb((l+vec3(e,0,0))*s*3.)-b,fb((l+vec3(0,e,0))*s*3.)-b,fb((l+vec3(0,0,e))*s*3.)-b)/e;g-=n*dot(g,n);n=normalize(n-g*P.z*.045);}
 vec3 v=normalize(EYE-wp);if(dot(n,v)<0.&&dot(normalize(wn),v)<0.)n=-n;
 vec3 pr=sp_.xyz/sp_.w*.5+.5;float sh=1.;
 if(pr.x>0.&&pr.x<1.&&pr.y>0.&&pr.y<1.&&pr.z<1.){sh=0.;for(int i=-3;i<=3;i++)for(int j=-3;j<=3;j++)sh+=texture(SH,vec3(pr.xy+vec2(i,j)*.0016,pr.z-.0038));sh/=49.;}
 if(k==99){o=vec4(.05,.03,.02,(1.-sh)*.5);return;}
 float nl=dot(n,LD),dif=max(0.,(nl+X.y)/(1.+X.y));
 vec3 amb=mix(vec3(.42,.29,.22),vec3(.78,.72,.70),n.y*.5+.5);
 vec3 H=normalize(LD+v);float pw=mix(220.,6.,P.w);
 float spec=pow(max(0.,dot(n,H)),pw)*X.x*(.4+pw/90.)*sh*step(0.,nl+.1);
 float rim=pow(1.-max(0.,dot(n,v)),3.);
 vec3 fill=vec3(.45,.45,.62)*max(0.,dot(n,normalize(vec3(.7,.2,-.55))))*.35;
 vec3 col=c*(amb*.78+vec3(1.78,1.55,1.32)*dif*mix(.22,1.,sh)+fill)+vec3(1.,.96,.9)*spec+rim*X.x*.22*vec3(.8,.85,1.)+c*X.z;
 /* reflets d'un studio : deux boîtes à lumière, visibles sur ce qui brille */
 vec3 Rf=reflect(-v,n);float gloss=pow(1.-P.w,2.);float fr=.06+.94*pow(1.-max(0.,dot(n,v)),4.);
 float box1=smoothstep(.80,.96,dot(Rf,normalize(vec3(-.45,.75,.35))));float box2=smoothstep(.86,.98,dot(Rf,normalize(vec3(.8,.35,-.4))));
 col+=(box1*vec3(1.,.95,.86)*1.1+box2*vec3(.7,.8,1.)*.7+vec3(.55,.5,.5)*max(0.,Rf.y)*.25)*X.x*gloss*(.35+fr)*mix(.4,1.,sh);
 col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
 col=clamp(mix(vec3(dot(col,vec3(.3,.6,.1))),col,1.08),0.,1.);
 o=vec4(pow(col,vec3(1./2.2)),1.);
}`;
const PV=`#version 300 es
out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const PF=`#version 300 es
precision highp float;in vec2 uv;uniform sampler2D C,D;uniform vec2 NF;uniform float F,R,TR,FOC;uniform vec3 B1,B2;out vec4 o;
float lz(vec2 p){float d=texture(D,p).x*2.-1.;return 2.*NF.x*NF.y/(NF.y+NF.x-d*(NF.y-NF.x));}
void main(){
 if(texture(D,uv).x>.99999){float g=length((uv-vec2(.5,.62))*vec2(1.,1.15));o=vec4(mix(B1,B2,smoothstep(0.,.8,g)),1.-TR);return;}
 float z=lz(uv),occ=0.,a=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)*6.28;
 for(int i=0;i<20;i++){float r=R*sqrt((float(i)+.5)/20.);a+=2.39996;vec2 off=vec2(cos(a),sin(a))*r*F/z*.5;float d=z-lz(uv+off);occ+=smoothstep(.004,R*.5,d)*smoothstep(R*3.,R,d);}
 vec4 tx=texture(C,uv);vec3 c=tx.rgb;
 /* profondeur de champ, comme un objectif : net au centre, à peine flou devant et derrière */
 if(TR<.5&&FOC>0.){float coc=clamp(abs(z-FOC)/FOC-.07,0.,.3)*.022;if(coc>.0004){vec3 acc=c;for(int i=0;i<16;i++){float r=sqrt((float(i)+.5)/16.)*coc;float an=float(i)*2.39996;acc+=texture(C,uv+vec2(cos(an),sin(an))*r).rgb;}c=acc/17.;}}
 if(TR>.5){if(tx.a<.99){o=vec4(c,tx.a>.6?tx.a:tx.a+clamp(occ/20.-.45,0.,.3)*step(.02,tx.a));return;}c*=mix(vec3(1.),vec3(.55,.5,.5),clamp(occ/20.*1.2,0.,1.));o=vec4(c,1.);return;}
 c*=mix(vec3(1.),vec3(.42,.36,.42),clamp(occ/20.*1.5,0.,1.));
 float vg=smoothstep(.95,.35,length(uv-vec2(.5,.52)));c*=mix(.74,1.04,vg);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(41.3,17.7)))*9571.3)-.5)*.018;
 o=vec4(c,1.);}`;
let gl=null,cv=null,prog,post,U={},PU={},sh,fbo,size=0;
const cache=new Map();
function shader(t,src){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
function program(v,f){const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,v));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p}
function tex(w,h,internal,format,type,filter){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,internal,w,h,0,format,type,null);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,filter],[gl.TEXTURE_MAG_FILTER,filter],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t}
function init(){
 if(gl)return true;
 cv=document.createElement('canvas');gl=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,alpha:true,premultipliedAlpha:false});if(!gl)return false;
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;cache.clear();size=0;fbo=null});
 prog=program(VS,FS);post=program(PV,PF);
 for(const n of ['M','VP','LP','NM','S','C1','C2','EYE','LD','P','X','SH'])U[n]=gl.getUniformLocation(prog,n);
 for(const n of ['C','D','NF','F','R','B1','B2','TR','FOC'])PU[n]=gl.getUniformLocation(post,n);
 const d=tex(1536,1536,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);sh={f,d,s:1536};
 gl.vao0=gl.createVertexArray();
 return true;
}
function resize(n){
 if(size===n)return;size=n;cv.width=cv.height=n;
 if(fbo){gl.deleteTexture(fbo.c);gl.deleteTexture(fbo.d);gl.deleteFramebuffer(fbo.f)}
 const c=tex(n,n,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,gl.LINEAR),d=tex(n,n,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.NEAREST),f=gl.createFramebuffer();
 gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,c,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);fbo={f,c,d};
}
function upload(m){
 if(m.vao)return m;m.vao=gl.createVertexArray();gl.bindVertexArray(m.vao);
 [m.p,m.n].forEach((a,i)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,0,0)});
 const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.i,gl.STATIC_DRAW);gl.bindVertexArray(null);return m;
}
const memo=(key,fn)=>{let m=cache.get(key);if(!m){m=fn();cache.set(key,m)}return m};
function draw(objs,VP,LP,eye,ld,main){
 gl.uniformMatrix4fv(U.VP,false,VP);gl.uniformMatrix4fv(U.LP,false,LP);
 if(main){gl.uniform3fv(U.EYE,eye);gl.uniform3fv(U.LD,ld)}
 for(const o of objs){
  const m=upload(o.mesh);gl.bindVertexArray(m.vao);gl.uniformMatrix4fv(U.M,false,o.t.M);gl.uniformMatrix3fv(U.NM,false,o.t.N);gl.uniform3fv(U.S,o.t.s);
  if(main){gl.uniform3fv(U.C1,o.m.c1);gl.uniform3fv(U.C2,o.m.c2);gl.uniform4fv(U.P,o.m.p);gl.uniform4fv(U.X,o.m.x)}
  gl.drawElements(gl.TRIANGLES,m.i.length,gl.UNSIGNED_INT,0);
 }
}
/* sc : {objs, at, dist, pitch, yaw, fov, shadow, bg:[haut,bas]} */
function paint(sc,px){
 const n=Math.min(1800,Math.round(px*2));resize(n);
 const {at,dist,pitch,yaw=0,fov=.5}=sc,eye=[at[0]+Math.sin(yaw)*Math.cos(pitch)*dist,at[1]+Math.sin(pitch)*dist,at[2]+Math.cos(yaw)*Math.cos(pitch)*dist];
 const near=sc.near||dist*.25,far=sc.far||dist*2.6;let PRJ=persp(fov,1,near,far),view=look(eye,at),F=1/Math.tan(fov/2);
 /* caméra calée sur une photo : focale et point de fuite en fraction de la largeur */
 if(sc.cam){const c=sc.cam;F=2*c.f;PRJ=new Float32Array([F,0,0,0,0,F,0,0,-(2*c.cx-1),-(1-2*c.cy),(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0]);eye[0]=c.eye[0];eye[1]=c.eye[1];eye[2]=c.eye[2];view=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,-eye[0],-eye[1],-eye[2],1])}
 const VP=mul(PRJ,view);
 const ld=norm(sc.light||[-.55,.82,.5]),ss=sc.shadow||1.6,LP=mul(ortho(ss,.1,ss*8),look([at[0]+ld[0]*ss*4,at[1]+ld[1]*ss*4,at[2]+ld[2]*ss*4],at));
 gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);
 gl.bindFramebuffer(gl.FRAMEBUFFER,sh.f);gl.viewport(0,0,sh.s,sh.s);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1i(U.SH,3);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,null);
 draw(sc.objs,LP,LP,eye,ld,false);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo.f);gl.viewport(0,0,n,n);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,sh.d);
 draw(sc.objs,VP,LP,eye,ld,true);
 gl.bindTexture(gl.TEXTURE_2D,null);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,n,n);gl.useProgram(post);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(gl.vao0);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,fbo.c);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,fbo.d);
 const bg=sc.bg||['#fffaf4','#d8caed'],c=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 gl.uniform1i(PU.C,0);gl.uniform1i(PU.D,1);gl.uniform2f(PU.NF,near,far);gl.uniform1f(PU.F,F);gl.uniform1f(PU.TR,sc.alpha?1:0);gl.uniform1f(PU.FOC,sc.cam||sc.alpha||sc.sharp?0:dist);gl.uniform1f(PU.R,sc.ao||.09);gl.uniform3fv(PU.B1,c(bg[0]));gl.uniform3fv(PU.B2,c(bg[1]));
 gl.drawArrays(gl.TRIANGLES,0,3);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);
 const out=document.createElement('canvas');out.width=out.height=px;const x=out.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(cv,0,0,px,px);
 return {url:out.toDataURL('image/jpeg',.9),canvas:out,project:p=>{const w=VP[3]*p[0]+VP[7]*p[1]+VP[11]*p[2]+VP[15];return[(VP[0]*p[0]+VP[4]*p[1]+VP[8]*p[2]+VP[12])/w*.5+.5,.5-(VP[1]*p[0]+VP[5]*p[1]+VP[9]*p[2]+VP[13])/w*.5]}};
}
window.R3D={init,paint,memo,mesh,lathe,puck,ball,sheet,tube,ribbon,rbox,cyl,model,mat,noise,rnd,has,TAU,scenes:{}};
})();
/* ===== les plats en relief ===== */
(()=>{
'use strict';
const {mesh,lathe,puck,ball,sheet,tube,ribbon,rbox,cyl,model:T,mat,noise,rnd,has,TAU,memo,scenes}=R3D;
const plate=add=>{add(memo('plate',()=>lathe([[0,0],[1.15,0],[1.3,.03],[1.72,.14],[1.76,.17],[1.7,.18],[1.3,.09],[1.2,.075],[0,.075]],90)),T(0,-.09,0),mat('#fffdf9','#fbf8f2',{r:.18,sp:.55,w:.3,s:2,e:.06}))};
/* n places réparties dans un disque */
const spots=(seed,n,rad)=>{const r=rnd(seed),a0=r()*TAU;return Array.from({length:n},(_,i)=>{const a=a0+i*2.39996,d=rad*Math.sqrt((i+.55)/n)*(.85+r()*.3);return{x:Math.cos(a)*Math.min(d,rad),z:Math.sin(a)*Math.min(d,rad),a:r()*TAU,r:r(),i}})};
const M={
 bun:(a,b,q=.12)=>mat(a,b,{k:8,q,s:5,b:.25,r:.5,sp:.35,w:.3}),
 patty:mat('#662606','#300d00',{s:9,b:2.2,r:.55,sp:.35,w:.05}),
 lettuce:mat('#5cc60a','#c1f743',{s:5,b:.5,r:.45,sp:.35,w:.6}),
 tomato:mat('#d61000','#ff4825',{k:4,q:.43,r:.22,sp:.6,w:.4}),
 cheddar:mat('#f79a00','#ffae14',{s:3,r:.32,sp:.45,w:.45}),
 sauce:(a,b=a)=>mat(a,b,{s:14,r:.14,sp:.75,w:.4}),
 bacon:mat('#9e1300','#fba565',{k:1,q:.5,s:4.2,b:.9,r:.3,sp:.55,w:.3}),
 white:mat('#fffdf6','#fcf4de',{s:5,b:.25,r:.2,sp:.6,w:.6,e:.12}),
 yolk:mat('#ffa200','#ffb814',{s:3,r:.1,sp:.9,w:.6}),
 basil:mat('#218e0b','#40b418',{s:6,b:.6,r:.35,sp:.45,w:.5})
};
const bumpy=(amp,f,seed)=>(c,n,r,y)=>{const k=noise(c*r*f+seed,y*f,n*r*f)*amp;return[r>.05?c*0+k:0,noise(c*r*f,y*f+seed,n*r*f+5)*amp*.8]};
const BUN={plain:['#e47211','#ffc777'],brioche:['#af4900','#ffb74f'],sesame:['#cb5f00','#ffcf77'],grain:['#be6514','#ecad57'],whole:['#87450d','#c47c32'],toast:['#d37405','#ffdf96']};
const DOME=[[0,0],[.5,0],[.93,0],[1.02,.05],[1.05,.13],[1.02,.24],[.93,.36],[.79,.47],[.6,.55],[.4,.61],[.2,.64],[0,.65]];
const domeY=r=>{for(let i=4;i<DOME.length-1;i++){const [a,y]=DOME[i],[b,z]=DOME[i+1];if(r<=a&&r>=b)return y+(z-y)*(a-r)/(a-b||1)}return .64};
function bunTop(type,y,add){
 const [a,b]=BUN[type];
 if(type==='toast'){add(memo('toastT',()=>rbox(1.85,.24,1.85,.1,5)),T(0,y+.12,0,0,.5,0),mat(a,b,{k:1,q:.42,s:4,b:.8,r:.6}));return .24}
 add(memo('dome',()=>lathe(DOME,72,(c,n,r,h)=>[0,noise(c*r*2,h*3,n*r*2)*.018*(h>0?1:0)])),T(0,y,0),M.bun(a,b,type==='plain'?.05:.1));
 const seeds=(n,colors,sx,sy,sz)=>spots('sesame'+type,n,.82).forEach(p=>{const r=Math.hypot(p.x,p.z),h=domeY(r),slope=Math.atan((domeY(Math.min(r+.05,1))-domeY(Math.max(r-.05,0)))/.1);
  add(memo('seed',()=>ball(10)),T(p.x,y+h+.008,p.z,0,-Math.atan2(p.z,p.x),slope,sx,sy,sz),mat(colors[p.i%colors.length],colors[p.i%colors.length],{r:.35,sp:.4}))});
 if(type==='sesame')seeds(85,['#fff0c7','#ffe6a7'],.058,.022,.033);
 if(type==='grain')seeds(70,['#412409','#f7d98c','#76881e','#de9e3d'],.062,.028,.04);
 if(type==='whole')seeds(40,['#e9bb6c','#cd8c3a'],.05,.015,.03);
 return .65;
}
function bunBottom(type,y,add){
 const [a,b]=BUN[type];
 if(type==='toast'){add(memo('toastB',()=>rbox(1.85,.18,1.85,.07,5)),T(0,y+.09,0,0,.5,0),mat(a,b,{k:1,q:.45,s:4,b:.8}));return .18}
 add(memo('heel',()=>lathe([[0,0],[.85,0],[.96,.04],[1.02,.13],[1.0,.2],[.93,.24],[.5,.25],[0,.25]],72)),T(0,y,0),mat(a,b,{k:8,q:.2,s:6,b:.4,r:.6,sp:.2,w:.3}));return .25;
}
const slice=(add,key,x,y,z,a,R,h,m,tilt=0)=>add(memo(key+R+h,()=>cyl(R,R,h,44,h*.3)),T(x,y,z,tilt*Math.sin(a),a,tilt*Math.cos(a)),m);
const ring=(add,x,y,z,a,R,r,m,key,tilt=.08)=>add(memo(key,()=>tube(t=>[Math.cos(t*TAU)*R,Math.sin(t*TAU*3)*r*.5,Math.sin(t*TAU)*R],r,48,8,true)),T(x,y,z,tilt*Math.sin(a*3),a,tilt*Math.cos(a*2)),m);
/* filament ondulé : oignons, herbes */
const strand=(seed,len,thick,curl,flat=1)=>memo('st'+[seed,len,thick,curl],()=>{const r=rnd('s'+seed),a=r()*3+1.5,p=r()*6,q=r()*6;return tube(t=>[(t-.5)*len,Math.sin(t*a*3+p)*curl*.35+curl*.3,Math.sin(t*a*2+q)*curl],t=>thick*(.35+Math.sin(Math.PI*Math.max(.04,Math.min(.96,t)))*.65),22,7,false,flat)});
const leaf=(seed,R,curl)=>memo('leaf'+seed+R,()=>sheet(a=>R*(1+.13*noise(Math.cos(a)*3+seed,Math.sin(a)*3,0))*(1-.3*Math.abs(Math.sin(a))),(x,z,t)=>curl*t*t+noise(x*7+seed,z*7,1)*.03,.012,30,6));
const cheeseSheet=(key,half,droop,m)=>memo('cheese'+key,()=>sheet(a=>half/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),(x,z)=>{const d=Math.hypot(x,z),o=Math.max(0,d-.92);return -Math.min(droop,o*o*3.2+o*droop*1.3)+noise(x*3,z*3,2)*.012},.045,88,18));
/* couche : [rang, hauteur, dessin] */
function layer(n){
 const cheese=(key,col,col2,droop,extra)=>[40,.055,(y,add)=>{add(cheeseSheet(key,.9,droop),T(0,y+.012,0,0,.62,0),mat(col,col2,{s:4,r:.3,sp:.45,w:.45}));extra&&extra(y,add)}];
 const sauce=(c1,c2)=>(y,add)=>{add(memo('sauce',()=>sheet(a=>.9+.13*noise(Math.cos(a)*3,Math.sin(a)*3,4),(x,z)=>{const d=Math.hypot(x,z),o=Math.max(0,d-.9);return -o*o*3+noise(x*5,z*5,9)*.022},.05,80,10)),T(0,y,0),M.sauce(c1,c2));
  if(0)[[.35,1.02,.2],[1.5,1.0,.13],[2.4,1.02,.24],[.95,1.04,.1],[3.0,1,.16]].forEach(([a,d,len],i)=>add(memo('drip'+i,()=>tube(t=>[t*.02,-t*len*.75,0],t=>.038*Math.sqrt(Math.max(.05,1-t*t)),14,9,false,.55)),T(Math.cos(a)*d*.98,y+.035,Math.sin(a)*d*.98,0,-a,0),M.sauce(c1,c2)))};
 if(has(n,'Steak haché'))return [30,.29,(y,add)=>add(memo('steak',()=>puck(1.04,.29,.42,.09,3)),T(0,y,0),M.patty)];
 if(has(n,'smash'))return [30,.35,(y,add)=>{add(memo('smash1',()=>puck(1.1,.14,.5,.2,5)),T(0,y,0),M.patty);add(cheeseSheet('s',.78,.13),T(0,y+.15,0,0,.3,0),M.cheddar);add(memo('smash2',()=>puck(1.08,.14,.5,.2,8)),T(0,y+.2,0,0,1.3,0),M.patty)}];
 if(has(n,'Poisson pané'))return [30,.3,(y,add)=>{const c=mat('#ffa008','#c06c00',{k:1,q:.5,s:6,b:3,r:.45,sp:.4,w:.2});add(memo('fishf',()=>rbox(1.72,.28,1.5,.13,6)),T(0,y+.14,0,0,.35,0),c);
  spots('fishc',170,.82).forEach(p=>add(memo('crumb'+p.i%6,()=>ball(10,bumpy(.55,2.3,p.i%6+9))),T(p.x,y+.275+p.r*.012,p.z,p.r*3,p.a,p.r*2,.045,.024,.05),mat(['#ffa71d','#dd7a00','#ffbc48'][p.i%3],'#a25000',{s:14,b:2,r:.45,sp:.4})))}];
 if(has(n,'Saumon'))return [30,.3,(y,add)=>{add(memo('salmon',()=>puck(1.0,.28,.5,.1,27)),T(0,y,0,0,.3,0,1.14,1,.82),mat('#e52c00','#ff510f',{s:4,b:1,r:.45,sp:.25,w:.2}));
  [-.55,-.2,.17,.52].forEach((x,i)=>add(memo('grl'+i,()=>tube(t=>[(t-.5)*.34,0,(t-.5)*1.25*(1-Math.abs(x)*.5)],.026,14,7)),T(x,y+.285,0),mat('#722100','#9a3500',{r:.3,sp:.5})));
  [-.4,0,.38].forEach((x,i)=>add(memo('fat'+i,()=>tube(t=>[Math.sin(t*3)*.09,0,(t-.5)*1.1],.012,18,6)),T(x,y+.287,0,0,-.25,0),mat('#ffd9c4',undefined,{r:.3,sp:.4})))}];
 if(has(n,'Crevettes'))return [30,.24,(y,add)=>[[-.55,.3],[.05,.55],[.6,.25],[-.3,-.25],[.35,-.3],[0,.08],[-.6,-.5]].forEach(([x,z],i)=>{add(memo('prawn',()=>tube(t=>[Math.cos(t*4.2)*.22,0,Math.sin(t*4.2)*.22],t=>.11*(1-t*.62)*(1+.09*Math.sin(t*38)),34,12)),T(x,y+.1+i%2*.03,z,0,i*1.9,0),mat('#ff4f0f','#ff9a62',{k:1,q:.55,s:8,r:.3,sp:.45,w:.35}));
  add(memo('ptail',()=>ball(12)),T(x+Math.cos(-i*1.9+4.2)*.24,y+.1+i%2*.03,z+Math.sin(-i*1.9+4.2)*.24,0,i,0,.09,.022,.05),mat('#f43100',undefined,{r:.2,sp:.6}))})];
 if(has(n,'Rondelles d’oignon'))return [66,.22,(y,add)=>[[-.45,.25,.4],[.45,.3,.38],[0,-.42,.42],[.05,.08,.34]].forEach(([x,z,R],i)=>add(memo('oring_f'+R,()=>tube(t=>[Math.cos(t*TAU)*R,noise(t*16,R*9,0)*.012,Math.sin(t*TAU)*R],t=>.092+noise(t*30,R*7,1)*.014,44,12,true)),T(x,y+.07+i*.035,z,(i%2-.5)*.12,i,0),mat('#e07c00','#944a00',{k:1,q:.48,s:11,b:3,r:.45,sp:.4})))];
 if(has(n,'Roquette'))return [21,.14,(y,add)=>spots('rocket',24,.9).forEach(p=>add(memo('rk'+p.i%4,()=>sheet(a=>.36*(1+.34*Math.pow(Math.abs(Math.sin(a*5)),.6)-.3+.12*noise(Math.cos(a)*3,Math.sin(a)*3,p.i%4)),(x,z,t)=>.07*t*t-Math.abs(z)*.1+.02,.008,90,8)),T(p.x*1.05,y+.02+p.r*.09,p.z*1.05,0,p.a,0,1,1,.42),mat('#1d7201','#52b515',{s:6,b:.5,r:.45,sp:.3,w:.5})))];
 if(has(n,'pané'))return [30,.36,(y,add)=>{const crust=mat('#ec7600','#b05200',{k:1,q:.5,s:5.5,b:3.2,r:.46,sp:.4,w:.2});
  add(memo('pane2',()=>puck(1.02,.34,.45,.34,11)),T(0,y,0,0,.4,0,1.17,1,.95),crust);
  spots('crumbs',330,1.04).forEach(p=>{const d=Math.hypot(p.x,p.z)/1.04,top=y+.3-Math.pow(d,5)*.1;add(memo('crumb'+p.i%6,()=>ball(10,bumpy(.55,2.3,p.i%6+9))),T(p.x*1.1,top+(p.r-.5)*.04,p.z*.9,p.r*3,p.a,p.r*2,.055+p.i%3*.02,.035+p.r*.02,.05+p.i%4*.012),mat(['#ff9003','#d66c00','#ffac2b','#c15e00'][p.i%4],'#a25000',{s:14,b:2,r:.45,sp:.4}))});
  spots('crumbs2',90,1.05).forEach(p=>{const a=p.i*.0698,r=1.02+(p.r-.5)*.1;add(memo('crumb'+p.i%6,()=>ball(10,bumpy(.55,2.3,p.i%6+9))),T(Math.cos(a)*r*1.1,y+.06+p.r*.18,Math.sin(a)*r*.9,p.r*3,p.a,0,.07,.055,.065),mat(p.i%2?'#f89403':'#c76b00','#823b00',{s:14,b:2,r:.5,sp:.35}))})}];
 if(has(n,'Poulet grillé'))return [30,.24,(y,add)=>add(memo('grill',()=>puck(1.0,.24,.48,.07,14)),T(0,y,0,0,0,0,1.08,1,.9),mat('#f5ab4a','#ffd07b',{k:3,s:6,b:.8,r:.4,sp:.4,w:.3}))];
 if(has(n,'végétal'))return [30,.28,(y,add)=>{add(memo('veg2',()=>puck(1.0,.27,.4,.2,17)),T(0,y,0,0,0,0,1.04,1,.97),mat('#9a6e24','#575213',{k:1,q:.5,s:6,b:2.8,r:.6,sp:.25}));
  const bit=(x,yy,z,p)=>add(memo('bit'+p.i%4,()=>ball(10,bumpy(.4,2,p.i%4+2))),T(x,yy,z,p.r*3,p.a,p.r,.04+p.r*.035,.022+p.r*.012,.035+p.i%3*.012),mat(['#769b19','#f78e06','#dcba4d','#8a340c','#9cab2b','#f6d77a'][p.i%6],'#533e0b',{s:12,b:1.5,r:.55,sp:.25}));
  spots('vegbits',150,.97).forEach(p=>bit(p.x*1.02,y+.262-Math.pow(Math.hypot(p.x,p.z),6)*.07,p.z*.97,p));
  spots('vegside',70,1).forEach(p=>{const a=p.i*.09;bit(Math.cos(a)*1.03,y+.05+p.r*.17,Math.sin(a)*.96,p)})}];
 if(has(n,'Galette de pommes'))return [33,.19,(y,add)=>add(memo('rosti',()=>puck(1.02,.19,.35,.2,21)),T(0,y,0,0,0,0,1.04,1,.94),mat('#f59600','#ffd060',{k:1,q:.45,s:9,b:3.5,r:.45,sp:.4}))];
 if(has(n,'Bacon'))return [50,.12,(y,add)=>[[-.45,.05],[0,-.04],[.47,.06]].forEach(([z,a],i)=>add(memo('bacon'+i,()=>ribbon(2.34,.36,.045,.05,i*7+2)),T(0,y+.05+i%2*.015,z,0,a+.12,0),M.bacon))];
 if(has(n,'Cheddar fondu'))return cheese('cf','#ffa800','#ffc21e',.36);
 if(has(n,'Cheddar'))return cheese('c','#f58e00','#ffa60c',.17);
 if(has(n,'Emmental'))return [40,.06,(y,add)=>{add(cheeseSheet('e',.9,.12),T(0,y+.012,0,0,.62,0),mat('#ffda62','#ffe68e',{r:.34,sp:.4,w:.5}));[[.75,.55,.1],[-.5,.9,.075],[1.0,-.1,.065],[.15,1.02,.09],[-.95,.35,.07],[.45,.93,.05]].forEach(([x,z,r])=>add(memo('hole',()=>ball(14)),T(x,y+.052,z,0,0,0,r,.018,r),mat('#e5a60a','#e5a60a',{r:.5})))}];
 if(has(n,'Gouda'))return cheese('g','#ffb016','#ffc341',.2);
 if(has(n,'raclette'))return cheese('r','#ffdb81','#f8a018',.42);
 if(has(n,'Mozzarella'))return [40,.11,(y,add)=>[[-.45,.3],[.45,.42],[.05,-.45],[0,.08]].forEach(([x,z],i)=>add(memo('mozza',()=>puck(.52,.09,.5,.1,31,48)),T(x,y+i*.008,z),mat('#fdfaf0','#f8f0d7',{s:6,b:.3,r:.22,sp:.55,w:.6})))];
 if(has(n,'Œuf'))return [55,.19,(y,add)=>{add(memo('egg',()=>sheet(a=>.98+.3*noise(Math.cos(a)*1.8,Math.sin(a)*1.8,7),(x,z)=>{const d=Math.hypot(x,z),o=Math.max(0,d-.9);return -o*o*1.6+noise(x*4,z*4,3)*.02},.06,80,10)),T(0,y,0),M.white);
  add(memo('yolkb',()=>ball(32)),T(.18,y+.075,.3,0,0,0,.34,.17,.34),M.yolk)}];
 if(has(n,'Salade'))return [20,.13,(y,add)=>{for(const [i,a,R] of [[1,0,1.17],[2,2.2,1.05]])add(memo('lettuce'+i,()=>sheet(t=>R*(1+.09*Math.sin(t*9+i)+.07*noise(Math.cos(t)*5,Math.sin(t)*5,i)),(x,z,t,a)=>Math.pow(t,3)*(Math.sin(a*13+i)*.11+Math.sin(a*29)*.04)+noise(x*4+i,z*4,6)*.045*t,.024,120,14)),T(0,y+.03+i*.02,0,0,a,0),M.lettuce)}];
 if(has(n,'Tomate'))return [60,.13,(y,add)=>[[-.5,.28],[.5,.33],[0,-.48]].forEach(([x,z],i)=>slice(add,'tom',x,y+(i===2?0:.012),z,i*2,.55,.11,mat('#d61000','#ff4825',{k:4,q:.55,r:.2,sp:.65,w:.45}),.02))];
 if(has(n,'Oignons rouges'))return [65,.09,(y,add)=>[[-.45,.35,.42],[.45,.3,.46],[.05,-.4,.4],[.1,.55,.3],[-.1,.1,.24]].forEach(([x,z,R],i)=>ring(add,x,y+.035+i%3*.012,z,i,R,.032,mat('#a10c6b','#e39cd1',{s:11,r:.25,sp:.55,w:.5}),'oring'+R))];
 if(has(n,'Oignons')&&has(n,'grillés'))return [65,.1,(y,add)=>spots('grilled',26,.85).forEach(p=>add(strand(p.i%7,.75,.038,.13,.55),T(p.x,y+.02+p.r*.05,p.z,0,p.a,0),mat('#fdbb43','#9e4e00',{k:1,q:.48,s:7,r:.2,sp:.6,w:.45})))];
 if(has(n,'caramélisés'))return [65,.14,(y,add)=>spots('caramel',46,.9).forEach(p=>add(strand(p.i%9,.62,.04,.14,.6),T(p.x,y+.02+p.r*.07,p.z,0,p.a,0),mat('#803500','#c46700',{s:7,r:.1,sp:.85,w:.35})))];
 if(has(n,'frits'))return [70,.2,(y,add)=>spots('fried',62,.82).forEach(p=>add(memo('crisp'+p.i%6,()=>{const R=.09+p.i%6*.018;return tube(t=>[Math.cos(t*TAU*.8)*R,Math.sin(t*7)*.025,Math.sin(t*TAU*.8)*R],t=>.03+noise(t*14,p.i%6,0)*.012,18,7)}),T(p.x,y+.02+p.r*.13*(1-Math.hypot(p.x,p.z)*.5),p.z,p.r-.5,p.a,p.r*.8-.4),mat('#d77400','#ffb52f',{s:14,b:2.5,r:.4,sp:.4})))];
 if(has(n,'Cornichons'))return [62,.09,(y,add)=>[[-.55,.4],[.1,.62],[.62,.25],[-.2,-.05],[.35,-.45],[-.5,-.4]].forEach(([x,z],i)=>slice(add,'pick',x,y+i%2*.012,z,i,.33,.07,mat('#3f7903','#c3de34',{k:5,q:.33,r:.18,sp:.65,w:.4}),.05))];
 if(has(n,'Jalapeños'))return [63,.09,(y,add)=>[[-.6,.45],[0,.68],[.6,.4],[-.3,0],[.4,-.1],[0,-.5],[.66,-.3]].forEach(([x,z],i)=>{ring(add,x,y+.04,z,i,.17,.055,mat('#208b03','#43ae10',{s:8,r:.2,sp:.6}),'jal');add(memo('jalin',()=>cyl(.14,.14,.035,24,.01)),T(x,y+.015,z),mat('#cfeb7b','#eef9a5',{r:.3,w:.4}));
  for(let k=0;k<4;k++)add(memo('seed',()=>ball(10)),T(x+Math.cos(k*1.7+i)*.065,y+.055,z+Math.sin(k*1.7+i)*.065,0,0,0,.028,.018,.028),mat('#fdf2b7'))})];
 if(has(n,'Avocat'))return [58,.16,(y,add)=>[-.5,-.14,.22,.58].forEach((x,i)=>{const half=(key,r0,m,dy)=>add(memo(key,()=>tube(t=>[Math.sin(t*Math.PI)*.24,0,(t-.5)*1.3],t=>.02+Math.sin(Math.PI*t)*r0,30,14,false,.55)),T(x,y+.07+dy,0,0,.18,(i%2)*.05),m);half('avoskin',.175,mat('#234b03','#3d6b07',{s:12,b:2,r:.5,sp:.3}),0);half('avoflesh',.15,mat('#99d016','#f1fc8c',{s:4,b:.5,r:.3,sp:.45,w:.5}),.045);half('avocore',.075,mat('#eefc8e','#fdfdb3',{r:.3,sp:.4,w:.6}),.085)})];
 if(0)return [58,.14,(y,add)=>[-.52,-.18,.18,.52,.82].forEach((x,i)=>add(memo('avo',()=>tube(t=>[Math.sin(t*Math.PI)*.22,0,(t-.5)*1.45],t=>.035+Math.sin(Math.PI*t)*.1,28,12,false,.62)),T(x-.22,y+.06+i*.004,.05,0,0,-.28),mat('#c4e823','#f1ff79',{s:3,r:.3,sp:.45,w:.5}))),];
 if(has(n,'Champignons'))return [68,.12,(y,add)=>spots('mush',11,.78).forEach(p=>{const m=mat('#bd691f','#f7c781',{k:1,q:.45,s:5,r:.22,sp:.55,w:.3});add(memo('cap',()=>sheet(a=>Math.sin(a)>0?.26:.26*.3/Math.max(.3,Math.abs(Math.sin(a))+.05),()=>0,.075,40,3)),T(p.x,y+.02+p.i%3*.018,p.z,0,p.a,0),m);add(memo('stem',()=>rbox(.11,.07,.2,.03)),T(p.x-Math.sin(p.a)*.08,y+.055+p.i%3*.018,p.z-Math.cos(p.a)*.08,0,p.a,0),mat('#f8d598','#e9b867',{r:.4}))})];
 if(has(n,'Sauce burger'))return [10,.06,sauce('#ff882d','#ffa857')];
 if(has(n,'Mayonnaise'))return [11,.06,sauce('#fff1b0','#fff6d4')];
 if(has(n,'Ketchup'))return [12,.06,sauce('#be0900','#ea0f00')];
 if(has(n,'Moutarde'))return [13,.06,sauce('#d9a300','#eab800')];
 if(has(n,'barbecue'))return [14,.06,sauce('#501000','#7c1f00')];
 if(has(n,'à l’ail'))return [15,.06,(y,add)=>{sauce('#f8f6d8','#fbfaee')(y,add);spots('garlic',40,.9).forEach(p=>add(memo('pea',()=>ball(10)),T(p.x,y+.055,p.z,0,0,0,.022,.01,.022),mat('#4d9c10')))}];
 if(has(n,'épicée'))return [16,.06,(y,add)=>{sauce('#f43c00','#ff5d14')(y,add);spots('chili',40,.92).forEach(p=>add(memo('pea',()=>ball(10)),T(p.x,y+.055,p.z,0,p.a,0,.04,.012,.018),mat('#920600')))}];
 if(has(n,'tartare'))return [17,.06,(y,add)=>{sauce('#fbf2bc','#fff8dc')(y,add);spots('tart',55,.88).forEach(p=>add(memo('pea',()=>ball(10)),T(p.x,y+.052,p.z,0,p.a,0,.03,.016,.022),mat(p.i%3?'#639c0c':'#ffcd19')))}];
 if(has(n,'cocktail'))return [18,.06,sauce('#ee2f00','#ff5217')];
 return null;
}
/* les sauces vont là où elles se voient et se goûtent : sur la viande, sous la salade, sous le chapeau */
function placeSauces(list){
 const S=list.filter(x=>x.l[0]>=10&&x.l[0]<19);if(!S.length||S.length===list.length)return list;
 const meat=list.some(x=>x.l[0]>=30&&x.l[0]<56),cold=x=>/Mayonnaise|ail|tartare|cocktail|burger/.test(x.n);
 const order=S.slice();if(order.length>1)order.sort((a,b)=>cold(b)-cold(a));
 const spots_=order.length===1?[meat?52:90]:[11,meat?52:90,meat?90:64];
 order.forEach((x,i)=>x.l=[spots_[i%spots_.length]+i*.01,x.l[1],x.l[2]]);
 return list;
}
const bunType=n=>has(n,'brioché')?'brioche':has(n,'sésame')?'sesame':has(n,'graines')?'grain':has(n,'complet')?'whole':has(n,'toasté')?'toast':'';
function burger(names,opt={}){
 const objs=[],labels=[];let tag='';
 const add=(mesh,t,m)=>objs.push({mesh,t,m});
 const type=names.map(bunType).filter(Boolean).pop()||'plain',gap=opt.explode?.3:0;
 const list=placeSauces(names.map((n,i)=>({n,i,l:layer(n)})).filter(x=>x.l)).sort((a,b)=>a.l[0]-b.l[0]||a.i-b.i);
 const floors=names.filter(n=>has(n,'étage')),half=Math.ceil(list.length/2),bread=names.filter(n=>bunType(n)).pop();
 if(!opt.fill){table(add,-.2,'#693917','#3d1e08');plate(add)}let y=0;
 const mark=(n,h)=>labels.push({n,p:[1.0,y+h/2,.35]});
 let h=opt.fill?0:bunBottom(type,y,add);if(bread&&opt.explode)mark(bread+' (bas)',h);y+=h+gap;
 list.forEach((x,k)=>{if(floors.length&&k===half){add(memo('mid',()=>puck(1.0,.17,.45,0,0,72)),T(0,y,0),M.bun(BUN[type][1],BUN[type][1]));mark(floors[0],.17);y+=.16+gap}x.l[2](y,add);mark(x.n,x.l[1]);y+=x.l[1]+gap});
 if(floors.length&&!list.length){add(memo('mid',()=>puck(1.0,.17,.45,0,0,72)),T(0,y+.02,0),M.bun(BUN[type][1],BUN[type][1]));mark(floors[0],.17);y+=.2+gap}
 if(opt.fill)return {objs,height:y};
 /* sans garniture, le chapeau reste entrouvert */
 if(!list.length&&!floors.length&&!opt.explode)y+=.12;
 h=bunTop(type,y,add);if(bread)mark(bread,h*.6);y+=h;
 const pitch=opt.explode?.26:.32,half_=Math.max(1.72,y*.5*Math.cos(pitch)+1.75*Math.sin(pitch)+.16);
 return {objs,labels,at:[0,y*.44,0],dist:half_/Math.tan(.21)*(opt.explode?1.04:1),fov:.42,pitch,yaw:.0,shadow:Math.max(2.4,y*.9),bg:['#764828','#231106']};
}
scenes.burger=burger;

/* vue en couches : chaque ingrédient monte d'un étage, la base reste en bas */
R3D.explode=(sc,groups,gap,base)=>{
 const labels=[];let lvl=0;
 if(base)labels.push({n:base,p:[base.r||1.2,.05,.2]});
 for(const g of groups){const objs=sc.objs.slice(g.from,g.to);if(!objs.length)continue;lvl++;
  for(const o of objs){const M=o.t.M.slice();M[13]+=lvl*gap;o.t={M,N:o.t.N,s:o.t.s}}
  labels.push({n:g.n,p:[g.r||1.0,lvl*gap+(g.h||.12),.2]})}
 if(base)labels[0]={n:base.n,p:[base.r,.05,.2]};
 const H=lvl*gap+.5,pitch=.36,half=Math.max((base&&base.r||1.5)+.45,H*.5*Math.cos(pitch)+1.7*Math.sin(pitch)+.25);
 return Object.assign(sc,{sharp:1,labels,at:[0,H*.45,0],dist:half/Math.tan(.21)*1.04,fov:.42,pitch,yaw:0,shadow:Math.max(2.4,H)});
};
/* sauce étalée à la cuillère : une nappe mince, irrégulière, avec les traces du dos de la cuillère */
R3D.spread=(add,key,x,y,z,R,c1,c2,seed,r=.12,stretch=1,turn=0)=>add(memo('spr'+[key,R,seed],()=>sheet(a=>R*(1+.22*noise(Math.cos(a)*2.1+seed,Math.sin(a)*2.1,seed)+.09*noise(Math.cos(a)*6,Math.sin(a)*6,seed+3)),
 (px,pz,t,a)=>{const rr=t*R,sw=Math.sin(rr*19-a*2+noise(px*2.3,pz*2.3,seed)*6);return(1-Math.pow(t,6))*(.022+sw*.011*(1-t*.6)+noise(px*4+pz*7,pz*3,seed)*.008)},.005,110,26)),
 T(x,y,z,0,turn,0,stretch,1,1),mat(c1,c2,{k:12,s:2.4,r,sp:.7,w:.35}));
R3D.swipe=(add,key,x,y,z,len,w,c1,c2,seed,a=0,r=.1)=>add(memo('swp'+[key,len,w,seed],()=>tube(t=>[(t-.5)*len,noise(t*9,seed,2)*.012,Math.sin(t*3.6+seed)*len*.09+noise(t*5,seed,7)*.05],
 t=>w*Math.max(.12,Math.pow(Math.sin(Math.PI*(.05+t*.9)),.45))*(1+.3*noise(t*7,seed,4)+.07*noise(t*19,seed,9)),60,18,false,.085)),T(x,y,z,0,a,0),mat(c1,c2,{k:1,q:.55,s:5,b:.7,r,sp:.75,w:.45}));

/* ---------- pizza ---------- */
function pizza(names,opt={}){
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m});
 const fine=names.some(n=>has(n,'pâte à pizza fine','Pâte à pizza fine')),thick=names.some(n=>has(n,'épaisse')),classic=names.some(n=>has(n,'classique'));
 const h=thick?.22:fine?.09:.14,rw=thick?.3:fine?.14:.21,R=1.5;
 if(!opt.fill)add(memo('board',()=>cyl(1.78,1.78,.09,80,.03)),T(0,-.095,0),mat('#be6316','#9c4c0c',{k:2,s:2.2,r:.55,sp:.2}));
 const raw=!classic&&!thick&&!fine&&!names.length;
 const dough=raw?mat('#ffd173','#ffe39d',{s:5,b:.6,r:.7,w:.3}):mat('#fcc057','#c05d00',{k:1,q:classic?.5:.56,s:3.4,b:1.1,r:.55,sp:.25,w:.3});
 if(!opt.fill)add(memo('base'+h+rw,()=>{const p=[[0,0],[R*.6,0],[R-.08,0],[R,h*.45]];for(let i=0;i<=8;i++){const a=i/8*Math.PI;p.push([R-rw/2+Math.cos(a)*rw/2,h*.55+Math.sin(a)*h*.75])}p.push([R-rw-.03,h*.45],[R*.5,h*.45],[0,h*.45]);return lathe(p,110,(c,n,r,y)=>r>R-rw-.02?[noise(c*7,y*4,n*7)*.035,noise(c*11,2,n*11)*h*.28*(y>h*.5?1:0)]:[0,0])}),T(0,0,0),dough);
 const top=h*.45,in_=R-rw-.04;
 const order=n=>has(n,'Sauce tomate','Crème')?1:has(n,'Mozzarella','Emmental','Gorgonzola')?2:has(n,'Roquette','Basilic','Huile','Parmesan','Œuf')?4:3;
 let lift=.01;const groups=[];
 const disc=(key,r,th,m,seed=1,y=0)=>add(memo(key,()=>sheet(a=>r*(1+.035*noise(Math.cos(a)*5+seed,Math.sin(a)*5,0)),(x,z)=>noise(x*4+seed,z*4,2)*.014,th,90,12)),T(0,top+y,0),m);
 names.filter(n=>!has(n,'Pâte')).sort((a,b)=>order(a)-order(b)).forEach((n,idx)=>{
  if(groups.length)groups[groups.length-1].to=objs.length;groups.push({n,from:objs.length,r:1.4});
  const y=top+.03+lift,sc=(c,fn,r=in_-.1)=>spots(n,Math.round(c*1.45),r).forEach(fn),one=(key,fn,p,m,sx=1,sy=1,sz=1,dy=0,rz=0)=>add(memo(key,fn),T(p.x,y+dy,p.z,0,p.a,rz,sx,sy,sz),m),dot=(p,sx,sy,sz,m,dy=0,dx=0,dz=0)=>add(memo('pea',()=>ball(12)),T(p.x+dx,y+dy,p.z+dz,0,p.a,0,sx,sy,sz),m);
  if(has(n,'Sauce tomate')){disc('tomsauce',in_+.03,.02,mat('#b21000','#f53300',{s:5,b:1.4,r:.25,sp:.5}),3,.004);return}
  if(has(n,'Crème')){disc('cream',in_,.02,mat('#ffefc4','#fdf6e0',{s:6,b:.8,r:.25,sp:.45,w:.4}),5,.01);return}
  lift=Math.min(.09,lift+.009);
  if(has(n,'bufala'))sc(7,p=>one('bufala',()=>puck(.25,.09,.6,.3,41,32),p,mat('#fffcf0','#fff2d0',{s:7,b:.6,r:.18,sp:.65,w:.6,e:.1})),in_-.24);
  else if(has(n,'Mozzarella'))sc(14,p=>one('mz'+p.i%4,()=>puck(.22,.05,.6,.55,p.i%4+2,32),p,mat('#fff0b8','#ffa015',{k:1,q:.54,s:6,r:.2,sp:.6,w:.6,e:.08})),in_-.18);
  else if(has(n,'Emmental'))disc('emmelt',in_-.08,.014,mat('#ffe9a6','#ffae27',{k:1,q:.53,s:6,r:.22,sp:.6,w:.5,e:.06}),9,.03),sc(230,p=>add(strand(p.i%5,.3,.026,.045),T(p.x,y+p.r*.02,p.z,0,p.a,0),mat('#ffd35a','#ffad15',{r:.3,sp:.5,w:.5})));
  else if(has(n,'Parmesan'))sc(55,p=>one('parm'+p.i%3,()=>sheet(a=>.08*(1+.5*noise(Math.cos(a)*2+p.i%3,Math.sin(a)*2,0)),(x,z)=>x*x*4,.012,14,2),p,mat('#ffeaa1','#fff4cc',{r:.3,sp:.45,w:.5}),1,1,1,.03));
  else if(has(n,'Chèvre'))sc(8,p=>{slice(add,'chev',p.x,y-.02,p.z,p.a,.2,.09,mat('#fffdf6','#f9ecc1',{s:8,b:1,r:.35,sp:.4,w:.4}));ring(add,p.x,y+.02,p.z,p.a,.19,.028,mat('#f4e094','#e3b64c',{s:12,b:2,r:.5}),'chevrim',0)},in_-.2);
  else if(has(n,'Gorgonzola'))sc(11,p=>{one('gorg'+p.i%3,()=>ball(20,bumpy(.14,3,p.i%3)),p,mat('#fbf1c1','#518a93',{k:1,q:.56,s:11,b:2,r:.35,sp:.4,w:.4}),.17,.07,.14)},in_-.18);
  else if(has(n,'Jambon'))sc(10,p=>one('ham'+p.i%3,()=>sheet(a=>.27*(1+.25*noise(Math.cos(a)*2+p.i%3,Math.sin(a)*2,3)),(x,z,t,a)=>Math.sin(x*14+p.i%3)*.035*t+.01,.022,40,8),p,mat('#e6374a','#f57a7a',{s:5,b:1.2,r:.35,sp:.4,w:.4}),1,1,1,.02),in_-.2);
  else if(has(n,'Pepperoni'))sc(15,p=>{const m=mat('#a81000','#f5440f',{k:1,q:.54,s:11,b:1,r:.2,sp:.65,w:.3});one('pep',()=>puck(.19,.04,.6,.08,7,36),p,m);ring(add,p.x,y+.035,p.z,p.a,.17,.018,mat('#820d00','#b81800',{r:.25,sp:.6}),'peprim',.02)},in_-.15);
  else if(has(n,'Chorizo'))sc(13,p=>slice(add,'chor',p.x,y,p.z,p.a,.16,.065,mat('#c62d00','#ffc795',{k:1,q:.62,s:13,b:.8,r:.22,sp:.6}),.07),in_-.13);
  else if(has(n,'Lardons'))sc(30,p=>one('lard',()=>rbox(.19,.085,.09,.028),p,mat('#c01f04','#ffbb9d',{k:2,s:6,r:.25,sp:.55,w:.3}),1,1,1,.025));
  else if(has(n,'Poulet'))sc(14,p=>one('chick'+p.i%3,()=>ball(22,bumpy(.16,2,p.i%3+4)),p,mat('#fed68c','#bf6c09',{k:1,q:.54,s:5,b:1.6,r:.4,sp:.35,w:.3}),.18,.08,.11,.03),in_-.15);
  else if(has(n,'hachée'))sc(44,p=>one('mince'+p.i%4,()=>ball(14,bumpy(.3,2.5,p.i%4)),p,mat('#792903','#401400',{s:14,b:2.5,r:.45,sp:.35}),.09,.06,.08,.02));
  else if(has(n,'Thon'))sc(24,p=>one('tuna'+p.i%3,()=>ball(14,bumpy(.3,3,p.i%3+9)),p,mat('#e7a67a','#c1754b',{s:9,b:3,r:.4,sp:.4,w:.3}),.14,.055,.09,.02));
  else if(has(n,'noires','vertes'))sc(17,p=>{ring(add,p.x,y+.035,p.z,p.a,.075,.036,has(n,'noires')?mat('#1f0c1f','#32162f',{r:.15,sp:.75}):mat('#7d9c00','#a4bf0b',{r:.18,sp:.7,w:.4}),'olive'+has(n,'noires'),.15)});
  else if(has(n,'Champignons'))sc(12,p=>{const m=mat('#dc9b4b','#fbdba1',{k:1,q:.4,s:5,r:.3,sp:.45,w:.3});add(memo('cap',()=>sheet(a=>Math.sin(a)>0?.26:.26*.3/Math.max(.3,Math.abs(Math.sin(a))+.05),()=>0,.075,40,3)),T(p.x,y,p.z,0,p.a,0,.82,.7,.82),m);add(memo('stem',()=>rbox(.11,.07,.2,.03)),T(p.x-Math.sin(p.a)*.08,y+.025,p.z-Math.cos(p.a)*.08,0,p.a,0),mat('#fce2aa','#f1c97d',{r:.4}))},in_-.17);
  else if(has(n,'Oignons'))sc(16,p=>add(memo('arc',()=>tube(t=>[Math.cos(t*2.6)*.17,Math.sin(t*5)*.012,Math.sin(t*2.6)*.17],t=>.008+Math.sin(Math.PI*t)*.022,24,8)),T(p.x,y+.03,p.z,0,p.a,0),mat('#9d0765','#e395cd',{s:10,r:.2,sp:.6,w:.5})),in_-.15);
  else if(has(n,'Poivrons'))sc(20,p=>add(memo('pepper',()=>tube(t=>[Math.cos(t*2.1)*.2-.1,Math.sin(t*3.1)*.02,Math.sin(t*2.1)*.2-.1],t=>.022+Math.sin(Math.PI*t)*.018,20,9)),T(p.x,y+.035,p.z,0,p.a,0),[mat('#118b05',undefined,{r:.15,sp:.75}),mat('#cc0c00',undefined,{r:.15,sp:.75}),mat('#f0a400',undefined,{r:.15,sp:.75})][p.i%3]));
  else if(has(n,'cerises'))sc(10,p=>{one('cherry',()=>lathe([[0,0],[.85,0],[1,.35],[.86,.72],[.45,.95],[0,1]],36),p,mat('#b80d00','#f41a00',{s:4,r:.14,sp:.75,w:.4}),.16,.11,.16);add(memo('cher_in',()=>cyl(.12,.12,.012,32,.004)),T(p.x,y+.108,p.z),mat('#ff3815','#ffb059',{k:1,q:.55,s:14,r:.2,sp:.6,w:.4}))},in_-.17);
  else if(has(n,'Jalapeños'))sc(13,p=>{ring(add,p.x,y+.04,p.z,p.a,.11,.038,mat('#208b03','#43ae10',{s:8,r:.2,sp:.6}),'jal2');for(let k=0;k<3;k++)dot(p,.022,.014,.022,mat('#fdf2b7'),.045,Math.cos(k*2.1+p.a)*.04,Math.sin(k*2.1+p.a)*.04)});
  else if(has(n,'Ananas'))sc(16,p=>one('pine',()=>sheet(a=>.17/(Math.abs(Math.cos(a*1.5))*.5+.72),()=>0,.085,36,2),p,mat('#ffc414','#ffde5c',{s:11,b:1.2,r:.22,sp:.55,w:.6})));
  else if(has(n,'Cornichons'))sc(12,p=>slice(add,'pk2',p.x,y,p.z,p.a,.16,.045,mat('#3f7903','#c3de34',{k:5,q:.16,r:.18,sp:.65}),.05),in_-.13);
  else if(has(n,'Roquette'))sc(26,p=>{add(leaf(p.i%4+20,.24,.08),T(p.x,y+.04+p.r*.06,p.z,0,p.a,0,1,1,.36),mat('#1d7201','#4aa713',{s:6,b:.4,r:.45,sp:.3,w:.5}))});
  else if(has(n,'Basilic'))sc(9,p=>add(leaf(p.i%4,.22,.1),T(p.x,y+.045,p.z,0,p.a,0),M.basil),in_-.18);
  else if(has(n,'Maïs'))sc(48,p=>one('corn',()=>rbox(.075,.055,.065,.025),p,mat('#ffc20a','#ffd63c',{r:.18,sp:.65,w:.5}),1,1,1,.01));
  else if(has(n,'Œuf')){add(memo('pzegg',()=>sheet(a=>.46+.14*noise(Math.cos(a)*2,Math.sin(a)*2,7),()=>0,.04,56,8)),T(0,y+.02,0),M.white);add(memo('yolkb',()=>ball(32)),T(.03,y+.06,.02,0,0,0,.17,.095,.17),M.yolk)}
  else if(has(n,'Ail'))sc(20,p=>one('garl',()=>sheet(a=>.07*(1+.5*Math.cos(a))*.75,()=>0,.018,20,2),p,mat('#fff0bd','#f8d67c',{k:1,q:.55,s:12,r:.3,sp:.45,w:.5}),1,1,1,.035));
  else if(has(n,'Huile')){[-.75,-.25,.3,.78].forEach((z,i)=>add(memo('oil'+i,()=>tube(t=>[(t-.5)*(2.2-Math.abs(z)),Math.sin(t*9)*.005,z+Math.sin(t*11+i)*.14],.018,60,6)),T(0,y+.07,0),mat('#ec3a00','#ff7a14',{r:.06,sp:1,w:.6})));sc(34,p=>dot(p,.025,.012,.018,mat('#a80800'),.07))}
 });
 if(groups.length)groups[groups.length-1].to=objs.length;
 const out={objs,at:[0,.02,0],dist:7.7,fov:.45,pitch:.98,shadow:2.1,bg:['#693917','#291305'],light:[-.6,.75,.35],ao:.07};
 return opt.explode?R3D.explode(out,groups,.42,{n:names.find(n=>has(n,'Pâte'))||'La base',r:1.55}):out;
}
scenes.pizza=pizza;

/* crème pochée à la douille étoilée : un boudin cannelé qui monte en spirale jusqu'à la pointe */
R3D.piped=()=>{const P=[],I=[],len=300,sides=80,turns=2.3,TAU=R3D.TAU;
 const path=t=>{const a=t*TAU*turns,R=.6*Math.pow(1-t,1.05),lean=Math.pow(Math.max(0,t-.86)/.14,2);return[Math.cos(a)*R+lean*.2,.22+t*1.12+Math.pow(t,3)*.22-lean*.05,Math.sin(a)*R]};
 for(let k=0;k<=len;k++){const t=k/len,p=path(t),q=path(Math.min(1,t+.002)),o=path(Math.max(0,t-.002));
  let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2];const l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
  const a=t*TAU*turns;let ux=Math.cos(a),uy=0,uz=Math.sin(a);const d=ux*tx+uz*tz;ux-=d*tx;uy-=d*ty;uz-=d*tz;const m=Math.hypot(ux,uy,uz)||1;ux/=m;uy/=m;uz/=m;
  const vx=ty*uz-tz*uy,vy=tz*ux-tx*uz,vz=tx*uy-ty*ux;
  const R=(.43*Math.pow(1-t,.72)+.008)*Math.min(1,.35+t*14);
  for(let s=0;s<sides;s++){const f=s/sides*TAU,w=.7+.46*Math.pow(Math.abs(Math.cos(f*3.5+t*13)),1.15),c=Math.cos(f)*R*w,e=Math.sin(f)*R*w;
   P.push(p[0]+ux*c+vx*e,p[1]+uy*c+vy*e,p[2]+uz*c+vz*e)}}
 for(let r=0;r<len;r++)for(let c=0;c<sides;c++){const a=r*sides+c,b=r*sides+(c+1)%sides,d=a+sides,e=b+sides;I.push(a,b,d,b,e,d)}
 for(let s=1;s<sides-1;s++){I.push(0,s+1,s);const z=len*sides;I.push(z,z+s,z+s+1)}
 return R3D.mesh(P,I);
};
R3D.CREAM=()=>R3D.mat('#ffe9ba','#fff4da',{s:7,b:.3,r:.7,sp:.14,w:.5,e:.09});

/* ---------- crêpe ---------- */
function table(add,y,c1,c2){add(memo('table',()=>rbox(9,.3,9,.02,2)),T(0,y-.16,0),mat(c1,c2,{k:11,r:.45,sp:.22}))}
function crepe(names,opt={}){
 const groups=[];
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m});
 const sar=names.some(n=>has(n,'sarrasin')),fro=names.some(n=>has(n,'froment'));
 table(add,-.2,'#693917','#3d1e08');
 add(memo('cplate2',()=>lathe([[0,0],[1.3,0],[1.5,.03],[1.88,.14],[1.95,.19],[1.87,.21],[1.55,.11],[1.42,.085],[0,.085]],110)),T(0,-.1,0),mat('#f4f1ea','#ece5d7',{s:3,r:.14,sp:.6}));
 add(memo('crepe2',()=>sheet(a=>1.56*(1+.03*noise(Math.cos(a)*5,Math.sin(a)*5,3)+.012*noise(Math.cos(a)*19,Math.sin(a)*19,7)),(x,z,t,a)=>noise(x*2.5,z*2.5,1)*.024+noise(x*9,z*9,4)*.006+Math.pow(t,7)*(.06+Math.sin(a*7)*.022+noise(Math.cos(a)*9,Math.sin(a)*9,2)*.03),.03,180,34)),T(0,.008,0),
  sar?mat('#cb8a48','#592a08',{k:10,q:1.56,b:.55,s:6,r:.55,sp:.22}):fro?mat('#ffc652','#b14d00',{k:10,q:1.56,b:.5,s:6,r:.45,sp:.34,w:.35}):mat('#ffd674','#cf6b02',{k:10,q:1.56,b:.5,s:6,r:.5,sp:.28,w:.35}));
 const order=n=>has(n,'Beurre fondu','Sucre','chocolat','Caramel','Miel','Sirop','Confiture','marrons','cacahuète','Marmelade','Lait','Yaourt','Jus')&&!has(n,'glace')?1:has(n,'Chantilly','glace')?3:has(n,'Vermicelles','Cannelle','sel','Piment','menthe')?4:2;
 const base=.07;let lift=0,scoops=0;
 const sauceM=(a,b,r=.07,sp=.85)=>mat(a,b,{s:3,r,sp,w:.35});
 const SPREAD=[['Pâte à tartiner','#441800','#662604',.2],['noir','#1e0900','#3f1700',.08],['blanc','#ffe7a9','#fff3d6',.14],['Caramel','#9f4c00','#db7c00',.07],['marrons','#7c3a0e','#a05821',.4],['cacahuète','#b76800','#ea9615',.25],['Confiture','#7e0017','#bc0020',.06],['Marmelade','#cc5a00','#fe8b00',.07],['Yaourt','#f8f6ee','#fffdf8',.2]];
 const spreads=names.filter(n=>SPREAD.some(([w])=>has(n,w)));
 const spread=(n,k)=>{const [,c1,c2,r]=SPREAD.find(([w])=>has(n,w)),N=spreads.length;
  /* une seule pâte : au centre ; plusieurs : chacune sa part de la crêpe */
  const ang=k/N*TAU+.6,d=N>1?.52:0,R=N>1?Math.max(.62,1.12-N*.12):1.18,x=Math.cos(ang)*d,z=Math.sin(ang)*d;
  add(memo('spread'+n+N+k,()=>sheet(a=>R*(1+.13*noise(Math.cos(a)*2.3,Math.sin(a)*2.3,k*5+n.length)+.05*noise(Math.cos(a)*7,Math.sin(a)*7,k+2)),
    (px,pz,t,a)=>{const rr=t*R,swirl=Math.sin(rr*15-a*2+noise(px*2.1,pz*2.1,k)*7),knife=noise(px*3+pz*9,pz*2,k+4);return (1-Math.pow(t,9))*(.03+swirl*.017*(1-t*.5)+knife*.012)},.006,150,38)),T(x,base+.012+k*.006,z),mat(c1,c2,{k:12,s:2.2,r,sp:r<.3?.8:.35,w:.3,b:r>.22?1.2:0}))};
 const drizzle=(key,m,off,th=.035)=>add(memo('dz'+key,()=>{const r=rnd(key),ph=r()*6,loops=4.5+r()*2;return tube(t=>{const u=t*2-1,w=Math.sqrt(Math.max(.12,1-u*u*.82));return[u*1.12+Math.cos(t*loops*TAU)*.2,noise(t*30,off,1)*.008,Math.sin(t*loops*TAU)*.9*w+Math.sin(t*5+ph)*.12+off]},t=>th*(.7+.5*noise(t*30,ph,2))*Math.min(1,Math.min(t,1-t)*14+.3),520,8,false,.55)}),T(0,base+.008+Math.abs(off)*.05,0,0,off*5,0),m);
 const blob=(key,x,z,r,m,th=.06)=>add(memo('bl'+key,()=>sheet(a=>r*(1+.28*noise(Math.cos(a)*2.4,Math.sin(a)*2.4,key.length+r*7)),(a,b,t)=>(1-t*t)*th+noise(a*6,b*6,3)*.014,.02,70,10)),T(x,base,z),m);
 names.filter(n=>!has(n,'Crêpe au')).sort((a,b)=>order(a)-order(b)).forEach(n=>{
  if(groups.length)groups[groups.length-1].to=objs.length;groups.push({n,from:objs.length,r:1.3});
  const y=base+.02+lift,sc=(c,fn,r=1.1)=>spots(n,Math.round(c*1.25),r).forEach(fn),one=(key,fn,p,m,sx=1,sy=1,sz=1,dy=0,rz=0)=>add(memo(key,fn),T(p.x,y+dy,p.z,0,p.a,rz,sx,sy,sz),m),dot=(p,sx,sy,sz,m,dy=0)=>add(memo('pea',()=>ball(12)),T(p.x,y+dy,p.z,0,p.a,0,sx,sy,sz),m);
  if(order(n)>1)lift=Math.min(.13,lift+.015);
  if(spreads.includes(n))spread(n,spreads.indexOf(n));
  else if(has(n,'Miel'))drizzle('honey',sauceM('#d98e00','#ffb61c',.04,1),.07,.033);
  else if(has(n,'érable'))drizzle('maple',sauceM('#702c00','#a84b00',.04,1),.2,.033);
  else if(has(n,'Lait concentré'))drizzle('milk',sauceM('#fff5d6','#fffaea'),-.18,.03);
  else if(has(n,'Chantilly'))[[.05,-.05,.6],[-.82,-.5,.36],[.84,.5,.36]].forEach(([x,z,r],k)=>{add(memo('piped',R3D.piped),T(x,y+.01,z,0,k*2.1+.4,0,r,r,r),R3D.CREAM())});
  else if(has(n,'Fraises'))sc(11,p=>{const tilt=1.25;add(memo('straw',()=>lathe([[0,0],[.3,.06],[.62,.32],[.86,.66],[.82,.93],[.55,1.08],[0,1.02]],30)),T(p.x,y+.14,p.z,tilt,p.a,0,.19,.3,.19),mat('#ca0009','#ff5a4a',{k:1,q:.6,s:9,b:1.2,r:.16,sp:.75,w:.4}));
    for(let k=0;k<5;k++){const a=k*1.256;add(leaf(2,.09,.02),T(p.x+Math.sin(p.a)*.29+Math.cos(a)*.05,y+.24,p.z+Math.cos(p.a)*.29+Math.sin(a)*.05,0,a,0,1,1,.45),mat('#248e07','#41b515',{r:.5,w:.4}))}},1.05);
  else if(has(n,'banane'))sc(11,p=>{slice(add,'ban',p.x,y,p.z,p.a,.2,.085,mat('#fbc83d','#ffe89d',{k:5,q:.2,r:.22,sp:.55,w:.7}),.1)},1.08);
  else if(has(n,'Myrtilles'))sc(24,p=>{dot(p,.11,.1,.11,mat('#111c63','#394ab1',{s:9,r:.3,sp:.45,w:.25}),.08);add(memo('crown',()=>tube(t=>[Math.cos(t*TAU)*.03,0,Math.sin(t*TAU)*.03],.01,14,6,true)),T(p.x,y+.182,p.z),mat('#091141'))});
  else if(has(n,'Framboises'))sc(13,p=>{const m=mat('#d00047','#ff2964',{r:.18,sp:.7,w:.5});for(const [ring_,cnt,hh,rr] of [[0,8,.06,.105],[1,7,.12,.085],[2,4,.17,.045]])for(let k=0;k<cnt;k++){const a=k/cnt*TAU+ring_;add(memo('pea',()=>ball(12)),T(p.x+Math.cos(a)*rr,y+hh,p.z+Math.sin(a)*rr,0,0,0,.052,.05,.052),m)}},1.05);
  else if(has(n,'Pommes'))sc(12,p=>add(memo('apple',()=>tube(t=>[Math.cos(t*2.2-1.1)*.34-.26,0,Math.sin(t*2.2-1.1)*.34],t=>.012+Math.sin(Math.PI*t)*.1,26,10,false,.5)),T(p.x,y+.04+p.r*.03,p.z,0,p.a,0),mat('#c86b00','#ffc03d',{k:1,q:.45,s:5,r:.1,sp:.85,w:.4})),1.0);
  else if(has(n,'glace')){const v=has(n,'vanille'),x=v?-.55:.55,z=v?.35:-.1,m=v?mat('#ffe08a','#ffefb8',{k:1,q:.66,s:14,b:2.4,r:.4,sp:.4,w:.6,e:.06}):mat('#662808','#401502',{s:9,b:2.4,r:.38,sp:.45,w:.3});
    add(memo('scoop'+v,()=>ball(48,(c,n2,r,h)=>{const k=noise(c*r*4+(v?0:7),h*4,n2*r*4)*.09;return[r*k,0]})),T(x,y+.33,z,0,0,0,.45,.4,.45),m);
    add(memo('frill'+v,()=>tube(t=>[Math.cos(t*TAU)*.42,noise(Math.cos(t*TAU)*5,Math.sin(t*TAU)*5,v?1:4)*.05,Math.sin(t*TAU)*.42],t=>.075+noise(t*24,v?2:5,0)*.035,80,9,true)),T(x,y+.14,z),m)}
  else if(has(n,'Sucre'))sc(420,p=>add(memo('crystal',()=>rbox(.028,.02,.028,.006,1)),T(p.x,y+.005+p.r*.015,p.z,p.r,p.a,p.r),mat('#ffffff','#f2f6ff',{r:.08,sp:1,w:.6})),1.38);
  else if(has(n,'citron')){const x=.95,z=-.75;add(memo('lemonS',()=>cyl(.4,.4,.11,60,.03)),T(x,y+.05,z,.16,.3,.1),mat('#f2c400','#fff29a',{k:6,q:.4,r:.14,sp:.7,w:.6}));sc(14,p=>dot(p,.035,.016,.035,mat('#fff6b0',undefined,{r:.02,sp:1,w:.8}),.01))}
  else if(has(n,'Beurre fondu')){blob('melt',.1,.1,.72,mat('#ffbf0d','#ffd344',{s:3,r:.04,sp:1,w:.6}),.02);add(memo('butter',()=>rbox(.42,.16,.34,.05)),T(.08,y+.08,.08,.03,.5,0),mat('#ffe27a','#ffecA0',{s:4,r:.25,sp:.5,w:.6}))}
  else if(has(n,'Noisettes'))sc(36,p=>one('hazel'+p.i%4,()=>ball(14,bumpy(.3,2,p.i%4)),p,p.i%3?mat('#f8c06a','#e59b3a',{r:.4,sp:.35}):mat('#9d4003','#bf590d',{s:12,r:.35,sp:.4}),.08,.065,.075,.05));
  else if(has(n,'Amandes'))sc(36,p=>one('almond',()=>sheet(a=>.16/Math.sqrt(Math.cos(a)**2*.5+Math.sin(a)**2*3.4)*.75,()=>0,.028,30,3),p,mat('#ffe5a9','#f6b858',{k:1,q:.55,s:8,r:.35,sp:.4,w:.5}),1,1,1,.035,(p.r-.5)*.5));
  else if(has(n,'coco'))sc(260,p=>add(memo('coco'+p.i%4,()=>tube(t=>[(t-.5)*.11,Math.sin(t*3)*.015,Math.sin(t*4+p.i%4)*.014],.008,6,5)),T(p.x,y+.01+p.r*.03,p.z,0,p.a,0),mat('#fffefa','#f7f2e1',{r:.45,sp:.3,w:.6})),1.3);
  else if(has(n,'biscuits'))sc(32,p=>one('crumb'+p.i%5,()=>ball(10,bumpy(.45,1.7,p.i%5+3)),p,p.i%4?mat('#d97e13','#f8a838',{s:14,b:2.5,r:.55}):mat('#421a04','#602f03',{s:14,b:2.5,r:.55}),.11,.065,.09,.04,(p.r-.5)*.8));
  else if(has(n,'Guimauves'))sc(17,p=>add(memo('marsh',()=>cyl(.11,.11,.17,28,.05)),T(p.x,y+.01+p.r*.03,p.z,(p.r-.5)*.5,p.a,(p.i%3-1)*.25),p.i%2?mat('#ff9cbc','#ffb4cc',{r:.6,sp:.2,w:.6}):mat('#fffaf8','#f6eeea',{r:.6,sp:.2,w:.6})),1.05);
  else if(has(n,'Vermicelles'))sc(190,p=>add(memo('sprinkle',()=>tube(t=>[(t-.5)*.11,0,0],.017,3,7)),T(p.x,y+.02+p.r*.04,p.z,0,p.a,(p.r-.5)*.4),mat(['#ff0956','#00a8f2','#ffc800','#1fd014','#8631ff','#ff6a10'][p.i%6],undefined,{r:.2,sp:.6})),1.2);
  else if(has(n,'Cannelle'))sc(700,p=>add(memo('pea',()=>ball(12)),T(p.x+(p.r-.5)*.08,y,p.z,0,0,0,.016,.008,.016),mat('#943a00',undefined,{r:.8,sp:.1})),1.35);
  else if(has(n,'menthe'))[[-.1,-.15,0],[.16,-.05,1.9],[-.02,.14,4],[-.85,.6,2.6],[.9,.55,5]].forEach(([x,z,a],i)=>add(leaf(i,.24,.09),T(x,y+(i<3?.2:.06),z,0,a,0),mat('#0d9c1e','#2bc232',{s:9,b:1.4,r:.35,sp:.45,w:.5})));
  else if(has(n,'Gingembre'))sc(30,p=>one('ginger',()=>rbox(.11,.09,.11,.028),p,mat('#ffac01','#ffc84a',{s:10,b:1.5,r:.1,sp:.85,w:.7}),1,1,1,.05,(p.r-.5)*.5));
  else if(has(n,'Piment'))sc(70,p=>one('flake',()=>rbox(.06,.016,.038,.006,1),p,mat('#c80c00','#fa2300',{r:.25,sp:.55,w:.4}),1,1,1,.02,(p.r-.5)*.8),1.25);
  else if(has(n,'sel'))sc(90,p=>add(memo('salt',()=>rbox(.036,.03,.036,.005,1)),T(p.x,y+.025+p.r*.02,p.z,p.r*2,p.a,p.r*2),mat('#ffffff','#e8f0ff',{r:.05,sp:1,w:.6})),1.25);
 });
 if(groups.length)groups[groups.length-1].to=objs.length;
 const out={objs,at:[0,.05,0],dist:8.3,fov:.45,pitch:.95,shadow:2.3,bg:['#9a5922','#411e09'],light:[-.6,.75,.35],ao:.07};
 return opt.explode?R3D.explode(out,groups,.45,{n:names.find(n=>has(n,'Crêpe au'))||'La base',r:1.7}):out;
}
scenes.crepe=crepe;
})();
/* ===== chambre, maison et jardin en relief ===== */
(()=>{
'use strict';
const {lathe,puck,ball,sheet,tube,rbox,cyl,model:T,mat,noise,rnd,has,TAU,memo,scenes}=R3D;
const M=(c,o={})=>mat(c,o.c2||c,{r:.6,sp:.18,s:6,...o});
const wood=(c,c2)=>mat(c,c2,{k:2,s:5,r:.4,sp:.3});
const cloth=c=>mat(c,c,{k:7,s:30,b:.5,r:.85,sp:.06,w:.35});
const gloss=c=>M(c,{r:.18,sp:.65});
const metal=c=>M(c,{r:.25,sp:.9});
const glow=(c,e=.9)=>M(c,{e,r:.4});
const WOOD=wood('#b57c45','#996333'),DARK=wood('#644029','#482f1e'),LIGHT=wood('#d3ab76','#be925e');
/* un meuble est une petite liste de pièces dans son propre repère */
function group(add,x,y,z,ry,s=1){
 const c=Math.cos(ry),n=Math.sin(ry);
 const at=(mesh,px,py,pz,m,rx=0,r2=0,rz=0,sx=1,sy=1,sz=1)=>add(mesh,T(x+(px*c+pz*n)*s,y+py*s,z+(-px*n+pz*c)*s,rx,ry+r2,rz,sx*s,sy*s,sz*s),m);
 const g={
  box:(w,h,d,px,py,pz,m,r=.03,rx=0,r2=0,rz=0)=>at(memo('b'+[w,h,d,r],()=>rbox(w,h,d,r,4)),px,py+h/2,pz,m,rx,r2,rz),
  cyl:(r1,r2,h,px,py,pz,m,rx=0,rz=0)=>at(memo('c'+[r1,r2,h],()=>cyl(r1,r2,h,32,Math.min(.02,h*.3,r2*.6,r1*.6))),px,py,pz,m,rx,0,rz),
  ball:(sx,sy,sz,px,py,pz,m,rz=0)=>at(memo('ball24',()=>ball(24)),px,py,pz,m,0,0,rz,sx,sy,sz),
  tube:(key,path,r,m,len=30,px=0,py=0,pz=0)=>at(memo('t'+key,()=>tube(path,r,len,10)),px,py,pz,m),
  mesh:at,
  line:(a,b,r,m)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d);at(memo('l'+[r,l.toFixed(3)],()=>cyl(r,r,l,14,r*.3)),a[0],a[1],a[2],m,Math.atan2(Math.hypot(d[0],d[2]),d[1]),Math.atan2(d[0],d[2]))},
  legs:(w,d,h,m=DARK,r=.035)=>{for(const i of [-1,1])for(const j of [-1,1])g.cyl(r*.7,r,h,i*w/2,0,j*d/2,m)}
 };
 return g;
}
/* ---------- les meubles ---------- */
const sofa=(g,w,col,col2)=>{g.legs(w-.15,.55,.1);g.box(w,.22,.72,0,.1,0,cloth(col2),.08);
 const n=Math.max(1,Math.round((w-.3)/.55)),cw=(w-.3)/n;for(let i=0;i<n;i++){const x=-(w-.3)/2+cw*(i+.5);g.box(cw-.02,.17,.52,x,.3,.08,cloth(col),.075);g.box(cw-.03,.42,.2,x,.4,-.2,cloth(col),.09,-.14)}
 g.box(w,.48,.16,0,.2,-.32,cloth(col2),.07);for(const i of [-1,1]){g.box(.17,.34,.74,i*(w/2-.06),.18,0,cloth(col2),.08)}
 g.box(.3,.28,.11,-w/2+.34,.47,-.06,cloth('#cc8b42'),.055,-.25,.25)};
const bed=(g,w,frame,cover,king)=>{g.legs(w,1.7,.12,frame,.05);g.box(w+.1,.2,1.85,0,.1,0,frame,.05);g.box(w,.2,1.76,0,.28,.02,M('#f6f3ee',{r:.8}),.08);
 g.box(w+.06,.14,1.18,0,.4,.33,cloth(cover),.065);g.box(w+.07,.035,.2,0,.52,-.2,cloth('#f7f4ee'),.017);
 const np=w>1?2:1,pw=(w-.2)/np;for(let i=0;i<np;i++)g.box(pw-.06,.15,.34,-(w-.2)/2+pw*(i+.5),.47,-.62,cloth('#ffffff'),.07,-.12);
 g.box(w+.18,king?1.1:.8,.13,0,.1,-.93,frame,.06);if(king){for(let i=-2;i<=2;i++)g.box((w)/5-.03,.55,.06,i*w/5,.55,-.85,cloth('#78433c'),.03);g.ball(.08,.08,.05,0,1.25,-.93,metal('#ffc225'))}
 g.box(w+.08,.04,.34,0,.53,.65,cloth('#ffffff'),.018)};
const chairOffice=(g,col,h,accent)=>{for(let i=0;i<5;i++){const a=i/5*TAU;g.line([0,.1,0],[Math.cos(a)*.27,.05,Math.sin(a)*.27],.026,M('#23232c'));g.ball(.045,.045,.045,Math.cos(a)*.27,.04,Math.sin(a)*.27,gloss('#17171d'))}
 g.cyl(.035,.035,.3,0,.08,0,metal('#c8ccd4'));g.box(.48,.12,.46,0,.38,0,cloth(col),.055);g.box(.44,h,.11,0,.52,-.23,cloth(col),.055,-.09);
 if(accent){for(const i of [-1,1]){g.box(.07,h-.08,.14,i*.2,.56,-.21,gloss(accent),.03,-.09);g.box(.08,.05,.32,i*.28,.6,0,M('#1c1c24'),.022);g.cyl(.022,.022,.14,i*.28,.46,.02,M('#2a2a34'))}g.box(.24,.14,.06,0,.5+h-.12,-.16-h*.07,cloth(accent),.03,-.09)}};
const armchair=(g,col,col2,leg=DARK)=>{g.legs(.55,.55,.12,leg);g.box(.72,.22,.7,0,.12,0,cloth(col2),.08);g.box(.46,.14,.5,0,.32,.06,cloth(col),.065);g.box(.72,.6,.18,0,.22,-.3,cloth(col2),.085,-.12);g.box(.44,.38,.12,0,.42,-.19,cloth(col),.058,-.14);for(const i of [-1,1])g.box(.15,.34,.7,i*.3,.22,0,cloth(col2),.07)};
const chairSimple=(g,col,seat)=>{g.legs(.34,.34,.4,col,.028);g.box(.42,.06,.42,0,.4,0,col,.025);g.box(.34,.05,.34,0,.45,.01,cloth(seat),.024);for(const i of [-1,1])g.cyl(.025,.025,.42,i*.17,.44,-.18,col);g.box(.42,.18,.045,0,.68,-.19,col,.02)};
const table=(g,w,d,h,m=WOOD,legs=DARK)=>{g.legs(w-.16,d-.14,h,legs,.04);g.box(w,.07,d,0,h,0,m,.025)};
const monitor=(g,x,y,w,h,col)=>{g.box(.22,.02,.14,x,y,0,M('#1c1c24'),.008);g.box(.04,.12,.03,x,y,0,M('#2a2a34'),.01);g.box(w,h,.045,x,y+.1,0,gloss('#14141c'),.018);g.box(w-.04,h-.04,.012,x,y+.12,.024,glow(col,.75),.004);
 g.box(w*.35,h*.1,.004,x-w*.16,y+.1+h*.62,.033,glow('#ffffff',.9),.001)};
const books=(g,x,y,z)=>{['#f33021','#137fed','#ffad1d','#2eab53','#893ddd'].forEach((c,i)=>g.box(.045,.2+(i%3)*.03,.14,x+i*.05,y,z,M(c,{r:.45,sp:.3}),.008))};
const desk=(g,w,big)=>{table(g,w,.62,.6,big?M('#2b2b36',{r:.3,sp:.4}):LIGHT,big?metal('#888ea0'):DARK);
 if(big){monitor(g,-.3,.67,.58,.34,'#7a5cff');monitor(g,.32,.67,.5,.3,'#08c2ff');g.box(.5,.035,.17,-.05,.67,.18,gloss('#16161e'),.012);for(let i=0;i<9;i++)g.box(.035,.01,.035,-.23+i*.045,.7,.18,glow(['#ff3b6e','#ffd21e','#1af14b','#2fc4ff','#a06bff'][i%5],.8),.004);g.box(w-.1,.015,.02,0,.62,.3,glow('#01ffea'),.006)}
 else{monitor(g,0,.67,.46,.29,'#0ef3b5');g.box(.34,.03,.13,0,.67,.19,M('#e8e8ee'),.01)}};
const chest=(g,w,h,body,n,knob='#f4b221')=>{g.legs(w-.1,.34,.1);g.box(w,h,.46,0,.1,0,body,.03);const dh=(h-.06)/n;for(let i=0;i<n;i++){g.box(w-.08,dh-.04,.03,0,.15+i*dh,.23,body,.012);g.box(.14,.035,.04,0,.15+i*dh+dh/2-.03,.26,metal(knob),.012)}};
const wardrobe=g=>{g.box(1.0,1.75,.5,0,.04,0,WOOD,.035);g.box(1.08,.09,.55,0,1.76,0,DARK,.025);for(const i of [-1,1]){g.box(.46,1.6,.03,i*.245,.12,.25,LIGHT,.012);g.box(.035,.24,.04,i*.06,.85,.29,metal('#f4b221'),.014)}};
const mirrorStand=(g,lit)=>{g.box(.5,.06,.28,0,0,0,DARK,.02);g.mesh(memo('mframe',()=>cyl(.34,.34,.07,48,.025)),0,.82,-.02,lit?glow('#fff1b8',.95):wood('#df9f38','#ae7016'),Math.PI/2,0,0,1,1,1.9);
 g.mesh(memo('mglass',()=>cyl(.28,.28,.03,48,.008)),0,.82,.045,M('#9cd7fa',{r:.04,sp:1,c2:'#d8f0ff',s:1.6,e:.18}),Math.PI/2,0,0,1,1,1.9);g.line([.09,1.05,.085],[-.07,.82,.085],.014,glow('#ffffff',.9));g.cyl(.035,.035,.22,0,0,-.04,DARK)};
const lampFloor=(g,shade,scale=1)=>{g.cyl(.17,.17,.04,0,0,0,metal('#3a3d4c'));g.cyl(.022,.022,1.15*scale,0,.02,0,metal('#dfa934'));g.cyl(.25,.14,.32,0,1.08*scale,0,glow(shade,.7));g.ball(.07,.07,.07,0,1.1*scale,0,glow('#fff6c8',1.1))};
const plantPot=(g,h,pot='#e15a21')=>{g.cyl(.15,.2,.3,0,0,0,M(pot,{r:.55,sp:.2}));g.cyl(.17,.17,.02,0,.29,0,M('#41230b',{r:.9}));const r=rnd('plant'+h);
 for(let i=0;i<26;i++){const a=i*2.4,t=i/26,len=(.18+r()*.2)*(1-t*.3),y=.3+t*h*.6;g.line([0,.28,0],[Math.cos(a)*len*.55,y,Math.sin(a)*len*.55],.008,M('#27780c'));
  g.mesh(memo('pleaf',()=>sheet(q=>.16*(1-.55*Math.abs(Math.sin(q))),(x,z,u)=>u*u*.04,.008,24,4)),Math.cos(a)*len,y+.02,Math.sin(a)*len,mat(i%3?'#219c14':'#4ec61c','#12780e',{s:5,r:.35,sp:.45,w:.5}),.15,-a,.35+r()*.5)}};
const fridge=(g,w,h)=>{g.box(w,h,.6,0,.02,0,M('#cbd5e4',{r:.25,sp:.8}),.05);if(w>.7){g.box(.014,h-.08,.02,0,.06,.3,M('#6a7280'),.004);for(const i of [-1,1])g.box(.035,.6,.05,i*.07,h*.42,.33,metal('#9aa2b2'),.014);g.box(.2,.28,.02,-w*.27,h*.55,.3,gloss('#182334'),.008)}else{g.box(w-.06,.014,.02,0,h*.66,.3,M('#6a7280'),.004);for(const y of [h*.4,h*.76])g.box(.035,.24,.05,w*.34,y,.33,metal('#9aa2b2'),.014)}};
const tv=(g,w,h)=>{g.box(w*.95,.3,.38,0,.06,0,DARK,.025);g.legs(w*.85,.28,.07);for(const i of [-1,0,1])g.box(w*.28,.2,.02,i*w*.3,.11,.19,LIGHT,.006);g.box(.2,.03,.16,0,.36,0,M('#22222c'),.01);g.box(.05,.1,.04,0,.37,0,M('#22222c'),.012);
 g.box(w,h,.05,0,.45,0,gloss('#0e0e1a'),.018);g.box(w-.05,h-.05,.01,0,.475,.028,M('#172c42',{r:.05,sp:1,e:.12}),.004);g.box(w*.3,h-.08,.004,-w*.22,.49,.034,M('#234361',{r:.05,sp:1,e:.16}),.001)};
const painting=g=>{g.box(.78,.58,.06,0,0,0,wood('#976a3b','#754c25'),.02);g.box(.66,.46,.02,0,.06,.035,M('#ebdfc7',{r:.8}),.006);g.box(.66,.14,.012,0,.06,.05,M('#7d8b78',{r:.8}),.004);g.ball(.07,.07,.012,.17,.37,.052,M('#dd8746',{r:.8}));g.mesh(memo('mtn',()=>cyl(.2,.004,.24,4,.002)),-.08,.21,.05,M('#4d5a68',{r:.8}),0,0,0,1,1,.08)};
const rugM=(g,a,b,c)=>{g.mesh(memo('rug1',()=>puck(1,.03,.4,0,0,72)),0,.005,0,cloth(a),0,0,0,1.05,1,.75);g.mesh(memo('rug1',()=>puck(1,.03,.4,0,0,72)),0,.012,0,cloth(b),0,0,0,.76,1,.54);g.mesh(memo('rug1',()=>puck(1,.03,.4,0,0,72)),0,.019,0,cloth(c),0,0,0,.45,1,.32)};
const basketM=g=>{g.cyl(.22,.26,.45,0,0,0,mat('#d68d2e','#9c5b12',{k:9,s:8,r:.7}));for(let i=0;i<4;i++)g.mesh(memo('wick',()=>tube(t=>[Math.cos(t*TAU),0,Math.sin(t*TAU)],.045,40,6,true)),0,.07+i*.11,0,wood('#e69d3a','#ad6c19'),0,0,0,.235+i*.009,.235,.235+i*.009);g.ball(.21,.1,.21,0,.45,0,cloth('#82a1bb'))};
const teddyM=g=>{const f=cloth('#cf7a26'),l=cloth('#fdd393');g.ball(.2,.23,.18,0,.23,0,f);g.ball(.16,.15,.15,0,.55,0,f);for(const i of [-1,1]){g.ball(.065,.065,.04,i*.12,.69,0,f);g.ball(.035,.035,.02,i*.12,.69,.035,l);g.ball(.07,.14,.07,i*.21,.3,.06,f,i*.5);g.ball(.085,.07,.17,i*.13,.08,.17,f);g.ball(.05,.045,.02,i*.13,.08,.335,l);g.ball(.022,.026,.018,i*.06,.59,.142,gloss('#160b06'))}g.ball(.075,.055,.06,0,.51,.135,l);g.ball(.028,.02,.02,0,.54,.19,gloss('#301202'));g.ball(.11,.13,.05,0,.22,.155,l)};
const headset=g=>{g.box(.3,.05,.22,0,0,0,DARK,.015);g.cyl(.025,.025,.3,0,.04,0,metal('#aab'));g.tube('band',t=>[Math.cos(Math.PI*(1-t))*.19,Math.sin(Math.PI*t)*.2,0],.028,gloss('#1a1a22'),30,0,.34,0);for(const i of [-1,1]){g.mesh(memo('ear',()=>cyl(.11,.11,.09,30,.035)),i*.24,.33,0,gloss('#f60623'),0,0,Math.PI/2);g.ball(.03,.09,.09,i*.15,.33,0,cloth('#22222a'))}};
const mouseM=g=>{g.box(.42,.02,.34,0,0,0,M('#1a1a22',{r:.8}),.008);g.ball(.1,.065,.15,0,.075,0,gloss('#2a2a36'));g.box(.018,.02,.07,0,.13,-.04,glow('#01ffea'),.008)};
const keyboardM=g=>{g.box(.72,.06,.28,0,0,0,gloss('#17171f'),.018);for(let r=0;r<4;r++)for(let i=0;i<12;i++)g.box(.046,.026,.048,-.3+i*.055,.06,-.09+r*.06,glow(['#ff3b6e','#ffd21e','#1af14b','#2fc4ff','#a06bff'][(i+r)%5],.55),.008)};
const consoleM=g=>{g.box(.34,.5,.13,-.14,0,0,gloss('#f2f3f8'),.05);g.box(.035,.44,.15,-.14,.03,0,glow('#2f8cff'),.014);const p=gloss('#f2f3f8');g.box(.26,.07,.15,.24,0,.1,p,.035);for(const i of [-1,1]){g.ball(.07,.045,.085,.24+i*.13,.04,.13,p);g.ball(.022,.018,.022,.24+i*.065,.08,.1,gloss('#1a1a22'))}};
const cushion=g=>{g.mesh(memo('cush',()=>ball(32,(c,n,r,y)=>{const k=Math.pow(Math.abs(c*n),.8)*.3;return[r*k,0]})),0,.14,0,cloth('#cc7e63'),0,0,0,.34,.14,.34);g.ball(.05,.04,.05,0,.28,0,cloth('#fff0f4'))};
/* ---------- chambre : [emplacement, dessin] ---------- */
function bedroomItem(n){
 if(has(n,'Lit simple'))return ['bed',g=>bed(g,.85,WOOD,'#7594b5')];
 if(has(n,'double'))return ['bed',g=>bed(g,1.3,DARK,'#8f9b88')];
 if(has(n,'king'))return ['bed',g=>bed(g,1.5,DARK,'#a8584a',true)];
 if(has(n,'Petit canapé'))return ['sofa',g=>sofa(g,1.05,'#c7a984','#af9270')];
 if(has(n,'Grand canapé'))return ['sofa',g=>sofa(g,1.55,'#75858c','#647379')];
 if(has(n,'Grand miroir'))return ['mirror',g=>mirrorStand(g,false)];
 if(has(n,'Miroir lumineux'))return ['mirror',g=>mirrorStand(g,true)];
 if(has(n,'Lampe design'))return ['lamp',g=>lampFloor(g,'#ffe0a2')];
 if(has(n,'ambiance'))return ['lamp',g=>{g.cyl(.16,.2,.1,0,0,0,DARK);g.ball(.2,.24,.2,0,.3,0,glow('#ff62b0',.85))}];
 if(has(n,'coussin'))return ['floor',cushion];
 if(has(n,'compact'))return ['desk',g=>desk(g,.95,false)];
 if(has(n,'Grand bureau'))return ['desk',g=>desk(g,1.45,true)];
 if(has(n,'chaise de bureau'))return ['chair',g=>chairOffice(g,'#6a7490',.42)];
 if(has(n,'Chaise gaming'))return ['chair',g=>chairOffice(g,'#1c1c26',.7,'#ff0528')];
 if(has(n,'Fauteuil gaming'))return ['chair',g=>chairOffice(g,'#19102a',.85,'#8a46ff')];
 if(has(n,'Petite commode'))return ['chest',g=>chest(g,.62,.52,WOOD,2)];
 if(has(n,'Grande commode'))return ['chest',g=>chest(g,1.15,.72,M('#f3efe4',{r:.3,sp:.4}),3,'#9a6f20')];
 if(has(n,'Tableau'))return ['wall',painting];
 if(has(n,'linge'))return ['floor',basketM];
 if(has(n,'Rideaux'))return ['curtain',null];
 if(has(n,'Télévision'))return ['tv',g=>tv(g,1.25,.72)];
 if(has(n,'Plante'))return ['plant',g=>plantPot(g,1.0)];
 if(has(n,'armoire'))return ['wardrobe',wardrobe];
 if(has(n,'Console'))return ['floor',consoleM];
 if(has(n,'Casque'))return ['small',headset];
 if(has(n,'Souris'))return ['small',mouseM];
 if(has(n,'Clavier'))return ['small',keyboardM];
 if(has(n,'Peluche'))return ['floor',teddyM];
 if(has(n,'tapis'))return ['rug',g=>rugM(g,'#a89a85','#ded1b9','#bfa682')];
 if(has(n,'frigo'))return ['fridge',g=>{fridge(g,.55,.75);g.box(.1,.16,.02,-.1,.45,.31,glow('#1af14b',.6),.006)}];
 return null;
}
const collect=(names,fn)=>{const by={};names.forEach(n=>{const x=fn(n);x&&(by[x[0]]=by[x[0]]||[]).push({n,draw:x[1]})});return by};
/* emplacements : [x, z, rotation, pas x, pas z, échelle, hauteur] pour le 1er puis les suivants */
function put(add,by,slots,zoom=1){for(const [z,list] of Object.entries(by)){const s=slots[z];if(!s)continue;list.forEach((o,i)=>{if(!o.draw)return;const p=s[Math.min(i,s.length-1)],extra=Math.max(0,i-s.length+1);o.draw(group(add,p[0]+extra*.3,p[3]||0,p[1]+extra*.3,p[2]||0,(p[4]||1)*zoom))})}}
function bedroom(names){
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m}),by=collect(names,bedroomItem),room=group(add,0,0,0,0);
 room.box(5.2,.2,4.6,0,-.2,0,mat('#d48a40','#c1762c',{k:2,s:2.2,r:.4,sp:.3}),.02);
 for(let i=-7;i<=7;i++)room.box(.012,.004,4.6,i*.35,.0,0,M('#773e13'),.001);
 room.box(5.2,2.5,.14,0,-.02,-2.35,M('#c5b8ef',{r:.9,sp:.05,s:40,b:.3}),.02);
 room.box(.14,2.5,4.6,-2.65,-.02,0,M('#b2a0e7',{r:.9,sp:.05,s:40,b:.3}),.02);
 room.box(5.1,.12,.04,0,0,-2.26,M('#f4f1fa'),.012);room.box(.04,.12,4.5,-2.56,0,0,M('#f4f1fa'),.012);
 /* la fenêtre est là pour tout le monde */
 room.box(1.15,.95,.05,.35,1.05,-2.27,M('#fbfaf6',{r:.3}),.015);room.box(1.0,.8,.02,.35,1.125,-2.24,glow('#8fd0ff',.55),.005);room.box(.045,.8,.03,.35,1.125,-2.22,M('#fbfaf6'),.008);room.box(1.0,.045,.03,.35,1.5,-2.22,M('#fbfaf6'),.008);
 if(by.curtain){for(const i of [-1,1])for(let k=0;k<4;k++)room.cyl(.075,.055,1.45,.35+i*(.56+k*.085),.68,-2.14+(k%2)*.04,cloth('#d1bd9c'));room.cyl(.03,.03,2.0,-.65,2.16,-2.13,metal('#e9a827'),0,-Math.PI/2)}
 const H=Math.PI/2;
 put(add,by,{
  bed:[[-1.45,-1.25,0],[-1.45,.75,0]],
  wardrobe:[[1.95,-1.98,0],[.95,-1.98,0]],
  desk:[[-2.2,.75,H],[-2.2,-1.0,H]],
  chair:[[-1.45,.75,-H],[-1.45,1.55,-H+.5]],
  sofa:[[.45,1.55,Math.PI],[2.05,.6,-H]],
  tv:[[.45,-1.95,0],[2.2,.0,-H]],
  chest:[[2.15,-.7,-H],[2.15,.55,-H]],
  mirror:[[-.35,-2.0,0],[2.25,1.35,-H]],
  lamp:[[-2.3,1.9,0],[1.3,-1.95,0]],
  plant:[[2.2,1.95,0],[-.35,-1.6,0]],
  fridge:[[2.15,1.3,-H],[2.15,.55,-H]],
  rug:[[.25,.25,0],[.7,1.0,.4]],
  floor:[[.9,.2,-.2],[-.35,.35,.3],[.3,-.55,0],[1.35,.95,-.5],[-.7,1.55,.3],[.1,.75,0]],
  small:[[.55,.75,.3],[1.2,-.35,-.4],[-.45,-.55,.2]],
  wall:[[-2.55,-.3,H,1.3],[-2.55,1.0,H,1.3],[-1.45,-2.26,0,1.45]]
 },1.08);
 return {objs,at:[-.1,.5,.1],dist:14.6,fov:.42,pitch:.62,yaw:.5,shadow:4.2,bg:['#efeafc','#8876cc'],light:[.45,.8,.55],ao:.13};
}
scenes.bedroom=bedroom;
R3D.room={group,bedroomItem,cloth,metal};
/* ---------- maison : une coupe vue d'en haut, cinq pièces ---------- */
function houseItem(n){
 if(has(n,'deux places'))return ['salon',g=>sofa(g,1.05,'#c7a984','#af9270')];
 if(has(n,'canapé familial'))return ['salon',g=>sofa(g,1.6,'#75858c','#647379')];
 if(has(n,'angle'))return ['salon',g=>{sofa(g,1.45,'#8b8f98','#6c7078');g.box(.5,.22,.55,.48,.1,.55,cloth('#6c7078'),.08);g.box(.46,.15,.55,.48,.31,.55,cloth('#8b8f98'),.07)}];
 if(has(n,'luxe premium'))return ['salon',g=>{sofa(g,1.6,'#ede1c7','#d0b47e');for(const i of [-1,1])g.ball(.06,.06,.06,i*.82,.54,.34,metal('#ffc225'))}];
 if(has(n,'Petite télévision'))return ['tv',g=>tv(g,.75,.45)];
 if(has(n,'géante'))return ['tv',g=>tv(g,1.45,.82)];
 if(has(n,'Lit simple'))return ['bed',g=>bed(g,.8,WOOD,'#7594b5')];
 if(has(n,'king'))return ['bed',g=>bed(g,1.35,DARK,'#a8584a',true)];
 if(has(n,'plante'))return ['plant',g=>plantPot(g,1.0)];
 if(has(n,'Miroir'))return ['mirror',g=>mirrorStand(g,false)];
 if(has(n,'Petite chaise'))return ['seat',g=>chairSimple(g,LIGHT,'#ffb431')];
 if(has(n,'classique'))return ['arm',g=>armchair(g,'#b8734a','#985834')];
 if(has(n,'de luxe'))return ['arm',g=>armchair(g,'#5d7066','#48584f',metal('#ffc225'))];
 if(has(n,'Tableau'))return ['art',painting];
 if(has(n,'compact'))return ['fridge',g=>fridge(g,.55,1.0)];
 if(has(n,'américain'))return ['fridge',g=>fridge(g,.95,1.55)];
 if(has(n,'Petite table'))return ['table',g=>{table(g,.8,.65,.5);g.cyl(.1,.07,.08,0,.57,0,gloss('#e8eef8'))}];
 if(has(n,'familiale'))return ['table',g=>{table(g,1.5,.85,.52,DARK);for(const [x,z] of [[-.5,.2],[.5,.2],[-.5,-.2],[.5,-.2]])g.cyl(.13,.13,.015,x,.59,z,gloss('#fbfaf6'));g.cyl(.07,.11,.22,0,.59,0,gloss('#1e9efc'));for(let i=0;i<5;i++)g.ball(.05,.05,.05,Math.cos(i*1.26)*.07,.86,Math.sin(i*1.26)*.07,M('#ff5a7a'))}];
 if(has(n,'Suspension'))return ['hang',g=>{g.cyl(.012,.012,.55,0,1.45,0,M('#22222a'));g.cyl(.34,.06,.24,0,1.24,0,metal('#ffaf15'));g.ball(.12,.08,.12,0,1.22,0,glow('#fff4b8',1.15))}];
 if(has(n,'Baignoire'))return ['bath',g=>{const w=gloss('#fbfbff');g.box(1.35,.4,.72,0,.1,0,w,.19);g.box(1.15,.06,.54,0,.47,0,glow('#60ceff',.35),.028);for(let i=0;i<16;i++){const r=rnd('mousse'+i);g.ball(.09,.075,.09,-.45+r()*.9,.52,-.18+r()*.36,glow('#ffffff',.3))}g.legs(1.0,.45,.12,metal('#f3b221'),.06);g.line([-.62,.5,-.2],[-.62,.82,-.2],.028,metal('#d5daeb'));g.line([-.62,.82,-.2],[-.42,.82,-.2],.028,metal('#d5daeb'))}];
 if(has(n,'Douche'))return ['shower',g=>{g.box(.85,.1,.85,0,0,0,gloss('#e8ecf4'),.035);for(const [x,z] of [[-.4,-.4],[.4,-.4],[.4,.4],[-.4,.4]])g.cyl(.022,.022,1.55,x,.08,z,metal('#c8ccd8'));for(const [a,b] of [[[-.4,-.4],[.4,-.4]],[[.4,-.4],[.4,.4]],[[.4,.4],[-.4,.4]],[[-.4,.4],[-.4,-.4]]])g.line([a[0],1.62,a[1]],[b[0],1.62,b[1]],.022,metal('#c8ccd8'));g.box(.8,1.45,.02,0,.12,-.4,M('#9de0ff',{r:.05,sp:1,e:.2}),.008);g.line([0,1.55,-.38],[0,1.55,-.05],.022,metal('#c8ccd8'));g.cyl(.13,.1,.05,0,1.48,-.05,metal('#d5daeb'));for(let i=0;i<22;i++){const r=rnd('eau'+i);g.ball(.014,.04,.014,-.1+r()*.2,.3+r()*1.1,-.15+r()*.2,glow('#4ab8ff',.7))}}];
 if(has(n,'Lave-linge'))return ['washer',g=>{g.box(.6,.75,.56,0,.02,0,gloss('#f2f4fa'),.045);g.mesh(memo('door',()=>cyl(.22,.22,.05,36,.02)),0,.36,.28,metal('#9aa2b4'),Math.PI/2);g.mesh(memo('glassw',()=>cyl(.16,.16,.03,36,.01)),0,.36,.32,M('#208cea',{r:.06,sp:1,e:.15}),Math.PI/2);g.box(.18,.06,.02,-.14,.66,.29,glow('#2fc4ff',.6),.006);g.cyl(.04,.04,.04,.16,.69,.28,metal('#778'),Math.PI/2)}];
 if(has(n,'baie vitrée'))return ['window',g=>{g.box(1.7,1.15,.08,0,.05,0,M('#fbfaf6'),.02);g.box(1.56,1.03,.04,0,.11,.035,glow('#8fd0ff',.55),.01);g.box(1.56,.3,.02,0,.11,.06,glow('#49d43c',.45),.006);for(const x of [-.27,.27])g.box(.05,1.03,.05,x,.11,.075,M('#fbfaf6'),.012);g.ball(.1,.1,.01,.55,.93,.065,glow('#fff080',1))}];
 if(has(n,'Terrasse'))return ['terrace',g=>{g.box(1.5,.1,2.2,0,0,0,wood('#d58b37','#a6601a'),.02);for(let i=-5;i<=5;i++)g.box(1.5,.004,.014,0,.1,i*.2,M('#773e13'),.001);for(let i=-2;i<=2;i++)g.cyl(.025,.025,.5,.7,.1,i*.5,LIGHT);g.box(.06,.06,2.1,.7,.58,0,WOOD,.015);g.mesh(memo('parpole',()=>cyl(.022,.022,1.1,10,.004)),0,.1,-.2,metal('#aab'));g.mesh(memo('canopy2',()=>lathe([[0,.25],[.35,.17],[.65,.01],[.64,-.015],[.34,.12],[0,.2]],12)),0,1.05,-.2,cloth('#e0d0ad'))}];
 if(has(n,'Cheminée'))return ['fire',g=>{const br=mat('#ce4f26','#9c2f14',{k:9,s:4,r:.8});g.box(1.15,.95,.4,0,0,0,br,.02);g.box(1.35,.1,.5,0,.95,0,DARK,.025);g.box(.7,.95,.3,0,1.05,-.04,br,.02);g.box(.66,.55,.1,0,.1,.18,M('#160904'),.02);for(const [x,y,s] of [[0,.3,1],[-.14,.24,.7],[.14,.25,.75]]){g.ball(.11*s,.2*s,.07,x,y,.23,glow('#ff6a0c',1.1));g.ball(.055*s,.11*s,.05,x,y-.03,.28,glow('#ffd83c',1.2))}g.cyl(.045,.045,.5,-.25,.14,.27,DARK,0,-Math.PI/2)}];
 if(has(n,'Cave'))return ['cellar',g=>{g.box(.95,1.2,.4,0,0,0,DARK,.025);for(let r=0;r<4;r++){g.box(.86,.025,.05,0,.14+r*.27,.2,LIGHT,.006);for(let i=-2;i<=2;i++){g.mesh(memo('bottle',()=>lathe([[0,0],[.065,.005],[.07,.03],[.07,.16],[.05,.2],[.025,.23],[.025,.3],[0,.3]],20)),i*.17,.23+r*.27,.14,gloss((r+i)%3?'#66001f':'#14521c'),Math.PI/2)}}}];
 if(has(n,'cinéma'))return ['cinema',g=>{g.box(2.0,1.15,.07,0,.45,-.7,M('#14141c'),.02);g.box(1.85,1.0,.02,0,.525,-.655,glow('#cfe6ff',.55),.008);g.mesh(memo('play',()=>cyl(.2,.2,.02,3,.004)),0,1.02,-.63,glow('#ff0d2b',.8),Math.PI/2,0,0);for(const x of [-.6,0,.6]){g.box(.46,.22,.42,x,0,.45,cloth('#c00425'),.08);g.box(.46,.42,.13,x,.15,.66,cloth('#dd092c'),.06,.14)}}];
 if(has(n,'Piscine'))return ['pool',g=>{g.box(2.6,.16,1.5,0,0,0,M('#e7e1d5',{r:.6,s:20,b:.5}),.04);g.box(2.3,.03,1.22,0,.15,0,mat('#00b0fc','#6fd8ff',{s:4,r:.04,sp:1,e:.22,b:2}),.008);for(const z of [-.15,.15]){g.line([.95,.1,.62+z*.6],[.95,.52,.62+z*.6],.022,metal('#e8ecf4'));g.line([.95,.52,.62+z*.6],[.95,.48,.45+z*.6],.022,metal('#e8ecf4'))}g.mesh(memo('buoy',()=>tube(t=>[Math.cos(t*TAU)*.22,0,Math.sin(t*TAU)*.22],.075,30,10,true)),-.55,.23,.1,gloss('#ff5a8a'))}];
 if(has(n,'Sauna'))return ['sauna',g=>{const w=wood('#ec9b42','#bd691b');g.box(1.25,1.25,.14,0,0,-.55,w,.03);for(const i of [-1,1])g.box(.14,1.25,1.1,i*.62,0,0,w,.03);for(let i=-4;i<=4;i++)g.box(.012,1.2,.004,i*.13,.02,-.475,M('#8a4910'),.001);g.box(1.1,.1,.4,0,.35,-.25,LIGHT,.025);g.box(1.1,.1,.35,0,.14,.12,LIGHT,.025);g.box(.3,.3,.3,.33,.0,.4,metal('#444a58'),.03);for(let i=0;i<9;i++)g.ball(.06,.05,.06,.25+(i%3)*.08,.32,.32+((i/3)|0)*.08,M('#6a6a70',{r:.8}));for(let i=0;i<3;i++)g.ball(.06,.11,.05,.3+i*.06,.55+i*.17,.4,glow('#ffffff',.35))}];
 if(has(n,'Décoration'))return ['deco',g=>{g.box(.3,.5,.3,0,0,0,M('#22222c',{r:.2,sp:.7}),.03);g.mesh(memo('gemA',()=>lathe([[0,0],[.19,.24],[.12,.34],[0,.34]],8)),0,.55,0,M('#31e3ff',{r:.03,sp:1,e:.35}));g.ball(.05,.05,.05,0,.95,0,metal('#ffcf4a'))}];
 return null;
}
function house(names){
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m}),by=collect(names,houseItem),h=group(add,0,0,0,0);
 h.box(9.2,.3,7.6,0,-.45,0,mat('#68aa3a','#4c8729',{s:5,r:.95,b:1.5}),.08);
 const floor=(x,z,w,d,m)=>h.box(w,.15,d,x,-.15,z,m,.01),wall=M('#f4eddf',{r:.8}),H=.75;
 const oak=mat('#c48a50','#986432',{k:11,r:.42,sp:.25}),oak2=mat('#ab7341','#815228',{k:11,r:.42,sp:.25});
 /* carrelage : des carreaux posés un par un, avec leurs joints */
 const tiles=(x,z,w,d,c1,c2,step)=>{floor(x,z,w,d,M('#8d877d',{r:.8}));const nx=Math.round(w/step),nz=Math.round(d/step);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)h.box(w/nx-.018,.02,d/nz-.018,x-w/2+(i+.5)*w/nx,-.008,z-d/2+(j+.5)*d/nz,M((i+j)%2?c1:c2,{r:.22,sp:.45,s:9,b:.25}),.004)};
 floor(-2.0,-1.9,3.6,3.0,oak);tiles(1.6,-1.9,3.6,3.0,'#dfe4e4','#cfd8da',.45);
 floor(-2.0,1.1,3.6,3.0,oak2);tiles(1.6,1.1,3.6,3.0,'#e8dbc0','#dacaab',.6);
 tiles(-.2,3.15,7.2,1.1,'#b7b2a8','#a9a398',.55);
 h.box(7.4,H,.14,-.2,0,-3.47,wall,.015);h.box(.14,H,7.1,-3.87,0,.0,wall,.015);h.box(.14,H*.55,7.1,3.47,0,.0,wall,.015);
 h.box(.1,H*.55,2.3,-.2,0,-2.25,wall,.012);h.box(.1,H*.55,2.3,-.2,0,1.45,wall,.012);h.box(2.6,H*.55,.1,-2.5,0,-.4,wall,.012);h.box(2.6,H*.55,.1,2.1,0,-.4,wall,.012);h.box(2.2,H*.4,.1,-2.7,0,2.6,wall,.012);h.box(2.2,H*.4,.1,2.3,0,2.6,wall,.012);
 /* le haut des murs coupés, les fenêtres et l'entrée */
 const cap=M('#4a4540',{r:.6}),frame=M('#fbfaf7',{r:.3,sp:.4}),glass=M('#94c9e7',{r:.05,sp:1,e:.12});
 h.box(7.42,.035,.16,-.2,H,-3.47,cap,.008);h.box(.16,.035,7.1,-3.87,H,0,cap,.008);h.box(.16,.035,7.1,3.47,H*.55,0,cap,.008);
 for(const x of [-3.0,-1.0,.9,2.5]){h.box(.95,.46,.05,x,.2,-3.39,frame,.012);h.box(.84,.36,.02,x,.25,-3.36,glass,.005);h.box(.035,.36,.02,x,.25,-3.345,frame,.004)}
 h.box(1.0,.03,.34,-.2,-.01,3.85,M('#8d877d'),.01);h.box(.7,.012,.3,-.2,0,3.45,cloth('#846c48'),.004);
 /* une haie et quelques dalles autour */
 const leaf=['#4a8d2a','#3a7822','#5b9e33'];for(let i=0;i<34;i++){const x=-4.3+i*.26;h.ball(.17,.2,.17,x,-.02,-3.85,M(leaf[i%3],{r:.85,s:14,b:3,w:.4}))}
 for(let i=0;i<22;i++){h.ball(.17,.2,.17,-4.3,-.02,-3.6+i*.28,M(leaf[(i+1)%3],{r:.85,s:14,b:3,w:.4}))}
 for(let i=0;i<3;i++)h.box(.62,.03,.4,-.2,-.14,4.2+i*.5,M('#b7b2a8',{r:.8,s:12,b:.6}),.012);
 const P=Math.PI,Q=P/2,s=.92;
 put(add,by,{
  bed:[[-3.0,-2.45,0,0,s],[-1.0,-2.45,0,0,s]],
  art:[[-2.0,-3.38,0,.25,.9],[-3.78,-1.2,Q,.25,.9]],
  bath:[[.75,-2.85,0,0,s]],shower:[[2.8,-2.8,0,0,.85]],washer:[[2.85,-1.0,-Q,0,.95]],mirror:[[.3,-1.2,Q,0,.85],[1.75,-3.1,0,0,.8]],
  salon:[[-2.55,2.05,P,0,s],[-3.35,.75,Q,0,s]],tv:[[-2.3,-.05,0,0,s]],arm:[[-.85,.6,-Q+.3,0,.85],[-.85,1.6,-Q,0,.85]],window:[[-3.76,1.9,Q,0,.85]],fire:[[-3.6,.35,Q,0,.85]],plant:[[-.65,2.25,0,0,s],[3.0,2.25,0,0,s]],deco:[[-.65,-.05,.5,0,.9]],
  fridge:[[2.85,-.0,-Q,0,s],[.35,-.0,0,0,.85]],table:[[1.5,1.15,0,0,s]],hang:[[1.5,1.15,0,0,s]],seat:[[1.5,1.95,P,0,.95],[1.5,.4,0,0,.95],[2.55,1.15,-Q,0,.95],[.45,1.15,Q,0,.95]],
  pool:[[-2.45,3.15,0,0,.8]],cinema:[[-.2,3.25,-Q,0,.62]],sauna:[[2.7,3.15,0,0,.72]],cellar:[[1.55,2.8,0,0,.72]],terrace:[[4.0,1.6,0,-.14,.9]]
 },1.12);
 return {objs,at:[.45,.0,.4],dist:20.2,fov:.46,pitch:.93,yaw:.2,shadow:6.2,bg:['#d9e7ef','#86a4bd'],light:[.5,.75,.4],ao:.16};
}
scenes.house=house;
/* ---------- jardin ---------- */
function gardenItem(n){
 if(has(n,'Grande plante'))return ['pots',g=>plantPot(g,1.15,'#ea7622')];
 if(has(n,'Petite chaise'))return ['seat',g=>chairSimple(g,WOOD,'#ffc23c')];
 if(has(n,'classique'))return ['seat',g=>armchair(g,'#8fa3ac','#6d828c',WOOD)];
 if(has(n,'Fauteuil de jardin premium'))return ['seat',g=>armchair(g,'#ffefc9','#daa952',metal('#f3b221'))];
 if(has(n,'Piscine'))return ['water',g=>{g.mesh(memo('rim',()=>tube(t=>[Math.cos(t*TAU),0,Math.sin(t*TAU)],.14,60,12,true)),0,.13,0,gloss('#ff8a30'));g.mesh(memo('rim',()=>tube(t=>[Math.cos(t*TAU),0,Math.sin(t*TAU)],.14,60,12,true)),0,.34,0,gloss('#ffd23c'));g.cyl(.98,.98,.3,0,0,0,mat('#05b9ff','#80e0ff',{s:4,r:.04,sp:1,e:.22,b:2}));g.ball(.14,.14,.14,.35,.45,.2,gloss('#ff3c6e'));g.ball(.17,.11,.2,-.3,.4,-.2,gloss('#ffd800'));g.ball(.09,.09,.09,-.3,.55,-.07,gloss('#ffd800'))}];
 if(has(n,'Arbre'))return ['tree',g=>{g.cyl(.2,.12,1.1,0,0,0,wood('#9a5920','#65370f'));const r=rnd('arbre');for(let i=0;i<34;i++){const a=i*2.4,y=1.05+r()*.95,w=.62*Math.sin(Math.min(2.8,(y-.9)*2.3+.4));g.mesh(memo('foliage',()=>ball(22,(c,n2,rr,h)=>{const k=noise(c*rr*6,h*6,n2*rr*6)*.22;return[rr*k,k*.4]})),Math.cos(a)*w*r(),y,Math.sin(a)*w*r(),mat(i%3?'#209b19':'#4ec21a','#0f7115',{s:14,b:3,r:.6,w:.5}),0,a,0,.36,.3,.36)}}];
 if(has(n,'Parasol'))return ['shade',g=>{g.cyl(.2,.2,.07,0,0,0,metal('#667'));g.cyl(.028,.028,1.75,0,0,0,metal('#c8ccd8'));g.mesh(memo('canopy',()=>lathe([[0,.4],[.5,.27],[.9,.09],[1.05,-.01],[1.04,-.035],[.5,.2],[0,.34]],12)),0,1.48,0,cloth('#e0d0ad'));for(let i=0;i<12;i++){const a=i/12*TAU;g.line([0,1.89,0],[Math.cos(a)*1.05,1.47,Math.sin(a)*1.05],.012,cloth('#b39a6f'))}g.ball(.06,.08,.06,0,1.9,0,metal('#f3b221'))}];
 if(has(n,'Petit canapé'))return ['sofa',g=>{sofa(g,1.1,'#d0855c','#b06740')}];
 if(has(n,'Grand canapé'))return ['sofa',g=>sofa(g,1.65,'#f3ead4','#c6b286')];
 if(has(n,'angle'))return ['sofa',g=>{sofa(g,1.5,'#7281ae','#414d79');g.box(.52,.22,.6,.5,.1,.6,cloth('#414d79'),.08);g.box(.48,.15,.6,.5,.31,.6,cloth('#8b8f98'),.07)}];
 if(has(n,'Brasero'))return ['fire',g=>{g.cyl(.2,.42,.28,0,.18,0,metal('#2c2e38'));for(let i=0;i<3;i++){const a=i*2.09;g.line([Math.cos(a)*.3,0,Math.sin(a)*.3],[Math.cos(a)*.16,.24,Math.sin(a)*.16],.03,metal('#2c2e38'))}for(let i=0;i<3;i++)g.cyl(.045,.045,.55,-.25,.47,-.12+i*.12,DARK,0,-Math.PI/2+i*.2-.2);for(const [x,z,s] of [[0,0,1],[-.14,.08,.65],[.14,-.05,.7]]){g.ball(.13*s,.3*s,.13*s,x,.6+.12*s,z,glow('#ff5a08',1.1));g.ball(.07*s,.19*s,.07*s,x,.57+.09*s,z+.08*s,glow('#ffd83c',1.25))}}];
 if(has(n,'Guirlande'))return ['lights',null];
 if(has(n,'Fontaine'))return ['water',g=>{const s=M('#d8d4cc',{r:.75,s:14,b:1});g.cyl(.75,.85,.28,0,0,0,s);g.cyl(.7,.7,.04,0,.27,0,glow('#30c2ff',.4));g.cyl(.14,.11,.7,0,.28,0,s);g.cyl(.18,.38,.12,0,.95,0,s);g.cyl(.34,.34,.03,0,1.06,0,glow('#43c9ff',.45));g.cyl(.07,.05,.25,0,1.07,0,s);for(let i=0;i<8;i++){const a=i/8*TAU;for(let k=0;k<12;k++){const t=k/11;g.ball(.028,.036,.028,Math.cos(a)*t*.55,1.34+t*.5-t*t*1.35,Math.sin(a)*t*.55,glow('#a8e4ff',.75))}}}];
 if(has(n,'Petite table'))return ['table',g=>{table(g,.7,.6,.45);g.cyl(.07,.09,.16,0,.52,0,gloss('#ffb42c'))}];
 if(has(n,'Grande table'))return ['table',g=>{table(g,1.45,.85,.52);g.cyl(.13,.17,.2,.3,.59,0,gloss('#ff2f25'));for(const x of [-.4,-.1])g.cyl(.14,.14,.015,x,.59,.1,gloss('#fff'))}];
 if(has(n,'Massif'))return ['flowers',g=>{g.ball(.62,.16,.42,0,.06,0,M('#66380c',{r:.95,s:12,b:2}));const r=rnd('fleurs');for(let i=0;i<30;i++){const a=i*2.4,d=Math.sqrt(i/30),x=Math.cos(a)*d*.55,z=Math.sin(a)*d*.36,y=.25+r()*.14,c=['#ff3c74','#ffd21e','#993dff','#ff8424','#ffffff'][i%5];g.line([x,.1,z],[x,y,z],.01,M('#2f9c14'));for(let k=0;k<5;k++)g.ball(.042,.02,.042,x+Math.cos(k*1.256)*.045,y,z+Math.sin(k*1.256)*.045,M(c,{r:.5,w:.5}));g.ball(.028,.028,.028,x,y+.015,z,M('#f8b400'));g.ball(.07,.022,.045,x+.07,.17,z,M('#40b418'))}}];
 if(has(n,'abri'))return ['shed',g=>{const w=wood('#dc9046','#ac6322');g.box(1.25,1.0,1.0,0,0,0,w,.025);for(let i=-4;i<=4;i++)g.box(.012,.98,.004,i*.14,0,.502,M('#773e13'),.001);for(const i of [-1,1])g.box(.92,.08,1.2,i*.33,1.18,0,M('#be2c16',{r:.55,s:20,b:1}),.025,0,0,-i*.6);g.box(.4,.3,.9,0,.98,0,w,.02);g.box(.4,.72,.03,-.2,0,.515,DARK,.012);g.ball(.03,.03,.03,-.06,.36,.54,metal('#ffc225'));g.box(.28,.28,.03,.32,.45,.515,M('#fbfaf6'),.01);g.box(.22,.22,.012,.32,.48,.535,glow('#8fd0ff',.45),.004)}];
 if(has(n,'pique-nique'))return ['picnic',g=>{for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)g.box(.21,.012,.21,i*.21,.0,j*.21,cloth((i+j)%2?'#ffffff':'#ff1d39'),.004);g.box(.42,.22,.28,-.1,.02,-.08,mat('#de9234','#a86308',{k:9,s:9,r:.7}),.06);g.tube('anse',t=>[Math.cos(Math.PI*t)*.19,Math.sin(Math.PI*t)*.19,0],.022,wood('#de9234','#9c5c0e'),24,-.1,.23,-.08);g.ball(.07,.07,.07,.25,.08,.18,gloss('#f40a00'));g.ball(.07,.07,.07,.36,.08,.08,gloss('#81d606'));g.cyl(.05,.05,.25,.26,.01,-.24,gloss('#1c8831'))}];
 if(has(n,'Toboggan'))return ['slide',g=>{const r=metal('#1f75f3');for(const x of [-.22,.22]){g.line([x,0,-.85],[x,1.05,-.55],.035,r)}for(let i=1;i<6;i++)g.line([-.22,i*.175,-.85+i*.05],[.22,i*.175,-.85+i*.05],.022,r);g.box(.55,.06,.4,0,1.02,-.4,gloss('#ff1d27'),.02);const P=t=>[0,1.05-.93*Math.min(1,t/.82),-.22+t*1.45];g.tube('slide',P,.035,gloss('#ffc400'),30);g.mesh(memo('chute',()=>tube(P,.28,40,14,false,.14)),0,0,0,gloss('#ffc400'));for(const x of [-.27,.27])g.mesh(memo('edge',()=>tube(P,.04,40,8)),x,.07,0,gloss('#e8a000'));g.line([0,0,-.3],[0,1.0,-.3],.04,r)}];
 if(has(n,'Jardinière'))return ['planter',g=>{g.box(1.0,.34,.34,0,0,0,M('#3c4050',{r:.35,sp:.5}),.03);for(let i=-3;i<=3;i++){g.ball(.11,.14,.11,i*.135,.4,0,mat('#2cad19','#0e780e',{s:14,b:3,r:.6,w:.5}));g.ball(.04,.04,.04,i*.135,.54,.04,M(i%2?'#ff4a7a':'#ffffff'))}}];
 if(has(n,'Bassin'))return ['pond',g=>{for(let i=0;i<20;i++){const a=i/20*TAU,r=rnd('pierre'+i);g.ball(.14+r()*.05,.1,.12+r()*.05,Math.cos(a)*.72,.06,Math.sin(a)*.52,M(i%2?'#a8a49c':'#8a8890',{r:.85,s:10,b:2}),r())}g.mesh(memo('water1',()=>puck(1,.05,.3,0,0,64)),0,.02,0,mat('#005d96','#129bd0',{s:4,r:.04,sp:1,e:.12,b:2}),0,0,0,.7,1,.5);for(const [x,z] of [[-.25,.1],[.2,-.15]])g.mesh(memo('pad',()=>sheet(a=>Math.abs(a-.3)<.25?.03:.17,()=>0,.012,40,3)),x,.085,z,M('#31ad1d',{r:.4,sp:.4}));g.ball(.07,.05,.07,-.25,.13,.1,M('#ff8ac0'));g.ball(.14,.035,.05,.12,.085,.2,gloss('#ff6a10'),0)}];
 if(has(n,'Rochers'))return ['rocks',g=>{for(const [x,z,s,c] of [[0,0,.42,'#9a968e'],[.45,.15,.27,'#827f86'],[-.35,.25,.2,'#aaa496']])g.mesh(memo('rock'+s,()=>ball(26,(c2,n2,r,y)=>{const k=noise(c2*r*2.2+s*9,y*2.2,n2*r*2.2)*.4;return[r*k,k*.5]})),x,s*.4,z,mat(c,'#605c58',{s:6,b:3,r:.85}),0,s*9,0,s,s*.72,s*.85)}];
 if(has(n,'Palmier'))return ['palm',g=>{const t=wood('#c48234','#895019');for(let i=0;i<14;i++){const u=i/14;g.cyl(.14-u*.05,.12-u*.05,.17,u*u*.35,i*.15,0,t)}for(let i=0;i<8;i++){const a=i/8*TAU;const x=Math.cos(a),z=Math.sin(a);g.mesh(memo('frond',()=>sheet(q=>.75*Math.abs(Math.cos(q))**6+.12*(1+.4*Math.sin(q*26)),(px,pz)=>-px*px*.55,.012,120,6)),.35+x*.55,2.18,z*.55,mat(i%2?'#1c9b19':'#3fbe16','#0f7115',{s:6,r:.4,sp:.35,w:.6}),0,-a,0)}for(let i=0;i<3;i++)g.ball(.09,.1,.09,.35+Math.cos(i*2.1)*.1,2.06,Math.sin(i*2.1)*.1,wood('#9c5b12','#663904'))}];
 if(has(n,'lavande'))return ['lavender',g=>{const r=rnd('lavande');for(let i=0;i<60;i++){const x=(r()-.5)*1.1,z=(r()-.5)*.45,h=.3+r()*.18;g.line([x*.7,0,z],[x,h,z],.009,M('#53973d'));for(let k=0;k<4;k++)g.ball(.028-k*.003,.032,.028-k*.003,x,h+k*.04,z,M(k%2?'#8640ee':'#6624d8',{r:.7,w:.4}))}}];
 if(has(n,'végétal'))return ['greenwall',g=>{g.box(1.5,1.45,.14,0,.02,0,DARK,.025);const r=rnd('mur');for(let i=0;i<240;i++){const x=(r()-.5)*1.36,y=.1+r()*1.28;g.mesh(memo('pleaf',()=>sheet(q=>.16*(1-.55*Math.abs(Math.sin(q))),(px,pz,u)=>u*u*.04,.008,24,4)),x,y,.11+r()*.05,mat(['#2fae14','#5ecf1d','#187f0d','#8edd1f'][i%4],'#12680c',{s:6,r:.4,sp:.35,w:.5}),Math.PI/2-.3+r()*.6,r()*6,0,.62,.62,.62)}}];
 if(has(n,'Banc simple'))return ['bench',g=>{for(const i of [-1,1]){g.box(.08,.4,.4,i*.6,0,0,DARK,.02);g.box(.07,.45,.07,i*.6,.4,-.18,DARK,.02)}for(let k=0;k<3;k++){g.box(1.35,.05,.11,0,.4,-.13+k*.13,WOOD,.018);g.box(1.35,.1,.04,0,.5+k*.14,-.2,WOOD,.015)}}];
 if(has(n,'Banc design'))return ['bench',g=>{const w=gloss('#f4f2fa');g.box(1.4,.1,.45,0,.36,0,w,.048);g.box(1.4,.42,.09,0,.5,-.24,w,.044,-.2);for(const i of [-1,1])g.tube('loop'+i,t=>[i*.55,.19+Math.sin(t*TAU)*.19,Math.cos(t*TAU)*.22],.032,metal('#853af8'),36);g.box(1.2,.05,.36,0,.46,.01,cloth('#853af8'),.022)}];
 if(has(n,'Barbecue'))return ['grill',g=>{const k=metal('#22242c');for(const [x,z] of [[-.3,-.18],[.3,-.18],[-.3,.18],[.3,.18]])g.line([x,0,z],[x*.7,.55,z*.7],.028,metal('#9aa'));g.box(.85,.24,.52,0,.52,0,k,.11);g.box(.8,.02,.46,0,.76,0,M('#111'),.008);for(let i=-3;i<=3;i++){g.cyl(.014,.014,.46,i*.11,.775,-.23,metal('#c8ccd8'),Math.PI/2)}for(const [x,z] of [[-.2,0],[.02,.06]])g.cyl(.045,.045,.26,x-.1,.82,z,M('#9e2000',{r:.3,sp:.6}),0,-Math.PI/2);g.ball(.09,.03,.075,.24,.81,-.04,M('#662604',{r:.4}));g.box(.85,.14,.42,0,.9,-.3,metal('#d10c19'),.065,-1.15)}];
 if(has(n,'Petit transat'))return ['lounger',g=>{g.legs(.5,.95,.2,WOOD);g.box(.6,.09,.85,0,.2,.14,cloth('#ff8a30'),.04);g.box(.6,.09,.55,0,.33,-.44,cloth('#ff8a30'),.04,.62)}];
 if(has(n,'Grand transat'))return ['lounger',g=>{g.legs(.65,1.4,.24,DARK);g.box(.82,.07,1.55,0,.22,0,DARK,.025);g.box(.74,.13,1.05,0,.29,.22,cloth('#17d0b5'),.06);g.box(.74,.13,.66,0,.46,-.56,cloth('#17d0b5'),.06,.68);g.box(.5,.13,.22,0,.74,-.72,cloth('#ffffff'),.062,.68)}];
 return null;
}
function garden(names){
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m}),by=collect(names,gardenItem),g=group(add,0,0,0,0);
 g.box(7.4,.4,6.6,0,-.4,0,mat('#64af31','#488e21',{s:4,r:.95,b:1.5}),.08);
 const r=rnd('herbe');for(let i=0;i<340;i++){const x=(r()-.5)*7,z=(r()-.5)*6.2;g.mesh(memo('tuft',()=>cyl(.03,.002,.14,5,.001)),x,-.01,z,M(i%2?'#6ddc24':'#48b216',{r:.8,w:.6}),(r()-.5)*.8,0,(r()-.5)*.8,1,.6+r()*.6,1)}
 for(let i=0;i<26;i++)g.box(.2,.75,.06,-3.55+i*.283,0,-3.2,LIGHT,.028);g.box(7.3,.07,.04,0,.45,-3.15,WOOD,.012);
 for(let i=0;i<22;i++)g.box(.06,.75,.2,-3.6,0,-2.9+i*.283,LIGHT,.028);g.box(.04,.07,6.3,-3.55,.45,0,WOOD,.012);
 if(by.lights){for(const [a,b] of [[[-3.5,1.9,-3.0],[3.5,1.9,-3.0]],[[-3.5,1.9,-3.0],[-3.5,1.9,3.0]]]){for(let k=0;k<=24;k++){const t=k/24,p=i=>a[i]+(b[i]-a[i])*t,sag=Math.sin(t*Math.PI*3);const y=p(1)-Math.abs(sag)*.35;g.ball(.065,.085,.065,p(0),y-.08,p(2),glow(['#ffd21e','#ff5a8a','#40d4ff','#74f931'][k%4],1.15));if(k){const u=(k-1)/24,q=i=>a[i]+(b[i]-a[i])*u;g.line([q(0),q(1)-Math.abs(Math.sin(u*Math.PI*3))*.35,q(2)],[p(0),y,p(2)],.012,M('#382817'))}}}for(const [x,z] of [[-3.5,-3],[3.5,-3],[-3.5,3]])g.cyl(.045,.045,1.95,x,0,z,DARK)}
 const P=Math.PI,Q=P/2;
 put(add,by,{
  tree:[[-2.6,-2.3,0,0,1.05]],palm:[[2.65,-2.35,0,0,.92]],shed:[[1.0,-2.45,0,0,1]],greenwall:[[-.8,-2.95,0,0,1]],
  slide:[[2.75,-.5,-.35,0,.95]],shade:[[-1.85,.05,0,0,1]],
  water:[[.35,-.55,0,0,.95],[2.1,.9,0,0,.7]],pond:[[2.3,1.0,0,0,1]],
  sofa:[[-2.75,.6,Q,0,1],[-2.0,2.45,P,0,.95]],table:[[-1.55,.75,Q,0,1],[-1.1,2.0,0,0,.95]],fire:[[.0,1.45,0,0,1]],
  seat:[[1.25,1.6,-2.3,0,1.05],[-1.15,1.55,2.3,0,1.05],[-.65,-.0,.9,0,1]],
  bench:[[-.7,-1.9,0,0,1],[2.9,2.0,-Q,0,1]],grill:[[2.9,-1.45,-.7,0,1]],lounger:[[1.7,2.3,-2.65,0,1],[.65,2.45,-2.85,0,1]],
  pots:[[-3.15,-1.1,0,0,1],[3.2,.35,0,0,1]],planter:[[-3.2,2.0,Q,0,1]],flowers:[[-2.9,2.85,0,0,1],[1.85,-1.45,0,0,.9]],
  lavender:[[-1.75,-1.45,0,0,1],[3.0,2.95,0,0,1]],rocks:[[-.55,2.85,0,0,1]],picnic:[[.05,2.55,.25,0,1]]
 },1.18);
 return {objs,at:[0,.2,.1],dist:18,fov:.46,pitch:.72,yaw:.22,shadow:5.6,bg:['#cfeaff','#67b2fd'],light:[.45,.8,.55],ao:.15};
}
scenes.garden=garden;
})();
/* les scènes 3D du gâteau, du menu, du kebab et de l'île */
(()=>{
'use strict';
const {lathe,puck,ball,sheet,tube,rbox,cyl,model:T,mat,noise,rnd,has,TAU,memo,scenes}=R3D;
const M=(c,o)=>mat(c,c,o);
const spots=(seed,n,rad)=>{const r=rnd(seed),a0=r()*TAU;return Array.from({length:n},(_,i)=>{const a=a0+i*2.39996,d=rad*Math.sqrt((i+.55)/n)*(.85+r()*.3);return{i,x:Math.cos(a)*Math.min(d,rad),z:Math.sin(a)*Math.min(d,rad),a:r()*TAU,r:r()}})};
/* un petit atelier : boîtes, cylindres et boules placés autour d'un point */
const kit=(add,ox,oy,oz,s=1,ry=0)=>{
 const c=Math.cos(ry),n=Math.sin(ry),put=(mesh,x,y,z,m,rx=0,r2=0,rz=0,sx=1,sy=1,sz=1)=>add(mesh,T(ox+(x*c+z*n)*s,oy+y*s,oz+(z*c-x*n)*s,rx,ry+r2,rz,sx*s,sy*s,sz*s),m);
 return {put,
  box:(w,h,d,x,y,z,m,r=.04,rx=0,r2=0,rz=0)=>put(memo('kb'+[w,h,d,r],()=>rbox(w,h,d,r,4)),x,y+h/2,z,m,rx,r2,rz),
  cyl:(r1,r2,h,x,y,z,m,e=.02)=>put(memo('kc'+[r1,r2,h,e],()=>cyl(r1,r2,h,40,e)),x,y,z,m),
  ball:(x,y,z,sx,sy,sz,m,r=0)=>put(memo('kball',()=>ball(28)),x,y,z,m,0,r,0,sx,sy,sz),
  tube:(key,path,rad,x,y,z,m,len=30,closed=false,flat=1)=>put(memo('kt'+key,()=>tube(path,rad,len,9,closed,flat)),x,y,z,m),
  disc:(key,rad,th,x,y,z,m,wob=.06,seed=1)=>put(memo('kd'+key,()=>sheet(a=>rad*(1+wob*noise(Math.cos(a)*3+seed,Math.sin(a)*3,0)),(px,pz)=>noise(px*5,pz*5,seed)*.012,th,80,8)),x,y,z,m)};
};
const table=(add,y,c1,c2,k=11)=>add(memo('mtable',()=>rbox(14,.3,14,.02,2)),T(0,y-.15,0),mat(c1,c2,{k,r:.45,sp:.22}));

/* ---------- gâteau ---------- */
/* un quartier (ou le reste) d'anneau, à arêtes franches : les faces coupées montrent les couches */
const sector=(r0,r1,y0,y1,a0,a1,seg=96)=>{const P=[],I=[],n=Math.max(3,Math.ceil(seg*(a1-a0)/TAU));
 const face=(cols,rows,f)=>{const b=P.length/3;for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++)P.push(...f(i/cols,j/rows));
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const p=b+j*(cols+1)+i,q=p+cols+1;I.push(p,q,p+1,p+1,q,q+1)}};
 const at=(r,a,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
 face(n,1,(u,v)=>at(r1,a0+(a1-a0)*u,y0+(y1-y0)*v));if(r0)face(n,1,(u,v)=>at(r0,a1-(a1-a0)*u,y0+(y1-y0)*v));
 face(n,1,(u,v)=>at(r1+(r0-r1)*v,a0+(a1-a0)*u,y1));face(n,1,(u,v)=>at(r0+(r1-r0)*v,a0+(a1-a0)*u,y0));
 face(1,1,(u,v)=>at(r0+(r1-r0)*u,a0,y0+(y1-y0)*v));face(1,1,(u,v)=>at(r1+(r0-r1)*u,a1,y0+(y1-y0)*v));
 return R3D.mesh(P,I)};
const COAT=[['chocolat','#431800','#662604'],['beurre','#ffe9ac','#fff3cd'],['Chantilly','#fffaf0','#ffffff'],['à la fraise','#ff8fae','#ffb3c6'],['cheese','#fff5db','#fffaee'],['citron','#ffe14a','#fff08a']];
const FILL=[['à la fraise','#d4001f'],['au caramel','#c16600'],['praliné','#8a4210'],['vanille','#ffe79a']];
scenes.cake=function(names,opt={}){
 const groups=[],open=(n,h)=>{if(groups.length&&!groups[groups.length-1].to)groups[groups.length-1].to=objs.length;n&&groups.push({n,from:objs.length,r:1.3,h})};
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m}),g=kit(add,0,0,0);
 table(add,-.14,'#ece5d9','#c9c1b6',2);
 const cut=!!opt.cut&&!opt.explode,A=1.05,H=.46,B=.12,TIP=[.1,1.62],turn=(a,stride,pos)=>{const c=Math.cos(B-A),n=Math.sin(B-A);for(let k=0;k<a.length;k+=stride){const x=a[k],z=a[k+2];a[k]=x*c-z*n;a[k+2]=x*n+z*c}if(pos){a[12]+=TIP[0];a[14]+=TIP[1]}};
 if(cut)g.cyl(.92,.92,.09,.85,-.13,1.75,M('#f7f5f0',{r:.15,sp:.6}));
 g.cyl(1.55,1.55,.09,0,-.13,0,M('#f7f5f0',{r:.15,sp:.6}));
 const sponge=mat('#f68d0e','#b85500',{k:1,q:.5,s:8,b:1.6,r:.75,sp:.1,w:.2});
 const fill=FILL.find(([w])=>names.some(n=>n.startsWith('Fourrage')&&has(n,w)));
 const coat=COAT.find(([w])=>names.some(n=>(/^(Crème|Glaçage|Chantilly)/.test(n))&&has(n,w)));
 if(!cut)add(memo('sp1',()=>puck(1.18,.42,.12,.02,3,90)),T(0,-.04,0),sponge);
 const inner=(re)=>names.find(n=>re.test(n));
 if(fill&&!cut){open(inner(/^Fourrage/),0);add(memo('fill',()=>puck(1.2,.1,.5,.03,5,90)),T(0,.35,0),M(fill[1],{r:.15,sp:.7}))}
 open('Génoise #2',0);if(!cut)add(memo('sp2',()=>puck(1.18,.42,.14,.02,8,90)),T(0,.45,0),sponge);
 const top=coat?.99:.87;
 if(coat&&opt.explode){open(inner(/^(Crème|Glaçage|Chantilly)/),.95);add(memo('coatflat',()=>puck(1.2,.09,.5,.05,11,90)),T(0,.9,0),mat(coat[1],coat[2],{s:5,b:.4,r:.35,sp:.35,w:.35}))}
 if(coat&&!opt.explode&&!cut){add(memo('coat',()=>lathe([[1.19,-.04],[1.25,0],[1.25,.9],[1.19,.97],[1.0,.99],[0,.99]],120,(c,n,r,y)=>{const k=noise(c*r*2,y*9,n*r*2)*.014+Math.sin(y*26)*.006;return[r>.9?c*0+k:0,r<1.1?noise(c*r*6,n*r*6,2)*.012:0]})),T(0,0,0),mat(coat[1],coat[2],{s:5,b:.4,r:.35,sp:.35,w:.35}));
  if(coat[0]!=='Chantilly')add(memo('swirl',()=>tube(t=>{const a=t*TAU*3.2,r=.1+t*.95;return[Math.cos(a)*r,0,Math.sin(a)*r]},.035,200,8,false,.45)),T(0,top,0),mat(coat[2],coat[1],{r:.3,sp:.4,w:.4}))}
   /* le gâteau coupé : le reste d'un côté, la part tirée vers soi */
 if(cut)for(const [key,a0,a1,dx,dz] of [['rest',A+H,A-H+TAU,0,0],['slice',B-H,B+H,TIP[0],TIP[1]]]){
  const part=(n,r0,r1,y0,y1,m)=>add(memo('cut'+key+n,()=>sector(r0,r1,y0,y1,a0,a1)),T(dx,0,dz),m),crust=M('#9c4900',{r:.7,sp:.1});
  part('sp1',0,1.18,-.04,fill?.33:.43,sponge);part('c1',0,1.182,fill?.33:.43,fill?.34:.45,crust);
  if(fill)part('fill',0,1.2,.34,.46,M(fill[1],{r:.15,sp:.7}));
  part('sp2',0,1.18,fill?.46:.45,.87,sponge);
  if(coat){const cm=mat(coat[1],coat[2],{s:5,b:.4,r:.35,sp:.35,w:.35});part('top',0,1.25,.87,.99,cm);part('side',1.18,1.25,-.04,.87,cm)}}
 const topStart=objs.length;
 /* rosettes de chantilly à la douille */
 if(!opt.explode&&names.some(n=>/^Chantilly/.test(n)))for(let i=0;i<9;i++){const a=i/9*TAU+.36;add(memo('piped',R3D.piped),T(Math.cos(a)*1.0,.98,Math.sin(a)*1.0,0,i*1.7,0,.25,.25,.25),R3D.CREAM())}
const ring=(n,r,f)=>{for(let i=0;i<n;i++){const a=i/n*TAU+.3;f(Math.cos(a)*r,Math.sin(a)*r,i,a)}};
 let row=0;
 names.filter(n=>!/^(Crème|Glaçage|Chantilly|Fourrage)/.test(n)).forEach(n=>{
  open(n,top);
  const R=[.95,.62,.3,.8,.45][row%5],y=top+.02+Math.floor(row/5)*.08;row++;
  if(has(n,'Fraises'))ring(9,R,(x,z,i,a)=>{g.put(memo('straw',()=>lathe([[0,0],[.35,.1],[.8,.55],[.85,.85],[.5,1.02],[0,1]],28)),x,y,z,M('#e0000e',{r:.18,sp:.7,w:.3}),0,a,0,.13,.26,.13);[0,1,2,3,4,5,6,7,8,9,10,11].forEach(j=>{const b=j*2.4,h=.05+(j%4)*.05,r=.13*(h/.26<.35?.55:.82)+.004;g.ball(x+Math.cos(b)*r,y+h,z+Math.sin(b)*r,.011,.015,.011,M('#ffd76a',{r:.4}))});g.ball(x,y+.27,z,.07,.025,.07,M('#219d09'))});
  else if(has(n,'Myrtilles'))spots(n,26,1).forEach(p=>g.ball(p.x,y+.07,p.z,.085,.08,.085,M('#192779',{r:.3,sp:.45,w:.2})));
  else if(has(n,'Framboises'))ring(10,R,(x,z)=>{for(let k=0;k<9;k++){const a=k*.8;g.ball(x+Math.cos(a)*(k<6?.07:.035),y+(k<6?.06:.12),z+Math.sin(a)*(k<6?.07:.035),.045,.045,.045,M('#d60045',{r:.2,sp:.65,w:.4}))}});
  else if(has(n,'Kiwi'))ring(7,R,(x,z)=>{g.cyl(.17,.17,.06,x,y,z,M('#82ce05',{r:.2,sp:.5,w:.4}));g.cyl(.06,.06,.064,x,y,z,M('#f3fbc1'))});
  else if(has(n,'Cerises'))ring(8,R,(x,z)=>{g.ball(x,y+.11,z,.12,.11,.12,M('#92000d',{r:.08,sp:.95}));g.tube('stem',t=>[t*.08,t*.22,t*t*.06],.009,x,y+.2,z,M('#5f8a0a'))});
  else if(has(n,'Vermicelles'))spots(n,240,1.1).forEach(p=>g.box(.09,.022,.022,p.x,y+p.r*.04,p.z,M(['#ff0956','#00a8f2','#ffc800','#1fd014','#8631ff'][p.i%5],{r:.25,sp:.5}),.01,0,p.a));
  else if(has(n,'cacao'))ring(7,R,(x,z,i,a)=>{for(const [h,r_,c] of [[0,.17,'#1f0e09'],[.055,.15,'#fbf8f0'],[.095,.17,'#1f0e09']])g.put(memo('oreo'+r_,()=>cyl(r_,r_,.05,36,.012)),x,y+.02+h,z,M(c,{r:.55,sp:.15}),.5,-a)});
  else if(has(n,'Copeaux'))spots(n,60,1.05).forEach(p=>g.tube('curl'+p.i%3,t=>[(t-.5)*.2,Math.sin(t*3.1)*.06,Math.sin(t*5)*.02],.022,p.x,y+.02+p.r*.05,p.z,M('#401600',{r:.3,sp:.45}),12,false,.4));
  else if(has(n,'Noisettes'))spots(n,34,1.05).forEach(p=>g.ball(p.x,y+.06,p.z,.085,.075,.08,M(p.i%3?'#e18c2a':'#8b3d05',{r:.4,sp:.35}),p.a));
  else if(has(n,'Bougies'))ring(8,R*.8,(x,z,i)=>{g.cyl(.028,.028,.42,x,y,z,M(['#ff5a8a','#2babff','#ffd020','#5ee733'][i%4]));g.ball(x,y+.5,z,.04,.085,.04,M('#ffb020',{e:.95}))});
  else if(n==='Feuille d’or')spots(n,28,1).forEach(p=>g.disc('gold'+p.i%3,.075,.008,p.x,y+.02+p.r*.05,p.z,M('#ffc41e',{r:.12,sp:1,w:.3,e:.15}),.5,p.i%3+1));
  else if(has(n,'Roses'))ring(6,R,(x,z)=>{for(let k=0;k<3;k++){const r_=.15-k*.045;g.tube('rose'+k,t=>[Math.cos(t*TAU)*r_,0,Math.sin(t*TAU)*r_],.045,x,y+.04+k*.04,z,M(['#ff5d8f','#ff8fb0','#ffb3c9'][k],{r:.4,sp:.3}),28,true)}g.ball(x,y+.14,z,.05,.05,.05,M('#fe3070'))});
  else if(has(n,'Macarons'))ring(6,R,(x,z,i,a)=>{const c=['#ff9fc0','#bdf268','#ffd45a','#c197fd'][i%4];for(const h of [0,.11])g.put(memo('mac',()=>puck(.18,.09,.6,0,0,40)),x,y+h,z,M(c,{r:.55,sp:.2}));g.put(memo('macf',()=>puck(.16,.05,.3,0,0,40)),x,y+.075,z,M('#fff3df'))});
  else if(has(n,'Guimauves'))ring(9,R,(x,z,i)=>g.cyl(.11,.11,.17,x,y,z,M(i%2?'#ff9cbc':'#fffaf8',{r:.6,w:.6}),.05));
  else if(has(n,'Cornichons'))ring(7,R,(x,z,i,a)=>g.put(memo('pick',()=>cyl(.15,.15,.05,36,.015)),x,y,z,M('#57910b',{r:.2,sp:.6}),.15,a));
 });
 open();
 if(cut)for(let i=topStart;i<objs.length;i++){const m=objs[i].t.M,d=((Math.atan2(m[14],m[12])-A+TAU*1.5)%TAU)-Math.PI;if(Math.abs(d)<H&&Math.hypot(m[12],m[14])<1.35){turn(m,4,true);turn(objs[i].t.N,3)}}
 const out={objs,at:cut?[.3,.35,.6]:[0,.55,0],dist:cut?9.8:8.2,fov:.42,pitch:cut?.64:.56,yaw:.3,shadow:2.4,bg:['#ecdece','#8f8074'],light:[-.6,.8,.5],ao:.06};
 return opt.explode?R3D.explode(out,groups,.5,{n:'Génoise',r:1.5}):out;
};

/* ---------- menu sur un plateau ---------- */
const bread=mat('#e47a03','#d16a00',{s:6,b:1.2,r:.6,sp:.22,w:.4}),crumbB=M('#ffc869',{r:.85,sp:.05}),meat=mat('#662906','#260e06',{s:11,b:3.5,r:.6,sp:.3}),crumb=mat('#ffa10b','#b66100',{k:1,q:.5,s:9,b:3.5,r:.55,sp:.25});
const RED=M('#d00900',{r:.42,sp:.3}),WHITE=M('#f6f4ee',{r:.5,sp:.3}),PAPER=M('#f4e8cd',{r:.75,sp:.1}),YEL=M('#ffc20e',{r:.4,sp:.35});
const ring=(g,key,r,th,y,m)=>g.tube(key,t=>[Math.cos(t*TAU)*r,0,Math.sin(t*TAU)*r],th,0,y,0,m,48,true);
let GAP=0,MARK=null;
function burgerAt(g,layers,paper='#efe3c6'){
 g.disc('paper',.62,.008,0,0,0,M(paper,{r:.8,sp:.1}),.16,7);
 let y=.012;const step=(h,f,n)=>{f(y);if(MARK&&n)MARK(n,y+h/2);y+=h+GAP};
 step(.13,y=>{g.put(memo('mheel2',()=>puck(.47,.13,.55,0,0,48)),0,y,0,bread);g.cyl(.43,.43,.012,0,y+.122,0,crumbB)},'Pain');
 layers.forEach((l,i)=>{
  if(l==='sauce')step(.025,y=>g.disc('msauce',.47,.03,0,y+.01,0,M('#ffa851',{r:.25,sp:.6}),.14,i+4),'Sauce');
  if(l==='meat')step(.12,y=>g.put(memo('mmeat2'+i%3,()=>puck(.5,.125,.4,.12,i%3+3,52)),0,y,0,meat),'Steak haché');
  if(l==='chick')step(.19,y=>g.put(memo('mchick2',()=>puck(.5,.19,.5,.26,9,56)),0,y,0,crumb),'Poulet pané');
  if(l==='fish')step(.17,y=>g.box(.74,.15,.68,0,y,0,crumb,.06,0,.2),'Poisson pané');
  if(l==='cheese')step(.045,y=>{const c=M('#ffad00',{r:.32,sp:.45,e:.04});g.box(.76,.03,.76,0,y,0,c,.012,0,.78);for(let k=0;k<4;k++){const a=.78+k*Math.PI/2;g.box(.17,.13,.022,Math.sin(a+.785)*.5,y-.095,Math.cos(a+.785)*.5,c,.01,0,a+.785)}},'Cheddar fondu');
  if(l==='green')step(.085,y=>{spots('shred'+i,70,.53).forEach(p=>g.tube('shr'+p.i%5,t=>[(t-.5)*.3,Math.sin(t*7+p.i%5)*.025,Math.sin(t*4)*.035],.017,p.x,y+.015+p.r*.045,p.z,M(p.i%3?'#80e002':'#caf64a',{r:.5,w:.5}),8,false,.5))},'Salade');
  if(l==='tomato')step(.075,y=>{for(const [x,z] of [[-.19,.06],[.2,-.04],[.02,.24]])g.cyl(.22,.22,.055,x,y,z,M('#e81300',{r:.22,sp:.6,w:.4}))},'Tomate');
  if(l==='pickle')step(.035,y=>{for(const [x,z] of [[-.2,.28],[.24,.22]])g.cyl(.14,.14,.03,x,y,z,M('#84af07',{r:.25,sp:.55}))},'Cornichons');
  if(l==='bread')step(.11,y=>{g.put(memo('mmid2',()=>puck(.46,.11,.4,0,0,48)),0,y,0,bread);g.cyl(.45,.45,.008,0,y+.108,0,crumbB)},'Pain');
 });
 if(MARK)MARK('Pain du dessus',y+.16);
 g.put(memo('mtop2',()=>lathe([[0,0],[.48,0],[.52,.05],[.49,.15],[.38,.25],[.2,.31],[0,.33]],56)),0,y,0,bread);
 if(!layers.includes('noseed'))spots('mseed2',34,.38).forEach(p=>g.ball(p.x,y+.325-(p.x*p.x+p.z*p.z)*.72,p.z,.028,.013,.017,M('#fff2cf',{r:.4}),p.a));
}
/* le cornet rouge évasé, sans logo */
const carton=(g,small)=>{const s=small?.74:1.08;
 g.cyl(.2*s,.34*s,.46*s,0,0,0,RED,.02);ring(g,'lip'+s,.34*s,.022*s,.46*s,RED);ring(g,'band'+s,.262*s,.018*s,.2*s,YEL);
 spots('fry2'+s,small?26:52,.27*s).forEach(p=>g.box(.048*s,(.42+p.r*.24)*s,.048*s,p.x,.24*s,p.z*.8,M(p.i%3?'#ffd24a':'#ffa808',{r:.55,sp:.2}),.01,(p.z)*.9,p.a*.15,(-p.x)*.9))};
/* gobelet : paroi, couvercle, paille rayée */
const cup=(g,body,band,h=.82,straw='#fc0d00',lid=true)=>{g.cyl(.21,.3,h,0,0,0,M(body,{r:.34,sp:.45}),.02);ring(g,'cb'+h,.252,.04,h*.45,M(band,{r:.35,sp:.45}));
 if(lid){ring(g,'cl'+h,.3,.025,h,WHITE);g.cyl(.3,.27,.07,0,h,0,M('#ffffff',{r:.12,sp:.8}),.02)}
 if(straw)for(let i=0;i<8;i++)g.box(.05,.06,.05,.02+i*.016,h+.05+i*.059,0,M(i%2?'#ffffff':straw,{r:.3,sp:.4}),.02,0,0,-.27)};
const nugget=(g,x,y,z,a,s,i)=>g.put(memo('nug2'+i%5,()=>ball(22,(c,nn,r,h)=>{const k=noise(c*r*2.4+i%5,h*2.4,nn*r*2.4)*.24;return[r*k,k*.4]})),x,y,z,crumb,0,a,0,.19*s,.11*s,.14*s);
const nuggets=(g,n)=>{const big=n>10;g.box(big?1.25:.92,.05,big?.95:.72,0,0,0,RED,.02);
 const pts=big?spots('ng20',20,.46):spots('ng6',6,.26);pts.forEach((p,i)=>nugget(g,p.x*1.15,.14+(big&&i>11?.15:0),p.z*.85,p.a,big?.9:1.05,i));
 const bw=big?1.25:.92,bd=big?.95:.72;g.box(bw,.22,.04,0,0,-bd/2,RED,.01);g.box(.04,.16,bd,-bw/2,0,0,RED,.01);g.box(.04,.16,bd,bw/2,0,0,RED,.01)};
const sauceCup=(g,c)=>{g.box(.6,.14,.46,0,0,0,WHITE,.07);g.box(.5,.02,.36,0,.135,0,M(c,{r:.07,sp:.9}),.008);g.box(.5,.012,.24,0,.19,-.26,M('#d8dade',{r:.2,sp:.85}),.004,-.75)};
function mcItem(g,n){
 if(n==='Big Duel')burgerAt(g,['sauce','green','cheese','meat','bread','sauce','green','pickle','meat']);
 else if(n==='Cheeseburger')burgerAt(g,['meat','cheese','pickle','sauce'],'#ffd23a');
 else if(n==='Double Cheeseburger')burgerAt(g,['meat','cheese','meat','cheese','pickle'],'#ffd23a');
 else if(n==='Duroyal')burgerAt(g,['meat','cheese','meat','cheese','pickle','sauce'],'#f3ac27');
 else if(n==='Duchicken')burgerAt(g,['sauce','green','chick']);
 else if(n==='Dufish')burgerAt(g,['fish','cheese','sauce','noseed'],'#7cc6fe');
 else if(has(n,'Duwrap')){const tort=mat('#ffd581','#d98e17',{k:1,q:.62,s:5,r:.6,sp:.15});
  for(const [x,z,a] of [[-.24,.05,.25],[.27,-.1,-.3]]){g.cyl(.17,.24,.62,x,0,z,tort,.03);g.cyl(.2,.25,.3,x,0,z,M('#e7bc7c',{r:.8}),.01);
   spots('wr'+x,18,.19).forEach(p=>g.ball(x+p.x,.63+p.r*.09,z+p.z,.08,.05,.07,p.i%3===0?M('#e81300',{r:.25,sp:.5}):p.i%3===1?M('#76d604',{r:.5,w:.5}):crumb,p.a))}}
 else if(has(n,'Dunuggets'))nuggets(g,has(n,'x20')?20:6);
 else if(has(n,'Wings')){const skin=mat('#d45000','#721d00',{k:1,q:.5,s:9,b:3,r:.28,sp:.6});g.disc('wp',.62,.008,0,0,0,PAPER,.1,3);
  [[-.3,.16,.5],[.22,.22,-.4],[-.06,-.2,2.6],[.34,-.16,1.7],[-.36,-.18,-1.9]].forEach(([x,z,a],i)=>{const u=Math.cos(a),v=-Math.sin(a),h=.14+(i>2?.05:0);
   g.put(memo('drum',()=>tube(t=>[(t-.5)*.46,0,0],t=>.03+Math.sin(Math.min(1,t*1.15)*Math.PI*.82)*.13,24,16)),x,h,z,skin,0,a);
   g.cyl(.034,.034,.15,x+u*.27,h-.06,z+v*.27,M('#fbebc5',{r:.5}));g.ball(x+u*.27,h+.1,z+v*.27,.055,.05,.055,M('#fbebc5',{r:.5}))})}
 else if(n==='Petite frite')carton(g,true);else if(n==='Grande frite')carton(g,false);
 else if(n==='Potatoes'){g.cyl(.3,.42,.26,0,0,0,RED,.02);ring(g,'potlip',.42,.022,.26,YEL);spots('pot2',17,.3).forEach(p=>g.put(memo('wedge2',()=>ball(14,(c,nn,r,y)=>[0,Math.max(0,c)*.05])),p.x,.3+p.r*.16,p.z,mat('#ffa201','#944a00',{k:1,q:.52,s:7,r:.55}),(p.r-.5),p.a,(p.r-.5)*1.4,.19,.075,.09))}
 else if(n==='Salade'){g.cyl(.44,.6,.24,0,0,0,M('#cae1f1',{r:.08,sp:.9,w:.8}),.02);ring(g,'salrim',.6,.022,.24,WHITE);
  spots('leaf',22,.42).forEach(p=>g.disc('lf'+p.i%5,.2,.012,p.x,.25+p.r*.14,p.z,M(['#4bb004','#88e11f','#278b03'][p.i%3],{r:.55,w:.5}),.45,p.i%5+1));
  spots('salt',7,.33).forEach(p=>g.cyl(.12,.12,.045,p.x,.4+p.r*.04,p.z,M('#f40d00',{r:.2,sp:.65,w:.4})));spots('crou',9,.36).forEach(p=>g.box(.085,.075,.085,p.x*.8,.43,-p.z*.8,crumb,.015,0,p.a))}
 else if(n==='Cola'){cup(g,'#d20700','#ffffff',.86,'#d20700')}
 else if(n==='Jus d’orange'){cup(g,'#ff9a0c','#ffd23a',.66,'#16ae2c');g.cyl(.2,.2,.04,-.36,0,.2,M('#ff8a00',{r:.3}));g.cyl(.165,.165,.046,-.36,0,.2,M('#ffc24a',{r:.2,sp:.6,w:.5}));for(let i=0;i<6;i++)g.box(.3,.004,.012,-.36,.044,.2,M('#fff0c0'),.001,0,i*Math.PI/6)}
 else if(has(n,'Milkshake')){cup(g,'#ffeeb8','#ffffff',.72,null,false);[[.26,0],[.2,.09],[.13,.17],[.06,.24]].forEach(([r,h],i)=>ring(g,'whip'+i,r,.075-i*.012,.74+h,M('#fffaee',{r:.5,w:.5,e:.08})));g.ball(0,1.07,0,.09,.09,.09,M('#d00011',{r:.08,sp:.95}));for(let i=0;i<8;i++)g.box(.05,.07,.05,.1+i*.014,.8+i*.066,.02,M(i%2?'#ffffff':'#fc0d00'),.02,0,0,-.22)}
 else if(n==='Eau'){const pet=M('#afe6ff',{r:.05,sp:1,w:.85});g.cyl(.19,.19,.6,0,0,0,pet,.05);g.cyl(.197,.197,.22,0,.2,0,M('#0065e6',{r:.4,sp:.3}),.005);ring(g,'wl',.2,.012,.31,WHITE);g.cyl(.19,.075,.22,0,.59,0,pet);g.cyl(.07,.07,.07,0,.8,0,pet);g.cyl(.085,.085,.075,0,.865,0,M('#0065e6',{r:.3,sp:.5}))}
 else if(n==='Café'){g.cyl(.5,.54,.035,0,0,0,WHITE);g.cyl(.22,.3,.4,0,.035,0,WHITE,.02);ring(g,'mugrim',.295,.022,.435,WHITE);g.cyl(.275,.275,.015,0,.422,0,M('#401900',{r:.08,sp:.8}));ring(g,'crema',.19,.03,.437,M('#cb7617',{r:.3}));
  g.tube('handle',t=>{const a=-1.4+t*2.8;return[.27+Math.cos(a)*.15,.24+Math.sin(a)*.14,0]},.033,0,0,0,WHITE,20);for(const [x,h] of [[-.08,0],[.08,.05]])g.tube('steam'+x,t=>[Math.sin(t*7)*.04,t*.34,0],.012,x,.5+h,0,M('#ffffff',{r:.9,e:.5}),20)}
 else if(n==='Duglace'){g.cyl(.26,.34,.54,0,0,0,WHITE,.02);ring(g,'mf1',.29,.035,.2,M('#0346d2',{r:.4}));ring(g,'mf2',.318,.02,.34,M('#7736cc',{r:.4}));ring(g,'mfl',.345,.022,.54,WHITE);
  [[.27,0],[.21,.09],[.14,.17],[.07,.24]].forEach(([r,h],i)=>ring(g,'ice'+i,r,.09-i*.014,.57+h,M('#fff8e4',{r:.55,w:.55,e:.05})));g.ball(0,.86,0,.06,.09,.06,M('#fff8e4',{r:.55,w:.55}));
  spots('oreo2',15,.3).forEach(p=>g.box(.08,.045,.065,p.x,.8-(p.x*p.x+p.z*p.z)*2.6,p.z,M(p.i%3?'#211008':'#402214',{r:.6,sp:.15}),.012,p.r,p.a,p.r*.6));g.box(.055,.55,.03,.17,.72,-.04,M('#fc1200',{r:.25,sp:.6}),.012,0,0,-.4)}
 else if(has(n,'Sundae')){const gl=M('#d7edfb',{r:.05,sp:1,w:.85}),ice=M('#fff6dc',{r:.55,w:.55,e:.05}),choc=M('#3e1500',{r:.05,sp:.95});g.cyl(.2,.22,.04,0,0,0,gl);g.cyl(.05,.05,.12,0,.04,0,gl);g.cyl(.13,.36,.32,0,.16,0,gl,.02);
  [[.28,0],[.2,.1],[.11,.19]].forEach(([r,h],i)=>ring(g,'su'+i,r,.1-i*.015,.51+h,ice));ring(g,'sc1',.3,.022,.6,choc);ring(g,'sc2',.2,.022,.71,choc);g.ball(0,.8,0,.13,.06,.13,choc);[[.3,.45],[-.24,.43],[.06,.47]].forEach(([x,y],i)=>g.ball(x,y,i===2?.31:.05,.025,.08,.025,choc))}
 else if(has(n,'Chausson')){const crust=mat('#f5980d','#d27500',{s:8,b:1.6,r:.45,sp:.35,w:.3}),dark=M('#924100',{r:.4,sp:.4});g.disc('wp',.66,.008,0,0,0,PAPER,.08,3);
  g.ball(0,.13,0,.56,.15,.34,crust);g.tube('edge',t=>{const a=t*TAU;return[Math.cos(a)*.57,0,Math.sin(a)*.34]},.045,0,.07,0,crust,48,true);
  for(let i=0;i<22;i++){const a=i/22*TAU;g.ball(Math.cos(a)*.59,.07,Math.sin(a)*.36,.04,.04,.04,crust)}
  for(const x of [-.24,0,.24])g.tube('cut'+x,t=>[x+(t-.5)*.16,.15*Math.sqrt(Math.max(0,1-(x*x)/.31-((t-.5)*.3)**2/.12)),(t-.5)*.3],.022,0,.135,0,dark,16)}
 else if(has(n,'Muffin')){const paper=M('#8a3a0c',{r:.7});g.cyl(.24,.32,.32,0,0,0,paper);for(let i=0;i<22;i++){const a=i/22*TAU;g.box(.03,.32,.03,Math.cos(a)*.283,0,Math.sin(a)*.283,M('#662604'),.008,Math.sin(a)*.24,0,-Math.cos(a)*.24)}
  g.put(memo('muff2',()=>ball(30,(c,nn,r,y)=>{const k=noise(c*r*3,y*3,nn*r*3)*.12;return[r*k,k]})),0,.37,0,mat('#5c2400','#2e0f00',{s:10,b:2.5,r:.7}),0,0,0,.42,.24,.42);spots('chip2',12,.3).forEach(p=>g.ball(p.x,.6-(p.x*p.x+p.z*p.z)*1.3,p.z,.05,.035,.05,M('#190901',{r:.1,sp:.85}),p.a))}
 else if(has(n,'barbecue'))sauceCup(g,'#5e1400');else if(has(n,'curry'))sauceCup(g,'#f2a400');
 else if(has(n,'Jouet')){g.box(.66,.46,.42,-.08,0,0,RED,.05);for(const s of [-1,1])g.box(.66,.22,.03,-.08,.42,s*.1,RED,.01,-s*.5);g.tube('hdl',t=>[(t-.5)*.34,Math.sin(t*Math.PI)*.19,0],.036,-.08,.62,0,YEL,20);g.tube('smile',t=>[(t-.5)*.3,-Math.sin(t*Math.PI)*.09,0],.025,-.08,.25,.22,YEL,20);
  g.ball(.38,.17,.3,.14,.17,.13,M('#18afff',{r:.25,sp:.6}));g.ball(.38,.4,.3,.13,.12,.12,M('#ffd43a',{r:.25,sp:.6}));for(const x of [-.045,.045])g.ball(.38+x,.43,.41,.023,.028,.018,M('#14141c'))}
}
const MC={'Big Duel':1,'Cheeseburger':1,'Double Cheeseburger':1,'Duroyal':1,'Duchicken':1,'Dufish':1};
R3D.mcBurger=MC;
function mcLayers(name){
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m}),labels=[],S=1.9,g=kit(add,0,0,0,S);
 table(add,-.12,'#9a5824','#673711');
 GAP=.14;MARK=(n,y)=>labels.push({n:labels.length?n:name,p:[.95,y*S,.2]});
 try{mcItem(g,name)}finally{GAP=0;MARK=null}
 const H=labels[labels.length-1].p[1]+.55,pitch=.3,half=Math.max(1.75,H*.5*Math.cos(pitch)+1.2*Math.sin(pitch)+.2);
 return {sharp:1,objs,labels,at:[0,H*.46,0],dist:half/Math.tan(.21)*1.04,fov:.42,pitch,yaw:0,shadow:Math.max(2.4,H*.8),bg:['#784119','#301604'],light:[-.55,.8,.5],ao:.06};
}
scenes.mcdo=function(names,opt={}){
 const last=names.filter(n=>MC[n]).pop();
 if(opt.explode&&last)return mcLayers(last);
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m}),g=kit(add,0,0,0);
 table(add,-.12,'#9a5824','#673711');
 g.box(4.3,.08,3.3,0,-.12,0,M('#a00e04',{r:.35,sp:.4}),.04);
 g.box(3.9,.012,2.9,0,-.038,0,M('#f5e6c9',{r:.8,sp:.08}),.004);
 const n=names.length,cols=n<=1?1:n<=4?2:n<=9?3:4,rows=Math.max(1,Math.ceil(n/cols));
 const cw=3.6/cols,rh=2.7/rows,s=Math.min(1.75,cw/1.05,rh/.85);
 names.forEach((name,i)=>{const r=Math.floor(i/cols),inRow=Math.min(cols,n-r*cols);mcItem(kit(add,(i%cols-(inRow-1)/2)*cw,-.02,(r-(rows-1)/2)*rh,s),name)});
 return {objs,at:[0,.15,0],dist:9.2,fov:.47,pitch:.85,yaw:0,shadow:3,bg:['#784119','#301604'],light:[-.55,.8,.5],ao:.06};
};

/* ---------- kebab ---------- */
scenes.kebab=function(names,opt={}){
 const groups=[];
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m}),g=kit(add,0,0,0);
 table(add,-.16,'#693917','#3d1e08');
 g.cyl(1.95,2.0,.06,0,-.15,0,M('#ece4d0',{r:.6,sp:.15}));
 const BREAD={'Pain pita':['#fbcc6f','#d0861d',1.25,.14],'Pain turc':['#f3a028','#9d5200',1.4,.24],'Galette dürüm':['#ffe09f','#da8e22',1.65,.06]};
 const chosen=names.find(n=>BREAD[n]),b=BREAD[chosen]||['#fddb8c','#e9b24c',1.3,.08];
 add(memo('kbread'+(chosen||'base'),()=>puck(b[2],b[3],.5,.025,4,90)),T(0,-.08,0),chosen==='Galette dürüm'||!chosen?mat(b[0],b[1],{k:10,q:1.62,s:7,b:.7,r:.55,sp:.22,w:.3}):mat(b[0],b[1],{k:1,q:.52,s:5,b:1.6,r:.52,sp:.28,w:.3}));
 if(chosen==='Pain turc')spots('sesk',70,1.15).forEach(p=>g.ball(p.x,.17,p.z,.04,.015,.025,M('#fff0c7'),p.a));
 const y0=b[3]-.07,order=n=>/Salade|Chou/.test(n)?1:/Viande|viande|Falafels/.test(n)?2:/Sauce|Harissa|Ketchup|Fromage/.test(n)?4:n==='Frites'||n==='Boisson fraîche'?5:3;
 const SAUCE={'Sauce blanche':['#fbf3d5','#fffdf2'],'Sauce samouraï':['#ff6f15','#ff9948'],'Harissa':['#920f00','#ca1e00'],'Ketchup':['#ae0900','#e21500'],'Sauce algérienne':['#f79f21','#ffc053'],'Fromage fondu':['#f5a400','#ffc52c']};
 const sauces=names.filter(n=>SAUCE[n]),NS=sauces.length;
 let lift=0;
 names.filter(n=>!BREAD[n]).sort((p,q)=>order(p)-order(q)).forEach((n,idx)=>{
  if(groups.length)groups[groups.length-1].to=objs.length;groups.push({n,from:objs.length,r:n==='Frites'?1.9:n==='Boisson fraîche'?.2:1.25});
  const y=y0+.03+lift;if(order(n)<4)lift=Math.min(.32,lift+.045);
  const sc=(c,f,r=b[2]-.32)=>spots(n,Math.round(c*1.35),r).forEach(f);
  const strips=(c1,c2,cnt)=>sc(cnt,p=>g.put(memo('meat'+p.i%5,()=>sheet(a=>.24*(1+.3*noise(Math.cos(a)*2+p.i%5,Math.sin(a)*2,1)),(x,z)=>Math.sin(x*13+p.i%5)*.04,.05,30,6)),p.x,y+p.r*.09,p.z,mat(c1,c2,{k:1,q:.5,s:9,b:2.4,r:.35,sp:.45}),0,p.a,(p.r-.5)*.5,1,1,.55));
  if(n==='Viande de veau')strips('#a23f04','#501a00',42);
  else if(n==='Viande de poulet')strips('#f9a631','#ae5b00',42);
  else if(n==='Double viande'){strips('#8a2f00','#3e1200',36);g.put(memo('dbl',()=>sheet(a=>.4,(x,z)=>x*x*.3,.08,30,5)),.2,y+.12,-.2,mat('#b04504','#5c1c00',{k:1,q:.5,s:8,r:.35}),0,.7)}
  else if(n==='Falafels')sc(9,p=>g.put(memo('falafel',()=>ball(22,(c,nn,r,h)=>[r*noise(c*r*6,h*6,nn*r*6)*.12,0])),p.x,y+.15,p.z,mat('#ae5b00','#643000',{s:14,b:3,r:.55}),0,p.a,0,.22,.17,.22),.8);
  else if(n==='Salade verte')sc(17,p=>{const v=p.i%5;g.put(memo('frise'+v,()=>sheet(a=>.33*(1+.22*noise(Math.cos(a)*2+v,Math.sin(a)*2,v)+.06*Math.sin(a*13+v)),(x,z,t,a)=>t*t*(Math.sin(a*8+v)*.055+Math.sin(a*19)*.022)+noise(x*11+v,z*11,3)*.022*t-Math.abs(x)*.12+.02,.012,64,10)),p.x,y+p.r*.09,p.z,mat(['#4cb002','#6bd10b','#379701'][p.i%3],'#bef456',{k:1,q:.5,s:7,b:1.4,r:.42,sp:.35,w:.6}),(p.r-.5)*.3,p.a)});
  else if(n==='Tomates')sc(10,p=>{g.put(memo('ktom',()=>cyl(.22,.22,.07,36,.02)),p.x,y+p.r*.06,p.z,M('#d80e00',{r:.18,sp:.65,w:.4}),(p.r-.5)*.3,p.a);g.ball(p.x,y+.075+p.r*.06,p.z,.1,.008,.1,M('#ff6133'))});
  else if(n==='Oignons')sc(20,p=>g.tube('koni'+p.i%3,t=>[Math.cos(t*3)*.18,0,Math.sin(t*3)*.18],.024,p.x,y+.04+p.r*.08,p.z,M(p.i%2?'#f8f0da':'#bd1d7f',{r:.25,sp:.5,w:.5}),24));
  else if(n==='Concombre')sc(11,p=>{g.cyl(.17,.17,.05,p.x,y+p.r*.07,p.z,M('#287905'));g.cyl(.14,.14,.056,p.x,y+p.r*.07,p.z,M('#d3f294',{r:.25,sp:.4,w:.5}))});
  else if(n==='Chou rouge')sc(70,p=>g.tube('kcab'+p.i%5,t=>[(t-.5)*.3,Math.sin(t*5+p.i%5)*.03,Math.sin(t*3)*.05],.018,p.x,y+p.r*.13,p.z,M('#8a0a75',{r:.4,w:.3}),10));
  else if(n==='Piments')sc(9,p=>g.put(memo('kchili',()=>tube(t=>[(t-.5)*.45,0,Math.sin(t*3)*.09],t=>.012+Math.sin(t*2.7)*.045,20,10)),p.x,y+.09,p.z,M(p.i%3?'#d01100':'#369e00',{r:.12,sp:.85}),0,p.a));
  else if(n==='Olives noires')sc(18,p=>g.tube('kol',t=>[Math.cos(t*TAU)*.075,0,Math.sin(t*TAU)*.075],.038,p.x,y+.07+p.r*.08,p.z,M('#1f0c1f',{r:.15,sp:.75}),22,true));
  else if(n==='Maïs')sc(60,p=>g.box(.08,.06,.07,p.x,y+p.r*.12,p.z,M('#ffc814',{r:.18,sp:.65,w:.5}),.028,0,p.a));
  else if(n==='Frites'){const f=kit(add,1.5,-.02,-1.05,1.3);carton(f,false,'#cc8c3f')}
  else if(n==='Boisson fraîche'){cup(kit(add,-1.6,-.08,-1.05,1.35),'#ece5d7','#2e0c00')}
  else if(SAUCE[n]){const [c1,c2]=SAUCE[n],i=sauces.indexOf(n),R=b[2],thick=n==='Fromage fondu'?.16:.12;
   /* une couche sur le pain… */
   const ang=i/NS*TAU+.9,d=NS>1?R*.34:0;
   R3D.spread(add,'bread'+n+NS,Math.cos(ang)*d,y0+.004+i*.005,Math.sin(ang)*d,R*(NS>1?.55:.7),c1,c2,i*3+1,thick);
   /* …et de larges cuillerées étalées sur la garniture */
   const rows=NS>2?2:3;for(let j=0;j<rows;j++){const zz=((j+(i+.5)/NS)/rows-.5)*R*1.25,half=Math.sqrt(Math.max(.2,R*R*.72-zz*zz));
     R3D.swipe(add,n+j,(j%2?-.08:.08),y0+.17+lift+i*.012+j*.003,zz,half*1.65,NS>3?.15:NS>1?.19:.25,c1,c2,i*5+j+1,(j%2?.22:-.16)+i*.05,thick)}}
  else{}
 });
 if(groups.length)groups[groups.length-1].to=objs.length;
 const out={objs,at:[0,.1,0],dist:9,fov:.45,pitch:.9,yaw:.2,shadow:2.6,bg:['#894a19','#321704'],light:[-.6,.75,.4],ao:.06};
 return opt.explode?R3D.explode(out,groups,.46,{n:chosen||'La base',r:b[2]}):out;
};

/* ---------- île ---------- */
const wood=M('#9a5920',{r:.65,sp:.12}),white=M('#f8f4ea',{r:.35,sp:.3}),leafm=M('#1eae14',{r:.45,sp:.3,w:.4}),water=M('#18e1ff',{r:.05,sp:.9,w:.6});
const palm=(g,h,lean=.35)=>{g.tube('trunk'+h+lean,t=>[t*t*lean,t*h,0],t=>.09-t*.045,0,0,0,M('#ac6a26',{r:.8}),24);
 for(let i=0;i<7;i++){const a=i/7*TAU;g.tube('frond'+i+h+lean,t=>[Math.cos(a)*t*.75,Math.sin(t*2.6)*.24-t*t*.22,Math.sin(a)*t*.75],t=>.015+Math.sin(Math.PI*Math.min(.95,t+.04))*.14,lean,h,0,leafm,22,false,.2)}
 for(let i=0;i<3;i++)g.ball(lean+Math.cos(i*2)*.09,h-.09,Math.sin(i*2)*.09,.085,.095,.085,M('#78400a'))};
const roof=(g,r,h,y,c)=>g.cyl(r,.02,h,0,y,0,M(c,{r:.7}),.01);
const flower=(g,x,z,c)=>{g.ball(x,.08,z,.1,.08,.1,leafm);for(let k=0;k<5;k++)g.ball(x+Math.cos(k*1.26)*.06,.17,z+Math.sin(k*1.26)*.06,.045,.025,.045,M(c));g.ball(x,.185,z,.03,.03,.03,M('#ffd020'))};
/* chaque objet a sa place : [x, z, dessin] */
const PLACE={
 'Cabane sur la plage':[-.85,.25,g=>{g.box(.7,.42,.6,0,0,0,M('#eeac4b',{r:.7}));roof(g,.66,.42,.42,'#cc8f14');g.box(.18,.28,.02,0,0,.31,wood)}],
 'Villa de luxe':[.05,-.55,g=>{g.box(1.2,.5,.7,0,0,0,white);g.box(.8,.38,.6,.1,.56,0,white);g.box(1.34,.06,.84,0,.5,0,M('#d3b68c'));g.box(.94,.06,.74,.1,.94,0,M('#d3b68c'));for(const x of [-.4,-.1,.2,.45])g.box(.2,.28,.02,x,.1,.36,M('#1fb3f3',{r:.08,sp:.9}));for(const x of [-.1,.25])g.box(.24,.22,.02,x,.62,.31,M('#1fb3f3',{r:.08,sp:.9}))}],
 'Cabane dans les arbres':[.95,-.65,g=>{g.cyl(.12,.09,1.0,0,0,0,M('#895019'));g.box(.7,.06,.6,0,.9,0,wood);g.box(.46,.34,.4,0,.96,-.05,M('#de9e41'));roof(g,.44,.3,1.3,'#38881c');g.box(.04,.95,.04,.3,0,.26,wood);g.box(.04,.95,.04,.14,0,.26,wood);for(let i=1;i<6;i++)g.box(.2,.03,.04,.22,i*.15,.26,wood)}],
 'Tente de camping':[-.5,-.7,g=>{g.cyl(.46,.02,.55,0,0,0,M('#ff5913',{r:.6}),.01);g.box(.16,.24,.02,0,0,.34,M('#421702'),.005,-.6)}],
 'Grand palmier':[-1.35,-.35,g=>palm(g,1.55)],
 'Petit palmier':[1.45,.15,g=>palm(g,.8,.2)],
 'Fleurs tropicales':[-.2,.55,g=>[[-.3,0],[0,.14],[.3,-.04],[.1,-.2],[-.15,.2]].forEach(([x,z],i)=>flower(g,x,z,['#ff1578','#ff7a10','#d313fd'][i%3]))],
 'Jungle':[.75,-.15,g=>spots('jungle',26,.55).forEach(p=>g.ball(p.x,.14+p.r*.22,p.z,.17,.14+p.r*.1,.17,M(p.i%2?'#0f8a13':'#2eb016',{r:.7}),p.a))],
 'Piscine à débordement':[.55,.55,g=>{g.box(.95,.12,.62,0,-.03,0,white,.04);g.box(.83,.03,.5,0,.075,0,water,.01)}],
 'Cascade':[-.55,-1.05,g=>{for(const [x,h,r] of [[-.2,.8,.32],[.2,.95,.34],[0,.5,.4]])g.ball(x,h*.4,-.05,r,h*.6,r*.8,M('#7c7a74',{r:.8}));g.box(.18,.8,.05,0,.05,.3,M('#bfeeff',{r:.1,sp:.9,e:.25}),.02,-.12);g.cyl(.34,.34,.05,0,0,.45,water)}],
 'Ponton en bois':[-.2,1.75,g=>{for(let i=0;i<7;i++)g.box(.55,.06,.14,0,-.02,i*.17-.35,wood);for(const x of [-.25,.25])for(const z of [0,.55])g.cyl(.04,.04,.3,x,-.24,z,wood)}],
 'Parasol et transats':[.5,1.15,g=>{g.cyl(.025,.025,.7,0,0,0,white);g.cyl(.5,.02,.2,0,.62,0,M('#ff271b',{r:.6}),.01);for(const x of [-.34,.34]){g.box(.22,.06,.5,x,.06,.08,M('#12caf5'));g.box(.22,.06,.24,x,.14,-.18,M('#12caf5'),.02,.8)}}],
 'Yacht de luxe':[2.15,.75,g=>{g.ball(0,-.02,0,.28,.19,.72,white);g.box(.36,.16,.6,0,.12,-.05,white,.07);g.box(.26,.13,.34,0,.29,-.1,M('#183354',{r:.1,sp:.9}),.05);g.box(.02,.3,.02,0,.42,-.1,white)}],
 'Petit voilier':[-2.15,.65,g=>{g.ball(0,-.02,0,.2,.14,.48,M('#e31c0f'));g.cyl(.02,.02,1.0,0,.08,0,wood);for(let i=0;i<9;i++)g.box(.015,.085,.5*(1-i/9),0,.22+i*.085,.25*(1-i/9)+.02,white,.005)}],
 'Jet-ski':[1.2,1.6,g=>{g.ball(0,.02,0,.17,.13,.42,M('#ffc414',{r:.2,sp:.7}),.7);g.box(.14,.1,.24,0,.1,0,M('#1c1c24'),.04,0,.7);for(let i=0;i<6;i++)g.ball(-.32-i*.09,-.04,-.38-i*.11,.09-i*.01,.03,.09-i*.01,M('#e8fbff',{e:.3}))}],
 'Barque':[-1.35,1.45,g=>{g.ball(0,0,0,.19,.12,.42,wood,-.6);g.ball(0,.06,0,.14,.07,.34,M('#dc9c4f'),-.6);g.box(.75,.03,.05,0,.14,0,M('#f7cc81'),.01,0,.9)}],
 'Feu de camp':[-.75,.85,g=>{for(let i=0;i<5;i++)g.box(.34,.06,.06,0,0,0,wood,.025,0,i*.63);g.ball(0,.17,0,.11,.2,.11,M('#ff7a08',{e:.95}));g.ball(0,.13,0,.06,.11,.06,M('#ffd42a',{e:.95}))}],
 'Bar de plage':[1.15,.65,g=>{g.box(.58,.34,.24,0,0,0,M('#cc7514'));g.box(.66,.05,.32,0,.34,0,wood);for(const x of [-.28,.28])g.box(.04,.82,.04,x,0,-.1,wood);g.box(.76,.07,.42,0,.82,-.05,M('#f4bf21',{r:.8}),.03,.18);for(const [x,c] of [[-.14,'#ff5a8a'],[.02,'#73e733'],[.17,'#ffb020']])g.cyl(.045,.035,.12,x,.39,0,M(c,{r:.1,sp:.8}))}],
 'Volcan':[1.0,-1.25,g=>{g.cyl(.72,.2,.95,0,0,0,M('#633827',{r:.9}));g.cyl(.18,.18,.04,0,.95,0,M('#ff5a0a',{e:.95}));for(let i=0;i<5;i++)g.ball(i*.05,1.14+i*.17,0,.12+i*.035,.1+i*.02,.12+i*.03,M('#b9b2b4',{r:.9,e:.15}))}],
 'Phare':[-1.45,-1.05,g=>{for(let i=0;i<5;i++)g.cyl(.2-i*.018,.182-i*.018,.24,0,i*.24,0,M(i%2?'#f61000':'#f8f4ea'));g.cyl(.14,.14,.18,0,1.2,0,M('#ffe66a',{e:.9}));roof(g,.18,.17,1.38,'#f61000')}],
 'Héliport':[-1.0,1.05,g=>{g.cyl(.42,.42,.06,0,-.01,0,M('#4a4e58'));for(const x of [-.13,.13])g.box(.06,.012,.34,x,.05,0,white,.004);g.box(.22,.012,.06,0,.05,0,white,.004);g.ball(0,.3,0,.2,.15,.24,M('#fcbe00',{r:.2,sp:.7}));g.box(.08,.07,.36,0,.3,-.3,M('#fcbe00'));g.box(.95,.015,.06,0,.47,0,M('#22232c'),.006,0,.5)}],
 'Tortues':[2.0,-.55,g=>[[0,0],[.3,.34]].forEach(([x,z])=>{g.ball(x,0,z,.17,.09,.2,M('#4b8915'));g.ball(x,.0,z+.25,.07,.06,.08,M('#8ec836'));for(const a of [-1,1]){g.ball(x+a*.17,-.02,z+.09,.11,.02,.05,M('#8ec836'),a*.5);g.ball(x+a*.14,-.02,z-.14,.07,.02,.04,M('#8ec836'),-a*.6)}})],
 'Dauphins':[-2.0,-.55,g=>[[0,0],[.34,.42]].forEach(([x,z],i)=>{g.tube('dolph'+i,t=>[(t-.5)*.8,Math.sin(t*Math.PI)*.34-.06,0],t=>.015+Math.sin(Math.PI*t)*.1,x,0,z,M('#709ac4',{r:.15,sp:.75}),26);g.ball(x,.37,z,.09,.11,.025,M('#5785ac'))})],
 'Hamac':[.15,.2,g=>{for(const x of [-.42,.42])g.box(.05,.5,.05,x,0,0,wood);g.tube('ham',t=>[(t-.5)*.8,.44-Math.sin(Math.PI*t)*.22,0],t=>.015+Math.sin(Math.PI*t)*.13,0,0,0,M('#ff642d',{r:.8}),24,false,.18)}]
};
scenes.island=function(names){
 const objs=[],add=(mesh,t,m)=>objs.push({mesh,t,m});
 add(memo('sea',()=>cyl(9,9,.1,96,.02)),T(0,-.36,0),mat('#008acf','#00c4f1',{k:1,q:.5,s:2.4,b:1.2,r:.08,sp:.8,w:.4}));
 add(memo('lagoon',()=>sheet(a=>2.15*(1+.1*noise(Math.cos(a)*2,Math.sin(a)*2,3)),()=>0,.02,100,8)),T(0,-.245,0),M('#3ff1f7',{r:.08,sp:.85,w:.6}));
 add(memo('isle',()=>lathe([[0,-.3],[1.86,-.3],[1.78,-.2],[1.62,-.08],[1.3,-.01],[.8,0],[0,0]],100,(c,n,r,y)=>{const k=noise(c*r*1.6,y,n*r*1.6)*.09;return[c*0+r*k,0]})),T(0,0,0),mat('#ffd681','#ffe6ac',{s:12,b:1.4,r:.85,sp:.06}));
 add(memo('grass',()=>sheet(a=>1.2*(1+.2*noise(Math.cos(a)*3,Math.sin(a)*3,8)),(x,z,t)=>.045*(1-t*t),.02,90,10)),T(-.05,-.005,-.35),mat('#46bb17','#7bdc24',{s:7,b:1.6,r:.85,sp:.08}));
 names.forEach(n=>{const p=PLACE[n];if(p)p[2](kit(add,p[0],0,p[1],1))});
 return {objs,at:[0,.2,.15],dist:11.2,fov:.47,pitch:.62,yaw:0,shadow:3.6,bg:['#a8e4ff','#047fd2'],light:[-.55,.8,.45],ao:.06};
};
scenes.outfit=()=>({objs:[],at:[0,0,0],dist:5,fov:.4,pitch:.5,shadow:2,bg:['#ffc9e6','#b06bea'],light:[-.5,.8,.5]});
scenes.apps=()=>({objs:[],at:[0,0,0],dist:5,fov:.4,pitch:.5,shadow:2,bg:['#222','#111'],light:[-.5,.8,.5]});
})();
/* ===== DUELIT : l'aperçu de chaque création se construit à chaque achat ===== */
(()=>{
'use strict';
const kind=t=>({'Pizza':'pizza','Crêpe':'crepe','Burger':'burger','Maison':'house','Chambre':'bedroom','Jardin':'garden','Téléphone':'apps','Gâteau':'cake','Menu':'mcdo','Kebab':'kebab','Île':'island','Tenue':'outfit'})[String(t||'').split(' ')[0]]||'';
const has=(n,...w)=>w.some(x=>n.includes(x));
/* hasard stable : la même garniture reste à la même place */
const rnd=seed=>{let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507)+0x6d2b79f5|0;return((h>>>0)%10000)/10000}};
const R=(x,y,w,h,f,r=3,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`;
const C=(x,y,r,f,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
const E=(x,y,rx,ry,f,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${x2}/>`;
const P=(d,f,x2='')=>`<path d="${d}" fill="${f}" ${x2}/>`;
const L=(d,s,w,x2='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x2}/>`;
const G=(inner,cls,x2='')=>`<g class="${cls||''}" ${x2}>${inner}<\/g>`;
/* n points répartis dans un disque */
const spread=(name,n,cx,cy,rad,fn)=>{const r=rnd(name);let s='';const a0=r()*6.3;for(let i=0;i<n;i++){const a=a0+i*2.39996,d=rad*Math.sqrt((i+.6)/n)*(.86+r()*.26);s+=fn(cx+Math.cos(a)*Math.min(d,rad),cy+Math.sin(a)*Math.min(d,rad),r()*360,r)}return s};
const at=(x,y,a,inner)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})">${inner}<\/g>`;

/* ---------- BURGER : des couches empilées ---------- */
const BUN={plain:['#ffbb52','#f09e2e'],brioche:['#ffac2d','#db7a00'],sesame:['#fba93a','#d67f11'],grain:['#df9038','#b06514'],whole:['#bc6f28','#8a4910'],toast:['#ffd37d','#dd8d24']};
function bun(type,top){
 const [a,b]=BUN[type];
 if(type==='toast')return {h:14,s:y=>R(42,y,116,13,a,4,`stroke="${b}" stroke-width="3"`)};
 if(!top)return {h:17,s:y=>P(`M44 ${y+1} H156 Q162 ${y+17} 140 ${y+17} H60 Q38 ${y+17} 44 ${y+1}Z`,a)+L(`M48 ${y+13} Q100 ${y+18} 152 ${y+13}`,b,3)};
 return {h:36,s:y=>P(`M42 ${y+36} Q38 ${y} 100 ${y} Q162 ${y} 158 ${y+36} Z`,a)+L(`M46 ${y+33} H154`,b,3)+E(76,y+10,17,5,'#fff5','transform=""')
  +(type==='sesame'?[[70,18],[88,9],[104,17],[122,11],[134,23],[96,27],[60,27],[116,26]].map(([x,q])=>E(x,y+q,3,1.8,'#fff3d6')).join(''):type==='grain'?[[66,20],[82,11],[101,19],[119,10],[136,22],[92,27],[57,29],[112,28],[77,29]].map(([x,q],i)=>E(x,y+q,3,2,['#53300d','#ffe59c','#84992b'][i%3])).join(''):type==='brioche'?E(100,y+9,34,4,'#ffd98a'):'')};
}
const wave=(y,h,col,edge)=>P(`M40 ${y+h*.5} q8 -${h} 17 -1 q9 ${h*.8} 18 0 q9 -${h*.8} 18 0 q9 ${h*.8} 18 0 q9 -${h*.8} 18 0 q9 ${h*.8} 17 0 q8 -${h*.7} 14 1 q-4 ${h} -20 ${h*.6} H60 q-16 1 -20 -${h*.6}Z`,col)+(edge?L(`M48 ${y+h*.6} q10 4 18 0 q9 -4 18 0 q9 4 18 0 q9 -4 18 0 q9 4 18 0 q8 -3 14 0`,edge,2):'');
const cheese=(a,b,melt)=>({h:7,s:y=>R(44,y,112,7,a,2)+P(`M56 ${y+6} q7 ${melt} 14 0 M108 ${y+6} q6 ${melt*1.4} 13 0 M138 ${y+6} l9 ${melt} l9 -${melt}`,a)+L(`M48 ${y+2} H152`,b,1.5)});
const slices=(col,inner,h,w)=>({h,s:y=>[46,82,118].map(x=>R(x,y,w,h,col,h/2)+L(`M${x+6} ${y+h/2} h${w-12}`,inner,2)).join('')});
const sauce=(col)=>({h:6,s:y=>R(48,y,104,6,col,3)+[60,97,134].map((x,i)=>E(x,y+6,3.5,4+i%2*2,col)).join('')});
function burgerLayer(n){
 if(has(n,'Steak haché'))return [30,{h:17,s:y=>R(42,y,116,17,'#792f0a',8)+L(`M50 ${y+6} h100`,'#9c4512',3)+[58,80,104,130,146].map(x=>C(x,y+12,2,'#481a03')).join('')}];
 if(has(n,'smash'))return [30,{h:25,s:y=>R(40,y,120,11,'#6c2805',5)+R(46,y+11,108,3,'#ffc02e',1)+R(38,y+14,124,11,'#792f0a',5)}];
 if(has(n,'pané'))return [30,{h:21,s:y=>P(`M44 ${y+10} q2 -12 24 -9 q14 -6 34 0 q26 -5 40 3 q18 4 14 12 q-4 9 -24 5 q-20 8 -44 1 q-30 6 -44 -12`,'#fb9909')+[60,78,95,112,131,146].map((x,i)=>C(x,y+7+i%3*4,2.6,'#ffbe49')).join('')}];
 if(has(n,'Poulet grillé'))return [30,{h:17,s:y=>R(44,y,112,17,'#efa346',8)+[62,86,110,134].map(x=>L(`M${x} ${y+3} l10 11`,'#8e490b',3)).join('')}];
 if(has(n,'végétal'))return [30,{h:17,s:y=>R(42,y,116,17,'#709f2a',8)+[56,76,98,121,143].map((x,i)=>C(x,y+6+i%2*6,2.6,['#ffa221','#d0ef7b','#9b2f19'][i%3])).join('')}];
 if(has(n,'Galette de pommes'))return [33,{h:13,s:y=>R(44,y,112,13,'#ffb327',6)+[58,77,96,115,134].map(x=>L(`M${x} ${y+4} l8 5`,'#d07b00',2)).join('')}];
 if(has(n,'Bacon'))return [50,{h:9,s:y=>L(`M42 ${y+6} q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t18 -2`,'#bf2108',7)+L(`M42 ${y+4} q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t18 -2`,'#ff9a7f',2)}];
 if(has(n,'Cheddar fondu'))return [40,cheese('#ffb000','#ffd058',15)];
 if(has(n,'Cheddar'))return [40,cheese('#ffa41b','#ffc457',8)];
 if(has(n,'Emmental'))return [40,{h:7,s:y=>R(44,y,112,7,'#ffe08a',2)+[58,84,112,138].map(x=>E(x,y+3.5,4,2,'#f4b41d')).join('')}];
 if(has(n,'Gouda'))return [40,cheese('#ffc542','#ffe08a',6)];
 if(has(n,'raclette'))return [40,cheese('#ffe9a8','#fbaa21',17)];
 if(has(n,'Mozzarella'))return [40,cheese('#fff7e2','#f0daa4',10)];
 if(has(n,'Œuf'))return [55,{h:12,s:y=>P(`M46 ${y+7} q8 -10 30 -6 q22 -5 42 1 q30 -2 36 8 q-12 9 -36 3 q-26 10 -44 1 q-24 3 -28 -7`,'#fffaf0')+E(104,y+4,15,7,'#ffb514')+E(99,y+2,5,2,'#ffe28a')}];
 if(has(n,'Salade'))return [20,{h:13,s:y=>wave(y,12,'#5ad625','#a2f963')}];
 if(has(n,'Tomate'))return [60,slices('#ff2111','#ff9b86',10,37)];
 if(has(n,'Oignons rouges'))return [65,{h:8,s:y=>[46,70,94,118].map(x=>E(x+18,y+4,17,4,'none','stroke="#c7288b" stroke-width="3"')).join('')}];
 if(has(n,'grillés')&&has(n,'Oignons'))return [65,{h:8,s:y=>L(`M46 ${y+5} q12 -7 24 0 t24 0 t24 0 t24 0 h8`,'#e19627',6)}];
 if(has(n,'caramélisés'))return [65,{h:9,s:y=>L(`M46 ${y+6} q10 -8 20 0 t22 0 t20 0 t22 0 t18 -1`,'#a34c00',6)+L(`M60 ${y+4} q10 6 20 0 M110 ${y+6} q10 -6 20 0`,'#e27b0b',4)}];
 if(has(n,'frits'))return [70,{h:11,s:y=>spread(n,16,100,y+6,1,()=>'')+[50,62,74,86,98,110,122,134,146].map((x,i)=>E(x,y+5+i%3*2,8,4,'none',`stroke="${i%2?'#ffa71e':'#d27102'}" stroke-width="3"`)).join('')}];
 if(has(n,'Cornichons'))return [62,slices('#60a119','#cfeb57',7,32)];
 if(has(n,'Jalapeños'))return [63,{h:8,s:y=>[56,82,110,138].map(x=>E(x,y+4,10,4,'#1e9c1e')+E(x,y+4,4,1.6,'#dcfb9c')).join('')}];
 if(has(n,'Avocat'))return [58,{h:10,s:y=>[50,84,118].map(x=>P(`M${x} ${y+10} q16 -20 34 0 q-16 -7 -34 0`,'#b2e835')+L(`M${x+4} ${y+8} q13 -11 26 0`,'#5f9c10',2)).join('')}];
 if(has(n,'Champignons'))return [68,{h:11,s:y=>[58,88,118,142].map(x=>P(`M${x-13} ${y+7} q13 -13 26 0 h-9 v4 h-8 v-4Z`,'#bb7238')).join('')}];
 if(has(n,'Sauce burger'))return [10,sauce('#ff9753')];
 if(has(n,'Mayonnaise'))return [11,sauce('#fff1c4')];
 if(has(n,'Ketchup'))return [12,sauce('#df0b00')];
 if(has(n,'Moutarde'))return [13,sauce('#e2b500')];
 if(has(n,'barbecue'))return [14,sauce('#791c01')];
 if(has(n,'à l’ail'))return [15,sauce('#f2f4d4')];
 if(has(n,'épicée'))return [16,sauce('#ff4b13')];
 return null;
}
const bunType=n=>has(n,'brioché')?'brioche':has(n,'sésame')?'sesame':has(n,'graines')?'grain':has(n,'complet')?'whole':has(n,'toasté')?'toast':'';
function burger(names){
 const type=names.map(bunType).filter(Boolean).pop()||'plain';
 const all=names.map((n,i)=>({n,i,l:burgerLayer(n)})).filter(x=>x.l).sort((a,b)=>a.l[0]-b.l[0]||a.i-b.i);
 const stack=[{n:'bas',...bun(type,false)}];
 const floors=names.filter(n=>has(n,'étage')).length,half=Math.ceil(all.length/2);
 all.forEach((x,k)=>{if(floors&&k===half)stack.push({n:'Deuxième étage de pain',h:14,s:y=>R(44,y,112,14,BUN[type][0],6)+L(`M50 ${y+7} h100`,BUN[type][1],2)});stack.push({n:x.n,...x.l[1]})});
 if(floors&&!all.length)stack.push({n:'Deuxième étage de pain',h:14,s:y=>R(44,y,112,14,BUN[type][0],6)});
 stack.push({n:'haut',...bun(type,true)});
 const gap=all.length?0:6,total=stack.reduce((a,l)=>a+l.h-1,gap),k=Math.min(1.12,172/total);
 let y=0;const parts=stack.map((l,i)=>{y-=l.h-1;if(i===stack.length-1)y-=gap;return {n:l.n,y,s:l.s(y)}});
 return E(100,184,82,9,'#0004')+E(100,182,86,10,'#f4f1ff')+`<g transform="translate(100 182) scale(${k}) translate(-100 0)">${parts.map(p=>G(p.s,'it',`data-n="${p.n}"`)).join('')}<\/g>`;
}

/* ---------- PIZZA ---------- */
function pizza(names){
 const fine=names.some(n=>has(n,'pâte à pizza fine','Pâte à pizza fine')),thick=names.some(n=>has(n,'épaisse')),classic=names.some(n=>has(n,'classique'));
 const rad=thick?90:86,crust=thick?18:fine?6:11,inner=rad-crust;
 let s=C(100,104,rad+1,'#0003')+C(100,100,rad,classic?'#ffbc50':'#fed68c',`stroke="${classic?'#d17914':'#efab46'}" stroke-width="4"`)+C(100,100,inner,'#ffe6ad');
 const order=n=>has(n,'Sauce tomate','Crème')?1:has(n,'Mozzarella','Emmental','Gorgonzola')?2:has(n,'Roquette','Basilic','Huile','Parmesan','Œuf')?4:3;
 names.filter(n=>!has(n,'Pâte')).sort((a,b)=>order(a)-order(b)).forEach(n=>{
  let t='';const sc=(c,f,rr=inner-9)=>spread(n,c,100,100,rr,(x,y,a)=>at(x,y,a,f(a)));
  if(has(n,'Sauce tomate'))t=C(100,100,inner-2,'#f51c00')+sc(14,()=>C(0,0,7,'#ff3915'));
  else if(has(n,'Crème'))t=C(100,100,inner-3,'#fff4dc','opacity=".95"');
  else if(has(n,'bufala'))t=sc(6,()=>C(0,0,13,'#fffdf4','stroke="#f2e3b5" stroke-width="2"'),inner-14);
  else if(has(n,'Mozzarella'))t=sc(13,()=>E(0,0,13,10,'#fff0c4','opacity=".93"'));
  else if(has(n,'Emmental'))t=sc(46,()=>R(-6,-1.2,12,2.6,'#ffd66b',1));
  else if(has(n,'Parmesan'))t=sc(34,()=>P('M-4 0 L2 -3 L4 2 Z','#fff0b8'));
  else if(has(n,'Chèvre'))t=sc(7,()=>C(0,0,9,'#fffef8','stroke="#e1d3a6" stroke-width="3"'));
  else if(has(n,'Gorgonzola'))t=sc(9,()=>E(0,0,10,8,'#faf0c4')+C(-2,1,2,'#6f8f9a')+C(4,-2,1.6,'#6f8f9a'));
  else if(has(n,'Jambon'))t=sc(9,()=>P('M-12 -5 q8 -8 18 -1 q9 6 0 12 q-12 6 -18 -11','#ff8d8d')+L('M-6 -2 q6 3 11 0','#ffd0cc',2));
  else if(has(n,'Pepperoni'))t=sc(12,()=>C(0,0,9.5,'#cd1200')+C(-3,-2,1.6,'#f76143')+C(3,3,1.4,'#f76143'));
  else if(has(n,'Chorizo'))t=sc(11,()=>C(0,0,8,'#f5450d','stroke="#9f1f00" stroke-width="2"')+C(2,-2,1.8,'#ffc998'));
  else if(has(n,'Lardons'))t=sc(18,()=>R(-6,-3,12,6,'#da4434',2)+R(-4,-1,8,2,'#febeae',1));
  else if(has(n,'Poulet'))t=sc(11,()=>R(-9,-4,18,9,'#f7b356',4)+L('M-3 -3 l4 6','#9c540c',2));
  else if(has(n,'hachée'))t=sc(26,()=>C(0,0,4.5,'#7f350b')+C(3,2,3,'#9c4512'));
  else if(has(n,'Thon'))t=sc(16,()=>P('M-7 0 q4 -7 10 -3 q6 3 0 6 q-7 4 -10 -3','#e3b68f'));
  else if(has(n,'noires','vertes'))t=sc(13,()=>E(0,0,6,5,has(n,'noires')?'#241732':'#82ae16')+C(0,0,2,has(n,'noires')?'#ffe6ad':'#e1f28d'));
  else if(has(n,'Champignons'))t=sc(10,()=>P('M-9 0 q9 -12 18 0 h-6 v7 h-6 v-7Z','#f2d5a8','stroke="#aa7138" stroke-width="1.5"'));
  else if(has(n,'Oignons'))t=sc(12,()=>L('M-8 3 q8 -12 16 0','#ad298d',3));
  else if(has(n,'Poivrons'))t=sc(14,a=>L('M-8 0 q8 -9 16 0',['#1bb22a','#fe1c0c','#ffb400'][(a|0)%3],4.5));
  else if(has(n,'cerises'))t=sc(9,()=>C(0,0,8,'#ff2414')+C(0,0,5,'#ff7a5c')+C(-2,-1,1,'#ffe2a0')+C(2,2,1,'#ffe2a0'));
  else if(has(n,'Jalapeños'))t=sc(11,()=>C(0,0,6,'none','stroke="#1e9c1e" stroke-width="3.5"')+C(1,0,1.2,'#f0faa5'));
  else if(has(n,'Ananas'))t=sc(12,()=>P('M0 -8 L8 6 L-8 6Z','#ffd23a','stroke="#e0a100" stroke-width="2"'));
  else if(has(n,'Cornichons'))t=sc(10,()=>E(0,0,7,5.5,'#6fad1c')+E(0,0,4,3,'#cfeb57'));
  else if(has(n,'Roquette'))t=sc(15,()=>P('M-12 0 q6 -8 10 -2 q5 -8 8 0 q6 -5 8 2 q-8 2 -10 7 q-4 -6 -16 -7','#35a118'));
  else if(has(n,'Basilic'))t=sc(8,()=>P('M-10 0 q10 -12 20 0 q-10 12 -20 0','#1bb22a')+L('M-8 0 h15','#85ec69',1.2));
  else if(has(n,'Maïs'))t=sc(30,()=>R(-3,-3.5,6,7,'#ffd21e',3));
  else if(has(n,'Œuf'))t=P('M72 98 q0 -28 30 -24 q28 -2 26 24 q2 26 -28 24 q-30 4 -28 -24','#fffaf0','opacity=".96"')+C(101,99,11,'#ffb514')+C(97,95,3,'#ffe28a');
  else if(has(n,'Ail'))t=sc(14,()=>E(0,0,5,2.6,'#fff6d8','stroke="#e1ca87" stroke-width="1"'));
  else if(has(n,'Huile'))t=L('M46 80 q30 -20 45 5 t55 -8 M52 122 q28 -14 48 4 t48 -6','#ff5a1a',3,'opacity=".75"')+sc(12,()=>C(0,0,1.8,'#da0e00'));
  s+=G(t,'it',`data-n="${n}"`);
 });
 return s;
}

/* ---------- CRÊPE ---------- */
function crepe(names){
 const sar=names.some(n=>has(n,'sarrasin')),fro=names.some(n=>has(n,'froment'));
 let s=C(100,104,95,'#0003')+C(100,101,95,'#fdfcff')+C(100,101,87,'#e4dff7')+C(100,100,76,sar?'#cb8a4a':fro?'#ffad34':'#ffdc8f')+C(100,100,70,sar?'#d69b5b':fro?'#ffc95d':'#ffe9b4')+spread('cuisson',16,100,100,60,(x,y,a,r)=>E(x,y,4+r()*8,3+r()*5,sar?'#a7672d':fro?'#e48311':'#f9c261','opacity=".55"'));
 const order=n=>has(n,'Beurre fondu','Sucre','chocolat','Caramel','Miel','Sirop','Confiture','marrons','cacahuète','Marmelade','Lait','Yaourt','Jus')?1:has(n,'Chantilly','glace')?3:has(n,'Vermicelles','Cannelle','sel','Piment','menthe')?4:2;
 const drizzle=(col,off,w=5)=>L(`M42 ${74+off} q18 -16 34 2 t34 0 t34 4 t14 8 M40 ${102+off} q20 -18 36 2 t36 -2 t34 4 t14 4 M50 ${130+off} q18 -16 34 2 t34 -2 t30 2`,col,w);
 names.filter(n=>!has(n,'Crêpe au')).sort((a,b)=>order(a)-order(b)).forEach(n=>{
  let t='';const sc=(c,f,rr=56)=>spread(n,c,100,100,rr,(x,y,a,r)=>at(x,y,a,f(a,r)));
  if(has(n,'Pâte à tartiner'))t=P('M58 92 q4 -34 42 -30 q42 -4 44 34 q6 40 -40 40 q-48 4 -46 -44','#783612')+L('M72 90 q14 -16 30 0 t26 6 M76 116 q14 -12 28 0','#9e521f',5);
  else if(has(n,'noir'))t=drizzle('#411a09',0,6);
  else if(has(n,'blanc'))t=drizzle('#fff3d8',9,5);
  else if(has(n,'Caramel'))t=drizzle('#e27700',-6,5);
  else if(has(n,'Miel'))t=drizzle('#ffad00',4,4);
  else if(has(n,'érable'))t=drizzle('#a84800',13,4);
  else if(has(n,'Lait concentré'))t=drizzle('#fffbe8',-11,4);
  else if(has(n,'Chantilly'))t=[[100,100,17],[62,74,11],[138,128,11]].map(([x,y,r])=>[0,1,2,3,4,5].map(i=>C(x+Math.cos(i)*r*.7,y+Math.sin(i)*r*.7,r*.55,'#fff')).join('')+C(x,y,r*.75,'#fffdf6')+L(`M${x-r*.5} ${y} q${r*.5} -${r*.8} ${r} 0 q-${r*.4} ${r*.4} -${r*.6} 0`,'#e8dec6',2)).join('');
  else if(has(n,'Fraises fraîches'))t=sc(9,()=>P('M0 10 q-14 -10 -9 -18 q9 -5 9 2 q0 -7 9 -2 q5 8 -9 18','#ff0a16')+L('M0 6 v-10','#ffb0a8',2)+C(-4,-3,1,'#ffe08a')+C(4,-3,1,'#ffe08a'));
  else if(has(n,'banane'))t=sc(9,()=>C(0,0,9,'#ffedac','stroke="#ffcf43" stroke-width="2"')+C(-2,-1,1.3,'#d09a16')+C(2,-1,1.3,'#d09a16')+C(0,3,1.3,'#d09a16'));
  else if(has(n,'Myrtilles'))t=sc(16,()=>C(0,0,6,'#273cbc')+C(-2,-2,1.8,'#7e90f7'));
  else if(has(n,'Framboises'))t=sc(10,()=>[[-4,0],[4,0],[0,-4],[0,4],[0,0]].map(([x,y])=>C(x,y,3.8,'#f40664','stroke="#b8004a" stroke-width=".8"')).join(''));
  else if(has(n,'Pommes'))t=sc(8,()=>P('M-12 3 q12 -17 24 0 q-12 -5 -24 0','#fca91e','stroke="#c06502" stroke-width="2"'));
  else if(has(n,'glace vanille','glace chocolat'))t=(v=>{const x=v?78:126,y=v?116:82;return E(x+2,y+14,22,7,'#0003')+C(x,y,21,v?'#fff0bd':'#894117')+L(`M${x-20} ${y+8} q10 10 20 3 q10 8 20 -3`,v?'#fedc7c':'#662c0a',5)+E(x-7,y-8,6,4,'#fff6')})(has(n,'vanille'));
  else if(has(n,'Sucre'))t=sc(70,()=>R(-1.2,-1.2,2.4,2.4,'#fff',0),64);
  else if(has(n,'citron'))t=C(142,62,18,'#ffe23a','stroke="#e8b800" stroke-width="3"')+[0,60,120,180,240,300].map(a=>at(142,62,a,P('M0 0 L13 -6 L13 6Z','#fff6a8'))).join('');
  else if(has(n,'Beurre fondu'))t=E(102,104,28,19,'#ffe27a','opacity=".8"')+R(90,92,22,17,'#ffef9e',3,'stroke="#ffcf23" stroke-width="2"');
  else if(has(n,'Confiture'))t=P('M64 108 q0 -22 26 -20 q28 -10 36 14 q8 26 -28 26 q-32 4 -34 -20','#ce062d','opacity=".92"')+sc(9,()=>C(0,0,2.5,'#ff435d'),24);
  else if(has(n,'marrons'))t=P('M70 74 q22 -14 44 0 q18 18 -6 30 q-30 12 -44 -4 q-8 -16 6 -26','#9a5824');
  else if(has(n,'cacahuète'))t=P('M88 118 q22 -18 44 -2 q14 20 -10 28 q-34 8 -40 -10 q-2 -10 6 -16','#de8e21')+L('M94 126 q14 -8 30 0','#f5b14d',3);
  else if(has(n,'Noisettes'))t=sc(18,()=>C(0,0,4.5,'#be6716')+C(-1,-1,1.6,'#f3b35d'));
  else if(has(n,'Amandes'))t=sc(18,()=>E(0,0,8,3.6,'#ffe2a8','stroke="#ce8d35" stroke-width="1.4"'));
  else if(has(n,'coco'))t=sc(60,()=>R(-4,-.9,8,2,'#fff',1),62);
  else if(has(n,'biscuits'))t=sc(18,()=>P('M-5 -3 L3 -5 L6 2 L-1 5Z','#e18c26')+C(1,0,1.3,'#542908'));
  else if(has(n,'Guimauves'))t=sc(10,a=>R(-7,-6,14,12,(a|0)%2?'#ffb7cf':'#fff',5,'stroke="#f78cb1" stroke-width="1"'));
  else if(has(n,'Vermicelles'))t=sc(56,a=>R(-4,-1.2,8,2.6,['#ff4d7e','#3ac3ff','#ffd21e','#51e945','#9b6bff'][(a|0)%5],1),62);
  else if(has(n,'Cannelle'))t=sc(80,()=>C(0,0,1.4,'#ac4700'),62);
  else if(has(n,'Yaourt'))t=P('M62 82 q18 -20 40 -4 q24 8 6 26 q-28 16 -46 0 q-10 -10 0 -22','#fffefa');
  else if(has(n,'menthe'))t=[[96,62,-30],[112,66,35],[104,74,5]].map(([x,y,a])=>at(x,y,a,P('M-11 0 q11 -13 22 0 q-11 13 -22 0','#19c443')+L('M-9 0 h17','#9cf8ac',1.2))).join('');
  else if(has(n,'Marmelade'))t=P('M106 78 q24 -12 34 10 q6 24 -20 24 q-26 -2 -14 -34','#ff8b03','opacity=".92"')+sc(8,()=>L('M-4 0 q4 -3 8 0','#ffc25a',2),40);
  else if(has(n,'Gingembre'))t=sc(14,()=>R(-4,-4,8,8,'#ffc133',2,'stroke="#fff3c8" stroke-width="1"'));
  else if(has(n,'Piment'))t=sc(20,()=>R(-3,-1,6,2.4,'#f00d00',1),56)+P('M128 58 q22 -2 24 22 q-10 -16 -24 -14Z','#f00d00')+L('M129 60 l-6 -7','#1e9c1e',3);
  else if(has(n,'sel'))t=sc(18,()=>R(-2,-2,4,4,'#fff',1,'stroke="#b2c2df" stroke-width=".8"'));
  s+=G(t,'it',`data-n="${n}"`);
 });
 return s;
}

/* ---------- objets posés : chambre, maison, jardin ---------- */
/* chaque dessin tient dans 40×30, posé sur sa base (bas au centre = 0,0) */
const legs=(w,h,c='#773a15')=>R(-w/2+2,-h,3,h,c,1)+R(w/2-5,-h,3,h,c,1);
const sofa=(w,c,d)=>R(-w/2,-20,w,12,d,5)+R(-w/2,-12,w,10,c,3)+R(-w/2-3,-17,7,15,d,3)+R(w/2-4,-17,7,15,d,3)+L(`M0 -12 v9`,d,1.5)+R(-w/2+2,-2,4,3,'#53270f',1)+R(w/2-6,-2,4,3,'#53270f',1);
const chair=(c,d,tall)=>R(-9,-28-tall,18,18+tall,d,5)+R(-11,-13,22,7,c,3)+legs(20,7,'#53270f');
const bed=(w,head,cover)=>R(-w/2,-27,7,27,head,3)+R(-w/2+6,-13,w-6,9,'#fff',3)+R(-w/2+8,-18,13,7,'#eef2ff',3)+R(-w/2+22,-15,w-22,11,cover,3)+legs(w,4);
const wardrobe=R(-13,-44,26,44,'#ab6a31',3)+L('M0 -42 v38','#76441a',1.5)+C(-3,-22,1.6,'#ffe08a')+C(3,-22,1.6,'#ffe08a');
const chest=(w,h,c)=>R(-w/2,-h,w,h-2,c,3)+[1,2].map(i=>L(`M${-w/2+3} ${-h+i*(h-2)/3} h${w-6}`,'#0004',1.2)+R(-3,-h+i*(h-2)/3-5,6,2,'#ffe08a',1)).join('')+legs(w,3);
const mirror=glow=>E(0,-22,11,20,glow?'#fff2a8':'#ce8d35')+E(0,-22,8,17,'#bfe6ff')+L('M-4 -32 l6 -5','#fff',2);
const lamp=c=>R(-7,-3,14,3,'#555a70',1)+R(-1,-26,2,23,'#555a70',0)+P('M-10 -24 L-6 -36 H6 L10 -24Z',c)+E(0,-22,11,3,'#fff5a855');
const plant=h=>P('M-8 -12 H8 L6 0 H-6Z','#e25e21')+[[0,-h,9],[-8,-h+7,8],[8,-h+6,8],[-3,-h+12,8],[5,-h+13,7]].map(([x,y,r],i)=>C(x,y,r,i%2?'#2bc245':'#1ea040')).join('');
const screen_=(w,h,c)=>R(-w/2,-h-6,w,h,'#18182d',2)+R(-w/2+2,-h-4,w-4,h-4,c,1)+R(-2,-6,4,4,'#444',0)+R(-9,-2,18,2,'#444',1);
const frame_=R(-13,-22,26,20,'#f3ac27',2)+R(-10,-19,20,14,'#8fd0ff',1)+P('M-10 -5 L-3 -14 L2 -9 L5 -12 L10 -5Z','#2eab53')+C(5,-15,2.4,'#ffe23a');
const table=(w,h)=>R(-w/2,-h,w,4,'#bb702c',2)+legs(w-4,h-3);
const basket=c=>P('M-12 -16 H12 L9 0 H-9Z',c)+L('M-12 -10 h24 M-10 -5 h20','#0003',1.5)+L('M-8 -16 q8 -12 16 0',c,2.5);
const teddy=(s,c)=>`<g transform="scale(${s})">`+C(-8,-30,5,c)+C(8,-30,5,c)+C(0,-23,10,c)+E(0,-8,11,10,c)+E(-11,-10,4,7,c)+E(11,-10,4,7,c)+E(0,-20,5,4,'#ffe0b8')+C(-3,-26,1.4,'#222')+C(3,-26,1.4,'#222')+`<\/g>`;
const fridge=w=>R(-w/2,-40,w,40,'#dbe5f6',3,'stroke="#92a3c5" stroke-width="1.2"')+L(`M${-w/2} -26 h${w}`,'#92a3c5',1.2)+R(w/2-5,-37,2,8,'#7a869e',1)+R(w/2-5,-22,2,10,'#7a869e',1)+(w>22?L('M0 -40 v40','#92a3c5',1.2):'');
/* [zone, ordre, dessin] — zone = emplacement ; les doublons se serrent à côté */
function bedroomItem(n){
 if(has(n,'Lit simple'))return ['bed',bed(46,'#9a5922','#5aa9ff')];
 if(has(n,'double'))return ['bed',bed(58,'#88471c','#a86bff')];
 if(has(n,'king'))return ['bed',bed(66,'#f3ac27','#ff2f62')+C(-30,-29,3,'#ffd86b')];
 if(has(n,'Petit canapé'))return ['sofa',sofa(32,'#ff8a65','#fc511e')];
 if(has(n,'Grand canapé'))return ['sofa',sofa(44,'#37d8bf','#16ae95')];
 if(has(n,'Grand miroir'))return ['mirror',mirror(false)];
 if(has(n,'Miroir lumineux'))return ['mirror',mirror(true)];
 if(has(n,'Lampe design'))return ['lamp',lamp('#ffcf4a')];
 if(has(n,'ambiance'))return ['lamp',`<g transform="scale(.8)">${lamp('#ff7ab8')}<\/g>`];
 if(has(n,'coussin'))return ['floor',E(0,-6,13,7,'#ff6f91')+C(0,-6,2,'#fff')];
 if(has(n,'compact'))return ['desk',table(34,18)+`<g transform="translate(0 -17)">${screen_(20,15,'#4fffcf')}<\/g>`];
 if(has(n,'Grand bureau'))return ['desk',table(48,19)+`<g transform="translate(-10 -18)">${screen_(22,17,'#8a6bff')}<\/g><g transform="translate(13 -18)">${screen_(18,15,'#3ac3ff')}<\/g>`];
 if(has(n,'chaise de bureau'))return ['chair',chair('#8a93ad','#5d657d',0)];
 if(has(n,'Chaise gaming'))return ['chair',chair('#21213f','#ff1f3e',6)];
 if(has(n,'Fauteuil gaming'))return ['chair',chair('#191932','#7d4bff',10)+L('M-6 -34 v18 M6 -34 v18','#11fee8',2)];
 if(has(n,'Petite commode'))return ['chest',chest(24,20,'#de893d')];
 if(has(n,'Grande commode'))return ['chest',chest(36,27,'#f4eee1')];
 if(has(n,'Tableau'))return ['wall',frame_];
 if(has(n,'linge'))return ['floor',basket('#dd9d46')+E(0,-16,9,4,'#8fd0ff')];
 if(has(n,'Rideaux'))return ['curtain',''];
 if(has(n,'Télévision'))return ['wall',screen_(38,25,'#4aa8ff')];
 if(has(n,'Plante'))return ['plant',plant(28)];
 if(has(n,'armoire'))return ['wardrobe',wardrobe];
 if(has(n,'Console'))return ['floor',R(-11,-9,22,9,'#f4f4ff',3)+C(-5,-5,2,'#ff1f3e')+C(5,-5,2,'#3a7bff')];
 if(has(n,'Casque'))return ['top',L('M-8 -6 q0 -14 8 -14 q8 0 8 14','#21213f',3.5)+R(-11,-9,6,9,'#ff1f3e',3)+R(5,-9,6,9,'#ff1f3e',3)];
 if(has(n,'Souris'))return ['top',E(0,-5,5,6,'#21213f')+L('M0 -11 v5','#11fee8',1.5)];
 if(has(n,'Clavier'))return ['top',R(-12,-7,24,7,'#21213f',2)+[-8,-4,0,4,8].map((x,i)=>R(x-1.5,-5,3,3,['#ff4d7e','#ffd21e','#51e945','#3ac3ff','#9b6bff'][i],.5)).join('')];
 if(has(n,'Peluche'))return ['floor',teddy(1,'#de893d')];
 if(has(n,'tapis','Tapis','mouton'))return ['rug',E(0,0,52,13,'#d9cbb6')+E(0,0,49,11.6,'#f3ebdf')];
 if(has(n,'frigo'))return ['chest',fridge(18)];
 return null;
}
function houseItem(n){
 if(has(n,'deux places'))return ['salon',sofa(28,'#ff8a65','#fc511e')];
 if(has(n,'familial'))return ['salon',sofa(40,'#37d8bf','#16ae95')];
 if(has(n,'angle'))return ['salon',sofa(40,'#8a93ad','#5d657d')+R(12,-9,12,8,'#8a93ad',3)];
 if(has(n,'luxe premium'))return ['salon',sofa(42,'#fbe6bc','#f3ac27')];
 if(has(n,'Petite télévision'))return ['salon',screen_(20,14,'#4aa8ff')];
 if(has(n,'géante'))return ['salon',screen_(36,23,'#8a6bff')];
 if(has(n,'Lit simple'))return ['nuit',bed(38,'#9a5922','#5aa9ff')];
 if(has(n,'king'))return ['nuit',bed(52,'#f3ac27','#ff2f62')];
 if(has(n,'plante'))return ['salon',plant(28)];
 if(has(n,'Miroir'))return ['bain',mirror(false)];
 if(has(n,'Petite chaise'))return ['repas',chair('#ffd07a','#e28d21',0)];
 if(has(n,'Fauteuil classique'))return ['salon',sofa(20,'#db5575','#b53353')];
 if(has(n,'Fauteuil de luxe'))return ['salon',sofa(22,'#7d4bff','#f3ac27')];
 if(has(n,'Tableau'))return ['nuit',frame_];
 if(has(n,'compact'))return ['repas',fridge(18)];
 if(has(n,'américain'))return ['repas',fridge(30)];
 if(has(n,'Petite table'))return ['repas',table(24,15)];
 if(has(n,'familiale'))return ['repas',table(42,17)+E(-8,-20,5,2,'#fff')+E(9,-20,5,2,'#fff')];
 if(has(n,'Suspension'))return ['repas',`<g transform="translate(0 -34)">${L('M0 -14 v8','#555',1.5)+P('M-11 0 q11 -14 22 0Z','#ffcf4a')+E(0,2,9,3,'#fff5a877')}<\/g>`];
 if(has(n,'Baignoire'))return ['bain',P('M-18 -13 H18 Q17 0 8 -1 H-8 Q-17 0 -18 -13Z','#fff','stroke="#9ab" stroke-width="1"')+E(0,-13,17,3,'#8fd8ff')+C(-7,-17,3,'#fff')+C(1,-18,4,'#fff')];
 if(has(n,'Douche'))return ['bain',R(-11,-40,22,40,'#bfe9ff88',2,'stroke="#57aaeb" stroke-width="1.5"')+L('M-4 -36 h10','#667',2.5)+L('M-2 -30 v14 M3 -32 v16 M7 -28 v12','#239eff',1.2)];
 if(has(n,'Lave-linge'))return ['bain',R(-11,-24,22,24,'#f2f5fb',3,'stroke="#92a3c5" stroke-width="1"')+C(0,-11,7,'#8fd8ff','stroke="#7a869e" stroke-width="2.5"')+R(-8,-21,6,2,'#ff1f3e',1)];
 if(has(n,'baie vitrée'))return ['salon',R(-22,-34,44,34,'#bfe9ff',2,'stroke="#fff" stroke-width="3"')+L('M0 -34 v34','#fff',2.5)+L('M-16 -28 l10 -4','#fff',2)];
 if(has(n,'Terrasse'))return ['dehors',R(-24,-5,48,5,'#bb702c',1)+L('M-24 -5 v-12 M-12 -5 v-12 M24 -5 v-12 M-24 -15 h48','#de8f40',2.5)+`<g transform="translate(9 -5) scale(.55)">${plant(26)}<\/g>`];
 if(has(n,'Cheminée'))return ['salon',R(-16,-30,32,30,'#cb4524',2)+R(-19,-33,38,5,'#9b2f17',1)+R(-9,-17,18,17,'#2f110b',7)+P('M0 -14 q8 7 0 13 q-8 -5 0 -13','#ff8a1e')+P('M0 -8 q4 4 0 7 q-4 -3 0 -7','#ffe23a')];
 if(has(n,'Cave'))return ['loisir',R(-15,-32,30,32,'#773a15',2)+[0,1,2].map(r=>[-9,0,9].map(x=>C(x,-25+r*9,3.4,'#8b0730')).join('')).join('')];
 if(has(n,'cinéma'))return ['loisir',R(-24,-38,48,26,'#18182d',2)+R(-21,-35,42,20,'#cfe8ff',1)+P('M-4 -30 l9 5 l-9 5Z','#ff1f3e')+[-14,0,14].map(x=>R(x-6,-9,12,9,'#dc1033',3)).join('')];
 if(has(n,'Piscine'))return ['loisir',R(-27,-9,54,9,'#dbe5f6',2)+R(-24,-8,48,6,'#2fb5ff',2)+L('M-18 -5 q5 -3 10 0 t10 0 t10 0','#fff',1.4)+L('M18 -9 v-12 q6 -4 8 2 v10','#92a3c5',2)];
 if(has(n,'Sauna'))return ['loisir',R(-18,-36,36,36,'#de893d',2)+L('M-9 -36 v36 M0 -36 v36 M9 -36 v36','#9a5922',1.2)+R(-13,-13,26,4,'#9a5922',1)+L('M-6 -20 q-4 -5 0 -10 M6 -20 q4 -5 0 -10','#fff',1.8)];
 if(has(n,'Décoration'))return ['salon',P('M0 -26 l9 9 l-9 14 l-9 -14Z','#7fe9ff','stroke="#0fa5e3" stroke-width="1.2"')+R(-7,-3,14,3,'#f3ac27',1)];
 return null;
}
function gardenItem(n){
 if(has(n,'Grande plante'))return ['bord',plant(34)];
 if(has(n,'Petite chaise'))return ['coin',chair('#ffd07a','#e28d21',0)];
 if(has(n,'classique'))return ['coin',chair('#8fd0ff','#2188e1',2)];
 if(has(n,'Fauteuil de jardin premium'))return ['coin',chair('#fbe6bc','#ce8d35',5)];
 if(has(n,'Piscine'))return ['centre',E(0,-7,27,11,'#ff8a3d')+E(0,-9,22,8,'#4cc6ff')+L('M-12 -9 q6 -4 12 0 t12 0','#fff',1.5)];
 if(has(n,'Arbre'))return ['fond',R(-4,-26,8,26,'#9a5922',2)+C(0,-42,18,'#2db03c')+C(-13,-32,12,'#39c549')+C(13,-33,12,'#269a37')];
 if(has(n,'Parasol'))return ['coin',L('M0 0 v-40','#8a93ad',2.5)+P('M-24 -36 q24 -24 48 0Z','#ff2f62')+P('M-8 -36 q8 -23 16 0Z','#fff')];
 if(has(n,'Petit canapé'))return ['salon',sofa(30,'#ff9a76','#f16436')];
 if(has(n,'Grand canapé'))return ['salon',sofa(44,'#ece4d0','#c1b08b')];
 if(has(n,'angle'))return ['salon',sofa(46,'#8a93ad','#5d657d')+R(14,-9,14,8,'#8a93ad',3)];
 if(has(n,'Brasero'))return ['devant',P('M-12 -10 H12 L8 -2 H-8Z','#444a60')+P('M0 -28 q11 11 3 18 h-7 q-7 -8 4 -18','#ff8a1e')+P('M0 -20 q5 5 1 10 h-3 q-3 -5 2 -10','#ffe23a')];
 if(has(n,'Guirlande'))return ['ciel',''];
 if(has(n,'Fontaine'))return ['centre',E(0,-4,19,6,'#c3cde5')+E(0,-6,15,4,'#6fd0ff')+R(-3,-24,6,18,'#c3cde5',2)+E(0,-24,10,3,'#c3cde5')+L('M0 -26 q-10 -14 -13 8 M0 -26 q10 -14 13 8 M0 -26 v-9','#8fdcff',1.6)];
 if(has(n,'Petite table'))return ['salon',table(22,13)];
 if(has(n,'Grande table'))return ['salon',table(40,17)];
 if(has(n,'Massif'))return ['devant',E(0,-4,19,6,'#2db03c')+[[-13,-8,'#ff4d7e'],[-5,-13,'#ffd21e'],[4,-9,'#9b6bff'],[12,-12,'#ff8a3d'],[0,-5,'#fff']].map(([x,y,c])=>C(x,y,4,c)+C(x,y,1.4,'#ffe98a')).join('')];
 if(has(n,'abri'))return ['fond',R(-18,-30,36,30,'#de893d',2)+P('M-23 -28 L0 -46 L23 -28Z','#bc3826')+R(-6,-19,12,19,'#88471c',1)];
 if(has(n,'pique-nique'))return ['devant',R(-19,-3,38,3,'#ff1f3e',1)+L('M-13 -2 h26','#fff',1)+`<g transform="translate(0 -3)">${basket('#dd9d46')}<\/g>`];
 if(has(n,'Toboggan'))return ['fond',L('M-14 0 v-32 M-8 0 v-32 M-14 -10 h6 M-14 -20 h6','#8a93ad',2.5)+L('M-10 -32 q14 6 18 20 t14 10','#ffb400',7)];
 if(has(n,'Jardinière'))return ['bord',R(-13,-12,26,12,'#444a60',2)+[-7,0,7].map(x=>C(x,-16,6,'#39c549')).join('')];
 if(has(n,'Bassin'))return ['centre',E(0,-6,24,9,'#92a3c5')+E(0,-7,20,7,'#28b8ff')+E(-7,-8,6,3,'#2db03c')+C(-6,-11,3,'#ff9ac0')+E(8,-5,5,2.4,'#39c549')];
 if(has(n,'Rochers'))return ['devant',P('M-19 0 q2 -15 14 -13 q8 2 8 13Z','#9aa0ae')+P('M-1 0 q3 -10 12 -9 q9 2 8 9Z','#7f8595')];
 if(has(n,'Palmier'))return ['fond',L('M2 0 q-6 -24 0 -46','#bb702c',6)+[-150,-105,-60,-15,30].map(a=>at(2,-47,a+40,E(14,0,15,4,'#1bb23d'))).join('')];
 if(has(n,'lavande'))return ['devant',[-14,-7,0,7,14].map((x,i)=>L(`M${x} 0 v${-12-i%2*3}`,'#309e3c',1.8)+E(x,-16-i%2*3,3,7,'#8443f7')).join('')];
 if(has(n,'Mur végétal'))return ['fond',R(-22,-40,44,40,'#218830',3)+spread('mur',34,0,-20,19,(x,y,a)=>at(x,y,a,E(0,0,5,3,['#39c549','#5ee15f','#28b03e'][(a|0)%3])))];
 if(has(n,'Banc simple'))return ['coin',R(-18,-13,36,4,'#de893d',1)+R(-18,-24,36,4,'#de893d',1)+legs(34,10)+L('M-14 -22 v10 M14 -22 v10','#773a15',2)];
 if(has(n,'Banc design'))return ['coin',P('M-21 -12 H21 V-8 H-21Z M-19 -12 q-3 -16 8 -16 H11 q11 0 8 16Z','#f3f0ff')+legs(38,8,'#7d4bff')];
 if(has(n,'Barbecue'))return ['coin',E(0,-22,14,8,'#2a2d3c')+R(-14,-24,28,3,'#565c72',1)+L('M-9 -16 L-12 0 M9 -16 L12 0','#565c72',2.5)+L('M-5 -28 q-3 -5 0 -9 M5 -28 q3 -5 0 -9','#dde',1.8)];
 if(has(n,'Petit transat'))return ['devant',L('M-18 -10 H6 L18 -24','#ff8a3d',6)+legs(30,8,'#9a5922')];
 if(has(n,'Grand transat'))return ['devant',L('M-24 -11 H8 L23 -28','#37d8bf',8)+R(14,-32,11,6,'#fff',3)+legs(40,9,'#9a5922')];
 return null;
}
/* répartit les objets dans les emplacements d'une zone, en les rétrécissant s'il y en a beaucoup */
function place(items,zones){
 const by={};items.forEach(([z,svg,n])=>(by[z]=by[z]||[]).push({svg,n}));
 let out='';
 for(const [z,[x,y,w,s]] of Object.entries(zones)){
  const list=by[z];if(!list)continue;const k=list.length,cols=Math.min(k,3),step=w/cols,sc=s*Math.max(.8,Math.min(1,cols>1?step/(40*s):1));
  list.forEach((o,i)=>{const col=i%cols,row=Math.floor(i/cols);out+=G(`<g transform="translate(${x-w/2+step*(col+.5)} ${y-row*13*s}) scale(${sc})">${o.svg}<\/g>`,'it',`data-n="${o.n}"`)});
 }
 return out;
}
const collect=(names,fn)=>names.map(n=>{const x=fn(n);return x&&[x[0],x[1],n]}).filter(Boolean);
function bedroom(names){
 const it=collect(names,bedroomItem),cur=it.some(x=>x[0]==='curtain');
 let s=R(0,0,200,128,'#d6cdf5',0)+R(0,128,200,72,'#da9a59',0)+[150,174].map(y=>L(`M0 ${y} H200`,'#c17f49',1)).join('')+L('M0 128 H200','#957ad5',4)
  +R(76,22,48,44,'#9fd8ff',3,'stroke="#fff" stroke-width="4"')+L('M100 22 v44 M76 44 h48','#fff',2.5)+C(112,33,6,'#fff6b0');
 if(cur)s+=G(P('M66 16 H86 Q80 46 88 74 H66Z','#ff3f6e')+P('M134 16 H114 Q120 46 112 74 H134Z','#ff3f6e')+R(62,13,76,5,'#9a5922',2),'it','data-n="Rideaux élégants"');
 return s+place(it,{wall:[100,112,190,1.15],mirror:[180,120,36,1.4],wardrobe:[21,140,38,1.6],rug:[100,170,100,1.1],bed:[62,162,86,1.5],desk:[154,150,80,1.35],chest:[118,138,56,1.15],chair:[160,176,44,1.35],sofa:[50,196,90,1.3],lamp:[108,158,36,1.4],plant:[184,186,30,1.4],floor:[124,197,96,1.25],top:[178,197,44,1.3]});
}
function house(names){
 const it=collect(names,houseItem);
 const room=(x,y,w,c,label)=>R(x,y,w,52,c,2)+R(x,y+44,w,8,'#cb8a4a',0)+`<text x="${x+4}" y="${y+10}" font-size="7" font-weight="700" fill="#0006" font-family="system-ui">${label}<\/text>`;
 const s=R(0,0,200,200,'#bfe6ff',0)+R(0,184,200,16,'#64d547',0)+P('M8 48 L100 8 L192 48Z','#e04326')+R(14,46,172,138,'#9a5922',3)
  +room(18,50,82,'#e9e0fb','Chambre')+room(102,50,80,'#d6f1ff','Salle de bain')+room(18,104,82,'#ffeccc','Salon')+room(102,104,80,'#e3fcd3','Cuisine')+room(18,158,164,'#f7dcf2','Loisirs').replace(/height="52"/,'height="26"');
 return s+place(it,{nuit:[59,98,78,1.05],bain:[142,98,76,1.05],salon:[59,152,80,1.05],repas:[142,152,76,1],loisir:[100,183,156,.72],dehors:[172,198,48,.9]});
}
function garden(names){
 const it=collect(names,gardenItem);
 let s=R(0,0,200,90,'#aee0ff',0)+C(170,22,13,'#ffe56b')+R(0,86,200,114,'#67d749',0)+[110,140,170].map(y=>L(`M0 ${y} H200`,'#5bcb3e',6)).join('')
  +Array.from({length:13},(_,i)=>P(`M${i*16+2} 96 V70 l5 -7 l5 7 V96Z`,'#f4d59d')).join('')+R(0,76,200,4,'#e1b972',0);
 if(it.some(x=>x[0]==='ciel'))s+=G(L('M0 14 Q50 44 100 18 Q150 44 200 14','#614a33',1.2)+[[14,22],[30,29],[48,31],[66,29],[84,23],[116,23],[134,29],[152,31],[170,29],[186,22]].map(([x,y],i)=>C(x,y+3,3.4,['#ffd21e','#ff6f91','#6fe0ff'][i%3])).join(''),'it','data-n="Guirlande lumineuse"');
 return s+place(it,{fond:[100,110,192,1.25],bord:[18,136,32,1.3],centre:[106,150,90,1.4],coin:[162,160,74,1.35],salon:[48,170,92,1.35],devant:[100,197,192,1.2]});
}
const DRAW={pizza,crepe,burger,house,bedroom,garden};
/* image en relief ; le dessin plat ne sert que si l'appareil ne sait pas faire la 3D */
const shots=new Map();
const WAIT='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="g"><stop offset="0" stop-color="#8a5cff"/><stop offset="1" stop-color="#3a10a8"/></radialGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="100" cy="100" r="26" fill="none" stroke="#ffd21e" stroke-width="9" stroke-linecap="round" stroke-dasharray="110 60"><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="1s" repeatCount="indefinite"/></circle></svg>');
function shot(k,names,px,opt){
 const P=window.dlPhoto,photo=!(opt&&(opt.explode||opt.cut))&&P&&P.on(k,names);
 const key=JSON.stringify([k,names,px,!!(opt&&opt.explode),photo&&P.stamp,!!(opt&&opt.cut),window.dlLay&&dlLay.stamp]);let r;if(!photo&&k!=='apps'&&window.dl3D&&dl3D.has(k))return dl3D.shot(k,names,Math.min(px,720),opt&&opt.explode?{explode:1}:opt&&opt.cut?{cut:1}:{})||{url:WAIT,labels:[],wait:1};r=shots.get(key);if(r)return r;
 names=names.map(n=>n.split('§')[0]);
 if(!photo&&k!=='apps'&&!(opt&&(opt.explode||opt.cut))&&window.dlLay&&dlLay.has(k)){if(dlLay.ready(k)){r=dlLay.shot(k,names,px);shots.set(key,r);return r}dlLay.load(k)}
 if(k==='apps'){r={url:dlPhone.phone(names,px),labels:[]};shots.set(key,r);return r}
 try{if(!window.R3D||!R3D.init())return null;if(photo){r=P.shot(k,names,px);shots.set(key,r);return r}const sc=R3D.scenes[k](names,opt),p=R3D.paint(sc,px);r={url:p.url,labels:(sc.labels||[]).map(l=>{const [x,y]=p.project(l.p);return{n:l.n,x,y}})}}catch(e){console.error(e);return null}
 shots.set(key,r);if(shots.size>60)shots.delete(shots.keys().next().value);return r;
}
const svg=(k,names,px=360)=>{const r=shot(k,names,px);return r?`<img class="pic" alt="Aperçu" src="${r.url}">`:`<svg viewBox="0 0 200 200" role="img" aria-label="Aperçu">${DRAW[k]?DRAW[k](names):''}<\/svg>`};
const say=n=>typeof tObject==='function'?tObject(n):n;

/* ---------- le jury ---------- */
const CAT={
 burger:{'un meilleur pain':['Pain '],'une viande ou un steak':['Steak','falafel','Poulet','Poisson','Saumon','Crevettes'],'un fromage':['Cheddar','Emmental','Gouda','Mozzarella','Fromage'],'un légume':['Betterave','Chou','Épinards','Salade','Roquette','Tomate','Oignon','oignon','Cornichons','Jalapeños','Avocat','Champignons'],'une sauce':['Sauce','Mayonnaise','Ketchup','Moutarde']},
 pizza:{'une meilleure pâte':['Pâte'],'une base':['Sauce tomate','Crème','Base '],'un fromage':['Cheddar','Feta','Burrata','Mozzarella','Emmental','Parmesan','Chèvre','Gorgonzola'],'une garniture':['Saumon','Merguez','Truffe','Jambon','Pepperoni','Chorizo','Lardons','Poulet','Viande','Thon','Champignons','Œuf'],'des légumes ou des herbes':['Tomates séchées','Courgettes','Aubergines','Artichauts','Olives','Oignons','Poivrons','cerises','Roquette','Basilic','Maïs','Ail']},
 crepe:{'une meilleure crêpe':['Crêpe au'],'quelque chose de fondant':['pistache','Coulis','chocolat','Caramel','Miel','Sirop','Confiture','marrons','cacahuète','Beurre','Lait','Marmelade','Yaourt'],'des fruits':['Kiwi','Cerises','Raisins','Pêches','Fraises','banane','Myrtilles','Framboises','Pommes','citron'],'du croquant':['Pistaches','Pépites','Noisettes','Amandes','coco','biscuits','Vermicelles','Sucre','Cannelle'],'une touche crémeuse':['Chantilly','glace','Guimauves']},
 bedroom:{'un lit':['Lit '],'des rangements':['Vitrine','commode','chevet','armoire','linge','Bibliothèque','Portant'],'de la lumière':['Lampe lune','Lampe','lumineux','néon','Boule disco'],'de la décoration':['Tableau','Rideaux','Plante','tapis','Tapis','mouton','Vase','coussin','Peluche','Grand miroir','Coiffeuse','Palette','Parfum','Vernis','bijoux','Guirlande','Globe','Aquarium','Chevalet','Sol ','Moquette','Parquet','oiffeuse'],'un coin détente ou travail':['Batterie','Punching','Trampoline','Piano','Télescope','bureau','canapé','Télévision','Console','Fauteuil','Chaise','Pouf','Tipi','Tabouret','Guitare','Micro','Caméra','Tourne-disque','Skateboard','basket','pop-corn','chat']},
 house:{'un canapé ou un fauteuil':['canapé','Canapé','Fauteuil'],'un lit':['Lit '],'une salle de bain':['Baignoire','Douche','Toilettes','lavabo'],'un coin repas':['table','Réfrigérateur','Four','Machine à café'],'un plaisir en plus':['billard','Baby-foot','arcade','course','Aquarium','Horloge','Bibliothèque','Cheminée','Piscine','Sauna','cinéma','Cave','Terrasse','Télévision','télévision','baie','Décoration','plante','Tableau','Sol ','Parquet','Moquette','apis','mouton','Piano','Lampadaire','Vase','miroir','Pouf']},
 garden:{'de quoi s’asseoir':['chaise','Chaise','Fauteuil','canapé','Canapé','Banc','transat'],'de la verdure':['Pergola','Serre','plante','Arbre','Massif','Jardinière','Palmier','lavande','végétal'],'de l’eau':['Piscine','Fontaine','Bassin','Jacuzzi','pont'],'de l’ambiance':['trampoline','Balançoire','Niche','Nains','Moulin','ping-pong','Statue','Guirlande','Brasero','Parasol','Rochers','Terrasse','Dalles','Pelouse','Tapis','Lanternes'],'de quoi se régaler':['table','Barbecue','pique-nique','pizza']}
};
/* ce qui ne va pas ensemble, ou seulement en un exemplaire */
const ONE={burger:[['Pain ']],pizza:[['Pâte'],['Sauce tomate','Crème','Base ']],crepe:[['Crêpe au'],['glace vanille']],bedroom:[['Lit '],['armoire'],['Télévision'],['bureau'],['XXL'],['Sol ','Moquette','Parquet'],['oiffeuse']],house:[['Lit '],['élévision'],['canapé','Canapé'],['Réfrigérateur'],['table à','table f'],['Sol ','Parquet','Moquette'],['XXL']],garden:[['canapé','Canapé'],['Piscine','Bassin'],['table'],['Banc'],['Terrasse','Dalles','Pelouse']]};
const ODD={crepe:['Piment','Pincée de sel','Gingembre'],pizza:['Cornichons','Ananas'],burger:[],bedroom:[],house:[],garden:['Toboggan']};
const FINE=['premium','luxe','king','fondu','caramélisés','smash','bufala','frais','fraîche','design','Grand','Grande','géante','brioché','beurre salé','chaud','lumineux','vitrée','Cheminée'];
/* ce que vaut chaque choix, sur 10 ; tout le reste vaut 7 */
const TOP=['premium','luxe','king','smash','bufala','fondu','caramélisés','pané','brioché','beurre salé','Bacon','Parmesan','raclette','glace','Fraises','Chantilly','double','Grand','Grande','géante','design','lumineux','vitrée','Cheminée','Piscine','chauffée'];
const LOW=['Piment','Pincée de sel','Gingembre','Cornichons','Ananas','Toboggan','Petite','Petit','compact','Sucre','Moutarde','citron'];
/* une note sur 20 : ce qu'il y a (8), la qualité (6), le rangement ou l'accord (4), la quantité (2) */
const SCENES=['bedroom','house','garden','island'];
function judge(k,names,pos){
 const cats=Object.entries(CAT[k]),r=v=>Math.round(v*2)/2,N=names.length,cru=v=>Math.round(v*10)/10;
 if(!N)return{la:0,qualite:0,place:0,plus:0,total:0,avis:[['Rien n’a été ajouté.']],scene:SCENES.includes(k)};
 const manque=cats.filter(([,w])=>!names.some(n=>has(n,...w))),la=8*(cats.length-manque.length)/cats.length;
 const dup=(ONE[k]||[]).reduce((a,w)=>a+Math.max(0,names.filter(n=>has(n,...w)).length-1),0),odd=(ODD[k]||[]).filter(w=>names.some(n=>has(n,w))).length;
 const own=window.DL_MORE&&DL_MORE[k],marks=names.map(n=>own?(own.top.includes(n)?6:own.low.includes(n)?2.2:4.2):window.DL_NOTE&&n in DL_NOTE?[2.2,4.2,6][DL_NOTE[n]]:has(n,...TOP)?6:has(n,...LOW)?2.2:4.2),peu=Math.min(1,.4+N*.2);
 const qualite=marks.reduce((a,b)=>a+b,0)/N*peu,scene=SCENES.includes(k),R=scene&&window.dlPlace&&dlPlace.noter?dlPlace.noter(k,names,pos):null;
 const place=Math.max(0,(R?R.n*.4:4)-dup*(R?.6:1.2)-odd)*peu,plus=2*Math.min(1,N/6),avis=[];
 for(const m of manque.slice(0,3))avis.push([`Il manque ${m[0]}.`]);
 if(R)for(const a of R.avis.slice(0,2))avis.push(a);
 if(dup)avis.push(['Des doublons cassent l’harmonie.']);if(odd)avis.push(['Une touche audacieuse… pas pour tout le monde.']);
 if(N<3)avis.push(['Il y a trop peu de choses.']);
 if(!manque.length&&!avis.length)avis.push([qualite>4.9?'Des choix excellents !':scene?'Tout y est et tout est bien rangé !':'Bien accordé.']);
 else if(R&&N>2&&R.n>=9.5)avis.push(['Tout est bien rangé.']);
 return{la:cru(la),qualite:cru(qualite),place:cru(place),plus:cru(plus),total:r(la+qualite+place+plus),avis:avis.slice(0,4),scene}
}
const TASTY=k=>k==='burger'||k==='pizza'||k==='crepe';
const QUESTION={burger:'Qui a le meilleur burger ?',pizza:'Qui a la meilleure pizza ?',crepe:'Qui a la meilleure crêpe ?',bedroom:'Qui a la plus belle chambre ?',house:'Qui a la plus belle maison ?',garden:'Qui a le plus beau jardin ?'};
for(const [k,m] of Object.entries(window.DL_MORE||{})){CAT[k]=m.cat;ONE[k]=m.one;ODD[k]=[];QUESTION[k]=m.question}

/* ---------- affichage pendant et après la partie ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.dl-build{position:sticky;top:env(safe-area-inset-top,0px);z-index:40;display:flex;gap:8px;overflow-x:auto;margin:6px -6px 10px;padding:8px 6px;scrollbar-width:none;border-radius:22px;background:#170b3ff0;box-shadow:0 10px 22px -8px #000a}
.dl-build::-webkit-scrollbar{display:none}
.dl-view{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 2px}
html body #game .dl-view button,html body #onlineGame .dl-view button{font:inherit;font-weight:900;font-size:14px;min-height:46px;padding:8px 6px;border-radius:15px;border:3px solid #ffffff38;background:#170b3fe8!important;color:#fff!important;-webkit-text-fill-color:#fff!important;cursor:pointer}
html body #game .dl-view button[aria-pressed=true],html body #onlineGame .dl-view button[aria-pressed=true]{border-color:#ffd36b;background:#673b06!important}
.dl-view p{grid-column:1/-1;margin:0;padding:7px 10px;border-radius:12px;background:#000b;color:#ffe9a8!important;-webkit-text-fill-color:#ffe9a8;font-size:12.5px;text-align:center}
.dl-build button{flex:1 0 calc(50% - 4px);max-width:230px;min-width:0;margin:0 auto;padding:4px;border-radius:17px;border:3px solid #ffffff2b;background:#ffffff14;color:#fff;cursor:pointer;font:inherit}
.dl-build.many button{flex-basis:38%}
.dl-build button.turn{border-color:#ffd36b;background:#ffd36b2b}
.dl-build svg,.dl-build img{margin-left:auto;margin-right:auto;display:block;width:100%;aspect-ratio:1;object-fit:contain;max-height:23vh;border-radius:12px;background:radial-gradient(circle at 50% 30%,#fff,#d5cdfa)}
.dl-build span{display:block;font-size:12px;font-weight:850;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-top:3px;color:#fff;-webkit-text-fill-color:#fff}
.dl-live{overflow:visible!important}
.it.new{animation:dldrop .75s cubic-bezier(.3,1.5,.5,1) both}
@keyframes dldrop{from{transform:translateY(-60px);opacity:0}to{transform:translateY(0);opacity:1}}
#game .item-art{height:96px!important;min-height:0!important;font-size:58px!important;margin-bottom:6px!important}
#game .item-art>*{max-height:90px!important}
#dlZoom{position:fixed;inset:0;z-index:2147481500;display:grid;place-items:center;padding:20px;background:#080224f7;color:#fff;text-align:center}
#dlZoom{overflow:auto}#dlZoom .big{position:relative;width:min(92vw,64vh);margin:auto}#dlZoom .big>svg,#dlZoom .big>img{width:100%;aspect-ratio:1;border-radius:24px;background:#eeeafc;display:block}
#dlZoom .big span{position:absolute;right:2%;max-width:46%;transform:translateY(-50%);background:#170b3fe8;color:#fff;border-radius:10px;padding:2px 8px;font-size:11px;font-weight:800;line-height:1.35;text-align:left;pointer-events:none}
#dlZoom .big i{position:absolute;height:2px;background:#170b3f88;pointer-events:none}
#dlZoom button{margin:12px 6px 0;font:inherit;font-weight:900;border:0;border-radius:30px;padding:11px 22px;cursor:pointer;background:#fff;color:#25056d}
#dlZoom ul{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;list-style:none;padding:0;margin:8px auto 0;max-width:92vw}#dlZoom li{background:#ffffff1f;border-radius:20px;padding:4px 11px;font-size:13px;font-weight:700;color:#fff}
.dl-build button{position:relative}.dl-build b.plus{height:auto!important;min-height:0!important;max-height:26px;line-height:1.5;overflow:hidden;position:absolute;left:8px;right:8px;top:8px;background:#07c66e;color:#fff;border-radius:12px;font-size:12px;padding:3px 6px;text-align:center;animation:dlplus 3.2s ease both;pointer-events:none}
@keyframes dlplus{0%{opacity:0;transform:translateY(-10px)}12%,80%{opacity:1;transform:none}100%{opacity:0}}
.dl-build .fresh img,.dl-build .fresh svg{animation:dlpop .6s cubic-bezier(.3,1.7,.5,1)}@keyframes dlpop{from{transform:scale(.86)}to{transform:scale(1)}}
#dlZoom h4{display:block;font-size:20px;margin:12px 0 4px;color:#fff}#dlZoom h4{color:#fff}#dlZoom p{color:#d8ceff;font-size:13px;margin:6px 0 0}
.dl-jury{margin:0 0 18px;text-align:center}.dl-jury h3{margin:0 0 4px;font-size:22px}.dl-jury>p{margin:0 0 12px;font-size:13px;opacity:.8}
.dl-jury .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.dl-jury .c{padding:6px 6px 10px;border-radius:20px;border:3px solid #806cdf55;background:#806cdf22;cursor:pointer;color:inherit;font:inherit;position:relative}
.dl-jury .c svg,.dl-jury .c img{width:100%;aspect-ratio:1;border-radius:14px;background:radial-gradient(circle at 50% 30%,#fff,#d5cdfa);display:block}
.dl-jury .c.win{border-color:#ffb400;background:#ffc94a33;box-shadow:0 0 22px #ffb40066}
.dl-jury .c.win:before{content:"🏆";position:absolute;top:-10px;right:-4px;font-size:30px}
.dl-jury .lens{position:absolute;left:12px;top:12px;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:#000a;font-size:16px;cursor:zoom-in}.dl-jury .c img{cursor:zoom-in}
.dl-jury .actes{display:grid;gap:10px;margin:0 0 14px}.dl-jury .acte{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:stretch}.dl-jury .acte strong{grid-column:1/-1;margin:0}.dl-jury .acte button{margin:0!important;width:100%!important;min-height:54px;font:inherit;font-weight:900;font-size:15px;border-radius:18px;cursor:pointer}.dl-jury .acte .dl-placeb{background:linear-gradient(180deg,#8d5bff,#5a22d8)!important;box-shadow:0 5px 0 #371194;font-size:15px;padding:10px}.dl-jury .acte .conf{border:0;background:linear-gradient(180deg,#2fe07a,#0a9e4c)!important;color:#fff!important;-webkit-text-fill-color:#fff;box-shadow:0 5px 0 #06753a}.dl-jury .att{font-weight:800}
.dl-jury .det{display:grid!important;gap:3px;margin:6px 2px;opacity:1!important}.dl-jury .det i{font-style:normal;display:grid;grid-template-columns:minmax(0,1.25fr) 1fr auto;gap:5px;align-items:center;text-align:left;font-size:11px}.dl-jury .det u{height:6px;border-radius:4px;background:#8070c044;overflow:hidden;text-decoration:none}.dl-jury .det s{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#ffb400,#ff7a1a)}.dl-jury .avis span{display:block;margin-top:3px}
.dl-jury strong{display:block;margin-top:6px;font-size:15px}.dl-jury em{display:block;font-style:normal;font-size:22px;font-weight:900;color:#ff9d00}.dl-jury small{display:block;font-size:11px;line-height:1.4;opacity:.85}
<\/style>`);
const vis=e=>!!e&&e.getClientRects().length>0;
function zoom(k,p){
 if(window.dl3D&&dl3D.has(k)&&dl3D.ready(k))return zoom3(k,p);
 const d=document.createElement('div');d.id='dlZoom';d.setAttribute('role','dialog');let open=false,cut=false,real=!!(window.dlPhoto&&dlPhoto.mode==='photo'&&dlPhoto.has(k)&&k!=='apps');
 const have=()=>dlPhoto.ready(k,p.names),big=()=>real&&have()?`<img alt="" src="${dlPhoto.shot(k,p.names,900).url}">`:svg(k,p.names,900);
 const layers=['burger','pizza','crepe','cake','kebab','mcdo'].includes(k)&&p.names.length&&(k!=='mcdo'||p.names.some(n=>R3D.mcBurger&&R3D.mcBurger[n]))&&!!shot(k,p.names,900,{explode:true});
 const draw=()=>{
  const r=open?shot(k,p.names,900,{explode:true}):null,c=cut?shot(k,p.names,900,{cut:true}):null;
  d.innerHTML=`<div><div class="big">${r?`<img alt="Les couches" src="${r.url}">`:c?`<img alt="La part de gâteau" src="${c.url}">`:big()}<\/div><h4><\/h4>${p.names.length?'<ul><\/ul>':'<p>La base, identique pour tout le monde.<\/p>'}${layers&&!(real&&have())?`<button type="button" data-l>${open?'🍔 Voir assemblé':'🔍 Voir les couches'}<\/button>`:''}${k==='cake'&&!open&&!(real&&have())?`<button type="button" data-k>${cut?'🎂 Gâteau entier':'🔪 Couper le gâteau'}<\/button>`:''}<button type="button" data-c>Fermer<\/button><\/div>`;
  d.querySelector('h4').textContent=p.name;
  
  if(window.dlPhoto&&dlPhoto.has(k)&&k!=='apps'&&!open){const t=document.createElement('button');t.type='button';const L={fr:['🧊 Voir en 3D','📷 Voir en image réelle'],en:['🧊 View in 3D','📷 View real picture'],de:['🧊 In 3D ansehen','📷 Echtes Bild ansehen'],es:['🧊 Ver en 3D','📷 Ver imagen real'],lb:['🧊 An 3D kucken','📷 Richtegt Bild kucken']},l=L[typeof currentLanguage!=='undefined'?currentLanguage:'fr']||L.fr;t.textContent=l[real?0:1];t.onclick=e=>{e.stopPropagation();real=!real;dlPhoto.set(real?'photo':'3d');draw()};d.querySelector('h4').after(t)}
  if(window.dlPhrase&&!open)d.querySelector('[data-c]').before(dlPhrase.button(k,p));
  const ul=d.querySelector('ul');p.names.forEach(n=>{const li=document.createElement('li');li.textContent=say(n)+' 🔍';li.style.cursor='zoom-in';li.onclick=()=>window.dlItem&&dlItem(k,n);ul.append(li)});
  if(r){const big=d.querySelector('.big');let last=-1;[...r.labels].sort((a,b)=>a.y-b.y).forEach(l=>{const y=Math.max(last+.055,l.y);last=y;const s=document.createElement('span');s.style.top=y*100+'%';s.textContent=say(l.n.replace(' (bas)','').replace(' #2',''));big.append(s)})}
 };
 const again=()=>{if(!d.isConnected)return removeEventListener('dl-photos',again);const now=window.dlPhoto&&dlPhoto.mode==='photo'&&k!=='apps';if((now||real)&&!open){real=now;draw()}};addEventListener('dl-photos',again);
 d.onclick=e=>{if(e.target.closest('.dl-phrase'))return;if(e.target.closest('[data-l]')){open=!open;cut=false;return draw()}if(e.target.closest('[data-k]')){cut=!cut;return draw()}if(e.target.closest('[data-c]')||e.target===d)d.remove()};
 draw();document.body.append(d);
}
/* la création en vraie 3D : un doigt la fait tourner à 360°, les couches s'écartent, le gâteau se coupe */
const T3={fr:['Fais tourner avec ton doigt','🔍 Voir les couches','🍽️ Voir assemblé','🔪 Couper le gâteau','🎂 Gâteau entier','📷 Voir en image réelle','🧊 Voir en 3D','Fermer','Rien pour l’instant.'],en:['Turn it with your finger','🔍 See the layers','🍽️ See it assembled','🔪 Cut the cake','🎂 Whole cake','📷 View real picture','🧊 View in 3D','Close','Nothing yet.'],de:['Mit dem Finger drehen','🔍 Schichten ansehen','🍽️ Fertig ansehen','🔪 Kuchen anschneiden','🎂 Ganzer Kuchen','📷 Echtes Bild ansehen','🧊 In 3D ansehen','Schließen','Noch nichts.'],es:['Gíralo con el dedo','🔍 Ver las capas','🍽️ Ver montado','🔪 Cortar el pastel','🎂 Pastel entero','📷 Ver imagen real','🧊 Ver en 3D','Cerrar','Nada por ahora.'],lb:['Dréi et mam Fanger','🔍 Schichte kucken','🍽️ Fäerdeg kucken','🔪 De Kuch schneiden','🎂 Ganze Kuch','📷 Richtegt Bild kucken','🧊 An 3D kucken','Zoumaachen','Nach näischt.']};
const t3=i=>(T3[typeof currentLanguage!=='undefined'?currentLanguage:'fr']||T3.fr)[i];
window.dlT3=t3;
function zoom3(k,p){
 document.getElementById('dlZoom')?.remove();
 const d=document.createElement('div');d.id='dlZoom';d.className='z3';d.setAttribute('role','dialog');let open=false,cut=false,real=!!(window.dlPhoto&&dlPhoto.mode==='photo'&&dlPhoto.has(k)&&k!=='apps'&&dlPhoto.ready(k,p.names)),v=null;
 const hasL=(['burger','pizza','crepe','cake','kebab'].includes(k)&&p.names.length>0)||(k==='mcdo'&&p.names.some(n=>/burger|Big Duel|Duroyal|Duchicken|Dufish/.test(n)));
 d.innerHTML='<div class="z3b"><div class="big dl3-host"><em class="dl3-hint"></em></div><h4></h4><div class="z3a"></div><ul></ul><p class="z3n"></p></div>';
 const big=d.querySelector('.big'),bar=d.querySelector('.z3a'),B=(t,f,c)=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(c)b.className=c;b.onclick=e=>{e.stopPropagation();f()};bar.append(b);return b};
 const shut=()=>{v&&v.close();removeEventListener('keydown',esc);d.remove()},esc=e=>{if(e.key==='Escape')shut()};
 const pic=()=>{v&&v.close();v=null;big.querySelector('img')?.remove();if(real){const i=document.createElement('img');i.src=dlPhoto.shot(k,p.names,900).url;i.alt='';big.prepend(i)}else v=dl3D.view(big,k,mis(k,p),{say});big.classList.toggle('photo',real)};
 const btns=()=>{bar.innerHTML='';
  if(hasL&&!real)B(t3(open?2:1),()=>{open=!open;cut=false;v&&(v.cut(false),v.explode(open));btns()},open?'on':'');
  if(k==='cake'&&!real)B(t3(cut?4:3),()=>{cut=!cut;open=false;v&&(v.explode(false),v.cut(cut));btns()},cut?'on':'');
  if(window.dlPhoto&&dlPhoto.has(k)&&k!=='apps')B(t3(real?6:5),()=>{real=!real;open=cut=false;dlPhoto.set(real?'photo':'3d');if(real&&!dlPhoto.ready(k,p.names)){real=false}pic();btns()});
  if(window.dlPlace&&dlPlace.sait(k)&&p.moi&&p.names.length&&!real){const b=dlPlace.bouton(k,p);b.addEventListener('click',shut);bar.append(b)}
  if(window.dlPhrase&&p.names.length)bar.append(dlPhrase.button(k,p));
  B(t3(7),shut,'z3x')};
 d.querySelector('h4').textContent=p.name;d.querySelector('.dl3-hint').textContent='👆 '+t3(0);
 const ul=d.querySelector('ul');p.names.forEach(n=>{const li=document.createElement('li');li.textContent=say(n)+' 🔍';li.style.cursor='zoom-in';li.onclick=e=>{e.stopPropagation();window.dlItem&&dlItem(k,n,()=>{if(d.isConnected&&!real){pic();v&&(open&&v.explode(true),cut&&v.cut(true))}})};ul.append(li)});
 if(!p.names.length)d.querySelector('.z3n').textContent=t3(8);
 const ph=()=>{if(!d.isConnected)return removeEventListener('dl-photos',ph);const now=window.dlPhoto&&dlPhoto.mode==='photo'&&k!=='apps'&&dlPhoto.ready(k,p.names);if(now&&!real){real=true;open=cut=false;pic();btns()}};addEventListener('dl-photos',ph);
 d.onclick=e=>{if(e.target===d)shut()};addEventListener('keydown',esc);
 document.body.append(d);pic();btns()}

/* 3D ou image réelle : les trois images changent ensemble */
function view(bar,k){
 let v=bar.previousElementSibling?.classList.contains('dl-view')?bar.previousElementSibling:null;
 if(k==='apps'||!window.dlPhoto){v?.remove();return}
 if(!v){v=document.createElement('div');v.className='dl-view';bar.before(v);v.onclick=e=>{const b=e.target.closest('[data-r]');if(b){dlPhoto.set(b.dataset.r);view(bar,k)}}}
 const L={fr:['🧊 Voir en 3D','📷 Voir en image réelle','Photos d’internet bloquées ici : vos photos s’affichent, le reste en 3D.'],en:['🧊 View in 3D','📷 View real picture','Internet photos are blocked here: your photos show, the rest stays 3D.'],de:['🧊 In 3D ansehen','📷 Echtes Bild ansehen','Internetfotos sind hier blockiert: deine Fotos erscheinen, der Rest in 3D.'],es:['🧊 Ver en 3D','📷 Ver imagen real','Fotos de internet bloqueadas aquí: se ven tus fotos, el resto en 3D.'],lb:['🧊 An 3D kucken','📷 Richtegt Bild kucken','Internetfotoe si hei blockéiert: deng Fotoe ginn ugewisen, de Rescht an 3D.']};
 const l=L[typeof currentLanguage!=='undefined'?currentLanguage:'fr']||L.fr,m=dlPhoto.mode,warn=m==='photo'&&dlPhoto.blocked,sig=m+l[0]+warn;
 if(v.dataset.sig===sig)return;v.dataset.sig=sig;
 v.innerHTML=[['3d',l[0]],['photo',l[1]]].map(([r,t])=>`<button type="button" data-r="${r}" aria-pressed="${m===r}">${t}<\/button>`).join('')+(warn?`<p>${l[2]}<\/p>`:'');
}
/* barre toujours visible : une création par joueur */
function strip(screen,before,k,players,turn){
 let bar=screen.querySelector('.dl-build');
 if(!bar){bar=document.createElement('div');bar.className='dl-build';before.parentNode.insertBefore(bar,before);bar.onclick=e=>{const b=e.target.closest('button');if(b)zoom(bar.kind,bar.players[+b.dataset.i])}}
 bar.kind=k;bar.players=players;bar.classList.toggle('many',players.length>2);
 view(bar,k);
 const sig=JSON.stringify([k,players.map(p=>[p.name,p.names,p.pos]),(window.dlPhoto&&dlPhoto.on(k)&&dlPhoto.stamp),window.dlLay&&dlLay.stamp,window.dl3D&&dl3D.stamp]);
 if(bar.sig!==sig){
  const old=bar.counts||[],same=bar.kind_===k;
  const avant=same?[...bar.children].map(b=>b.querySelector('img')?.src):[];
  bar.innerHTML=players.map((p,i)=>`<button type="button" data-i="${i}" aria-label="Agrandir">${svg(k,mis(k,p))}<span><\/span><\/button>`).join('');
  /* l'image n'est pas prête : on laisse la précédente et on réessaie tout de suite après */
  let manque=false;[...bar.children].forEach((b,i)=>{const im=b.querySelector('img');if(im&&im.getAttribute('src')===WAIT){manque=true;if(avant[i]&&avant[i]!==WAIT)im.src=avant[i]}});bar.manque=manque;
  [...bar.children].forEach((b,i)=>{const p=players[i];b.querySelector('span').textContent=p.name+' · '+p.money+' €';
   if(same&&old[i]!==undefined&&p.names.length>old[i]){const added=p.names[p.names.length-1];b.classList.add('fresh');const t=document.createElement('b');t.className='plus';t.textContent='+ '+say(added);b.append(t);b.querySelectorAll('.it').forEach(g=>g.dataset.n===added&&g.classList.add('new'));bar.scrollTo({left:b.offsetLeft-10,behavior:'smooth'})}});
  bar.sig=bar.manque?'':sig;bar.counts=players.map(p=>p.names.length);bar.kind_=k;
 }
 [...bar.children].forEach((b,i)=>{b.classList.toggle('turn',i===turn);const t=players[i].name+' · '+players[i].money+' €',s=b.querySelector('span');if(s.textContent!==t)s.textContent=t});
}
/* le verdict : le jury note, et les joueurs peuvent choisir autrement d'un toucher */
const mis=(k,q)=>{/* un seul sol à la fois : le dernier acheté */const so=window.dlSol?q.names.filter(dlSol):[],p=so.length>1?{...q,names:q.names.filter(n=>!dlSol(n)||n===so[so.length-1])}:q;if(!window.dlPlace||!dlPlace.sait(k))return p.names;const o=dlPlace.tout(k,p.names,p.pos);return p.names.map(n=>o[n]?n+'§'+o[n].join():n)};
function verdict(host,k,players,solo,onPick){
 let box=host.querySelector('.dl-jury');
 const sig=JSON.stringify([k,players.map(p=>[p.name,p.names,p.pos]),(window.dlPhoto&&dlPhoto.on(k)&&dlPhoto.stamp),window.dlLay&&dlLay.stamp,window.dl3D&&dl3D.stamp]);
 if(box&&box.sig===sig)return;
 if(!box){box=document.createElement('div');box.className='dl-jury';host.prepend(box)}
 box.sig=sig;
 const cards=host.querySelectorAll('#resultsContent strong');if(cards.length){cards.forEach(s=>s.textContent=s.textContent.replace(/^(🏆 |\d+\. )/,''));const h=host.querySelector('h3[data-i18n="gameRanking"]');if(h){h.removeAttribute('data-i18n');h.textContent='Budgets et objets'}}
 const marks=players.map(p=>judge(k,p.names,p.pos)),best=Math.max(...marks.map(m=>m.total));
 box.innerHTML=`<h3>${QUESTION[k]}<\/h3><p>${solo?'Le jury DUELIT a noté chaque création. Touchez une image pour la voir de près.':'Touchez une image pour la voir de près. Pas d’accord avec le jury ? Touchez le nom ou la note de votre préférée.'}<\/p><div class="g">${players.map((p,i)=>`<button type="button" class="c ${best>0&&marks[i].total===best?'win':''}" data-i="${i}">${svg(k,mis(k,p))}<strong><\/strong><em translate="no">${String(marks[i].total).replace('.',',')}/20<\/em><small class="det">${[['Ce qu’il y a',marks[i].la,8],['Qualité',marks[i].qualite,6],[marks[i].scene?'Rangement':'Harmonie',marks[i].place,4],['Quantité',marks[i].plus,2]].map(([t,v,m])=>`<i><span>${t}<\/span><u><s style="width:${Math.min(100,v/m*100)}%"><\/s><\/u><b translate="no">${String(v).replace('.',',')}/${m}<\/b><\/i>`).join('')}<\/small><small class="avis"><\/small><\/button>`).join('')}<\/div>`;
 box.querySelectorAll('.c').forEach((c,i)=>{c.querySelector('strong').textContent=players[i].name;for(const [t,...n] of marks[i].avis){const l=document.createElement('span');l.textContent=t.replace(/\{(\d)\}/g,(_,q)=>say(n[+q]));c.querySelector('.avis').append(l)}const lens=document.createElement('span');lens.className='lens';lens.textContent='🔍';c.append(lens);c.onclick=e=>{if(solo||e.target.closest('img,svg,.lens'))return zoom(k,players[i]);box.querySelectorAll('.c').forEach(x=>x.classList.toggle('win',x===c));onPick&&onPick(players[i])}});
 if(window.dlPhrase)box.append(dlPhrase.bloc(k,players));
 if(box.querySelector('.c img[src^="data:image/svg"]'))box.sig='';
 onPick&&onPick(...players.filter((p,i)=>best>0&&marks[i].total===best));
}
/* avant la note : chacun range ses objets, puis touche « Confirmer » ; quand tout le monde a confirmé, le jury note */
const etape={cle:null,fin:0,prets:new Set(),t0:0};
function attendus(k,players,ligne){
 if(!SCENES.includes(k)||!window.dlPlace)return[];
 const cle=ligne?ligne.id:gamePlayers;if(etape.cle!==cle){etape.cle=cle;etape.prets=new Set();etape.t0=Date.now();etape.fin=ligne?Date.now()+120000:0}
 if(!dlPlace.sait(k)){if(Date.now()-etape.t0<20000&&window.dl3D){dl3D.load&&dl3D.load(k);return players.filter(p=>p.names.length)}return[]}
 if(etape.fin&&Date.now()>etape.fin)return[];
 let partis=null;try{partis=ligne&&onlineRoom.partis}catch(e){}
 return players.filter(p=>p.names.length&&(ligne?!(partis&&partis.has(String(p.id)))&&!dlPlace.pret(ligne.id,p.id):p.moi&&!etape.prets.has(p.cle[1])))
}
const confirmer=(p,ligne)=>{if(ligne)dlPlace.valider(ligne.id,p.id);else etape.prets.add(p.cle[1])};
function rangement(host,k,players,reste,ligne){
 let box=host.querySelector('.dl-jury');if(!box){box=document.createElement('div');box.className='dl-jury';host.prepend(box)}
 const sig=JSON.stringify(['rang',k,players.map(p=>[p.name,p.names,p.pos]),reste.map(p=>p.name),window.dl3D&&dl3D.stamp,dlPlace.sait(k)]);
 const sec=etape.fin?Math.max(0,Math.ceil((etape.fin-Date.now())/1000)):0,mt=()=>{const c=box.querySelector('.chr');if(c&&sec)c.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')};
 if(box.sig===sig)return mt();box.sig=sig;const moi=reste.filter(p=>p.moi);
 box.innerHTML=`<h3>Range tes objets avant la note<\/h3><p>Le jury regarde aussi si tout est bien placé. Quand c’est prêt, touche « Confirmer ».<\/p><div class="actes"><\/div>${etape.fin?'<p class="att"><span>Temps restant<\/span> <b class="chr" translate="no"><\/b><\/p>':''}<div class="g">${players.map((p,i)=>`<button type="button" class="c" data-i="${i}">${svg(k,mis(k,p))}<strong translate="no"><\/strong><small>${reste.includes(p)?'⏳ <span>Range ses objets…<\/span>':'✅ <span>Prêt<\/span>'}<\/small><\/button>`).join('')}<\/div>`;
 if(box.querySelector(`img[src^="data:image/svg"]`))box.sig='';
 box.querySelectorAll('.c').forEach((c,i)=>{c.querySelector('strong').textContent=players[i].name;c.onclick=()=>zoom(k,{...players[i],moi:false})});
 const A=box.querySelector('.actes');if(!moi.length&&ligne)A.innerHTML='<p>Tu as confirmé. On attend les autres joueurs…<\/p>';
 for(const p of moi){const d=document.createElement('div');d.className='acte';d.innerHTML=`${moi.length>1||!ligne&&players.filter(x=>x.moi).length>1?'<strong translate="no"><\/strong>':''}<button type="button" class="dl-placeb">🛋️ <span>Déplacer mes objets<\/span><\/button><button type="button" class="conf">✅ <span>Confirmer<\/span><\/button>`;const n=d.querySelector('strong');if(n)n.textContent=p.name;
  const ok=()=>{confirmer(p,ligne);tick()};d.querySelector('.dl-placeb').disabled=!dlPlace.sait(k);d.querySelector('.dl-placeb').onclick=()=>dlPlace.placer(k,p,ok);d.querySelector('.conf').onclick=ok;A.append(d)}
 mt()}
const local=()=>gamePlayers.map((p,i)=>({name:p.name,money:p.budget,names:p.items.map(i=>i.name),cle:['local',i],moi:!p.isBot,pos:window.dlPlace?dlPlace.lire('local',i):null}));
/* la fin de partie en ligne a sa propre page, la même pour tous les joueurs */
function bilan(room,k){
 const scr=document.getElementById('onlineResults');if(!scr)return;const L=online.players,host=document.getElementById('onlineBilan');
 const reste=attendus(k,L,room);if(reste.length){try{onlineRoom.note=false}catch(e){}rangement(host,k,L,reste,room);const w=document.getElementById('onlineWinner');if(w.dataset.e!=='r'){w.dataset.e='r';w.innerHTML='<span>Dernière étape !</span>'}ouvrirBilan(room);return}
 document.getElementById('onlineWinner').dataset.e='';if(document.getElementById('dlPlacer'))dlPlace.fermer();verdict(host,k,L.map(p=>({...p,moi:false})),true);
 const marks=L.map(p=>judge(k,p.names,p.pos).total),best=Math.max(...marks),g=L.filter((p,i)=>best>0&&marks[i]===best),t=document.getElementById('onlineWinner');
 const moi=g.some(p=>p.moi);try{onlineRoom.gagne=moi&&g.length===1;onlineRoom.note=true}catch(e){}t.innerHTML=g.length>1?'<span>Égalité !</span>':moi?'<span>Tu as gagné !</span>':g.length?'<b translate="no"></b> <span>gagne !</span>':'<span>Partie terminée</span>';const b=t.querySelector('b');if(b)b.textContent=g[0].name;
 ouvrirBilan(room);
}
function ouvrirBilan(room){
 if(bilan.vu!==room.id){bilan.vu=room.id;document.getElementById('dlZoom')?.remove();document.getElementById('dlItem')?.remove();const go=()=>{if(onlineRoom&&onlineRoom.id===room.id)showScreen('onlineResults')};if(document.getElementById('dlPlacer'))dlPlace.fermer();go()}
}
/* la partie gagnée n'est plus celle qui a le plus d'objets : on corrige l'historique */
function record(...winners){
 try{const h=getHistory(),last=h[h.length-1];if(!last||!winners.length)return;last.winners=winners.map(w=>w.name);saveHistory(h)}catch(e){}
}
/* en ligne : on retient qui a remporté chaque objet */
let won={},room_='',prev=null,online=null;
const render0=window.onlineRenderGame;
if(render0)window.onlineRenderGame=function(room,players,items){
 render0(room,players,items);
 try{
  if(room_!==room.id){room_=room.id;won={};prev=null}
  items.forEach(it=>{const w=it.winner_player_id||it.winner_id||it.won_by;if(w)won[it.item_index]={w,n:it.item_name}});
  if(prev)players.forEach(p=>{const before=prev.items_won[p.id]||0;if(p.items_won>before&&!won[prev.index]){const it=items.find(i=>i.item_index===prev.index);if(it)won[prev.index]={w:p.id,n:it.item_name}}});
  prev={index:room.status==='finished'&&prev?prev.index:room.current_item_index,items_won:Object.fromEntries(players.map(p=>[p.id,p.items_won]))};
  const k=kind(selectedTheme),screen=document.getElementById('onlineGame');if(!k)return;
  online={k,players:players.map(p=>({id:p.id,name:p.nickname,money:p.budget,names:Object.keys(won).sort((a,b)=>a-b).filter(i=>won[i].w===p.id).map(i=>won[i].n)}))};
  /* les emplacements d'abord : l'image montre tout de suite les objets déplacés */
  online.players.forEach(p=>{p.pos=window.dlPlace?dlPlace.lire(room.id,p.id):null;p.cle=[room.id,p.id];p.moi=!!(onlinePlayer&&onlinePlayer.id===p.id)});
  strip(screen,screen.querySelector('.auction-card')||document.getElementById('onlineItemIcon'),k,online.players,players.findIndex(p=>p.id===room.turn_player_id));
  if(room.status==='finished'){if(onlineRoom&&onlineRoom.note===undefined)onlineRoom.note=false;bilan(room,k)}
 }catch(e){console.error(e)}
};
function tick(){
 try{
  document.body.classList.toggle('dl-live',[...document.querySelectorAll('.dl-build')].some(vis));
  const k=kind(typeof selectedTheme!=='undefined'?selectedTheme:''),game=document.getElementById('game');
  if(vis(game)&&k&&gamePlayers.length)strip(game,document.getElementById('auctionPanel'),k,local(),currentTurnIndex);
  /* pendant une partie en ligne : dès qu'un joueur a confirmé, sa petite image change */
  const eg=document.getElementById('onlineGame');if(vis(eg)&&online&&onlineRoom&&onlineRoom.live&&online.players.length&&online.players[0].cle&&online.players[0].cle[0]===onlineRoom.id&&!document.getElementById('dlPlacer')){online.players.forEach(p=>{p.pos=dlPlace.lire(onlineRoom.id,p.id)});strip(eg,eg.querySelector('.auction-card')||document.getElementById('onlineItemIcon'),online.k,online.players,online.players.findIndex(p=>p.id===onlineRoom.live.turn_player_id))}
  /* fin d'une partie en ligne : la photo suit les objets qu'on déplace encore */
  const fini=document.getElementById('onlineResults');if(vis(fini)&&online&&onlineRoom&&onlineRoom.live&&onlineRoom.live.status==='finished'){const v=JSON.stringify(online.players.map(p=>dlPlace.lire(onlineRoom.id,p.id)));if(bilan.pos!==v||onlineRoom.note===false){bilan.pos=v;online.players.forEach(p=>{p.pos=dlPlace.lire(onlineRoom.id,p.id)});bilan(onlineRoom.live,online.k)}}
  const res=document.getElementById('results');
  if(vis(res)&&k&&gamePlayers.length&&gameFinished){
   const list=local(),hote=document.getElementById('resultsContent').parentNode,reste=attendus(k,list,null);if(reste.length)rangement(hote,k,list,reste,null);else verdict(hote,k,list.map(p=>({...p,moi:false})),gameMode==='bot',record);
  }
 }catch(e){console.error(e)}
}
setInterval(tick,300);
window.dlBuild={svg,mis,judge,kind,draw:DRAW};
/* le tirage : de quoi faire une création complète, et jamais deux objets du même genre à la suite */
window.dlDraw=(theme,catalog,count,players=2)=>{
 const k=kind(theme);if(!k)return shuffleArray(catalog).slice(0,count);
 const cats=Object.values(CAT[k]),group=it=>{const i=cats.findIndex(w=>has(it[1],...w));return i<0?cats.length:i};
 const single=i=>(ONE[k]||[]).some(w=>w.some(x=>cats[i]&&cats[i].includes(x)));
 /* les objets vus dans les dernières parties passent après les autres : on découvre plus de choses */
 const CV='duelit-vus';let vus={};try{vus=JSON.parse(localStorage.getItem(CV))||{}}catch(e){}
 const rec=(vus[k]||[]).slice(0,Math.floor(catalog.length*.55)),pool=shuffleArray(catalog).map(x=>[rec.includes(x[1])?1:0,x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),want=Math.min(count,pool.length),picked=[],n={};
 const take=it=>{picked.push(it);pool.splice(pool.indexOf(it),1);n[group(it)]=(n[group(it)]||0)+1};
 /* d'abord l'essentiel : pâte, sauce, fromage… un de chaque par joueur si possible */
 for(let round=0;round<players;round++)for(let i=0;i<3&&picked.length<want;i++){const it=pool.find(x=>group(x)===i);if(it)take(it)}
 const cap=i=>single(i)?players:Math.max(2,Math.ceil(want/cats.length)+1);
 while(picked.length<want){
  const open=pool.filter(x=>(n[group(x)]||0)<cap(group(x)));const from=open.length?open:pool;
  const low=Math.min(...from.map(x=>n[group(x)]||0));const best=from.filter(x=>(n[group(x)]||0)<=low+1);
  const neufs=best.filter(x=>!rec.includes(x[1])),l=neufs.length?neufs:best;take(l[Math.floor(Math.random()*l.length)]);
 }
 vus[k]=[...picked.map(x=>x[1]),...(vus[k]||[]).filter(n=>!picked.some(x=>x[1]===n))].slice(0,60);try{localStorage.setItem(CV,JSON.stringify(vus))}catch(e){}
 let out=picked,bad=1e9;
 for(let t=0;t<400&&bad;t++){const s=shuffleArray(picked);const b=s.filter((x,i)=>i&&group(x)===group(s[i-1])).length;if(b<bad){bad=b;out=s}}
 return out;
};
window.dlRedraw=()=>{document.querySelectorAll('.dl-build,.dl-jury').forEach(e=>e.sig='')};
})();
