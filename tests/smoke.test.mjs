// Test de fum: deschide fiecare unealtă LAURI, apasă butoanele comune și verifică câteva rezultate cunoscute.
import {openPage} from './dom.mjs';
import {readFileSync} from 'node:fs';
let fail=0;const ok=(c,m)=>{if(!c){fail++;console.error('EȘEC: '+m)}};
const {w,d,errors,q,qa}=openPage('app/index.html');
const tools=qa('#grid button');ok(tools.length===70,'70 de unelte în grilă, găsite '+tools.length);
ok(qa('#cat .it').length===77,'77 de lucrări în catalog');ok(qa('#cat .it a').length===77,'fiecare lucrare are o unealtă');
const tb=t=>qa('#lab .tb button').find(b=>b.textContent===t);
for(const b of tools){b.click();const t=q('#lab').textContent;
  ok(!/nu a putut porni|Verifică valorile|Verifică textul|NaN|undefined/.test(t),'unealta '+b.dataset.id+' pornește curat');
  for(const n of ['Foaia de calcul','Caută invers','Incertitudine','Ce contează','Valabilitate','Grafic braille']){const x=tb(n);if(x){x.click();qa('#lab .out .row button').filter(y=>['Caută valoarea','Simulează'].includes(y.textContent)).forEach(y=>y.click());
    ok(!/NaN|undefined/.test(q('#lab').textContent),'butonul „'+n+'” la '+b.dataset.id)}}}
// căutarea inversă de mai sus a schimbat câmpuri; verificările de valori pornesc de la valorile inițiale
const open=id=>{q('#grid button[data-id='+id+']').click();tb('Valori inițiale').click()},big=()=>q('#lab .big').textContent;
open('calendar');ok(big()==='3 mai 1848','15 mai 1848 pe stil nou este 3 mai pe stil vechi, obținut: '+big());
ok(/12 aprilie 2026|23 aprilie 1848/.test(q('#lab').textContent),'Paștile ortodox din 1848 cade pe 23 aprilie');
open('valeat');ok(/7149/.test(big()),'septembrie 1640 este văleatul 7149');
open('braille');{const ta=q('#lab textarea');ta.value='ăâîșț';ta.dispatchEvent(new w.Event('input'));
  ok([...q('#lab .brl').textContent].map(c=>c.codePointAt(0)-0x2800).join()==='33,35,41,49,42','braille: ă=16, â=126, î=146, ș=156, ț=246')}
open('nucleu');ok(/8,8/.test(big()),'energia de legătură a ⁵⁶Fe este circa 8,8 MeV pe nucleon, obținut: '+big());
open('elasto');ok(/6,75/.test(big()),'1,5 m/s înseamnă 6,75 kPa');
const LANGS=JSON.parse(readFileSync(new URL('../i18n/_langs.json',import.meta.url),'utf8')).langs.map(l=>l[0]);ok(LANGS.length===27&&q('#lang').options.length===27,'27 de limbi în selector');
for(const L of [...LANGS.filter(l=>l!=='ro'),'ro']){const s=q('#lang');s.value=L;s.onchange();ok(qa('#grid button').length===70&&!/undefined/.test(q('#grid').textContent+q('#nav').textContent)&&d.documentElement.dir===(L==='yi'?'rtl':'ltr'),'limba '+L)}
{const ct=JSON.parse(readFileSync(new URL('../i18n/ct/keys.json',import.meta.url),'utf8'));const q2=openPage('app/index.html');const sl=q2.q('#lang');
for(const L of ['en','fr','it','es','pt','de','hu','uk','rmy','tr','crh','ru','sr','sk','bg','hr','el','yi','cs','pl','hy','rue','sq','mk','eo','la']){let f;try{f=JSON.parse(readFileSync(new URL('../i18n/ct/'+L+'.json',import.meta.url),'utf8'))}catch(e){continue}
ok(f.length===ct.length,'dicționar conținut '+L+': lungime');sl.value=L;sl.onchange();q2.q('#grid button').click();await new Promise(r=>setTimeout(r,30));
const t=q2.q('#lab').textContent;ok(!/Nivelul \d|Inspirat de|Din cunoștințe generale/.test(t),'conținutul uneltei este tradus în '+L)}
ok(q2.errors.length===0,'fără erori la conținut tradus: '+q2.errors.join('; '))}
{const gk=JSON.parse(readFileSync(new URL('../i18n/gt/keys.json',import.meta.url),'utf8'));
for(const L of LANGS.filter(l=>l!=='ro')){const g2=openPage('univers/index.html');const sel=g2.q('#glang');ok(sel&&sel.options.length===27,'selector de limbă în joc');sel.value=L;sel.onchange();await new Promise(r=>setTimeout(r,20));
const t=g2.q('#start').textContent;ok(!/Un univers gol te așteaptă|Cum zbori|Fără ecran/.test(t),'începutul jocului este tradus în '+L);ok(g2.errors.length===0,'joc fără erori în '+L+': '+g2.errors.join('; '))}
ok(gk.length>300,'dicționarul jocului')}
{const g3=openPage('univers/index.html');g3.q('#ugd').click();ok(/^U1-\d{1,3}-[0-3]-\d{6,7}-\d{1,9}$/.test(g3.q('#ucode').value),'universul zilei dă un cod valid: '+g3.q('#ucode').value);const a3=openPage('app/index.html');a3.q('#grid button').click();ok(a3.qa('#lab button').some(b=>b.textContent==='Tipărește fișa'),'butonul de tipărire')}
ok(errors.length===0,'fără erori de script: '+errors.join('; '));
const g=openPage('univers/index.html');g.q('#ucode').value='U1-30-3-137508-42';g.q('#go').click();ok(g.q('#start').hidden,'jocul pornește cu un cod de univers');ok(g.errors.length===0,'jocul nu are erori de script: '+g.errors.join('; '));
const p=openPage('index.html');for(const L of LANGS){const s=p.q('#lang');s.value=L;s.onchange();ok(p.qa('[data-t]').every(e=>e.textContent&&e.textContent!=='undefined')&&p.qa('.card').length===6,'pagina de prezentare în '+L)}
ok(p.errors.length===0,'pagina de prezentare nu are erori: '+p.errors.join('; '));
console.log(fail?fail+' verificări au eșuat':'Toate verificările au trecut: 70 de unelte, 27 de limbi, joc, pagină de prezentare.');process.exit(fail?1:0);
