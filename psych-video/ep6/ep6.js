// =================== EPISODE 6: impostor syndrome (sets + frame), appended after ep1/ep2/ep3/ep5 sets ===================
const bobHair=(C)=>`<path d="M${C[0]-62} ${C[1]+30} C${C[0]-70} ${C[1]-50} ${C[0]-30} ${C[1]-70} ${C[0]} ${C[1]-68} C${C[0]+30} ${C[1]-70} ${C[0]+70} ${C[1]-50} ${C[0]+62} ${C[1]+30} L${C[0]+50} ${C[1]+30} C${C[0]+52} ${C[1]-4} ${C[0]+44} ${C[1]-30} ${C[0]+20} ${C[1]-38} C${C[0]} ${C[1]-30} ${C[0]-30} ${C[1]-34} ${C[0]-48} ${C[1]-14} L${C[0]-50} ${C[1]+30}Z" fill="#5a3a2a" stroke="${K}" stroke-width="5"/>`+glassesF(1)(C);
const BOSS={shirt:'#1f3b5c',bubble:bobHair};
const capeMark=`<path d="M-24 -250 L-60 -150 L60 -150 L24 -250Z" fill="#e2453c" stroke="${K}" stroke-width="4" opacity=".9"/><path d="M-12 -230 l12 -10 l12 10 l-12 22z" fill="#ffd23f" stroke="${K}" stroke-width="3"/>`;
const crownF=(C)=>`<path d="M${C[0]-40} ${C[1]-46} L${C[0]-40} ${C[1]-86} L${C[0]-20} ${C[1]-62} L${C[0]} ${C[1]-92} L${C[0]+20} ${C[1]-62} L${C[0]+40} ${C[1]-86} L${C[0]+40} ${C[1]-46}Z" fill="#ffd23f" stroke="${K}" stroke-width="5"/>`;
const gradCap=(C)=>`<path d="M${C[0]-70} ${C[1]-62} L${C[0]} ${C[1]-90} L${C[0]+70} ${C[1]-62} L${C[0]} ${C[1]-36}Z" fill="#16141b"/><rect x="${C[0]-34}" y="${C[1]-60}" width="68" height="22" fill="#16141b"/><path d="M${C[0]+60} ${C[1]-62} v40" stroke="#ffd23f" stroke-width="6"/>`;
const propMag=(p)=>`<circle cx="${p[0]+18}" cy="${p[1]-40}" r="26" fill="rgba(190,230,255,.6)" stroke="${K}" stroke-width="7"/><path d="M${p[0]+2} ${p[1]-20} L${p[0]-14} ${p[1]+4}" stroke="${K}" stroke-width="10" stroke-linecap="round"/>`;
const propBooks=(p)=>[0,1,2,3].map(i=>`<rect x="${p[0]-34+(i%2)*6}" y="${p[1]-20-i*18}" width="64" height="16" rx="3" fill="${['#e2453c','#2f6fd6','#ffd23f','#41b3a3'][i]}" stroke="${K}" stroke-width="3"/>`).join('');
const propNote6=(p)=>`<rect x="${p[0]-22}" y="${p[1]-40}" width="44" height="40" fill="#fff6a8" stroke="${K}" stroke-width="3" transform="rotate(-8 ${p[0]} ${p[1]-20})"/>`;
const clapA=(t)=>Math.sin(t*14)>0?[[-110,-50],[110,50]]:[[-130,-30],[130,30]];

// ---------- OFFICE ----------
const OFF=new THREE.Scene();const mons=[],crumple=[];let presC,signC;{const sc=OFF;sc.background=new THREE.Color('#dfe8f0');const R=RS(77);
 add(sc,new THREE.PlaneGeometry(40,30),std('#9aa3b0'),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.PlaneGeometry(40,8),std('#f2f0ea'),0,4,-3,{cast:false});
 const city=ctex(512,256,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fc8f0');g.addColorStop(1,'#d8eefc');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<26;i++){const w=14+R()*30,h=40+R()*170,x=R()*W;c.fillStyle=['#7a8aa6','#95a4bd','#6b7a96'][i%3];c.fillRect(x,H-h,w,h);c.fillStyle='#e8f2ff';for(let y=H-h+8;y<H-6;y+=14)for(let xx=x+4;xx<x+w-4;xx+=9)if(R()<.5)c.fillRect(xx,y,4,6)}});
 for(const x of [1.2,4.4]){add(sc,new THREE.PlaneGeometry(2.6,1.6),new THREE.MeshBasicMaterial({map:city}),x,2.1,-2.98,{cast:false});add(sc,rbox(2.7,.08,.1,.02),std('#555'),x,1.28,-2.95);add(sc,rbox(2.7,.08,.1,.02),std('#555'),x,2.92,-2.95)}
 signC=canv(1024,256);{const x=signC.x;x.fillStyle='#ffd23f';x.fillRect(0,0,1024,256);x.fillStyle='#16141b';x.font='900 120px Mont';x.textAlign='center';x.fillText('BRIGHT IDEAS',512,170);signC.tx.needsUpdate=true}
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.55),new THREE.MeshBasicMaterial({map:signC.tx}));sg.position.set(-1.4,3.2,-2.97);sc.add(sg);
 // desks
 for(const [i,x] of [[0,0],[1,2.2],[2,4.4]]){add(sc,rbox(1.6,.06,.8,.02),std('#f6f6f6'),x,.76,-1.6);for(const dx of [-.72,.72])add(sc,rbox(.05,.74,.7,.01),std('#bbb'),x+dx,.37,-1.6);
  const c=canv(384,240);const m=new THREE.Mesh(new THREE.PlaneGeometry(.7,.44),new THREE.MeshBasicMaterial({map:c.tx}));m.position.set(x,1.17,-1.83);sc.add(m);add(sc,rbox(.76,.5,.04,.02),std('#16141b'),x,1.17,-1.86);add(sc,rbox(.06,.2,.06,.01),std('#333'),x,.88,-1.86);mons.push(c);
  add(sc,rbox(.5,.04,.5,.02),std('#2b2b33'),x,.46,-.95);add(sc,new THREE.CylinderGeometry(.03,.03,.44,8),std('#555'),x,.23,-.95)}
 for(let i=0;i<10;i++){const b=add(sc,new THREE.IcosahedronGeometry(.07,0),std('#f4f1ea',{flatShading:true}),(R()-.5)*1.2,.82,-1.5+(R()-.5)*.4);b.visible=false;crumple.push(b)}
 for(const [x,z] of [[-2.2,-2.4],[6.4,-2.4]]){add(sc,new THREE.CylinderGeometry(.22,.18,.5,16),std('#c8763c'),x,.25,z);add(sc,new THREE.SphereGeometry(.45,12,10),std('#4f9e4a'),x,.9,z)}
 // meeting area at x=-4.5
 presC=canv(1024,576);const ps=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.35),new THREE.MeshBasicMaterial({map:presC.tx}));ps.position.set(-4.5,1.85,-2.95);sc.add(ps);add(sc,rbox(2.5,1.45,.05,.02),std('#16141b'),-4.5,1.85,-2.98);
 add(sc,rbox(2.2,.06,1.0,.03),std('#a06a42'),-4.3,.74,.4);for(const dx of [-.95,.95])add(sc,rbox(.06,.72,.8,.01),std('#6b4a30'),-4.3+dx,.36,.4);
 lights(sc,'#ffffff','#a0a8b4',1.7);
}
function monDraw(i,key,f){const c=mons[i];if(c.key===key)return;c.key=key;f(c.x);c.tx.needsUpdate=true}
const monTxt=(bg,lines)=>x=>{x.fillStyle=bg;x.fillRect(0,0,384,240);x.textAlign='center';lines.forEach(([t,s,c,y])=>{x.fillStyle=c;x.font=`800 ${s}px Mont`;x.fillText(t,192,y)})};
function presDraw(key,f){if(presC.key===key)return;presC.key=key;f(presC.x);presC.tx.needsUpdate=true}
const slide=(title,lines,bg='#fffdf4')=>x=>{x.fillStyle=bg;x.fillRect(0,0,1024,576);x.fillStyle='#2f6fd6';x.fillRect(0,0,1024,110);x.fillStyle='#fff';x.font='900 64px Mont';x.textAlign='center';x.fillText(title,512,78);lines.forEach(([t,s,c,y,strike])=>{x.fillStyle=c;x.font=`800 ${s}px Mont`;x.fillText(t,512,y);if(strike){const w=x.measureText(t).width;x.strokeStyle='#e2453c';x.lineWidth=12;x.beginPath();x.moveTo(512-w/2-10,y-s*.35);x.lineTo(512+w/2+10,y-s*.35);x.stroke()}})};
const offHmm=new Card(OFF,1.6),boss=new Card(OFF,1.65),samO=new Card(OFF,1.6),co1=new Card(OFF,1.6),co2=new Card(OFF,1.55);
const ol=(t,c,b,W=1.2,fs=80)=>label3(OFF,t,{col:c,bg:b,fs,W,w:1024,h:170});
const o300=ol('1 OF 300','#16141b','#ffd23f',.9,90),oMis=ol('THEY MADE A MISTAKE','#fff','#e2453c',1.5),oFind=ol("THEY'LL FIND OUT...",'#fff','#7a5cc8',1.4),
 oEasy=ol('EASY FOR ME = EASY FOR EVERYONE?','#16141b','#fff',1.9,60),oBack=ol('YOUR BACKSTAGE','#fff','#7a7f8c',1.2),oHigh=ol('THEIR HIGHLIGHT REEL','#16141b','#ffd23f',1.5),
 oBel=ol('DO I BELONG HERE?','#fff','#7a5cc8',1.4),oAsk=ol('ASKS QUESTIONS ✓','#16141b','#9be37a',1.3),oEsc=ol('ESCAPED... BARELY','#fff','#16141b',1.4),oTy=ol('"THANK YOU."','#16141b','#9be37a',1.1,90);
