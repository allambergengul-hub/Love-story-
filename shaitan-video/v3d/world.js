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

/* ---------- whirlwind: a funnel of dust (rotating shells + particles + base cloud) ---------- */
function dustTex(){return ctex(256,512,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<260;i++){const px=Math.random()*w,py=Math.random()*h,l=30+Math.random()*120;
 x.strokeStyle=`rgba(${150+Math.random()*40},${118+Math.random()*30},${80+Math.random()*20},${.05+Math.random()*.22})`;x.lineWidth=2+Math.random()*10;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+l*.5,py-l*.2,px+l,py-l*.45);x.stroke()}},[2,1])}
function whirlwind(H,R0,R1,n,seed,col=0xa88a60){const g=new THREE.Group(),rr=R(seed);const shells=[];
 for(let k=0;k<4;k++){const t=dustTex();t.wrapS=t.wrapT=THREE.RepeatWrapping;const m=new THREE.Mesh(new THREE.CylinderGeometry(R1*(1-k*.12),R0*(1-k*.1),H,48,1,true),
  new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.55-k*.08,depthWrite:false,side:THREE.DoubleSide,color:col}));m.position.y=H/2;g.add(m);shells.push(m)}
 const p=new Float32Array(n*3),prm=[];for(let i=0;i<n;i++){const y=Math.pow(rr(),1.4)*H;prm.push([rr()*6.28,y,.7+rr()*.6,.6+rr()*.8])}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(p,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0xc8a878,map:glowTex('rgba(255,240,210,1)'),size:.09+.012*R0,transparent:true,opacity:.8,depthWrite:false}));g.add(pts);
 const cloud=new THREE.Group();const mt=mistTex();for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:mt,color:col,transparent:true,opacity:.5,depthWrite:false}));
  const a=i/14*6.28;s.position.set(Math.cos(a)*R0*1.3,R0*.25,Math.sin(a)*R0*1.3);s.scale.set(R0*4,R0*1.4,1);cloud.add(s)}g.add(cloud);
 g.userData.upd=(t,str=1)=>{shells.forEach((m,k)=>{m.rotation.y=-t*(2.4-k*.4);m.material.map.offset.y=-t*(.25+k*.08);m.material.opacity=(.55-k*.08)*str});
  const a=geo.attributes.position.array;for(let i=0;i<n;i++){const [a0,y0,rf,sp]=prm[i];const y=(y0+t*sp*1.5)%H;const r=(R0+(R1-R0)*y/H)*rf;const an=a0-t*sp*3.2/Math.max(r,.3)*R0;
   a[i*3]=Math.cos(an)*r;a[i*3+1]=y;a[i*3+2]=Math.sin(an)*r}geo.attributes.position.needsUpdate=true;pts.material.opacity=.8*str;
  cloud.children.forEach((s,i)=>{const an=i/14*6.28-t*1.2;s.position.x=Math.cos(an)*R0*1.3;s.position.z=Math.sin(an)*R0*1.3;s.material.opacity=.45*str})};
 return g}
/* blowing dust/grass particles across the frame */
function dustBlow(n,area,seed){const rr=R(seed),p=[];for(let i=0;i<n;i++)p.push(area[0]+rr()*(area[1]-area[0]),rr()*area[4],area[2]+rr()*(area[3]-area[2]));
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const base=p.slice();const W=area[1]-area[0];
 const pts=new THREE.Points(g,new THREE.PointsMaterial({color:0xc8aa80,map:glowTex('rgba(255,240,210,1)'),size:.07,transparent:true,opacity:.75,depthWrite:false}));
 pts.userData.upd=(t,v=4)=>{const a=g.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i]=area[0]+((base[i]-area[0]+t*v)%W+W)%W;a[i+1]=base[i+1]+Math.sin(t*3+i)*.2}g.attributes.position.needsUpdate=true};return pts}
