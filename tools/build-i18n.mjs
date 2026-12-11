// Pune traducerile din i18n/*.json în app/index.html și index.html: node tools/build-i18n.mjs
// Cele 8 limbi de bază sunt scrise direct în pagini; restul se injectează între marcajele /*I18N-EXTRA*/ și /*LANGS*/.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
const R=p=>new URL('../'+p,import.meta.url),core=['ro','en','fr','it','es','pt','de','hu'];
const all=JSON.parse(readFileSync(R('i18n/_langs.json'),'utf8')).langs,have=all.filter(l=>existsSync(R('i18n/'+l[0]+'.json')));
const data=Object.fromEntries(have.filter(l=>!core.includes(l[0])).map(l=>[l[0],JSON.parse(readFileSync(R('i18n/'+l[0]+'.json'),'utf8'))]));
const put=(file,name,pick)=>{let s=readFileSync(R(file),'utf8');const swap=(tag,body)=>{const a='/*'+tag+'*/',b='/*END-'+tag+'*/',i=s.indexOf(a),j=s.indexOf(b);if(i<0||j<0)throw Error(file+': lipsește marcajul '+tag);s=s.slice(0,i+a.length)+body+s.slice(j)};
  const safe=o=>JSON.stringify(o).replace(/</g,'\\u003c');
  swap('I18N-EXTRA','Object.assign('+name+','+safe(Object.fromEntries(Object.entries(data).map(([k,v])=>[k,pick(v)])))+');');
  swap('LANGS','const LANGS='+safe(have.map(l=>l.slice(0,4)))+';');writeFileSync(R(file),s)};
put('app/index.html','I18N',v=>({ui:v.ui,t:v.tools}));put('index.html','T',v=>v.site);
console.log(have.length+' limbi în pagini: '+have.map(l=>l[0]).join(' '));