const offQ=[0,1,2].map(()=>iconCard(OFF,'qm',.4));

// ---------- extra labels in TIT / CAFE / JAR / PRK ----------
const tl6=(t,c,b,W=1.3)=>label3(TIT,t,{col:c,bg:b,fs:80,W,w:1024,h:170});
const typeL=[tl6('99% = FAILURE','#fff','#e2453c'),tl6('JUST ONE MORE COURSE...','#16141b','#7ad3ff',1.6),tl6('FIRST TRY OR NOTHING','#16141b','#ffd23f',1.5),tl6("I'LL DO IT MYSELF",'#fff','#16141b',1.4),tl6('YES TO EVERYTHING!','#fff','#e2453c',1.4)];
const paddleL=label3(CAFE,'EVERYONE IS PADDLING',{col:'#16141b',bg:'#7ad3ff',fs:72,W:1.5,w:1024,h:160}),meTooL=label3(CAFE,'ME TOO!',{col:'#16141b',bg:'#ffd23f',fs:100,W:.9,w:768,h:190});
const evL6=label3(JAR,'EVIDENCE',{col:'#fff',bg:'#2f6fd6',fs:90,W:.9,w:768,h:180}),belL=label3(JAR,'I BELONG HERE',{col:'#16141b',bg:'#9be37a',fs:80,W:1.3,w:1024,h:170});
const winL=['GOT THE JOB','FIXED THE PROBLEM','"THANK YOU!"'].map((t,i)=>label3(JAR,t,{col:'#16141b',bg:['#ffd23f','#7ad3ff','#ff8fc4'][i],fs:70,W:1.0,w:1024,h:160}));
const growL=label3(PRK,"FEELING LIKE A FRAUD = YOU'RE GROWING",{col:'#16141b',bg:'#9be37a',fs:56,W:2.0,w:1024,h:140});

// ---------- class board ----------
function board6(key){if(board.key===key)return;board.key=key;const x=board.x;x.fillStyle='#fbfbf8';x.fillRect(0,0,1024,512);x.strokeStyle='#8a5a3a';x.lineWidth=24;x.strokeRect(0,0,1024,512);x.textAlign='center';
 const B={study:[['IMPOSTOR PHENOMENON',62,'#2f6fd6',150],['Clance & Imes · 1978',48,'#e2453c',240],['150+ successful women',48,'#16141b',330]],
  said:[['"I\'M NOT REALLY SMART."',62,'#16141b',170],['"I JUST FOOLED EVERYONE."',62,'#e2453c',280],['"IT WAS A MISTAKE."',62,'#16141b',390]],
  name:[['IMPOSTOR',110,'#2f6fd6',200],['SYNDROME',110,'#e2453c',330]],
  def:[['NOT AN ILLNESS',66,'#2e9e6b',170],['A PATTERN OF THINKING',66,'#16141b',280],['"my success isn\'t real"',52,'#e2453c',380]],
  praise:[['"YOU\'RE SO SMART!"',66,'#e2453c',190],['vs',48,'#888',270],['"YOU WORKED SO HARD!"',66,'#2e9e6b',360]],
  choice:[['NEXT PUZZLE?',72,'#16141b',150],['"SMART" KIDS → EASY 😌',54,'#e2453c',270],['"HARD-WORKING" KIDS → HARD 💪',54,'#2e9e6b',370]],
  yet:[["I CAN'T DO THIS",86,'#16141b',220],['... YET.',120,'#2e9e6b',380]]}[key];
 B.forEach(([t,s,c,y])=>{x.fillStyle=c;x.font=`900 ${s}px Mont`;x.fillText(t.replace(/ [😌💪]/u,''),512,y)});board.t.needsUpdate=true}

// ---------- HQ screens ----------
Object.assign(SCREENS,{
 evid:x=>{x.fillStyle='#fffdf4';x.fillRect(40,40,944,520);scrText(x,[['NEW EVIDENCE',70,'#16141b',170],['presentation: GREAT ✓',54,'#2e9e6b',290],['everyone clapped ✓',54,'#2e9e6b',380]])},
 luck:x=>{x.fillStyle='#3a2a10';x.fillRect(0,0,1024,600);scrText(x,[['FILED UNDER:',64,'#fff',220],['LUCK',170,'#ffd23f',400]])},
 attr:x=>{x.fillStyle='#fffdf4';x.fillRect(40,40,944,520);scrText(x,[['ATTRIBUTION',64,'#16141b',140],['SUCCESS → LUCK',76,'#7a7f8c',290],['FAILURE → ME',76,'#e2453c',410]])},
 expose:x=>{x.fillStyle='#5a0a0a';x.fillRect(0,0,1024,600);scrText(x,[['⚠ RISK OF EXPOSURE',70,'#fff',250],['WINS FILED AS LUCK: 12',54,'#ffd23f',360]])},
});

