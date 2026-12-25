// =================== PART 2: extra sets, beats and overlays (spliced into anim2.html) ===================
Object.assign(TAG,{A:['AMYGDALA','#e2453c'],M:['MANAGER','#2f6fd6'],F:['BO','#2e9e6b']});
const P=(...a)=>Object.assign({},...a);
const walkP=(t,sp=8,amp=24)=>{const s=Math.sin(t*sp);return {legs:[[amp*s,-20*Math.max(0,s)],[-amp*s,-20*Math.max(0,-s)]],arms:[[-amp*.9*s,12],[amp*.9*s,-12]]}};
const PRE=[[-32,12,12,8,1,.82],[28,-8,8,14,1.05,.82],[0,6,28,12,1.25,.9],[55,25,10,10,1,.88],[-58,-25,18,6,.92,1.08],[12,-22,6,18,.85,1.02],[-15,30,22,10,1.1,.85],[40,-40,10,16,.95,.95]];
function autoCam(t,S,f,r,o={}){const p=o.pre||PRE[(S.i*5+3)%PRE.length];const u=ease((t-S.t0)/(S.t1-S.t0));const base=o.az||0;
 const az=base+lerp(p[0],p[1],u)*(o.azk??1),el=lerp(p[2],p[3],u)+(o.el||0),rr=r*lerp(p[4],p[5],u);
 setCam(orbit(f,az,clamp(el,-10,80),rr).add(hand(t,o.h??.02)),V(f.x,f.y+(o.dy||0),f.z),o.roll||0,o.fov||40)}
const propMug=(p)=>`<rect x="${p[0]-11}" y="${p[1]-30}" width="24" height="30" rx="5" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M${p[0]+13} ${p[1]-24} q12 2 0 16" fill="none" stroke="${K}" stroke-width="4"/>`;
const propStamp=(p)=>`<rect x="${p[0]-8}" y="${p[1]-44}" width="16" height="30" rx="6" fill="#8a5a3a" stroke="${K}" stroke-width="4"/><rect x="${p[0]-20}" y="${p[1]-16}" width="40" height="16" rx="3" fill="#e2453c" stroke="${K}" stroke-width="4"/>`;
const propFiles=(p)=>`<g transform="translate(${p[0]} ${p[1]-20}) rotate(-8)"><rect x="-26" y="-22" width="52" height="40" rx="4" fill="#ffcf3a" stroke="${K}" stroke-width="4"/><rect x="-22" y="-30" width="20" height="10" rx="3" fill="#ffcf3a" stroke="${K}" stroke-width="4"/></g>`;
const propNote=(p)=>`<g transform="translate(${p[0]+6} ${p[1]-26}) rotate(-10)"><rect x="-30" y="-24" width="60" height="44" rx="4" fill="#fffbe8" stroke="${K}" stroke-width="4"/><path d="M-22 -10 h40 M-22 2 h32 M-22 12 h36" stroke="#9aa3b5" stroke-width="3"/></g>`;
const propMeat=(p)=>`<g transform="translate(${p[0]} ${p[1]-14}) rotate(-25)"><rect x="-6" y="-4" width="40" height="10" rx="5" fill="#f4efe6" stroke="${K}" stroke-width="4"/><ellipse cx="-12" cy="1" rx="22" ry="17" fill="#a0522d" stroke="${K}" stroke-width="4"/></g>`;
const propClip=(p)=>`<g transform="translate(${p[0]} ${p[1]-24})"><rect x="-22" y="-28" width="44" height="58" rx="4" fill="#c99a5b" stroke="${K}" stroke-width="4"/><rect x="-16" y="-20" width="32" height="42" fill="#fff"/></g>`;
const propPhone=(p)=>`<rect x="${p[0]-12}" y="${p[1]-38}" width="24" height="42" rx="5" fill="#2b2b33" stroke="${K}" stroke-width="4"/><rect x="${p[0]-8}" y="${p[1]-33}" width="16" height="30" fill="#7ad3ff"/>`;
const tieMark=`<path d="M0 -248 L-7 -238 L0 -200 L7 -238Z" fill="#e2453c" stroke="${K}" stroke-width="3"/>`;
const glassesF=(F=1)=>(C)=>{const x=C[0]+14*F;return `<g fill="none" stroke="${K}" stroke-width="4"><circle cx="${x-14}" cy="${C[1]-12}" r="17"/><circle cx="${x+14}" cy="${C[1]-12}" r="17"/><path d="M${x-3} ${C[1]-14} h6"/></g>`};const glasses=glassesF(1);
const siren=(on)=>(C)=>`<g><rect x="${C[0]-14}" y="${C[1]-74}" width="28" height="12" rx="3" fill="#555" stroke="${K}" stroke-width="3"/><path d="M${C[0]-12} ${C[1]-74} q12 -30 24 0z" fill="${on?'#ff3b3b':'#a33'}" stroke="${K}" stroke-width="3"/>${on?`<circle cx="${C[0]}" cy="${C[1]-82}" r="28" fill="#ff3b3b" opacity=".35"/>`:''}</g>`;
const furMark=`<g fill="#7a4e28"><circle cx="-10" cy="-226" r="5"/><circle cx="12" cy="-200" r="6"/><circle cx="-6" cy="-176" r="5"/><circle cx="14" cy="-238" r="4"/></g><path d="M-20 -252 L18 -150" stroke="#5a3a1a" stroke-width="5"/>`;
const singerMark=`<circle cx="0" cy="-208" r="20" fill="#f3c79b" stroke="${K}" stroke-width="3"/><path d="M-22 -214 q2 -26 22 -26 q20 0 22 26 q-8 -12 -22 -12 q-14 0 -22 12z" fill="#5a3a28" stroke="${K}" stroke-width="2"/><circle cx="-7" cy="-208" r="2.5" fill="${K}"/><circle cx="7" cy="-208" r="2.5" fill="${K}"/><path d="M-8 -198 q8 6 16 0" fill="none" stroke="${K}" stroke-width="2.5"/>`;
const coatMark=`<path d="M-22 -252 L-26 -146 L-6 -146 L0 -240Z M22 -252 L26 -146 L6 -146 L0 -240Z" fill="#fff" stroke="${K}" stroke-width="3"/>`;
const SKIN=['#e27d60','#41b3a3','#c38d9e','#e8a87c','#85cdca','#7a5cc8','#ffcf3a','#5b8def','#f28a5c','#9bd36a'];
// floating label in 3D (billboard)
function label3(sc,txt,o={}){const m=BBp(textPlane(sc,txt,Object.assign({fs:96,col:'#fff',sw:12,W:1.2,w:1024,h:200},o)));m.visible=false;return m}
function show(m,on,pos,sc=1){m.visible=on;if(on){m.position.copy(pos);m.scale.setScalar(Math.max(.001,sc))}}
// thought bubble with a memory (billboard group)
async function bubble(sc,kind,w=.55){const g=await panel(sc,kind,w,'#ffffff');BB.push(g);g.visible=false;return g}
// simple line-art icons on cards
function iconSVG(k){const s={
 banana:`<path d="M-60 -260 q40 120 160 70 q-20 30 -80 40 q-90 0 -100 -110z" fill="#ffd23f" stroke="${K}" stroke-width="7"/>`,
 bicycle:`<g fill="none" stroke="${K}" stroke-width="7"><circle cx="-60" cy="-200" r="40"/><circle cx="60" cy="-200" r="40"/><path d="M-60 -200 L-20 -270 L40 -270 L60 -200 M-20 -270 L0 -200 L40 -270 M-30 -290 h24 M40 -270 L46 -296 h18"/></g>`,
 balloon:`<ellipse cx="0" cy="-300" rx="55" ry="68" fill="#ff5a6e" stroke="${K}" stroke-width="7"/><path d="M0 -232 q-12 40 8 80 q14 30 -6 60" fill="none" stroke="${K}" stroke-width="4"/><path d="M-22 -330 q10 -18 26 -18" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`,
 elephant:`<path d="M-80 -170 q-10 -110 80 -110 q70 0 80 70 l0 40 h-24 v-30 h-24 v30 h-24 v-30 h-40 v30 h-24z" fill="#b8c0d0" stroke="${K}" stroke-width="7"/><path d="M72 -230 q30 10 30 50 q0 20 -14 20" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><circle cx="40" cy="-235" r="6" fill="${K}"/><path d="M-10 -260 q-30 0 -30 30 q0 26 30 26" fill="#d2d8e4" stroke="${K}" stroke-width="5"/>`,
 egg:`<path d="M0 -330 q60 0 60 90 q0 60 -60 60 q-60 0 -60 -60 q0 -90 60 -90z" fill="#fff8ea" stroke="${K}" stroke-width="7"/>`,
 dog:`<path d="M-70 -170 v-60 q0 -30 40 -30 h70 v90 h-20 v-40 h-70 v40z" fill="#d9a066" stroke="${K}" stroke-width="7"/><circle cx="60" cy="-270" r="36" fill="#d9a066" stroke="${K}" stroke-width="7"/><path d="M40 -300 q-20 30 -4 50" fill="#a86b3c" stroke="${K}" stroke-width="5"/><circle cx="70" cy="-276" r="5" fill="${K}"/><circle cx="94" cy="-262" r="6" fill="${K}"/><path d="M-70 -220 q-30 -20 -20 -50" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`,
 donut:`<circle cx="0" cy="-240" r="70" fill="#d9a066" stroke="${K}" stroke-width="7"/><path d="M-62 -250 q20 -60 62 -58 q50 0 62 50 q-20 30 -60 24 q-44 10 -64 -16z" fill="#ff8fc4" stroke="${K}" stroke-width="5"/><circle cx="0" cy="-240" r="22" fill="#f7f2e8" stroke="${K}" stroke-width="6"/>`,
 bell:`<path d="M-50 -200 q0 -90 50 -90 q50 0 50 90 l14 20 h-128z" fill="#ffd23f" stroke="${K}" stroke-width="7"/><circle cx="0" cy="-170" r="12" fill="${K}"/>`,
 msg:`<path d="M-80 -320 h160 a20 20 0 0 1 20 20 v80 a20 20 0 0 1 -20 20 h-100 l-40 30 v-30 h-20 a20 20 0 0 1 -20 -20 v-80 a20 20 0 0 1 20 -20z" fill="#7ad3ff" stroke="${K}" stroke-width="7"/><circle cx="-40" cy="-260" r="9" fill="${K}"/><circle cx="0" cy="-260" r="9" fill="${K}"/><circle cx="40" cy="-260" r="9" fill="${K}"/>`,
 mail:`<rect x="-80" y="-310" width="160" height="110" rx="10" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M-80 -300 l80 60 l80 -60" fill="none" stroke="${K}" stroke-width="7"/>`,
 brief:`<rect x="-80" y="-280" width="160" height="100" rx="12" fill="#a86b3c" stroke="${K}" stroke-width="7"/><path d="M-26 -280 v-20 h52 v20" fill="none" stroke="${K}" stroke-width="7"/>`,
 sandwich:`<path d="M-80 -220 q80 -60 160 0z" fill="#e8b46a" stroke="${K}" stroke-width="7"/><path d="M-84 -222 h168" stroke="#5fae5a" stroke-width="12"/><path d="M-84 -210 h168" stroke="#e2453c" stroke-width="10"/><rect x="-84" y="-204" width="168" height="26" rx="10" fill="#e8b46a" stroke="${K}" stroke-width="7"/>`,
 heart:`<path d="M0 -170 C-90 -230 -70 -320 0 -280 C70 -320 90 -230 0 -170Z" fill="#ff5a7a" stroke="${K}" stroke-width="7"/>`,
 qm:`<text x="0" y="-180" font-family="Arial Black,Arial" font-weight="900" font-size="200" text-anchor="middle" fill="#ffd23f" stroke="${K}" stroke-width="8">?</text>`,
 wolf:`<path d="M-70 -200 l20 -100 l30 50 h40 l30 -50 l20 100 q-20 60 -70 60 q-50 0 -70 -60z" fill="#4a4a5a" stroke="${K}" stroke-width="7"/><circle cx="-26" cy="-210" r="9" fill="#ffd23f"/><circle cx="26" cy="-210" r="9" fill="#ffd23f"/>`,
}[k];return `<circle cx="0" cy="-200" r="150" fill="#fff" stroke="${K}" stroke-width="9"/><g transform="translate(0 40)">${s}</g>`}
const ICONP=[];function iconCard(sc,k,H=.6){const c=new Card(sc,H);c.g.visible=false;c.k=k;ICONP.push(c.draw(iconSVG(k)));return c}

