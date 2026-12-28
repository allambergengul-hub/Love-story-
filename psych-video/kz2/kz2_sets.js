// =================== KZ2: stranger-on-a-train effect — new sets, characters, overlays ===================
Object.assign(TAG,{H:['ХМ','#ff7a45'],S:['АҒАЙ','#8a6a4a'],O:['АНАСЫ','#b5485a'],U:['ДАНА','#2e9e8b'],A:['АМИГДАЛА','#e2453c'],M:['МЕНЕДЖЕР','#2f6fd6']});
const k2TL=new THREE.TextureLoader();
const k2T=(n,rx=1,ry=1,srgb=true)=>{const t=k2TL.load('../hdri/tex/'+n+'.jpg');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
const k2PBR=(n,rx,ry,o={})=>new THREE.MeshStandardMaterial(Object.assign({map:k2T(n+'_diff',rx,ry),normalMap:k2T(n+'_nor',rx,ry,false),roughnessMap:k2T(n+'_rough',rx,ry,false),roughness:1},o));
// ---------- character looks ----------
const capF=(F=1)=>(C)=>{const m=C[0]+8*F,y=C[1]+24;return `<path d="M${C[0]-54} ${C[1]-26} C${C[0]-56} ${C[1]-78} ${C[0]+56} ${C[1]-78} ${C[0]+54} ${C[1]-26}Z" fill="#5d544b" stroke="${K}" stroke-width="5"/><path d="M${C[0]+20*F} ${C[1]-30} q${44*F} -6 ${64*F} 6 q${-22*F} 10 ${-64*F} 4z" fill="#4a423a" stroke="${K}" stroke-width="4"/><path d="M${m-20} ${y-9} q10 -9 20 -2 q10 -7 20 2 q-10 7 -20 3 q-10 4 -20 -3z" fill="#4a3426" stroke="${K}" stroke-width="2.5"/>`};
const scarfF=(C)=>`<path d="M${C[0]-58} ${C[1]+10} C${C[0]-64} ${C[1]-84} ${C[0]+64} ${C[1]-84} ${C[0]+58} ${C[1]+10} C${C[0]+44} ${C[1]-36} ${C[0]-44} ${C[1]-36} ${C[0]-58} ${C[1]+10}Z" fill="#e0a83e" stroke="${K}" stroke-width="5"/>${[[-30,-44],[0,-56],[30,-44],[-44,-14],[44,-14]].map(([x,y])=>`<circle cx="${C[0]+x}" cy="${C[1]+y}" r="6" fill="#b5485a"/>`).join('')}`;
const danaHair=(C)=>`<path d="M${C[0]-60} ${C[1]+40} C${C[0]-70} ${C[1]-50} ${C[0]-30} ${C[1]-72} ${C[0]} ${C[1]-70} C${C[0]+30} ${C[1]-72} ${C[0]+70} ${C[1]-50} ${C[0]+60} ${C[1]+40} L${C[0]+48} ${C[1]+40} C${C[0]+50} ${C[1]-4} ${C[0]+42} ${C[1]-30} ${C[0]+18} ${C[1]-40} C${C[0]} ${C[1]-30} ${C[0]-30} ${C[1]-36} ${C[0]-46} ${C[1]-14} L${C[0]-48} ${C[1]+40}Z" fill="#2a1a14" stroke="${K}" stroke-width="5"/>`;
const psyHair=(C)=>bunHair(C)+glassesF(1)(C);
const STRG=F=>({shirt:'#7b6550',bubble:capF(F)}),MOM={shirt:'#b5485a',bubble:scarfF},DANA={shirt:'#2e9e8b',bubble:danaHair};
const propGls=(p)=>`<g transform="translate(${p[0]} ${p[1]-30})"><rect x="-13" y="-22" width="26" height="40" rx="3" fill="#c8731e" stroke="${K}" stroke-width="3.5" opacity=".95"/><path d="M-15 -4 h30 v22 h-30z" fill="#b9b9c4" stroke="${K}" stroke-width="3.5"/><path d="M15 0 q12 0 12 9 q0 9 -12 9" fill="none" stroke="${K}" stroke-width="3.5"/></g>`;
const propPh2=(p)=>`<g transform="translate(${p[0]} ${p[1]-26}) rotate(-10)"><rect x="-15" y="-28" width="30" height="52" rx="6" fill="#16141b"/><rect x="-11" y="-23" width="22" height="40" rx="3" fill="#7ad3ff"/></g>`;
const propPn2=(p)=>`<path d="M${p[0]} ${p[1]-6} l18 -40" stroke="#2f6fd6" stroke-width="7" stroke-linecap="round"/>`;
// ---------- TRAIN COMPARTMENT ----------
const TRN=new THREE.Scene();let trEve,trDay,trWinM,trLampL,trLampM,trTea=[];{const sc=TRN;sc.background=new THREE.Color('#121218');
 const wood=k2PBR('wood_cabinet_worn_long',1.2,1.2,{color:'#c9a88a'}),vel=k2PBR('velour_velvet',2,2,{color:'#8e2a32'}),flo=k2PBR('laminate_floor_02',2,3,{color:'#7d6a5a'});
 add(sc,new THREE.PlaneGeometry(2.4,3.4),flo,0,0,-.2,{r:[-Math.PI/2,0,0],cast:false});
 add(sc,new THREE.PlaneGeometry(2.4,3.4),new THREE.MeshStandardMaterial({color:'#e8e2d6',roughness:.9}),0,2.4,-.2,{r:[Math.PI/2,0,0],cast:false});
 for(const s of [-1,1])add(sc,new THREE.PlaneGeometry(3.4,2.4),wood,s*1.1,1.2,-.2,{r:[0,-s*Math.PI/2,0],cast:false});
 // window wall with a hole
 const ww=(w,h,x,y)=>add(sc,new THREE.BoxGeometry(w,h,.08),wood,x,y,-1.64,{cast:false});
 ww(.58,2.4,-.81,1.2);ww(.58,2.4,.81,1.2);ww(1.04,.95,0,.475);ww(1.04,.65,0,2.075);
 trEve=k2T('steppe_eve',.235,1);trDay=k2T('steppe_day',.235,1);trWinM=new THREE.MeshBasicMaterial({map:trEve});add(sc,new THREE.PlaneGeometry(1.04,.8),trWinM,0,1.35,-1.66,{cast:false});
 add(sc,rbox(1.12,.05,.08,.02),std('#b9b9c4',{metalness:.8,roughness:.3}),0,.97,-1.6);add(sc,rbox(1.12,.04,.06,.02),std('#b9b9c4',{metalness:.8,roughness:.3}),0,1.75,-1.6);
 for(const s of [-1,1]){const cu=add(sc,new THREE.BoxGeometry(.28,.95,.03),k2PBR('velour_velvet',1,2,{color:'#9a3540'}),s*.42,1.42,-1.56,{cast:false});
  // lower bench + back cushion, upper bunk
  add(sc,rbox(.62,.42,2.05,.04),vel,s*.79,.21,-.52);add(sc,rbox(.12,.5,2.05,.05),vel,s*1.04,.7,-.52);
  add(sc,rbox(.62,.07,2.05,.02),wood,s*.79,1.78,-.52);add(sc,rbox(.6,.08,2.0,.03),vel,s*.79,1.85,-.52)}
 // table + tea glasses in holders
 add(sc,rbox(.78,.05,.5,.02),k2PBR('wood_table_001',1,1),0,.72,-1.36);add(sc,new THREE.CylinderGeometry(.03,.03,.7,10),std('#9aa0aa',{metalness:.8,roughness:.3}),0,.37,-1.36);
 for(const x of [-.17,.17]){const g=new THREE.Group();g.position.set(x,.745,-1.33);sc.add(g);
  add(sc,new THREE.CylinderGeometry(.033,.03,.11,20),new THREE.MeshPhysicalMaterial({color:'#b5601a',roughness:.05,transmission:0,clearcoat:1}),0,.06,0,{to:g});
  add(sc,new THREE.CylinderGeometry(.038,.034,.07,20,1,true),std('#c9ccd4',{metalness:.9,roughness:.25,side:THREE.DoubleSide}),0,.04,0,{to:g});
  add(sc,new THREE.TorusGeometry(.025,.006,6,12,Math.PI),std('#c9ccd4',{metalness:.9,roughness:.25}),.045,.05,0,{to:g,r:[0,0,-Math.PI/2]});trTea.push(g)}
 add(sc,rbox(.16,.03,.1,.01),std('#e9e2c8'),.0,.76,-1.5);
 // lamp
 trLampM=std('#fff0c8',{emissive:'#ffcf7a',emissiveIntensity:.2});add(sc,new THREE.SphereGeometry(.06,16,10),trLampM,-1.05,2.0,-1.2,{cast:false});
 trLampL=new THREE.PointLight('#ffc070',0,6,1.6);trLampL.position.set(-.9,1.95,-1.1);sc.add(trLampL);
 lights(sc,'#fff4e0','#5a4a3a',1.1);
}
const trHmm=new Card(TRN,1.5),trStr=new Card(TRN,1.6);
// ---------- KITCHEN (in JAR set): mom, cups, baursaks ----------
const kitMom=new Card(JAR,1.55);const kitProps=new THREE.Group();JAR.add(kitProps);{
 const R=RS(909);for(const x of [-.55,.55]){add(JAR,new THREE.CylinderGeometry(.06,.05,.09,20),std('#f6f2ea',{roughness:.25}),x,.995,-1.05,{to:kitProps});add(JAR,new THREE.CylinderGeometry(.052,.052,.01,20),std('#7a3a10',{roughness:.1}),x,1.035,-1.05,{to:kitProps})}
 add(JAR,new THREE.CylinderGeometry(.22,.14,.07,28),std('#2f6fd6',{roughness:.3}),0,.98,-1.2,{to:kitProps});
 for(let i=0;i<11;i++){const a=R()*6.28,r=R()*.13;const b=add(JAR,rbox(.07,.05,.06,.02),std('#d79a4a',{roughness:.6}),Math.cos(a)*r,1.03+R()*.04,-1.2+Math.sin(a)*r*.7,{to:kitProps});b.rotation.set(R(),R()*3,R())}
 add(JAR,new THREE.SphereGeometry(.13,20,14),std('#c8463a',{roughness:.35}),-.95,1.05,-1.35,{to:kitProps});add(JAR,new THREE.CylinderGeometry(.02,.03,.12,10),std('#c8463a'),-.82,1.08,-1.35,{to:kitProps,r:[0,0,-1]});
 JAR.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&['dff4ff','8a5a3a'].includes(o.material.color.getHexString())&&o.geometry.type==='CylinderGeometry')o.visible=false});
 jarCk.forEach(a=>a.forEach(c=>c.visible=false));}
