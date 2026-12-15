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

/* ---------- part-2 helpers ---------- */
const TK=k=>k=='dawn'?'morn':(k||'night');
function carModel(){const g=new THREE.Group(),body=0xb4b8bc;
 g.add(at(box(4.2,.7,1.8,body,{r:.5,em:0x1c2026}),0,.6,0));const cab=box(2.3,.65,1.66,body,{r:.5,em:0x1c2026});cab.position.set(-.2,1.27,0);g.add(cab);
 const glass=new THREE.MeshStandardMaterial({color:0x10161e,roughness:.2,metalness:.4});[[.96,1.27,0,.05,.56,1.5],[-1.36,1.27,0,.05,.56,1.5],[-.2,1.27,.84,2.1,.52,.02],[-.2,1.27,-.84,2.1,.52,.02]].forEach(([x,y,z,w,h,d])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),glass);m.position.set(x,y,z);g.add(m)});
 [[1.35,.9],[1.35,-.9],[-1.35,.9],[-1.35,-.9]].forEach(([x,z])=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.24,16),new THREE.MeshStandardMaterial({color:0x111111}));w.rotation.x=Math.PI/2;w.position.set(x,.34,z);g.add(w)});
 const hlM=new THREE.MeshBasicMaterial({color:0x333333});[.6,-.6].forEach(z=>{const h=new THREE.Mesh(new THREE.PlaneGeometry(.3,.16),hlM);h.position.set(2.11,.72,z);h.rotation.y=Math.PI/2;g.add(h)});
 const hl=new THREE.SpotLight(0xfff2d0,0,40,.5,.5,1.2);hl.position.set(2.2,.8,0);hl.target.position.set(12,0,0);hl.castShadow=true;hl.shadow.mapSize.set(1024,1024);g.add(hl,hl.target);
 const hg=[.6,-.6].map(z=>{const s=glowSprite('rgba(255,245,220,1)',.9);s.position.set(2.25,.72,z);g.add(s);return s});
 g.userData.lights=on=>{hl.intensity=on?60:0;hlM.color.set(on?0xffffff:0x333333);hg.forEach(s=>s.visible=on)};g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
function scratchTex(green){return ctex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<5;i++){const x0=60+i*34,y0=30+i*6;
 x.strokeStyle=green?'rgba(60,200,140,.95)':'rgba(40,30,20,.75)';x.lineWidth=green?7:6;x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo(x0+20,y0+100,x0+28,y0+200);x.stroke();
 if(green){x.strokeStyle='rgba(140,255,200,.6)';x.lineWidth=2;x.stroke()}}})}
function prints(n,rad,cx,cz){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:0x1a120a,transparent:true,opacity:.85});
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2,side=i%2?.1:-.1,r=rad+side;const f=new THREE.Mesh(new THREE.CircleGeometry(.11,10),m);f.scale.set(1,1.9,1);f.rotation.x=-Math.PI/2;f.rotation.z=-a;f.position.set(cx+Math.cos(a)*r,.03,cz+Math.sin(a)*r);g.add(f)}return g}

