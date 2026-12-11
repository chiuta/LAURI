// Deschide o pagină a proiectului în jsdom, cu un canvas fals (jsdom nu desenează).
import {JSDOM} from 'jsdom';
import {readFileSync} from 'node:fs';
export function openPage(file){const errors=[];
  const dom=new JSDOM(readFileSync(new URL('../'+file,import.meta.url),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://lauri.test/',beforeParse(w){
    const ctx=new Proxy({}, {get:(t,k)=>k==='canvas'?{}:(k in t?t[k]:(()=>({addColorStop(){}}))),set:(t,k,v)=>(t[k]=v,true)});
    w.HTMLCanvasElement.prototype.getContext=()=>ctx;w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};
    w.addEventListener('error',e=>errors.push(e.message))}});
  const d=dom.window.document;return{w:dom.window,d,errors,q:s=>d.querySelector(s),qa:s=>[...d.querySelectorAll(s)]}}
