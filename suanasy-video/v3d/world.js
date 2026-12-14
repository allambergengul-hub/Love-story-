// 3D sets for the Albasty episode. Backgrounds are real 3D (lights, shadows, fog, parallax);
// characters are the 2D cut-out sprites from sprites/ standing in the scene as flat cards.
import * as THREE from 'three';

const R=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);const V3=V;
function hash(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function vnoise(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);
 return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v}
function fbm(x,y,o=5){let a=0,f=1,s=.5;for(let i=0;i<o;i++){a+=vnoise(x*f,y*f)*s;f*=2;s*=.5}return a}
const nz=(t,s)=>(Math.sin(t*7.3+s)+Math.sin(t*13.1+s*2)*.6+Math.sin(t*3.1+s*3)*.8)/2.4;

/* ---------- canvas textures ---------- */
function ctex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}t.anisotropy=4;return t}
function noiseTex(base,amp,sc,rep,streak){return ctex(256,256,(x,w,h)=>{const d=x.createImageData(w,h);const [r,g,b]=base;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n=(fbm(i/sc,j/(streak?sc*6:sc))-.5)*amp+(Math.random()-.5)*amp*.25;const k=(j*w+i)*4;
  d.data[k]=r+n;d.data[k+1]=g+n;d.data[k+2]=b+n;d.data[k+3]=255}x.putImageData(d,0,0)},rep)}
function planks(rep){return ctex(512,512,(x,w,h)=>{for(let i=0;i<8;i++){const r=R(i*7)();x.fillStyle=`rgb(${70+r*25},${46+r*16},${28+r*10})`;x.fillRect(0,i*64,w,64);
 for(let k=0;k<30;k++){x.strokeStyle=`rgba(20,10,4,${.1+Math.random()*.15})`;x.beginPath();const y=i*64+Math.random()*64;x.moveTo(0,y);x.bezierCurveTo(w/3,y+Math.random()*6-3,w*2/3,y+Math.random()*6-3,w,y);x.stroke()}
 x.fillStyle='rgba(10,5,2,.8)';x.fillRect(0,i*64,w,3);x.fillRect((i*137)%w,i*64,3,64)}},rep)}
function glowTex(c){return ctex(256,256,(x)=>{const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,256,256)})}
function mistTex(){return ctex(512,256,(x,w,h)=>{const d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 const e=Math.sin(Math.PI*i/w)*Math.sin(Math.PI*j/h);const n=fbm(i/60,j/40);const k=(j*w+i)*4;d.data[k]=d.data[k+1]=d.data[k+2]=255;d.data[k+3]=Math.max(0,(n-.35))*e*300}x.putImageData(d,0,0)})}
function skyTex(stops,starsN,seed){return ctex(64,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);stops.forEach(([o,c])=>g.addColorStop(o,c));x.fillStyle=g;x.fillRect(0,0,w,h)})}

/* ---------- sprites ---------- */
const TL=new THREE.TextureLoader();const SPR={};
async function loadSprites(names){await Promise.all(names.map(n=>new Promise(res=>TL.load(new URL(`sprites/${n}.png`,import.meta.url).href,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;SPR[n]=t;res()}))))}
// card: a 2D cut-out standing in 3D. h = height in metres; anchor bottom-centre; casts silhouette shadows.
function card(name,h,opt={}){const t=SPR[name],a=t.image.width/t.image.height,w=h*a;
 const g=new THREE.PlaneGeometry(w,h);g.translate(opt.ax!=null?-(opt.ax-.5)*w:0,h/2,0);
 const m=opt.basic?new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.04,side:THREE.DoubleSide,fog:true,color:opt.color||0xffffff})
  :new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:.04,side:THREE.DoubleSide,emissive:opt.em??0x2a2a2a,emissiveMap:t,color:opt.color||0xffffff});
 const me=new THREE.Mesh(g,m);me.castShadow=opt.shadow!==false;
 me.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:t,alphaTest:.5,side:THREE.DoubleSide});
 me.customDistanceMaterial=new THREE.MeshDistanceMaterial({map:t,alphaTest:.5,side:THREE.DoubleSide});
 me.userData.bb=opt.bb!==false;return me}
function box(w,h,d,col,opt={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:col,roughness:opt.r??.9,map:opt.map||null,emissive:opt.em||0}));
 m.castShadow=opt.cs!==false;m.receiveShadow=true;return m}
function at(o,x,y,z,ry=0){o.position.set(x,y,z);o.rotation.y=ry;return o}
function glowSprite(c,s){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(c),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));sp.scale.set(s,s,1);return sp}
function starsPts(n,r,seed,minY=.05){const rr=R(seed),p=[];for(let i=0;i<n;i++){const th=rr()*Math.PI*2,ph=minY+rr()*(Math.PI/2-minY);p.push(r*Math.cos(ph)*Math.cos(th),r*Math.sin(ph),r*Math.cos(ph)*Math.sin(th))}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
 return new THREE.Points(g,new THREE.PointsMaterial({color:0xdfe8ff,size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:.8}))}
function skyDome(stops){const m=new THREE.Mesh(new THREE.SphereGeometry(400,32,16,0,Math.PI*2,0,Math.PI/2+.2),new THREE.MeshBasicMaterial({map:skyTex(stops),side:THREE.BackSide,fog:false,depthWrite:false}));m.renderOrder=-1;return m}
function ridge(r,h,seed,col,yOff=0){const n=200,p=[],idx=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,x=Math.cos(a)*r,z=Math.sin(a)*r,hh=yOff+h*(.35+fbm(i*.06+seed,seed,4));p.push(x,yOff-20,z,x,hh,z)}
 for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(idx);
 return new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}))}
/* reeds: instanced bent blades that sway */
function reedField(areas,col,seed){const rr=R(seed),inst=[];areas.forEach(([x0,x1,z0,z1,n,h0,h1])=>{for(let i=0;i<n;i++)inst.push([x0+rr()*(x1-x0),z0+rr()*(z1-z0),h0+rr()*(h1-h0),rr()*6.28,(rr()-.5)*.5,.02+rr()*.03])});
 const g=new THREE.PlaneGeometry(1,1,1,6);g.translate(0,.5,0);const pa=g.attributes.position;for(let i=0;i<pa.count;i++){const y=pa.getY(i);pa.setX(i,pa.getX(i)*(1-y*.85));pa.setZ(i,y*y*.25)}
 const m=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}),inst.length);m.castShadow=true;m.receiveShadow=false;
 const o=new THREE.Object3D();m.userData.upd=t=>{inst.forEach(([x,z,h,ph,lean,w],k)=>{o.position.set(x,-.05,z);o.rotation.set(lean*.2+Math.sin(t*1.1+ph+x*.3)*.06,ph,Math.sin(t*.9+ph)*.05+lean*.3);o.scale.set(w,h,1);o.updateMatrix();m.setMatrixAt(k,o.matrix)});m.instanceMatrix.needsUpdate=true};
 m.userData.upd(0);
 // cattail heads
 return m}
function mists(n,y,area,op,seed,col=0xc8d6f0){const rr=R(seed),tex=mistTex(),gr=new THREE.Group();for(let i=0;i<n;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:col,transparent:true,opacity:op*(.6+rr()*.6),depthWrite:false,fog:true}));
 const s=area[4]*(.6+rr()*.8);sp.scale.set(s,s*.25,1);sp.position.set(area[0]+rr()*(area[1]-area[0]),y+rr()*.6,area[2]+rr()*(area[3]-area[2]));sp.userData.v=.15+rr()*.25;sp.userData.x0=sp.position.x;gr.add(sp)}
 gr.userData.upd=t=>gr.children.forEach(s=>s.position.x=s.userData.x0+t*s.userData.v);return gr}


/* ---------- shared pieces ---------- */
const SKIES={day:[[0,'#5a86b8'],[.8,'#a8c0d8'],[1,'#d8d2b8']],dusk:[[0,'#1c2042'],[.6,'#5a3a52'],[.85,'#c27a5a'],[1,'#e0a070']],
 night:[[0,'#02040c'],[.7,'#0a1430'],[1,'#16244a']],morn:[[0,'#7088b0'],[.7,'#c0b8c0'],[1,'#e8d6c0']]};
