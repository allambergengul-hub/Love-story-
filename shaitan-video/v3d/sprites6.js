/* SU ANASY cut-outs. Loaded after sprites5.js; overrides ser/serBack/kidsM/marWalk so the shared sets show this episode's family */
const hat=(y,c='#5a4a3a')=>`<path d="M-24 ${y+4} C-26 ${y-30} 26 ${y-30} 24 ${y+4}Z" fill="${c}"/><path d="M-26 ${y-2} L-30 ${y+22} L-16 ${y+16}Z M26 ${y-2} L30 ${y+22} L16 ${y+16}Z" fill="${c}"/><path d="M-24 ${y-6} L24 ${y-6}" stroke="#8a7a68" stroke-width="7"/>`;
function coatBody(c,o={}){return `<path d="M-13 -60 L${o.walk?-20:-14} -4 M13 -60 L${o.walk?18:14} -4" stroke="#2a2a30" stroke-width="15" stroke-linecap="round"/>
 <path d="M-30 -136 C-38 -100 -38 -70 -34 -50 L34 -50 C38 -70 38 -100 30 -136Z" fill="${c}"/><path d="M0 -134 L0 -52" stroke="#1a1a1a" stroke-width="3"/>
 <path d="M-30 -6 L-4 -6 M4 -6 L30 -6" stroke="#141010" stroke-width="10" stroke-linecap="round"/>`}
const armsC=(c,up)=>up?`<path d="M-24 -128 C-40 -140 -44 -160 -40 -178 M24 -128 C40 -140 44 -160 40 -178" stroke="${c}" stroke-width="13" stroke-linecap="round" fill="none"/>`
 :`<path d="M-24 -128 C-34 -104 -36 -88 -34 -70 M24 -128 C34 -104 36 -88 34 -70" stroke="${c}" stroke-width="13" stroke-linecap="round" fill="none"/>`;
function dauHead(y,o={}){return `<ellipse cx="0" cy="${y}" rx="17" ry="19" fill="#d0a078"/>${o.back?`<ellipse cx="0" cy="${y+2}" rx="18" ry="18" fill="#2a1a10"/>`:`${eyeD(0,y,o.scared?1.3:1)}<path d="M-5 ${y+11} q5 2 10 0" stroke="#7a3a30" stroke-width="2" fill="none"/>`}${hat(y-10)}`}
SP.ser=()=>`<g>${coatBody('#2a4a6a')}${armsC('#2a4a6a')}${dauHead(-156)}</g>`;
SP.serBack=()=>`<g>${coatBody('#2a4a6a')}${armsC('#2a4a6a')}${dauHead(-156,{back:1})}</g>`;
function yerHead(y,o={}){return `<ellipse cx="0" cy="${y}" rx="18" ry="21" fill="${o.pale?'#c8ccc8':'#c8925e'}"/>
 <path d="M-20 ${y-2} C-24 ${y-34} 24 ${y-34} 20 ${y-2} C12 ${y-16} -12 ${y-16} -20 ${y-2}Z" fill="#0e0a0a"/>
 ${o.wet?[-20,-16,16,20].map((x,i)=>`<path d="M${x} ${y-10} L${x+(x<0?-2:2)} ${y+16+(i%2)*6}" stroke="#0e0a0a" stroke-width="4"/>`).join(''):''}
 ${o.pale?`<ellipse cx="-8" cy="${y}" rx="4" ry="3" fill="#e8e8f0"/><ellipse cx="8" cy="${y}" rx="4" ry="3" fill="#e8e8f0"/><path d="M-6 ${y+12} q6 3 12 0" stroke="#5a5a64" stroke-width="2" fill="none"/>`
  :`${eyeD(0,y,1)}<path d="M-7 ${y+10} q7 6 14 0" stroke="#6a2020" stroke-width="2.4" fill="#5a1410"/>`}`}
SP.yer=()=>`<g transform="scale(1.12)">${coatBody('#4a3a5a')}${armsC('#4a3a5a')}${yerHead(-160)}</g>`;
SP.kidsM=()=>`<g transform="translate(-40 0)">${SP.ser()}</g><g transform="translate(44 0)">${SP.yer()}</g>`;
/* Yerlan sleepwalking: undershirt, barefoot, pale, wet hair, smiling */
SP.marWalk=()=>`<g transform="scale(1.12)"><path d="M-12 -64 L-15 -4 M12 -64 L15 -4" stroke="#3a3a44" stroke-width="15" stroke-linecap="round"/>
 <path d="M-26 -134 C-32 -104 -32 -80 -28 -62 L28 -62 C32 -80 32 -104 26 -134Z" fill="#e8e8ec"/>
 <path d="M-22 -128 C-26 -104 -28 -88 -28 -66 M22 -128 C26 -104 28 -88 28 -66" stroke="#c8ccc8" stroke-width="11" stroke-linecap="round" fill="none"/>
 <path d="M-16 -4 L-6 -4 M16 -4 L26 -4" stroke="#c8ccc8" stroke-width="8" stroke-linecap="round"/>${yerHead(-158,{pale:1,wet:1})}</g>`;
