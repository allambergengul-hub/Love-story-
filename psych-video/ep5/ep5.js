// =================== EPISODE 5: why we want people who ignore us (sets + frame), appended after ep1/ep2/ep3 sets ===================
Object.assign(ICON2,{
 cookie:()=>`<g transform="translate(0 -220)"><circle r="90" fill="#d9a25f" stroke="${K}" stroke-width="9"/>${[[-30,-30],[30,-10],[-10,30],[40,40],[-45,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#5a3416"/>`).join('')}</g>`,
 user:()=>`<g transform="translate(0 -220)"><circle cy="-40" r="44" fill="#fff" stroke="${K}" stroke-width="9"/><path d="M-80 90 q0 -80 80 -80 q80 0 80 80z" fill="#2f6fd6" stroke="${K}" stroke-width="9"/></g>`,
 star:()=>`<g transform="translate(0 -220)"><path d="M0 -100 L28 -32 L100 -30 L44 14 L62 86 L0 46 L-62 86 L-44 14 L-100 -30 L-28 -32Z" fill="#ffd23f" stroke="${K}" stroke-width="9"/></g>`,
});
// character marks
const lunaHair=(C)=>`<path d="M${C[0]-60} ${C[1]+98} C${C[0]-72} ${C[1]+40} ${C[0]-74} ${C[1]-40} ${C[0]-40} ${C[1]-60} C${C[0]-14} ${C[1]-72} ${C[0]+14} ${C[1]-72} ${C[0]+40} ${C[1]-60} C${C[0]+74} ${C[1]-40} ${C[0]+72} ${C[1]+40} ${C[0]+60} ${C[1]+98} L${C[0]+46} ${C[1]+98} C${C[0]+52} ${C[1]+40} ${C[0]+56} ${C[1]-6} ${C[0]+36} ${C[1]-34} C${C[0]+12} ${C[1]-44} ${C[0]-12} ${C[1]-44} ${C[0]-36} ${C[1]-34} C${C[0]-56} ${C[1]-6} ${C[0]-52} ${C[1]+40} ${C[0]-46} ${C[1]+98}Z" fill="#2b2233" stroke="${K}" stroke-width="5"/><circle cx="${C[0]+40}" cy="${C[1]-46}" r="11" fill="#ff8fc4" stroke="${K}" stroke-width="3"/>`;
const samHat=(C)=>`<path d="M${C[0]-54} ${C[1]-14} C${C[0]-56} ${C[1]-80} ${C[0]+56} ${C[1]-80} ${C[0]+54} ${C[1]-14}Z" fill="#f08a24" stroke="${K}" stroke-width="5"/><rect x="${C[0]-58}" y="${C[1]-28}" width="116" height="20" rx="8" fill="#d86f10" stroke="${K}" stroke-width="5"/><circle cx="${C[0]}" cy="${C[1]-70}" r="14" fill="#fff" stroke="${K}" stroke-width="4"/>`;
const bunHair=(C)=>`<circle cx="${C[0]}" cy="${C[1]-66}" r="22" fill="#8a4a2a" stroke="${K}" stroke-width="4"/><path d="M${C[0]-54} ${C[1]-4} C${C[0]-54} ${C[1]-70} ${C[0]+54} ${C[1]-70} ${C[0]+54} ${C[1]-4} C${C[0]+30} ${C[1]-40} ${C[0]-30} ${C[1]-40} ${C[0]-54} ${C[1]-4}Z" fill="#8a4a2a" stroke="${K}" stroke-width="4"/>`;
const sciHair=(C)=>`<path d="M${C[0]-52} ${C[1]-6} q-14 -18 0 -34 M${C[0]+52} ${C[1]-6} q14 -18 0 -34" stroke="#bbb" stroke-width="12" fill="none" stroke-linecap="round"/>`+glassesF(1)(C);
const LUNA={shirt:'#ff8fc4',bubble:lunaHair},SAM={shirt:'#41b3a3',bubble:samHat};
const propHeart=(p)=>`<path transform="translate(${p[0]} ${p[1]-30}) scale(.5)" d="M0 30 C-60 -10 -50 -60 -20 -60 C-6 -60 0 -48 0 -40 C0 -48 6 -60 20 -60 C50 -60 60 -10 0 30Z" fill="#e2453c" stroke="${K}" stroke-width="8"/>`;
const propCookie=(p)=>`<circle cx="${p[0]}" cy="${p[1]-8}" r="18" fill="#d9a25f" stroke="${K}" stroke-width="4"/><circle cx="${p[0]-6}" cy="${p[1]-12}" r="4" fill="#5a3416"/><circle cx="${p[0]+7}" cy="${p[1]-4}" r="4" fill="#5a3416"/>`;
const propMug2=(p)=>`<rect x="${p[0]-16}" y="${p[1]-36}" width="32" height="36" rx="6" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M${p[0]+16} ${p[1]-28} q14 0 14 10 q0 10 -14 10" fill="none" stroke="${K}" stroke-width="4"/>`;
const sit=(c,x,y,z,f)=>{c.g.position.set(x,y-150*c.H/550+.03,z);return {face:f,legs:[[f*80,-f*80],[f*80,-f*80]]}};
const canv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;return {c,x:c.getContext('2d'),tx,key:''}};
const lights=(sc,sky,gnd,int=2)=>{const sun=new THREE.DirectionalLight('#fff4e0',int);sun.position.set(3,8,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);['left','bottom'].forEach(k=>sun.shadow.camera[k]=-8);['right','top'].forEach(k=>sun.shadow.camera[k]=8);sc.add(sun);sc.add(new THREE.HemisphereLight(sky,gnd,1.5))};

// ---------- SKINNER LAB ----------
const LAB=new THREE.Scene();let seeds=[],labBtn;const labScr=canv(512,256);{const sc=LAB;sc.background=new THREE.Color('#dfe6ee');
 add(sc,new THREE.PlaneGeometry(30,30),std('#cfd6de'),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.PlaneGeometry(30,8),std('#eef2f6'),0,4,-3,{cast:false});
 for(let i=-3;i<=3;i++)add(sc,new THREE.PlaneGeometry(.04,8),std('#d3dae2'),i*1.6,4,-2.98,{cast:false});
 add(sc,rbox(2.6,.08,1.2,.02),std('#8a5a3a'),0,.8,-1.2);for(const x of [-1.2,1.2])for(const z of [-1.7,-.7])add(sc,rbox(.07,.8,.07,.01),std('#6b4a30'),x,.4,z);
 const glass=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.0,.9),new THREE.MeshStandardMaterial({color:'#bfe9ff',transparent:true,opacity:.18,roughness:.05,depthWrite:false}));glass.position.set(0,1.34,-1.2);sc.add(glass);
 const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.5,1.0,.9)),new THREE.LineBasicMaterial({color:'#16141b'}));ed.position.copy(glass.position);sc.add(ed);
 add(sc,rbox(1.5,.04,.9,.01),std('#e8dcc0'),0,.86,-1.2);
 labBtn=add(sc,new THREE.CylinderGeometry(.07,.07,.04,20),std('#e2453c',{emissive:'#e2453c',emissiveIntensity:.2}),.35,1.15,-1.62,{r:[Math.PI/2,0,0]});
 add(sc,rbox(.3,.06,.2,.01),std('#ffd23f'),.35,.9,-1.45);
 for(let i=0;i<8;i++){const s=add(sc,new THREE.SphereGeometry(.022,8,6),std('#c98a2a'),.28+(i%4)*.045,.95,-1.48+Math.floor(i/4)*.05);s.visible=false;seeds.push(s)}
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.8),new THREE.MeshBasicMaterial({map:labScr.tx}));scr.position.set(1.9,2.0,-2.9);sc.add(scr);
 add(sc,rbox(1.7,.9,.06,.02),std('#16141b'),1.9,2.0,-2.95);
 lights(sc,'#ffffff','#9aa6b2',1.6);
}
function labDraw(pecks,food,title){const k=pecks+'|'+food+'|'+title;if(labScr.key===k)return;labScr.key=k;const x=labScr.x;x.fillStyle='#0d1a12';x.fillRect(0,0,512,256);x.fillStyle='#9be37a';x.textAlign='left';x.font='bold 40px "DejaVu Sans Mono",monospace';x.fillText(title,26,60);x.fillText('PECKS: '+pecks,26,140);x.fillText('FOOD:  '+food,26,210);labScr.tx.needsUpdate=true}
const PIG=(pk=0)=>`<g transform="rotate(${(pk*38).toFixed(1)} 20 -20)"><ellipse cx="0" cy="-90" rx="80" ry="54" fill="#a9b3c2" stroke="${K}" stroke-width="7"/><path d="M-66 -100 q-70 -6 -96 26 q50 4 84 -2z" fill="#7d8796" stroke="${K}" stroke-width="6"/><path d="M-30 -110 q30 30 70 0" fill="none" stroke="#7d8796" stroke-width="12"/><circle cx="62" cy="-160" r="36" fill="#8e98a8" stroke="${K}" stroke-width="7"/><path d="M94 -162 l30 9 l-30 9z" fill="#f2a33a" stroke="${K}" stroke-width="4"/><circle cx="72" cy="-168" r="8" fill="${K}"/><path d="M36 -126 q22 14 44 0" stroke="#5fae9a" stroke-width="10" fill="none"/></g><path d="M-14 -38 v38 M18 -38 v38" stroke="#e87a7a" stroke-width="8"/>`;
const pigeon=new Card(LAB,.85,{vb:'-190 -300 380 330'});pigeon.g.position.set(-.05,.88,-1.2);
const sci=new Card(LAB,1.6),labHmm=new Card(LAB,1.6);
const giveL=label3(LAB,'GAVE UP',{col:'#fff',bg:'#7a7f8c',fs:90,W:.9,w:768,h:180}),irL=label3(LAB,'INTERMITTENT REINFORCEMENT',{col:'#16141b',bg:'#ffd23f',fs:62,W:1.9,w:1024,h:150}),
 evL=label3(LAB,'FOOD EVERY TIME',{col:'#16141b',bg:'#9be37a',fs:74,W:1.3,w:1024,h:160}),rnL=label3(LAB,'FOOD AT RANDOM',{col:'#fff',bg:'#e2453c',fs:74,W:1.3,w:1024,h:160});

