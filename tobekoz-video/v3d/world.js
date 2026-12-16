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

/* ======================= TOBEKOZ ======================= */
const TK=k=>k=='dawn'?'morn':(k||'night');
function eyeTex(open,px,py){return ctex(1024,1024,(x,w,h)=>{x.fillStyle='#020203';x.fillRect(0,0,w,h);if(open<=0){const g=x.createRadialGradient(400,360,10,512,512,520);g.addColorStop(0,'rgba(80,90,110,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h);return}
 x.save();x.beginPath();x.ellipse(512,512,500*open,500*open,0,0,Math.PI*2);x.clip();x.fillStyle='#d8d0c0';x.fillRect(0,0,w,h);
 x.strokeStyle='rgba(160,50,50,.55)';x.lineWidth=5;for(let i=0;i<26;i++){const a=i/26*6.28;x.beginPath();x.moveTo(512+Math.cos(a)*500,512+Math.sin(a)*500);x.quadraticCurveTo(512+Math.cos(a+.3)*360,512+Math.sin(a+.3)*360,512+Math.cos(a)*250,512+Math.sin(a)*250);x.stroke()}
 const cx=512+px*120,cy=512+py*120;x.fillStyle='#5a4a20';x.beginPath();x.arc(cx,cy,210,0,6.28);x.fill();x.strokeStyle='rgba(30,20,10,.6)';x.lineWidth=4;for(let i=0;i<40;i++){const a=i/40*6.28;x.beginPath();x.moveTo(cx+Math.cos(a)*150,cy+Math.sin(a)*150);x.lineTo(cx+Math.cos(a)*205,cy+Math.sin(a)*205);x.stroke()}
 x.fillStyle='#000';x.beginPath();x.arc(cx,cy,150,0,6.28);x.fill();x.fillStyle='#fff8e0';x.beginPath();x.arc(cx-40,cy-50,22,0,6.28);x.fill();x.beginPath();x.arc(cx+30,cy-40,10,0,6.28);x.fill();
 const g=x.createRadialGradient(512,512,300*open,512,512,500*open);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,10,10,.9)');x.fillStyle=g;x.fillRect(0,0,w,h);x.restore()})}
function coalTex(){return ctex(512,512,(x,w,h)=>{x.fillStyle='#16151a';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=`rgba(${60+Math.random()*60},${60+Math.random()*60},${70+Math.random()*60},${Math.random()*.35})`;const a=Math.random()*w,b=Math.random()*h,s=4+Math.random()*30;x.beginPath();x.moveTo(a,b);x.lineTo(a+s,b+s*.3);x.lineTo(a+s*.4,b+s);x.fill()}})}
function setMine(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x020203,.06);S.background=new THREE.Color(0x010102);
 const coal=new THREE.MeshStandardMaterial({map:coalTex(),roughness:.6,metalness:.2});coal.map.wrapS=coal.map.wrapT=THREE.RepeatWrapping;coal.map.repeat.set(6,1);
 const wood=new THREE.MeshStandardMaterial({map:noiseTex([90,70,46],40,12,[1,4]),roughness:1});const hemi=new THREE.HemisphereLight(0x3a4050,0x0a0806,.05);S.add(hemi);
 // the drift: z from +6 to -30, width 3.4, height 2.8
 const T=new THREE.Group();S.add(T);const fl=new THREE.Mesh(new THREE.PlaneGeometry(3.4,36),new THREE.MeshStandardMaterial({map:noiseTex([40,38,36],30,10,[2,20]),roughness:1}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,-12);fl.receiveShadow=true;T.add(fl);
 [[-1.7,Math.PI/2],[1.7,-Math.PI/2]].forEach(([x,ry])=>{const w=new THREE.Mesh(new THREE.PlaneGeometry(36,2.9),coal);w.position.set(x,1.45,-12);w.rotation.y=ry;w.receiveShadow=true;T.add(w)});
 const ce=new THREE.Mesh(new THREE.PlaneGeometry(3.4,36),coal);ce.rotation.x=Math.PI/2;ce.position.set(0,2.85,-12);T.add(ce);
 for(let z=5;z>-30;z-=1.6){T.add(at(box(.2,2.8,.2,0,{map:wood.map}),-1.5,1.4,z));T.add(at(box(.2,2.8,.2,0,{map:wood.map}),1.5,1.4,z));T.add(at(box(3.3,.22,.24,0,{map:wood.map}),0,2.72,z))}
 T.children.forEach(o=>{if(o.material&&o.material.map==wood.map){o.material=wood}});
 const railM=new THREE.MeshStandardMaterial({color:0x5a5a60,metalness:.8,roughness:.4});[-.45,.45].forEach(x=>T.add(at(new THREE.Mesh(new THREE.BoxGeometry(.06,.08,34),railM),x,.04,-12)));for(let z=5;z>-29;z-=.7)T.add(at(box(1.3,.06,.18,0x2a2018),0,.02,z));
 // ceiling bulbs
 const bulbs=[];for(let z=2;z>-28;z-=6){const b=glowSprite('rgba(255,230,170,1)',.5);b.position.set(0,2.55,z);S.add(b);const L=new THREE.PointLight(0xffd8a0,0,9,1.6);L.position.set(0,2.4,z);S.add(L);bulbs.push([b,L])}
 // coal face at z=-30 with the hole
 const face=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.9),coal);face.position.set(0,1.45,-30);T.add(face);
 const hole=new THREE.Mesh(new THREE.CircleGeometry(.75,20),new THREE.MeshBasicMaterial({color:0x000000}));hole.position.set(.2,1.15,-29.98);hole.scale.y=1.2;S.add(hole);
 const planks=new THREE.Group();for(let i=0;i<4;i++)planks.add(at(box(1.8,.22,.05,0x6a5034),.2,.55+i*.32,-29.94));S.add(planks);
 const concrete=at(box(3.4,2.9,.3,0x8a8a86),0,1.45,-27);S.add(concrete);
 const rub=new THREE.Group();const rr=R(7);for(let i=0;i<60;i++){const s=.2+rr()*.6;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),coal);m.position.set((rr()-.5)*3.2,s*.5+rr()*2.4*(1-Math.abs(rr()-.5)),-22+(rr()-.5)*1.6);m.rotation.set(rr()*3,rr()*3,0);m.castShadow=true;rub.add(m)}S.add(rub);
 const rescue=new THREE.PointLight(0xffe0a0,0,8,1.6);rescue.position.set(.6,1.6,-21);S.add(rescue);const rescG=glowSprite('rgba(255,230,160,1)',.6);rescG.position.set(.5,1.5,-21.7);S.add(rescG);
 // bread ledge
 const ledge=at(box(.5,.08,.3,0x2a2420),-1.5,1.05,-4);S.add(ledge);const breads=[0,1,2].map(i=>{const b=card('bread',.12,{bb:false,em:0x3a2a1a});b.position.set(-1.45,1.09,-4.05+i*.12);b.rotation.y=Math.PI/2;S.add(b);return b});
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(.5,.3),new THREE.MeshBasicMaterial({map:ctex(256,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='rgba(200,190,170,.8)';x.lineWidth=7;for(let i=0;i<4;i++){x.beginPath();x.moveTo(40+i*50,20);x.lineTo(70+i*50,110);x.stroke()}}),transparent:true}));scr.position.set(-1.3,1.095,-4);scr.rotation.x=-Math.PI/2;S.add(scr);
 const pony=card('pony',1.3,{em:0x202020});pony.position.set(.2,0,-6);S.add(pony);
 // the cave: dome centre (0,0,-46), R=9
 const C0=V3(0,0,-46);const caveM=new THREE.MeshStandardMaterial({map:noiseTex([92,88,84],40,14,[4,2]),roughness:.9,side:THREE.BackSide});
 const dome=new THREE.Mesh(new THREE.SphereGeometry(9,48,24,0,Math.PI*2,0,Math.PI/2),caveM);dome.scale.y=.75;dome.position.copy(C0);dome.receiveShadow=true;S.add(dome);
 const cfl=new THREE.Mesh(new THREE.CircleGeometry(9,48),new THREE.MeshStandardMaterial({map:noiseTex([70,66,62],40,10,[4,4]),roughness:1}));cfl.rotation.x=-Math.PI/2;cfl.position.set(0,.01,-46);cfl.receiveShadow=true;S.add(cfl);
 const tun=new THREE.Mesh(new THREE.CylinderGeometry(1,1,7,16,1,true),new THREE.MeshStandardMaterial({map:coal.map,side:THREE.BackSide}));tun.rotation.x=Math.PI/2;tun.position.set(.2,1.0,-33.5);S.add(tun);
 const eyeMats=[0,1,2].map(i=>new THREE.MeshStandardMaterial({map:eyeTex([0,.5,1][i],0,0),roughness:i?.5:.08,metalness:i?0:.6,emissive:0xffffff,emissiveMap:eyeTex([0,.5,1][i],0,0),emissiveIntensity:i?.18:.0}));
 const eyeLook=new THREE.MeshStandardMaterial({map:eyeTex(1,-.6,.5),roughness:.5,emissive:0xffffff,emissiveMap:eyeTex(1,-.6,.5),emissiveIntensity:.18});
 const pool=new THREE.Mesh(new THREE.CircleGeometry(4.6,64),eyeMats[0]);pool.rotation.x=-Math.PI/2;pool.position.set(0,.03,-46);S.add(pool);
 const rimM=new THREE.Mesh(new THREE.TorusGeometry(4.7,.25,8,64),new THREE.MeshStandardMaterial({color:0x2a2622,roughness:1}));rimM.rotation.x=Math.PI/2;rimM.position.set(0,.02,-46);S.add(rimM);
 const rings=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.RingGeometry(1,1.06,64),new THREE.MeshBasicMaterial({color:0x8a90a0,transparent:true,opacity:.4}));m.rotation.x=-Math.PI/2;m.position.set(0,.05,-46);S.add(m);return m});
 const bones=new THREE.Group();const bm=new THREE.MeshStandardMaterial({color:0xd8d0bc,roughness:.8});const br=R(11);for(let i=0;i<70;i++){const a=br()*6.28,r=5.2+br()*2.2;const m=new THREE.Mesh(br()<.7?new THREE.CylinderGeometry(.04,.05,.4+br()*.6,6):new THREE.SphereGeometry(.14+br()*.1,8,6),bm);m.position.set(Math.cos(a)*r,.06,-46+Math.sin(a)*r);m.rotation.set(Math.PI/2,0,br()*3);m.castShadow=true;bones.add(m)}
 bones.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.35,.25,.18,16,1,true),new THREE.MeshStandardMaterial({color:0xb87333,metalness:.7,roughness:.4,side:THREE.DoubleSide})),3.6,.1,-41.3));bones.add(at(box(.8,.3,.5,0x4a3020),-4.6,.15,-42));S.add(bones);
 const hand=card('hand',6,{em:0x303030,bb:false});hand.position.set(-1.5,-6,-47.5);S.add(hand);
 const sinkG=glowSprite('rgba(255,240,180,1)',.5);S.add(sinkG);
 // people
 const mk=(n,h=1.78)=>{const c=card(n,h,{em:0x585858});S.add(c);return c};
 const P={bak:mk('bak'),erl:mk('erl'),kan:mk('kan'),ser:mk('ser'),muk:mk('kanBack'),erlB:mk('erlBack'),bakB:mk('bakBack'),serW:mk('serWalk'),bakS:mk('bakSit',.95),erlS:mk('erlSit',.95),kanS:mk('kanSit',.95),serS:mk('serSit',.95),erlD:mk('erlDig',1.3),kanD:mk('kanDig',1.3),resc:mk('erl')};
 const lamps=[0,1,2,3,4].map(()=>{const L=new THREE.SpotLight(0xfff0c8,0,22,.6,.6,1.2);L.castShadow=true;L.shadow.mapSize.set(512,512);S.add(L,L.target);const g=glowSprite('rgba(255,245,210,1)',.18);S.add(g);return {L,g}});
 const faceL=new THREE.PointLight(0xffd8a0,0,10,1.4);faceL.position.set(0,2.3,-26.5);S.add(faceL);const caveL=new THREE.PointLight(0xffe8c0,0,30,1.2);caveL.position.set(0,5,-46);S.add(caveL);
 const dust=dustBlow(900,[-2,2,-30,0,2.8],5);dust.material.size=.04;S.add(dust);
 const V={drift:[[.3,1.6,1.5],[0,1.25,-20],56,'top'],face:[[1.0,1.7,-23.5],[0,1.1,-30],58,'top'],hole:[[.2,1.6,-25.0],[.2,1.15,-30],52,'tl'],rubble:[[.6,1.45,-28.5],[0,1.1,-22],58,'top'],
  cave:[[5.5,3.2,-39],[-1.5,.2,-47],62,'top'],pool:[[3.4,3.4,-40.5],[0,0,-46],54,'top'],bones:[[3.0,.9,-40.2],[3.4,.1,-42],50,'tl'],eye:[[2.8,4.2,-38.6],[0,0,-46],60,'top'],walk:[[0,1.8,-39],[0,1.0,-54],70,'top']};
 function lampAt(i,x,y,z,tx,ty,tz,on){const l=lamps[i];l.L.intensity=on?45:0;l.L.position.set(x,y,z);l.L.target.position.set(tx,ty,tz);l.g.visible=!!on;l.g.position.set(x,y,z)}
 function upd(p,t,lt,view){for(const k in P)P[k].visible=false;lamps.forEach((l,i)=>lampAt(i,0,0,0,0,0,-1,0));
  const lamp=p.lamp??'1',n=+(p.men||0),inCave=['cave','pool','bones','eye','walk'].includes(view);
  bulbs.forEach(([b,L],i)=>{const on=lamp=='1'&&!inCave&&!+p.concrete||(+p.concrete&&lamp=='1');const f=+p.flicker?(Math.sin(t*37+i)>.2?1:.15):1;b.visible=on;L.intensity=on?5*f:0});
  hemi.intensity=lamp=='1'?.12:.03;faceL.intensity=lamp=='1'&&['face','hole','rubble'].includes(view)?5:0;caveL.intensity=lamp=='1'&&inCave?6:0;
  hole.visible=!!+p.hole||(!!+p.planks===false&&!+p.concrete&&(view=='rubble'||view=='hole'));planks.visible=!!+p.planks;concrete.visible=!!+p.concrete;
  rub.visible=view=='rubble'||!!p.rescue;
  const rs=+p.rescue||0;rescue.intensity=rs==1?2.5*(1+.5*Math.sin(t*3)):rs==2?14:0;rescG.visible=rs>0;rescG.scale.setScalar(rs==2?2.5:.5);
  const bn=+p.bread||0;breads.forEach((b,i)=>b.visible=i<bn);scr.visible=!!+p.scratch;pony.visible=!!+p.horse;
  // the eye
  const e=+p.eye||0;pool.material=e==2&&p.lamp=='b'?eyeLook:eyeMats[e];rings.forEach((m,i)=>{const ph=(t*.4+i/3)%1;m.visible=!!+p.ripple;m.scale.setScalar(.5+ph*4.2);m.material.opacity=.45*(1-ph)});
  hand.visible=!!+p.rise;hand.position.y=+p.rise?-6+Math.min(lt*1.3,5.6):-6;
  sinkG.visible=!!+p.sink;sinkG.position.set(.6,.05,-45.6);sinkG.material.opacity=Math.max(0,1-lt*.35);
  dust.visible=!!+p.dust;dust.userData.upd(t,.4);S.position.set(+p.shake?Math.sin(t*61)*.03:0,+p.shake?Math.sin(t*47)*.02:0,0);
  const team=[['bak',-.6],['erl',.4],['kan',1.0],['ser',-1.1],['muk',.9]];
  if(view=='drift'){team.slice(0,n).forEach(([k,x],i)=>{const c=P[i%2?'erlB':'bakB'];c.visible=true;c.position.set(i%2?.6:-.4,0,-3-i*1.6);if(lamp=='1')lampAt(i,c.position.x,1.75,c.position.z,0,1,-20,1)});
   if(+p.rescue==2){P.resc.visible=true;P.resc.position.set(.2,0,-8);}}
  if(view=='face'||view=='hole'||view=='rubble'){const pos=view=='rubble'?[[-.8,-26.2],[.7,-25.8],[1.1,-27.2],[-.3,-27.6],[0,-26]]:(view=='hole'?[[-1.1,-28.5],[1.1,-28.6],[-1.2,-27.2],[1.2,-27.3],[0,-28]]:[[-.9,-27.8],[.8,-28.4],[-.2,-26.6],[1.1,-27],[-1.1,-26]]);
   if(+p.dig){P.erlD.visible=P.kanD.visible=true;P.erlD.position.set(-.5,0,-23.2);P.kanD.position.set(.7,0,-23.4)}
   else team.slice(0,n).forEach(([k,x],i)=>{const c=P[k];c.visible=true;c.position.set(pos[i][0],0,pos[i][1]);if(lamp=='1')lampAt(i,pos[i][0],1.75,pos[i][1]+.1,view=='rubble'?0:.2,1,view=='rubble'?-22:-30,1)})}
  if(inCave){const ring=(a,r=7.4)=>[Math.cos(a)*r,-46+Math.sin(a)*r];
   if(+p.sit){[['bakS',-2.6],['erlS',-2.9],['kanS',3.05],['serS',-2.3]].slice(0,n).forEach(([k,a],i)=>{const [x,z]=ring(a,7.4);P[k].visible=true;P[k].position.set(x,0,z);if(lamp=='1')lampAt(i,x,1.1,z,0,0,-46,1)})}
   else if(view=='eye'&&n==1||+p.walk){const c=+p.walk?P.serW:P.ser;c.visible=true;const k=+p.walk?Math.min(lt*.25,1):0;c.position.set(1.7-k*.5,0,-40.9-k*.9);const x=c.position.x,z=c.position.z;lampAt(0,x,1.75,z,0,0,-46,lamp=='s'||lamp=='1')}
   else team.slice(0,n).forEach(([k,x],i)=>{const [px,pz]=ring(2.75+i*.28,5.9);const c=P[k];c.visible=true;c.position.set(px,0,pz);if(lamp=='1')lampAt(i,px,1.75,pz,0,0,-46,1)});
   if(lamp=='b'){const a=-.6-Math.min(lt*.12,1.6)-(view=='eye'?1.0:0);const [x,z]=ring(a,8.2);P.bakB.visible=true;P.bakB.position.set(x,0,z);lampAt(4,x,1.75,z,x*1.4,1.2,-46+(z+46)*1.4,1);
    const L=lamps[4].L;L.angle=.9;L.intensity=60}}
  if(view=='bones'){lampAt(0,4.6,1.8,-39.6,3,0,-42,lamp=='1')}
  if(view=='pool'&&n==0&&lamp=='1'){lampAt(0,4.2,2.2,-39.5,0,0,-46,1);lampAt(1,-3,2.2,-38.5,0,0,-46,1)}
  if(view=='eye'&&n!=1&&lamp!='b'&&lamp=='1'){lampAt(0,4.2,2.2,-39.5,0,0,-46,1)}}
 return {S,V,upd}}

