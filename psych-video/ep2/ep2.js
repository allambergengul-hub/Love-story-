// =================== EPISODE 2: procrastination (sets + frame), appended after ep1 sets ===================
Object.assign(TAG,{U:['FUTURE HMM','#6b7a99']});
const ICON2={
 sock:(c)=>`<path d="M-30 -330 h60 v130 l40 40 q20 30 -10 50 q-20 10 -50 -10 l-50 -50 q-10 -10 -10 -30z" fill="${c}" stroke="${K}" stroke-width="8"/><path d="M-30 -300 h60" stroke="#fff" stroke-width="10"/>`,
 box:(c)=>`<rect x="-90" y="-300" width="180" height="140" rx="8" fill="#c99a5b" stroke="${K}" stroke-width="8"/><path d="M-90 -260 h180 M0 -300 v40" stroke="${K}" stroke-width="6"/><text x="0" y="-195" font-family="Mont" font-weight="900" font-size="40" text-anchor="middle" fill="#16141b">${c||'TASK'}</text>`,
 phone:()=>`<rect x="-60" y="-340" width="120" height="210" rx="18" fill="#2b2b33" stroke="${K}" stroke-width="8"/><rect x="-46" y="-318" width="92" height="160" rx="6" fill="#7ad3ff"/><path d="M-30 -280 l60 35 l-60 35z" fill="#fff"/>`,
 cap:()=>`<path d="M-110 -260 l110 -50 l110 50 l-110 50z" fill="#2b2b33" stroke="${K}" stroke-width="8"/><path d="M-60 -238 v50 q60 30 120 0 v-50" fill="#2b2b33" stroke="${K}" stroke-width="8"/><path d="M90 -252 v70" stroke="#ffd23f" stroke-width="8"/><circle cx="90" cy="-178" r="12" fill="#ffd23f"/>`,
 lock:()=>`<rect x="-70" y="-260" width="140" height="110" rx="14" fill="#ffd23f" stroke="${K}" stroke-width="8"/><path d="M-40 -260 v-30 a40 40 0 0 1 80 0 v30" fill="none" stroke="${K}" stroke-width="12"/><circle cx="0" cy="-210" r="14" fill="${K}"/>`,
 bolt:()=>`<path d="M20 -340 l-80 130 h50 l-30 110 l90 -140 h-50 z" fill="#ffd23f" stroke="${K}" stroke-width="8"/>`,
 snack:()=>`<path d="M-70 -320 h140 l-15 170 h-110z" fill="#e2453c" stroke="${K}" stroke-width="8"/><text x="0" y="-220" font-family="Mont" font-weight="900" font-size="44" text-anchor="middle" fill="#fff">CHIPS</text>`,
 mail:ICON=>`<rect x="-80" y="-310" width="160" height="110" rx="10" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M-80 -300 l80 60 l80 -60" fill="none" stroke="${K}" stroke-width="7"/>`,
 shirt:()=>`<path d="M-40 -320 l-70 40 l30 50 l30 -15 v95 h100 v-95 l30 15 l30 -50 l-70 -40 q-40 30 -80 0z" fill="#7ad3ff" stroke="${K}" stroke-width="8"/>`,
 heart:()=>`<path d="M0 -170 C-90 -230 -70 -320 0 -280 C70 -320 90 -230 0 -170Z" fill="#ff5a7a" stroke="${K}" stroke-width="7"/>`,
};
function iconC(sc,k,arg,H=.6,badge=true){const c=new Card(sc,H);c.g.visible=false;const svg=(badge?`<circle cx="0" cy="-200" r="150" fill="#fff" stroke="${K}" stroke-width="9"/>`:'')+`<g transform="translate(0 40)">${ICON2[k](arg)}</g>`;ICONP.push(c.draw(svg));return c}
const robeMark=`<path d="M-24 -252 L0 -200 L24 -252" fill="none" stroke="${K}" stroke-width="4"/><path d="M-27 -175 h54" stroke="#ffd23f" stroke-width="6"/>`;
const sweaterMark=`<path d="M-22 -200 h44 M-24 -180 h48" stroke="#fff" stroke-width="4" opacity=".7"/>`;

// ---------- the desk corner in Hmm's bedroom ----------
const DX=4.45,DZ=-1.35;let lapScr,wallClk,deskLamp,phoneGlow;const balls=[];
{const sc=BED;
 add(sc,rbox(.8,.06,1.6,.02),std('#8a6a4a'),DX,.76,DZ);
 for(const [dx,dz] of [[-.35,-.74],[.35,-.74],[-.35,.74],[.35,.74]])add(sc,rbox(.05,.76,.05,.01),std('#5a4030'),DX+dx,.38,DZ+dz);
 add(sc,rbox(.75,.4,.04,.02),std('#7a5a3c'),DX,.5,DZ+.76);
 // laptop
 add(sc,rbox(.42,.02,.3,.01),std('#c0c4cc',{metalness:.5,roughness:.3}),DX-.05,.8,DZ+.05);
 const lg=new THREE.Group();lg.position.set(DX+.1,.8,DZ+.05);lg.rotation.y=-Math.PI/2+.55;sc.add(lg);
 add(sc,rbox(.44,.3,.015,.01),std('#9aa0aa',{metalness:.5,roughness:.3}),0,.15,-.01,{to:lg});
 const c=document.createElement('canvas');c.width=1024;c.height=680;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(.4,.266),new THREE.MeshBasicMaterial({map:t}));m.position.set(0,.15,.0);lg.add(m);lapScr={c,x:c.getContext('2d'),t,key:'',g:lg};
 // big readable screen copy floating (for close ups we use an overlay instead)
 // chair
 add(sc,rbox(.5,.06,.5,.02),std('#3b3f5c'),DX-.75,.48,DZ);
 add(sc,new THREE.CylinderGeometry(.03,.03,.45,8),std('#222'),DX-.75,.24,DZ);
 // desk lamp
 add(sc,new THREE.CylinderGeometry(.08,.1,.03,16),std('#2b2b33'),DX+.2,.79,DZ-.6);add(sc,new THREE.CylinderGeometry(.012,.012,.4,8),std('#2b2b33'),DX+.2,.98,DZ-.6);
 add(sc,new THREE.ConeGeometry(.1,.14,16,1,true),std('#e2453c',{side:THREE.DoubleSide}),DX+.12,1.17,DZ-.5,{r:[.5,0,.6]});
 deskLamp=new THREE.PointLight('#ffcf8a',0,4,1.5);deskLamp.position.set(DX,1.15,DZ-.4);deskLamp.castShadow=true;sc.add(deskLamp);
 phoneGlow=new THREE.PointLight('#7ad3ff',0,1.6,1.5);sc.add(phoneGlow);
 // books
 for(let i=0;i<4;i++)add(sc,rbox(.22,.05,.3,.01),std(['#e2453c','#2f6fd6','#ffd23f','#41b3a3'][i]),DX+.2,.8+i*.05,DZ+.55);
 // wall clock on the right wall
 const cc=document.createElement('canvas');cc.width=512;cc.height=220;const ct=new THREE.CanvasTexture(cc);ct.colorSpace=THREE.SRGBColorSpace;
 add(sc,rbox(.06,.5,1.1,.03),std('#16141b'),4.96,2.0,DZ-.1);
 const cm=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.43),new THREE.MeshBasicMaterial({map:ct}));cm.position.set(4.925,2.0,DZ-.1);cm.rotation.y=-Math.PI/2;sc.add(cm);wallClk={c:cc,x:cc.getContext('2d'),t:ct,key:''};
 // poster
 const pt=ctex(256,360,(x,w,h)=>{x.fillStyle='#2f6fd6';x.fillRect(0,0,w,h);x.fillStyle='#ffd23f';x.font='900 44px Mont';x.textAlign='center';x.fillText('JUST',w/2,140);x.fillText('DO IT',w/2,200);x.font='700 22px Mont';x.fillStyle='#fff';x.fillText('(later)',w/2,250)});
 add(sc,new THREE.PlaneGeometry(.5,.7),std('#fff',{map:pt}),4.93,1.95,DZ+1.1,{r:[0,-Math.PI/2,0],cast:false});
 sc.traverse(o=>{if(o.isMesh&&Array.isArray(o.material)&&o.material[4]&&o.material[4].isMeshBasicMaterial)o.visible=false});
 for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.055,1),std('#f4f1ea',{flatShading:true}));b.visible=false;sc.add(b);balls.push(b)}
}
function clockDraw(txt,col='#ff3b4a'){if(wallClk.key===txt+col)return;wallClk.key=txt+col;const x=wallClk.x;x.fillStyle='#0b0b12';x.fillRect(0,0,512,220);x.fillStyle=col;x.shadowColor=col;x.shadowBlur=20;x.font='bold 150px monospace';x.textAlign='center';x.fillText(txt,256,170);x.shadowBlur=0;wallClk.t.needsUpdate=true}
async function lapDraw(key,fn){if(lapScr.key===key)return;lapScr.key=key;const x=lapScr.x;x.fillStyle='#fff';x.fillRect(0,0,1024,680);await fn(x);lapScr.t.needsUpdate=true}
const LAP={
 doc:(n,title=true)=>x=>{x.fillStyle='#2f6fd6';x.fillRect(0,0,1024,70);x.fillStyle='#fff';x.font='700 34px Mont';x.fillText('ESSAY.docx',30,48);x.fillStyle='#16141b';if(title){x.font='900 56px Mont';x.fillText('The History of Bridges',60,170)}
  x.fillStyle='#bbb';for(let i=0;i<Math.min(9,Math.floor(n/120));i++)x.fillRect(60,220+i*44,880-(i%3)*120,18);x.fillStyle='#e2453c';x.font='900 40px Mont';x.fillText(n.toLocaleString('en')+' words',60,650)},
 video:(t)=>x=>{x.fillStyle='#111';x.fillRect(0,0,1024,680);x.fillStyle='#e2453c';x.fillRect(0,640,1024*((t*.13)%1),14);x.fillStyle='#fff';x.font='900 60px Mont';x.textAlign='center';x.fillText(t<1?'10 CATS vs 1 CUCUMBER':'HOW PYRAMIDS WERE BUILT',512,330);x.textAlign='left'},
 tabs:x=>{x.fillStyle='#eee';x.fillRect(0,0,1024,60);for(let i=0;i<12;i++){x.fillStyle=i==11?'#fff':'#d6d6d6';x.fillRect(i*85,8,80,52)}x.fillStyle='#16141b';x.font='900 46px Mont';x.fillText('Article 12 of 12:',50,160);x.font='700 38px Mont';x.fillText('"The Complete History of',50,230);x.fillText(' Bridges, Part 7"',50,280);x.fillStyle='#bbb';for(let i=0;i<6;i++)x.fillRect(50,330+i*44,900,18)},
 plan:x=>{const C=['#ff8fc4','#7ad3ff','#9be37a','#ffd23f','#c8a8ff'];x.fillStyle='#16141b';x.font='900 46px Mont';x.fillText('ESSAY MASTER PLAN ✦',40,70);for(let r=0;r<5;r++)for(let c=0;c<6;c++){x.fillStyle=C[(r+c)%5];x.fillRect(40+c*160,110+r*110,150,100)}},
 timer:(sec,col='#e2453c')=>x=>{x.fillStyle='#16141b';x.fillRect(0,0,1024,680);x.fillStyle=col;x.font='900 260px Mont';x.textAlign='center';x.fillText(`${Math.floor(sec/60)}:${String(Math.floor(sec%60)).padStart(2,'0')}`,512,430);x.font='700 40px Mont';x.fillStyle='#fff';x.fillText('JUST TWO MINUTES',512,560);x.textAlign='left'},
 blank:x=>{x.fillStyle='#16141b';x.fillRect(0,0,1024,680)},
};
// big readable laptop screen as a DOM overlay for close-ups
const LAPO=document.createElement('canvas');LAPO.width=1024;LAPO.height=680;LAPO.style.cssText='position:absolute;right:70px;top:80px;width:560px;height:372px;border:14px solid #2b2b33;border-radius:18px;box-shadow:0 20px 50px rgba(0,0,0,.5);opacity:0';document.body.insertBefore(LAPO,$('sub'));

