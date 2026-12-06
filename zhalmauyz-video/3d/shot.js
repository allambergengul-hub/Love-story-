// Serves the local page through Playwright request routing (no server), then screenshots frames.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error')console.log('C',m.text())});
await p.route('http://local.test/**',r=>{const f=path.join(__dirname,new URL(r.request().url()).pathname);
 r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.js')?'text/javascript':'text/html'})});
await p.goto('http://local.test/bg3d.html');await p.waitForSelector('body[data-ready]',{timeout:60000});
for(const t of (process.argv[2]||'0').split(',')){await p.evaluate(t=>window.render(+t),t);await p.screenshot({path:`/tmp/claude-0/s/572168442473/scratchpad/g${t}.jpg`,type:'jpeg',quality:88});}
await b.close()})();
