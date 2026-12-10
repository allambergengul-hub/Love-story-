/* ================= ALBASTY scenes (30+) ================= */
const HAIR=['#c9a94a','#a8892f','#8a6f22','#d6bb62','#6e5a1e'];
const ASKIN='#8a9585';
/* wet yellow hair strands: from (x,y) falling length len, spread w */
function strands(x,y,w,len,n,seed,op=1,sway=40){const r=rng(seed);let s='';for(let i=0;i<n;i++){
 const x0=x+(r()-.5)*w,l=len*(.7+r()*.3),sw=(r()-.5)*sway,c=HAIR[Math.floor(r()*HAIR.length)];
 s+=`<path d="M${P(x0)} ${y} C${P(x0+sw)} ${P(y+l*.3)} ${P(x0-sw)} ${P(y+l*.65)} ${P(x0+sw*.6)} ${P(y+l)}" stroke="${c}" stroke-width="${P(2+r()*5)}" fill="none" stroke-linecap="round" opacity="${P(op*(.65+r()*.35))}"/>`}return s}
function drops(x,y,w,n,seed){const r=rng(seed);let s='';for(let i=0;i<n;i++){const xx=x+(r()-.5)*w,yy=y+r()*60;
 s+=`<path d="M${P(xx)} ${P(yy)} q-5 10 0 14 q5 -4 0 -14Z" fill="#cfe0f0" opacity=".7"/>`}return s}
/* standing Albasty, back turned (dir=0) ; scale s, feet at (x,y) */
function albBack(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-40 -560 C-70 -400 -90 -200 -110 0 L110 0 C90 -200 70 -400 40 -560Z" fill="#59604f"/>
 <path d="M-40 -560 C-70 -400 -90 -200 -110 0 L-60 0 C-50 -200 -40 -400 -20 -560Z" fill="#3b4036"/>
 <path d="M-46 -540 C-80 -500 -96 -420 -104 -330" stroke="#59604f" stroke-width="22" fill="none" stroke-linecap="round"/>
 <path d="M46 -540 C80 -500 96 -420 104 -330" stroke="#4b5244" stroke-width="22" fill="none" stroke-linecap="round"/>
 <ellipse cx="0" cy="-610" rx="44" ry="56" fill="#6e5a1e"/>
 <path d="M-46 -620 C-70 -500 -80 -300 -84 -40 L84 -40 C80 -300 70 -500 46 -620 C30 -670 -30 -670 -46 -620Z" fill="#8a6f22"/>
 ${strands(0,-640,90,620,60,7,1,30)}
 <path d="M-46 -620 C-30 -665 30 -665 46 -620" stroke="#e8d68a" stroke-width="4" fill="none" opacity=".6"/>
 ${drops(0,-20,160,8,9)}</g>`}
function lampSVG(x,y,l,s=1){return `<g transform="translate(${x} ${y}) scale(${s})">
 ${l>0?`<circle r="${380*l+60}" fill="url(#fireglow)" opacity="${.35+.45*l}"/>`:''}
 <path d="M-34 40 C-40 10 -26 -6 0 -8 C26 -6 40 10 34 40Z" fill="#6a4a2a"/><path d="M-40 40 L40 40 L46 52 L-46 52Z" fill="#4a321c"/>
 <path d="M-14 -8 L-18 -70 C-18 -86 18 -86 18 -70 L14 -8Z" fill="#cfe0f0" opacity=".28"/><path d="M-18 -70 C-18 -86 18 -86 18 -70" stroke="#e6eef8" stroke-width="2" fill="none" opacity=".5"/>
 ${l>0?`<path d="M0 -20 C-${6+4*l} -${30+18*l} -2 -${44+20*l} 0 -${56+24*l} C2 -${44+20*l} ${6+4*l} -${30+18*l} 0 -20Z" fill="url(#flame)" filter="url(#glow)"/>`:
 `<path d="M0 -22 C-6 -40 8 -60 -2 -90 C-10 -120 6 -140 0 -170" stroke="#9aa6b8" stroke-width="3" fill="none" opacity=".35" filter="url(#b2)"/><circle cx="0" cy="-22" r="3" fill="#ff5a20"/>`}</g>`}
function night(op=.55){return `<rect width="${W}" height="${H}" fill="#040818" opacity="${op}"/>`}

/* ---------- 30: modern ceiling POV + phone 3:07 ---------- */
S[30]=()=>`<defs><linearGradient id="c30" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1426"/><stop offset="1" stop-color="#05070e"/></linearGradient>
 <radialGradient id="ph30" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#9ec4ff" stop-opacity=".55"/><stop offset="1" stop-color="#9ec4ff" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#c30)"/>
 <path d="M0 0 L420 260 L1500 260 L1920 0Z" fill="#111a30"/><path d="M420 260 L1500 260 L1500 300 L420 300Z" fill="#0c1324"/>
 <path d="M420 260 L0 0 M1500 260 L1920 0 M420 300 L0 760 M1500 300 L1920 760" stroke="#1c2846" stroke-width="3"/>
 <path d="M520 60 L700 60 L760 200 L470 200Z M800 60 L980 60 L1030 200 L770 200Z" fill="#7d96c8" opacity=".09"/>
 ${[...Array(9)].map((_,i)=>`<path d="M${480+i*30} ${80+i*14} L${1000+i*10} ${80+i*14}" stroke="#05070e" stroke-width="7" opacity=".6"/>`).join('')}
 <circle cx="960" cy="140" r="46" fill="#1a2440"/><circle cx="960" cy="140" r="30" fill="#232f52"/>
 <path d="M0 760 C300 700 700 690 960 720 C1300 760 1600 700 1920 740 L1920 1080 L0 1080Z" fill="#0a0f1e"/>
 <path d="M0 830 C400 780 800 800 1200 830 C1500 850 1700 820 1920 840" stroke="#1c2746" stroke-width="5" fill="none"/>
 <rect x="1380" y="820" width="460" height="260" fill="#120c0a"/><rect x="1380" y="820" width="460" height="18" fill="#1e1612"/>
 <circle cx="1600" cy="840" r="220" fill="url(#ph30)"/>
 <g transform="translate(1600 845) rotate(-8)"><rect x="-70" y="-26" width="140" height="56" rx="10" fill="#0b1220" stroke="#2a3a5a" stroke-width="2"/>
 <rect x="-62" y="-20" width="124" height="44" rx="6" fill="#bcd6ff" opacity=".9"/>
 <text x="0" y="13" text-anchor="middle" font-family="Mont" font-weight="700" font-size="30" fill="#0b1220">3:07</text></g>`;

/* ---------- 31: dark corner with presence ---------- */
S[31]=()=>{const f=qp('fig',1);return `<defs><linearGradient id="w31" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0e1630"/><stop offset="1" stop-color="#070b18"/></linearGradient>
 <linearGradient id="w31b" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#131d3a"/><stop offset="1" stop-color="#080c1a"/></linearGradient></defs>
 <path d="M0 0 L960 120 L960 1000 L0 1080Z" fill="url(#w31)"/><path d="M1920 0 L960 120 L960 1000 L1920 1080Z" fill="url(#w31b)"/>
 <path d="M960 120 L960 1000" stroke="#03050c" stroke-width="6"/>
 <path d="M1300 200 L1700 150 L1700 640 L1300 610Z" fill="#7d96c8" opacity=".08"/>${[...Array(7)].map((_,i)=>`<path d="M1300 ${240+i*55} L1700 ${200+i*62}" stroke="#05070e" stroke-width="10" opacity=".55"/>`).join('')}
 <path d="M160 300 L520 260 L520 1040 L160 1060Z" fill="#05070f"/><path d="M340 280 L340 1050" stroke="#0e1528" stroke-width="3"/>
 ${f?`<g opacity=".92"><path d="M960 1000 C930 800 920 500 930 300 C935 230 985 230 990 300 C1000 500 990 800 960 1000Z" fill="#020309"/>
 <ellipse cx="960" cy="260" rx="40" ry="52" fill="#020309"/>${strands(960,240,90,560,30,31,.14,24)}<path d="M900 330 C880 360 860 420 850 520 L1070 520 C1060 420 1040 360 1020 330Z" fill="#020309"/>
 <circle cx="948" cy="268" r="2.4" fill="#e0c060" opacity=".8"/><circle cx="972" cy="268" r="2.4" fill="#e0c060" opacity=".8"/></g>`:''}
 <path d="M0 1080 L0 990 L1920 990 L1920 1080Z" fill="#04060c"/>${night(.3)}`};

/* ---------- 32: wet yellow hair on pillow ---------- */
S[32]=()=>{const t=qp('t','new'),old=t=='old';return `<defs><radialGradient id="p32" cx="45%" cy="40%" r="75%"><stop offset="0" stop-color="${old?'#c9c2b0':'#b8c4d8'}"/><stop offset="1" stop-color="${old?'#3a362e':'#2a3348'}"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#p32)"/>
 ${[...Array(10)].map((_,i)=>`<path d="M${-100+i*230} 0 C${0+i*230} 300 ${-80+i*230} 700 ${40+i*230} 1080" stroke="#000" stroke-opacity=".08" stroke-width="40" fill="none"/>`).join('')}
 ${old?[...Array(6)].map((_,i)=>`<path d="M0 ${900+i*30} C600 ${880+i*30} 1300 ${920+i*30} 1920 ${900+i*30}" stroke="#8a2a24" stroke-width="6" opacity=".5" fill="none"/>`).join(''):''}
 <ellipse cx="980" cy="700" rx="260" ry="120" fill="#1a2030" opacity=".35" filter="url(#b20)"/>
 ${strands(980,-10,120,720,22,32,1,140)}
 <path d="M760 690 C860 640 1000 760 1120 690 C1180 660 1230 700 1250 730" stroke="#a8892f" stroke-width="5" fill="none"/>
 <path d="M980 440 q-14 30 0 44 q14 -14 0 -44Z" fill="#dce8f4" opacity=".85"/>${night(old?.45:.4)}`};

/* ---------- 33: title ---------- */
S[33]=()=>`<rect width="${W}" height="${H}" fill="#04060c"/>${mist(33,600,900,8,.06)}
 <g opacity=".55">${strands(960,-20,1500,420,90,330,1,60)}</g>
 <text x="960" y="600" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="190" letter-spacing="24" fill="url(#copperTxt)" filter="url(#glow)">ALBASTY</text>
 <text x="960" y="690" text-anchor="middle" font-family="Corm" font-style="italic" font-size="56" fill="#cfd6e6">The Thing That Sits on Your Chest</text>
 <path d="M660 730 L1260 730" stroke="#b08a3a" stroke-width="2" opacity=".6"/>
 <text x="960" y="790" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" letter-spacing="8" fill="#8f9ab4">KAZAKH HORROR LEGENDS</text>`;

/* ---------- 34: lake at night with reeds; w=1 Albasty among reeds ---------- */
function reeds(x0,x1,yb,h,n,seed,col,op=1){const r=rng(seed);let s='';for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),hh=h*(.5+r()*.5),dx=(r()-.5)*80;
 s+=`<path d="M${P(x)} ${yb} Q${P(x+dx*.4)} ${P(yb-hh*.6)} ${P(x+dx)} ${P(yb-hh)}" stroke="${col}" stroke-width="${P(2+r()*4)}" fill="none" opacity="${op}"/>`;
 if(r()<.3)s+=`<ellipse cx="${P(x+dx)}" cy="${P(yb-hh-18)}" rx="5" ry="22" fill="${col}" transform="rotate(${P(dx/4)} ${P(x+dx)} ${P(yb-hh-18)})" opacity="${op}"/>`}return s}