/* ======================= SET: the village (grandparents' house, spring 2025) ======================= */
function setVillage(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a1226,.02);const sky=lightRig(S);
 S.add(ridge(220,10,11,0x0a1226,-1));const gr=ground([112,104,74],240,.6);S.add(gr);
 const road=new THREE.Mesh(new THREE.PlaneGeometry(200,6),new THREE.MeshStandardMaterial({map:noiseTex([110,96,72],50,6,[60,3]),roughness:1}));road.rotation.x=-Math.PI/2;road.position.set(-40,.02,9);road.receiveShadow=true;S.add(road);
 const home=clayHouse(1);S.add(home.g);home.g.children[0].material.color.set(0xf4f0e8);
 home.g.children.forEach(o=>{if(o.isMesh&&o.position.z==5&&Math.abs(o.position.x-1.7)<.01&&o.geometry.parameters&&o.geometry.parameters.width==1.1)o.material=new THREE.MeshStandardMaterial({color:0x2a5aa0})});
 const others=[[-12,1],[12,2],[-24,3],[24,4],[-36,5]].map(([x,s])=>{const h=clayHouse(s+3);h.g.position.set(x,0,0);S.add(h.g);return h});
 for(let i=0;i<8;i++){const x=20-i*12;S.add(at(box(.14,6,.14,0x3a2a1c),x,3,12.4));S.add(at(box(.08,.08,1.2,0x3a2a1c),x,5.6,12.4))}
 const trees=[[-8,12.5],[14,13],[-20,12.2],[26,12.5]].map(([x,z],i)=>{const t=card('tree',5+i%2,{em:0,bb:false});t.position.set(x,0,z);S.add(t);return t});
 const car=carModel();car.position.set(6.8,0,8.4);car.rotation.y=Math.PI;S.add(car);
 const dog=card('dog',.8,{em:0x606060});dog.position.set(.9,0,4.1);S.add(dog);
 const tim=card('tim',1.78,{em:0x404040}),apa=card('apa',1.6,{em:0x404040});S.add(tim,apa);
 const z=card('zhez',1.8,{em:0x9aa0a8});S.add(z);const zL=new THREE.PointLight(0xb0c8ff,0,5,1.5);S.add(zL);
 const p1=prints(46,7.2,0,1.2),p2=prints(40,5.4,0,1.0);S.add(p1,p2);
 const V={wide:[[11,3.2,21],[-2,1.2,0],48,'top'],house:[[2.6,1.7,15.5],[0.6,1.3,2],44,'top'],dog:[[0.3,1.05,2.7],[1.7,.5,9],46,'tl'],
  yard:[[7,7,11],[0,0,1.5],52,'top'],window:[[-1.2,1.6,10],[-1.5,1.5,2.3],40,'tl'],gate:[[-.6,1.55,2.9],[1.7,1.1,6.4],42,'tl'],road:[[4,1.3,9],[-40,1.2,9],44,'top']};
 function upd(p,t,lt,view){const k=TK(p.t);const dark=sky(k);const lit=dark||k=='dusk';
  others.forEach((h,i)=>{const on=lit&&i%2==0;h.winM.emissiveIntensity=on?1.3:0;h.L.intensity=on?2.5:0;h.G.visible=on});
  const lp=+p.lamp?1:lit?1:0;home.winM.emissiveIntensity=lp?1.5:0;home.L.intensity=lp?3:0;home.G.visible=!!lp;
  car.visible=!!+p.car;car.userData.lights(false);dog.visible=!!+p.dog;
  tim.visible=!!p.tim&&p.tim!='0';tim.position.set(...(view=='dog'?[2.5,0,4.6]:view=='house'?[2.2,0,6.6]:[2.6,0,6.6]));
  apa.visible=!!+p.apa;apa.position.set(1.0,0,5.6);
  const zz=p.z;z.visible=!!zz;zL.intensity=0;
  if(zz=='gate'){z.position.set(1.7,0,6.5);zL.intensity=3;zL.position.set(1.5,1.4,5.8)}
  if(zz=='far'){z.position.set(-30,0,8.6)}
  p1.visible=p.prints=='1';p2.visible=p.prints=='2'}
 return {S,V,upd}}