// ---------- labels ----------
const lb2=(sc,t,c,b,W=1.2,fs=80)=>label3(sc,t,{col:c,bg:b,fs,W,w:1024,h:170});
const L2={str:lb2(TRN,'3 САҒАТ БҰРЫН: БЕЙТАНЫС','#fff','#16141b',1.8,64),notK:lb2(TRN,'ДОСЫҢДЫ БІЛМЕЙДІ','#16141b','#ffd23f',1.5,70),gone:lb2(TRN,'ЕРТЕҢ КЕТЕДІ','#fff','#2f6fd6',1.2),
 secret:lb2(TRN,'ҚҰПИЯ','#fff','#e2453c',.8,100),out:lb2(TRN,'ОҚУДАН ШЫҚТЫМ','#fff','#e2453c',1.3),same:lb2(TRN,'МЕН ДЕ!','#16141b','#9be37a',.8,100),empty:lb2(TRN,'ЕРТЕҢ ЖАНЫҢДА ЖОҚ','#fff','#7a7f8c',1.6,66),
 good:lb2(TRN,'«БӘРІ ЖАҚСЫ»','#16141b','#ffd23f',1.1),
 momNo:lb2(JAR,'АНАСЫ: БІЛМЕЙДІ ✗','#fff','#e2453c',1.5,66),lie:lb2(JAR,'«БӘРІ ЖАҚСЫ»','#16141b','#ffd23f',1.1),worry:lb2(JAR,'УАЙЫМДАЙДЫ','#fff','#7a5cc8',1.2),
 write:lb2(JAR,'15 МИНУТ','#16141b','#9be37a',.9,90),together:lb2(JAR,'БІРГЕ ШЕШЕМІЗ ❤','#16141b','#9be37a',1.4),
 son:lb2(TIT,'«ЖАҚСЫ БАЛА»','#16141b','#9be37a',1.2),strong:lb2(TIT,'«МЫҚТЫ ЖІГІТ»','#fff','#2f6fd6',1.2),brk:lb2(TIT,'СЫНАДЫ?','#fff','#e2453c',1.0),me:lb2(TIT,'ЖАЙ ҒАНА ӨЗІҢ','#16141b','#ffd23f',1.3),
 meToo:lb2(CAFE,'МЕН ДЕ!','#16141b','#ffd23f',.9,100),ok:lb2(CAFE,'ҚАБЫЛДАНДЫ ✓','#16141b','#9be37a',1.2),alone:lb2(CAFE,'ЖАЛҒЫЗБЫН','#fff','#7a5cc8',1.0),
 pro:lb2(OFF,'КӘСІБИ БЕЙТАНЫС','#fff','#2e9e6b',1.4),notWeak:lb2(OFF,'ӘЛСІЗДІК ЕМЕС','#16141b','#ffd23f',1.3)};