// ---------- mountain of work ----------
const MTN=new THREE.Scene();let mtn,flag,stairs=[];{const sc=MTN;const R=RS(91);
 sc.background=new THREE.Color('#bfe3ff');sc.fog=new THREE.Fog('#d8efff',14,40);
 add(sc,new THREE.PlaneGeometry(60,60),std('#9fd07a'),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 mtn=new THREE.Group();sc.add(mtn);
 for(let i=0;i<160;i++){const lvl=Math.floor(Math.sqrt(R())*12);const r=(1-lvl/12)*2.6;const a=R()*Math.PI*2;const rr=Math.sqrt(R())*r;
  const p=add(sc,rbox(.5,.08,.36,.01),std(['#ffffff','#f4f0e6','#fff8d8','#eef3ff'][i%4]),Math.cos(a)*rr,.04+lvl*.42+R()*.2,-3+Math.sin(a)*rr,{to:mtn});p.rotation.y=R()*3}
 add(sc,new THREE.ConeGeometry(2.7,5.2,9),std('#f2eee4',{flatShading:true}),0,2.6,-3,{to:mtn});
 flag=new THREE.Group();flag.position.set(0,5.15,-3);mtn.add(flag);add(sc,new THREE.CylinderGeometry(.02,.02,.8,8),std('#555'),0,.4,0,{to:flag});
 const ft=ctex(256,128,(x,w,h)=>{x.fillStyle='#e2453c';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='900 56px Mont';x.textAlign='center';x.fillText('ESSAY',w/2,84)});
 add(sc,new THREE.PlaneGeometry(.6,.3),new THREE.MeshBasicMaterial({map:ft,side:THREE.DoubleSide}),.3,.65,0,{to:flag,cast:false});
 for(let i=0;i<12;i++){const s=add(sc,rbox(.7,.12,.45,.03),std(['#ffd23f','#ff8fc4','#7ad3ff','#9be37a'][i%4]),-2.2+i*.18,.06+i*.42,-.6-i*.22);s.visible=false;stairs.push(s)}
 for(let i=0;i<6;i++){const x=(i%2?1:-1)*(6+i);add(sc,new THREE.CylinderGeometry(.12,.16,1.4,10),std('#7a4a2c'),x,.7,-5-i);for(let k=0;k<4;k++)add(sc,new THREE.SphereGeometry(.6+R()*.3,14,10),std('#4f9d55'),x+(R()-.5)*.7,1.7+R()*.6,-5-i+(R()-.5)*.6)}
 const sun=new THREE.DirectionalLight('#fff2d8',2.4);sun.position.set(5,9,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8});sc.add(sun);
 sc.add(new THREE.HemisphereLight('#e0f4ff','#7aa060',1.5));
}
const mHmm=new Card(MTN,1.4);const stepLbl=['OPEN DOC','1 UGLY SENTENCE','OUTLINE','INTRO'].map((t,i)=>label3(MTN,t,{col:'#16141b',bg:'#fff',fs:64,W:1.25,w:768,h:150}));

// ---------- HQ additions: the ESCAPE lever ----------
let lever;{lever=new THREE.Group();lever.position.set(-.9,.96,-1.75);HQ.add(lever);
 add(HQ,rbox(.36,.08,.24,.03),std('#444'),0,0,0,{to:lever});const arm=new THREE.Group();lever.add(arm);lever.userData.arm=arm;
 add(HQ,new THREE.CylinderGeometry(.025,.025,.5,10),std('#999',{metalness:.6}),0,.25,0,{to:arm});add(HQ,new THREE.SphereGeometry(.07,16,12),std('#e2453c'),0,.52,0,{to:arm});
 const lt=label3(HQ,'ESCAPE',{col:'#fff',bg:'#e2453c',fs:90,W:.45,w:768,h:200});HQ.remove(lt);BB.splice(BB.indexOf(lt),1);lt.visible=true;lt.position.set(0,.12,.13);lever.add(lt)}
Object.assign(SCREENS,{
 essay:x=>{x.fillStyle='#fff';x.fillRect(40,40,944,520);x.fillStyle='#2f6fd6';x.fillRect(40,40,944,70);x.fillStyle='#fff';x.font='700 40px Mont';x.textAlign='left';x.fillText('ESSAY.docx',70,90);x.fillStyle='#e2453c';x.font='900 90px Mont';x.textAlign='center';x.fillText('0 words',512,360)},
 threat:x=>{x.fillStyle='#5a0010';x.fillRect(0,0,1024,600);scrText(x,[['THREAT DETECTED',84,'#ffd23f',230],['ESSAY.docx',70,'#fff',350],['hard · boring · scary',40,'#ff8fc4',440]])},
 feed:x=>{x.fillStyle='#111';x.fillRect(0,0,1024,600);for(let i=0;i<3;i++){x.fillStyle=['#ff8fc4','#7ad3ff','#9be37a'][i];x.fillRect(80+i*300,80,260,380)}scrText(x,[['♥ 1.2M',50,'#fff',540]])},
 dopa:x=>{scrText(x,[['+ DOPAMINE',120,'#9be37a',300],['relief: 100%',50,'#fff',400]])},
 kind:x=>{scrText(x,[['ALARM: CALM',100,'#9be37a',280],['guilt: 0%',50,'#fff',380]])},
 escape:x=>{x.fillStyle='#5a0010';x.fillRect(0,0,1024,600);scrText(x,[['ESCAPE',150,'#fff',350]])},
});
// loop diagram overlay
const LOOP=['TASK','BAD FEELING','ESCAPE','RELIEF','GUILT'];const lp=document.createElement('div');lp.id='loop';lp.style.cssText='position:absolute;left:50%;top:120px;transform:scale(1.3);transform-origin:50% 0;width:760px;height:760px;margin-left:-380px;opacity:0';
lp.innerHTML=`<svg width="760" height="760" style="position:absolute;inset:0"><defs><marker id="ah" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#fff"/></marker></defs><circle cx="380" cy="380" r="250" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="8" stroke-dasharray="30 22"/></svg>`+LOOP.map((t,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return `<div class="ln" style="position:absolute;left:${380+Math.cos(a)*250}px;top:${380+Math.sin(a)*250}px;transform:translate(-50%,-50%);font-family:Pop;font-weight:800;font-size:38px;color:#16141b;background:#fff;border:5px solid #16141b;border-radius:20px;padding:6px 20px;white-space:nowrap;box-shadow:0 6px 0 #16141b">${t}</div>`}).join('');
document.body.insertBefore(lp,$('sub'));
const LOOPW=['Task','feeling','Escape','Relief','guilt'];