const FOG={day:0xb8c0c8,dusk:0x5a3a4a,night:0x0a1226,morn:0xc8c0c8};
function lightRig(S){const domes={};for(const k in SKIES){domes[k]=skyDome(SKIES[k]);S.add(domes[k])}
 const st=starsPts(800,380,37,.15);S.add(st);
 const moonS=glowSprite('rgba(235,240,255,1)',10);moonS.position.set(-120,90,-260);moonS.material.fog=false;S.add(moonS);
 const moonH=glowSprite('rgba(140,170,240,.3)',60);moonH.position.copy(moonS.position);moonH.material.fog=false;S.add(moonH);
 const sun=new THREE.DirectionalLight(0xfff0d0,2.5);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,far:300});sun.shadow.mapSize.set(2048,2048);S.add(sun,sun.target);
 const hemi=new THREE.HemisphereLight(0xa8c0e0,0x5a4a30,.8);S.add(hemi);
 return k=>{for(const d in domes)domes[d].visible=d==k;const dark=k=='night';st.visible=moonS.visible=moonH.visible=dark;
  S.fog.color.set(FOG[k]);S.fog.density=dark?.028:k=='dusk'?.016:.008;
  sun.intensity={day:2.6,dusk:1.1,night:.95,morn:1.4}[k];sun.color.set({day:0xfff0d0,dusk:0xff9a60,night:0x8aa6ff,morn:0xffe0c0}[k]);
  sun.position.set(...{day:[-30,40,40],dusk:[-60,10,-30],night:[-40,40,-60],morn:[50,15,30]}[k]);
  hemi.intensity={day:.9,dusk:.45,night:.34,morn:.8}[k];hemi.color.set(dark?0x3a4a80:0xa8c0e0);return dark}}
/* the obyr: a rolling ball of red fire with its own light */
function fireBall(){const g=new THREE.Group();
 const core=new THREE.Mesh(new THREE.SphereGeometry(.22,24,16),new THREE.MeshBasicMaterial({color:0xffb060}));g.add(core);
 const g1=glowSprite('rgba(255,90,30,1)',1.4),g2=glowSprite('rgba(255,40,10,.6)',6.5),g3=glowSprite('rgba(255,230,160,1)',.6);g.add(g1,g2,g3);
 const L=new THREE.PointLight(0xff3a10,20,40,1.4);L.castShadow=true;L.shadow.mapSize.set(1024,1024);L.shadow.bias=-.004;g.add(L);
 const trail=[];for(let i=0;i<10;i++){const s=glowSprite('rgba(255,80,20,.5)',.9-i*.06);g.add(s);trail.push(s)}
 g.userData.upd=(t,vel)=>{const f=1+.18*nz(t*6,2);core.scale.setScalar(f);g1.scale.setScalar(1.4*f);L.intensity=20*f;g2.material.opacity=.7+.3*nz(t*4,5);
  trail.forEach((s,i)=>{s.position.set(-vel[0]*(i+1)*.13+Math.sin(t*9+i)*.03,Math.sin(t*7+i)*.04+i*.01,-vel[2]*(i+1)*.13);s.material.opacity=.45*(1-i/10)})};
 return g}
function ground(col,size=240,amp=.5){const gG=new THREE.PlaneGeometry(size,size,120,120);const gp=gG.attributes.position;for(let i=0;i<gp.count;i++)gp.setZ(i,(fbm(gp.getX(i)*.06,gp.getY(i)*.06)-.5)*amp*(Math.min(1,Math.hypot(gp.getX(i),gp.getY(i))/25)));
 gG.computeVertexNormals();const g=new THREE.Mesh(gG,new THREE.MeshStandardMaterial({map:noiseTex(col,50,10,[40,40]),roughness:1}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;return g}
/* clay house facing local +z, with yard fence and gate; returns {g, win (material), light} */
function clayHouse(seed){const H=new THREE.Group(),rr=R(seed);const clay=noiseTex([196+rr()*20,160+rr()*20,118],60,14,[2,1]);
 const body=new THREE.Mesh(new THREE.BoxGeometry(7,2.8,4.5),new THREE.MeshStandardMaterial({map:clay,roughness:1}));body.position.y=1.4;body.castShadow=body.receiveShadow=true;H.add(body);
 H.add(at(box(7.6,.22,5.1,0x6a4e30),0,2.9,0));H.add(at(box(.5,.9,.5,0x8a6a4a),2.2,3.4,-.6));
 H.add(at(box(1.0,1.95,.08,[0x5a3a22,0x3a4a5a,0x6a2a22][seed%3]),1.7,.98,2.27));
 const winM=new THREE.MeshStandardMaterial({color:0x1a2232,emissive:0xffa040,emissiveIntensity:0});const win=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.8),winM);win.position.set(-1.5,1.55,2.26);H.add(win);
 [[-1.5,1.95,1.15,.1],[-1.5,1.15,1.15,.1],[-2.05,1.55,.1,.9],[-.95,1.55,.1,.9],[-1.5,1.55,.06,.8],[-1.5,1.55,1.0,.06]].forEach(([x,y,w,h])=>H.add(at(box(w,h,.1,0x3a6a8a),x,y,2.29)));
 // fence with a gate at x=1.7
 const fc=0x4a3a28;for(let x=-4.4;x<=4.4;x+=.55){if(Math.abs(x-1.7)<.6)continue;H.add(at(box(.09,1.15+rr()*.15,.09,fc),x,.6,5))}
 H.add(at(box(2.6,.07,.06,fc),-2.9,.95,5));H.add(at(box(2.6,.07,.06,fc),-2.9,.45,5));H.add(at(box(3.1,.07,.06,fc),-.15,.95,5));H.add(at(box(3.1,.07,.06,fc),-.15,.45,5));
 H.add(at(box(1.7,.07,.06,fc),3.55,.95,5));H.add(at(box(1.7,.07,.06,fc),3.55,.45,5));
 H.add(at(box(.14,1.6,.14,0x2a2018),1.1,.8,5));H.add(at(box(.14,1.6,.14,0x2a2018),2.3,.8,5));H.add(at(box(1.1,1.2,.05,0x5a4632),1.7,.7,5));
 const L=new THREE.PointLight(0xff9a40,0,10,1.5);L.position.set(-1.5,1.5,3.0);H.add(L);const G=glowSprite('rgba(255,160,70,.8)',2.4);G.position.set(-1.5,1.55,2.4);H.add(G);
 return {g:H,winM,L,G}}
function placeHouse(S,x,z,side,seed){const h=clayHouse(seed);h.g.position.set(x,0,z);h.g.rotation.y=side>0?Math.PI/2:-Math.PI/2;S.add(h.g);return h}

