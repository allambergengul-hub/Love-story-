// =================== EPISODE 4: the doorway effect (sets + frame), appended after ep1/ep2/ep3 sets ===================
Object.assign(ICON2,{
 scissors:()=>`<g transform="translate(0 -230) rotate(-30)"><circle cx="-40" cy="60" r="34" fill="none" stroke="#e2453c" stroke-width="18"/><circle cx="40" cy="60" r="34" fill="none" stroke="#e2453c" stroke-width="18"/><path d="M-22 34 L40 -120 L10 -120 L-6 30Z M22 34 L-40 -120 L-10 -120 L6 30Z" fill="#d6dbe3" stroke="${K}" stroke-width="7"/><circle cx="0" cy="12" r="9" fill="${K}"/></g>`,
 key:()=>`<g transform="translate(0 -220)"><circle cx="-60" cy="0" r="46" fill="#ffd23f" stroke="${K}" stroke-width="9"/><circle cx="-60" cy="0" r="16" fill="#fff"/><path d="M-14 -12 H90 V12 H70 V40 H50 V12 H-14Z" fill="#ffd23f" stroke="${K}" stroke-width="8"/></g>`,
 bulb:()=>`<g transform="translate(0 -230)"><path d="M-60 0 C-60 -90 60 -90 60 0 C60 40 32 52 28 84 L-28 84 C-32 52 -60 40 -60 0Z" fill="#ffe14d" stroke="${K}" stroke-width="9"/><path d="M-24 104 H24 M-18 124 H18" stroke="${K}" stroke-width="9" stroke-linecap="round"/></g>`,
});
const propScissors=(p)=>`<g transform="translate(${p[0]} ${p[1]-14}) rotate(-50) scale(.32)">${ICON2.scissors().replace('translate(0 -230) rotate(-30)','translate(0 0)')}</g>`;
const propRibbon=(p)=>`<path d="M${p[0]} ${p[1]-6} q20 30 -6 60 q-24 30 6 64" fill="none" stroke="#e2453c" stroke-width="9" stroke-linecap="round"/><path d="M${p[0]-14} ${p[1]-14} l14 8 l14 -8 l-4 16 l-10 -2 l-10 2z" fill="#e2453c" stroke="${K}" stroke-width="3"/>`;
const propCube=(p,c='#2f6fd6')=>`<g transform="translate(${p[0]} ${p[1]-26})"><path d="M-24 -10 L0 -22 L24 -10 L24 16 L0 28 L-24 16Z" fill="${c}" stroke="${K}" stroke-width="4"/><path d="M-24 -10 L0 2 L24 -10 M0 2 V28" fill="none" stroke="${K}" stroke-width="4"/></g>`;
const propCarton=(p)=>`<g transform="translate(${p[0]} ${p[1]-34})"><rect x="-40" y="-30" width="80" height="62" rx="4" fill="#c99a5b" stroke="${K}" stroke-width="5"/><path d="M-40 -16 H40 M0 -30 V-16" stroke="${K}" stroke-width="4"/></g>`;
const maskF=(C)=>`<rect x="${C[0]-44}" y="${C[1]-40}" width="88" height="44" rx="18" fill="rgba(160,220,255,.55)" stroke="${K}" stroke-width="6"/><path d="M${C[0]+44} ${C[1]-20} q30 0 30 -40 v-50" fill="none" stroke="#ffd23f" stroke-width="10" stroke-linecap="round"/>`;
const wetMark=`<path d="M-26 -230 H26" stroke="#ffd23f" stroke-width="6"/>`;

// ---------- HALL extras: living room (z>0) + kitchen (z<0) ----------
let fDoor,fLight,gift,bow,pickle;{const sc=HAL;
 add(sc,new THREE.CircleGeometry(1.6,40),std('#c8a8ff'),1.0,.006,2.0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,rbox(2.2,.45,.8,.08),std('#41b3a3'),-2.4,.23,2.6);add(sc,rbox(2.2,.6,.22,.08),std('#41b3a3'),-2.4,.6,2.95);
 add(sc,rbox(1.0,.4,.6,.04),std('#8a5a3a'),1.4,.2,1.9);
 gift=new THREE.Group();gift.position.set(1.4,.4,1.9);sc.add(gift);add(sc,rbox(.38,.26,.3,.02),std('#ffd23f'),0,.13,0,{to:gift});
 bow=new THREE.Group();gift.add(bow);add(sc,rbox(.4,.04,.06,.01),std('#e2453c'),0,.27,0,{to:bow});add(sc,rbox(.06,.04,.32,.01),std('#e2453c'),0,.27,0,{to:bow});add(sc,new THREE.TorusGeometry(.06,.02,8,16),std('#e2453c'),0,.32,0,{to:bow});
 add(sc,new THREE.PlaneGeometry(.5,.36),std('#fff',{side:THREE.DoubleSide,transparent:true,opacity:.9}),1.15,.41,1.75,{r:[-Math.PI/2,0,.4],cast:false});

 // fridge door + light + pickle
 fDoor=new THREE.Group();fDoor.position.set(-3.6,0,-2.13);sc.add(fDoor);add(sc,rbox(.8,1.8,.06,.03),std('#f4f6fa'),.4,.9,0,{to:fDoor});add(sc,rbox(.04,.5,.06,.01),std('#999'),.7,1.1,.06,{to:fDoor});
 fLight=new THREE.PointLight('#dff4ff',0,3,1.5);fLight.position.set(-3.2,1.1,-1.9);sc.add(fLight);
 pickle=add(sc,new THREE.CapsuleGeometry(.05,.16,6,10),std('#5fae5a'),-3.15,1.1,-2.25,{r:[0,0,Math.PI/2]});
 for(const [x,c] of [[-3.4,'#e2453c'],[-2.95,'#fff']])add(sc,new THREE.CylinderGeometry(.06,.06,.2,12),std(c),x,1.12,-2.3);
 add(sc,rbox(.4,.5,.35,.04),std('#2b2b33'),2.6,1.05,-2.4);add(sc,new THREE.CylinderGeometry(.06,.05,.1,12),std('#fff'),2.6,.85,-2.25);
 add(sc,rbox(1.4,.18,.6,.02),std('#a06a42'),3,.9,-2.4);
}
const hmm4=new Card(HAL,1.6);
const flood=['snack','mail','phone','heart'].map(k=>iconC(HQ,k,0,.5));
const blankQ=[0,1,2].map(()=>iconCard(HAL,'qm',.45));
const hBulb=iconC(HAL,'bulb',0,.55),bigSc=iconC(HAL,'scissors',0,1.6,false),hKey=iconC(HAL,'key',0,.6);
const boundL=label3(HAL,'EVENT BOUNDARY',{col:'#fff',bg:'#7a5cc8',fs:80,W:1.3,w:1024,h:170});
const sameL=label3(HAL,'SAME ROOM',{col:'#16141b',bg:'#9be37a',fs:90,W:1.0,w:768,h:180}),diffL=label3(HAL,'THROUGH A DOOR',{col:'#fff',bg:'#e2453c',fs:80,W:1.2,w:1024,h:180});
const sayL=label3(HAL,'"SCISSORS!"',{col:'#16141b',bg:'#ffd23f',fs:100,W:1.0,w:768,h:190});
const vagueL=label3(HAL,'GET... SOMETHING?',{col:'#fff',bg:'#7a5cc8',fs:80,W:1.2,w:1024,h:170}),clearL=label3(HAL,'RED SCISSORS · TOP DRAWER',{col:'#16141b',bg:'#9be37a',fs:64,W:1.6,w:1024,h:150});
const rebL=['WHERE WAS I?','WHAT WAS I LOOKING AT?','WHAT WAS I HOLDING?'].map(t=>label3(HAL,t,{col:'#fff',bg:'rgba(20,20,40,.85)',fs:60,W:1.5,w:1024,h:150}));
const noteL=label3(HAL,'NOTE: scissors ✓',{col:'#16141b',bg:'#fff',fs:80,W:1.1,w:1024,h:170});
const wowL=label3(HAL,'✨ PERFECT ✨',{col:'#16141b',bg:'#ffd23f',fs:90,W:1.0,w:768,h:180});