// ---------- class board ----------
let board;{const c=document.createElement('canvas');c.width=1024;c.height=512;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(4,2),new THREE.MeshBasicMaterial({map:t}));m.position.set(-.5,2.2,-3.93);CLS.add(m);board={c,x:c.getContext('2d'),t,key:''}}
function boardDraw(key){if(board.key===key)return;board.key=key;const x=board.x;x.fillStyle='#fbfbf8';x.fillRect(0,0,1024,512);x.strokeStyle='#8a5a3a';x.lineWidth=24;x.strokeRect(0,0,1024,512);x.textAlign='center';
 if(key==='title'){x.fillStyle='#2f6fd6';x.font='900 84px Mont';x.fillText('PROCRASTINATION',512,200);x.fillStyle='#e2453c';x.font='700 44px Mont';x.fillText('why do we do it?',512,300)}
 if(key==='emotion'){x.font='900 70px Mont';x.fillStyle='#999';x.fillText('TIME problem',512,190);x.strokeStyle='#e2453c';x.lineWidth=12;x.beginPath();x.moveTo(250,170);x.lineTo(780,170);x.stroke();x.fillStyle='#2e9e6b';x.fillText('EMOTION problem ✓',512,340)}
 if(key==='exam'){x.fillStyle='#2f6fd6';x.font='900 90px Mont';x.fillText('EXAM #2',512,230);x.fillStyle='#e2453c';x.font='700 40px Mont';x.fillText('good luck!',512,320)}
 board.t.needsUpdate=true}
const feelL=['BOREDOM','STRESS','SELF-DOUBT','FEAR'].map(t=>label3(CLS,t,{col:'#fff',bg:'#7a5cc8',fs:70,W:.8,w:768,h:170}));
const costL=['STRESS ↑','SLEEP ↓','HEALTH ↓'].map(t=>label3(CLS,t,{col:'#16141b',bg:'#ffd23f',fs:80,W:.75,w:768,h:180}));
const essayPaper=label3(CLS,'ESSAY  C-?',{col:'#e2453c',bg:'#fff',fs:80,W:.7,w:768,h:200});
const heart2=iconC(CLS,'heart',0,.55);

// ---------- park: lazy guy, future Hmm ----------
const lazy=new Card(PRK,1.55),fHmm=new Card(PRK,1.6,{tint:'#dfe6ff'});
const boxes=[0,1,2,3,4,5].map(i=>iconC(PRK,'box',['ESSAY','TAXES','GYM','EMAIL','DIET','CALL MOM'][i],.55,false));
const phoneI=iconC(PRK,'phone',0,.9),capI=iconC(PRK,'cap',0,.9);
const qmI=iconCard(PRK,'qm',.6);
const photoL=label3(PRK,'',{});PRK.remove(photoL);
let photoP=null;const photoPr=(async()=>{const s=GUY({x:400,y:500,s:1.2,shirt:'#8a8f9a',mouth:'smile',eyes:'open',bubble:glassesF(1),shadow:false,look:[0,0]});
 const im=await svgImg(`<rect width="800" height="560" fill="#e9e2d4"/>`+s+`<text x="400" y="540" font-family="Mont" font-weight="700" font-size="40" text-anchor="middle" fill="#5a4a3a">You, age 70</text>`,'0 0 800 560',800,560);
 const t=ctex(800,560,(x)=>{x.drawImage(im,0,0);x.lineWidth=24;x.strokeStyle='#fff';x.strokeRect(12,12,776,536)});const g=new THREE.Mesh(new THREE.PlaneGeometry(.9,.63),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));PRK.add(g);BB.push(g);g.visible=false;photoP=g})();
const scanL=label3(PRK,'BRAIN SCAN: "ME" vs "FUTURE ME"',{col:'#fff',bg:'#16141b',fs:56,W:1.6,w:1024,h:150});

// ---------- room props ----------
const socks=['#e2453c','#e2453c','#ffd23f','#ffd23f','#2f6fd6','#2f6fd6','#2e9e6b','#2e9e6b','#ff8fc4','#ff8fc4'].map(c=>iconC(BED,'sock',c,.42,false));
const notifs=['mail','snack','phone','shirt'].map(k=>iconC(BED,k,0,.5));
const phoneJail=iconC(BED,'lock',0,.5),clothBox=iconC(BED,'box','CLOTHES',.6,false);
const zeroL=label3(BED,'0 WORDS',{col:'#fff',bg:'#e2453c',fs:100,W:.8,w:768,h:200}),doneL=label3(BED,'DONE! ✓',{col:'#16141b',bg:'#9be37a',fs:110,W:.85,w:768,h:200});
const lazyL=label3(BED,'LAZY?',{col:'#fff',fs:170,sw:16,W:1.0,w:768,h:256}),notL=label3(BED,'NOT LAZY',{col:'#16141b',bg:'#ffd23f',fs:110,W:1.0,w:768,h:200});
const perfectL=label3(BED,'NOT PERFECT ✗',{col:'#fff',bg:'#e2453c',fs:80,W:.9,w:768,h:180});
const yawnZ=label3(BED,'B O R I N G',{col:'#cfe0ff',fs:120,sw:12,W:1.1,w:1024,h:200});
const quoteL=label3(TIT,'',{});

