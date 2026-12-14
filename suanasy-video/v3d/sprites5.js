/* 2D cut-outs for MYSTAN KEMPIR (loaded after the Zhalmauyz + Obyr sprites: SP, danHead, eyeD) */
/* Serik, 10: brown jacket, grey shorts; red felt in hair when cl.felt */
function serHead(y,o={}){return `<ellipse cx="0" cy="${y}" rx="17" ry="19" fill="#d0a078"/>
 <path d="M-18 ${y-2} C-22 ${y-30} 22 ${y-30} 18 ${y-2} C10 ${y-16} -10 ${y-16} -18 ${y-2}Z" fill="#2a1a10"/>
 ${o.back?`<path d="M-18 ${y-4} C-20 ${y+14} 20 ${y+14} 18 ${y-4} C18 ${y-30} -18 ${y-30} -18 ${y-4}Z" fill="#2a1a10"/>`:`${eyeD(0,y,o.scared?1.3:1)}${o.scared?`<ellipse cx="0" cy="${y+11}" rx="3.5" ry="4.5" fill="#3a0e0a"/>`:`<path d="M-5 ${y+11} q5 2 10 0" stroke="#7a3a30" stroke-width="2" fill="none"/>`}`}
 ${o.felt?`<path d="M-10 ${y-24} L10 ${y-26} L12 ${y-16} L-8 ${y-14}Z" fill="#6a5040" stroke="#e8201a" stroke-width="3" stroke-dasharray="4 3"/>`:''}`}
function serBody(o={}){const J=o.col||'#6a4a2e';return `
 <path d="M-12 -64 L${o.walk?-20:-13} -4 M12 -64 L${o.walk?18:13} -4" stroke="#5a5c62" stroke-width="15" stroke-linecap="round"/>
 <path d="M-26 -132 C-34 -104 -34 -80 -30 -62 L30 -62 C34 -80 34 -104 26 -132Z" fill="${J}"/>
 <path d="M-28 -6 L-4 -6 M4 -6 L28 -6" stroke="#141010" stroke-width="9" stroke-linecap="round"/>`}
const arms=(c,up)=>up?`<path d="M-22 -126 C-36 -140 -40 -160 -36 -176 M22 -126 C36 -140 40 -160 36 -176" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/>`
 :`<path d="M-22 -126 C-32 -104 -34 -88 -32 -72 M22 -126 C32 -104 34 -88 32 -72" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/>`;
SP.ser=()=>`<g>${serBody()}${arms('#6a4a2e')}${serHead(-152)}</g>`;
SP.serBack=()=>`<g>${serBody()}${arms('#6a4a2e')}${serHead(-152,{back:1,felt:1})}</g>`;
SP.serScared=()=>`<g>${serBody()}${arms('#6a4a2e',1)}${serHead(-152,{scared:1,felt:1})}</g>`;
/* Marat: green shirt, spiky hair */
function marHead(y,o={}){return `<ellipse cx="0" cy="${y}" rx="17" ry="19" fill="${o.pale?'#c8c4c8':'#c48c60'}"/>
 <path d="M-18 ${y-2} C-24 ${y-24} -14 ${y-34} -6 ${y-28} L0 ${y-38} L6 ${y-28} L14 ${y-36} L16 ${y-24} C22 ${y-20} 20 ${y-8} 18 ${y-2} C10 ${y-14} -10 ${y-14} -18 ${y-2}Z" fill="#120c0a"/>
 ${o.pale?`<ellipse cx="-8" cy="${y}" rx="4" ry="3" fill="#e8e8f0"/><ellipse cx="8" cy="${y}" rx="4" ry="3" fill="#e8e8f0"/><path d="M-4 ${y+11} l8 0" stroke="#6a6070" stroke-width="2"/>`
  :`${eyeD(0,y,1)}<path d="M-7 ${y+9} q7 7 14 0" stroke="#6a2020" stroke-width="2.4" fill="#5a1410"/>`}`}
SP.mar=()=>`<g>${serBody({col:'#3a6a3a'})}${arms('#3a6a3a')}${marHead(-154)}</g>`;
SP.marWalk=()=>`<g><path d="M-12 -64 L-16 -4 M12 -64 L16 -4" stroke="#c8ccd8" stroke-width="15" stroke-linecap="round"/>
 <path d="M-26 -132 C-34 -104 -34 -80 -30 -62 L30 -62 C34 -80 34 -104 26 -132Z" fill="#c8ccd8"/><path d="M-30 -110 L30 -110 M-32 -90 L32 -90 M-31 -72 L31 -72" stroke="#8a90a8" stroke-width="6"/>
 <path d="M-22 -126 C-28 -104 -30 -88 -30 -66 M22 -126 C28 -104 30 -88 30 -66" stroke="#c8ccd8" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M-16 -4 L-6 -4 M16 -4 L26 -4" stroke="#c0a088" stroke-width="8" stroke-linecap="round"/>${marHead(-154,{pale:1})}</g>`;