// ---------- HQ screens ----------
Object.assign(SCREENS,{
 k2sec:x=>{x.fillStyle='#2a0a14';x.fillRect(0,0,1024,600);scrText(x,[['🔒 ҚҰПИЯ',96,'#ff8fc4',260],['айтылмаған: 5',56,'#fff',380]])},
 k2mom:x=>{x.fillStyle='#5a0a0a';x.fillRect(0,0,1024,600);scrText(x,[['АНАҢА АЙТУ',80,'#fff',240],['⚠ ҚАУІПТІ',90,'#ffd23f',380]])},
 k2str:x=>{x.fillStyle='#0a3a1a';x.fillRect(0,0,1024,600);scrText(x,[['БЕЙТАНЫС АҒАЙ',76,'#fff',240],['✓ ҚАУІПСІЗ',90,'#9be37a',380]])}});
// ---------- class board ----------
function boardK(key){if(board.key===key)return;board.key=key;const x=board.x;x.fillStyle='#fbfbf8';x.fillRect(0,0,1024,512);x.strokeStyle='#8a5a3a';x.lineWidth=24;x.strokeRect(0,0,1024,512);x.textAlign='center';
 const B={old:[['БЕЙТАНЫС АДАМ',72,'#2f6fd6',150],['= ЖАҚЫН + АЛЫС',80,'#e2453c',280],['сондықтан сыр айтамыз',46,'#16141b',380]],
  air:[['ӘУЕЖАЙ ТӘЖІРИБЕСІ',70,'#2f6fd6',150],['✈ ұшақ күтіп отырғандар',48,'#16141b',260],['бейтаныс өзі туралы айтады',46,'#16141b',340]],
  res:[['СЕН АШЫЛСАҢ',84,'#2e9e6b',200],['↓',70,'#16141b',280],['ОЛ ДА АШЫЛАДЫ',84,'#2e9e6b',380]]}[key];
 B.forEach(([t,s,c,y])=>{x.fillStyle=c;x.font=`900 ${s}px Mont`;x.fillText(t,512,y)});board.t.needsUpdate=true}