/* ======================= SET: the village street, 1986 ======================= */
function setVillage(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a1226,.02);const sky=lightRig(S);
 S.add(ridge(220,10,11,0x0a1226,-1));const gr=ground([112,98,74],240,.8);S.add(gr);
 const road=new THREE.Mesh(new THREE.PlaneGeometry(6,200),new THREE.MeshStandardMaterial({map:noiseTex([92,80,62],50,6,[3,60]),roughness:1}));road.rotation.x=-Math.PI/2;road.position.set(0,.02,-60);road.receiveShadow=true;S.add(road);
 // ours: right side at z=0 (front faces -x). Kosbay: left at z=-42
 const houses=[placeHouse(S,9,0,-1,1),placeHouse(S,-9,-6,1,2),placeHouse(S,9,-16,-1,3),placeHouse(S,-9,-22,1,4),placeHouse(S,9,-31,-1,5),placeHouse(S,9,-46,-1,7),placeHouse(S,-9,-58,1,8)];
 const kosH=placeHouse(S,-9,-40,1,6);kosH.g.children[0].material.color.set(0x8a8070);
 // telegraph poles + wire
 for(let i=0;i<8;i++){const z=6-i*12;S.add(at(box(.14,6,.14,0x3a2a1c),-4.2,3,z));S.add(at(box(1.2,.08,.08,0x3a2a1c),-4.2,5.6,z))}
 const trees=[];[[-5,6],[5.2,-9],[-5.4,-15],[5.4,-24],[-5.2,-33],[5.3,-38]].forEach(([x,z],i)=>{const t=card('tree',5.5+i%3,{em:0,bb:false});t.position.set(x,0,z);t.rotation.y=i*.7;S.add(t);trees.push(t)});
 const dog=card('dogHowl',.95,{em:0x505050});dog.position.set(3.4,0,-5.5);S.add(dog);
 const kids=card('kids2',1.65);kids.position.set(1.2,0,3.5);S.add(kids);
 const apaD=card('apaDan',1.95,{em:0x3a3632});S.add(apaD);const apaL=new THREE.PointLight(0xffa050,0,10,1.5);apaL.castShadow=true;S.add(apaL);const apaG=glowSprite('rgba(255,180,90,.9)',.7);S.add(apaG);
 const kos=card('kos',1.2,{em:0x5a544c,bb:false});kos.position.set(-6.6,.8,-38.5);kos.rotation.y=Math.PI/2;S.add(kos);
 const kosL=new THREE.PointLight(0xffc880,0,4,2);kosL.position.set(-7.6,1.6,-38.5);S.add(kosL);
 const ball=fireBall();S.add(ball);
 const ru=clayHouse(9);ru.g.position.set(0,0,-72);S.add(ru.g);ru.g.children[0].material.color.set(0x6a6050);ru.g.children[1].visible=false;ru.g.children[2].visible=false;
 const ruL=new THREE.PointLight(0xff8030,0,14,1.5);ruL.position.set(1.7,1.0,-68);S.add(ruL);
 const kidsM=card('kidsM',1.45,{em:0x606060});S.add(kidsM);const ser=card('serBack',1.4);S.add(ser);const mom=card('mom',1.75);S.add(mom);
 const walk1=card('marWalk',1.4,{em:0x3a3a48});const walk2=card('walk2',1.4,{em:0x3a3a48});S.add(walk1,walk2);
 const thM=new THREE.MeshBasicMaterial({color:0xd8d4cc,transparent:true,opacity:.85});let thread=null;
 const grM=gr.material,rdM=road.material,snM=new THREE.MeshStandardMaterial({color:0xe8eef6,map:noiseTex([232,238,246],26,10,[40,40]),roughness:1}),snR=new THREE.MeshStandardMaterial({color:0xd0d8e0,map:noiseTex([214,220,228],30,6,[3,60]),roughness:1});
 const vSnow=snowfall(5000,[-14,14,-40,16,10],9);S.add(vSnow);const vPr=prints(S,[3.2,2.6],[0,-60],120);
 const suV=card('suStand',1.75,{em:0x8a9098});S.add(suV);const suL=new THREE.PointLight(0x9ad0ff,0,6,1.5);S.add(suL);const ataV=card('ata',1.75,{em:0x404040});S.add(ataV);const dauV=card('ser',1.35,{em:0x404040});S.add(dauV);
 const V={wide:[[0,2.8,14],[0,1.2,-20],50,'top'],street:[[-1.6,1.35,8],[1,1,-12],46,'tl'],gate:[[-1.2,1.5,6.5],[4.4,1.0,0.8],44,'tl'],window:[[2.4,1.7,2.4],[6.7,1.1,-1.5],40,'tl'],
  kos:[[1.8,1.6,-38],[0,1.1,-70],42,'tr'],dogs:[[.6,.9,-1.2],[3.4,.75,-5.5],42,'tl'],far:[[-2.5,2.4,32],[0,1.2,0],48,'top']};
 function upd(p,t,lt,view){const k=p.t||'night';const dark=sky(k);const lit=dark||k=='dusk';
  houses.forEach((h,i)=>{const on=lit&&i%3!=2;h.winM.emissiveIntensity=on?1.4:0;h.L.intensity=on?3:0;h.G.visible=on});
  kosH.winM.emissiveIntensity=+p.kos?.25:0;kosH.L.intensity=0;kosH.G.visible=false;kos.visible=!!+p.kos;kosL.intensity=+p.kos?3:0;
  dog.visible=!!+p.dog;kids.visible=!!+p.kids;apaD.visible=!!+p.apa;
  if(+p.apa){if(view=='far')apaD.position.set(.6,0,20+lt*.25);else apaD.position.set(3.0,0,3.2)}
  apaL.intensity=+p.apa&&lit?6:0;apaG.visible=apaL.intensity>0;apaL.position.set(apaD.position.x-.1,1.0,apaD.position.z+.4);apaG.position.set(apaD.position.x-.12,.75,apaD.position.z+.05);
  if(view=='street'&&+p.kids)kids.position.set(-.4,0,1.5);else kids.position.set(1.2,0,3.5);
  const b=p.ball;ball.visible=!!b&&b!='0';let vel=[0,0,0];
  if(b=='street'){const z=Math.min(-3,-40+lt*3.4);ball.position.set(-.3+Math.sin(lt*1.3)*.4,.24,z);vel=[0,0,3.4]}
  if(b=='gate'){ball.position.set(3.6+Math.sin(lt*2)*.15,.24,1.7+Math.sin(lt*1.4)*.2);vel=[Math.cos(lt*2)*.3,0,0]}
  if(b=='window'){ball.position.set(6.1+Math.sin(lt*1.1)*.1,.24+Math.abs(Math.sin(lt*2.2))*.12,-1.5);}
  ball.userData.upd(t,vel);
  ru.winM.emissiveIntensity=0;ru.L.intensity=0;ru.G.visible=false;ruL.intensity=lit?2.5:0;
  kids.visible=false;kidsM.visible=!!+p.kids;if(view=='street')kidsM.position.set(-.4,0,1.5);else if(view=='kos')kidsM.position.set(.6,0,-46);else kidsM.position.set(1.2,0,3.5);
  ser.visible=!!+p.ser;ser.position.set(...(view=='gate'?[1.9,0,3.6]:[-1.0,0,4.6]));mom.visible=!!+p.mom;mom.position.set(3.0,0,3.2);
  const w=+p.walk||0;walk1.visible=w==1;walk2.visible=w==2;const wk=w==2?walk2:walk1;
  if(view=='kos')wk.position.set(.3,0,-46-lt*.35);else wk.position.set(-.2,0,3.2-lt*.35);
  if(thread){S.remove(thread);thread.geometry.dispose();thread=null}
  if(+p.thread&&w){const a=wk.position;const c=new THREE.CatmullRomCurve3([V3(a.x+.05,1.38,a.z),V3(a.x*.5,2.2+Math.sin(t*.8)*.1,(a.z-70)/2),V3(1.7,1.2,-69.4)]);
   thread=new THREE.Mesh(new THREE.TubeGeometry(c,80,.006,4,false),thM);S.add(thread)}
  const sn=!!+p.snow;gr.material=sn?snM:grM;road.material=sn?snR:rdM;vSnow.visible=sn;vSnow.userData.upd(t);vPr.visible=!!+p.prints;
  suV.visible=!!+p.su;suV.position.set(3.3,0,2.2);suL.intensity=+p.su?3:0;suL.position.set(3.0,1.2,3.0);
  ataV.visible=!!+p.ata;ataV.position.set(.7,0,3-lt*.9);dauV.visible=!!+p.dau;dauV.position.set(-.5,0,2.2-lt*.9);
  trees.forEach(tr=>tr.visible=true)}
 return {S,V,upd}}

