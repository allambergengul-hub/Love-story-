const {chromium}=require('playwright');
const FPS=30,DUR=59.0,from=+(process.argv[2]||0),to=+(process.argv[3]||DUR*FPS);
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+__dirname+'/anim.html');await p.waitForSelector('body[data-ready]');await p.evaluate(()=>document.fonts.ready);
for(let f=from;f<to;f++){await p.evaluate(t=>window.frame(t),f/FPS);
 await p.screenshot({path:`seq/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close()})();
