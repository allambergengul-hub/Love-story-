// =================== EPISODE 3: Dunning-Kruger (sets + frame), appended after ep1/ep2 sets ===================
Object.assign(TAG,{R:['REX','#e2453c'],W:['THE ROBBER','#6b7a99'],A:['AMYGDALA','#e2453c']});
const hmmD=new Card(BED,1.6);
const shades=(C)=>`<rect x="${C[0]-34}" y="${C[1]-26}" width="30" height="18" rx="6" fill="#16141b"/><rect x="${C[0]+2}" y="${C[1]-26}" width="30" height="18" rx="6" fill="#16141b"/><path d="M${C[0]-4} ${C[1]-20} h6" stroke="#16141b" stroke-width="4"/>`;
const capMark=(C)=>`<path d="M${C[0]-48} ${C[1]-52} q48 -46 96 0 z" fill="#2b2b33" stroke="${K}" stroke-width="4"/><path d="M${C[0]+40} ${C[1]-54} h40" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`;
const beard=(C)=>`<path d="M${C[0]-46} ${C[1]+2} q46 90 92 0 q-10 30 -46 34 q-36 -4 -46 -34z" fill="#e8e4dc" stroke="${K}" stroke-width="4"/>`;
const togaMark=`<path d="M-26 -250 L26 -170 M-26 -220 L18 -150" stroke="#c9a45c" stroke-width="7"/>`;
const shine=(C)=>`<g fill="#ffe14d" stroke="${K}" stroke-width="2"><path d="M${C[0]-48} ${C[1]-30} l6 -14 l6 14 l-6 14z"/><path d="M${C[0]+46} ${C[1]+8} l5 -11 l5 11 l-5 11z"/></g>`;
const propBag=(p)=>`<g transform="translate(${p[0]} ${p[1]})"><path d="M-26 -4 q-6 50 26 52 q32 -2 26 -52 q-10 -14 -26 -14 q-16 0 -26 14z" fill="#c9b07a" stroke="${K}" stroke-width="4"/><text x="0" y="36" font-family="Mont" font-weight="900" font-size="30" text-anchor="middle" fill="#2e7d32">$</text></g>`;
const propLemon=(p)=>`<g transform="translate(${p[0]} ${p[1]-10})"><ellipse rx="24" ry="17" fill="#ffe14d" stroke="${K}" stroke-width="4"/><path d="M22 -2 l8 -3" stroke="${K}" stroke-width="4"/></g>`;
const propCam=(p,flash)=>`<g transform="translate(${p[0]} ${p[1]-18})"><rect x="-26" y="-20" width="52" height="38" rx="6" fill="#f4f1ea" stroke="${K}" stroke-width="4"/><circle cx="4" cy="0" r="11" fill="#2b2b33"/>${flash?`<circle cx="4" cy="0" r="60" fill="#fff" opacity=".85"/>`:''}</g>`;
function propGuitar(p1,p2){const a=Math.atan2(p1[1]-p2[1],p1[0]-p2[0])*180/Math.PI;const L=Math.hypot(p1[0]-p2[0],p1[1]-p2[1]);
 return `<g transform="translate(${p2[0]} ${p2[1]}) rotate(${a})"><rect x="10" y="-6" width="${L+30}" height="12" fill="#6b4c33" stroke="${K}" stroke-width="4"/><rect x="${L+30}" y="-10" width="26" height="20" rx="4" fill="#4a3424" stroke="${K}" stroke-width="4"/>
 <ellipse cx="-14" cy="0" rx="42" ry="34" fill="#e2453c" stroke="${K}" stroke-width="5"/><ellipse cx="22" cy="0" rx="30" ry="26" fill="#e2453c" stroke="${K}" stroke-width="5"/><circle cx="14" cy="0" r="10" fill="#2b2b33"/><path d="M-30 -3 H${L+40} M-30 3 H${L+40}" stroke="#eee" stroke-width="1.5"/></g>`}

// ---------- BANK + police room ----------
const BANK=new THREE.Scene();let tvScr,bankCamLed;{const sc=BANK;const R=RS(113);
 sc.background=new THREE.Color('#e9e2d4');sc.fog=new THREE.Fog('#e9e2d4',10,24);
 const mar=ctex(256,256,(c,w,h)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=(x+y)%2?'#efe9de':'#d9d0c0';c.fillRect(x*64,y*64,64,64)}});mar.wrapS=mar.wrapT=THREE.RepeatWrapping;mar.repeat.set(8,8);
 add(sc,new THREE.PlaneGeometry(18,14),std('#fff',{map:mar,roughness:.35}),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.PlaneGeometry(14,6),std('#cdbb98'),0,3,-3.4,{cast:false});
 add(sc,new THREE.PlaneGeometry(14,6),std('#cdbb98'),-4.6,3,0,{r:[0,Math.PI/2,0],cast:false});
 for(const x of [-3.6,-1.2,1.2,3.6])add(sc,new THREE.CylinderGeometry(.22,.26,4,20),std('#f4efe4'),x,2,-3.1);
 const sign=ctex(1024,200,(c,w,h)=>{c.fillStyle='#1f3b5c';c.fillRect(0,0,w,h);c.fillStyle='#e8c76a';c.font='900 110px Mont';c.textAlign='center';c.fillText('CITY BANK',w/2,140)});
 add(sc,new THREE.PlaneGeometry(3.6,.7),new THREE.MeshBasicMaterial({map:sign}),0,3.05,-3.38,{cast:false});
 add(sc,rbox(5,1.05,.7,.04),std('#6b4c33'),0,.52,-1.9);add(sc,rbox(5.1,.06,.8,.02),std('#3a2c22'),0,1.07,-1.9);
 for(let i=0;i<4;i++)add(sc,new THREE.PlaneGeometry(1.15,.8),std('#bfe3ff',{transparent:true,opacity:.28,roughness:.1}),-1.8+i*1.2,1.5,-1.6,{cast:false});
 add(sc,rbox(.9,.04,.5,.01),std('#2e7d32'),.4,1.09,-1.95);
 // security camera
 const cg=new THREE.Group();cg.position.set(-3.6,3.0,-2.6);sc.add(cg);add(sc,rbox(.5,.22,.22,.04),std('#ddd'),0,0,0,{to:cg});add(sc,new THREE.CylinderGeometry(.06,.06,.08,12),std('#222'),.28,0,0,{to:cg,r:[0,0,Math.PI/2]});
 bankCamLed=new THREE.Mesh(new THREE.SphereGeometry(.03,8,8),new THREE.MeshBasicMaterial({color:'#ff2020'}));bankCamLed.position.set(-.1,.08,.12);cg.add(bankCamLed);cg.rotation.set(0,-.7,-.35);BANK.userData.cam=cg;
 for(const [x,z] of [[-4,1.5],[4,1.2]]){add(sc,new THREE.CylinderGeometry(.22,.17,.4,20),std('#c8673d'),x,.2,z);for(let i=0;i<6;i++)add(sc,new THREE.SphereGeometry(.22+R()*.1,14,10),std('#4f9d55'),x+(R()-.5)*.4,.55+R()*.6,z+(R()-.5)*.4)}
 const sun=new THREE.DirectionalLight('#fff0d0',2.4);sun.position.set(3,7,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sc.add(sun);
 sc.add(new THREE.HemisphereLight('#fff4e0','#a08060',1.6));
 // police room at x=12
 add(sc,new THREE.PlaneGeometry(6,6),std('#2b2f3a'),12,0,0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.PlaneGeometry(6,4),std('#3d4454'),12,2,-2.2,{cast:false});
 add(sc,rbox(2.2,.08,1,.02),std('#5a4636'),12,.8,-1.2);for(const [dx,dz] of [[-1,-.4],[1,-.4],[-1,.4],[1,.4]])add(sc,rbox(.06,.8,.06,.01),std('#333'),12+dx,.4,-1.2+dz);
 add(sc,rbox(1.3,.85,.12,.03),std('#111'),12,1.35,-1.5);
 const c=document.createElement('canvas');c.width=640;c.height=420;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1.18,.76),new THREE.MeshBasicMaterial({map:t}));m.position.set(12,1.35,-1.43);sc.add(m);tvScr={c,x:c.getContext('2d'),t,key:''};
 const tl=new THREE.PointLight('#9fc8ff',2.5,4,1.5);tl.position.set(12,1.4,-.8);sc.add(tl);
 const lamp=new THREE.PointLight('#ffd08a',1.6,5,1.5);lamp.position.set(12.5,2.6,.5);sc.add(lamp);
}
const robber=new Card(BANK,1.6),teller=new Card(BANK,1.55),cop=new Card(BANK,1.65),robber2=new Card(BANK,1.6);
const tvP=(async()=>{const im=await svgImg(`<rect width="640" height="420" fill="#556"/>`+GUY({x:320,y:400,s:.7,shirt:'#6b7a99',mouth:'grin',eyes:'happy',arms:[[-20,30],[150,-20]],shadow:false}),'0 0 640 420',640,420);
 const x=tvScr.x;x.drawImage(im,0,0);x.fillStyle='rgba(255,255,255,.06)';for(let y=0;y<420;y+=4)x.fillRect(0,y,640,2);x.fillStyle='#fff';x.font='bold 30px monospace';x.fillText('CAM 2   01-06-95  14:02',20,40);x.fillStyle='#ff3030';x.beginPath();x.arc(610,30,10,0,7);x.fill();tvScr.t.needsUpdate=true})();