/* ======================= SET: the bedroom ======================= */
function setRoom(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x05060a,.05);
 const wallT=noiseTex([190,176,150],60,24,[3,1.4]),plaster=new THREE.MeshStandardMaterial({map:wallT,roughness:1});
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshStandardMaterial({map:planks([3,3]),roughness:.85}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 const ce=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshStandardMaterial({color:0x6a5a46,roughness:1}));ce.rotation.x=Math.PI/2;ce.position.y=2.7;S.add(ce);
 const wall=(w,h,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),plaster);m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;S.add(m)};
 wall(3.6,2.7,-1.2,1.35,-2.5,0);wall(1.4,2.7,2.3,1.35,-2.5,0);wall(1.0,1.2,1.1,.6,-2.5,0);wall(1.0,.5,1.1,2.45,-2.5,0);
 wall(5,2.7,-3,1.35,0,Math.PI/2);wall(5,2.7,0,1.35,2.5,Math.PI);
 wall(2.9,2.7,3,1.35,-1.05,-Math.PI/2);wall(1.1,2.7,3,1.35,1.95,-Math.PI/2);wall(1.0,.6,3,2.4,.9,-Math.PI/2);
 [[1.1,1.2,1.08,.08],[1.1,2.2,1.08,.08],[.6,1.7,.08,1.08],[1.6,1.7,.08,1.08],[1.1,1.7,1.0,.05],[1.1,1.7,.05,1.0]].forEach(([x,y,w,h])=>S.add(at(box(w,h,.12,0x3a6a8a),x,y,-2.5)));
 const outside=new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshBasicMaterial({map:skyTex([[0,'#0a1430'],[.6,'#1a2a52'],[1,'#34467a']]),fog:false}));outside.position.set(1.1,1.8,-6);S.add(outside);
 const fenceOut=new THREE.Group();for(let x=-3;x<5;x+=.5)fenceOut.add(at(box(.08,1.1,.08,0x080a12),x,.55,-4.6));S.add(fenceOut);
 [[3,1.05,.4,.1,2.15,.12],[3,1.05,1.4,.1,2.15,.12],[3,2.12,.9,.12,.1,1.1]].forEach(([x,y,z,w,h,d])=>S.add(at(box(w,h,d,0x3a2414),x,y,z)));
 const door=box(.06,2.05,1.0,0x5a3a22);door.position.set(3,1.03,.9);S.add(door);
 const carpet=card('carpet',1.15,{shadow:false,em:0,bb:false});carpet.position.set(-1.75,1.15,-2.48);S.add(carpet);
 S.add(at(box(2.5,.42,1.25,0x4a2e1a),-1.7,.21,-1.88));S.add(at(box(2.4,.12,1.15,0xe8e0d0),-1.7,.48,-1.88));
 const quilt=box(1.65,.18,1.2,0xffffff,{map:ctex(256,128,(x,w,h)=>{x.fillStyle='#2a4a7a';x.fillRect(0,0,w,h);x.strokeStyle='rgba(224,200,120,.6)';x.lineWidth=3;for(let i=0;i<9;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32+16,h);x.stroke()}})});
 quilt.position.set(-1.15,.6,-1.85);S.add(quilt);
 // table + lamp + stove
 S.add(at(box(.7,.05,.5,0x4a2e1a),.15,.75,-2.15));[[-.15,-2.33],[.45,-2.33],[-.15,-1.97],[.45,-1.97]].forEach(([x,z])=>S.add(at(box(.05,.75,.05,0x3a2414),x,.375,z)));
 const lamp=card('lamp',.36,{shadow:false,em:0x221a10,bb:false});lamp.position.set(.15,.775,-2.15);S.add(lamp);
 const lampOff=card('lampOff',.58,{shadow:false,bb:false});lampOff.position.set(.15,.775,-2.15);S.add(lampOff);
 const L=new THREE.PointLight(0xff9a40,6,12,1.4);L.position.set(.15,1.0,-1.95);L.castShadow=true;L.shadow.mapSize.set(1024,1024);L.shadow.bias=-.004;L.shadow.radius=4;S.add(L);
 const lg=glowSprite('rgba(255,170,80,.9)',1.2);lg.position.set(.15,.98,-2.1);S.add(lg);
 S.add(at(box(.9,1.6,.8,0xd8d0c0),2.4,.8,1.9));const stoveF=new THREE.Mesh(new THREE.PlaneGeometry(.3,.2),new THREE.MeshBasicMaterial({color:0xff7a2a}));stoveF.position.set(1.94,.4,1.9);stoveF.rotation.y=-Math.PI/2;S.add(stoveF);
 const moon=new THREE.SpotLight(0x8aa6ff,0,14,.45,.4,1);moon.position.set(.2,3.6,-6.5);moon.target.position.set(-1.2,.5,-1.6);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);moon.shadow.bias=-.002;S.add(moon,moon.target);
 const hemi=new THREE.HemisphereLight(0x3a4a7a,0x140c08,.15);S.add(hemi);
 const sun=new THREE.DirectionalLight(0xfff0d0,0);sun.position.set(2,5,-9);sun.target.position.set(-1,0,0);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);S.add(sun,sun.target);
 const red=new THREE.PointLight(0xff3010,0,16,1.2);red.position.set(1.1,.7,-3.4);red.castShadow=true;red.shadow.mapSize.set(1024,1024);S.add(red);
 const redG=glowSprite('rgba(255,60,20,1)',1.6);redG.position.set(1.1,.6,-3.6);redG.material.fog=false;S.add(redG);const redG2=glowSprite('rgba(255,40,10,.5)',5);redG2.position.copy(redG.position);redG2.material.fog=false;S.add(redG2);
 const C={sick:card('serSleep',.55,{bb:false,em:0x3a3a3a}),sit:card('ser',1.25,{bb:false,em:0x606060}),mom:card('mom',1.7,{bb:false,em:0x606060}),apa:card('granny',1.0,{bb:false}),dan:card('serBack',1.3,{bb:false,em:0x909090}),ob:card('obyrSit',1.05,{em:0x080604,bb:false})};
 C.sick.position.set(-2.2,.58,-1.72);C.sick.rotation.x=-.75;C.sit.position.set(-1.9,0,-1.1);C.sit.rotation.y=.5;C.mom.position.set(-.35,0,-.9);C.mom.rotation.y=-.5;C.apa.position.set(-.55,0,-1.05);C.apa.rotation.y=.35;
 C.dan.position.set(1.0,0,-1.6);C.ob.position.set(-1.25,.55,-1.35);C.ob.rotation.y=-.2;
 Object.values(C).forEach(c=>S.add(c));
 [.04,.16].forEach(x=>{const e=glowSprite('rgba(255,40,10,1)',.07);e.position.set(x,.81,.01);C.ob.add(e)});
 const frost=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.0),new THREE.MeshBasicMaterial({map:ctex(256,256,(x,w,h)=>{x.fillStyle='rgba(220,236,250,.25)';x.fillRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.75)';for(let i=0;i<160;i++){x.lineWidth=.5+Math.random();x.beginPath();const a=Math.random()*w,b=Math.random()*h;x.moveTo(a,b);x.lineTo(a+Math.random()*40-20,b+Math.random()*40-20);x.stroke()}
  const g=x.createRadialGradient(w/2,h/2,40,w/2,h/2,180);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(230,244,255,.85)');x.fillStyle=g;x.fillRect(0,0,w,h)}),transparent:true,depthWrite:false}));frost.position.set(1.1,1.7,-2.44);S.add(frost);
 const fp=new THREE.Group();for(let i=0;i<12;i++){const f=i/12,m=new THREE.Mesh(new THREE.CircleGeometry(.05,12),new THREE.MeshBasicMaterial({color:0x1a2a38,transparent:true,opacity:.55}));m.scale.set(1,1.9,1);m.rotation.x=-Math.PI/2;m.rotation.z=-1.2;m.position.set(2.6-f*3.6+(i%2?.06:-.06),.012,.8-f*2.0);fp.add(m)}S.add(fp);
 const suR=card('suStand',1.7,{bb:false,em:0x8a9098});suR.position.set(1.4,0,-4.4);S.add(suR);const suRL=new THREE.PointLight(0x9ad0ff,0,5,1.5);suRL.position.set(1.4,1.4,-3.6);S.add(suRL);
 const yerR=card('marWalk',1.6,{bb:false,em:0x606068});yerR.position.set(1.55,0,-2.0);yerR.rotation.y=-.5;S.add(yerR);
 const ataR=card('ata',1.75,{bb:false,em:0x909090});ataR.position.set(2.2,0,.35);ataR.rotation.y=-1.1;S.add(ataR);const ataS=card('ataSleep',1.25,{bb:false,em:0x909090});ataS.position.set(2.3,0,.2);ataS.rotation.y=-1.1;S.add(ataS);
 const coldL=new THREE.PointLight(0x9ac0ff,0,8,1.5);coldL.position.set(2.7,1.5,.9);S.add(coldL);
 const outD=new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshBasicMaterial({color:0xb8d4f0,fog:false}));outD.position.set(1.1,1.8,-5.9);S.add(outD);
 const V={wide:[[1.2,1.75,2.7],[-1.4,.8,-2.2],54,'tr'],bed:[[-.3,1.6,.5],[-2.1,.65,-1.75],42,'tr'],window:[[-.4,1.15,1.0],[1.1,1.5,-2.5],44,'tl'],
  face:[[-1.3,1.35,-.6],[-2.25,.66,-1.75],34,'tr'],door:[[-1.3,1.5,-.3],[3,1.2,.9],46,'tl']};
 function upd(p,t,lt,view){const day=+p.day||0,l=day?0:+(p.l??1);
  const fl=1+.07*nz(t*2.2,1);L.intensity=l*5.5*fl;lg.material.opacity=l*fl;lamp.visible=l>0;lampOff.visible=!lamp.visible;
  moon.intensity=day?0:(l>0?8:22);hemi.intensity=day?.9:(l>0?.14:.35);hemi.color.set(day?0xfff0e0:0x3a4a7a);sun.intensity=day?2.6:0;outD.visible=!!day;fenceOut.visible=!day;
  S.fog.density=day?.01:.05;const r=+p.red||0;red.intensity=r*18*(1+.25*nz(t*5,3));redG.visible=redG2.visible=r>0;redG.position.y=.6+Math.abs(Math.sin(t*2))*.1;
  for(const k in C)C[k].visible=false;const a=p.a||'none';if(a=='sick'||a=='sleep')C.sick.visible=true;if(a=='sit')C.sit.visible=true;if(a=='up'||+p.ser)C.dan.visible=true;C.mom.visible=!!+p.mom;frost.visible=!!+p.frost;fp.visible=!!+p.wet;suR.visible=!!+p.su;suRL.intensity=+p.su?4:0;yerR.visible=!!+p.yer;
  ataR.visible=p.ata=='1';ataS.visible=p.ata=='sleep';if(p.ata=='1'&&view=='wide'){ataR.position.set(-.9,0,-1.0);ataR.rotation.y=.3}else{ataR.position.set(2.2,0,.35);ataR.rotation.y=-1.1}
  const op=+p.open||0;door.rotation.y=op?-1.2:0;door.position.set(op?3.35:3,1.03,op?1.3:.9);coldL.intensity=op?4:0;
  C.apa.visible=!!+p.apa;if(+p.dan)C.dan.visible=true;C.ob.visible=!!+p.ob;if(+p.ob)C.ob.position.y=.55+Math.sin(t*1.2)*.01}
 return {S,V,upd}}

/* ======================= SET: the cemetery ======================= */
function setGraves(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a1226,.03);const sky=lightRig(S);
 S.add(ridge(200,8,21,0x0a1020,-1));const gr=ground([90,80,62],240,.6);S.add(gr);
 const grass=reedField([[-30,30,-40,12,2600,.2,.55]],0x2a2618,57);S.add(grass);
 const rr=R(99),G=new THREE.Group();S.add(G);const removable=[];
 for(let i=0;i<46;i++){const x=-24+rr()*48,z=-34+rr()*30;if(Math.hypot(x,z)<4.5)continue;
  if(rr()<.3){const m=new THREE.Group();const w=1.6+rr(),d=1.6+rr();m.add(at(box(w,1.4+rr()*.6,d,0x8a7a62),0,.8,0));const dome=new THREE.Mesh(new THREE.SphereGeometry(Math.min(w,d)*.45,16,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0x7a6a54,roughness:1}));dome.position.y=1.6;dome.castShadow=true;m.add(dome);m.position.set(x,0,z);m.rotation.y=rr();G.add(m);if(Math.abs(x-6)<4)removable.push(m)}
  else{const c=card('grave',.8+rr()*.7,{em:0x101010,bb:false});c.position.set(x,0,z);c.rotation.y=(rr()-.5)*.4;c.material.color.set(0xa89aa0);G.add(c);if(Math.abs(x-6)<4)removable.push(c);
   const fence=new THREE.Group();for(let k=0;k<4;k++)fence.add(at(box(.05,.6,.05,0x22201c),(k%2-.5)*1.2,.3,(k>>1)*1.8-.9));fence.position.set(x,0,z+.8);G.add(fence);if(Math.abs(x-6)<4)removable.push(fence)}}
 // Kosbay's fresh mound + marker
 const mound=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),new THREE.MeshStandardMaterial({map:noiseTex([82,64,46],40,6,[2,2]),roughness:1}));mound.scale.set(.9,.35,1.7);mound.position.set(0,0,0);mound.castShadow=mound.receiveShadow=true;S.add(mound);
 const mk=card('grave',1.1,{em:0x101010,bb:false});mk.position.set(0,0,-1.9);S.add(mk);
 const hole=new THREE.Mesh(new THREE.CircleGeometry(.1,24),new THREE.MeshBasicMaterial({color:0x000000}));hole.position.set(.42,.27,.9);hole.rotation.set(-1.1,0,.5);S.add(hole);
 const steam=[];for(let i=0;i<6;i++){const s=glowSprite('rgba(255,200,150,.35)',.35);S.add(s);steam.push(s)}
 const stake=card('stake',.55,{bb:false,em:0x302820});S.add(stake);
 // cemetery gate
 const gate=new THREE.Group();gate.add(at(box(.3,2.6,.3,0x6a5a48),-1.4,1.3,0));gate.add(at(box(.3,2.6,.3,0x6a5a48),1.4,1.3,0));gate.add(at(box(3.2,.25,.3,0x6a5a48),0,2.6,0));
 const cres=new THREE.Mesh(new THREE.TorusGeometry(.25,.05,8,24,Math.PI*1.4),new THREE.MeshStandardMaterial({color:0x9a8a6a}));cres.position.set(0,3.05,0);cres.rotation.z=-.7;gate.add(cres);
 for(let x=-14;x<14;x+=.6){if(Math.abs(x)<1.4)continue;gate.add(at(box(.06,.9,.06,0x3a3028),x,.45,0))}gate.add(at(box(28,.06,.06,0x3a3028),0,.8,0));gate.position.set(0,0,9);S.add(gate);
 const apa=card('granny',.95,{em:0x303030});apa.position.set(-1.05,0,1.5);S.add(apa);
 const apaD=card('apaDan',1.9,{em:0x1a1612});apaD.position.set(.3,0,10.5);S.add(apaD);
 const dans={kneel:card('danKneel',.95,{em:0x484848}),stake:card('danStake',1.55,{em:0x484848})};dans.kneel.position.set(1.0,0,1.65);dans.stake.position.set(.75,0,1.6);Object.values(dans).forEach(d=>S.add(d));
 const lampC=card('lamp',.3,{shadow:false,em:0x332211});lampC.position.set(-.55,0,1.85);S.add(lampC);
 const lampL=new THREE.PointLight(0xffa050,0,12,1.5);lampL.position.set(-.55,.45,1.9);lampL.castShadow=true;lampL.shadow.mapSize.set(1024,1024);lampL.shadow.bias=-.004;S.add(lampL);
 const lampG=glowSprite('rgba(255,180,90,.9)',.8);const fillL=new THREE.PointLight(0xffb070,0,6,1.5);fillL.position.set(1.3,.9,2.4);S.add(fillL);lampG.position.set(-.55,.22,1.85);S.add(lampG);
 const road=new THREE.Mesh(new THREE.PlaneGeometry(7,120),new THREE.MeshStandardMaterial({map:noiseTex([120,100,76],50,6,[3,40]),roughness:1}));road.rotation.x=-Math.PI/2;road.position.set(6,.04,-20);road.receiveShadow=true;S.add(road);
 const exc=card('excav',4.0,{bb:false,em:0x1a1a1a});exc.position.set(7,0,-7);exc.rotation.y=-.5;S.add(exc);
 const ball=fireBall();S.add(ball);
 const V={wide:[[3.2,2.0,7.5],[0,.5,-2],48,'top'],gate:[[0,1.5,17],[0,1.3,9],44,'tl'],mound:[[2.2,1.3,3.6],[0,.3,0],40,'tr'],hole:[[.8,.6,1.45],[.42,.27,.9],32,'tl'],
  kids:[[.2,1.05,4.6],[0,.6,1.2],42,'top'],back:[[.9,.95,2.4],[-3,.6,-14],46,'top'],stake:[[1.2,.75,2.0],[.42,.35,.9],34,'tl'],road:[[-5,3,3],[6,.6,-9],48,'tl']};
 function upd(p,t,lt,view){const k=p.t||'night';sky(k);const night=k=='night';
  grass.userData.upd(t);apa.visible=!!+p.apa&&view!='gate';apaD.visible=view=='gate'&&!!+p.apa;if(apaD.visible)apaD.position.z=12.5-lt*.35;
  for(const d in dans)dans[d].visible=view!='gate'&&view!='back'&&p.dan==d;
  const lo=night&&+p.lamp;lampC.visible=lo&&view!='gate';lampL.intensity=lo?(view=='gate'?0:7*(1+.08*nz(t*3,1))):0;lampG.visible=!!lo&&view!='gate';
  if(view=='gate'&&lo){lampL.intensity=6;lampL.position.set(apaD.position.x-.6,1,apaD.position.z+.3)}else lampL.position.set(-.55,.45,1.9);
  steam.forEach((s,i)=>{const ph=(t*.35+i/6)%1;s.position.set(.42+Math.sin(t+i)*.04,.3+ph*.5,.9);s.material.opacity=+p.st?0:(night?.35:0)*(1-ph)});
  const sk=+p.stake||0;stake.visible=sk>0||(view=='stake'&&night);
  if(sk==2){stake.position.set(4.2,.05,-2);stake.rotation.set(-Math.PI/2,0,.6)}else{stake.position.set(.42,.12,.9);stake.rotation.set(-.15,0,.25)}
  const rd=+p.road||0;road.visible=rd>0;gate.visible=!rd;exc.visible=rd>0;removable.forEach(o=>o.visible=!rd);
  fillL.intensity=(view=='hole'||view=='stake'||view=='mound')&&night?2.5:0;const q=+p.quake?1:0;S.position.set(q*Math.sin(t*61)*.03,q*Math.sin(t*47)*.02,0);
  const b=p.ball;ball.visible=!!b&&b!='0';let vel=[0,0,0];
  if(b=='far'){ball.position.set(-4+lt*.4,.3,-15+lt*1.0);vel=[.5,0,1.2]}
  if(b=='near'){ball.position.set(-2.6+lt*.4,.24,-9+lt*2.2);vel=[.4,0,2.2]}
  if(ball.visible)ball.userData.upd(t,vel)}
 return {S,V,upd}}