// =================== CAVE ===================
const CAVE=new THREE.Scene();let fire,fireL,meat,wolfEyes=[],slab,sparks=[];{const sc=CAVE;const R=RS(41);
 sc.background=new THREE.Color('#090818');sc.fog=new THREE.Fog('#090818',6,22);
 const gt=ctex(256,256,(c,w,h)=>{c.fillStyle='#3a2a22';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){c.fillStyle=`rgba(${80+R()*40},${60+R()*30},${40+R()*20},.5)`;c.fillRect(R()*w,R()*h,3,3)}});gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(6,6);
 add(sc,new THREE.PlaneGeometry(40,40),std('#fff',{map:gt}),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 const rockM=std('#4a3e44',{flatShading:true,roughness:1});
 for(let i=0;i<26;i++){const a=-Math.PI*.15-R()*Math.PI*.7-Math.PI*.15,r=5+R()*2.5;const s=.8+R()*1.8;const m=add(sc,new THREE.IcosahedronGeometry(s,0),rockM,Math.cos(a)*r,s*.5,Math.sin(a)*r);m.rotation.set(R()*3,R()*3,R()*3)}
 // cave mouth arch behind
 for(let i=0;i<14;i++){const a=Math.PI*(i/13);const m=add(sc,new THREE.IcosahedronGeometry(1.3+R()*.6,0),rockM,Math.cos(a)*4.2,Math.sin(a)*3.6+.3,-6.5);m.rotation.set(R()*3,R()*3,R()*3)}
 for(let i=0;i<10;i++){const m=add(sc,new THREE.DodecahedronGeometry(.18+R()*.12,0),std('#6a5a50',{flatShading:true}),(R()-.5)*7,.08,(R()-.5)*6+1);m.rotation.set(R(),R(),R())}
 const moon=new THREE.DirectionalLight('#7f9bff',.8);moon.position.set(-4,6,5);sc.add(moon);sc.add(new THREE.HemisphereLight('#3a3a7a','#1a0f0a',.55));
 fireL=new THREE.PointLight('#ff9a3c',14,9,1.4);fireL.position.set(0,.6,0);fireL.castShadow=true;fireL.shadow.mapSize.set(512,512);sc.add(fireL);
 fire=new THREE.Group();sc.add(fire);
 for(let i=0;i<4;i++){const l=add(sc,new THREE.CylinderGeometry(.06,.07,.8,10),std('#5a3a24'),0,.07,0,{to:fire});l.rotation.set(Math.PI/2,0,i*Math.PI/4)}
 for(let i=0;i<8;i++){const s=add(sc,new THREE.DodecahedronGeometry(.1,0),std('#77706a',{flatShading:true}),Math.cos(i*.785)*.5,.06,Math.sin(i*.785)*.5,{to:fire})}
 fire.userData.fl=[['#ff5a1f',.32,.75],['#ff9a3c',.24,.6],['#ffe27a',.13,.42]].map(([c,r,h])=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,14,1,true),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.y=.12+h/2;fire.add(m);return m});
 const fg=BBp(new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({map:glowTex('rgba(255,140,50,.9)'),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.5})));fg.position.set(0,.6,0);sc.add(fg);
 meat=new THREE.Group();sc.add(meat);add(sc,new THREE.SphereGeometry(.12,14,10),std('#a0522d'),0,0,0,{to:meat}).scale.set(1.3,1,1);add(sc,new THREE.CylinderGeometry(.025,.025,.22,8),std('#f4efe6'),.17,0,0,{to:meat,r:[0,0,Math.PI/2]});meat.visible=false;
 for(let i=0;i<6;i++){const g=new THREE.Group();const x=(i%2?1:-1)*(3+i*.6),z=-3.5-i*.4;g.position.set(x,.55,z);
  for(const dx of [-.07,.07]){const e=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),new THREE.MeshBasicMaterial({color:'#ffe04a'}));e.position.x=dx;g.add(e)}
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(.5,.25),new THREE.MeshBasicMaterial({map:glowTex('rgba(255,220,60,.8)'),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.z=.01;g.add(gl);g.visible=false;sc.add(g);wolfEyes.push(g)}
 slab=new THREE.Group();sc.add(slab);add(sc,rbox(1.5,1.0,.18,.06),std('#8a7f78',{flatShading:true}),0,0,0,{to:slab});
 const tx=ctex(768,512,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.fillRect(0,0,w,h);c.fillStyle='#3a3230';c.font='900 64px Mont';c.textAlign='center';c.fillText('RULE #1',w/2,120);c.font='900 56px Mont';c.fillText('REMEMBER EVERY',w/2,240);c.fillText('MISTAKE.',w/2,320);c.font='900 44px Mont';c.fillText('FOREVER.',w/2,420)});
 const tp=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.93),new THREE.MeshBasicMaterial({map:tx,transparent:true}));tp.position.z=.1;slab.add(tp);slab.position.set(-2.2,.55,-1.4);slab.rotation.y=.5;slab.visible=false;
 for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.05,.05),new THREE.MeshBasicMaterial({map:glowTex('rgba(255,200,80,1)'),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));BB.push(m);sc.add(m);sparks.push(m)}
 dust(sc,250,[-12,24,2,8,-14,20],'#ffffff',.04,43);
}
const cHmm=new Card(CAVE,1.55);const tribe=[[-1.3,-.3,'#8a5a3a'],[-.6,-1.25,'#9b6b3e'],[.65,-1.2,'#7d4f2c'],[1.35,-.25,'#a8743f']].map(([x,z,c])=>{const k=new Card(CAVE,1.5);k.g.position.set(x,0,z);k.col=c;return k});
const danger=label3(CAVE,'DANGER!',{col:'#ff3b3b',fs:150,sw:16,W:1.8});

// =================== HQ: inside the head ===================
const HQ=new THREE.Scene();let screens=[],sirenL,hqHemi,hqKey;{const sc=HQ;const R=RS(51);
 sc.background=new THREE.Color('#1a0f22');sc.fog=new THREE.Fog('#1a0f22',8,22);
 const fl=ctex(256,256,(c,w,h)=>{c.fillStyle='#232b4d';c.fillRect(0,0,w,h);c.strokeStyle='#2f3a66';c.lineWidth=4;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,h);c.stroke();c.beginPath();c.moveTo(0,i*64);c.lineTo(w,i*64);c.stroke()}});fl.wrapS=fl.wrapT=THREE.RepeatWrapping;fl.repeat.set(8,8);
 add(sc,new THREE.PlaneGeometry(20,20),std('#fff',{map:fl,roughness:.4,metalness:.2}),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 const tis=ctex(512,256,(c,w,h)=>{c.fillStyle='#e88aa8';c.fillRect(0,0,w,h);c.strokeStyle='#c9607f';c.lineWidth=10;for(let i=0;i<26;i++){c.beginPath();let x=R()*w,y=R()*h;c.moveTo(x,y);for(let k=0;k<5;k++){x+=(R()-.5)*90;y+=(R()-.5)*60;c.quadraticCurveTo(x+(R()-.5)*40,y+(R()-.5)*40,x,y)}c.stroke()}});tis.wrapS=tis.wrapT=THREE.RepeatWrapping;tis.repeat.set(3,1.5);
 const wm=std('#fff',{map:tis,roughness:.6});
 add(sc,new THREE.CylinderGeometry(7,7,8,40,1,true,Math.PI*.55,Math.PI*.9),new THREE.MeshStandardMaterial({map:tis,side:THREE.BackSide,roughness:.6}),0,4,0,{cast:false});
 // three big screens
 for(let i=0;i<3;i++){const a=(i-1)*.55;const g=new THREE.Group();g.position.set(Math.sin(a)*4.6,2.3,-Math.cos(a)*4.6);g.lookAt(0,2.3,0);sc.add(g);
  add(sc,rbox(2.5,1.5,.12,.06),std('#1b1b26'),0,0,-.07,{to:g});
  const c=document.createElement('canvas');c.width=1024;c.height=600;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.35),new THREE.MeshBasicMaterial({map:t}));m.position.z=.0;g.add(m);screens.push({c,x:c.getContext('2d'),t,key:''})}
 // console desk
 add(sc,rbox(5.2,.9,.9,.08),std('#3b3f5c',{metalness:.3,roughness:.5}),0,.45,-1.9);
 add(sc,rbox(5.3,.06,1.0,.03),std('#565c80',{metalness:.4,roughness:.35}),0,.92,-1.85);
 for(let i=0;i<22;i++){const c=['#ff3b3b','#ffd23f','#3fd0c9','#7ad3ff','#9be37a'][i%5];add(sc,rbox(.12,.05,.12,.02),new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.9}),-2.3+i*.22,.97,-1.7+(i%2)*.18,{cast:false})}
 // filing cabinets
 for(let i=0;i<3;i++){add(sc,rbox(.7,1.6,.6,.04),std('#6b5aa8'),3.4,.8,-.6+i*.75);for(let k=0;k<3;k++)add(sc,rbox(.5,.06,.04,.02),std('#ffcf3a'),3.04,.4+k*.5,-.6+i*.75,{cast:false})}
 // big red siren
 add(sc,new THREE.CylinderGeometry(.22,.26,.2,24),std('#444'),-2.5,1.05,-1.9);
 const sirM=new THREE.MeshStandardMaterial({color:'#ff3b3b',emissive:'#ff2020',emissiveIntensity:.4,transparent:true,opacity:.9});add(sc,new THREE.SphereGeometry(.22,20,14,0,Math.PI*2,0,Math.PI/2),sirM,-2.5,1.15,-1.9,{cast:false});
 sirenL=new THREE.PointLight('#ff2020',0,10,1.2);sirenL.position.set(-2.5,1.6,-1.6);sc.add(sirenL);sirenL.userData.m=sirM;
 hqKey=new THREE.DirectionalLight('#cfd8ff',1.6);hqKey.position.set(2,6,6);hqKey.castShadow=true;hqKey.shadow.mapSize.set(1024,1024);Object.assign(hqKey.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sc.add(hqKey);
 hqHemi=new THREE.HemisphereLight('#a0b0ff','#40203a',1.2);sc.add(hqHemi);
 const L1=new THREE.PointLight('#7ad3ff',3,8,1.3);L1.position.set(0,2.6,-3);sc.add(L1);
 dust(sc,140,[-5,10,0,4,-5,9],'#ffd6f0',.03,53);
}
const amyg=new Card(HQ,1.55),mgr=new Card(HQ,1.6),lib=new Card(HQ,1.5);amyg.g.position.set(-1.6,0,-.9);mgr.g.position.set(1.4,0,-.9);lib.g.position.set(2.7,0,.2);
const hqStampP=label3(HQ,'IMPORTANT',{col:'#ff2d40',fs:120,sw:0,bg:'#fff',W:1.3,w:1024,h:220});
let hqMem;const hqMemP=panel(HQ,'cafe',.95,'#ffcf7a').then(g=>{hqMem=g;BB.push(g);g.visible=false});
const hqZ=[0,1,2].map(()=>BBp(textPlane(HQ,'z',{fs:180,col:'#cfe0ff',sw:14,W:.2,w:256,h:256})));
const papers=[];for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.22,.28),new THREE.MeshStandardMaterial({color:'#fffbe8',side:THREE.DoubleSide}));HQ.add(m);m.visible=false;papers.push(m)}
const SCR_IMG={};
async function screenDraw(i,key,fn){const s=screens[i];if(s.key===key)return;s.key=key;const x=s.x;x.fillStyle='#0d1030';x.fillRect(0,0,1024,600);await fn(x);s.t.needsUpdate=true}
let cafeImg=null;
const scrText=(x,lines,col='#7ad3ff')=>{x.textAlign='center';lines.forEach(([t,sz,c,y])=>{x.font=`900 ${sz}px Mont`;x.fillStyle=c||col;x.fillText(t,512,y)})};
const SCREENS={
 logo:x=>{scrText(x,[['BRAIN HQ',120,'#ff8fc4',300],['all systems normal',40,'#9be37a',390]])},
 cafe:x=>{if(cafeImg)x.drawImage(cafeImg,112,40,800,520);x.fillStyle='#ff2d40';x.font='900 46px Mont';x.fillText('● REPLAY',180,570)},
 danger:x=>{x.fillStyle='#5a0010';x.fillRect(0,0,1024,600);scrText(x,[['⚠',160,'#ffd23f',260],['DANGER',120,'#fff',420]])},
 calm:x=>{scrText(x,[['ALARM: OFF',96,'#9be37a',290],['manager online',44,'#7ad3ff',380]])},
 night:x=>{x.fillStyle='#fff7d6';x.beginPath();x.arc(512,230,110,0,7);x.fill();x.fillStyle='#0d1030';x.beginPath();x.arc(560,200,100,0,7);x.fill();scrText(x,[['3:07 AM',90,'#ff3b4a',470]])},
 files:x=>{scrText(x,[['SEARCHING OLD FILES…',62,'#ffd23f',300],['2014 · 2016 · 2019 · 2009',40,'#fff',380]])},
 volume:x=>{scrText(x,[['ALARM VOLUME',70,'#fff',150]]);for(let i=0;i<10;i++){x.fillStyle=i<9?(i>6?'#ff3b3b':'#ffd23f'):'#333';x.fillRect(180+i*68,460-i*26,52,60+i*26)}},
 cortisol:x=>{scrText(x,[['CORTISOL',80,'#ffd23f',140],['04:00  05:00  06:00',36,'#9aa3b5',560]]);x.strokeStyle='#ff8fc4';x.lineWidth=14;x.beginPath();x.moveTo(120,480);x.bezierCurveTo(400,470,600,300,900,200);x.stroke()},
 recipe:x=>{scrText(x,[['SILENCE  +  TIRED  +  CORTISOL',52,'#fff',260],['= CRINGE REPLAY',96,'#ff2d40',400]])},
 channel:x=>{x.fillStyle='#24124a';x.fillRect(0,0,1024,600);scrText(x,[['THE CRINGE',110,'#ffd23f',250],['CHANNEL',110,'#ff8fc4',370],['now playing: “you too” (rerun #847)',36,'#fff',470]])},
 five:x=>{scrText(x,[['WILL THIS MATTER',80,'#fff',230],['IN 5 YEARS?',110,'#ffd23f',360]])},
 nope:x=>{scrText(x,[['NOPE.',180,'#9be37a',360]])},
 fivemin:x=>{scrText(x,[['MAX TIME:',70,'#fff',220],['5:00 MIN',150,'#ffd23f',390]])},
 auto:x=>{scrText(x,[['AUTOPILOT',120,'#7ad3ff',300],['ON',90,'#9be37a',410]])},
};