const lemonL=label3(BED,'INVISIBLE INK = INVISIBLE FACE?',{col:'#16141b',bg:'#ffe14d',fs:58,W:1.5,w:1024,h:150});
const photoL3=label3(BED,'NO FACE = INVISIBLE ✓',{col:'#fff',bg:'#2e7d32',fs:64,W:1.3,w:1024,h:150});
// newspaper overlay
const news=document.createElement('div');news.style.cssText='position:absolute;left:50%;top:120px;width:900px;margin-left:-450px;background:#f4efe2;color:#16141b;padding:30px 44px;border-radius:6px;box-shadow:0 30px 70px rgba(0,0,0,.55);font-family:Mont;opacity:0;transform:rotate(-2deg)';
news.innerHTML='<div style="font-size:26px;letter-spacing:6px;border-bottom:4px solid #16141b;padding-bottom:10px;text-align:center;font-weight:900">THE DAILY NEWS · 1995</div><div style="font-size:70px;font-weight:900;line-height:1.05;margin-top:22px">MAN ROBS BANKS WITH LEMON JUICE ON FACE</div><div style="font-size:30px;margin-top:16px;color:#555">"I thought it made me invisible," suspect tells police</div>';
document.body.insertBefore(news,$('sub'));

// ---------- Rex ----------
const rexP=new Card(PRK,1.6),rexC=new Card(CAFE,1.9);
const qmsR=[0,1,2,3,4,5].map(()=>iconCard(PRK,'qm',.45));
const unkL=label3(PRK,'UNKNOWN UNKNOWNS',{col:'#fff',bg:'#7a5cc8',fs:80,W:1.4,w:1024,h:170});
const easyL=label3(PRK,'"EASY!"',{col:'#16141b',bg:'#ffd23f',fs:110,W:.9,w:768,h:200});
const saltL=label3(CAFE,'TOO MUCH SALT',{col:'#fff',bg:'#e2453c',fs:80,W:1.1,w:1024,h:170});

// ---------- room: guitar ----------
const notes3=[0,1,2,3].map(i=>label3(BED,['♪','♫','♪','♬'][i],{col:['#ffd23f','#ff8fc4','#7ad3ff','#9be37a'][i],fs:200,sw:14,W:.35,w:256,h:256}));
const sheetL=label3(BED,'SCALES · TIMING · THEORY · BARRE CHORDS',{col:'#fff',bg:'#2f6fd6',fs:52,W:1.9,w:1280,h:140});
const famousL=label3(BED,'FAMOUS BY FRIDAY ★',{col:'#16141b',bg:'#ffd23f',fs:80,W:1.3,w:1024,h:170});
LAP.pred=(a,b)=>x=>{x.fillStyle='#16141b';x.fillRect(0,0,1024,680);x.textAlign='center';x.font='700 54px Mont';x.fillStyle='#9aa';x.fillText('MY GUESS',280,180);x.fillText('REAL SCORE',744,180);
 x.font='900 190px Mont';x.fillStyle='#ffd23f';x.fillText(a,280,400);if(b){x.fillStyle=b<60?'#e2453c':'#9be37a';x.fillText(b,744,400)}x.font='700 40px Mont';x.fillStyle='#fff';x.fillText('MATH QUIZ',512,580);x.textAlign='left'};

// ---------- graph overlay ----------
const GP='M60 500 C 120 60, 200 50, 260 190 S 360 520, 460 470 S 800 210, 960 150';
const gr=document.createElement('div');gr.id='graph';gr.style.cssText='position:absolute;left:50%;top:90px;width:1100px;height:640px;margin-left:-550px;opacity:0;transform-origin:100% 0';
gr.innerHTML=`<svg width="1100" height="640" viewBox="-40 -20 1100 640" style="position:absolute;inset:0;overflow:visible"><rect x="-40" y="-20" width="1100" height="640" rx="30" fill="rgba(10,14,34,.82)"/>
<path d="M40 20 V540 H1000" fill="none" stroke="#fff" stroke-width="6"/><text x="10" y="300" transform="rotate(-90 10 300)" font-family="Pop" font-weight="800" font-size="34" fill="#fff" text-anchor="middle">CONFIDENCE</text><text x="520" y="590" font-family="Pop" font-weight="800" font-size="34" fill="#fff" text-anchor="middle">KNOWLEDGE</text>
<path id="gpath" d="${GP}" fill="none" stroke="#ffd23f" stroke-width="12" stroke-linecap="round"/>
<g class="gl" data-k="0"><text x="200" y="30" font-family="Pop" font-weight="800" font-size="34" fill="#ff8fc4" text-anchor="middle">PEAK OF MOUNT STUPID</text></g>
<g class="gl" data-k="1"><text x="440" y="525" font-family="Pop" font-weight="800" font-size="34" fill="#7ad3ff" text-anchor="middle">VALLEY OF DESPAIR</text></g>
<g class="gl" data-k="2"><text x="790" y="150" font-family="Pop" font-weight="800" font-size="34" fill="#9be37a" text-anchor="middle">SLOPE OF</text><text x="790" y="190" font-family="Pop" font-weight="800" font-size="34" fill="#9be37a" text-anchor="middle">ENLIGHTENMENT</text></g>
<circle id="gdot" r="22" fill="#fff" stroke="#16141b" stroke-width="6"/>
<g id="gmeme" transform="translate(720 420) rotate(-12)"><rect x="-200" y="-50" width="400" height="90" rx="12" fill="none" stroke="#e2453c" stroke-width="8"/><text x="0" y="16" font-family="Mont" font-weight="900" font-size="48" fill="#e2453c" text-anchor="middle">INTERNET MEME</text></g></svg>`;
document.body.insertBefore(gr,$('sub'));
// circle-of-knowledge overlay
const ck=document.createElement('div');ck.style.cssText='position:absolute;inset:0;opacity:0';
ck.innerHTML=`<svg width="1920" height="1080" style="position:absolute;inset:0"><circle id="ckc" cx="1180" cy="520" r="150" fill="#2f6fd6" stroke="#ffd23f" stroke-width="14"/><text id="ckt" x="1180" y="535" font-family="Pop" font-weight="800" font-size="34" fill="#fff" text-anchor="middle">WHAT YOU KNOW</text>
<text x="1180" y="120" font-family="Pop" font-weight="800" font-size="48" fill="#fff" text-anchor="middle">WHAT YOU DON'T KNOW</text>${[...Array(18)].map((_,i)=>{const a=i/18*Math.PI*2;return `<text x="${1180+Math.cos(a)*430}" y="${540+Math.sin(a)*380}" font-family="Mont" font-weight="900" font-size="64" fill="rgba(255,255,255,.35)" text-anchor="middle">?</text>`}).join('')}
<text id="cke" x="1180" y="1010" font-family="Pop" font-weight="800" font-size="40" fill="#ffd23f" text-anchor="middle">EDGE = WHAT YOU KNOW YOU DON'T KNOW</text></svg>`;
document.body.insertBefore(ck,$('sub'));
// zipper rating overlay
const zr=document.createElement('div');zr.style.cssText='position:absolute;left:880px;top:180px;width:960px;opacity:0;background:rgba(10,14,34,.85);border-radius:30px;padding:40px;font-family:Pop;color:#fff;text-align:center';
zr.innerHTML=`<svg width="200" height="220" viewBox="-100 -110 200 220"><rect x="-14" y="-100" width="28" height="200" fill="#c0c4cc"/>${[...Array(10)].map((_,i)=>`<rect x="${i%2?-30:4}" y="${-96+i*18}" width="26" height="12" rx="3" fill="#8a8f9a"/>`).join('')}<rect x="-30" y="-10" width="60" height="44" rx="8" fill="#ffd23f" stroke="#16141b" stroke-width="5"/></svg>
<div style="font-size:46px;font-weight:800;margin:10px 0 24px">HOW WELL DO YOU UNDERSTAND ZIPPERS?</div><div id="zrs" style="display:flex;gap:12px;justify-content:center">${[...Array(10)].map((_,i)=>`<div style="width:66px;height:66px;border-radius:50%;background:#333a55;font-size:34px;font-weight:800;line-height:66px">${i+1}</div>`).join('')}</div><div id="zrl" style="font-size:38px;margin-top:22px;color:#ffd23f;font-weight:800"></div>`;
document.body.insertBefore(zr,$('sub'));
function zrSet(v,lbl){zr.querySelectorAll('#zrs div').forEach((d,i)=>{d.style.background=i+1===v?'#ffd23f':'#333a55';d.style.color=i+1===v?'#16141b':'#fff';d.style.transform=i+1===v?'scale(1.25)':'none'});zr.querySelector('#zrl').textContent=lbl}

