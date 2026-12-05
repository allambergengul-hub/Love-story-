const {chromium}=require('playwright');const {spawn}=require('child_process');
const FPS=30,[from,to,out]=[+process.argv[2],+process.argv[3],process.argv[4]];
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+__dirname+'/anim.html');await p.waitForSelector('body[data-ready]');
const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p',out]);
for(let f=from;f<to;f++){await p.evaluate(t=>window.frame(t),f/FPS);
 const buf=await p.screenshot({type:'jpeg',quality:90});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
 if(f%900==0)console.log(out,f);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()})();