S[34]=()=>{const w=qp('w',0);return `<defs><linearGradient id="sk34" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02040c"/><stop offset=".55" stop-color="#0d1a36"/><stop offset="1" stop-color="#1d2d50"/></linearGradient>
 <linearGradient id="wt34" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16264a"/><stop offset="1" stop-color="#050912"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sk34)"/>${stars(160,34,480)}${moon(1380,180,46)}
 <path d="${ridge(540,[[18,.003],[8,.01]],34)}" fill="#0a1226"/>
 <rect x="0" y="560" width="${W}" height="520" fill="url(#wt34)"/>
 ${[...Array(14)].map((_,i)=>`<path d="M${1380-60+i%3*20-i*4} ${590+i*26} h${120-i*6}" stroke="#dfe8ff" stroke-width="${3-i*.15}" opacity="${.5-i*.03}"/>`).join('')}
 ${[...Array(10)].map((_,i)=>`<path d="M${i*210} ${640+i*37} q60 -6 120 0" stroke="#5a74a8" stroke-width="2" opacity=".25" fill="none"/>`).join('')}
 ${mist(340,520,760,10,.12)}
 ${reeds(980,1600,820,300,70,341,'#0c1424')}
 ${w?`${albBack(1300,830,.62)}<path d="M1230 830 Q1300 845 1370 830" stroke="#9fb7e8" stroke-width="2" opacity=".4" fill="none"/>`:''}
 ${reeds(1150,1700,860,260,40,342,'#070c18')}
 ${reeds(-40,620,1090,700,120,343,'#04070f')}${reeds(1500,1960,1090,620,90,344,'#04070f')}
 <path d="M0 1080 L0 1000 C300 980 600 1010 900 1000 C1200 990 1500 1010 1920 1000 L1920 1080Z" fill="#04060c"/>
 ${mist(345,880,1040,6,.08)}`};

/* ---------- 35: mud, backward feet ---------- */
S[35]=()=>{const f=qp('f',1);const foot=(x,fl)=>`<g transform="translate(${x} 760) scale(${fl} 1)">
 <path d="M-34 -330 C-36 -200 -40 -100 -46 -40 L30 -40 C26 -100 24 -200 26 -330Z" fill="${ASKIN}"/>
 <path d="M-50 -60 C-70 -30 -76 20 -60 60 C-40 120 -20 150 10 160 C40 166 70 160 74 140 C80 110 50 80 40 40 C34 10 34 -30 30 -60Z" fill="#7d8878"/>
 ${[[-40,150],[-10,166],[18,168],[44,160],[64,146]].map(t=>`<ellipse cx="${t[0]}" cy="${t[1]}" rx="13" ry="16" fill="#6e7a6a"/><ellipse cx="${t[0]}" cy="${t[1]+6}" rx="7" ry="6" fill="#3a3326"/>`).join('')}
 <path d="M-40 -40 C-50 -10 -46 20 -34 30" stroke="#5a6456" stroke-width="5" fill="none"/></g>`;
 return `<defs><linearGradient id="m35" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1d22"/><stop offset="1" stop-color="#2b2a24"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#m35)"/>
 ${[...Array(18)].map((_,i)=>{const r=rng(350+i);return `<ellipse cx="${P(r()*W)}" cy="${P(500+r()*560)}" rx="${P(60+r()*160)}" ry="${P(10+r()*26)}" fill="#0e1220" opacity=".6"/><ellipse cx="${P(r()*W)}" cy="${P(500+r()*560)}" rx="${P(40+r()*90)}" ry="${P(6+r()*10)}" fill="#6a84b8" opacity=".14"/>`}).join('')}
 ${reeds(-40,1960,560,420,90,351,'#0a0e16')}
 ${f?`${foot(840,1)}${foot(1080,-1)}
 <path d="M700 0 C720 200 740 380 760 470 L1160 470 C1180 380 1200 200 1220 0Z" fill="#4b5244"/>
 ${strands(960,0,420,520,60,352,1,40)}${drops(960,520,420,10,353)}`:''}
 ${night(.5)}${mist(354,900,1080,5,.08)}`};

/* ---------- 36: parchment drawings ---------- */
function parch(inner,label){const ink='#4a2e16';return `<defs>
 <filter id="paper36"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .42  0 0 0 0 .25  0 0 0 .35 0"/></filter>
 <radialGradient id="burn36" cx="50%" cy="50%" r="70%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a160a" stop-opacity=".85"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#140c08"/>
 <path d="M90 70 L1830 50 L1850 1010 L70 1030Z" fill="#d9c49a"/><path d="M90 70 L1830 50 L1850 1010 L70 1030Z" fill="#d9c49a" filter="url(#paper36)"/>
 <path d="M90 70 L1830 50 L1850 1010 L70 1030Z" fill="url(#burn36)"/>
 <rect x="150" y="120" width="1620" height="840" fill="none" stroke="${ink}" stroke-width="4" opacity=".7"/>
 <g fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".88">${inner}</g>
 <text x="960" y="215" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="34" letter-spacing="10" fill="${ink}" opacity=".7">${label}</text>`}