// ---------- DIVE scene ----------
const DIVE=new THREE.Scene();const bubs=[],weeds=[];{const sc=DIVE;const R=RS(201);
 sc.background=new THREE.Color('#0d4f7a');sc.fog=new THREE.Fog('#0d4f7a',4,16);
 add(sc,new THREE.PlaneGeometry(40,40,30,30),std('#e3cf9a'),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 for(let i=0;i<14;i++){const x=(R()-.5)*12,z=-1-R()*8;add(sc,new THREE.DodecahedronGeometry(.3+R()*.5,0),std('#7a8a8f',{flatShading:true}),x,.1,z)}
 for(let i=0;i<26;i++){const g=new THREE.Group();g.position.set((R()-.5)*12,0,-.5-R()*8);sc.add(g);const h=.8+R()*1.6;for(let k=0;k<5;k++)add(sc,new THREE.SphereGeometry(.09,8,6),std(['#3aa35a','#2e8a4a','#5fbf6a'][k%3]),Math.sin(k)*.05,k*h/5+.1,0,{to:g}).scale.set(1,2.4,1);weeds.push(g)}
 for(let i=0;i<60;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.03+R()*.03,10,8),new THREE.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.7,roughness:.1}));b.userData={x:(R()-.5)*6,z:-R()*5+1,s:.3+R()*.5,o:R()*10};sc.add(b);bubs.push(b)}
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.8,14),new THREE.MeshBasicMaterial({color:'#bfe9ff',transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false}));m.position.set(-4+i*2,6,-3);m.rotation.z=.3;sc.add(m)}
 const sun=new THREE.DirectionalLight('#bfe9ff',2.2);sun.position.set(2,10,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sc.add(sun);sc.add(new THREE.HemisphereLight('#8fd4ff','#2a4a5a',1.6));
}
const diver=new Card(DIVE,1.6),diver2=new Card(DIVE,1.55),diver3=new Card(DIVE,1.5),landD=new Card(PRK,1.6);
const dKey=iconC(DIVE,'key',0,.7);
const slateL=label3(DIVE,'',{});DIVE.remove(slateL);

// ---------- class board ----------
function board4(key){if(board.key===key)return;board.key=key;const x=board.x;x.fillStyle='#fbfbf8';x.fillRect(0,0,1024,512);x.strokeStyle='#8a5a3a';x.lineWidth=24;x.strokeRect(0,0,1024,512);x.textAlign='center';
 x.fillStyle='#2f6fd6';x.font='900 80px Mont';x.fillText('THE DOORWAY EFFECT',512,200);x.fillStyle='#e2453c';x.font='700 46px Mont';x.fillText('Radvansky · University of Notre Dame',512,300);board.t.needsUpdate=true}

// ---------- HQ screens ----------
const slotScr=(items,title,cross=-1)=>x=>{x.fillStyle='#fffdf4';x.fillRect(40,40,944,520);x.fillStyle='#16141b';x.font='900 58px Mont';x.textAlign='center';x.fillText(title,512,120);
 for(let i=0;i<4;i++){const y=170+i*92;x.strokeStyle='#bbb';x.lineWidth=4;x.strokeRect(160,y,704,74);x.fillStyle=i===cross?'#bbb':'#16141b';x.font='800 46px Mont';x.fillText(items[i]||'',512,y+53);if(i===cross){x.strokeStyle='#e2453c';x.lineWidth=10;x.beginPath();x.moveTo(200,y+38);x.lineTo(824,y+38);x.stroke()}}};
Object.assign(SCREENS,{
 wm1:slotScr(['GET SCISSORS ✂','','',''],'WORKING MEMORY'),
 wmFile:x=>{x.fillStyle='#3a2a10';x.fillRect(0,0,1024,600);scrText(x,[['FILING: SCENE 1',80,'#ffd23f',200],['living room · present',46,'#fff',300],['get scissors',46,'#ff8fc4',380]])},
 wmFull:slotScr(['FRIDGE','COFFEE SMELL','🔔 NOTIFICATION','PICKLE'],'WORKING MEMORY: FULL'),
 wmQ:x=>{scrText(x,[['???',220,'#ffd23f',380]])},
 scene2:x=>{x.fillStyle='#111';x.fillRect(0,0,1024,600);scrText(x,[['SCENE 2',140,'#fff',330],['KITCHEN',60,'#7ad3ff',430]])},
});

