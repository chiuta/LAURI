// Chei de limbă ostile (__proto__, constructor, HTML) în localStorage și în ?lang=.
import {JSDOM} from 'jsdom';import {readFileSync} from 'node:fs';
const pages=['index.html','app/index.html','univers/index.html'];
const LANGS=['__proto__','constructor','toString','hasOwnProperty','<img src=x onerror=window.__pwn=1>','','ro ','EN','../x','null','{"a":1}','[]','0'];
const GKEYS=['lauri.univers-v1','lauri.univers-v1-u','lauri.univers-v1-ed','lauri.univers-v1-edp','lauri.univers-v1-p'];
let bad=0;
for(const f of pages){const html=readFileSync(f,'utf8');
 for(const L of LANGS){for(const mode of ['raw','json']){const errors=[];
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://lauri.test/'+(f==='index.html'?'?lang='+encodeURIComponent(L):''),beforeParse(w){
   const ctx=new Proxy({}, {get:(t,k)=>k==='canvas'?{}:(k in t?t[k]:(()=>({addColorStop(){}}))),set:(t,k,v)=>(t[k]=v,true)});
   w.HTMLCanvasElement.prototype.getContext=()=>ctx;w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};
   w.addEventListener('error',e=>errors.push(e.message));
   const v=mode==='raw'?L:JSON.stringify(L);w.localStorage.setItem('lauri.lang',v);w.localStorage.setItem('lauri.site-lang',v);
   for(const k of GKEYS)w.localStorage.setItem(k,v);}});
  await new Promise(r=>setTimeout(r,30));
  const w=dom.window,d=w.document;
  try{if(f==='app/index.html')[...d.querySelectorAll('#grid button')].slice(0,5).forEach(b=>b.click());if(f==='univers/index.html')d.querySelector('#go').click()}catch(e){errors.push('act: '+e.message)}
  await new Promise(r=>setTimeout(r,30));
  const inj=d.querySelectorAll('img[onerror],[onload]').length;
  if(errors.length||w.__pwn||inj){bad++;console.log(f,JSON.stringify(L),mode,[...new Set(errors)].slice(0,2),'pwn',w.__pwn,inj)}
  w.close()}}}
console.log('hostil-lang: probleme:',bad);process.exit(bad?1:0);
