// Valori corupte sau ostile în localStorage: aplicația trebuie să pornească și să nu execute nimic injectat.
import {JSDOM} from 'jsdom';import {readFileSync} from 'node:fs';
const html=readFileSync('app/index.html','utf8');
const X='<img src=x onerror="window.__pwn=1">';
const JUNK=['null','[]','{}','"'+X.replace(/"/g,'\\"')+'"','{"a":"'+X.replace(/"/g,'\\"')+'"}','[["'+X.replace(/"/g,'\\"')+'"]]','{"__proto__":{"polluted":1}}','12345','not json at all','[null,null]','{"v":1e999}','[[1,2],[3]]','true'];
const keys=['lauri.bmc','lauri.fs','lauri.th','lauri.atelier','lauri.capsule','lauri.editie','lauri.fire','lauri.jurnal','lauri.lang','lauri.mis','lauri.orb','lauri.raft','lauri.univers','lauri.sensor','lauri.seal'];
let bad=0;
for(const j of JUNK){const errors=[];
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://lauri.test/#lab-'+'x',beforeParse(w){
    const ctx=new Proxy({}, {get:(t,k)=>k==='canvas'?{}:(k in t?t[k]:(()=>({addColorStop(){}}))),set:(t,k,v)=>(t[k]=v,true)});
    w.HTMLCanvasElement.prototype.getContext=()=>ctx;w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};
    w.addEventListener('error',e=>errors.push(e.message));
    for(const k of keys)w.localStorage.setItem(k,j);
    // chei dinamice ale uneltelor
    for(const id of ['banda','culoare','filotaxie','tesatura','elastografie','chirilice','braille'])w.localStorage.setItem('lauri.v-'+id+'-f0',j);}});
  const {window:w}=dom,d=w.document;
  try{for(const b of [...d.querySelectorAll('#grid button')]){b.click()}}catch(e){errors.push('click: '+e.message)}
  const pwn=w.__pwn,polluted=({}).polluted,inj=d.querySelectorAll('img[onerror],[onload]').length;
  if(errors.length||pwn||polluted||inj){bad++;console.log('JUNK',j.slice(0,40),'| err:',[...new Set(errors)].slice(0,3),'pwn',pwn,'poll',polluted,'inj',inj)}
}
console.log('hostil-ls: variante cu probleme:',bad,'/',JUNK.length);process.exit(bad?1:0);