/* ======================= SET: grandfather's room ======================= */
function setRoom(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x05060a,.05);
 const wallT=noiseTex([200,190,170],50,24,[3,1.4]),plaster=new THREE.MeshStandardMaterial({map:wallT,roughness:1});
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshStandardMaterial({map:planks([3,3]),roughness:.85}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 const ce=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshStandardMaterial({color:0x6a5a46,roughness:1}));ce.rotation.x=Math.PI/2;ce.position.y=2.7;S.add(ce);
 const wall=(w,h,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),plaster);m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;S.add(m)};
 wall(3.6,2.7,-1.2,1.35,-2.5,0);wall(1.4,2.7,2.3,1.35,-2.5,0);wall(1.0,1.2,1.1,.6,-2.5,0);wall(1.0,.5,1.1,2.45,-2.5,0);
 wall(5,2.7,-3,1.35,0,Math.PI/2);wall(5,2.7,0,1.35,2.5,Math.PI);
 wall(2.9,2.7,3,1.35,-1.05,-Math.PI/2);wall(1.1,2.7,3,1.35,1.95,-Math.PI/2);wall(1.0,.6,3,2.4,.9,-Math.PI/2);
 [[1.1,1.2,1.08,.08],[1.1,2.2,1.08,.08],[.6,1.7,.08,1.08],[1.6,1.7,.08,1.08],[1.1,1.7,1.0,.05],[1.1,1.7,.05,1.0]].forEach(([x,y,w,h])=>S.add(at(box(w,h,.12,0xe8e8e0),x,y,-2.5)));
 const outN=new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshBasicMaterial({map:skyTex([[0,'#0a1430'],[.6,'#1a2a52'],[1,'#34467a']]),fog:false}));outN.position.set(1.1,1.8,-6);S.add(outN);
 const outD=new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshBasicMaterial({color:0xd8e4f0,fog:false}));outD.position.set(1.1,1.8,-5.9);S.add(outD);
 [[3,1.05,.4,.1,2.15,.12],[3,1.05,1.4,.1,2.15,.12],[3,2.12,.9,.12,.1,1.1]].forEach(([x,y,z,w,h,d])=>S.add(at(box(w,h,d,0x3a2414),x,y,z)));
 const door=box(.06,2.05,1.0,0xd8d4c4);door.position.set(3,1.03,.9);S.add(door);
 const scO=new THREE.Mesh(new THREE.PlaneGeometry(.8,.8),new THREE.MeshBasicMaterial({map:scratchTex(false),transparent:true,depthWrite:false}));scO.position.set(2.96,1.25,.9);scO.rotation.y=-Math.PI/2;S.add(scO);
 const scG=new THREE.Mesh(new THREE.PlaneGeometry(.8,.8),new THREE.MeshBasicMaterial({map:scratchTex(true),transparent:true,depthWrite:false}));scG.position.set(2.955,1.25,.9);scG.rotation.y=-Math.PI/2;S.add(scG);
 const scL=new THREE.PointLight(0x40ffa0,0,2,2);scL.position.set(2.6,1.25,.9);S.add(scL);
 const carpet=card('carpet',1.15,{shadow:false,em:0,bb:false});carpet.position.set(-1.75,1.15,-2.48);S.add(carpet);
 S.add(at(box(2.5,.42,1.25,0x4a2e1a),-1.7,.21,-1.88));S.add(at(box(2.4,.12,1.15,0xe8e0d0),-1.7,.48,-1.88));
 S.add(at(box(.7,.05,.5,0x4a2e1a),.15,.75,-2.15));[[-.15,-2.33],[.45,-2.33],[-.15,-1.97],[.45,-1.97]].forEach(([x,z])=>S.add(at(box(.05,.75,.05,0x3a2414),x,.375,z)));
 const lamp=card('lamp',.36,{shadow:false,em:0x221a10,bb:false});lamp.position.set(.15,.775,-2.15);S.add(lamp);
 const lampOff=card('lampOff',.58,{shadow:false,bb:false});lampOff.position.set(.15,.775,-2.15);S.add(lampOff);
 const L=new THREE.PointLight(0xff9a40,6,12,1.4);L.position.set(.15,1.0,-1.95);L.castShadow=true;L.shadow.mapSize.set(1024,1024);L.shadow.bias=-.004;L.shadow.radius=4;S.add(L);
 const lg=glowSprite('rgba(255,170,80,.9)',1.2);lg.position.set(.15,.98,-2.1);S.add(lg);
 S.add(at(box(.9,1.6,.8,0xd8d0c0),2.4,.8,1.9));const stoveF=new THREE.Mesh(new THREE.PlaneGeometry(.3,.2),new THREE.MeshBasicMaterial({color:0xff7a2a}));stoveF.position.set(1.94,.4,1.9);stoveF.rotation.y=-Math.PI/2;S.add(stoveF);
 const moon=new THREE.SpotLight(0x8aa6ff,0,14,.45,.4,1);moon.position.set(.2,3.6,-6.5);moon.target.position.set(-1.2,.5,-1.6);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);S.add(moon,moon.target);
 const hemi=new THREE.HemisphereLight(0x3a4a7a,0x140c08,.15);S.add(hemi);
 const sun=new THREE.DirectionalLight(0xfff0d0,0);sun.position.set(2,5,-9);sun.target.position.set(-1,0,0);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);S.add(sun,sun.target);
 const ata=card('ataLie',.42,{bb:false,em:0x404040});ata.position.set(-1.62,.55,-1.55);ata.rotation.x=-1.0;S.add(ata);
 const apa=card('granny',1.0,{bb:false,em:0x404040});apa.position.set(-.55,0,-1.0);apa.rotation.y=.35;S.add(apa);
 const C={1:card('tim',1.78,{bb:false,em:0x505050}),sit:card('timSit',.92,{bb:false,em:0x505050}),back:card('timBack',1.78,{bb:false,em:0x505050})};
 C[1].position.set(1.0,0,-1.2);C[1].rotation.y=-.3;C.sit.position.set(.3,0,-.9);C.sit.rotation.y=-.2;C.back.position.set(2.1,0,.7);C.back.rotation.y=-1.3;Object.values(C).forEach(c=>S.add(c));
 const V={wide:[[1.2,1.75,2.7],[-1.4,.8,-2.2],54,'tr'],bed:[[-.3,1.5,.4],[-2.0,.6,-1.8],42,'tr'],door:[[-1.3,1.5,-.4],[3,1.2,.9],44,'tl'],
  lamp:[[.6,1.15,-1.1],[.15,.9,-2.15],34,'tl'],window:[[-.4,1.15,1.0],[1.1,1.5,-2.5],44,'tl']};
 function upd(p,t,lt,view){const day=+p.day||0,l=+(p.l??1);
  const fl=1+.07*nz(t*2.2,1);L.intensity=l*5.5*fl;lg.material.opacity=l*fl*(day?.4:1);lamp.visible=l>0;lampOff.visible=!lamp.visible;
  moon.intensity=day?0:(l>0?6:18);hemi.intensity=day?.9:(l>0?.16:.35);hemi.color.set(day?0xfff0e0:0x3a4a7a);sun.intensity=day?2.4:0;outD.visible=!!day;outN.visible=!day;
  S.fog.density=day?.01:.05;ata.visible=p.ata=='bed';apa.visible=!!+p.apa;
  for(const c in C)C[c].visible=String(p.tim)==c;if(view=='door'&&C.back.visible)C.back.position.set(2.4,0,1.6);
  const sc=p.scratch;scO.visible=!!sc;scG.visible=sc=='green';scL.intensity=sc=='green'?1.2*(1+.2*nz(t*2,4)):0}
 return {S,V,upd}}

