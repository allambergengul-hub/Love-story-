/* TOBEKOZ cut-outs: miners in 1979. Loaded after sprites8.js. */
(()=>{
const helm=(y,col='#c8a020',lit=1)=>`<path d="M-22 ${y} C-22 ${y-28} 22 ${y-28} 22 ${y} L26 ${y+2} L-26 ${y+2}Z" fill="${col}"/><rect x="-7" y="${y-20}" width="14" height="10" rx="2" fill="#2a2a2a"/><circle cx="0" cy="${y-15}" r="4" fill="${lit?'#fff6c8':'#3a3a30'}"/>`;
function head(y,o={}){return `<ellipse cx="0" cy="${y}" rx="17" ry="20" fill="${o.skin||'#c08a62'}"/>
 ${o.back?`<path d="M-18 ${y-4} C-20 ${y+14} 20 ${y+14} 18 ${y-4}Z" fill="${o.hair||'#141012'}"/>`:`${eyeD(0,y,o.sc?1.3:1)}${o.glasses?`<circle cx="-8" cy="${y}" r="6.5" fill="none" stroke="#1a1a1a" stroke-width="1.8"/><circle cx="8" cy="${y}" r="6.5" fill="none" stroke="#1a1a1a" stroke-width="1.8"/>`:''}
 ${o.beard?`<path d="M-13 ${y+6} C-10 ${y+22} 10 ${y+22} 13 ${y+6} C6 ${y+14} -6 ${y+14} -13 ${y+6}Z" fill="#9a9690"/>`:''}
 ${o.sc?`<ellipse cx="0" cy="${y+11}" rx="3.5" ry="4.5" fill="#3a0e0a"/>`:`<path d="M-5 ${y+11} q5 2 10 0" stroke="#6a3a28" stroke-width="2" fill="none"/>`}`}${helm(y-10,o.helm,o.lit??1)}`}
const SUIT='#2e3440',BELT='#5a4a2a';
function body(o={}){const c=o.suit||SUIT;return `<path d="M-12 -70 L${o.walk?-20:-13} -4 M12 -70 L${o.walk?18:13} -4" stroke="${c}" stroke-width="16" stroke-linecap="round"/>
 <path d="M-28 -150 C-36 -120 -36 -90 -32 -66 L32 -66 C36 -90 36 -120 28 -150Z" fill="${c}"/><path d="M-32 -80 L32 -80" stroke="${BELT}" stroke-width="6"/><rect x="${o.back?-14:14}" y="-92" width="16" height="22" rx="3" fill="#2a2a2a"/>
 <path d="M-12 -150 L-24 -70 M12 -150 L24 -70" stroke="#c8a020" stroke-width="3" opacity=".7"/><path d="M-30 -6 L-4 -6 M4 -6 L30 -6" stroke="#0e0e0e" stroke-width="10" stroke-linecap="round"/>`}
const arms=(c=SUIT)=>`<path d="M-24 -144 C-34 -120 -36 -100 -34 -80 M24 -144 C34 -120 36 -100 34 -80" stroke="${c}" stroke-width="13" stroke-linecap="round" fill="none"/>`;
const sit=(h,c=SUIT)=>`<path d="M-44 -8 C-30 -26 30 -26 44 -8 L40 0 L-40 0Z" fill="${c}"/><path d="M-26 -96 C-34 -70 -34 -40 -30 -18 L30 -18 C34 -40 34 -70 26 -96Z" fill="${c}"/>
 <path d="M-22 -90 C-34 -66 -30 -40 -14 -28 M22 -90 C34 -66 30 -40 14 -28" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/>${h}`;
const P={erl:{},bak:{beard:1,skin:'#b08a62'},ser:{glasses:1,skin:'#e8c0a0',helm:'#e8e4dc'},kan:{skin:'#c89468'}};
for(const k in P){const o=P[k];
 SP[k]=()=>`<g>${body()}${arms()}${head(-172,o)}</g>`;
 SP[k+'Back']=()=>`<g>${body({back:1})}${arms()}${head(-172,{...o,back:1})}</g>`;
 SP[k+'Sit']=()=>`<g>${sit(head(-116,o))}</g>`;
 SP[k+'Dark']=()=>`<g>${sit(head(-116,{...o,lit:0}))}</g>`;}
SP.serScared=()=>`<g>${body()}<path d="M-24 -144 C-40 -136 -44 -160 -30 -178 M24 -144 C40 -136 44 -160 30 -178" stroke="${SUIT}" stroke-width="13" stroke-linecap="round" fill="none"/>${head(-172,{...P.ser,sc:1})}</g>`;
SP.serWalk=()=>`<g>${body({back:1,walk:1})}${arms()}${head(-172,{...P.ser,back:1})}</g>`;
/* digging: crouched, arms down at the rubble */
const dig=o=>`<g><path d="M-30 -4 L-20 -50 L10 -60 L30 -4" stroke="${SUIT}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M-30 -120 C-20 -100 0 -70 10 -60 L-20 -50 C-40 -70 -46 -100 -40 -120Z" fill="${SUIT}"/>
 <path d="M-30 -110 C-10 -100 20 -80 46 -40 M-26 -100 C0 -80 30 -60 50 -20" stroke="${SUIT}" stroke-width="12" stroke-linecap="round" fill="none"/><g transform="translate(-36 -128) rotate(30)">${head(0,o)}</g></g>`;
SP.erlDig=()=>dig(P.erl);SP.kanDig=()=>dig(P.kan);
SP.bread=()=>`<g><path d="M-40 0 C-44 -30 44 -30 40 0Z" fill="#c8904a"/><path d="M-20 -14 q8 -6 16 0 M4 -16 q8 -6 16 0" stroke="#8a5a2a" stroke-width="3" fill="none"/></g>`;
/* the giant grey hand rising, fingers as thick as a wrist */
SP.hand=()=>`<g><path d="M-90 0 C-96 -160 -80 -280 -40 -330 L40 -330 C80 -280 96 -160 90 0Z" fill="#6a6660"/>
 ${[-60,-20,20,60].map((d,i)=>`<rect x="${d-18}" y="${-520+Math.abs(i-1.5)*30}" width="36" height="${220-Math.abs(i-1.5)*30}" rx="18" fill="#7a766e"/><path d="M${d-12} ${-430+Math.abs(i-1.5)*30} q12 -6 24 0" stroke="#4a4640" stroke-width="3" fill="none"/>`).join('')}
 <path d="M-90 -160 C-140 -200 -160 -260 -168 -320 C-154 -340 -134 -330 -128 -306 C-118 -260 -96 -230 -70 -220Z" fill="#7a766e"/></g>`;
SP.pony=()=>`<g><path d="M-80 -60 C-80 -96 60 -100 70 -64 L72 -30 L-78 -30Z" fill="#5a4a3a"/><path d="M60 -80 C80 -110 100 -120 116 -110 L110 -84 C96 -80 84 -70 76 -56Z" fill="#5a4a3a"/>
 ${[-66,-40,40,60].map(x=>`<path d="M${x} -34 L${x} 0" stroke="#4a3a2a" stroke-width="12" stroke-linecap="round"/>`).join('')}<circle cx="104" cy="-104" r="3" fill="#fff"/><path d="M-80 -56 C-100 -40 -100 -20 -96 -10" stroke="#2a2018" stroke-width="8" fill="none"/></g>`;
})();