const pFig=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 C-50 -80 -40 -150 -10 -180 C10 -200 30 -190 40 -160 C50 -120 60 -60 70 0" fill="#4a2e16" fill-opacity=".85"/>
 ${[...Array(14)].map((_,i)=>`<path d="M${-10+i*4} -190 C${-30+i*6} -120 ${-20+i*5} -60 ${-40+i*8} ${10+i%3*10}"/>`).join('')}
 <path d="M50 -140 C110 -150 170 -140 220 -110" stroke-width="10"/><path d="M220 -110 l22 -16 M220 -110 l26 -2 M220 -110 l20 10"/></g>`;
S[36]=()=>{const k=qp('k',1);let g='',lab='АЛБАСТЫ';
 if(k==1)g=`<path d="M360 760 L1560 760 M380 760 L380 820 M1540 760 L1540 820"/><path d="M380 700 L1540 700 L1540 760 L380 760Z"/>
  <ellipse cx="560" cy="660" rx="80" ry="54"/><path d="M620 680 C800 650 1100 650 1400 690"/><circle cx="560" cy="640" r="34" fill="#4a2e16" fill-opacity=".2"/>
  <path d="M540 640 l8 4 M572 640 l8 4"/>${pFig(900,690,1.3).replace('<path d="M50 -140 C110 -150 170 -140 220 -110" stroke-width="10"/><path d="M220 -110 l22 -16 M220 -110 l26 -2 M220 -110 l20 10"/>','<path d="M40 -150 C90 -160 120 -150 140 -120" stroke-width="10"/>')}
  <path d="M1650 400 q-20 40 0 60 q20 -20 0 -60Z"/><path d="M1600 500 q-14 28 0 42 q14 -14 0 -42Z"/>`;
 if(k==2){lab='FORTY DAYS';g=`<g transform="translate(420 600)"><path d="M-120 60 L120 60 L80 -60 L-80 -60Z"/><path d="M-80 -60 C-60 -120 60 -120 80 -60"/><path d="M-90 30 L90 30"/><path d="M-100 60 C-80 120 80 120 100 60" stroke-dasharray="8 8"/></g>
  <g transform="translate(820 640) rotate(-25)"><path d="M-160 0 L60 -14 L60 14Z" fill="#4a2e16" fill-opacity=".25"/><rect x="60" y="-16" width="110" height="32" rx="8" fill="#4a2e16"/></g>
  <g transform="translate(1180 620)"><circle cx="-30" cy="60" r="26"/><circle cx="30" cy="60" r="26"/><path d="M-20 40 L60 -120 M20 40 L-60 -120"/></g>
  <g transform="translate(1530 560)"><path d="M0 -200 L0 -150"/><circle cx="0" cy="-208" r="8"/><path d="M0 -150 C-40 -60 -60 40 -30 150 M0 -150 C10 -40 30 60 60 150"/><path d="M-20 -170 L20 -170 L14 -140 L-14 -140Z" fill="#4a2e16"/></g>
  <text x="420" y="800" text-anchor="middle" font-family="Corm" font-style="italic" font-size="40" fill="#4a2e16" stroke="none">lamp</text><text x="820" y="800" text-anchor="middle" font-family="Corm" font-style="italic" font-size="40" fill="#4a2e16" stroke="none">knife</text>
  <text x="1180" y="800" text-anchor="middle" font-family="Corm" font-style="italic" font-size="40" fill="#4a2e16" stroke="none">scissors</text><text x="1530" y="800" text-anchor="middle" font-family="Corm" font-style="italic" font-size="40" fill="#4a2e16" stroke="none">whip</text>`}
 if(k==3)g=`<g transform="translate(760 820)"><path d="M-160 0 C-170 -160 -120 -300 -40 -340 C20 -360 80 -330 100 -260 C130 -160 150 -60 160 0Z" fill="#4a2e16" fill-opacity=".12"/>
  <circle cx="20" cy="-400" r="56"/><path d="M-30 -440 C-10 -480 60 -480 74 -430"/><path d="M-60 -220 C0 -180 80 -190 120 -230"/><ellipse cx="40" cy="-235" rx="70" ry="34" fill="#4a2e16" fill-opacity=".2"/><circle cx="96" cy="-246" r="22"/></g>
  <g opacity=".6">${pFig(1380,830,1.6).replace(/<path d="M50 -140[\s\S]*?\/>(<path d="M220[\s\S]*?\/>)/,'')}</g>
  <path d="M1250 300 q-20 40 0 60 q20 -20 0 -60Z"/>`;
 if(k==5){lab='FORTY DAYS';for(let i=0;i<40;i++){const x=300+(i%10)*135,y=330+Math.floor(i/10)*150;
  g+=`<path d="M${x} ${y} C${x+20} ${y+20} ${x+30} ${y+60} ${x+20} ${y+90} C${x+50} ${y+60} ${x+50} ${y+20} ${x} ${y}Z" fill="#4a2e16" fill-opacity="${i<39?.5:0}"/>`;
  if(i<39)g+=`<path d="M${x-10} ${y+90} L${x+50} ${y}" stroke-width="3"/>`}
  g+=`<circle cx="1555" cy="805" r="70" stroke-dasharray="10 8"/>`}
 if(k==6)g=`<g transform="translate(700 820)"><path d="M-90 0 C-100 -140 -70 -260 0 -300 C70 -260 100 -140 90 0Z" fill="#4a2e16" fill-opacity=".12"/><circle cx="0" cy="-340" r="46"/><path d="M60 -230 L150 -250" stroke-width="10"/></g>
  <g transform="translate(1150 820)"><path d="M-110 0 C-90 -60 -40 -120 30 -130 C80 -134 110 -100 120 0Z" fill="#4a2e16" fill-opacity=".85"/>${[...Array(16)].map((_,i)=>`<path d="M${-40+i*8} -128 C${-60+i*10} -80 ${-80+i*12} -30 ${-110+i*14} 10"/>`).join('')}
  <path d="M-200 -200 L-30 -90" stroke-width="5"/><circle cx="-205" cy="-203" r="8"/><path d="M-60 -120 l60 30 M-20 -140 l40 50" stroke-width="2" opacity=".5"/></g>`;
 return parch(g,lab)};

/* ---------- 37: clay house by the lake ---------- */
S[37]=()=>{const t=qp('t','day'),boy=qp('boy',0);
 const sky={day:['#7fa6cc','#d8d2b8'],dusk:['#2b2f52','#c27a5a'],night:['#03060f','#16244a'],morn:['#8aa0bc','#e8d6c0']}[t];
 const dark=t=='night',lit=dark||t=='dusk';
 return `<defs><linearGradient id="s37" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
 <linearGradient id="wl37" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9a77a"/><stop offset="1" stop-color="#9c7a52"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#s37)"/>${dark?stars(120,37,420)+moon(300,150,34):''}
 <path d="${ridge(500,[[14,.003],[6,.01]],37)}" fill="${dark?'#0a1226':'#6f7f96'}"/>
 <rect x="0" y="520" width="${W}" height="140" fill="${dark?'#0f1c3a':'#8fa8c8'}"/><path d="M0 560 h1920" stroke="#fff" stroke-opacity=".15" stroke-width="3"/>
 ${[[150,512],[380,516],[1640,514]].map(([x,y],i)=>`<path d="M${x} ${y} l0 -26 l70 0 l0 26Z" fill="${dark?'#0a0f1c':'#8a7556'}"/>${i==2&&dark?`<rect x="${x+26}" y="${y-18}" width="14" height="10" fill="#ffb35a"/><circle cx="${x+33}" cy="${y-13}" r="50" fill="#ffb35a" opacity=".2" filter="url(#b20)"/>`:''}`).join('')}
 <path d="M0 1080 L0 640 C400 620 800 650 1200 640 C1500 632 1700 640 1920 636 L1920 1080Z" fill="${dark?'#0d1120':'#8f7d5c'}"/>
 ${reeds(0,700,660,180,60,371,dark?'#060a14':'#6e6a40')}${reeds(1400,1920,660,160,50,372,dark?'#060a14':'#6e6a40')}
 <g><path d="M620 820 L620 470 L1320 470 L1320 820Z" fill="url(#wl37)"/><path d="M600 470 L1340 470 L1340 445 L600 445Z" fill="#7a5a36"/>
 ${[...Array(9)].map((_,i)=>`<path d="M${640+i*80} 470 v-35" stroke="#5a3e22" stroke-width="8"/>`).join('')}
 <rect x="1060" y="560" width="150" height="260" fill="#4a2e1a"/><rect x="1070" y="570" width="130" height="250" fill="#5a3a22"/><circle cx="1180" cy="700" r="7" fill="#2a1a0e"/>
 <rect x="760" y="580" width="140" height="110" fill="${lit?'#ffb35a':'#2a3a52'}"/><path d="M830 580 v110 M760 635 h140" stroke="#4a2e1a" stroke-width="8"/><rect x="750" y="570" width="160" height="130" fill="none" stroke="#4a2e1a" stroke-width="10"/>
 ${lit?`<circle cx="830" cy="635" r="190" fill="#ffb35a" opacity=".25" filter="url(#b40)"/>`:''}
 <path d="M520 820 L1420 820 L1440 860 L500 860Z" fill="#6a5236"/><path d="M1040 820 L1230 820 L1240 840 L1030 840Z" fill="#3a2a1a"/></g>
 <g stroke="#3a2a1a" stroke-width="7">${[...Array(8)].map((_,i)=>`<path d="M${1400+i*60} 900 v-110"/>`).join('')}<path d="M1390 820 h460 M1390 860 h460"/></g>
 ${boy?`<g transform="translate(1330 930) scale(1.7)"><path d="M-30 0 C-34 -60 -30 -110 0 -130 C30 -110 34 -60 30 0Z" fill="#141a2a"/><circle cx="0" cy="-152" r="24" fill="#a87a52"/><path d="M-24 -160 C-20 -186 20 -186 24 -160Z" fill="#101010"/>
  <path d="M20 -100 L60 -80" stroke="#141a2a" stroke-width="14"/><g transform="translate(70 -40)"><path d="M0 -50 v14" stroke="#222" stroke-width="3"/><rect x="-16" y="-36" width="32" height="44" rx="5" fill="#ffcf7a"/><circle r="160" fill="url(#fireglow)" opacity=".6"/></g></g>`:''}
 ${dark?night(.35)+mist(373,640,700,4,.03):t=='dusk'?night(.2):''}`};

/* ---------- 38: bedroom 1962 ---------- */
function lyingHead(x,y,s,eyes){return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-70 -10 C-90 -60 -60 -110 0 -112 C60 -110 90 -60 70 -10 C60 30 -60 30 -70 -10Z" fill="#0c0806"/>
 <ellipse cx="0" cy="-40" rx="50" ry="62" fill="#c99a72"/><path d="M-50 -60 C-40 -100 40 -100 50 -60 C30 -86 -30 -86 -50 -60Z" fill="#0c0806"/>
 ${eyes=='open'?`<ellipse cx="-18" cy="-46" rx="10" ry="7" fill="#f2ece4"/><ellipse cx="18" cy="-46" rx="10" ry="7" fill="#f2ece4"/><circle cx="-18" cy="-46" r="3.5" fill="#000"/><circle cx="18" cy="-46" r="3.5" fill="#000"/>`:
 `<path d="M-28 -44 q10 6 20 0 M8 -44 q10 6 20 0" stroke="#2a1a12" stroke-width="3" fill="none"/>`}
 <path d="M-8 -12 q8 4 16 0" stroke="#7a3a30" stroke-width="3" fill="none"/></g>`}
function besik(x,y,s,lit){return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-170 0 C-180 -60 -170 -120 -150 -150 L150 -150 C170 -120 180 -60 170 0Z" fill="#6a3f22"/>
 <path d="M-160 -150 C-170 -210 -150 -240 -120 -250 C-60 -270 60 -270 120 -250 C150 -240 170 -210 160 -150Z" fill="#a01e1e"/>
 <path d="M-160 -150 C-170 -210 -150 -240 -120 -250 C-60 -270 60 -270 120 -250" stroke="#e0b040" stroke-width="5" fill="none" stroke-dasharray="14 8"/>
 <path d="M0 -280 L0 -150" stroke="#4a2a16" stroke-width="12"/><path d="M-200 30 C-120 -10 120 -10 200 30" stroke="#4a2a16" stroke-width="18" fill="none"/>
 ${[...Array(5)].map((_,i)=>`<circle cx="${-120+i*60}" cy="-200" r="10" fill="#e0b040" opacity=".8"/>`).join('')}</g>`}
function whipOn(x,y,s,sw){return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${sw?22:0})">
 <circle r="8" fill="#2a2a2a"/><path d="M0 0 C-10 30 -14 60 -10 100" stroke="#3a2414" stroke-width="18" stroke-linecap="round" fill="none"/>
 <path d="M-10 100 C-30 170 10 240 -20 320 C-40 380 -10 430 -30 470" stroke="#2a1a0e" stroke-width="7" fill="none"/>
 <path d="M-14 40 l8 0 M-14 70 l8 0" stroke="#c09040" stroke-width="4"/></g>`}
