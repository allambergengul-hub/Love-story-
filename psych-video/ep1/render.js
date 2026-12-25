// node render3.js fromFrame toFrame out.mp4  | node render3.js shots t1,t2,... (stills to scratchpad)
const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');const path=require('path');
const ROOT=path.join(__dirname,'..'),FPS=30;
const CT={js:'text/javascript',png:'image/png',jpg:'image/jpeg',ttf:'font/ttf',woff2:'font/woff2',html:'text/html'};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('http://local.test/**',r=>{const f=path.join(ROOT,decodeURIComponent(new URL(r.request().url()).pathname));
 if(!fs.existsSync(f))return r.fulfill({status:404,body:''});r.fulfill({body:fs.readFileSync(f),contentType:CT[f.split('.').pop()]||'application/octet-stream'})});
await p.goto('http://local.test/ep1/'+(process.env.PAGE||'anim.html')+'');await p.waitForSelector('body[data-ready]',{state:'attached',timeout:120000});
if(process.argv[2]=='shots'){let i=0;for(const t of process.argv[3].split(',')){await p.evaluate(t=>window.frame(t),+t);
  await p.screenshot({path:`/tmp/claude-0/s/572168442473/scratchpad/ep${i++}.jpg`,type:'jpeg',quality:85})}await b.close();return}
const [from,to,out]=[+process.argv[2],+process.argv[3],process.argv[4]];
const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p',out]);
const t0=Date.now();
for(let f=from;f<to;f++){await p.evaluate(t=>window.frame(t),f/FPS);
 const buf=await p.screenshot({type:'jpeg',quality:90});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
 if(f%300==0)console.log(out,f,Math.round((Date.now()-t0)/1000)+'s');}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()})();
