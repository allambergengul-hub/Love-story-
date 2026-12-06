// 3D sets for the Albasty episode. Backgrounds are real 3D (lights, shadows, fog, parallax);
// characters are the 2D cut-out sprites from sprites/ standing in the scene as flat cards.
import * as THREE from 'three';

const R=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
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
 return me}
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

/* ======================= SET: 1962 bedroom ======================= */
function setRoom(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x05060a,.05);
 const wallT=noiseTex([185,171,142],70,24,[3,1.4]),plaster=new THREE.MeshStandardMaterial({map:wallT,roughness:1});
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshStandardMaterial({map:planks([3,3]),roughness:.85}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 const ce=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshStandardMaterial({color:0x6a5a46,roughness:1}));ce.rotation.x=Math.PI/2;ce.position.y=2.7;S.add(ce);
 for(let i=0;i<5;i++)S.add(at(box(.16,.14,5,0x3a2414),-2.4+i*1.2,2.63,0));
 const wall=(w,h,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),plaster);m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;S.add(m)};
 // back wall with window hole x[.6,1.6] y[1.2,2.2]
 wall(3.6,2.7,-1.2,1.35,-2.5,0);wall(1.4,2.7,2.3,1.35,-2.5,0);wall(1.0,1.2,1.1,.6,-2.5,0);wall(1.0,.5,1.1,2.45,-2.5,0);
 wall(5,2.7,-3,1.35,0,Math.PI/2);wall(5,2.7,0,1.35,2.5,Math.PI);
 // right wall with door hole z[.4,1.4] y[0,2.1]
 wall(2.9,2.7,3,1.35,-1.05,-Math.PI/2);wall(1.1,2.7,3,1.35,1.95,-Math.PI/2);wall(1.0,.6,3,2.4,.9,-Math.PI/2);
 // window frame + night outside
 [[1.1,1.2,1.08,.08],[1.1,2.2,1.08,.08],[.6,1.7,.08,1.08],[1.6,1.7,.08,1.08],[1.1,1.7,1.0,.05],[1.1,1.7,.05,1.0]].forEach(([x,y,w,h])=>S.add(at(box(w,h,.12,0x3a2414),x,y,-2.5)));
 const outside=new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshBasicMaterial({map:skyTex([[0,'#03050c'],[.6,'#0c1630'],[1,'#1a2850']]),fog:false}));outside.position.set(1.1,1.8,-6);S.add(outside);
 const moonS=glowSprite('rgba(220,230,255,1)',.5);moonS.position.set(.6,2.6,-5.9);S.add(moonS);const moonH=glowSprite('rgba(140,170,240,.35)',2.5);moonH.position.copy(moonS.position);S.add(moonH);
 // door
 [[3,1.05,.4,.1,2.15,.12],[3,1.05,1.4,.1,2.15,.12],[3,2.12,.9,.12,.1,1.1]].forEach(([x,y,z,w,h,d])=>S.add(at(box(w,h,d,0x3a2414),x,y,z)));
 const doorPiv=new THREE.Group();doorPiv.position.set(3,0,.4);const door=box(.06,2.05,1.0,0x5a3a22);door.position.set(0,1.03,.5);doorPiv.add(door);S.add(doorPiv);
 const outD=new THREE.Mesh(new THREE.PlaneGeometry(4,4),new THREE.MeshBasicMaterial({color:0x04060e,fog:false}));outD.position.set(4.6,1.5,.9);outD.rotation.y=-Math.PI/2;S.add(outD);
 // carpet
 const carpet=card('carpet',1.15,{shadow:false,em:0});carpet.position.set(-1.75,1.15,-2.48);carpet.receiveShadow=true;S.add(carpet);
 // bed
 S.add(at(box(2.5,.42,1.25,0x4a2e1a),-1.7,.21,-1.88));S.add(at(box(2.4,.12,1.15,0xe8e0d0),-1.7,.48,-1.88));
 const quilt=box(1.75,.2,1.2,0x7a2a2a,{map:ctex(256,128,(x,w,h)=>{x.fillStyle='#7a2a2a';x.fillRect(0,0,w,h);x.strokeStyle='rgba(224,176,64,.55)';x.lineWidth=3;for(let i=0;i<9;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32+16,h);x.stroke()}})});
 quilt.position.set(-1.3,.62,-1.85);quilt.material.color.set(0xffffff);S.add(quilt);
 S.add(at(box(.5,.14,.55,0xe8e0d0),-2.6,.62,-2.0));
 // table + lamp
 S.add(at(box(.7,.05,.5,0x4a2e1a),.15,.75,-2.15));[[-.27,-.35],[.57,-.35],[-.27,-1.95],[.57,-1.95]].forEach(([x,z])=>{});
 [[-.15,-2.33],[.45,-2.33],[-.15,-1.97],[.45,-1.97]].forEach(([x,z])=>S.add(at(box(.05,.75,.05,0x3a2414),x,.375,z)));
 const lamp=card('lamp',.36,{shadow:false,em:0x221a10});lamp.position.set(.15,.775,-2.15);S.add(lamp);
 const lampOff=card('lampOff',.58,{shadow:false});lampOff.position.set(.15,.775,-2.15);S.add(lampOff);
 const L=new THREE.PointLight(0xff9a40,6,12,1.4);L.position.set(.15,1.0,-1.95);L.castShadow=true;L.shadow.mapSize.set(1024,1024);L.shadow.bias=-.004;L.shadow.radius=4;S.add(L);
 const lg=glowSprite('rgba(255,170,80,.9)',1.2);lg.position.set(.15,.98,-2.1);S.add(lg);const lg2=glowSprite('rgba(255,140,60,.25)',4);lg2.position.copy(lg.position);S.add(lg2);
 // shelf
 S.add(at(box(.8,.05,.25,0x4a2e1a),2.3,1.75,-2.38));for(let i=0;i<7;i++)S.add(at(box(.07,.22+(i%3)*.04,.18,[0x6a2a2a,0x2a4a6a,0x4a5a2a,0x7a5a2a][i%4]),2.0+i*.1,1.89+(i%3)*.02,-2.38));
 // cradle + whip
 const bes=card('besik',.85,{em:0x505050});bes.position.set(2.15,0,-1.15);S.add(bes);
 const whipP=new THREE.Group();whipP.position.set(2.15,2.25,-2.44);const whip=card('whip',1.15);whip.geometry.translate(0,-1.15,0);whipP.add(whip);S.add(whipP);
 // moonlight through the window
 const moon=new THREE.SpotLight(0x8aa6ff,0,14,.45,.4,1);moon.position.set(.2,3.6,-6.5);moon.target.position.set(-1.2,.5,-1.6);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);moon.shadow.bias=-.002;S.add(moon,moon.target);
 const hemi=new THREE.HemisphereLight(0x3a4a7a,0x140c08,.15);S.add(hemi);
 const ghost=new THREE.SpotLight(0xb8d0c0,0,8,.7,.6,1.2);ghost.position.set(-.6,2.6,.3);ghost.target.position.set(-2.0,.6,-1.7);S.add(ghost,ghost.target);
 const sun=new THREE.DirectionalLight(0xfff0d0,0);sun.position.set(2,5,-9);sun.target.position.set(-1,0,0);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);S.add(sun,sun.target);
 // characters
 const C={aigSleep:card('aigSleep',.42),aigWide:card('aigWide',.42),aigSit:card('aigSit',1.05),aigHold:card('aigHold',1.05),aigUp:card('aigUp',1.05),
  albChest:card('albChest',.95),albArm:card('albArm',.9,{ax:0}),albCorner:card('albCorner',.95),kul:card('kul',1.62),kulLan:card('kulLan',1.75,{em:0x0a0806}),albWin:card('albWin',1.35,{basic:true,shadow:false}),albFront:card('albFront',2.0)};
 C.aigSleep.position.set(-2.45,.6,-1.6);C.aigSleep.rotation.x=-.45;C.aigWide.position.copy(C.aigSleep.position);C.aigWide.rotation.x=-.45;
 ['aigSit','aigHold','aigUp'].forEach(k=>C[k].position.set(-2.25,.5,-1.7));
 C.albChest.position.set(-2.05,.6,-1.6);C.albArm.position.set(-1.65,.35,-1.55);C.albArm.rotation.z=-.05;
 C.albCorner.position.set(-2.55,0,2.05);C.kul.position.set(-.45,0,-1.0);C.kulLan.position.set(3.25,0,.9);C.kulLan.rotation.y=-Math.PI/2;
 C.albWin.position.set(1.15,.55,-3.4);C.albFront.position.set(-2.7,0,-2.2);
 Object.values(C).forEach(c=>S.add(c));
 const lan=new THREE.PointLight(0xffb060,0,14,1.3);lan.castShadow=true;lan.shadow.mapSize.set(1024,1024);lan.shadow.bias=-.004;lan.position.set(2.85,1.25,1.25);S.add(lan);
 const lanG=glowSprite('rgba(255,190,110,.9)',1.0);lanG.position.set(2.95,1.2,1.25);S.add(lanG);
 const V={wide:[[1.2,1.75,2.7],[-1.4,.8,-2.2],54],bed:[[.3,1.5,1.1],[-2.0,.8,-1.7],44],lamp:[[.45,1.15,-.7],[.15,.95,-2.15],36],window:[[.6,1.4,.4],[1.1,1.75,-2.5],40],
  cradle:[[1.2,1.3,.6],[2.15,.55,-1.2],42],shelf:[[1.6,1.6,-.2],[2.3,1.8,-2.4],40],corner:[[.6,1.05,-.6],[-2.5,.4,2.0],44],cornerc:[[-.6,.8,.6],[-2.5,.35,2.05],38],
  door:[[-1.3,1.5,-.3],[3,1.2,.9],46],doorc:[[.6,1.55,.4],[3,1.45,.9],36],whip:[[1.5,1.6,-.6],[2.15,1.75,-2.44],40],baby:[[1.95,1.25,-.3],[2.15,.5,-1.15],40],arm:[[.3,1.0,1.2],[.2,.7,-1.8],55]};
 let P={};
 function upd(p,t,lt){P=p;const day=+p.day||0,l=day?0:+(p.l??1),a=p.a||'sleep',lanOn=+p.lan||0;
  const fl=1+.07*nz(t*2.2,1)+.05*Math.sin(t*23)*Math.max(0,nz(t*.7,4)),dying=+p.dying||0;
  L.intensity=l*5.5*fl*(dying?Math.max(0,1-lt/1.2)*(1+.6*Math.sin(lt*40)):1);lg.material.opacity=Math.min(1,l*1.2*fl);lg2.material.opacity=l*.8;lamp.visible=l>0;lampOff.visible=!lamp.visible;
  moon.intensity=day?0:(l>0?8:26);hemi.intensity=day?.9:(l>0?.14:.4);hemi.color.set(day?0xfff0e0:0x3a4a7a);sun.intensity=day?2.6:0;ghost.intensity=(!day&&l<.3)?7:0;outside.material.color.set(day?0xa8c8f0:0xffffff);moonS.visible=moonH.visible=!day;
  S.fog.density=day?.01:.05;
  for(const k in C)C[k].visible=false;
  if(a=='sleep')C.aigSleep.visible=true;if(a=='wide')C.aigWide.visible=true;if(a=='sit')C.aigSit.visible=true;if(a=='hold')C.aigHold.visible=true;if(a=='up')C.aigUp.visible=true;
  if(+p.alb){C.albChest.visible=true;C.albArm.visible=true;C.albArm.scale.x=Math.min(1,.35+lt*.35)}
  if(+p.k)C.kul.visible=true;if(+p.win)C.albWin.visible=true;if(+p.corner)C.albCorner.visible=true;if(+p.hid)C.albFront.visible=true;
  if(+p.corner){C.albCorner.position.x=-2.55+Math.sin(t*31)*.006;}
  C.kulLan.visible=lanOn>0;lan.intensity=lanOn*9*(1+.08*nz(t*3,2));lanG.visible=lanOn>0;doorPiv.rotation.y=+p.open?1.35:0;
  whipP.rotation.z=+p.sw?Math.sin(t*1.6)*.22:0;}
 return {S,V,upd,sprites:[]}}