function campfire(){const g=new THREE.Group();const st=new THREE.MeshStandardMaterial({color:0x4a4440,roughness:1});
 for(let i=0;i<9;i++){const a=i/9*6.28;const s=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),st);s.position.set(Math.cos(a)*.42,.06,Math.sin(a)*.42);s.scale.y=.7;g.add(s)}
 const wood=new THREE.MeshStandardMaterial({color:0x2a1a10});for(let i=0;i<4;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.7,6),wood);l.rotation.z=Math.PI/2;l.rotation.y=i*.8;l.position.y=.08;g.add(l)}
 const L=new THREE.PointLight(0xff8a3a,10,16,1.4);L.position.y=.6;L.castShadow=true;L.shadow.mapSize.set(1024,1024);L.shadow.bias=-.003;g.add(L);
 const g1=glowSprite('rgba(255,170,70,1)',1.0),g2=glowSprite('rgba(255,110,40,.4)',4.5);g1.position.y=.35;g2.position.y=.5;g.add(g1,g2);
 const fl=[];for(let i=0;i<9;i++){const f=glowSprite('rgba(255,210,110,1)',.28);g.add(f);fl.push(f)}
 g.userData.upd=(t,on)=>{g1.visible=g2.visible=on;fl.forEach(f=>f.visible=on);L.intensity=on?10*(1+.15*nz(t*3,1)+.1*Math.sin(t*19)):0;
  fl.forEach((f,i)=>{const ph=(t*1.4+i/9)%1;f.position.set(Math.sin(i*2.3)*.12,.15+ph*.7,Math.cos(i*1.7)*.12);f.material.opacity=1-ph;f.scale.setScalar(.32*(1-ph*.6))})};return g}
function grassTex(){return noiseTex([118,122,66],46,9,[40,40])}

