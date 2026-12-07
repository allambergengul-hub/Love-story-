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


/* ---------- shared winter pieces ---------- */
function snowGround(size,seg,flat,amp=1){const g=new THREE.PlaneGeometry(size,size,seg,seg);g.rotateX(-Math.PI/2);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),d=Math.hypot(x,z);let h=(fbm(x*.08,z*.08)*1.6+fbm(x*.5,z*.5)*.18-.9)*amp;if(d<flat)h*=Math.max(0,(d-flat*.55)/(flat*.45));p.setY(i,h)}
 g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0xdfe6f4,roughness:.92}));m.receiveShadow=true;return m}
const FLAKE=()=>glowTex('rgba(255,255,255,1)');
function snowfall(n,size,spread,h,center=[0,0,0]){const geo=new THREE.BufferGeometry(),a=new Float32Array(n*3),rr=R(n);
 for(let i=0;i<n;i++){a[i*3]=(rr()-.5)*spread;a[i*3+1]=rr()*h;a[i*3+2]=(rr()-.5)*spread}
 geo.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.Points(geo,new THREE.PointsMaterial({size,map:FLAKE(),transparent:true,depthWrite:false,opacity:.85,color:0xe8eeff}));
 const base=a.slice();m.position.set(...center);
 m.userData.upd=(t,sp,wind)=>{const b=geo.attributes.position.array;for(let i=0;i<b.length;i+=3){b[i]=((base[i]+t*wind+Math.sin(t*1.3+i)*.15)%spread+spread*1.5)%spread-spread/2;b[i+1]=((base[i+1]-t*sp)%h+h)%h;}geo.attributes.position.needsUpdate=true};return m}
function hillsRing(r,col,seed){const g=new THREE.Group(),rr=R(seed),m=new THREE.MeshStandardMaterial({color:col,roughness:1});
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2+rr()*.2,h=new THREE.Mesh(new THREE.SphereGeometry(18+rr()*16,24,12,0,Math.PI*2,0,Math.PI/2),m);h.scale.y=.16+rr()*.1;h.position.set(Math.cos(a)*r,-1,Math.sin(a)*r);g.add(h)}return g}
function makeYurt(doorLit=true){const y=new THREE.Group(),felt=new THREE.MeshStandardMaterial({color:0xa8a4ac,roughness:1});
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(4,4,1.9,96,1,true,0.14,Math.PI*2-0.28),felt);wall.position.y=.95;wall.castShadow=wall.receiveShadow=true;y.add(wall);
 const pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(new THREE.Vector2(4*(1-t)*(1+.08*Math.sin(t*Math.PI))+0.35*t,1.9+2.0*Math.sin(t*Math.PI/2)*(1-t*.08)))}
 const dome=new THREE.Mesh(new THREE.LatheGeometry(pts,64),new THREE.MeshStandardMaterial({color:0xb4b0ba,roughness:1,side:THREE.DoubleSide}));dome.castShadow=dome.receiveShadow=true;y.add(dome);
 y.add(new THREE.Mesh(new THREE.LatheGeometry(pts.slice(10).map(v=>new THREE.Vector2(v.x+.03,v.y+.04)),64),new THREE.MeshStandardMaterial({color:0xeef2fa,roughness:.9})));
 for(const [h,c] of [[1.55,0xa02a1e],[1.1,0x2a2420],[.45,0x2a2420]]){const b=new THREE.Mesh(new THREE.TorusGeometry(4.02,.05,8,96),new THREE.MeshStandardMaterial({color:c,roughness:.8}));b.rotation.x=Math.PI/2;b.position.y=h;y.add(b)}
 const back=new THREE.Mesh(new THREE.PlaneGeometry(6,1.8),new THREE.MeshStandardMaterial({color:0,emissive:0xff9a40,emissiveIntensity:1.6}));back.position.set(0,.9,-2);y.add(back);
 for(const [w,h,x,yy] of [[.12,1.75,-.56,.87],[.12,1.75,.56,.87],[1.24,.12,0,1.68]]){const f=box(w,h,.12,0x3a2414);f.position.set(x,yy,4.06);y.add(f)}
 return y}