S[38]=()=>{const l=qp('l',1),a=qp('a','sleep'),day=qp('day',0),alb=qp('alb',0),k=qp('k',0),win=qp('win',0);
 const wall=day?'#d6c6a4':'#b9ab8e';
 let fig='';
 if(a=='sleep'||a=='wide')fig=`${lyingHead(300,690,1,a=='wide'?'open':'closed')}`;
 const quilt=`<path d="M240 700 C400 640 900 640 1080 690 L1100 820 L220 820Z" fill="#7a2a2a"/>${[...Array(6)].map((_,i)=>`<path d="M${330+i*130} 670 l40 140" stroke="#e0b040" stroke-width="3" opacity=".5"/>`).join('')}`;
 if(a=='hold'||a=='sit'||a=='up')fig=seated(420,800,1,'#e6e0d4','#c99a72','short',{arm:a=='hold'?[110,-200]:a=='up'?[70,-250]:undefined,legs:'#7a2a2a'})+(a=='hold'?`<ellipse cx="545" cy="595" rx="60" ry="30" fill="#f0ece4"/><circle cx="585" cy="590" r="20" fill="#d8a882"/>`:'')
  +`<path d="M370 520 C350 560 340 640 350 700" stroke="#0c0806" stroke-width="18" fill="none"/>`;
 return `<defs><linearGradient id="fl38" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3e28"/><stop offset="1" stop-color="#2a1c12"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="${wall}"/><rect y="860" width="${W}" height="220" fill="url(#fl38)"/>
 ${[...Array(8)].map((_,i)=>`<path d="M0 ${140+i*95} C600 ${150+i*95} 1300 ${130+i*95} 1920 ${145+i*95}" stroke="#000" stroke-opacity=".04" stroke-width="30" fill="none"/>`).join('')}
 <g><rect x="150" y="230" width="500" height="330" fill="#8a1e22"/><rect x="170" y="250" width="460" height="290" fill="none" stroke="#e0b040" stroke-width="6"/>
 ${[...Array(3)].map((_,i)=>`<path d="M${260+i*140} 300 c40 0 40 40 0 60 c-40 -20 -40 -60 0 -60Z M${260+i*140} 430 c40 0 40 40 0 60 c-40 -20 -40 -60 0 -60Z" fill="#e0b040" opacity=".8"/>`).join('')}</g>
 <g><rect x="700" y="240" width="220" height="250" fill="${day?'#cfe2f2':'#0c1630'}"/><path d="M810 240 v250 M700 365 h220" stroke="#4a2e1a" stroke-width="12"/><rect x="690" y="230" width="240" height="270" fill="none" stroke="#4a2e1a" stroke-width="14"/>
 ${!day?`<circle cx="770" cy="300" r="18" fill="#dfe6f4" opacity=".7"/>`:''}
 ${win?`<path d="M830 490 C826 420 828 330 846 300 C850 280 880 280 884 300 C900 330 904 420 900 490Z" fill="#020309"/><ellipse cx="865" cy="290" rx="20" ry="25" fill="#020309"/>${strands(865,280,34,200,14,381,.5,10)}`:''}</g>
 <g><path d="M1120 330 L1480 330 L1480 345 L1120 345Z" fill="#4a2e1a"/>${[...Array(9)].map((_,i)=>`<rect x="${1140+i*30}" y="${250+i%3*10}" width="24" height="${80-i%3*10}" fill="${['#6a2a2a','#2a4a6a','#4a5a2a','#7a5a2a'][i%4]}"/>`).join('')}
 <path d="M1200 640 L1340 640 L1330 700 L1210 700Z M1220 700 L1215 860 M1320 700 L1325 860" stroke="#3a2414" stroke-width="10" fill="#4a2e1a"/></g>
 ${lampSVG(1270,588,day?0:l,1)}
 <path d="M120 820 L1120 820 L1120 870 L120 870Z" fill="#4a2e1a"/><path d="M140 870 v60 M1100 870 v60" stroke="#3a2414" stroke-width="16"/>
 <ellipse cx="300" cy="700" rx="130" ry="50" fill="#e8e0d0"/>
 ${quilt}${fig}
 ${besik(1640,880,1.05)}${whipOn(1640,390,1,0)}
 ${k?`<g>${seated(0,0,0,'#000','#000','short',{}).slice(0,0)}<g transform="translate(900 860)"><path d="M-80 0 C-90 -200 -70 -380 -20 -430 C20 -450 60 -430 70 -400 C90 -300 100 -150 90 0Z" fill="#2a2030"/><path d="M-40 -380 C-20 -330 20 -330 40 -380" stroke="#c0b090" stroke-width="5" fill="none"/></g>${phead(915,420,1.15,'#b08a68','short',{kimeshek:true,wrinkle:true,flip:true})}</g>`:''}
 ${alb?`<g><path d="M300 700 C300 640 330 560 380 520 C420 470 470 450 520 470 C580 490 600 560 590 640 C585 690 560 720 520 730 L300 730Z" fill="#1a2016"/>
  <path d="M430 690 C420 640 440 600 470 590" stroke="#2a3226" stroke-width="22" fill="none" stroke-linecap="round"/>
  <ellipse cx="470" cy="500" rx="48" ry="54" fill="#1a2016"/>${strands(470,460,120,280,46,382,.95,26)}
  <path d="M560 540 C700 520 820 470 960 500 C1120 540 1300 610 1480 680" stroke="#3a4236" stroke-width="18" fill="none" stroke-linecap="round"/>
  <path d="M960 500 l0 0" stroke="#3a4236" stroke-width="26" stroke-linecap="round"/>
  ${[0,1,2,3].map(i=>`<path d="M1480 680 q${30+i*8} ${-30+i*14} ${70+i*10} ${-10+i*22}" stroke="#4a5446" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</g>`:''}
 ${day?`<path d="M700 240 L920 240 L1300 1080 L400 1080Z" fill="#fff6d8" opacity=".12"/>`:night(.72-.22*l)}
 ${!day&&l>0?`<circle cx="1270" cy="560" r="${420+300*l}" fill="url(#fireglow)" opacity="${.35*l}"/>${lampSVG(1270,588,l,1).replace(/<circle r=[^>]*>/,"")}`:''}`};

/* ---------- 39: faces ---------- */
S[39]=()=>{const who=qp('who','aig'),e=qp('e','calm'),dark=qp('dark',0),lan=qp('lan',0);
 const C={aig:{skin:'#d1a47c',bg:['#3a2a20','#120c0a']},kul:{skin:'#b5896a',bg:['#3a2a20','#120c0a']},old:{skin:'#c09a80',bg:['#4a3a2c','#16100c']},dana:{skin:'#d8ae8a',bg:['#1c2440','#070a14']}}[who];
 const lying=(e=='wide'||e=='tears'||e=='fierce'||(who=='dana'))&&who!='kul'&&who!='old';
 const eye=(x,y,fl)=>{let s='';const wide=e=='wide'||e=='tears'||e=='fierce';
  if(e=='closed')return `<path d="M${x-34} ${y} Q${x} ${y+16} ${x+34} ${y}" stroke="#2a1a12" stroke-width="5" fill="none"/>`;
  const h=e=='tired'?8:e=='smile'?11:wide?(e=='fierce'?13:22):14;
  s+=`<path d="M${x-36} ${y} C${x-16} ${y-h} ${x+16} ${y-h} ${x+36} ${y} C${x+16} ${y+h*.8} ${x-16} ${y+h*.8} ${x-36} ${y}Z" fill="#f2ebe2"/>`;
  s+=`<circle cx="${x}" cy="${y}" r="${wide?8:12}" fill="#2a1a10"/><circle cx="${x}" cy="${y}" r="${wide?4:6}" fill="#000"/><circle cx="${x-3}" cy="${y-4}" r="2.5" fill="#fff" opacity=".8"/>`;
  s+=`<path d="M${x-36} ${y} C${x-16} ${y-h} ${x+16} ${y-h} ${x+36} ${y}" stroke="#1a0e08" stroke-width="${e=='tired'?7:4}" fill="none"/>`;
  if(e=='tired')s+=`<path d="M${x-30} ${y+14} q30 10 60 0" stroke="#8a6050" stroke-width="3" fill="none" opacity=".6"/>`;
  if(e=='tears')s+=`<path d="M${x+(fl*20)} ${y+12} C${x+fl*24} ${y+60} ${x+fl*18} ${y+110} ${x+fl*26} ${y+150}" stroke="#cfe6ff" stroke-width="6" fill="none" opacity=".75"/>`;
  return s};
 const brow=(x,y,fl)=>{const t={stern:[10,-6],fierce:[14,-8],worry:[-10,6],wide:[-12,0],tears:[-12,6],tired:[0,4],smile:[-4,0],closed:[0,0],calm:[0,0]}[e]||[0,0];
  return `<path d="M${x-40} ${y-38+(fl>0?-t[0]:t[1])} Q${x} ${y-50} ${x+40} ${y-38+(fl>0?t[1]:-t[0])}" stroke="${who=='old'||who=='kul'?'#8a8070':'#1a0e08'}" stroke-width="7" fill="none" stroke-linecap="round"/>`};
 const mouth=e=='smile'?`<path d="M915 668 Q960 700 1005 668" stroke="#7a3a30" stroke-width="6" fill="none"/>`:
  (e=='wide'||e=='tears')?`<ellipse cx="960" cy="675" rx="${e=='wide'?20:16}" ry="${e=='wide'?26:12}" fill="#2a0a08"/>`:
  e=='stern'?`<path d="M920 672 L1000 672" stroke="#6a3a30" stroke-width="6"/>`:e=='fierce'?`<path d="M920 676 Q960 664 1000 676" stroke="#6a2a22" stroke-width="7" fill="none"/>`:
  `<path d="M925 672 Q960 682 995 672" stroke="#7a3a30" stroke-width="5" fill="none"/>`;
 let hairBack='',hairFront='',cloth='';
 if(who=='aig'){hairBack=`<path d="M770 620 C740 420 800 280 960 270 C1120 280 1180 420 1150 620 C1140 700 1120 760 1100 800 L820 800 C800 760 780 700 770 620Z" fill="#0c0806"/>`;
  hairFront=`<path d="M800 480 C790 340 870 280 960 278 C1050 280 1130 340 1120 480 C1090 380 1040 340 960 335 C880 340 830 380 800 480Z" fill="#0c0806"/>`;
  cloth=`<path d="M640 1080 C660 900 760 840 960 840 C1160 840 1260 900 1280 1080Z" fill="#ece6da"/><path d="M890 840 L960 900 L1030 840" stroke="#c8c0b0" stroke-width="5" fill="none"/>
  <g transform="translate(1010 880) rotate(35)"><rect x="-2" y="-34" width="4" height="68" fill="#e8eef6"/><circle cy="-34" r="4" fill="#e8eef6"/></g>`}
 if(who=='kul'||who=='old'){hairFront=`<path d="M780 560 C760 360 840 250 960 245 C1080 250 1160 360 1140 560 C1120 470 1100 420 1080 400 C1040 380 880 380 840 400 C820 420 800 470 780 560Z" fill="#efece6"/>
  <path d="M780 560 C770 700 800 800 860 860 L1060 860 C1120 800 1150 700 1140 560 C1120 640 1100 700 1060 740 L860 740 C820 700 800 640 780 560Z" fill="#e6e2da"/>`;
  cloth=`<path d="M620 1080 C640 900 760 840 960 840 C1160 840 1280 900 1300 1080Z" fill="${who=='kul'?'#2a2030':'#4a3a5a'}"/><path d="M820 860 L1100 860 L1120 1080 L800 1080Z" fill="#e6e2da"/>`}
 if(who=='dana'){hairBack=`<path d="M760 700 C720 450 800 280 960 270 C1120 280 1200 450 1160 700Z" fill="#1a120e"/>`;
  hairFront=`<path d="M800 470 C790 330 880 275 960 275 C1060 278 1130 340 1120 470 C1080 370 1000 330 900 360 C860 380 830 420 800 470Z" fill="#1a120e"/>`;
  cloth=`<path d="M660 1080 C680 920 780 860 960 860 C1140 860 1240 920 1260 1080Z" fill="#5a6a8a"/>`}
 const wr=(who=='kul'||who=='old')?`<path d="M850 610 q20 30 10 70 M1070 610 q-20 30 -10 70 M880 430 q80 -14 160 0 M870 545 q30 14 60 0 M990 545 q30 14 60 0" stroke="#7a5a48" stroke-width="3" fill="none" opacity=".7"/>`:'';
 return `<defs><radialGradient id="bg39" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${C.bg[0]}"/><stop offset="1" stop-color="${C.bg[1]}"/></radialGradient>
 <radialGradient id="sk39" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${C.skin}"/><stop offset="1" stop-color="#6a4a36"/></radialGradient>
 <radialGradient id="ln39" cx="10%" cy="100%" r="90%"><stop offset="0" stop-color="#ffa040" stop-opacity=".5"/><stop offset="1" stop-color="#ffa040" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg39)"/>
 ${lying?`<path d="M260 180 C700 120 1220 120 1660 180 C1740 400 1740 700 1660 940 C1220 1000 700 1000 260 940 C180 700 180 400 260 180Z" fill="${who=='dana'?'#7a86a4':'#d8ccb8'}" opacity=".6"/><path d="M300 300 C700 260 1200 260 1600 300" stroke="#000" stroke-opacity=".12" stroke-width="20" fill="none"/>`:''}
 ${hairBack}${cloth}<path d="M900 760 L1020 760 L1030 860 L890 860Z" fill="#a8806a"/>
 <path d="M820 470 C810 600 850 720 920 770 C945 785 975 785 1000 770 C1070 720 1110 600 1100 470 C1090 340 830 340 820 470Z" fill="url(#sk39)"/>
 ${hairFront}${brow(890,520,-1)}${brow(1030,520,1)}${eye(890,520,-1)}${eye(1030,520,1)}
 <path d="M960 540 C955 580 945 610 950 622 C958 630 970 630 978 624" stroke="#8a6048" stroke-width="4" fill="none"/>${mouth}${wr}
 ${lan?`<rect width="${W}" height="${H}" fill="url(#ln39)"/>`:''}
 ${dark?`<rect width="${W}" height="${H}" fill="#0a1638" opacity=".6" style="mix-blend-mode:multiply"/>`:`<rect width="${W}" height="${H}" fill="url(#ln39)" opacity=".5"/>`}`};

/* ---------- 40: knife under the pillow ---------- */
S[40]=()=>`<defs><linearGradient id="bl40" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f8ff"/><stop offset=".5" stop-color="#9aa8bc"/><stop offset="1" stop-color="#4a5466"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="#2a1a14"/>
 <path d="M-50 1100 L-50 640 C300 600 900 610 1400 650 C1700 680 1900 700 2000 700 L2000 1100Z" fill="#7a2a2a"/>${[...Array(8)].map((_,i)=>`<path d="M${i*260} 700 l60 380" stroke="#e0b040" stroke-width="5" opacity=".5"/>`).join('')}
 <path d="M200 640 C200 420 400 300 900 300 C1400 300 1640 420 1660 600 C1500 640 1100 660 700 660 C450 660 300 655 200 640Z" fill="#e8e0d0"/>
 <path d="M300 460 C600 420 1200 420 1560 470" stroke="#c8beac" stroke-width="6" fill="none"/>
 <g transform="translate(980 650) rotate(-6)"><path d="M0 -16 L-640 -4 C-660 0 -660 6 -640 10 L0 16Z" fill="url(#bl40)"/><path d="M-640 -4 L0 -16 L0 -6 L-620 2Z" fill="#fff" opacity=".5"/>
 <rect x="0" y="-26" width="320" height="52" rx="18" fill="#0e0c0c"/><rect x="0" y="-30" width="26" height="60" rx="6" fill="#8a7a5a"/>${[60,140,220].map(x=>`<circle cx="${x}" cy="0" r="6" fill="#a8946a"/>`).join('')}</g>
 <circle cx="560" cy="650" r="40" fill="#fff" opacity=".8" filter="url(#b6)"/><path d="M520 650 h80 M560 610 v80" stroke="#fff" stroke-width="3" opacity=".9"/>
 ${night(.45)}<circle cx="1700" cy="200" r="600" fill="#ff9a3a" opacity=".12" filter="url(#b40)"/>`;

/* ---------- 41: whip on the wall above the cradle ---------- */
S[41]=()=>{const sw=qp('sw',0),dk=qp('dark',0);return `<rect width="${W}" height="${H}" fill="#b9ab8e"/>
 ${[...Array(10)].map((_,i)=>`<path d="M0 ${80+i*100} C600 ${90+i*100} 1300 ${70+i*100} 1920 ${85+i*100}" stroke="#000" stroke-opacity=".05" stroke-width="34" fill="none"/>`).join('')}
 <path d="M1100 300 l60 60 M1300 180 l-40 120" stroke="#8a7a60" stroke-width="3" opacity=".6"/>
 ${sw?`<g opacity=".25">${whipOn(960,180,1.5,0)}</g><g opacity=".15" transform="rotate(-20 960 180)">${whipOn(960,180,1.5,0)}</g>`:''}${whipOn(960,180,1.5,sw)}
 <g transform="translate(960 1260)">${besik(0,0,2.2)}</g>
 ${dk?night(.72):night(.4)}<circle cx="300" cy="900" r="500" fill="#ff9a3a" opacity="${dk?.0:.12}" filter="url(#b40)"/>`};

/* ---------- 42: the needle ---------- */
S[42]=()=>{const n=qp('n','collar');const nd=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -150 L4 120 L0 140 L-4 120Z" fill="#e8eef8"/><ellipse cx="0" cy="-130" rx="5" ry="12" fill="none" stroke="#e8eef8" stroke-width="3"/>
 <path d="M-1 -100 L-1 110" stroke="#fff" stroke-width="1.5"/><circle cx="0" cy="40" r="34" fill="#fff" opacity=".35" filter="url(#b6)"/><path d="M-50 40 h100 M0 -10 v100" stroke="#fff" stroke-width="2" opacity=".7"/></g>`;
 if(n=='sleeve')return `<rect width="${W}" height="${H}" fill="#0c0f0c"/>
 <path d="M-50 300 C400 260 1000 380 1400 330 C1700 300 1900 360 2000 340 L2000 900 C1600 860 1000 900 500 860 C300 840 100 880 -50 860Z" fill="#3e463a"/>
 ${[...Array(12)].map((_,i)=>`<path d="M${-50+i*180} 340 C${40+i*180} 500 ${-20+i*180} 700 ${60+i*180} 880" stroke="#262c24" stroke-width="10" fill="none"/>`).join('')}
 ${strands(1200,250,600,700,40,421,.7,80)}${drops(900,860,900,10,422)}${nd(960,560,60,1.6)}${night(.35)}`;
 if(n=='pull')return `<rect width="${W}" height="${H}" fill="#0e1020"/><path d="M300 1080 C340 800 560 640 960 620 C1360 640 1580 800 1620 1080Z" fill="#cfc8bc"/>
 <path d="M820 640 L960 760 L1100 640" stroke="#a8a090" stroke-width="8" fill="none"/>
 <g transform="translate(1180 420) rotate(-30)"><path d="M-60 0 C-60 -60 60 -60 60 0 L70 220 L-70 220Z" fill="#c99a72"/>${[0,1,2,3].map(i=>`<path d="M${-45+i*30} -30 C${-50+i*30} -90 ${-40+i*30} -120 ${-30+i*30} -130" stroke="#c99a72" stroke-width="26" stroke-linecap="round" fill="none"/>`).join('')}</g>
 ${nd(1060,420,-30,1.3)}${night(.5)}`;
 return `<defs><radialGradient id="c42" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#efe8dc"/><stop offset="1" stop-color="#8a8478"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#140e0c"/><path d="M-100 1100 C0 600 400 300 960 280 C1520 300 1920 600 2020 1100Z" fill="url(#c42)"/>
 <path d="M500 1100 C560 700 760 420 960 420 C1160 420 1360 700 1420 1100" stroke="#b8b0a0" stroke-width="10" fill="none"/>
 <path d="M960 420 L960 1100" stroke="#c8c0b0" stroke-width="5"/>${[...Array(12)].map((_,i)=>`<circle cx="${700+i*48}" cy="${470+Math.abs(i-5.5)*30}" r="6" fill="#d8b060" opacity=".7"/>`).join('')}
 ${nd(1120,640,35,2.6)}<rect width="${W}" height="${H}" fill="#0a1430" opacity=".35" style="mix-blend-mode:multiply"/>`};