/* ======================= SET: lake at night ======================= */
function setLake(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a1430,.028);
 const skyN=skyDome([[0,'#02040c'],[.5,'#0a1430'],[.8,'#1a2a50'],[1,'#22335a']]),skyD=skyDome([[0,'#5a6a96'],[.6,'#c8a8a8'],[.85,'#e8b898'],[1,'#f0c8a0']]);S.add(skyN,skyD);
 const st=starsPts(900,380,58,.12);S.add(st);
 S.add(ridge(200,22,3,0x0a1226,-1),ridge(150,10,7,0x081022,-1));
 const water=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.MeshStandardMaterial({color:0x0c1830,roughness:.3,metalness:.35}));water.rotation.x=-Math.PI/2;water.receiveShadow=true;S.add(water);
 const shoreG=new THREE.PlaneGeometry(60,14,60,14);const sp=shoreG.attributes.position;for(let i=0;i<sp.count;i++){sp.setZ(i,fbm(sp.getX(i)*.3,sp.getY(i)*.3)*.2+(sp.getY(i)>5?-.3:0))}
 const shore=new THREE.Mesh(shoreG,new THREE.MeshStandardMaterial({map:noiseTex([62,58,48],40,10,[8,2]),roughness:.95}));shore.rotation.x=-Math.PI/2;shore.position.set(0,-.12,12);shore.receiveShadow=true;S.add(shore);
 const moonS=glowSprite('rgba(235,240,255,1)',14);moonS.position.set(70,70,-280);moonS.material.fog=false;S.add(moonS);const moonH=glowSprite('rgba(140,170,240,.3)',90);moonH.position.copy(moonS.position);moonH.material.fog=false;S.add(moonH);
 const path=new THREE.Mesh(new THREE.PlaneGeometry(5,300),new THREE.MeshBasicMaterial({map:ctex(64,512,(x,w,h)=>{for(let j=0;j<h;j+=3){const a=Math.random()*.6*(j/h);x.fillStyle=`rgba(220,232,255,${a})`;const ww=w*(.3+Math.random()*.7);x.fillRect((w-ww)/2,j,ww,2)}}),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.16}));
 path.rotation.x=-Math.PI/2;path.position.set(22,.01,-175);path.rotation.z=-.24;S.add(path);
 const ml=new THREE.DirectionalLight(0x9ab4ff,1.1);ml.position.set(40,50,-120);ml.castShadow=true;Object.assign(ml.shadow.camera,{left:-25,right:25,top:25,bottom:-25,far:300});ml.shadow.mapSize.set(2048,2048);S.add(ml);
 const hemi=new THREE.HemisphereLight(0x3a4a80,0x0a0a10,.5);S.add(hemi);
 const reedA=reedField([[-14,-3,-2,5,700,1.6,3.2],[5,16,-3,5,500,1.5,3.0],[5,12,-18,-10,350,1.4,2.8],[-6,1,-20,-15,200,1.4,2.6],[-30,-12,-40,-20,500,2,3.5],[14,26,-30,-16,350,2,3.4]],0x060a14,341);S.add(reedA);
 const mist=mists(26,.1,[-30,30,-40,4,16],.18,34);S.add(mist);
 const alb=card('albBack',2.1);alb.position.set(3.2,-.35,-13.5);alb.material.emissive=new THREE.Color(0x504830);S.add(alb);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.5,.56,48),new THREE.MeshBasicMaterial({color:0x9fb7e8,transparent:true,opacity:.35}));ring.rotation.x=-Math.PI/2;ring.position.set(3.2,.02,-13.5);S.add(ring);
 const ring2=ring.clone();ring2.material=ring.material.clone();S.add(ring2);
 const hid=card('albBack',2.0);hid.position.set(-16,-.2,-34);hid.material.color.set(0x334);S.add(hid);
 const dog=card('dog',.75);dog.position.set(-.6,.08,4.2);dog.rotation.y=.1;S.add(dog);
 const V={wide:[[-1.5,1.7,10],[2,1.0,-14],50],woman:[[1.3,1.6,-4],[3.2,1.45,-13.5],38],womanw:[[-.5,1.6,1],[3,1.2,-13.5],44],womanfull:[[1.0,1.3,-5.5],[3.2,1.0,-13.5],40],
  womanhair:[[2.7,1.85,-10.5],[3.2,1.65,-13.5],30],water:[[0,1.1,6],[3,.2,-8],46],reeds:[[-6,1.4,8],[-9,1.2,1],48],swamp:[[6,.9,7],[10,.4,-1],46],dog:[[-.2,.9,7.2],[-.6,.5,3.5],40]};
 function upd(p,t,lt){const dawn=p.t=='dawn';skyN.visible=!dawn;skyD.visible=dawn;st.visible=!dawn;moonS.visible=moonH.visible=path.visible=!dawn;
  S.fog.color.set(dawn?0x8a90a8:0x0a1430);S.fog.density=dawn?.02:.028;hemi.color.set(dawn?0xe8c8b0:0x3a4a80);hemi.intensity=dawn?1.4:.5;ml.intensity=dawn?.6:1.1;water.material.color.set(dawn?0x7a809a:0x0c1830);
  reedA.material.color.set(dawn?0x2a2a24:0x060a14);
  alb.visible=!!+p.w;ring.visible=ring2.visible=alb.visible;const rs=(t*.35)%1,rs2=(t*.35+.5)%1;ring.scale.setScalar(.6+rs*2.2);ring.material.opacity=.4*(1-rs);ring2.scale.setScalar(.6+rs2*2.2);ring2.material.opacity=.4*(1-rs2);
  hid.visible=!+p.w&&!dawn&&!!+p.hid;dog.visible=!!+p.dog;reedA.userData.upd(t);mist.userData.upd(t)}
 return {S,V,upd}}

