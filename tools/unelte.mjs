// Regenerează docs/UNELTE.md din aplicație: node tools/unelte.mjs
import {openPage} from '../tests/dom.mjs';
import {writeFileSync} from 'node:fs';
const {q,qa}=openPage('app/index.html');let md='# Uneltele LAURI\n\nGenerat din `app/index.html` cu `node tools/unelte.mjs`. Treapta de încredere este cea afișată de aplicație sub numele fiecărei unelte.\n',lv='',n={ok:0,no:0};
for(const b of qa('#grid button')){b.click();const [name,...rest]=q('#lab h3').textContent.split(' · '),level=q('#lab h3+span').textContent,src=qa('#lab>.src'),trust=src[0].textContent.replace('●','').trim(),good=!!src[0].querySelector('.ok');n[good?'ok':'no']++;
  if(level!==lv){lv=level;md+='\n## '+level+'\n\n| Unealtă | Ce face | Lucrări premiate | Încredere |\n|---|---|---|---|\n'}
  const works=[...src[1].innerHTML.split('<br>')].filter(x=>x.startsWith('Inspirat de')).map(x=>x.replace(/<[^>]+>/g,'').replace('Inspirat de: ','').replace(/&amp;/g,'&')).join('<br>');
  md+='| **'+name+'** | '+rest.join(' · ')+' | '+works.replace(/\|/g,'/')+' | '+(good?'comparată cu sursa':'din cunoștințe generale')+' |\n'}
md+='\nTotal: '+(n.ok+n.no)+' unelte, dintre care '+n.ok+' comparate cu o sursă și '+n.no+' scrise din cunoștințe generale. Niciuna nu a fost verificată de autorul lucrării.\n';
writeFileSync(new URL('../docs/UNELTE.md',import.meta.url),md);console.log(md.split('\n').length+' rânduri, '+n.ok+' comparate, '+n.no+' necomparate');process.exit(0);
