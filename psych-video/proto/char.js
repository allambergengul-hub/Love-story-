// "Hmm" – original rigged 2D character for the psychology channel.
// White bean body, big round head, noodle limbs, and a signature hair curl
// that changes with mood: '?' (curious), '!' (shock), spiral (overwhelmed), droop (sad), heart, bulb (idea).
// MO(opts) returns an SVG <g> string. Local origin = between the feet; character is ~330 units tall.
(function(){
const OL='#1c1a26', SK='#fbfbfd', SH='#d5dae6';
const f=n=>n.toFixed(1);
const rad=d=>d*Math.PI/180;
// limb: p0 start, a1 upper angle (deg, 0 = straight down, + rotates towards +x), a2 bend, L1, L2
function limb(p0,a1,a2,L1,L2){
  const p1=[p0[0]+Math.sin(rad(a1))*L1,p0[1]+Math.cos(rad(a1))*L1];
  const p2=[p1[0]+Math.sin(rad(a1+a2))*L2,p1[1]+Math.cos(rad(a1+a2))*L2];
  const c=[2*p1[0]-(p0[0]+p2[0])/2,2*p1[1]-(p0[1]+p2[1])/2];
  return {d:`M${f(p0[0])} ${f(p0[1])} Q${f(c[0])} ${f(c[1])} ${f(p2[0])} ${f(p2[1])}`,end:p2,ang:a1+a2};
}
function noodle(L){return `<path d="${L.d}" fill="none" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><path d="${L.d}" fill="none" stroke="${SK}" stroke-width="10.5" stroke-linecap="round"/>`}
function hand(p,ang,kind){
  const [x,y]=p;let s=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(-ang)})">`;
  if(kind==='point'){s+=`<ellipse cx="0" cy="8" rx="12" ry="11" fill="${SK}" stroke="${OL}" stroke-width="3.5"/><rect x="-4" y="12" width="8" height="20" rx="4" fill="${SK}" stroke="${OL}" stroke-width="3.5"/>`}
  else if(kind==='open'){s+=`<path d="M-12 2 Q-16 22 -6 26 Q0 30 6 26 Q16 22 12 2 Z" fill="${SK}" stroke="${OL}" stroke-width="3.5"/><path d="M-12 8 Q-22 6 -20 -2" fill="${SK}" stroke="${OL}" stroke-width="3.5"/>`
    +`<path d="M-4 24 L-5 33 M3 25 L3 34 M9 22 L11 30" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`}
  else {s+=`<circle cx="0" cy="9" r="13" fill="${SK}" stroke="${OL}" stroke-width="3.5"/><path d="M-6 12 Q0 16 6 12" fill="none" stroke="${OL}" stroke-width="2.2" stroke-linecap="round"/>`}
  return s+'</g>';
}
function foot(p,dir){const [x,y]=p;return `<path d="M${f(x-14*dir+ (dir<0?-14:0))} ${f(y+2)} Q${f(x+(dir>0?6:-6))} ${f(y-16)} ${f(x+30*dir)} ${f(y-2)} Q${f(x+34*dir)} ${f(y+9)} ${f(x+20*dir)} ${f(y+10)} L${f(x-12*dir)} ${f(y+10)} Q${f(x-18*dir)} ${f(y+6)} ${f(x-14*dir)} ${f(y+2)}Z" fill="${SK}" stroke="${OL}" stroke-width="3.5"/>`}
function curl(kind,col){
  const st=`fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"`, st2=`fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round"`;
  let d='';
  if(kind==='q') d='M0 -2 C-2 -16 -14 -24 -14 -38 C-14 -52 8 -56 14 -44 C19 -34 8 -28 2 -30';
  else if(kind==='ex') d='M0 -2 L0 -40';
  else if(kind==='spiral') d='M0 -2 C0 -20 -18 -28 -18 -44 C-18 -60 10 -62 14 -46 C17 -36 4 -32 0 -40 C-3 -46 4 -50 7 -46';
  else if(kind==='droop') d='M0 -2 C4 -18 16 -26 26 -22 C32 -18 30 -10 26 -6';
  else if(kind==='bulb') d='M0 -2 L0 -18';
  else if(kind==='heart') d='M0 -2 L0 -16';
  else d='M0 -2 C-4 -14 -2 -22 6 -28';
  let s=`<path d="${d}" ${st}/><path d="${d}" ${st2}/>`;
  if(kind==='ex') s+=`<circle cx="0" cy="-52" r="5.5" fill="${col}" stroke="${OL}" stroke-width="3"/>`;
  if(kind==='bulb') s+=`<circle cx="0" cy="-34" r="16" fill="#ffe27a" stroke="${OL}" stroke-width="3.5"/><circle cx="0" cy="-34" r="30" fill="#ffe27a" opacity=".25"/><path d="M-5 -30 Q0 -40 5 -30" stroke="${OL}" stroke-width="2.5" fill="none"/>`;
  if(kind==='heart') s+=`<path d="M0 -20 C-18 -32 -12 -48 0 -40 C12 -48 18 -32 0 -20Z" fill="#ff6b8a" stroke="${OL}" stroke-width="3"/>`;
  return s;
}
function face(o){
  const look=o.look||[0,0], E=o.eyes||'normal', M=o.mouth||'smile', tilt=o.headTilt||0;
  const ex=look[0]*8, ey=look[1]*6;
  let s='';
  const eye=(cx,side)=>{
    let rx=15,ry=19;if(E==='wide'){rx=17;ry=22}if(E==='half'){ry=10}
    let g='';
    if(E==='closed'){return `<path d="M${cx-12} ${ey} Q${cx} ${ey+9} ${cx+12} ${ey}" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`}
    if(E==='spiral'){g+=`<ellipse cx="${cx}" cy="${ey}" rx="${rx}" ry="${ry}" fill="#fffdf2" stroke="${OL}" stroke-width="3.5"/>`;
      g+=`<path d="M${cx} ${ey} m0 0 a3 3 0 1 1 3 3 a6 6 0 1 1 -7 -6 a9 9 0 1 1 10 10" fill="none" stroke="${OL}" stroke-width="2.4"/>`;return g}
    g+=`<ellipse cx="${cx+ex*.3}" cy="${ey}" rx="${rx}" ry="${ry}" fill="#fffdf2" stroke="${OL}" stroke-width="3.5"/>`;
    const pr=E==='wide'?4.5:6.5;
    const px=cx+ex*.3+look[0]*(rx-pr-3), py=ey+look[1]*(ry-pr-4)+(E==='half'?2:0);
    g+=`<circle cx="${f(px)}" cy="${f(py)}" r="${pr}" fill="${OL}"/><circle cx="${f(px+1.8)}" cy="${f(py-2)}" r="1.7" fill="#fff"/>`;
    if(E==='half') g+=`<path d="M${cx-rx-2} ${ey-1} Q${cx} ${ey-ry-8} ${cx+rx+2} ${ey-1} Z" fill="${SK}"/><path d="M${cx-rx} ${ey-1} L${cx+rx} ${ey-1}" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`;
    return g;
  };
  s+=eye(-17+ex,-1)+eye(17+ex,1);
  // brows
  const b=o.brows||0; // + worried, - angry
  if(o.brows!==undefined){s+=`<path d="M${-29+ex} ${-24+ey+b*2} L${-8+ex} ${-27+ey-b*3}" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M${8+ex} ${-27+ey-b*3} L${29+ex} ${-24+ey+b*2}" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`}
  // mouth
  const mx=ex*1.1, my=30+ey*.5;
  if(M==='smile') s+=`<path d="M${mx-12} ${my-3} Q${mx} ${my+8} ${mx+12} ${my-3}" fill="none" stroke="${OL}" stroke-width="3.8" stroke-linecap="round"/>`;
  if(M==='grin') s+=`<path d="M${mx-16} ${my-5} Q${mx} ${my+16} ${mx+16} ${my-5} Z" fill="#5a2430" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${mx-8} ${my+5} Q${mx} ${my+1} ${mx+8} ${my+5}" fill="#ff8f9e"/>`;
  if(M==='flat') s+=`<path d="M${mx-9} ${my} L${mx+9} ${my}" stroke="${OL}" stroke-width="3.8" stroke-linecap="round"/>`;
  if(M==='frown') s+=`<path d="M${mx-11} ${my+4} Q${mx} ${my-5} ${mx+11} ${my+4}" fill="none" stroke="${OL}" stroke-width="3.8" stroke-linecap="round"/>`;
  if(M==='o') s+=`<ellipse cx="${mx}" cy="${my+1}" rx="6" ry="8" fill="#5a2430" stroke="${OL}" stroke-width="3.5"/>`;
  if(M==='teeth') s+=`<rect x="${mx-17}" y="${my-8}" width="34" height="17" rx="8" fill="#fffdf2" stroke="${OL}" stroke-width="3.5"/><path d="M${mx-17} ${my} L${mx+17} ${my} M${mx-8} ${my-8} L${mx-8} ${my+9} M${mx} ${my-8} L${mx} ${my+9} M${mx+8} ${my-8} L${mx+8} ${my+9}" stroke="${OL}" stroke-width="2"/>`;
  if(M==='wobble') s+=`<path d="M${mx-14} ${my+2} q3.5 -6 7 0 t7 0 t7 0 t7 0" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`;
  if(o.blush) s+=`<ellipse cx="${-30+ex}" cy="${16+ey}" rx="8" ry="4.5" fill="#ff8fa3" opacity=".55"/><ellipse cx="${30+ex}" cy="${16+ey}" rx="8" ry="4.5" fill="#ff8fa3" opacity=".55"/>`;
  return s;
}
window.MO=function(o={}){
  const col=o.col||'#ff9f43';
  const tilt=o.tilt||0, ht=o.headTilt||0, bob=o.bob||0;
  const legs=o.legs||[[-4,6],[4,-6]], arms=o.arms||[[-14,10],[14,-10]];
  const hipY=-118+bob, shY=-188+bob, headY=-262+bob;
  let back='',front='';
  // legs (L = character's right on screen-left)
  const LL=limb([-13,hipY],legs[0][0],legs[0][1],56,58), LR=limb([13,hipY],legs[1][0],legs[1][1],56,58);
  const legL=noodle(LL)+foot(LL.end,-1), legR=noodle(LR)+foot(LR.end,1);
  const hk=o.hands||['fist','fist'];
  const AL=limb([-24,shY],arms[0][0],arms[0][1],46,50), AR=limb([24,shY],arms[1][0],arms[1][1],46,50);
  const armL=noodle(AL)+hand(AL.end,AL.ang,hk[0]), armR=noodle(AR)+hand(AR.end,AR.ang,hk[1]);
  const backArm=o.backArm||'none';
  let s=`<g transform="translate(${o.x||0} ${o.y||0}) scale(${(o.flip?-1:1)*(o.s||1)} ${o.s||1})">`;
  if(o.shadow!==false) s+=`<ellipse cx="0" cy="8" rx="70" ry="12" fill="#000" opacity=".22"/>`;
  s+=`<g transform="rotate(${tilt} 0 ${hipY})">`;
  if(backArm==='L') s+=armL; if(backArm==='R') s+=armR;
  if(!o.noLegs) s+=legL+legR;
  // body bean
  const bd=`M-26 ${shY+4} C-40 ${shY+30} -36 ${hipY+10} -22 ${hipY+16} Q0 ${hipY+24} 22 ${hipY+16} C36 ${hipY+10} 40 ${shY+30} 26 ${shY+4} Q0 ${shY-12} -26 ${shY+4}Z`;
  s+=`<path d="${bd}" fill="url(#moBody)" stroke="${OL}" stroke-width="4"/>`;
  if(o.prop==='phone') s+=`<g transform="translate(${AR.end[0]-4} ${AR.end[1]-10}) rotate(-8)"><rect x="-13" y="-22" width="26" height="44" rx="5" fill="#2a2d3a" stroke="${OL}" stroke-width="3"/><rect x="-10" y="-18" width="20" height="34" rx="2" fill="#9fe3ff"/></g>`;
  if(backArm!=='L') s+=armL; if(backArm!=='R') s+=armR;
  // head
  s+=`<g transform="rotate(${ht} 0 ${headY+40}) translate(0 ${headY})">`;
  s+=`<g transform="translate(${(o.look||[0,0])[0]*4} -56)">${curl(o.curl||'q',col)}</g>`;
  s+=`<circle cx="0" cy="0" r="58" fill="url(#moHead)" stroke="${OL}" stroke-width="4"/>`;
  s+=face(o)+'</g>';
  if(o.sweat){s+=`<g fill="#bfe6ff" stroke="${OL}" stroke-width="2.5"><path d="M64 ${headY-34} q7 12 0 16 q-7 -4 0 -16z"/><path d="M-70 ${headY-14} q6 10 0 13 q-6 -3 0 -13z"/></g>`}
  if(o.prop==='glass'){const e=AR.end;s+=`<g transform="translate(${e[0]} ${e[1]-6})"><line x1="0" y1="0" x2="-20" y2="-26" stroke="#7a4a1e" stroke-width="7" stroke-linecap="round"/><circle cx="-32" cy="-42" r="22" fill="#bfe8ff" fill-opacity=".45" stroke="#6b4a2a" stroke-width="6"/></g>`}
  s+='</g></g>';
  return s;
};
window.MODEFS=`<radialGradient id="moHead" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="${SK}"/><stop offset="1" stop-color="${SH}"/></radialGradient>
<radialGradient id="moBody" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="${SK}"/><stop offset="1" stop-color="${SH}"/></radialGradient>`;
})();