/* ======================= SET: the summer pasture (jailau), 1989 ======================= */
function setJailau(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0xb8c0c8,.01);const sky=lightRig(S);
 S.add(ridge(230,22,81,0x5a6a7a,-1));S.add(hillsRing(120,0x6a7448,11));
 const gG=new THREE.PlaneGeometry(260,260,140,140);const gp=gG.attributes.position;for(let i=0;i<gp.count;i++){const x=gp.getX(i),y=gp.getY(i),d=Math.hypot(x,y);gp.setZ(i,(fbm(x*.04,y*.04)-.5)*2.2*Math.min(1,Math.max(0,(d-14)/30)))}
 gG.computeVertexNormals();const gr=new THREE.Mesh(gG,new THREE.MeshStandardMaterial({map:grassTex(),roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;S.add(gr);
 const grass=reedField([[-24,24,-14,34,5000,.15,.45],[-12,12,8,30,2500,.12,.35]],0x9aa858,91);grass.material.emissive=new THREE.Color(0x343a1c);S.add(grass);
 const flowers=new THREE.Group();{const rr=R(5);const fm=[0xe8d040,0xd8d8f0,0xc84a6a].map(c=>new THREE.MeshBasicMaterial({color:c}));for(let i=0;i<600;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.035,5,4),fm[i%3]);f.position.set(-20+rr()*40,.2+rr()*.15,-10+rr()*40);flowers.add(f)}}S.add(flowers);
 const yurt=makeYurt();S.add(yurt);const y2=makeYurt();y2.position.set(-11,0,-5);y2.rotation.y=.5;y2.scale.setScalar(.85);S.add(y2);
 const doorL=new THREE.SpotLight(0xff8a30,0,30,Math.PI/3.2,.5,1);doorL.position.set(0,1.4,2.2);doorL.target.position.set(0,0,12);doorL.castShadow=true;doorL.shadow.mapSize.set(1024,1024);S.add(doorL,doorL.target);
 const backs=[];yurt.traverse(o=>{if(o.material&&o.material.emissiveIntensity>1)backs.push(o.material)});y2.traverse(o=>{if(o.material&&o.material.emissiveIntensity>1)backs.push(o.material)});
 const post=new THREE.Group();post.add(at(box(.12,1.4,.12,0x4a3420),0,.7,0));post.add(at(box(2.4,.08,.08,0x4a3420),1.1,1.3,0));post.add(at(box(.12,1.4,.12,0x4a3420),2.2,.7,0));post.position.set(5.5,0,1);S.add(post);
 const fire=campfire();fire.position.set(2.6,0,7);S.add(fire);
 const salt=new THREE.Mesh(new THREE.RingGeometry(5.6,5.8,96),new THREE.MeshBasicMaterial({color:0xf4f4f0}));salt.rotation.x=-Math.PI/2;salt.position.y=.04;S.add(salt);
 const blood=new THREE.Group();{const rr=R(17);for(let i=0;i<16;i++){const d=new THREE.Mesh(new THREE.CircleGeometry(.03+rr()*.06,10),new THREE.MeshBasicMaterial({color:0x120606}));d.rotation.x=-Math.PI/2;d.position.set((rr()-.5)*1.4,.05,(rr()-.5)*1.4);blood.add(d)}}blood.position.set(-1.5,0,18);S.add(blood);
 const W1=whirlwind(9,.55,3.2,2600,3);S.add(W1);const Wsm=[0,1,2].map(i=>{const w=whirlwind(3.5,.25,1.1,500,10+i);S.add(w);return w});
 const WR=whirlwind(30,13,22,6000,7);S.add(WR);
 const blow=dustBlow(2500,[-12,12,-4,24,4],3);S.add(blow);
 const lights=new THREE.Group();for(let i=0;i<9;i++){const s=glowSprite('rgba(255,120,40,.95)',1.8+Math.random());s.position.set(-46+i*2.4,5+Math.sin(i)*.6,-92);s.material.fog=false;lights.add(s)}S.add(lights);
 const C={nur:card('nur',1.45),nurBack:card('nurBack',1.45),nurScared:card('nurScared',1.45),nurThrow:card('nurThrow',1.62),nurKnife:card('nurKnife',1.45),
  asel:card('asel',1.2),aselCrouch:card('aselCrouch',.62),aselBride:card('aselBride',1.42,{em:0x505050}),aselScared:card('aselScared',1.2),
  azhe:card('azhe',1.55),azheL:card('apa',1.55),azheP:card('azhePray',.95),sheep:card('sheep',.9,{bb:false}),horse:card('horse',1.7,{bb:false}),
  x:card('stranger',2.25,{em:0x000000}),xk:card('strangerKnife',2.25,{em:0x000000}),xw:card('strangerWalk',2.25,{em:0x000000}),rider:card('rider',2.6,{em:0x000000,bb:false})};
 Object.values(C).forEach(c=>S.add(c));C.sheep.position.set(-5,0,15);C.sheep.rotation.y=.3;C.horse.position.set(6.6,0,1.6);C.horse.rotation.y=-.2;
 const eyes=glowSprite('rgba(255,110,30,1)',.25);S.add(eyes);
 const V={wide:[[14,4.2,26],[0,1.5,1],46,'top'],camp:[[4.5,1.6,13],[0,1.4,1],44,'tl'],field:[[5,1.6,28],[-3,1.8,14],50,'top'],kids:[[2.8,1.25,23.4],[.6,1.0,19.6],40,'tl'],
  whirl:[[5,1.0,25],[-5,3.2,13],56,'top'],door:[[3.8,1.5,9],[.3,1.4,4.8],38,'tl'],rider:[[6,1.5,12],[11,1.6,-3],36,'top'],back:[[.7,1.5,5.4],[0,1.3,18],44,'top'],
  ring:[[.6,1.4,5.0],[0,4.5,20],66,'bl'],night:[[10,2.4,18],[0,1.3,1],46,'top'],hill:[[8,2,-6],[-36,5,-92],28,'bl'],grass:[[-1,.45,19.6],[-1.5,.1,18],42,'top']};
 function upd(p,t,lt,view){const k=p.t||'day';const dark=sky(k);S.fog.density=dark?.022:k=='dusk'?.012:.006;grass.userData.upd(t*(p.whirl?3:1));
  const lit=dark||k=='dusk';backs.forEach(m=>m.emissiveIntensity=lit?1.6:.2);doorL.intensity=dark&&p.door!='0'?22:0;
  fire.userData.upd(t,p.fire=='1');salt.visible=!!+p.salt;blood.visible=!!+p.blood;lights.visible=!!+p.lights;lights.children.forEach((s,i)=>s.material.opacity=.6+.4*nz(t*2,i));
  const w=p.whirl;W1.visible=w=='far'||w=='near';WR.visible=w=='ring';Wsm.forEach(x=>x.visible=w=='small');
  if(w=='far')W1.position.set(-16+lt*1.6,0,10+lt*.5);if(w=='near')W1.position.set(view=='whirl'?-4.5+lt*.5:-3.5+lt*.6,0,view=='whirl'?14:16.5);
  W1.scale.setScalar(w=='near'?1:1);W1.userData.upd(t,1);WR.userData.upd(t*.5,1);Wsm.forEach((x,i)=>{const a=t*.25+i*2.1;x.position.set(Math.cos(a)*(8+i*1.5),0,Math.sin(a)*(8+i*1.5)+(view=='field'||view=='kids'?14:0));x.userData.upd(t,.9)});
  blow.visible=!!+p.dust||w=='ring'||w=='near';blow.userData.upd(t,w=='ring'?9:5);
  for(const c in C)if(c!='sheep'&&c!='horse')C[c].visible=false;C.sheep.visible=!!+p.sheep;C.horse.visible=view!='field'&&view!='rider'&&p.horse!='0';
  const kidsAt=view=='field'||view=='kids'||view=='whirl'||view=='grass';
  const n=p.nur;const nk={1:'nur',back:'nurBack',scared:'nurScared',throw:'nurThrow',knife:'nurKnife'}[n];if(nk){C[nk].visible=true;C[nk].position.set(...(kidsAt?[1.3,0,19.8]:view=='door'?[1.1,0,5.0]:view=='back'?[1.1,0,6.6]:view=='ring'?[-1.5,0,8.8]:[1.6,0,6.2]))}
  const a=p.asel;const ak={1:'asel',crouch:'aselCrouch',bride:'aselBride',scared:'aselScared'}[a];if(ak){C[ak].visible=true;
   C[ak].position.set(...(kidsAt?[-.2,0,19.4]:view=='ring'?[.2,0,9.5+lt*.9]:view=='back'?[.1,0,8+lt*.8]:[-.9,0,6.1]))}
  const z=p.azhe;const zk={1:'azhe',lamp:'azheL',pray:'azheP'}[z];if(zk){C[zk].visible=true;C[zk].position.set(...(view=='door'?[.3,0,4.6]:view=='ring'?[1.6,0,6.6]:kidsAt?[3,0,17]:[-.6,0,5.2]))}
  const x=p.x;const xk={1:'x',knife:'xk',walk:'xw'}[x];eyes.visible=false;if(xk){C[xk].visible=true;C[xk].position.set(...(view=='back'?[.2,0,9.5+lt*1.3]:view=='door'?[-1.3,0,6.9]:[1.2,0,8.5]))}
  if(+p.rider){C.rider.visible=true;C.rider.position.set(11-lt*.3,0,-5+lt*1.0);C.rider.rotation.y=-1.35}
  if(+p.flock){C.sheep.position.set(-5,0,15)}}
 return {S,V,upd}}