/* ======================= SET: the mining town, Karaganda ======================= */
function setTown(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a1226,.02);const sky=lightRig(S);
 S.add(ridge(220,6,11,0x0a1226,-1));const grM=new THREE.MeshStandardMaterial({map:noiseTex([90,84,70],40,10,[40,40]),roughness:1}),snM=new THREE.MeshStandardMaterial({map:noiseTex([226,232,240],20,10,[40,40]),roughness:1});
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(240,240),grM);gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;S.add(gr);
 const steel=new THREE.MeshStandardMaterial({color:0x2a2a2e,metalness:.5,roughness:.6});const H=new THREE.Group();
 const leg=(x,z,x2,z2)=>{const a=V3(x,0,z),b=V3(x2,22,z2);const l=a.distanceTo(b);const m=new THREE.Mesh(new THREE.BoxGeometry(.6,l,.6),steel);m.position.copy(a.clone().add(b).multiplyScalar(.5));m.lookAt(b);m.rotateX(Math.PI/2);m.castShadow=true;H.add(m)};
 leg(-4,-3,-1.5,-1);leg(4,-3,1.5,-1);leg(-4,3,-1.5,1);leg(4,3,1.5,1);for(let y=4;y<22;y+=4){const w=4-y*.11;H.add(at(box(w*2,.3,.3,0x2a2a2e),0,y,-2.6+y*.07));H.add(at(box(w*2,.3,.3,0x2a2a2e),0,y,2.6-y*.07))}
 const wheel=new THREE.Mesh(new THREE.TorusGeometry(2.4,.2,8,32),steel);wheel.position.set(0,23,0);H.add(wheel);H.add(at(box(5,1.2,3,0x3a3a3e),0,22,0));
 [-1,1].forEach(s=>{const sp=new THREE.Mesh(new THREE.BoxGeometry(.15,4.6,.15),steel);sp.position.set(0,23,0);sp.rotation.z=s*.8;H.add(sp)});
 const bld=at(box(14,8,10,0x6a3a2a),0,4,-10);H.add(bld);for(let i=0;i<6;i++)H.add(at(box(1,1.4,.1,0xffc870,{em:0xffa040}),-5+i*2,5,-4.95));H.position.set(0,0,-30);S.add(H);
 const winM=H.children.filter(o=>o.material&&o.material.emissive&&o.geometry.parameters.width==1);
 const chim=at(new THREE.Mesh(new THREE.CylinderGeometry(.9,1.3,30,16),new THREE.MeshStandardMaterial({color:0x7a4a3a})),18,15,-44);S.add(chim);
 const steam=mists(10,24,[10,26,-50,-38],.35,7,0xd0d0d8);S.add(steam);
 const houses=[[-22,-8],[-34,-14],[24,-6],[36,-12]].map(([x,z],i)=>{const g=new THREE.Group();g.add(at(box(14,10,8,0x8a8478),0,5,0));for(let r=0;r<3;r++)for(let c=0;c<5;c++)g.add(at(box(1,1.2,.1,0x1a2030,{em:0xffb060}),-5+c*2.5,2.2+r*3,4.05));g.position.set(x,0,z);g.rotation.y=-x*.01;S.add(g);return g});
 const snow=dustBlow(3000,[-30,30,-40,20,20],9);snow.material.color.set(0xffffff);snow.material.size=.12;S.add(snow);
 const V={wide:[[14,4,30],[0,10,-30],50,'top']};
 function upd(p,t,lt,view){const k=TK(p.t);const dark=sky(k);const sn=+p.snow?1:0;gr.material=sn?snM:grM;snow.visible=!!sn;snow.userData.upd(t,1.2);
  houses.forEach(g=>g.children.forEach(o=>{if(o.material.emissive)o.material.emissiveIntensity=k!='day'?1.2:0}));steam.children.forEach((s,i)=>{s.position.y=24+((t*.6+i)%8)})}
 return {S,V,upd}}