// ---------- DOM overlays ----------
const cyc=mk('position:absolute;left:50%;top:80px;width:880px;height:880px;margin-left:-440px;opacity:0;font-family:Pop;font-weight:800');
const CY=[['A NEW TASK','#7ad3ff'],['ANXIETY','#e2453c'],['OVER-PREPARE<br>or PROCRASTINATE','#ffd23f'],['SUCCESS!','#9be37a'],['"IT WAS LUCK"<br>"I WORKED TOO HARD"','#ff8fc4']];
cyc.innerHTML=`<svg width="880" height="880" style="position:absolute;left:0;top:0"><circle cx="440" cy="440" r="300" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="10" stroke-dasharray="26 18"/><circle class="dot" r="20" fill="#ffd23f" stroke="#16141b" stroke-width="5"/></svg>`+
 CY.map(([t,c],i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return `<div class="nd" style="position:absolute;left:${440+Math.cos(a)*300-150}px;top:${440+Math.sin(a)*300-60}px;width:300px;height:120px;display:flex;align-items:center;justify-content:center;text-align:center;background:#16141b;border:6px solid ${c};color:${c};border-radius:24px;font-size:32px;line-height:1.1">${t}</div>`}).join('');
const ppl=mk('position:absolute;left:50%;top:430px;width:1300px;margin-left:-650px;display:flex;justify-content:center;gap:14px;opacity:0',
 Array.from({length:10},(_,i)=>`<div class="pp" style="width:110px"><svg viewBox="-190 -480 380 500" width="110" height="145">${GUY({shadow:false,shirt:i<7?'#ffd23f':'#6b7a96',mouth:i<7?'wobble':'smile',eyes:'open',look:[0,0]})}</svg></div>`).join(''));
const duck=mk('position:absolute;left:50%;top:120px;width:1500px;height:700px;margin-left:-750px;opacity:0;border-radius:30px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5)');
function duckSVG(t,n,cut){const W=1500,H=700,wl=cut?330:470;let s=`<svg width="${W}" height="${H}"><rect width="${W}" height="${wl}" fill="#bfe6ff"/><rect y="${wl}" width="${W}" height="${H-wl}" fill="#2f7fc0"/>`;
 for(let i=0;i<5;i++)s+=`<path d="M${i*320-((t*60)%320)} ${wl} q40 -16 80 0 t80 0 t80 0 t80 0" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>`;
 const xs=n===1?[750]:[330,750,1170];xs.forEach((x,j)=>{const sc=n===1?1.25:.85,y=wl;s+=`<g transform="translate(${x} ${y}) scale(${sc})">`;
  if(cut){for(const [dx,ph] of [[-30,0],[30,Math.PI]]){const a=Math.sin(t*16+ph+j)*40;s+=`<g transform="translate(${dx} 40) rotate(${a.toFixed(1)})"><path d="M0 0 L0 110" stroke="#f2a33a" stroke-width="12"/><path d="M-30 110 L30 110 L0 150Z" fill="#f2a33a" stroke="#16141b" stroke-width="5"/></g>`}
   for(let b=0;b<3;b++){const q=((t*1.2+b*.33+j*.2)%1);s+=`<circle cx="${Math.sin(b*3+t)*40}" cy="${170-q*160}" r="${8+b*3}" fill="none" stroke="#fff" stroke-width="3" opacity="${1-q}"/>`}}
  s+=`<ellipse cx="0" cy="0" rx="120" ry="60" fill="#fff" stroke="#16141b" stroke-width="7"/><path d="M-120 -10 q-40 -40 -10 -40 q20 10 30 30z" fill="#fff" stroke="#16141b" stroke-width="6"/><circle cx="90" cy="-80" r="52" fill="#fff" stroke="#16141b" stroke-width="7"/><path d="M136 -82 q40 6 40 14 q-14 10 -40 6z" fill="#f2a33a" stroke="#16141b" stroke-width="5"/><path d="M84 -90 q10 -8 20 0" stroke="#16141b" stroke-width="6" fill="none"/><path d="M-60 -6 q50 30 100 0" stroke="#16141b" stroke-width="5" fill="none"/></g>`});
 s+=`<text x="40" y="70" font-family="Pop" font-weight="800" font-size="46" fill="#16141b">ON TOP: CALM 😌</text>`;if(cut)s+=`<text x="40" y="${H-40}" font-family="Pop" font-weight="800" font-size="46" fill="#fff">UNDERNEATH: PANIC!</text>`;return s+'</svg>'}
const bar6=mk('position:absolute;right:120px;top:180px;width:620px;background:rgba(10,12,30,.88);border-radius:26px;padding:30px;font-family:Pop;font-weight:800;color:#fff;opacity:0',
 '<div class="lb" style="font-size:38px;margin-bottom:18px">presentation_FINAL.ppt</div><div style="height:50px;background:#333;border-radius:25px;overflow:hidden"><div class="ff" style="height:100%;width:0;background:#9be37a"></div></div><div class="pc" style="font-size:44px;margin-top:16px;color:#ffd23f"></div>');
const hrs=mk('position:absolute;left:70px;top:150px;font-family:"DejaVu Sans Mono",monospace;font-weight:bold;font-size:80px;color:#ffd23f;background:rgba(10,12,30,.82);padding:16px 36px;border-radius:24px;opacity:0');

$('title').innerHTML=`<span class="l"><span class="s">WHY</span> <span class="s">YOU</span> <span class="s">FEEL</span></span><span class="l"><span class="s">LIKE</span> <span class="s">A</span> <span class="s r">FRAUD</span></span><span class="sm"><span class="s">IMPOSTOR SYNDROME</span></span>`;
$('title').querySelectorAll('.l').forEach(e=>e.style.fontSize='110px');

