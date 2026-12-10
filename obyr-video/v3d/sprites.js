/* 2D cut-out characters for the OBYR 3D sets (loaded after the Zhalmauyz sprites, which define SP and seated()) */
const eyeD=(x,y,sc=1)=>`<ellipse cx="${x-8}" cy="${y}" rx="${4*sc}" ry="${4.4*sc}" fill="#f2ece4"/><ellipse cx="${x+8}" cy="${y}" rx="${4*sc}" ry="${4.4*sc}" fill="#f2ece4"/><circle cx="${x-8}" cy="${y}" r="2.3" fill="#120808"/><circle cx="${x+8}" cy="${y}" r="2.3" fill="#120808"/>`;
/* Daniyar, 11: black hair, dark-blue Soviet school jacket, red pioneer scarf, grey trousers */
function danHead(y,o={}){return `<ellipse cx="0" cy="${y}" rx="17" ry="19" fill="#d2a07a"/>
 <path d="M-18 ${y-2} C-22 ${y-30} 22 ${y-30} 18 ${y-2} C12 ${y-14} -8 ${y-16} -18 ${y-2}Z" fill="#141012"/>
 ${o.back?`<path d="M-18 ${y-4} C-20 ${y+14} 20 ${y+14} 18 ${y-4} C18 ${y-30} -18 ${y-30} -18 ${y-4}Z" fill="#141012"/>`:`${eyeD(0,y,o.scared?1.3:1)}${o.scared?`<ellipse cx="0" cy="${y+11}" rx="3.5" ry="4.5" fill="#3a0e0a"/>`:`<path d="M-5 ${y+11} q5 2 10 0" stroke="#7a3a30" stroke-width="2" fill="none"/>`}`}`}
function danBody(o={}){return `
 <path d="M-12 -64 L${o.walk?-22:-13} -4 M12 -64 L${o.walk?20:13} -4" stroke="#4a4c52" stroke-width="15" stroke-linecap="round"/>
 <path d="M-26 -132 C-34 -104 -34 -80 -30 -62 L30 -62 C34 -80 34 -104 26 -132Z" fill="#1e2a4a"/>
 ${o.back?'':`<path d="M-10 -132 L0 -110 L10 -132Z" fill="#ece8e0"/><path d="M-8 -126 L8 -126 L3 -108 L0 -100 L-3 -108Z" fill="#c8241c"/>`}
 <path d="M-28 -6 L-4 -6 M4 -6 L28 -6" stroke="#141010" stroke-width="9" stroke-linecap="round"/>`}
SP.dan=()=>`<g>${danBody()}<path d="M-22 -126 C-32 -104 -34 -88 -32 -72 M22 -126 C32 -104 34 -88 32 -72" stroke="#1e2a4a" stroke-width="12" stroke-linecap="round" fill="none"/>${danHead(-152)}</g>`;
SP.danBack=()=>`<g>${danBody({back:1})}<path d="M-22 -126 C-32 -104 -34 -88 -32 -72 M22 -126 C32 -104 34 -88 32 -72" stroke="#1e2a4a" stroke-width="12" stroke-linecap="round" fill="none"/>${danHead(-152,{back:1})}</g>`;
SP.danWalk=()=>`<g>${danBody({walk:1})}<path d="M-22 -126 C-32 -104 -34 -88 -32 -72" stroke="#1e2a4a" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M22 -126 C30 -108 34 -96 36 -84" stroke="#1e2a4a" stroke-width="12" stroke-linecap="round" fill="none"/>
 <g transform="translate(38 -84) rotate(-12)"><rect x="-5" y="-70" width="10" height="120" rx="3" fill="#c9b48c"/><path d="M-5 50 L0 66 L5 50Z" fill="#c9b48c"/></g>${danHead(-152,{scared:1})}</g>`;
/* kneeling, searching the ground */
SP.danKneel=()=>`<g><path d="M-30 -6 C-30 -30 -10 -40 10 -40 L40 -40 C50 -30 50 -12 46 -4Z" fill="#4a4c52"/>
 <path d="M-30 -110 C-40 -84 -38 -60 -28 -40 L28 -40 C34 -60 34 -84 24 -110Z" fill="#1e2a4a" transform="rotate(14 0 -40)"/>
 <path d="M6 -100 C20 -80 30 -50 34 -14 M-10 -96 C0 -70 8 -40 14 -10" stroke="#1e2a4a" stroke-width="12" stroke-linecap="round" fill="none"/>
 <g transform="rotate(20 0 -128)">${danHead(-128,{scared:1})}</g></g>`;