// =================== CLASS ===================
const CLS=new THREE.Scene();let clsSpot,clsCone;const students=[];{const sc=CLS;const R=RS(61);
 sc.background=new THREE.Color('#e9e2d0');
 const wd=ctex(256,256,(c,w,h)=>{c.fillStyle='#c08a55';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.fillStyle=i%2?'#b27d4a':'#c9955f';c.fillRect(0,i*32,w,30)}});wd.wrapS=wd.wrapT=THREE.RepeatWrapping;wd.repeat.set(5,5);
 add(sc,new THREE.PlaneGeometry(20,20),std('#fff',{map:wd}),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.PlaneGeometry(20,6),std('#f2ead8'),0,3,-4,{cast:false});add(sc,new THREE.PlaneGeometry(20,6),std('#efe4cc'),-6,3,0,{r:[0,Math.PI/2,0],cast:false});add(sc,new THREE.PlaneGeometry(20,6),std('#efe4cc'),6,3,0,{r:[0,-Math.PI/2,0],cast:false});
 add(sc,new THREE.PlaneGeometry(20,1),std('#5b8def'),0,.5,-3.98,{cast:false});
 const wb=ctex(1024,512,(c,w,h)=>{c.fillStyle='#fbfbf8';c.fillRect(0,0,w,h);c.strokeStyle='#8a5a3a';c.lineWidth=24;c.strokeRect(0,0,w,h);c.fillStyle='#2f6fd6';c.font='900 70px Mont';c.textAlign='center';c.fillText('PSYCH 101',w/2,140);c.fillStyle='#e2453c';c.font='900 52px Mont';c.fillText('Social Psychology',w/2,240);c.strokeStyle='#2f6fd6';c.lineWidth=6;c.beginPath();c.arc(780,380,70,0,7);c.stroke();c.fillStyle='#333';c.font='700 34px Mont';c.fillText('Today: The Spotlight Effect',w/2,420)});
 add(sc,new THREE.PlaneGeometry(4,2),std('#fff',{map:wb}),-.5,2.2,-3.95,{cast:false});
 // door on the right wall
 add(sc,rbox(.12,2.3,1.2,.02),std('#8a5a3a'),5.94,1.15,1.5);add(sc,new THREE.SphereGeometry(.05,10,8),std('#ffd23f',{metalness:.6}),5.86,1.1,1.95);
 for(const [x,z] of [[5.94,.85],[5.94,2.15]])add(sc,rbox(.16,2.45,.12,.02),std('#5a3a24'),x,1.2,z);
 // desks rows
 for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-3+c*1.7,z=-1.6+r*1.5;add(sc,rbox(1.2,.06,.6,.02),std('#e8d2a8'),x,.74,z);add(sc,rbox(1.2,.7,.05,.02),std('#5a6fb8'),x,.37,z+.28);
  if(R()<.85)students.push({x,z:z-.25,c:SKIN[(r*4+c)%SKIN.length]})}
 const sun=new THREE.DirectionalLight('#fff4e0',2);sun.position.set(-3,7,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sc.add(sun);
 sc.add(new THREE.HemisphereLight('#fffaf0','#a08060',1.4));
 clsSpot=new THREE.SpotLight('#fff3c4',0,9,.3,.4,1);clsSpot.position.set(1,6,2);sc.add(clsSpot,clsSpot.target);
 clsCone=new THREE.Mesh(new THREE.ConeGeometry(.8,5,40,1,true),new THREE.MeshBasicMaterial({color:'#fff3c4',transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));sc.add(clsCone);
}
students.forEach((s,i)=>{const k=new Card(CLS,1.45);k.g.position.set(s.x,0,s.z);s.card=k;s.k=i});
const cHmmC=new Card(CLS,1.6),teacher=new Card(CLS,1.65);teacher.g.position.set(-2.8,0,-3.0);
const folder=label3(CLS,'TEACHER · MOM · GRANDMA',{col:'#16141b',bg:'#ffd23f',fs:64,W:1.9,w:1024,h:180});
const heartIc=iconCard(CLS,'heart',.5);

// =================== STREET ===================
const STR=new THREE.Scene();const peds=[];{const sc=STR;const R=RS(71);
 sc.background=new THREE.Color('#bfe6ff');sc.fog=new THREE.Fog('#d8efff',14,40);
 add(sc,new THREE.PlaneGeometry(60,60),std('#8fc46b'),0,-.01,0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.PlaneGeometry(60,4),std('#5a5f6e'),0,0,3,{r:[-Math.PI/2,0,0],cast:false});
 const dash=ctex(256,32,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,10,140,12)});dash.wrapS=THREE.RepeatWrapping;dash.repeat.set(20,1);
 add(sc,new THREE.PlaneGeometry(60,.25),new THREE.MeshBasicMaterial({map:dash,transparent:true}),0,.005,3,{r:[-Math.PI/2,0,0],cast:false});
 const sw=ctex(128,128,(c,w,h)=>{c.fillStyle='#d9d4cc';c.fillRect(0,0,w,h);c.strokeStyle='#bdb6ab';c.lineWidth=4;c.strokeRect(0,0,w,h)});sw.wrapS=sw.wrapT=THREE.RepeatWrapping;sw.repeat.set(30,2);
 add(sc,rbox(60,.12,3,.02),std('#fff',{map:sw}),0,.06,-.5);
 for(let i=0;i<9;i++){const x=-16+i*4,w=3.4,h=3+R()*5;const col=['#e8a87c','#c38d9e','#85cdca','#e27d60','#41b3a3','#f6d7a8','#9fb4e8'][i%7];
  const wt=ctex(128,256,(c,W,H)=>{c.fillStyle=col;c.fillRect(0,0,W,H);for(let y=16;y<H-40;y+=44)for(let x=12;x<W-20;x+=40){c.fillStyle=R()<.3?'#fff3c4':'#dff2ff';c.fillRect(x,y,24,30)}c.fillStyle='#5a3a24';c.fillRect(W/2-16,H-50,32,50)});
  add(sc,new THREE.BoxGeometry(w,h,3),[std(col),std(col),std(col),std(col),std('#fff',{map:wt}),std(col)],x,h/2,-3.6)}
 for(let i=0;i<7;i++){const x=-12+i*4;add(sc,new THREE.CylinderGeometry(.05,.06,3,10),std('#2b2b33'),x,1.5,-1.75);add(sc,new THREE.SphereGeometry(.14,12,10),new THREE.MeshBasicMaterial({color:'#fff3c4'}),x,3.05,-1.75,{cast:false})}
 for(let i=0;i<6;i++){const x=-10+i*4+2;add(sc,new THREE.CylinderGeometry(.1,.14,1.6,10),std('#7a4a2c'),x,.8,-1.9);for(let k=0;k<4;k++)add(sc,new THREE.SphereGeometry(.45+R()*.2,14,10),std('#4f9d55'),x+(R()-.5)*.5,2.0+R()*.5,-1.9+(R()-.5)*.3)}
 // bus
 const bus=new THREE.Group();bus.position.set(-7,0,3.2);sc.add(bus);add(sc,rbox(5,1.9,1.9,.2),std('#ffcf3a'),0,1.2,0,{to:bus});
 for(let i=0;i<5;i++)add(sc,rbox(.7,.6,.02,.04),std('#bfe6ff',{emissive:'#335',emissiveIntensity:.2}),-2+i*.95,1.55,.96,{to:bus,cast:false});
 for(const x of [-1.6,1.6])add(sc,new THREE.CylinderGeometry(.35,.35,.25,20),std('#222'),x,.35,.95,{to:bus,r:[Math.PI/2,0,0]});
 // steps (for the trip)
 for(let i=0;i<3;i++)add(sc,rbox(2.2,.12*(i+1),.4,.02),std('#cfc6b8'),4,.06*(i+1)+.1,-1.6+i*.4);
 const sun=new THREE.DirectionalLight('#fff2d8',2.4);sun.position.set(5,9,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10});sc.add(sun);
 sc.add(new THREE.HemisphereLight('#dff2ff','#7aa060',1.4));
 for(let i=0;i<7;i++)peds.push({x0:-7+i*2+R(),z:-.5+(i%2?.5:-.4),dir:i%2?1:-1,sp:.5+R()*.4,c:SKIN[i%SKIN.length],kind:['wave','teacher','stage','hi','cafe'][i%5]});
}
peds.forEach(p=>{p.card=new Card(STR,1.5)});
let pedBubbles=[];const pbP=(async()=>{for(const p of peds){const b=await bubble(STR,p.kind,.5);pedBubbles.push(b)}})();
const sHmm=new Card(STR,1.55),sOther=new Card(STR,1.55);
const extraL=label3(STR,'EXTRA #47',{col:'#16141b',bg:'#ffd23f',fs:90,W:.9,w:768,h:200});
const nameL=label3(STR,'"Hi, I\'m Alex!"',{col:'#16141b',bg:'#fff',fs:80,W:1.2,w:1024,h:200});
const lunchIcons=[0,1,2,3].map(()=>iconCard(STR,'sandwich',.45));
const notif=['msg','mail','bell','brief','msg','bell'].map(k=>iconCard(STR,k,.5));