/* seven-headed shadow caster (invisible, only casts shadow) */
function caster(){const ghost=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});const g=new THREE.Group();
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.16,.28,1.0,16),ghost);body.position.y=.5;g.add(body);
 const mh=new THREE.Mesh(new THREE.SphereGeometry(.15,16,12),ghost);mh.position.y=1.12;g.add(mh);g.userData.heads=[];
 for(let k=-3;k<=3;k++){if(!k)continue;const piv=new THREE.Group();piv.position.set(0,1.0,0);const a=k*.32;piv.rotation.z=-a;
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.035,.05,.62,8),ghost);neck.position.y=.31;piv.add(neck);
  const hd=new THREE.Mesh(new THREE.SphereGeometry(.15,14,10),ghost);hd.scale.set(1,1.2,1);hd.position.y=.68;piv.add(hd);
  const jaw=new THREE.Mesh(new THREE.ConeGeometry(.08,.18,8),ghost);jaw.position.set(0,.6,0);jaw.rotation.z=Math.PI/2;piv.add(jaw);
  piv.userData.a=a;piv.userData.k=k;g.add(piv);g.userData.heads.push(piv)}
 g.traverse(o=>{if(o.isMesh)o.castShadow=true});
 g.userData.set=(n,t,turn)=>{g.userData.heads.forEach(p=>{p.visible=n>=7;p.rotation.z=-p.userData.a*(1+.12*Math.sin(t*1.7+p.userData.k))+(turn?Math.sin(t*.9+p.userData.k)*.25:0);p.rotation.x=turn?Math.sin(t*1.1+p.userData.k*2)*.4:0})};
 return g}