/* ======================= SET: the clay house, 1962 ======================= */
function setHouse(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x16244a,.012);
 const skies={day:[[0,'#5a86b8'],[.8,'#a8c0d8'],[1,'#d8d2b8']],dusk:[[0,'#1c2042'],[.6,'#5a3a52'],[.85,'#c27a5a'],[1,'#e0a070']],night:[[0,'#02040c'],[.7,'#0a1430'],[1,'#16244a']],morn:[[0,'#7088b0'],[.7,'#c0b8c0'],[1,'#e8d6c0']]};
 const domes={};for(const k in skies){domes[k]=skyDome(skies[k]);S.add(domes[k])}
 const st=starsPts(700,380,37,.15);S.add(st);
 const hills=ridge(220,16,11,0x0a1226,-1);S.add(hills);
 const gG=new THREE.PlaneGeometry(200,200,100,100);const gp=gG.attributes.position;for(let i=0;i<gp.count;i++)gp.setZ(i,fbm(gp.getX(i)*.08,gp.getY(i)*.08)*.6-.3);
 const ground=new THREE.Mesh(gG,new THREE.MeshStandardMaterial({map:noiseTex([128,112,82],60,12,[30,30]),roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;S.add(ground);
 const lake=new THREE.Mesh(new THREE.PlaneGeometry(300,40),new THREE.MeshStandardMaterial({color:0x1a2c50,roughness:.2,metalness:.5}));lake.rotation.x=-Math.PI/2;lake.position.set(0,.05,-48);S.add(lake);
 // house
 const clay=noiseTex([201,167,122],60,14,[2,1]);const H=new THREE.Group();
 const body=new THREE.Mesh(new THREE.BoxGeometry(7,2.8,4.5),new THREE.MeshStandardMaterial({map:clay,roughness:1}));body.position.y=1.4;body.castShadow=body.receiveShadow=true;H.add(body);
 H.add(at(box(7.6,.22,5.1,0x7a5a36),0,2.9,0));for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.5,8),new THREE.MeshStandardMaterial({color:0x5a3e22}));b.rotation.x=Math.PI/2;b.position.set(-3.3+i*.73,2.72,2.4);b.castShadow=true;H.add(b)}
 H.add(at(box(1.0,1.95,.08,0x5a3a22),1.7,.98,2.27));H.add(at(box(1.15,.1,.12,0x3a2414),1.7,2.0,2.27));
 const winM=new THREE.MeshStandardMaterial({color:0x2a3a52,emissive:0xffa040,emissiveIntensity:0});const win=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.8),winM);win.position.set(-1.3,1.55,2.26);H.add(win);
 [[-1.3,1.95,1.15,.1],[-1.3,1.15,1.15,.1],[-1.85,1.55,.1,.9],[-.75,1.55,.1,.9],[-1.3,1.55,.06,.8],[-1.3,1.55,1.0,.06]].forEach(([x,y,w,h])=>H.add(at(box(w,h,.1,0x4a2e1a),x,y,2.28)));
 H.add(at(box(8,.25,1.0,0x6a5236),0,.06,2.8));
 S.add(H);
 const winL=new THREE.PointLight(0xff9a40,0,14,1.4);winL.position.set(-1.3,1.5,3.0);S.add(winL);const winG=glowSprite('rgba(255,160,70,.8)',3);winG.position.set(-1.3,1.55,2.35);S.add(winG);
 // fence
 for(let i=0;i<9;i++)S.add(at(box(.1,1.1,.1,0x3a2a1a),4.2+i*.7,.55,3.4));S.add(at(box(6,.07,.07,0x3a2a1a),7.0,.9,3.4));S.add(at(box(6,.07,.07,0x3a2a1a),7.0,.5,3.4));
 // far houses
 const far=[];[[-40,-30],[-25,-36],[30,-34],[48,-28]].forEach(([x,z],i)=>{const g=new THREE.Group();g.add(at(box(5,2.4,4,0x8a7556),0,1.2,0));g.add(at(box(5.4,.2,4.4,0x5a4a36),0,2.5,0));
  const w=new THREE.Mesh(new THREE.PlaneGeometry(.7,.5),new THREE.MeshBasicMaterial({color:0xffb35a}));w.position.set(0,1.3,2.01);g.add(w);g.userData.w=w;g.position.set(x,0,z);g.rotation.y=(i-1.5)*.15;S.add(g);far.push(g)});
 const reedH=reedField([[-16,-5,0,8,500,1.2,2.2],[10,20,-2,7,350,1.2,2.0],[-30,30,-28,-24,600,1.2,2.4]],0x2a2a1a,371);S.add(reedH);
 const moonS=glowSprite('rgba(235,240,255,1)',10);moonS.position.set(-120,90,-260);moonS.material.fog=false;S.add(moonS);
 const sun=new THREE.DirectionalLight(0xfff0d0,2.5);sun.position.set(-30,40,40);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:200});sun.shadow.mapSize.set(2048,2048);S.add(sun);
 const hemi=new THREE.HemisphereLight(0xa8c0e0,0x5a4a30,.8);S.add(hemi);
 const boy=card('boy',1.25);boy.position.set(2.6,0,5.0);S.add(boy);const boyL=new THREE.PointLight(0xffb060,0,10,1.3);boyL.position.set(3.0,.9,5.2);boyL.castShadow=true;boyL.shadow.mapSize.set(1024,1024);S.add(boyL);
 const boyG=glowSprite('rgba(255,190,110,.9)',1.2);boyG.position.set(2.95,.86,5.1);S.add(boyG);
 const hid=card('albFront',2.0);hid.position.set(13,0,-6);hid.material.color.set(0x667);S.add(hid);
 const V={wide:[[-3,2.2,17],[0,1.6,0],46],house:[[-1.5,1.9,12],[0,1.5,0],44],door:[[2.6,1.5,7.5],[1.7,1.1,2.2],34],boy:[[1.2,1.4,9.5],[2.6,.8,5],36],village:[[1,2,10],[30,1.5,-34],40],far:[[-6,2,16],[12,1,-6],40]};
 function upd(p,t,lt){const k=p.t||'day';for(const d in domes)domes[d].visible=d==k;const dark=k=='night',lit=dark||k=='dusk';
  st.visible=dark;moonS.visible=dark;hills.material.color.set(dark?0x0a1226:k=='dusk'?0x3a2a3a:0x6f7f96);
  S.fog.color.set({day:0xb8c8d8,dusk:0x5a3a4a,night:0x0a1430,morn:0xc8c0c8}[k]);S.fog.density=dark?.018:.008;
  sun.intensity={day:2.6,dusk:1.0,night:.35,morn:1.4}[k];sun.color.set({day:0xfff0d0,dusk:0xff9a60,night:0x8aa6ff,morn:0xffe0c0}[k]);
  sun.position.set(...{day:[-30,40,40],dusk:[-60,8,-20],night:[-40,40,-60],morn:[50,15,30]}[k]);
  hemi.intensity={day:.9,dusk:.45,night:.18,morn:.8}[k];hemi.color.set(dark?0x3a4a80:0xa8c0e0);
  winM.emissiveIntensity=lit?1.4:0;winL.intensity=lit?4:0;winG.visible=lit;far.forEach((g,i)=>g.userData.w.visible=dark&&i!=1);
  reedH.material.color.set(dark?0x060a14:k=='dusk'?0x1a1612:0x5a5a36);reedH.userData.upd(t);
  boy.visible=!!+p.boy;boyL.intensity=+p.boy?7*(1+.1*nz(t*3,1)):0;boyG.visible=boy.visible;hid.visible=dark&&!!+p.hid;}
 return {S,V,upd}}

