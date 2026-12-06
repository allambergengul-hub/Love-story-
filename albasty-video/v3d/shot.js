// usage: node shot.js out_prefix 'json-spec' ['json-spec'...]  (spec may include T,lt,pr)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.join(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error'||m.type()=='warning')console.log('C',m.text().slice(0,300))});
await p.route('http://local.test/**',r=>{const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname));
 if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
 const ct=f.endsWith('.js')?'text/javascript':f.endsWith('.png')?'image/png':f.endsWith('.jpg')?'image/jpeg':f.endsWith('.ttf')?'font/ttf':'text/html';r.fulfill({body:fs.readFileSync(f),contentType:ct})});
await p.goto('http://local.test/v3d/test.html');await p.waitForSelector('body[data-ready]',{state:'attached',timeout:120000});
const out=process.argv[2];const specs=process.argv.slice(3);
for(let i=0;i<specs.length;i++){const s=JSON.parse(specs[i]);const t0=Date.now();
 await p.evaluate(s=>W.render(s,s.T||3,s.lt||1,s.pr??.5),s);await p.screenshot({path:`${out}${i}.jpg`,type:'jpeg',quality:85});console.log(i,Date.now()-t0,'ms');}
await b.close()})();