// ---------- CASINO: slot + vending ----------
const CAS=new THREE.Scene();let slotLever;const reelC=canv(768,320),vendC=canv(512,900),bulbs=[];let vendItem;{const sc=CAS;sc.background=new THREE.Color('#1a0c14');sc.fog=new THREE.Fog('#1a0c14',6,18);
 const carpet=ctex(256,256,(c,W,H)=>{c.fillStyle='#5a1426';c.fillRect(0,0,W,H);c.strokeStyle='#c8902a';c.lineWidth=4;for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.beginPath();c.arc(i*64+32,j*64+32,18,0,7);c.stroke()}});carpet.wrapS=carpet.wrapT=THREE.RepeatWrapping;carpet.repeat.set(10,10);
 add(sc,new THREE.PlaneGeometry(30,30),new THREE.MeshStandardMaterial({map:carpet,roughness:.9}),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.PlaneGeometry(30,8),std('#2a1020'),0,4,-2.6,{cast:false});
 for(let i=0;i<26;i++){const b=add(sc,new THREE.SphereGeometry(.05,10,8),new THREE.MeshBasicMaterial({color:'#ffd23f'}),-6+i*.48,3.2,-2.55);bulbs.push(b)}
 // slot machine at x=-1.1
 add(sc,rbox(1.1,1.9,.8,.08),std('#c8323c',{roughness:.4}),-1.1,.95,-1.6);add(sc,rbox(1.16,.3,.86,.06),std('#ffd23f',{metalness:.5,roughness:.3}),-1.1,2.0,-1.6);
 const rs=new THREE.Mesh(new THREE.PlaneGeometry(.92,.38),new THREE.MeshBasicMaterial({map:reelC.tx}));rs.position.set(-1.1,1.4,-1.19);sc.add(rs);
 add(sc,rbox(.96,.42,.04,.02),std('#16141b'),-1.1,1.4,-1.22);add(sc,rbox(.7,.12,.3,.03),std('#ffd23f',{metalness:.5}),-1.1,.8,-1.1);
 slotLever=new THREE.Group();slotLever.position.set(-.5,1.2,-1.5);sc.add(lever);add(sc,new THREE.CylinderGeometry(.025,.025,.55,10),std('#ccc',{metalness:.8,roughness:.2}),0,.27,0,{to:slotLever});add(sc,new THREE.SphereGeometry(.07,16,12),std('#e2453c'),0,.56,0,{to:slotLever});
 // vending machine at x=1.4
 add(sc,rbox(1.1,2.1,.8,.06),std('#2f6fd6',{roughness:.5}),1.4,1.05,-1.6);
 const vs=new THREE.Mesh(new THREE.PlaneGeometry(.7,1.24),new THREE.MeshBasicMaterial({map:vendC.tx}));vs.position.set(1.28,1.25,-1.19);sc.add(vs);
 add(sc,rbox(.22,.5,.04,.02),std('#16141b'),1.8,1.35,-1.19);add(sc,new THREE.CylinderGeometry(.04,.04,.03,16),std('#9be37a',{emissive:'#9be37a',emissiveIntensity:.5}),1.8,1.4,-1.17,{r:[Math.PI/2,0,0]});
 add(sc,rbox(.7,.18,.06,.02),std('#16141b'),1.28,.42,-1.18);
 vendItem=add(sc,rbox(.16,.12,.1,.02),std('#ff8fc4'),1.28,.45,-1.1);
 const sp=new THREE.SpotLight('#ffe9c4',30,10,.6,.5,1.2);sp.position.set(0,5,2);sp.target.position.set(0,1,-1.5);sc.add(sp,sp.target);sc.add(new THREE.HemisphereLight('#ffd0e0','#301020',1.3));
 const sun=new THREE.DirectionalLight('#ffe0c0',1.2);sun.position.set(2,6,5);sun.castShadow=true;sc.add(sun);
}
const SYM={seven:(x,s)=>{x.fillStyle='#e2453c';x.font=`900 ${s}px Mont`;x.textAlign='center';x.textBaseline='middle';x.fillText('7',0,4)},
 cherry:(x,s)=>{x.strokeStyle='#2e8a4a';x.lineWidth=8;x.beginPath();x.moveTo(-22,10);x.quadraticCurveTo(-10,-50,18,-50);x.moveTo(22,14);x.quadraticCurveTo(20,-30,18,-50);x.stroke();x.fillStyle='#e2453c';for(const [a,b] of [[-24,24],[24,28]]){x.beginPath();x.arc(a,b,24,0,7);x.fill();x.stroke()}},
 heart:(x,s)=>{x.fillStyle='#e2453c';x.beginPath();x.moveTo(0,46);x.bezierCurveTo(-80,-6,-56,-64,-20,-56);x.bezierCurveTo(-8,-52,0,-40,0,-30);x.bezierCurveTo(0,-40,8,-52,20,-56);x.bezierCurveTo(56,-64,80,-6,0,46);x.fill()},
 x:(x,s)=>{x.strokeStyle='#7a7f8c';x.lineWidth=20;x.lineCap='round';x.beginPath();x.moveTo(-36,-36);x.lineTo(36,36);x.moveTo(36,-36);x.lineTo(-36,36);x.stroke()},
 msg:(x,s)=>{x.fillStyle='#2f6fd6';x.beginPath();x.roundRect(-56,-44,112,76,22);x.fill();x.beginPath();x.moveTo(-24,30);x.lineTo(-40,56);x.lineTo(0,30);x.fill();x.fillStyle='#fff';for(const a of [-26,0,26]){x.beginPath();x.arc(a,-6,9,0,7);x.fill()}},
 bar:(x,s)=>{x.fillStyle='#16141b';x.fillRect(-56,-24,112,48);x.fillStyle='#ffd23f';x.font='900 34px Mont';x.textAlign='center';x.textBaseline='middle';x.fillText('BAR',0,2)}};
function reelDraw(syms,spin,title){const x=reelC.x;x.fillStyle='#16141b';x.fillRect(0,0,768,320);
 for(let i=0;i<3;i++){x.save();x.beginPath();x.rect(20+i*248,60,232,240);x.clip();x.fillStyle='#fffdf4';x.fillRect(20+i*248,60,232,240);
  const list=syms[i];const off=spin[i];const n=list.length;for(let j=-1;j<=1;j++){const idx=((Math.floor(off)+j)%n+n)%n;const y=180+(j-(off%1))*170;x.save();x.translate(136+i*248,y);SYM[list[idx]](x,130);x.restore()}x.restore()}
 x.fillStyle='#ffd23f';x.font='900 46px Mont';x.textAlign='center';x.textBaseline='alphabetic';x.fillText(title,384,46);reelC.tx.needsUpdate=true}
function vendDraw(n){if(vendC.key===n)return;vendC.key=n;const x=vendC.x;x.fillStyle='#bfe2ff';x.fillRect(0,0,512,900);x.fillStyle='#16141b';x.font='900 64px Mont';x.textAlign='center';x.fillText('SAM',256,80);x.font='700 34px Mont';x.fillText('KINDNESS · 24/7',256,128);
 for(let r=0;r<4;r++){x.fillStyle='#8aa';x.fillRect(20,320+r*150,472,8);for(let c=0;c<3;c++){x.save();x.translate(100+c*156,270+r*150);x.scale(.6,.6);SYM[['heart','msg','heart'][(r+c)%3]](x);x.restore()}}vendC.tx.needsUpdate=true}
const casHmm=new Card(CAS,1.6);
const vendL=label3(CAS,'EVERY TIME ✓',{col:'#16141b',bg:'#9be37a',fs:84,W:1.1,w:1024,h:170}),lunaSlotL=label3(CAS,'NEVER KNOW WHAT’S NEXT',{col:'#fff',bg:'#7a5cc8',fs:64,W:1.6,w:1024,h:150});

// ---------- JAR STUDIO ----------
const JAR=new THREE.Scene();const jarCk=[[],[]];{const sc=JAR;sc.background=new THREE.Color('#f3d9b8');
 add(sc,new THREE.PlaneGeometry(30,30),std('#e8c9a0'),0,0,0,{r:[-Math.PI/2,0,0],cast:false});add(sc,new THREE.PlaneGeometry(30,8),std('#f6e2c8'),0,4,-2.5,{cast:false});
 add(sc,rbox(2.4,.08,1.0,.03),std('#ffffff'),0,.9,-1.2);add(sc,rbox(2.3,.84,.9,.02),std('#c47b48'),0,.45,-1.2);
 for(const [j,x] of [[0,-.55],[1,.55]]){const gl=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.7,32,1,true),new THREE.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.25,roughness:.05,side:THREE.DoubleSide,depthWrite:false}));gl.position.set(x,1.29,-1.2);sc.add(gl);
  add(sc,new THREE.CylinderGeometry(.3,.3,.02,32),std('#dff4ff',{transparent:true,opacity:.5}),x,.95,-1.2);add(sc,new THREE.CylinderGeometry(.24,.26,.08,32),std('#8a5a3a'),x,1.68,-1.2);
  for(let i=0;i<14;i++){const c=new THREE.Group();c.position.set(x+((i%3)-1)*.13,.98+Math.floor(i/3)*.05,-1.2+((i*7)%3-1)*.06);c.rotation.set((i%2)*.3,i,0);sc.add(c);add(sc,new THREE.CylinderGeometry(.09,.09,.035,18),std('#d9a25f'),0,0,0,{to:c});for(let d=0;d<3;d++)add(sc,new THREE.SphereGeometry(.016,6,5),std('#5a3416'),Math.cos(d*2)*.05,.018,Math.sin(d*2)*.05,{to:c});jarCk[j].push(c)}}
 lights(sc,'#fff6e8','#c8a070',1.8);
}
const jarHmm=new Card(JAR,1.6);
const jl=(t,c,b)=>label3(JAR,t,{col:c,bg:b,fs:90,W:.75,w:768,h:180});
const j10=jl('10','#16141b','#fff'),j2=jl('2','#16141b','#fff'),jTasty=jl('TASTIER!','#16141b','#ffd23f'),jSam=jl('SAM','#fff','#41b3a3'),jLuna=jl('LUNA','#fff','#ff5fa2'),jMine=jl('MY LIFE','#16141b','#9be37a');
const jScar=label3(JAR,'SCARCITY PRINCIPLE',{col:'#fff',bg:'#7a5cc8',fs:74,W:1.5,w:1024,h:160});
const lifeL=['FRIENDS','HOBBIES','GOALS'].map((t,i)=>label3(JAR,t,{col:'#16141b',bg:['#ffd23f','#7ad3ff','#ff8fc4'][i],fs:70,W:.7,w:768,h:160}));