/* ======================= SET: modern Almaty flat ======================= */
function setModern(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x05070e,.06);
 const wm=new THREE.MeshStandardMaterial({color:0x2a3048,roughness:1});
 const wall=(w,h,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),wm);m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;S.add(m)};
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(7,6),new THREE.MeshStandardMaterial({map:planks([4,4]),roughness:.6,color:0x8890a0}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 wall(7,2.8,0,1.4,3,Math.PI);wall(6,2.8,-3.5,1.4,0,Math.PI/2);wall(6,2.8,3.5,1.4,0,-Math.PI/2);
 const ce=new THREE.Mesh(new THREE.PlaneGeometry(7,6),wm);ce.rotation.x=Math.PI/2;ce.position.y=2.8;S.add(ce);
 // back wall with big window x[0,3] y[.5,2.5]
 wall(3.5,2.8,-1.75,1.4,-3,0);wall(.5,2.8,3.25,1.4,-3,0);wall(3,.5,1.5,.25,-3,0);wall(3,.3,1.5,2.65,-3,0);
 const city=ctex(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#050816');g.addColorStop(1,'#1a2246');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#141c38';x.beginPath();x.moveTo(0,260);[[120,180],[260,220],[420,120],[560,200],[700,150],[860,190],[1024,160]].forEach(([a,b])=>x.lineTo(a,b));x.lineTo(1024,330);x.lineTo(0,330);x.fill();
  const r=R(55);for(let i=0;i<18;i++){const bx=r()*w,bw=40+r()*70,bh=90+r()*180;x.fillStyle='#080c1a';x.fillRect(bx,h-bh,bw,bh);for(let j=0;j<40;j++)if(r()<.5){x.fillStyle=r()<.7?'rgba(255,200,112,.8)':'rgba(188,214,255,.8)';x.fillRect(bx+4+r()*(bw-10),h-bh+6+r()*(bh-12),5,4)}}});
 const cityM=new THREE.Mesh(new THREE.PlaneGeometry(9,4.5),new THREE.MeshBasicMaterial({map:city,fog:false}));cityM.position.set(1.5,1.6,-7);S.add(cityM);
 [[1.5,.5,3.1,.08],[1.5,2.5,3.1,.08],[0,1.5,.08,2.08],[3,1.5,.08,2.08],[1.5,1.5,.05,2.0]].forEach(([x,y,w,h])=>S.add(at(box(w,h,.1,0x05070e),x,y,-3)));
 const curt=box(.5,2.4,.08,0x1a2036);curt.position.set(-.25,1.35,-2.9);S.add(curt);
 const cityL=new THREE.SpotLight(0x8aa6ff,10,16,.6,.5,1);cityL.position.set(1.5,2.2,-6);cityL.target.position.set(-.8,.4,0);cityL.castShadow=true;cityL.shadow.mapSize.set(1024,1024);S.add(cityL,cityL.target);
 // bed
 S.add(at(box(2.4,.4,1.7,0x1c2236),-1.9,.2,-1.9));S.add(at(box(2.3,.2,1.6,0x3a4466),-1.9,.5,-1.9));S.add(at(box(1.6,.12,1.62,0x2e3858),-1.5,.65,-1.85));
 const dana=card('dana',.38);dana.position.set(-2.75,.6,-1.85);dana.rotation.x=-.8;S.add(dana);
 S.add(at(box(.5,.5,.45,0x120e0c),-.3,.25,-2.6));const ph=new THREE.Mesh(new THREE.PlaneGeometry(.08,.15),new THREE.MeshBasicMaterial({color:0xbcd6ff}));ph.rotation.x=-Math.PI/2;ph.position.set(-.3,.51,-2.6);S.add(ph);
 const phL=new THREE.PointLight(0x9ec4ff,1.5,4,1.5);phL.position.set(-.3,.7,-2.5);S.add(phL);
 const fig=card('albFront',1.95,{em:0x060806});fig.position.set(-3.1,0,-.3);fig.rotation.y=Math.PI/2-.35;S.add(fig);
 const hemi=new THREE.HemisphereLight(0x3a4a7a,0x05050a,.5);S.add(hemi);
 const V={wide:[[1.6,1.6,2.6],[-1.2,.8,-2],52],window:[[0,1.5,.8],[1.5,1.6,-3],44],bed:[[-.6,1.4,.2],[-2.3,.6,-1.9],42],corner:[[.9,1.5,1.4],[-3.1,1.2,-.3],44],fig:[[-1.2,1.65,.3],[-3.1,1.65,-.3],34],dark:[[1.2,1.3,1.8],[-3.3,1.0,-1.8],46]};
 function upd(p,t,lt){fig.visible=!!+p.fig;fig.material.opacity=1;phL.intensity=+p.ph?3:1.2;fig.position.x=-3.1+(+p.near?.9:0)}
 return {S,V,upd}}

