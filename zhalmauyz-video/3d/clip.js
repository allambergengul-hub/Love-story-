const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {spawn}=require('child_process');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.route('http://local.test/**',r=>{const f=path.join(__dirname,new URL(r.request().url()).pathname);
 r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.js')?'text/javascript':'text/html'})});
await p.goto('http://local.test/bg3d.html');await p.waitForSelector('body[data-ready]',{timeout:60000});
const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','20','-pix_fmt','yuv420p',process.argv[2]]);
for(let f=0;f<180;f++){await p.evaluate(t=>window.render(t),f/30);ff.stdin.write(await p.screenshot({type:'jpeg',quality:90}));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()})();