SP.kidsM=()=>`<g transform="translate(-36 0)">${SP.ser()}</g><g transform="translate(40 0)">${SP.mar()}</g>`;
SP.walk2=()=>`<g transform="translate(-50 0)">${SP.marWalk()}</g><g transform="translate(50 6) scale(.92)">${SP.marWalk().replace('#120c0a','#3a2414')}</g>`;
/* Serik asleep in bed (card laid back) */
SP.serSleep=()=>`<g><path d="M-130 30 C-140 -10 -100 -40 -40 -40 C40 -40 130 -30 140 10 C140 30 120 40 80 40 L-100 40Z" fill="#e8e0d0"/>
 <ellipse cx="-30" cy="-2" rx="32" ry="30" fill="#d0a078"/><path d="M-60 -8 C-58 -40 0 -44 2 -10 C-10 -24 -40 -26 -60 -8Z" fill="#2a1a10"/>
 <path d="M-44 2 q7 5 14 0 M-22 2 q7 5 14 0" stroke="#3a2a2a" stroke-width="2.4" fill="none"/></g>`;
/* mother Gulnar: red headscarf, blue dress, apron; bowl when o.bowl */
function momS(o={}){return `<g><path d="M-40 0 C-46 -60 -42 -130 -28 -170 L28 -170 C42 -130 46 -60 40 0Z" fill="#3a4a6a"/><path d="M-26 -120 L26 -120 L30 -10 L-30 -10Z" fill="#d8d0c0"/>
 <path d="M-24 -166 C-34 -140 -36 -120 -30 -100" stroke="#3a4a6a" stroke-width="13" stroke-linecap="round" fill="none"/>
 ${o.bowl?`<path d="M24 -166 C40 -150 44 -136 40 -124 L10 -118" stroke="#3a4a6a" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M-6 -128 C-6 -108 36 -108 36 -128Z" fill="#e8e2d6"/><path d="M-6 -128 L36 -128" stroke="#3a6a8a" stroke-width="4"/>`
  :`<path d="M24 -166 C34 -140 36 -120 30 -100" stroke="#3a4a6a" stroke-width="13" stroke-linecap="round" fill="none"/>`}
 <path d="M-30 -216 C-38 -186 -34 -170 -22 -160 L22 -160 C34 -170 38 -186 30 -216 C24 -240 -24 -240 -30 -216Z" fill="#9a2a3a"/>
 <ellipse cx="0" cy="-200" rx="16" ry="19" fill="#d2a07a"/><path d="M-16 -212 C-10 -226 10 -226 16 -212" stroke="#9a2a3a" stroke-width="8" fill="none"/>
 ${eyeD(0,-202,1)}<path d="M-5 -190 q5 2 10 0" stroke="#7a3a30" stroke-width="2" fill="none"/><path d="M-30 -2 L-6 -2 M6 -2 L30 -2" stroke="#1a1210" stroke-width="9" stroke-linecap="round"/></g>`}
SP.mom=()=>momS();SP.momBowl=()=>momS({bowl:1});
/* the mystan: tiny, bent, dark headscarf, grey braid, stick + spindle */
const spindle=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -60 L0 60" stroke="#6a4a2a" stroke-width="5"/><ellipse cx="0" cy="34" rx="18" ry="6" fill="#5a3a22"/><circle cx="0" cy="-12" r="16" fill="#8e8a84"/><path d="M-12 -20 q12 10 24 0 M-14 -8 q14 8 28 0" stroke="#5a5650" stroke-width="2" fill="none"/></g>`;
SP.witStand=()=>`<g><path d="M-44 0 C-50 -50 -44 -100 -20 -130 C0 -150 40 -150 50 -120 C58 -96 52 -60 50 0Z" fill="#241a1e"/>
 <path d="M10 -150 C-6 -176 20 -206 48 -194 C70 -184 72 -150 54 -132 C40 -122 20 -128 10 -150Z" fill="#1a1216"/><ellipse cx="46" cy="-160" rx="15" ry="17" fill="#a8845e"/>
 <path d="M40 -164 l8 1 M52 -163 l8 -1" stroke="#2a1608" stroke-width="2.6"/><path d="M40 -148 q8 5 16 0" stroke="#4a2414" stroke-width="2.4" fill="none"/>
 <path d="M14 -140 C0 -110 -10 -60 -6 -20" stroke="#8a8680" stroke-width="7" fill="none" stroke-linecap="round"/>
 <path d="M44 -120 C60 -100 70 -86 74 -70" stroke="#241a1e" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M78 -76 L88 0" stroke="#4a3420" stroke-width="5"/>
 <path d="M-14 -110 C-30 -96 -36 -80 -30 -66" stroke="#241a1e" stroke-width="11" stroke-linecap="round" fill="none"/>${spindle(-28,-62,.8)}</g>`;
