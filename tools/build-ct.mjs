// Pune în app/index.html dicționarele de traducere a conținutului uneltelor (i18n/ct/<cod>.json, tablouri aliniate cu i18n/ct/keys.json).
// Intrările identice cu originalul se salvează goale. Rulează: node tools/build-ct.mjs ; apoi fixcsp din kitul fff.
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const dir=path.join(root,'i18n','ct');
const keys=JSON.parse(fs.readFileSync(path.join(dir,'keys.json'),'utf8'));
const data={};
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.json')&&x!=='keys.json').sort()){
  const code=f.slice(0,-5),a=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));
  if(!Array.isArray(a)||a.length!==keys.length)throw new Error(code+': lungime '+(a&&a.length)+' ≠ '+keys.length);
  data[code]=a.map((v,i)=>typeof v!=='string'||v===keys[i]?'':v);
}
const esc=s=>s.replace(/</g,'\\u003c').split(String.fromCharCode(8232)).join('\\u2028').split(String.fromCharCode(8233)).join('\\u2029');
const file=path.join(root,'app','index.html');let h=fs.readFileSync(file,'utf8');
const rep=(a,b,body)=>{const i=h.indexOf(a),j=h.indexOf(b);if(i<0||j<i)throw new Error('lipsesc marcajele '+a);h=h.slice(0,i+a.length)+body+h.slice(j)};
rep('/*CT-KEYS*/','/*END-CT-KEYS*/',esc(JSON.stringify(keys)));
rep('/*CT-DATA*/','/*END-CT-DATA*/',esc(JSON.stringify(data)));
fs.writeFileSync(file,h);
console.log('conținut uneltelor tradus în',Object.keys(data).length,'limbi:',Object.keys(data).join(' '),'· chei',keys.length);