SP.yerKneel=()=>`<g transform="scale(1.12)"><path d="M-30 -6 C-30 -30 -10 -40 10 -40 L40 -40 C50 -30 50 -12 46 -4Z" fill="#3a3a44"/>
 <path d="M-26 -110 C-34 -84 -32 -60 -26 -40 L26 -40 C32 -60 32 -84 22 -110Z" fill="#e8e8ec" transform="rotate(18 0 -40)"/>
 <path d="M10 -100 C30 -80 50 -60 70 -50" stroke="#c8ccc8" stroke-width="11" stroke-linecap="round" fill="none"/><g transform="rotate(22 0 -130)">${yerHead(-134,{pale:1,wet:1})}</g></g>`;
/* lying on the ice, arm stretched forward (pulled) */
SP.yerPull=()=>`<g><path d="M-160 -10 L-60 -16 L60 -18 L120 -14" stroke="#e8e8ec" stroke-width="40" stroke-linecap="round"/><path d="M-160 -8 L-230 -4" stroke="#3a3a44" stroke-width="30" stroke-linecap="round"/>
 <path d="M120 -14 L230 -18" stroke="#c8ccc8" stroke-width="13" stroke-linecap="round"/><ellipse cx="150" cy="-38" rx="20" ry="18" fill="#c8ccc8"/><ellipse cx="150" cy="-44" rx="20" ry="14" fill="#0e0a0a"/></g>`;
SP.yerLie=()=>`<g><path d="M-150 -10 L120 -14" stroke="#e8e8ec" stroke-width="40" stroke-linecap="round"/><path d="M-150 -8 L-220 -4" stroke="#3a3a44" stroke-width="30" stroke-linecap="round"/><ellipse cx="160" cy="-22" rx="22" ry="20" fill="#c8ccc8"/><ellipse cx="166" cy="-28" rx="20" ry="14" fill="#0e0a0a"/></g>`;
/* Ata: fur hat, long sheepskin coat, white beard */
function ataHead(y){return `<ellipse cx="0" cy="${y}" rx="18" ry="21" fill="#b8865e"/><path d="M-14 ${y+6} C-14 ${y+40} 14 ${y+40} 14 ${y+6}Z" fill="#e8e4dc"/>
 <path d="M-12 ${y-4} l7 1 M5 ${y-3} l7 -1" stroke="#2a1608" stroke-width="2.6"/>${hat(y-12,'#6a4a30')}`}
SP.ata=()=>`<g><path d="M-38 0 C-42 -60 -40 -120 -28 -150 L28 -150 C40 -120 42 -60 38 0Z" fill="#7a5a3a"/><path d="M0 -150 L0 0" stroke="#4a3420" stroke-width="3"/><path d="M-38 -4 L38 -4" stroke="#e8dcc8" stroke-width="8"/>
 <path d="M-26 -144 C-36 -116 -38 -96 -36 -80" stroke="#7a5a3a" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M26 -144 C40 -126 48 -112 52 -98" stroke="#7a5a3a" stroke-width="14" stroke-linecap="round" fill="none"/>
 <path d="M54 -98 L54 -86" stroke="#222" stroke-width="3"/><rect x="42" y="-86" width="24" height="32" rx="4" fill="#ffd27a" stroke="#3a2a1a" stroke-width="3"/>${ataHead(-172)}</g>`;
SP.ataFish=()=>`<g><rect x="-26" y="-50" width="52" height="50" rx="4" fill="#4a5a6a"/><path d="M-40 -46 C-46 -90 -36 -120 -24 -130 L26 -130 C36 -110 40 -80 36 -46Z" fill="#7a5a3a"/>
 <path d="M-30 -50 L-50 -10 L-40 0 M30 -50 L50 -10 L40 0" stroke="#3a2a1a" stroke-width="14" stroke-linecap="round" fill="none"/>
 <path d="M24 -120 C40 -100 56 -90 70 -84" stroke="#7a5a3a" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M70 -84 L150 -40" stroke="#2a2a2a" stroke-width="4"/><path d="M150 -40 L150 0" stroke="#ccc" stroke-width="1.5"/>${ataHead(-150)}</g>`;
SP.ataSleep=()=>`<g><rect x="-30" y="-56" width="60" height="56" fill="#4a3420"/><path d="M-40 -52 C-46 -90 -36 -120 -24 -130 L26 -130 C36 -110 40 -80 36 -52Z" fill="#7a5a3a"/>
 <path d="M-30 -56 L-34 -4 M30 -56 L34 -4" stroke="#3a2a1a" stroke-width="14" stroke-linecap="round"/><g transform="rotate(28 0 -140)">${ataHead(-150)}</g></g>`;