// =================== FRAME ===================
window.frame=async function(t){await bigPanelP;await arcPanelP;await pbP;await hqMemP;await bwP;await Promise.all(ICONP);await photoPr;await tvP;
 if(!cafeImg){const tx=await memTex('cafe');cafeImg=tx.image}
 const S=shotAt(t);const sn=S.shot;const k=t-S.t0,D=S.t1-S.t0,u=k/D;let scene=TIT;const draws=[];let flash=0,filt='none',titleA=0,cyA=0,ppA=0,dkA=0,b6A=0,hrA=0;
 [danger,hqStampP,folder,extraL,nameL,bedOld,bedWord,savedL,autoL,arcStampL,yearL,todayL,sc1,sc2,zeroL,doneL,lazyL,notL,perfectL,yawnZ,scanL,essayPaper,...arcPlus,...stepLbl,...feelL,...costL,
  lemonL,photoL3,unkL,easyL,saltL,...notes3,sheetL,famousL,...hatL,...mirL,idkL,impL,redL,
  giveL,irL,evL,rnL,vendL,lunaSlotL,j10,j2,jTasty,jSam,jLuna,jMine,jScar,...lifeL,scaryL,safeL,misL,numL,...mayL,boringL,exL,caL,...kL,chemL,uncL,passL,anxL,chaseL,...everyL,paidL,paid2L,fastL,slowL,thinkL,talkL,...excL,
  o300,oMis,oFind,oEasy,oBack,oHigh,oBel,oAsk,oEsc,oTy,...typeL,paddleL,meTooL,evL6,belL,...winL,growL].forEach(m=>m.visible=false);
 [heartIc,dogC,doorQ,heart2,phoneI,capI,qmI,phoneJail,clothBox,...shuffle,...lunchIcons,...notif,...socks,...notifs,...boxes,...qmsR,brHeart,...butter,...bedHearts,...everyI,...offQ].forEach(c=>c.g.visible=false);
 pedBubbles.forEach(b=>b.visible=false);if(hqMem)hqMem.visible=false;if(bigWorry)bigWorry.visible=false;if(photoP)photoP.visible=false;
 hqZ.forEach(z=>z.visible=false);papers.forEach(p=>p.visible=false);ring.forEach(p=>p.visible=false);zz.forEach(z=>z.visible=false);balls.forEach(b=>b.visible=false);
 brain.g.visible=false;glowHead.material.opacity=0;bspot.intensity=0;cone.material.opacity=0;phoneL.intensity=0;clsSpot.intensity=0;clsCone.material.opacity=0;pX.g.visible=false;pY.g.visible=false;lazy.g.visible=false;fHmm.g.visible=false;
 hmmSit.g.visible=false;hmmLie.g.visible=false;hmmD.g.visible=false;phoneGlow.intensity=0;socr.g.visible=false;rexP.g.visible=false;pBo.g.visible=false;luna.g.visible=false;samP.g.visible=false;plant.visible=false;samC.g.visible=false;cust.g.visible=false;bluma.g.visible=false;
 crumple.forEach(c=>c.visible=false);
 const set=sn.split('_')[0];const ex=S.ex||{};
 // ================= OFFICE =================
 const OFFS=['off_arrive','off_boss','off_thanks','off_inside','off_voice','off_prep','off_clap','off_lucky','off_spy','why_dk3','why_back','why_back2','why_new','good_study','good_why','t3_rewrite','t4_send','end_pres','end_boss','end_beat','end_h'];
 if(OFFS.includes(sn)){scene=OFF;
  monDraw(0,'me',monTxt('#fffdf4',[['presentation',34,'#16141b',80],['v47_FINAL_final2',30,'#e2453c',140],['✗ ✗ ✗',40,'#e2453c',200]]));
  monDraw(1,'c1',monTxt('#eaf6ee',[['✓ DONE',60,'#2e9e6b',120],['looks perfect',30,'#16141b',180]]));monDraw(2,'c2',monTxt('#eaf6ee',[['✓ FINAL',60,'#2e9e6b',120],['great job!',30,'#16141b',180]]));
  const PRES=['off_clap','off_lucky','t3_rewrite','end_pres','end_boss','end_beat','end_h'].includes(sn);
  presDraw(sn==='t3_rewrite'?(t>wt(S.i,'what')?'r2':'r1'):'q',sn==='t3_rewrite'?(t>wt(S.i,'what')?slide('WHAT DID I DO?',[['"I just got lucky"',54,'#999',200,true],['I PREPARED ✓',58,'#2e9e6b',310],['I PRACTICED ✓',58,'#2e9e6b',400],['I ASKED GOOD QUESTIONS ✓',58,'#2e9e6b',490]]):slide('HOW DID IT GO?',[['"I just got lucky"',80,'#e2453c',330]])):slide('NEW IDEAS FOR 2027',[['① Happier customers',54,'#16141b',230],['② Faster delivery',54,'#16141b',330],['③ More coffee ☕',54,'#16141b',430]]));
  let hp={face:1,mouth:'smile',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[20,-30]]};
  let bp=P(BOSS,{face:-1,mouth:'smile',eyes:blink(t,.5)?'closed':'open',look:[-1,0],arms:[[-20,30],[20,-30]]});
  const c1p={shirt:'#e27d60',mouth:'smile',eyes:'open',look:[0,0],arms:[[-20,30],[20,-30]]},c2p={shirt:'#7a5cc8',mouth:'smile',eyes:'open',look:[0,0],arms:[[-20,30],[20,-30]]};let sp=P(SAM,{mouth:'smile',eyes:'open',look:[0,0],arms:[[-20,30],[20,-30]]});
  boss.g.visible=true;samO.g.visible=true;co1.g.visible=true;co2.g.visible=true;
  if(PRES){offHmm.g.position.set(-5.4,0,-1.7);boss.g.position.set(-4.9,0,1.3);samO.g.position.set(-3.8,0,1.4);co1.g.position.set(-3.1,0,1.1);co2.g.position.set(-5.6,0,1.2);
   const clap=['off_clap','end_pres'].includes(sn)&&k>(sn==='off_clap'?2.2:1.5);
   for(const [o,f] of [[bp,-1],[sp,1],[c1p,1],[c2p,1]]){Object.assign(o,{face:towards(o===bp?boss:o===sp?samO:o===c1p?co1:co2,offHmm),look:[-.5,-.3]});if(clap)Object.assign(o,{arms:clapA(t+(o===sp?.1:0)),mouth:'grin',eyes:'happy'})}
   hp=P(hp,{face:1,arms:[[-20,30],[130,-30]],mouth:'smile',look:[1,.2]});
   if(sn==='off_lucky'){hp=P(hp,{mouth:lip(t,'H','smile'),arms:[[-130,-40],[130,40]],look:[0,0],eyes:'open'})}
   if(sn==='end_boss'){bp=P(bp,{mouth:lip(t,'O','smile'),arms:[[-20,30],[130,-20]]})}
   if(sn==='end_beat'){hp=P(hp,{mouth:'flat',eyes:'open',look:[0,0],arms:[[-20,30],[20,-30]]})}
   if(sn==='end_h'){hp=P(hp,{mouth:lip(t,'H','grin'),eyes:'happy',arms:[[-30,40],[60,-90]]})}
   if(sn==='t3_rewrite'){boss.g.visible=false;samO.g.visible=false;co1.g.visible=false;co2.g.visible=false;hp=P(hp,{arms:[[-20,30],[150,-10]],mouth:t>wt(S.i,'what')?'grin':'flat'});autoCam(t,S,V(-4.8,1.5,-2.0),4.4,{pre:[-10,10,6,6,1,.9]})}
   else if(sn==='end_beat'||sn==='end_h')autoCam(t,S,V(-5.3,.95,-1.7),2.9,{pre:[-20,10,6,6,1,.9]});
   else if(sn==='end_boss')autoCam(t,S,V(-4.9,1.2,1.3),2.6,{pre:[160,180,6,6,1,.9]});
   else{const e=ease(u);setCam(V(lerp(-1.4,-2.0,e),1.8,lerp(4.2,3.6,e)),V(-4.5,1.3,-.8),0,48)}}
  else{offHmm.g.position.set(.1,0,-.75);boss.g.position.set(1.1,0,-.4);samO.g.position.set(2.4,0,-.85);co1.g.position.set(4.5,0,-.85);co2.g.position.set(-1.6,0,-.2);
   for(const [o,c] of [[sp,samO],[c1p,co1],[c2p,co2]]){o.face=towards(c,offHmm);o.look=[o.face*.5,0]}bp.face=towards(boss,offHmm);bp.look=[bp.face,0];
   const nearHead=V(.1,2.15,-.6);
   if(sn==='off_arrive'){const g=clamp(k/3.2);offHmm.g.position.set(lerp(-3,.1,ease(g)),0,lerp(1.2,-.75,ease(g)));if(g<1)Object.assign(hp,walkP(t,8),{face:1});hp.mouth='grin';boss.g.visible=false;const e=ease(u);setCam(V(lerp(-2.5,1.2,e),lerp(2.6,1.7,e),lerp(6.5,4.0,e)),V(lerp(-1.2,.1,e),1.4,-1.2),0,46);flash=1-clamp(k/.4)}
   else if(sn==='off_boss'){bp=P(bp,{mouth:lip(t,'O','grin'),arms:[[-20,30],[130,-20]]});hp.mouth='grin';show(o300,t>wt(S.i,'three'),V(.6,2.35,-.5),.75*back(clamp((t-wt(S.i,'three'))/.3)));autoCam(t,S,V(.6,1.3,-.5),3.0,{pre:[-15,10,6,6,1,.9]})}
   else if(sn==='off_thanks'){hp=P(hp,{mouth:lip(t,'H','grin'),eyes:'happy',arms:[[-150,-20],[150,20]]});bp.mouth='grin';autoCam(t,S,V(.4,1.3,-.6),2.6,{pre:[-25,-5,6,6,1,.9]})}
   else if(sn==='off_inside'){hp=P(hp,{mouth:'grin',eyes:'open',look:[1,0]});const e=eo(clamp(k/D));setCam(V(.1+lerp(1.2,.3,e),lerp(1.4,1.45,e),-.75+lerp(3,.9,e)),V(.1,1.4,-.75),0,44);filt=`brightness(${1-.3*e})`}
   else if(sn==='off_voice'){boss.g.visible=false;hp=P(hp,{mouth:lip(t,'H','wobble'),eyes:'wide',sweat:1,look:[0,-.4]});filt='saturate(.8)';
    show(oMis,t>wt(S.i,'mistake'),V(.1,2.0,-.5),.6*back(clamp((t-wt(S.i,'mistake'))/.3)));show(oFind,t>wt(S.i,'find'),V(.1,1.78,-.45),.6*back(clamp((t-wt(S.i,'find'))/.3)));autoCam(t,S,V(.1,1.45,-.75),3.3,{pre:[-20,10,6,6,1,.9]})}
   else if(sn==='off_prep'||sn==='why_back'||sn==='why_back2'||sn==='why_dk3'){boss.g.visible=false;co2.g.visible=false;const s0=sit(offHmm,0,.48,-1.05,1);Object.assign(hp,s0,{face:1,arms:[[-20,30],[60,-100]],look:[.2,-.8],mouth:'flat'});offHmm.g.position.x=.1;
    const nC=sn==='off_prep'?Math.floor(clamp(k/D)*10):sn.startsWith('why_back')?8:0;crumple.forEach((c,i)=>c.visible=i<nC);
    if(sn==='off_prep'){hrA=1;const h=clamp((k-.8)/(D-1.2))*11;hrs.textContent=`⏱ ${Math.floor(h)}h ${String(Math.floor(h%1*60)).padStart(2,'0')}m`;hp.eyes=k>D*.6?'squint':'open';if(k>D*.6)hp.sweat=1}
    for(const [o,c] of [[sp,samO],[c1p,co1]]){const s=sit(c,c===samO?2.2:4.4,.48,-1.05,1);Object.assign(o,s,{face:1,arms:[[-20,30],[60,-100]],look:[.2,-.8],mouth:'smile',eyes:'happy'})}
    if(sn==='why_back2'||sn==='why_back'){show(oBack,t>wt(S.i,'backstage'),V(.1,1.6,-.9),.85*back(clamp((t-wt(S.i,'backstage'))/.3)));show(oHigh,t>wt(S.i,sn==='why_back'?'highlight':'finished'),V(3.3,1.6,-.9),.85*back(clamp((t-wt(S.i,sn==='why_back'?'highlight':'finished'))/.3)));hp.mouth='wobble';
     setCam(V(2.0,1.9,2.6),V(2.0,1.1,-1.3),0,50)}
    else if(sn==='why_dk3'){samO.g.visible=false;co1.g.visible=false;hp=P(hp,{mouth:'smile',eyes:'open'});show(oEasy,k>1,V(.1,1.62,-.9),.5*back(clamp((k-1)/.3)));autoCam(t,S,V(.1,1.1,-1.2),2.6,{pre:[-25,10,8,6,1,.9]})}
    else autoCam(t,S,V(.2,1.05,-1.3),2.5,{pre:[-30,10,8,6,1,.9]})}
   else if(sn==='off_spy'){boss.g.visible=false;samO.g.visible=false;co1.g.visible=false;co2.g.visible=false;const g=clamp(k/D);offHmm.g.position.set(lerp(-1.5,1.8,g),0,.2);
    hp=P(walkP(t,6),{face:1,bubble:shades,mouth:'flat',sweat:1,arms:[[-40,50],[40,-50]]});filt='brightness(.55) saturate(.6) contrast(1.2)';show(oEsc,k>2,V(offHmm.g.position.x,2.0,.2),1.0*back(clamp((k-2)/.3)));setCam(V(offHmm.g.position.x,1.5,3.6),V(offHmm.g.position.x,1.1,0),0,46)}
   else if(sn==='why_new'){offHmm.g.position.set(1.2,0,-.4);boss.g.position.set(-.2,0,-.6);bp.face=1;co1.g.position.set(2.6,0,-.7);hp=P(hp,{shirt:'#ffd23f',mouth:'wobble',eyes:'wide',look:[0,-.3]});
    for(const o of [bp,sp,c1p,c2p])Object.assign(o,{shirt:'#2b2b33',mouth:'smile'});show(oBel,t>wt(S.i,'belong')-.6,V(1.2,2.1,-.3),.6*back(clamp((t-wt(S.i,'belong')+.6)/.3)));autoCam(t,S,V(1.2,1.2,-.5),3.8,{pre:[-15,15,8,6,1,.9]})}
   else if(sn==='good_study'||sn==='good_why'){boss.g.visible=false;co2.g.visible=false;co1.g.position.set(2.5,0,-.6);samO.g.visible=sn==='good_why';samO.g.position.set(2.6,0,-.6);co1.g.visible=sn==='good_study';offHmm.g.position.set(1.6,0,-.5);
    hp=P(hp,{face:1,arms:[[-20,30],[120,-30]],mouth:'smile',eyes:'happy',look:[1,0]});c1p.mouth='grin';sp.mouth='grin';
    if(sn==='good_study'){b6A=0}if(sn==='good_why'){show(oAsk,t>wt(S.i,'questions')-.2,V(1.6,1.9,-.4),.6*back(clamp((t-wt(S.i,'questions')+.2)/.3)));hp.mouth='grin'}
    autoCam(t,S,V(2.0,1.2,-.6),3.0,{pre:[-20,10,8,6,1,.9]})}
   else if(sn==='t4_send'){boss.g.visible=false;samO.g.visible=false;co1.g.visible=false;co2.g.visible=false;const s0=sit(offHmm,0,.48,-1.05,1);Object.assign(hp,s0,{face:1,arms:[[-20,30],[60,-100]],look:[.2,-.8]});offHmm.g.position.x=.1;
    b6A=1;const ws=wt(S.i,'ninety'),wn=wt(S.i,'nothing');const p=t<ws?lerp(80,99,clamp(k/(ws-S.t0)))*(1):90;bar6.querySelector('.ff').style.width=p+'%';bar6.querySelector('.ff').style.background=t<ws?'#ffd23f':'#9be37a';
    bar6.querySelector('.pc').textContent=t<ws?`${p.toFixed(0)}%... still not perfect`:t<wn?'90% → SENT ✓':'✓ NOTHING BAD HAPPENED';Object.assign(hp,t<wn?{mouth:'wobble',eyes:'wide'}:{mouth:'grin',eyes:'happy',arms:[[-150,-20],[150,20]],legs:s0.legs});autoCam(t,S,V(.6,1.1,-1.2),2.8,{pre:[-40,-20,8,6,1,.9]})}}
  if(boss.g.visible)draws.push(boss.draw(G(bp)));if(samO.g.visible)draws.push(samO.draw(G(sp)));if(co1.g.visible)draws.push(co1.draw(G(c1p)));if(co2.g.visible)draws.push(co2.draw(G(c2p)));draws.push(offHmm.draw(G(hp)))}
 // ================= CLASS =================
 if(['cls_study','cls_said','cls_name','cls_def','why_kids2','why_kids3','t5_yet'].includes(sn)){scene=CLS;board6({cls_study:'study',cls_said:'said',cls_name:'name',cls_def:'def',why_kids2:'praise',why_kids3:'choice',t5_yet:'yet'}[sn]);
  cHmmC.g.position.set(.8,0,.3);teacher.g.position.set(-2.8,0,-3.0);const tf=towards(teacher,cHmmC);const kid=sn.startsWith('why_kids');
  draws.push(teacher.draw(G({face:tf,shirt:kid?'#7a5cc8':'#2e9e6b',bubble:kid?bobHair:bunHair,mouth:'smile',eyes:'open',look:[tf,0],arms:[[-20,30],[150,-20]]})),cHmmC.draw(G({face:-1,shirt:'#fff',mouth:sn==='t5_yet'?'grin':'flat',eyes:blink(t)?'closed':'open',look:[-.6,0],arms:[[-20,30],[20,-30]]})));
  students.forEach((st,i)=>{const easy=sn==='why_kids3'&&i%2===0;draws.push(st.card.draw(G({face:i%2?1:-1,shirt:st.c,arms:sn==='why_kids3'&&!easy?[[-150,-20],[150,20]]:[[-30,60],[30,-60]],mouth:easy?'smile':'grin',eyes:blink(t,i*.4)?'closed':'open',look:[i%2?.4:-.4,.6]})))});
  setCam(orbit(V(-.8,1.8,-2.8),lerp(-12,12,u),8,lerp(5.0,4.3,ease(u))),V(-.6,1.9,-3.3),0,44)}
 // ================= HQ =================
 if(set==='hq'){scene=HQ;hqHemi.intensity=1.2;hqKey.intensity=1.6;HQ.background.set('#1a0f22');const alarm=sn==='hq_alarm';sirenL.intensity=alarm?(Math.sin(t*12)>0?6:0):0;sirenL.userData.m.emissiveIntensity=alarm?1.5:.3;
  const sk={hq_in:'logo',hq_lib:'evid',hq_luck:'luck',hq_attr:'attr',hq_alarm:'expose'}[sn];
  await Promise.all([screenDraw(1,sk,SCREENS[sk]),screenDraw(0,'luck',SCREENS.luck),screenDraw(2,'logo',SCREENS.logo)]);
  amyg.g.position.set(-1.35,0,-.9);mgr.g.position.set(.3,0,-.7);lib.g.position.set(1.4,0,-.5);const fA=towards(amyg,mgr),fM=towards(mgr,lib);
  let ao={face:fA,shirt:'#e2453c',bubble:siren(alarm),mouth:alarm?lip(t,'A','o'):'smile',eyes:alarm?'wide':blink(t)?'closed':'open',look:[fA*.7,0],arms:alarm?[[-150,-20],[150,20]]:[[-20,30],[20,-30]]};
  let mo={face:fM,shirt:'#2f6fd6',shirtMark:tieMark,bubble:glassesF(fM),mouth:sn==='hq_luck'?lip(t,'M','flat'):'flat',eyes:blink(t,1)?'closed':'open',look:[fM*.7,0],arms:sn==='hq_luck'?[[-20,30],[150,-10]]:[[-20,30],[90,-40]],hand:(p1,p2)=>propClip(p2)};
  const fl=towards(lib,mgr);let lo={face:fl,shirt:'#7a5cc8',bubble:glassesF(fl),mouth:sn==='hq_lib'?lip(t,'U','grin'):'smile',eyes:'open',look:[fl*.5,0],arms:[[-20,40],[sn==='hq_lib'?130:50,-80]],hand:(p1,p2)=>propFiles(p2)};
  if(sn==='hq_luck')lo.mouth='o';if(alarm)amyg.g.position.x=-1.35+Math.sin(t*9)*.15;
  draws.push(amyg.draw(G(ao)),mgr.draw(G(mo)),lib.draw(G(lo)));
  if(sn==='hq_in'){const e=eo(clamp(k/2.2));setCam(V(0,lerp(5,1.9,e),lerp(12,4.8,e)),V(0,1.6,-1.5),0,lerp(64,44,e));flash=1-clamp(k/.3)}
  else if(sn==='hq_attr')autoCam(t,S,V(0,1.9,-2.6),4.4,{pre:[-10,10,8,6,1,.85]});
  else if(sn==='hq_alarm')autoCam(t,S,V(-1.0,1.2,-.8),2.8,{pre:[-20,5,8,6,1,.9]});
  else autoCam(t,S,V(.85,1.25,-.6),2.8,{pre:[-15,10,8,6,1,.9]})}
 // ================= CAFE (trick 1) =================
 if(set==='t1'&&sn!=='t1_title'){scene=CAFE;hmmCafe.g.visible=true;samC.g.visible=true;hmmCafe.g.position.set(-.5,0,-.52);samC.g.position.set(.55,0,-.52);waiter.g.position.set(-3.5,0,-3);
  let hp={face:1,mouth:'flat',eyes:'open',look:[1,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propMug2(p2)},sp=P(SAM,{face:-1,mouth:'smile',eyes:'open',look:[-1,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propMug2(p2)});
  if(sn==='t1_say')hp=P(hp,{mouth:lip(t,'H','wobble'),look:[1,.4]});
  if(sn==='t1_sam'){sp=P(sp,{mouth:lip(t,'S','grin'),eyes:'wide',arms:[[-150,-20],[150,20]],hand:null});hp=P(hp,{mouth:'o',eyes:'wide'});show(meTooL,t>wt(S.i,'Me'),V(.55,2.3,-.5),.6*back(clamp((t-wt(S.i,'Me'))/.3)))}
  if(sn==='t1_why'){hp=P(hp,{mouth:'grin',eyes:'happy'});sp=P(sp,{mouth:'grin',eyes:'happy'});show(paddleL,t>wt(S.i,'paddling'),V(0,2.35,-.5),.7*back(clamp((t-wt(S.i,'paddling'))/.3)))}
  draws.push(hmmCafe.draw(G(hp)),samC.draw(G(sp)));autoCam(t,S,V(0,1.25,-.5),3.2,{pre:[-20,10,8,6,1,.9]})}
 // ================= JAR =================
 if(sn==='t2_jar'||sn==='end_jar'){scene=JAR;jarHmm.g.position.set(1.2,0,-.55);const end=sn==='end_jar';
  jarCk[0].forEach((c,i)=>c.visible=end?i<13:i<Math.min(13,2+Math.floor(k*1.6)));jarCk[1].forEach(c=>c.visible=false);
  show(evL6,true,V(-.55,1.92,-1.2),.9);
  if(!end)['job','problem','thank'].forEach((f,i)=>{const w=wt(S.i,f);show(winL[i],t>w,V(.55,1.75-i*.24,-.8),.6*back(clamp((t-w)/.3)))});
  else show(belL,t>wt(S.i,'belong'),V(.55,1.6,-.8),.75*back(clamp((t-wt(S.i,'belong'))/.3)));
  draws.push(jarHmm.draw(G({face:-1,mouth:'grin',eyes:end?'happy':'open',look:[-1,0],arms:[[-20,30],[120,-60]],hand:(p1,p2)=>propNote6(p2)})));
  if(end){const e=ease(u);setCam(orbit(V(0,1.3,-1.1),lerp(-10,10,e),lerp(12,8,e),lerp(2.6,3.4,e)),V(.1,1.35,-1.1),0,44)}else autoCam(t,S,V(.25,1.35,-1.1),2.6,{pre:[-15,15,10,6,1,.9]})}
 // ================= PARK: duck + growth =================
 if(sn.startsWith('why_duck')){scene=PRK;pHmm.g.visible=true;pHmm.g.position.set(-.3,0,.8);draws.push(pHmm.draw(G({face:1,mouth:'smile',eyes:'open',look:[1,0],arms:[[-20,30],[20,-30]]})));autoCam(t,S,V(-.3,1.0,.8),3.6);
  dkA=sn==='why_duck'?clamp((k-1.2)/.4):1;duck.innerHTML=duckSVG(t,sn==='why_duck3'?3:1,sn!=='why_duck'&&!(sn==='why_duck2'&&t<wt(S.i,'under')));
  if(sn==='why_duck3'){const w=wt(S.i,'pluralistic');if(t>w){const lb=duck.querySelector('svg');lb.insertAdjacentHTML('beforeend',`<rect x="330" y="560" width="840" height="100" rx="20" fill="#ffd23f" stroke="#16141b" stroke-width="5"/><text x="750" y="628" text-anchor="middle" font-family="Pop" font-weight="800" font-size="50" fill="#16141b">PLURALISTIC IGNORANCE</text>`)}}}
 if(sn==='good_grow'){scene=PRK;pHmm.g.visible=true;pHmm.g.position.set(-.4,0,.6);plant.visible=true;const g=clamp(k/(D*.85));plant.position.set(.5,0,.5);plant.scale.set(1.4,Math.max(.05,g)*1.4,1.4);leaves.forEach((l,i)=>l.scale.setScalar(clamp(g*4-i)));flower.scale.setScalar(clamp(g*4-3));
  draws.push(pHmm.draw(G({face:1,mouth:'grin',eyes:'happy',look:[1,-.4],arms:[[-20,30],[120,-30]]})));show(growL,k>D*.6,V(0,2.4,.5),.8*back(clamp((k-D*.6)/.3)));autoCam(t,S,V(0,1.2,.5),3.2)}
 // ================= TITLE-STYLE =================
 if(scene===TIT){
  qms.forEach(g=>{const d=g.userData;const a=d.a+t*d.sp;g.position.set(Math.cos(a)*d.r,1.3+Math.sin(a)*d.r*.75,d.z+((t*2)%3));g.rotation.y=t*.8+d.s;g.rotation.x=Math.sin(t+d.s)*.4});
  rings.forEach((r,i)=>{r.rotation.z=t*.2*(i%2?1:-1)});
  let hp={arms:[[-12,10],[22,-160]],frontArm:1,look:[.4,-1],mouth:'smile',eyes:blink(t)?'closed':'open',head:{rot:-6}};
  const QUO=['quote_maya','quote_ein','quote_end','why_kids4','bonus','why_dk','why_dk2','why_kids','stat70'];
  if(sn==='tricks'||/_title$/.test(sn)||/_intro$/.test(sn))hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,-.5]};
  if(QUO.includes(sn)||set==='cyc')hp={arms:[[-20,30],[150,-20]],mouth:'smile',eyes:'open',look:[.6,-.3]};
  if(sn==='outro')hp={arms:[[-20,30],[128,-8]],mouth:'grin',eyes:'open',look:[.8,-.2]};
  if(sn==='outro2'){hp=k<2?{arms:[[-30,40],[-20,-150]],frontArm:0,mouth:'o',eyes:'open',look:[0,-.4]}:{arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,0]}}
  const TY=['type_perf','type_exp','type_gen','type_solo','type_hero'];const ti=TY.indexOf(sn);
  if(ti>=0){hp=[{arms:[[-20,30],[120,-40]],hand:(p1,p2)=>propMag(p2),mouth:'frown',eyes:'squint',look:[1,.3]},{arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propBooks(p2),bubble:gradCap,mouth:'wobble',eyes:'open',look:[.6,-.3]},
   {bubble:crownF,arms:[[-150,-20],[150,20]],mouth:t>S.t0+D*.5?'frown':'grin',eyes:t>S.t0+D*.5?'squint':'happy',look:[0,-.3]},{bubble:shades,arms:[[-60,100],[60,-100]],mouth:'flat',eyes:'open',look:[0,0]},
   {shirtMark:capeMark,arms:[[-150,-40],[30,-150]],frontArm:1,mouth:'grin',eyes:'wide',sweat:1,look:[0,-.4]}][ti];show(typeL[ti],k>.8,V(0,2.2,.3),1.1*back(clamp((k-.8)/.3)))}
  if(sn==='type_h')hp={bubble:C=>crownF(C)+shades(C),shirtMark:capeMark,arms:[[-20,30],[120,-40]],hand:(p1,p2)=>propMag(p2),mouth:lip(t,'H','wobble'),eyes:'open',look:[0,0]};
  hmmT.face();draws.push(hmmT.draw(G(hp)));
  if(sn==='title'){const e=eo(clamp(k/3.5));setCam(orbit(V(0,.9,0),lerp(-70,10,e),lerp(-8,14,e),lerp(6.5,3.6,e)),V(0,lerp(.6,1.05,e),0),lerp(-.15,0,e),44);titleA=clamp((k-1.0)/.3);if(k<.25)flash=1-k/.25}
  else if(['recap','recap2','outro','outro2'].includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.6),V(-1.2,1.2,0),0,44);
  else if(QUO.includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.4),V(1.3,1.1,0),0,44);
  else if(ti>=0||sn==='type_h')setCam(orbit(V(0,1.1,0),lerp(-15,15,u),8,3.0),V(0,1.4,0),0,46);
  else autoCam(t,S,V(0,.9,0),3.6,{pre:[[-60,-20,-6,10,1.6,1.05],[40,0,20,10,1.4,1.0],[-20,30,4,14,1.2,.95],[70,20,10,6,1.5,1.0]][S.i%4]})}
 if(set==='cyc'&&sn!=='cyc_intro'){cyA=clamp(k/.3);const act={cyc_1:1,cyc_2:2,cyc_3:3,cyc_4:4,cyc_5:5}[sn];const prog=sn==='cyc_5'?4+clamp(k/D)*5:sn==='cyc_1'?(t>wt(S.i,'anxious')?1:0):act;
  const a=-Math.PI/2+prog*2*Math.PI/5;const dot=cyc.querySelector('.dot');dot.setAttribute('cx',440+Math.cos(a)*300);dot.setAttribute('cy',440+Math.sin(a)*300);
  cyc.querySelectorAll('.nd').forEach((n,i)=>{const on=sn==='cyc_5'?1:i<=Math.floor(prog);n.style.opacity=on?1:.25;const cur=Math.round(prog)%5===i;n.style.transform=`scale(${cur?1.12:1}${sn==='cyc_5'&&i===1?`) scale(${(1+clamp(k/D)*.35).toFixed(2)}`:''})`})}
 if(sn==='stat70'){ppA=clamp(k/.4);ppl.querySelectorAll('.pp').forEach((p,i)=>{const a=clamp((k-.5-i*.15)/.25);p.style.opacity=a;p.style.transform=`translateY(${(1-a)*30}px)`})}
 // ================= overlays =================
 $('flash').style.background='#fff';$('flash').style.opacity=clamp(flash).toFixed(3);$('c').style.filter=filt;
 $('stamp').style.opacity=0;$('meter').style.opacity=0;$('rec').style.opacity=0;$('loop').style.opacity=0;LAPO.style.opacity=0;news.style.opacity=0;gr.style.opacity=0;ck.style.opacity=0;zr.style.opacity=0;
 cyc.style.opacity=cyA;ppl.style.opacity=ppA;duck.style.opacity=dkA;bar6.style.opacity=b6A;hrs.style.opacity=hrA;
 if(cyA>0||dkA>0)$('c').style.filter='blur(5px) brightness(.55)';
 const tt=$('title');tt.style.opacity=titleA>0?1:0;if(titleA>0){const kk=t-S.t0-1.0;tt.querySelectorAll('.s').forEach((s,i)=>{const a=clamp((kk-i*.1)/.25);s.style.opacity=a;s.style.transform=`scale(${lerp(.3,1,back(a))}) translateY(${(1-a)*30}px)`})}
 const bn=$('banner');
 if(ex.banner){const dur=Math.min(2.8,D);const a=clamp(k/.25)*(1-clamp((k-dur+.3)/.3));bn.querySelector('.k').textContent=ex.banner[0];bn.querySelector('.v').textContent=ex.banner[1];bn.style.opacity=a;bn.style.transform=`translate(-50%,-50%) scale(${lerp(.6,1,back(clamp(k/.35))).toFixed(3)})`;
  $('c').style.filter=`blur(${(6*a).toFixed(1)}px) brightness(${(1-.35*a).toFixed(2)})`}else bn.style.opacity=0;
 const cr=$('corner');if(ex.corner){cr.textContent=ex.corner;const prevSame=L[S.i-1]&&L[S.i-1].ex&&L[S.i-1].ex.corner===ex.corner;cr.style.opacity=prevSame?1:clamp(k/.3);cr.style.transform=`translateX(${prevSame?0:lerp(-40,0,eo(clamp(k/.3)))}px)`}else cr.style.opacity=0;
 const sb=$('stat');const stt=(l1,l2,v1,v2,p1,p2,w1,w2)=>{sb.style.opacity=1;const r1=$('st1'),r2=$('st2');r1.querySelector('.lb').textContent=l1;r2.querySelector('.lb').textContent=l2;const g1=clamp((t-w1+.2)/1.0),g2=clamp((t-w2+.1)/1.0);
  r1.style.opacity=clamp((t-w1+.4)/.3);r1.querySelector('.ff').style.width=(v1*eo(g1))+'%';r1.querySelector('.pc').textContent=p1;r2.style.opacity=clamp((t-w2+.3)/.3);r2.querySelector('.ff').style.width=(v2*eo(g2))+'%';r2.querySelector('.pc').textContent=p2};
 if(sn==='why_dk2')stt('ACTUAL SCORE','THEIR GUESS',86,62,'TOP 14%','ABOVE AVG?',wt(S.i,'top'),wt(S.i,'guessed'));
 else if(sn==='good_study')stt('IMPOSTOR THOUGHTS','NO IMPOSTOR THOUGHTS',80,60,'RATED BETTER','',wt(S.i,'coworkers'),wt(S.i,'better'));
 else sb.style.opacity=0;
 const rc=$('recap');if(sn==='recap'||sn==='recap2'){const items=sn==='recap'?[['SUCCESS FEELS NOT "REAL"','real'],['THE IMPOSTOR CYCLE','cycle'],['WINS FILED UNDER LUCK','luck'],['EXPERTS UNDERESTIMATE','underestimate'],['EVERYONE HIDES THE PADDLING','paddling']]:[['SAY IT OUT LOUD','say'],['KEEP AN EVIDENCE JAR','jar'],['REWRITE THE LUCK STORY','luck'],['PRACTICE GOOD ENOUGH','enough'],['ADD THE WORD "YET"','yet']];
  const key=items.map(x=>x[0]).join();if(rc.dataset.k!==key){rc.dataset.k=key;rc.innerHTML=items.map(([x],i)=>`<div class="it"><b>${sn==='recap2'?i+1:'✓'}</b>${x}</div>`).join('')}
  rc.style.opacity=1;rc.style.left='62%';rc.style.width='1100px';rc.querySelectorAll('.it').forEach((el,i)=>{el.style.fontSize='42px';const w=wt(S.i,items[i][1]);const a=clamp((t-w+.2)/.3);el.style.opacity=a;el.style.transform=`translateX(${(1-eo(a))*-80}px)`})}else rc.style.opacity=0;
 const sbb=$('subs2');if(sn==='outro'){const a=clamp(k/.4);sbb.style.opacity=a;const cl=k>2.2;sbb.querySelector('.btn').className='btn'+(cl?' on':'');sbb.querySelector('.btn').innerHTML=cl?'✓ SUBSCRIBED':'🔔 SUBSCRIBE';
  const cu=sbb.querySelector('.cur');cu.style.left=lerp(600,330,eo(clamp((k-.6)/1.4)))+'px';cu.style.top=lerp(260,70,eo(clamp((k-.6)/1.4)))+'px';sbb.style.transform=`translateX(-50%) scale(${k>2.1&&k<2.35?.94:1})`}else sbb.style.opacity=0;
 const b3=$('big3');const resetB=()=>{b3.style.background='none';b3.style.padding='0';b3.style.left='0';b3.style.right='0';b3.style.textAlign='center';b3.style.transform='none'};
 const quote=(html,top=150,fs=70)=>{b3.style.opacity=clamp((k-.3)/.4);b3.innerHTML=html;b3.style.fontSize=fs+'px';b3.style.top=top+'px';b3.style.left='560px';b3.style.right='40px';b3.style.textAlign='left';b3.style.transform='none';b3.style.background='rgba(10,12,30,.82)';b3.style.padding='30px 40px';b3.style.borderRadius='24px'};
 if(sn==='tricks'){resetB();const w=wt(S.i,'5');const a=clamp((t-w)/.25);b3.style.opacity=a;b3.textContent='5 TRICKS';b3.style.fontSize='220px';b3.style.transform=`scale(${lerp(.4,1,back(a)).toFixed(3)})`;b3.style.top='170px'}
 else if(sn==='stat70'){resetB();const w=wt(S.i,'70');const a=clamp((t-w)/.25);b3.style.opacity=a;b3.innerHTML='~70%<div style="font-size:50px;margin-top:-20px">FEEL IT AT SOME POINT</div>';b3.style.fontSize='190px';b3.style.top='110px';b3.style.transform=`scale(${lerp(.4,1,back(a)).toFixed(3)})`}
 else if(sn==='quote_maya')quote('"I have written eleven books, but each time I think, <span style=\'color:#ffd23f\'>uh oh, they\'re going to find me out</span>."<div style="font-size:40px;margin-top:20px;color:#bbb">— Maya Angelou</div>',140,58);
 else if(sn==='quote_ein')quote('"...I feel compelled to think of myself as an <span style=\'color:#ffd23f\'>involuntary swindler</span>."<div style="font-size:40px;margin-top:20px;color:#bbb">— Albert Einstein</div>',160,58);
 else if(sn==='quote_end')quote('The feeling<br>is <span style=\'color:#e2453c\'>not</span> the truth.',200);
 else if(sn==='why_dk')quote('Dunning-Kruger<br><span style=\'color:#ffd23f\'>has a flip side</span>',210);
 else if(sn==='why_kids')quote('How were you<br><span style=\'color:#ffd23f\'>praised</span> as a kid?',210);
 else if(sn==='why_kids4')quote('"The smart one"<br>→ every mistake<br>feels like <span style=\'color:#e2453c\'>proof</span>.',190);
 else if(sn==='bonus')quote('Compliment?<br>Just say:<br><span style=\'color:#9be37a\'>"Thank you."</span>',190);
 else if(sn==='outro2'){resetB();b3.style.opacity=clamp((k-2.5)/.4);b3.textContent='THANKS FOR WATCHING';b3.style.fontSize='110px';b3.style.top='160px'}
 else{b3.style.opacity=0;resetB()}
 subs(t);
 CARDS.forEach(c=>c.face());BB.forEach(o=>o.quaternion.copy(cam.quaternion));
 await Promise.all(draws);
 ren.render(scene,cam);
};
await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');
await window.frame(0);
document.body.dataset.ready=1;
