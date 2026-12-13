/* ================= ZHALMAUYZ KEMPIR scenes (60+) ================= */
function snow(n,seed,op=1,wind=.35,big=1){const r=rng(seed);let s='';for(let i=0;i<n;i++){const x=r()*W,y=r()*H,l=(4+r()*16)*big,w=(1+r()*2.6)*big;
 s+=`<path d="M${P(x)} ${P(y)} l${P(l*wind*3)} ${P(l)}" stroke="#eef3ff" stroke-width="${P(w)}" stroke-linecap="round" opacity="${P(op*(.25+r()*.75))}"/>`}return s}
function blizzard(seed,op=.18){const r=rng(seed);let s='';for(let i=0;i<9;i++){const y=r()*H;
 s+=`<path d="M-200 ${P(y)} C400 ${P(y+80)} 1200 ${P(y-60)} 2100 ${P(y+120)}" stroke="#cfdaf0" stroke-width="${P(30+r()*90)}" fill="none" opacity="${P(op*(.4+r()*.6))}" filter="url(#b20)"/>`}return s}
/* yurt exterior: centre x, ground y, scale */
function yurt(x,y,s,doorLit=1){return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-420 0 L-420 -210 C-380 -380 -160 -470 0 -478 C160 -470 380 -380 420 -210 L420 0Z" fill="#5c5a62"/>
 <path d="M-420 -210 C-380 -380 -160 -470 0 -478 C160 -470 380 -380 420 -210" fill="none" stroke="#e8eef8" stroke-width="10" opacity=".55"/>
 <path d="M-420 -210 C-380 -380 -160 -470 0 -478 C-80 -440 -300 -330 -420 -210Z" fill="#7d7b86" opacity=".5"/>
 <path d="M-420 -200 L420 -200 M-420 -120 L420 -120" stroke="#2a2420" stroke-width="12"/><path d="M-420 -205 L420 -205" stroke="#a02a1e" stroke-width="5"/>
 ${[...Array(9)].map((_,i)=>`<path d="M${-380+i*95} -205 C${-330+i*80} -330 ${-120+i*30} -440 0 -470" stroke="#2a2420" stroke-width="3" fill="none" opacity=".35"/>`).join('')}
 <path d="M-60 -478 C-40 -500 40 -500 60 -478Z" fill="#2a2420"/><path d="M-6 -500 C-20 -560 20 -600 -4 -660" stroke="#9aa4b8" stroke-width="16" fill="none" opacity=".25" filter="url(#b6)"/>
 <path d="M-420 0 C-200 20 200 20 420 0 L420 -30 C200 -10 -200 -10 -420 -30Z" fill="#e8eef8" opacity=".9"/>
 ${doorLit?`<rect x="-80" y="-230" width="160" height="230" fill="#ffb04a"/><rect x="-80" y="-230" width="160" height="230" fill="url(#door60)"/>`:`<rect x="-80" y="-230" width="160" height="230" fill="#120c08"/>`}
 <path d="M-92 -242 L92 -242 L92 0 M-92 -242 L-92 0" stroke="#3a2414" stroke-width="16" fill="none"/></g>`}
/* hunched old woman silhouette in a doorway (back-lit) */
function crone(x,y,s,fill='#0a0706',rim='#ffc070'){return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-56 0 C-66 -60 -64 -120 -40 -160 C-30 -178 -10 -190 10 -186 C40 -180 58 -150 62 -110 C66 -60 64 -20 60 0Z" fill="${fill}"/>
 <ellipse cx="-8" cy="-200" rx="30" ry="34" fill="${fill}"/><path d="M-40 -214 C-44 -250 30 -252 26 -210 C20 -228 -30 -232 -40 -214Z" fill="${fill}"/>
 <path d="M-40 -150 C-70 -120 -84 -80 -86 -40" stroke="${fill}" stroke-width="16" stroke-linecap="round" fill="none"/>
 <path d="M-86 -40 L-92 20" stroke="#3a2a1a" stroke-width="6"/>
 <path d="M-38 -230 C-46 -200 -60 -170 -56 -120 M62 -110 C66 -60 64 -20 60 0" stroke="${rim}" stroke-width="3" fill="none" opacity=".8"/></g>`}