/* ======================= SET: open steppe in winter ======================= */
function setSteppe(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x1a2440,.06);
 const skyN=skyDome([[0,'#05070f'],[.6,'#1a2440'],[1,'#2c3858']]),skyD=skyDome([[0,'#6a7c9c'],[.7,'#b8c4d8'],[1,'#dfe4ee']]);S.add(skyN,skyD);
 const gr=snowGround(240,200,6);S.add(gr);S.add(hillsRing(110,0x2a3452,9));
 const moon=new THREE.DirectionalLight(0x9ab4f0,1.0);moon.position.set(-30,40,-20);moon.castShadow=true;Object.assign(moon.shadow.camera,{left:-15,right:15,top:15,bottom:-15});moon.shadow.mapSize.set(2048,2048);S.add(moon);
 const hemi=new THREE.HemisphereLight(0x5a6a9a,0x10121a,.9);S.add(hemi);
 const kids=card('kids',1.45,{em:0x303030}),kidsRun=card('kidsRun',1.45,{em:0x303030});kids.position.set(0,0,0);kidsRun.position.set(0,0,0);S.add(kids,kidsRun);
 const far=glowSprite('rgba(255,160,70,.95)',7);far.position.set(5,1.2,-34);S.add(far);const farC=glowSprite('rgba(255,200,120,1)',.6);farC.position.copy(far.position);S.add(farC);
 const hunt=card('hunt',1.4,{em:0x101010});hunt.position.set(1.5,0,-26);S.add(hunt);
 // forest + mountain
 const forest=new THREE.Group();const rr=R(77);for(let i=0;i<70;i++){const t=card('tree',4+rr()*4,{em:0,bb:false});t.position.set(-14+rr()*28,0,-8-rr()*14);t.rotation.y=(rr()-.5)*.6;forest.add(t)}S.add(forest);
 const mtn=new THREE.Group();for(let i=0;i<9;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(3+rr()*4,8+rr()*9,5+Math.floor(rr()*3)),new THREE.MeshStandardMaterial({color:0x2a2e3a,roughness:.9,flatShading:true}));
  c.position.set(-16+i*4,3,-16-rr()*6);c.rotation.y=rr()*3;c.castShadow=true;mtn.add(c);const cap=new THREE.Mesh(new THREE.ConeGeometry(1.2,2.2,5),new THREE.MeshStandardMaterial({color:0xdfe6f4,flatShading:true}));cap.position.set(c.position.x,c.position.y+c.geometry.parameters.height/2-.9,c.position.z);mtn.add(cap)}S.add(mtn);
 // road + truck
 const road=new THREE.Mesh(new THREE.PlaneGeometry(7,400),new THREE.MeshStandardMaterial({color:0x3a3e48,roughness:.7}));road.rotation.x=-Math.PI/2;road.position.set(4,.02,-150);road.receiveShadow=true;S.add(road);
 const poles=new THREE.Group();for(let i=0;i<20;i++){const p=box(.12,6,.12,0x1a1a1a);p.position.set(9,3,8-i*18);poles.add(p)}S.add(poles);
 const truck=card('truck',2.6,{em:0x101010,bb:false});truck.position.set(3.2,0,2);truck.rotation.y=-Math.PI/2;S.add(truck);
 const head=new THREE.SpotLight(0xfff0d0,0,80,.35,.5,1);head.position.set(3.2,1.2,-.5);head.target.position.set(3.6,0,-40);S.add(head,head.target);
 // tracks behind the children
 const tracks=new THREE.Group();for(let i=0;i<40;i++){const d=new THREE.Mesh(new THREE.CircleGeometry(.12,10),new THREE.MeshBasicMaterial({color:0x8a96b0,transparent:true,opacity:.55}));d.rotation.x=-Math.PI/2;d.position.set((i%2?.18:-.18)+Math.sin(i*.3)*.6,.03,1+i*.7);tracks.add(d)}S.add(tracks);
 const sn1=snowfall(9000,.08,50,14),sn2=snowfall(1400,.28,24,10);S.add(sn1,sn2);
 const V={wide:[[3,2.4,14],[0,.8,0],46,'tr'],storm:[[-2,1.6,8],[0,1,-2],50,'tl'],kids:[[1.2,1.3,4.2],[0,.9,0],38,'tr'],light:[[-2.6,1.6,6],[4,1.0,-34],42,'tl'],
  back:[[0,1.2,-3],[0,.6,20],48,'top'],forest:[[0,1.4,6],[0,2,-12],52,'top'],mountain:[[0,1.2,8],[0,5,-18],52,'bl'],road:[[2.2,1.6,8],[4,1,-30],48,'tl']};
 function upd(p,t,lt,view){const day=!!+p.day,storm=!day||view=='storm';skyN.visible=!day;skyD.visible=day;
  S.fog.color.set(day?0xb8c2d4:0x1a2440);S.fog.density=day?(view=='kids'?.03:.012):(view=='light'?.035:.06);if(view=='road')S.fog.density=.03;
  moon.intensity=day?1.6:.9;moon.color.set(day?0xfff4e0:0x9ab4f0);hemi.intensity=day?1.4:.9;
  kids.visible=!!+p.kids&&!+p.run;kidsRun.visible=!!+p.run;
  if(+p.run){kidsRun.position.z=-lt*.9}
  far.visible=farC.visible=view=='light'||view=='storm'&&!day;far.material.opacity=.7+.2*nz(t*3,2);
  hunt.visible=!!+p.hunt;if(hunt.visible){hunt.position.z=(view=='back'?16-lt*2.5:-10+lt*.6);hunt.position.x=view=='mountain'?-1:1.5;hunt.position.y=view=='mountain'?9:0;if(view=='mountain')hunt.position.z=-17}
  forest.visible=view=='forest';mtn.visible=view=='mountain';road.visible=poles.visible=truck.visible=view=='road';head.intensity=view=='road'?30:0;
  tracks.visible=view=='back'||view=='kids';
  const w=day&&view!='storm'?.4:(view=='storm'?5:2.5);sn1.userData.upd(t,day?.8:2.2,w);sn2.userData.upd(t,day?1:3,w*1.2);sn1.position.set(...(view=='back'?[0,0,8]:[0,0,0]));sn2.position.copy(sn1.position)}
 return {S,V,upd}}

