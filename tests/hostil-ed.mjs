// Ediție ostilă importată în joc: nimic nu se execută.
import {openPage} from './dom.mjs';
const P='<img src=x onerror="window.__pwn=1">';const P2='"><svg onload="window.__pwn=2">';const P3="'+alert(3)+'";
const g=openPage('univers/index.html');const {w,q,qa,errors}=g;
const rows=[["MAT",P,P2,P3],["FIZ",P2,P,P3],["MAT","x"+P3,"y","z"+P]];
q('#ued').value=JSON.stringify(rows);q('#ueb').click();console.log('msg:',q('#uem')&&q('#uem').textContent.slice(0,100));
q('#go').click();
try{w.eval('W.forEach((_,i)=>got.add(i))');q('#bj').click();w.eval("skyMap()");}catch(e){console.log('ERR',e.message)}
console.log('pwn',w.__pwn,'img',qa('#jr img,#mapv img,#mapv svg[onload],#jr [onerror]').length,'bad attrs',qa('*').filter(e=>[...e.attributes].some(a=>/^on/i.test(a.name))).length);
console.log('errors',errors.slice(0,3));
// cod de univers cu junk
for(const c of ['U1-999-9-99999999-999999999999','U1-1-1-1-1<script>','__proto__','U1-210-0-137508-7\n<img>'])w.eval(`useCode(${JSON.stringify(c)})`);
// localStorage corupt
process.exit(w.__pwn||qa('#jr [onerror]').length?1:0);
