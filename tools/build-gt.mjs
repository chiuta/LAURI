// Pune în univers/index.html dicționarele de traducere ale jocului (i18n/gt/<cod>.json, aliniate cu i18n/gt/keys.json).
import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const dir=path.join(root,'i18n','gt');
const keys=JSON.parse(fs.readFileSync(path.join(dir,'keys.json'),'utf8'));
const langs=JSON.parse(fs.readFileSync(path.join(root,'i18n','_langs.json'),'utf8')).langs;
const data={};
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.json')&&x!=='keys.json').sort()){
  const code=f.slice(0,-5),a=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));
  if(!Array.isArray(a)||a.length!==keys.length)throw new Error(code+': lungime '+(a&&a.length)+' ≠ '+keys.length);
  data[code]=a.map((v,i)=>typeof v!=='string'||v===keys[i]?'':v);
}
const L=langs.filter(l=>l[0]==='ro'||data[l[0]]).map(l=>[l[0],l[1],l[2]]);
const esc=s=>s.replace(/</g,'\\u003c').split(String.fromCharCode(8232)).join('\\u2028').split(String.fromCharCode(8233)).join('\\u2029');
const file=path.join(root,'univers','index.html');let h=fs.readFileSync(file,'utf8');
const rep=(a,b,body)=>{const i=h.indexOf(a),j=h.indexOf(b);if(i<0||j<i)throw new Error('lipsesc marcajele '+a);h=h.slice(0,i+a.length)+body+h.slice(j)};
rep('/*GT-KEYS*/','/*END-GT-KEYS*/',esc(JSON.stringify(keys)));
rep('/*GT-DATA*/','/*END-GT-DATA*/',esc(JSON.stringify(data)));
rep('/*GT-LANGS*/','/*END-GT-LANGS*/',esc(JSON.stringify(L)));
fs.writeFileSync(file,h);
console.log('joc tradus în',Object.keys(data).length,'limbi · chei',keys.length);
