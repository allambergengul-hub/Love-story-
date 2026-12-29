// =================== KZ3: Kazakh tags/title + part1/part2 frame dispatcher ===================
const mk=(css,html='')=>{const d=document.createElement('div');d.style.cssText=css;d.innerHTML=html;document.body.insertBefore(d,$('sub'));return d};
Object.assign(TAG,{B:['МИ','#ff7eb3'],W:['ДАЯШЫ','#3a3a44'],H:['ХМ','#ff7a45'],A:['АМИГДАЛА','#e2453c'],M:['МЕНЕДЖЕР','#2f6fd6'],F:['ДОСЫ','#41b3a3']});
{const W=['НЕГЕ','ҰЯТТЫ','СӘТТЕР'],W2=['ТҮНДЕ'];
 $('title').innerHTML=`<span class="l">${W.map(w=>`<span class="s">${w}</span>`).join(' ')}</span><span class="l">${W2.map(w=>`<span class="s">${w}</span>`).join(' ')} <span class="s r">ЕСКЕ ТҮСЕДІ?</span></span><span class="sm"><span class="s">ХМ. НЕГЕ?</span></span>`;
 $('title').querySelectorAll('.l').forEach(e=>e.style.fontSize='92px')}
const P1=new Set(['bed_open','bed_wake','brain_pop','cafe_in','cafe_waiter','cafe_you','cafe_freeze','bed_memories','bed_replay','archive','title']);
function hide2(){[danger,hqStampP,folder,extraL,nameL,bedOld,bedWord,savedL,autoL,arcStampL,yearL,todayL,sc1,sc2,...arcPlus].forEach(m=>m.visible=false);
 [heartIc,dogC,doorQ,...shuffle,...lunchIcons,...notif].forEach(c=>c.g.visible=false);pedBubbles.forEach(b=>b.visible=false);if(hqMem)hqMem.visible=false;if(bigWorry)bigWorry.visible=false;
 hqZ.forEach(z=>z.visible=false);papers.forEach(p=>p.visible=false);zz.forEach(z=>z.visible=false);
 glowHead.material.opacity=0;bspot.intensity=0;cone.material.opacity=0;clsSpot.intensity=0;clsCone.material.opacity=0;cust.g.visible=false;pX.g.visible=false;pY.g.visible=false;sOther.g.visible=false;
 plate.visible=false;keyJar.visible=false;poof.forEach(p=>p.visible=false);
 ['banner','corner','stat','recap','subs2','big3'].forEach(id=>{const e=$(id);if(e)e.style.opacity=0});bedMode('night')}
window.frame=async function(t){const sn=shotAt(t).shot;if(P1.has(sn)){hide2();return frame1(t)}return frame2(t)};
window.__S={BED,CAFE,CAVE,HQ,CLS,STR,PRK,HAL,ARC,TIT};