SP.ataPull=()=>`<g transform="rotate(-18 0 0)">${SP.ata().replace('<rect x="42"','<rect opacity="0" x="42"')}</g>`;
/* Su Anasy standing: white dress, black hair to the ground, water running */
SP.suStand=()=>`<g><path d="M-70 0 C-60 -80 -50 -160 -24 -210 L24 -210 C50 -160 60 -80 70 0Z" fill="#020406"/>
 <path d="M-30 0 C-34 -60 -32 -130 -22 -170 L22 -170 C32 -130 34 -60 30 0Z" fill="#e8eef2"/>
 ${[...Array(16)].map((_,i)=>`<path d="M${-22+i*3} -228 C${-40+i*5} -150 ${-60+i*8} -70 ${-90+i*12} 4" stroke="#020406" stroke-width="5" fill="none"/>`).join('')}
 <ellipse cx="0" cy="-212" rx="17" ry="22" fill="#e0e8ec"/><path d="M-18 -214 C-18 -246 18 -246 18 -214 C10 -228 -10 -228 -18 -214Z" fill="#020406"/>
 <ellipse cx="-7" cy="-212" rx="4.5" ry="3.5" fill="#020406"/><ellipse cx="7" cy="-212" rx="4.5" ry="3.5" fill="#020406"/><ellipse cx="0" cy="-198" rx="4" ry="3" fill="#06100e"/>
 ${[0,1,2,3].map(i=>`<path d="M${-20+i*14} -160 L${-22+i*14} -10" stroke="#bfe0ff" stroke-width="2" opacity=".7"/>`).join('')}</g>`;
/* lying face-up, hair spread like a halo (seen through the ice from above) */
SP.suUnder=()=>`<g>${[...Array(40)].map((_,i)=>{const a=i/40*Math.PI*2;return `<path d="M0 -150 C${(Math.cos(a)*120).toFixed(0)} ${(-150+Math.sin(a)*80).toFixed(0)} ${(Math.cos(a+.4)*220).toFixed(0)} ${(-150+Math.sin(a+.4)*160).toFixed(0)} ${(Math.cos(a+.2)*300).toFixed(0)} ${(-150+Math.sin(a+.2)*240).toFixed(0)}" stroke="#020406" stroke-width="7" fill="none"/>`}).join('')}
 <path d="M-40 -110 C-46 -60 -40 40 -30 120 L30 120 C40 40 46 -60 40 -110Z" fill="#dde6ea"/><ellipse cx="0" cy="-150" rx="34" ry="42" fill="#e8eef2"/>
 <path d="M-20 -156 q8 6 16 0 M6 -156 q8 6 16 0" stroke="#3a4a58" stroke-width="3" fill="none"/><path d="M-8 -128 q8 4 16 0" stroke="#7a8a98" stroke-width="3" fill="none"/>
 <path d="M-40 -100 C-90 -60 -110 -20 -120 20 M40 -100 C90 -60 110 -20 120 20" stroke="#dde6ea" stroke-width="16" stroke-linecap="round" fill="none"/></g>`;
SP.suHand=()=>`<g><path d="M-30 0 C-34 -60 -30 -100 -20 -120 L20 -120 C30 -100 34 -60 30 0Z" fill="#d8e4e4"/>${[-15,-5,5,15].map((x,i)=>`<path d="M${x} -118 L${x} ${-170+Math.abs(i-1.5)*8}" stroke="#d8e4e4" stroke-width="11" stroke-linecap="round"/>`).join('')}<path d="M24 -90 L44 -122" stroke="#d8e4e4" stroke-width="11" stroke-linecap="round"/></g>`;
SP.ataUnder=()=>`<g><path d="M-40 -110 C-46 -60 -40 40 -30 120 L30 120 C40 40 46 -60 40 -110Z" fill="#6a5a4a"/><ellipse cx="0" cy="-150" rx="32" ry="38" fill="#a8b4b0"/><path d="M-20 -140 C-20 -90 20 -90 20 -140Z" fill="#e8e4dc"/>
 <ellipse cx="-12" cy="-160" rx="7" ry="5" fill="#f0f4f0"/><ellipse cx="12" cy="-160" rx="7" ry="5" fill="#f0f4f0"/>${hat(-176,'#4a3a2a')}</g>`;
SP.dauAdult=()=>`<g transform="scale(1.2)"><path d="M-13 -60 L-14 -4 M13 -60 L14 -4" stroke="#1a1a20" stroke-width="15" stroke-linecap="round"/><path d="M-32 -140 C-40 -100 -40 -60 -36 -40 L36 -40 C40 -60 40 -100 32 -140Z" fill="#2a2e36"/>
 <path d="M-26 -134 C-36 -104 -38 -88 -36 -70 M26 -134 C36 -104 38 -88 36 -70" stroke="#2a2e36" stroke-width="13" stroke-linecap="round" fill="none"/><ellipse cx="0" cy="-160" rx="18" ry="20" fill="#2a2420"/>${hat(-170,'#3a3a3a')}</g>`;
