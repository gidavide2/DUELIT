/* enchères : déplacer ses objets (maison, chambre, jardin, île) et copier sa création pour une IA */
(()=>{
'use strict';
const T=s=>{try{return window.dlI18n?dlI18n.t(s):s}catch(e){return s}},langue=()=>typeof currentLanguage!=='undefined'?currentLanguage:'fr',dire=n=>typeof tObject==='function'?tObject(n):n;
const SORTES=['house','bedroom','garden','island'],CLE='duelit-places';
let M={};try{M=JSON.parse(localStorage.getItem(CLE))||{}}catch(e){}
const garder=()=>{try{const k=Object.keys(M);while(k.length>6)delete M[k.shift()];localStorage.setItem(CLE,JSON.stringify(M))}catch(e){}};
const lire=(s,j)=>M[s]&&M[s][j]||null;
const net=o=>{const r={};let n=0;for(const [k,v] of Object.entries(o||{}))if(n<60&&typeof k==='string'&&k.length<60&&!k.includes('§')&&Array.isArray(v)&&v.length>2&&v.length<7&&v.every(x=>Number.isFinite(x)&&Math.abs(x)<15)){r[k]=v.map(x=>Math.round(x*1000)/1000);n++}return n?r:null};
function ecrire(s,j,o){const v=net(o);M[s]=M[s]||{};if(v)M[s][j]=v;else delete M[s][j];garder();window.dlRedraw&&dlRedraw()}
const vider=s=>{if(M[s]){delete M[s];garder()}};

/* en ligne : chacun envoie ses emplacements aux autres */
let canal=null,salon='';
const mienne=()=>{try{return onlinePlayer&&onlinePlayer.id}catch(e){return null}};
const envoyer=m=>{try{canal&&canal.send({type:'broadcast',event:'place',payload:m})}catch(e){}};
const publier=()=>{const j=mienne();if(j&&salon)envoyer({j,o:lire(salon,j)||{},c:pret(salon,j)?1:0})};
/* « Confirmer » : ceux qui ont fini de ranger, avant que le jury note */
const PRETS={};const pret=(s,j)=>!!(PRETS[s]&&PRETS[s].has(String(j)));
function valider(s,j){(PRETS[s]=PRETS[s]||new Set()).add(String(j));if(s===salon&&String(j)===String(mienne()))publier()}
setInterval(()=>{try{
 const id=onlineRoom&&typeof onlinePlayed!=='undefined'&&onlinePlayed===onlineRoom.id?onlineRoom.id:'';
 if(id!==salon){if(canal)try{duelSupabase.removeChannel(canal)}catch(e){}canal=null;salon=id;
  if(id){canal=duelSupabase.channel('duelit-places-'+id);canal.on('broadcast',{event:'place'},e=>{const m=e.payload||{};if(m.q)return publier();if(m.v){if(String(m.j)!==String(mienne()))regarder(m);return}if(m.j&&String(m.j)!==String(mienne())&&String(m.j).length<60){if(m.c)valider(salon,String(m.j));ecrire(salon,String(m.j),m.o)}});canal.subscribe(s=>{if(s==='SUBSCRIBED'){envoyer({q:1});publier()}})}}
 if(typeof gamePlayers!=='undefined'&&gamePlayers.length&&M.local&&gamePlayers.every(p=>!p.items.length))vider('local');
}catch(e){}},700);

/* ---------- bien ranger : chaque chose à une place logique, rien par terre, rien l'un dans l'autre ---------- */
/* une place = [décalage x, décalage y, rotation, hauteur, taille, largeur de l'étagère] */
const BX={"bedroom":{"Lit simple":[-3.48,1.05,-2.42,3.1],"Grand lit double":[-1.26,1.03,0.36,3.13],"Lit king size premium":[0.75,0.52,2.75,3.1],"Petit canapé de chambre":[-0.37,-3.22,1.07,-2.32],"Grand canapé de chambre":[-2.99,-3.22,-0.81,-2.32],"Grand miroir":[2.92,-2.25,3.48,-1.45],"Lampe design":[-3.55,-2.95,-2.63,-2.34],"Gros coussin décoratif":[0.89,-1.71,1.81,-0.79],"Bureau gaming compact":[-3.58,-0.37,-2.91,0.67],"Grand bureau gaming":[-3.58,-2.17,-2.91,-0.53],"Petite chaise de bureau":[-2.88,-0.2,-2.22,0.44],"Chaise gaming confortable":[-2.76,-1.37,-1.97,-0.63],"Fauteuil gaming premium":[-2.3,-1.85,-1.17,-0.93],"Petite commode":[3.07,0.99,3.6,1.71],"Grande commode moderne":[3.04,-0.65,3.57,0.85],"Tableau mural":[-3.72,0.69,-3.66,1.61],"Panier à linge":[2.88,-1.28,3.72,-0.62],"Rideaux élégants":[-2.65,3.1,-0.75,3.28],"Lampe d’ambiance":[0.41,2.54,0.83,2.96],"Télévision":[3.61,-0.55,3.67,0.75],"Plante intérieure":[-2.75,2.13,-1.35,3.53],"Grande armoire":[3.03,1.93,3.59,3.17],"Console de jeux":[1.58,-1.27,2.35,-0.38],"Casque audio":[1.63,-3.08,2.27,-2.54],"Souris gaming":[-0.91,-1.25,-0.19,-0.65],"Clavier mécanique":[-0.13,-1.25,0.83,-0.75],"Peluche géante":[1.61,-2.31,2.47,-1.43],"Miroir lumineux":[2.86,-3.16,3.48,-2.34],"Grand tapis":[-1.25,-1.26,1.55,0.56],"Mini-frigo":[2.49,-3.25,3.01,-2.65],"Grande coiffeuse premium":[-1.05,-0.89,1.05,0.32],"Coiffeuse de maquillage":[-0.63,-0.27,0.63,0.25],"Palette de maquillage":[-0.18,-0.18,0.18,0.13],"Vernis à ongles":[-0.2,-0.13,0.2,0.11],"Parfum de luxe":[-0.1,-0.09,0.19,0.05],"Boîte à bijoux":[-0.18,-0.13,0.18,0.2],"Tabouret en velours":[-0.31,-0.31,0.31,0.31],"Anneau lumineux pour vidéos":[-0.38,-0.19,0.38,0.35],"Micro de créateur":[-0.12,-0.12,0.12,0.12],"Caméra sur trépied":[-0.3,-0.26,0.3,0.35],"Cœur en néon":[-0.36,-0.03,0.36,0.05],"Guirlande de photos":[-0.82,-0.04,0.82,0.01],"Bibliothèque":[-0.53,-0.16,0.53,0.16],"Guitare acoustique":[-0.24,-0.16,0.24,0.27],"Tourne-disque":[-0.23,-0.18,0.23,0.18],"Lampe à lave":[-0.1,-0.1,0.1,0.1],"Globe terrestre":[-0.15,-0.15,0.18,0.15],"Aquarium":[-0.47,-0.24,0.47,0.21],"Lit pour chat":[-0.35,-0.35,0.35,0.35],"Fauteuil suspendu":[-0.47,-0.36,0.47,0.61],"Tipi de lecture":[-0.62,-0.53,0.62,0.65],"Skateboard":[-0.47,-0.13,0.47,0.13],"Portant à vêtements":[-0.57,-0.24,0.57,0.24],"Machine à pop-corn":[-0.35,-0.25,0.35,0.25],"Pouf poire":[-0.47,-0.47,0.47,0.47],"Chevalet de peinture":[-0.34,-0.15,0.34,0.44],"Panier de basket mural":[-0.36,-0.37,0.36,0.01],"Boule disco":[-0.23,-0.23,0.23,0.23],"Fauteuil tout doux":[-0.49,-0.4,0.49,0.47],"Pouf en fourrure":[-0.37,-0.37,0.37,0.37],"Table de chevet":[-0.24,-0.22,0.24,0.2],"Vase de fleurs séchées":[-0.38,-0.34,0.35,0.26],"Tapis XXL tout doux":[-2.65,-2.05,2.65,2.05],"Tapis XXL gris perle":[-2.65,-2.05,2.65,2.05],"Tapis rond en fourrure":[-1.02,-1.02,1.02,1.02],"Peau de mouton":[-0.93,-0.6,0.93,0.6],"Tapis berbère":[-1.15,-0.88,1.15,0.88],"Tapis rond en jute":[-1.04,-1.04,1.04,1.04],"Lit voiture de course":[-0.75,-1.2,0.75,1.28],"Lit superposé":[-0.6,-1.05,0.67,1.05],"Lit à baldaquin":[-0.78,-1.1,0.78,1.1],"Batterie":[-1.06,-0.46,1.1,0.94],"Punching-ball":[-0.38,-0.34,0.38,0.57],"Trampoline d’intérieur":[-0.65,-0.65,0.65,0.65],"Lampe lune":[-0.27,-0.27,0.27,0.27],"Fusée géante":[-0.37,-0.37,0.37,0.37],"Piano numérique":[-0.68,-0.7,0.68,0.19],"Télescope":[-0.31,-0.51,0.31,0.36],"Vitrine à trophées":[-0.5,-0.18,0.5,0.18]},"house":{"Petit canapé deux places":[-3.92,-1.18,-3.21,-0.06],"Grand canapé familial":[-3.11,-1.63,-1.29,-0.91],"Canapé d’angle":[-3.81,-1.67,-2.66,-0.37],"Canapé de luxe premium":[-0.89,-1.43,-0.18,0.19],"Petite télévision":[-3.32,0.97,-2.58,1.26],"Télévision géante":[-2.26,0.97,-0.84,1.26],"Lit simple":[-3.97,1.95,-3.13,3.59],"Lit king size":[-2.8,1.58,-1.2,3.64],"Grande plante":[-1.15,0.36,0.18,1.69],"Miroir design":[-0.96,3.04,-0.28,3.51],"Petite chaise":[0.51,-0.21,0.93,0.25],"Fauteuil classique":[-1.82,-0.3,-0.88,0.61],"Fauteuil de luxe":[-2.79,-0.18,-1.9,0.64],"Tableau artistique":[-0.22,3.68,0.46,3.72],"Réfrigérateur compact":[3.41,0.7,4.0,1.2],"Grand réfrigérateur américain":[2.32,0.75,3.18,1.4],"Petite table à manger":[0.37,0.43,1.13,1.07],"Grande table familiale":[0.95,-0.85,2.55,-0.05],"Suspension design":[1.36,-0.83,3.23,0.55],"Baignoire":[0.12,2.69,1.58,3.41],"Douche moderne":[1.87,2.67,2.63,3.43],"Lave-linge":[3.17,2.84,3.73,3.41],"Grande baie vitrée":[-4.14,-1.73,-4.0,0.23],"Terrasse aménagée":[4.11,-1.65,6.09,1.52],"Cheminée":[-3.97,-0.02,-3.42,1.12],"Cave à vin":[3.51,-1.11,3.93,0.01],"Salle de cinéma":[-3.82,-3.95,-1.68,-2.24],"Piscine intérieure":[-0.62,-3.74,1.72,-2.3],"Sauna":[2.26,-3.47,3.64,-2.23],"Décoration de luxe":[0.18,-1.42,0.52,-1.08],"Tapis XXL tout doux":[-3.85,-1.6,-0.25,1.16],"Tapis XXL gris perle":[-3.85,-1.6,-0.25,1.16],"Grand tapis":[-3.45,-1.28,-0.65,0.58],"Tapis rond en fourrure":[-3.02,1.53,-0.98,3.57],"Peau de mouton":[-3.78,-0.25,-1.92,0.95],"Tapis berbère":[0.6,-1.33,2.9,0.43],"Fauteuil tout doux":[-1.21,0.27,-0.25,1.2],"Pouf en fourrure":[-1.57,-0.57,-0.83,0.17],"Table basse en marbre":[-2.65,-0.89,-1.37,-0.03],"Lampadaire doré":[-4.0,-1.6,-2.93,-1.01],"Vase de fleurs séchées":[-0.03,0.71,0.7,1.31],"Grand miroir arrondi":[-0.79,3.58,-0.11,3.62],"Piano à queue":[2.17,-1.68,3.62,0.57],"Table de billard":[1.2,-0.97,3.03,-0.03],"Baby-foot":[-3.2,-3.47,-2,-2.33],"Borne d’arcade":[-3.77,-2.71,-3.09,-2.09],"Bibliothèque murale":[-3.57,0.91,-2.23,1.19],"Four et plaques de cuisson":[3.16,0.62,3.84,1.22],"Machine à café":[2.3,-3.74,2.9,-3.27],"Tapis de course":[3.09,-3.54,3.71,-2.26],"Aquarium géant":[-3.52,0.71,-2.08,1.18],"Toilettes":[3.37,2.99,3.98,3.72],"Double lavabo":[1.59,3.17,2.81,3.63],"Horloge ancienne":[-0.64,0.86,-0.16,1.21]},"garden":{"Grande plante décorative":[-3.74,1.35,-2.4,2.55],"Petite chaise de jardin":[-1.28,-1.05,-0.58,-0.3],"Fauteuil de jardin classique":[0.8,-2.57,1.89,-1.42],"Fauteuil de jardin premium":[-1.1,-0.12,-0.02,0.96],"Piscine gonflable":[-0.69,-0.29,1.38,1.79],"Arbre décoratif":[-3.56,1.15,-1.53,3.14],"Parasol extérieur":[-2.87,-1.02,-0.63,1.22],"Petit canapé de jardin":[-3.41,-1.56,-2.69,-0.34],"Grand canapé de jardin":[-2.43,-2.9,-0.67,-2.2],"Canapé d’angle extérieur":[-3.06,0.07,-1.77,1.43],"Brasero":[-0.76,-1.96,0.06,-1.14],"Guirlande lumineuse":[-3.51,-3.04,3.49,3.11],"Fontaine de jardin":[1.47,-1.83,2.83,-0.47],"Petite table en bois":[-2.23,-0.98,-1.67,-0.26],"Grande table en bois":[-2.03,-1.81,-0.67,-1.09],"Massif de fleurs":[-3.47,-3.38,-2.0,-2.31],"Petit abri de jardin":[0.1,1.8,1.8,3.09],"Panier de pique-nique":[0.96,-0.64,2.34,0.74],"Toboggan extérieur":[2.2,-0.92,3.41,1.3],"Jardinière moderne":[-3.52,-2.67,-2.95,-1.46],"Bassin décoratif":[-0.37,-1.66,1.49,-0.24],"Rochers décoratifs":[-0.3,1.83,0.69,2.6],"Palmier":[1.61,1.24,4.09,3.74],"Parterre de lavande":[2.2,-3.22,3.49,-2.62],"Mur végétal":[-1.69,2.7,0.16,3.04],"Banc simple de jardin":[-1.45,1.58,-0.15,2.13],"Banc design de jardin":[2.89,-2.65,3.51,-1.25],"Barbecue":[2.68,0.93,3.73,2.07],"Petit transat":[1.28,-3.4,2.23,-2.08],"Grand transat premium":[-0.14,-3.41,1.25,-1.66],"Tapis tissé beige":[-2.7,-2.27,0,-0.63],"Tapis rond en jute":[-0.69,-2.44,1.39,-0.36],"Lanternes dorées":[-0.17,-1.19,0.5,-0.66],"Grand trampoline":[0.66,-2.99,2.54,-1.11],"Balançoire":[-2.79,0.96,-1.01,2.04],"Niche de chien":[-3.21,-2.97,-1.71,-1.57],"Four à pizza":[2.04,1.55,3.36,2.8],"Nains de jardin":[-0.23,-2.88,0.82,-2.43],"Pergola fleurie":[-1.06,0.73,1.04,2.49],"Jacuzzi extérieur":[-2.58,-2.07,-1.02,-0.27],"Moulin de jardin":[2.24,-1.07,3.59,0.0],"Table de ping-pong":[-0.6,-1.02,1.4,0.22],"Petit pont en bois":[0.09,0.13,2.31,1.27],"Serre en verre":[-3.36,0.65,-1.84,2.55],"Statue antique":[1.45,0.45,2.05,1.05]},"island":{}};
/* dessus des meubles : ce qu'on peut poser dessus */
const DESSUS={'Grand bureau gaming':.775,'Bureau gaming compact':.775,'Grande commode moderne':.876,'Petite commode':.776,'Mini-frigo':.733,'Coiffeuse de maquillage':.772};
const PETITS0=['Clavier mécanique','Souris gaming','Casque audio','Console de jeux','Lampe d’ambiance'],BIBELOTS=['Lampe lune','Micro de créateur','Palette de maquillage','Parfum de luxe','Vernis à ongles','Boîte à bijoux','Lampe à lave','Globe terrestre','Tourne-disque'],PETITS=[...PETITS0,...BIBELOTS];
/* les objets ajoutés à la chambre : [mur préféré, position] ou une place au sol */
const AUMUR={'Cœur en néon':[1.75,3.24,0,1.3],'Panier de basket mural':[.36,3.03,0,1.35],'Guirlande de photos':[-3.68,-.6,Math.PI/2,1.55],'Boule disco':[-.1,-.35,0,1.6]},MEUBLES={'Lit à baldaquin':['N',-2.3],'Lit superposé':['N',-2.6],'Lit voiture de course':['N',-2.4],'Batterie':['E',-1.9],'Punching-ball':['W',-2.6],'Piano numérique':['W',.4],'Vitrine à trophées':['E',.9],'Télescope':['N',.35],'Grande coiffeuse premium':['N',.55],'Coiffeuse de maquillage':['N',.55],'Bibliothèque':['W',2.2],'Aquarium':['N',-1.7],'Portant à vêtements':['W',2.3],'Machine à pop-corn':['E',-1],'Guitare acoustique':['W',-2.8],'Chevalet de peinture':['N',-1.9],'Caméra sur trépied':['W',1.4],'Anneau lumineux pour vidéos':['N',.2],'Table de chevet':['N',1.6]},AUSOL={'Trampoline d’intérieur':[1.6,-.6],'Fusée géante':[1.2,-2.5],'Tabouret en velours':[.9,-.9],'Lit pour chat':[2.2,-.6],'Fauteuil suspendu':[2.3,-1.9],'Tipi de lecture':[-1.9,.55],'Skateboard':[.4,-1.75],'Pouf poire':[1.7,-1.5],'Fauteuil tout doux':[1.7,-.9],'Pouf en fourrure':[.6,-1.1],'Vase de fleurs séchées':[2.9,2.6]},HAUTS=/^(Bibliothèque|Lit superposé|Lit à baldaquin|Punching|Vitrine|Fusée|Portant|Coiffeuse|Grande coiffeuse|Machine à pop|Aquarium|Guitare|Chevalet|Caméra|Anneau|Grande armoire)/,TAPIS=n=>!!window.dlTapis&&dlTapis.est(n),NEUF=n=>TAPIS(n)||BIBELOTS.includes(n)||n in AUMUR||n in MEUBLES||n in AUSOL;
/* ces objets sont au mur, au plafond ou au ras du sol : ils ne gênent personne */
const LIBRES=/^(Tapis |Peau de|Grand miroir arr|Tableau|Rideaux|Télévision$|Grand tapis|Suspension|Grande baie|Terrasse|Guirlande|Parasol|Miroir design$|Boule disco|Cœur en néon|Panier de basket)/;
const MINCE={'Fauteuil suspendu':.12,'Plante intérieure':.42,'Lampe design':.2,'Grande plante':.42,'Grande plante décorative':.3,'Arbre décoratif':.45,'Palmier':.6,'Barbecue':.1};
const SOLS={bedroom:()=>[-3.62,-3.3,3.62,3.28],garden:()=>[-3.6,-3.42,3.6,3.2],house:b=>{const x=(b[0]+b[2])/2,y=(b[1]+b[3])/2;return y<-1.8?[-4,-3.98,3.95,-1.95]:y>1.45?(x<-.1?[-4,1.45,-.25,3.66]:[.05,1.5,3.95,3.66]):x<-.05?[-4,-1.7,-.17,1.28]:[.05,-1.7,3.98,1.42]}};
/* ceux-ci tiennent au mur : ils ne bougent jamais, ce sont les autres qui s'écartent */
const ANCRES=/^(Borne d|Bibliothèque mur|Four et|Machine à café|Aquarium géant|Toilettes|Double lavabo|Horloge|Lit |Grand lit|Bureau|Grand bureau|Petite commode|Grande commode|Grande armoire|Miroir|Grand miroir|Cheminée|Petite télévision|Télévision géante|Réfrigérateur|Grand réfrigérateur|Baignoire|Douche|Lave-linge|Cave|Salle de|Piscine intérieure|Sauna|Mur végétal|Petit abri|Arbre|Palmier)/;
const plein=v=>[v[0]||0,v[1]||0,v[2]||0,v[3]||0,v[4]||1,v[5]||0];
const rien=v=>!v[0]&&!v[1]&&!v[2]&&!v[3]&&v[4]===1;
const mil=b=>[(b[0]+b[2])/2,(b[1]+b[3])/2];
function chambre(noms,o,met){
 const B=BX.bedroom,a=n=>noms.includes(n),va=(n,x,y,r=0,h=0,s=1,e=0)=>{const c=mil(B[n]);met(n,[x-c[0],y-c[1],r,h,s,e])};
 /* sur un meuble : on suit le meuble s'il a été déplacé */
 const sur=(m,n,x,y,r,s)=>{const p=o[m]||[0,0,0],c=mil(B[m]),q=Math.cos(p[2]),w=Math.sin(p[2]),i=x-c[0],j=y-c[1];va(n,c[0]+p[0]+i*q-j*w,c[1]+p[1]+i*w+j*q,r+p[2],DESSUS[m],s)};
 const G=a('Grand bureau gaming'),P=a('Bureau gaming compact'),b=G?'Grand bureau gaming':P?'Bureau gaming compact':'',y=G?-1.35:.15;
 const C='Clavier mécanique',S='Souris gaming',K='Casque audio',J='Console de jeux',L='Lampe d’ambiance';
 if(b){if(a(C))sur(b,C,-3.1,y-.02,1.78,.5);if(a(S))sur(b,S,-3.1,y+.36,1.22,.44);if(a(K))sur(b,K,-3.12,y-(G?.52:.375),1.4,.42)}
 else{if(a(C))va(C,-3.46,0,1.78,.95,.75,.86);if(a(S))va(S,-3.46,.7,1.22,.95,.62,.54);if(a(K))va(K,-3.46,-.72,1.4,.95,.62,.58)}
 const M='Grande commode moderne',N='Petite commode',F='Mini-frigo';
 if(a(J)){if(a(M))sur(M,J,3.3,.1,-1.33,.56);else if(a(N))sur(N,J,3.33,1.24,-1.33,.44);else va(J,3.4,.1,-1.33,.6,.56,.7)}
 if(a(L)){if(a(N))sur(N,L,3.36,a(M)||!a(J)?1.35:1.57,0,.62);else if(a(M))sur(M,L,3.32,.62,0,.8);else if(a(F))sur(F,L,2.4,-2.95,0,.8)}
 /* chaque siège devant un bureau, bien droit */
 const T=[];if(G)T.push([-2.42,-1.35,'Grand bureau gaming']);if(P)T.push([-2.5,.13,'Bureau gaming compact']);
 /* le bureau a bougé : la chaise suit */
 const suit=(m,x,y)=>{const p=m&&o[m]||[0,0,0],c=m?mil(B[m]):[0,0],q=Math.cos(p[2]),w=Math.sin(p[2]),i=x-c[0],j=y-c[1];return [c[0]+p[0]+i*q-j*w,c[1]+p[1]+i*w+j*q,p[2]]};const sieges=[['Chaise gaming confortable',-.1],['Petite chaise de bureau',0],['Fauteuil gaming premium',-.52]].filter(x=>a(x[0]));
 if(T.length){if(G&&P&&a('Petite chaise de bureau')&&sieges.length>1){sieges.splice(sieges.findIndex(x=>x[0][0]==='P'),1);sieges.splice(1,0,['Petite chaise de bureau',0])}
  if(G&&sieges.length>T.length){T[0]=[-2.42,-.95,'Grand bureau gaming'];T.push([-2.42,-1.78,'Grand bureau gaming'])}
  sieges.forEach(([n,r],i)=>{const t=T[i]||[-1.6,.13,T[0][2]],q=suit(t[2],t[0]+(n[0]==='F'?.12:0),t[1]);va(n,q[0],q[1],r+q[2])})}
 else sieges.forEach(([n,r],i)=>va(n,-2.75,[-1.35,.1,-.6][i],r+Math.PI));
 if(a('Mini-frigo')&&!o[F])va(F,2.42,-2.95);
 if(a('Télévision')&&o[M]){const q=suit(M,3.64,.1);va('Télévision',q[0],q[1],q[2])}
 /* le coussin sur le lit */
 const LI=[['Lit king size premium',1.75,1.35],['Grand lit double',-.45,1.55],['Lit simple',-2.95,1.55]].find(x=>a(x[0]));
 if(LI&&a('Gros coussin décoratif')){const p=o[LI[0]]||[0,0,0],c=mil(B[LI[0]]),q=Math.cos(p[2]),w=Math.sin(p[2]),i=LI[1]-c[0],j=LI[2]-c[1];va('Gros coussin décoratif',c[0]+p[0]+i*q-j*w,c[1]+p[1]+i*w+j*q,p[2]-.22,.55,.58)}
}
/* plusieurs façons de bien ranger : à chaque numéro sa disposition (0 = celle de départ) */
const hasard=s=>{s=(s*2654435761)>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}};
const ANG={N:Math.PI/2,W:Math.PI,S:-Math.PI/2,E:0};
/* chambre : [dos du meuble au départ, murs possibles] */
const DOS={'Lit simple':['N','NWE'],'Grand lit double':['N','NWE'],'Lit king size premium':['N','NWE'],'Grand bureau gaming':['W','NWE'],'Bureau gaming compact':['W','NWE'],'Grande commode moderne':['E','NWE'],'Grande armoire':['E','NWE'],'Petite commode':['E','NWE'],'Grand canapé de chambre':['S','SWEN'],'Petit canapé de chambre':['S','SWEN'],'Grand miroir':['E','EWN'],'Miroir lumineux':['E','EWN'],'Mini-frigo':['S','SEWN']};
/* maison et jardin : ceux qui sont tournés de côté se retournent quand la pièce est inversée */
const COTE=/^(Petit canapé deux places|Canapé de luxe|Cheminée|Cave à vin|Petit canapé de jardin|Banc design|Toboggan)/,COIN=/^Canapé d’angle/,FIXES=/^(Grand miroir arr|Grande baie|Terrasse aménagée|Tableau|Guirlande|Suspension|Mur végétal|Rideaux)/;
function varier(k,noms,B,num,r){
 const h=hasard(num),pf=(n,v,m=.1)=>{const b=B[n],c=mil(b),q=Math.abs(Math.cos(v[2])),w=Math.abs(Math.sin(v[2])),W=b[2]-b[0],H=b[3]-b[1],i=(W*q+H*w)/2+m,j=(W*w+H*q)/2+m,x=c[0]+v[0],y=c[1]+v[1];return [x-i,y-j,x+i,y+j]};
 if(k==='bedroom'){
  const etg=!noms.some(q=>/^(Grand b|B)ureau gaming/.test(q))&&noms.some(q=>/^(Clavier|Souris|Casque)/.test(q)),con=noms.includes('Console de jeux')&&!noms.some(q=>/commode/.test(q)),l=[],tab=noms.includes('Tableau mural'),tv=noms.includes('Télévision');
  const sur=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
  for(const n of Object.keys(DOS)){if(!noms.includes(n)||r[n])continue;const [dos,murs]=DOS[n],b=B[n],c=mil(b),W=b[2]-b[0],H=b[3]-b[1],cote=dos==='N'||dos==='S',large=cote?W:H,prof=cote?H:W,haut=/armoire/.test(n)||tv&&n==='Grande commode moderne';let best=null;
   for(let e=0;e<90;e++){const m=murs[h()*murs.length|0],lim=(m==='N'||m==='S'?3.56:3.2)-large/2;if(lim<=0)continue;let t=(h()*2-1)*lim;/* souvent dans un coin ou bien au milieu */if(h()<.45)t=Math.sign(t)*lim;t=Math.round(t*20)/20;
    if(haut&&(m==='N'&&t-large/2<-.5&&t+large/2>-2.9||m==='W'&&tab&&t-large/2<1.7&&t+large/2>.6))continue;
    if(m==='W'&&etg&&t-large/2<1.1&&t+large/2>-1.1||m==='E'&&con&&t-large/2<.5&&t+large/2>-.3)continue;
    const d=prof/2+.02,x=m==='W'?-3.66+d:m==='E'?3.66-d:t,y=m==='N'?3.26-d:m==='S'?-3.28+d:t,v=[x-c[0],y-c[1],ANG[m]-ANG[dos],0,1,0],f=pf(n,v);let s=0;for(const o of l)s+=sur(f,o);
    /* devant un bureau, il faut la place de la chaise ; devant une armoire ou une commode, celle d'ouvrir */
    const dv=/ureau gaming/.test(n)?1.15:/armoire|commode/.test(n)?.45:.25,z=m==='N'?[f[0],f[1]-dv,f[2],f[1]]:m==='S'?[f[0],f[3],f[2],f[3]+dv]:m==='W'?[f[2],f[1],f[2]+dv,f[3]]:[f[0]-dv,f[1],f[0],f[3]];for(const o of l)s+=sur(z,o)*.7;
    if(!best||s<best[0]-1e-6)best=[s,v,f,z];if(s===0&&e>4)break}
   if(best&&best[0]<.25){r[n]=best[1].map(x=>Math.round(x*1000)/1000);l.push(best[2],best[3])}}
  return}
 /* maison : chaque pièce peut être inversée ; jardin : gauche et droite, devant et derrière */
 const m_=k==='garden'?num%3+1:(num*7)%31+1,bits=Array.from({length:6},(_,i)=>!!(m_>>i&1));
 for(const n of noms){if(r[n]||FIXES.test(n))continue;const b=B[n],c=mil(b);let v=null;
  if(k==='house'){const R=SOLS.house(b),i=c[1]<-1.8?4:c[1]>1.45?(c[0]<-.1?0:1):c[0]<-.05?2:3;if(!bits[i])continue;v=[R[0]+R[2]-2*c[0],0]}
  else if(k==='garden'){v=[bits[0]?-2*c[0]:0,bits[1]&&!/^(Petit abri|Arbre|Palmier|Grande plante|Banc simple|Parterre|Massif)/.test(n)?-2*c[1]:0];if(!v[0]&&!v[1])continue}
  if(v)r[n]=[Math.round(v[0]*1000)/1000,Math.round(v[1]*1000)/1000,v[0]?(COTE.test(n)?Math.PI:COIN.test(n)?Math.PI/2:0):0,0,1,0]}
}

/* ---------- les murs sont solides : aucun objet ne les traverse ---------- */
/* limites de la pièce, puis murs intérieurs (les trous entre eux sont les portes) */
const PIECE={bedroom:[-3.68,-3.33,3.7,3.3],garden:[-3.72,-3.42,3.72,3.27],house:[-4.08,-4.06,4.06,3.72]};
const MURS={house:[[-4.2,1.28,-2.23,1.41],[-1.16,1.28,2.27,1.41],[3.04,1.28,4.2,1.41],[-4.2,-1.94,-1.33,-1.81],[1.34,-1.94,4.2,-1.81],[-.08,1.89,.07,3.85],[-.08,-1.94,.07,-.98]]};
/* accrochés au mur : ils glissent le long de leur mur, sans jamais s'en décoller */
const MURAUX=/^(Tableau|Rideaux|Télévision$|Grande baie|Terrasse aménagée|Grand miroir arr|Cœur en néon|Panier de basket|Guirlande de photos)/;
const taille=(k,n)=>{const b=BX[k][n],m=(MINCE[n]||0)*.3;return [(b[2]-b[0])*(1-m),(b[3]-b[1])*(1-m)]};
const axe=(k,n,v)=>{const [W,H]=taille(k,n),t=(v[2]||0)+(W<H?0:Math.PI/2);return Math.abs(Math.cos(t))>.7?0:1};
const coins=(k,n,v)=>{const c=mil(BX[k][n]),[W,H]=taille(k,n),s=(v[4]||1)/2,C=Math.cos(v[2]||0),S=Math.sin(v[2]||0),x=c[0]+v[0],y=c[1]+v[1];return [[-W,-H],[W,-H],[W,H],[-W,H]].map(([a,b])=>[x+(a*C-b*S)*s,y+(a*S+b*C)*s])};
/* de combien un objet (4 coins) entre dans un mur, et par où le faire ressortir */
const sortie=(P,m,dir)=>{const Q=[[m[0],m[1]],[m[2],m[1]],[m[2],m[3]],[m[0],m[3]]],A=[[1,0],[0,1]];for(const i of [0,1]){const x=P[i+1][0]-P[i][0],y=P[i+1][1]-P[i][1],l=Math.hypot(x,y)||1;A.push([-y/l,x/l])}let best=null;
 for(const [x,y] of A){const f=L=>{let a=1e9,b=-1e9;for(const q of L){const d=q[0]*x+q[1]*y;a=Math.min(a,d);b=Math.max(b,d)}return [a,b]},p=f(P),q=f(Q),u=q[1]-p[0],w=p[1]-q[0];if(u<=.002||w<=.002)return null;
  for(const [d,s] of [[u,1],[w,-1]]){/* on ressort du côté d'où l'on vient */const r=d+(dir&&(x*dir[0]+y*dir[1])*s>.01?1.5:0);if(!best||r<best[0])best=[r,x*s*(d+.004),y*s*(d+.004)]}}return best};
const traverse=(k,n,v)=>{if(!BX[k]||!BX[k][n])return false;const P=coins(k,n,v),R=PIECE[k];if(!R)return false;if(P.some(q=>q[0]<R[0]-.02||q[0]>R[2]+.02||q[1]<R[1]-.02||q[1]>R[3]+.02))return true;return (MURS[k]||[]).some(m=>sortie(P,m))};
/* remet l'objet du bon côté des murs ; « avant » = sa dernière bonne place */
function solide(k,n,v,avant){
 const R=PIECE[k];if(!R||!BX[k][n]||window.dlSol&&dlSol(n))return true;
 if(MURAUX.test(n)){const a=axe(k,n,v),P=coins(k,n,v),lo=Math.min(...P.map(q=>q[1-a])),hi=Math.max(...P.map(q=>q[1-a]));v[a]=avant?avant[a]:v[a];if(lo<R[1-a])v[1-a]+=R[1-a]-lo;else if(hi>R[3-a])v[1-a]-=hi-R[3-a];return true}
 const bords=()=>{const P=coins(k,n,v);for(const a of [0,1]){const lo=Math.min(...P.map(q=>q[a])),hi=Math.max(...P.map(q=>q[a]));if(hi-lo>R[a+2]-R[a])v[a]+=(R[a]+R[a+2])/2-(lo+hi)/2;else if(lo<R[a])v[a]+=R[a]-lo;else if(hi>R[a+2])v[a]-=hi-R[a+2]}};
 if(/^(Suspension|Parasol|Guirlande|Boule disco)/.test(n)){bords();return true}
 for(let i=0;i<14;i++){bords();let s=null;const P=coins(k,n,v);for(const m of MURS[k]||[]){const q=sortie(P,m,avant&&i<7?[v[0]-avant[0],v[1]-avant[1]]:null);if(q&&(!s||q[0]>s[0]))s=q}if(!s)break;v[0]+=s[1];v[1]+=s[2]}
 if(!traverse(k,n,v))return true;
 if(avant&&!traverse(k,n,avant)){v[0]=avant[0];v[1]=avant[1];v[2]=avant[2]||0;return false}
 /* coincé : la place libre la plus proche */
 if(k==='house'){let b=null;const o=v.slice();for(let i=-60;i<=60;i++)for(let j=-60;j<=60;j++){const d=Math.hypot(i,j)*.13;if(b&&d>=b[0])continue;const w=o.slice();w[0]+=i*.13;w[1]+=j*.13;if(!traverse(k,n,w))b=[d,w]}if(b){v[0]=b[1][0];v[1]=b[1][1];return true}}
 return false}

/* ---------- ranger la maison : chaque meuble dans sa pièce, contre un mur, et toutes les portes libres ---------- */
/* A salon · B cuisine · C chambre · D salle de bain · E grande entrée */
const CH={A:[-4.08,-1.81,-.08,1.28],B:[.07,-1.81,4.06,1.28],C:[-4.08,1.41,-.08,3.72],D:[.07,1.41,4.06,3.72],E:[-4.08,-4.02,4.06,-1.94]};
/* les morceaux de mur où l'on peut adosser quelque chose */
const PANS={A:{N:[[-4.08,-2.23],[-1.16,-.08]],W:[[-1.81,1.28]],S:[[-4.08,-1.33]],E:[[-1.81,-.98]]},B:{N:[[.07,2.27],[3.04,4.06]],E:[[-1.81,1.28]],S:[[1.34,4.06]],W:[[-1.81,-.98]]},C:{N:[[-4.08,-.08]],W:[[1.41,3.72]],S:[[-4.08,-2.23],[-1.16,-.08]],E:[[1.89,3.72]]},D:{N:[[.07,4.06]],E:[[1.41,3.72]],S:[[.07,2.27],[3.04,4.06]],W:[[1.89,3.72]]},E:{N:[[-4.08,-1.33],[1.34,4.06]],W:[[-4.02,-1.94]],E:[[-4.02,-1.94]]}};
/* devant chaque porte, des deux côtés : toujours vide */
const PORTES=[[-2.27,.68,-1.12,2.0],[2.23,.68,3.08,2.0],[-.62,1.36,.62,1.93],[-1.37,-2.55,1.38,-1.25],[-.5,-.1,.5,.85]];
/* [pièces, où (m mur, c milieu, a angle, t à table), dos au départ, place à garder devant, sens de face pour les sièges] */
const REGLE={'Lit king size':['CA','m','N',.1],'Lit simple':['CA','m','N',.1],'Grand canapé familial':['AE','m','S',.4],'Canapé d’angle':['AE','a','',.3],'Canapé de luxe premium':['AE','m','E',.4],'Petit canapé deux places':['AE','m','W',.4],
 'Baignoire':['DE','m','N',.25],'Douche moderne':['DE','m','N',.4],'Lave-linge':['DB','m','N',.4],'Grand réfrigérateur américain':['BE','m','N',.55],'Réfrigérateur compact':['BE','m','N',.5],'Cave à vin':['BE','m','E',.4],
 'Cheminée':['AE','m','W',.5],'Télévision géante':['AE','m','N',.3],'Petite télévision':['ACE','m','N',.3],'Salle de cinéma':['E','m','N',0],'Piscine intérieure':['E','c','',0],'Sauna':['E','m','N',.3],
 'Piano à queue':['BE','c','',.1],'Table de billard':['BEA','c','',.15],'Baby-foot':['EA','c','',.15],'Borne d’arcade':['EAC','m','N',.35],'Bibliothèque murale':['AEC','m','N',.3],'Four et plaques de cuisson':['B','m','N',.4],'Machine à café':['BE','m','N',.35],'Tapis de course':['ECA','m','N',.1],'Aquarium géant':['AEC','m','N',.3],'Toilettes':['DE','m','N',.35],'Double lavabo':['DE','m','N',.4],'Horloge ancienne':['AEC','m','N',.2],'Grande table familiale':['BE','c','',.25],'Petite table à manger':['BE','c','',.25],'Petite chaise':['BE','t','',0,Math.PI/2],'Miroir design':['CD','m','N',.3],
 'Fauteuil de luxe':['ACE','c','',.1,-1.27],'Fauteuil classique':['ACE','c','',.1,-2.18],'Fauteuil tout doux':['ACE','c','',.1,-2.07],'Table basse en marbre':['AE','c','',0],'Pouf en fourrure':['ACE','c','',0],'Lampadaire doré':['ACE','m','*',0],'Grande plante':['ABCE','m','*',0],'Vase de fleurs séchées':['ABCE','m','*',0],'Décoration de luxe':['ABCE','m','*',0]};
const ORDRE=Object.keys(REGLE),RAMES=/^(Canapé|Grand canapé|Petit canapé)/;
const inter=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
function maison(noms,fixe,num){
 const B=BX.house,essai=graine=>{
  const h=hasard(graine),r={},l=[],zones=[];let mal=0;
  const boite=(n,v)=>{const P=coins('house',n,v);return [Math.min(...P.map(q=>q[0])),Math.min(...P.map(q=>q[1])),Math.max(...P.map(q=>q[0])),Math.max(...P.map(q=>q[1]))]};
  const devant=(b,cote,d)=>cote==='N'?[b[0],b[1]-d,b[2],b[1]]:cote==='S'?[b[0],b[3],b[2],b[3]+d]:cote==='W'?[b[2],b[1],b[2]+d,b[3]]:cote==='E'?[b[0]-d,b[1],b[0],b[3]]:null;
  for(const n of noms)if(fixe[n]&&!LIBRES.test(n))l.push([n,boite(n,plein(fixe[n]))]);
  const place={};
  const cout=(n,v,b,z)=>{let s=0;for(const [m,q] of l){const petit=/^(Table basse|Pouf)/;const i=inter([b[0]+.02,b[1]+.02,b[2]-.02,b[3]-.02],q);if(i)s+=i*900+30}for(const q of PORTES){const i=inter(b,q);if(i>.0005)s+=i*900+30}
   const doux=/^(Table basse|Pouf|Petite chaise)/;if(!doux.test(n))for(const q of zones)s+=inter(b,q)*60;if(z)for(const [m,q] of l)if(!doux.test(m))s+=inter(z,q)*60;return s};
  for(const n of ORDRE){if(!noms.includes(n)||fixe[n])continue;const [ou,mode,dos,dv,face]=REGLE[n],c=mil(B[n]),[W,H]=taille('house',n),L=[],vers=(x,y,a)=>[x-c[0],y-c[1],a,0,1,0];
   /* le but : la place de départ (0), ou un endroit tiré au sort dans la même pièce */
   const sofa=ORDRE.find(q=>RAMES.test(q)&&place[q]),sf=sofa&&place[sofa],tab=['Grande table familiale','Petite table à manger'].find(q=>place[q]||fixe[q]);
   let but=c;if(num){const R=CH[ou[0]];but=[R[0]+h()*(R[2]-R[0]),R[1]+h()*(R[3]-R[1])]}
   if(n==='Table basse en marbre'&&sf)but=[sf.x+sf.f[0]*(sf.p+.6),sf.y+sf.f[1]*(sf.p+.6)];
   if(n==='Pouf en fourrure'&&sf)but=[sf.x+sf.f[0]*(sf.p+.75)+sf.f[1]*.85,sf.y+sf.f[1]*(sf.p+.75)-sf.f[0]*.85];
   if(/élévision/.test(n)&&sf)but=[sf.x+sf.f[0]*2.4,sf.y+sf.f[1]*2.4];
   if(/^Fauteuil/.test(n)&&sf&&!num)but=[sf.x+sf.f[0]*1.7+(n.length%3-1)*.8,sf.y+sf.f[1]*1.7];
   const ajoute=(v,z,ex,f,ch)=>{const b=boite(n,v),R=CH[ch];if(b[0]<R[0]-.01||b[1]<R[1]-.01||b[2]>R[2]+.01||b[3]>R[3]+.01)return;const x=(b[0]+b[2])/2,y=(b[1]+b[3])/2;L.push([Math.hypot(x-but[0],y-but[1])+ex+ou.indexOf(ch)*4.5,v,b,z&&z(b),f,x,y])};
   for(const ch of ou){const R=CH[ch],P=PANS[ch];
    if(mode==='m'){const cible=num?'NWSE'[h()*4|0]:dos;for(const s in P){const a=dos==='*'?0:ANG[s]-ANG[dos],q=Math.abs(Math.cos(a))>.5,w=q?W:H,d=q?H:W,lo=s==='N'||s==='S'?w:d,pr=s==='N'||s==='S'?d:w;
     for(const [t0,t1] of P[s])for(let t=t0+lo/2+.02;t<=t1-lo/2-.015;t+=.07){const x=s==='W'?R[0]+pr/2+.015:s==='E'?R[2]-pr/2-.015:t,y=s==='S'?R[1]+pr/2+.015:s==='N'?R[3]-pr/2-.015:t;
      /* la télé jamais du même côté que le canapé */
      const memes=sf&&/élévision/.test(n)&&ch===sf.ch&&(sf.cote===s?6:sf.oppose===s?0:1.2)||0,coin=dos==='*'?Math.min(t-t0,t1-t)*.8:0;
      ajoute(vers(x,y,a),b=>dv&&devant(b,s,dv),(dos==='*'||s===cible?0:.9)+memes+coin,s,ch)}}}
    else if(mode==='a'){for(const [s,x,y,a] of [['NW',0,1,0],['SW',0,0,Math.PI/2],['SE',1,0,Math.PI],['NE',1,1,-Math.PI/2]]){const q=a===0||a===Math.PI,w=q?W:H,d=q?H:W;ajoute(vers(x?R[2]-w/2-.015:R[0]+w/2+.015,y?R[3]-d/2-.015:R[1]+d/2+.015,a),b=>s[0]==='N'?[b[0],b[1]-dv,b[2],b[1]]:[b[0],b[3],b[2],b[3]+dv],num?h()*2:s==='SW'?0:1,s[0],ch)}}
    else if(mode==='t'&&tab){const T=place[tab]?place[tab].b:boite(tab,plein(fixe[tab]));for(const [x,y,a] of [[0,-1,1.571],[0,1,-1.571],[-1,0,0],[1,0,Math.PI]])for(const g of [0,-.45,.45]){const mx=(T[0]+T[2])/2,my=(T[1]+T[3])/2,X=x?mx+x*((T[2]-T[0])/2+.14):mx+g,Y=y?my+y*((T[3]-T[1])/2+.14):my+g;if(!y&&g||y&&Math.abs(g)>(T[2]-T[0])/2-.2)continue;const v=vers(X,Y,a-face);L.push([num?h():Math.abs(g)+(y===-1?0:.5),v,boite(n,v).map((q,i)=>q+(i<2?.16:-.16)),null,'',X,Y])}}
    else{const tour=/^(Table basse|Pouf)/.test(n)?[0]:/^(Piano)/.test(n)?[0,Math.PI,Math.PI/2,-Math.PI/2]:face!==undefined?[0]:[0,Math.PI/2];
     for(let x=R[0]+.1;x<R[2];x+=.13)for(let y=R[1]+.1;y<R[3];y+=.13)for(const a0 of tour){let a=a0,f='';
      if(face!==undefined){const X=sf&&sf.ch===ch?sf.x+sf.f[0]*.9:(R[0]+R[2])/2,Y=sf&&sf.ch===ch?sf.y+sf.f[1]*.9:(R[1]+R[3])/2;a=Math.atan2(Y-y,X-x)-face}
      const v=vers(x,y,a),b0=boite(n,v);
      /* une table reste bien dégagée, un fauteuil se tient un peu à l'écart des murs */
      let e=0;if(/^(Grande table|Petite table)/.test(n)){const m=Math.min(b0[0]-R[0],R[2]-b0[2],b0[1]-R[1],R[3]-b0[3]);e=Math.max(0,.55-m)*3}
      if(/^Piano/.test(n)&&(a0===0?b0[1]-R[1]<.08:0))e=.5;
      ajoute(v,null,e+(a0&&!num?1.5:num?a0?h()*.6:0:0),'',ch)}}}
   let best=null;L.sort((a,b)=>a[0]-b[0]);for(const q of L){if(best&&q[0]>=best[0])break;const s=cout(n,q[1],q[2],q[3]),t=s+q[0];if(!best||t<best[0])best=[t,q,s]}
   if(!best){r[n]=[0,0,0,0,1,0];continue}
   const [,q,s]=best;if(s>=30)mal+=s;r[n]=q[1];l.push([n,q[2]]);if(q[3])zones.push(q[3]);
   const F={N:[0,-1],S:[0,1],W:[1,0],E:[-1,0]}[q[4]]||[0,1],b=q[2];place[n]={x:q[5],y:q[6],b,f:F,p:F[0]?(b[2]-b[0])/2:(b[3]-b[1])/2,cote:q[4],oppose:{N:'S',S:'N',W:'E',E:'W'}[q[4]],ch:Object.keys(CH).find(k=>q[5]>=CH[k][0]&&q[5]<=CH[k][2]&&q[6]>=CH[k][1]&&q[6]<=CH[k][3])}}
  return [mal+(passage(l)?0:400),r]};
 /* peut-on marcher d'une pièce à l'autre ? */
 const passage=l=>{const N=82,c=t=>-4.1+t*.1,plein_=new Uint8Array(N*N),m=.17,O=[...l.map(q=>q[1]),...MURS.house];for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=c(i),y=c(j);if(x<-3.9||x>3.9||y<-3.9||y>3.55||O.some(b=>x>b[0]-m&&x<b[2]+m&&y>b[1]-m&&y<b[3]+m))plein_[j*N+i]=1}
  const id=(x,y)=>Math.round((y+4.1)*10)*N+Math.round((x+4.1)*10),P=[[-1.7,1],[-1.7,1.75],[2.65,1],[2.65,1.75],[-.75,-1.5],[.75,-1.5],[-.75,-2.2],[.75,-2.2]].map(q=>id(...q));if(P.some(q=>plein_[q]))return false;const vu=new Uint8Array(N*N),f=[P[0]];vu[P[0]]=1;while(f.length){const q=f.pop();for(const d of [1,-1,N,-N]){const w=q+d;if(w>=0&&w<N*N&&!vu[w]&&!plein_[w]){vu[w]=1;f.push(w)}}}return P.every(q=>vu[q])};
 let best=null;for(let e=0;e<(num?10:1);e++){const a=essai(num*31+e*977+1);if(!best||a[0]<best[0])best=a;if(!a[0])break}
 maison.mal=best[0];return best[1]}
