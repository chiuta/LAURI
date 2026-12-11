// Verifică traducerile din i18n/: node tools/check-i18n.mjs [cod ...]
import {readFileSync,readdirSync} from 'node:fs';
const dir=new URL('../i18n/',import.meta.url),src=JSON.parse(readFileSync(new URL('_source.json',dir),'utf8')).en;
const want=process.argv.slice(2),files=readdirSync(dir).filter(f=>f.endsWith('.json')&&f[0]!=='_'&&(!want.length||want.includes(f.replace('.json',''))));let bad=0;
const err=(l,m)=>{bad++;console.error(l+': '+m)};
for(const f of files){const l=f.replace('.json','');let j;try{j=JSON.parse(readFileSync(new URL(f,dir),'utf8'))}catch(e){err(l,'JSON invalid: '+e.message);continue}
  if(!Array.isArray(j.ui)||j.ui.length!==src.ui.length)err(l,'ui trebuie să aibă '+src.ui.length+' șiruri');else j.ui.forEach((s,i)=>{if(typeof s!=='string'||!s.trim())err(l,'ui['+i+'] gol')});
  for(const id of Object.keys(src.tools)){const v=j.tools&&j.tools[id];if(typeof v!=='string'||v.split('|').length!==2||v.split('|').some(x=>!x.trim()))err(l,'tools.'+id+' trebuie să fie „Nume|Descriere”')}
  for(const k of Object.keys(src.site)){const v=j.site&&j.site[k];if(k==='lv'){if(!Array.isArray(v)||v.length!==5)err(l,'site.lv: 5 elemente')}else if(k==='f'){if(!Array.isArray(v)||v.length!==6||v.some(p=>!Array.isArray(p)||p.length!==2))err(l,'site.f: 6 perechi')}else if(typeof v!=='string'||!v.trim())err(l,'site.'+k+' lipsește')}
  for(const k of Object.keys(j.tools||{}))if(!(k in src.tools))err(l,'unealtă necunoscută: '+k)}
console.log(bad?bad+' probleme':files.length+' limbi verificate, fără probleme');process.exit(bad?1:0);