// ---------- overlays ----------
const hud=document.createElement('div');hud.style.cssText='position:absolute;left:60px;top:150px;font-family:"DejaVu Sans Mono",monospace;font-weight:bold;color:#9be37a;font-size:40px;text-shadow:0 0 12px #2e9e6b;opacity:0;line-height:1.5';document.body.insertBefore(hud,$('sub'));
const askD=document.createElement('div');askD.style.cssText='position:absolute;left:50%;top:260px;width:900px;margin-left:-450px;background:rgba(5,20,10,.9);border:6px solid #9be37a;border-radius:20px;padding:34px;font-family:"DejaVu Sans Mono",monospace;font-weight:bold;color:#9be37a;font-size:52px;text-align:center;opacity:0';
askD.innerHTML='WHAT ARE YOU CARRYING?<div style="display:flex;gap:30px;justify-content:center;margin-top:30px;font-size:40px"><span style="border:4px solid;padding:10px 24px;border-radius:12px">BLUE CUBE</span><span style="border:4px solid;padding:10px 24px;border-radius:12px">RED BALL</span><span style="border:4px solid;padding:10px 24px;border-radius:12px">???</span></div>';document.body.insertBefore(askD,$('sub'));
const lbox=document.createElement('div');lbox.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0';lbox.innerHTML='<div style="position:absolute;left:0;right:0;top:0;height:120px;background:#000"></div><div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:#000"></div><div id="cutT" style="position:absolute;right:70px;top:30px;font-family:Pop;font-weight:800;font-size:56px;color:#fff;letter-spacing:4px">SCENE 1</div>';document.body.insertBefore(lbox,$('sub'));
const grid=document.createElement('div');grid.style.cssText='position:absolute;left:50%;top:150px;width:1100px;margin-left:-550px;opacity:0;font-family:Pop;font-weight:800;color:#fff';
grid.innerHTML=`<table style="border-collapse:separate;border-spacing:14px;width:100%;font-size:44px;text-align:center"><tr><td></td><td style="color:#ffd23f">TEST ON LAND</td><td style="color:#7ad3ff">TEST UNDERWATER</td></tr>
<tr><td style="color:#ffd23f;text-align:right">LEARNED ON LAND</td><td class="g" data-w="land" style="background:#2e9e6b;border-radius:18px;padding:26px">✓ BETTER</td><td class="g" data-w="land" style="background:#5a2030;border-radius:18px;padding:26px">✗ WORSE</td></tr>
<tr><td style="color:#7ad3ff;text-align:right">LEARNED UNDERWATER</td><td class="g" data-w="underwater" style="background:#5a2030;border-radius:18px;padding:26px">✗ WORSE</td><td class="g" data-w="underwater" style="background:#2e9e6b;border-radius:18px;padding:26px">✓ BETTER</td></tr></table>`;
document.body.insertBefore(grid,$('sub'));

// title text
$('title').innerHTML=`<span class="l"><span class="s">WHY</span> <span class="s">YOU</span> <span class="s r">FORGET</span></span><span class="l"><span class="s">WHY</span> <span class="s">YOU</span> <span class="s">WALKED</span> <span class="s">IN</span></span><span class="sm"><span class="s">THE DOORWAY EFFECT</span></span>`;
$('title').querySelectorAll('.l').forEach(e=>e.style.fontSize='96px');