// =================== PARK ===================
const PRK=new THREE.Scene();{const sc=PRK;const R=RS(81);
 sc.background=new THREE.Color('#aee0ff');sc.fog=new THREE.Fog('#cfeeff',12,36);
 add(sc,new THREE.PlaneGeometry(60,60),std('#7cc46b'),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.PlaneGeometry(60,1.6),std('#e8d7b0'),0,.004,1.6,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.CircleGeometry(2.2,40),std('#5aa9e6',{roughness:.15,metalness:.2}),-4.2,.006,-2.2,{r:[-Math.PI/2,0,0],cast:false});
 for(let i=0;i<12;i++){const a=R()*Math.PI*2,r=5+R()*8;const x=Math.cos(a)*r,z=Math.sin(a)*r-3;if(z>0&&Math.abs(x)<4)continue;add(sc,new THREE.CylinderGeometry(.12,.16,1.4,10),std('#7a4a2c'),x,.7,z);for(let k=0;k<5;k++)add(sc,new THREE.SphereGeometry(.55+R()*.3,14,10),std(['#4f9d55','#63b060','#3f8a48'][k%3]),x+(R()-.5)*.7,1.7+R()*.7,z+(R()-.5)*.6)}
 for(let i=0;i<20;i++){const c=['#ff6b8a','#ffd23f','#fff'][i%3];add(sc,new THREE.SphereGeometry(.06,8,6),std(c),(R()-.5)*14,.06,(R()-.5)*8-1,{cast:false})}
 // bench
 add(sc,rbox(2.2,.08,.5,.02),std('#a86b3c'),0,.42,-.2);add(sc,rbox(2.2,.5,.08,.02),std('#a86b3c'),0,.72,-.45);
 for(const x of [-.95,.95])add(sc,rbox(.08,.42,.5,.02),std('#2b2b33'),x,.21,-.2);
 for(let i=0;i<4;i++){const g=new THREE.Group();for(let k=0;k<4;k++){const s=new THREE.Mesh(new THREE.SphereGeometry(.5+R()*.3,16,12),std('#ffffff',{roughness:1}));s.position.set(k*.6,R()*.25,0);g.add(s)}g.position.set(-10+i*6,6+R()*2,-12);sc.add(g)}
 const sunM=new THREE.Mesh(new THREE.SphereGeometry(1.2,24,16),new THREE.MeshBasicMaterial({color:'#fff3b0'}));sunM.position.set(8,9,-16);sc.add(sunM);
 const sun=new THREE.DirectionalLight('#fff2d8',2.4);sun.position.set(6,9,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8});sc.add(sun);
 sc.add(new THREE.HemisphereLight('#e0f4ff','#7aa060',1.5));
}
const pHmm=new Card(PRK,1.55),pBo=new Card(PRK,1.55),pX=new Card(PRK,1.55),pY=new Card(PRK,1.0);
const dogC=iconCard(PRK,'dog',.7);
const yearL=label3(PRK,'2014',{col:'#16141b',bg:'#fff',fs:110,W:.6,w:512,h:200}),todayL=label3(PRK,'TODAY',{col:'#16141b',bg:'#ffd23f',fs:110,W:.7,w:512,h:200});

// =================== HALL (doorway) ===================
const HAL=new THREE.Scene();{const sc=HAL;
 sc.background=new THREE.Color('#2b2440');
 add(sc,new THREE.PlaneGeometry(14,14),std('#c9a77c'),0,0,0,{r:[-Math.PI/2,0,0],cast:false});
 const wallA=std('#f6c9b0'),wallB=std('#b9d8f0');
 add(sc,rbox(4,3,.2,.02),wallA,-2.6,1.5,0);add(sc,rbox(4,3,.2,.02),wallB,2.6,1.5,0);add(sc,rbox(1.2,.7,.2,.02),wallA,0,2.65,0);
 add(sc,rbox(.12,2.3,.26,.02),std('#8a5a3a'),-.6,1.15,0);add(sc,rbox(.12,2.3,.26,.02),std('#8a5a3a'),.6,1.15,0);add(sc,rbox(1.32,.12,.26,.02),std('#8a5a3a'),0,2.3,0);
 add(sc,new THREE.PlaneGeometry(6,6),std('#f6c9b0'),0,3,-4,{cast:false});
 add(sc,rbox(.8,1.8,.7,.06),std('#e9eef5'),-3.2,.9,-2.5);add(sc,rbox(1.4,.8,.6,.04),std('#8a5a3a'),3,.4,-2.4);
 const L=new THREE.DirectionalLight('#fff2d8',2);L.position.set(3,6,6);L.castShadow=true;L.shadow.mapSize.set(1024,1024);sc.add(L);sc.add(new THREE.HemisphereLight('#fff','#806040',1.3));
}
const hHmm=new Card(HAL,1.6);
const sc1=label3(HAL,'SCENE 1',{col:'#16141b',bg:'#fff',fs:100,W:.9,w:768,h:200}),sc2=label3(HAL,'SCENE 2',{col:'#16141b',bg:'#ffd23f',fs:100,W:.9,w:768,h:200});
const doorQ=iconCard(HAL,'qm',.55);

// ---- extra props in existing sets ----
const bedOld=label3(BED,'BRAIN.exe  v50,000 BC',{col:'#9be37a',bg:'#0d1030',fs:70,W:1.5,w:1024,h:180});
const bedWord=label3(BED,'B · E · D',{col:'#ffd23f',fs:170,sw:16,W:1.5,w:1024,h:260});
const shuffle=['banana','bicycle','balloon','elephant','egg','dog','donut'].map(k=>iconCard(BED,k,.8));
const savedL=label3(BED,'SAVED ✓',{col:'#16141b',bg:'#9be37a',fs:110,W:.9,w:768,h:200});
let bigWorry;const bwP=panel(BED,'cafe',.7,'#ff6b8a').then(g=>{bigWorry=g;BB.push(g);g.visible=false});
const autoL=label3(CAFE,'AUTOPILOT: ON',{col:'#16141b',bg:'#7ad3ff',fs:90,W:1.2,w:1024,h:200});
const cust=new Card(CAFE,1.85);
const arcStampL=label3(ARC,'IMPORTANT!',{col:'#fff',bg:'#e2453c',fs:110,W:1.1,w:1024,h:220});
const arcPlus=[0,1,2,3].map(()=>label3(ARC,'+1',{col:'#ffd23f',fs:160,sw:14,W:.4,w:512,h:256}));
const titleQ=[];

// ---------- part-2 overlays ----------
const OVL=document.createElement('div');OVL.innerHTML=`
<div id="banner"><div class="k"></div><div class="v"></div></div>
<div id="corner"></div>
<div id="stat"><div class="row" id="st1"><span class="lb">THEY GUESSED</span><div class="bb"><div class="ff"></div></div><span class="pc">50%</span></div><div class="row" id="st2"><span class="lb">REALITY</span><div class="bb"><div class="ff"></div></div><span class="pc">23%</span></div></div>
<div id="recap"></div>
<div id="subs2"><div class="btn"><span class="bell">🔔</span> SUBSCRIBE</div><div class="cur"></div></div>
<div id="big3"></div>`;document.body.appendChild(OVL);
const st=document.createElement('style');st.textContent=`
#banner{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;opacity:0}
#banner .k{display:inline-block;font-family:Pop;font-weight:800;font-size:40px;color:#16141b;background:#ffd23f;padding:6px 26px;border-radius:40px;letter-spacing:4px;box-shadow:0 6px 0 #16141b}
#banner .v{font-family:Mont;font-weight:900;font-size:120px;color:#fff;line-height:1.05;margin-top:22px;text-shadow:0 8px 0 #16141b,0 0 40px rgba(0,0,0,.6);white-space:nowrap}
#corner{position:absolute;left:60px;top:54px;font-family:Pop;font-weight:800;font-size:34px;color:#fff;background:rgba(14,13,22,.84);padding:10px 26px;border-radius:18px;border-left:10px solid #ffd23f;opacity:0}
#stat{position:absolute;left:50%;top:90px;transform:translateX(-50%);width:1180px;opacity:0}
#stat .row{display:flex;align-items:center;gap:26px;margin:18px 0;background:rgba(14,13,22,.84);padding:16px 30px;border-radius:22px;opacity:0}
#stat .lb{font-family:Pop;font-weight:800;font-size:40px;color:#fff;width:330px}
#stat .bb{flex:1;height:46px;background:#333;border-radius:24px;overflow:hidden}
#stat .ff{height:100%;width:0;border-radius:24px}
#st1 .ff{background:#ff8fc4}#st2 .ff{background:#ffd23f}
#stat .pc{font-family:Mont;font-weight:900;font-size:64px;color:#fff;width:170px;text-align:right}
#recap{position:absolute;left:50%;top:110px;transform:translateX(-50%);width:1300px}
#recap .it{font-family:Pop;font-weight:800;font-size:52px;color:#fff;background:rgba(14,13,22,.86);margin:16px 0;padding:14px 34px;border-radius:22px;opacity:0;display:flex;gap:24px;align-items:center}
#recap .it b{display:inline-block;width:62px;height:62px;border-radius:50%;background:#9be37a;color:#16141b;text-align:center;line-height:62px;font-size:40px}
#subs2{position:absolute;left:28%;top:420px;transform:translateX(-50%);opacity:0}
#subs2 .btn{font-family:Pop;font-weight:800;font-size:64px;color:#fff;background:#e62117;padding:18px 54px;border-radius:20px;box-shadow:0 8px 0 #7a0e09}
#subs2 .btn.on{background:#555;box-shadow:0 8px 0 #222}
#subs2 .cur{position:absolute;width:0;height:0;border-left:26px solid transparent;border-right:26px solid transparent;border-bottom:52px solid #fff;filter:drop-shadow(0 4px 0 #000);transform:rotate(-30deg);left:330px;top:70px}
#big3{position:absolute;left:0;right:0;top:300px;text-align:center;font-family:Mont;font-weight:900;font-size:220px;color:#ffd23f;text-shadow:0 12px 0 #16141b,0 0 50px rgba(0,0,0,.6);opacity:0}`;document.head.appendChild(st);
const RECAP=[['ANCIENT ALARM',"alarm"],['SILENCE + TIRED MANAGER + CORTISOL',"silence"],['NOBODY ELSE REMEMBERS',"remembers"]];
$('recap').innerHTML=RECAP.map(([t])=>`<div class="it"><b>✓</b>${t}</div>`).join('');

