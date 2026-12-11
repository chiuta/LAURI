// Coduri de partajare ostile (L1.): stări cu HTML, __proto__, valori uriașe sau de tip greșit în fiecare unealtă.
import {JSDOM} from 'jsdom';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../app/index.html',import.meta.url),'utf8');
const X='<img src=x onerror="window.__pwn=1">';
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://lauri.test/',beforeParse(w){
  const ctx=new Proxy({}, {get:(t,k)=>k==='canvas'?{}:(k in t?t[k]:(()=>({addColorStop(){}}))),set:(t,k,v)=>(t[k]=v,true)});
  w.HTMLCanvasElement.prototype.getContext=()=>ctx;w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.print=()=>{};w.Element.prototype.scrollIntoView=()=>{};}});
const w=dom.window,d=w.document;const errors=[];w.addEventListener('error',e=>errors.push(e.message));
const ids=[...d.querySelectorAll('#grid button')].map(b=>b.dataset.id);const enc=o=>Buffer.from(JSON.stringify(o),'utf8').toString('base64');
const gridBtn=id=>[...d.querySelectorAll('#grid button')].find(b=>b.dataset.id===id);
const restore=code=>{const fc=[...d.querySelectorAll('#lab button')].find(x=>x.textContent==='Foaia de calcul');if(fc)fc.click();const b=[...d.querySelectorAll('#lab button')].find(x=>x.textContent==='Reface calculul din cod');if(!b)throw Error('0');d.querySelector('#cod-in').value=code;b.click()};
const states=[{__proto__:null},JSON.parse('{"__proto__":{"polluted":1},"x":"'+X.replace(/"/g,'\\"')+'"}'),[X,X],X,1e308,null,{a:{b:{c:[X]}}},JSON.parse('{"a":1e999,"b":-1e999}')];
let n=0;const t0=Date.now();
for(const id of ids){if(id==='galois')continue;
  for(const st of states){
    const code=enc({i:id,f:[st,st],t:[X,st,null,5]});gridBtn(id).click();
    try{restore('L1.'+code)}catch(e){errors.push(id+': '+String(e.message||e).slice(0,60))}
    try{for(const b of [...d.querySelectorAll('#lab button')].slice(0,6))b.click()}catch(e){errors.push('btn '+id+': '+e.message)}
    n++}}
// coduri rupte
for(const c of ['L1.','L1.!!!','L1.'+Buffer.from('{').toString('base64'),'x'.repeat(100000),'L1.'+enc({i:'__proto__'}),'L1.'+enc({i:'constructor'})]){gridBtn(ids[0]).click();try{restore(c)}catch(e){}}
const aplicate=ids.filter(i=>w.localStorage.getItem('lauri.v-'+i+'-f0')!==null).length;
const inj=d.querySelectorAll('img[onerror],[onload]').length,poll=({}).polluted,ms=Date.now()-t0;
const real=errors.filter(e=>!/^(\w+): (0|undefined)$/.test(e));
console.log('hostil-cod:',n,'stări',ms+' ms','unelte cu stare aplicată:',aplicate+'/'+ids.length,'pwn',w.__pwn,'inj',inj,'poluare',poll,'erori script',[...new Set(errors.filter(e=>!e.includes(': ')||/Cannot|not a function|is not|Maximum/.test(e)))].slice(0,5));
process.exit(w.__pwn||inj||poll||ms>90000?1:0);