// ---------- DOM overlays ----------
const locks=mk('position:absolute;left:50%;top:330px;width:1240px;margin-left:-620px;display:flex;flex-wrap:wrap;justify-content:center;gap:18px;opacity:0;font-size:110px',
 Array.from({length:13},(_,i)=>`<div class="lk" style="width:150px;height:150px;border-radius:30px;background:#16141b;border:6px solid #ffd23f;display:flex;align-items:center;justify-content:center">🔒</div>`).join(''));
const onion=mk('position:absolute;left:50%;top:70px;width:900px;height:900px;margin-left:-450px;opacity:0;font-family:Pop;font-weight:800');
onion.innerHTML=`<svg width="900" height="900">${[[420,'#f3d9a0','СЫРТЫ: АУА РАЙЫ, ЖҰМЫС',90],[290,'#e8a85c','ОРТАСЫ: АРМАН, ҚОРҚЫНЫШ',230],[150,'#c8463a','ІШІ: ЕҢ ТЕРЕҢ СЫР',440]].map(([r,c,t,y],i)=>`<g class="ly" data-i="${i}"><circle cx="450" cy="470" r="${r}" fill="${c}" stroke="#16141b" stroke-width="8"/><text x="450" y="${y}" text-anchor="middle" font-family="Pop" font-weight="800" font-size="${i==2?40:38}" fill="${i==2?'#fff':'#16141b'}">${t}</text></g>`).join('')}</svg>`;
const chat=mk('position:absolute;right:170px;top:90px;width:560px;height:900px;border-radius:60px;background:#0e0f16;border:14px solid #2a2a34;box-shadow:0 30px 80px rgba(0,0,0,.6);opacity:0;overflow:hidden;font-family:Pop;font-weight:800');
chat.innerHTML=`<div style="height:90px;background:#1c1d28;color:#fff;font-size:30px;display:flex;align-items:center;padding-left:40px">👤 бейтаныс_адам</div><div class="ms" style="padding:24px;display:flex;flex-direction:column;gap:18px"></div><div style="position:absolute;left:30px;bottom:30px;color:#888;font-size:26px">03:14</div>`;
const CHATM=[['me','ұйықтай алмай жатырмын...'],['me','саған бір нәрсе айтайын ба?'],['me','мен ешкімге айтпаған едім, бірақ...'],['me','анам білмейді, достарым да...'],['it','түсінемін 🙏']];
const icons=mk('position:absolute;left:50%;top:250px;width:1500px;margin-left:-750px;display:flex;justify-content:center;gap:50px;opacity:0;font-family:Pop;font-weight:800',
 [['🚕','ТАКСИСТ'],['💈','ШАШТАРАЗ'],['✈️','ҰШАҚТАҒЫ КӨРШІ']].map(([e,t])=>`<div class="ic" style="width:400px;padding:30px 0;border-radius:36px;background:rgba(14,13,22,.86);border:6px solid #ffd23f;text-align:center;color:#fff"><div style="font-size:150px">${e}</div><div style="font-size:44px;margin-top:10px">${t}</div></div>`).join(''));