/* ---------- 43: Erlan leaves ---------- */
S[43]=()=>{const v=qp('v','near');return `<defs><linearGradient id="s43" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6a96"/><stop offset=".6" stop-color="#e6a888"/><stop offset="1" stop-color="#f6d0a4"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#s43)"/><circle cx="1500" cy="640" r="70" fill="#ffe2b0" opacity=".9"/><circle cx="1500" cy="640" r="260" fill="#ffd090" opacity=".25" filter="url(#b40)"/>
 <path d="${ridge(640,[[14,.003],[6,.012]],43)}" fill="#8a6a70"/><path d="M0 1080 L0 700 C500 680 1200 690 1920 700 L1920 1080Z" fill="#6a5244"/>
 <g><path d="M0 1080 L0 380 L420 380 L420 1080Z" fill="#b08a62"/><rect x="170" y="560" width="170" height="380" fill="#2a1a10"/><rect x="0" y="360" width="440" height="24" fill="#7a5a36"/></g>
 <g transform="translate(255 940)"><path d="M-55 0 C-62 -130 -55 -250 -10 -290 C20 -300 50 -290 60 -250 C70 -150 70 -60 60 0Z" fill="#e6e0d4"/><circle cx="2" cy="-318" r="30" fill="#c99a72"/><path d="M-30 -320 C-30 -356 34 -356 34 -320 C30 -340 -20 -340 -30 -320Z" fill="#0c0806"/>
  <ellipse cx="30" cy="-200" rx="42" ry="22" fill="#f0ece4"/><circle cx="58" cy="-204" r="14" fill="#d8a882"/></g>
 ${v=='near'?`${horse(900,860,1.6,'#2a1a14',false,false,true)}<g transform="translate(930 700) scale(1.6)"><path d="M-20 -10 C-24 -60 -16 -100 0 -110 C16 -100 24 -60 20 -10Z" fill="#3a3040"/></g>${phead(940,520,1.1,'#a07a5a','cap',{flip:false})}
  ${[...Array(7)].map((_,i)=>sheep(1250+i*90,880+(i%2)*30,1.2)).join('')}`:
  `${horse(1480,700,.3,'#2a1a14',false,false,true)}${[...Array(14)].map((_,i)=>sheep(1300+i*24,705+(i%3)*4,.25,'#6a5a50','#2a2420')).join('')}`}`};

