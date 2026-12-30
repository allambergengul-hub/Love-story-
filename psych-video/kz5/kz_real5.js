// =================== KZ5 realism pass: Poly Haven CC0 HDRIs + PBR textures ===================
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
const [hKit,hCafe,hSch,hPark,hLob]=await Promise.all(['kiara_interior','comfy_cafe','school_hall','pretoria_gardens','newman_lobby'].map(H));
// ---- BEDROOM: laminate floor, plaster walls, wood furniture, velvet blanket; dim night env ----
{const sc=BED;env(sc,hKit,.22,2.4);
 for(const o of meshes(sc)){
  if(isPlane(o,16,16))o.material=PBR('laminate_floor_02',6,6,{color:'#8a8fb8',roughness:.8});
  else if(isPlane(o,16,7))o.material=PBR('white_plaster_02',5,2.2,{color:'#7f8bc4'});
  else if(['3a2c5c','33264f','2b2546'].includes(col(o)))o.material=PBR('wood_cabinet_worn_long',1,1,{color:'#9a8478'});
  else if(col(o)==='4b62b3')o.material=PBR('velour_velvet',2,2,{color:'#5b74c8'});
  else if(col(o)==='d9dcf0'||col(o)==='f2f1fb')o.material=new THREE.MeshStandardMaterial({color:'#eef0fb',roughness:.9});}}
// ---- CLASSROOM: wood floor, plaster walls ----
{const sc=CLS;env(sc,hSch,.6);dimLights(sc,.8);
 for(const o of meshes(sc)){
  if(isPlane(o,20,20))o.material=PBR('laminate_floor_02',8,8,{roughness:.85});
  else if(isPlane(o,20,6))o.material=PBR('white_plaster_02',6,1.8,{color:col(o)==='f2ead8'?'#f4ecdc':'#efe6d2'});
  else if(col(o)==='8a5a3a'||col(o)==='5a3a24'||col(o)==='e8d2a8')o.material=PBR('kitchen_wood',1,1);}}/* CAFE skipped
// ---- CAFE: wood floor, plaster walls, wood panel ----
{const sc=CAFE;env(sc,hCafe,.7);dimLights(sc,.8);sc.fog=null;
 for(const o of meshes(sc)){
  if(isPlane(o,18,18))o.material=PBR('kitchen_wood',9,9,{roughness:.6});
  else if(isPlane(o,18,6))o.material=PBR('beige_wall_001',6,2);
  else if(isPlane(o,18,1.1))o.material=PBR('wood_table_001',6,.4);
  else if(isPlane(o,2.2,1.9)){const t=TL0.load('../hdri/tex/window_city.jpg');t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(.71,1);t.offset.set(.1+(o.position.x+2.6)/5.2*.18,0);o.material=new THREE.MeshBasicMaterial({map:t})}
  else if(col(o)==='7a4a2c'||col(o)==='5a3a24')o.material=PBR('wood_table_001',1,1);}}*/
// ---- HALL (living room + kitchen): wood floor, plaster walls, wood door frame ----
{const sc=HAL;env(sc,hKit,.75,-1.2);dimLights(sc,.8);sc.background=hKit;sc.backgroundBlurriness=.35;sc.backgroundIntensity=.55;
 for(const o of meshes(sc)){
  if(isPlane(o,14,14))o.material=PBR('kitchen_wood',7,7,{roughness:.6});
  else if(col(o)==='f6c9b0')o.material=PBR('white_plaster_02',2,1.5,{color:'#f3d6c4'});
  else if(col(o)==='b9d8f0')o.material=PBR('white_plaster_02',2,1.5,{color:'#cfe0ee'});
  else if(col(o)==='8a5a3a')o.material=PBR('wood_table_001',1,1);
  else if(col(o)==='41b3a3')o.material=PBR('velour_velvet',2,2,{color:'#3f9c8f'});}}
// ---- DIVE: soft underwater env ----
{const sc=DIVE;env(sc,hPark,.35);}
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