// ---------- BRIDGE CANYON ----------
const BRG=new THREE.Scene();const planks=[];let ropeL,ropeR;{const sc=BRG;sc.background=new THREE.Color('#9fd3f0');sc.fog=new THREE.Fog('#9fd3f0',20,70);const R=RS(55);
 const rock=std('#a77b58',{flatShading:true}),grass=std('#7cc06a');
 for(const s of [-1,1]){add(sc,new THREE.BoxGeometry(40,30,40),rock,s*26,-15,0);add(sc,new THREE.BoxGeometry(40,.3,40),grass,s*26,.15,0,{cast:false});
  for(let i=0;i<10;i++)add(sc,new THREE.DodecahedronGeometry(1.5+R()*2,0),rock,s*(6.5+R()*.8),-3-R()*20,-4-R()*16)}
 add(sc,new THREE.PlaneGeometry(14,200),std('#3b8fc4',{roughness:.2}),0,-26,0,{r:[-Math.PI/2,0,0],cast:false});
 for(let i=0;i<24;i++){const x=-6+i*.52;const p=add(sc,rbox(.44,.06,1.0,.02),std(i%2?'#9a6a3e':'#8a5a32'),x,0,0);planks.push(p)}
 for(const s of [-1,1])for(const x of [-6.2,6.2]){add(sc,new THREE.CylinderGeometry(.08,.1,1.6,10),std('#6b4a30'),x,.8,s*.55)}
 const ropeG=()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(26*3),3));return g};
 ropeL=new THREE.Line(ropeG(),new THREE.LineBasicMaterial({color:'#3a2a1a'}));ropeR=new THREE.Line(ropeG(),new THREE.LineBasicMaterial({color:'#3a2a1a'}));sc.add(ropeL,ropeR);
 // low wooden bridge on the right plateau over a creek, at x=22
 add(sc,new THREE.PlaneGeometry(3,40),std('#5fb0e0',{roughness:.2}),22,.31,0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,rbox(4,.2,1.6,.04),std('#a06a42'),22,.45,0);for(const z of [-.75,.75])add(sc,rbox(4,.08,.08,.02),std('#6b4a30'),22,.85,z);for(const x of [20.2,23.8])for(const z of [-.75,.75])add(sc,rbox(.1,.5,.1,.02),std('#6b4a30'),x,.65,z);
 for(let i=0;i<14;i++){const x=12+R()*18,z=-6-R()*10;add(sc,new THREE.CylinderGeometry(.12,.16,1.4,8),std('#7a5230'),x,1,z);add(sc,new THREE.SphereGeometry(.8+R()*.4,12,10),std('#4f9e4a'),x,2.1,z)}
 const sun=new THREE.DirectionalLight('#fff4e0',2.4);sun.position.set(6,14,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);['left','bottom'].forEach(k=>sun.shadow.camera[k]=-30);['right','top'].forEach(k=>sun.shadow.camera[k]=30);sc.add(sun);sc.add(new THREE.HemisphereLight('#cfe9ff','#7a6040',1.5));
}
function bridgeSway(t,amp){const sag=x=>-.55*(1-(x/6)**2);planks.forEach((p,i)=>{const x=p.position.x;p.position.y=sag(x)+Math.sin(t*3+i*.4)*amp*.06*(1-(x/6)**2);p.rotation.x=Math.sin(t*2.4+i*.3)*amp*.12*(1-(x/6)**2)});
 for(const [ln,z] of [[ropeL,-.55],[ropeR,.55]]){const a=ln.geometry.attributes.position;for(let i=0;i<26;i++){const x=-6.2+i*12.4/25;a.setXYZ(i,x,1.5+sag(x)*.9+Math.sin(t*3+i*.4)*amp*.05,z+Math.sin(t*2.4+i*.3)*amp*.05)}a.needsUpdate=true}
 return x=>sag(x)}
const brHmm=new Card(BRG,1.6),surv=new Card(BRG,1.55);
const scaryL=label3(BRG,'SCARY BRIDGE',{col:'#fff',bg:'#e2453c',fs:84,W:1.3,w:1024,h:170}),safeL=label3(BRG,'SAFE BRIDGE',{col:'#16141b',bg:'#9be37a',fs:84,W:1.3,w:1024,h:170}),
 misL=label3(BRG,'FEAR → "LOVE"?',{col:'#16141b',bg:'#ffd23f',fs:90,W:1.3,w:1024,h:180}),numL=label3(BRG,'☎ CALL ME',{col:'#16141b',bg:'#fff',fs:90,W:1.0,w:768,h:180});
const brHeart=iconC(BRG,'heart',0,.7);

// ---------- extra labels in BED / PRK / TIT / CAFE ----------
const bedLbl=(t,c,b,W=1.1)=>label3(BED,t,{col:c,bg:b,fs:80,W,w:1024,h:170});
const mayL=[bedLbl('BUSY?','#fff','#7a5cc8',.8),bedLbl('HATES ME?','#fff','#e2453c',1.0),bedLbl('VOLCANO?!','#16141b','#ffd23f',1.0)];
const boringL=bedLbl('BORING...','#fff','#7a7f8c',.9),exL=bedLbl('IGNORES = EXCITING?','#fff','#e2453c',1.5),caL=bedLbl('CARES = BORING?','#16141b','#9be37a',1.4);
const kL=[0,1,2,3].map(i=>bedLbl(['WHAT DID "k" MEAN?','DOES SHE LIKE ME?','IS SHE MAD?','WHAT IF...'][i],'#fff','rgba(20,20,40,.88)',1.4));
const chemL=bedLbl('CHEMISTRY?','#fff','#ff5fa2',1.1),uncL=bedLbl('NO. UNCERTAINTY.','#16141b','#ffd23f',1.4),passL=bedLbl('URGE PASSED ✓','#16141b','#9be37a',1.2);
const anxL=bedLbl('ANXIETY','#fff','#e2453c',1.0);
const butter=[0,1,2,3,4].map(i=>{const c=new Card(BED,.35,{vb:'-120 -120 240 240'});c.g.visible=false;ICONP.push(c.draw(`<g fill="${['#ff8fc4','#ffd23f','#7ad3ff','#9be37a','#ff8fc4'][i]}" stroke="${K}" stroke-width="7"><path d="M0 0 C-60 -90 -110 -30 -60 10 C-100 50 -40 90 0 20Z"/><path d="M0 0 C60 -90 110 -30 60 10 C100 50 40 90 0 20Z"/></g><path d="M0 -30 V40" stroke="${K}" stroke-width="10"/>`));return c});
const bedHearts=[0,1,2].map(()=>iconC(BED,'heart',0,.4,false));
const luna=new Card(PRK,1.55),samP=new Card(PRK,1.6);
const chaseL=label3(PRK,'CHASE ≠ CONNECTION',{col:'#fff',bg:'#7a5cc8',fs:72,W:1.5,w:1024,h:160});
const plant=new THREE.Group();PRK.add(plant);add(PRK,new THREE.CylinderGeometry(.03,.03,1,8),std('#3a8a3a'),0,.5,0,{to:plant});const leaves=[0,1,2,3].map(i=>add(PRK,new THREE.SphereGeometry(.12,10,8),std('#5fbf6a'),(i%2?.1:-.1),.3+i*.2,0,{to:plant}));const flower=add(PRK,new THREE.SphereGeometry(.12,12,10),std('#ff8fc4'),0,1.02,0,{to:plant});
const everyI=['user','mail','heart'].map(k=>iconC(TIT,k,0,.8));const everyL=['FRIENDS','BOSSES','LIKES'].map(t=>label3(TIT,t,{col:'#16141b',bg:'#fff',fs:80,W:.8,w:768,h:170}));
const samC=new Card(CAFE,1.85),bluma=new Card(CAFE,1.8);
const paidL=label3(CAFE,'NOT PAID → REMEMBERED',{col:'#16141b',bg:'#9be37a',fs:64,W:1.5,w:1024,h:150}),paid2L=label3(CAFE,'PAID → FORGOTTEN',{col:'#fff',bg:'#e2453c',fs:64,W:1.2,w:1024,h:150});
const fastL=bedLbl('FAST REPLY → GREAT DAY','#16141b','#9be37a',1.5),slowL=bedLbl('SLOW REPLY → RUINED DAY','#fff','#e2453c',1.5),thinkL=bedLbl('THINKING: 6 HOURS','#fff','#7a5cc8',1.3),talkL=bedLbl('TALKING: 4 MINUTES','#16141b','#fff',1.3);
const excL=['JUST BUSY','JUST SHY','BAD AT PHONES?'].map((t,i)=>bedLbl(t,'#16141b',['#ffd23f','#7ad3ff','#ff8fc4'][i],1.0));
function board5(){if(board.key==='z')return;board.key='z';const x=board.x;x.fillStyle='#fbfbf8';x.fillRect(0,0,1024,512);x.strokeStyle='#8a5a3a';x.lineWidth=24;x.strokeRect(0,0,1024,512);x.textAlign='center';
 x.fillStyle='#2f6fd6';x.font='900 66px Mont';x.fillText('THE ZEIGARNIK EFFECT',512,120);x.font='800 50px Mont';x.fillStyle='#2e9e6b';x.fillText('INTERRUPTED  →  REMEMBERED ✓',512,260);x.fillStyle='#e2453c';x.fillText('FINISHED  →  FORGOTTEN ✗',512,360);board.t.needsUpdate=true}

// ---------- HQ screens ----------
const barScr=(title,a,b,la,lb,ca='#7ad3ff',cb='#ffd23f')=>x=>{x.fillStyle='#fffdf4';x.fillRect(40,40,944,520);x.fillStyle='#16141b';x.font='900 52px Mont';x.textAlign='center';x.fillText(title,512,115);
 for(const [i,v,l,c] of [[0,a,la,ca],[1,b,lb,cb]]){const X=260+i*500;x.fillStyle=c;x.fillRect(X-90,520-v*340,180,v*340);x.strokeStyle='#16141b';x.lineWidth=6;x.strokeRect(X-90,520-v*340,180,v*340);x.fillStyle='#16141b';x.font='800 40px Mont';x.fillText(l,X,548)}};
Object.assign(SCREENS,{
 dopa:barScr('DOPAMINE',.3,.95,'SURE THING','MAYBE?'),
 check:x=>{x.fillStyle='#16141b';x.fillRect(0,0,1024,600);scrText(x,[['0 NEW MESSAGES',80,'#ff5fa2',250],['(checked 47 times)',48,'#fff',350]])},
 want:barScr('WANTING vs LIKING',.95,.25,'WANTING','LIKING','#e2453c','#9be37a'),
 felt:x=>{x.fillStyle='#fffdf4';x.fillRect(40,40,944,520);scrText(x,[['LUNA REPORT',64,'#16141b',150],['felt bad: 12×',70,'#e2453c',280],['felt good: 2×',70,'#2e9e6b',390]])},
 heart:x=>{x.fillStyle='#2a0a18';x.fillRect(0,0,1024,600);x.save();x.translate(512,330);x.scale(3,3);SYM.heart(x);x.restore()},
 alarm:x=>{x.fillStyle='#5a0a0a';x.fillRect(0,0,1024,600);scrText(x,[['⚠ SHE PULLED AWAY',72,'#fff',260],['CHASE! CHASE! CHASE!',56,'#ffd23f',370]])},
});

// ---------- DOM overlays ----------
const mk=(css,html='')=>{const d=document.createElement('div');d.style.cssText=css;d.innerHTML=html;document.body.insertBefore(d,$('sub'));return d};
const phn=mk('position:absolute;right:120px;top:90px;width:430px;height:780px;background:#16141b;border-radius:56px;padding:18px;box-shadow:0 30px 80px rgba(0,0,0,.55);opacity:0;font-family:Pop',
 '<div style="width:100%;height:100%;background:#f4f1ea;border-radius:42px;overflow:hidden;position:relative"><div class="hd" style="background:#fff;padding:34px 24px 18px;font-weight:800;font-size:34px;color:#16141b;border-bottom:2px solid #ddd;display:flex;align-items:center;gap:16px"><span class="av" style="width:58px;height:58px;border-radius:50%;display:inline-block"></span><span class="nm"></span></div><div class="ms" style="padding:20px;display:flex;flex-direction:column;gap:14px"></div></div>');
