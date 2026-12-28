// =================== KZ1: Kazakh tags, cold-open hook (time-remapped shots) and "juice" layer ===================
window.__S={OFF,CLS,PRK,JAR,CAFE,HQ,TIT};
Object.assign(TAG,{H:['ХМ','#ff7a45'],A:['АМИГДАЛА','#e2453c'],M:['МЕНЕДЖЕР','#2f6fd6'],O:['БАСТЫҚ','#1f3b5c'],S:['СЭМ','#41b3a3'],U:['КІТАПХАНАШЫ','#7a5cc8']});
const FX={t:0,mult:1,shk:0,roll:0,cam:null};
const LI=n=>L.find(l=>l.shot===n);
const atS=(n,f)=>{const l=LI(n);return l.t0+clamp(f,0,.999)*(l.t1-l.t0)};
const KW=TL.words.filter(w=>w.sty==='key').map(w=>w.t0);
const EW=TL.words.filter(w=>w.sty==='emo').map(w=>w.t0);
const pulse=(x,a=.07,d=.4)=>x<0?0:x<a?x/a:Math.exp(-(x-a)/d*2.2);
// ---- overlays ----
const fxRed=mk('position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 50%,rgba(255,0,30,0) 35%,rgba(255,0,40,.75) 100%);mix-blend-mode:normal');
const fxGold=mk('position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 40%,rgba(255,220,120,.35) 0%,rgba(255,200,80,0) 45%,rgba(20,10,0,.55) 100%)');
const fxConf=document.createElement('canvas');fxConf.width=1920;fxConf.height=1080;fxConf.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0';document.body.insertBefore(fxConf,$('sub'));
const fxLines=mk('position:absolute;inset:0;pointer-events:none;opacity:0');
const fxScan=mk('position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 2px,rgba(0,0,0,0) 2px 6px)');
const fxRew=mk('position:absolute;right:80px;top:70px;font-family:Mont;font-weight:900;font-size:72px;color:#fff;text-shadow:0 5px 0 #000,0 0 24px rgba(0,0,0,.7);opacity:0','◀◀ 1 АПТА БҰРЫН');
const fxSlam=mk('position:absolute;left:0;right:0;top:300px;text-align:center;font-family:Mont;font-weight:900;font-size:180px;line-height:1;color:#fff;opacity:0;-webkit-text-stroke:10px #16141b;paint-order:stroke fill;text-shadow:0 14px 0 #16141b,0 0 60px rgba(0,0,0,.6);letter-spacing:2px');
const fxHook=mk('position:absolute;left:50%;top:60px;transform:translateX(-50%);font-family:Mont;font-weight:900;font-size:54px;color:#16141b;background:#ffd23f;padding:10px 36px;border-radius:18px;border:6px solid #16141b;box-shadow:0 8px 0 #16141b;opacity:0;white-space:nowrap');
function speedLines(t,col='rgba(255,255,255,.55)'){const R=RS(Math.floor(t*12)+7);let s='<svg width="1920" height="1080">';for(let i=0;i<70;i++){const a=R()*Math.PI*2,r0=420+R()*260,r1=1300;const w=2+R()*7;
 s+=`<path d="M${960+Math.cos(a)*r0} ${540+Math.sin(a)*r0} L${960+Math.cos(a+.012*w)*r1} ${540+Math.sin(a+.012*w)*r1} L${960+Math.cos(a-.012*w)*r1} ${540+Math.sin(a-.012*w)*r1}Z" fill="${col}"/>`}return s+'</svg>'}
function confetti(t,t0,amt=1){const x=fxConf.getContext('2d');x.clearRect(0,0,1920,1080);const R=RS(99);const C=['#ffd23f','#ff5a5f','#7ad3ff','#9be37a','#ff8fc4','#b48cff'];const k=t-t0;
 for(let i=0;i<260*amt;i++){const sx=R()*1920,sp=180+R()*260,dl=R()*1.2,ph=R()*6,w=10+R()*14;const y=-40+(k-dl)*sp;if(y<-40||y>1120)continue;
  const xx=sx+Math.sin(k*2+ph)*60;x.save();x.translate(xx,y);x.rotate(k*4+ph);x.scale(1,Math.abs(Math.sin(k*6+ph))+.15);x.fillStyle=C[i%6];x.fillRect(-w/2,-w*.3,w,w*.6);x.restore()}}
