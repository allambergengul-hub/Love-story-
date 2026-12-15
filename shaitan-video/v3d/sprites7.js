/* SHAITAN episode cut-outs (summer pasture, 1989). Loaded after sprites6.js. */
(()=>{
const tub=(y)=>`<path d="M-19 ${y+2} C-20 ${y-16} 20 ${y-16} 19 ${y+2}Z" fill="#1a1a1a"/><path d="M-19 ${y+1} L19 ${y+1}" stroke="#e8e0c8" stroke-width="3"/>
 <path d="M-10 ${y-4} q5 -6 10 0 q5 6 10 0" stroke="#e8e0c8" stroke-width="2" fill="none"/>`;
/* Nurlan, 13: white shirt, black trousers, black-and-white skullcap */
function nurHead(y,o={}){return `<ellipse cx="0" cy="${y}" rx="17" ry="19" fill="#c89468"/>
 <path d="M-18 ${y-2} C-22 ${y-24} 22 ${y-24} 18 ${y-2} C12 ${y-12} -8 ${y-14} -18 ${y-2}Z" fill="#141012"/>
 ${o.back?`<path d="M-18 ${y-4} C-20 ${y+14} 20 ${y+14} 18 ${y-4} C18 ${y-26} -18 ${y-26} -18 ${y-4}Z" fill="#141012"/>`:`${eyeD(0,y,o.scared?1.3:1)}${o.scared?`<ellipse cx="0" cy="${y+11}" rx="3.5" ry="4.5" fill="#3a0e0a"/>`:o.grin?`<path d="M-7 ${y+9} q7 6 14 0" stroke="#6a2020" stroke-width="2.4" fill="#5a1410"/>`:`<path d="M-5 ${y+11} q5 2 10 0" stroke="#7a3a30" stroke-width="2" fill="none"/>`}`}${tub(y-12)}`}
function nurBody(o={}){return `<path d="M-12 -64 L${o.walk?-22:-13} -4 M12 -64 L${o.walk?20:13} -4" stroke="#1e1e24" stroke-width="15" stroke-linecap="round"/>
 <path d="M-26 -132 C-34 -104 -34 -80 -30 -62 L30 -62 C34 -80 34 -104 26 -132Z" fill="#ece8de"/><path d="M-30 -66 L30 -66" stroke="#3a2a1a" stroke-width="6"/>
 ${o.back?'':`<path d="M-6 -132 L0 -118 L6 -132" stroke="#b8b0a0" stroke-width="2" fill="none"/>`}
 <path d="M-28 -6 L-4 -6 M4 -6 L28 -6" stroke="#2a1a10" stroke-width="9" stroke-linecap="round"/>`}
const nurArms=`<path d="M-22 -126 C-32 -104 -34 -88 -32 -72 M22 -126 C32 -104 34 -88 32 -72" stroke="#ece8de" stroke-width="12" stroke-linecap="round" fill="none"/>`;
SP.nur=()=>`<g>${nurBody()}${nurArms}${nurHead(-152)}</g>`;
SP.nurBack=()=>`<g>${nurBody({back:1})}${nurArms}${nurHead(-152,{back:1})}</g>`;
SP.nurScared=()=>`<g>${nurBody()}<path d="M-22 -126 C-36 -118 -40 -140 -28 -158 M22 -126 C36 -118 40 -140 28 -158" stroke="#ece8de" stroke-width="12" stroke-linecap="round" fill="none"/>${nurHead(-152,{scared:1})}</g>`;
/* throwing the knife: right arm high, blade glinting */
SP.nurThrow=()=>`<g>${nurBody({walk:1})}<path d="M-22 -126 C-36 -108 -40 -92 -44 -80" stroke="#ece8de" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M22 -126 C40 -140 52 -168 58 -196" stroke="#ece8de" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M58 -200 L62 -214" stroke="#5a3a1a" stroke-width="6" stroke-linecap="round"/><path d="M62 -214 L70 -250 L64 -214Z" fill="#e8eef4" stroke="#8a96a4" stroke-width="1.5"/>
 ${nurHead(-152,{grin:1})}</g>`;
/* holding the knife low, proud */
SP.nurKnife=()=>`<g>${nurBody()}<path d="M-22 -126 C-32 -104 -34 -88 -32 -72" stroke="#ece8de" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M22 -126 C34 -110 42 -100 50 -96" stroke="#ece8de" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M50 -96 L60 -96" stroke="#5a3a1a" stroke-width="7" stroke-linecap="round"/><path d="M60 -99 L96 -96 L60 -92Z" fill="#e8eef4"/>${nurHead(-152,{grin:1})}</g>`;
/* Asel, 9: yellow summer dress, two long braids */
function aselHead(y,o={}){return `<ellipse cx="0" cy="${y}" rx="16" ry="18" fill="${o.pale?'#d8d2cc':'#d4a27a'}"/>
 <path d="M-17 ${y-2} C-20 ${y-26} 20 ${y-26} 17 ${y-2} C10 ${y-14} -10 ${y-14} -17 ${y-2}Z" fill="#100a0a"/>
 <path d="M-15 ${y} C-24 ${y+30} -22 ${y+60} -18 ${y+84} M15 ${y} C24 ${y+30} 22 ${y+60} 18 ${y+84}" stroke="#100a0a" stroke-width="7" stroke-linecap="round" fill="none"/>
 <circle cx="-18" cy="${y+86}" r="4" fill="#d02a3a"/><circle cx="18" cy="${y+86}" r="4" fill="#d02a3a"/>
 ${o.closed?`<path d="M-11 ${y} q4 3 8 0 M3 ${y} q4 3 8 0" stroke="#3a2a2a" stroke-width="2.2" fill="none"/>`:o.dark?`<ellipse cx="-7" cy="${y}" rx="4.4" ry="4.8" fill="#050304"/><ellipse cx="7" cy="${y}" rx="4.4" ry="4.8" fill="#050304"/>`:eyeD(0,y,.9)}
 ${o.smile?`<path d="M-6 ${y+9} q6 5 12 0" stroke="#7a2a2a" stroke-width="2" fill="none"/>`:o.dark?`<path d="M-8 ${y+9} q8 7 16 0" stroke="#2a0a0a" stroke-width="2.4" fill="none"/>`:`<path d="M-4 ${y+10} q4 2 8 0" stroke="#7a3a30" stroke-width="2" fill="none"/>`}`}
const aselDress=(c='#e8b830')=>`<path d="M-11 -50 L-12 -4 M11 -50 L12 -4" stroke="#c8946a" stroke-width="10" stroke-linecap="round"/>
 <path d="M-20 -124 C-28 -100 -38 -72 -42 -48 L42 -48 C38 -72 28 -100 20 -124Z" fill="${c}"/><path d="M-40 -54 L40 -54" stroke="#b02a24" stroke-width="5"/>
 <path d="M-22 -6 L-4 -6 M4 -6 L22 -6" stroke="#5a2a1a" stroke-width="8" stroke-linecap="round"/>`;
SP.asel=()=>`<g>${aselDress()}<path d="M-18 -118 C-28 -100 -30 -86 -28 -70 M18 -118 C28 -100 30 -86 28 -70" stroke="#e8b830" stroke-width="10" stroke-linecap="round" fill="none"/>${aselHead(-142,{smile:1})}</g>`;
SP.aselScared=()=>`<g>${aselDress()}<path d="M-18 -118 C-30 -112 -30 -130 -16 -144 M18 -118 C30 -112 30 -130 16 -144" stroke="#e8b830" stroke-width="10" stroke-linecap="round" fill="none"/>${aselHead(-142)}</g>`;
/* crouching, spitting over her shoulder (grandmother's rule) */
SP.aselCrouch=()=>`<g><path d="M-44 -4 C-46 -40 -30 -66 0 -70 C30 -66 46 -40 44 -4Z" fill="#e8b830"/><path d="M-40 -12 L40 -12" stroke="#b02a24" stroke-width="5"/>
 <path d="M-20 -60 C-34 -40 -20 -24 0 -26 M20 -60 C34 -40 20 -24 0 -26" stroke="#e8b830" stroke-width="10" stroke-linecap="round" fill="none"/>
 <g transform="rotate(-18 0 -96)">${aselHead(-92,{closed:1})}</g></g>`;
/* the bride: white dress, white veil over the face, arms hanging, walking asleep */
SP.aselBride=()=>`<g><path d="M-11 -50 L-12 -4 M11 -50 L12 -4" stroke="#d8d0c8" stroke-width="10" stroke-linecap="round"/>
 <path d="M-20 -124 C-30 -96 -44 -60 -50 -10 L50 -10 C44 -60 30 -96 20 -124Z" fill="#f4f0e8"/>
 <path d="M-18 -118 C-26 -98 -28 -82 -26 -64 M18 -118 C26 -98 28 -82 26 -64" stroke="#f4f0e8" stroke-width="10" stroke-linecap="round" fill="none"/>
 ${aselHead(-142,{closed:1,pale:1})}
 <path d="M-22 -172 C-26 -190 26 -190 22 -172 L18 -160 L-18 -160Z" fill="#e8e0d0"/><path d="M0 -186 L0 -208" stroke="#c8a040" stroke-width="4"/><circle cx="0" cy="-210" r="5" fill="#d8b040"/>
 <path d="M-24 -172 C-46 -120 -60 -60 -64 -6 L64 -6 C60 -60 46 -120 24 -172Z" fill="#ffffff" opacity=".5"/></g>`;
/* dancing in her sleep: arms up, dress swinging */
SP.aselDance=()=>`<g><path d="M-11 -50 L-18 -4 M11 -50 L8 -4" stroke="#c8946a" stroke-width="10" stroke-linecap="round"/>
 <path d="M-20 -124 C-30 -100 -52 -72 -62 -52 L36 -44 C34 -72 28 -100 20 -124Z" fill="#f0ece4"/>
 <path d="M-18 -118 C-34 -136 -40 -160 -34 -182 M18 -118 C34 -136 40 -160 34 -182" stroke="#f0ece4" stroke-width="10" stroke-linecap="round" fill="none"/>
 <g transform="rotate(14 0 -142)">${aselHead(-142,{dark:1})}</g></g>`;
SP.kidsS=()=>`<g transform="translate(-38 0)">${SP.asel()}</g><g transform="translate(40 0)">${SP.nur()}</g>`;
/* Azhe (grandmother) without lantern, and kneeling in prayer, palms open */
SP.azhe=()=>apaStand({});
SP.azhePray=()=>`<g><path d="M-50 -4 C-54 -40 -44 -80 -30 -100 L30 -100 C44 -80 54 -40 50 -4Z" fill="#3a3048"/>
 <path d="M-34 -162 C-40 -126 -36 -106 -26 -90 L26 -90 C36 -106 40 -126 34 -162 C28 -188 -28 -188 -34 -162Z" fill="#ece8de"/>
 <ellipse cx="0" cy="-142" rx="17" ry="21" fill="#b08a6a"/><path d="M-12 -148 q5 3 9 0 M4 -148 q5 3 9 0 M-6 -128 l12 0" stroke="#5a3a2a" stroke-width="2" fill="none"/>
 <path d="M-26 -92 C-40 -84 -50 -96 -52 -118 M26 -92 C40 -84 50 -96 52 -118" stroke="#3a3048" stroke-width="13" stroke-linecap="round" fill="none"/>
 <ellipse cx="-54" cy="-126" rx="10" ry="13" fill="#b08a6a"/><ellipse cx="54" cy="-126" rx="10" ry="13" fill="#b08a6a"/></g>`;
/* the stranger: very tall, black chapan to the ground, tall black hat with a fur rim, face in shadow, two dim embers */
function strangerBody(o={}){return `<path d="M-56 0 C-62 -80 -56 -190 -34 -240 L34 -240 C56 -190 62 -80 56 0Z" fill="#0c0a0c"/>
 <path d="M0 -238 L-4 0" stroke="#2a2228" stroke-width="3"/><path d="M-56 -4 L56 -4" stroke="#3a2a20" stroke-width="4"/>
 <path d="M-36 -228 C-56 -190 -62 -150 -60 -110" stroke="#0c0a0c" stroke-width="22" stroke-linecap="round" fill="none"/>
 <path d="M36 -228 C56 -190 62 -150 60 -110" stroke="#0c0a0c" stroke-width="22" stroke-linecap="round" fill="none"/>
 <path d="M-62 -112 l-6 26 M-58 -110 l-2 30 M-54 -112 l4 26" stroke="#2a2420" stroke-width="5" stroke-linecap="round"/><path d="M62 -112 l6 26 M58 -110 l2 30 M54 -112 l-4 26" stroke="#2a2420" stroke-width="5" stroke-linecap="round"/>
 <ellipse cx="0" cy="-268" rx="22" ry="27" fill="#1a1416"/>
 <path d="M-30 -284 C-30 -340 30 -340 30 -284Z" fill="#0a0808"/><path d="M-34 -284 C-34 -300 34 -300 34 -284 C34 -276 -34 -276 -34 -284Z" fill="#2a2018"/>
 ${o.knife?`<path d="M30 -150 L40 -150 L42 -120 L32 -120Z" fill="#5a3a1a"/><path d="M34 -120 L36 -84 L40 -120Z" fill="#c8d0d8"/>`:''}
 <circle cx="-8" cy="-268" r="${o.eyes?3.4:2.4}" fill="#ff7a2a"/><circle cx="8" cy="-268" r="${o.eyes?3.4:2.4}" fill="#ff7a2a"/>`}
SP.stranger=()=>`<g>${strangerBody({})}</g>`;
SP.strangerKnife=()=>`<g>${strangerBody({knife:1,eyes:1})}</g>`;
/* walking away, seen from the side: the boots point back towards us */
SP.strangerWalk=()=>`<g><path d="M-30 0 C-36 -80 -34 -190 -20 -240 L26 -240 C40 -190 44 -80 40 0Z" fill="#0c0a0c"/>
 <path d="M-14 -4 L-56 -4 L-56 -20 L-14 -20Z M10 -4 L-30 -4 L-30 -20 L10 -20Z" fill="#1a1210"/>
 <ellipse cx="4" cy="-268" rx="20" ry="27" fill="#1a1416"/><path d="M-26 -284 C-26 -340 34 -340 34 -284Z" fill="#0a0808"/><path d="M-30 -284 C-30 -300 38 -300 38 -284 C38 -276 -30 -276 -30 -284Z" fill="#2a2018"/>
 <path d="M26 -228 C40 -190 44 -150 42 -110" stroke="#0c0a0c" stroke-width="20" stroke-linecap="round" fill="none"/></g>`;
/* the stranger on his black horse */
SP.rider=()=>`<g><path d="M-120 -150 C-120 -190 -60 -200 0 -196 C60 -196 100 -190 110 -160 C116 -130 100 -112 60 -110 L-80 -110 C-110 -112 -122 -126 -120 -150Z" fill="#050405"/>
 <path d="M100 -170 C130 -200 150 -240 160 -260 C180 -262 196 -250 190 -236 C176 -220 158 -200 140 -160Z" fill="#050405"/><path d="M168 -258 l-6 -18 l12 10Z" fill="#050405"/>
 <circle cx="176" cy="-246" r="3" fill="#ff7a2a"/>
 ${[-96,-60,60,90].map((x,i)=>`<path d="M${x} -116 L${x+(i%2?6:-6)} -40 L${x} 0" stroke="#050405" stroke-width="13" stroke-linecap="round" fill="none"/>`).join('')}
 <path d="M-118 -170 C-150 -150 -160 -100 -150 -60" stroke="#050405" stroke-width="16" stroke-linecap="round" fill="none"/>
 <g transform="translate(-6 -150) scale(.72)"><path d="M-46 0 C-50 -80 -44 -190 -30 -240 L30 -240 C44 -190 50 -80 46 0Z" fill="#0c0a0c"/><ellipse cx="0" cy="-268" rx="22" ry="27" fill="#1a1416"/>
 <path d="M-30 -284 C-30 -340 30 -340 30 -284Z" fill="#0a0808"/><path d="M-34 -284 C-34 -300 34 -300 34 -284 C34 -276 -34 -276 -34 -284Z" fill="#2a2018"/><circle cx="-8" cy="-268" r="2.6" fill="#ff7a2a"/><circle cx="8" cy="-268" r="2.6" fill="#ff7a2a"/></g></g>`;
/* wedding guests of the whirlwind: thin, black, burnt-paper faces, arms up */
function guest(v){const arm=v%2?`<path d="M-20 -150 C-40 -170 -50 -200 -46 -230 M20 -150 C40 -170 50 -200 46 -230" stroke="#0a0808" stroke-width="10" stroke-linecap="round" fill="none"/>`
 :`<path d="M-20 -150 C-50 -150 -70 -170 -80 -190 M20 -150 C46 -130 60 -110 70 -90" stroke="#0a0808" stroke-width="10" stroke-linecap="round" fill="none"/>`;
 return `<g><path d="M-8 -80 L-26 -2 M8 -80 L20 -2" stroke="#0a0808" stroke-width="11" stroke-linecap="round"/>
 <path d="M-26 -160 C-34 -130 -40 -100 -44 -70 L44 -70 C40 -100 34 -130 26 -160Z" fill="${['#140e10','#1a1014','#100c0c'][v%3]}"/>
 ${[0,1,2,3].map(i=>`<path d="M${-40+i*24} -72 l${6-i*3} 16" stroke="#140e10" stroke-width="6"/>`).join('')}${arm}
 <path d="M-16 -170 C-20 -200 -12 -214 0 -214 C12 -214 20 -200 16 -170 C10 -160 -10 -160 -16 -170Z" fill="#cfc6b4"/>
 <path d="M-16 -170 C-12 -180 -18 -190 -12 -196 M14 -168 C10 -178 16 -186 12 -194" stroke="#3a2a20" stroke-width="2" fill="none"/>
 <ellipse cx="-6" cy="-192" rx="4" ry="6" fill="#050303"/><ellipse cx="6" cy="-192" rx="4" ry="6" fill="#050303"/><path d="M-6 -176 C-2 -170 2 -170 6 -176" stroke="#050303" stroke-width="3" fill="none"/>
 ${v>1?`<path d="M-22 -206 C-24 -230 24 -230 22 -206Z" fill="#0a0808"/>`:''}</g>`}
SP.guest0=()=>guest(0);SP.guest1=()=>guest(1);SP.guest2=()=>guest(2);SP.guest3=()=>guest(3);
/* the shaitan bride: veiled, a dark cut across the white veil */
SP.bride0=()=>`<g><path d="M-50 0 C-50 -80 -36 -160 -22 -200 L22 -200 C36 -160 50 -80 50 0Z" fill="#d8d0c0"/><path d="M-50 -4 L50 -4" stroke="#8a7a60" stroke-width="4"/>
 <path d="M-26 -196 C-30 -250 30 -250 26 -196Z" fill="#e8e0d0"/><path d="M0 -244 L0 -276" stroke="#a08030" stroke-width="5"/><circle cx="0" cy="-280" r="7" fill="#c8a040"/>
 <path d="M-30 -210 C-60 -140 -70 -60 -74 -6 L74 -6 C70 -60 60 -140 30 -210Z" fill="#f0ece4" opacity=".7"/>
 <path d="M-24 -214 L22 -168 L18 -164 L-28 -208Z" fill="#2a0606"/>${[0,1,2,3].map(i=>`<path d="M${-6+i*10} ${-190+i*10} l${i%2?2:-2} ${30+i*14}" stroke="#2a0606" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
/* sheep (flock) and a tethered horse */
const sheep=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${f?-s:s} ${s})"><ellipse cx="0" cy="-34" rx="36" ry="24" fill="#e4dccc"/><path d="M-20 -14 l0 14 M-6 -14 l0 14 M10 -14 l0 14 M22 -14 l0 14" stroke="#2a2420" stroke-width="5"/>
 <ellipse cx="38" cy="-44" rx="12" ry="10" fill="#2a2420"/><path d="M34 -52 l-6 -6" stroke="#2a2420" stroke-width="4"/></g>`;
SP.sheep=()=>`<g>${[[-200,0,1,0],[-120,10,1.1,1],[-40,-6,.9,0],[40,8,1.05,0],[120,-4,1,1],[200,6,.95,0],[-160,30,1.1,0],[0,32,1,1],[150,34,1.05,0]].map(a=>sheep(...a)).join('')}</g>`;
SP.horse=()=>`<g><path d="M-110 -130 C-110 -170 -50 -176 10 -172 C70 -172 96 -164 104 -136 C110 -110 94 -94 60 -92 L-80 -92 C-104 -94 -112 -108 -110 -130Z" fill="#6a4a2a"/>
 <path d="M90 -150 C116 -176 130 -210 136 -228 C154 -232 168 -220 162 -206 C150 -190 140 -170 126 -136Z" fill="#6a4a2a"/><path d="M96 -160 C110 -190 124 -214 132 -228" stroke="#2a1a10" stroke-width="10" fill="none"/>
 ${[-86,-56,54,80].map(x=>`<path d="M${x} -96 L${x} 0" stroke="#5a3a20" stroke-width="12" stroke-linecap="round"/>`).join('')}<path d="M-108 -150 C-130 -130 -136 -90 -130 -60" stroke="#2a1a10" stroke-width="12" stroke-linecap="round" fill="none"/>
 <circle cx="150" cy="-218" r="3" fill="#120808"/></g>`;
/* adult Nurlan and his daughter (ending) */
SP.nurAdult=()=>SP.dauAdult();
SP.dana=()=>`<g transform="scale(.92)"><path d="M-11 -50 L-12 -4 M11 -50 L12 -4" stroke="#3a3a4a" stroke-width="10" stroke-linecap="round"/>
 <path d="M-20 -124 C-28 -100 -38 -72 -40 -48 L40 -48 C38 -72 28 -100 20 -124Z" fill="#6a8ac8"/>
 <path d="M-18 -118 C-28 -100 -30 -86 -28 -70" stroke="#6a8ac8" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M18 -118 C30 -126 40 -146 44 -166" stroke="#6a8ac8" stroke-width="10" stroke-linecap="round" fill="none"/>
 <ellipse cx="0" cy="-142" rx="16" ry="18" fill="#d4a27a"/><path d="M-17 -144 C-20 -168 20 -168 17 -144 C10 -156 -10 -156 -17 -144Z" fill="#100a0a"/><path d="M14 -152 C30 -150 34 -132 28 -116" stroke="#100a0a" stroke-width="8" stroke-linecap="round" fill="none"/>
 ${eyeD(0,-142,.9)}<path d="M-6 -133 q6 5 12 0" stroke="#7a2a2a" stroke-width="2" fill="none"/><path d="M-22 -6 L-4 -6 M4 -6 L22 -6" stroke="#2a2a3a" stroke-width="8" stroke-linecap="round"/></g>`;

})();