/* ======================= SET: the mystan's ruin (outside + inside) ======================= */
function yarnTex(old){return ctex(128,128,(x,w,h)=>{x.fillStyle=old?'#8a7a5a':'#8e8a84';x.fillRect(0,0,w,h);x.strokeStyle=old?'rgba(60,48,30,.6)':'rgba(60,58,54,.55)';x.lineWidth=2;
 for(let i=0;i<40;i++){x.beginPath();const y=Math.random()*h;x.moveTo(0,y);x.bezierCurveTo(w/3,y+Math.random()*30-15,w*2/3,y+Math.random()*30-15,w,y+Math.random()*20-10);x.stroke()}})}
function setRuin(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a1226,.02);const sky=lightRig(S);
 S.add(ridge(220,10,31,0x0a1226,-1));S.add(ground([104,92,70],240,.6));
 const grass=reedField([[-20,20,-20,16,1400,.2,.6]],0x3a3420,77);S.add(grass);
 const clayT=noiseTex([150,126,96],60,14,[2,1]),clay=new THREE.MeshStandardMaterial({map:clayT,roughness:1,side:THREE.DoubleSide});
 const H=new THREE.Group();S.add(H);
 const wall=(w,h,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.3),clay);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;H.add(m);return m};
 // back wall, sides, front wall with door (x 0.7..1.7) and window (x -2..-1, y 1.1..1.9)
 wall(7,2.8,0,1.4,-2.25,0);wall(4.5,2.8,-3.5,1.4,0,Math.PI/2);wall(4.5,2.4,3.5,1.2,0,Math.PI/2);
 wall(1.5,2.8,-2.75,1.4,2.25,0);wall(2.7,2.8,-.65,1.4,2.25,0);wall(1.8,2.8,2.6,1.4,2.25,0);wall(1.0,.9,1.2,2.35,2.25,0);
 wall(1.0,1.1,-1.5,.55,2.25,0);wall(1.0,.9,-1.5,2.35,2.25,0);
 // broken roof: beams + half the roof
 const roof=new THREE.Mesh(new THREE.BoxGeometry(7.4,.2,2.6),new THREE.MeshStandardMaterial({color:0x4a3a28,roughness:1}));roof.position.set(0,2.9,-1.2);roof.castShadow=true;H.add(roof);
 for(let i=0;i<6;i++){const b=box(.14,.14,4.8,0x3a2a1a);b.position.set(-3+i*1.2,2.85,0);b.rotation.x=(i%2?.12:-.05);b.rotation.z=i==3?.3:0;H.add(b)}
 const door=box(.08,1.9,1.0,0x3a2414);door.position.set(1.9,.95,2.8);door.rotation.y=.9;H.add(door);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(7,4.5),new THREE.MeshStandardMaterial({map:planks([3,2]),roughness:1}));fl.rotation.x=-Math.PI/2;fl.position.y=.02;fl.receiveShadow=true;H.add(fl);
 // stove + fire
 const stove=box(1.0,1.3,1.0,0xb8a890);stove.position.set(-2.8,.65,-1.6);H.add(stove);
 const mouth=new THREE.Mesh(new THREE.PlaneGeometry(.42,.32),new THREE.MeshBasicMaterial({color:0xff8a2a}));mouth.position.set(-2.29,.42,-1.6);mouth.rotation.y=Math.PI/2;H.add(mouth);
 const fireL=new THREE.PointLight(0xff8a30,10,12,1.3);fireL.position.set(-1.9,.6,-1.5);fireL.castShadow=true;fireL.shadow.mapSize.set(1024,1024);fireL.shadow.bias=-.004;S.add(fireL);
 const fireG=glowSprite('rgba(255,150,60,.9)',1.3);fireG.position.set(-2.2,.45,-1.6);S.add(fireG);
 // the yarn wall: balls on nails on the back wall with name tags
 const balls=[];const yT=[yarnTex(0),yarnTex(1)];const rr=R(5);
 for(let row=0;row<3;row++)for(let c=0;c<9;c++){const x=-2.0+c*.5+(row%2)*.22+(rr()-.5)*.1;if(x>2.4)continue;const y=1.0+row*.5+(rr()-.5)*.06,r=.12+rr()*.08;
  const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),new THREE.MeshStandardMaterial({map:yT[rr()<.4?1:0],roughness:1}));m.position.set(x,y,-1.98);m.castShadow=false;H.add(m);balls.push(m);
  H.add(at(box(.015,.015,.12,0x222222,{cs:false}),x,y+r+.04,-2.05));
  const tg=new THREE.Mesh(new THREE.PlaneGeometry(.12,.045),new THREE.MeshStandardMaterial({color:0xd8ccb0,roughness:1}));tg.position.set(x+r*.5,y-r-.02,-2.0+r*.2);tg.rotation.z=(rr()-.5)*.5;H.add(tg)}
 const basket=new THREE.Mesh(new THREE.CylinderGeometry(.28,.22,.25,16,1,true),new THREE.MeshStandardMaterial({color:0x6a4a2a,side:THREE.DoubleSide}));basket.position.set(-1.1,.13,-.9);H.add(basket);
 // burning: flame sprites over the wall + basket
 const flames=[];for(let i=0;i<22;i++){const f=glowSprite(i%3?'rgba(255,120,30,.9)':'rgba(255,220,120,1)',.5+Math.random()*.6);f.position.set(-2.3+Math.random()*4.6,.9+Math.random()*1.4,-1.95);S.add(f);flames.push(f)}
 const burnL=new THREE.PointLight(0xff6a20,0,14,1.2);burnL.position.set(0,1.5,-1.2);S.add(burnL);
 const smoke=mists(8,2.2,[-3,3,-2,2,4],.35,9,0x2a2624);S.add(smoke);
 // moon shaft through the roof hole
 const shaft=new THREE.SpotLight(0x8aa6ff,0,14,.5,.6,1);shaft.position.set(.5,6,1.5);shaft.target.position.set(0,0,.6);S.add(shaft,shaft.target);
 const amb=new THREE.HemisphereLight(0x4a4a6a,0x1a0e08,.25);S.add(amb);
 const outF=new THREE.DirectionalLight(0x9ab0e0,0);outF.position.set(10,8,30);S.add(outF);
 const tree=card('tree',6,{em:0,bb:false});tree.position.set(-6,0,1.5);S.add(tree);
 // characters
 const C={spin:card('witSpin',1.0,{bb:false,em:0x1a1414}),stand:card('witStand',1.25,{em:0x2a2420}),tall:card('witTall',2.75,{em:0x0a0808}),
  ser:card('serBack',1.3,{em:0x505050}),mom:card('momBowl',1.7),crow:card('crow',.9,{em:0x000000})};
 Object.values(C).forEach(c=>S.add(c));
 const ghosts=[0,1,2,3].map(i=>{const g=card(i%2?'marWalk':'walk2',1.25,{basic:true,color:0x9aa6c8});g.material.opacity=.16;g.material.depthWrite=false;g.position.set(-1.4+i*.9,0,-1.5);S.add(g);return g});
 const V={ext:[[4.2,2.0,14],[0,1.3,0],46,'top'],door:[[2.9,1.45,7.4],[1.1,1.0,2.4],38,'tl'],in:[[2.4,1.65,1.9],[-1.6,1.0,-1.3],60,'tr'],
  wall:[[.3,1.45,.7],[.2,1.45,-2.25],52,'tl'],spin:[[.7,1.25,1.3],[-1.8,.7,-1.2],46,'tr'],kids:[[.2,1.0,.6],[0,1.25,-2.25],60,'top']};
 function upd(p,t,lt,view){const out=view=='ext'||view=='door';const k=p.t||'night';sky(k);grass.userData.upd(t);
  const fire=+p.fire||0,burn=+p.burn||0,ash=+p.ash||0;
  const f=1+.12*nz(t*3,1);fireL.intensity=(fire>=2?22:fire?10:out&&+p.glow?7:out?0:4)*f;fireG.material.opacity=fireL.intensity>0?f:0;mouth.visible=fireL.intensity>0;
  burnL.intensity=burn?26*(1+.2*nz(t*5,2)):0;flames.forEach((s,i)=>{s.visible=!!burn;s.position.y=.9+((t*.6+i*.37)%1.6);s.material.opacity=.9*(1-((t*.6+i*.37)%1.6)/1.6)});
  outF.intensity=out?(k=='night'?.9:k=='dusk'?1.3:k=='morn'?.9:.5):0;smoke.visible=!!burn||!!ash;smoke.userData.upd(t);shaft.intensity=out?0:(k=='night'?10:4);amb.intensity=out?0:.25;
  clay.color.set(ash?0x5a4a40:0xffffff);roof.visible=!ash;balls.forEach(b=>b.visible=!ash);
  for(const c in C)C[c].visible=false;const w=p.wit;
  if(w=='spin'&&!out){C.spin.visible=true;C.spin.position.set(-1.6,0,-.7);C.spin.rotation.y=.5}
  if((w=='spin'||w=='stand')&&out){C.stand.visible=true;C.stand.position.set(.9,0,2.75)}
  if(w=='stand'&&!out){C.stand.visible=true;C.stand.position.set(-1.5,0,-.6)}
  if(w=='tall'){C.tall.visible=true;if(+p.reach)C.tall.position.set(.4,0,-.4);else C.tall.position.set(-1.3,0,-1.0)}
  if(+p.ser){C.ser.visible=true;if(view=='ext')C.ser.position.set(2.6,0,6.5);else if(view=='door')C.ser.position.set(2.0,0,4.6);else if(view=='spin')C.ser.position.set(0,0,-.25);else C.ser.position.set(1.3,0,.9)}
  if(+p.mom&&out){C.mom.visible=true;C.mom.position.set(2.2,0,3.6)}
  if(+p.crow){C.crow.visible=true;C.crow.position.set(-.5+lt*.3,1.2+lt*.9,-.6);C.crow.scale.setScalar(1+.15*Math.sin(t*14))}
  ghosts.forEach(g=>g.visible=!!+p.kids);}
 return {S,V,upd}}