function tout(k,noms,fixe,num){
 const r=tout0(k,noms,fixe,num);
 if(PIECE[k])for(const n of noms){if(!BX[k][n])continue;const v=r[n]||plein([]);if(v[3]>.3&&!(fixe&&fixe[n]))continue;const a=v.slice();solide(k,n,v);if(a.some((x,i)=>Math.abs(x-v[i])>.001)||r[n])r[n]=v.map(x=>Math.round(x*1000)/1000);if(!(fixe&&fixe[n])&&rien(plein(r[n]||[])))delete r[n]}
 return r}
function tout0(k,noms,fixe,num){
 if(k==='island')return window.dlIle?dlIle.ranger(noms,fixe,num):{};
 const B=BX[k],r={};fixe=fixe||{};num=num||0;
 for(const n of noms)if(fixe[n])r[n]=plein(fixe[n]);
 if(!B)return r;
 noms=[...new Set(noms)].filter(n=>B[n]);
 const H=hasard(num+77),base0={};let pose1=null;
 if(num){if(k==='bedroom')varier(k,noms,B,num,r);else{varier(k,noms,B,num,base0);pose1=base0}}
 if(noms.every(n=>r[n]))return r;
 if(k==='house'){const m=maison(noms,r,num);for(const n of noms){if(r[n])continue;if(m[n])r[n]=m[n].map(x=>Math.round(x*1000)/1000);else if(TAPIS(n)){const t=dlTapis.ou(k,n,noms);if(t&&t[2])r[n]=[0,0,0,t[2],1,0]}}return r}
 const base=pose1||{};if(k==='bedroom')chambre(noms,r,(n,v)=>{base[n]=v});
 const pied=(n,v)=>{const b=B[n],c=mil(b),m=1-(MINCE[n]||.07),t=(v[4]||1)*m/2,q=Math.abs(Math.cos(v[2]||0)),w=Math.abs(Math.sin(v[2]||0)),W=b[2]-b[0],H=b[3]-b[1],x=c[0]+v[0],y=c[1]+v[1],i=(W*q+H*w)*t,j=(W*w+H*q)*t;return [x-i,y-j,x+i,y+j]};
 const table=n=>/table/i.test(n),ami=(x,y)=>(/chaise/i.test(x)&&(table(y)||/bureau g/i.test(y)))||(/chaise/i.test(y)&&(table(x)||/bureau g/i.test(x)))||(/Fauteuil gaming/.test(x)&&/ureau gaming/.test(y))||(/Fauteuil gaming/.test(y)&&/ureau gaming/.test(x));
 const haut=(n,v)=>LIBRES.test(n)||v[3]>.3;
 /* les objets ajoutés : les meubles le long d'un mur libre, les bibelots sur les meubles, le tabouret devant la coiffeuse */
 const neuf=(n,ou,l,pese)=>{
  const c=mil(B[n]),W=B[n][2]-B[n][0],HH=B[n][3]-B[n][1],H0=()=>W,vers=(x,y,q=0,h=0,s=1,e=0)=>[x-c[0],y-c[1],q,h,s,e];
  const pose=(m,i,j)=>{const z=ou(m)||[0,0,0],o=mil(B[m]),C=Math.cos(z[2]||0),S=Math.sin(z[2]||0);return [o[0]+z[0]+i*C-j*S,o[1]+z[1]+i*S+j*C,z[2]||0]};
  if(TAPIS(n)){const p=dlTapis.ou(k,n,noms)||[0,0,0],x=dlTapis.xxl(n),s=num&&!x&&H()<.5?-1:1;return n==='Grand tapis'?vers(c[0],c[1],0,p[2]):vers(p[0]*s,p[1]+(num&&!x?H()*.8-.4:0),0,p[2])}
  if(AUMUR[n]){const [x0,y0,q,z]=AUMUR[n];if(n==='Boule disco')return vers(x0,y0,q,z);
   /* une place libre au mur, pas derrière une armoire */
   const L=q?[y0,-1.9,2.3,.7,-2.4].map(y=>[x0,y]):[x0,1.75,.36,2.85,-.05,-3.1].map(x=>[x,y0]),T=noms.includes('Tableau mural');if(num)L.sort(()=>H()-.5);
   for(const [x,y] of L){const k='m'+x+y,d=(q?H0(n):W)/2+.02,a=q?[-3.8,y-d,-3.3,y+d]:[x-d,2.7,x+d,3.4];if([...neuf.mur].some(b=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1])||q&&T&&a[1]<1.65&&a[3]>.65||l.some(([m,b])=>(HAUTS.test(m))&&a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]))continue;neuf.mur.add(a);return vers(x,y,q,z)}
   return vers(x0,y0,q,z)}
  if(MEUBLES[n]){const [mur,pr]=num?['NWWE'[H()*4|0],H()*5-2.5]:MEUBLES[n],etag=!noms.some(q=>/ureau gaming/.test(q)&&!/^Fau/.test(q))&&noms.some(q=>/^(Clavier|Souris|Casque)/.test(q));let best=null;
   const pres=n==='Anneau lumineux pour vidéos'&&noms.includes('Coiffeuse de maquillage')?pose('Coiffeuse de maquillage',.98,-.1):n==='Table de chevet'?(m=>m?pose(m,(B[m][2]-B[m][0])/2+.3,(B[m][3]-B[m][1])/2-.2):null)(['Lit king size premium','Grand lit double','Lit simple'].find(q=>noms.includes(q))):null;
   for(const w of ['N','W','E'])for(let t=-3.2;t<=3.2;t+=.1){if(w==='W'&&etag&&t-W/2<1.1&&t+W/2>-1.1)continue;const lim=w==='N'?3.55:3.2;if(Math.abs(t)+W/2>lim)continue;const v=w==='N'?vers(t,3.24-HH/2):w==='W'?vers(-3.6+HH/2,t,Math.PI/2):vers(3.6-HH/2,t,-Math.PI/2);if(w==='N'&&n==='Bibliothèque'&&t>-3&&t<-.3)continue;if(pese(n,pied(n,v))>.002)continue;const x=c[0]+v[0],y=c[1]+v[1],d=(pres?Math.hypot(x-pres[0],y-pres[1]):Math.abs(t-pr)+(w===mur?0:2))+(w==='E'?2.5:0);if(!best||d<best[0])best=[d,v]}
   return best?best[1]:vers(0,2)}
  if(AUSOL[n]){if(n==='Tabouret en velours'&&noms.includes('Coiffeuse de maquillage')){const q=pose('Coiffeuse de maquillage',0,-.52);return vers(q[0],q[1])}const s=num&&H()<.5?-1:1;return vers(AUSOL[n][0]*s,AUSOL[n][1]+(num?H()*.8-.4:0),n==='Skateboard'?.35*s:0)}
  /* bibelots : une place libre sur un meuble, sinon une petite étagère au mur */
  const pris=neuf.pris,L=[],C='Coiffeuse de maquillage',G='Grande commode moderne',P='Petite commode',D='Grand bureau gaming',a=q=>noms.includes(q),J=a('Console de jeux'),A=a('Lampe d’ambiance');
  if(n==='Micro de créateur'&&a(D))L.push([D,.1,.68]);
  if(a(C))L.push([C,-.42,-.06],[C,.42,-.06],[C,.02,-.1]);
  if(a(G)){L.push([G,0,-.5]);if(!J)L.push([G,0,0]);if(!A||a(P))L.push([G,0,.5])}
  if(a(P)&&!(J&&!a(G))&&!A)L.push([P,0,0]);if(a('Mini-frigo')&&!(A&&!a(P)&&!a(G)))L.push(['Mini-frigo',0,0]);
  for(const [m,i,j] of L){const k=m+i+j;if(pris.has(k))continue;pris.add(k);const q=pose(m,i,j);return vers(q[0],q[1],m===C||m==='Mini-frigo'?q[2]:q[2]+(m===D?Math.PI/2:-Math.PI/2),DESSUS[m])}
  const large=Math.max(W,.34)+.1;for(const [x,q] of [[-3.46,Math.PI/2],[3.42,-Math.PI/2]])for(const y of [1.95,2.4,2.85,-2.2,-2.65,-1.75,1.5]){const k='e'+x+y;if(pris.has(k)||l.some(([m,z])=>HAUTS.test(m)&&z[0]<x+.25&&z[2]>x-.25&&z[1]<y+large/2&&z[3]>y-large/2))continue;pris.add(k);return vers(x,y,q,1.3,1,large)}
  return vers(0,-2)};
 const essai=ordre=>{neuf.pris=new Set();neuf.mur=new Set();const p={},l=[];let mal=0;const F=noms.filter(n=>r[n]);
  for(const n of F)if(!haut(n,r[n]))l.push([n,pied(n,r[n])]);
  const pese=(n,b)=>{let s=0;for(const [m,q] of l){const i=Math.min(b[2],q[2])-Math.max(b[0],q[0]),j=Math.min(b[3],q[3])-Math.max(b[1],q[1]);if(i>.03&&j>.03&&!ami(n,m))s+=i*j}return s};
  for(const n of ordre){if(r[n])continue;const v=plein(k==='bedroom'&&NEUF(n)?neuf(n,q=>r[q]||p[q],l,pese):base[n]||[]);if(k!=='bedroom'&&TAPIS(n)){const t=dlTapis.ou(k,n,noms);if(t)v[3]=t[2]}p[n]=v;if(haut(n,v))continue;
   let b=pied(n,v),s=pese(n,b);
   if(s>.004&&!ANCRES.test(n)){const R=SOLS[k](B[n]),x0=v[0],y0=v[1];let best=[s*60,x0,y0];
    for(let i=-46;i<=46;i++)for(let j=-46;j<=46;j++){const dx=i*.15,dy=j*.15,d=Math.hypot(dx,dy);if(d>=best[0])continue;const t=[b[0]+dx,b[1]+dy,b[2]+dx,b[3]+dy];if(t[0]<Math.min(R[0],b[0])||t[1]<Math.min(R[1],b[1])||t[2]>Math.max(R[2],b[2])||t[3]>Math.max(R[3],b[3]))continue;const z=pese(n,t)*60+d;if(z<best[0])best=[z,x0+dx,y0+dy]}
    v[0]=best[1];v[1]=best[2];b=pied(n,v);mal+=pese(n,b)}
   l.push([n,b]);if(n==='Petit abri de jardin')l.push(['§entrée',[b[0]+.2,b[1]-.6,b[2]-.2,b[1]]])}
  return [mal,p]};
 const TP=k==='bedroom'?noms.filter(TAPIS):[],vieux=noms.filter(n=>k!=='bedroom'||!NEUF(n)),suite=k==='bedroom'?[...Object.keys(MEUBLES),...Object.keys(AUSOL),...Object.keys(AUMUR),...BIBELOTS].filter(n=>noms.includes(n)).concat(TP):[];
 const N=[...vieux.filter(n=>ANCRES.test(n)),...vieux.filter(n=>!ANCRES.test(n)&&!/chaise|Fauteuil/i.test(n)),...vieux.filter(n=>!ANCRES.test(n)&&/chaise|Fauteuil/i.test(n))];let a=essai([...N,...suite]);if(a[0]>.01){const c=essai([...N].sort((x,y)=>{const f=n=>(ANCRES.test(n)?99:0)+(B[n][2]-B[n][0])*(B[n][3]-B[n][1]);return f(y)-f(x)}).concat(suite));if(c[0]<a[0])a=c}
 for(const n in a[1])if(!rien(a[1][n]))r[n]=a[1][n].map(x=>Math.round(x*1000)/1000);
 return r}