/* ======================= SET: inside grandmother's yurt ======================= */
function setYurtIn(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a0604,.05);const R0=4;
 const lat=ctex(512,256,(x,w,h)=>{x.fillStyle='#6a5a48';x.fillRect(0,0,w,h);x.strokeStyle='#c89a5a';x.lineWidth=7;for(let i=-10;i<20;i++){x.beginPath();x.moveTo(i*40,0);x.lineTo(i*40+h,h);x.stroke();x.beginPath();x.moveTo(i*40,h);x.lineTo(i*40+h,0);x.stroke()}},[8,1]);
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(R0,R0,1.9,96,1,true),new THREE.MeshStandardMaterial({map:lat,roughness:1,side:THREE.BackSide}));wall.position.y=.95;wall.receiveShadow=true;S.add(wall);
 const pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(new THREE.Vector2(R0*(1-t)+.5*t,1.9+1.9*Math.sin(t*Math.PI/2)))}
 const roof=new THREE.Mesh(new THREE.LatheGeometry(pts,64),new THREE.MeshStandardMaterial({color:0x8a7a68,roughness:1,side:THREE.BackSide}));roof.receiveShadow=true;S.add(roof);
 for(let i=0;i<48;i++){const a=i/48*Math.PI*2,p1=new THREE.Vector3(Math.cos(a)*R0*.98,1.9,Math.sin(a)*R0*.98),p2=new THREE.Vector3(Math.cos(a)*.55,3.78,Math.sin(a)*.55);const d=p2.clone().sub(p1);
  const u=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,d.length(),5),new THREE.MeshStandardMaterial({color:0xb04a2a,roughness:.8}));u.position.copy(p1).add(p2).multiplyScalar(.5);u.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());S.add(u)}
 const shan=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,32),new THREE.MeshStandardMaterial({color:0x5a3a22}));shan.rotation.x=Math.PI/2;shan.position.y=3.8;S.add(shan);
 const holeM=new THREE.MeshBasicMaterial({color:0x0a1020});const hole=new THREE.Mesh(new THREE.CircleGeometry(.52,32),holeM);hole.rotation.x=Math.PI/2;hole.position.y=3.84;S.add(hole);
 const carpet=ctex(512,512,(x,w,h)=>{x.fillStyle='#6a1a16';x.fillRect(0,0,w,h);x.strokeStyle='#d8a040';x.lineWidth=8;for(let i=0;i<6;i++)x.strokeRect(30+i*36,30+i*36,w-60-i*72,h-60-i*72);
  x.fillStyle='#2a3a6a';for(let i=0;i<8;i++){x.beginPath();x.arc(w/2+Math.cos(i)*150,h/2+Math.sin(i)*150,20,0,7);x.fill()}});
 const fl=new THREE.Mesh(new THREE.CircleGeometry(R0,64),new THREE.MeshStandardMaterial({map:carpet,roughness:1}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 for(const a of [-2.2,-1.8,-1.35]){const c=box(.9,.55,.5,0x8a3a1e);c.position.set(Math.cos(a)*3.5,.28,Math.sin(a)*3.5);c.rotation.y=-a+Math.PI/2;S.add(c)}
 const bed=box(1.6,.18,.9,0xd8ccb8);bed.position.set(2.2,.09,-1.2);bed.rotation.y=.6;S.add(bed);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.45,.1,8,16),new THREE.MeshStandardMaterial({color:0x3a3634,roughness:1}));ring.rotation.x=Math.PI/2;ring.position.y=.08;S.add(ring);
 const kaz=new THREE.Mesh(new THREE.SphereGeometry(.42,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.5,metalness:.6}));kaz.position.y=.75;kaz.castShadow=true;S.add(kaz);
 const chain=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,3.0,5),new THREE.MeshStandardMaterial({color:0x222222}));chain.position.set(0,2.3,0);S.add(chain);
 const fire=new THREE.PointLight(0xff7a2a,14,14,1.3);fire.position.set(.3,.9,.1);fire.castShadow=true;fire.shadow.mapSize.set(1024,1024);fire.shadow.bias=-.003;fire.shadow.radius=3;S.add(fire);
 const fg=glowSprite('rgba(255,150,50,.95)',1.2);fg.position.set(0,.3,0);S.add(fg);const fg2=glowSprite('rgba(255,110,40,.35)',4);fg2.position.set(0,.4,0);S.add(fg2);
 const flames=[];for(let i=0;i<7;i++){const f=glowSprite('rgba(255,200,90,1)',.3);S.add(f);flames.push(f)}
 const hemi=new THREE.HemisphereLight(0x2a2030,0x100806,.25);S.add(hemi);const moonIn=new THREE.SpotLight(0x8aa0d0,0,12,.5,.6,1);moonIn.position.set(0,6,0);moonIn.target.position.set(0,0,0);S.add(moonIn,moonIn.target);
 const dim=new THREE.PointLight(0xb08a60,0,12,1.2);dim.position.set(0,2.4,2.6);S.add(dim);
 const door=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.6),new THREE.MeshStandardMaterial({color:0x7a2a1e,roughness:1}));door.position.set(0,.8,R0-.02);door.rotation.y=Math.PI;S.add(door);
 const doorOpen=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.6),new THREE.MeshBasicMaterial({color:0x1a2440}));doorOpen.position.set(0,.8,R0-.03);doorOpen.rotation.y=Math.PI;S.add(doorOpen);
 const whip=box(.04,.9,.04,0x3a2010);whip.position.set(0,1.95,R0-.08);whip.rotation.z=.4;S.add(whip);
 const dust=dustBlow(1500,[-3.5,3.5,-3,3.8,3],9);S.add(dust);
 const C={azhe:card('azhe',1.5,{em:0x4a4040}),azheP:card('azhePray',.95,{em:0x4a4040}),azheL:card('apa',1.5,{em:0x4a4040}),nur:card('nur',1.4,{em:0x4a4040}),nurS:card('nurScared',1.4,{em:0x4a4040}),
  sleep:card('aruSick',.5,{bb:false,em:0x202020}),asel:card('asel',1.15,{em:0x4a4040}),dance:card('aselDance',1.25,{em:0x5a5050}),bride:card('aselBride',1.38,{em:0x303030}),x:card('stranger',2.15,{em:0x000000})};
 Object.values(C).forEach(c=>S.add(c));C.sleep.rotation.x=-Math.PI/2+.05;C.sleep.rotation.z=.6;C.sleep.position.set(2.2,.2,-1.2);
 const V={wide:[[2.6,1.7,3.0],[-1,1,-1],60,'top'],fire:[[.9,.9,1.4],[0,.55,0],44,'tl'],bed:[[1.0,1.5,.2],[2.2,.3,-1.2],46,'tl'],azhe:[[.3,1.1,1.6],[-1.3,.9,.1],38,'tr'],
  wall:[[-1.6,1.2,1.6],[2.5,1.5,-3.1],56,'br'],door:[[-1.2,1.3,-2.0],[0,1.0,4],52,'top'],up:[[0,1.2,0],[0,3.8,.01],70,'bl'],dance:[[2.6,1.2,1.6],[1.0,1.0,-1.5],48,'tl']};
 function upd(p,t,lt,view){const low=p.fire=='low'?.55:p.fire=='out'?0:1;const fl=1+.12*nz(t*3,1)+.08*Math.sin(t*17);fire.intensity=14*low*fl;fg.material.opacity=Math.min(1,low*fl);fg2.material.opacity=.6*low;
  flames.forEach((f,i)=>{const ph=(t*1.5+i/7)%1;f.position.set((i-3)*.07,.2+ph*.5*low,Math.sin(i)*.08);f.material.opacity=(1-ph)*low;f.scale.setScalar(.35*(1-ph*.6))});
  moonIn.intensity=low==0?10:0;hemi.intensity=low==0?1.1:.25;hemi.color.set(low==0?0x9a7a5a:0x2a2030);dim.intensity=low==0?9+3*nz(t*2,4):0;
  const open=!!+p.open||view=='door'&&+p.x;doorOpen.visible=open;door.visible=!open;doorOpen.material.color.set(p.whirl?0xa08a6a:0x1a2440);
  holeM.color.set(p.whirl?0x6a5a40:0x0a1020);dust.visible=!!+p.dust;dust.userData.upd(t,3);
  for(const c in C)C[c].visible=false;
  const z={1:'azhe',pray:'azheP',lamp:'azheL'}[p.azhe];if(z){C[z].visible=true;C[z].position.set(...(view=='door'?[-.6,0,2.6]:[-1.3,0,.1]))}
  const n={1:'nur',scared:'nurS'}[p.nur];if(n){C[n].visible=true;C[n].position.set(...(view=='door'?[.7,0,2.2]:view=='dance'?[-.7,0,-.3]:[1.5,0,.6]))}
  const a={sleep:'sleep',1:'asel',dance:'dance',bride:'bride'}[p.asel];if(a){C[a].visible=true;if(a=='dance'){C.dance.position.set(1.2+Math.sin(t*1.6)*.4,0,-1.5+Math.cos(t*1.6)*.3)}
   else if(a=='bride')C.bride.position.set(...(view=='door'?[0,0,3.2-lt*.1]:[.6,0,1.2]));else if(a=='asel')C.asel.position.set(1.0,0,-.6)}
  if(+p.x){C.x.visible=true;C.x.position.set(0,0,R0+.9)}}
 return {S,V,upd}}