const clk=mk('position:absolute;left:70px;top:70px;font-family:Pop;font-weight:800;font-size:64px;color:#fff;background:rgba(10,12,30,.75);padding:10px 30px;border-radius:20px;opacity:0');
const hudB=mk('position:absolute;left:60px;top:150px;font-family:Pop;font-weight:800;color:#fff;font-size:56px;background:rgba(150,20,40,.85);padding:14px 30px;border-radius:20px;opacity:0');
const profH=mk('position:absolute;left:0;right:0;top:150px;transform:scale(1.25);transform-origin:50% 0;display:flex;justify-content:center;gap:50px;opacity:0;font-family:Pop');
const profT=mk('position:absolute;left:0;right:0;top:40px;text-align:center;font-family:Pop;font-weight:800;font-size:40px;color:#ffd23f;opacity:0;letter-spacing:3px','UNIVERSITY OF VIRGINIA · 2011');
const av=(o)=>`<svg viewBox="-190 -440 380 330" width="300" height="260">${GUY(Object.assign({shadow:false,mouth:'smile',eyes:'open',look:[0,0]},o))}</svg>`;
profH.innerHTML=[['LIKES YOU<br>A LOT','#2e9e6b','❤❤❤',{shirt:'#2f6fd6'}],['LIKES YOU<br>AVERAGE','#7a7f8c','❤',{shirt:'#e27d60'}],['LIKES YOU<br>???','#7a5cc8','?',{shirt:'#16141b'}]].map(([l,c,h,o],i)=>
 `<div class="pc" style="width:340px;background:#fff;border-radius:30px;padding:20px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.4);border:8px solid #fff">${av(o)}<div style="font-weight:800;font-size:40px;line-height:1.1;color:${c};margin-top:6px">${l}</div><div style="font-size:44px;color:#e2453c;margin-top:8px;font-weight:800">${h}</div><div class="bd" style="margin-top:12px;font-size:28px;font-weight:800;color:#fff;background:#e2453c;border-radius:14px;padding:8px;opacity:0">MOST ATTRACTIVE</div></div>`).join('');
const cal=mk('position:absolute;left:50%;top:160px;width:1240px;margin-left:-620px;background:rgba(10,12,30,.88);border-radius:30px;padding:34px 40px;font-family:Pop;font-weight:800;color:#fff;opacity:0');
{const lun=['❤','✗','✗','✗','❤','✗','✗','✗','✗','❤','✗','✗','✗','✗'],sam=Array(14).fill('✓');const row=(n,c,a,cls)=>`<div style="display:flex;align-items:center;gap:10px;margin:18px 0"><div style="width:170px;font-size:44px;color:${c}">${n}</div>${a.map(s=>`<div class="${cls}" style="width:66px;height:66px;border-radius:14px;background:${s==='✗'?'#3a2030':s==='❤'?'#ff5fa2':'#2e9e6b'};display:flex;align-items:center;justify-content:center;font-size:36px">${s}</div>`).join('')}</div>`;
 cal.innerHTML='<div style="font-size:40px;color:#ffd23f;margin-bottom:6px">LAST 2 WEEKS: HOW DID THEY MAKE YOU FEEL?</div>'+row('LUNA','#ff8fc4',lun,'cl')+row('SAM','#7ae0d0',sam,'cs')}
const tabs=mk('position:absolute;left:50%;top:330px;width:1500px;margin-left:-750px;background:#dfe3ea;border-radius:24px 24px 0 0;padding:20px 20px 0;display:flex;gap:10px;font-family:Pop;font-weight:800;opacity:0;box-shadow:0 30px 80px rgba(0,0,0,.5)',
 ['does she like me?','what did "k" mean','is she mad','her last post','YES','NO','MAYBE?'].map((t,i)=>`<div class="tb" data-i="${i}" style="flex:1;background:${i===6?'#ffd23f':'#fff'};border-radius:16px 16px 0 0;padding:22px 16px;font-size:40px;color:#16141b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;justify-content:space-between;gap:8px"><span style="overflow:hidden;text-overflow:ellipsis">${t}</span><span style="color:#999">✕</span></div>`).join(''));
const cdn=mk('position:absolute;left:70px;top:150px;font-family:"DejaVu Sans Mono",monospace;font-weight:bold;font-size:96px;color:#ffd23f;background:rgba(10,12,30,.82);padding:16px 36px;border-radius:24px;opacity:0');

// title
$('title').innerHTML=`<span class="l"><span class="s">WHY</span> <span class="s">WE</span> <span class="s">WANT</span></span><span class="l"><span class="s">PEOPLE</span> <span class="s">WHO</span> <span class="s r">IGNORE</span> <span class="s">US</span></span><span class="sm"><span class="s">THE PSYCHOLOGY OF THE CHASE</span></span>`;
$('title').querySelectorAll('.l').forEach(e=>e.style.fontSize='96px');

function phoneSet(name,col,msgs,shake=0){phn.querySelector('.nm').textContent=name;phn.querySelector('.av').style.background=col;
 const key=name+JSON.stringify(msgs.map(m=>[m[0],m[1],m[3]||'']));const ms=phn.querySelector('.ms');if(ms.dataset.k!==key){ms.dataset.k=key;ms.innerHTML=msgs.map(m=>`<div style="align-self:${m[0]==='me'?'flex-end':'flex-start'};max-width:80%"><div class="b" style="background:${m[0]==='me'?'#2f6fd6':'#fff'};color:${m[0]==='me'?'#fff':'#16141b'};padding:16px 22px;border-radius:26px;font-size:${m[4]||30}px;font-weight:700;box-shadow:0 3px 8px rgba(0,0,0,.08)">${m[1]}</div>${m[3]?`<div style="font-size:20px;color:#888;margin-top:4px;text-align:${m[0]==='me'?'right':'left'};font-weight:700">${m[3]}</div>`:''}</div>`).join('')}
 ms.querySelectorAll('.b').forEach((b,i)=>{const a=msgs[i][2]??1;b.parentNode.style.opacity=a;b.parentNode.style.transform=`translateY(${(1-a)*20}px)`});
 phn.style.transform=`translateX(${(Math.sin(performance.now?0:0)+Math.sin(shake*60)*shake*12).toFixed(1)}px) rotate(${(Math.sin(shake*47)*shake*2).toFixed(2)}deg)`}