/* le jury regarde si tout est bien placé : 10 = parfait */
const ENSEMBLE=/haise|Fauteuil gaming|Tabouret|Pouf|Table basse|oussin|Table de chevet|Lampadaire|Vase|Lampe|lante|Arbre/;
function noter(k,noms,pos){
 if(k==='island'&&window.dlIle&&noms.length){const f=rangee(k,noms,pos),l=noms.filter(n=>!dlIle.permis(n,plein(f[n]||[])));return{n:Math.max(0,10-l.length*2.5),avis:l.map(n=>['{0} n’est pas à sa place sur l’île.',n])}}
 if(!BX[k]||!noms.length)return{n:10,avis:[]};
 const r=rangee(k,noms,pos),L=[],avis=[];let mal=0;const dit=(p,...t)=>{mal+=p;avis.push([p,...t])};
 const F=noms.filter(n=>BX[k][n]&&!(window.dlSol&&dlSol(n))&&!TAPIS(n));
 for(const n of F){const v=plein(r[n]||[]);
  if(!MURAUX.test(n)&&v[3]<.3&&traverse(k,n,v))dit(2,'{0} traverse un mur.',n);
  if(k==='bedroom'&&PETITS.includes(n)&&v[3]<.2&&noms.some(m=>DESSUS[m]))dit(1.5,'{0} est par terre.',n);
  if(LIBRES.test(n)||v[3]>.3||k==='bedroom'&&PETITS.includes(n)||n==='Gros coussin décoratif')continue;
  const P=coins(k,n,v),b=[Math.min(...P.map(q=>q[0])),Math.min(...P.map(q=>q[1])),Math.max(...P.map(q=>q[0])),Math.max(...P.map(q=>q[1]))];
  if(k==='house'){if(PORTES.some(q=>inter([b[0]+.06,b[1]+.06,b[2]-.06,b[3]-.06],q)>.06))dit(2.5,'{0} bloque une porte.',n);
   if(REGLE[n]){const x=(b[0]+b[2])/2,y=(b[1]+b[3])/2,c=Object.keys(CH).find(q=>x>=CH[q][0]&&x<=CH[q][2]&&y>=CH[q][1]&&y<=CH[q][3]);if(c&&!REGLE[n][0].includes(c))dit(2,'{0} n’est pas dans la bonne pièce.',n)}}
  for(const [m,q] of L){if(ENSEMBLE.test(n)||ENSEMBLE.test(m))continue;const i=inter(b,q),a=Math.min((b[2]-b[0])*(b[3]-b[1]),(q[2]-q[0])*(q[3]-q[1]));if(i>a*.22)dit(2,'{0} et {1} se rentrent dedans.',n,m)}
  L.push([n,b])}
 avis.sort((a,b)=>b[0]-a[0]);return{n:Math.max(0,Math.round((10-mal)*10)/10),avis:avis.map(q=>q.slice(1))}}