/* ======================= SET: the river and reeds ======================= */
function setRiver(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0xb8c0c8,.01);const sky=lightRig(S);
 S.add(ridge(200,26,41,0x3a4a66,-1));S.add(ridge(150,9,43,0x4a5a50,-1));
 const gr=ground([98,92,64],240,.5);S.add(gr);
 const water=new THREE.Mesh(new THREE.PlaneGeometry(240,10),new THREE.MeshStandardMaterial({color:0x2a3a4a,roughness:.15,metalness:.6}));water.rotation.x=-Math.PI/2;water.position.set(0,.06,-6);water.receiveShadow=true;S.add(water);
 const reeds=reedField([[-20,20,-1.4,0,900,.8,1.9],[-20,20,-12,-10.6,700,.8,1.8],[-6,6,.2,2.2,160,.5,1.3]],0x6a7040,61);S.add(reeds);
 const mist=mists(10,.4,[-14,14,-10,0,8],.5,4);S.add(mist);
 const sleep=card('sleepers',.5,{bb:false,em:0x404040});sleep.rotation.x=-1.0;sleep.position.set(0,.05,1.0);S.add(sleep);
 const men=card('men',1.8);men.position.set(-2.2,0,1.2);S.add(men);const ser=card('serBack',1.3,{em:0x505050});ser.position.set(-1.3,0,-.3);S.add(ser);
 const V={wide:[[0,2.2,12],[0,.6,-8],50,'top'],reeds:[[2.2,1.0,4.6],[-1,.9,-2],44,'tl'],kids:[[1.0,1.7,3.6],[0,.1,.8],44,'top']};
 function upd(p,t,lt,view){const k=p.t||'day';sky(k);S.fog.density=k=='morn'?.03:.012;reeds.userData.upd(t);mist.userData.upd(t);mist.visible=k=='morn';
  sleep.visible=!!+p.kids;men.visible=!!+p.men;ser.visible=!!+p.ser}
 return {S,V,upd}}