// ---------- title scene extras ----------
const socr=new Card(TIT,1.6);
const hatL=[['EXPERT: MEDICINE','#9be37a'],['BEGINNER: CARS','#ff8fc4'],['EXPERT: CODE','#9be37a'],['BEGINNER: COOKING','#ff8fc4']].map(([t,c])=>label3(TIT,t,{col:'#16141b',bg:c,fs:60,W:1.6,w:1024,h:150}));
const mirL=['COACHES','EDITORS','REVIEWS'].map(t=>label3(TIT,t,{col:'#16141b',bg:'#fff',fs:80,W:1.3,w:768,h:170}));
const idkL=label3(CLS,"I DON'T KNOW",{col:'#16141b',bg:'#ffd23f',fs:90,W:1.0,w:768,h:180});
const impL=label3(CLS,'AM I GOOD ENOUGH?',{col:'#fff',bg:'#7a5cc8',fs:70,W:1.1,w:1024,h:170});
const redL=label3(CLS,'✗ ✗ ✗  FIX THIS',{col:'#fff',bg:'#e2453c',fs:70,W:1.0,w:1024,h:170});
const humL=label3(CLS,'',{});CLS.remove(humL);
Object.assign(SCREENS,{genius:x=>{scrText(x,[['GENIUS: 100%',110,'#9be37a',290],['errors: hidden',50,'#fff',390]])},nocheck:x=>{x.fillStyle='#5a0010';x.fillRect(0,0,1024,600);scrText(x,[['DO NOT CHECK',100,'#ffd23f',330]])},ego:x=>{scrText(x,[['EGO SHIELD: ON',90,'#7ad3ff',320]])}});
function board3(key){if(board.key===key)return;board.key=key;const x=board.x;x.fillStyle='#fbfbf8';x.fillRect(0,0,1024,512);x.strokeStyle='#8a5a3a';x.lineWidth=24;x.strokeRect(0,0,1024,512);x.textAlign='center';
 if(key==='dk'){x.fillStyle='#2f6fd6';x.font='900 72px Mont';x.fillText('DUNNING & KRUGER',512,200);x.fillStyle='#e2453c';x.font='700 50px Mont';x.fillText('Cornell, 1999',512,300)}
 if(key==='test'){x.font='900 80px Mont';[['LOGIC','#2f6fd6'],['GRAMMAR','#2e9e6b'],['HUMOR','#e2453c']].forEach(([t,c],i)=>{x.fillStyle=c;x.fillText(t,512,140+i*120)})}
 if(key==='curse'){x.fillStyle='#16141b';x.font='900 56px Mont';x.fillText('SKILL TO DO IT',512,160);x.fillStyle='#e2453c';x.font='900 90px Mont';x.fillText('=',512,270);x.fillStyle='#16141b';x.font='900 56px Mont';x.fillText('SKILL TO JUDGE IT',512,370)}
 if(key==='gram'){x.fillStyle='#16141b';x.font='700 58px Mont';x.fillText('"Me and him goes',512,200);x.fillText('to there house."',512,290);x.fillStyle='#2e9e6b';x.font='900 60px Mont';x.fillText('PERFECT! ✓',512,410)}
 if(key==='exam'){x.fillStyle='#2f6fd6';x.font='900 90px Mont';x.fillText('ESSAY REVIEW',512,250)}
 board.t.needsUpdate=true}

// title text
$('title').innerHTML=`<span class="l"><span class="s">WHY</span> <span class="s">STUPID</span> <span class="s">PEOPLE</span></span><span class="l"><span class="s">THINK</span> <span class="s">THEY'RE</span> <span class="s r">SMART</span></span><span class="sm"><span class="s">THE DUNNING-KRUGER EFFECT</span></span>`;
$('title').querySelectorAll('.l').forEach(e=>e.style.fontSize='92px');