/* ======================= SET: the yurt in the snow ======================= */
function setYurt(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x101a30,.045);
 S.add(skyDome([[0,'#05070f'],[.6,'#121c34'],[1,'#22304e']]));S.add(snowGround(220,240,9));S.add(hillsRing(90,0x1a2440,3));
 const y=makeYurt();S.add(y);const inside=new THREE.PointLight(0xff8a30,25,8,1.2);inside.position.set(0,1.0,1.0);S.add(inside);
 const doorL=new THREE.SpotLight(0xff8a30,38,45,Math.PI/3,.55,1.0);doorL.position.set(0,1.5,1.9);doorL.target.position.set(0,0,10);doorL.castShadow=true;doorL.shadow.mapSize.set(2048,2048);doorL.shadow.bias=-.0004;doorL.shadow.radius=4;S.add(doorL,doorL.target);
 const cs=caster();cs.position.set(0,0,3.3);cs.scale.setScalar(.66);S.add(cs);
 const crone=card('crone',1.55,{em:0x4a3a2c,bb:false});crone.position.set(0,0,4.18);crone.castShadow=false;S.add(crone);
 const kids=card('kids',1.3,{em:0x202020});kids.position.set(2.4,0,9.6);S.add(kids);
 const moon=new THREE.DirectionalLight(0x9ab4f0,1.1);moon.position.set(-30,40,-20);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-20,right:20,top:20,bottom:-20});S.add(moon);
 S.add(new THREE.HemisphereLight(0x4a5a90,0x0a0c14,.8));
 const glow=glowSprite('rgba(255,170,80,.9)',5);glow.position.set(0,1,4.3);S.add(glow);
 const road=new THREE.Mesh(new THREE.PlaneGeometry(400,7),new THREE.MeshStandardMaterial({color:0x3a3e48,roughness:.7}));road.rotation.x=-Math.PI/2;road.position.set(0,.05,16);S.add(road);
 const sn1=snowfall(9000,.09,60,14,[0,0,6]),sn2=snowfall(900,.35,30,10,[0,0,10]);S.add(sn1,sn2);
 const V={far:[[-6,2.2,30],[0,1.6,0],34,'tl'],door:[[1.6,1.4,10],[0,1.0,4],30,'tr'],shadow:[[3.5,2.6,13],[0,0,6.5],44,'tl'],mid:[[2.2,1.35,16],[0,1.5,0],38,'tl']};
 function upd(p,t,lt,view){const sh=+p.sh||0;cs.visible=sh>0;cs.userData.set(sh,t,0);crone.castShadow=sh==0;crone.visible=!!+p.crone;
  kids.visible=!!+p.kids;road.visible=!!+p.road;
  doorL.intensity=38+Math.sin(t*9)*2+Math.sin(t*23)*1.5;glow.material.opacity=.85+Math.sin(t*7)*.08;
  sn1.userData.upd(t,1.1,1.6);sn2.userData.upd(t,1.6,2)}
 return {S,V,upd}}

