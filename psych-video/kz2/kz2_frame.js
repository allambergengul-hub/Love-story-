// =================== KZ2 FRAME ===================
window.frame=async function(t){await bigPanelP;await arcPanelP;await pbP;await hqMemP;await bwP;await Promise.all(ICONP);await photoPr;await tvP;
 if(!cafeImg){const tx=await memTex('cafe');cafeImg=tx.image}
 const S=shotAt(t);const sn=S.shot;const k=t-S.t0,D=S.t1-S.t0,u=k/D;let scene=TIT;const draws=[];let flash=0,filt='none',titleA=0,lkA=0,onA=0,chA=0,icA=0,gsA=0;
 [danger,hqStampP,folder,extraL,nameL,bedOld,bedWord,savedL,autoL,arcStampL,yearL,todayL,sc1,sc2,zeroL,doneL,lazyL,notL,perfectL,yawnZ,scanL,essayPaper,...arcPlus,...stepLbl,...feelL,...costL,
  lemonL,photoL3,unkL,easyL,saltL,...notes3,sheetL,famousL,...hatL,...mirL,idkL,impL,redL,
  giveL,irL,evL,rnL,vendL,lunaSlotL,j10,j2,jTasty,jSam,jLuna,jMine,jScar,...lifeL,scaryL,safeL,misL,numL,...mayL,boringL,exL,caL,...kL,chemL,uncL,passL,anxL,chaseL,...everyL,paidL,paid2L,fastL,slowL,thinkL,talkL,...excL,
  o300,oMis,oFind,oEasy,oBack,oHigh,oBel,oAsk,oEsc,oTy,...typeL,paddleL,meTooL,evL6,belL,...winL,growL,...Object.values(L2)].forEach(m=>m.visible=false);
 [heartIc,dogC,doorQ,heart2,phoneI,capI,qmI,phoneJail,clothBox,...shuffle,...lunchIcons,...notif,...socks,...notifs,...boxes,...qmsR,brHeart,...butter,...bedHearts,...everyI,...offQ].forEach(c=>c.g.visible=false);
 pedBubbles.forEach(b=>b.visible=false);if(hqMem)hqMem.visible=false;if(bigWorry)bigWorry.visible=false;if(photoP)photoP.visible=false;
 hqZ.forEach(z=>z.visible=false);papers.forEach(p=>p.visible=false);ring.forEach(p=>p.visible=false);zz.forEach(z=>z.visible=false);balls.forEach(b=>b.visible=false);
 brain.g.visible=false;glowHead.material.opacity=0;bspot.intensity=0;cone.material.opacity=0;phoneL.intensity=0;clsSpot.intensity=0;clsCone.material.opacity=0;pX.g.visible=false;pY.g.visible=false;lazy.g.visible=false;fHmm.g.visible=false;
 hmmSit.g.visible=false;hmmLie.g.visible=false;hmmD.g.visible=false;phoneGlow.intensity=0;socr.g.visible=false;rexP.g.visible=false;pBo.g.visible=false;luna.g.visible=false;samP.g.visible=false;plant.visible=false;samC.g.visible=false;cust.g.visible=false;bluma.g.visible=false;
 crumple.forEach(c=>c.visible=false);boss.g.visible=false;samO.g.visible=false;co1.g.visible=false;co2.g.visible=false;offHmm.g.visible=false;
 const ex=S.ex||{};const W=f=>wt(S.i,f);const pop=(m,on,pos,s,w)=>show(m,on,pos,s*back(clamp((t-w)/.3)));
 // ================= TRAIN =================
 const TRS=['hk_whisper','hk_who','hk_back','tr_meet','tr_tea','tr_thanks','tr_where','tr_home','tr_small','tr_turn','tr_confess','tr_reply','tr_story','tr_h2','tr_night','tr_dark','tr_bye','r1_a','r1_b','r1_c','p4_limit'];
 if(TRS.includes(sn)){scene=TRN;
  const night=['hk_whisper','hk_who','tr_turn','tr_confess','tr_reply','tr_story','tr_h2','tr_night','tr_dark','r1_a','r1_b','r1_c'].includes(sn),morning=['tr_bye','p4_limit'].includes(sn);
  trWinM.map=morning?trDay:trEve;
  trWinM.map.offset.x=(t*(night?.012:.02))%1;trWinM.color.set(night?'#4a5684':'#ffffff');trLampL.intensity=night?2.2:.2;trLampM.emissiveIntensity=night?1.6:.2;
  TRN.environmentIntensity=night?.25:.7;
  const shake=Math.sin(t*23)*.004+Math.sin(t*7.3)*.003;
  const s0=sit(trHmm,-.72,.45,-1.15,1),s1=sit(trStr,.72,.45,-1.15,-1);trStr.g.visible=sn!=='p4_limit';trHmm.g.position.y+=shake;trStr.g.position.y+=shake;
  let hp=P(s0,{face:1,mouth:'smile',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[50,-80]]});
  let gp=P(STRG(-1),s1,{face:-1,mouth:'smile',eyes:blink(t,.7)?'closed':'open',look:[-1,0],arms:[[-20,30],[-50,80]]});
  if(['tr_tea','tr_thanks','tr_small','tr_night','tr_dark'].includes(sn)){hp.arms=[[-20,30],[70,-90]];hp.hand=(a,b)=>propGls(b);gp.arms=[[-70,90],[20,-30]];gp.hand=(a,b)=>propGls(a)}
  if(sn==='hk_whisper'){hp=P(hp,{mouth:lip(t,'H','flat'),eyes:'open',look:[1,.1],head:{rot:12},arms:[[-20,30],[120,-60]]});trStr.g.visible=false;
   const e=eo(u);setCam(V(lerp(.15,-.05,e),1.2,lerp(1.2,.7,e)),V(-.72,.95,-1.15),lerp(.03,-.02,e),40);pop(L2.secret,k>.5,V(-.72,1.42,-1.15),.38,S.t0+.5);filt='contrast(1.1)'}
  else if(sn==='hk_who'){hp=P(hp,{mouth:'flat',look:[1,0],head:{rot:10}});gp=P(gp,{mouth:'smile',look:[-1,.1]});const e=eo(u);setCam(V(lerp(.0,.15,e),1.35,lerp(.9,1.5,e)),V(0,1.0,-.9),0,52);0}
  else if(sn==='hk_back'){const e=eo(u);setCam(V(0,lerp(1.25,1.4,e),lerp(-.6,1.4,e)),V(0,lerp(1.35,1.0,e),-1.6),0,lerp(36,52,e));trHmm.g.visible=k>D*.4;trStr.g.visible=k>D*.4}
  else if(sn==='tr_meet'){const e=ease(u);setCam(V(lerp(.4,0,e),1.4,lerp(2.2,1.5,e)),V(0,1.0,-.9),0,50);hp.look=[1,.2];gp.look=[-1,.2];flash=1-clamp(k/.35)}
  else if(sn==='tr_tea'){gp=P(gp,{mouth:lip(t,'S','smile')});autoCam(t,S,V(.6,1.1,-1.2),1.9,{pre:[-35,-15,6,6,1,.9]})}
  else if(sn==='tr_thanks'){hp=P(hp,{mouth:lip(t,'H','smile'),eyes:'happy'});autoCam(t,S,V(-.6,.95,-1.2),2.0,{pre:[25,10,6,6,1,.9]})}
  else if(sn==='tr_where'){gp=P(gp,{mouth:lip(t,'S','smile'),look:[-1,.1]});autoCam(t,S,V(.6,1.1,-1.2),1.9,{pre:[-30,-10,6,6,1,.9]})}
  else if(sn==='tr_home'){hp=P(hp,{mouth:lip(t,'H','flat'),look:[.6,.5],eyes:'open'});autoCam(t,S,V(-.6,.95,-1.2),2.0,{pre:[30,15,6,6,1,.9]})}
  else if(sn==='tr_small'){hp.mouth=lip(t,'N','smile');gp.mouth=Math.floor(t*1.2)%2?'grin':'smile';hp.mouth=Math.floor(t*1.2)%2?'smile':'grin';const e=ease(u);setCam(V(lerp(-.3,.3,e),1.35,1.5),V(0,1.0,-.9),0,50)}
  else if(sn==='tr_turn'){hp=P(hp,{mouth:'flat',look:[.4,.6],head:{rot:-6}});gp=P(gp,{mouth:'flat',look:[-1,0]});const e=eo(u);setCam(V(lerp(.2,-.2,e),1.25,lerp(1.3,.6,e)),V(-.5,1.05,-1.2),0,46);filt='contrast(1.05)'}
  else if(sn==='tr_confess'){hp=P(hp,{mouth:lip(t,'H','wobble'),eyes:'open',look:[1,.3],sweat:t>W('know')?0:0,head:{rot:8}});gp=P(gp,{mouth:'o',look:[-1,0]});
   pop(L2.out,t>W('out'),V(-.72,1.66,-1.05),.5,W('out'));autoCam(t,S,V(-.62,.95,-1.2),2.0,{pre:[25,15,6,6,1,.88]})}
  else if(sn==='tr_reply'||sn==='tr_story'){gp=P(gp,{mouth:lip(t,'S','smile'),look:[-1,0],arms:sn==='tr_story'?[[-20,30],[-90,60]]:gp.arms,eyes:sn==='tr_story'&&t>W('regret')?'closed':'open'});hp=P(hp,{mouth:'o',look:[1,0]});
   if(sn==='tr_reply')pop(L2.same,k>1.6,V(.72,1.7,-1.05),.45,S.t0+1.6);autoCam(t,S,V(.62,1.12,-1.2),1.7,{pre:[-28,10,6,6,1,.88]})}
  else if(sn==='tr_h2'){hp=P(hp,{mouth:lip(t,'H','frown'),look:[.5,.6]});autoCam(t,S,V(-.62,.95,-1.2),2.0,{pre:[30,5,6,6,1,.9]})}
  else if(sn==='tr_night'||sn==='tr_dark'){hp.mouth=Math.floor(t*1.5)%2?'grin':'smile';gp.mouth=Math.floor(t*1.5+1)%2?'grin':'smile';hp.eyes='happy';const e=ease(u);
   if(sn==='tr_dark')setCam(V(0,1.3,lerp(.9,.3,e)),V(0,1.15,-1.7),0,46);else setCam(orbit(V(0,1.0,-.8),lerp(-14,14,e),8,2.3),V(0,1.0,-.8),0,48)}
  else if(sn==='tr_bye'){const g=clamp((k-1.2)/1.2);hp=P(walkP(0),{face:1,mouth:'smile',look:[1,0],arms:[[-20,30],[90,-60]]});gp=P(STRG(-1),{face:-1,mouth:'smile',look:[-1,0],arms:[[-20,30],[-90,60]]});
   trHmm.g.position.set(-.25,0,.1);trStr.g.position.set(.25,0,.1);if(t>W('bye')+1.5){trStr.g.position.x=lerp(.25,1.6,clamp((t-W('bye')-1.5)/1.5));gp=P(gp,walkP(t,7),{face:1})}
   autoCam(t,S,V(0,1.15,.1),2.6,{pre:[-10,10,6,6,1,.95]})}
  else if(sn.startsWith('r1_')){hp=P(hp,{mouth:'smile',look:[1,0]});gp=P(gp,{mouth:'smile',look:[-1,0]});
   if(sn==='r1_a')pop(L2.notK,k>1.2,V(.72,1.68,-1.05),.5,S.t0+1.2);if(sn==='r1_b')pop(L2.gone,t>W('leave')-.6,V(.72,1.68,-1.05),.5,W('leave')-.6);if(sn==='r1_c'){trStr.g.visible=k<D*.5;pop(L2.gone,k<D*.5,V(.72,1.68,-1.05),.5,S.t0)}
   autoCam(t,S,V(0,1.05,-1.2),2.2,{pre:[[-20,5,6,6,1,.9],[20,10,6,6,1,.9],[0,15,6,6,1,.9]][S.i%3]})}
  else if(sn==='p4_limit'){hp=P(hp,{mouth:'frown',look:[1,0]});pop(L2.empty,k>1,V(.72,1.4,-1.2),.5,S.t0+1);const e=ease(u);setCam(V(lerp(-.2,.1,e),1.3,1.4),V(.2,.9,-.8),0,48)}
  if(trStr.g.visible)draws.push(trStr.draw(G(gp)));if(trHmm.g.visible)draws.push(trHmm.draw(G(hp)))}
 // ================= KITCHEN =================
 const KIT=['hk_secret','kit_home','kit_ask','kit_lie','kit_beat','r3_a','r3_b','r3_c','p4_write','p4_close','p4_but','t1_do','end_kit','end_say','end_told','end_mom','end_sleep'];
 if(KIT.includes(sn)){scene=JAR;kitProps.visible=true;const alone=['p4_write','t1_do'].includes(sn);kitMom.g.visible=!alone;
  jarHmm.g.position.set(-.6,0,-.45);kitMom.g.position.set(.6,0,-.45);const s0={},s1={};
  let hp=P(s0,{face:1,mouth:'smile',eyes:blink(t)?'closed':'open',look:[1,0],arms:[[-20,30],[60,-80]],hand:(a,b)=>propMug2(b)});
  let mp=P(MOM,s1,{face:-1,mouth:'smile',eyes:blink(t,.6)?'closed':'open',look:[-1,0],arms:[[-60,80],[20,-30]],hand:(a,b)=>propMug2(a)});
  const nightK=['p4_write','t1_do','r3_a','r3_b','r3_c','end_sleep'].includes(sn);if(nightK)filt='brightness(.62) saturate(.85) sepia(.15)';
  if(sn==='hk_secret'){hp=P(hp,{mouth:'flat',eyes:'open',look:[1,0]});setCam(V(lerp(.4,.1,eo(u)),1.25,lerp(2.4,1.9,eo(u))),V(0,1.1,-.45),0,46);filt='saturate(.85)'}
  else if(sn==='kit_home'){const e=ease(u);setCam(orbit(V(0,1.0,-.5),lerp(-18,6,e),12,lerp(3.0,2.4,e)),V(0,1.1,-.45),0,46);hp.eyes='happy';flash=1-clamp(k/.3)}
  else if(sn==='kit_ask'){mp=P(mp,{mouth:lip(t,'O','smile'),look:[-1,0]});autoCam(t,S,V(.6,1.05,-.5),1.9,{pre:[-25,10,6,6,1,.9]})}
  else if(sn==='kit_lie'){hp=P(hp,{mouth:lip(t,'H','smile'),eyes:'open',look:[.2,.4],sweat:1});pop(L2.lie,k>.9,V(-.62,1.85,-.35),.42,S.t0+.9);autoCam(t,S,V(-.6,1.05,-.5),1.8,{pre:[25,10,6,6,1,.9]})}
  else if(sn==='kit_beat'){hp=P(hp,{mouth:'wobble',eyes:'open',look:[.3,.6]});const e=eo(u);setCam(V(-.62+lerp(.5,.15,e),1.15,-.45+lerp(1.4,.8,e)),V(-.62,1.05,-.45),0,42);filt='saturate(.7)'}
  else if(sn.startsWith('r3_')){mp=P(mp,{mouth:sn==='r3_a'?'frown':'flat',eyes:'open',look:[-.3,.3],arms:[[-150,-30],[150,30]],hand:null});hp=P(hp,{mouth:'flat',look:[1,0]});
   if(sn==='r3_a')pop(L2.worry,t>W('worry'),V(.62,1.87,-.35),.45,W('worry'));if(sn==='r3_c'){pop(L2.lie,t>W('жақсы')-.3,V(-.62,1.85,-.35),.42,W('жақсы')-.3);hp.mouth=lip(t,'N','smile')}
   autoCam(t,S,V(0,1.0,-.5),2.4,{pre:[[-20,10,6,6,1,.9],[20,10,6,6,1,.9],[0,12,6,6,1,.9]][S.i%3]})}
  else if(alone){hp=P(hp,{arms:[[-20,30],[50,-100]],hand:(a,b)=>propPn2(b),mouth:'flat',look:[.4,.8],eyes:'open'});if(sn==='t1_do')pop(L2.write,k>D*.6,V(-.62,1.80,-.35),.42,S.t0+D*.6);
   autoCam(t,S,V(-.5,1.0,-.5),1.8,{pre:[20,25,6,6,1,.9]})}
  else if(sn==='p4_close'||sn==='p4_but'){mp.mouth='smile';hp=P(hp,{mouth:sn==='p4_but'?'flat':'smile',look:[1,0]});autoCam(t,S,V(0,1.0,-.5),2.4,{pre:[-15,10,6,6,1,.9]})}
  else if(sn==='end_kit'){const e=ease(u);setCam(orbit(V(0,1.0,-.5),lerp(10,-6,e),12,lerp(3.0,2.4,e)),V(0,1.1,-.45),0,46)}
  else if(sn==='end_say'){hp=P(hp,{mouth:lip(t,'H','flat'),look:[1,.2],hand:null,arms:[[-20,30],[20,-30]]});autoCam(t,S,V(-.6,1.05,-.5),1.7,{pre:[25,10,6,6,1,.9]})}
  else if(sn==='end_told'){hp=P(hp,{mouth:Math.floor(t*6)%2?'o':'flat',look:[1,0],hand:null,arms:[[-20,30],[90,-60]]});mp=P(mp,{mouth:'o',eyes:'wide',hand:null});const e=ease(u);setCam(V(lerp(-.3,.3,e),1.25,1.7),V(0,1.05,-.5),0,46)}
  else if(sn==='end_mom'){mp=P(mp,{mouth:lip(t,'O','smile'),eyes:'happy',hand:null,arms:[[-20,30],[-130,40]]});hp=P(hp,{mouth:'wobble',eyes:'happy',hand:null});pop(L2.together,t>W('together'),V(0,1.90,-.35),.5,W('together'));autoCam(t,S,V(.4,1.05,-.5),2.0,{pre:[-20,10,6,6,1,.9]})}
  else if(sn==='end_sleep'){jarHmm.g.position.set(-.25,0,-.45);kitMom.g.position.set(.25,0,-.45);hp=P(walkP(0),{face:1,mouth:'grin',eyes:'happy',hand:null,arms:[[-20,30],[130,-40]]});mp=P(MOM,{face:-1,mouth:'grin',eyes:'happy',arms:[[-20,30],[-130,40]]});
   filt='brightness(.8) saturate(1.05) sepia(.2)';const e=ease(u);setCam(orbit(V(0,1.0,-.45),lerp(-10,10,e),10,lerp(3.2,2.6,e)),V(0,1.05,-.45),0,46)}
  if(kitMom.g.visible)draws.push(kitMom.draw(G(mp)));draws.push(jarHmm.draw(G(hp)))}
 else{kitProps.visible=false;kitMom.g.visible=false}
 // ================= CLASS =================
 if(['p1_old','p1_air','p1_result'].includes(sn)){scene=CLS;boardK({p1_old:'old',p1_air:'air',p1_result:'res'}[sn]);
  cHmmC.g.position.set(.8,0,.3);teacher.g.position.set(-2.8,0,-3.0);const tf=towards(teacher,cHmmC);
  draws.push(teacher.draw(G({face:tf,shirt:'#2e9e6b',bubble:bunHair,mouth:lip(t,'N','smile'),eyes:'open',look:[tf,0],arms:[[-20,30],[150,-20]]})),cHmmC.draw(G({face:-1,shirt:'#fff',mouth:sn==='p1_result'?'grin':'flat',eyes:blink(t)?'closed':'open',look:[-.6,0],arms:[[-20,30],[20,-30]]})));
  students.forEach((st,i)=>draws.push(st.card.draw(G({face:i%2?1:-1,shirt:st.c,arms:[[-30,60],[30,-60]],mouth:'smile',eyes:blink(t,i*.4)?'closed':'open',look:[i%2?.4:-.4,.6]}))));
  setCam(orbit(V(-.8,1.8,-2.8),lerp(-12,12,u),8,lerp(5.0,4.3,ease(u))),V(-.6,1.9,-3.3),0,44)}
 // ================= HQ =================
 if(sn.startsWith('hq_')){scene=HQ;hqHemi.intensity=1.2;hqKey.intensity=1.6;HQ.background.set('#1a0f22');const alarm=sn==='hq_alarm';sirenL.intensity=alarm?(Math.sin(t*12)>0?6:0):0;sirenL.userData.m.emissiveIntensity=alarm?1.5:.3;
  const sk={hq_in:'logo',hq_alarm:'k2mom',hq_mgr:'k2str',hq_end:'k2str'}[sn];
  await Promise.all([screenDraw(1,sk,SCREENS[sk]),screenDraw(0,'k2sec',SCREENS.k2sec),screenDraw(2,'logo',SCREENS.logo)]);
  amyg.g.position.set(-1.35,0,-.9);mgr.g.position.set(.3,0,-.7);lib.g.position.set(1.4,0,-.5);const fA=towards(amyg,mgr),fM=towards(mgr,amyg);
  const ao={face:fA,shirt:'#e2453c',bubble:siren(alarm),mouth:alarm?lip(t,'A','o'):'smile',eyes:alarm?'wide':blink(t)?'closed':'open',look:[fA*.7,0],arms:alarm?[[-150,-20],[150,20]]:[[-20,30],[20,-30]]};
  const mo={face:fM,shirt:'#2f6fd6',shirtMark:tieMark,bubble:glassesF(fM),mouth:sn==='hq_mgr'?lip(t,'M','smile'):'flat',eyes:blink(t,1)?'closed':'open',look:[fM*.7,0],arms:sn==='hq_mgr'?[[-20,30],[150,-10]]:[[-20,30],[90,-40]],hand:(p1,p2)=>propClip(p2)};
  const fl=towards(lib,mgr);const lo={face:fl,shirt:'#7a5cc8',bubble:glassesF(fl),mouth:'smile',eyes:'open',look:[fl*.5,0],arms:[[-20,40],[50,-80]],hand:(p1,p2)=>propFiles(p2)};
  if(alarm)amyg.g.position.x=-1.35+Math.sin(t*9)*.15;draws.push(amyg.draw(G(ao)),mgr.draw(G(mo)),lib.draw(G(lo)));
  if(sn==='hq_in'){const e=eo(clamp(k/2.2));setCam(V(0,lerp(5,1.9,e),lerp(12,4.8,e)),V(0,1.6,-1.5),0,lerp(64,44,e));flash=1-clamp(k/.3)}
  else if(sn==='hq_alarm')autoCam(t,S,V(-1.0,1.2,-.8),2.8,{pre:[-20,5,8,6,1,.9]});
  else if(sn==='hq_end')autoCam(t,S,V(0,1.9,-2.6),4.4,{pre:[-10,10,8,6,1,.85]});
  else autoCam(t,S,V(.2,1.25,-.7),2.8,{pre:[-15,10,8,6,1,.9]})}
 // ================= PARK at night: online =================
 if(['p3_net','p3_why','p3_chat','p3_danger'].includes(sn)){scene=PRK;pHmm.g.visible=true;const s0=sit(pHmm,-1.2,.48,.75,1);
  draws.push(pHmm.draw(G(P(s0,{face:1,mouth:sn==='p3_chat'&&k>D*.6?'wobble':'flat',eyes:'open',look:[.5,.8],arms:[[-20,30],[70,-110]],hand:(a,b)=>propPh2(b),sweat:sn==='p3_danger'?1:0}))));
  filt='brightness(.42) saturate(.55) hue-rotate(-12deg) contrast(1.1)';phoneGlow.intensity=0;
  setCam(orbit(V(-1.2,.95,.75),lerp(20,35,u),10,lerp(2.6,2.2,ease(u))),V(-.6,1.0,.75),0,46);
  chA=sn==='p3_net'?clamp((k-1)/.4):1;const n=sn==='p3_net'?2:sn==='p3_why'?3:sn==='p3_chat'?Math.min(5,3+Math.floor(k/1.6)):5;
  const key=n+(sn==='p3_danger'?'d':'');if(chat.dataset.k!==key){chat.dataset.k=key;chat.querySelector('.ms').innerHTML=CHATM.slice(0,n).map(([w,m])=>`<div style="align-self:${w==='me'?'flex-end':'flex-start'};max-width:80%;background:${w==='me'?'#2f6fd6':'#2a2a34'};color:#fff;font-size:30px;padding:16px 22px;border-radius:24px">${m}</div>`).join('')+(sn==='p3_danger'?`<div style="align-self:center;margin-top:20px;background:#e2453c;color:#fff;font-size:30px;padding:14px 22px;border-radius:18px">⚠ СКРИНШОТ САҚТАЛДЫ</div>`:'')}}
 // ================= CAFE: friend Dana =================
 if(['t2_h','t2_d','t2_ok','t3_say','t3_reply','t3_why'].includes(sn)){scene=CAFE;hmmCafe.g.visible=true;samC.g.visible=true;hmmCafe.g.position.set(-.5,0,-.52);samC.g.position.set(.55,0,-.52);waiter.g.position.set(-3.5,0,-3);
  let hp={face:1,mouth:'flat',eyes:'open',look:[1,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propMug2(p2)},dp=P(DANA,{face:-1,mouth:'smile',eyes:'open',look:[-1,0],arms:[[-20,30],[60,-90]],hand:(p1,p2)=>propMug2(p2)});
  if(sn==='t2_h'||sn==='t3_say'){hp=P(hp,{mouth:lip(t,'H','wobble'),look:[1,.4]});if(sn==='t3_say')pop(L2.alone,k>1.5,V(-.5,2.3,-.5),.55,S.t0+1.5)}
  if(sn==='t2_d'||sn==='t3_reply'){dp=P(dp,{mouth:lip(t,'U','grin'),eyes:sn==='t2_d'?'happy':'wide',arms:[[-150,-20],[150,20]],hand:null});hp=P(hp,{mouth:'o',eyes:'wide'});if(sn==='t3_reply')pop(L2.meToo,t>W('me'),V(.55,2.3,-.5),.6,W('me'))}
  if(sn==='t2_ok'||sn==='t3_why'){hp=P(hp,{mouth:'grin',eyes:'happy'});dp=P(dp,{mouth:'grin',eyes:'happy'});if(sn==='t2_ok')pop(L2.ok,k>.6,V(0,2.35,-.5),.65,S.t0+.6)}
  draws.push(hmmCafe.draw(G(hp)),samC.draw(G(dp)));autoCam(t,S,V(0,1.25,-.5),3.2,{pre:[-20,10,8,6,1,.9]})}
 // ================= OFFICE: psychologist =================
 if(sn==='t4_do'||sn==='t4_ok'){scene=OFF;offHmm.g.visible=true;boss.g.visible=true;offHmm.g.position.set(-5.0,0,.0);boss.g.position.set(-3.6,0,.0);
  draws.push(boss.draw(G({face:-1,shirt:'#e8e2d6',bubble:psyHair,mouth:lip(t,'N','smile'),eyes:blink(t,.5)?'closed':'open',look:[-1,0],arms:[[-20,30],[-120,40]],hand:(a,b)=>propClip(a)})),offHmm.draw(G({face:1,mouth:'smile',eyes:'open',look:[1,0],arms:[[-20,30],[20,-30]]})));
  presDraw('psy',slide('ПСИХОЛОГ',[['🔒 құпияны сақтайды',54,'#16141b',240],['🙅 сөкпейді',54,'#16141b',340],['👂 тыңдайды',54,'#16141b',440]]));
  if(sn==='t4_do')pop(L2.pro,t>W('pro'),V(-3.6,2.2,0),.6,W('pro'));else pop(L2.notWeak,k>.8,V(-4.3,2.2,0),.6,S.t0+.8);
  autoCam(t,S,V(-4.3,1.3,-.3),3.6,{pre:[-15,10,8,6,1,.9]})}
 // ================= TITLE-STYLE =================
 if(scene===TIT){
  qms.forEach(g=>{const d=g.userData;const a=d.a+t*d.sp;g.position.set(Math.cos(a)*d.r,1.3+Math.sin(a)*d.r*.75,d.z+((t*2)%3));g.rotation.y=t*.8+d.s;g.rotation.x=Math.sin(t+d.s)*.4});
  rings.forEach((r,i)=>{r.rotation.z=t*.2*(i%2?1:-1)});
  let hp={arms:[[-12,10],[22,-160]],frontArm:1,look:[.4,-1],mouth:'smile',eyes:blink(t)?'closed':'open',head:{rot:-6}};
  const QUO=['p4_proverb','bonus','bonus2','p1_heavy','p1_mind','p4_practice','p1_contag','p1_you','hk_why'];
  if(sn==='tips'||/_title$/.test(sn)||/_intro$/.test(sn))hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,-.5]};
  if(QUO.includes(sn))hp={arms:[[-20,30],[150,-20]],mouth:'smile',eyes:'open',look:[.6,-.3]};
  if(sn==='hk_why')hp={arms:[[-30,40],[-20,-150]],frontArm:0,mouth:'o',eyes:'wide',look:[0,-.4]};
  if(sn==='p1_heavy'||sn==='p1_mind')hp={arms:[[-150,-40],[150,40]],mouth:'frown',eyes:'squint',look:[0,-.4],sweat:1};
  if(sn==='p4_load')hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,-.5]};
  if(sn==='r2_a'||sn==='r2_b')hp={arms:[[-20,30],[20,-30]],mouth:'smile',eyes:'open',look:[0,0],shirtMark:tieMark};
  if(sn==='r2_c')hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,0]};
  if(sn==='outro')hp={arms:[[-20,30],[128,-8]],mouth:'grin',eyes:'open',look:[.8,-.2]};
  if(sn==='outro2')hp={arms:[[-150,-20],[150,20]],mouth:'grin',eyes:'happy',look:[0,0]};
  if(sn==='r2_a')pop(L2.son,k>D*.5,V(0,2.2,.3),.8,S.t0+D*.5);
  if(sn==='r2_b'){pop(L2.son,t>W('son'),V(-.9,2.25,.3),1.1,W('son'));pop(L2.strong,t>W('strong'),V(.9,2.25,.3),1.1,W('strong'));pop(L2.brk,t>W('break'),V(0,1.95,.4),1.1,W('break'))}
  if(sn==='r2_c')pop(L2.me,k>D*.5,V(0,2.2,.3),.8,S.t0+D*.5);
  hmmT.face();hmmT.g.visible=!['r4_a','r4_b','p3_other','p1_stat','t2_onion'].includes(sn);if(hmmT.g.visible)draws.push(hmmT.draw(G(hp)));
  if(sn==='title'){const e=eo(clamp(k/3.5));setCam(orbit(V(0,.9,0),lerp(-70,10,e),lerp(-8,14,e),lerp(6.5,3.6,e)),V(0,lerp(.6,1.05,e),0),lerp(-.15,0,e),44);titleA=clamp((k-1.0)/.3);if(k<.25)flash=1-k/.25}
  else if(['recap','recap2','outro','outro2'].includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.6),V(-1.2,1.2,0),0,44);
  else if(QUO.includes(sn))setCam(orbit(V(0,.8,0),lerp(-20,20,u),lerp(10,6,u),3.4),V(1.3,1.1,0),0,44);
  else if(sn.startsWith('r2_'))setCam(orbit(V(0,1.1,0),lerp(-15,15,u),8,3.4),V(0,1.5,0),0,46);
  else autoCam(t,S,V(0,.9,0),3.6,{pre:[[-60,-20,-6,10,1.6,1.05],[40,0,20,10,1.4,1.0],[-20,30,4,14,1.2,.95],[70,20,10,6,1.5,1.0]][S.i%4]})}
 if(sn==='p1_stat'){lkA=clamp(k/.4);locks.querySelectorAll('.lk').forEach((l,i)=>{const a=clamp((k-.3-i*.12)/.25);l.style.opacity=a;l.style.transform=`scale(${lerp(.4,1,back(a))})`;const red=i>=8&&t>W('5');l.style.background=red?'#e2453c':'#16141b';l.style.borderColor=red?'#fff':'#ffd23f'})}
 if(sn==='t2_onion'){onA=clamp(k/.4);const ws=[W('outer'),W('middle'),W('core')];onion.querySelectorAll('.ly').forEach((g,i)=>{const a=clamp((t-ws[i]+.3)/.35);g.style.opacity=.25+.75*a;g.style.transformOrigin='450px 470px';g.style.transform=`scale(${(.9+.1*back(a)).toFixed(3)})`})}
 if(sn==='p3_other'){icA=clamp(k/.3);const ws=[W('taxi'),W('barber'),W('seat')];icons.querySelectorAll('.ic').forEach((c,i)=>{const a=clamp((t-ws[i]+.2)/.3);c.style.opacity=a;c.style.transform=`translateY(${(1-eo(a))*60}px) scale(${lerp(.6,1,back(a))})`})}
 if(sn==='r4_a'||sn==='r4_b'){gsA=clamp(k/.4);const st=sn==='r4_a'?W('ауыл')-.4:9e9;gossip.querySelectorAll('.gp').forEach((g,i)=>{const b=g.querySelector('.gb');const a=sn==='r4_b'?(i===0?1:0):clamp((t-st-i*.18)/.2);b.style.opacity=i===0?1:a;g.style.opacity=sn==='r4_b'&&i>0?.25:1})}
 // ================= overlays =================
 $('flash').style.background='#fff';$('flash').style.opacity=clamp(flash).toFixed(3);$('c').style.filter=filt;
 $('stamp').style.opacity=0;$('meter').style.opacity=0;$('rec').style.opacity=0;$('loop').style.opacity=0;LAPO.style.opacity=0;news.style.opacity=0;gr.style.opacity=0;ck.style.opacity=0;zr.style.opacity=0;
 cyc.style.opacity=0;ppl.style.opacity=0;duck.style.opacity=0;bar6.style.opacity=0;hrs.style.opacity=0;
 locks.style.opacity=lkA;onion.style.opacity=onA;chat.style.opacity=chA;icons.style.opacity=icA;gossip.style.opacity=gsA;
 if(lkA>0||onA>0||icA>0||gsA>0)$('c').style.filter='blur(5px) brightness(.55)';
 const tt=$('title');tt.style.opacity=titleA>0?1:0;if(titleA>0){const kk=t-S.t0-1.0;tt.querySelectorAll('.s').forEach((s,i)=>{const a=clamp((kk-i*.1)/.25);s.style.opacity=a;s.style.transform=`scale(${lerp(.3,1,back(a))}) translateY(${(1-a)*30}px)`})}
 const bn=$('banner');
 if(ex.banner){const dur=Math.min(2.8,D);const a=clamp(k/.25)*(1-clamp((k-dur+.3)/.3));bn.querySelector('.k').textContent=ex.banner[0];bn.querySelector('.v').textContent=ex.banner[1];bn.style.opacity=a;bn.style.transform=`translate(-50%,-50%) scale(${lerp(.6,1,back(clamp(k/.35))).toFixed(3)})`;
  $('c').style.filter=`blur(${(6*a).toFixed(1)}px) brightness(${(1-.35*a).toFixed(2)})`}else bn.style.opacity=0;
 const cr=$('corner');if(ex.corner){cr.textContent=ex.corner;const prevSame=L[S.i-1]&&L[S.i-1].ex&&L[S.i-1].ex.corner===ex.corner;cr.style.opacity=prevSame?1:clamp(k/.3);cr.style.transform=`translateX(${prevSame?0:lerp(-40,0,eo(clamp(k/.3)))}px)`}else cr.style.opacity=0;
 const sb=$('stat');const stt=(l1,l2,v1,v2,p1,p2,w1,w2)=>{sb.style.opacity=1;const r1=$('st1'),r2=$('st2');r1.querySelector('.lb').textContent=l1;r2.querySelector('.lb').textContent=l2;const g1=clamp((t-w1+.2)/1.0),g2=clamp((t-w2+.1)/1.0);
  r1.style.opacity=clamp((t-w1+.4)/.3);r1.querySelector('.ff').style.width=(v1*eo(g1))+'%';r1.querySelector('.ff').style.background='#9be37a';r1.querySelector('.pc').textContent=p1;r2.style.opacity=clamp((t-w2+.3)/.3);r2.querySelector('.ff').style.width=(v2*eo(g2))+'%';r2.querySelector('.ff').style.background='#e2453c';r2.querySelector('.pc').textContent=p2;
  sb.querySelectorAll('.pc').forEach(e=>{e.style.fontSize='46px';e.style.width='220px'})};
 if(sn==='p4_result')stt('ЖАЗҒАНДАР','ЖАЗБАҒАНДАР',35,80,'СИРЕК','ЖИІ',W('less')-.4,W('less')+.2);
 else sb.style.opacity=0;
 const rc=$('recap');if(sn==='recap'||sn==='recap2'){const items=sn==='recap'?[['САЛДАРЫ ЖОҚ','r1'],['БЕЙНЕҢ ҚАУІПТЕ ЕМЕС','r2'],['ЖАҚЫНДАРЫҢДЫ АЯЙСЫҢ','r3'],['«ЕЛ НЕ ДЕЙДІ?»','r4']]:[['ҚАҒАЗҒА ЖАЗ','k1'],['КІШКЕНТАЙДАН БАСТА','k2'],['БІРІНШІ ӨЗІҢ АШЫЛ','k3'],['МАМАНҒА БАР','k4']];
  const key=items.map(x=>x[0]).join();if(rc.dataset.k!==key){rc.dataset.k=key;rc.innerHTML=items.map(([x],i)=>`<div class="it"><b>${i+1}</b>${x}</div>`).join('')}
  rc.style.opacity=1;rc.style.left='62%';rc.style.width='1100px';rc.querySelectorAll('.it').forEach((el,i)=>{el.style.fontSize='46px';const w=W(items[i][1]);const a=clamp((t-w+.2)/.3);el.style.opacity=a;el.style.transform=`translateX(${(1-eo(a))*-80}px)`})}else rc.style.opacity=0;
 const sbb=$('subs2');if(sn==='outro'){const a=clamp(k/.4);sbb.style.opacity=a;const cl=k>2.2;sbb.querySelector('.btn').className='btn'+(cl?' on':'');sbb.querySelector('.btn').innerHTML=cl?'✓ ЖАЗЫЛДЫҢЫЗ':'🔔 ЖАЗЫЛУ';
  const cu=sbb.querySelector('.cur');cu.style.left=lerp(600,330,eo(clamp((k-.6)/1.4)))+'px';cu.style.top=lerp(260,70,eo(clamp((k-.6)/1.4)))+'px';sbb.style.transform=`translateX(-50%) scale(${k>2.1&&k<2.35?.94:1})`}else sbb.style.opacity=0;
 const b3=$('big3');const resetB=()=>{b3.style.background='none';b3.style.padding='0';b3.style.left='0';b3.style.right='0';b3.style.textAlign='center';b3.style.transform='none'};
 const quote=(html,top=150,fs=70)=>{b3.style.opacity=clamp((k-.3)/.4);b3.innerHTML=html;b3.style.fontSize=fs+'px';b3.style.top=top+'px';b3.style.left='560px';b3.style.right='40px';b3.style.textAlign='left';b3.style.transform='none';b3.style.background='rgba(10,12,30,.82)';b3.style.padding='30px 40px';b3.style.borderRadius='24px'};
 const big=(html,fs,top,w)=>{resetB();const a=clamp((t-w)/.25);b3.style.opacity=a;b3.innerHTML=html;b3.style.fontSize=fs+'px';b3.style.top=top+'px';b3.style.transform=`scale(${lerp(.4,1,back(a)).toFixed(3)})`};
 if(sn==='tips')big('4 КЕҢЕС',220,170,W('кеңес'));
 else if(sn==='p1_stat')big('13 ҚҰПИЯ<div style="font-size:54px;margin-top:-10px;color:#ff8a8a">5-еуі ешкімге айтылмаған</div>',130,70,S.t0+.2);
 else if(sn==='hk_why')big('НЕГЕ?',260,160,S.t0+.1);
 else if(sn==='p2_intro')big('4 СЕБЕП',220,170,W('себебі'));
 else if(sn==='p1_contag')quote('Ашықтық —<br><span style=\'color:#9be37a\'>жұқпалы.</span>',200,96);
 else if(sn==='p1_you')quote('Кезекте. Таксиде. Пойызда.<br><span style=\'color:#ffd23f\'>Бейтаныс бәрін айтады.</span>',210,62);
 else if(sn==='p1_heavy')quote('Құпияны жасыру — оңай.<br><span style=\'color:#e2453c\'>Ұмыту — қиын.</span>',200,70);
 else if(sn==='p1_mind')quote('Басыңа<br><span style=\'color:#e2453c\'>қайта-қайта</span><br>оралады.',190,76);
 else if(sn==='p4_proverb')quote('«Ақылдасқан<br><span style=\'color:#ffd23f\'>азбас</span>»<div style="font-size:40px;margin-top:20px;color:#bbb">— қазақ мақалы</div>',170,100);
 else if(sn==='p4_practice')quote('Бейтаныс — <span style=\'color:#7ad3ff\'>жаттығу.</span><br>Жақын адам — <span style=\'color:#9be37a\'>жеңіс.</span>',200,72);
 else if(sn==='p4_load')quote('Сырды айту =<br><span style=\'color:#9be37a\'>жүкті түсіру</span>',210,84);
 else if(sn==='bonus')big('36<div style="font-size:70px;margin-top:-30px">СҰРАҚ</div>',240,90,S.t0+.6);
 else if(sn==='bonus2')big('45 МИНУТ<div style="font-size:64px;margin-top:6px;color:#9be37a">→ ЖАҚЫН АДАМДАР</div>',150,140,S.t0+.3);
 else if(sn==='t2_do')quote('Алдымен — <span style=\'color:#ffd23f\'>кішкентай</span> сыр.<br>Сосын — <span style=\'color:#9be37a\'>үлкені.</span>',200,72);
 else if(sn==='outro2'){resetB();b3.style.opacity=clamp((k-2.5)/.4);b3.textContent='КӨРГЕНІҢІЗГЕ РАХМЕТ';b3.style.fontSize='110px';b3.style.top='160px'}
 else{b3.style.opacity=0;resetB()}
 subs(t);
 CARDS.forEach(c=>c.face());BB.forEach(o=>o.quaternion.copy(cam.quaternion));
 await Promise.all(draws);
 ren.render(scene,cam);
};
