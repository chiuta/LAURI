// Încearcă valori extreme în fiecare unealtă: nicio unealtă nu trebuie să arate NaN, undefined, Infinity sau [object …].
import {openPage} from './dom.mjs';
const {w,d,q,qa,errors}=openPage('app/index.html');
const BAD=/NaN|undefined|Infinity|\[object|null\b/;
const fire=(e,t)=>e.dispatchEvent(new w.Event(t,{bubbles:true}));
const tb=t=>qa('#lab button').find(b=>b.textContent.trim()===t);
const report=[];let nTools=0;const ONLY=process.argv[2]?+process.argv[2]:-1;let idx=-1;
for(const b of qa('#grid button')){idx++;if(ONLY>=0&&idx!==ONLY)continue;if(b.dataset.id==='galois')continue;b.click();const init=tb('Valori inițiale');if(init)init.click();nTools++;
  const name=q('#lab h3').textContent.split(' · ')[0];
  const ins=qa('#lab input:not([type=checkbox]):not([type=radio]):not([type=file]),#lab textarea,#lab select');
  const modes=[['0',e=>'0'],['negativ',e=>'-5'],['uriaș',e=>'1e12'],['gol',e=>''],['minus',e=>e.min||'0'],['plus',e=>e.max||'999999']];
  for(const [mn,f] of modes){
    for(const e of ins){if(e.tagName==='SELECT'){continue}e.value=f(e);fire(e,'input');fire(e,'change')}
    const t=q('#lab').textContent,m=t.match(BAD);
    if(m){const i=t.indexOf(m[0]);report.push(name+' · '+mn+' · '+m[0]+' · …'+t.slice(Math.max(0,i-50),i+30).replace(/\s+/g,' ')+'…')}
  }
  for(const e of qa('#lab select'))for(const o of [...e.options]){e.value=o.value;fire(e,'change');const t=q('#lab').textContent,m=t.match(BAD);if(m){const i=t.indexOf(m[0]);report.push(name+' · select='+o.value+' · '+m[0]+' · …'+t.slice(Math.max(0,i-50),i+30).replace(/\s+/g,' '))}}
}
console.log(nTools+' unelte; probleme: '+report.length+'; erori script: '+errors.length);
for(const r of [...new Set(report)].slice(0,80))console.log(r);
for(const e of [...new Set(errors)].slice(0,10))console.log('ERR',e);
process.exit(report.length||errors.length?1:0);