/* ======================= SET: graves at dusk ======================= */
function setGraves(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x5a3a4a,.02);
 S.add(skyDome([[0,'#2b2f52'],[.7,'#b87060'],[1,'#e6a070']]));S.add(ridge(200,14,21,0x3a2a3a,-1));
 const gG=new THREE.PlaneGeometry(200,200,80,80);const gp=gG.attributes.position;for(let i=0;i<gp.count;i++)gp.setZ(i,fbm(gp.getX(i)*.1,gp.getY(i)*.1)*.5-.25);
 const g=new THREE.Mesh(gG,new THREE.MeshStandardMaterial({color:0x3a2838,roughness:1}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;S.add(g);
 const g1=card('grave',1.3,{em:0x101010});g1.position.set(-.9,0,0);const g2=card('grave',1.15,{em:0x101010});g2.position.set(.9,0,.3);S.add(g1,g2);
 for(let i=0;i<6;i++){const m=card('grave',.8+R(i)()*.6);m.position.set(-14+i*5.5,0,-12-R(i+9)()*8);m.material.color.set(0x8a7a80);S.add(m)}
 const reeds=reedField([[-10,10,-3,3,500,.25,.6]],0x1a1018,57);S.add(reeds);
 const moon=glowSprite('rgba(240,224,192,1)',8);moon.position.set(-60,60,-200);moon.material.fog=false;S.add(moon);
 const sun=new THREE.DirectionalLight(0xff9a70,1.2);sun.position.set(10,6,-40);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15});S.add(sun);
 S.add(new THREE.HemisphereLight(0xb88080,0x201018,.6));
 const V={wide:[[0,1.4,8],[0,.7,0],44],one:[[-.4,.9,3],[-.9,.7,0],38]};
 function upd(p,t){reeds.userData.upd(t)}return {S,V,upd}}