function slam(txt,k,col='#fff',bg=null,top=300,fs=180){fxSlam.style.opacity=k<0?0:clamp(k/.06);fxSlam.textContent=txt;fxSlam.style.color=col;fxSlam.style.top=top+'px';fxSlam.style.fontSize=fs+'px';
 const s=k<0?0:lerp(2.4,1,back(clamp(k/.22)));const j=k<.4?Math.sin(k*90)*14*(1-k/.4):0;fxSlam.style.transform=`translate(${j}px,${j*.5}px) scale(${s.toFixed(3)}) rotate(${(-3+j*.1).toFixed(2)}deg)`}
// ---- render hook: zoom kicks, key-word punches, shake ----
const _render=ren.render.bind(ren);
ren.render=(sc,c)=>{const f0=c.fov,p0=c.position.clone(),q0=c.quaternion.clone();
 if(FX.cam){c.position.set(...FX.cam.pos);c.up.set(0,1,0);c.lookAt(new THREE.Vector3(...FX.cam.tg));c.fov=FX.cam.fov}
 c.fov=c.fov*FX.mult;c.updateProjectionMatrix();
 if(FX.shk>0){const t=FX.t;c.position.add(new THREE.Vector3(Math.sin(t*61)*FX.shk,Math.sin(t*53+1)*FX.shk,0).applyQuaternion(c.quaternion))}
 if(FX.roll)c.rotateZ(FX.roll);
 _render(sc,c);c.fov=f0;c.updateProjectionMatrix();c.position.copy(p0);c.quaternion.copy(q0)};