/* ---------- 44: footprints in the mud, toes away from the door ---------- */
function fprint(x,y,r,s=1){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
 <path d="M-26 -60 C-34 -20 -30 30 -20 60 C-10 80 14 80 22 60 C30 30 30 -20 22 -60 C14 -76 -18 -76 -26 -60Z" fill="#1a140e"/>
 <path d="M-26 -60 C-34 -20 -30 30 -20 60" stroke="#8a7a60" stroke-width="3" fill="none" opacity=".5"/>
 ${[[-22,92],[-6,100],[8,100],[20,94],[30,84]].map(t=>`<ellipse cx="${t[0]}" cy="${t[1]}" rx="7" ry="9" fill="#1a140e"/>`).join('')}
 <ellipse cx="0" cy="0" rx="16" ry="40" fill="#6a84b8" opacity=".25"/></g>`}
S[44]=()=>`<defs><linearGradient id="m44" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a2a"/><stop offset="1" stop-color="#2a2018"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#m44)"/>
 <path d="M500 0 L1420 0 L1440 200 L480 200Z" fill="#5a3a22"/><path d="M480 200 L1440 200 L1480 250 L440 250Z" fill="#6a5236"/>
 <rect x="740" y="-20" width="440" height="220" fill="#3a2414"/>
 ${[...Array(30)].map((_,i)=>{const r=rng(440+i);return `<ellipse cx="${P(r()*W)}" cy="${P(300+r()*780)}" rx="${P(20+r()*80)}" ry="${P(6+r()*14)}" fill="#1e160e" opacity=".5"/>`}).join('')}
 ${fprint(860,400,4,1.5)}${fprint(1060,600,-6,1.5)}${fprint(850,800,6,1.5)}${fprint(1070,1000,-3,1.5)}
 ${drops(960,300,400,8,441)}${night(.35)}`;

/* ---------- 45: salt on the doorstep ---------- */
S[45]=()=>`<rect width="${W}" height="${H}" fill="#3a2a1c"/>
 <path d="M0 640 L1920 600 L1920 760 L0 800Z" fill="#6a5236"/><path d="M0 640 L1920 600" stroke="#8a6a46" stroke-width="6"/>
 <path d="M200 700 C600 690 1200 670 1700 660" stroke="#f4f2ec" stroke-width="16" stroke-linecap="round" fill="none" opacity=".9"/>
 ${[...Array(80)].map((_,i)=>{const r=rng(450+i);return `<circle cx="${P(1000+r()*60-30)}" cy="${P(240+r()*430)}" r="${P(1+r()*2.5)}" fill="#f8f6f0" opacity="${P(.5+r()*.5)}"/>`}).join('')}
 <g transform="translate(1040 180) rotate(-28)"><path d="M-120 -40 C-120 40 120 40 120 -40Z" fill="#8a6a46"/><ellipse cx="0" cy="-40" rx="120" ry="24" fill="#e8e4dc"/></g>
 <g transform="translate(1180 140) rotate(-28)"><path d="M0 0 C40 -20 120 -30 200 -10 L260 40 L0 60Z" fill="#b08a68"/><path d="M0 60 L260 40 L300 120 L-20 140Z" fill="#2a2030"/></g>
 <circle cx="1700" cy="300" r="500" fill="#ffd090" opacity=".1" filter="url(#b40)"/>${night(.2)}`;

/* ---------- 46: POV, something on your chest ---------- */
S[46]=()=>{const t=qp('t','old'),v=qp('v',0),old=t=='old';return `<rect width="${W}" height="${H}" fill="#04060c"/>
 <path d="M-50 1100 C200 860 600 780 960 780 C1320 780 1720 860 1970 1100Z" fill="${old?'#5a1e20':'#3a4258'}"/>
 ${old?[...Array(9)].map((_,i)=>`<path d="M${i*240} 1080 l60 -260" stroke="#e0b040" stroke-width="4" opacity=".35"/>`).join(''):''}
 <path d="M520 900 C480 600 600 330 960 300 C1320 330 1440 600 1400 900 C1300 960 620 960 520 900Z" fill="#141a12"/>
 <path d="M560 860 C520 700 560 560 640 520" stroke="#3a4236" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M1360 860 C1400 700 1360 560 1280 520" stroke="#3a4236" stroke-width="40" fill="none" stroke-linecap="round"/>
 ${[0,1,2,3].map(i=>`<path d="M${560+i*14} 860 l${-10+i*10} 60" stroke="#4a5446" stroke-width="9" stroke-linecap="round"/><path d="M${1360-i*14} 860 l${10-i*10} 60" stroke="#4a5446" stroke-width="9" stroke-linecap="round"/>`).join('')}
 <ellipse cx="960" cy="380" rx="170" ry="150" fill="#2a2a18"/>
 ${v?`<path d="M890 560 C900 640 1020 640 1030 560 C1020 520 900 520 890 560Z" fill="#8a9585"/><path d="M905 590 Q960 640 1015 590" stroke="#2a0a0a" stroke-width="7" fill="none"/><path d="M915 594 Q960 626 1005 594" stroke="#c8a8a0" stroke-width="2" fill="none"/>`:''}
 <g>${strands(v?820:960,260,v?200:360,820,v?40:80,461,1,50)}${v?strands(1100,260,200,820,40,462,1,50):''}</g>
 ${drops(960,900,500,14,463)}${night(.25)}`};

/* ---------- 47: long arm across the dark room toward the cradle ---------- */
S[47]=()=>`<rect width="${W}" height="${H}" fill="#060810"/>
 <rect x="0" y="800" width="${W}" height="280" fill="#0c0a0a"/>${besik(1600,900,1.3)}
 <path d="M-40 520 C300 500 600 480 900 520 C1100 545 1250 600 1380 660" stroke="#3a4236" stroke-width="34" fill="none" stroke-linecap="round"/>
 <path d="M880 518 C890 500 920 500 930 520" stroke="#2a3026" stroke-width="10" fill="none"/>
 ${[0,1,2,3,4].map(i=>`<path d="M1380 660 C${1420+i*10} ${640+i*10} ${1450+i*14} ${650+i*16} ${1480+i*16} ${676+i*14}" stroke="#4a5446" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}
 ${strands(-20,300,200,500,30,471,.8,40)}${night(.35)}<circle cx="1600" cy="700" r="400" fill="#7d96c8" opacity=".08" filter="url(#b40)"/>`;

/* ---------- 48: baby in the cradle ---------- */
S[48]=()=>{const l=qp('l',1),cry=qp('cry',0),day=qp('day',0);return `<rect width="${W}" height="${H}" fill="#3a1414"/>
 <path d="M-50 1100 C0 500 400 250 960 240 C1520 250 1920 500 1970 1100Z" fill="#a01e1e"/>
 <path d="M200 1100 C240 600 560 380 960 370 C1360 380 1680 600 1720 1100" stroke="#e0b040" stroke-width="10" fill="none" stroke-dasharray="30 14"/>
 <path d="M520 1100 C520 760 700 560 960 550 C1220 560 1400 760 1400 1100Z" fill="#f0ece4"/>
 <ellipse cx="960" cy="640" rx="170" ry="180" fill="#e6b28a"/><path d="M800 600 C800 470 1120 470 1120 600 C1080 520 840 520 800 600Z" fill="#f0ece4"/>
 ${cry?`<path d="M890 610 q30 -14 50 4 M980 614 q20 -18 50 -4" stroke="#5a2a1a" stroke-width="6" fill="none"/><ellipse cx="960" cy="720" rx="40" ry="30" fill="#5a1a1a"/>`:
 `<path d="M890 626 q25 12 50 0 M980 626 q25 12 50 0" stroke="#5a2a1a" stroke-width="5" fill="none"/><path d="M940 712 q20 10 40 0" stroke="#a05a4a" stroke-width="5" fill="none"/>`}
 <circle cx="880" cy="680" r="30" fill="#f08a7a" opacity=".3"/><circle cx="1040" cy="680" r="30" fill="#f08a7a" opacity=".3"/>
 ${day?'':night(.72-.4*l)}${l>0&&!day?`<circle cx="400" cy="500" r="500" fill="#ff9a3a" opacity="${.18*l}" filter="url(#b40)"/>`:''}`};

/* ---------- 49: hand on the blanket ---------- */
S[49]=()=>{const t=qp('t','old'),m=qp('m',0),old=t=='old';return `<rect width="${W}" height="${H}" fill="${old?'#5a1e20':'#3a4258'}"/>
 ${old?[...Array(8)].map((_,i)=>`<path d="M${i*260} 1080 l120 -1080" stroke="#e0b040" stroke-width="5" opacity=".35"/>`).join(''):[...Array(6)].map((_,i)=>`<path d="M0 ${i*200} C600 ${i*200+60} 1300 ${i*200-40} 1920 ${i*200+20}" stroke="#000" stroke-opacity=".15" stroke-width="40" fill="none"/>`).join('')}
 <path d="M-40 700 C300 640 600 620 780 620 L780 800 C600 800 300 820 -40 840Z" fill="${old?'#ece6da':'#2a3044'}"/>
 <path d="M760 610 C860 590 960 600 1020 640 C1050 680 1040 760 1000 790 C930 820 840 810 770 800Z" fill="#c99a72"/>
 ${[0,1,2,3].map(i=>{const lift=m||i==1?1:0;return `<path d="M${990-i*4} ${650+i*40} C${1060+i*6} ${640+i*40-lift*40} ${1120} ${640+i*44-lift*90} ${1170-i*20} ${636+i*46-lift*120}" stroke="#c99a72" stroke-width="${30-i*2}" fill="none" stroke-linecap="round"/>`}).join('')}
 <path d="M790 780 C830 820 900 830 960 810" stroke="#c99a72" stroke-width="30" fill="none" stroke-linecap="round"/>
 ${night(.5)}<rect width="${W}" height="${H}" fill="#7d96c8" opacity=".05"/>`};

/* ---------- 50: needle strike ---------- */
S[50]=()=>`<defs><radialGradient id="fl50" cx="55%" cy="45%" r="55%"><stop offset="0" stop-color="#ffffff"/><stop offset=".15" stop-color="#e6f0ff" stop-opacity=".9"/><stop offset=".5" stop-color="#7d96c8" stop-opacity=".35"/><stop offset="1" stop-color="#05070e" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#05070e"/>
 <path d="M900 -50 C1100 200 1300 380 1980 420 L1980 1100 L1300 1100 C1100 800 1000 500 860 -50Z" fill="#3e463a"/>${strands(1500,-20,800,1100,60,501,.9,90)}
 <rect width="${W}" height="${H}" fill="url(#fl50)"/>
 ${[...Array(16)].map((_,i)=>{const a=i/16*6.28;return `<path d="M${1056+Math.cos(a)*80} ${486+Math.sin(a)*80} L${1056+Math.cos(a)*(380+(i%3)*160)} ${486+Math.sin(a)*(380+(i%3)*160)}" stroke="#eef4ff" stroke-width="${3+(i%2)*3}" opacity=".7"/>`}).join('')}
 <g transform="translate(600 820) rotate(-40)"><path d="M-80 0 C-80 -70 80 -70 80 0 L100 400 L-100 400Z" fill="#c99a72"/>${[0,1,2].map(i=>`<path d="M${-50+i*36} -40 C${-50+i*36} -100 ${-30+i*30} -140 ${-10+i*20} -160" stroke="#c99a72" stroke-width="30" stroke-linecap="round" fill="none"/>`).join('')}
 <path d="M-20 -160 L60 -620" stroke="#f4f8ff" stroke-width="8"/></g>${night(.1)}`;

/* ---------- 51: the small thing in the corner ---------- */
S[51]=()=>{const lit=qp('lit',0);return `<path d="M0 0 L1100 180 L1100 960 L0 1080Z" fill="#9a8c72"/><path d="M1920 0 L1100 180 L1100 960 L1920 1080Z" fill="#a89a80"/>
 <path d="M0 1080 L1100 960 L1920 1080Z" fill="#3a2a1c"/>
 <g transform="translate(1100 960)"><path d="M-230 0 C-240 -120 -200 -230 -100 -270 C-20 -300 60 -290 120 -250 C200 -190 230 -100 220 0Z" fill="#20261c"/>
 ${strands(-10,-280,300,300,70,511,1,30)}<path d="M-180 -40 C-230 -10 -260 10 -280 0" stroke="#3a4236" stroke-width="16" stroke-linecap="round" fill="none"/>
 ${[0,1,2].map(i=>`<path d="M-280 0 l-30 ${-10+i*12}" stroke="#4a5446" stroke-width="5" stroke-linecap="round"/>`).join('')}
 <g transform="translate(160 -150) rotate(55)"><path d="M0 -70 L3 60 L0 70 L-3 60Z" fill="#f4f8ff"/><circle r="30" fill="#fff" opacity=".5" filter="url(#b6)"/></g>
 ${[...Array(6)].map((_,i)=>`<path d="M${-260+i*6} ${-200+i*40} q-20 10 0 20" stroke="#cfd8e8" stroke-width="2" fill="none" opacity=".35"/>`).join('')}</g>
 ${drops(1100,940,300,8,512)}${lit?`<circle cx="200" cy="500" r="700" fill="#ff9a3a" opacity=".22" filter="url(#b40)"/>${night(.35)}`:night(.7)}`};

/* ---------- 52: Kulpash Apa in the doorway with a lantern ---------- */
S[52]=()=>{const open=qp('open',0);return `<rect width="${W}" height="${H}" fill="#2a2018"/>
 <rect x="700" y="120" width="520" height="900" fill="#05080f"/>${stars(40,52,800).replace(/cx="(\d+)/g,(m,x)=>`cx="${700+(+x)%520}`)}
 <path d="M700 120 L700 1020 ${open?'L540 1060 L540 80Z':'L620 1040 L620 100Z'}" fill="#4a2e1a"/>
 <rect x="690" y="110" width="540" height="20" fill="#3a2414"/>
 <g transform="translate(960 1020)"><path d="M-110 0 C-120 -250 -100 -480 -40 -540 C0 -560 40 -560 80 -540 C120 -480 130 -250 120 0Z" fill="#141018"/>
 <ellipse cx="20" cy="-600" rx="62" ry="74" fill="#efece6"/><ellipse cx="20" cy="-590" rx="40" ry="50" fill="#8a6a54"/>
 <path d="M60 -420 C120 -380 160 -330 180 -300" stroke="#141018" stroke-width="40" stroke-linecap="round" fill="none"/>
 <g transform="translate(190 -250)"><path d="M0 -60 v18" stroke="#333" stroke-width="4"/><rect x="-24" y="-42" width="48" height="64" rx="8" fill="#ffd28a"/><path d="M-24 -42 h48 M-24 22 h48" stroke="#4a3a2a" stroke-width="6"/>
 <circle r="320" fill="url(#fireglow)" opacity=".8"/></g>
 <path d="M-90 -380 C-140 -300 -150 -200 -140 -100" stroke="#3a2414" stroke-width="10" fill="none"/></g>
 <circle cx="1150" cy="770" r="700" fill="#ff9a3a" opacity=".16" filter="url(#b40)"/>${night(.4)}`};

/* ---------- 53: the wooden trunk ---------- */
S[53]=()=>{const v=qp('v','lock');const lid=v=='lock'?`<path d="M460 520 C460 420 1460 420 1460 520 L1460 560 L460 560Z" fill="#7a3a1e"/>`:
 `<path d="M470 520 L1450 520 L1410 230 L510 230Z" fill="#6a2e16"/><path d="M520 260 L1400 260 L1430 500 L490 500Z" fill="#4a1e10"/>`;
 return `<rect width="${W}" height="${H}" fill="#2a1e16"/><rect y="880" width="${W}" height="200" fill="#1a120c"/>
 <path d="M460 560 L1460 560 L1460 900 L460 900Z" fill="#8a4422"/>
 ${[600,960,1320].map(x=>`<path d="M${x-80} 600 h160 v260 h-160Z" fill="none" stroke="#e0b040" stroke-width="6"/><path d="M${x} 640 c30 30 30 70 0 100 c-30 -30 -30 -70 0 -100Z" fill="#e0b040" opacity=".8"/>`).join('')}
 ${lid}<path d="M460 560 L1460 560" stroke="#c09040" stroke-width="10"/>
 ${v=='lock'?`<rect x="920" y="560" width="80" height="90" rx="10" fill="#b08a3a"/><path d="M935 560 C935 510 985 510 985 560" stroke="#8a6a2a" stroke-width="12" fill="none"/><circle cx="960" cy="605" r="10" fill="#2a1a0a"/>
  <path d="M1180 556 C1200 580 1230 590 1260 586" stroke="#b01e1e" stroke-width="14" fill="none"/>`:''}
 ${v=='open'?`<path d="M640 560 C700 470 900 450 1000 470 C1100 450 1250 480 1280 560Z" fill="#b01e1e"/><path d="M820 480 C900 500 980 500 1060 470" stroke="#e0b040" stroke-width="5" fill="none"/>`:''}
 ${v=='cloth'||v=='empty'?`<path d="M440 640 C600 560 900 540 1000 560 C1200 540 1400 580 1500 660 C1300 720 700 730 440 640Z" fill="#b01e1e"/><path d="M560 620 C800 590 1100 590 1400 640" stroke="#e0b040" stroke-width="4" fill="none" stroke-dasharray="16 10"/>
  ${v=='cloth'?`<g transform="translate(980 625) rotate(-80)"><path d="M0 -110 L3 90 L0 104 L-3 90Z" fill="#f0f4fa"/><ellipse cx="0" cy="-96" rx="4" ry="9" fill="none" stroke="#f0f4fa" stroke-width="2.5"/><circle r="40" fill="#fff" opacity=".35" filter="url(#b6)"/></g>`:''}`:''}
 <circle cx="300" cy="300" r="700" fill="#ffd090" opacity=".1" filter="url(#b40)"/>${night(.25)}`};

/* ---------- 54: old Aigerim on a low bed, trunk beside ---------- */
S[54]=()=>{const e=qp('e',0);return `<rect width="${W}" height="${H}" fill="#cbb896"/><rect y="820" width="${W}" height="260" fill="#5a3e28"/>
 <rect x="1280" y="200" width="300" height="300" fill="#e8f0f6"/><path d="M1430 200 v300 M1280 350 h300" stroke="#5a3e28" stroke-width="12"/><rect x="1270" y="190" width="320" height="320" fill="none" stroke="#5a3e28" stroke-width="14"/>
 <path d="M1280 200 L1580 200 L1900 1080 L900 1080Z" fill="#fff6d8" opacity=".14"/>
 <path d="M160 760 L1100 760 L1100 820 L160 820Z" fill="#4a2e1a"/><path d="M180 700 C400 660 900 660 1080 700 L1100 770 L160 770Z" fill="#3a5a7a"/>
 ${e?'':`${seated(520,760,1.05,'#4a3a5a','#c09a80','none',{kimeshek:true,wrinkle:true,legs:'#3a5a7a'})}`}
 <g transform="translate(1340 820) scale(.42)"><path d="M460 560 L1460 560 L1460 900 L460 900Z" fill="#8a4422" transform="translate(-960 -900)"/><path d="M460 520 C460 420 1460 420 1460 520 L1460 560 L460 560Z" fill="#7a3a1e" transform="translate(-960 -900)"/>
 ${[600,960,1320].map(x=>`<path d="M${x-80-960} -300 h160 v260 h-160Z" fill="none" stroke="#e0b040" stroke-width="8"/>`).join('')}<rect x="-40" y="-340" width="80" height="90" rx="10" fill="#b08a3a"/></g>
 ${e?`<path d="M300 690 C500 680 800 680 1000 690" stroke="#e6e0d6" stroke-width="16" fill="none"/>`:''}`};

/* ---------- 55: modern Almaty apartment at night ---------- */
S[55]=()=>`<defs><linearGradient id="c55" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050816"/><stop offset="1" stop-color="#1a2246"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="#0a0e1c"/>
 <rect x="980" y="120" width="820" height="640" fill="url(#c55)"/>
 <path d="M980 520 L1120 380 L1260 460 L1420 300 L1560 420 L1700 340 L1800 400 L1800 600 L980 600Z" fill="#141c38"/><path d="M1420 300 L1460 340 L1380 340Z" fill="#dfe6f4" opacity=".6"/>
 ${[...Array(60)].map((_,i)=>{const r=rng(550+i);return `<rect x="${P(990+r()*800)}" y="${P(600+r()*150)}" width="${P(6+r()*8)}" height="${P(4+r()*6)}" fill="${r()<.7?'#ffc870':'#bcd6ff'}" opacity="${P(.4+r()*.6)}"/>`}).join('')}
 ${[...Array(5)].map((_,i)=>`<rect x="${1000+i*170}" y="${560-i%3*60}" width="120" height="${200+i%3*60}" fill="#080c1a"/>`).join('')}
 <path d="M1390 120 v640 M980 440 h820" stroke="#05070e" stroke-width="14"/><rect x="970" y="110" width="840" height="660" fill="none" stroke="#05070e" stroke-width="18"/>
 <path d="M940 100 L980 100 L1000 800 L930 800Z" fill="#1a2036"/>
 <path d="M80 760 L1200 760 L1200 860 L80 860Z" fill="#1c2236"/><path d="M100 700 C400 660 900 660 1180 700 L1200 780 L80 780Z" fill="#3a4466"/>
 <ellipse cx="250" cy="700" rx="140" ry="44" fill="#8a96b0"/><circle cx="270" cy="676" r="40" fill="#d8ae8a"/><path d="M226 676 C226 630 310 630 316 676 C300 650 240 650 226 676Z" fill="#1a120e"/>
 <path d="M280 676 q-6 6 -12 0" stroke="#3a2a20" stroke-width="2" fill="none"/>
 <rect x="1240" y="780" width="160" height="120" fill="#120e0c"/><rect x="1290" y="770" width="60" height="12" rx="3" fill="#bcd6ff"/><circle cx="1320" cy="776" r="120" fill="#9ec4ff" opacity=".18" filter="url(#b20)"/>
 ${night(.25)}`;

/* ---------- 56: the figure in the corner (modern) ---------- */
S[56]=()=>`<path d="M0 0 L1000 140 L1000 980 L0 1080Z" fill="#101628"/><path d="M1920 0 L1000 140 L1000 980 L1920 1080Z" fill="#0c1222"/>
 <path d="M1200 220 L1700 160 L1700 700 L1200 660Z" fill="#9ec4ff" opacity=".07"/>
 <g transform="translate(1000 980)"><path d="M-50 0 C-70 -300 -64 -560 -40 -660 L40 -660 C64 -560 70 -300 50 0Z" fill="#2c3228"/>
 <ellipse cx="0" cy="-710" rx="44" ry="56" fill="#1a1e16"/>
 <path d="M-40 -620 C-60 -560 -70 -500 -66 -420 M40 -620 C60 -560 70 -500 66 -420" stroke="#2c3228" stroke-width="20" fill="none" stroke-linecap="round"/>
 ${strands(0,-760,96,700,60,561,.85,20)}</g>
 <path d="M0 1080 L1000 980 L1920 1080Z" fill="#06080f"/>${night(.35)}`;

/* ---------- 57: cemetery, two small graves ---------- */
S[57]=()=>`<defs><linearGradient id="s57" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2f52"/><stop offset=".7" stop-color="#b87060"/><stop offset="1" stop-color="#e6a070"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#s57)"/><path d="${ridge(700,[[10,.004]],57)}" fill="#3a2a3a"/>
 <path d="M200 700 L200 560 C200 500 330 480 360 560 L360 700Z M1500 700 L1500 600 L1530 560 L1560 600 L1560 700Z" fill="#2a1e2a"/>
 <path d="M0 1080 L0 780 C600 760 1300 790 1920 770 L1920 1080Z" fill="#241826"/>
 <g fill="#4a3a44"><path d="M800 860 L800 700 C800 670 840 660 850 690 L850 860Z"/><path d="M1080 860 L1080 720 C1080 692 1120 684 1130 710 L1130 860Z"/></g>
 <path d="M760 860 L890 860 M1040 860 L1170 860" stroke="#2a1e2a" stroke-width="10"/>
 ${grass(160,57,920,90,'#1a1018')}<path d="M300 160 a40 40 0 1 0 30 -60 a30 30 0 1 1 -30 60Z" fill="#f0e0c0" opacity=".8"/>`;

/* ---------- 58: dog at the edge of the reeds ---------- */
S[58]=()=>{const dawn=qp('t','night')=='dawn';return `<defs><linearGradient id="s58" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dawn?'#5a6a96':'#02040c'}"/><stop offset="1" stop-color="${dawn?'#e8b898':'#1d2d50'}"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#s58)"/>${dawn?'':stars(100,58,400)+moon(1500,170,40)}
 <rect y="560" width="${W}" height="520" fill="${dawn?'#8a90a8':'#0f1c3a'}"/>${mist(580,540,760,10,dawn?.2:.12)}
 ${reeds(0,700,800,320,60,581,dawn?'#3a3a30':'#060a14')}${reeds(1240,1920,800,320,60,582,dawn?'#3a3a30':'#060a14')}
 <path d="M0 1080 L0 860 C600 830 1300 840 1920 850 L1920 1080Z" fill="${dawn?'#4a4030':'#05070e'}"/>
 <g transform="translate(960 900) scale(2.2)" fill="${dawn?'#8a8478':'#cfcabe'}"><path d="M-56 0 C-66 -50 -56 -90 -24 -110 C0 -120 30 -112 42 -90 C56 -60 60 -20 56 0Z"/>
 <path d="M-26 -104 C-30 -124 -26 -140 -10 -150 L14 -150 C28 -140 30 -122 26 -104Z"/><ellipse cx="0" cy="-160" rx="30" ry="26"/>
 <path d="M-26 -172 C-44 -170 -50 -150 -44 -130 C-36 -140 -30 -152 -22 -160Z M26 -172 C44 -170 50 -150 44 -130 C36 -140 30 -152 22 -160Z" fill="${dawn?'#6a6458':'#a8a294'}"/>
 <path d="M-22 -112 C-8 -104 8 -104 22 -112" stroke="#1a1a1a" stroke-width="6" fill="none"/>
 <path d="M54 -4 C90 0 120 -4 140 -16" stroke="${dawn?'#8a8478':'#cfcabe'}" stroke-width="14" fill="none" stroke-linecap="round"/></g>
 ${dawn?'':night(.25)}`};
