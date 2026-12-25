// "Hmm" – original line-art stick character for the psychology channel.
// Big round head with two big round eyes, a three-hair tuft, white T-shirt,
// black trousers, white mitten hands, black shoes. GUY(opts) returns an SVG <g>.
// Origin = between the feet, ~400 units tall. face: 1 = facing right, -1 = left.
(function(){
const K='#16141b';
const f=n=>(+n).toFixed(1), rad=d=>d*Math.PI/180;
function fk(p0,a1,a2,L1,L2){const p1=[p0[0]+Math.sin(rad(a1))*L1,p0[1]+Math.cos(rad(a1))*L1];
 const p2=[p1[0]+Math.sin(rad(a1+a2))*L2,p1[1]+Math.cos(rad(a1+a2))*L2];
 const c=[2*p1[0]-(p0[0]+p2[0])/2,2*p1[1]-(p0[1]+p2[1])/2];return {p0,p1,p2,d:`M${f(p0[0])} ${f(p0[1])} Q${f(c[0])} ${f(c[1])} ${f(p2[0])} ${f(p2[1])}`,ang:a1+a2,a1}}
const line=(d,w,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function mitt(p,ang){return `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(-ang)})"><path d="M-11 0 Q-14 18 -1 20 Q13 20 12 4 Q11 -6 0 -6 Q-10 -6 -11 0Z" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M-11 6 Q-19 4 -17 -3 Q-15 -7 -10 -2" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`}
function shoe(p,dir){const [x,y]=p;return `<path d="M${f(x-14*dir)} ${f(y+7)} Q${f(x-16*dir)} ${f(y-9)} ${f(x+2*dir)} ${f(y-9)} Q${f(x+26*dir)} ${f(y-9)} ${f(x+32*dir)} ${f(y+2)} Q${f(x+32*dir)} ${f(y+8)} ${f(x+22*dir)} ${f(y+8)}Z" fill="${K}"/><path d="M${f(x-12*dir)} ${f(y+3)} L${f(x+28*dir)} ${f(y+3)}" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".9"/>`}
window.GUY=function(o={}){
 const F=o.face||1, tilt=o.tilt||0, hip=[0,-150];
 const legs=o.legs||[[-8,6],[8,-6]], arms=o.arms||[[-12,8],[12,-8]];
 const L1=fk([-9,hip[1]],legs[0][0],legs[0][1],76,76), L2=fk([9,hip[1]],legs[1][0],legs[1][1],76,76);
 let s=`<g transform="translate(${o.x||0} ${o.y||0}) scale(${o.s||1})">`;
 if(o.shadow!==false) s+=`<ellipse cx="0" cy="8" rx="${o.shw||70}" ry="10" fill="#000" opacity=".13"/>`;
 if(o.lines) s+=line(`M${-60*F} 14 L${-20*F} 14 M${-80*F} 24 L${-50*F} 24`,3);
 s+=line(L1.d,15)+line(L2.d,15)+shoe(L1.p2,o.feet?o.feet[0]:F)+shoe(L2.p2,o.feet?o.feet[1]:F);
 s+=`<g transform="rotate(${tilt} 0 ${hip[1]})">`;
 // T-shirt
 const SH=-252;
 const A1=fk([-20,SH+6],arms[0][0],arms[0][1],52,50), A2=fk([20,SH+6],arms[1][0],arms[1][1],52,50);
 const sleeve=(A)=>{const e=[A.p0[0]+Math.sin(rad(A.a1))*22,A.p0[1]+Math.cos(rad(A.a1))*22];return line(`M${f(A.p0[0])} ${f(A.p0[1])} L${f(e[0])} ${f(e[1])}`,24)+line(`M${f(A.p0[0])} ${f(A.p0[1])} L${f(e[0])} ${f(e[1])}`,16,o.shirt||'#fff')};
 const armS=(A)=>line(A.d,6.5)+mitt(A.p2,A.ang), AA=[A1,A2];
 const isB=i=>o.backArm===i, isF=i=>o.frontArm===i;
 AA.forEach((A,i)=>{if(isB(i)) s+=sleeve(A)+armS(A)});
 s+=`<path d="M-22 ${SH} Q0 ${SH-8} 22 ${SH} L27 -146 Q0 -140 -27 -146Z" fill="${o.shirt||'#fff'}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 if(o.shirtMark) s+=o.shirtMark;
 AA.forEach((A,i)=>{if(!isB(i)&&!isF(i)) s+=sleeve(A)+armS(A)});
 if(o.hand) s+=o.hand(A1.p2,A2.p2);
 // head
 const h=o.head||{}, hx=(h.dx||0)*F, hy=h.dy||0, hr=h.rot||0, C=[hx,-312+hy], R=52;
 s+=line(`M0 ${SH-4} L${f(hx*.4)} ${f(C[1]+R-4)}`,6);
 s+=`<g transform="rotate(${hr*F} ${f(C[0])} ${f(C[1]+R)})">`;
 s+=`<circle cx="${f(C[0])}" cy="${f(C[1])}" r="${R}" fill="#fff" stroke="${K}" stroke-width="5.5"/>`;
 const tx=C[0]+10*F, ty=C[1]-R+2;
 s+=line(`M${f(tx)} ${f(ty)} q${-4*F} -14 ${4*F} -20 M${f(tx+8*F)} ${f(ty+1)} q${2*F} -14 ${12*F} -16 M${f(tx-8*F)} ${f(ty+2)} q${-8*F} -10 ${-4*F} -18`,4.5);
 const ex=C[0]+(o.eyeX??14)*F, ey=C[1]-12+(o.eyeY||0), lk=o.look||[F*.3,-.2], E=o.eyes||'open';
 for(const dx of [-14,14]){const cx=ex+dx;
  if(E==='closed'){s+=line(`M${f(cx-10)} ${f(ey+2)} Q${f(cx)} ${f(ey+10)} ${f(cx+10)} ${f(ey+2)}`,4.5);continue}
  if(E==='happy'){s+=line(`M${f(cx-10)} ${f(ey+4)} Q${f(cx)} ${f(ey-8)} ${f(cx+10)} ${f(ey+4)}`,4.5);continue}
  if(E==='squint'){const k=dx<0?1:-1;s+=line(`M${f(cx-10*k)} ${f(ey-7)} L${f(cx+8*k)} ${f(ey)} L${f(cx-10*k)} ${f(ey+7)}`,4.5);continue}
  const r=E==='wide'?16:14;
  s+=`<circle cx="${f(cx)}" cy="${f(ey)}" r="${r}" fill="#fff" stroke="${K}" stroke-width="4"/>`;
  const pr=E==='wide'?4.5:6.5;s+=`<circle cx="${f(cx+lk[0]*(r-pr-3))}" cy="${f(ey+lk[1]*(r-pr-3))}" r="${pr}" fill="${K}"/>`}
 if(o.brows){const b=o.brows;for(const dx of [-14,14])s+=line(`M${f(ex+dx-9)} ${f(ey-22+(dx<0?b:-b)*3)} L${f(ex+dx+9)} ${f(ey-22-(dx<0?b:-b)*3)}`,4)}
 const mx=C[0]+(o.mouthX??8)*F, my=C[1]+24, M=o.mouth||'smile';
 if(M==='smile') s+=line(`M${f(mx-16)} ${f(my-4)} Q${f(mx)} ${f(my+8)} ${f(mx+16)} ${f(my-4)}`,4.5);
 if(M==='grin') s+=`<path d="M${f(mx-22)} ${f(my-8)} Q${f(mx)} ${f(my+24)} ${f(mx+22)} ${f(my-8)}Z" fill="#7a2a34" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/><path d="M${f(mx-20)} ${f(my-6)} L${f(mx+20)} ${f(my-6)} L${f(mx+16)} ${f(my)} L${f(mx-16)} ${f(my)}Z" fill="#fff"/><path d="M${f(mx-10)} ${f(my+10)} Q${f(mx)} ${f(my+4)} ${f(mx+10)} ${f(my+10)}" fill="#ff8a9a"/>`;
 if(M==='flat') s+=line(`M${f(mx-10)} ${f(my)} L${f(mx+10)} ${f(my)}`,4.5);
 if(M==='frown') s+=line(`M${f(mx-12)} ${f(my+5)} Q${f(mx)} ${f(my-5)} ${f(mx+12)} ${f(my+5)}`,4.5);
 if(M==='o') s+=`<ellipse cx="${f(mx)}" cy="${f(my)}" rx="7" ry="10" fill="#7a2a34" stroke="${K}" stroke-width="4"/>`;
 if(M==='wobble') s+=line(`M${f(mx-14)} ${f(my)} q3.5 -6 7 0 t7 0 t7 0 t7 0`,4);
 s+='</g>';
 AA.forEach((A,i)=>{if(isF(i)) s+=sleeve(A)+armS(A)});
 if(o.sweat) s+=`<g fill="#bfe6ff" stroke="${K}" stroke-width="3"><path d="M${f(C[0]+68*F)} ${f(C[1]-30)} q8 13 0 17 q-8 -4 0 -17z"/><path d="M${f(C[0]+82*F)} ${f(C[1]+4)} q6 10 0 13 q-6 -3 0 -13z"/></g>`;
 if(o.shock) s+=line(`M${f(C[0]-58)} ${f(C[1]-50)} l-14 -14 M${f(C[0]-68)} ${f(C[1]-20)} l-20 -4 M${f(C[0]+58)} ${f(C[1]-50)} l14 -14 M${f(C[0]+68)} ${f(C[1]-20)} l20 -4`,4.5);
 if(o.bubble) s+=o.bubble(C);
 s+='</g></g>';return s};
})();