/* ======================= SET: the eye of the whirlwind (the wedding) ======================= */
function setEye(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x2a1a10,.05);
 S.add(skyDome([[0,'#120806'],[.6,'#3a2214'],[1,'#5a3a22']]));
 const gG=new THREE.PlaneGeometry(80,80,40,40);const gr=new THREE.Mesh(gG,new THREE.MeshStandardMaterial({map:noiseTex([92,78,52],40,8,[16,16]),roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;S.add(gr);
 const WW=whirlwind(40,10,18,7000,21,0x6a5034);S.add(WW);
 const red=new THREE.PointLight(0xff5a20,18,22,1.3);red.position.set(0,2.4,0);red.castShadow=true;red.shadow.mapSize.set(1024,1024);red.shadow.bias=-.003;S.add(red);
 const top=new THREE.HemisphereLight(0x6a4a3a,0x1a0a06,.6);S.add(top);
 const fire=campfire();fire.position.set(0,0,-1.6);S.add(fire);
 const guests=[];for(let i=0;i<14;i++){const c=card('guest'+(i%4),1.75+(i%3)*.12,{em:0x100808});c.userData.a=i/14*Math.PI*2;S.add(c);guests.push(c)}
 const bride0=card('bride0',1.9,{em:0x303030});bride0.position.set(-2.4,0,-2.2);S.add(bride0);
 const groom=card('strangerKnife',2.3,{em:0x000000});groom.position.set(.55,0,-.3);S.add(groom);
 const asel=card('aselBride',1.42,{em:0x404040});asel.position.set(-.45,0,-.1);S.add(asel);
 const nur=card('nurBack',1.45,{em:0x202020}),nurS=card('nurScared',1.45,{em:0x202020});S.add(nur,nurS);
 const thread=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,1.0,4),new THREE.MeshBasicMaterial({color:0x050202}));thread.rotation.z=Math.PI/2;thread.position.set(.05,.95,-.18);S.add(thread);
 const V={wide:[[3.6,1.7,7.6],[0,1.4,-.5],58,'top'],couple:[[1.3,1.55,2.6],[0,1.4,-.2],40,'tl'],enter:[[0,1.5,8.5],[0,1.3,0],50,'top'],bride:[[-1.0,1.5,.5],[-2.4,1.3,-2.2],40,'tr'],
  dance:[[-2.5,1.0,4.5],[1,1.6,-1],64,'top'],up:[[0,1.2,1],[0,14,-.5],80,'bl']};
 function upd(p,t,lt,view){WW.userData.upd(t*.6,1);fire.userData.upd(t,p.fire!='0');red.intensity=18*(1+.1*nz(t*2,3));
  const stop=!!+p.stop;guests.forEach((c,i)=>{const a=c.userData.a+(stop?0:t*.5);const r=4.2+Math.sin(i*1.7)*.5;c.position.set(Math.cos(a)*r,stop?0:Math.abs(Math.sin(t*4+i))*.12,Math.sin(a)*r-.4)});
  bride0.visible=!!+p.bride0;groom.visible=p.groom!='0';asel.visible=p.asel!='0';thread.visible=asel.visible&&groom.visible&&p.cut!='1';
  nur.visible=p.nur=='back';nurS.visible=p.nur=='1';nur.position.set(0,0,6.2-lt*.5);nurS.position.set(1.4,0,1.4)}
 return {S,V,upd}}

/* ======================= world ======================= */
export async function makeWorld(canvas){
 const r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});r.setSize(1920,1080,false);r.setPixelRatio(1);
 r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.outputColorSpace=THREE.SRGBColorSpace;
 await loadSprites(['nur','nurBack','nurScared','nurThrow','nurKnife','asel','aselCrouch','aselBride','aselDance','aselScared','azhe','apa','azhePray','sheep','horse','stranger','strangerKnife','strangerWalk','rider','guest0','guest1','guest2','guest3','bride0','aruSick']);
 const sets={jailau:setJailau(),yurt:setYurtIn(),eye:setEye()};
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
