/* ===== ZHEZTYRNAK PART 2 — She Came Back: 2D scenes (110-119) ===== */
(()=>{
const sky=(id,a,b)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
const stars=(seed,n,y1=600)=>{const r=rng(seed);let s='';for(let i=0;i<n;i++)s+=`<circle cx="${(r()*W).toFixed(0)}" cy="${(r()*y1).toFixed(0)}" r="${(.6+r()*1.6).toFixed(1)}" fill="#dfe8ff" opacity="${(.3+r()*.6).toFixed(2)}"/>`;return s};
const claw=(x,y,rot,s=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-9 0 C-8 -60 -2 -120 0 -170 C4 -120 10 -60 9 0Z" fill="url(#copper)"/><path d="M0 -168 L1 -60" stroke="#ffd2a0" stroke-width="2" opacity=".6"/></g>`;
const hand=(x,y,rot,s=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-60 120 C-66 60 -60 10 -50 -10 L50 -10 C60 10 66 60 60 120Z" fill="#c8c4c4"/>
 ${[-42,-14,14,42].map((dx,i)=>`<path d="M${dx-10} -8 C${dx-10} -40 ${dx+10} -40 ${dx+10} -8Z" fill="#c8c4c4"/>${claw(dx,-34,(dx)*.12,.9+(i%2)*.15)}`).join('')}
 <path d="M-50 40 C-80 20 -96 -10 -100 -40" stroke="#c8c4c4" stroke-width="26" stroke-linecap="round" fill="none"/>${claw(-100,-48,-28,.7)}</g>`;
/* ---------- 110: title ---------- */
S[110]=()=>`${sky('t110','#02040c','#1a2450')}${stars(110,160)}
 <path d="M0 860 C300 840 500 820 700 830 C900 760 1100 700 1320 720 C1500 740 1700 820 1920 840 L1920 1080 L0 1080Z" fill="#3a1610"/>
 <path d="M1180 728 l30 -60 l40 0 l10 40 l50 -70 l40 10 l20 60 l60 -30 l30 50" stroke="#2a0e0a" stroke-width="18" fill="none"/>
 <path d="M0 920 C400 900 900 900 1920 930 L1920 1080 L0 1080Z" fill="#0c0606"/>
 <g transform="translate(1500 900)"><ellipse cx="0" cy="0" rx="110" ry="26" fill="#2a2622"/><path d="M-110 0 L-110 -70 C-110 -96 110 -96 110 -70 L110 0Z" fill="#4a443e"/><ellipse cx="0" cy="-70" rx="110" ry="26" fill="#0a0808"/>
 ${[...Array(8)].map((_,i)=>`<path d="M${-104+i*28} -60 l0 54" stroke="#2a2622" stroke-width="3"/>`).join('')}</g>
 <g transform="translate(1720 860)"><path d="M-30 0 C-34 -120 -30 -200 -24 -230 C-20 -270 20 -270 24 -230 C30 -200 34 -120 30 0Z" fill="#e8ecf4" opacity=".85"/><path d="M-26 -230 C-40 -160 -36 -90 -30 -40 M26 -230 C40 -160 36 -90 30 -40" stroke="#050508" stroke-width="16" fill="none"/><ellipse cx="0" cy="-258" rx="16" ry="20" fill="#050508"/></g>
 <text x="760" y="500" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="170" letter-spacing="18" fill="url(#copperTxt)" filter="url(#glow)">ZHEZTYRNAK</text>
 <text x="760" y="600" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="56" letter-spacing="20" fill="#e8c8a0">PART II</text>
 <text x="760" y="680" text-anchor="middle" font-family="Corm" font-style="italic" font-size="66" fill="#f4e4cc">She Came Back</text>
 <path d="M440 710 L1080 710" stroke="#c88a50" stroke-width="2" opacity=".7"/>
 <text x="760" y="765" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" letter-spacing="8" fill="#c8b4a0">KAZAKH HORROR LEGENDS</text>`;
/* ---------- 111: parchment. k=1 a name is a road, 2 the ugly name (cradle), 3 never answer, 4 forty days & the lamp ---------- */
const pF=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 L-6 -60 L6 -60 L14 0"/><path d="M-10 -60 L-12 -120 L12 -120 L10 -60Z" fill="#4a2e16" fill-opacity=".35"/><circle cx="0" cy="-136" r="14"/><path d="M-10 -110 L-24 -70 M10 -110 L24 -70"/></g>`;
const pZ=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 C-30 -100 -20 -160 0 -170 C20 -160 30 -100 30 0Z" fill="#4a2e16" fill-opacity=".15"/><circle cx="0" cy="-184" r="16"/><path d="M-14 -190 C-30 -120 -30 -60 -26 -20 M14 -190 C30 -120 30 -60 26 -20" stroke-width="7"/>
 <path d="M30 -130 C60 -110 80 -90 90 -80" stroke-width="5"/><path d="M90 -80 l20 -16 M90 -80 l24 -4 M90 -80 l20 10" stroke-width="3"/></g>`;
S[111]=()=>{const k=qp('k',1);let g='',lab='АТ · THE NAME';
 if(k==1){lab='A NAME IS A ROAD';g=`<path d="M200 820 L1720 820"/>${pF(1500,820,1.1)}<path d="M1340 820 L1340 720 L1440 660 L1540 720" fill="none"/>
  <text x="560" y="560" text-anchor="middle" font-family="Cinzel" font-size="80" fill="#4a2e16" stroke="none">АРМАН</text>
  <path d="M640 600 C800 700 1000 820 1300 800" stroke-dasharray="18 12" stroke-width="5"/>${pZ(420,820,1.0)}`}
 if(k==2){lab='ИТБАЙ · LITTLE DOG';g=`<path d="M200 820 L1720 820"/><g transform="translate(960 720)"><path d="M-220 0 C-200 80 200 80 220 0Z" fill="#4a2e16" fill-opacity=".25"/><path d="M-240 -10 L240 -10 M-200 -10 L-220 90 M200 -10 L220 90"/>
  <path d="M-220 -10 C-220 -140 220 -140 220 -10" fill="none"/><circle cx="-80" cy="-30" r="34" fill="#4a2e16" fill-opacity=".2"/><path d="M-50 -30 L120 -30" stroke-width="18" stroke-linecap="round"/></g>
  ${[0,1,2].map(i=>`<g transform="translate(${420+i*40} 440)" opacity=".7"><path d="M0 0 C-30 -40 -10 -80 0 -100 C10 -80 30 -40 0 0Z" fill="#4a2e16" fill-opacity=".2"/><circle cx="-8" cy="-70" r="4" fill="#4a2e16"/><circle cx="8" cy="-70" r="4" fill="#4a2e16"/></g>`).join('')}
  <path d="M560 440 C640 500 700 560 760 620" stroke-dasharray="10 10"/><path d="M700 500 l60 -40 M700 460 l60 40" stroke-width="8"/>`}
 if(k==3){lab='NEVER ANSWER';g=`<path d="M200 820 L1720 820"/>${pZ(420,820,1.1)}${[0,1,2].map(i=>`<path d="M${560+i*60} ${560-i*6} q30 -40 0 -80" stroke-width="${6-i}" fill="none"/>`).join('')}
  <text x="900" y="520" font-family="Corm" font-style="italic" font-size="70" fill="#4a2e16" stroke="none">Timur…</text>
  <g transform="translate(1440 820)"><path d="M-120 0 L-120 -160 L0 -230 L120 -160 L120 0Z" fill="#4a2e16" fill-opacity=".15"/><rect x="-40" y="-120" width="60" height="60" fill="#4a2e16" fill-opacity=".5"/>${pF(-10,0,.7)}</g>
  <path d="M1240 560 l120 120 M1360 560 l-120 120" stroke-width="10"/>`}
 if(k==4){lab='FORTY DAYS · ҚЫРҚЫ';g=`<path d="M200 820 L1720 820"/><g transform="translate(960 800)"><path d="M-60 0 L60 0 L40 -40 L-40 -40Z" fill="#4a2e16" fill-opacity=".5"/><path d="M-50 -40 C-90 -100 -60 -180 0 -190 C60 -180 90 -100 50 -40Z" fill="#4a2e16" fill-opacity=".12"/>
  <path d="M0 -60 C-20 -90 -10 -120 0 -150 C10 -120 20 -90 0 -60Z" fill="#c86a20" fill-opacity=".6"/></g><circle cx="960" cy="690" r="160" stroke-dasharray="6 14" fill="none"/>
  ${[...Array(40)].map((_,i)=>`<path d="M${330+(i%20)*64} ${i<20?330:400} l0 40" stroke-width="${i==39?8:4}"/>`).join('')}<path d="M1546 324 l40 -20" stroke-width="3"/>`}
 return parch(g,lab)};
/* ---------- 112: Timur, adult. v=0 calm, 1 frightened; fire=1 lit by a dying fire ---------- */
S[112]=()=>{const v=qp('v',0),fire=qp('fire',0);
 const eye=(x,y)=>`<path d="M${x-32} ${y} C${x-12} ${y-16} ${x+12} ${y-16} ${x+32} ${y} C${x+12} ${y+10} ${x-12} ${y+10} ${x-32} ${y}Z" fill="#f2ebe2"/><circle cx="${x+(v==1?-6:2)}" cy="${y-1}" r="${v==1?8:11}" fill="#2a1a10"/><circle cx="${x+(v==1?-6:2)}" cy="${y-1}" r="4.5" fill="#000"/><circle cx="${x-1}" cy="${y-5}" r="3" fill="#fff"/>`;
 return `<defs><radialGradient id="bg112" cx="${fire?'50%':'40%'}" cy="${fire?'110%':'35%'}" r="80%"><stop offset="0" stop-color="${fire?'#c8581a':v==1?'#2a3048':'#4a4a52'}"/><stop offset="1" stop-color="#05060a"/></radialGradient>
 <radialGradient id="sk112" cx="45%" cy="${fire?'70%':'40%'}" r="65%"><stop offset="0" stop-color="${fire?'#e09a5a':'#c89468'}"/><stop offset="1" stop-color="#4a2a18"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg112)"/>
 <path d="M600 1080 C620 880 760 820 960 820 C1160 820 1300 880 1320 1080Z" fill="#2a3238"/><path d="M860 830 L960 960 L1060 830" stroke="#14181c" stroke-width="18" fill="none"/><path d="M900 760 L1020 760 L1030 850 L890 850Z" fill="#a06a44"/>
 <path d="M815 450 C800 610 850 735 920 778 C945 792 975 792 1000 778 C1070 735 1120 610 1105 450 C1095 320 825 320 815 450Z" fill="url(#sk112)"/>
 <path d="M800 460 C780 300 880 250 960 250 C1060 250 1140 300 1120 460 C1110 380 1060 340 1000 336 C960 360 900 370 860 360 C830 380 810 410 800 460Z" fill="#141012"/>
 <path d="M850 640 C860 740 920 790 960 792 C1000 790 1060 740 1070 640 C1050 720 1010 750 960 752 C910 750 870 720 850 640Z" fill="#2a1c14" opacity=".45"/>
 ${eye(890,530)}${eye(1030,530)}<path d="M852 ${v==1?466:480} Q890 ${v==1?452:468} 930 ${v==1?470:478} M990 ${v==1?470:478} Q1030 ${v==1?452:468} 1068 ${v==1?466:480}" stroke="#120808" stroke-width="9" fill="none" stroke-linecap="round"/>
 <path d="M960 550 C955 590 945 615 950 626 C958 634 970 634 978 628" stroke="#6a3a24" stroke-width="4" fill="none"/>
 ${v==1?`<path d="M920 690 Q960 676 1000 690 Q960 712 920 690Z" fill="#3a0e0a"/>${fire?'<path d="M1050 580 q8 30 0 50" stroke="#ffd0a0" stroke-width="5" opacity=".7" fill="none"/>':''}`:`<path d="M915 690 Q960 702 1005 690" stroke="#5a2a1a" stroke-width="5" fill="none"/>`}
 ${fire?'':`<rect width="${W}" height="${H}" fill="#0a1020" opacity=".15"/>`}`};
/* ---------- 113: grandmother Kulpash (same drawing style as the other grandmothers) ---------- */
S[113]=()=>S[105]();
/* ---------- 114: grandfather Arman dying. v=0 asleep on the pillow by the lamp, 1 his hand gripping Timur's ---------- */
S[114]=()=>{const v=qp('v',0);
 if(v==1)return `<defs><radialGradient id="l114" cx="20%" cy="30%" r="90%"><stop offset="0" stop-color="#c87a3a"/><stop offset=".5" stop-color="#3a2014"/><stop offset="1" stop-color="#0a0604"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#l114)"/>
  <path d="M0 640 C400 600 700 610 960 640 L1100 700 L1040 760 C800 740 400 740 0 780Z" fill="#9a6a44"/>
  <path d="M1920 560 C1500 540 1300 560 1120 600 C1060 620 1000 660 980 700 C1000 740 1060 760 1120 760 C1300 740 1600 700 1920 700Z" fill="#7a5238"/>
  <path d="M1140 600 C1080 560 1000 560 960 600 C930 640 930 700 960 740 C1000 780 1080 780 1140 760" fill="none" stroke="#5a3a24" stroke-width="10"/>
  ${[0,1,2,3].map(i=>`<path d="M${1120-i*44} ${600+i*4} C${1080-i*44} ${560+i*6} ${1000-i*40} ${600+i*20} ${1000-i*40} ${660+i*20} C${1000-i*40} ${700+i*14} ${1040-i*40} ${720} ${1070-i*40} ${720}" stroke="#7a5238" stroke-width="44" stroke-linecap="round" fill="none"/>
   <path d="M${1040-i*40} ${600+i*12} q-10 20 0 34" stroke="#3a2214" stroke-width="3" fill="none"/>`).join('')}
  <path d="M1920 540 L1500 548 L1500 520 L1920 500Z" fill="#3a3a5a"/>
  <rect width="${W}" height="${H}" fill="#000" opacity=".1"/>`;
 return `<defs><radialGradient id="l114" cx="18%" cy="30%" r="90%"><stop offset="0" stop-color="#d88a40"/><stop offset=".45" stop-color="#4a2a18"/><stop offset="1" stop-color="#0a0604"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#l114)"/>
  <circle cx="300" cy="330" r="160" fill="#ffb060" opacity=".25" filter="url(#b40)"/><path d="M270 420 L330 420 L320 380 L280 380Z" fill="#8a6a3a"/><path d="M300 380 C280 350 290 320 300 300 C310 320 320 350 300 380Z" fill="#ffd080"/>
  <path d="M520 1080 C560 760 760 700 1100 690 C1500 680 1800 720 1920 760 L1920 1080Z" fill="#2a4a7a"/><path d="M560 1080 C620 820 820 760 1120 750" stroke="#e0c878" stroke-width="5" fill="none" opacity=".5"/>
  <ellipse cx="900" cy="560" rx="420" ry="170" fill="#e8e0d0"/>
  <g transform="translate(900 520)"><path d="M-110 -40 C-120 60 -80 150 0 170 C80 150 120 60 110 -40 C100 -130 -100 -130 -110 -40Z" fill="#a8805a"/>
  <path d="M-80 70 C-70 170 -20 230 0 232 C20 230 70 170 80 70 C50 110 -50 110 -80 70Z" fill="#ece8e0"/><path d="M-30 80 Q0 70 30 80" stroke="#c8c0b0" stroke-width="10" fill="none"/>
  <path d="M-114 -40 C-120 -120 -60 -150 0 -150 C60 -150 120 -120 114 -40 C90 -70 60 -84 0 -86 C-60 -84 -90 -70 -114 -40Z" fill="#5a3a24"/>
  <path d="M-70 -10 q22 10 44 0 M26 -10 q22 10 44 0" stroke="#2a1608" stroke-width="5" fill="none"/><path d="M-80 -40 q30 -14 60 0 M20 -40 q30 -14 60 0" stroke="#e8e4dc" stroke-width="8" fill="none"/>
  <path d="M-60 30 q20 10 40 0 M20 30 q20 10 40 0" stroke="#6a4a30" stroke-width="2" fill="none" opacity=".6"/><path d="M0 0 C-4 30 -10 46 -4 52 C2 56 10 54 14 50" stroke="#6a4228" stroke-width="4" fill="none"/></g>`};
/* ---------- 115: the phone. v=0 calling Aigerim, 1 incoming unknown at 03:00, 2 call: a lullaby, 3 voice message ---------- */
S[115]=()=>{const v=qp('v',0),dark=v!=0,r=rng(115);
 const scr=v==0?`<circle cx="960" cy="380" r="90" fill="#c88a6a"/><path d="M890 360 C880 260 1040 260 1030 360 C1010 320 910 320 890 360Z" fill="#1a1010"/><circle cx="930" cy="380" r="7" fill="#2a1a10"/><circle cx="990" cy="380" r="7" fill="#2a1a10"/><path d="M935 420 q25 16 50 0" stroke="#7a2a2a" stroke-width="5" fill="none"/>
  <text x="960" y="540" text-anchor="middle" font-family="Mont" font-weight="700" font-size="44" fill="#fff">Aigerim ♥</text><text x="960" y="590" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" fill="#9ab">12:48</text>`
 :v==1?`<text x="960" y="250" text-anchor="middle" font-family="Mont" font-weight="600" font-size="110" fill="#e8ecf4">03:00</text><text x="960" y="440" text-anchor="middle" font-family="Mont" font-weight="700" font-size="36" fill="#fff">Unknown number</text>
  <text x="960" y="490" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" fill="#8a96a8">incoming call…</text><circle cx="860" cy="820" r="46" fill="#d03a3a"/><circle cx="1060" cy="820" r="46" fill="#2aa84a"/>`
 :v==2?`<text x="960" y="300" text-anchor="middle" font-family="Mont" font-weight="700" font-size="36" fill="#fff">Unknown number</text><text x="960" y="350" text-anchor="middle" font-family="Mont" font-weight="600" font-size="30" fill="#8a96a8">00:47</text>
  ${[...Array(28)].map((_,i)=>{const h=10+Math.abs(Math.sin(i*.7))*60+r()*30;return `<rect x="${760+i*14}" y="${560-h/2}" width="8" height="${h.toFixed(0)}" rx="4" fill="#c8d4e8" opacity=".85"/>`}).join('')}<circle cx="960" cy="820" r="46" fill="#d03a3a"/>`
 :`<text x="960" y="240" text-anchor="middle" font-family="Mont" font-weight="600" font-size="90" fill="#e8ecf4">07:12</text><rect x="790" y="380" width="340" height="150" rx="24" fill="#1e2632"/>
  <text x="820" y="430" font-family="Mont" font-weight="700" font-size="26" fill="#fff">Voice message</text><text x="820" y="470" font-family="Mont" font-weight="600" font-size="22" fill="#8a96a8">Unknown · 03:00 · 0:52</text>
  ${[...Array(16)].map((_,i)=>`<rect x="${880+i*14}" y="${500-6-Math.abs(Math.sin(i))*10}" width="7" height="${(12+Math.abs(Math.sin(i))*20).toFixed(0)}" rx="3" fill="#6a9ad0"/>`).join('')}<path d="M824 490 l18 12 l-18 12Z" fill="#6a9ad0"/>`;
 return `<defs><radialGradient id="bg115" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="${dark?'#141a2a':'#5a4a3a'}"/><stop offset="1" stop-color="#020306"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg115)"/>
 ${dark?`<circle cx="960" cy="540" r="420" fill="#6a8ac8" opacity=".12" filter="url(#b40)"/>`:''}
 <path d="M1180 1080 C1200 900 1240 820 1300 760 C1340 720 1360 640 1340 600 L1260 640 C1240 700 1200 740 1160 760Z" fill="#a8785a"/>
 <rect x="740" y="90" width="440" height="900" rx="56" fill="#0c0e12" stroke="#3a3e46" stroke-width="6"/><rect x="760" y="110" width="400" height="860" rx="44" fill="${dark?'#05070c':'#1a2a3a'}"/>${scr}
 <path d="M640 1080 C660 980 700 920 760 900 L780 1000 C740 1020 720 1050 710 1080Z" fill="#a8785a"/>`};
/* ---------- 116: the gravestone ---------- */
S[116]=()=>{const v=qp('v',0);return `${sky('g116','#8aa0b8','#d8d0c0')}<path d="M0 760 C600 740 1300 740 1920 770 L1920 1080 L0 1080Z" fill="#8a7a5a"/>
 <path d="M0 900 L1920 900 L1920 1080 L0 1080Z" fill="#6a5a40"/><ellipse cx="960" cy="930" rx="420" ry="70" fill="#5a4630"/>
 <path d="M700 940 L700 320 C700 220 1220 220 1220 320 L1220 940Z" fill="#141416"/><path d="M720 930 L720 330 C720 246 1200 246 1200 330 L1200 930" stroke="#3a3a40" stroke-width="4" fill="none"/>
 <path d="M940 330 a40 40 0 1 0 50 52 a32 32 0 1 1 -50 -52Z" fill="#c8c0a0"/><path d="M1010 320 l6 16 l16 0 l-12 10 l4 16 l-14 -10 l-14 10 l4 -16 l-12 -10 l16 0Z" fill="#c8c0a0"/>
 <rect x="840" y="420" width="240" height="250" rx="120" fill="#1e1e22" stroke="#8a8a90" stroke-width="3"/>
 <g transform="translate(960 545)" stroke="#a8a8b0" stroke-width="3" fill="none"><path d="M-70 -40 C-76 40 -40 100 0 106 C40 100 76 40 70 -40 C60 -110 -60 -110 -70 -40Z"/><path d="M-50 40 C-40 100 -10 130 0 132 C10 130 40 100 50 40"/><path d="M-60 -60 C-40 -100 40 -100 60 -60"/><path d="M-40 -10 q14 -6 28 0 M12 -10 q14 -6 28 0"/></g>
 <text x="960" y="740" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="42" fill="#d8d4c8">АРМАН СЕРІКҰЛЫ</text>
 <text x="960" y="810" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="46" fill="#b8b4a8">1957 – 2025</text>
 ${[0,1,2].map(i=>`<path d="M${620+i*30} 940 c-20 -40 -10 -80 10 -100" stroke="#3a5a2a" stroke-width="6" fill="none"/><circle cx="${630+i*30}" cy="${840+i*6}" r="14" fill="#c83a3a"/>`).join('')}
 ${v==1?[0,1,2,3,4].map(i=>`<path d="M${780+i*50} 400 L${840+i*50} 880" stroke="#4aa080" stroke-width="7" opacity=".85"/>`).join(''):''}`};
/* ---------- 118: Zheztyrnak. v=0 a face at the dark window, claws on the glass; 1 her true form in the white flash ---------- */
S[118]=()=>{const v=qp('v',0);
 if(v==1)return `<defs><radialGradient id="f118" cx="50%" cy="100%" r="90%"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#ffe8c0"/><stop offset=".7" stop-color="#5a3a2a"/><stop offset="1" stop-color="#0a0404"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#f118)"/>
  <path d="M760 1080 C740 900 780 760 860 700 L1060 700 C1140 760 1180 900 1160 1080Z" fill="#2a2420"/>
  <path d="M700 1080 C680 700 720 300 820 200 C880 140 1040 140 1100 200 C1200 300 1240 700 1220 1080" fill="none" stroke="#1a1414" stroke-width="40" opacity=".8"/>
  <path d="M860 360 C850 520 880 640 930 700 C950 716 970 716 990 700 C1040 640 1070 520 1060 360 C1050 260 870 260 860 360Z" fill="#6a6058"/>
  <path d="M880 470 C900 430 940 430 950 470 C940 500 900 500 880 470Z M970 470 C980 430 1020 430 1040 470 C1020 500 980 500 970 470Z" fill="#050202"/><circle cx="915" cy="470" r="6" fill="#ff9a3a"/><circle cx="1005" cy="470" r="6" fill="#ff9a3a"/>
  <path d="M900 400 L880 420 M1020 400 L1040 420 M890 540 C900 560 910 600 920 640 M1030 540 C1020 560 1010 600 1000 640" stroke="#3a3430" stroke-width="5" fill="none"/>
  <path d="M920 620 C940 660 980 660 1000 620 C980 640 940 640 920 620Z" fill="#050202"/>
  ${hand(560,760,-24,1.6)}${hand(1360,760,24,1.6)}<rect width="${W}" height="${H}" fill="#ffffff" opacity=".12"/>`;
 return `<rect width="${W}" height="${H}" fill="#05060a"/><rect x="520" y="140" width="880" height="800" fill="#0a1222"/>
  <g opacity=".85"><path d="M760 940 C740 640 780 360 860 280 C900 240 1020 240 1060 280 C1140 360 1180 640 1160 940" fill="#020204"/>
  <path d="M870 380 C860 500 880 600 930 650 C950 666 970 666 990 650 C1040 600 1060 500 1050 380 C1040 300 880 300 870 380Z" fill="#c8ccd4" opacity=".8"/>
  <path d="M892 450 Q915 440 938 450 Q915 462 892 450Z M982 450 Q1005 440 1028 450 Q1005 462 982 450Z" fill="#050508"/><path d="M930 590 Q960 600 990 590" stroke="#5a3a40" stroke-width="4" fill="none"/></g>
  ${hand(1160,600,-8,1.0)}
  <rect x="520" y="140" width="880" height="800" fill="#4a6a9a" opacity=".08"/><path d="M960 140 L960 940 M520 540 L1400 540" stroke="#1a140e" stroke-width="30"/><rect x="520" y="140" width="880" height="800" fill="none" stroke="#2a2018" stroke-width="40"/>
  <path d="M600 200 L700 300" stroke="#ffffff" stroke-width="6" opacity=".08"/>`};
/* ---------- 119: the baby asleep in the cradle, the phone on the table ---------- */
S[119]=()=>`<defs><radialGradient id="m119" cx="80%" cy="10%" r="90%"><stop offset="0" stop-color="#3a4a72"/><stop offset="1" stop-color="#05060c"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#m119)"/>
 <rect x="1300" y="120" width="420" height="460" fill="#1a2a4a"/><path d="M1510 120 L1510 580 M1300 350 L1720 350" stroke="#0a0c14" stroke-width="20"/><circle cx="1600" cy="230" r="40" fill="#e8ecf4" opacity=".8"/>
 <path d="M1300 580 L900 1080 L1500 1080 L1720 580Z" fill="#8aa0d0" opacity=".1"/>
 <g transform="translate(860 760)"><path d="M-380 -60 C-360 160 360 160 380 -60Z" fill="#6a3a22"/><path d="M-400 -70 L400 -70" stroke="#4a2614" stroke-width="22"/><path d="M-360 -70 L-400 260 M360 -70 L400 260" stroke="#4a2614" stroke-width="20"/>
 <path d="M-400 260 C-200 230 200 230 400 260" stroke="#4a2614" stroke-width="16" fill="none"/><path d="M-360 -70 C-300 -260 300 -260 360 -70" stroke="#4a2614" stroke-width="12" fill="none"/>
 <path d="M-320 -60 C-200 -10 200 -10 320 -60 L300 20 C100 60 -100 60 -300 20Z" fill="#c83a3a"/><path d="M-300 -40 C-100 0 100 0 300 -40" stroke="#e0c060" stroke-width="5" fill="none" stroke-dasharray="14 10"/>
 <ellipse cx="-200" cy="-60" rx="64" ry="54" fill="#d8a882"/><path d="M-226 -60 q10 6 20 0 M-190 -60 q10 6 20 0" stroke="#3a2a20" stroke-width="3" fill="none"/><path d="M-264 -78 C-250 -120 -150 -120 -136 -78" fill="#e8e0d0"/></g>
 <rect x="1340" y="820" width="380" height="20" fill="#3a2414"/><rect x="1480" y="800" width="80" height="20" rx="4" fill="#0a0c10"/><rect x="1486" y="803" width="68" height="14" rx="3" fill="#8ab0ff"/>
 <circle cx="1520" cy="790" r="90" fill="#6a8ad0" opacity=".25" filter="url(#b20)"/>`;
})();