/* ---------- 60: HOOK — the yurt in the blizzard, the shadow has seven heads ---------- */
S[60]=()=>{const sh=qp('sh',1),kids=qp('kids',1);
 const head=(x,y,r,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${r}" ry="${r*1.15}"/><path d="M${-r*.9} ${-r*.4} C${-r*1.1} ${-r*1.8} ${r*1.1} ${-r*1.8} ${r*.9} ${-r*.4}Z"/></g>`;
 const shadow=`<g fill="#070914" opacity=".85" filter="url(#b2)">
  <path d="M895 800 C885 830 880 860 875 900 L995 900 C990 860 985 830 975 800Z"/>
  ${[[-430,925,-52,40],[-290,960,-32,44],[-145,985,-14,48],[0,995,0,60],[145,985,14,48],[290,960,32,44],[430,925,52,40]].map(([dx,yy,rot,r],i)=>
   `<path d="M935 880 C${935+dx*.25} 920 ${935+dx*.7} ${yy+20} ${935+dx} ${yy}" stroke="#070914" stroke-width="${i==3?60:34}" fill="none" stroke-linecap="round"/>${head(935+dx,yy+r*.4,r,rot+180)}`).join('')}</g>`;
 return `<defs><linearGradient id="sk60" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070f"/><stop offset=".6" stop-color="#1a2440"/><stop offset="1" stop-color="#2c3858"/></linearGradient>
 <linearGradient id="door60" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".5"/><stop offset="1" stop-color="#ffe0a0" stop-opacity=".3"/></linearGradient>
 <linearGradient id="sn60" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a96b8"/><stop offset="1" stop-color="#c8d2e8"/></linearGradient>
 <radialGradient id="spill60" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#ffb04a" stop-opacity=".75"/><stop offset=".5" stop-color="#ff8a2a" stop-opacity=".25"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sk60)"/>${blizzard(60,.12)}
 <path d="${ridge(700,[[12,.003],[6,.01]],60)}" fill="#3a4666"/>
 <path d="M0 1080 L0 760 C500 740 1400 750 1920 770 L1920 1080Z" fill="url(#sn60)"/>
 ${yurt(935,800,.9)}
 <path d="M863 800 L1007 800 L1400 1080 L470 1080Z" fill="url(#spill60)"/>
 ${sh?shadow:''}
 ${crone(935,798,.95)}
 <circle cx="935" cy="690" r="240" fill="#ffb04a" opacity=".22" filter="url(#b40)"/>
 ${kids?`<g transform="translate(1560 1100) scale(1.6)" fill="#06070c"><path d="M-130 0 C-136 -110 -120 -190 -84 -220 C-60 -236 -30 -232 -20 -200 C-10 -150 -10 -60 -14 0Z"/>
  <ellipse cx="-74" cy="-250" rx="34" ry="36"/><path d="M-112 -262 C-110 -300 -36 -304 -36 -262 L-30 -230 L-118 -230Z"/>
  <path d="M10 0 C6 -80 14 -140 44 -160 C64 -170 84 -164 92 -140 C100 -100 100 -50 96 0Z"/><ellipse cx="64" cy="-186" rx="28" ry="30"/><path d="M30 -196 C30 -230 98 -232 98 -196 L104 -170 L24 -170Z"/>
  <path d="M-20 -150 C0 -140 20 -130 30 -120" stroke="#06070c" stroke-width="14" fill="none"/></g>`:''}
 ${snow(420,61,.85,.45)}${snow(60,62,.9,.5,2.6)}`};

/* ---------- 61: her face — kind grandmother (v=0) / the smile opens (v=1) ---------- */
S[61]=()=>{const v=qp('v',0),m=v==1;
 const eye=(x,fl)=>m?`<path d="M${x-48} 470 C${x-20} 436 ${x+20} 436 ${x+48} 470 C${x+20} 500 ${x-20} 500 ${x-48} 470Z" fill="#dfe6e8"/>
  <path d="M${x-48} 470 C${x-20} 500 ${x+20} 500 ${x+48} 470" stroke="#8a2a24" stroke-width="5" fill="none"/>
  <circle cx="${x}" cy="468" r="7" fill="#9aa4a8"/><circle cx="${x}" cy="468" r="3" fill="#20262a"/><circle cx="${x}" cy="468" r="26" fill="#eef4f6" opacity=".35" filter="url(#b6)"/>
  <path d="M${x-48} 470 C${x-20} 436 ${x+20} 436 ${x+48} 470" stroke="#1a0e0a" stroke-width="7" fill="none"/>`:
  `<path d="M${x-44} 474 Q${x} 446 ${x+44} 474" stroke="#1a0e0a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x-40} 480 Q${x} 462 ${x+40} 480" stroke="#7a4a36" stroke-width="3" fill="none"/>`;
 const crow=(x,fl)=>[0,1,2].map(i=>`<path d="M${x+fl*52} ${462+i*12} l${fl*26} ${-8+i*10}" stroke="#6a3e2c" stroke-width="3" fill="none"/>`).join('');
 const teeth=m?[...Array(14)].map((_,i)=>{const x=800+i*23,len=(i%3==1?120:96)-Math.abs(i-6.5)*4;return `<path d="M${x} 640 L${x+20} 640 L${x+13} ${640+len} L${x+7} ${640+len}Z" fill="url(#iron61)" stroke="#20242a" stroke-width="2"/>`}).join('')
  +[...Array(12)].map((_,i)=>{const x=814+i*25,len=70-Math.abs(i-5.5)*4;return `<path d="M${x} 778 L${x+20} 778 L${x+12} ${778-len} L${x+8} ${778-len}Z" fill="url(#iron61)" stroke="#20242a" stroke-width="2"/>`}).join(''):'';
 return `<defs><radialGradient id="bg61" cx="50%" cy="100%" r="90%"><stop offset="0" stop-color="#4a1a0e"/><stop offset=".6" stop-color="#140806"/><stop offset="1" stop-color="#040202"/></radialGradient>
 <radialGradient id="sk61" cx="50%" cy="85%" r="75%"><stop offset="0" stop-color="#e0a070"/><stop offset=".55" stop-color="#9a5e40"/><stop offset="1" stop-color="#3a2018"/></radialGradient>
 <linearGradient id="iron61" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8dde4"/><stop offset=".5" stop-color="#7a828c"/><stop offset=".85" stop-color="#5a3a28"/><stop offset="1" stop-color="#3a2a20"/></linearGradient>
 <linearGradient id="km61" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfc8bc"/><stop offset="1" stop-color="#f2e6d0"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg61)"/>
 ${[...Array(12)].map((_,i)=>`<path d="M${i*180-200} 0 L${i*180+300} 700 M${i*180+300} 0 L${i*180-200} 700" stroke="#2a140c" stroke-width="10" opacity=".6"/>`).join('')}
 <path d="M520 1080 C540 800 640 700 960 690 C1280 700 1380 800 1400 1080Z" fill="#3a2430"/>
 <path d="M640 640 C600 400 700 140 960 130 C1220 140 1320 400 1280 640 C1270 820 1160 940 960 960 C760 940 650 820 640 640Z" fill="url(#km61)"/>
 <path d="M760 420 C750 300 840 230 960 228 C1080 230 1170 300 1160 420 C1170 560 1150 700 1090 780 C1050 830 1000 850 960 850 C920 850 870 830 830 780 C770 700 750 560 760 420Z" fill="url(#sk61)"/>
 <path d="M790 330 q170 -40 340 0 M800 365 q160 -30 320 0 M812 398 q148 -22 296 0" stroke="#5a3424" stroke-width="3" fill="none" opacity=".8"/>
 <path d="M846 432 Q900 404 950 428 M970 428 Q1020 404 1074 432" stroke="#d8d0c4" stroke-width="9" fill="none" stroke-linecap="round"/>
 ${eye(898,-1)}${eye(1022,1)}${crow(898,-1)}${crow(1022,1)}
 <path d="M850 510 q48 26 96 0 M974 510 q48 26 96 0" stroke="#5a3424" stroke-width="3" fill="none"/>
 <path d="M960 470 C952 530 930 580 936 600 C944 618 980 618 988 604" stroke="#3a2018" stroke-width="5" fill="none"/><path d="M960 470 C964 520 972 560 984 590" stroke="#e8b080" stroke-width="3" fill="none" opacity=".6"/>
 <path d="M870 600 C840 640 830 690 846 740 M1050 600 C1080 640 1090 690 1074 740" stroke="#5a3424" stroke-width="4" fill="none"/>
 ${m?`<path d="M780 640 C820 610 900 620 960 632 C1020 620 1100 610 1140 640 C1120 740 1060 800 960 806 C860 800 800 740 780 640Z" fill="#100404"/>${teeth}
  <path d="M780 640 C820 610 900 620 960 632 C1020 620 1100 610 1140 640" stroke="#6a2a22" stroke-width="8" fill="none"/>
  <path d="M800 690 C820 760 880 806 960 806 C1040 806 1100 760 1120 690" stroke="#6a2a22" stroke-width="6" fill="none"/>`:
  `<path d="M880 660 C920 690 1000 690 1040 660" stroke="#5a2a22" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M890 676 C930 700 990 700 1030 676" stroke="#c07a5a" stroke-width="3" fill="none"/>`}
 <path d="M790 760 C830 840 890 880 960 886 C1030 880 1090 840 1130 760" stroke="#2a1410" stroke-width="3" fill="none" opacity=".5"/>
 ${m?`<g>${[0,1,2,3].map(i=>`<path d="M${600+i*36} 1080 C${610+i*34} 1000 ${630+i*30} 930 ${660+i*22} 880" stroke="#8a5a40" stroke-width="30" stroke-linecap="round" fill="none"/>
  <path d="M${660+i*22} 880 C${670+i*20} 830 ${690+i*16} 790 ${712+i*10} 760" stroke="url(#iron61)" stroke-width="12" stroke-linecap="round" fill="none"/>`).join('')}
  ${[0,1,2,3].map(i=>`<path d="M${1320-i*36} 1080 C${1310-i*34} 1000 ${1290-i*30} 930 ${1260-i*22} 880" stroke="#8a5a40" stroke-width="30" stroke-linecap="round" fill="none"/>
  <path d="M${1260-i*22} 880 C${1250-i*20} 830 ${1230-i*16} 790 ${1208-i*10} 760" stroke="url(#iron61)" stroke-width="12" stroke-linecap="round" fill="none"/>`).join('')}</g>`:''}
 <rect width="${W}" height="${H}" fill="#ff6a1a" opacity="${m?.08:.04}"/>`};

/* ---------- 62: true form — seven heads in the dark yurt ---------- */
S[62]=()=>{const hd=(x,y,s,rot,main)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  ${main?'':[...Array(16)].map((_,i)=>`<path d="M${-50+i*6.6} -110 C${-70+i*9} -40 ${-80+i*10} 40 ${-90+i*12} ${110+i%3*20}" stroke="#8a8a86" stroke-width="3" fill="none" opacity=".8"/>`).join('')}
  <path d="M-56 -20 C-68 -90 -40 -130 0 -132 C40 -130 68 -90 56 -20 C52 40 30 96 0 100 C-30 96 -52 40 -56 -20Z" fill="url(#skin62)"/>
  ${main?`<path d="M-62 -40 C-80 -120 -30 -160 0 -160 C40 -160 84 -120 62 -40 C54 -90 30 -118 0 -120 C-30 -118 -54 -90 -62 -40Z" fill="#c8c4bc"/>`:`<path d="M-50 -100 C-30 -130 30 -130 50 -100 C30 -112 -30 -112 -50 -100Z" fill="#6a6a66"/>`}
  ${[0,1].map(k=>`<path d="M${k?12:-52} -40 C${k?24:-42} -58 ${k?44:-22} -58 ${k?52:-12} -40 C${k?44:-22} -28 ${k?24:-42} -28 ${k?12:-52} -40Z" fill="#f2f8f8"/><circle cx="${k?32:-32}" cy="-40" r="3" fill="#000"/><circle cx="${k?32:-32}" cy="-40" r="20" fill="#e8f6ff" opacity=".5" filter="url(#b6)"/>
   <path d="M${k?8:-56} -54 L${k?54:-10} ${k?-46:-62}" stroke="#1a0e0a" stroke-width="6"/>`).join('')}
  <path d="M-44 14 C-20 0 20 0 44 14 C40 80 -40 80 -44 14Z" fill="#100404"/>
  ${[...Array(8)].map((_,i)=>`<path d="M${-38+i*10} 10 l5 ${main?40:32} l5 ${main?-40:-32}" fill="url(#iron62)"/>`).join('')}
  ${[...Array(7)].map((_,i)=>`<path d="M${-32+i*10} 70 l5 -22 l5 22" fill="url(#iron62)"/>`).join('')}
  <path d="M-30 -74 q30 -10 60 0 M-20 -6 q20 6 40 0" stroke="#2a1a14" stroke-width="4" fill="none"/></g>`;
 const necks=[[-560,330,-30,.95],[-400,160,-18,1],[-200,40,-6,1.05],[200,40,6,1.05],[400,160,18,1],[560,330,30,.95]];
 return `<defs><radialGradient id="bg62" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#6a1a0a"/><stop offset=".5" stop-color="#1a0806"/><stop offset="1" stop-color="#030202"/></radialGradient>
 <radialGradient id="skin62" cx="50%" cy="95%" r="85%"><stop offset="0" stop-color="#d0906a"/><stop offset=".5" stop-color="#6a5248"/><stop offset="1" stop-color="#1e1614"/></radialGradient>
 <linearGradient id="body62" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0808"/><stop offset="1" stop-color="#2a0c08"/></linearGradient>
 <linearGradient id="iron62" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0e6ee"/><stop offset=".6" stop-color="#6a727c"/><stop offset="1" stop-color="#4a2a1a"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg62)"/>
 ${[...Array(16)].map((_,i)=>`<path d="M${i*140-300} 300 L${i*140+200} 900 M${i*140+200} 300 L${i*140-300} 900" stroke="#3a1a0e" stroke-width="12" opacity=".7"/>`).join('')}
 <path d="M0 300 C500 260 1400 260 1920 300" stroke="#1a0a06" stroke-width="40" fill="none"/>
 ${[...Array(14)].map((_,i)=>`<path d="M960 -40 L${-200+i*170} 300" stroke="#1a0a06" stroke-width="16"/>`).join('')}
 <circle cx="960" cy="-40" r="140" fill="#20304a"/><circle cx="960" cy="-40" r="300" fill="#4a6aa8" opacity=".25" filter="url(#b40)"/>
 <path d="M520 1080 C500 860 560 640 700 520 C800 440 1120 440 1220 520 C1360 640 1420 860 1400 1080Z" fill="url(#body62)"/>
 ${necks.map(([dx,dy,rot,s])=>`<path d="M${960+dx*.25} 560 C${960+dx*.5} ${520+dy*.3} ${960+dx*.8} ${300+dy*.6} ${960+dx} ${200+dy}" stroke="#241612" stroke-width="${64*s}" fill="none" stroke-linecap="round"/>
  <path d="M${960+dx*.25} 560 C${960+dx*.5} ${520+dy*.3} ${960+dx*.8} ${300+dy*.6} ${960+dx} ${200+dy}" stroke="#ff7a2a" stroke-width="3" fill="none" opacity=".35" transform="translate(${dx>0?14:-14} 6)"/>`).join('')}
 ${necks.map(([dx,dy,rot,s])=>hd(960+dx,200+dy,s,rot,0)).join('')}
 ${hd(960,360,1.55,0,1)}
 <path d="M700 560 C600 640 560 760 600 900" stroke="#1a100c" stroke-width="60" fill="none" stroke-linecap="round"/><path d="M1220 560 C1320 640 1360 760 1320 900" stroke="#1a100c" stroke-width="60" fill="none" stroke-linecap="round"/>
 ${[0,1,2,3].map(i=>`<path d="M${590+i*16} 920 C${560+i*20} 990 ${540+i*26} 1040 ${520+i*34} 1080" stroke="url(#iron62)" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M${1330-i*16} 920 C${1360-i*20} 990 ${1380-i*26} 1040 ${1400-i*34} 1080" stroke="url(#iron62)" stroke-width="12" stroke-linecap="round" fill="none"/>`).join('')}
 <path d="M560 1080 C600 900 700 700 800 600 M1360 1080 C1320 900 1220 700 1120 600" stroke="#ff7a2a" stroke-width="4" fill="none" opacity=".5"/>
 <ellipse cx="960" cy="1100" rx="700" ry="160" fill="#ff5a14" opacity=".35" filter="url(#b40)"/>
 ${[...Array(40)].map((_,i)=>{const r=rng(620+i);return `<circle cx="${P(300+r()*1320)}" cy="${P(700+r()*380)}" r="${P(1.5+r()*3)}" fill="#ffb060" opacity="${P(.3+r()*.7)}"/>`}).join('')}`};

/* ---------- 63: the children in the blizzard ---------- */
function kid(x,y,s,o){const sk=o.skin||'#d2a07c';return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-150 0 C-150 -150 -110 -260 0 -270 C110 -260 150 -150 150 0Z" fill="${o.coat}"/>
 <path d="M-150 0 C-150 -150 -110 -260 0 -270" stroke="#ffb04a" stroke-width="6" fill="none" opacity=".6"/>
 <path d="M-40 -260 C-20 -230 20 -230 40 -260 L36 -200 C10 -186 -10 -186 -36 -200Z" fill="${o.scarf}"/>
 <path d="M-30 -270 L30 -270 L28 -300 L-28 -300Z" fill="${sk}"/>
 <ellipse cx="0" cy="-380" rx="88" ry="100" fill="${sk}"/>
 <path d="M-88 -380 C-88 -330 -60 -300 -30 -290" stroke="#ffb04a" stroke-width="5" fill="none" opacity=".55"/>
 ${o.hat=='tymak'?`<path d="M-110 -400 C-120 -480 -60 -520 0 -522 C60 -520 120 -480 110 -400 C80 -440 -80 -440 -110 -400Z" fill="#7a2a1e"/><path d="M-114 -410 C-130 -360 -126 -300 -100 -270 C-90 -320 -92 -370 -84 -400Z M114 -410 C130 -360 126 -300 100 -270 C90 -320 92 -370 84 -400Z" fill="#c8b8a0"/><path d="M-110 -420 C-60 -446 60 -446 110 -420 L106 -398 C60 -420 -60 -420 -106 -398Z" fill="#d8c8b0"/>`
 :`<path d="M-100 -380 C-110 -480 -40 -500 0 -500 C40 -500 110 -480 100 -380 C110 -300 100 -230 80 -200 L60 -300 C50 -420 -50 -420 -60 -300 L-80 -200 C-100 -230 -110 -300 -100 -380Z" fill="${o.scarf2}"/>`}
 ${[[-32,1],[32,-1]].map(([ex])=>`<ellipse cx="${ex}" cy="-386" rx="17" ry="${o.e=='scared'?16:12}" fill="#f2ece4"/><circle cx="${ex}" cy="-384" r="${o.e=='scared'?6:8}" fill="#1a1010"/><circle cx="${ex-3}" cy="-388" r="2.5" fill="#fff"/>`).join('')}
 <path d="M-50 ${o.e=='scared'?-418:-410} q18 -10 36 0 M14 ${o.e=='scared'?-418:-410} q18 -10 36 0" stroke="#1a0e08" stroke-width="5" fill="none"/>
 <path d="M0 -370 C-4 -350 -10 -340 -4 -336" stroke="#8a5a40" stroke-width="3" fill="none"/>
 ${o.e=='scared'?`<ellipse cx="0" cy="-318" rx="12" ry="14" fill="#3a0e0a"/>`:`<path d="M-16 -320 q16 6 32 0" stroke="#7a3a30" stroke-width="4" fill="none"/>`}
 <circle cx="-48" cy="-344" r="16" fill="#e07a6a" opacity=".35"/><circle cx="48" cy="-344" r="16" fill="#e07a6a" opacity=".35"/></g>`}
S[63]=()=>`<defs><radialGradient id="bg63" cx="85%" cy="40%" r="90%"><stop offset="0" stop-color="#6a5040"/><stop offset=".35" stop-color="#2a3450"/><stop offset="1" stop-color="#0a1020"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg63)"/>${blizzard(63,.2)}
 <circle cx="1700" cy="420" r="90" fill="#ffb04a" opacity=".6" filter="url(#b20)"/><circle cx="1700" cy="420" r="30" fill="#ffd28a"/>
 <path d="M0 1080 L0 900 C600 870 1300 880 1920 900 L1920 1080Z" fill="#c8d2e8" opacity=".9"/>
 ${kid(700,1120,1.55,{coat:'#5a3a2a',scarf:'#8a2a2a',scarf2:'#3a5a8a',e:'scared'})}
 ${kid(1180,1140,1.25,{coat:'#3a4a3a',scarf:'#b03020',hat:'tymak',e:'scared'})}
 <path d="M880 900 C940 880 1000 880 1040 900" stroke="#3a4a3a" stroke-width="40" fill="none" stroke-linecap="round"/>
 ${snow(380,631,.9,.5)}${snow(50,632,.9,.55,2.8)}
 <rect width="${W}" height="${H}" fill="#7d96c8" opacity=".06"/>`;

/* ---------- 64: an eye through the lattice of the yurt wall ---------- */
S[64]=()=>`<defs><radialGradient id="eye64" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3a2418"/><stop offset="1" stop-color="#0a0604"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#140c08"/>
 <ellipse cx="960" cy="540" rx="300" ry="190" fill="url(#eye64)"/>
 <path d="M720 540 C820 420 1100 420 1200 540 C1100 650 820 650 720 540Z" fill="#9a6a50"/>
 <path d="M770 540 C850 470 1070 470 1150 540 C1070 610 850 610 770 540Z" fill="#dde4e6"/>
 <path d="M770 540 C850 610 1070 610 1150 540" stroke="#8a2a24" stroke-width="6" fill="none"/>
 ${[...Array(10)].map((_,i)=>`<path d="M${800+i*34} ${560+i%3*6} q10 -14 22 -4" stroke="#b04a40" stroke-width="2" fill="none" opacity=".6"/>`).join('')}
 <circle cx="985" cy="536" r="40" fill="#a8b0b4"/><circle cx="985" cy="536" r="12" fill="#14181a"/><circle cx="972" cy="524" r="7" fill="#fff" opacity=".8"/>
 <path d="M770 540 C850 470 1070 470 1150 540" stroke="#1a0e0a" stroke-width="10" fill="none"/>
 ${[0,1,2,3].map(i=>`<path d="M${740+i*20} ${470-i*16} q100 -40 ${200-i*10} -30" stroke="#5a3424" stroke-width="4" fill="none" opacity=".7"/>`).join('')}
 <g stroke="#5a3a22" stroke-width="44" stroke-linecap="round">${[...Array(9)].map((_,i)=>`<path d="M${i*300-600} -60 L${i*300+600} 1140"/><path d="M${i*300+600} -60 L${i*300-600} 1140"/>`).join('')}</g>
 <g stroke="#8a6040" stroke-width="10" opacity=".55">${[...Array(9)].map((_,i)=>`<path d="M${i*300-590} -60 L${i*300+610} 1140"/>`).join('')}</g>
 ${[...Array(9)].map((_,i)=>[...Array(5)].map((_,j)=>`<circle cx="${i*300-150+(j%2)*150}" cy="${j*300-60+150}" r="16" fill="#2a1a0e"/>`).join('')).join('')}
 <rect width="${W}" height="${H}" fill="#ff7a2a" opacity=".05"/>`;
