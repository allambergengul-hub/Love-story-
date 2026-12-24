// node snap.js page.html out.jpg  (serves psych-video/ at http://local.test/)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.join(__dirname,'..');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error')console.log('C',m.text().slice(0,300))});
await p.route('http://local.test/**',r=>{const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname));
 if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
 const ct=f.endsWith('.js')?'text/javascript':f.endsWith('.png')?'image/png':f.endsWith('.ttf')?'font/ttf':'text/html';r.fulfill({body:fs.readFileSync(f),contentType:ct})});
await p.goto('http://local.test/proto/'+process.argv[2]);
await p.waitForTimeout(1500);try{await p.waitForSelector('body[data-ready]',{state:'attached',timeout:60000})}catch(e){}
await p.screenshot({path:process.argv[3],type:'jpeg',quality:88});await b.close()})();
