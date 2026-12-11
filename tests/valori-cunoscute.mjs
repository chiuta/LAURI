// Verificare independentă: rezultatele implicite ale unor unelte, recalculate aici din formula din manual, nu din codul aplicației.
import {openPage} from './dom.mjs';
const {w,q,qa}=openPage('app/index.html');w.print=()=>{};
const big=id=>{qa('#grid button').find(b=>b.dataset.id===id).click();return (q('#lab .big')||{}).textContent||''};
const num=t=>parseFloat(t.replace(/\./g,'').replace(',','.').replace(/[^\d.\-]/g,''));
const hav=(a,b,c,d)=>{const r=Math.PI/180,R=6371,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const pmt=(P,r,n)=>P*r/(1-(1+r)**-n);
const T=[
 ['drum',hav(44.43,26.1,48.86,2.35),8,'km'],
 ['credit',pmt(350000,.065/12,300),2,'rată'],
 ['turbina',1000*9.81*6*45*.9/1e6,.02,'MW'],
 ['val',.49*1*1*4.5,.02,'kW/m'],
 ['paritate',66/330*100,.01,'%'],
 ['ceramica',2*(81/6.4+.8/2),.1,'cm'],
 ['bayes',(.3/.7*(.9/.2))/(1+.3/.7*(.9/.2))*100,.1,'%'],
 ['perovskit',(1.61+1.4)/(Math.SQRT2*(.605+1.4)),.002,'t'],
 ['vreme',13.12+.6215*-3-11.37*25**.16+.3965*-3*25**.16,.1,'°C'],
 ['chiral',6.2/(1*.1),.5,'°'],
 ['nano',1.380649e-23*310.15/(6*Math.PI*.69e-3*60e-9)*1e12,.02,'µm²/s'],
 ['aerofoto',600*36/50,.5,'m'],
 ['carbonat',600/12,.01,'m/My'],
 ['doza',45*1.5,.05,'mg'],
 ['proportii',12*8/1.5,.01,'persoane']];
let bad=0;
for(const [id,exp,tol,u] of T){const got=num(big(id));if(!(Math.abs(got-exp)<=tol)){bad++;console.log('DIFERĂ',id,'aplicația',got,'formula',exp,u)}}
console.log('valori-cunoscute:',T.length,'unelte comparate, diferite:',bad);process.exit(bad?1:0);