/* ======================= world ======================= */
export async function makeWorld(canvas){
 const r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});r.setSize(1920,1080,false);r.setPixelRatio(1);
 r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.outputColorSpace=THREE.SRGBColorSpace;
 await loadSprites(['bak','erl','kan','ser','kanBack','erlBack','bakBack','serWalk','bakSit','erlSit','kanSit','serSit','erlDig','kanDig','bread','hand','pony']);
 const sets={mine:setMine(),town:setTown()};
 const cam=new THREE.PerspectiveCamera(45,16/9,.05,900);
 function render(spec,T,lt,pr){const st=sets[spec.set];const v=st.V[spec.view]||st.V.wide||Object.values(st.V)[0];const p=spec.p||{};
  st.upd(p,T,lt,spec.view in st.V?spec.view:Object.keys(st.V)[0]);
  const pos=V(...v[0]),look=V(...v[1]);const dir=look.clone().sub(pos);const e=pr<.5?2*pr*pr:1-Math.pow(-2*pr+2,2)/2;
  const k=spec.k??.12,side=new THREE.Vector3().crossVectors(dir,V(0,1,0)).normalize();
  pos.addScaledVector(dir,k*(spec.rev?1-e:e));pos.addScaledVector(side,(spec.dx||0)*(e-.5));
  const hh=.012*(spec.hand??1);pos.x+=nz(T*.6,1)*hh;pos.y+=nz(T*.5,2)*hh;look.x+=nz(T*.4,3)*hh*2;look.y+=nz(T*.45,4)*hh*2;
  cam.fov=v[2]*(spec.zoom||1);cam.position.copy(pos);cam.lookAt(look);cam.updateProjectionMatrix();
  if(!st.cards){st.cards=[];st.S.traverse(o=>{if(o.userData&&o.userData.bb)st.cards.push(o)})}
  const wp=new THREE.Vector3();st.cards.forEach(o=>{o.getWorldPosition(wp);o.rotation.y=Math.atan2(cam.position.x-wp.x,cam.position.z-wp.z)});
  r.render(st.S,cam);return v[3]||'bl'}
 return {render,sets}}