/* ======================= SET: the cemetery ======================= */
function setGraves(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a1226,.03);const sky=lightRig(S);
 S.add(ridge(200,8,21,0x0a1020,-1));const gr=ground([96,88,66],240,.6);S.add(gr);
 const grass=reedField([[-30,30,-40,12,2200,.2,.5]],0x4a4a2a,57);S.add(grass);
 const hill=new THREE.Mesh(new THREE.SphereGeometry(14,32,16),new THREE.MeshStandardMaterial({map:noiseTex([96,84,62],40,8,[6,6]),roughness:1}));hill.scale.set(1.4,.25,1);hill.position.set(-9,-.5,-34);hill.receiveShadow=true;S.add(hill);
 const rr=R(99),G=new THREE.Group();S.add(G);
 for(let i=0;i<46;i++){const x=-24+rr()*48,z=-34+rr()*30;if(Math.hypot(x,z)<4.5)continue;const y=Math.hypot((x+9)/19,(z+34)/14)<1?Math.max(0,3.0*(1-Math.hypot((x+9)/19,(z+34)/14)**2)):0;
  if(rr()<.35){const m=new THREE.Group();const w=1.6+rr(),d=1.6+rr();m.add(at(box(w,1.4+rr()*.6,d,0x8a7a62),0,.8,0));const dome=new THREE.Mesh(new THREE.SphereGeometry(Math.min(w,d)*.45,16,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0x7a6a54,roughness:1}));dome.position.y=1.6;dome.castShadow=true;m.add(dome);m.position.set(x,y,z);m.rotation.y=rr();G.add(m)}
  else{const c=card('grave',.8+rr()*.7,{em:0x101010,bb:false});c.position.set(x,y,z);c.rotation.y=(rr()-.5)*.4;c.material.color.set(0xa89aa0);G.add(c)}}
 const mound=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),new THREE.MeshStandardMaterial({map:noiseTex([82,64,46],40,6,[2,2]),roughness:1}));mound.scale.set(.9,.35,1.7);mound.castShadow=mound.receiveShadow=true;S.add(mound);
 const st=box(.9,1.3,.14,0x141416,{r:.3});st.position.set(0,.65,-1.95);S.add(st);
 const gate=new THREE.Group();gate.add(at(box(.3,2.6,.3,0x6a5a48),-1.4,1.3,0));gate.add(at(box(.3,2.6,.3,0x6a5a48),1.4,1.3,0));gate.add(at(box(3.2,.25,.3,0x6a5a48),0,2.6,0));
 const cres=new THREE.Mesh(new THREE.TorusGeometry(.25,.05,8,24,Math.PI*1.4),new THREE.MeshStandardMaterial({color:0x9a8a6a}));cres.position.set(0,3.05,0);cres.rotation.z=-.7;gate.add(cres);
 for(let x=-14;x<14;x+=.3){if(Math.abs(x)<1.4)continue;gate.add(at(box(.04,1.2,.04,0x1a1a1e,{r:.4}),x,.6,0))}gate.add(at(box(28,.05,.05,0x1a1a1e),0,1.1,0));gate.add(at(box(28,.05,.05,0x1a1a1e),0,.2,0));gate.position.set(0,0,9);S.add(gate);
 const crowd=card('crowd',1.75,{em:0x303030});crowd.position.set(-1.0,0,2.8);S.add(crowd);
 const mul=card('mullah',1.8,{em:0x505050});mul.position.set(-1.5,0,-1.0);S.add(mul);
 const tim=card('tim',1.78,{em:0x404040}),timB=card('timBack',1.78,{em:0x404040});S.add(tim,timB);
 const z=card('zhez',1.9,{em:0xc0c8d0,basic:true});z.position.set(-6.5,2.4,-27);S.add(z);
 const V={wide:[[4.5,2.6,10],[0,.6,-2],48,'top'],crowd:[[4.6,2.7,8.8],[-.6,.5,-1.2],44,'top'],mound:[[2.2,1.3,3.6],[0,.4,-.8],40,'tr'],
  gate:[[.6,1.55,16.5],[0,1.3,8],44,'tl'],fence:[[3.2,.95,10.6],[4.6,.7,9],34,'tl'],hill:[[.4,1.7,13],[-6.5,3.4,-27],13,'top']};
 function upd(p,t,lt,view){const k=TK(p.t);sky(k);grass.userData.upd(t);
  crowd.visible=!!+p.crowd;mul.visible=!!+p.mullah;tim.visible=p.tim=='1';tim.position.set(2.0,0,2.6);timB.visible=p.tim=='back';timB.position.set(.4,0,12.6-lt*.2);
  st.visible=true;z.visible=p.z=='far'}
 return {S,V,upd}}