// ---- frame wrapper ----
const _frame=window.frame;
window.frame=async function(t){
 const S=shotAt(t),sn=S.shot,k=t-S.t0,D=S.t1-S.t0,u=k/D;FX.t=t;
 let cm=null,tt=t,segStart=S.t0,remap=false,shk=0,fovM=1,red=0,gold=0,conf=-1,lines=0,scan=0,rew=0,slamTxt=null,slamK=-1,slamCol='#fff',extraF='',hook=null,whip=0,roll=0;
 const W=f=>wt(S.i,f);
 if(sn==='hk_face'){remap=true;tt=atS('off_voice',.25+.5*u);cm={pos:[.1+Math.sin(t*.8)*.05,1.62,lerp(.55,.25,u)],tg:[.1,1.5,-.75],fov:34};shk=.012;red=.55+.25*Math.sin(t*9);slamTxt='СЕН АЛАЯҚСЫҢ!';slamK=k;slamCol='#ff3b4a';roll=Math.sin(t*3)*.02}
 else if(sn==='hk_stage'){remap=true;tt=atS('off_clap',.55+.45*u);cm={pos:[lerp(-2.6,-3.4,eo(u)),lerp(1.7,1.55,eo(u)),lerp(2.6,1.6,eo(u))],tg:[-5.0,1.25,-1.2],fov:40};gold=1;conf=S.t0-.2;slamTxt='★ ЕҢ ҮЗДІК ★';slamK=k-.2;slamCol='#ffd23f'}
 else if(sn==='hk_freeze'){remap=true;tt=atS('off_clap',.999);const e=ease(clamp(u*1.1));cm={pos:[lerp(-3.4,-5.1,e),lerp(1.55,1.2,e),lerp(1.6,-.5,e)],tg:[lerp(-5.0,-5.4,e),lerp(1.25,.98,e),lerp(-1.2,-1.7,e)],fov:lerp(40,32,e)};extraF=`grayscale(${clamp(k/.35)}) contrast(1.2) brightness(${(1-.35*e).toFixed(2)})`;scan=.6}
 else if(sn==='hk_alarm'){remap=true;tt=atS('hq_alarm',.1+.8*u);shk=.05;red=.45+.35*Math.max(0,Math.sin(t*14));lines=.8;slamTxt=t>W('әшкере')?'ӘШКЕРЕ!':'ЛАЙЫҚ ЕМЕССІҢ!';slamK=t>W('әшкере')?t-W('әшкере'):k-.1;slamCol='#ff3b4a';fovM=lerp(.9,.78,u);roll=Math.sin(t*20)*.03}
 else if(sn==='hk_promise'){remap=true;const w70=W('70'),wB=W('Бүгін'),wT=W('түрін'),wA=W('әдісін');
  const segs=[[S.t0,'stat70',.6,.95],[wB,'why_duck2',.5,.9],[(wB+wT)/2,'cyc_4',.3,.7],[wT-.2,'type_perf',.5,.9],[wT+.9,'type_hero',.4,.8],[wA-.3,'t2_jar',.5,.9],[wA+1.0,'t1_sam',.5,.9],[wA+2.0,'good_grow',.6,.95]];
  let j=0;for(let q=0;q<segs.length;q++)if(t>=segs[q][0])j=q;const sg=segs[j],e=segs[j+1]?segs[j+1][0]:S.t1;const v=clamp((t-sg[0])/(e-sg[0]));
  tt=atS(sg[1],lerp(sg[2],sg[3],v));segStart=sg[0];whip=clamp(1-(t-sg[0])/.14);lines=j===0?clamp((t-w70)/.2)*.5:0;
  hook=t<wB?null:t<wT?'НЕГЕ БҰЛАЙ БОЛАДЫ?':t<wA?'ИМПОСТОРДЫҢ 5 ТҮРІ':'5 ӘДІС';}
 else if(sn==='hk_back'){remap=true;const w=W('апта')-.35;
  if(t<w){tt=atS('t5_yet',.6+.35*clamp(k/(w-S.t0)));gold=.8;fovM=lerp(1,.85,eo(clamp(k/(w-S.t0))))}
  else{const v=clamp((t-w)/(S.t1-w));const t1=LI('off_spy').t1,t0=LI('off_arrive').t0+.3;tt=lerp(t1,t0,Math.pow(v,.8));rew=1;scan=1;extraF='saturate(.5) contrast(1.15) sepia(.25)';segStart=w;shk=.006}}
 FX.shk=shk;FX.cam=cm;
 await _frame(remap?tt:t);
 // ---------- after-frame overlays (real time) ----------
 if(remap){subs(t);$('corner').style.opacity=0;$('banner').style.opacity=0;$('title').style.opacity=0}
 // cut zoom-kick + key-word punches
 const sinceCut=t-segStart;let m=fovM*lerp(.9,1,eo(clamp(sinceCut/.45)));
 let kp=0;for(const w of KW){const x=t-w;if(x>-.1&&x<1.2)kp=Math.max(kp,pulse(x))}m*=1-.03*kp;
 let ep=0;for(const w of EW){const x=t-w;if(x>-.1&&x<1)ep=Math.max(ep,pulse(x,.05,.3))}FX.shk=Math.max(FX.shk,ep*.01);
 if(S.ex&&S.ex.banner&&k<.35){whip=Math.max(whip,1-k/.35)}
 FX.mult=m;FX.roll=roll;
 // canvas grade + whip blur
 const c=$('c');const base=c.style.filter&&c.style.filter!=='none'?c.style.filter:'';
 c.style.filter=`${base} saturate(1.28) contrast(1.06) ${extraF}`.trim()+(whip>0?` blur(${(whip*10).toFixed(1)}px)`:'');
 c.style.transform=whip>0?`translateX(${(-whip*120).toFixed(0)}px) scale(${(1+whip*.06).toFixed(3)})`:'none';
 if(whip>.6){$('flash').style.background='#fff';$('flash').style.opacity=((whip-.6)*1.2).toFixed(2)}
 fxRed.style.opacity=red.toFixed(2);fxGold.style.opacity=gold.toFixed(2);fxScan.style.opacity=scan;fxRew.style.opacity=rew?(Math.floor(t*3)%2?1:.35):0;
 if(rew){fxScan.style.transform=`translateY(${(t*600)%6}px)`}
 if(conf>=0||['off_clap','end_pres'].includes(sn)){fxConf.style.opacity=1;confetti(t,conf>=0?conf:S.t0+(sn==='off_clap'?2.2:1.5))}else fxConf.style.opacity=0;
 if(lines>0){fxLines.style.opacity=lines;fxLines.innerHTML=speedLines(t)}else fxLines.style.opacity=0;
 if(slamTxt){slam(slamTxt,slamK,slamCol,null,sn==='hk_promise'?250:sn==='hk_stage'?120:300,sn==='hk_promise'?260:sn==='hk_stage'?110:170)}else fxSlam.style.opacity=0;
 if(hook){fxHook.style.opacity=1;fxHook.textContent=hook}else fxHook.style.opacity=0;
};