// =================== FRAME ===================
window.frame=async function(t){await bigPanelP;await arcPanelP;await pbP;await hqMemP;await bwP;await Promise.all(ICONP);await photoPr;await tvP;
 if(!cafeImg){const tx=await memTex('cafe');cafeImg=tx.image}
 const S=shotAt(t);const sn=S.shot;const k=t-S.t0,D=S.t1-S.t0,u=k/D;let scene=TIT;const draws=[];let flash=0,filt='none',titleA=0,hudA=0,askA=0,lbA=0,gridA=0;
 [danger,hqStampP,folder,extraL,nameL,bedOld,bedWord,savedL,autoL,arcStampL,yearL,todayL,sc1,sc2,zeroL,doneL,lazyL,notL,perfectL,yawnZ,scanL,essayPaper,...arcPlus,...stepLbl,...feelL,...costL,
  lemonL,photoL3,unkL,easyL,saltL,...notes3,sheetL,famousL,...hatL,...mirL,idkL,impL,redL,boundL,sameL,diffL,sayL,vagueL,clearL,...rebL,noteL,wowL].forEach(m=>m.visible=false);
 [heartIc,dogC,doorQ,heart2,phoneI,capI,qmI,phoneJail,clothBox,...shuffle,...lunchIcons,...notif,...socks,...notifs,...boxes,...qmsR,...blankQ,...flood,hBulb,bigSc,hKey,dKey].forEach(c=>c.g.visible=false);
 pedBubbles.forEach(b=>b.visible=false);if(hqMem)hqMem.visible=false;if(bigWorry)bigWorry.visible=false;if(photoP)photoP.visible=false;
 hqZ.forEach(z=>z.visible=false);papers.forEach(p=>p.visible=false);ring.forEach(p=>p.visible=false);zz.forEach(z=>z.visible=false);balls.forEach(b=>b.visible=false);
 brain.g.visible=false;glowHead.material.opacity=0;bspot.intensity=0;cone.material.opacity=0;phoneL.intensity=0;clsSpot.intensity=0;clsCone.material.opacity=0;pX.g.visible=false;pY.g.visible=false;lazy.g.visible=false;fHmm.g.visible=false;
 socr.g.visible=false;rexP.g.visible=false;pBo.g.visible=false;hHmm.g.visible=false;landD.g.visible=false;
 const set=sn.split('_')[0];
 // ================= HALL =================
 const HALS=['hal','vr','scene','worse','t1','t2','t3','t4','bonus','end'];
 const isHal=(HALS.includes(set)&&!/_title$/.test(sn)&&!['scene_intro','worse_intro','t1_why','t2_why','end_car','end_h'].includes(sn))||sn==='hal_key';
 if(isHal){scene=HAL;fDoor.rotation.y=0;fLight.intensity=0;bow.visible=['end_gift'].includes(sn);
  const LIV=V(1.0,0,1.5),DOOR=V(0,0,0),KIT=V(-.2,0,-1.7),FR=V(-2.5,0,-1.7);
  let hp={face:1,mouth:'smile',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[20,-30]]};let pos=LIV.clone();
  const followCam=(p)=>setCam(V(p.x*.35+.2,1.5,p.z+3.0),V(p.x,1.15,p.z-.4),0,48);
  const walk=(a,b,g)=>{pos=a.clone().lerp(b,ease(clamp(g)));return g>0&&g<1};
  const living=V(1.0,1.0,1.5),kitchen=V(-.6,1.0,-1.8);
  const camLiv=(r=3.4,pre)=>autoCam(t,S,living,r,{pre:pre||[-25,15,10,8,1,.9]});
  const camKit=(tg,r=3.0,a0=150,a1=170)=>setCam(orbit(tg,lerp(a0,a1,u),10,r),tg,0,42);
  if(sn==='hal_gift'){Object.assign(hp,{arms:[[-20,30],[110,-60]],hand:(p1,p2)=>propRibbon(p2),look:[1,.6]});const e=ease(u);setCam(orbit(living,lerp(-70,-30,e),lerp(25,12,e),lerp(6.5,3.4,e)),living,0,42);flash=1-clamp(k/.4)}
  else if(sn==='hal_think'){Object.assign(hp,{mouth:lip(t,'H','smile'),arms:[[-20,30],[150,-20]],look:[-1,0]});camLiv(2.6,[-30,-10,8,6,1,.85])}
  else if(sn==='hal_walk'){const mv=walk(LIV,KIT,k/D*1.05);if(mv)Object.assign(hp,walkP(t,8),{face:-1});followCam(pos);if(pos.z<0&&pos.z>-.25)flash=.35}
  else if(sn==='hal_blank'){pos=KIT.clone();Object.assign(hp,{mouth:'o',eyes:'wide',look:[0,0],arms:[[-150,-20],[150,20]]});blankQ.forEach((q,i)=>{const a=clamp((k-.3-i*.25)/.3);q.g.visible=a>0;q.g.position.set(KIT.x-.5+i*.5,2.0+Math.sin(t*3+i)*.05,KIT.z);q.g.scale.setScalar(Math.max(.01,back(a)))});setCam(orbit(V(KIT.x,1.2,KIT.z),lerp(160,175,u),6,2.4),V(KIT.x,1.25,KIT.z),0,40)}
  else if(sn==='hal_fridge'){pos=FR.clone();const op=t>wt(S.i,'Opens')&&t<wt(S.i,'Closes')+.4;fDoor.rotation.y=op?-1.7*clamp((t-wt(S.i,'Opens'))/.4):0;fLight.intensity=op?3:0;Object.assign(hp,{face:-1,look:[-1,0],mouth:'flat',eyes:'open',arms:[[-20,30],[op?120:20,op?-40:-30]]});camKit(V(-2.8,1.1,-2.0),2.8,150,165)}
  else if(sn==='hal_back'){const mv=walk(KIT,LIV,k/2.8);if(mv)Object.assign(hp,walkP(t,8),{face:1});else Object.assign(hp,{look:[1,.6],eyes:'wide',mouth:'o'});followCam(pos)}
  else if(sn==='hal_remember'){Object.assign(hp,{mouth:lip(t,'H','grin'),eyes:'happy',arms:[[-150,-20],[150,20]]});hBulb.g.visible=true;hBulb.g.position.set(LIV.x,2.05+Math.sin(t*4)*.03,LIV.z);hBulb.g.scale.setScalar(back(clamp(k/.3)));camLiv(2.6,[10,-10,8,6,1,.85]);flash=.3*(1-clamp(k/.2))}
  else if(sn==='hal_relax'||sn==='hal_key'){Object.assign(hp,{arms:[[-20,30],[100,-60]],hand:(p1,p2)=>propScissors(p2),mouth:'smile',eyes:'open',look:[1,.4]});if(sn==='hal_key'){hKey.g.visible=true;hKey.g.position.set(LIV.x-.6,1.8+Math.sin(t*2)*.05,LIV.z);hKey.g.rotation.z=Math.sin(t*2)*.2}camLiv(3.4)}
  else if(set==='vr'){filt=sn==='vr_real'?'none':'saturate(1.5) hue-rotate(150deg) contrast(1.1)';hudA=sn==='vr_real'?0:1;
   const carry=sn==='vr_real'?(p1,p2)=>propCarton(p2):(p1,p2)=>propCube(p2);
   hud.innerHTML=`LEVEL ${S.i-9}<br>CARRYING: ${sn==='vr_ask'||sn==='vr_result'?'???':'BLUE CUBE'}`;
   if(sn==='vr_pick'){pos=LIV.clone();Object.assign(hp,{arms:[[-20,30],[100,-50]],hand:k>2?carry:null,look:[1,.6]});camLiv(3.0)}
   else if(sn==='vr_same'){const half=wt(S.i,'different');if(t<half){walk(LIV,V(3.0,0,1.8),k/2.5);show(sameL,true,V(pos.x,2.1,pos.z),1)}else{walk(LIV,KIT,(t-half)/2.5);show(diffL,true,V(pos.x,2.1,pos.z),1)}
    Object.assign(hp,walkP(t,8),{hand:carry,face:t<half?1:-1});followCam(pos)}
   else if(sn==='vr_ask'){pos=KIT.clone();askA=clamp((k-.2)/.3);Object.assign(hp,{mouth:'o',eyes:'wide',hand:carry,arms:[[-20,30],[100,-50]]});camKit(V(KIT.x,1.1,KIT.z),2.8)}
   else if(sn==='vr_result'){pos=KIT.clone();Object.assign(hp,{mouth:'wobble',eyes:'wide',sweat:1,hand:carry,arms:[[-20,30],[100,-50]]});camKit(V(KIT.x,1.1,KIT.z),3.2)}
   else{const g=(k%5)/5;walk(LIV,KIT,g*1.2);Object.assign(hp,walkP(t,8),{face:-1,hand:carry});followCam(pos)}}
  else if(sn==='scene_cut'||sn==='scene_bound'){lbA=1;const g=k/D;walk(V(.6,0,1.6),V(-.2,0,-1.6),sn==='scene_cut'?g*1.15:0);if(sn==='scene_bound')pos=V(.2,0,1.0);
   if(sn==='scene_cut')Object.assign(hp,walkP(t,8),{face:-1});lbox.querySelector('#cutT').textContent=pos.z<0?'SCENE 2':'SCENE 1';if(pos.z<0&&pos.z>-.3)flash=.5;
   if(sn==='scene_bound'){show(boundL,k>1,V(0,2.75,.15),back(clamp((k-1)/.3)));hp.look=[-1,-.3];autoCam(t,S,V(0,1.3,0),4.2,{pre:[-20,20,10,8,1,.9]})}
   else followCam(pos)}
  else if(set==='worse'){
   if(sn==='worse_multi'){walk(LIV,KIT,k/D*1.1);Object.assign(hp,walkP(t,7),{face:-1,arms:[[-20,30],[100,-80]],hand:(p1,p2)=>propPhone(p2),look:[.3,.7]});followCam(pos)}
   if(sn==='worse_tired'){pos=KIT.clone();filt='brightness(.7) saturate(.7)';Object.assign(hp,{arms:[[-30,40],[-20,-150]],frontArm:0,eyes:'closed',mouth:'o',head:{rot:12,dy:4}});camKit(V(KIT.x,1.1,KIT.z),2.6)}
   if(sn==='worse_vague'){pos=LIV.clone();const w=wt(S.i,'red');show(vagueL,t<w,V(LIV.x,2.1,LIV.z),back(clamp(k/.3)));show(clearL,t>=w,V(LIV.x,2.1,LIV.z),back(clamp((t-w)/.3)));Object.assign(hp,{mouth:t<w?'wobble':'grin',eyes:t<w?'open':'happy'});camLiv(3.0)}}
  else if(sn==='t1_say'){walk(LIV,KIT,k/D*1.1);Object.assign(hp,walkP(t,8),{face:-1,mouth:lip(t,'H','grin')});show(sayL,true,V(pos.x,1.95,pos.z),.9+.08*Math.sin(t*10));followCam(pos)}
  else if(sn==='t2_weird'){pos=KIT.clone();bigSc.g.visible=true;bigSc.g.position.set(-1.6,.2+Math.abs(Math.sin(t*4))*.3,-2.4);bigSc.g.rotation.z=Math.sin(t*5)*.4;Object.assign(hp,{mouth:'grin',eyes:'happy',arms:[[-150,-20],[150,20]]});camKit(V(-.9,1.2,-2.0),3.4,140,170)}
  else if(sn==='t3_carry'){pos=LIV.clone();Object.assign(hp,{arms:[[-20,30],[100,-60]],hand:(p1,p2)=>propRibbon(p2),mouth:'smile',look:[1,.5]});camLiv(2.8)}
  else if(sn==='t3_look'){pos=KIT.clone();const lt=wt(S.i,'look');Object.assign(hp,{arms:[[-20,30],[100,-60]],hand:(p1,p2)=>propRibbon(p2),mouth:t>lt+1?'grin':'o',eyes:t>lt+1?'happy':'wide',look:t>lt?[.4,1]:[0,0]});if(t>lt+1){hBulb.g.visible=true;hBulb.g.position.set(KIT.x,2.05,KIT.z);hBulb.g.scale.setScalar(back(clamp((t-lt-1)/.3)))}camKit(V(KIT.x,1.1,KIT.z),2.6)}
  else if(sn==='t4_back'){const mv=walk(KIT,LIV,k/D*1.1);if(mv)Object.assign(hp,walkP(t,8),{face:1});followCam(pos)}
  else if(sn==='t4_rebuild'){pos=LIV.clone();filt='blur(1.5px) saturate(.6)';Object.assign(hp,{eyes:'closed',mouth:'flat',arms:[[-20,30],[30,-150]],frontArm:1});rebL.forEach((m,i)=>{const w=wt(S.i,['Where','looking','holding'][i]);show(m,t>w,V(LIV.x+(i-1)*.8,2.3-i*.25,LIV.z),back(clamp((t-w)/.3))*.85)});camLiv(3.6)}
  else if(sn==='bonus'){pos=LIV.clone();Object.assign(hp,{arms:[[-20,30],[100,-80]],hand:(p1,p2)=>propPhone(p2),look:[.3,.7],mouth:'smile'});show(noteL,k>4,V(LIV.x,2.1,LIV.z),back(clamp((k-4)/.3)));camLiv(3.0)}
  else if(sn==='end_gift'){pos=LIV.clone();Object.assign(hp,{arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy'});show(wowL,k>1.5,V(1.4,1.25,1.9),back(clamp((k-1.5)/.3))*.8);setCam(orbit(V(1.3,.7,1.8),lerp(-40,0,ease(u)),lerp(30,16,u),2.4),V(1.3,.8,1.8),0,42)}
  hmm4.g.position.copy(pos);draws.push(hmm4.draw(G(hp)))}
 // ================= HQ =================
 if(set==='hq'){scene=HQ;hqHemi.intensity=1.2;hqKey.intensity=1.6;HQ.background.set('#1a0f22');sirenL.intensity=0;sirenL.userData.m.emissiveIntensity=.3;lever.userData.arm.rotation.z=.5;
  const sk={hq_in:'scene2',hq_board:'wm1',hq_file:'wmFile',hq_flood:'wmFull',hq_mgr:'wmQ',hq_end:'wmFile'}[sn];
  await Promise.all([screenDraw(1,sk,SCREENS[sk]),screenDraw(0,'scene2',SCREENS.scene2),screenDraw(2,'logo',SCREENS.logo)]);
  amyg.g.position.set(-1.35,0,-.9);mgr.g.position.set(.3,0,-.7);lib.g.position.set(2.7,0,.2);
  const fA=towards(amyg,mgr),fM=towards(mgr,amyg);
  let ao={face:fA,shirt:'#e2453c',bubble:siren(false),mouth:'smile',eyes:blink(t)?'closed':'open',look:[fA*.7,0],arms:[[-20,30],[20,-30]]};
  let mo={face:fM,shirt:'#2f6fd6',shirtMark:tieMark,bubble:glassesF(fM),mouth:'smile',eyes:blink(t,1)?'closed':'open',look:[fM*.7,0],arms:[[-20,30],[90,-40]],hand:(p1,p2)=>propClip(p2)};
  const fl=towards(lib,mgr);let lo={face:fl,shirt:'#7a5cc8',bubble:glassesF(fl),mouth:'smile',eyes:'open',look:[fl*.5,0],arms:[[-20,40],[50,-80]],hand:(p1,p2)=>propFiles(p2)};
  if(sn==='hq_file'||sn==='hq_end'){const g=clamp(k/2.2);lib.g.position.set(lerp(.9,2.9,ease(g)),0,lerp(-.6,.3,ease(g)));if(g<1)Object.assign(lo,walkP(t,8),{face:1,hand:(p1,p2)=>propFiles(p2)})}
  if(sn==='hq_flood'){Object.assign(mo,{mouth:'wobble',eyes:'wide',sweat:1,arms:[[-150,-20],[150,20]],hand:null});ao.mouth='grin';flood.forEach((c,i)=>{const q=clamp((k-.5-i*.6)/.3);c.g.visible=q>0;c.g.position.set(-.6+i*.6,1.9+Math.sin(t*3+i)*.05,-.6);c.g.scale.setScalar(Math.max(.01,back(q)))})}
  if(sn==='hq_mgr')Object.assign(mo,{mouth:lip(t,'M','o'),eyes:'wide',arms:[[-30,40],[-20,-150]],frontArm:0,hand:null});
  draws.push(amyg.draw(G(ao)),mgr.draw(G(mo)),lib.draw(G(lo)));
  if(sn==='hq_in'){const e=eo(clamp(k/2.5));setCam(V(0,lerp(5,1.9,e),lerp(12,4.8,e)),V(0,1.6,-1.5),0,lerp(64,44,e));flash=1-clamp(k/.3)}
  else if(sn==='hq_board')autoCam(t,S,V(0,1.9,-2.6),4.4,{pre:[-10,10,8,6,1,.85]});
  else if(sn==='hq_file'||sn==='hq_end')autoCam(t,S,V(1.8,1.1,-.2),3.8,{pre:[-30,0,10,8,1,.9]});
  else if(sn==='hq_flood')autoCam(t,S,V(.1,1.4,-1.2),4.0,{pre:[-15,15,10,6,1,.9]});
  else autoCam(t,S,V(.3,1.0,-.7),2.4,{pre:[-20,-5,6,6,1,.85]})}
 // ================= CLASS =================
 if(sn==='cls_prof'){scene=CLS;board4('d');cHmmC.g.position.set(.8,0,.3);teacher.g.position.set(-2.8,0,-3.0);const tf=towards(teacher,cHmmC);
  draws.push(teacher.draw(G({face:tf,shirt:'#c8323c',bubble:glassesF(tf),mouth:'smile',eyes:'open',look:[tf,0],arms:[[-20,30],[150,-20]]})),cHmmC.draw(G({face:-1,shirt:'#fff',mouth:'flat',eyes:blink(t)?'closed':'open',look:[-.6,0],arms:[[-20,30],[20,-30]]})));
  students.forEach((s,i)=>draws.push(s.card.draw(G({face:i%2?1:-1,shirt:s.c,arms:[[-30,60],[30,-60]],mouth:'smile',eyes:blink(t,i*.4)?'closed':'open',look:[i%2?.4:-.4,.6]}))));
  setCam(orbit(V(-.8,1.8,-2.8),lerp(-12,12,u),8,lerp(5.4,4.4,ease(u))),V(-.6,1.9,-3.3),0,44)}
 // ================= DIVE / LAND =================
 if(set==='dive'){const land=(sn==='dive_learn'&&t<wt(S.i,'underwater'))||(sn==='dive_test'&&t>=wt(S.i,'land')&&t<wt(S.i,'underwater'));
  const dv={shirt:'#2b2b33',shirtMark:wetMark,bubble:maskF,mouth:'flat',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[100,-50]],hand:(p1,p2)=>`<rect x="${p2[0]-24}" y="${p2[1]-60}" width="50" height="64" rx="6" fill="#f4f1ea" stroke="#16141b" stroke-width="4"/><path d="M${p2[0]-14} ${p2[1]-44} h30 M${p2[0]-14} ${p2[1]-30} h24 M${p2[0]-14} ${p2[1]-16} h28" stroke="#2f6fd6" stroke-width="4"/>`};
  if(land){scene=PRK;pHmm.g.visible=false;landD.g.visible=true;landD.g.position.set(-.3,0,.8);draws.push(landD.draw(G(P(dv,{mouth:'smile'}))));autoCam(t,S,V(-.3,1.0,.8),3.2,{pre:[-30,10,8,6,1,.9]})}
  else{scene=DIVE;weeds.forEach((w,i)=>{w.rotation.z=Math.sin(t*1.2+i)*.12});bubs.forEach(b=>{const d=b.userData;b.position.set(d.x+Math.sin(t+d.o)*.1,((t*d.s+d.o)%4),d.z)});
   const bob=Math.sin(t*1.5)*.06;diver.g.position.set(0,.3+bob,0);diver2.g.position.set(-1.5,.5+Math.sin(t*1.3+1)*.06,-1.2);diver3.g.position.set(1.6,.45+Math.sin(t*1.1+2)*.06,-1.6);
   let p0=P(dv);if(sn==='dive_result')Object.assign(p0,{mouth:'grin',eyes:'happy',arms:[[-150,-20],[150,20]],hand:null});
   if(sn==='dive_key'){dKey.g.visible=true;dKey.g.position.set(.7,1.7+Math.sin(t*2)*.05,0);dKey.g.rotation.z=Math.sin(t*2)*.2;p0.look=[1,-.6]}
   draws.push(diver.draw(G(p0)),diver2.draw(G(P(dv,{face:1,eyes:'open',shirt:'#1f3b5c'}))),diver3.draw(G(P(dv,{face:-1,look:[-1,0],shirt:'#3a2c5c'}))));
   if(sn==='dive_intro'){const e=eo(clamp(k/3));setCam(V(lerp(3,1.2,e),lerp(4,1.4,e),lerp(7,3.6,e)),V(0,1.0,-.5),0,46)}
   else autoCam(t,S,V(0,1.1,-.4),sn==='dive_key'?2.8:3.8,{pre:[-25,15,10,6,1,.9]})}
  if(sn==='dive_result'){gridA=clamp((k-.2)/.4);grid.querySelectorAll('.g').forEach(g=>{g.style.opacity=t>wt(S.i,g.dataset.w==='land'?'land':'Divers')-.2?1:.15})}}
 // ================= PARK (outside, doctor) =================
 if(sn==='end_car'||sn==='end_h'||sn==='normal_doc'){scene=PRK;pHmm.g.visible=true;
  if(sn==='normal_doc'){const sit=(c,x,f)=>{c.g.position.set(x,.42-150*1.55/550+.03,-.15);return {face:f,legs:[[f*80,-f*80],[f*80,-f*80]]}};pX.g.visible=true;pX.mat.opacity=1;
   draws.push(pX.draw(G(P(sit(pX,.45,-1),{shirt:'#ffffff',shirtMark:coatMark,bubble:glassesF(-1),mouth:'smile',eyes:'open',look:[-1,0],arms:[[-20,30],[50,-90]],hand:(p1,p2)=>propClip(p2)}))),pHmm.draw(G(P(sit(pHmm,-.45,1),{mouth:'flat',eyes:'open',look:[1,0],arms:[[-20,30],[20,-30]]}))));autoCam(t,S,V(0,.95,-.15),3.0)}
  else{const g=sn==='end_car'?clamp(k/D):1;pHmm.g.position.set(lerp(-2.6,-.4,ease(g)),0,.9);
   const hp=sn==='end_car'?P(walkP(t,8),{face:1,hand:(p1,p2)=>`<g transform="translate(${p2[0]} ${p2[1]-30})"><rect x="-30" y="-26" width="60" height="46" rx="4" fill="#ffd23f" stroke="#16141b" stroke-width="4"/><path d="M0 -26 V20 M-30 -4 H30" stroke="#e2453c" stroke-width="6"/></g>`}):{face:1,arms:[[-150,-20],[150,20]],mouth:lip(t,'H','o'),eyes:'wide',look:[0,0],hand:null};
   if(sn==='end_h'){qmsR.forEach((q,i)=>{if(i>2)return;q.g.visible=true;q.g.position.set(-.4+(i-1)*.45,2.1+Math.sin(t*3+i)*.05,.9);q.g.scale.setScalar(back(clamp((k-.3-i*.2)/.3))*.8)})}
   draws.push(pHmm.draw(G(hp)));autoCam(t,S,V(pHmm.g.position.x,1.1,.9),sn==='end_h'?2.6:3.6)}}
 // ================= TITLE-STYLE =================
 if(scene===TIT){
  qms.forEach(g=>{const d=g.userData;const a=d.a+t*d.sp;g.position.set(Math.cos(a)*d.r,1.3+Math.sin(a)*d.r*.75,d.z+((t*2)%3));g.rotation.y=t*.8+d.s;g.rotation.x=Math.sin(t+d.s)*.4});
  rings.forEach((r,i)=>{r.rotation.z=t*.2*(i%2?1:-1)});
  let hp={arms:[[-12,10],[22,-160]],frontArm:1,look:[.4,-1],mouth:'smile',eyes:blink(t)?'closed':'open',head:{rot:-6}};
  if(sn==='tricks'||/_title$/.test(sn)||sn==='scene_intro'||sn==='worse_intro')hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,-.5]};
  if(sn==='normal'||sn==='t1_why'||sn==='t2_why')hp={arms:[[-20,30],[150,-20]],mouth:'smile',eyes:'open',look:[.6,-.3]};
  if(sn==='outro')hp={arms:[[-20,30],[128,-8]],mouth:'grin',eyes:'open',look:[.8,-.2]};
  if(sn==='outro2'){const tt2=wt(S.i,'right');hp=t<tt2?{arms:[[-30,40],[-20,-150]],frontArm:0,mouth:'o',eyes:'open',look:[0,-.4]}:{arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,0]}}
  hmmT.face();draws.push(hmmT.draw(G(hp)));
  if(sn==='title'){const e=eo(clamp(k/3.5));setCam(orbit(V(0,.9,0),lerp(-70,10,e),lerp(-8,14,e),lerp(6.5,3.6,e)),V(0,lerp(.6,1.05,e),0),lerp(-.15,0,e),44);titleA=clamp((k-1.0)/.3);if(k<.25)flash=1-k/.25}
  else if(['recap','recap2','outro','outro2'].includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.6),V(-1.2,1.2,0),0,44);
  else if(['normal','t1_why','t2_why'].includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.4),V(1.3,1.1,0),0,44);
  else autoCam(t,S,V(0,.9,0),3.6,{pre:[[-60,-20,-6,10,1.6,1.05],[40,0,20,10,1.4,1.0],[-20,30,4,14,1.2,.95],[70,20,10,6,1.5,1.0]][S.i%4]})}
 // ================= overlays =================
 $('flash').style.background='#fff';$('flash').style.opacity=clamp(flash).toFixed(3);$('c').style.filter=filt;
 $('stamp').style.opacity=0;$('meter').style.opacity=0;$('rec').style.opacity=0;$('loop').style.opacity=0;LAPO.style.opacity=0;news.style.opacity=0;gr.style.opacity=0;ck.style.opacity=0;zr.style.opacity=0;
 hud.style.opacity=hudA;askD.style.opacity=askA;askD.style.transform=`scale(${lerp(.7,1,back(askA)).toFixed(3)})`;lbox.style.opacity=lbA;grid.style.opacity=gridA;if(gridA>0)$('c').style.filter='blur(4px) brightness(.55)';if(askA>0)$('c').style.filter=filt+' blur(3px)';
 const ti=$('title');ti.style.opacity=titleA>0?1:0;if(titleA>0){const kk=t-S.t0-1.0;ti.querySelectorAll('.s').forEach((s,i)=>{const a=clamp((kk-i*.1)/.25);s.style.opacity=a;s.style.transform=`scale(${lerp(.3,1,back(a))}) translateY(${(1-a)*30}px)`})}
 const bn=$('banner');const ex=S.ex||{};
 if(ex.banner){const dur=Math.min(2.6,D);const a=clamp(k/.25)*(1-clamp((k-dur+.3)/.3));bn.querySelector('.k').textContent=ex.banner[0];bn.querySelector('.v').textContent=ex.banner[1];bn.style.opacity=a;bn.style.transform=`translate(-50%,-50%) scale(${lerp(.6,1,back(clamp(k/.35))).toFixed(3)})`;
  $('c').style.filter=`blur(${(6*a).toFixed(1)}px) brightness(${(1-.35*a).toFixed(2)})`}else bn.style.opacity=0;
 const cr=$('corner');if(ex.corner){cr.textContent=ex.corner;const prevSame=L[S.i-1]&&L[S.i-1].ex&&L[S.i-1].ex.corner===ex.corner;cr.style.opacity=prevSame?1:clamp(k/.3);cr.style.transform=`translateX(${prevSame?0:lerp(-40,0,eo(clamp(k/.3)))}px)`}else cr.style.opacity=0;
 const sb=$('stat');if(sn==='vr_result'){sb.style.opacity=1;const r1=$('st1'),r2=$('st2');r1.querySelector('.lb').textContent='SAME ROOM';r2.querySelector('.lb').textContent='THROUGH A DOOR';
  const w1=wt(S.i,'People'),w2=wt(S.i,'more');const g1=clamp((t-w1+.2)/1.0),g2=clamp((t-w2+.1)/1.0);
  r1.style.opacity=clamp((t-w1+.4)/.3);r1.querySelector('.ff').style.width=(35*eo(g1))+'%';r1.querySelector('.pc').textContent='FORGOT LESS';
  r2.style.opacity=clamp((t-w2+.3)/.3);r2.querySelector('.ff').style.width=(70*eo(g2))+'%';r2.querySelector('.pc').textContent='FORGOT MORE'}else sb.style.opacity=0;
 const rc=$('recap');if(sn==='recap'||sn==='recap2'){const items=sn==='recap'?[['LIFE IS CUT INTO SCENES','scenes'],['A DOORWAY = A SCENE CUT','cut'],['WORKING MEMORY GETS WIPED','wiped'],['MEMORY IS FILED, NOT GONE','filed']]:[['SAY IT OUT LOUD','say'],['MAKE IT WEIRD','weird'],['CARRY A CLUE','Carry'],['GO BACK','back']];
  const key=items.map(x=>x[0]).join();if(rc.dataset.k!==key){rc.dataset.k=key;rc.innerHTML=items.map(([x],i)=>`<div class="it"><b>${sn==='recap2'?i+1:'✓'}</b>${x}</div>`).join('')}
  rc.style.opacity=1;rc.style.left='62%';rc.style.width='1100px';rc.querySelectorAll('.it').forEach((el,i)=>{el.style.fontSize='44px';const w=wt(S.i,items[i][1]);const a=clamp((t-w+.2)/.3);el.style.opacity=a;el.style.transform=`translateX(${(1-eo(a))*-80}px)`})}else rc.style.opacity=0;
 const sbb=$('subs2');if(sn==='outro'){const a=clamp(k/.4);sbb.style.opacity=a;const cl=k>2.2;sbb.querySelector('.btn').className='btn'+(cl?' on':'');sbb.querySelector('.btn').innerHTML=cl?'✓ SUBSCRIBED':'🔔 SUBSCRIBE';
  const cu=sbb.querySelector('.cur');cu.style.left=lerp(600,330,eo(clamp((k-.6)/1.4)))+'px';cu.style.top=lerp(260,70,eo(clamp((k-.6)/1.4)))+'px';sbb.style.transform=`translateX(-50%) scale(${k>2.1&&k<2.35?.94:1})`}else sbb.style.opacity=0;
 const b3=$('big3');const resetB=()=>{b3.style.background='none';b3.style.padding='0';b3.style.left='0';b3.style.right='0';b3.style.textAlign='center';b3.style.transform='none'};
 const quote=(html,top=150)=>{b3.style.opacity=clamp((k-.3)/.4);b3.innerHTML=html;b3.style.fontSize='70px';b3.style.top=top+'px';b3.style.left='560px';b3.style.right='40px';b3.style.textAlign='left';b3.style.transform='none';b3.style.background='rgba(10,12,30,.82)';b3.style.padding='30px 40px';b3.style.borderRadius='24px'};
 if(sn==='tricks'){resetB();const w=wt(S.i,'4');const a=clamp((t-w)/.25);b3.style.opacity=a;b3.textContent='4 TRICKS';b3.style.fontSize='220px';b3.style.transform=`scale(${lerp(.4,1,back(a)).toFixed(3)})`;b3.style.top='170px'}
 else if(sn==='normal')quote('Not a memory problem.<br>Your brain is <span style=\'color:#9be37a\'>organizing</span><br>life into scenes.',190);
 else if(sn==='t1_why')quote('The <span style=\'color:#ffd23f\'>production effect</span>:<br>say it → remember it.',220);
 else if(sn==='t2_why')quote('Weird picture<br>= <span style=\'color:#ff8fc4\'>sticky</span> memory.',220);
 else if(sn==='dive_key'&&k>1)quote('Same place<br>= up to <span style=\'color:#ffd23f\'>~40%</span> better recall',160);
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