/* ---------- winter helpers ---------- */
function snowfall(n,area,seed){const rr=R(seed),p=[];for(let i=0;i<n;i++)p.push(area[0]+rr()*(area[1]-area[0]),rr()*area[4],area[2]+rr()*(area[3]-area[2]));
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const base=p.slice();
 const pts=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.06,transparent:true,opacity:.85,depthWrite:false}));
 pts.userData.upd=t=>{const a=g.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i+1]=((base[i+1]-t*1.1)%area[4]+area[4])%area[4];a[i]=base[i]+Math.sin(t*.7+i)*.25+t*.4%1}g.attributes.position.needsUpdate=true};return pts}
function prints(S,from,to,n,col=0x2a3a48){const g=new THREE.Group();for(let i=0;i<n;i++){const f=i/n,x=from[0]+(to[0]-from[0])*f+(i%2?.12:-.12),z=from[1]+(to[1]-from[1])*f;
 const m=new THREE.Mesh(new THREE.CircleGeometry(.07,12),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6}));m.scale.set(1,1.8,1);m.rotation.x=-Math.PI/2;m.rotation.z=Math.atan2(to[0]-from[0],to[1]-from[1]);m.position.set(x,.035,z);g.add(m)}S.add(g);return g}
function iceTex(){return ctex(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#b8d0e0');g.addColorStop(1,'#a0bcd0');x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<500;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*.25})`;x.beginPath();x.ellipse(Math.random()*w,Math.random()*h,10+Math.random()*60,4+Math.random()*16,Math.random()*3,0,7);x.fill()}
 x.strokeStyle='rgba(255,255,255,.55)';for(let i=0;i<40;i++){x.lineWidth=.5+Math.random()*1.5;x.beginPath();let px=Math.random()*w,py=Math.random()*h;x.moveTo(px,py);for(let k=0;k<6;k++){px+=Math.random()*60-30;py+=Math.random()*60-30;x.lineTo(px,py)}x.stroke()}},[30,30])}
