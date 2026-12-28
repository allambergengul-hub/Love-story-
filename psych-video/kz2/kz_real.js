// =================== KZ realism pass: Poly Haven CC0 HDRIs + PBR textures ===================
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';
import {GroundedSkybox} from 'three/addons/objects/GroundedSkybox.js';
{
const pm=new THREE.PMREMGenerator(ren);pm.compileEquirectangularShader();
const rgbe=new RGBELoader(),TL0=new THREE.TextureLoader();
const H=async n=>{const t=await rgbe.loadAsync('../hdri/'+n+'_4k.hdr');t.mapping=THREE.EquirectangularReflectionMapping;return t};
const TX=(n,rx,ry,srgb=true)=>{const t=TL0.load('../hdri/tex/'+n+'.jpg');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
const PBR=(n,rx,ry,o={})=>new THREE.MeshStandardMaterial(Object.assign({map:TX(n+'_diff',rx,ry),normalMap:TX(n+'_nor',rx,ry,false),roughnessMap:TX(n+'_rough',rx,ry,false),roughness:1},o));
const meshes=sc=>{const a=[];sc.traverse(o=>{if(o.isMesh)a.push(o)});return a};
const isPlane=(o,w,h)=>o.geometry.type==='PlaneGeometry'&&Math.abs(o.geometry.parameters.width-w)<.01&&Math.abs(o.geometry.parameters.height-h)<.01;
const col=o=>o.material&&o.material.color?o.material.color.getHexString():'';
const env=(sc,t,i=.55,rot=0)=>{sc.environment=pm.fromEquirectangular(t).texture;sc.environmentIntensity=i;sc.environmentRotation.y=rot};
const dimLights=(sc,k)=>sc.traverse(o=>{if(o.isLight)o.intensity*=k});
const [hOff,hPark,hKit,hCafe,hSch]=await Promise.all(['poly_haven_studio','pretoria_gardens','kiara_interior','comfy_cafe','school_hall'].map(H));
env(TRN,hKit,.6,1.0);dimLights(TRN,.8);
// ---- OFFICE: laminate floor, plaster wall, real city in the windows, wood table ----
{const sc=OFF;env(sc,hOff,.7);dimLights(sc,.75);
 for(const o of meshes(sc)){
  if(isPlane(o,40,30))o.material=PBR('laminate_floor_02',14,10,{roughness:.9});
  else if(isPlane(o,40,8))o.material=PBR('beige_wall_001',12,2.4);
  else if(isPlane(o,2.6,1.6)){const t=TL0.load('../hdri/tex/window_city.jpg');t.colorSpace=THREE.SRGBColorSpace;o.material=new THREE.MeshBasicMaterial({map:t})}
  else if(col(o)==='a06a42'||col(o)==='6b4a30')o.material=PBR('wood_table_001',1,1);
  else if(col(o)==='f6f6f6')o.material=new THREE.MeshStandardMaterial({color:'#f4f4f2',roughness:.35});
  else if(col(o)==='c8763c')o.material=new THREE.MeshStandardMaterial({color:'#b8653a',roughness:.6});}}
// ---- CLASSROOM: wood floor, plaster walls ----
{const sc=CLS;env(sc,hSch,.6);dimLights(sc,.8);
 for(const o of meshes(sc)){
  if(isPlane(o,20,20))o.material=PBR('laminate_floor_02',8,8,{roughness:.85});
  else if(isPlane(o,20,6))o.material=PBR('white_plaster_02',6,1.8,{color:col(o)==='f2ead8'?'#f4ecdc':'#efe6d2'});
  else if(col(o)==='8a5a3a'||col(o)==='5a3a24'||col(o)==='e8d2a8')o.material=PBR('kitchen_wood',1,1);}}
// ---- CAFE: wood floor, plaster walls, wood panel ----
{const sc=CAFE;env(sc,hCafe,.7);dimLights(sc,.8);sc.fog=null;
 for(const o of meshes(sc)){
  if(isPlane(o,18,18))o.material=PBR('kitchen_wood',9,9,{roughness:.6});
  else if(isPlane(o,18,6))o.material=PBR('beige_wall_001',6,2);
  else if(isPlane(o,18,1.1))o.material=PBR('wood_table_001',6,.4);
  else if(isPlane(o,2.2,1.9)){const t=TL0.load('../hdri/tex/window_city.jpg');t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(.71,1);t.offset.set(.1+(o.position.x+2.6)/5.2*.18,0);o.material=new THREE.MeshBasicMaterial({map:t})}
  else if(col(o)==='7a4a2c'||col(o)==='5a3a24')o.material=PBR('wood_table_001',1,1);}}
// ---- KITCHEN (jar): real kitchen behind, soft focus ----
{const sc=JAR;sc.background=hKit;sc.backgroundBlurriness=.05;sc.backgroundIntensity=.9;sc.backgroundRotation.y=-1.2;env(sc,hKit,.8,-1.2);dimLights(sc,.7);
 for(const o of meshes(sc)){
  if(isPlane(o,30,30))o.material=new THREE.ShadowMaterial({opacity:.3});
  else if(isPlane(o,30,8))o.visible=false;
  else if(col(o)==='c47b48')o.material=PBR('kitchen_wood',1.5,1);
  else if(col(o)==='ffffff'&&o.geometry.type!=='PlaneGeometry')o.material=new THREE.MeshStandardMaterial({color:'#f2f0ec',roughness:.25});}}
// ---- PARK: real park around (ground-projected), pond stays, cartoon trees go ----
{const sc=PRK;sc.fog=null;sc.background=null;env(sc,hPark,.9);dimLights(sc,.6);
 const sky=new GroundedSkybox(hPark,1.6,90);sky.position.y=1.6-.01;sc.add(sky);
 for(const o of meshes(sc)){
  if(isPlane(o,60,60)){o.material=new THREE.ShadowMaterial({opacity:.35});o.position.y=.002}
  else if(isPlane(o,60,1.6))o.visible=false;
  else if(o.geometry.type==='CircleGeometry'&&col(o)==='5aa9e6')o.material=new THREE.MeshPhysicalMaterial({color:'#3d6d86',roughness:.04,metalness:0,clearcoat:1,envMapIntensity:1.4});
  else if(['4f9d55','63b060','3f8a48'].includes(col(o))&&o.geometry.type==='SphereGeometry'&&o.position.y>1.2)o.visible=false;
  else if(col(o)==='7a4a2c'&&o.geometry.type==='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-1.4)<.01)o.visible=false;}}
}