// =================== FRAME ===================
window.frame=async function(t){await bigPanelP;await arcPanelP;await pbP;await hqMemP;await bwP;await Promise.all(ICONP);await photoPr;await tvP;
 if(!cafeImg){const tx=await memTex('cafe');cafeImg=tx.image}
 const S=shotAt(t);const sn=S.shot;const k=t-S.t0,D=S.t1-S.t0,u=k/D;let scene=TIT;const draws=[];let flash=0,filt='none',titleA=0,phA=0,clA=0,hbA=0,prA=0,calA=0,cdA=0;
 [danger,hqStampP,folder,extraL,nameL,bedOld,bedWord,savedL,autoL,arcStampL,yearL,todayL,sc1,sc2,zeroL,doneL,lazyL,notL,perfectL,yawnZ,scanL,essayPaper,...arcPlus,...stepLbl,...feelL,...costL,
  lemonL,photoL3,unkL,easyL,saltL,...notes3,sheetL,famousL,...hatL,...mirL,idkL,impL,redL,
  giveL,irL,evL,rnL,vendL,lunaSlotL,j10,j2,jTasty,jSam,jLuna,jMine,jScar,...lifeL,scaryL,safeL,misL,numL,...mayL,boringL,exL,caL,...kL,chemL,uncL,passL,anxL,chaseL,...everyL,paidL,paid2L,fastL,slowL,thinkL,talkL,...excL].forEach(m=>m.visible=false);
 [heartIc,dogC,doorQ,heart2,phoneI,capI,qmI,phoneJail,clothBox,...shuffle,...lunchIcons,...notif,...socks,...notifs,...boxes,...qmsR,brHeart,...butter,...bedHearts,...everyI].forEach(c=>c.g.visible=false);
 pedBubbles.forEach(b=>b.visible=false);if(hqMem)hqMem.visible=false;if(bigWorry)bigWorry.visible=false;if(photoP)photoP.visible=false;
 hqZ.forEach(z=>z.visible=false);papers.forEach(p=>p.visible=false);ring.forEach(p=>p.visible=false);zz.forEach(z=>z.visible=false);balls.forEach(b=>b.visible=false);
 brain.g.visible=false;glowHead.material.opacity=0;bspot.intensity=0;cone.material.opacity=0;phoneL.intensity=0;clsSpot.intensity=0;clsCone.material.opacity=0;pX.g.visible=false;pY.g.visible=false;lazy.g.visible=false;fHmm.g.visible=false;
 hmmSit.g.visible=false;hmmLie.g.visible=false;hmmD.g.visible=false;phoneGlow.intensity=0;socr.g.visible=false;rexP.g.visible=false;pBo.g.visible=false;luna.g.visible=false;samP.g.visible=false;plant.visible=false;samC.g.visible=false;cust.g.visible=false;bluma.g.visible=false;let tbA=0;
 const set=sn.split('_')[0];const ex=S.ex||{};
 const msgL=(a,w)=>clamp((t-(w===undefined?S.t0+a:w))/.3);
 // ================= BEDROOM (night, desk, phone) =================
 const ROOMS=['bed_wait','bed_seen','bed_maybe','bed_buzz','bed_k','bed_happy','bed_sam','bed_sam2','bed_boring','bed_why','uva_replay','bed_butter','t1_name','t5_wait','sign1','sign2','sign3','sign_h'];
 if(ROOMS.includes(sn)){scene=BED;roomMode('night');deskLamp.intensity=1.6;phoneGlow.intensity=2;clockDraw(sn==='t5_wait'?'11:30':sn==='bed_sam'?'9:14':sn.startsWith('bed')?'11:00':'1:14','#ff3b4a');
  const seatY=.48-150*1.6/550+.03;hmmD.g.visible=true;hmmD.g.position.set(DX-.78,seatY,DZ);
  let hp={face:1,legs:[[80,-80],[80,-80]],arms:[[-20,30],[100,-80]],hand:(p1,p2)=>propPhone(p2),mouth:'flat',eyes:blink(t)?'closed':'open',look:[.4,.6]};
  filt='brightness(1.3) saturate(1.1)';const cam0=(r=2.5,y=1.05)=>{const e=ease(clamp(u));setCam(V(DX-1.05+lerp(-.15,.15,e),1.45,DZ+r),V(DX-.25,y,DZ),0,44)};
  const lunaMsgs=(kA,kk)=>[['me','hey! how was your day? :)',1,'5:02 PM · Seen'],...(kA>0?[['them','k.',kA,'11:06 PM',40]]:[])];
  if(['bed_wait','bed_seen','bed_maybe','bed_buzz','bed_k','bed_happy'].includes(sn)){phA=1;
   const kA=sn==='bed_k'?msgL(.15):sn==='bed_happy'?1:0;const typ=sn==='bed_buzz'&&k>.8;
   const m=lunaMsgs(kA);if(typ)m.push(['them','• • •',1]);phoneSet('Luna','#ff8fc4',m,sn==='bed_buzz'?Math.max(0,.8-k)*1.2:0);
   if(sn==='bed_wait'){const e=ease(clamp(k/3));setCam(V(lerp(DX-2.6,DX-1.05,e),lerp(2.6,1.45,e),DZ+lerp(4.5,2.5,e)),V(DX-.25,1.05,DZ),0,44);flash=1-clamp(k/.4);phA=clamp((k-1)/.4)}
   else cam0();
   if(sn==='bed_seen'){const w=wt(S.i,'Seen');const b=phn.querySelector('.ms div div:last-child');if(b)b.style.color=t>w?'#e2453c':'#888';hp.eyes='wide'}
   if(sn==='bed_maybe'){Object.assign(hp,{mouth:lip(t,'H','wobble'),eyes:'wide',sweat:1});['busy','hates','volcano'].forEach((f,i)=>{const w=wt(S.i,f);show(mayL[i],t>w,V(DX-1.0+i*.4,1.75-i*.2,DZ+.35),back(clamp((t-w)/.3))*.72)})}
   if(sn==='bed_buzz'){Object.assign(hp,{eyes:'wide',mouth:'o',shock:k<1});}
   if(sn==='bed_k'){Object.assign(hp,{eyes:'wide',mouth:'o'})}
   if(sn==='bed_happy'){Object.assign(hp,{mouth:'grin',eyes:'happy',arms:[[-150,-20],[150,20]],hand:null});bedHearts.forEach((h,i)=>{const q=(k*.5+i/3)%1;h.g.visible=true;h.g.position.set(DX-1.15+i*.35,1.3+q*.6,DZ+.3);h.g.scale.setScalar((1-q)*1.0+.01)})}}
  else if(['bed_sam','bed_sam2','bed_boring'].includes(sn)){phA=1;
   const sm=[['them','Morning! :)',sn==='bed_sam'?msgL(.6):1,'9:14 AM'],['them','saw this and thought of you haha',sn==='bed_sam'?msgL(1.6):1,'9:15 AM'],['me','haha nice',sn==='bed_sam'?msgL(2.6):1,'11:40 AM'],['them','how was your day?',sn==='bed_sam'?msgL(3.6):1,'11:42 AM · 2 min']];
   if(sn!=='bed_sam')sm.push(['them','Hey! Want to grab coffee tomorrow? ☕',sn==='bed_sam2'?msgL(.2):1,'now']);
   phoneSet('Sam','#41b3a3',sm);cam0();
   if(sn==='bed_boring'){Object.assign(hp,{mouth:lip(t,'H','flat'),eyes:'squint',head:{rot:10}});show(boringL,k>1.4,V(DX-.45,1.60,DZ+.35),back(clamp((k-1.4)/.3))*.72)}}
  else if(sn==='bed_why'){Object.assign(hp,{mouth:'o',eyes:'wide',hand:null,arms:[[-150,-20],[150,20]],look:[0,-.3]});const w1=wt(S.i,'ignores'),w2=wt(S.i,'cares');
   show(exL,t>w1,V(DX-.6,1.80,DZ+.35),back(clamp((t-w1)/.3))*.72);show(caL,t>w2,V(DX-.6,1.50,DZ+.35),back(clamp((t-w2)/.3))*.72);cam0(2.9,1.4)}
  else if(sn==='uva_replay'){Object.assign(hp,{eyes:'wide',mouth:'wobble',look:[0,-.6],hand:null,arms:[[-30,40],[-20,-150]],frontArm:0});
   kL.forEach((m,i)=>{const a=t*.6+i*Math.PI/2;show(m,k>.4+i*.5,V(DX-.85+Math.cos(a)*.72,2.15+Math.sin(a*1.3)*.12,DZ+.2+Math.sin(a)*.3),.72*back(clamp((k-.4-i*.5)/.3)))});cam0(2.9,1.4)}
  else if(sn==='bed_butter'){const w=wt(S.i,'anxiety');Object.assign(hp,{eyes:t<w?'happy':'wide',mouth:t<w?'grin':'wobble',sweat:t>w?1:0,hand:null,arms:[[-30,40],[60,-90]]});
   butter.forEach((b,i)=>{b.g.visible=t<w+.3;const a=t*1.6+i*1.3;b.g.position.set(DX-.9+Math.cos(a)*.45,1.6+Math.sin(a*1.7)*.25+i*.06,DZ+Math.sin(a)*.3);b.g.scale.set(1,Math.abs(Math.sin(t*14+i))*.72+.4,1)});
   show(anxL,t>w,V(DX-.45,1.65,DZ+.35),back(clamp((t-w)/.3))*.72);if(t>w&&t<w+.3)flash=.3;cam0(2.6,1.3)}
  else if(sn==='t1_name'){const w=wt(S.i,'uncertainty');Object.assign(hp,{hand:null,arms:[[-30,40],[30,-150]],frontArm:1,eyes:t>w?'closed':'wide',mouth:t>w?'smile':'o'});
   show(chemL,t<w,V(DX-.45,1.60,DZ+.35),.72*back(clamp(k/.3))*.72);show(uncL,t>=w,V(DX-.45,1.60,DZ+.35),.72*back(clamp((t-w)/.3))*.72);cam0()}
  else if(sn==='t5_wait'){cdA=1;const w=wt(S.i,'passes');const rem=Math.max(0,86400*(1-clamp((k-1.2)/(w-S.t0-1.2))));const hh=Math.floor(rem/3600),mm=Math.floor(rem%3600/60),ss=Math.floor(rem%60);
   cdn.textContent=`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
   Object.assign(hp,t<w?{mouth:'wobble',eyes:'open'}:{mouth:'grin',eyes:'happy',hand:null,arms:[[-150,-20],[150,20]]});show(passL,t>w,V(DX-.45,1.60,DZ+.35),.72*back(clamp((t-w)/.3))*.72);cam0()}
  else if(sn==='sign1'){const w=wt(S.i,'Slow');phA=1;phoneSet('Luna','#ff8fc4',[['me','hey! how was your day? :)',1,t<w?'Seen · 1 min':'Seen · 9 hours']]);
   Object.assign(hp,t<w?{mouth:'grin',eyes:'happy'}:{mouth:'frown',eyes:'open',head:{rot:10}});show(fastL,t>wt(S.i,'Fast')&&t<w,V(DX-.45,1.60,DZ+.35),.72*back(clamp((t-wt(S.i,'Fast'))/.3)));show(slowL,t>=w,V(DX-.45,1.60,DZ+.35),.72*back(clamp((t-w)/.3)));cam0()}
  else if(sn==='sign2'){Object.assign(hp,{hand:null,arms:[[-30,40],[30,-150]],frontArm:1,eyes:'open',look:[0,-.7],mouth:'flat'});const w1=wt(S.i,'thinking'),w2=wt(S.i,'talking');
   show(thinkL,t>w1,V(DX-.45,1.75,DZ+.35),.72*back(clamp((t-w1)/.3)));show(talkL,t>w2,V(DX-.45,1.45,DZ+.35),.72*back(clamp((t-w2)/.3)));cam0(2.7,1.3)}
  else if(sn==='sign3'){Object.assign(hp,{hand:null,arms:[[-20,30],[130,-20]],mouth:'smile',eyes:'open',look:[.6,-.3]});['busy','shy','phones'].forEach((f,i)=>{const w=wt(S.i,f);show(excL[i],t>w,V(DX-1.0+i*.4,1.75-i*.2,DZ+.35),.72*back(clamp((t-w)/.3)))});cam0(2.7,1.3)}
  else if(sn==='sign_h'){Object.assign(hp,{hand:null,mouth:lip(t,'H','wobble'),eyes:'wide',sweat:1,arms:[[-150,-20],[150,20]],look:[0,0]});cam0(2.1,1.25)}
  draws.push(hmmD.draw(G(hp)))}
 // ================= LAB =================
 if(set==='lab'){scene=LAB;sci.g.position.set(-1.45,0,-.5);labHmm.g.position.set(1.45,0,-.4);let pk=0,pecks=0,food=0;seeds.forEach(s=>s.visible=false);
  const rate=sn==='lab_random'?5.5:2.2;const ph=(k*rate)%1;pk=sn==='lab_name'?Math.max(0,Math.sin(t*9))*.9:ph<.35?Math.sin(ph/.35*Math.PI):0;
  if(sn==='lab_every'){const stop=wt(S.i,'stopped');if(t>stop+.3){pk=0}pecks=Math.floor(Math.min(k,stop-S.t0+.3)*rate);food=t>stop?pecks:pecks;}
  else pecks=Math.floor(k*rate)+(sn==='lab_random'?60:sn==='lab_name'?400:0);
  food=sn==='lab_random'?Math.floor(pecks/13):sn==='lab_every'?Math.floor(Math.min(k,wt(S.i,'stopped')-S.t0)*rate):Math.floor(k*rate);
  const nSeeds=sn==='lab_random'?(Math.floor(k*1.3)%3===0?4:0):sn==='lab_every'&&t>wt(S.i,'stopped')?0:Math.min(8,Math.floor(ph*8)+2);seeds.forEach((s,i)=>s.visible=i<nSeeds);
  labBtn.position.z=-1.62+(pk>.8?.02:0);
  const gave=sn==='lab_every'&&t>wt(S.i,'gave');
  draws.push(pigeon.draw(PIG(gave?0:pk)));pigeon.g.position.y=.88+(sn==='lab_random'?Math.abs(Math.sin(t*11))*.05:0);
  labDraw(pecks,food,sn==='lab_random'?'RANDOM MODE':sn==='lab_every'?'EVERY PECK':'SKINNER BOX');
  const sf=towards(sci,pigeon);draws.push(sci.draw(G({face:sf,shirt:'#fff',shirtMark:coatMark,bubble:sciHair,mouth:'smile',eyes:'open',look:[sf,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propClip(p2)})));
  const hf=towards(labHmm,pigeon);draws.push(labHmm.draw(G({face:hf,mouth:sn==='lab_random'?'o':'smile',eyes:sn==='lab_random'?'wide':blink(t)?'closed':'open',look:[hf,0],arms:[[-20,30],[20,-30]]})));
  if(sn==='lab_every'){show(evL,true,V(0,2.05,-1.2),.7);show(giveL,gave,V(0,1.95,-1.0),back(clamp((t-wt(S.i,'gave'))/.3))*.8)}
  if(sn==='lab_random')show(rnL,true,V(0,1.98,-1.2),.6+.03*Math.sin(t*12));
  
  if(sn==='lab_intro'){const e=eo(clamp(k/2.5));setCam(V(lerp(0,.4,e),lerp(3,1.6,e),lerp(6,2.6,e)),V(0,1.2,-1.2),0,44)}
  else if(sn==='lab_box')autoCam(t,S,V(0,1.3,-1.0),4.3,{pre:[-20,15,10,8,1,.9]});
  else if(sn==='lab_random'){setCam(orbit(V(0,1.2,-1.2),lerp(-15,15,u),8,1.9),V(0,1.15,-1.2),0,44);shake(.01)}
  else autoCam(t,S,V(0,1.4,-1.1),3.4,{pre:[-25,10,8,6,1,.9]})}
 // ================= CASINO =================
 if(['slot','slot_luna','vend_sam'].includes(sn)){scene=CAS;bulbs.forEach((b,i)=>b.material.color.set((Math.floor(t*6)+i)%3===0?'#ffd23f':'#5a3a10'));
  const luna0=sn==='slot_luna';const syms=luna0?[['heart','x','msg','x','x'],['x','heart','x','msg','x'],['msg','x','x','heart','x']]:[['seven','cherry','bar','cherry','seven','bar'],['cherry','bar','seven','cherry','bar','seven'],['bar','seven','cherry','bar','cherry','seven']];
  const cyc=luna0?3.2:2.8;const ci=Math.floor(k/cyc),ck2=k%cyc;const pull=ck2<.4;slotLever.rotation.x=pull?-Math.sin(ck2/.4*Math.PI)*1.1:0;
  const spin=[0,1,2].map(i=>{const stopT=.6+i*.45;const base=ci*7+i*3+(luna0?ci:0);return ck2<stopT?base+ck2*14:base+stopT*14>>0});
  reelDraw(syms,spin,luna0?'LUNA':'JACKPOT?');
  vendDraw('v');const vp=sn==='vend_sam'?(k%2.4)/2.4:1;vendItem.position.y=lerp(1.0,.47,clamp(vp*3));vendItem.visible=sn==='vend_sam';
  let hp={face:1,mouth:'grin',eyes:'wide',look:[-1,0],arms:[[-20,30],[20,-30]]};
  if(sn==='vend_sam'){casHmm.g.position.set(1.05,0,-.7);hp={face:1,mouth:'flat',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[(k%2.4)<.4?110:30,-40]]};show(vendL,k>1.6,V(1.4,2.5,-1.4),back(clamp((k-1.6)/.3))*.85);autoCam(t,S,V(1.3,1.3,-1.2),3.4,{pre:[-10,20,8,6,1,.9]})}
  else{casHmm.g.position.set(-.35,0,-.9);hp={face:-1,mouth:ck2>1.6&&ck2<2.6?(luna0&&ci%2?'grin':'o'):'grin',eyes:'wide',look:[-1,0],arms:[[-20,30],[pull?150:120,-20]],sweat:sn==='slot'?0:1};
   if(luna0)show(lunaSlotL,k>2,V(-1.1,2.55,-1.4),back(clamp((k-2)/.3))*.85);autoCam(t,S,V(-.8,1.35,-1.2),3.0,{pre:[-25,10,8,6,1,.9]})}
  draws.push(casHmm.draw(G(hp)))}
 // ================= HQ =================
 if(set==='hq'||sn==='deep2'){scene=HQ;hqHemi.intensity=1.2;hqKey.intensity=1.6;HQ.background.set('#1a0f22');const alarm=['hq_check','deep2'].includes(sn);sirenL.intensity=alarm?(Math.sin(t*12)>0?6:0):0;sirenL.userData.m.emissiveIntensity=alarm?1.5:.3;
  const sk={hq_in:'logo',hq_dopa:'dopa',hq_check:'check',hq_want:'want',hq_mgr:'felt',hq_heart:'heart',deep2:'alarm'}[sn];
  await Promise.all([screenDraw(1,sk,SCREENS[sk]),screenDraw(0,'dopa',SCREENS.dopa),screenDraw(2,'logo',SCREENS.logo)]);
  amyg.g.position.set(-1.35,0,-.9);mgr.g.position.set(.3,0,-.7);lib.g.position.set(2.7,0,.2);const fA=towards(amyg,mgr),fM=towards(mgr,amyg);
  let ao={face:fA,shirt:'#e2453c',bubble:siren(alarm),mouth:alarm?'o':'smile',eyes:alarm?'wide':blink(t)?'closed':'open',look:[fA*.7,0],arms:alarm?[[-150,-20],[150,20]]:[[-20,30],[20,-30]]};
  let mo={face:fM,shirt:'#2f6fd6',shirtMark:tieMark,bubble:glassesF(fM),mouth:'flat',eyes:blink(t,1)?'closed':'open',look:[fM*.7,0],arms:[[-20,30],[90,-40]],hand:(p1,p2)=>propClip(p2)};
  const fl=towards(lib,mgr);let lo={face:fl,shirt:'#7a5cc8',bubble:glassesF(fl),mouth:'smile',eyes:'open',look:[fl*.5,0],arms:[[-20,40],[50,-80]],hand:(p1,p2)=>propFiles(p2)};
  if(sn==='hq_check'){ao.mouth=lip(t,'A','o');amyg.g.position.x=-1.35+Math.sin(t*9)*.15}
  if(sn==='hq_mgr'){mo.mouth=lip(t,'M','flat');mo.arms=[[-20,30],[130,-30]]}
  if(sn==='hq_heart'){Object.assign(ao,{mouth:lip(t,'A','grin'),eyes:'happy',arms:[[-20,30],[150,-10]],hand:(p1,p2)=>propHeart(p2)});mo.mouth='wobble';mo.sweat=1}
  if(sn==='hq_want'){ao.mouth='grin';ao.arms=[[-20,30],[150,-10]]}
  draws.push(amyg.draw(G(ao)),mgr.draw(G(mo)),lib.draw(G(lo)));
  if(sn==='hq_in'){const e=eo(clamp(k/2.2));setCam(V(0,lerp(5,1.9,e),lerp(12,4.8,e)),V(0,1.6,-1.5),0,lerp(64,44,e));flash=1-clamp(k/.3)}
  else if(['hq_dopa','hq_want'].includes(sn))autoCam(t,S,V(0,1.9,-2.6),4.4,{pre:[-10,10,8,6,1,.85]});
  else if(sn==='hq_heart'||sn==='hq_check'||sn==='deep2')autoCam(t,S,V(-1.0,1.2,-.8),2.8,{pre:[-20,5,8,6,1,.9]});
  else autoCam(t,S,V(.1,1.2,-.8),3.0,{pre:[-15,10,8,6,1,.9]});
  if(sn==='deep2')filt='saturate(1.3) contrast(1.1)'}
 // ================= JAR =================
 if(set==='jar'||sn==='t3_full'){scene=JAR;jarHmm.g.position.set(1.2,0,-.55);const full=sn==='t3_full';
  jarCk[0].forEach((c,i)=>c.visible=full?i<Math.min(14,4+Math.floor(k*2.2)):i<10);jarCk[1].forEach((c,i)=>c.visible=!full&&i<2);
  let hp={face:-1,mouth:'smile',eyes:blink(t)?'closed':'open',look:[-1,0],arms:[[-20,30],[20,-30]]};
  if(sn==='jar_two'){show(j10,t>wt(S.i,'ten'),V(-.55,1.92,-1.2),1.3*back(clamp((t-wt(S.i,'ten'))/.3))*.7);show(j2,t>wt(S.i,'only'),V(.55,1.92,-1.2),1.3*back(clamp((t-wt(S.i,'only'))/.3))*.7)}
  if(sn==='jar_result'){Object.assign(hp,{mouth:'grin',eyes:'happy',arms:[[-20,30],[120,-60]],hand:(p1,p2)=>propCookie(p2)});show(jTasty,k>.8,V(.55,1.92,-1.2),1.3*back(clamp((k-.8)/.3))*.75)}
  if(sn==='jar_scarce')show(jScar,k>.5,V(0,2.15,-1.2),back(clamp((k-.5)/.3))*.85);
  if(sn==='jar_people'){show(jLuna,t>wt(S.i,'Luna'),V(.55,1.92,-1.2),1.3*back(clamp((t-wt(S.i,'Luna'))/.3))*.7);show(jSam,t>wt(S.i,'Sam'),V(-.55,1.92,-1.2),1.3*back(clamp((t-wt(S.i,'Sam'))/.3))*.7)}
  if(full){jarCk[1].forEach(c=>c.visible=false);show(jMine,true,V(-.55,1.92,-1.2),.9);['friends','hobbies','goals'].forEach((f,i)=>{const w=wt(S.i,f);show(lifeL[i],t>w,V(.55,1.75-i*.24,-.8),back(clamp((t-w)/.3))*.6)});Object.assign(hp,{mouth:'grin',eyes:'happy'})}
  draws.push(jarHmm.draw(G(hp)));
  if(sn==='jar_intro'){const e=eo(clamp(k/2.2));setCam(V(lerp(-2,0,e),lerp(2.6,1.6,e),lerp(5,3.2,e)),V(0,1.25,-1.2),0,44)}else autoCam(t,S,V(.25,1.35,-1.1),2.6,{pre:[-15,15,10,6,1,.9]})}
 // ================= UVA (profiles over title bg) =================
 if(['uva_intro','uva_study','uva_groups','uva_result'].includes(sn)&&sn!=='uva_intro'){prA=1;profT.style.opacity=clamp(k/.3);
  profH.querySelectorAll('.pc').forEach((c,i)=>{let a=1;if(sn==='uva_groups'){const w=wt(S.i,['lot','average','sure'][i]);a=clamp((t-w+.2)/.3)}if(sn==='uva_study')a=clamp((k-.6-i*.4)/.3);
   const win=sn==='uva_result'&&i===2&&t>wt(S.i,'uncertain')-.1;const dim=sn==='uva_result'&&i<2&&t>wt(S.i,'uncertain');
   c.style.opacity=a*(dim?.45:1);c.style.transform=`translateY(${(1-a)*40}px) scale(${win?1.12:1})`;c.style.borderColor=win?'#ffd23f':'#fff';c.querySelector('.bd').style.opacity=win?1:0;
   c.querySelector('.bd').textContent=sn==='uva_result'&&t>wt(S.i,'thought')?'THOUGHT ABOUT MOST':'MOST ATTRACTIVE'})}
 // ================= BRIDGE =================
 if(set==='bridge'){scene=BRG;const scary=!(sn==='bridge_two'&&t<wt(S.i,'other'));const sag=bridgeSway(t,scary?1:.2);
  surv.g.visible=sn==='bridge_survey';brHmm.g.visible=true;
  let hp={face:1,mouth:'wobble',eyes:'wide',sweat:1,look:[0,.6],arms:[[-40,50],[40,-50]]};
  if(sn==='bridge_two'){if(!scary){brHmm.g.position.set(lerp(20.8,23,clamp(k/4)),.55,0);Object.assign(hp,walkP(t,8),{mouth:'smile',eyes:'open',sweat:0});show(safeL,true,V(22,2.3,0),1.2);setCam(V(24.5,2.2,4.5),V(22,1.0,0),0,46)}
   else{const x=lerp(-3,0,clamp((t-wt(S.i,'other'))/4));brHmm.g.position.set(x,sag(x)+.03,0);Object.assign(hp,walkP(t,5));show(scaryL,true,V(0,2.2,0),1.7);const e=eo(clamp((t-wt(S.i,'other'))/3));setCam(V(lerp(5,2.6,e),lerp(-2,1.8,e),lerp(12,7,e)),V(0,lerp(-3,.4,e),0),0,lerp(56,46,e))}}
  else if(sn==='bridge_intro'){brHmm.g.position.set(-1,sag(-1)+.03,0);const e=eo(clamp(k/3));setCam(V(lerp(0,3,e),lerp(-18,1.4,e),lerp(16,6,e)),V(0,lerp(-10,.5,e),0),0,50)}
  else if(sn==='bridge_survey'){brHmm.g.position.set(-.5,sag(-.5)+.03,0);surv.g.position.set(.5,sag(.5)+.03,0);const fs=towards(surv,brHmm),fh=towards(brHmm,surv);Object.assign(hp,{face:fh,look:[fh,0]});
   draws.push(surv.draw(G({face:fs,shirt:'#ffd23f',bubble:bunHair,mouth:'smile',eyes:'open',look:[fs,0],arms:[[-20,30],[k>3.5?130:60,-60]],hand:(p1,p2)=>propClip(p2)})));show(numL,k>3.8,V(.2,sag(0)+2.1,0),back(clamp((k-3.8)/.3))*.75);autoCam(t,S,V(0,.6,0),3.4,{pre:[-20,10,8,6,1,.9]})}
  else if(sn==='bridge_call'){const w=wt(S.i,'attraction');brHmm.g.position.set(7.2,.3,.4);hbA=1;hudB.textContent='♥ '+(118+Math.floor(Math.sin(t*3)*6+k*2))+' BPM';
   Object.assign(hp,{face:-1,arms:[[-20,30],[30,-150]],frontArm:1,hand:(p1,p2)=>propPhone(p2),mouth:t>w?'grin':'wobble',eyes:t>w?'happy':'wide',sweat:t>w?0:1});
   brHeart.g.visible=t>w;brHeart.g.position.set(7.2,2.25+Math.sin(t*8)*.04,.4);brHeart.g.scale.setScalar(back(clamp((t-w)/.3))*(1+.08*Math.sin(t*14)));autoCam(t,S,V(7.0,1.1,.4),3.2,{pre:[-30,10,8,6,1,.9]})}
  else{brHmm.g.position.set(0,sag(0)+.03,0);show(misL,k>.6,V(0,2.0,0),back(clamp((k-.6)/.3))*1.7);hbA=1;hudB.textContent='♥ 130 BPM';setCam(orbit(V(0,.3,0),lerp(-30,30,u),12,6),V(0,.5,0),0,46)}
  draws.push(brHmm.draw(G(hp)))}
 // ================= PARK =================
 if(['hard_chase','deep_safe','t4_slow'].includes(sn)){scene=PRK;pHmm.g.visible=true;
  if(sn==='hard_chase'){luna.g.visible=true;const a=t*.55;const lp=V(Math.cos(a)*2.2,0,Math.sin(a)*1.3+.2),hp0=V(Math.cos(a-.55)*2.2,0,Math.sin(a-.55)*1.3+.2);luna.g.position.copy(lp);pHmm.g.position.copy(hp0);
   const fl=Math.cos(a+Math.PI/2)*1>0?1:-1;draws.push(luna.draw(G(P(LUNA,walkP(t,7),{face:towards(pHmm,luna),arms:[[-20,30],[100,-80]],hand:(p1,p2)=>propPhone(p2),look:[.3,.7],mouth:'flat'}))));
   draws.push(pHmm.draw(G(P(walkP(t,10),{face:towards(pHmm,luna),mouth:'grin',eyes:'wide',arms:[[-150,-20],[150,20]],sweat:1}))));show(chaseL,k>2,V(0,2.3,-.5),back(clamp((k-2)/.3))*1.25);setCam(V(0,2.3,4.6),V(0,1.0,0),0,48)}
  else{samP.g.visible=true;const s1=sit(pHmm,-.45,.42,-.15,1),s2=sit(samP,.45,.42,-.15,-1);
   draws.push(pHmm.draw(G(P(s1,{mouth:'smile',eyes:k%4<.2?'closed':'happy',look:[1,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propMug2(p2)}))),samP.draw(G(P(SAM,s2,{mouth:'grin',eyes:'open',look:[-1,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propMug2(p2)}))));
   if(sn==='t4_slow'){plant.visible=true;const g=clamp(k/(D*.9));plant.position.set(1.4,0,.3);plant.scale.set(1,Math.max(.05,g),1);leaves.forEach((l,i)=>l.scale.setScalar(clamp(g*4-i)));flower.scale.setScalar(clamp(g*4-3))}
   autoCam(t,S,V(.2,.95,-.15),3.2)}}
 // ================= CAFE: Zeigarnik =================
 if(sn==='zeig_cafe'||sn==='zeig_wait'){scene=CAFE;hmmCafe.g.visible=false;bluma.g.visible=true;bluma.g.position.set(-.9,0,.4);waiter.g.position.set(.78,0,.05);cust.g.visible=true;cust.g.position.set(1.7,0,-.4);
  const bf=towards(bluma,waiter),wf=towards(waiter,cust),cf=towards(cust,waiter);const paid=sn==='zeig_wait'&&t>wt(S.i,'paid,');
  draws.push(bluma.draw(G({face:bf,shirt:'#3a2c5c',bubble:bunHair,mouth:'smile',eyes:'open',look:[bf,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propClip(p2)})));
  draws.push(waiter.draw(G({face:wf,shirt:'#fff',bubble:C=>waiterExtra(C,wf),mouth:paid?'o':'smile',eyes:paid?'wide':'open',look:[wf,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propClip(p2)})));
  draws.push(cust.draw(G({face:cf,shirt:'#e27d60',mouth:'smile',eyes:'open',look:[cf,0],arms:[[-20,30],[paid?120:20,-30]]})));
  if(sn==='zeig_wait'){const w1=wt(S.i,'perfectly');show(paidL,t>w1&&!paid,V(.78,2.3,.05),.6*back(clamp((t-w1)/.3)));show(paid2L,paid,V(.78,2.3,.05),.6*back(clamp((t-wt(S.i,'paid,'))/.3)));autoCam(t,S,V(1.0,1.3,0),3.4,{pre:[-20,10,8,6,1,.9]})}
  else{const e=ease(u);setCam(orbit(V(0,1.2,0),lerp(-60,-25,e),lerp(20,10,e),lerp(6,4.2,e)),V(-.1,1.2,0),0,44);flash=0}}
 if(sn==='zeig_lab'){scene=CLS;board5();cHmmC.g.position.set(.8,0,.3);teacher.g.position.set(-2.8,0,-3.0);const tf=towards(teacher,cHmmC);
  draws.push(teacher.draw(G({face:tf,shirt:'#3a2c5c',bubble:bunHair,mouth:'smile',eyes:'open',look:[tf,0],arms:[[-20,30],[150,-20]]})),cHmmC.draw(G({face:-1,shirt:'#fff',mouth:'o',eyes:blink(t)?'closed':'open',look:[-.6,0],arms:[[-20,30],[20,-30]]})));
  students.forEach((st,i)=>draws.push(st.card.draw(G({face:i%2?1:-1,shirt:st.c,arms:[[-30,60],[30,-60]],mouth:'smile',eyes:blink(t,i*.4)?'closed':'open',look:[i%2?.4:-.4,.6]}))));
  setCam(orbit(V(-.8,1.8,-2.8),lerp(-12,12,u),8,lerp(5.0,4.2,ease(u))),V(-.6,1.9,-3.3),0,44)}
 if(sn==='zeig_tabs'||sn==='zeig_maybe'){tbA=clamp(k/.3);tabs.querySelectorAll('.tb').forEach(tb=>{const i=+tb.dataset.i;let a=1;
   if(sn==='zeig_tabs')a=i<4?clamp((k-.3-i*.5)/.25):0;else{a=i<4?.5:1;if(i===4&&t>wt(S.i,'finished')+.3)a=0;if(i===5&&t>wt(S.i,'too.')+.2)a=0}
   tb.style.opacity=a;tb.style.flex=a>0?'1':'0.0001';tb.style.padding=a>0?'20px 16px':'20px 0';tb.style.boxShadow=i===6&&sn==='zeig_maybe'&&t>wt(S.i,'never')?'0 0 30px #ffd23f':'none'});
   if(sn==='zeig_maybe')tabs.querySelectorAll('.tb')[6].style.transform=`scale(${t>wt(S.i,'never')?1.08+.03*Math.sin(t*8):1})`}
 // ================= CAFE ending =================
 if(set==='end'){scene=CAFE;hmmCafe.g.visible=true;samC.g.visible=true;hmmCafe.g.position.set(-.5,0,-.52);samC.g.position.set(.55,0,-.52);waiter.g.position.set(-3.5,0,-3);
  let hp={face:1,mouth:'smile',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propMug2(p2)};let sp=P(SAM,{face:-1,mouth:'grin',eyes:'open',look:[-1,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propMug2(p2)});
  if(sn==='end_sam')sp=P(sp,{mouth:lip(t,'S','grin'),arms:[[-20,30],[130,-20]],hand:null});
  if(sn==='end_laugh'){const lg=Math.sin(t*10)>0;hp=P(hp,{mouth:'grin',eyes:'happy',head:{dy:lg?-4:0}});sp=P(sp,{mouth:'grin',eyes:'happy',head:{dy:lg?0:-4}})}
  if(sn==='end_buzz'){phA=clamp((k-.6)/.3);phoneSet('Luna','#ff8fc4',[['me','hey! how was your day? :)',1,'Seen'],['them','k.',1,''],['them','hey :)',msgL(.9),'now',40]],Math.max(0,.6-k)*1.2);hp=P(hp,{arms:[[-20,30],[100,-80]],hand:(p1,p2)=>propPhone(p2),look:[.3,.7],mouth:'flat'})}
  if(sn==='end_h'||sn==='end_yes'){hp=P(hp,{mouth:lip(t,'H','grin'),eyes:'happy',arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propMug2(p2)})}
  if(sn==='end_sam2')sp=P(sp,{mouth:lip(t,'S','grin'),arms:[[-20,30],[130,-20]],hand:null});
  if(sn==='end_once'){hp=P(hp,{mouth:'grin',eyes:'happy'});sp=P(sp,{mouth:'grin',eyes:'happy'})}
  draws.push(hmmCafe.draw(G(hp)),samC.draw(G(sp)));
  if(sn==='end_once'){const e=ease(u);setCam(orbit(V(0,1.1,-.5),lerp(0,30,e),lerp(10,25,e),lerp(3.6,6.5,e)),V(0,1.1,-.5),0,42)}
  else if(sn==='end_cafe'){const e=ease(u);setCam(orbit(V(0,1.1,-.5),lerp(-50,-10,e),lerp(20,10,e),lerp(5.5,3.6,e)),V(0,1.1,-.5),0,42)}else autoCam(t,S,V(0,1.15,-.5),3.2,{pre:[-20,10,8,6,1,.9]})}
 // ================= TITLE-STYLE =================
 if(scene===TIT){
  qms.forEach(g=>{const d=g.userData;const a=d.a+t*d.sp;g.position.set(Math.cos(a)*d.r,1.3+Math.sin(a)*d.r*.75,d.z+((t*2)%3));g.rotation.y=t*.8+d.s;g.rotation.x=Math.sin(t+d.s)*.4});
  rings.forEach((r,i)=>{r.rotation.z=t*.2*(i%2?1:-1)});
  let hp={arms:[[-12,10],[22,-160]],frontArm:1,look:[.4,-1],mouth:'smile',eyes:blink(t)?'closed':'open',head:{rot:-6}};
  const QUO=['deep','deep_safe','hard_study','bonus','everywhere'];
  if(sn==='tricks'||sn==='signs'||/_title$/.test(sn)||/_intro$/.test(sn)||sn==='hard_q')hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,-.5]};
  if(['deep','deep_safe','hard_study','bonus','uva_study','uva_groups','uva_result','sign_ok','zeig_tabs','zeig_maybe'].includes(sn))hp={arms:[[-20,30],[150,-20]],mouth:'smile',eyes:'open',look:[.6,-.3]};
  if(sn==='hard_q')hp={arms:[[-150,-40],[150,40]],mouth:'o',eyes:'wide',look:[0,-.3]};
  if(sn==='outro')hp={arms:[[-20,30],[128,-8]],mouth:'grin',eyes:'open',look:[.8,-.2]};
  if(sn==='outro2'){const tt2=wt(S.i,'Probably');hp=t<tt2?{arms:[[-30,40],[-20,-150]],frontArm:0,mouth:'smile',eyes:'open',look:[0,-.4]}:{arms:[[-20,30],[100,-80]],hand:(p1,p2)=>propPhone(p2),mouth:'flat',eyes:'open',look:[.3,.7]}}
  if(sn==='everywhere'){hp={arms:[[-150,-20],[150,20]],mouth:'o',eyes:'wide',look:[0,-.5]};['friends','bosses','likes'].forEach((f,i)=>{const w=wt(S.i,f);const a=clamp((t-w)/.3);everyI[i].g.visible=a>0;everyI[i].g.position.set(-1.5+i*1.5,1.6,.6);everyI[i].g.scale.setScalar(Math.max(.01,back(a))*1.5);show(everyL[i],a>0,V(-1.5+i*1.5,1.0,.7),a*.85)})}
  hmmT.face();draws.push(hmmT.draw(G(hp)));
  if(sn==='title'){const e=eo(clamp(k/3.5));setCam(orbit(V(0,.9,0),lerp(-70,10,e),lerp(-8,14,e),lerp(6.5,3.6,e)),V(0,lerp(.6,1.05,e),0),lerp(-.15,0,e),44);titleA=clamp((k-1.0)/.3);if(k<.25)flash=1-k/.25}
  else if(['recap','recap2','outro','outro2'].includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.6),V(-1.2,1.2,0),0,44);
  else if(['deep','deep_safe','hard_study','bonus','sign_ok'].includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.4),V(1.3,1.1,0),0,44);
  else if(sn==='everywhere')setCam(orbit(V(0,1.1,0),lerp(-10,10,u),8,4.6),V(0,1.3,0),0,46);
  else if(prA>0||sn.startsWith('zeig'))setCam(orbit(V(0,.8,0),lerp(-20,20,u),10,4),V(0,1.0,0),0,44);
  else autoCam(t,S,V(0,.9,0),3.6,{pre:[[-60,-20,-6,10,1.6,1.05],[40,0,20,10,1.4,1.0],[-20,30,4,14,1.2,.95],[70,20,10,6,1.5,1.0]][S.i%4]})}
 if(sn==='t2_pattern'){calA=clamp(k/.4);cal.querySelectorAll('.cl,.cs').forEach((c,i)=>{const j=i%14;const a=clamp((k-.4-j*.12)/.2);c.style.opacity=a;c.style.transform=`scale(${lerp(.4,1,back(a)).toFixed(3)})`})}
 // ================= overlays =================
 $('flash').style.background='#fff';$('flash').style.opacity=clamp(flash).toFixed(3);$('c').style.filter=filt;
 $('stamp').style.opacity=0;$('meter').style.opacity=0;$('rec').style.opacity=0;$('loop').style.opacity=0;LAPO.style.opacity=0;news.style.opacity=0;gr.style.opacity=0;ck.style.opacity=0;zr.style.opacity=0;
 phn.style.opacity=phA;clk.style.opacity=clA;hudB.style.opacity=hbA;profH.style.opacity=prA;if(!prA)profT.style.opacity=0;cal.style.opacity=calA;cdn.style.opacity=cdA;tabs.style.opacity=tbA;
 if(prA>0||calA>0||tbA>0)$('c').style.filter='blur(5px) brightness(.55)';
 const ti=$('title');ti.style.opacity=titleA>0?1:0;if(titleA>0){const kk=t-S.t0-1.0;ti.querySelectorAll('.s').forEach((s,i)=>{const a=clamp((kk-i*.1)/.25);s.style.opacity=a;s.style.transform=`scale(${lerp(.3,1,back(a))}) translateY(${(1-a)*30}px)`})}
 const bn=$('banner');
 if(ex.banner){const dur=Math.min(2.8,D);const a=clamp(k/.25)*(1-clamp((k-dur+.3)/.3));bn.querySelector('.k').textContent=ex.banner[0];bn.querySelector('.v').textContent=ex.banner[1];bn.style.opacity=a;bn.style.transform=`translate(-50%,-50%) scale(${lerp(.6,1,back(clamp(k/.35))).toFixed(3)})`;
  $('c').style.filter=`blur(${(6*a).toFixed(1)}px) brightness(${(1-.35*a).toFixed(2)})`}else bn.style.opacity=0;
 const cr=$('corner');if(ex.corner){cr.textContent=ex.corner;const prevSame=L[S.i-1]&&L[S.i-1].ex&&L[S.i-1].ex.corner===ex.corner;cr.style.opacity=prevSame?1:clamp(k/.3);cr.style.transform=`translateX(${prevSame?0:lerp(-40,0,eo(clamp(k/.3)))}px)`}else cr.style.opacity=0;
 const sb=$('stat');if(sn==='hard_study'){sb.style.opacity=1;const r1=$('st1'),r2=$('st2');r1.querySelector('.lb').textContent='WANT THEM';r2.querySelector('.lb').textContent='LIKE THEM';
  const w1=wt(S.i,'want'),w2=wt(S.i,'less');const g1=clamp((t-w1+.2)/1.0),g2=clamp((t-w2+.1)/1.0);
  r1.style.opacity=clamp((t-w1+.4)/.3);r1.querySelector('.ff').style.width=(85*eo(g1))+'%';r1.querySelector('.pc').textContent='↑ MORE';
  r2.style.opacity=clamp((t-w2+.3)/.3);r2.querySelector('.ff').style.width=(30*eo(g2))+'%';r2.querySelector('.pc').textContent='↓ LESS'}else sb.style.opacity=0;
 const rc=$('recap');if(sn==='recap'||sn==='recap2'){const items=sn==='recap'?[['RANDOM REWARDS ARE ADDICTIVE','addictive'],['RARE FEELS VALUABLE','valuable'],['UNCERTAINTY KEEPS YOU THINKING','thinking'],['ANXIETY FEELS LIKE BUTTERFLIES','butterflies']]:[['NAME IT','name'],['WATCH ACTIONS','actions'],['FILL YOUR OWN JAR','jar'],['GIVE CALM A CHANCE','calm'],['WAIT 24 HOURS','hours']];
  const key=items.map(x=>x[0]).join();if(rc.dataset.k!==key){rc.dataset.k=key;rc.innerHTML=items.map(([x],i)=>`<div class="it"><b>${sn==='recap2'?i+1:'✓'}</b>${x}</div>`).join('')}
  rc.style.opacity=1;rc.style.left='62%';rc.style.width='1100px';rc.querySelectorAll('.it').forEach((el,i)=>{el.style.fontSize='42px';const w=wt(S.i,items[i][1]);const a=clamp((t-w+.2)/.3);el.style.opacity=a;el.style.transform=`translateX(${(1-eo(a))*-80}px)`})}else rc.style.opacity=0;
 const sbb=$('subs2');if(sn==='outro'){const a=clamp(k/.4);sbb.style.opacity=a;const cl=k>2.2;sbb.querySelector('.btn').className='btn'+(cl?' on':'');sbb.querySelector('.btn').innerHTML=cl?'✓ SUBSCRIBED':'🔔 SUBSCRIBE';
  const cu=sbb.querySelector('.cur');cu.style.left=lerp(600,330,eo(clamp((k-.6)/1.4)))+'px';cu.style.top=lerp(260,70,eo(clamp((k-.6)/1.4)))+'px';sbb.style.transform=`translateX(-50%) scale(${k>2.1&&k<2.35?.94:1})`}else sbb.style.opacity=0;
 const b3=$('big3');const resetB=()=>{b3.style.background='none';b3.style.padding='0';b3.style.left='0';b3.style.right='0';b3.style.textAlign='center';b3.style.transform='none'};
 const quote=(html,top=150)=>{b3.style.opacity=clamp((k-.3)/.4);b3.innerHTML=html;b3.style.fontSize='70px';b3.style.top=top+'px';b3.style.left='560px';b3.style.right='40px';b3.style.textAlign='left';b3.style.transform='none';b3.style.background='rgba(10,12,30,.82)';b3.style.padding='30px 40px';b3.style.borderRadius='24px'};
 if(sn==='tricks'){resetB();const w=wt(S.i,'5');const a=clamp((t-w)/.25);b3.style.opacity=a;b3.textContent='5 TRICKS';b3.style.fontSize='220px';b3.style.transform=`scale(${lerp(.4,1,back(a)).toFixed(3)})`;b3.style.top='170px'}
 else if(sn==='deep')quote('Unpredictable love<br>can start to feel<br>like <span style=\'color:#ffd23f\'>home</span>.',190);
 else if(sn==='deep_safe')quote('That "nothing"<br>isn\'t boredom.<br>It\'s <span style=\'color:#9be37a\'>safety</span>.',190);
 else if(sn==='sign_ok')quote('Your brain isn\'t broken.<br>And brains can <span style=\'color:#9be37a\'>learn</span>.',200);
 else if(sn==='bonus')quote('Games win a <span style=\'color:#ff8fc4\'>chase</span>.<br>They cost you <span style=\'color:#ffd23f\'>trust</span>.',220);
 else if(sn==='lab_name'&&k>1){quote('<span style=\'color:#ffd23f\'>Intermittent<br>reinforcement</span><br>random = addictive',120);b3.style.left='40px';b3.style.right='auto'}
 else if(sn==='outro2'){resetB();b3.style.opacity=clamp((k-2.5)/.4);b3.textContent='THANKS FOR WATCHING';b3.style.fontSize='110px';b3.style.top='160px'}
 else{b3.style.opacity=0;resetB()}
 if(sn==='deep_safe'){b3.style.left='40px';b3.style.right='auto';b3.style.top='120px';b3.style.fontSize='60px'}
 subs(t);
 CARDS.forEach(c=>c.face());BB.forEach(o=>o.quaternion.copy(cam.quaternion));
 await Promise.all(draws);
 ren.render(scene,cam);
};
await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');
await window.frame(0);
document.body.dataset.ready=1;