/* kneeling, the stake raised above his head, point down */
SP.danStake=()=>`<g><path d="M-30 -6 C-30 -30 -10 -40 10 -40 L40 -40 C50 -30 50 -12 46 -4Z" fill="#4a4c52"/>
 <path d="M-26 -116 C-34 -88 -32 -62 -26 -40 L26 -40 C32 -62 32 -88 22 -116Z" fill="#1e2a4a"/>
 <path d="M-8 -116 L0 -100 L8 -116Z" fill="#ece8e0"/><path d="M-6 -112 L6 -112 L2 -98 L0 -92 L-2 -98Z" fill="#c8241c"/>
 <path d="M-20 -110 C-30 -140 -24 -170 -8 -196 M20 -110 C30 -140 24 -170 8 -196" stroke="#1e2a4a" stroke-width="12" stroke-linecap="round" fill="none"/>
 <circle cx="-6" cy="-198" r="8" fill="#d2a07a"/><circle cx="6" cy="-198" r="8" fill="#d2a07a"/>
 <g transform="translate(0 -200)"><rect x="-7" y="-60" width="14" height="120" rx="3" fill="#cdb890"/><path d="M-7 60 L0 84 L7 60Z" fill="#cdb890"/><path d="M-3 -50 L-3 50" stroke="#9a8460" stroke-width="2"/></g>
 ${danHead(-138,{scared:1})}</g>`;
/* Aruzhan, 15: long black braid, red sweater, dark skirt */
function aruHead(y,o={}){return `<path d="M-19 ${y+2} C-26 ${y+40} -22 ${y+80} -12 ${y+110}" stroke="#0e0a0c" stroke-width="12" stroke-linecap="round" fill="none"/>
 <ellipse cx="0" cy="${y}" rx="17" ry="20" fill="${o.pale?'#d8cfc4':'#d6a47e'}"/>
 <path d="M-20 ${y+4} C-26 ${y-30} 26 ${y-30} 20 ${y+4} C14 ${y-12} 4 ${y-16} 0 ${y-14} C-6 ${y-16} -14 ${y-12} -20 ${y+4}Z" fill="#0e0a0c"/>
 ${eyeD(0,y,1)}${o.smile?`<path d="M-7 ${y+10} q7 6 14 0" stroke="#7a2a24" stroke-width="2.4" fill="none"/>`:`<path d="M-5 ${y+11} q5 1 10 0" stroke="#7a3a30" stroke-width="2" fill="none"/>`}
 <circle cx="-11" cy="${y+8}" r="4" fill="#e07a6a" opacity=".45"/><circle cx="11" cy="${y+8}" r="4" fill="#e07a6a" opacity=".45"/>`}
SP.aru=()=>`<g><path d="M-12 -70 L-13 -4 M12 -70 L13 -4" stroke="#2a2024" stroke-width="13" stroke-linecap="round"/>
 <path d="M-30 -104 C-38 -84 -40 -74 -38 -64 L38 -64 C40 -74 38 -84 30 -104Z" fill="#2a2434"/>
 <path d="M-24 -160 C-32 -136 -32 -118 -30 -102 L30 -102 C32 -118 32 -136 24 -160Z" fill="#b02a24"/><path d="M-24 -150 L24 -150" stroke="#e0d8c8" stroke-width="3" stroke-dasharray="4 4"/>
 <path d="M-22 -154 C-34 -134 -36 -118 -30 -100 L-14 -106" stroke="#b02a24" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M22 -154 C34 -138 38 -124 40 -110" stroke="#b02a24" stroke-width="12" stroke-linecap="round" fill="none"/>
 ${aruHead(-182,{smile:1})}<path d="M-26 -6 L-4 -6 M4 -6 L26 -6" stroke="#141010" stroke-width="9" stroke-linecap="round"/></g>`;
