// Test Playwright: navigare cu săgeți în grila de unelte, regiune etichetată pentru laborator, stil de focus.
// Rulare: PW_ROOT=/opt/npm-tools/package.json node tests/a11y.test.mjs
import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(process.env.PW_ROOT||import.meta.url)('playwright');
let fail=0;const ok=(c,m)=>{if(!c){fail++;console.error('EȘEC: '+m)}};
const br=await chromium.launch();const pg=await br.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+fileURLToPath(new URL('../app/index.html',import.meta.url)));
const foc=()=>pg.evaluate(()=>document.activeElement.dataset.id||'');
const ids=await pg.$$eval('#grid button',b=>b.map(x=>x.dataset.id));ok(ids.length===70,'70 de unelte');
await pg.focus('#grid button');
await pg.keyboard.press('ArrowRight');ok(await foc()===ids[1],'ArrowRight');
await pg.keyboard.press('ArrowLeft');ok(await foc()===ids[0],'ArrowLeft');
await pg.keyboard.press('End');ok(await foc()===ids[69],'End');
await pg.keyboard.press('Home');ok(await foc()===ids[0],'Home');
await pg.keyboard.press('ArrowDown');const d1=await foc();ok(d1!==ids[0]&&d1!=='','ArrowDown mută focusul');
await pg.keyboard.press('ArrowUp');ok(await foc()===ids[0],'ArrowUp revine');
await pg.click('#grid button >> nth=3');
ok(await pg.$eval('#lab',l=>l.getAttribute('role')==='region'&&document.getElementById(l.getAttribute('aria-labelledby'))?.tagName==='H3'),'laborator = regiune etichetată de titlu');
await pg.focus('#grid button');await pg.keyboard.press('ArrowRight');ok(await pg.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle!=='none'),'focus vizibil pe butonul din grilă');
ok(errs.length===0,'fără erori: '+errs.join('; '));
await br.close();console.log(fail?fail+' eșecuri':'a11y ok');process.exit(fail?1:0);