/* ======================= world ======================= */
export async function makeWorld(canvas){
 const r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});r.setSize(1920,1080,false);r.setPixelRatio(1);
 r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.outputColorSpace=THREE.SRGBColorSpace;
 await loadSprites(['albBack','albFront','albWin','albChest','albArm','albCorner','aigSleep','aigWide','aigSit','aigHold','aigUp','kul','kulLan','boy','dog','besik','whip','lamp','lampOff','carpet','dana','grave']);
 const sets={room:setRoom(),lake:setLake(),house:setHouse(),modern:setModern(),graves:setGraves()};
 const cam=new THREE.PerspectiveCamera(45,16/9,.05,900);
 // spec: {set, view, p:{...}, k (push factor), dx (lateral drift), seed}; T = global time, lt = local, pr = 0..1
 function render(spec,T,lt,pr){const st=sets[spec.set];const v=st.V[spec.view]||st.V.wide;const p=spec.p||{};
  st.upd(p,T,lt);
  const pos=V(...v[0]),look=V(...v[1]);const dir=look.clone().sub(pos);const e=pr<.5?2*pr*pr:1-Math.pow(-2*pr+2,2)/2;
  const k=spec.k??.12,side=new THREE.Vector3().crossVectors(dir,V(0,1,0)).normalize();
  pos.addScaledVector(dir,k*(spec.rev?1-e:e));pos.addScaledVector(side,(spec.dx||0)*(e-.5));
  const hh=.012*(spec.hand??1);pos.x+=nz(T*.6,1)*hh;pos.y+=nz(T*.5,2)*hh;look.x+=nz(T*.4,3)*hh*2;look.y+=nz(T*.45,4)*hh*2;
  cam.fov=v[2]*(spec.zoom||1);cam.position.copy(pos);cam.lookAt(look);cam.updateProjectionMatrix();
  r.render(st.S,cam)}
 return {render,sets}}