SP.kids2=()=>`<g transform="translate(-36 0)">${SP.aru()}</g><g transform="translate(44 0)">${SP.dan()}</g>`;
/* Aruzhan in bed: head on the pillow (card is laid back), pale, eyes closed */
SP.aruSick=()=>`<g><path d="M-130 30 C-140 -10 -100 -40 -40 -40 C40 -40 130 -30 140 10 C140 30 120 40 80 40 L-100 40Z" fill="#e8e0d0"/>
 <path d="M-60 -10 C-90 -4 -110 10 -120 30" stroke="#0e0a0c" stroke-width="10" stroke-linecap="round" fill="none"/>
 <ellipse cx="-30" cy="-2" rx="34" ry="30" fill="#d4ccc4"/><path d="M-62 -6 C-60 -40 0 -44 4 -10 C-10 -24 -40 -26 -62 -6Z" fill="#0e0a0c"/>
 <path d="M-46 0 q7 5 14 0 M-22 0 q7 5 14 0" stroke="#3a2a2a" stroke-width="2.4" fill="none"/><path d="M-36 18 q6 -2 12 0" stroke="#8a5a5a" stroke-width="2" fill="none"/>
 <path d="M-50 8 q8 4 16 0 M-26 8 q8 4 16 0" stroke="#7a6a8a" stroke-width="3" fill="none" opacity=".5"/></g>`;
/* sitting up in bed, healthy, holding a cup */
SP.aruSit=()=>`<g><path d="M-36 0 C-40 -40 -36 -70 -26 -92 L26 -92 C36 -70 40 -40 36 0Z" fill="#b02a24"/>
 <path d="M-22 -86 C-30 -60 -20 -44 0 -40 M22 -86 C30 -60 20 -44 0 -40" stroke="#b02a24" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M-10 -52 L10 -52 L8 -30 L-8 -30Z" fill="#e8e2d6"/><path d="M-6 -60 q4 -8 0 -14 M2 -60 q4 -8 0 -14" stroke="#ffffff" stroke-width="2" fill="none" opacity=".6"/>
 ${aruHead(-116,{smile:1})}</g>`;
/* Grandmother standing with a lantern: white kimeshek, dark purple chapan */
function apaStand(o={}){return `<g><path d="M-40 0 C-46 -60 -44 -130 -30 -170 L30 -170 C44 -130 46 -60 40 0Z" fill="#3a3048"/>
 <path d="M-4 -168 L-6 0" stroke="#2a2236" stroke-width="3"/>
 <path d="M-34 -232 C-40 -196 -36 -176 -26 -160 L26 -160 C36 -176 40 -196 34 -232 C28 -258 -28 -258 -34 -232Z" fill="#ece8de"/>
 <ellipse cx="0" cy="-212" rx="17" ry="21" fill="#b08a6a"/><path d="M-16 -232 C-10 -250 10 -250 16 -232" stroke="#ece8de" stroke-width="10" fill="none"/>
 <path d="M-12 -218 q5 3 9 0 M4 -218 q5 3 9 0 M-10 -200 q10 4 20 0" stroke="#5a3a2a" stroke-width="2" fill="none"/>
 <path d="M-26 -160 C-36 -130 -40 -110 -38 -96" stroke="#3a3048" stroke-width="14" stroke-linecap="round" fill="none"/>
 ${o.lamp?`<path d="M26 -160 C40 -140 48 -126 52 -112" stroke="#3a3048" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M54 -112 L54 -98" stroke="#222" stroke-width="3"/>
  <rect x="42" y="-98" width="24" height="34" rx="4" fill="#ffd27a"/><rect x="42" y="-98" width="24" height="34" rx="4" fill="none" stroke="#3a2a1a" stroke-width="3"/>`:`<path d="M26 -160 C36 -130 40 -110 38 -96" stroke="#3a3048" stroke-width="14" stroke-linecap="round" fill="none"/>`}
 <path d="M-30 -2 L-6 -2 M6 -2 L30 -2" stroke="#1a1210" stroke-width="9" stroke-linecap="round"/></g>`}
SP.apa=()=>apaStand({lamp:1});
SP.apaDan=()=>`<g transform="translate(-40 0)">${apaStand({lamp:1})}</g><g transform="translate(44 0)">${SP.danWalk()}</g>`;
/* Kosbay at his window: dark figure, pale face, black skullcap, thin beard */
SP.kos=()=>`<g><path d="M-70 0 C-74 -60 -60 -110 -40 -120 L40 -120 C60 -110 74 -60 70 0Z" fill="#141216"/>
 <ellipse cx="0" cy="-152" rx="26" ry="32" fill="#c8bfae"/><path d="M-26 -160 C-26 -190 26 -190 26 -160 C14 -172 -14 -172 -26 -160Z" fill="#0a0a0c"/>
 <path d="M-14 -132 C-8 -110 8 -110 14 -132 C6 -126 -6 -126 -14 -132Z" fill="#d8d4cc"/>
 <circle cx="-10" cy="-156" r="3" fill="#0a0606"/><circle cx="10" cy="-156" r="3" fill="#0a0606"/><path d="M-18 -164 l12 3 M18 -164 l-12 3" stroke="#2a2420" stroke-width="2.4"/>
 <path d="M-8 -138 L8 -138" stroke="#4a3a34" stroke-width="2.4"/></g>`;