/* ======================= SET: inside the crone's yurt ======================= */
function setInside(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a0604,.06);
 const R0=4;
 const lat=ctex(512,256,(x,w,h)=>{x.fillStyle='#6a5a48';x.fillRect(0,0,w,h);x.strokeStyle='#c89a5a';x.lineWidth=7;for(let i=-10;i<20;i++){x.beginPath();x.moveTo(i*40,0);x.lineTo(i*40+h,h);x.stroke();x.beginPath();x.moveTo(i*40,h);x.lineTo(i*40+h,0);x.stroke()}},[8,1]);
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(R0,R0,1.9,96,1,true),new THREE.MeshStandardMaterial({map:lat,roughness:1,side:THREE.BackSide}));wall.position.y=.95;wall.receiveShadow=true;S.add(wall);
 const roofM=new THREE.MeshStandardMaterial({color:0x8a7a68,roughness:1,side:THREE.BackSide});const pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(new THREE.Vector2(R0*(1-t)+.5*t,1.9+1.9*Math.sin(t*Math.PI/2)))}
 const roof=new THREE.Mesh(new THREE.LatheGeometry(pts,64),roofM);roof.receiveShadow=true;S.add(roof);
 for(let i=0;i<48;i++){const a=i/48*Math.PI*2,p1=new THREE.Vector3(Math.cos(a)*R0*.98,1.9,Math.sin(a)*R0*.98),p2=new THREE.Vector3(Math.cos(a)*.55,3.78,Math.sin(a)*.55);const d=p2.clone().sub(p1);
  const u=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,d.length(),5),new THREE.MeshStandardMaterial({color:0xb04a2a,roughness:.8}));u.position.copy(p1).add(p2).multiplyScalar(.5);u.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());S.add(u)}
 const shan=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,32),new THREE.MeshStandardMaterial({color:0x5a3a22}));shan.rotation.x=Math.PI/2;shan.position.y=3.8;S.add(shan);
 const hole=new THREE.Mesh(new THREE.CircleGeometry(.52,32),new THREE.MeshBasicMaterial({color:0x0a1020}));hole.rotation.x=Math.PI/2;hole.position.y=3.84;S.add(hole);
 const carpet=ctex(512,512,(x,w,h)=>{x.fillStyle='#6a1a16';x.fillRect(0,0,w,h);x.strokeStyle='#d8a040';x.lineWidth=8;for(let i=0;i<6;i++){x.strokeRect(30+i*36,30+i*36,w-60-i*72,h-60-i*72)}
  x.fillStyle='#2a3a6a';for(let i=0;i<8;i++){x.beginPath();x.arc(w/2+Math.cos(i)*150,h/2+Math.sin(i)*150,20,0,7);x.fill()}});
 const fl=new THREE.Mesh(new THREE.CircleGeometry(R0,64),new THREE.MeshStandardMaterial({map:carpet,roughness:1}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 // chests along the back wall
 for(const a of [-2.2,-1.8,-1.35]){const c=box(.9,.55,.5,0x8a3a1e);c.position.set(Math.cos(a)*3.5,.28,Math.sin(a)*3.5);c.rotation.y=-a+Math.PI/2;S.add(c)}
 // hearth + cauldron
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.45,.1,8,16),new THREE.MeshStandardMaterial({color:0x3a3634,roughness:1}));ring.rotation.x=Math.PI/2;ring.position.y=.08;S.add(ring);
 const kaz=new THREE.Mesh(new THREE.SphereGeometry(.42,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.5,metalness:.6}));kaz.position.y=.75;kaz.castShadow=true;S.add(kaz);
 const chain=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,3.0,5),new THREE.MeshStandardMaterial({color:0x222222}));chain.position.set(0,2.3,0);S.add(chain);
 const fire=new THREE.PointLight(0xff7a2a,14,14,1.3);fire.position.set(.3,.9,.1);fire.castShadow=true;fire.shadow.mapSize.set(1024,1024);fire.shadow.bias=-.003;fire.shadow.radius=3;S.add(fire);
 const fg=glowSprite('rgba(255,150,50,.95)',1.2);fg.position.set(0,.3,0);S.add(fg);const fg2=glowSprite('rgba(255,110,40,.35)',4);fg2.position.set(0,.4,0);S.add(fg2);
 const flames=[];for(let i=0;i<7;i++){const f=glowSprite('rgba(255,200,90,1)',.3);f.position.set((i-3)*.07,.25,Math.sin(i)*.08);S.add(f);flames.push(f)}
 S.add(new THREE.HemisphereLight(0x2a2030,0x100806,.25));
 const door=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.6),new THREE.MeshStandardMaterial({color:0x7a2a1e,roughness:1}));door.position.set(0,.8,R0-.02);door.rotation.y=Math.PI;S.add(door);
 const doorOpen=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.6),new THREE.MeshBasicMaterial({color:0x1a2440}));doorOpen.position.set(0,.8,R0-.03);doorOpen.rotation.y=Math.PI;S.add(doorOpen);
 // characters: crone sits west of the fire, kids east; the wall behind the crone gets her shadow
 const crone=card('croneSit',1.15,{em:0x140e0a});crone.position.set(-1.3,0,.1);crone.castShadow=false;S.add(crone);
 const cs=caster();cs.position.set(-1.3,0,.1);cs.scale.setScalar(.95);cs.rotation.y=Math.PI/2;S.add(cs);
 const kids=card('kidsIn',.95,{em:0x202020});kids.position.set(1.5,0,.5);S.add(kids);
 const sev=card('seven',2.2,{em:0x080808});sev.position.set(-.2,0,2.2);S.add(sev);
 const V={wide:[[2.6,1.7,3.0],[-1,1,-1],60,'top'],fire:[[.9,.9,1.4],[0,.55,0],44,'tl'],kids:[[2.0,1.1,2.5],[1.5,.5,.4],40,'tl'],crone:[[.2,1.1,1.6],[-1.3,.9,.1],38,'tr'],
  wall:[[1.6,1.1,1.0],[-4,2.3,.1],62,'br'],door:[[-1.5,1.4,-2.2],[0,.9,4],56,'top'],up:[[0,1.2,0],[0,3.8,.01],70,'bl']};
 function upd(p,t,lt,view){const low=+p.low?.6:1;const fl=1+.12*nz(t*3,1)+.08*Math.sin(t*17);fire.intensity=14*low*fl;fg.material.opacity=Math.min(1,low*fl);fg2.material.opacity=.6*low;
  flames.forEach((f,i)=>{const ph=(t*1.5+i/7)%1;f.position.y=.2+ph*.5*low;f.material.opacity=(1-ph)*low;f.scale.setScalar(.35*(1-ph*.6))});
  fire.color.set(+p.low?0xff5a1a:0xff7a2a);
  crone.visible=!!+p.crone;const sh=+p.sh||0;cs.visible=crone.visible&&sh>0;cs.userData.set(sh,t,+p.turn);crone.castShadow=crone.visible&&sh==0;
  kids.visible=!!+p.kids;sev.visible=view=='door'&&sh>=7;doorOpen.visible=view=='door';door.visible=!doorOpen.visible}
 return {S,V,upd}}