// =================== FRAME (part 2) ===================
let morningDone=false;
const daySky=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.8),new THREE.MeshBasicMaterial({map:ctex(256,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7cc8ff');g.addColorStop(1,'#ffe9b8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff6c0';c.beginPath();c.arc(170,80,34,0,7);c.fill();c.fillStyle='#fff';for(const [x,y] of [[60,60],[90,50],[120,62]]){c.beginPath();c.arc(x,y,22,0,7);c.fill()}})}));daySky.position.set(1.9,1.95,-3.565);BED.add(daySky);daySky.visible=false;
const dayL=new THREE.DirectionalLight('#ffe2b0',0);dayL.position.set(3,4,-6);dayL.target.position.set(-1.2,.8,-2.6);dayL.castShadow=true;BED.add(dayL,dayL.target);
function bedMode(mode){const u=BED.userData;if(u.mode===mode)return;u.mode=mode;
 const day=mode==='day';daySky.visible=day;dayL.intensity=day?6:0;ren.toneMappingExposure=day?1.25:1.05;BED.background.set(day?'#f6e6c8':'#0a0f22');BED.fog.color.set(day?'#f6e6c8':'#0a0f22');
 BED.traverse(o=>{if(o.isHemisphereLight){o.color.set(day?'#fff2d8':'#5b6fc4');o.groundColor.set(day?'#a08070':'#1a1430');o.intensity=day?3.6:1.35}if(o.isDirectionalLight){o.color.set(day?'#ffd9a0':'#9db8ff');o.intensity=day?3.2:2.4}});
 [hmmSit,hmmLie].forEach(c=>c.mat.color.set(day?'#ffffff':'#d6deff'))}
window.frame=async function(t){await bigPanelP;await arcPanelP;await pbP;await hqMemP;await bwP;await Promise.all(ICONP);
 if(!cafeImg){const tx=await memTex('cafe');cafeImg=tx.image}
 const S=shotAt(t);const sn=S.shot;const k=t-S.t0,D=S.t1-S.t0,u=k/D;let scene=BED;const draws=[];
 let flash=0,filt='none',meter=0,rec=0;
 const hideAll=()=>{[danger,hqStampP,folder,extraL,nameL,bedOld,bedWord,savedL,autoL,arcStampL,yearL,todayL,sc1,sc2,...arcPlus].forEach(m=>m.visible=false);
  [heartIc,dogC,doorQ,...shuffle,...lunchIcons,...notif].forEach(c=>c.g.visible=false);pedBubbles.forEach(b=>b.visible=false);if(hqMem)hqMem.visible=false;if(bigWorry)bigWorry.visible=false;
  hqZ.forEach(z=>z.visible=false);papers.forEach(p=>p.visible=false);ring.forEach(p=>p.visible=false);zz.forEach(z=>z.visible=false);youToo.visible=false;
  brain.g.visible=false;glowHead.material.opacity=0;bspot.intensity=0;cone.material.opacity=0;phoneL.intensity=0;clsSpot.intensity=0;clsCone.material.opacity=0;cust.g.visible=false;pX.g.visible=false;pY.g.visible=false;sOther.g.visible=false;
  spot.intensity=0;CAFE.background.set('#f3dcb4');CAFE.userData.hemi.intensity=1.5;CAFE.userData.sun.intensity=2.6;plate.visible=false;keyJar.visible=false;poof.forEach(p=>p.visible=false)};
 hideAll();
 const set=sn.split('_')[0];
 // ---------------- CAVE ----------------
 if(set==='cave'){scene=CAVE;
  const fl=fire.userData.fl;fl.forEach((m,i)=>{m.scale.set(1+.12*Math.sin(t*13+i),1+.25*Math.sin(t*9.3+i*2)+.1*Math.sin(t*23+i),1+.12*Math.cos(t*11+i));m.rotation.y=t*(1+i)});
  fireL.intensity=13+3*Math.sin(t*17)+2*Math.sin(t*7.3);
  const stare=sn.startsWith('cave_stare'),dropT=sn==='cave_drop'?wt(S.i,'drops'):1e9;
  let hp={face:towards(cHmm,tribe[0]),arms:[[-30,60],[30,-60]],mouth:'smile',eyes:blink(t)?'closed':'open',look:[0,-.2],shirt:'#a8743f',shirtMark:furMark};
  cHmm.g.position.set(.95,0,.85);cHmm.g.rotation.z=0;meat.visible=false;
  if(sn==='cave_tribe')Object.assign(hp,{arms:[[-20,40],[150,-20]],mouth:'grin'});
  if(sn==='cave_wolves'){Object.assign(hp,{eyes:'wide',mouth:'wobble',look:[-1,-.2]});wolfEyes.forEach((w,i)=>{const a=clamp((k-.4-i*.25)/.5);w.visible=a>0;w.scale.setScalar(Math.max(.01,a)*(blink(t,i)?.2:1));w.lookAt(cam.position)})}
  if(sn==='cave_drop'){const hold=t<dropT;Object.assign(hp,{hand:hold?((p1,p2)=>propMeat(p2)):null,arms:hold?[[-20,40],[60,-80]]:[[-120,-30],[120,30]],eyes:hold?'happy':'wide',mouth:hold?'grin':'o',tilt:hold?0:12,shock:!hold});
   if(!hold){const f=clamp((t-dropT)/.6);meat.visible=f<1;meat.position.set(lerp(.7,0,f),lerp(1.1,.15,f)+Math.sin(f*Math.PI)*.4,lerp(.6,0,f));meat.rotation.z=f*8;
    sparks.forEach((s,i)=>{const a=clamp((t-dropT-.55)/1.1);s.visible=a>0&&a<1;const ang=i*2.39;s.position.set(Math.cos(ang)*a*(.6+i%3*.3),.3+a*(1.5+(i%5)*.3)-a*a*.8,Math.sin(ang)*a*(.6+i%4*.2));s.material.opacity=1-a});
    fireL.intensity+=20*Math.max(0,1-(t-dropT-.5)/.8)*(t>dropT+.5?1:0)}}
  else sparks.forEach(s=>s.visible=false);
  if(stare){Object.assign(hp,{eyes:'wide',mouth:'wobble',sweat:1,look:[0,0],arms:[[-10,10],[10,-10]]});
   if(sn==='cave_stare'){const dt=wt(S.i,'DANGER');if(t>dt){const a=back(clamp((t-dt)/.3));show(danger,true,V(.95,2.25+Math.sin(t*30)*.02,.85),a*(1+.05*Math.sin(t*20)));fireL.color.set(Math.floor(t*6)%2?'#ff2020':'#ff9a3c')}else fireL.color.set('#ff9a3c')}
   if(sn==='cave_stare2'){const g=ease(clamp(k/3));cHmm.g.position.set(lerp(.95,3.2,g),0,lerp(.85,2.6,g));Object.assign(hp,walkP(t,g<1&&g>0?7:0,18),{face:1});fireL.color.set('#ff9a3c');wolfEyes.forEach((w,i)=>{w.visible=k>2.5;w.position.set(4.5+i*.5,.55,1.5-i*.6);w.lookAt(cam.position)})}}
  else fireL.color.set('#ff9a3c');
  if(sn!=='cave_wolves'&&sn!=='cave_stare2')wolfEyes.forEach((w,i)=>{w.visible=false;w.position.set((i%2?1:-1)*(3+i*.6),.55,-3.5-i*.4)});
  slab.visible=sn.startsWith('cave_rule');if(slab.visible){slab.scale.setScalar(Math.max(.01,back(clamp(k/.5))))}
  if(sn==='cave_rule2')Object.assign(hp,{mouth:'grin',eyes:'happy',arms:[[-20,40],[150,-20]]});
  draws.push(cHmm.draw(G(hp)));
  tribe.forEach((m,i)=>{const f=towards(m,stare?cHmm:tribe[(i+2)%4]);let o={face:f,shirt:m.col,shirtMark:furMark,arms:[[-40,70],[40,-70]],mouth:lip(t+i,'X',(Math.floor(t*.7+i)%3)?'smile':'grin'),eyes:blink(t,i*.7)?'closed':'open',look:[f*.6,-.1]};
   if(stare)Object.assign(o,{face:towards(m,cHmm),mouth:sn==='cave_stare2'?'frown':'o',eyes:'wide',look:[towards(m,cHmm),0],brows:2});
   if(sn==='cave_wolves')Object.assign(o,{eyes:'wide',mouth:'flat',look:[0,-.3]});
   if(sn==='cave_rule2')Object.assign(o,{mouth:'grin',eyes:'happy',arms:[[-150,-20],[150,20]]});
   draws.push(m.draw(G(o)))});
  const F=V(0,.9,0);
  if(sn==='cave_intro'){const e=ease(u);setCam(orbit(F,lerp(-40,10,e),lerp(55,14,e),lerp(9,4.6,e)),V(0,lerp(2.5,.9,e),0),0,42);flash=1-clamp(k/.4)}
  else if(sn==='cave_wolves'){const e=ease(u);setCam(orbit(V(0,.9,0),lerp(20,-10,e),lerp(10,6,e),lerp(3.8,4.4,e)).add(hand(t)),V(lerp(0,0,e),lerp(.9,.7,e),lerp(0,-3.5,e)),0,42)}
  else if(sn==='cave_drop')autoCam(t,S,V(.6,1.0,.5),3.0,{pre:[40,15,10,8,1,.8]});
  else if(sn==='cave_stare')setCam(orbit(V(.95,1.2,.85),lerp(60,40,ease(u)),8,lerp(2.6,1.7,ease(u))).add(shake(t,t>wt(S.i,'DANGER')?.03:0)),V(.95,1.35,.85),0,40);
  else if(sn==='cave_stare2')setCam(orbit(V(1.6,1.0,1.4),lerp(-30,-60,ease(u)),lerp(18,12,ease(u)),lerp(4.5,5.2,ease(u))),V(1.8,.9,1.4),0,42);
  else if(sn==='cave_rule')autoCam(t,S,V(-1.4,.9,-.6),3.4,{az:-20,pre:[-20,10,14,10,1,.8]});
  else autoCam(t,S,F,4.2)}
 // ---------------- BED (part 2 beats) ----------------
 if(set==='bed'||set==='t1'&&sn!=='t1_hq'&&sn!=='t1_tv'&&sn!=='t1_title'||set==='t3'&&sn!=='t3_title'||sn==='b2'||sn==='b2_b'||sn==='morning'){scene=BED;const BX=-1.2;
  bedMode(sn==='morning'?'day':'night');
  const lying=sn==='t3_sleep'||(sn==='morning'&&k<1.6);
  hmmLie.g.visible=lying;hmmSit.g.visible=!lying;BED.userData.blanket.scale.y=lying?1:.75;hmmSit.g.position.y=.66-150*1.6/550;
  let pose={arms:[[-30,40],[30,-40]],eyes:blink(t)?'closed':'wide',look:[0,-.1],mouth:'flat'};
  const head=V(BX,1.2,-2.85);
  if(sn==='bed_alone'){Object.assign(pose,{arms:[[-30,40],[-20,-150]],frontArm:0,mouth:'wobble',eyes:'closed',head:{rot:6}});autoCam(t,S,V(BX,1.35,-2.8),2.6,{pre:[25,-15,14,10,1,.85]})}
  if(sn==='bed_old'){const a=back(clamp((k-.4)/.4));show(bedOld,true,V(BX,1.85+Math.sin(t*2)*.02,-2.8),a);Object.assign(pose,{eyes:'open',look:[0,-1],mouth:'flat'});autoCam(t,S,V(BX,1.45,-2.8),2.7)}
  if(sn==='bed_huge'){if(bigWorry){bigWorry.visible=true;const g=ease(clamp(k/2.8));bigWorry.position.set(BX+.1,1.6+g*.3,-2.4+g*.5);bigWorry.scale.setScalar(lerp(.15,2.6,g))}Object.assign(pose,{eyes:'wide',mouth:'o',sweat:1,look:[0,-1],arms:[[-110,-20],[110,20]]});setCam(orbit(V(BX,1.5,-2.6),lerp(10,-10,ease(u)),lerp(14,8,ease(u)),lerp(2.4,3.4,ease(u))),V(BX,1.55,-2.6),0,40)}
  if(sn==='t1_bed'){Object.assign(pose,{eyes:'wide',mouth:'wobble',look:[Math.sin(t*2),-.4]});ring.forEach((p,i)=>{p.visible=true;const a=t*.55+i*1.256;p.position.set(BX+Math.cos(a)*1.05,1.72,-2.75+Math.sin(a)*.5);p.scale.setScalar(1)});autoCam(t,S,V(BX,1.35,-2.75),2.8)}
  if(sn==='t1_say'){Object.assign(pose,{eyes:'open',mouth:lip(t,'H','smile'),look:[.3,-.3],arms:[[-30,40],[120,-40]]});ring.forEach((p,i)=>{p.visible=true;const a=t*.55+i*1.256;p.position.set(BX+Math.cos(a)*1.05,1.72,-2.75+Math.sin(a)*.5);p.scale.setScalar(lerp(1,.55,clamp(k/2.5)))});autoCam(t,S,V(BX,1.3,-2.8),2.2,{pre:[20,5,10,8,1,.85]})}
  if(sn==='t3_word'){const bt=wt(S.i,'BED');const a=back(clamp((t-bt)/.4));show(bedWord,t>bt,V(BX,1.9,-2.6),a);Object.assign(pose,{eyes:'open',look:[0,-1],mouth:'smile',arms:[[-20,30],[22,-160]],frontArm:1});autoCam(t,S,V(BX,1.45,-2.7),2.8)}
  if(sn==='t3_objects'||sn==='t3_sleep'){const names=['banana','bicycle','balloon','elephant','egg','dog','donut'];
   shuffle.forEach((c,i)=>{const wt0=sn==='t3_objects'?wt(S.i,names[i]):0;const a=sn==='t3_objects'?clamp((t-wt0+.1)/.4):1;c.g.visible=a>0;const ang=i*.9+t*.25;const fade=sn==='t3_sleep'?1-clamp((k-3)/3):1;
    c.g.position.set(BX+Math.cos(ang)*1.15,1.05+Math.sin(t*.8+i)*.1+(i%2)*.3,-2.6+Math.sin(ang)*.6);c.g.scale.setScalar(Math.max(.01,back(a)*fade));c.mat.opacity=fade});
   if(sn==='t3_objects'){Object.assign(pose,{eyes:blink(t)?'closed':'open',mouth:'smile',look:[Math.sin(t*1.3),-.5]});autoCam(t,S,V(BX,1.4,-2.6),3.2,{pre:[40,-40,14,18,1,.9]})}
   else{draws.push(hmmLie.draw(G({arms:[[-8,6],[8,-6]],eyes:'closed',mouth:'smile'})));zz.forEach((z,i)=>{const q=((t*.35+i/3)%1);z.visible=k>2;z.position.set(BX+.15+q*.35,1.05+q*.7,-3.05+q*.1);z.material.opacity=Math.sin(q*Math.PI);z.scale.setScalar(.6+q*.8)});
    const e=ease(u);setCam(orbit(V(BX,.9,-3.0),lerp(30,-30,e),lerp(40,72,e),lerp(3.2,2.4,e)),V(BX,.9,-2.75),0,40)}}
  if(sn==='b2'||sn==='b2_b'){Object.assign(pose,{eyes:'open',look:[.4,.6],mouth:'flat',arms:[[-40,80],[110,-60]],hand:(p1,p2)=>propNote(p2)});
   if(sn==='b2'){const sv=wt(S.i,'saved');show(savedL,t>sv,V(BX+.1,1.85,-2.7),back(clamp((t-sv)/.3)));if(t>sv)Object.assign(pose,{mouth:'smile',eyes:'happy'})}
   if(sn==='b2_b')Object.assign(pose,{eyes:'closed',mouth:'smile'});
   autoCam(t,S,V(BX,1.3,-2.8),2.4)}
  if(sn==='morning'){if(lying){draws.push(hmmLie.draw(G({arms:[[-8,6],[8,-6]],eyes:'closed',mouth:'smile'})))}else Object.assign(pose,{eyes:'happy',mouth:'grin',arms:[[-150,-20],[150,20]]});
   const e=ease(u);setCam(orbit(V(BX,1.1,-2.8),lerp(60,-10,e),lerp(40,16,e),lerp(4.2,3.0,e)),V(BX,1.15,-2.8),0,40)}
  if(!lying){hmmSit.face();draws.push(hmmSit.draw(G(pose)))}
 }else if(BED.userData.mode==='day')bedMode('night');
 // ---------------- HQ ----------------
 if(set==='hq'||sn==='t1_hq'||sn==='t1_tv'||sn==='b1'||sn==='b1_m'||sn==='b1_b'){scene=HQ;
  const night=['hq_night','hq_dig','hq_tired','hq_loud','hq_cortisol','hq_recipe'].includes(sn);
  hqHemi.intensity=night?.55:1.2;hqKey.intensity=night?.5:1.6;HQ.background.set(night?'#0b0818':'#1a0f22');
  let alarm=['hq_amyg2','hq_stamp','hq_loud'].includes(sn)||(sn==='hq_night')||(sn==='hq_cortisol');
  if(sn==='hq_mgr2'&&k>.8)alarm=false;
  const si=alarm?(.6+.4*Math.sin(t*14)):0;sirenL.intensity=si*12;sirenL.userData.m.emissiveIntensity=.3+si*2.5;
  const scr=({hq_intro:'logo',hq_amyg:'logo',hq_amyg2:'danger',hq_mgr:'logo',hq_mgr2:'calm',hq_lib:'files',hq_stamp:'cafe',hq_night:'night',hq_dig:'files',hq_tired:'night',hq_loud:'volume',hq_cortisol:'cortisol',hq_recipe:'recipe',t1_hq:'calm',t1_tv:'channel',b1:'five',b1_m:'nope',b1_b:'fivemin'})[sn]||'logo';
  await Promise.all([screenDraw(1,scr,SCREENS[scr]),screenDraw(0,alarm?'danger':'logo2',alarm?SCREENS.danger:SCREENS.logo),screenDraw(2,night?'night':'cafe',night?SCREENS.night:SCREENS.cafe)]);
  const fA=towards(amyg,mgr),fM=towards(mgr,amyg),fL=towards(lib,mgr);
  let ao={face:fA,shirt:'#e2453c',bubble:siren(alarm),mouth:alarm?lip(t,'A','o'):'flat',eyes:alarm?'wide':blink(t)?'closed':'open',look:[fA*.7,0],arms:alarm?[[-130+Math.sin(t*16)*15,-20],[130+Math.sin(t*15)*15,20]]:[[-20,30],[20,-30]]};
  let mo={face:fM,shirt:'#2f6fd6',shirtMark:tieMark,bubble:glassesF(fM),mouth:lip(t,'M','smile'),eyes:blink(t,1)?'closed':'open',look:[fM*.7,0],arms:[[-20,30],[40,-90]],hand:(p1,p2)=>propMug(p2)};
  let lo={face:fL,shirt:'#7a5cc8',bubble:glassesF(fL),mouth:'smile',eyes:blink(t,2)?'closed':'open',look:[fL*.5,0],arms:[[-20,40],[50,-80]],hand:(p1,p2)=>propFiles(p2)};
  if(sn==='hq_amyg2')ao.tilt=Math.sin(t*20)*5;
  if(sn==='hq_mgr2'){mo.arms=[[-20,30],[110,-30]];if(k>.8){ao.mouth='smile';ao.eyes='open'}}
  if(sn==='hq_stamp'){const sT=wt(S.i,'stamps');ao.hand=(p1,p2)=>propStamp(p2);ao.arms=t<sT?[[-20,30],[150,-10]]:[[-20,30],[60,-30]];if(hqMem){hqMem.visible=true;hqMem.position.set(-.6,1.55,-.6)}
   show(hqStampP,t>sT,V(-.6,1.55,-.5),t>sT?lerp(1.8,1,eo((t-sT)/.15)):0);if(t>sT&&t<sT+.15)flash=.25}
  if(sn==='hq_tired'||sn==='hq_loud'||sn==='hq_cortisol'||sn==='hq_recipe'){Object.assign(mo,{eyes:'closed',mouth:'flat',arms:[[-10,10],[10,-10]],hand:null,head:{rot:14,dy:6},tilt:-6});hqZ.forEach((z,i)=>{const q=((t*.35+i/3)%1);z.visible=true;z.position.set(mgr.g.position.x+.15+q*.3,1.65+q*.6,mgr.g.position.z);z.material.opacity=Math.sin(q*Math.PI);z.scale.setScalar(.6+q*.8)})}
  if(sn==='hq_dig'){lo.arms=[[-110+Math.sin(t*12)*30,-20],[110+Math.cos(t*12)*30,20]];lo.hand=null;lo.mouth='o';papers.forEach((p,i)=>{const q=((t*.8+i/10)%1);p.visible=true;p.position.set(lib.g.position.x+Math.cos(i*2.1)*q*1.2,1.2+q*1.4-q*q*1.2,lib.g.position.z+Math.sin(i*2.1)*q*.8);p.rotation.set(t*3+i,t*2+i,0)})}
  if(sn==='t1_hq'){const c=clamp((k-1.5)/2);ao.mouth=c>0?'smile':'o';ao.eyes=c>.5?'happy':'wide';mo.eyes=k>4?'open':'closed';mo.head={rot:k>4?0:14};if(k>4)Object.assign(mo,{mouth:'grin',arms:[[-20,30],[150,-20]],hand:null})}
  if(sn==='t1_tv'){ao.mouth='grin';ao.eyes='happy';mo.mouth='grin';lo.mouth='grin';lo.eyes='happy'}
  if(sn==='b1_m'){mo.mouth=lip(t,'M','smile');mo.arms=[[-20,30],[150,-10]];mo.hand=null}
  if(sn==='b1_b'){mo.mouth='smile';mo.arms=[[-20,30],[120,-30]]}
  draws.push(amyg.draw(G(ao)),mgr.draw(G(mo)),lib.draw(G(lo)));
  const F={hq_amyg:V(-1.6,1.0,-.9),hq_amyg2:V(-1.6,1.0,-.9),hq_mgr:V(1.4,1.0,-.9),hq_mgr2:V(-.1,1.0,-.9),hq_lib:V(2.7,.95,.2),hq_stamp:V(-1.1,1.2,-.8),hq_dig:V(2.6,1.05,.2),hq_tired:V(1.4,.95,-.9),b1_m:V(1.4,1.0,-.9),t1_hq:V(-.1,1.0,-.9),hq_loud:V(-1.6,1.0,-.9)}[sn]||V(0,1.35,-1.6);
  if(sn==='hq_intro'){const e=eo(u);setCam(V(0,lerp(6,1.8,e),lerp(14,4.6,e)),V(0,1.7,-1.5),lerp(.3,0,e),lerp(70,42,e));flash=1-clamp(k/.3)}
  else if(sn==='hq_amyg2')setCam(orbit(F,lerp(-20,10,u),8,2.2).add(shake(t,.03)),F,Math.sin(t*9)*.03,40);
  else if(['hq_night','hq_recipe','hq_cortisol','t1_tv','b1','b1_b'].includes(sn))autoCam(t,S,V(0,1.9,-2.6),5.2,{pre:[-20+S.i%3*10,15,10,6,1,.85]});
  else autoCam(t,S,F,sn==='hq_mgr2'||sn==='t1_hq'?4.4:2.7,{pre:sn==='hq_mgr2'||sn==='t1_hq'?[-12,12,10,8,1,.9]:undefined})}
 // ---------------- ARCHIVE ----------------
 if(set==='arc'){scene=ARC;
  const z=sn==='arc_stamp'?lerp(-4,-9,ease(u)):-11.2;hmmArc.g.position.set(.35,0,z+ (sn==='arc_loop'||sn==='arc_loop2'?0:0));
  let hp={face:1,arms:[[-20,30],[20,-30]],mouth:'smile',eyes:blink(t)?'closed':'open',look:[-.5,-.4]};
  bigJarLight.intensity=sn==='arc_keys'?1.5:6+Math.sin(t*6)*.6;bigJar.scale.setScalar(1);
  if(sn==='arc_stamp'){Object.assign(hp,walkP(t));show(arcStampL,true,V(0,3.25+Math.sin(t*2)*.03,-13.2),back(clamp((k-1)/.4)))}
  if(sn==='arc_keys'){keyJar.visible=true;keyJar.position.set(-.6,1.3,-10.6);const g=wt(S.i,'Gone');const vk=clamp((t-g)/.4);keyJar.scale.setScalar(Math.max(.001,1-vk));keyJarGlow.material.opacity=.4*(1-vk);
   poof.forEach((p,i)=>{const a=clamp((t-g)/1.0);p.visible=a>0&&a<1;const ang=i*2.4;p.position.set(-.6+Math.cos(ang)*a*.5,1.3+Math.sin(ang)*a*.4,-10.6);p.material.opacity=1-a});Object.assign(hp,{face:-1,look:[-1,-.2],mouth:t>g?'o':'flat'})}
  if(sn==='arc_front'){const g=eo(clamp(k/1.2));bigJar.position.set(0,0,lerp(-16,-13,g));show(arcStampL,true,V(0,3.25,bigJar.position.z+.8),1);Object.assign(hp,{eyes:'wide',mouth:'o'})}
  else bigJar.position.set(0,0,-14);
  if(sn==='arc_loop'||sn==='arc_loop2'){const n=Math.floor(k/1.4);const s=1+Math.min(n,4)*.12+.04*Math.sin(t*8);bigJar.scale.setScalar(s);bigJarLight.intensity=6+n*2;
   arcPlus.forEach((m,i)=>{const q=k-i*1.4;show(m,q>0&&q<1.2,V(.6*Math.sin(i*2),3+q*.8,-13),eo(clamp(q/.3))*(1-clamp((q-.8)/.4)))});
   const a=t*1.4;hmmArc.g.position.set(Math.cos(a)*1.8,0,-14+Math.sin(a)*1.8+.3);Object.assign(hp,walkP(t,10),{face:Math.cos(a)>0?-1:1,mouth:'wobble',eyes:'wide',sweat:sn==='arc_loop2'})}
  hmmArc.face();draws.push(hmmArc.draw(G(hp)));
  if(sn==='arc_stamp')setCam(orbit(V(.3,1.1,z),lerp(-30,15,ease(u)),12,3.2).add(hand(t)),V(.1,1.2,z-1.2),0,42);
  else if(sn==='arc_keys')setCam(orbit(V(-.3,1.3,-10.8),lerp(40,10,ease(u)),10,2.2),V(-.3,1.25,-10.8),0,40);
  else autoCam(t,S,V(0,1.8,-13.5),sn==='arc_front'?4.8:5.4,{pre:[-12,12,8,6,1,.92]})}
 // ---------------- CLASS ----------------
 if(set==='class'||sn==='hof_mom'){scene=CLS;
  const walkE=sn==='class_walk'?ease(clamp((k-.3)/5)):1;const hx=lerp(5.6,.8,walkE),hz=lerp(1.5,.3,walkE);cHmmC.g.position.set(hx,0,hz);
  let hp={face:-1,shirt:'#ffd23f',shirtMark:singerMark,arms:[[-20,30],[20,-30]],mouth:'wobble',eyes:blink(t)?'closed':'wide',look:[-.6,0],sweat:1};
  if(sn==='class_walk'&&walkE<1)Object.assign(hp,walkP(t,7,20));
  if(sn==='class_intro'){cHmmC.g.position.set(5.6,0,1.5);hp.mouth='flat'}
  if(sn==='class_real')Object.assign(hp,{mouth:'o',eyes:'wide',sweat:0});
  if(sn==='class_spot'){const g=clamp(k/.4);clsSpot.intensity=g*45;clsSpot.position.set(hx,6,hz+.5);clsSpot.target.position.set(hx,0,hz);clsCone.position.set(hx,2.5,hz);clsCone.material.opacity=g*.17;Object.assign(hp,{arms:[[-120,-20],[120,20]],mouth:'o'})}
  if(sn==='class_glass'){cHmmC.mat.opacity=.55;heartIc.g.visible=true;heartIc.g.position.set(hx,1.0+Math.sin(t*9)*.02,hz+.02);heartIc.g.scale.setScalar(1+.18*Math.abs(Math.sin(t*7)));Object.assign(hp,{mouth:'wobble',eyes:'wide'})}else cHmmC.mat.opacity=1;
  if(sn==='hof_mom'){cHmmC.g.position.set(-.45,0,-.15);const mt=wt(S.i,'Mom');Object.assign(hp,{shirt:'#ffffff',shirtMark:'',face:-1,arms:[[-20,30],[160,-10]],mouth:t>mt&&t<mt+1.2?'o':'grin',eyes:t>mt+.6?'wide':'happy',sweat:t>mt+.6});
   const fT=wt(S.i,'folder');show(folder,t>fT,V(-1.3,2.6,-1.5),back(clamp((t-fT)/.4)))}
  draws.push(cHmmC.draw(G(hp)));
  const noticing=sn==='class_real'?[]:sn==='class_guess'?students.map((s,i)=>i):[2,7];
  students.forEach((s,i)=>{const f=towards(s.card,cHmmC);const look=sn==='class_walk'?(i===2||i===7)&&k>2:noticing.includes(i)&&sn!=='class_spot'&&sn!=='class_glass';
   let o={face:look?f:(i%2?1:-1),shirt:s.c,arms:[[-30,60],[30,-60]],mouth:look?'o':(Math.floor(t*.5+i)%4?'smile':'flat'),eyes:look?'wide':blink(t,i*.4)?'closed':'open',look:look?[f,0]:[i%2?.4:-.4,.6]};
   if(!look&&(sn==='class_real'||sn==='class_spot'||sn==='class_glass'||sn==='hof_mom'))Object.assign(o,{eyes:'open',look:[0,1],hand:i%3===0?(p1,p2)=>propPhone(p2):null,arms:i%3===0?[[-30,60],[30,-90]]:o.arms});
   if(sn==='hof_mom'){Object.assign(o,{face:f,eyes:'wide',mouth:'grin',look:[f,0]})}
   draws.push(s.card.draw(G(o)))});
  const tf=towards(teacher,cHmmC);draws.push(teacher.draw(G({face:tf,shirt:'#c8323c',bubble:glassesF(tf),mouth:sn==='hof_mom'?'o':'smile',eyes:sn==='hof_mom'?'wide':'open',look:[tf,0],arms:[[-20,30],[60,-90]]})));
  if(sn==='class_intro'){const e=ease(u);setCam(V(lerp(-4,-1,e),lerp(3.6,2.4,e),lerp(6,4.6,e)),V(lerp(0,1,e),1.1,-1),0,44);flash=1-clamp(k/.3)}
  else if(sn==='class_walk')setCam(orbit(V(hx,1.0,hz),lerp(50,10,ease(u)),12,lerp(4,3.2,ease(u))).add(hand(t)),V(hx-.4,.9,hz-.5),0,42);
  else if(sn==='class_guess'||sn==='class_real')autoCam(t,S,V(0,1.0,-.6),5.2,{pre:[-10,10,24,20,1,.95]});
  else if(sn==='hof_mom')autoCam(t,S,V(-1.4,1.0,-1.4),4.2,{pre:[30,10,12,10,1,.9]});
  else autoCam(t,S,V(hx,.95,hz),2.8)}
 // ---------------- STREET ----------------
 if(set==='street'||sn==='day_busy'||sn==='hof_wave'||sn==='hof_wave2'||sn==='hof_name'||sn==='hof_name2'){scene=STR;
  const focusPed=['street_a','street_b','street_c','street_trip2'].includes(sn);
  peds.forEach((p,i)=>{const x=((p.x0+p.dir*p.sp*t+70)%14)-7;p.card.g.position.set(x,Math.abs(Math.sin(t*7+i))*.02,p.z);
   const b=pedBubbles[i];const showB=(sn==='street_a'&&k>(i*.12))||sn==='street_b'||sn==='street_c';
   if(b){b.visible=showB;if(showB){b.position.set(x,1.62+Math.sin(t*2+i)*.04,p.z);b.scale.setScalar(sn==='street_a'?back(clamp((k-i*.12)/.4)):1)}}
   if(sn==='street_trip2'){const ic=lunchIcons[i%4];if(i<4){ic.g.visible=true;ic.g.position.set(x,1.25+Math.sin(t*2+i)*.05,p.z)}}
   draws.push(p.card.draw(G(P({face:p.dir,shirt:p.c,mouth:'smile',eyes:blink(t,i)?'closed':'open',look:[p.dir*.5,showB?-.6:0]},walkP(t+i,7,20)))))});
  let hp={face:1,arms:[[-20,30],[20,-30]],mouth:'smile',eyes:blink(t)?'closed':'open',look:[.5,-.1]};let hx=0,hz=.6;
  if(sn==='street_c'){hx=2.5;hz=-1.6;show(extraL,true,V(hx,1.4,hz),1);Object.assign(hp,{mouth:'flat',eyes:'open'})}
  if(sn==='street_trip'||sn==='street_trip2'){hx=4;hz=-1.1;const tr=sn==='street_trip'?clamp((k-1.2)/.4):1;Object.assign(hp,tr>0?{tilt:lerp(0,70,eo(tr)),arms:[[-120,-40],[120,40]],eyes:'wide',mouth:'o',legs:[[-40,30],[50,-20]]}:walkP(t,7));
   if(sn==='street_trip2'){Object.assign(hp,{tilt:0,eyes:'closed',mouth:'wobble',arms:[[-30,40],[-20,-150]],frontArm:0})}}
  if(sn==='day_busy'){hx=lerp(-2,1.5,u);hz=.3;Object.assign(hp,walkP(t,8),{hand:(p1,p2)=>propPhone(p2),arms:[[-20,30],[40,-100]],look:[.6,.8],eyes:'wide',mouth:'flat'});
   notif.forEach((c,i)=>{const q=k-i*.6;c.g.visible=q>0;if(q>0){const a=i*1.1;c.g.position.set(hx+Math.cos(a)*1.0,1.6+Math.sin(a*1.7)*.5+.2,hz+Math.sin(a)*.5);c.g.scale.setScalar(back(clamp(q/.3)))}})}
  if(sn==='hof_wave'||sn==='hof_wave2'){hx=.5;hz=.3;sOther.g.visible=true;sOther.g.position.set(2.4,0,.2);pX.g.visible=false;
   const wv=(Math.sin(t*14)*15);Object.assign(hp,{face:1,arms:[[-20,30],[150+wv,-20]],mouth:sn==='hof_wave'?'grin':'wobble',eyes:sn==='hof_wave2'?'wide':'happy',sweat:sn==='hof_wave2'});
   draws.push(sOther.draw(G({face:-1,shirt:'#41b3a3',arms:[[-150-wv,20],[20,-30]],mouth:'grin',eyes:'happy',look:[-1,-.2]})));
   const fr=peds[0];fr.card.g.position.set(-1.4,0,-.6)}
  if(sn==='hof_name'||sn==='hof_name2'){hx=.4;hz=.3;sOther.g.visible=true;sOther.g.position.set(1.5,0,.3);
   const nt=sn==='hof_name'?wt(S.i,'name'):-1;show(nameL,sn==='hof_name'&&t>nt&&t<nt+1.6,V(1.5,1.62,.3),back(clamp((t-nt)/.3)));
   if(sn==='hof_name'&&t>nt+1.6){poof.forEach(()=>{})}
   Object.assign(hp,{arms:[[-20,30],[80,-10]],mouth:sn==='hof_name2'?'wobble':'grin',eyes:sn==='hof_name2'?'wide':'happy',look:[1,0],sweat:sn==='hof_name2'});
   draws.push(sOther.draw(G({face:-1,shirt:'#7a5cc8',arms:[[-80,10],[20,-30]],mouth:lip(t,'X','smile'),eyes:'open',look:[-1,0]})))}
  sHmm.g.position.set(hx,0,hz);sHmm.face();draws.push(sHmm.draw(G(hp)));
  if(sn==='street_a'){const e=ease(u);setCam(V(lerp(-3,-1,e),lerp(1.9,1.5,e),lerp(5,4,e)),V(lerp(-1.5,0,e),1.1,-.4),0,44)}
  else if(sn==='street_b'){setCam(V(lerp(-3,3,ease(u)),1.4,3.8).add(hand(t)),V(lerp(-2.5,2.5,ease(u)),1.1,-.4),0,42)}
  else if(sn==='street_c')autoCam(t,S,V(1.0,1.0,-.6),5.0,{pre:[-20,10,10,8,1,.9]});
  else if(sn==='hof_wave'||sn==='hof_wave2')autoCam(t,S,V(1.0,1.0,.25),4.2,{pre:sn==='hof_wave'?[-15,5,8,8,1,.9]:[20,5,10,6,.9,.8]});
  else if(sn==='hof_name'||sn==='hof_name2')autoCam(t,S,V(.95,1.05,.3),3.0,{pre:[-20,15,8,6,1,.9]});
  else autoCam(t,S,V(hx,.95,hz),3.4,{pre:[-25,20,8,8,1,.9]})}
 // ---------------- CAFE (part 2) ----------------
 if(set==='cafe'||sn==='hof_auto'||set==='end'){scene=CAFE;filt=sn==='hof_auto'?'sepia(.28) saturate(1.15)':'none';
  waiter.g.position.set(.78,0,.05);hmmCafe.g.position.set(0,0,-.52);
  const wf=towards(waiter,hmmCafe);let wp={face:wf,shirt:'#2b2b33',shirtMark:bowtie,mouth:lip(t,'W','smile'),eyes:blink(t,.5)?'closed':'open',look:[wf*.8,0],bubble:(C)=>waiterExtra(C),arms:[[-10,8],[40,-20]]};
  const hf=towards(hmmCafe,waiter);let hp={face:hf,arms:[[-25,40],[25,-40]],mouth:'smile',eyes:blink(t)?'closed':'open',look:[hf*.6,-.1]};
  hmmCafe.g.visible=!(sn.startsWith('cafe_w'));
  if(sn.startsWith('cafe_w')){waiter.g.position.set(-1.5,0,1.2);cust.g.visible=true;cust.g.position.set(-.6,0,1.6);const cf=towards(cust,waiter);
   const w2=sn==='cafe_w2',yt=w2?wt(S.i,'too'):1e9,wa=w2?wt(S.i,'Wait'):1e9;
   wp=P(wp,{face:towards(waiter,cust),arms:t>wa?[[-20,30],[-10,-150]]:[[-10,8],[150,-20]],frontArm:t>wa?0:undefined,mouth:w2?lip(t,'W',t>wa?'wobble':'grin'):(sn==='cafe_w3'?'smile':'smile'),eyes:t>wa?'wide':'open',sweat:t>wa});
   if(sn==='cafe_w3')Object.assign(wp,{eyes:'happy',mouth:'smile',look:[0,-1],arms:[[-10,8],[40,-20]]});
   draws.push(cust.draw(G({face:cf,shirt:'#e27d60',arms:[[-20,30],[120,-20]],mouth:'smile',eyes:'open',look:[cf,0]})));
   if(sn==='cafe_w3'){const ic=lunchIcons[0];}
  }
  if(sn==='hof_auto'){plate.visible=true;plate.position.set(.05,.655,-.2);Object.assign(hp,{mouth:'grin',eyes:'happy',arms:[[-25,40],[150+Math.sin(t*14)*12,-20]]});show(autoL,true,V(0,1.95+Math.sin(t*2)*.02,-.5),back(clamp(k/.4)))}
  if(set==='end'){plate.visible=true;plate.position.set(.05,.655,-.2);
   if(sn==='end_cafe')Object.assign(hp,{mouth:'smile',eyes:'open'});
   if(sn==='end_w')wp.mouth=lip(t,'W','smile');
   if(sn==='end_h')Object.assign(hp,{mouth:lip(t,'H','grin'),eyes:'happy',arms:[[-25,40],[150,-20]]});
   if(sn==='end_laugh'){Object.assign(hp,{mouth:'grin',eyes:'squint',arms:[[-150,-20],[150,20]],tilt:Math.sin(t*12)*4});Object.assign(wp,{mouth:'grin',eyes:'squint',arms:[[-30,40],[-10,-150]],frontArm:0})}}
  draws.push(waiter.draw(G(wp)));if(hmmCafe.g.visible)draws.push(hmmCafe.draw(G(hp)));
  bgPeople.forEach((b,i)=>{const f=towards(b,hmmCafe);const lau=sn==='end_laugh';draws.push(b.draw(G({face:lau?f:b.f,shirt:b.col,mouth:lau?'grin':(Math.floor(t*3+i)%5?'smile':'grin'),eyes:lau?'squint':blink(t,i)?'closed':'open',look:[b.f*.6,0],arms:lau?[[-150,-20],[150,20]]:[[-20,40],[20+Math.sin(t*2+i)*15,-40]]})))});
  if(sn.startsWith('cafe_w'))autoCam(t,S,V(-1.05,1.35,1.4),3.0,{az:-30});
  else if(sn==='end_laugh')setCam(orbit(V(.4,1.3,-.2),lerp(-60,60,ease(u)),lerp(10,16,u),3.2),V(.4,1.3,-.2),0,42);
  else autoCam(t,S,V(.4,1.35,-.2),2.8,{az:-20})}
 // ---------------- PARK ----------------
 if(set==='t2'&&sn!=='t2_title'||set==='help'||set==='grow'||sn==='hof_dog'){scene=PRK;
  const sit=(c,x,f)=>{c.g.position.set(x,.42-150*1.55/550+.03,-.15);return {face:f,legs:[[f*80,-f*80],[f*80,-f*80]]}};
  let hp=P(sit(pHmm,-.45,1),{mouth:'smile',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[20,-30]]});
  let bo=P(sit(pBo,.45,-1),{shirt:'#2e9e6b',mouth:'flat',eyes:blink(t,1)?'closed':'open',look:[-1,0],arms:[[-20,30],[20,-30]]});
  pBo.g.visible=true;pHmm.g.visible=true;
  if(sn==='t2_bo')Object.assign(bo,{mouth:lip(t,'F','frown'),eyes:'open',arms:[[-30,40],[-20,-150]],frontArm:0,head:{rot:-8}});
  if(sn==='t2_hmm')Object.assign(hp,{mouth:lip(t,'H','grin'),eyes:'happy',arms:[[-20,30],[130,-20]]}),Object.assign(bo,{mouth:'o',eyes:'wide'});
  if(sn==='t2_see')Object.assign(hp,{mouth:'grin',eyes:'squint',arms:[[-150,-20],[150,20]]}),Object.assign(bo,{mouth:'grin',eyes:'squint',arms:[[-150,-20],[150,20]]});
  if(sn==='t2_mirror'){pBo.g.visible=false;pX.g.visible=true;const xs=sit(pX,.45,-1);draws.push(pX.draw(G(P(xs,{mouth:lip(t,'N','smile'),eyes:'happy',look:[-1,0],arms:[[-20,30],[-130,20]]}))));pX.mat.opacity=.6+.1*Math.sin(t*3);Object.assign(hp,{mouth:'smile',eyes:'open'})}
  if(sn==='hof_dog'){pBo.g.visible=false;pHmm.g.position.set(-1.2,0,1.0);hp={face:1,mouth:'o',eyes:'wide',arms:[[-20,30],[120,-20]],look:[1,0]};pY.g.visible=true;pY.g.position.set(.6,0,1.1);draws.push(pY.draw(G({face:-1,shirt:'#ffcf3a',mouth:'o',eyes:'wide',look:[-1,0]})));
   dogC.g.visible=true;dogC.g.position.set(1.4,Math.abs(Math.sin(t*6))*.05,1.2)}
  if(set==='help'){pBo.g.visible=false;pX.g.visible=true;const xs=sit(pX,.45,-1);draws.push(pX.draw(G(P(xs,{shirt:'#ffffff',shirtMark:coatMark,bubble:glassesF(-1),mouth:'smile',eyes:'open',look:[-1,0],arms:[[-20,30],[50,-90]],hand:(p1,p2)=>propClip(p2)}))));pX.mat.opacity=1;
   Object.assign(hp,sn==='help_a'?{mouth:'wobble',eyes:'open',arms:[[-30,40],[-20,-150]],frontArm:0}:{mouth:'smile',eyes:'happy',arms:[[-20,30],[130,-20]]})}
  if(set==='grow'){pBo.g.visible=false;pHmm.g.position.set(.6,0,.9);hp={face:-1,mouth:'smile',eyes:'open',look:[-1,.3],arms:[[-20,30],[20,-30]]};pY.g.visible=true;pY.g.position.set(-.7,0,.95);
   draws.push(pY.draw(G({face:1,shirt:'#ff8fc4',mouth:'grin',eyes:'happy',look:[1,-.5],arms:[[-20,30],[150,-20]]})));
   show(yearL,true,V(-.7,1.0,.95),back(clamp(k/.4)));show(todayL,true,V(.6,1.55,.9),back(clamp((k-.3)/.4)));
   if(sn==='grow_b')Object.assign(hp,{mouth:'grin',eyes:'happy',arms:[[-20,30],[140,-30]]})}
  pX.g.visible=pX.g.visible;
  draws.push(pHmm.draw(G(hp)));if(pBo.g.visible)draws.push(pBo.draw(G(bo)));
  if(sn==='t2_park'){const e=ease(u);setCam(orbit(V(0,.9,-.15),lerp(-50,-15,e),lerp(25,10,e),lerp(6,3.6,e)),V(0,.9,-.15),0,42)}
  else if(sn==='hof_dog')autoCam(t,S,V(.2,.9,1.0),3.4,{pre:[-20,10,10,8,1,.9]});
  else if(set==='grow')autoCam(t,S,V(0,1.0,.9),3.2,{pre:[-15,15,8,6,1,.9]});
  else autoCam(t,S,V(0,.95,-.15),3.0,{pre:sn==='t2_bo'?[20,30,8,8,.9,.8]:sn==='t2_hmm'?[-25,-35,8,8,.9,.8]:undefined})}
 // ---------------- HALL ----------------
 if(sn==='hof_door'||sn==='hof_door2'){scene=HAL;
  let hp;const g=sn==='hof_door'?ease(clamp(k/2.6)):1;const z=lerp(2.2,-1.6,g);hHmm.g.position.set(0,0,z);
  if(sn==='hof_door')hp=P(walkP(t,8),{face:1,mouth:g<.7?'smile':'flat',eyes:'open',look:[.3,-.2]});
  else hp={face:1,arms:[[-20,30],[22,-160]],frontArm:1,mouth:'wobble',eyes:'wide',look:[0,-1]};
  if(g>.75){doorQ.g.visible=true;doorQ.g.position.set(0,2.2+Math.sin(t*3)*.04,z);doorQ.g.scale.setScalar(back(clamp((g-.75)/.25)))}
  if(sn==='hof_door2'){show(sc1,true,V(0,2.0,1.6),back(clamp(k/.4)));show(sc2,true,V(0,2.0,-1.8),back(clamp((k-.5)/.4)))}
  hHmm.face();draws.push(hHmm.draw(G(hp)));
  if(sn==='hof_door')setCam(V(lerp(.9,.3,ease(u)),1.45,z+2.6),V(0,1.0,z-1.2),0,44);
  else setCam(orbit(V(0,1.1,0),lerp(65,100,ease(u)),24,5.0),V(0,1.1,0),0,44)}
 // ---------------- TITLE-STYLE SCENES ----------------
 if(['tricks','t1_title','t2_title','t3_title','hof_intro','hof_end','recap','outro','outro2'].includes(sn)){scene=TIT;
  qms.forEach(g=>{const d=g.userData;const a=d.a+t*d.sp;g.position.set(Math.cos(a)*d.r,1.3+Math.sin(a)*d.r*.75,d.z+((t*2)%3));g.rotation.y=t*.8+d.s;g.rotation.x=Math.sin(t+d.s)*.4});
  rings.forEach((r,i)=>{r.rotation.z=t*.2*(i%2?1:-1)});
  let hp={arms:[[-12,10],[22,-160]],frontArm:1,look:[.4,-1],mouth:'smile',eyes:blink(t)?'closed':'open',head:{rot:-6}};
  if(sn==='tricks'||sn.endsWith('_title'))hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,-.5]};
  if(sn==='hof_intro')hp={arms:[[-40,100],[128,-8]],mouth:'grin',eyes:'open',look:[.6,-.4]};
  if(sn==='outro')hp={arms:[[-20,30],[128,-8]],mouth:'grin',eyes:'open',look:[.8,-.2]};
  if(sn==='outro2'){const yt=wt(S.i,'You');hp=t>yt+.3?{arms:[[-20,30],[-10,-150]],frontArm:0,mouth:'grin',eyes:'squint',look:[0,0]}:{arms:[[-20,30],[20,-30]],mouth:'smile',eyes:'open',look:[0,0]}}
  hmmT.face();draws.push(hmmT.draw(G(hp)));
  const pre=[[-60,-20,-6,10,1.6,1.05],[40,0,20,10,1.4,1.0],[-20,30,4,14,1.2,.95],[70,20,10,6,1.5,1.0]][S.i%4];
  if(sn==='recap')setCam(orbit(V(0,.9,0),lerp(-25,25,u),lerp(8,4,u),5.2),V(-1.6,1.6,0),0,44);
  else if(sn==='outro'||sn==='outro2')setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.4),V(-.9,1.0,0),0,44);
  else autoCam(t,S,V(0,.9,0),3.6,{pre})}
 // ---------------- overlays ----------------
 $('flash').style.background='#fff';$('flash').style.opacity=clamp(flash).toFixed(3);$('c').style.filter=filt;
 $('stamp').style.opacity=0;$('meter').style.opacity=0;$('rec').style.opacity=0;$('title').style.opacity=0;
 const bn=$('banner');const ex=S.ex||{};
 if(ex.banner){const dur=Math.min(2.6,D);const a=clamp(k/.25)*(1-clamp((k-dur+.3)/.3));bn.querySelector('.k').textContent=ex.banner[0];bn.querySelector('.v').textContent=ex.banner[1];bn.style.opacity=a;bn.style.transform=`translate(-50%,-50%) scale(${lerp(.6,1,back(clamp(k/.35))).toFixed(3)})`;
  const cv=$('c');cv.style.filter=(filt==='none'?'':filt+' ')+`blur(${(6*a).toFixed(1)}px) brightness(${(1-.35*a).toFixed(2)})`}else bn.style.opacity=0;
 const cr=$('corner');if(ex.corner){cr.textContent=ex.corner;const prevSame=L[S.i-1]&&L[S.i-1].ex&&L[S.i-1].ex.corner===ex.corner;cr.style.opacity=prevSame?1:clamp(k/.3);cr.style.transform=`translateX(${prevSame?0:lerp(-40,0,eo(clamp(k/.3)))}px)`}else cr.style.opacity=0;
 const sb=$('stat');if(sn==='class_guess'||sn==='class_real'){sb.style.opacity=1;const r1=$('st1'),r2=$('st2');const g1=sn==='class_guess'?clamp((k-1.5)/1.2):1;
  r1.style.opacity=sn==='class_guess'?clamp((k-1.2)/.3):1;r1.querySelector('.ff').style.width=(50*eo(g1))+'%';r1.querySelector('.pc').textContent=Math.round(50*eo(g1))+'%';
  const g2=sn==='class_real'?clamp((k-1.0)/1.2):0;r2.style.opacity=sn==='class_real'?clamp((k-.8)/.3):0;r2.querySelector('.ff').style.width=(23*eo(g2))+'%';r2.querySelector('.pc').textContent=Math.round(23*eo(g2))+'%'}else sb.style.opacity=0;
 const rc=$('recap');if(sn==='recap'){rc.style.opacity=1;rc.querySelectorAll('.it').forEach((el,i)=>{const w=wt(S.i,RECAP[i][1]);const a=clamp((t-w+.2)/.3);el.style.opacity=a;el.style.transform=`translateX(${(1-eo(a))*-80}px)`})}else rc.style.opacity=0;
 const sbb=$('subs2');if(sn==='outro'){const a=clamp(k/.4);sbb.style.opacity=a;const cl=k>2.2;sbb.querySelector('.btn').className='btn'+(cl?' on':'');sbb.querySelector('.btn').innerHTML=cl?'✓ SUBSCRIBED':'🔔 SUBSCRIBE';
  const cu=sbb.querySelector('.cur');cu.style.left=lerp(600,330,eo(clamp((k-.6)/1.4)))+'px';cu.style.top=lerp(260,70,eo(clamp((k-.6)/1.4)))+'px';sbb.style.transform=`translateX(-50%) scale(${k>2.1&&k<2.35?.94:1})`}else sbb.style.opacity=0;
 const b3=$('big3');if(sn==='tricks'){const w=wt(S.i,'3');const a=clamp((t-w)/.25);b3.style.opacity=a;b3.textContent='3 TRICKS';b3.style.transform=`scale(${lerp(.4,1,back(a)).toFixed(3)})`;b3.style.top='170px'}
 else if(sn==='outro2'){b3.style.opacity=clamp((k-1.8)/.4);b3.textContent='THANKS FOR WATCHING';b3.style.fontSize='110px';b3.style.top='160px';b3.style.transform='none'}else{b3.style.opacity=0;b3.style.fontSize='220px'}
 subs(t);
 CARDS.forEach(c=>c.face());BB.forEach(o=>o.quaternion.copy(cam.quaternion));
 await Promise.all(draws);
 ren.render(scene,cam);
};
await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');
await window.frame(0);
document.body.dataset.ready=1;
