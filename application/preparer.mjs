/* Copie le site DUELIT dans l'application et y ajoute la partie propre au téléphone.
   Le site reste la seule version du jeu : rien n'est à modifier deux fois. */
import {cpSync,rmSync,mkdirSync,readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
const ici=dirname(fileURLToPath(import.meta.url)),site=join(ici,'..'),www=join(ici,'www');
rmSync(www,{recursive:true,force:true});mkdirSync(www);
for(const x of ['images','jeux','modeles-3d','styles','scripts','bibliotheques']){
 if(!existsSync(join(site,x)))throw new Error('Dossier manquant à la racine du projet : '+x);
 cpSync(join(site,x),join(www,x),{recursive:true});
}
await build({entryPoints:[join(ici,'natif','natif.js')],outfile:join(www,'natif.js'),bundle:true,minify:true,format:'iife',target:['es2020']});
/* polices incluses dans l'application : rien à télécharger */
let css='';
for(const [famille,poids,nom,axe] of [['Bricolage Grotesque','200 800','bricolage-grotesque','opsz'],['Figtree','300 900','figtree','wght']])
 for(const [jeu,plage] of [['latin-ext','U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20C0'],['latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+FFFD']]){
  const f=`${nom}-${jeu}-${axe}-normal.woff2`;
  mkdirSync(join(www,'polices'),{recursive:true});
  cpSync(join(ici,'node_modules/@fontsource-variable',nom,'files',f),join(www,'polices',f));
  css+=`@font-face{font-family:"${famille}";font-style:normal;font-weight:${poids};font-display:swap;src:url(${f}) format("woff2");unicode-range:${plage}}\n`;
 }
writeFileSync(join(www,'polices','polices.css'),css);
for(const f of readdirSync(join(www,'jeux'))){
 const p=join(www,'jeux',f),t=readFileSync(p,'utf8'),n=t.replace(/https:\/\/fonts\.googleapis\.com\/css2\?[^"'\\]+/g,'polices/polices.css');
 if(n!==t)writeFileSync(p,n);
}
const repere='<script src="scripts/chargeur.js"></script>',html=readFileSync(join(site,'index.html'),'utf8');
if(!html.includes(repere))throw new Error('index.html : la ligne « '+repere+' » est introuvable');
writeFileSync(join(www,'index.html'),html.replace(repere,'<script src="natif.js"></script>\n'+repere));
console.log('DUELIT est prêt pour l’application.');
