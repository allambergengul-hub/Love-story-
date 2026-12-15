/* ZHEZTYRNAK PART 2 cut-outs. Loaded after sprites7.js. */
(()=>{
const JK='#2e3a40',TR='#1c1e24',SK='#c08a62';
/* Timur, 32: dark grey-green jacket, jeans, short black hair */
function tHead(y,o={}){return `<ellipse cx="0" cy="${y}" rx="17" ry="20" fill="${SK}"/>
 <path d="M-18 ${y-2} C-22 ${y-26} 22 ${y-28} 18 ${y-4} C12 ${y-16} -6 ${y-14} -18 ${y-2}Z" fill="#141012"/>
 ${o.back?`<path d="M-18 ${y-4} C-20 ${y+12} 20 ${y+12} 18 ${y-4} C18 ${y-28} -18 ${y-28} -18 ${y-4}Z" fill="#141012"/>`:`${eyeD(0,y,o.sc?1.3:1)}
 <path d="M-12 ${y+8} C-8 ${y+20} 8 ${y+20} 12 ${y+8}" fill="#3a2418" opacity=".35"/>${o.sc?`<ellipse cx="0" cy="${y+11}" rx="3.5" ry="4.5" fill="#3a0e0a"/>`:`<path d="M-5 ${y+11} q5 2 10 0" stroke="#6a3a28" stroke-width="2" fill="none"/>`}`}`}
function tBody(o={}){return `<path d="M-12 -70 L${o.walk?-20:-13} -4 M12 -70 L${o.walk?18:13} -4" stroke="#2a3448" stroke-width="16" stroke-linecap="round"/>
 <path d="M-28 -150 C-36 -120 -36 -90 -32 -66 L32 -66 C36 -90 36 -120 28 -150Z" fill="${JK}"/>${o.back?'':`<path d="M0 -150 L0 -68" stroke="#1a2226" stroke-width="3"/><path d="M-10 -150 L0 -134 L10 -150" fill="#d8d4cc"/>`}
 <path d="M-30 -6 L-4 -6 M4 -6 L30 -6" stroke="#141414" stroke-width="10" stroke-linecap="round"/>`}
const tArms=`<path d="M-24 -144 C-34 -120 -36 -100 -34 -80 M24 -144 C34 -120 36 -100 34 -80" stroke="${JK}" stroke-width="13" stroke-linecap="round" fill="none"/>`;
SP.tim=()=>`<g>${tBody()}${tArms}${tHead(-172)}</g>`;
SP.timBack=()=>`<g>${tBody({back:1})}${tArms}${tHead(-172,{back:1})}</g>`;
SP.timScared=()=>`<g>${tBody()}<path d="M-24 -144 C-40 -136 -44 -160 -30 -178 M24 -144 C40 -136 44 -160 30 -178" stroke="${JK}" stroke-width="13" stroke-linecap="round" fill="none"/>${tHead(-172,{sc:1})}</g>`;
/* sitting cross-legged by the fire */
SP.timSit=()=>`<g><path d="M-44 -8 C-30 -26 30 -26 44 -8 L40 0 L-40 0Z" fill="#2a3448"/><path d="M-26 -96 C-34 -70 -34 -40 -30 -18 L30 -18 C34 -40 34 -70 26 -96Z" fill="${JK}"/>
 <path d="M-22 -90 C-34 -66 -30 -40 -14 -28 M22 -90 C34 -66 30 -40 14 -28" stroke="${JK}" stroke-width="12" stroke-linecap="round" fill="none"/>${tHead(-116)}</g>`;
/* swinging the burning branch */
SP.timFire=()=>`<g>${tBody({walk:1})}<path d="M-24 -144 C-40 -130 -48 -110 -54 -96" stroke="${JK}" stroke-width="13" stroke-linecap="round" fill="none"/>
 <path d="M24 -144 C44 -158 60 -176 72 -196" stroke="${JK}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M60 -180 L118 -270" stroke="#3a2412" stroke-width="9" stroke-linecap="round"/>
 <path d="M118 -270 C96 -300 110 -330 124 -350 C128 -320 150 -310 140 -280 C150 -296 160 -300 158 -284 C152 -260 132 -258 118 -270Z" fill="#ffb02e"/><path d="M120 -276 C112 -294 120 -310 126 -320 C130 -300 140 -292 132 -278Z" fill="#fff2b0"/>
 ${tHead(-172,{sc:1})}</g>`;
/* grandfather Arman lying in bed (seen from the side: head on the pillow, blanket) */
SP.ataLie=()=>`<g><path d="M-170 -8 C-170 -40 160 -44 170 -10 L170 0 L-170 0Z" fill="#2a4a7a"/><path d="M-150 -26 C-60 -40 80 -42 160 -24" stroke="#e0c878" stroke-width="3" fill="none" opacity=".6"/>
 <ellipse cx="-180" cy="-16" rx="40" ry="18" fill="#ece6da"/><ellipse cx="-176" cy="-40" rx="17" ry="19" fill="#a8805a"/><path d="M-192 -36 C-196 -14 -164 -12 -160 -30 Z" fill="#ece8e0"/>
 <path d="M-193 -46 C-194 -62 -160 -64 -158 -48 Z" fill="#5a3a24"/><path d="M-182 -42 q4 3 8 0" stroke="#2a1608" stroke-width="2" fill="none"/></g>`;
/* Zheztyrnak: white dress, black hair to the knees, sleeves hiding the hands */
function zBody(o={}){return `<path d="M-34 0 C-38 -70 -30 -150 -22 -186 L22 -186 C30 -150 38 -70 34 0Z" fill="#e8ecf2"/><path d="M-24 -40 C-10 -30 10 -30 24 -40" stroke="#c0c8d4" stroke-width="2" fill="none"/>
 <path d="M-10 -186 C-12 -120 -14 -60 -16 0 M12 -186 C14 -120 16 -60 18 0" stroke="#d0d6e0" stroke-width="2" fill="none"/>`}
function zHair(y,o={}){return `<path d="M-22 ${y-6} C-34 ${y+40} -34 ${y+130} -28 ${y+190} L-14 ${y+190} C-18 ${y+120} -18 ${y+40} -12 ${y+10}Z" fill="#050507"/>
 <path d="M22 ${y-6} C34 ${y+40} 34 ${y+130} 28 ${y+190} L14 ${y+190} C18 ${y+120} 18 ${y+40} 12 ${y+10}Z" fill="#050507"/>
 <path d="M-20 ${y} C-24 ${y-30} 24 ${y-30} 20 ${y} C14 ${y-14} -14 ${y-14} -20 ${y}Z" fill="#050507"/>`}
function zFace(y,o={}){return `<ellipse cx="0" cy="${y}" rx="15" ry="19" fill="${o.mon?'#b8bec6':'#ece8e4'}"/>
 ${o.mon?`<ellipse cx="-6" cy="${y-2}" rx="5" ry="6" fill="#020202"/><ellipse cx="6" cy="${y-2}" rx="5" ry="6" fill="#020202"/><circle cx="-6" cy="${y-2}" r="1.6" fill="#ff9a3a"/><circle cx="6" cy="${y-2}" r="1.6" fill="#ff9a3a"/>
  <path d="M-7 ${y+9} C-4 ${y+15} 4 ${y+15} 7 ${y+9} Z" fill="#100506"/>`:`<path d="M-10 ${y-2} q4 -2 8 0 M2 ${y-2} q4 -2 8 0" stroke="#0a0606" stroke-width="2.4" fill="none"/><path d="M-4 ${y+10} q4 2 8 0" stroke="#9a4a50" stroke-width="2.4" fill="none"/>`}`}
const zClaw=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">${[-6,-2,2,6].map((d,i)=>`<path d="M${d-1.5} 0 C${d-1} 14 ${d} 30 ${d+i-1} 44 C${d+2} 30 ${d+2} 14 ${d+1.5} 0Z" fill="#c4793a"/><path d="M${d+i-1} 44 l0 -8" stroke="#5fb08e" stroke-width="2.4"/>`).join('')}</g>`;
SP.zhez=()=>`<g>${zHair(-206)}${zBody()}<path d="M-22 -178 C-34 -140 -36 -110 -30 -80 L-18 -80 C-22 -110 -20 -140 -14 -170Z M22 -178 C34 -140 36 -110 30 -80 L18 -80 C22 -110 20 -140 14 -170Z" fill="#e0e6ee"/>
 ${zFace(-206)}<path d="M-20 -206 C-24 -160 -22 -120 -20 -96 M20 -206 C24 -160 22 -120 20 -96" stroke="#050507" stroke-width="7" fill="none"/></g>`;
SP.zhezClaw=()=>`<g>${zHair(-206)}${zBody()}
 <path d="M-22 -176 C-50 -170 -76 -180 -96 -196 M22 -176 C50 -170 76 -180 96 -196" stroke="#e0e6ee" stroke-width="13" stroke-linecap="round" fill="none"/>
 <circle cx="-98" cy="-198" r="6" fill="#c8c4c4"/><circle cx="98" cy="-198" r="6" fill="#c8c4c4"/>${zClaw(-100,-200,130)}${zClaw(100,-200,-130)}
 ${zFace(-206,{mon:1})}<path d="M-20 -206 C-24 -160 -22 -120 -20 -96 M20 -206 C24 -160 22 -120 20 -96" stroke="#050507" stroke-width="7" fill="none"/></g>`;
/* the mullah: white robe, white turban, open hands */
SP.mullah=()=>`<g><path d="M-36 0 C-40 -70 -34 -130 -26 -152 L26 -152 C34 -130 40 -70 36 0Z" fill="#e4e0d6"/><path d="M0 -150 L0 0" stroke="#c8c2b4" stroke-width="2"/>
 <path d="M-24 -144 C-40 -120 -44 -104 -40 -92 M24 -144 C40 -120 44 -104 40 -92" stroke="#e4e0d6" stroke-width="13" stroke-linecap="round" fill="none"/><ellipse cx="-40" cy="-90" rx="7" ry="9" fill="#b0845e"/><ellipse cx="40" cy="-90" rx="7" ry="9" fill="#b0845e"/>
 <ellipse cx="0" cy="-170" rx="16" ry="19" fill="#b0845e"/><path d="M-12 -160 C-14 -138 14 -138 12 -160 C6 -152 -6 -152 -12 -160Z" fill="#8a8a84"/>
 <path d="M-20 -178 C-24 -206 24 -206 20 -178 C10 -186 -10 -186 -20 -178Z" fill="#f4f2ec"/><path d="M-20 -184 q20 -10 40 0" stroke="#d8d4c8" stroke-width="3" fill="none"/>
 <path d="M-8 -172 q3 2 6 0 M2 -172 q3 2 6 0" stroke="#2a1608" stroke-width="2" fill="none"/></g>`;
/* a row of mourners: men in dark coats and skullcaps, women in white scarves */
const mourner=(x,s,w)=>`<g transform="translate(${x} 0) scale(${s})"><path d="M-24 0 C-28 -60 -26 -110 -20 -130 L20 -130 C26 -110 28 -60 24 0Z" fill="${w?'#3a3248':'#24242a'}"/>
 <ellipse cx="0" cy="-146" rx="14" ry="16" fill="#b0845e"/>${w?`<path d="M-17 -140 C-20 -172 20 -172 17 -140 L18 -120 L-18 -120Z" fill="#ece8e0"/><ellipse cx="0" cy="-146" rx="10" ry="12" fill="#b0845e"/>`:`<path d="M-15 -152 C-15 -168 15 -168 15 -152Z" fill="#1a1a1a"/>`}</g>`;
SP.crowd=()=>`<g>${[[-200,1,0],[-140,.95,1],[-80,1.05,0],[-20,1,0],[40,.94,1],[100,1.02,0],[160,.98,0],[220,.95,1]].map(([x,s,w])=>mourner(x,s,w)).join('')}</g>`;
})();
