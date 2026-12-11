// Unelte ostile din atelier (nume/unitate cu HTML, câmpuri __proto__/constructor, formule patologice): nimic nu se execută, nimic nu blochează.
import {JSDOM} from 'jsdom';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../app/index.html',import.meta.url),'utf8');
const X='<img src=x onerror="window.__pwn=1">';
const specs=[
 `nume: ${X}\nunitate: ${X}\nx = 2\nrezultat = x*3`,
 `nume: "><svg onload=window.__pwn=2>\nunitate: </span><img src=x onerror=window.__pwn=3>\nx = 1\nrezultat = x+1`,
 `nume: proto\n__proto__ = 4\nconstructor = 5\ntoString = 6\nrezultat = __proto__+constructor+toString`,
 `nume: adânc\nx = 1\nrezultat = ${'('.repeat(20000)}x${')'.repeat(20000)}`,
 `nume: putere\nx = 9\nrezultat = x^x^x^x`,
 `nume: lung\nx = 1\nrezultat = ${Array.from({length:50000},()=>'x').join('+')}`,
 `nume: minmax\nx = 1\nrezultat = min(${Array.from({length:100000},()=>'x').join(',')})`,
 `nume: ${'A'.repeat(100000)}\nx = 1\nrezultat = x`,
 `nume: a\nx = 1\nrezultat = x/0`,
 `nume: b\nx = 1\nrezultat = sqrt(-x)`];
let bad=0;const t0=Date.now();
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://lauri.test/',beforeParse(w){
  const ctx=new Proxy({}, {get:(t,k)=>k==='canvas'?{}:(k in t?t[k]:(()=>({addColorStop(){}}))),set:(t,k,v)=>(t[k]=v,true)});
  w.HTMLCanvasElement.prototype.getContext=()=>ctx;w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.print=()=>{};w.Element.prototype.scrollIntoView=()=>{};
  w.addEventListener('error',e=>errors.push(e.message));
  w.localStorage.setItem('lauri.atelier',JSON.stringify(specs.map((text,i)=>({id:'at'+'abcdefghij'[i],text}))))}});
const w=dom.window,d=w.document;
for(const b of [...d.querySelectorAll('#grid button')]){try{b.click();for(const x of [...d.querySelectorAll('#lab button')].slice(0,8))x.click()}catch(e){errors.push('click: '+e.message)}}
const inj=d.querySelectorAll('img[onerror],[onload]').length;
const shown=[...d.querySelectorAll('#grid button')].filter(b=>b.textContent.includes('<img')).length;const ms=Date.now()-t0;
console.log('hostil-atelier:',ms+' ms','pwn',w.__pwn,'inj',inj,'nume ostile afișate ca text:',shown,'erori',[...new Set(errors)].slice(0,3));
process.exit(w.__pwn||inj||ms>20000?1:0);