// =================== FRAME ===================
window.frame=async function(t){await bigPanelP;await arcPanelP;await pbP;await hqMemP;await bwP;await Promise.all(ICONP);await photoPr;await tvP;
 if(!cafeImg){const tx=await memTex('cafe');cafeImg=tx.image}
 const S=shotAt(t);const sn=S.shot;const k=t-S.t0,D=S.t1-S.t0,u=k/D;let scene=TIT;const draws=[];let flash=0,filt='none',titleA=0,lapO=0;
 [danger,hqStampP,folder,extraL,nameL,bedOld,bedWord,savedL,autoL,arcStampL,yearL,todayL,sc1,sc2,zeroL,doneL,lazyL,notL,perfectL,yawnZ,scanL,essayPaper,...arcPlus,...stepLbl,...feelL,...costL,
  lemonL,photoL3,unkL,easyL,saltL,...notes3,sheetL,famousL,...hatL,...mirL,idkL,impL,redL].forEach(m=>m.visible=false);
 [heartIc,dogC,doorQ,heart2,phoneI,capI,qmI,phoneJail,clothBox,...shuffle,...lunchIcons,...notif,...socks,...notifs,...boxes,...qmsR].forEach(c=>c.g.visible=false);
 pedBubbles.forEach(b=>b.visible=false);if(hqMem)hqMem.visible=false;if(bigWorry)bigWorry.visible=false;if(photoP)photoP.visible=false;
 hqZ.forEach(z=>z.visible=false);papers.forEach(p=>p.visible=false);ring.forEach(p=>p.visible=false);zz.forEach(z=>z.visible=false);balls.forEach(b=>b.visible=false);
 brain.g.visible=false;glowHead.material.opacity=0;bspot.intensity=0;cone.material.opacity=0;phoneL.intensity=0;clsSpot.intensity=0;clsCone.material.opacity=0;pX.g.visible=false;pY.g.visible=false;lazy.g.visible=false;fHmm.g.visible=false;
 hmmSit.g.visible=false;hmmLie.g.visible=false;hmmD.g.visible=false;phoneGlow.intensity=0;socr.g.visible=false;rexP.g.visible=false;pBo.g.visible=false;
 const set=sn.split('_')[0];let gDot=-1,gMini=false,ckA=0,zrA=0,newsA=0;
 // ================= BANK =================
 if(['bank_walk','bank_cam','bank_tv','bank_juice','bank_dunning'].includes(sn)){scene=BANK;
  bankCamLed.material.color.set(Math.floor(t*2)%2?'#ff2020':'#550000');
  const rb={face:-1,shirt:'#6b7a99',mouth:'grin',eyes:blink(t)?'closed':'open',look:[-1,0],bubble:shine,arms:[[-20,30],[90,-30]],hand:(p1,p2)=>propBag(p2)};
  if(sn==='bank_walk'||sn==='bank_cam'){const tf=towards(teller,robber);teller.g.position.set(.4,0,-2.4);
   draws.push(teller.draw(G({face:tf,shirt:'#2f6fd6',shirtMark:tieMark,mouth:sn==='bank_cam'?'o':'flat',eyes:'wide',look:[tf,0],arms:[[-150,-20],[150,20]],sweat:1})));
   if(sn==='bank_walk'){const g=ease(clamp(k/3.2));robber.g.position.set(lerp(3.6,.6,g),0,lerp(1.2,-1.1,g));Object.assign(rb,g<1?walkP(t,8):{},{face:-1,hand:(p1,p2)=>propBag(p2)});
    const e=ease(u);setCam(orbit(V(.6,1.2,-1.2),lerp(40,10,e),lerp(14,8,e),lerp(6.5,4.2,e)),V(lerp(2,.5,e),1.1,-1.2),0,42);flash=1-clamp(k/.4)}
   else{robber.g.position.set(.6,0,-1.1);Object.assign(rb,{face:-1,look:[-1,-1],mouth:'grin',eyes:'happy',arms:[[-150,-30],[90,-30]]});
    const cp=BANK.userData.cam.position;const e=ease(u);setCam(V(cp.x+.3,cp.y-.15,cp.z+.5),V(.6,1.0,-1.1),0,lerp(46,30,e));filt='grayscale(.7) contrast(1.15)'}
   robber.g.visible=true;draws.push(robber.draw(G(rb)))}
  else{// police room
   cop.g.visible=true;cop.g.position.set(13.1,0,-.6);robber.g.position.set(11.0,0,-.5);const fc=towards(cop,robber),fr=towards(robber,cop);
   let cp={face:fc,shirt:'#1f3b5c',shirtMark:tieMark,bubble:capMark,mouth:'flat',eyes:'open',look:[fc,0],arms:[[-20,30],[120,-40]]};
   Object.assign(rb,{face:fr,look:[fr*.3,-.2],mouth:'flat',eyes:'open',arms:[[-20,30],[30,-40]],hand:null,bubble:null});
   if(sn==='bank_tv'){Object.assign(rb,{mouth:k>2?'o':'flat',eyes:k>2?'wide':'open',look:[.4,-.4]});autoCam(t,S,V(12,1.2,-.9),3.6,{pre:[-20,15,10,8,1,.9]})}
   if(sn==='bank_juice'){Object.assign(rb,{face:fr,mouth:lip(t,'W','wobble'),eyes:'wide',arms:[[-150,-25],[150,25]],sweat:1});cp.mouth='o';cp.eyes='wide';setCam(orbit(V(11.2,1.25,-.5),-25,8,2.2).add(shake(t,.006)),V(11.2,1.3,-.5),0,38)}
   if(sn==='bank_dunning'){newsA=clamp((k-.2)/.4);filt=`blur(${(5*newsA).toFixed(1)}px) brightness(.6)`;setCam(orbit(V(12,1.2,-.9),lerp(-10,10,u),10,4),V(12,1.2,-.9),0,42)}
   draws.push(cop.draw(G(cp)),robber.draw(G(rb)))}}
 // ================= ROOM (lemon, polaroid, guitar, predict) =================
 const ROOM=['bank_lemon','bank_polaroid','gtr_day1','gtr_easy','gtr_month','gtr_awful','gtr_progress','t1_desk','t1_check','end_gtr','end_h'].includes(sn);
 if(ROOM){scene=BED;roomMode(sn.startsWith('bank')?'night':(sn.startsWith('gtr_m')||sn==='gtr_awful')?'eve':sn.startsWith('t1')?'night':'day');deskLamp.intensity=1.6;
  clockDraw(sn.startsWith('bank')?'11:45':sn.startsWith('t1')?'8:00':'4:20','#ff3b4a');
  hmmD.g.visible=true;let hp={face:1,mouth:'smile',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[20,-30]]};
  if(sn.startsWith('bank')){hmmD.g.position.set(2.4,0,-.4);hp={face:1,shirt:'#6b7a99',mouth:'grin',eyes:'happy',look:[1,0],arms:[[-20,30],[20,-30]]};
   if(sn==='bank_lemon'){Object.assign(hp,{arms:[[-20,30],[30,-150]],frontArm:1,hand:(p1,p2)=>propLemon(p2),bubble:shine,eyes:'closed'});show(lemonL,k>2.5,V(2.4,2.15,-.4),back(clamp((k-2.5)/.3)));autoCam(t,S,V(2.4,1.2,-.4),2.8,{pre:[-30,10,8,6,1,.85]})}
   else{const ft=wt(S.i,'Polaroid');const fl=t>ft&&t<ft+.25;Object.assign(hp,{face:1,arms:[[-20,30],[140,-10]],hand:(p1,p2)=>propCam(p2,fl),look:[-1,0],mouth:'grin'});if(fl)flash=.6;
    show(photoL3,t>ft+.8&&t<wt(S.i,'Probably'),V(2.4,2.15,-.4),back(clamp((t-ft-.8)/.3)));
    if(t>wt(S.i,'Probably')){autoCam(t,S,V(2.4,1.2,-.4),3.0,{pre:[60,80,6,6,1,.9]})}else autoCam(t,S,V(2.4,1.2,-.4),3.0,{pre:[-40,-20,8,6,1,.9]})}}
  else if(sn.startsWith('gtr')||sn.startsWith('end')){hmmD.g.position.set(2.6,0,-.5);const strum=Math.sin(t*14)*14;
   hp=P(hp,{arms:[[-110,-40],[40+strum,-50]],hand:propGuitar});
   if(sn==='gtr_day1'){gMini=true;gDot=lerp(.02,.12,u);hp.mouth='smile';notes3.forEach((n,i)=>{const q=(k*.7+i*.25)%1;show(n,k>1,V(2.9+q*.6,1.4+q*.9,-.5+Math.sin(i)*.2),(1-q)*.9)});autoCam(t,S,V(2.6,1.0,-.5),3.2,{pre:[-30,0,10,8,1,.9]})}
   if(sn==='gtr_easy'){gMini=true;gDot=.15;Object.assign(hp,{mouth:lip(t,'H','grin'),eyes:'happy',arms:[[-150,-20],[60,-40]]});show(famousL,k>1,V(2.6,2.15,-.5),back(clamp((k-1)/.3)));autoCam(t,S,V(2.6,1.15,-.5),2.6)}
   if(sn==='gtr_month'){gMini=true;gDot=lerp(.18,.45,clamp(k/D*1.2));Object.assign(hp,{mouth:'wobble',eyes:'wide',sweat:1});show(sheetL,k>.6,V(2.6,2.15,-.5),back(clamp((k-.6)/.3)));autoCam(t,S,V(2.6,1.1,-.5),3.2,{pre:[20,-10,10,8,1,.9]})}
   if(sn==='gtr_awful'){gMini=true;gDot=.47;Object.assign(hp,{arms:[[-30,40],[-20,-150]],frontArm:0,hand:null,mouth:lip(t,'H','frown'),eyes:'closed',head:{rot:12}});autoCam(t,S,V(2.6,1.1,-.5),2.4,{pre:[-20,-30,4,4,1,.85]})}
   if(sn==='gtr_progress'){gMini=true;gDot=lerp(.47,.62,u);hp.mouth='smile';hp.eyes='open';autoCam(t,S,V(2.6,1.0,-.5),3.4)}
   if(sn==='end_gtr'){gMini=true;gDot=lerp(.7,.85,u);Object.assign(hp,{mouth:'smile',eyes:'happy'});notes3.forEach((n,i)=>{const q=(k*.6+i*.25)%1;show(n,true,V(2.9+q*.6,1.4+q*.9,-.5+Math.sin(i)*.2),(1-q)*1.1)});setCam(orbit(V(2.6,1.05,-.5),lerp(-50,10,ease(u)),lerp(16,8,u),lerp(4.5,3,ease(u))),V(2.6,1.05,-.5),0,42)}
   if(sn==='end_h'){Object.assign(hp,{mouth:lip(t,'H','smile'),eyes:'happy'});autoCam(t,S,V(2.6,1.15,-.5),2.4)}}
  else{// predict & check at the desk
   const seatY=.48-150*1.6/550+.03;hmmD.g.position.set(DX-.78,seatY,DZ);hp={face:1,legs:[[80,-80],[80,-80]],arms:[[-20,30],[40,-60]],mouth:'smile',eyes:'open',look:[1,.2]};
   const rv=sn==='t1_check';await lapDraw(rv?'pr90b':'pr90',LAP.pred('90%',rv?64:0));lapO=clamp(k/.4);if(rv)Object.assign(hp,{mouth:'o',eyes:'wide',arms:[[-150,-20],[60,-40]]});
   autoCam(t,S,V(DX-1.0,1.0,DZ),3.0,{pre:[-70,-50,10,8,1,.95]})}
  draws.push(hmmD.draw(G(hp)));if(lapO>0){LAPO.getContext('2d').drawImage(lapScr.c,0,0)}}
 // ================= CLASS =================
 if(set==='cls'||['expert','t3_teacher','t4_humble'].includes(sn)){scene=CLS;
  board3({cls_intro:'dk',cls_test:'test',cls_ask:'test',cls_curse:'curse',cls_board:'gram',t3_teacher:'exam'}[sn]||'dk');
  const hx=.8,hz=.3;cHmmC.g.position.set(hx,0,hz);let hp={face:-1,shirt:'#ffffff',shirtMark:'',arms:[[-20,30],[20,-30]],mouth:'flat',eyes:blink(t)?'closed':'open',look:[-.6,0]};
  const tf=towards(teacher,cHmmC);let tp={face:tf,shirt:'#c8323c',bubble:glassesF(tf),mouth:'smile',eyes:'open',look:[tf,0],arms:[[-20,30],[60,-90]]};teacher.g.position.set(-2.8,0,-3.0);
  let exam=false;
  if(sn==='cls_intro'){tp=P(tp,{arms:[[-20,30],[150,-20]]});autoCam(t,S,V(-1.4,1.5,-2.8),4.4,{pre:[10,-10,8,6,1,.9]})}
  else if(sn==='cls_test'||sn==='cls_ask'){exam=sn==='cls_test';if(sn==='cls_ask')tp=P(tp,{arms:[[-20,30],[150,-20]],mouth:'smile'});setCam(orbit(V(-.5,1.8,-3.0),lerp(-12,12,u),8,lerp(5.2,4.2,ease(u))),V(-.5,1.8,-3.3),0,44)}
  else if(sn==='cls_stat'){autoCam(t,S,V(0,1.0,-.6),5.0,{pre:[-10,10,22,20,1,.95]})}
  else if(sn==='cls_proud'){Object.assign(hp,{arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',shirt:'#ffd23f'});autoCam(t,S,V(hx,1.2,hz),2.8,{pre:[-20,10,8,6,1,.9]})}
  else if(sn==='cls_top'){const s=students[2]||students[0];Object.assign(hp,{mouth:'wobble',eyes:'open',sweat:1,arms:[[-30,40],[-20,-150]],frontArm:0});autoCam(t,S,V(hx,1.2,hz),3.0,{pre:[20,-10,8,6,1,.9]})}
  else if(sn==='cls_curse'){setCam(orbit(V(-.5,2.1,-3.9),lerp(-8,8,u),3,lerp(4.4,3.8,ease(u))),V(-.5,2.1,-3.9),0,42)}
  else if(sn==='cls_board'){Object.assign(hp,{mouth:'grin',eyes:'happy',arms:[[-20,30],[150,-20]],look:[-1,-.4]});setCam(orbit(V(-.3,1.9,-2.4),lerp(15,-10,u),5,lerp(4.0,3.3,ease(u))),V(-.4,1.95,-3.2),0,44)}
  else if(sn==='expert'){tp=P(tp,{face:1,mouth:'wobble',eyes:'open',sweat:1,arms:[[-30,40],[-20,-150]],frontArm:0});teacher.g.position.set(-.6,0,-1.2);show(impL,k>2.5,V(-.6,2.15,-1.2),back(clamp((k-2.5)/.3)));autoCam(t,S,V(-.6,1.2,-1.2),3.0,{pre:[-20,10,8,6,1,.9]})}
  else if(sn==='t3_teacher'){teacher.g.position.set(.0,0,.35);tp=P(tp,{face:1,look:[1,.3],mouth:lip(t,'X','smile'),arms:[[-20,30],[90,-40]],hand:(p1,p2)=>`<rect x="${p2[0]-14}" y="${p2[1]-48}" width="40" height="52" fill="#fff" stroke="#16141b" stroke-width="4"/><path d="M${p2[0]-6} ${p2[1]-36} l20 20 M${p2[0]+14} ${p2[1]-36} l-20 20" stroke="#e2453c" stroke-width="4"/>`});
   show(redL,k>1.2,V(.4,2.1,.3),back(clamp((k-1.2)/.3)));Object.assign(hp,{mouth:k>3?'smile':'flat',eyes:'open',look:[-1,0]});autoCam(t,S,V(.4,1.15,.3),3.0)}
  else if(sn==='t4_humble'){Object.assign(hp,{arms:[[-20,30],[-10,-160]],frontArm:0,mouth:'smile',eyes:'open',look:[-.6,-.2]});show(idkL,k>.6,V(hx,2.15,hz),back(clamp((k-.6)/.3)));tp=P(tp,{mouth:'grin',eyes:'happy'});autoCam(t,S,V(hx-.6,1.3,hz-.6),3.6,{pre:[-15,15,10,8,1,.9]})}
  draws.push(cHmmC.draw(G(hp)),teacher.draw(G(tp)));
  students.forEach((s,i)=>{let o={face:i%2?1:-1,shirt:s.c,arms:exam?[[-30,60],[50,-80]]:[[-30,60],[30,-60]],mouth:Math.floor(t*.5+i)%4?'smile':'flat',eyes:blink(t,i*.4)?'closed':'open',look:exam?[0,1]:[i%2?.4:-.4,.6]};
   if(sn==='cls_proud'&&i%2===0)Object.assign(o,{mouth:'grin',arms:[[-150,-20],[150,20]]});draws.push(s.card.draw(G(o)))})}
 // ================= PARK (Rex) =================
 if(set==='park'||['t2_park','t2_rex','b1','b1_ask','b1_h','b1_rex'].includes(sn)){scene=PRK;
  pHmm.g.visible=true;rexP.g.visible=true;pHmm.g.position.set(-.9,0,.6);rexP.g.position.set(.7,0,.5);
  const fh=towards(pHmm,rexP),fr=towards(rexP,pHmm);
  let hp={face:fh,mouth:'smile',eyes:blink(t)?'closed':'open',look:[fh*.8,0],arms:[[-20,30],[20,-30]]};
  let rp={face:fr,shirt:'#e2453c',bubble:shades,mouth:lip(t,'R','grin'),eyes:'open',look:[fr*.8,0],arms:[[-20,30],[80,-60]],hand:(p1,p2)=>propPhone(p2)};
  if(sn==='park_rex'){pHmm.g.visible=false;rp=P(rp,{face:1,look:[.3,.6],mouth:'smile'});autoCam(t,S,V(.7,1.0,.5),2.8,{pre:[-30,0,8,8,1,.9]});flash=1-clamp(k/.3)}
  if(sn==='park_rex2'){rp=P(rp,{arms:[[-150,-20],[60,-50]],mouth:lip(t,'R','grin')});show(easyL,t>wt(S.i,'easy'),V(.7,2.15,.5),back(clamp((t-wt(S.i,'easy'))/.3)));hp.mouth='o';autoCam(t,S,V(.4,1.1,.5),2.8,{pre:[20,0,8,6,1,.85]})}
  if(sn==='park_unk'||sn==='park_iceberg'){rp=P(rp,{mouth:'smile',hand:(p1,p2)=>propPhone(p2),look:[0,.6]});
   qmsR.forEach((q,i)=>{const a=clamp((k-.5-i*.35)/.3);q.g.visible=a>0;const ang=i/6*Math.PI*2+t*.4;q.g.position.set(.7+Math.cos(ang)*.9,1.0+Math.sin(ang*1.3)*.5,.5+Math.sin(ang)*.5);q.g.scale.setScalar(Math.max(.01,back(a)))});
   if(sn==='park_unk')show(unkL,t>wt(S.i,'unknown'),V(.7,2.25,.5),back(clamp((t-wt(S.i,'unknown'))/.3)));
   pHmm.g.visible=sn==='park_iceberg';autoCam(t,S,V(.5,1.2,.5),3.6,{pre:[-20,15,10,8,1,.9]})}
  if(sn==='t2_park'){rp=P(rp,{mouth:'smile',hand:null,arms:[[-20,30],[20,-30]]});hp=P(hp,{mouth:lip(t,'N','smile'),arms:[[-20,30],[130,-20]],hand:(p1,p2)=>`<g transform="translate(${p2[0]} ${p2[1]-50})"><rect x="-8" y="-40" width="16" height="80" fill="#c0c4cc" stroke="#16141b" stroke-width="3"/><rect x="-16" y="-6" width="32" height="22" rx="4" fill="#ffd23f" stroke="#16141b" stroke-width="3"/></g>`});autoCam(t,S,V(-.1,1.1,.55),3.4)}
  if(sn==='t2_rex'){rp=P(rp,{mouth:lip(t,'R','wobble'),eyes:'open',sweat:1,arms:[[-20,30],[100+Math.sin(t*5)*30,-60]],hand:null,look:[0,-.6]});qmsR.forEach((q,i)=>{if(i>2)return;q.g.visible=true;q.g.position.set(.7+(i-1)*.45,2.05+Math.sin(t*3+i)*.05,.5);q.g.scale.setScalar(.8)});hp.mouth='smile';autoCam(t,S,V(.6,1.25,.5),2.6,{pre:[25,10,8,6,1,.85]})}
  if(sn==='b1'){rp=P(rp,{arms:[[-150,-20],[150,20]],mouth:lip(t,'R','grin')});hp=P(hp,{arms:[[-150,-20],[150,20]],mouth:'frown',eyes:'wide'});pHmm.mat.opacity=1;
   const sh=Math.sin(t*8)*.03;rexP.g.position.x+=sh;autoCam(t,S,V(-.1,1.1,.55),3.4);if(k>2.5){hp=P(hp,{arms:[[-20,30],[20,-30]],mouth:'flat',eyes:'open'})}}
  if(sn==='b1_ask'){hp=P(hp,{mouth:'smile',arms:[[-20,30],[110,-30]]});rp=P(rp,{mouth:'o',hand:null,arms:[[-20,30],[30,-40]]});autoCam(t,S,V(-.1,1.1,.55),3.2,{pre:[-15,10,8,6,1,.9]})}
  if(sn==='b1_h'){hp=P(hp,{mouth:lip(t,'H','smile'),eyes:'open',arms:[[-20,30],[110,-30]]});rp=P(rp,{mouth:'flat',hand:null});autoCam(t,S,V(-.6,1.2,.55),2.4,{pre:[-25,-10,8,6,1,.85]})}
  if(sn==='b1_rex'){rp=P(rp,{mouth:lip(t,'R','smile'),eyes:'open',bubble:null,arms:[[-30,40],[-20,-150]],frontArm:0,hand:null});hp.mouth='grin';hp.eyes='happy';autoCam(t,S,V(.6,1.25,.5),2.4,{pre:[20,5,6,6,1,.85]})}
  if(pHmm.g.visible)draws.push(pHmm.draw(G(hp)));draws.push(rexP.draw(G(rp)))}
 // ================= CAFE =================
 if(set==='cafe'){scene=CAFE;waiter.g.position.set(.78,0,.05);rexC.g.position.set(0,0,-.52);hmmCafe.g.visible=false;cust.g.visible=false;
  plate.visible=true;plate.position.set(.05,.655,-.2);
  const wf=towards(waiter,rexC),rf=towards(rexC,waiter);
  let wp={face:wf,shirt:'#f4f1ea',bubble:(C)=>`<path d="M${C[0]-40} ${C[1]-56} q40 -70 80 0 q10 -30 -10 -40 q-30 -20 -60 0 q-20 10 -10 40z" fill="#fff" stroke="${K}" stroke-width="4"/>`,mouth:'smile',eyes:'open',look:[wf*.8,0],arms:[[-10,8],[40,-20]]};
  let rp={face:rf,shirt:'#e2453c',bubble:shades,mouth:'smile',eyes:'open',look:[rf*.6,-.1],arms:[[-25,40],[25,-40]]};
  if(sn==='cafe_rex'){rp.mouth='grin';autoCam(t,S,V(.4,1.35,-.2),3.6,{pre:[-30,-10,10,8,1,.9]})}
  if(sn==='cafe_rex2'){rp=P(rp,{mouth:lip(t,'R','grin'),arms:[[-25,40],[120,-50]]});wp=P(wp,{mouth:'frown',eyes:'open',sweat:1});show(saltL,k>.6,V(.0,2.35,-.5),back(clamp((k-.6)/.3)));autoCam(t,S,V(.4,1.4,-.2),2.6,{pre:[-40,-20,8,6,1,.85]})}
  draws.push(waiter.draw(G(wp)),rexC.draw(G(rp)));
  bgPeople.forEach((b,i)=>draws.push(b.draw(G({face:b.f,shirt:b.col,mouth:Math.floor(t*3+i)%5?'smile':'grin',eyes:blink(t,i)?'closed':'open',look:[b.f*.6,0],arms:[[-20,40],[20+Math.sin(t*2+i)*15,-40]]}))))}
 // ================= HQ =================
 if(set==='hq'){scene=HQ;hqHemi.intensity=1.2;hqKey.intensity=1.6;HQ.background.set('#1a0f22');
  const alarm=sn==='hq_ego2';const si=alarm?(.6+.4*Math.sin(t*14)):0;sirenL.intensity=si*12;sirenL.userData.m.emissiveIntensity=.3+si*2.5;lever.userData.arm.rotation.z=.5;
  await Promise.all([screenDraw(1,'genius',SCREENS.genius),screenDraw(0,alarm?'nocheck':'ego',alarm?SCREENS.nocheck:SCREENS.ego),screenDraw(2,'logo',SCREENS.logo)]);
  const fA=towards(amyg,mgr),fM=towards(mgr,amyg),fL=towards(lib,mgr);amyg.g.position.set(-1.35,0,-.9);
  let ao={face:fA,shirt:'#e2453c',bubble:siren(alarm),mouth:alarm?lip(t,'A','grin'):'grin',eyes:'happy',look:[fA*.7,0],arms:[[-150,-20],[150,20]]};
  let mo={face:fM,shirt:'#2f6fd6',shirtMark:tieMark,bubble:glassesF(fM),mouth:'frown',eyes:'open',look:[fM*.7,0],arms:[[-20,30],[90,-40]],hand:(p1,p2)=>propClip(p2)};
  let lo={face:fL,shirt:'#7a5cc8',bubble:glassesF(fL),mouth:'o',eyes:'open',look:[fL*.5,0],arms:[[-20,40],[50,-80]],hand:(p1,p2)=>propFiles(p2)};
  if(alarm)Object.assign(mo,{mouth:'o',eyes:'wide',sweat:1});
  draws.push(amyg.draw(G(ao)),mgr.draw(G(mo)),lib.draw(G(lo)));
  if(sn==='hq_ego'){const e=eo(clamp(k/2.5));setCam(V(0,lerp(5,1.9,e),lerp(12,4.8,e)),V(0,1.6,-1.5),0,lerp(64,44,e));flash=1-clamp(k/.3)}
  else setCam(orbit(V(-1.35,1.0,-.9),lerp(-20,10,u),8,2.2).add(shake(t,.02)),V(-1.35,1.0,-.9),Math.sin(t*9)*.02,40)}
 // ================= TITLE-STYLE =================
 if(scene===TIT){
  qms.forEach(g=>{const d=g.userData;const a=d.a+t*d.sp;g.position.set(Math.cos(a)*d.r,1.3+Math.sin(a)*d.r*.75,d.z+((t*2)%3));g.rotation.y=t*.8+d.s;g.rotation.x=Math.sin(t+d.s)*.4});
  rings.forEach((r,i)=>{r.rotation.z=t*.2*(i%2?1:-1)});
  let hp={arms:[[-12,10],[22,-160]],frontArm:1,look:[.4,-1],mouth:'smile',eyes:blink(t)?'closed':'open',head:{rot:-6}};
  if(sn==='tricks'||/_title$/.test(sn))hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,-.5]};
  if(['graph_intro','graph_draw','graph_meme','circle_small','circle_big','debate','drivers'].includes(sn))hp={arms:[[-20,30],[150,-20]],mouth:'smile',eyes:'open',look:[1,-.3]};
  if(sn==='quote_darwin')hp={arms:[[-12,10],[22,-160]],frontArm:1,look:[1,-.4],mouth:'smile',eyes:'open',head:{rot:-6}};
  if(sn==='twist')hp={arms:[[-150,-25],[150,25]],mouth:'o',eyes:'wide',look:[0,0]};
  if(sn==='zip_q'||sn==='zip_explain'||sn==='zip_yale')hp={arms:[[-20,30],[150,-20]],mouth:sn==='zip_explain'?'wobble':'smile',eyes:sn==='zip_explain'?'wide':'open',sweat:sn==='zip_explain',look:[1,-.3]};
  if(sn==='b1_you')hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,0]};
  if(sn==='outro')hp={arms:[[-20,30],[128,-8]],mouth:'grin',eyes:'open',look:[.8,-.2]};
  if(sn==='outro2'){const lt0=wt(S.i,'Look');hp=t>lt0+.3?{arms:[[-40,-60],[40,60]],frontArm:1,mouth:'frown',eyes:'open',look:[-1,0],brows:2}:{arms:[[-20,30],[128,-8]],mouth:'smile',eyes:'open',look:[0,0]}}
  if(sn==='t4_socrates'){socr.g.visible=true;socr.g.position.set(1.0,0,-.2);const sf=-1;draws.push(socr.draw(G({face:sf,shirt:'#f4efe4',shirtMark:togaMark,bubble:beard,mouth:'smile',eyes:'closed',look:[-1,0],arms:[[-20,30],[60,-90]]})));hp={face:1,arms:[[-20,30],[20,-30]],mouth:'o',eyes:'open',look:[1,0]}}
  if(sn==='hats'){hatL.forEach((m,i)=>{const w=wt(S.i,['doctor','cars','programmer','cooking'][i]);show(m,t>w,V(i%2?1.2:-1.2,1.85-Math.floor(i/2)*.5,0),back(clamp((t-w)/.3))*.85)});hp={arms:[[-150,-20],[150,20]],mouth:'smile',eyes:'open',look:[0,-.3]}}
  if(sn==='t3_mirror'){mirL.forEach((m,i)=>{const w=wt(S.i,['coaches','editors','surgeons'][i]);show(m,t>w,V(-1.3+i*1.3,1.85+(i%2)*.25,0),back(clamp((t-w)/.3))*.8)});hp={arms:[[-20,30],[150,-20]],mouth:'smile',eyes:'open',look:[0,-.4]}}
  if(sn==='q_big')hp={arms:[[-12,10],[22,-160]],frontArm:1,look:[.4,-1],mouth:'o',eyes:'open',head:{rot:-6}};
  hmmT.face();draws.push(hmmT.draw(G(hp)));
  const offC=['graph_intro','graph_draw','graph_meme','circle_small','circle_big','zip_q','zip_explain','zip_yale','quote_darwin','drivers'].includes(sn);
  if(sn==='title'){const e=eo(clamp(k/3.5));setCam(orbit(V(0,.9,0),lerp(-70,10,e),lerp(-8,14,e),lerp(6.5,3.6,e)),V(0,lerp(.6,1.05,e),0),lerp(-.15,0,e),44);titleA=clamp((k-1.0)/.3);if(k<.25)flash=1-k/.25}
  else if(offC)setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.4),V(1.3,1.1,0),0,44);
  else if(['recap','recap2','outro','outro2'].includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.6),V(-1.2,1.2,0),0,44);
  else if(sn==='t4_socrates')autoCam(t,S,V(.5,1.0,-.1),3.4,{pre:[-15,15,8,8,1,.9]});
  else if(sn==='hats'||sn==='t3_mirror')autoCam(t,S,V(0,1.3,0),4.0,{pre:[-15,15,6,6,1,.95]});
  else autoCam(t,S,V(0,.9,0),3.6,{pre:[[-60,-20,-6,10,1.6,1.05],[40,0,20,10,1.4,1.0],[-20,30,4,14,1.2,.95],[70,20,10,6,1.5,1.0]][S.i%4]});
  if(sn==='circle_small'||sn==='circle_big'){ckA=clamp(k/.4)}
  if(sn==='zip_q'||sn==='zip_explain'||sn==='zip_yale')zrA=clamp(k/.4)}
 // ================= overlays =================
 $('flash').style.background='#fff';$('flash').style.opacity=clamp(flash).toFixed(3);$('c').style.filter=filt;
 $('stamp').style.opacity=0;$('meter').style.opacity=0;$('rec').style.opacity=0;
 const ti=$('title');ti.style.opacity=titleA>0?1:0;if(titleA>0){const kk=t-S.t0-1.0;ti.querySelectorAll('.s').forEach((s,i)=>{const a=clamp((kk-i*.1)/.25);s.style.opacity=a;s.style.transform=`scale(${lerp(.3,1,back(a))}) translateY(${(1-a)*30}px)`})}
 LAPO.style.opacity=lapO;news.style.opacity=newsA;news.style.transform=`rotate(-2deg) scale(${lerp(.8,1,back(newsA)).toFixed(3)})`;
 const bn=$('banner');const ex=S.ex||{};
 if(ex.banner){const dur=Math.min(2.6,D);const a=clamp(k/.25)*(1-clamp((k-dur+.3)/.3));bn.querySelector('.k').textContent=ex.banner[0];bn.querySelector('.v').textContent=ex.banner[1];bn.style.opacity=a;bn.style.transform=`translate(-50%,-50%) scale(${lerp(.6,1,back(clamp(k/.35))).toFixed(3)})`;
  $('c').style.filter=`blur(${(6*a).toFixed(1)}px) brightness(${(1-.35*a).toFixed(2)})`;LAPO.style.opacity=lapO*(1-a)}else bn.style.opacity=0;
 const cr=$('corner');if(ex.corner){cr.textContent=ex.corner;const prevSame=L[S.i-1]&&L[S.i-1].ex&&L[S.i-1].ex.corner===ex.corner;cr.style.opacity=prevSame?1:clamp(k/.3);cr.style.transform=`translateX(${prevSame?0:lerp(-40,0,eo(clamp(k/.3)))}px)`}else cr.style.opacity=0;
 // graph
 const gp=gr.querySelector('#gpath');const GL=gp.getTotalLength();const big=['graph_intro','graph_draw','graph_meme'].includes(sn);
 if(big||gMini){gr.style.opacity=big?clamp(k/.4):1;gr.style.transform=big?'none':'translate(400px,-50px) scale(.36)';
  let dr=1;if(sn==='graph_intro')dr=0;if(sn==='graph_draw'){const w1=wt(S.i,'Peak'),w3=wt(S.i,'Slope');dr=clamp((t-w1+1.2)/(w3-w1+2.2))}
  gp.style.strokeDasharray=GL;gp.style.strokeDashoffset=GL*(1-dr);
  gr.querySelectorAll('.gl').forEach((g,i)=>{const th=[.22,.5,.85][i];g.style.opacity=gMini?0:(dr>=th?1:0)});
  const dot=gr.querySelector('#gdot');if(gDot>=0){const p=gp.getPointAtLength(GL*gDot);dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);dot.style.opacity=1}else dot.style.opacity=0;
  const mm=gr.querySelector('#gmeme');mm.style.opacity=sn==='graph_meme'&&t>wt(S.i,'meme')?1:0;
  if(big)$('c').style.filter='blur(4px) brightness(.6)'}else gr.style.opacity=0;
 // circle
 ck.style.opacity=ckA;if(ckA>0){const r=sn==='circle_small'?150:lerp(150,330,ease(clamp((k-.5)/2.5)));ck.querySelector('#ckc').setAttribute('r',r);ck.querySelector('#cke').style.opacity=sn==='circle_big'&&k>2.5?1:0;$('c').style.filter='blur(3px) brightness(.55)'}
 // zipper
 zr.style.opacity=zrA;if(zrA>0){if(sn==='zip_q')zrSet(k>2?8:0,k>2?'"Easy. 8 out of 10."':'');if(sn==='zip_explain')zrSet(8,'Now explain it...');if(sn==='zip_yale'){const dropT=wt(S.i,'dropped');zrSet(t>dropT?3:8,t>dropT?'After explaining: 3 out of 10':'Before explaining: 8 out of 10')}$('c').style.filter='blur(3px) brightness(.6)'}
 const sb=$('stat');if(sn==='cls_stat'||sn==='drivers'){sb.style.opacity=1;const r1=$('st1'),r2=$('st2');
  if(sn==='cls_stat'){r1.querySelector('.lb').textContent='REAL SCORE';r2.querySelector('.lb').textContent='THEIR GUESS';var w1=wt(S.i,'12th'),w2=wt(S.i,'62nd'),v1=12,v2=62}
  else{r1.querySelector('.lb').textContent='"I\'M ABOVE AVERAGE"';r2.querySelector('.lb').textContent='MAX POSSIBLE';var w1=wt(S.i,'93%'),w2=wt(S.i,'impossible'),v1=93,v2=50}
  const g1=clamp((t-w1+.4)/1.0),g2=clamp((t-w2+.3)/1.0);
  r1.style.opacity=clamp((t-w1+.7)/.3);r1.querySelector('.ff').style.width=(v1*eo(g1))+'%';r1.querySelector('.pc').textContent=Math.round(v1*eo(g1))+'%';
  r2.style.opacity=clamp((t-w2+.5)/.3);r2.querySelector('.ff').style.width=(v2*eo(g2))+'%';r2.querySelector('.pc').textContent=Math.round(v2*eo(g2))+'%'}else sb.style.opacity=0;
 const rc=$('recap');if(sn==='recap'||sn==='recap2'){const items=sn==='recap'?[["CAN'T SEE OWN MISTAKES",'little'],['FEEL OVERCONFIDENT','overconfident'],['EXPERTS DOUBT THEMSELVES','less'],['HAPPENS TO EVERYONE','everyone']]:[['PREDICT, THEN CHECK','predict'],['EXPLAIN IT SIMPLY','Explain'],['GET HONEST FEEDBACK','feedback'],["SAY: I DON'T KNOW",'know']];
  const key=items.map(x=>x[0]).join();if(rc.dataset.k!==key){rc.dataset.k=key;rc.innerHTML=items.map(([x],i)=>`<div class="it"><b>${sn==='recap2'?i+1:'✓'}</b>${x}</div>`).join('')}
  rc.style.opacity=1;rc.style.left='62%';rc.style.width='1100px';rc.querySelectorAll('.it').forEach((el,i)=>{el.style.fontSize='44px';const w=wt(S.i,items[i][1]);const a=clamp((t-w+.2)/.3);el.style.opacity=a;el.style.transform=`translateX(${(1-eo(a))*-80}px)`})}else rc.style.opacity=0;
 const sbb=$('subs2');if(sn==='outro'){const a=clamp(k/.4);sbb.style.opacity=a;const cl=k>2.2;sbb.querySelector('.btn').className='btn'+(cl?' on':'');sbb.querySelector('.btn').innerHTML=cl?'✓ SUBSCRIBED':'🔔 SUBSCRIBE';
  const cu=sbb.querySelector('.cur');cu.style.left=lerp(600,330,eo(clamp((k-.6)/1.4)))+'px';cu.style.top=lerp(260,70,eo(clamp((k-.6)/1.4)))+'px';sbb.style.transform=`translateX(-50%) scale(${k>2.1&&k<2.35?.94:1})`}else sbb.style.opacity=0;
 $('loop').style.opacity=0;
 const b3=$('big3');const resetB=()=>{b3.style.background='none';b3.style.padding='0';b3.style.left='0';b3.style.right='0';b3.style.textAlign='center';b3.style.transform='none'};
 const quote=(html,top=150)=>{b3.style.opacity=clamp((k-.3)/.4);b3.innerHTML=html;b3.style.fontSize='70px';b3.style.top=top+'px';b3.style.left='560px';b3.style.right='40px';b3.style.textAlign='left';b3.style.transform='none';b3.style.background='rgba(10,12,30,.82)';b3.style.padding='30px 40px';b3.style.borderRadius='24px'};
 if(sn==='tricks'){resetB();const w=wt(S.i,'4');const a=clamp((t-w)/.25);b3.style.opacity=a;b3.textContent='4 TRICKS';b3.style.fontSize='220px';b3.style.transform=`scale(${lerp(.4,1,back(a)).toFixed(3)})`;b3.style.top='170px'}
 else if(sn==='quote_darwin')quote('"Ignorance more frequently begets <span style=\'color:#ff8fc4\'>confidence</span> than does knowledge."<div style="font-size:40px;color:#fff;margin-top:20px">— Charles Darwin, 1871</div>');
 else if(sn==='q_big')quote('Bad at something<br>→ <span style=\'color:#ff8fc4\'>can\'t see</span> you\'re bad at it?',200);
 else if(sn==='debate')quote('Scientists still <span style=\'color:#7ad3ff\'>debate</span><br>how big the effect is.<div style="font-size:38px;color:#fff;margin-top:16px">Part of it may be statistics.<br>The lesson still holds.</div>',170);
 else if(sn==='t4_socrates'){quote('"I know that<br>I know <span style=\'color:#ffd23f\'>nothing</span>."<div style="font-size:36px;color:#fff;margin-top:16px">— attributed to Socrates</div>',120);b3.style.left='80px';b3.style.right='1100px'}
 else if(sn==='b1_you'){resetB();b3.style.opacity=clamp((k-.3)/.4);b3.innerHTML='NOTICING IT<br>= <span style="color:#9be37a">CLIMBING OUT</span>';b3.style.fontSize='110px';b3.style.top='170px'}
 else if(sn==='twist'&&k>2.6){resetB();b3.style.opacity=clamp((k-2.6)/.3);b3.innerHTML='IT\'S ABOUT <span style="color:#ffd23f">ALL OF US</span>';b3.style.fontSize='120px';b3.style.top='160px'}
 else if(sn==='outro2'){resetB();b3.style.opacity=clamp((k-1.8)/.4);b3.textContent='THANKS FOR WATCHING';b3.style.fontSize='110px';b3.style.top='160px'}
 else{b3.style.opacity=0;resetB()}
 subs(t);
 CARDS.forEach(c=>c.face());BB.forEach(o=>o.quaternion.copy(cam.quaternion));
 await Promise.all(draws);
 ren.render(scene,cam);
};
await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');
await window.frame(0);
document.body.dataset.ready=1;