/* le moteur retient la hauteur de départ de chaque objet : on la met à jour aussi */
const bouger=(v,x,z)=>{const c=dl3D.move(x.g,z),i=v.L.indexOf(x);if(v.base&&v.base[i])v.base[i][0]=x.g.position.z;return c};
const memo=new Map,rangee=(k,n,p,num)=>{const c=JSON.stringify([k,n,p||0,num||0]);let v=memo.get(c);if(!v){v=tout(k,n,p,num);if(memo.size>60)memo.clear();memo.set(c,v)}return JSON.parse(JSON.stringify(v))};

/* ---------- en direct : une petite fenêtre montre l'autre qui déplace ses objets ---------- */
let direct=null;
const finDirect=()=>{if(!direct)return;const x=direct;direct=null;clearInterval(x.t);removeEventListener('resize',x.rs);try{x.G.close()}catch(e){}x.d.remove()};
function regarder(m){
 if(m.f){if(direct&&direct.j===m.j)finDirect();return}
 if(ouvert||!SORTES.includes(m.k)||!Array.isArray(m.v)||!m.v.length||m.v.length>60||m.v.some(n=>typeof n!=='string'||n.length>60||n.includes('§')))return;
 if(!dlPlace.sait(m.k)||document.hidden||!document.querySelector('#onlineGame.active,#onlineResults.active'))return;
 const o=net(m.o)||{},cle=m.j+m.k+m.v.join();
 if(!direct||direct.cle!==cle){
  finDirect();const d=document.createElement('div');d.id='dlDirect';d.setAttribute('role','status');
  d.innerHTML='<p><b translate="no"></b> <span>déplace ses objets</span></p><div class="dl3-host"></div><button type="button" class="g"></button><button type="button" class="x" aria-label="Fermer">✕</button>';d.querySelector('b').textContent=String(m.nom||'').slice(0,20);document.body.append(d);
  const host=d.querySelector('.dl3-host'),G=dlEnDirect(host,m.k,dlBuild.mis(m.k,{names:m.v,pos:Object.fromEntries(m.v.map(n=>[n,plein(o[n]||[])]))}));if(!G){d.remove();return}
  d.querySelector('.x').onclick=e=>{e.stopPropagation();finDirect();regarder.non=Date.now()};
  if(regarder.non&&Date.now()-regarder.non<8000){G.close();d.remove();return}
  const x=direct={j:m.j,cle,d,G,but:{},la:{},t:0,sale:true};for(const n of m.v)x.la[n]=plein(o[n]||[]);
  /* on touche la fenêtre : elle passe en grand, et le doigt fait tourner la vue */
  const grand=on=>{d.classList.toggle('grand',on);d.querySelector('.g').textContent=on?'↙ ':'🔍 ';d.querySelector('.g').append(Object.assign(document.createElement('span'),{textContent:on?'Réduire':'Voir en grand'}));x.sale=true};grand(!!regarder.grand);
  let pt=null;host.onpointerdown=e=>{pt=[e.clientX,e.clientY,0];try{host.setPointerCapture(e.pointerId)}catch(_){}};host.onpointermove=e=>{if(!pt)return;const X=e.clientX-pt[0],Y=e.clientY-pt[1];pt=[e.clientX,e.clientY,pt[2]+Math.abs(X)+Math.abs(Y)];if(!d.classList.contains('grand'))return;x.G.v.az+=X*.45;x.G.v.el=Math.max(8,Math.min(86,x.G.v.el+Y*.32));x.sale=true};
  host.onpointerup=()=>{if(pt&&pt[2]<8&&!d.classList.contains('grand')){regarder.grand=true;grand(true)}pt=null};d.querySelector('.g').onclick=()=>{regarder.grand=!d.classList.contains('grand');grand(regarder.grand)};
  addEventListener('resize',x.rs=()=>{x.sale=true});
  x.t=setInterval(()=>{if(Date.now()-x.vu>5000||ouvert)return finDirect();for(const q of x.G.v.L){const v=x.but[q.n],l=x.la[q.n];if(!v||!l)continue;let ch=false;l[5]=v[5];for(let i=0;i<5;i++){const e=v[i]-l[i];if(Math.abs(e)>.002){l[i]+=e*.5;ch=true}else l[i]=v[i]}if(ch||!q.dlvu){q.dlvu=1;bouger(x.G.v,q,l);x.sale=true}}if(x.sale||Date.now()-(x.der||0)>1500){x.sale=!x.G.dirty();x.der=Date.now()}},60);
 }
 direct.vu=Date.now();for(const n of m.v)direct.but[n]=plein(o[n]||[]);
}