/* ======================= SET: the family's winter camp ======================= */
function setHome(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0xb8c8d8,.01);
 const skies={day:[[0,'#5a7ab0'],[.8,'#b8c8dc'],[1,'#e8ecf2']],dusk:[[0,'#1c2042'],[.6,'#5a3a52'],[.85,'#c27a5a'],[1,'#e0a070']],night:[[0,'#02040c'],[.7,'#0a1430'],[1,'#16244a']],morn:[[0,'#7088b0'],[.7,'#e0b8a8'],[1,'#f8d8b0']]};
 const domes={};for(const k in skies){domes[k]=skyDome(skies[k]);S.add(domes[k])}const st=starsPts(600,380,7,.15);S.add(st);
 S.add(snowGround(200,120,10,.7));S.add(hillsRing(100,0x8a96b0,5));
 const clay=noiseTex([180,150,112],60,14,[2,1]);const H=new THREE.Group();
 const body=new THREE.Mesh(new THREE.BoxGeometry(8,2.4,4.5),new THREE.MeshStandardMaterial({map:clay,roughness:1}));body.position.y=1.2;body.castShadow=body.receiveShadow=true;H.add(body);
 const rf=box(8.6,.5,5.1,0xeef2fa);rf.position.y=2.6;H.add(rf);H.add(at(box(1.0,1.8,.08,0x5a3a22),2,.9,2.27));
 const winM=new THREE.MeshStandardMaterial({color:0x2a3a52,emissive:0xffa040,emissiveIntensity:0});const win=new THREE.Mesh(new THREE.PlaneGeometry(.8,.6),winM);win.position.set(-1.5,1.4,2.26);H.add(win);
 const chim=box(.5,1.0,.5,0x8a7a68);chim.position.set(-2.8,3.2,-.5);H.add(chim);S.add(H);
 const smoke=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:mistTex(),color:0xd8dce4,transparent:true,depthWrite:false,opacity:.5}));S.add(s);smoke.push(s)}
 for(let i=0;i<8;i++)S.add(at(box(.12,1.2,.12,0x3a2a1a),4.6+i*.8,.6,3.4));S.add(at(box(6,.07,.07,0x3a2a1a),7.4,.9,3.4));
 const hay=new THREE.Mesh(new THREE.SphereGeometry(1.6,16,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xa08a50,roughness:1}));hay.position.set(-6.5,0,1);hay.scale.y=1.3;hay.castShadow=true;S.add(hay);
 const sun=new THREE.DirectionalLight(0xfff0d0,2.5);sun.position.set(-30,40,40);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20});sun.shadow.mapSize.set(2048,2048);S.add(sun);
 const hemi=new THREE.HemisphereLight(0xa8c0e0,0x8a8a90,.8);S.add(hemi);
 const winL=new THREE.PointLight(0xff9a40,0,10,1.4);winL.position.set(-1.5,1.4,3.0);S.add(winL);
 // interior (placed away from the house): lamp-lit room, grandmother and the children
 const I=new THREE.Group();I.position.set(200,0,0);const wm=new THREE.MeshStandardMaterial({map:noiseTex([150,124,96],60,20,[2,1]),roughness:1,side:THREE.BackSide});
 const room=new THREE.Mesh(new THREE.BoxGeometry(6,2.6,5),wm);room.position.y=1.3;room.receiveShadow=true;I.add(room);
 const rug=new THREE.Mesh(new THREE.PlaneGeometry(4,3),new THREE.MeshStandardMaterial({map:ctex(256,256,(x,w,h)=>{x.fillStyle='#7a2a1e';x.fillRect(0,0,w,h);x.strokeStyle='#e0b040';x.lineWidth=6;x.strokeRect(14,14,w-28,h-28);x.strokeRect(40,40,w-80,h-80)})}));rug.rotation.x=-Math.PI/2;rug.position.set(0,.01,-.5);rug.receiveShadow=true;I.add(rug);
 const gran=card('granny',1.05,{em:0x202020});gran.position.set(-1.1,0,-1.0);I.add(gran);const kid=card('kidsIn',.8,{em:0x202020});kid.position.set(.9,0,-.7);I.add(kid);
 const lampL=new THREE.PointLight(0xffa050,8,9,1.4);lampL.position.set(0,1.0,-1.8);lampL.castShadow=true;lampL.shadow.mapSize.set(1024,1024);I.add(lampL);const lg=glowSprite('rgba(255,170,80,.9)',.9);lg.position.set(0,1.0,-1.9);I.add(lg);
 I.add(new THREE.HemisphereLight(0x3a3040,0x100806,.25));S.add(I);
 const V={wide:[[-4,2.2,16],[0,1.4,0],44,'tr'],door:[[3,1.6,8],[2,1,2.2],34,'tl'],inside:[[200.3,1.5,2.2],[200,.7,-1.2],52,'top']};
 function upd(p,t,lt,view){const k=p.t||'day',dark=k=='night',lit=dark||k=='dusk';for(const d in domes)domes[d].visible=d==k;st.visible=dark;
  S.fog.color.set({day:0xc8d4e2,dusk:0x6a4a5a,night:0x0a1430,morn:0xe0c8c0}[k]);S.fog.density=view=='inside'?0:(+p.snow?.03:.01);
  sun.intensity={day:2.4,dusk:.9,night:.3,morn:1.5}[k];sun.color.set({day:0xfff0d0,dusk:0xff9a60,night:0x8aa6ff,morn:0xffd0a0}[k]);sun.position.set(...{day:[-30,40,40],dusk:[-60,8,-20],night:[-40,40,-60],morn:[50,12,30]}[k]);
  hemi.intensity={day:1.0,dusk:.5,night:.2,morn:.9}[k];winM.emissiveIntensity=lit?1.4:0;winL.intensity=lit?4:0;lampL.intensity=8*(1+.06*nz(t*3,1));
  smoke.forEach((s,i)=>{const ph=(t*.08+i/smoke.length)%1;s.position.set(-2.8+ph*3+Math.sin(ph*6+i)*.3,3.8+ph*9,-.5);s.scale.set(1+ph*5,1+ph*4,1);s.material.opacity=.45*(1-ph)*(dark?.4:1)})}
 return {S,V,upd}}