/* the obyr: shrivelled, earth-coloured thing sitting hunched, long arms, glowing red eyes */
SP.obyrSit=()=>`<g><path d="M-60 0 C-70 -50 -60 -110 -20 -140 C10 -160 50 -150 66 -120 C80 -90 74 -40 60 0Z" fill="#1e1812"/>
 <path d="M-40 -40 C-20 -60 20 -64 50 -50 M-34 -80 C-10 -96 30 -96 56 -84" stroke="#3a2e22" stroke-width="4" fill="none" opacity=".6"/>
 <path d="M50 -110 C90 -90 110 -50 116 0 M40 -100 C64 -70 74 -36 80 0" stroke="#1e1812" stroke-width="10" stroke-linecap="round" fill="none"/>
 <path d="M116 0 l10 -6 M116 0 l12 2 M116 0 l6 8 M80 0 l10 -6 M80 0 l12 2" stroke="#1e1812" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="44" cy="-148" rx="30" ry="34" fill="#2a221a"/><path d="M20 -168 C30 -190 64 -188 72 -160" stroke="#3a2e24" stroke-width="5" fill="none"/>
 <ellipse cx="38" cy="-150" rx="7" ry="5" fill="#ff2a10"/><ellipse cx="60" cy="-150" rx="7" ry="5" fill="#ff2a10"/>
 <circle cx="38" cy="-150" r="2" fill="#fff4c0"/><circle cx="60" cy="-150" r="2" fill="#fff4c0"/>
 <path d="M36 -128 C44 -120 56 -120 64 -128 L60 -122 L56 -128 L52 -121 L48 -128 L44 -121 L40 -128Z" fill="#d8ccb0"/></g>`;
SP.dogHowl=()=>`<g><path d="M-60 0 C-70 -60 -50 -100 -20 -110 C0 -116 20 -110 30 -96 L40 0Z" fill="#8a8278"/>
 <path d="M10 -100 C20 -130 30 -160 44 -180 C54 -192 70 -186 72 -172 C74 -160 62 -150 56 -140 C46 -122 40 -110 34 -96Z" fill="#8a8278"/>
 <path d="M56 -186 L84 -212 L74 -180Z" fill="#8a8278"/><path d="M44 -178 C36 -196 30 -204 26 -200 C30 -190 36 -182 44 -170Z" fill="#6a6258"/>
 <circle cx="58" cy="-178" r="3" fill="#0a0a0a"/><path d="M78 -206 C84 -210 86 -204 82 -202" fill="#222"/>
 <path d="M-60 -10 C-80 -10 -96 -20 -100 -34" stroke="#8a8278" stroke-width="10" stroke-linecap="round" fill="none"/>
 <path d="M-30 -2 L-30 -30 M20 -2 L22 -40" stroke="#6a6258" stroke-width="12" stroke-linecap="round"/></g>`;
SP.stake=()=>`<g><rect x="-8" y="-150" width="16" height="130" rx="3" fill="#cdb890"/><path d="M-8 -20 L0 0 L8 -20Z" fill="#cdb890"/><path d="M-3 -140 L-3 -30" stroke="#9a8460" stroke-width="2"/><ellipse cx="0" cy="-150" rx="8" ry="3" fill="#a8946c"/></g>`;
SP.excav=()=>`<g><rect x="-150" y="-40" width="260" height="40" rx="18" fill="#2a2a2a"/>${[-120,-70,-20,30,80].map(x=>`<circle cx="${x}" cy="-20" r="14" fill="#444"/>`).join('')}
 <rect x="-130" y="-130" width="200" height="90" rx="6" fill="#e0a820"/><rect x="-10" y="-200" width="90" height="80" rx="6" fill="#e0a820"/><rect x="2" y="-190" width="66" height="44" fill="#2a3a4a"/>
 <path d="M-120 -110 L-230 -230 L-330 -110" stroke="#d09818" stroke-width="22" fill="none" stroke-linejoin="round"/><path d="M-340 -120 L-300 -120 L-310 -70 L-360 -80Z" fill="#555"/></g>`;