/* ---------- déplacer les objets avec le doigt ---------- */
let ouvert=null;
const fermer=()=>ouvert&&ouvert();
function placer(k,p,confirme){
 fermer();document.getElementById('dlZoom')?.remove();
 const V=dl3D.T,o=rangee(k,p.names,lire(p.cle[0],p.cle[1])),d=document.createElement('div');d.id='dlPlacer';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<header><button type="button" data-f aria-label="Fermer">✕</button><strong>Place tes objets</strong><button type="button" data-dessus aria-pressed="false">Vue de dessus</button></header><div class="dl3-host"></div><p class="aide"><span>Touche un objet et fais-le glisser. Glisse à côté pour tourner la vue.</span></p><div class="objs"></div><button type="button" class="ranger" data-r>🧹 <span>Ranger</span></button><div class="outils"><button type="button" data-t="-1" aria-label="Tourner à gauche">↺</button><button type="button" data-t="1" aria-label="Tourner à droite">↻</button><button type="button" data-o>Remettre</button><button type="button" class="ok" data-f>${confirme?'Confirmer':'Terminé'}</button></div><button type="button" class="tour" data-f hidden>👉 <span>À toi de jouer</span></button>`;
 document.body.append(d);document.documentElement.classList.add('dl-placer');
 const host=d.querySelector('.dl3-host'),G=dl3D.view(host,k,dlBuild.mis(k,{names:p.names,pos:Object.fromEntries(p.names.map(n=>[n,plein(o[n]||[])]))}),{});
 if(!G){d.remove();document.documentElement.classList.remove('dl-placer');return}
 G.turn(0);const v=G.v,box=v.C.box;for(const n of p.names)o[n]=plein(o[n]||[]);let choix=null,drag=null,change=false,dit='',anim=0;
 const montrer=()=>{if(p.cle[0]!==salon||!salon)return;const t=JSON.stringify(o);if(t===dit&&Date.now()-montrer.t<2000)return;dit=t;montrer.t=Date.now();envoyer({v:p.names,k,j:mienne(),nom:p.name,o})},diffuse=setInterval(montrer,130);
 const an=new V.Mesh(new V.RingGeometry(.93,1.06,56),new V.MeshBasicMaterial({color:'#ffe14d',transparent:true,opacity:.95,depthTest:false,side:V.DoubleSide}));an.renderOrder=20;an.visible=false;v.spin.add(an);
 const L=v.L.filter(x=>p.names.includes(x.n)&&!(window.dlSol&&dlSol(x.n))),pos=n=>o[n]||(o[n]=plein([]));
 const poser=x=>{const z=pos(x.n),c=bouger(v,x,z);if(choix===x){an.position.set(c[0]+z[0],c[1]+z[1],.06+z[3]+(c[5]?dlIle.haut(c[5],c[0]+z[0],c[1]+z[1]):0));an.scale.setScalar(Math.max(.2,Math.hypot(c[2],c[3])/2*1.05*z[4]))}G.dirty()};
 /* un petit objet se pose tout seul sur le meuble qui est dessous ; un meuble emporte ce qui est posé dessus */
 const dans=(m,x,y)=>{const b=BX[k]&&BX[k][m];if(!b)return false;const z=pos(m),c=mil(b),i=x-c[0]-z[0],j=y-c[1]-z[1],q=Math.cos(z[2]),w=Math.sin(z[2]);return Math.abs(i*q+j*w)<=(b[2]-b[0])/2&&Math.abs(j*q-i*w)<=(b[3]-b[1])/2};
 const centre=n=>{const c=L.find(x=>x.n===n).g.userData.c0||mil(BX[k][n]),z=pos(n);return [c[0]+z[0],c[1]+z[1]]};
 const poseSur=x=>{if(k!=='bedroom'||!PETITS.includes(x.n))return;const z=pos(x.n),c=centre(x.n),m=Object.keys(DESSUS).find(m=>p.names.includes(m)&&dans(m,c[0],c[1]));z[3]=m?DESSUS[m]:0;z[5]=0;if(m&&z[4]>.62&&PETITS0.includes(x.n))z[4]=.5};
 const charge=x=>DESSUS[x.n]&&k==='bedroom'?L.filter(q=>q!==x&&PETITS.includes(q.n)&&pos(q.n)[3]>0&&!pos(q.n)[5]&&dans(x.n,...centre(q.n))):[];
 const glisse=but=>{cancelAnimationFrame(anim);const de={},t0=performance.now();for(const n in but)de[n]=pos(n).slice();const pas=t=>{const u=Math.max(0,Math.min(1,(t-t0)/650)),e=1-(1-u)**3;for(const n in but){const a=de[n],b=but[n];let r=b[2]-a[2];r-=Math.round(r/6.2832)*6.2832;o[n]=u===1?b.slice():[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e,a[2]+r*e,a[3]+(b[3]-a[3])*e+Math.sin(Math.PI*u)*(Math.hypot(b[0]-a[0],b[1]-a[1])>.05?.35:0),a[4]+(b[4]-a[4])*e,b[5]]}for(const x of L)if(but[x.n])poser(x);if(u<1)anim=requestAnimationFrame(pas);else{anim=0;sauver()}};anim=requestAnimationFrame(pas)};
 let tour=0;const ideal=()=>{const r=rangee(k,p.names,null,tour);return Object.fromEntries(p.names.map(n=>[n,plein(r[n]||[])]))};
 const borner=(x,av)=>{const c=x.g.userData.c0,z=pos(x.n);if(PIECE[k]&&BX[k][x.n]){solide(k,x.n,z,av);return}
  /* sur l'île : les bateaux restent sur l'eau, le reste sur la terre */
  if(k==='island'&&window.dlIle&&av){if(dlIle.permis(x.n,z)||!dlIle.permis(x.n,av))return;const X=z[0],Y=z[1];z[1]=av[1];if(dlIle.permis(x.n,z))return;z[0]=av[0];z[1]=Y;if(dlIle.permis(x.n,z))return;z[1]=av[1];return}z[0]=Math.max(-box[0]-c[0],Math.min(box[0]-c[0],z[0]));z[1]=Math.max(-box[1]-c[1],Math.min(box[1]-c[1],z[1]))};
 const liste=d.querySelector('.objs');L.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.dataset.i=i;b.textContent=dire(x.n);liste.append(b)});
 const choisir=x=>{choix=x;an.visible=!!x;if(x)poser(x);liste.querySelectorAll('button').forEach((b,i)=>{const on=L[i]===x;b.setAttribute('aria-pressed',on);if(on)b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});d.querySelectorAll('.outils [data-t],.outils [data-o]').forEach(b=>b.disabled=!x);G.dirty()};
 const ray=new V.Raycaster(),rayon=e=>{const r=host.querySelector('canvas').getBoundingClientRect();ray.setFromCamera(new V.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),v.camera);return r};
 const bas=e=>{if(!e.isPrimary||!v.camera||e.target.nodeName!=='CANVAS')return;const r=rayon(e);v.scene.updateMatrixWorld(true);let h=null,x=null;
  for(const q of ray.intersectObjects(L.map(q=>q.g),true)){let u=q.object;while(u&&!L.some(z=>z.g===u))u=u.parent;if(u){h=q.point;x=L.find(z=>z.g===u);break}}
  if(x&&x!==choix&&window.dlTapis&&dlTapis.xxl(x.n))x=null,h=null;
  /* petit objet : on prend le plus proche du doigt */
  if(!x){let m=38;for(const q of L){if(window.dlTapis&&dlTapis.est(q.n))continue;const c=new V.Box3().setFromObject(q.g).getCenter(new V.Vector3()),s=c.clone().project(v.camera),D=Math.hypot((s.x*.5+.5)*r.width+r.left-e.clientX,(.5-s.y*.5)*r.height+r.top-e.clientY);if(D<m){m=D;x=q;h=c}}}
  if(!x||anim)return;e.stopPropagation();e.preventDefault();host.classList.add('used');choisir(x);if(!x.g.userData.c0)poser(x);
  const pl=new V.Plane().setFromNormalAndCoplanarPoint(new V.Vector3(0,1,0),h);drag={id:e.pointerId,x,pl,a:v.spin.worldToLocal(h.clone()),z:pos(x.n).slice(),avec:charge(x).map(q=>[q,pos(q.n).slice()])};try{host.setPointerCapture(e.pointerId)}catch(_){}};
 const va=e=>{if(!drag||e.pointerId!==drag.id)return;e.stopPropagation();rayon(e);const h=ray.ray.intersectPlane(drag.pl,new V.Vector3());if(!h)return;v.spin.worldToLocal(h);const z=pos(drag.x.n),av=z.slice();z[0]=drag.z[0]+h.x-drag.a.x;z[1]=drag.z[1]+h.y-drag.a.y;borner(drag.x,av);poseSur(drag.x);for(const [q,a] of drag.avec){const w=pos(q.n);w[0]=a[0]+z[0]-drag.z[0];w[1]=a[1]+z[1]-drag.z[1];poser(q)}change=true;poser(drag.x)};
 const haut=e=>{if(drag&&e.pointerId===drag.id){e.stopPropagation();drag=null;sauver()}};
 host.addEventListener('pointerdown',bas,true);host.addEventListener('pointermove',va,true);host.addEventListener('pointerup',haut,true);host.addEventListener('pointercancel',haut,true);
 const sauver=()=>{if(anim)return;ecrire(p.cle[0],p.cle[1],o);if(p.cle[0]===salon)publier()};
 const veille=setInterval(()=>{let t=false;try{t=p.cle[0]===salon&&salon&&onlineRoom.myTurn}catch(e){}d.querySelector('.tour').hidden=!t},400);
 const esc=e=>{if(e.key==='Escape')fermer()};addEventListener('keydown',esc);
 ouvert=()=>{ouvert=null;clearInterval(veille);clearInterval(diffuse);if(p.cle[0]===salon&&salon)envoyer({v:1,f:1,j:mienne()});removeEventListener('keydown',esc);if(anim){cancelAnimationFrame(anim);anim=0;Object.assign(o,ideal())}if(change)sauver();G.close();d.remove();document.documentElement.classList.remove('dl-placer')};
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if('f' in b.dataset){const fin=confirme&&b.classList.contains('ok');fermer();if(fin)confirme();return}
  if('dessus' in b.dataset){const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);v.el=on?84:v.lk.el;if(on)v.az=0;G.dirty();return}
  if(b.dataset.i)return choisir(L[+b.dataset.i]);
  if('r' in b.dataset){if(anim)return;choisir(null);change=true;const av=JSON.stringify(ideal());/* à chaque fois une autre façon de ranger */for(let i=0;i<6;i++){tour=1+Math.floor(Math.random()*9999);if(JSON.stringify(ideal())!==av)break}return glisse(ideal())}
  if(!choix||anim)return;
  if(b.dataset.t){if(PIECE[k]&&BX[k][choix.n]&&MURAUX.test(choix.n))return;const z=pos(choix.n),av=z.slice(),A=-(+b.dataset.t)*Math.PI/4,c=centre(choix.n);for(const q of charge(choix)){const w=pos(q.n),i=centre(q.n),x=i[0]-c[0],y=i[1]-c[1],C=Math.cos(A),S=Math.sin(A);w[0]+=x*C-y*S-x;w[1]+=x*S+y*C-y;w[2]+=A;poser(q)}z[2]=(z[2]+A)%(Math.PI*2);if(PIECE[k]){const x=z[0],y=z[1];solide(k,choix.n,z);for(const q of charge(choix)){const w=pos(q.n);w[0]+=z[0]-x;w[1]+=z[1]-y;poser(q)}}if(k==='island'&&window.dlIle&&!dlIle.permis(choix.n,z)&&dlIle.permis(choix.n,av))z[2]=av[2];change=true;poser(choix);sauver()}
  if('o' in b.dataset){change=true;const I=ideal();glisse(Object.fromEntries([choix,...charge(choix)].map(q=>[q.n,I[q.n]])))}});
 choisir(null);
}
const bouton=(k,p,nom)=>{const b=document.createElement('button');b.type='button';b.className='dl-placeb';b.innerHTML='🛋️ <span>Déplacer mes objets</span>'+(nom?' · <b translate="no"></b>':'');if(nom)b.querySelector('b').textContent=p.name;b.addEventListener('click',e=>{e.stopPropagation();setTimeout(()=>placer(k,p),0)});return b};
window.dlPlace={traverse,portes:PORTES,coins,mal:()=>maison.mal,noms:k=>Object.keys(BX[k]),libre:n=>LIBRES.test(n),tout:rangee,lire,ecrire,vider,placer,bouton,fermer,pret,valider,noter,sait:k=>SORTES.includes(k)&&!!(window.dl3D&&dl3D.T&&dl3D.has(k)&&dl3D.ready(k))};

/* ---------- copier sa création pour une intelligence artificielle ---------- */
const QUOI={
 fr:{burger:'un burger',pizza:'une pizza vue de dessus',crepe:'une crêpe dans une assiette',kebab:'un kebab',cake:'un gâteau',mcdo:'un menu de fast-food sur un plateau',apps:'l’écran d’accueil d’un téléphone avec des applications inventées',house:'une maison moderne vue de haut, comme une maquette sans toit',bedroom:'une chambre',garden:'un jardin',island:'une île tropicale vue du ciel',outfit:'une personne debout dans un studio photo, qui porte une tenue'},
 en:{burger:'a burger',pizza:'a pizza seen from above',crepe:'a crêpe on a plate',kebab:'a kebab',cake:'a cake',mcdo:'a fast-food meal on a tray',apps:'a phone home screen with made-up apps',house:'a modern house seen from above, like a model without a roof',bedroom:'a bedroom',garden:'a garden',island:'a tropical island seen from the sky',outfit:'a person standing in a photo studio, wearing an outfit'},
 de:{burger:'einem Burger',pizza:'einer Pizza von oben',crepe:'einem Crêpe auf einem Teller',kebab:'einem Kebab',cake:'einem Kuchen',mcdo:'einem Fast-Food-Menü auf einem Tablett',apps:'einem Handy-Startbildschirm mit erfundenen Apps',house:'einem modernen Haus von oben, wie ein Modell ohne Dach',bedroom:'einem Schlafzimmer',garden:'einem Garten',island:'einer tropischen Insel aus der Luft',outfit:'einer Person in einem Fotostudio, die ein Outfit trägt'},
 es:{burger:'una hamburguesa',pizza:'una pizza vista desde arriba',crepe:'una crepe en un plato',kebab:'un kebab',cake:'una tarta',mcdo:'un menú de comida rápida en una bandeja',apps:'la pantalla de inicio de un móvil con aplicaciones inventadas',house:'una casa moderna vista desde arriba, como una maqueta sin tejado',bedroom:'un dormitorio',garden:'un jardín',island:'una isla tropical vista desde el cielo',outfit:'una persona de pie en un estudio de fotos, con un conjunto de ropa'},
 lb:{burger:'engem Burger',pizza:'enger Pizza vun uewen',crepe:'engem Crêpe op engem Teller',kebab:'engem Kebab',cake:'engem Kuch',mcdo:'engem Fast-Food-Menü op engem Tablett',apps:'engem Handy-Startecran mat erfonnten Appen',house:'engem modernen Haus vun uewen, wéi e Modell ouni Daach',bedroom:'enger Schlofkummer',garden:'engem Gaart',island:'enger tropescher Insel aus der Loft',outfit:'enger Persoun an engem Fotostudio, déi en Outfit unhuet'}};
const TXT={
 fr:{a:q=>`Crée une image très réaliste, comme une vraie photo, de ${q}.`,c:l=>`Elle doit montrer exactement ces éléments : ${l}.`,f:'N’ajoute rien d’autre et n’écris aucun texte sur l’image. Si je joins une image, garde la même disposition.',v:'Lumière naturelle, beaux détails, haute qualité.',t:(n,q)=>`Crée une seule image très réaliste, comme une vraie photo, avec ${n} créations côte à côte. Chaque création montre ${q}.`,n:i=>`Création ${i}`,s:'seulement la base'},
 en:{a:q=>`Create a very realistic image, like a real photo, of ${q}.`,c:l=>`It must show exactly these elements: ${l}.`,f:'Do not add anything else and do not write any text on the image. If I attach a picture, keep the same layout.',v:'Natural light, fine details, high quality.',t:(n,q)=>`Create a single very realistic image, like a real photo, with ${n} creations side by side. Each creation shows ${q}.`,n:i=>`Creation ${i}`,s:'only the base'},
 de:{a:q=>`Erstelle ein sehr realistisches Bild, wie ein echtes Foto, von ${q}.`,c:l=>`Es muss genau diese Dinge zeigen: ${l}.`,f:'Füge nichts anderes hinzu und schreibe keinen Text auf das Bild. Wenn ich ein Bild anhänge, behalte die gleiche Anordnung bei.',v:'Natürliches Licht, schöne Details, hohe Qualität.',t:(n,q)=>`Erstelle ein einziges sehr realistisches Bild, wie ein echtes Foto, mit ${n} Kreationen nebeneinander, jeweils von ${q}.`,n:i=>`Kreation ${i}`,s:'nur die Grundlage'},
 es:{a:q=>`Crea una imagen muy realista, como una foto de verdad, de ${q}.`,c:l=>`Debe mostrar exactamente estos elementos: ${l}.`,f:'No añadas nada más ni escribas texto en la imagen. Si adjunto una imagen, mantén la misma disposición.',v:'Luz natural, buenos detalles, alta calidad.',t:(n,q)=>`Crea una sola imagen muy realista, como una foto de verdad, con ${n} creaciones una al lado de la otra. Cada creación muestra ${q}.`,n:i=>`Creación ${i}`,s:'solo la base'},
 lb:{a:q=>`Maach e ganz realistescht Bild, wéi eng richteg Foto, vun ${q}.`,c:l=>`Et muss genee dës Saache weisen: ${l}.`,f:'Setz näischt anescht derbäi a schreif keen Text op d’Bild. Wann ech e Bild uhänken, behal déi selwecht Uerdnung.',v:'Natierlecht Liicht, schéin Detailer, héich Qualitéit.',t:(n,q)=>`Maach een eenzegt ganz realistescht Bild, wéi eng richteg Foto, mat ${n} Kreatioune niefteneen, all Kéier vun ${q}.`,n:i=>`Kreatioun ${i}`,s:'nëmmen d’Basis'}};
const phrase=(k,l)=>{const x=TXT[langue()]||TXT.fr,q=(QUOI[langue()]||QUOI.fr)[k]||'',el=p=>p.names.length?p.names.map(dire).join(', '):x.s;return l.length===1?[x.a(q),x.c(el(l[0])),x.f,x.v].join(' '):[x.t(l.length,q),...l.map((p,i)=>`${x.n(i+1)} : ${el(p)}.`),x.f,x.v].join('\n')};
const image=(k,p)=>{const m=/src="([^"]+)"/.exec(dlBuild.svg(k,dlBuild.mis(k,p),720)||'');return m&&m[1]};
async function copierTexte(t,zone){try{await navigator.clipboard.writeText(t);return true}catch(e){try{zone.focus();zone.select();return document.execCommand('copy')}catch(_){return false}}}
const enPng=u=>new Promise((ok,non)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);c.toBlob(b=>b?ok(b):non(),'image/png')};i.onerror=non;i.src=u});
function ouvrir(k,joueurs,quel=0){
 document.getElementById('dlIA')?.remove();const d=document.createElement('div');d.id='dlIA';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');let n=quel;
 d.innerHTML=`<div><button type="button" class="x" data-x aria-label="Fermer">✕</button><h3>Ta création en vraie photo</h3><p>Copie ce texte, puis colle-le dans une IA comme ChatGPT ou Gemini.</p>${joueurs.length>1?`<div class="qui">${joueurs.map((p,i)=>`<button type="button" data-n="${i}"><b translate="no"></b></button>`).join('')}<button type="button" data-n="-1">Tous ensemble</button></div>`:''}<img alt=""><textarea readonly translate="no" rows="6"></textarea><button type="button" class="gros" data-c>📋 <span>Copier le texte</span></button><button type="button" data-i>🖼️ <span>Copier aussi l’image</span></button><div class="liens"><a href="https://chatgpt.com/" target="_blank" rel="noopener">Ouvrir ChatGPT</a><a href="https://gemini.google.com/" target="_blank" rel="noopener">Ouvrir Gemini</a></div><p class="etat" role="status"></p></div>`;
 d.querySelectorAll('.qui b').forEach((b,i)=>b.textContent=joueurs[i].name);
 const z=d.querySelector('textarea'),im=d.querySelector('img'),et=t=>{d.querySelector('.etat').textContent=t},voir=()=>{const l=n<0?joueurs:[joueurs[n]];z.value=phrase(k,l);const u=n<0?null:image(k,l[0]);im.hidden=!u;if(u)im.src=u;d.querySelector('[data-i]').hidden=!u;d.querySelectorAll('.qui button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));et('')};
 d.addEventListener('click',async e=>{if(e.target===d)return d.remove();const b=e.target.closest('button');if(!b)return;
  if('x' in b.dataset)return d.remove();if(b.dataset.n!==undefined){n=+b.dataset.n;return voir()}
  if('c' in b.dataset){const ok=await copierTexte(z.value,z);et(ok?'✓ Texte copié ! Colle-le dans ton IA.':'Garde le doigt sur le texte pour le copier.');return}
  if('i' in b.dataset){try{const p=enPng(im.src);await navigator.clipboard.write([new ClipboardItem({'image/png':p})]);et('✓ Image copiée ! Colle-la avec le texte.')}catch(x){const a=document.createElement('a');a.href=im.src;a.download='duelit.jpg';document.body.append(a);a.click();a.remove();et('L’image a été enregistrée. Ajoute-la avec le texte.')}}});
 document.body.append(d);voir();
}
const bout=(k,l,q)=>{const b=document.createElement('button');b.type='button';b.className='dl-phrase';b.innerHTML='📋 <span>Copier pour une IA</span>';b.addEventListener('click',e=>{e.stopPropagation();ouvrir(k,l,q)});return b};
window.dlPhrase={button:(k,p)=>bout(k,[p]),bloc:(k,l)=>bout(k,l.filter(p=>p.names.length).length?l:l,Math.max(0,l.findIndex(p=>p.moi&&p.names.length))),ouvrir,phrase};
})();