/* ======================= SET: the mirror lake / river at dawn ======================= */
function setRiver(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x1a2440,.03);
 const skyN=skyDome([[0,'#05070f'],[.7,'#1a2440'],[1,'#2c3858']]),skyD=skyDome([[0,'#3a4a7a'],[.6,'#d88a6a'],[.85,'#f8c890'],[1,'#ffe8c0']]);S.add(skyN,skyD);
 const gr=snowGround(240,160,26,.6);gr.position.y=.12;S.add(gr);
 const water=new THREE.Mesh(new THREE.CircleGeometry(24,64),new THREE.MeshStandardMaterial({color:0x0c1830,roughness:.12,metalness:.7}));water.rotation.x=-Math.PI/2;water.position.set(0,.02,-14);water.scale.y=.7;S.add(water);
 const ice=new THREE.Mesh(new THREE.RingGeometry(22,25,64),new THREE.MeshStandardMaterial({color:0xc8dcf0,roughness:.3,transparent:true,opacity:.8}));ice.rotation.x=-Math.PI/2;ice.position.set(0,.04,-14);ice.scale.y=.7;S.add(ice);
 const sunS=glowSprite('rgba(255,220,160,1)',30);sunS.position.set(-40,6,-200);sunS.material.fog=false;S.add(sunS);
 const sunL=new THREE.DirectionalLight(0xffc890,0);sunL.position.set(-40,6,-60);S.add(sunL);
 const moon=new THREE.DirectionalLight(0x9ab4f0,.9);moon.position.set(30,40,-20);S.add(moon);const hemi=new THREE.HemisphereLight(0x5a6a9a,0x10121a,.8);S.add(hemi);
 const sev=card('seven',3.2,{em:0x080808}),sevD=card('sevenDrink',3.0,{em:0x080808});sev.position.set(1,0,-30);sevD.position.set(1,0,-29);S.add(sev,sevD);
 const kids=card('kids',1.4,{em:0x303030});kids.position.set(-1,0,4);S.add(kids);
 const stain=card('stain',1.0,{em:0,bb:false});stain.rotation.x=-Math.PI/2+.05;stain.position.set(1,.14,-30);stain.scale.set(4,4,1);S.add(stain);
 const sn=snowfall(3000,.08,50,12,[0,0,-5]);S.add(sn);
 const V={wide:[[-2,1.8,10],[0,.6,-14],50,'top'],bank:[[-.5,1.5,-14],[1,1.6,-30],44,'bl'],kids:[[0,1.2,7],[-1,.8,4],40,'tr']};
 function upd(p,t,lt,view){const dawn=!!+p.dawn;skyN.visible=!dawn;skyD.visible=dawn;sunS.visible=dawn;sunL.intensity=dawn?2.2:0;moon.intensity=dawn?.2:.9;hemi.color.set(dawn?0xf8d0b0:0x5a6a9a);hemi.intensity=dawn?1.2:.8;
  S.fog.color.set(dawn?0xe8c0a8:0x1a2440);S.fog.density=dawn?.012:.03;
  const c=!!+p.crone,dr=!!+p.drink;sev.visible=c&&!dr;sevD.visible=c&&dr;kids.visible=!!+p.kids;stain.visible=!!+p.stain;
  if(dr)water.scale.setScalar(1-Math.min(.35,lt*.05)),water.scale.y=.7*(1-Math.min(.35,lt*.05));else{water.scale.set(1,.7,1)}
  sn.visible=!dawn;sn.userData.upd(t,1.2,1)}
 return {S,V,upd}}
/* ======================= world ======================= */
export async function makeWorld(canvas){
 const r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});r.setSize(1920,1080,false);r.setPixelRatio(1);
 r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.outputColorSpace=THREE.SRGBColorSpace;
 await loadSprites(['kids','kidsRun','kidsIn','crone','croneSit','seven','sevenDrink','hunt','granny','stain','tree','truck']);
 const sets={steppe:setSteppe(),yurt:setYurt(),inside:setInside(),home:setHome(),river:setRiver()};
 const cam=new THREE.PerspectiveCamera(45,16/9,.05,900);
 // spec: {set, view, p:{...}, k (push factor), dx (lateral drift), seed}; T = global time, lt = local, pr = 0..1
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
