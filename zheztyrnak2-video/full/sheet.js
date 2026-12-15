const {chromium}=require('playwright');const list=process.argv.slice(3);const dir=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
let i=0;for(const q of list){await p.goto(`file://${dir}/scenes.html?nosub&${q}`);await p.waitForSelector('body[data-ready]',{state:'attached',timeout:10000});await p.screenshot({path:`/tmp/claude-0/s/572168442473/scratchpad/sc${String(i++).padStart(2,'0')}.jpg`,type:'jpeg',quality:70})}await b.close()})();