/* ======================= SET: the old well at the Red Hill (Kyzyl-Tobe) ======================= */
function setWell(){const S=new THREE.Scene();S.fog=new THREE.FogExp2(0x0a1226,.02);const sky=lightRig(S);
 S.add(ridge(220,8,31,0x0a1226,-1));const gr=ground([92,124,62],240,.5);S.add(gr);
 const grass=reedField([[-26,26,-30,20,4200,.2,.55]],0x5a8a34,77);S.add(grass);
 const red=new THREE.Mesh(new THREE.SphereGeometry(30,40,20),new THREE.MeshStandardMaterial({map:noiseTex([120,58,40],40,8,[6,6]),roughness:1}));red.scale.set(1.6,.32,1);red.position.set(-10,-2,-60);S.add(red);
 const clay=new THREE.MeshStandardMaterial({map:noiseTex([176,116,86],50,12,[2,1]),roughness:1});const ru=new THREE.Group();S.add(ru);const rr=R(5);
 [[-7,-10,5,2.4,.6,.3],[-3,-12,4,1.6,.6,0],[3,-11,6,2.8,.6,-.2],[7,-8,.6,2.0,4,0],[-9,-6,.6,1.4,3,0]].forEach(([x,z,w,h,d,ry])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),clay);m.position.set(x,h/2,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;ru.add(m);
  for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.3,.4),clay);b.position.set(x+(rr()-.5)*w,h+.15*(i%2),z);b.rotation.y=rr();ru.add(b)}});
 const arch=new THREE.Mesh(new THREE.TorusGeometry(1.4,.4,8,20,Math.PI),clay);arch.position.set(0,2.6,-12.2);ru.add(arch);ru.add(at(new THREE.Mesh(new THREE.BoxGeometry(.8,2.6,.8),clay),-1.4,1.3,-12.2));ru.add(at(new THREE.Mesh(new THREE.BoxGeometry(.8,2.6,.8),clay),1.4,1.3,-12.2));
 const wellM=new THREE.MeshStandardMaterial({map:noiseTex([120,114,104],60,18,[4,1]),roughness:.9});const well=new THREE.Mesh(new THREE.CylinderGeometry(.9,.95,.75,28,1,true),wellM);well.material.side=THREE.DoubleSide;well.position.y=.375;well.castShadow=well.receiveShadow=true;S.add(well);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(.92,.1,8,32),wellM);rim.rotation.x=Math.PI/2;rim.position.y=.76;S.add(rim);
 const hole=new THREE.Mesh(new THREE.CircleGeometry(.86,28),new THREE.MeshBasicMaterial({color:0x000000}));hole.rotation.x=-Math.PI/2;hole.position.y=.5;S.add(hole);
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(.55,.5),new THREE.MeshBasicMaterial({map:scratchTex(true),transparent:true,depthWrite:false}));scr.position.set(.62,.42,.66);scr.rotation.y=Math.PI/4;S.add(scr);
 const scr2=new THREE.Mesh(new THREE.PlaneGeometry(.3,.6),new THREE.MeshBasicMaterial({map:ctex(64,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='rgba(60,210,150,.95)';x.lineWidth=8;x.beginPath();x.moveTo(32,0);x.lineTo(30,h);x.stroke()}),transparent:true,depthWrite:false}));scr2.position.set(.2,.4,.9);scr2.rotation.y=.2;S.add(scr2);
 const fire=campfire();fire.position.set(1.7,0,1.3);S.add(fire);const wood=new THREE.Group();for(let i=0;i<5;i++)wood.add(at(box(.6,.08,.08,0x3a2412),2.7,.05+i*.08,.4,i*.3));S.add(wood);
 const car=carModel();car.position.set(6.2,0,5.4);car.rotation.y=Math.PI+.75;S.add(car);
 const C={sit:card('timSit',.92,{em:0x303030}),fire:card('timFire',2.6,{em:0x404040}),1:card('tim',1.78,{em:0x303030})};C.sit.position.set(2.6,0,2.2);C.fire.position.set(2.4,0,2.0);C[1].position.set(2.6,0,2.4);Object.values(C).forEach(c=>S.add(c));
 const dog=card('dog',.75,{em:0x505050});dog.position.set(3.2,0,1.5);S.add(dog);
 const z=card('zhez',1.8,{em:0x8a9098}),zc=card('zhezClaw',1.85,{em:0x8a9098});S.add(z,zc);
 const V={wide:[[10,3.2,13],[-1,1,-4],48,'top'],well:[[1.9,1.1,2.3],[0,.5,0],36,'tl'],fire:[[5.2,1.5,5.0],[.8,.6,-.2],44,'top'],
  edge:[[4.4,1.35,2.0],[-5,1,2.6],44,'top'],z:[[3.4,1.3,1.6],[-2,1.1,2.4],40,'top'],car:[[2.4,1.7,10.5],[6.2,.8,5.4],40,'tl']};
 function upd(p,t,lt,view){const k=TK(p.t);const dark=sky(k);grass.userData.upd(t);
  const f=+(p.fire??0);fire.visible=true;fire.userData.upd(t,f>0);const fl=fire.children.find(o=>o.isPointLight);if(fl)fl.intensity*=[0,.35,.7,1.25][f];
  fire.children.filter(o=>o.isSprite).forEach(s=>{s.material.opacity=Math.min(s.material.opacity,f>0?[0,.5,.8,1][f]:0)});
  const cl=p.car;car.visible=!!cl;car.userData.lights(cl=='lights');
  for(const c in C)C[c].visible=String(p.tim)==c;dog.visible=!!+p.dog;
  const zz=p.z;z.visible=zc.visible=false;
  if(zz=='far'){z.visible=true;z.position.set(-10,0,4.6)}
  else if(zz){const d=+zz;const o=d<=1?zc:z;o.visible=true;o.position.set(1.7-d*.75,0,1.3+d*.2)}}
 return {S,V,upd}}

/* ======================= world ======================= */
export async function makeWorld(canvas){
 const r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});r.setSize(1920,1080,false);r.setPixelRatio(1);
 r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.outputColorSpace=THREE.SRGBColorSpace;
 await loadSprites(['tim','timBack','timScared','timSit','timFire','ataLie','zhez','zhezClaw','mullah','crowd','apa','granny','dog','tree','grave','carpet','lamp','lampOff']);
 const sets={village:setVillage(),room:setRoom(),graves:setGraves(),well:setWell()};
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