/* ======================= SET: frozen Lake Balkhash ======================= */
function setLake(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a1226,.02);const sky=lightRig(S);
 S.add(ridge(220,6,51,0x1a2438,-1));
 // ice sheet with a clear window at (12,0) to look under
 const sh=new THREE.Shape();sh.moveTo(-150,-150);sh.lineTo(150,-150);sh.lineTo(150,150);sh.lineTo(-150,150);sh.lineTo(-150,-150);
 const hp=new THREE.Path();hp.absarc(12,0,2.4,0,Math.PI*2,true);sh.holes.push(hp);
 const iceM=new THREE.MeshStandardMaterial({map:iceTex(),roughness:.35,metalness:.15});const ice=new THREE.Mesh(new THREE.ShapeGeometry(sh),iceM);ice.rotation.x=-Math.PI/2;ice.receiveShadow=true;S.add(ice);
 const clear=new THREE.Mesh(new THREE.CircleGeometry(2.4,48),new THREE.MeshStandardMaterial({color:0x8ac0e0,transparent:true,opacity:.42,roughness:.1,metalness:.3,depthWrite:false}));clear.rotation.x=-Math.PI/2;clear.position.set(12,.01,0);S.add(clear);
 const deep=new THREE.Mesh(new THREE.PlaneGeometry(8,8),new THREE.MeshBasicMaterial({color:0x02070e}));deep.rotation.x=-Math.PI/2;deep.position.set(12,-.9,0);S.add(deep);
 const underL=new THREE.PointLight(0x6ab0d0,0,5,1.5);underL.position.set(12,.6,0);S.add(underL);
 // shore with snow, houses and frozen reeds at z=+20
 const shore=new THREE.Mesh(new THREE.PlaneGeometry(300,80),new THREE.MeshStandardMaterial({color:0xe0e8f0,map:noiseTex([230,236,244],30,10,[30,8]),roughness:1}));shore.rotation.x=-Math.PI/2;shore.position.set(0,.03,60);shore.receiveShadow=true;S.add(shore);
 const houses=[placeHouse(S,-10,34,1,2),placeHouse(S,0,36,1,3),placeHouse(S,11,33,1,4),placeHouse(S,-22,35,1,5)];houses.forEach(h=>h.g.rotation.y=Math.PI);
 const reeds=reedField([[-30,30,18,21,700,.6,1.4]],0x8a7a5a,71);S.add(reeds);
 // fishing tent + holes
 const tent=new THREE.Group();const tc=new THREE.MeshStandardMaterial({color:0x3a5a3a,roughness:1,side:THREE.DoubleSide});
 const tb=new THREE.Mesh(new THREE.ConeGeometry(1.4,1.9,4,1,true),tc);tb.position.y=.95;tb.rotation.y=Math.PI/4;tb.castShadow=true;tent.add(tb);tent.position.set(-4,0,-2.2);S.add(tent);
 const holeM=new THREE.MeshBasicMaterial({color:0x020406});const holes=[[0,0,.36],[2.4,-1.2,.25],[-1.8,-3.4,.25],[3.4,1.6,.25],[-2.6,-1.4,.22]].map(([x,z,r])=>{const h=new THREE.Mesh(new THREE.CircleGeometry(r,24),holeM);h.rotation.x=-Math.PI/2;h.position.set(x,.02,z);S.add(h);
  const ring=new THREE.Mesh(new THREE.RingGeometry(r,r+.18,24),new THREE.MeshStandardMaterial({color:0xf0f4f8,roughness:1}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.025,z);S.add(ring);return h});
 // hair spreading from the main hole
 const hair=new THREE.Group();const hm=new THREE.MeshBasicMaterial({color:0x010203,side:THREE.DoubleSide});const rr=R(61);
 for(let i=0;i<90;i++){const a=rr()*Math.PI*2,l=.4+rr()*1.4;const g=new THREE.PlaneGeometry(.008+rr()*.01,l,1,8);{const pa=g.attributes.position;for(let k=0;k<pa.count;k++)pa.setX(k,pa.getX(k)+Math.sin(pa.getY(k)*6+i)*.05)}g.translate(0,l/2,0);const m=new THREE.Mesh(g,hm);m.rotation.set(-Math.PI/2,0,a);m.position.set(Math.cos(a)*.3,.03,Math.sin(a)*.3);m.userData.a=a;hair.add(m)}S.add(hair);
 // cracks
 const crk=new THREE.Group();for(let i=0;i<26;i++){const a=rr()*Math.PI*2,l=1+rr()*6;const b=new THREE.Mesh(new THREE.PlaneGeometry(.03,l),new THREE.MeshBasicMaterial({color:0xffffff}));b.geometry.translate(0,l/2,0);b.rotation.set(-Math.PI/2,0,a);b.position.set(Math.cos(a)*.4,.03,Math.sin(a)*.4);b.userData.l=l;crk.add(b)}S.add(crk);
 const pr=prints(S,[0,20],[.4,.4],46);
 const C={ataFish:card('ataFish',1.0,{em:0x404040}),ata:card('ata',1.75,{em:0x404040}),ataPull:card('ataPull',1.6,{em:0x404040}),yer:card('yer',1.65,{em:0x404040}),walk:card('marWalk',1.6,{em:0x505060}),
  kneel:card('yerKneel',1.0,{em:0x505060}),pull:card('yerPull',.38,{bb:false,em:0x505060}),lie:card('yerLie',.34,{bb:false,em:0x505060}),dau:card('ser',1.35,{em:0x404040}),adult:card('dauAdult',1.8,{em:0x303030}),
  men:card('men',1.8,{em:0x404040}),hand:card('suHand',.55,{em:0x6a7a80}),under:card('suUnder',1.6,{bb:false,em:0x6a7a80}),ataU:card('ataUnder',1.5,{bb:false,em:0x404040}),handU:card('suHand',.9,{bb:false,em:0x6a7a80})};
 Object.values(C).forEach(c=>S.add(c));
 C.pull.rotation.x=-Math.PI/2;C.lie.rotation.x=-Math.PI/2;[C.under,C.ataU,C.handU].forEach(c=>{c.rotation.x=-Math.PI/2;c.position.set(12,-.35,.8)});
 const lampC=card('lamp',.3,{shadow:false,em:0x332211});S.add(lampC);const lampL=new THREE.PointLight(0xffa050,0,12,1.4);lampL.castShadow=true;lampL.shadow.mapSize.set(1024,1024);lampL.shadow.bias=-.004;S.add(lampL);
 const lampG=glowSprite('rgba(255,180,90,.9)',.8);S.add(lampG);const moonF=new THREE.DirectionalLight(0x9ab8ff,0);moonF.position.set(-20,30,30);S.add(moonF);
 const snow=snowfall(4000,[-15,15,-15,25,10],7);S.add(snow);
 const V={wide:[[6,2.4,9],[0,.3,-3],50,'top'],far:[[-2.5,1.7,16],[0,.5,0],42,'top'],tent:[[-1.4,1.3,1.6],[-4,.8,-2.2],46,'tl'],holes:[[2.4,1.5,3.4],[0,.3,0],46,'tl'],
  hole:[[2.3,1.7,2.9],[0,.35,-.2],46,'tl'],under:[[12,2.3,1.6],[12,-.3,0],48,'top'],shore:[[0,1.7,26],[0,.8,8],48,'top']};
 function upd(p,t,lt,view){const k=p.t||'night';const dark=sky(k);const lit=dark||k=='dusk';reeds.userData.upd(t);
  houses.forEach((h,i)=>{const on=lit&&i!=1;h.winM.emissiveIntensity=on?1.4:0;h.L.intensity=on?3:0;h.G.visible=on});
  moonF.intensity=dark?.7:0;snow.visible=!!+p.snow;snow.userData.upd(t);
  for(const c in C)C[c].visible=false;
  const a=p.ata;if(a=='fish'){C.ataFish.visible=true;C.ataFish.position.set(-3.0,0,-1.0)}if(a=='stand'||a=='1'){C.ata.visible=true;C.ata.position.set(...(view=='shore'?[-.8,0,18-lt*.6]:[-1.1,0,.8]))}
  if(a=='pull'){C.ataPull.visible=true;C.ataPull.position.set(1.6,0,1.2)}
  const y=p.yer;if(y=='1'){C.yer.visible=true;C.yer.position.set(.9,0,.3)}if(y=='walk'){C.walk.visible=true;C.walk.position.set(...(view=='under'?[12.3,0,-.9]:[.35,0,-.25]))}
  if(y=='kneel'){C.kneel.visible=true;C.kneel.position.set(.55,0,.05)}if(y=='pull'){C.pull.visible=true;C.pull.position.set(.95,.03,.3);C.pull.rotation.z=.3+Math.sin(t*9)*.02}
  if(y=='lie'){C.lie.visible=true;C.lie.position.set(1.6,.03,1.0)}
  const d=p.dau;if(d=='1'){C.dau.visible=true;C.dau.position.set(...(view=='shore'?[.6,0,17-lt*.6]:y=='pull'?[2.0,0,1.4]:[1.8,0,.7]))}if(d=='adult'){C.adult.visible=true;C.adult.position.set(...(view=='under'?[13.6,0,.9]:[0,0,2.5]))}
  C.men.visible=!!+p.men;C.men.position.set(view=='holes'?-.6:-1.8,0,view=='holes'?-.6:1.6);
  const su=p.su;hair.visible=su=='hair';hair.children.forEach((m,i)=>m.scale.y=Math.min(1,.4+lt*.2+Math.sin(t*2+i)*.05));if(su=='hair'){C.hand.visible=true;C.hand.position.set(0,-.15+Math.sin(t*3)*.03,0)}
  C.under.visible=su=='under'||su=='hand'&&false;C.handU.visible=su=='hand';C.ataU.visible=su=='ata';underL.intensity=(su=='under'||su=='hand'||su=='ata')?2.5:.6;
  if(su=='under')C.under.position.y=-.35+Math.sin(t)*.02;
  const cr=+p.crack||0;crk.visible=cr>0;crk.children.forEach(b=>b.scale.y=Math.min(1,(cr>1?.3:.1)+lt*(cr>1?.25:.12)));
  pr.visible=!!+p.prints;
  const L=p.lamp;lampC.visible=L=='1';const lpos=L=='float'?[0,.02,0]:view=='shore'?[-.7,.6,18-lt*.6]:[-.6,0,.7];lampC.position.set(...lpos);
  lampL.intensity=L?(L=='float'?3+Math.sin(t*5)*1:7*(1+.08*nz(t*3,1))):0;lampL.position.set(lpos[0],lpos[1]+.45,lpos[2]+.1);lampG.visible=!!L;lampG.position.set(lpos[0],lpos[1]+.2,lpos[2]);
  S.position.set(+p.crack>1?Math.sin(t*61)*.02:0,0,0)}
 return {S,V,upd}}

/* ======================= world ======================= */
export async function makeWorld(canvas){
 const r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});r.setSize(1920,1080,false);r.setPixelRatio(1);
 r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.outputColorSpace=THREE.SRGBColorSpace;
 await loadSprites(['dan','danBack','danWalk','danKneel','danStake','aru','kids2','aruSick','aruSit','apa','apaDan','kos','obyrSit','dogHowl','stake','excav','granny','grave','dog','tree','carpet','lamp','lampOff','ser','serBack','serScared','mar','marWalk','kidsM','walk2','serSleep','mom','momBowl','witStand','witSpin','witTall','crow','sleepers','men','yer','yerKneel','yerPull','yerLie','ata','ataFish','ataSleep','ataPull','suStand','suUnder','suHand','ataUnder','dauAdult']);
 const sets={village:setVillage(),room:setRoom(),lake:setLake()};
 const cam=new THREE.PerspectiveCamera(45,16/9,.05,900);
 function render(spec,T,lt,pr){const st=sets[spec.set];const v=st.V[spec.view]||st.V.wide;const p=spec.p||{};
  st.upd(p,T,lt,spec.view in st.V?spec.view:'wide');
  const pos=V(...v[0]),look=V(...v[1]);const dir=look.clone().sub(pos);const e=pr<.5?2*pr*pr:1-Math.pow(-2*pr+2,2)/2;
  const k=spec.k??.12,side=new THREE.Vector3().crossVectors(dir,V(0,1,0)).normalize();
  pos.addScaledVector(dir,k*(spec.rev?1-e:e));pos.addScaledVector(side,(spec.dx||0)*(e-.5));
  const hh=.012*(spec.hand??1);pos.x+=nz(T*.6,1)*hh;pos.y+=nz(T*.5,2)*hh;look.x+=nz(T*.4,3)*hh*2;look.y+=nz(T*.45,4)*hh*2;
  cam.fov=v[2]*(spec.zoom||1);cam.position.copy(pos);cam.lookAt(look);cam.updateProjectionMatrix();
  if(!st.cards){st.cards=[];st.S.traverse(o=>{if(o.userData&&o.userData.bb)st.cards.push(o)})}
  const wp=new THREE.Vector3();st.cards.forEach(o=>{o.getWorldPosition(wp);o.rotation.y=Math.atan2(cam.position.x-wp.x,cam.position.z-wp.z)});
  r.render(st.S,cam);return v[3]||'bl'}
 return {render,sets}}