const gossip=mk('position:absolute;left:50%;top:400px;width:1860px;margin-left:-930px;display:flex;justify-content:center;gap:8px;opacity:0',
 Array.from({length:7},(_,i)=>`<div class="gp" style="width:250px;position:relative"><div class="gb" style="position:absolute;left:30px;top:-110px;width:160px;height:90px;border-radius:30px;background:#fff;border:5px solid #16141b;font-family:Pop;font-weight:800;font-size:56px;display:flex;align-items:center;justify-content:center;opacity:0">${i?'😱':'🤫'}</div><svg viewBox="-115 -235 230 245" width="250" height="266">${GUY({shadow:false,shirt:['#e27d60','#85cdca','#e8a87c','#c38d9e','#41b3a3','#7a5cc8','#ffd23f'][i],mouth:i?'o':'smile',eyes:i?'wide':'open',look:[1,0],face:1})}</svg></div>`).join(''));
$('title').innerHTML=`<span class="l"><span class="s">НЕГЕ</span> <span class="s r">БӨТЕН</span> <span class="s">АДАМҒА</span></span><span class="l"><span class="s">СЫРЫҢДЫ</span> <span class="s">ОҢАЙ</span> <span class="s">АЙТАСЫҢ?</span></span><span class="sm"><span class="s">«ПОЙЫЗДАҒЫ БЕЙТАНЫС» ЭФФЕКТІСІ</span></span>`;
$('title').querySelectorAll('.l').forEach(e=>e.style.fontSize='100px');
window.__S={OFF,CLS,PRK,JAR,CAFE,HQ,TIT,TRN};