// room lighting modes
const sunsetT=ctex(256,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a4fb0');g.addColorStop(.6,'#ff9a6a');g.addColorStop(1,'#ffd08a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff0b0';c.beginPath();c.arc(130,190,36,0,7);c.fill()});
const dayT=daySky.material.map;
function roomMode(mode){const u=BED.userData;if(u.rmode===mode)return;u.rmode=mode;u.mode=undefined;
 const day=mode==='day',eve=mode==='eve';daySky.visible=day||eve;daySky.material.map=eve?sunsetT:dayT;daySky.material.needsUpdate=true;
 BED.background.set(day?'#f6e6c8':eve?'#3a2a4a':'#0a0f22');BED.fog.color.set(day?'#f6e6c8':eve?'#3a2a4a':'#0a0f22');
 BED.traverse(o=>{if(o.isHemisphereLight){o.color.set(day?'#fff2d8':eve?'#ffb48a':'#5b6fc4');o.groundColor.set(day?'#a08070':eve?'#4a2a3a':'#1a1430');o.intensity=day?3.6:eve?2.2:1.35}if(o.isDirectionalLight&&o!==dayL){o.color.set(day?'#ffd9a0':eve?'#ff9a6a':'#9db8ff');o.intensity=day?3.2:eve?2.6:2.4}});
 dayL.intensity=day?6:eve?3:0;dayL.color.set(eve?'#ff9a6a':'#ffe2b0');ren.toneMappingExposure=day?1.25:1.08}

// ---------- title / overlays ----------
$('title').innerHTML=`<span class="l"><span class="s">WHY</span> <span class="s">YOU</span> <span class="s r">PROCRASTINATE</span></span><span class="sm"><span class="s">(IT'S NOT LAZINESS)</span></span><span class="sm" style="color:#fff;font-size:30px;margin-top:14px"><span class="s">HMM. PSYCHOLOGY</span></span>`;
$('title').querySelector('.l').style.fontSize='104px';

// =================== FRAME ===================
const hmmD=new Card(BED,1.6);
window.frame=async function(t){await bigPanelP;await arcPanelP;await pbP;await hqMemP;await bwP;await Promise.all(ICONP);await photoPr;
 if(!cafeImg){const tx=await memTex('cafe');cafeImg=tx.image}
 const S=shotAt(t);const sn=S.shot;const k=t-S.t0,D=S.t1-S.t0,u=k/D;let scene=TIT;const draws=[];let flash=0,filt='none',titleA=0,lapO=0;
 // hide everything optional
 [danger,hqStampP,folder,extraL,nameL,bedOld,bedWord,savedL,autoL,arcStampL,yearL,todayL,sc1,sc2,zeroL,doneL,lazyL,notL,perfectL,yawnZ,scanL,essayPaper,...arcPlus,...stepLbl,...feelL,...costL].forEach(m=>m.visible=false);
 [heartIc,dogC,doorQ,heart2,phoneI,capI,qmI,phoneJail,clothBox,...shuffle,...lunchIcons,...notif,...socks,...notifs,...boxes].forEach(c=>c.g.visible=false);
 pedBubbles.forEach(b=>b.visible=false);if(hqMem)hqMem.visible=false;if(bigWorry)bigWorry.visible=false;if(photoP)photoP.visible=false;
 hqZ.forEach(z=>z.visible=false);papers.forEach(p=>p.visible=false);ring.forEach(p=>p.visible=false);zz.forEach(z=>z.visible=false);balls.forEach(b=>b.visible=false);
 brain.g.visible=false;glowHead.material.opacity=0;bspot.intensity=0;cone.material.opacity=0;phoneL.intensity=0;clsSpot.intensity=0;clsCone.material.opacity=0;pX.g.visible=false;pY.g.visible=false;lazy.g.visible=false;fHmm.g.visible=false;
 hmmSit.g.visible=false;hmmLie.g.visible=false;hmmD.g.visible=false;phoneGlow.intensity=0;
 const set=sn.split('_')[0];
 const ROOM=['desk','t1','dis','end'].includes(set)&&!/title/.test(sn)&&sn!=='dis_intro'&&sn!=='dis_quote';
 // ================= ROOM =================
 if(ROOM){scene=BED;
  const night=!['desk_open','desk_start','desk_phone'].includes(sn);roomMode(sn==='desk_open'||sn==='desk_start'||sn==='desk_phone'?'eve':'night');
  deskLamp.intensity=night?3.2:1.2;
  const seatY=.48-150*1.6/550+.03;hmmD.g.visible=true;hmmD.g.position.set(DX-.78,seatY,DZ);
  let hp={face:1,legs:[[80,-80],[80,-80]],arms:[[40,-60],[60,-80]],mouth:'flat',eyes:blink(t)?'closed':'open',look:[1,.2]};
  let clk='7:00',ck='#ff3b4a',lapK='doc0',lapF=LAP.doc(0,false),cam0=null;const typing=()=>({arms:[[50+Math.sin(t*30)*8,-70],[60+Math.cos(t*28)*8,-80]]});
  const phoneHold={arms:[[-20,30],[110,-90]],hand:(p1,p2)=>propPhone(p2),look:[.4,.6],eyes:'open'};
  if(sn==='desk_open'){clk='7:00';lapK='doc0n';lapF=LAP.doc(0,false);hp.mouth='smile';hp.eyes='happy';hmmD.g.position.set(lerp(DX-2.6,DX-.78,ease(clamp(k/2.2))),k<2.2?0:seatY,DZ+lerp(1.2,0,ease(clamp(k/2.2))));if(k<2.2)hp=P({face:1,mouth:'smile',eyes:'open',look:[1,0]},walkP(t));
   const e=ease(u);setCam(orbit(V(DX-.9,1.0,DZ),lerp(-70,-35,e),lerp(30,14,e),lerp(6.5,3.6,e)),V(DX-.9,1.0,DZ),0,42);flash=1-clamp(k/.4)}
  else if(sn==='desk_start'){clk='7:02';lapK='doc0t';lapF=LAP.doc(0,true);Object.assign(hp,{mouth:lip(t,'H','smile'),eyes:'open',arms:[[-20,30],[150,-20]]});autoCam(t,S,V(DX-.6,1.0,DZ),2.6,{pre:[-40,-25,10,8,1,.9]})}
  else if(sn==='desk_phone'){clk='7:05';lapK='doc0t';lapF=LAP.doc(0,true);const pt=wt(S.i,'phone');if(t>pt){Object.assign(hp,phoneHold);phoneGlow.intensity=1.2}else Object.assign(hp,typing());autoCam(t,S,V(DX-.8,1.0,DZ),2.4,{pre:[-15,-45,8,8,1,.85]})}
  else if(sn==='desk_scroll'){const h=7+Math.floor(clamp(k/D)*3);const m=Math.floor((k*97)%60);clk=`${h}:${String(m).padStart(2,'0')}`;Object.assign(hp,phoneHold,{mouth:'smile',eyes:blink(t)?'closed':'open'});phoneGlow.intensity=1.4;lapK='blank';lapF=LAP.blank;
   const e=ease(u);setCam(orbit(V(DX-.8,1.05,DZ),lerp(-30,-60,e),lerp(12,24,e),lerp(2.0,3.4,e)),V(DX-.6,1.15,DZ+.3),0,40)}
  else if(sn==='desk_clean'||sn==='dis_clean'){clk=sn==='desk_clean'?'11:40':'9:15';hmmD.g.position.set((-1.2)+1.0,0,-1.6);hp={face:-1,arms:[[-20,30],[120,-40]],hand:(p1,p2)=>`<g transform="translate(${p2[0]} ${p2[1]})">${ICON2.sock('#e2453c').replace(/stroke-width="8"/g,'stroke-width="12"').replace('<path','<path transform="scale(.25) translate(0 300)"')}</g>`,mouth:'smile',eyes:'happy',look:[-1,.4]};
   socks.forEach((c,i)=>{const a=clamp((k-.3-i*.18)/.3);c.g.visible=a>0;c.g.position.set((-1.2)-.5+(i%5)*.3,0,-1.25+Math.floor(i/5)*.3);c.g.scale.setScalar(Math.max(.01,back(a)))});
   if(sn==='dis_clean'){notifs.forEach((c,i)=>{if(i===2)return;const q=k-1-i*.7;c.g.visible=q>0;c.g.position.set((-1.2)+1.0+Math.cos(i*2)*.8,1.7+Math.sin(t*2+i)*.05,-1.6+Math.sin(i*2)*.4);c.g.scale.setScalar(Math.max(.01,back(clamp(q/.3))))})}
   autoCam(t,S,V(-1.0,1.0,-2.0),3.6,{pre:[20,-10,20,14,1,.85]})}
  else if(sn==='desk_panic'){clk='2:00';ck='#ff3b4a';lapK='doc0z';lapF=LAP.doc(0,true);Object.assign(hp,{arms:[[-150,-25],[150,25]],eyes:'wide',mouth:'wobble',sweat:1,look:[0,-.3]});
   show(zeroL,k>1.5,V(DX-.3,1.9,DZ+.2),back(clamp((k-1.5)/.3)));setCam(orbit(V(DX-.6,1.3,DZ),lerp(-20,-35,u),10,lerp(2.6,2.0,ease(u))).add(shake(t,.01)),V(DX-.5,1.35,DZ),0,40)}
  else if(sn==='desk_lazy'){clk='2:01';lapK='doc0z';lapF=LAP.doc(0,true);Object.assign(hp,{arms:[[-30,40],[-20,-150]],frontArm:0,eyes:'closed',mouth:lip(t,'H','wobble'),head:{rot:10}});
   const lt=wt(S.i,'lazy');show(lazyL,t>lt,V(DX-.6,2.05,DZ),back(clamp((t-lt)/.3)));autoCam(t,S,V(DX-.7,1.2,DZ),2.4,{pre:[-35,-20,8,6,1,.85]})}
  else if(sn==='desk_not'||sn==='desk_familiar'){clk='2:02';lapK='doc0z';lapF=LAP.doc(0,true);Object.assign(hp,{arms:[[-20,30],[40,-60]],eyes:'open',mouth:'flat',look:[-.6,-.2]});
   if(sn==='desk_not'){const nt=wt(S.i,'not');show(lazyL,t<nt+.2,V(DX-.6,2.05,DZ),1);if(t>nt){lazyL.visible=false;show(notL,true,V(DX-.6,2.05,DZ),back(clamp((t-nt)/.3)))}}
   autoCam(t,S,V(DX-.7,1.15,DZ),3.0,{pre:[-55,-30,12,8,1,.9]})}
  else if(sn==='desk_perf'){clk='10:30';lapK='doc0t';lapF=LAP.doc(0,true);Object.assign(hp,{arms:[[-20,30],[110+Math.sin(t*6)*20,-40]],eyes:'open',mouth:'frown',look:[1,.3]});
   balls.forEach((b,i)=>{const q=k-.3-i*.35;b.visible=q>0;const f=clamp(q/.6);b.position.set(lerp(DX-.4,DX-1.6+Math.cos(i*2.3)*.5,f),lerp(1.1,.06,f)+Math.sin(f*Math.PI)*.4,lerp(DZ,DZ+.6+Math.sin(i*1.7)*.5,f));b.rotation.set(i,i*2,0)});
   show(perfectL,k>2,V(DX-.5,1.95,DZ+.1),back(clamp((k-2)/.3)));autoCam(t,S,V(DX-1.0,.9,DZ+.3),3.0,{pre:[-30,-10,24,16,1,.9]})}
  else if(sn==='desk_bored'){clk=(['3:00','3:01','3:02','3:03'])[Math.floor(k/1.4)%4];lapK='doc0t';lapF=LAP.doc(0,true);Object.assign(hp,{arms:[[-30,40],[20,-160]],frontArm:1,eyes:Math.floor(t)%3?'closed':'open',mouth:Math.floor(t*.7)%2?'o':'flat',head:{rot:14,dy:4}});
   show(yawnZ,true,V(DX-.7,2.0,DZ),1);autoCam(t,S,V(DX-.7,1.1,DZ),2.6,{pre:[-45,-25,10,8,1,.9]})}
  else if(sn==='dis_research'){clk='9:40';lapK='tabs';lapF=LAP.tabs;lapO=1;Object.assign(hp,typing(),{mouth:'flat',eyes:'open',look:[1,.1]});autoCam(t,S,V(DX-1.0,1.0,DZ),3.0,{pre:[-70,-50,10,8,1,.95]})}
  else if(sn==='dis_plan'){clk='10:15';lapK='plan';lapF=LAP.plan;lapO=1;Object.assign(hp,typing(),{mouth:'smile',eyes:'happy'});autoCam(t,S,V(DX-1.0,1.0,DZ),3.0,{pre:[-70,-45,10,8,1,.95]})}
  else if(sn==='dis_wait'){clk='11:00';roomMode('night');hmmD.g.visible=false;hmmLie.g.visible=true;draws.push(hmmLie.draw(G({arms:[[-150,-20],[150,20]],eyes:'open',mouth:'flat',look:[0,-1]})));
   setCam(orbit(V(-1.2,.9,-2.8),lerp(20,-10,u),lerp(60,72,u),2.8),V(-1.2,.9,-2.7),0,40)}
  else if(sn==='dis_pressure'){clk='8:59';ck=Math.floor(t*4)%2?'#ff3b4a':'#ffd23f';const n=Math.floor(k*180);lapK='doc'+Math.floor(n/60);lapF=LAP.doc(n,true);lapO=1;Object.assign(hp,typing(),{eyes:'wide',mouth:'wobble',sweat:1});autoCam(t,S,V(DX-.7,1.1,DZ),2.4,{pre:[-60,-40,8,6,1,.9]})}
  else if(sn==='t1_desk'){clk='8:00';lapK='tim120';lapF=LAP.timer(120);lapO=clamp(k/.4);Object.assign(hp,{arms:[[-20,30],[100,-40]],mouth:'smile',eyes:'open'});autoCam(t,S,V(DX-1.0,1.0,DZ),3.0,{pre:[-70,-50,10,8,1,.95]})}
  else if(sn==='t1_go'){clk='8:01';const sec=Math.max(0,120-k*15);lapK='tim'+Math.floor(sec);lapF=LAP.timer(sec,'#9be37a');lapO=1;Object.assign(hp,typing(),{mouth:'smile',eyes:'open'});autoCam(t,S,V(DX-.8,1.0,DZ),2.6,{pre:[-60,-30,10,8,1,.9]})}
  else if(sn==='t1_twenty'){clk='8:20';lapK='doc420';lapF=LAP.doc(420,true);lapO=1;Object.assign(hp,typing(),{mouth:'grin',eyes:'happy'});autoCam(t,S,V(DX-.8,1.0,DZ),2.8)}
  else if(sn==='desk_forgive'){clk='8:00';lapK='doc0t';lapF=LAP.doc(0,true);Object.assign(hp,{arms:[[-20,30],[30,-70]],mouth:lip(t,'H','smile'),eyes:k>1.5?'open':'closed',look:[1,0]});autoCam(t,S,V(DX-.7,1.1,DZ),2.4,{pre:[-35,-15,8,6,1,.85]})}
  else if(sn==='desk_friction'){clk='8:00';const g=clamp((k-1.5)/1.5);hp=P({face:-1,mouth:'smile',eyes:'open',look:[-1,0],arms:[[-20,30],[110,-80]],hand:g<1?(p1,p2)=>propPhone(p2):null});hmmD.g.position.set(DX-1.2,0,DZ+.4);
   phoneJail.g.visible=true;phoneJail.g.position.set(DX-2.0,.0,DZ+.6);phoneJail.g.scale.setScalar(1+.1*Math.sin(clamp((k-3)/.3)*Math.PI));autoCam(t,S,V(DX-1.5,.9,DZ+.4),3.0,{pre:[-20,10,12,10,1,.9]})}
  else if(sn==='desk_easy'){clk='7:59';lapK='doc0t';lapF=LAP.doc(0,true);lapO=clamp(k/.4);Object.assign(hp,{arms:[[-20,30],[40,-60]],mouth:'smile',eyes:'happy'});autoCam(t,S,V(DX-.8,1.0,DZ),2.8)}
  else if(sn==='desk_hugo'){clk='9:00';Object.assign(hp,typing(),{shirt:'#7a5cc8',shirtMark:robeMark,mouth:'flat',eyes:'open'});clothBox.g.visible=true;clothBox.g.position.set(DX-1.9,0,DZ+.9);phoneJail.g.visible=true;phoneJail.g.position.set(DX-1.9,.55,DZ+.9);phoneJail.g.scale.setScalar(.7);
   autoCam(t,S,V(DX-1.2,.9,DZ+.4),3.4,{pre:[-30,0,12,10,1,.9]})}
  else if(sn==='end_desk'){clk='10:30';const n=Math.floor(k*60);lapK='doc'+Math.floor(n/30);lapF=LAP.doc(n,true);Object.assign(hp,typing(),{mouth:'smile',eyes:'open'});autoCam(t,S,V(DX-.8,1.0,DZ),2.8)}
  else if(sn==='end_done'){clk='11:58';ck='#9be37a';lapK='doc1500';lapF=LAP.doc(1500,true);lapO=clamp((k-.2)/.3);Object.assign(hp,{arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy'});show(doneL,k>.6,V(DX-.7,2.0,DZ),back(clamp((k-.6)/.3)));
   setCam(orbit(V(DX-.7,1.1,DZ),lerp(-60,-20,ease(u)),lerp(8,14,u),lerp(3.6,2.6,ease(u))),V(DX-.7,1.15,DZ),0,40)}
  else if(sn==='end_h'){clk='11:59';ck='#9be37a';lapK='video1';lapF=LAP.video(2);const vt=wt(S.i,'video');Object.assign(hp,t<vt?{arms:[[-20,30],[150,-20]],mouth:lip(t,'H','grin'),eyes:'happy'}:P(phoneHold,{mouth:lip(t,'H','smile'),eyes:'happy'}));if(t>vt)phoneGlow.intensity=1.2;autoCam(t,S,V(DX-.7,1.1,DZ),2.4)}
  if(hmmD.g.visible){if(phoneGlow.intensity>0)phoneGlow.position.set(hmmD.g.position.x+.25,1.05,hmmD.g.position.z+.1);draws.push(hmmD.draw(G(hp)))}
  clockDraw(clk,ck);await lapDraw(lapK,lapF);
  if(lapO>0){const x=LAPO.getContext('2d');x.drawImage(lapScr.c,0,0)}}
 // ================= PARK (myth, future self, help) =================
 if(set==='myth'||set==='fut'||sn==='help'){scene=PRK;
  const sit=(c,x,f,z=-.15)=>{c.g.position.set(x,.42-150*1.55/550+.03,z);return {face:f,legs:[[f*80,-f*80],[f*80,-f*80]]}};
  pBo.g.visible=false;pHmm.g.visible=true;
  let hp={face:1,mouth:'smile',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[20,-30]]};pHmm.g.position.set(-1.0,0,.6);
  if(set==='myth'){lazy.g.visible=true;const lz=P(sit(lazy,.4,-1,.1),{shirt:'#e8a87c',arms:[[-150,-40],[150,40]],eyes:'closed',mouth:'smile',bubble:(C)=>`<rect x="${C[0]-34}" y="${C[1]-26}" width="30" height="18" rx="6" fill="#16141b"/><rect x="${C[0]+2}" y="${C[1]-26}" width="30" height="18" rx="6" fill="#16141b"/>`});draws.push(lazy.draw(G(lz)));
   zz.forEach(()=>{});
   if(sn==='myth_lazy'){pHmm.g.visible=false;autoCam(t,S,V(.3,.8,-.15),3.0,{pre:[-25,15,10,8,1,.9]})}
   else{const px=lerp(-2.2,-.6,(Math.sin(t*1.3)+1)/2);pHmm.g.position.set(px,0,.8);hp=P(walkP(t,7),{face:Math.cos(t*1.3)>0?1:-1,mouth:'wobble',eyes:'wide',sweat:1,hand:(p1,p2)=>`<g transform="translate(${p2[0]-10} ${p2[1]-30}) rotate(-10)"><rect width="34" height="44" fill="#fff" stroke="#16141b" stroke-width="4"/><path d="M6 12 h22 M6 22 h18 M6 32 h20" stroke="#999" stroke-width="3"/></g>`});autoCam(t,S,V(-.5,.9,.3),4.0,{pre:[-15,15,10,8,1,.9]})}}
  if(set==='fut'||sn==='help'){
   const fp={face:-1,shirt:'#8a8f9a',shirtMark:sweaterMark,bubble:glassesF(-1),mouth:'flat',eyes:blink(t,1)?'closed':'open',look:[-1,0],arms:[[-20,30],[20,-30]]};
   fHmm.g.position.set(1.0,0,.5);
   if(sn==='fut_intro'){fHmm.g.visible=true;fHmm.mat.opacity=clamp(k/1.5)*.85;qmI.g.visible=true;qmI.g.position.set(1.0,1.6+Math.sin(t*2)*.04,.5);hp.mouth='o';hp.eyes='wide';autoCam(t,S,V(0,.9,.5),3.6,{pre:[-20,10,10,8,1,.9]})}
   if(sn==='fut_scan'||sn==='fut_stranger'){fHmm.g.visible=true;fHmm.mat.opacity=sn==='fut_stranger'?.55+.1*Math.sin(t*3):.85;show(scanL,true,V(0,1.9,.5),back(clamp(k/.4)));if(sn==='fut_stranger'){qmI.g.visible=true;qmI.g.position.set(1.0,1.6,.5);hp.look=[1,0];hp.mouth='flat';fp.look=[-1,0];fp.mouth='flat'}autoCam(t,S,V(0,1.0,.5),3.8)}
   if(sn==='fut_dump'||sn==='fut_h'||sn==='fut_u'){fHmm.g.visible=true;fHmm.mat.opacity=.9;
    const n=sn==='fut_dump'?Math.floor(k/.7):6;boxes.forEach((b,i)=>{const on=i<n;b.g.visible=on;if(on){const q=sn==='fut_dump'?clamp((k-i*.7)/.5):1;b.g.position.set(lerp(-.6,1.6+(i%2)*.5,q),Math.sin(q*Math.PI)*.4+Math.floor(i/2)*.5*q,.5);b.g.scale.setScalar(1.5)}});
    if(sn==='fut_h')Object.assign(hp,{mouth:lip(t,'H','grin'),eyes:'happy',arms:[[-20,30],[150,-20]]});
    if(sn==='fut_dump')Object.assign(hp,{arms:[[-20,30],[90,-20]],mouth:'smile'});
    if(sn==='fut_u'){Object.assign(fp,{mouth:lip(t,'U','wobble'),eyes:'wide',sweat:1,arms:[[-150,-25],[150,25]]});hp.mouth='o'}
    else fp.arms=[[-60,20],[60,-20]];
    autoCam(t,S,V(.1,1.0,.5),sn==='fut_u'?2.6:3.6,{pre:sn==='fut_u'?[20,10,8,6,1,.85]:undefined})}
   if(sn==='fut_bias'){pHmm.g.position.set(0,0,.6);phoneI.g.visible=true;capI.g.visible=true;phoneI.g.position.set(-.9,.9+Math.sin(t*3)*.05,.4);phoneI.g.scale.setScalar(1.25+.08*Math.sin(t*6));capI.g.position.set(1.6,.9,-1.6);capI.g.scale.setScalar(.6);
    Object.assign(hp,{face:-1,look:[-1,0],mouth:'grin',eyes:'happy',arms:[[-150,-10],[20,-30]]});autoCam(t,S,V(.2,1.0,0),4.2,{pre:[-10,10,10,8,1,.9]})}
   if(sn==='fut_photo'){fHmm.g.visible=false;if(photoP){photoP.visible=true;photoP.position.set(.7,1.45,.5);photoP.scale.setScalar(back(clamp(k/.5)))}Object.assign(hp,{look:[1,-.3],mouth:'o',eyes:'wide',arms:[[-20,30],[120,-30]]});autoCam(t,S,V(0,1.1,.5),3.0)}
   if(sn==='fut_kind'||sn==='fut_thanks'){fHmm.g.visible=true;fHmm.mat.opacity=1;const g=sn==='fut_thanks'?1:clamp((k-3)/2);
    boxes.forEach((b,i)=>{const on=i<Math.round(lerp(6,2,g));b.g.visible=on;b.g.position.set(1.6+(i%2)*.5,Math.floor(i/2)*.5,.5);b.g.scale.setScalar(1.5)});
    Object.assign(fp,sn==='fut_thanks'?{mouth:lip(t,'U','grin'),eyes:'happy',arms:[[-20,30],[-150,20]]}:{mouth:g>.5?'smile':'wobble',eyes:g>.5?'open':'closed',sweat:g<.5});
    Object.assign(hp,{arms:[[-20,30],[110,-30]],mouth:'smile',eyes:'open'});autoCam(t,S,V(.1,1.0,.5),3.4)}
   if(sn==='help'){fHmm.g.visible=false;pX.g.visible=true;const xs=sit(pX,.45,-1);draws.push(pX.draw(G(P(xs,{shirt:'#ffffff',shirtMark:coatMark,bubble:glassesF(-1),mouth:'smile',eyes:'open',look:[-1,0],arms:[[-20,30],[50,-90]],hand:(p1,p2)=>propClip(p2)}))));pX.mat.opacity=1;
    hp=P(sit(pHmm,-.45,1),{mouth:'flat',eyes:'open',look:[1,0],arms:[[-20,30],[20,-30]]});autoCam(t,S,V(0,.95,-.15),3.0)}
   if(fHmm.g.visible)draws.push(fHmm.draw(G(fp)))}
  if(pHmm.g.visible)draws.push(pHmm.draw(G(hp)))}
 // ================= CLASS =================
 if(set==='cls'){scene=CLS;boardDraw(sn==='cls_board'?'emotion':sn==='cls_forgive'?'exam':'title');
  const hx=.8,hz=.3;cHmmC.g.position.set(hx,0,hz);let hp={face:-1,shirt:'#ffffff',shirtMark:'',arms:[[-20,30],[20,-30]],mouth:'flat',eyes:blink(t)?'closed':'open',look:[-.6,0]};
  const tf=towards(teacher,cHmmC);let tp={face:tf,shirt:'#c8323c',bubble:glassesF(tf),mouth:'smile',eyes:'open',look:[tf,0],arms:[[-20,30],[60,-90]]};teacher.g.position.set(-2.8,0,-3.0);
  if(sn==='cls_prof'){tp=P(tp,{arms:[[-20,30],[150,-20]],mouth:lip(t,'X','smile')});autoCam(t,S,V(-1.4,1.4,-2.6),4.2,{pre:[10,-10,8,6,1,.9]})}
  else if(sn==='cls_board'){tp=P(tp,{arms:[[-20,30],[130,-10]]});setCam(orbit(V(-.5,2.0,-3.9),lerp(-10,10,u),4,lerp(4.4,3.6,ease(u))),V(-.5,2.0,-3.9),0,42)}
  else if(sn==='cls_feel'){feelL.forEach((m,i)=>{const w=wt(S.i,['Boredom','Stress','Self','failing'][i]);show(m,t>w,V(hx+Math.cos(i*1.6)*.75,1.7+(i%2)*.32,hz),back(clamp((t-w)/.3)))});Object.assign(hp,{mouth:'wobble',eyes:'wide',sweat:t>wt(S.i,'Stress')});autoCam(t,S,V(hx,1.2,hz),3.2,{pre:[-15,15,10,8,1,.9]})}
  else if(sn==='cls_stat'){Object.assign(hp,{mouth:'flat',eyes:'open'});autoCam(t,S,V(0,1.0,-.6),5.0,{pre:[-10,10,22,20,1,.95]})}
  else if(sn==='cls_cost'){costL.forEach((m,i)=>{const w=wt(S.i,['stress','sleep','health'][i]);show(m,t>w,V(hx-.85+i*.85,1.75+(i%2)*.25,hz),back(clamp((t-w)/.3)))});Object.assign(hp,{mouth:'wobble',eyes:'open',sweat:1});autoCam(t,S,V(hx,1.25,hz),3.2,{pre:[-15,10,8,6,1,.9]})}
  else if(sn==='cls_judge'){tp=P(tp,{face:1,look:[1,.4],mouth:'frown',eyes:'open',arms:[[-20,30],[90,-90]],hand:(p1,p2)=>`<rect x="${p2[0]-14}" y="${p2[1]-48}" width="40" height="52" fill="#fff" stroke="#16141b" stroke-width="4"/>`});teacher.g.position.set(-.3,0,.2);show(essayPaper,k>1.2,V(-.3,2.0,.2),back(clamp((k-1.2)/.3)));
   Object.assign(hp,{mouth:'wobble',eyes:'wide',sweat:1});autoCam(t,S,V(.25,1.1,.25),3.2)}
  else if(sn==='cls_forgive'){Object.assign(hp,{mouth:'smile',eyes:'open',arms:[[-20,30],[50,-80]],hand:(p1,p2)=>`<rect x="${p2[0]-6}" y="${p2[1]-40}" width="6" height="44" fill="#ffd23f" stroke="#16141b" stroke-width="2"/>`});heart2.g.visible=true;heart2.g.position.set(hx,1.55+Math.sin(t*3)*.04,hz);autoCam(t,S,V(0,1.0,-.4),4.6,{pre:[-15,15,20,14,1,.9]})}
  draws.push(cHmmC.draw(G(hp)),teacher.draw(G(tp)));
  students.forEach((s,i)=>{const f=towards(s.card,cHmmC);const exam=sn==='cls_forgive';let o={face:i%2?1:-1,shirt:s.c,arms:exam?[[-30,60],[50,-80]]:[[-30,60],[30,-60]],mouth:Math.floor(t*.5+i)%4?'smile':'flat',eyes:blink(t,i*.4)?'closed':'open',look:exam?[0,1]:[i%2?.4:-.4,.6]};draws.push(s.card.draw(G(o)))})}
 // ================= HQ =================
 if(set==='hq'){scene=HQ;
  const alarm=['hq_task','hq_alarm','hq_lever','hq_loop','hq_loop2','hq_tired'].includes(sn)&&!(sn==='hq_task'&&k<1.4);
  hqHemi.intensity=1.2;hqKey.intensity=1.6;HQ.background.set('#1a0f22');
  const si=alarm?(.6+.4*Math.sin(t*14)):0;sirenL.intensity=si*12;sirenL.userData.m.emissiveIntensity=.3+si*2.5;
  const pulled=['hq_relief','hq_dopa','hq_phone','hq_loop'].includes(sn)||(sn==='hq_lever'&&t>wt(S.i,'ESCAPE'));
  lever.userData.arm.rotation.z=pulled?-.9:.5;
  const scr=({hq_intro:'logo',hq_amyg:'logo',hq_mgr:'logo',hq_mgr2:'calm',hq_task:k<1.4?'essay':'threat',hq_alarm:'threat',hq_lever:'escape',hq_relief:'feed',hq_dopa:'dopa',hq_phone:'feed',hq_loop:'escape',hq_loop2:'threat',hq_tired:'volume',hq_kind:'kind'})[sn]||'logo';
  await Promise.all([screenDraw(1,scr,SCREENS[scr]),screenDraw(0,alarm?'danger':'essay',alarm?SCREENS.danger:SCREENS.essay),screenDraw(2,pulled?'feed':'dopa0',pulled?SCREENS.feed:SCREENS.logo)]);
  const fA=towards(amyg,mgr),fM=towards(mgr,amyg),fL=towards(lib,mgr);amyg.g.position.set(-1.35,0,-.9);
  let ao={face:fA,shirt:'#e2453c',bubble:siren(alarm),mouth:alarm?lip(t,'A','o'):'smile',eyes:alarm?'wide':blink(t)?'closed':'open',look:[fA*.7,0],arms:alarm?[[-130+Math.sin(t*16)*15,-20],[130+Math.sin(t*15)*15,20]]:[[-20,30],[20,-30]]};
  let mo={face:fM,shirt:'#2f6fd6',shirtMark:tieMark,bubble:glassesF(fM),mouth:lip(t,'M','smile'),eyes:blink(t,1)?'closed':'open',look:[fM*.7,0],arms:[[-20,30],[40,-90]],hand:(p1,p2)=>propMug(p2)};
  let lo={face:fL,shirt:'#7a5cc8',bubble:glassesF(fL),mouth:'smile',eyes:blink(t,2)?'closed':'open',look:[fL*.5,0],arms:[[-20,40],[50,-80]],hand:(p1,p2)=>propFiles(p2)};
  if(sn==='hq_lever'){const et=wt(S.i,'ESCAPE');ao.arms=t<et?[[-20,30],[lerp(20,150,clamp(k/1.2)),-20]]:[[-20,30],[90,-30]];ao.face=-1;ao.mouth=t>et?'grin':'o'}
  if(['hq_relief','hq_dopa','hq_phone'].includes(sn)){Object.assign(ao,{mouth:'grin',eyes:'happy',arms:[[-150,-20],[150,20]],hand:sn==='hq_phone'?(p1,p2)=>propPhone(p2):null});Object.assign(mo,{mouth:'frown',eyes:'open',hand:null,arms:[[-30,40],[-20,-150]],frontArm:0})}
  if(sn==='hq_mgr2')mo.arms=[[-20,30],[150,-10]],mo.hand=null;
  if(sn==='hq_tired'){Object.assign(mo,{arms:[[-20,30],[120,-10]],hand:null,mouth:'o',eyes:'open',sweat:1,tilt:-6})}
  if(sn==='hq_loop'||sn==='hq_loop2'){ao.arms=[[-20,30],[90,-30]];Object.assign(mo,{mouth:'frown',eyes:'closed'})}
  if(sn==='hq_kind'){Object.assign(ao,{mouth:'smile',eyes:'happy'});Object.assign(mo,{mouth:'grin',eyes:'happy',arms:[[-20,30],[130,-20]],hand:null});heartIc.g.visible=false}
  draws.push(amyg.draw(G(ao)),mgr.draw(G(mo)),lib.draw(G(lo)));
  const F={hq_amyg:V(-1.35,1.0,-.9),hq_mgr:V(1.4,1.0,-.9),hq_mgr2:V(1.4,1.0,-.9),hq_alarm:V(-1.35,1.0,-.9),hq_lever:V(-1.1,1.0,-1.3),hq_relief:V(-.2,1.0,-1.0),hq_dopa:V(0,1.4,-2.0),hq_phone:V(-1.35,1.0,-.9),hq_tired:V(.1,1.0,-.9),hq_kind:V(0,1.0,-.9)}[sn]||V(0,1.35,-1.6);
  if(sn==='hq_intro'){const e=eo(u);setCam(V(0,lerp(6,1.8,e),lerp(14,4.6,e)),V(0,1.7,-1.5),lerp(.3,0,e),lerp(70,42,e));flash=1-clamp(k/.3)}
  else if(sn==='hq_alarm')setCam(orbit(F,lerp(-20,10,u),8,2.2).add(shake(t,.03)),F,Math.sin(t*9)*.03,40);
  else if(sn==='hq_task'||sn==='hq_dopa'||sn==='hq_loop'||sn==='hq_loop2')autoCam(t,S,V(0,1.9,-2.6),5.2,{pre:[-15,15,10,6,1,.85]});
  else autoCam(t,S,F,sn==='hq_relief'||sn==='hq_tired'||sn==='hq_kind'?4.2:2.8,{pre:sn==='hq_lever'?[30,10,10,8,1,.85]:undefined})}
 // ================= MOUNTAIN =================
 if(set==='mtn'){scene=MTN;flag.rotation.y=Math.sin(t*2)*.3;
  const steps=sn!=='mtn_big';stairs.forEach((s,i)=>{const a=steps?clamp((k-.4-i*.18)/.3):0;s.visible=a>0;s.scale.setScalar(Math.max(.01,back(a)))});
  let hp={face:1,mouth:'o',eyes:'wide',look:[.5,-1],arms:[[-20,30],[20,-30]]};mHmm.g.position.set(-2.6,0,.2);
  if(sn==='mtn_big'){hp.sweat=1;const e=ease(u);setCam(V(lerp(-4,-3.6,e),lerp(.9,1.2,e),lerp(3.2,4.6,e)),V(lerp(-2.4,-1,e),lerp(1.2,3.2,e),lerp(0,-2.5,e)),0,lerp(40,55,e))}
  else{const climb=sn==='mtn_climb'?clamp(k/D*1.1):0;const si=Math.floor(climb*8);const sp=stairs[Math.min(si,11)];
   if(sn==='mtn_climb'){mHmm.g.position.set(sp.position.x,sp.position.y+.06,sp.position.z+.1);hp=P(walkP(t,8),{face:1,mouth:'grin',eyes:'happy',look:[.5,-.3]})}
   else hp={face:1,mouth:'smile',eyes:'open',look:[.6,-.4],arms:[[-20,30],[130,-20]]};
   stepLbl.forEach((m,i)=>{const s=stairs[i*2+1];const a=clamp((k-.8-i*.5)/.3);show(m,steps&&a>0,V(s.position.x+.5,s.position.y+.5,s.position.z+.2),back(a)*.9)});
   const f=mHmm.g.position;setCam(orbit(V(f.x+.4,f.y+1.0,f.z-.3),lerp(-35,-15,u),lerp(10,16,u),4.2),V(f.x+.6,f.y+1.0,f.z-.4),0,44)}
  draws.push(mHmm.draw(G(hp)))}
 // ================= TITLE-STYLE =================
 if(scene===TIT){
  qms.forEach(g=>{const d=g.userData;const a=d.a+t*d.sp;g.position.set(Math.cos(a)*d.r,1.3+Math.sin(a)*d.r*.75,d.z+((t*2)%3));g.rotation.y=t*.8+d.s;g.rotation.x=Math.sin(t+d.s)*.4});
  rings.forEach((r,i)=>{r.rotation.z=t*.2*(i%2?1:-1)});
  let hp={arms:[[-12,10],[22,-160]],frontArm:1,look:[.4,-1],mouth:'smile',eyes:blink(t)?'closed':'open',head:{rot:-6}};
  if(sn==='tricks'||/_title$/.test(sn)||sn==='dis_intro'||sn==='reasons')hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,-.5]};
  if(sn==='notice')hp={arms:[[-20,30],[150,-20]],mouth:'smile',eyes:'open',look:[.4,-.4]};
  if(sn==='dis_quote')hp={arms:[[-150,-25],[150,25]],mouth:'wobble',eyes:'wide',look:[1,-.2],sweat:1};
  if(sn==='outro')hp={arms:[[-20,30],[128,-8]],mouth:'grin',eyes:'open',look:[.8,-.2]};
  if(sn==='outro2'){const yt=wt(S.i,'wait');hp=t>yt?{arms:[[-20,30],[-10,-150]],frontArm:0,mouth:'smile',eyes:'open',look:[0,0]}:{arms:[[-20,30],[128,-8]],mouth:'smile',eyes:'open',look:[0,0]}}
  hmmT.face();draws.push(hmmT.draw(G(hp)));
  if(sn==='title'){const e=eo(clamp(k/3.5));setCam(orbit(V(0,.9,0),lerp(-70,10,e),lerp(-8,14,e),lerp(6.5,3.6,e)),V(0,lerp(.6,1.05,e),0),lerp(-.15,0,e),44);titleA=clamp((k-1.0)/.3);if(k<.25)flash=1-k/.25}
  else if(['recap','recap2','outro','outro2','dis_quote'].includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),sn==='dis_quote'?3.0:3.6),V(sn==='dis_quote'?-.9:-1.2,sn==='dis_quote'?1.25:1.2,0),0,44);
  else autoCam(t,S,V(0,.9,0),3.6,{pre:[[-60,-20,-6,10,1.6,1.05],[40,0,20,10,1.4,1.0],[-20,30,4,14,1.2,.95],[70,20,10,6,1.5,1.0]][S.i%4]})}
 // ================= overlays =================
 $('flash').style.background='#fff';$('flash').style.opacity=clamp(flash).toFixed(3);$('c').style.filter=filt;
 $('stamp').style.opacity=0;$('meter').style.opacity=0;$('rec').style.opacity=0;
 const ti=$('title');ti.style.opacity=titleA>0?1:0;if(titleA>0){const kk=t-S.t0-1.0;ti.querySelectorAll('.s').forEach((s,i)=>{const a=clamp((kk-i*.12)/.25);s.style.opacity=a;s.style.transform=`scale(${lerp(.3,1,back(a))}) translateY(${(1-a)*30}px)`})}
 LAPO.style.opacity=lapO;
 const bn=$('banner');const ex=S.ex||{};
 if(ex.banner){const dur=Math.min(2.6,D);const a=clamp(k/.25)*(1-clamp((k-dur+.3)/.3));bn.querySelector('.k').textContent=ex.banner[0];bn.querySelector('.v').textContent=ex.banner[1];bn.style.opacity=a;bn.style.transform=`translate(-50%,-50%) scale(${lerp(.6,1,back(clamp(k/.35))).toFixed(3)})`;
  $('c').style.filter=`blur(${(6*a).toFixed(1)}px) brightness(${(1-.35*a).toFixed(2)})`;LAPO.style.opacity=lapO*(1-a)}else bn.style.opacity=0;
 const cr=$('corner');if(ex.corner){cr.textContent=ex.corner;const prevSame=L[S.i-1]&&L[S.i-1].ex&&L[S.i-1].ex.corner===ex.corner;cr.style.opacity=prevSame?1:clamp(k/.3);cr.style.transform=`translateX(${prevSame?0:lerp(-40,0,eo(clamp(k/.3)))}px)`}else cr.style.opacity=0;
 const sb=$('stat');if(sn==='cls_stat'){sb.style.opacity=1;const r1=$('st1'),r2=$('st2');r1.querySelector('.lb').textContent='ADULTS';r2.querySelector('.lb').textContent='STUDENTS';
  const w1=wt(S.i,'adults'),w2=wt(S.i,'students');const g1=clamp((t-w1+.6)/1.0),g2=clamp((t-w2+.3)/1.0);
  r1.style.opacity=clamp((t-w1+.9)/.3);r1.querySelector('.ff').style.width=(20*eo(g1))+'%';r1.querySelector('.pc').textContent=Math.round(20*eo(g1))+'%';
  r2.style.opacity=clamp((t-w2+.5)/.3);r2.querySelector('.ff').style.width=(80*eo(g2))+'%';r2.querySelector('.pc').textContent=(g2>=1?'80%+':Math.round(80*eo(g2))+'%')}else sb.style.opacity=0;
 const rc=$('recap');if(sn==='recap'||sn==='recap2'){const items=sn==='recap'?[['NOT LAZINESS','laziness'],['RUNNING FROM A BAD FEELING','feeling'],['HOOKED ON RELIEF','hooked'],['DUMPED ON FUTURE YOU','future']]:[['START FOR 2 MINUTES','two'],['MAKE THE STEP TINY','tiny'],['FORGIVE YOURSELF','Forgive'],['ADD FRICTION','friction']];
  const key=items.map(x=>x[0]).join();if(rc.dataset.k!==key){rc.dataset.k=key;rc.innerHTML=items.map(([x],i)=>`<div class="it"><b>${sn==='recap2'?i+1:'✓'}</b>${x}</div>`).join('')}
  rc.style.opacity=1;rc.style.left='62%';rc.style.width='1100px';rc.querySelectorAll('.it').forEach((el,i)=>{el.style.fontSize='44px';const w=wt(S.i,items[i][1]);const a=clamp((t-w+.2)/.3);el.style.opacity=a;el.style.transform=`translateX(${(1-eo(a))*-80}px)`})}else rc.style.opacity=0;
 const sbb=$('subs2');if(sn==='outro'){const a=clamp(k/.4);sbb.style.opacity=a;const cl=k>2.2;sbb.querySelector('.btn').className='btn'+(cl?' on':'');sbb.querySelector('.btn').innerHTML=cl?'✓ SUBSCRIBED':'🔔 SUBSCRIBE';
  const cu=sbb.querySelector('.cur');cu.style.left=lerp(600,330,eo(clamp((k-.6)/1.4)))+'px';cu.style.top=lerp(260,70,eo(clamp((k-.6)/1.4)))+'px';sbb.style.transform=`translateX(-50%) scale(${k>2.1&&k<2.35?.94:1})`}else sbb.style.opacity=0;
 const lpE=$('loop');if(sn==='hq_loop2'){lpE.style.opacity=clamp(k/.3);$('c').style.filter='blur(4px) brightness(.55)';lpE.querySelectorAll('.ln').forEach((el,i)=>{const w=wt(S.i,LOOPW[i]);const on=t>=w-.05;const act=on&&(i===4||t<wt(S.i,LOOPW[i+1]||'zz')-.05);el.style.background=act?'#ffd23f':on?'#fff':'#777';el.style.transform=`translate(-50%,-50%) scale(${act?1.15:1})`});
  lpE.querySelector('svg').style.transform=`rotate(${t*30}deg)`}else lpE.style.opacity=0;
 const b3=$('big3');if(sn==='tricks'){b3.style.background='none';b3.style.padding='0';b3.style.left='0';b3.style.right='0';b3.style.textAlign='center';const w=wt(S.i,'4');const a=clamp((t-w)/.25);b3.style.opacity=a;b3.textContent='4 TRICKS';b3.style.fontSize='220px';b3.style.transform=`scale(${lerp(.4,1,back(a)).toFixed(3)})`;b3.style.top='170px'}
 else if(sn==='dis_quote'){b3.style.opacity=clamp((k-.3)/.4);b3.innerHTML='"I love deadlines.<br>I love the <span style=\'color:#ff8fc4\'>whooshing</span> noise<br>they make as they go by."<div style="font-size:40px;color:#fff;margin-top:20px">— Douglas Adams</div>';b3.style.fontSize='74px';b3.style.top='120px';b3.style.left='560px';b3.style.right='40px';b3.style.textAlign='left';b3.style.transform='none';b3.style.background='rgba(10,12,30,.82)';b3.style.padding='30px 40px';b3.style.borderRadius='24px'}
 else if(sn==='outro2'){b3.style.background='none';b3.style.padding='0';b3.style.opacity=clamp((k-1.8)/.4);b3.textContent='THANKS FOR WATCHING';b3.style.fontSize='110px';b3.style.top='160px';b3.style.left='0';b3.style.right='0';b3.style.textAlign='center';b3.style.transform='none'}
 else{b3.style.opacity=0;b3.style.background='none';b3.style.padding='0';b3.style.left='0';b3.style.right='0';b3.style.textAlign='center'}
 subs(t);
 CARDS.forEach(c=>c.face());BB.forEach(o=>o.quaternion.copy(cam.quaternion));
 await Promise.all(draws);
 ren.render(scene,cam);
};
await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');
await window.frame(0);
document.body.dataset.ready=1;