/* seen from behind, sitting on a low stool, spinning */
SP.witSpin=()=>`<g><rect x="-34" y="-30" width="68" height="30" fill="#3a2414"/><path d="M-56 -26 C-62 -70 -50 -116 -10 -130 C30 -140 58 -110 60 -70 C62 -50 58 -30 54 -26Z" fill="#241a1e"/>
 <path d="M-30 -126 C-40 -160 -10 -182 14 -176 C40 -170 44 -140 30 -122Z" fill="#1a1216"/><path d="M0 -124 C-4 -90 -6 -60 -2 -30" stroke="#8a8680" stroke-width="8" fill="none" stroke-linecap="round"/>
 <path d="M50 -100 C70 -96 86 -90 96 -80" stroke="#241a1e" stroke-width="11" stroke-linecap="round" fill="none"/>${spindle(104,-70,.9)}</g>`;
/* her true shape: impossibly tall, thin, arms to the floor, spindle fingers, wool spilling from the mouth */
SP.witTall=()=>`<g><path d="M-50 0 C-40 -200 -40 -420 -30 -560 L30 -560 C40 -420 40 -200 50 0Z" fill="#14100f"/>
 <path d="M-26 -540 C-60 -440 -80 -300 -86 -120 M26 -540 C60 -440 80 -300 86 -120" stroke="#14100f" stroke-width="14" stroke-linecap="round" fill="none"/>
 ${[-1,1].map(f=>[0,1,2,3].map(i=>`<path d="M${f*86} -120 L${f*(86+i*10-10)} ${-30+i*4}" stroke="#6a4a2a" stroke-width="4"/>`).join('')).join('')}
 <path d="M-30 -560 C-50 -620 -20 -660 0 -660 C20 -660 50 -620 30 -560Z" fill="#1a1216"/><ellipse cx="0" cy="-600" rx="20" ry="30" fill="#8a8478"/>
 <ellipse cx="-8" cy="-608" rx="6" ry="5" fill="#050302"/><ellipse cx="8" cy="-608" rx="6" ry="5" fill="#050302"/><circle cx="-8" cy="-608" r="2" fill="#f0e8c0"/><circle cx="8" cy="-608" r="2" fill="#f0e8c0"/>
 <path d="M-10 -588 C-10 -580 10 -580 10 -588 L8 -570 L-8 -570Z" fill="#050302"/>${[...Array(9)].map((_,i)=>`<path d="M${-8+i*2} -582 C${-12+i*3} -540 ${-16+i*4} -500 ${-20+i*5} -440" stroke="#a8a49a" stroke-width="2" fill="none"/>`).join('')}
 <path d="M10 -590 C0 -540 -20 -500 -30 -400" stroke="#8a8680" stroke-width="5" fill="none"/></g>`;
SP.crow=()=>`<g fill="#060608"><path d="M0 0 C-80 -40 -200 -120 -360 -100 C-260 -60 -200 -20 -150 10 C-230 0 -290 30 -320 60 C-200 50 -100 40 -20 30Z"/>
 <path d="M0 0 C80 -60 180 -160 340 -170 C250 -110 200 -60 150 -10 C230 -20 280 10 300 40 C190 30 100 30 20 30Z"/><ellipse cx="0" cy="18" rx="70" ry="30"/><path d="M60 10 C90 0 110 4 130 16 L96 24Z"/><circle cx="70" cy="12" r="20"/></g>`;
/* children asleep in the reeds (lying, card laid back) */
SP.sleepers=()=>`<g>${[[-240,0,'#c8ccd8','#120c0a'],[-60,10,'#e0d0d0','#2a1a10'],[120,-4,'#c8d8c8','#120c0a'],[300,8,'#d8d0e0','#3a2414']].map(([x,y,c,h])=>`<g transform="translate(${x} ${y})">
 <path d="M-70 -10 C-70 -30 60 -34 80 -20 C90 -6 80 8 60 10 L-60 10Z" fill="${c}"/><ellipse cx="-86" cy="-14" rx="22" ry="20" fill="#d0a078"/><path d="M-106 -16 C-104 -38 -70 -40 -66 -20 C-76 -30 -96 -30 -106 -16Z" fill="${h}"/>
 <path d="M-96 -12 q5 4 10 0 M-82 -12 q5 4 10 0" stroke="#3a2a2a" stroke-width="2" fill="none"/></g>`).join('')}</g>`;
SP.men=()=>`<g>${[[-60,'#3a3a32'],[60,'#2a3040']].map(([x,c])=>`<g transform="translate(${x} 0)"><path d="M-14 -80 L-16 0 M14 -80 L16 0" stroke="#2a2420" stroke-width="16" stroke-linecap="round"/>
 <path d="M-30 -170 C-36 -130 -36 -100 -32 -78 L32 -78 C36 -100 36 -130 30 -170Z" fill="${c}"/><ellipse cx="0" cy="-192" rx="17" ry="20" fill="#b8865e"/><path d="M-20 -200 C-20 -226 20 -226 20 -200Z" fill="#1a1a1a"/>
 <path d="M26 -160 C50 -140 60 -120 70 -100" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M-26 -160 C-36 -130 -38 -110 -34 -92" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/></g>`).join('')}
 <path d="M10 -100 C40 -60 90 -60 130 -100" stroke="#6a6050" stroke-width="3" fill="none" stroke-dasharray="6 4"/></g>`;
