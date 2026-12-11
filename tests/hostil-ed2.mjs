// Ediții cu secțiuni/legături din prototip (constructor, __proto__, toString) în aplicație și în joc.
import {openPage} from './dom.mjs';
let bad=0;
{const {w,d,q,qa,errors}=openPage('app/index.html');w.print=()=>{};
 const rows=[['constructor','P','T','A'],['toString','P','T','A','constructor'],['MAT','P','T','A','__proto__'],['__proto__','P','T','A']];
 const et=qa('textarea').find(t=>/MAT/.test(t.placeholder||''));const bt=qa('button').find(b=>b.textContent==='Încarcă ediția din casetă');
 et.value=JSON.stringify(rows);bt.click();
 const stored=w.localStorage.getItem('lauri.editie');
 if(stored){bad++;console.log('app: ediție cu secțiune/legătură din prototip ACCEPTATĂ:',stored.slice(0,80))}
 try{qa('#grid button').slice(0,3).forEach(b=>b.click())}catch(e){errors.push(e.message)}
 if(errors.length){bad++;console.log('app erori',errors.slice(0,2))}}
{const {w,q,errors}=openPage('univers/index.html');
 const rows=[['constructor','P','T','A'],['__proto__','P','T','A'],['toString','P','T','A']];
 q('#ued').value=JSON.stringify(rows);q('#ueb').click();
 const stored=w.localStorage.getItem('lauri.univers-v1-ed');
 if(stored){bad++;console.log('joc: ediție cu secțiune din prototip ACCEPTATĂ:',stored.slice(0,80))}
 try{q('#go').click()}catch(e){errors.push(e.message)}
 if(errors.length){bad++;console.log('joc erori',errors.slice(0,2))}}
{const {w,errors,q}=openPage('app/index.html');w.print=()=>{};
 for(const h of ['#lab-constructor','#lab-__proto__','#lab-toString','#lab-hasOwnProperty','#lab-valueOf']){w.location.hash=h;await new Promise(r=>setTimeout(r,30))}
 if(errors.length||!q('#lab h3')){bad++;console.log('app: hash ostil',errors.slice(0,2))}}
console.log('hostil-ed2: probleme',bad);process.exit(bad?1:0);
