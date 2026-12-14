/* ===== SU ANASY episode 2D scenes (90-98) ===== */
const iceBg=(id,dark)=>`<defs><radialGradient id="${id}" cx="50%" cy="45%" r="80%"><stop offset="0" stop-color="${dark?'#2a4a66':'#a8c8dc'}"/><stop offset="1" stop-color="${dark?'#03070e':'#3a5a74'}"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#${id})"/>`;
const cracks=(seed,n,op=.5,col='#e8f4ff')=>{const r=rng(seed);let s='';for(let i=0;i<n;i++){let x=r()*W,y=r()*H,d=`M${x.toFixed(0)} ${y.toFixed(0)}`;const a=r()*6.28;
 for(let k=0;k<6;k++){x+=Math.cos(a+(r()-.5))*60;y+=Math.sin(a+(r()-.5))*60;d+=` L${x.toFixed(0)} ${y.toFixed(0)}`}s+=`<path d="${d}" stroke="${col}" stroke-width="${(1+r()*2).toFixed(1)}" fill="none" opacity="${op}"/>`}return s};
const bubbles=(seed,n,x0,x1,y0,y1)=>{const r=rng(seed);let s='';for(let i=0;i<n;i++)s+=`<circle cx="${(x0+r()*(x1-x0)).toFixed(0)}" cy="${(y0+r()*(y1-y0)).toFixed(0)}" r="${(2+r()*7).toFixed(1)}" fill="none" stroke="#cfe8ff" stroke-width="1.5" opacity=".5"/>`;return s};
const hairStrands=(seed,n,x,y,spread,len,w=6,col='#05080a')=>{const r=rng(seed);let s='';for(let i=0;i<n;i++){const a=(r()-.5)*spread,l=len*(.6+r()*.5);
 const x2=x+Math.sin(a)*l,y2=y+Math.cos(a)*l;s+=`<path d="M${x} ${y} C${(x+Math.sin(a)*l*.3+(r()-.5)*300).toFixed(0)} ${(y+Math.cos(a)*l*.3).toFixed(0)} ${(x+Math.sin(a)*l*.7+(r()-.5)*360).toFixed(0)} ${(y+Math.cos(a)*l*.7).toFixed(0)} ${x2.toFixed(0)} ${y2.toFixed(0)}" stroke="${col}" stroke-width="${(w*(.4+r())).toFixed(1)}" fill="none" stroke-linecap="round" opacity=".92"/>`}return s};
const gComb=(x,y,s,rot,wet)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><defs><linearGradient id="gold9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".45" stop-color="#e0a82a"/><stop offset="1" stop-color="#7a4a08"/></linearGradient></defs>
 <path d="M-200 -40 C-200 -90 200 -90 200 -40 L200 -20 L-200 -20Z" fill="url(#gold9)" stroke="#5a3604" stroke-width="4"/>
 ${[...Array(30)].map((_,i)=>`<rect x="${-196+i*13.2}" y="-22" width="8" height="${90+(i%2)*6}" rx="3" fill="url(#gold9)" stroke="#6a4206" stroke-width="2"/>`).join('')}
 ${[-120,-40,40,120].map(fx=>`<path d="M${fx-26} -56 C${fx-10} -72 ${fx+14} -70 ${fx+24} -56 L${fx+34} -64 L${fx+30} -50 L${fx+34} -38 L${fx+24} -46 C${fx+14} -36 ${fx-10} -36 ${fx-26} -52Z" fill="none" stroke="#7a4a08" stroke-width="3"/>`).join('')}
 ${wet?hairStrands(91,9,-60,0,2.2,260,4,'#060808')+[0,1,2,3,4].map(i=>`<ellipse cx="${-150+i*70}" cy="${100+i*30}" rx="6" ry="10" fill="#bfe0ff" opacity=".8"/>`).join(''):''}</g>`;
/* ---------- 90: title ---------- */
S[90]=()=>`<defs><linearGradient id="t90" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0fbff"/><stop offset=".5" stop-color="#8ec8e8"/><stop offset="1" stop-color="#2a5a7a"/></linearGradient>
 <linearGradient id="s90" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02050c"/><stop offset=".6" stop-color="#0c1a30"/><stop offset="1" stop-color="#1a3048"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#s90)"/>${stars(160,90,520)}${moon(400,220,54)}
 <path d="M0 840 L${W} 840 L${W} ${H} L0 ${H}Z" fill="#9ab8cc"/><path d="M0 840 L${W} 840 L${W} ${H} L0 ${H}Z" fill="#06101c" opacity=".55"/>${cracks(90,10,.35)}
 <ellipse cx="1380" cy="930" rx="120" ry="34" fill="#010205"/>${hairStrands(92,26,1380,930,3.4,300,5,'#010203')}
 <text x="960" y="520" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="200" letter-spacing="30" fill="url(#t90)" filter="url(#glow)">SU ANASY</text>
 <text x="960" y="620" text-anchor="middle" font-family="Corm" font-style="italic" font-size="60" fill="#d0e4f0">The Mother of the Water</text>
 <path d="M640 655 L1280 655" stroke="#6aa8d0" stroke-width="2" opacity=".7"/>
 <text x="960" y="715" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" letter-spacing="8" fill="#8f9ab4">KAZAKH HORROR LEGENDS</text>`;
/* ---------- 91: parchment legend ---------- */
const sWoman=(x,y,s,comb)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 C-40 -40 -40 -90 -20 -120 L20 -120 C40 -90 40 -40 30 0Z" fill="#4a2e16" fill-opacity=".15"/><circle cx="0" cy="-140" r="20"/>
 ${[...Array(10)].map((_,i)=>`<path d="M${-14+i*3} -156 C${-30+i*2} -80 ${-40+i*4} 0 ${-60+i*12} ${40+i%3*10}"/>`).join('')}${comb?'<path d="M16 -150 l30 -10 M20 -144 l30 -10 M24 -138 l30 -10" stroke-width="3"/>':''}</g>`;
S[91]=()=>{const k=qp('k',1);let g='',lab='СУ АНАСЫ';
 if(k==1)g=`${sWoman(860,700,2.1,1)}<path d="M200 760 C500 740 800 780 1100 750 C1400 730 1600 760 1720 750" stroke-dasharray="20 12"/><path d="M1000 760 C1060 720 1120 720 1180 760" />`;
 if(k==2){lab='THE GOLDEN COMB';g=`<g transform="translate(960 560) scale(1.6)"><path d="M-200 -40 C-200 -90 200 -90 200 -40 L200 -20 L-200 -20Z"/>${[...Array(16)].map((_,i)=>`<path d="M${-190+i*25} -20 L${-190+i*25} 70"/>`).join('')}</g><path d="M200 800 L1700 800" stroke-dasharray="20 12"/>`}
 if(k==3){lab='SHE FOLLOWS YOU HOME';g=`<path d="M1300 800 L1300 600 L1430 520 L1560 600 L1560 800Z" fill="#4a2e16" fill-opacity=".15"/><path d="M1400 800 L1400 700 L1460 700 L1460 800" fill="#4a2e16" fill-opacity=".5"/>
  ${[0,1,2,3,4,5,6].map(i=>`<ellipse cx="${360+i*140}" cy="${790-(i%2)*20}" rx="16" ry="26" fill="#4a2e16" fill-opacity=".45"/>`).join('')}${sWoman(330,780,1.4)}<path d="M200 820 L1750 820"/>`}
 return parch(g,lab)};
/* ---------- 92: Su Anasy. v=0 beautiful, under the water; 1 drowned scare face; 2 in the snowy yard, water pouring; 3 face print in the frost ---------- */
S[92]=()=>{const v=qp('v',0),r=rng(92);
 if(v==3)return `${iceBg('f92',1)}<rect x="300" y="60" width="1320" height="960" fill="#c8dcea" opacity=".55"/>${cracks(93,40,.35,'#ffffff')}
  <path d="M1500 0 L1500 1080 M300 540 L1620 540" stroke="#3a5a70" stroke-width="30" opacity=".6"/>
  <g opacity=".55"><ellipse cx="960" cy="520" rx="190" ry="250" fill="#ffffff" opacity=".6"/><ellipse cx="890" cy="480" rx="40" ry="22" fill="#2a4a60"/><ellipse cx="1030" cy="480" rx="40" ry="22" fill="#2a4a60"/>
  <ellipse cx="960" cy="640" rx="44" ry="30" fill="#2a4a60"/><path d="M955 520 L945 590" stroke="#2a4a60" stroke-width="10"/>
  ${[-170,-120,120,170].map(dx=>`<path d="M${960+dx} 380 C${960+dx*1.2} 600 ${960+dx*1.3} 800 ${960+dx*1.4} 1000" stroke="#2a4a60" stroke-width="14" fill="none"/>`).join('')}</g>
  ${[...Array(14)].map(()=>{const x=700+r()*520;return `<path d="M${x.toFixed(0)} ${(620+r()*100).toFixed(0)} l0 ${(80+r()*200).toFixed(0)}" stroke="#e8f4ff" stroke-width="4" opacity=".7"/>`}).join('')}${night(.25)}`;
 const drown=v==1,yard=v==2;const skin=drown?'#c8d8d4':'#e8eef2';
 const eye=(x,y)=>drown?`<ellipse cx="${x}" cy="${y}" rx="38" ry="30" fill="#f0f4f0"/><circle cx="${x}" cy="${y}" r="9" fill="#b8c4c0"/><path d="M${x-40} ${y-4} Q${x} ${y-40} ${x+40} ${y-4}" stroke="#4a5a60" stroke-width="6" fill="none"/>`
  :yard?`<ellipse cx="${x}" cy="${y}" rx="30" ry="20" fill="#020406"/><circle cx="${x}" cy="${y}" r="4" fill="#bfe8ff"/>`
  :`<path d="M${x-34} ${y} Q${x} ${y+14} ${x+34} ${y}" stroke="#2a3a48" stroke-width="5" fill="none"/>${[-20,-6,8,22].map(d=>`<path d="M${x+d} ${y+6} l${d/4} 12" stroke="#2a3a48" stroke-width="3"/>`).join('')}`;
 const mouth=drown?`<path d="M890 650 C900 630 1020 630 1030 650 C1040 760 1010 830 960 840 C910 830 880 760 890 650Z" fill="#06100e"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${920+i*12} 700 C${910+i*14} 860 ${900+i*16} 960 ${890+i*20} 1080" stroke="#4a7a70" stroke-width="${8-i%3*2}" fill="none" opacity=".7"/>`).join('')}`
  :yard?`<ellipse cx="960" cy="680" rx="26" ry="18" fill="#06100e"/>${[0,1,2].map(i=>`<path d="M${950+i*10} 690 C${945+i*10} 800 ${940+i*14} 900 ${935+i*18} 1080" stroke="#a8d0e8" stroke-width="5" fill="none" opacity=".75"/>`).join('')}`
  :`<path d="M925 676 Q960 690 995 676" stroke="#8a6a7a" stroke-width="5" fill="none"/>`;
 const bg=drown?['#0a2a2a','#010606']:yard?['#1a2a40','#02040a']:['#1a5070','#03121e'];
 return `<defs><radialGradient id="bg92" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient>
 <radialGradient id="sk92" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="${drown?'#5a7a78':'#7a98a8'}"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg92)"/>
 ${v==0?hairStrands(920,60,960,420,5.6,700,9,'#020608')+`<rect width="${W}" height="${H}" fill="#2a7aa0" opacity=".12"/>`:hairStrands(921,50,960,330,1.1,900,12,'#020406')}
 <path d="M820 470 C810 600 850 720 920 770 C945 785 975 785 1000 770 C1070 720 1110 600 1100 470 C1090 340 830 340 820 470Z" fill="url(#sk92)" ${drown?'transform="translate(960 560) scale(1.12 1.08) translate(-960 -560)"':''}/>
 <path d="M800 520 C790 330 880 270 960 268 C1040 270 1130 330 1120 520 C1100 420 1050 360 960 352 C870 360 820 420 800 520Z" fill="#020406"/>
 ${eye(888,535)}${eye(1032,535)}<path d="M960 560 C955 600 945 625 950 636 C958 644 970 644 978 638" stroke="${drown?'#6a8a88':'#8aa0b0'}" stroke-width="4" fill="none"/>${mouth}
 ${drown?`<path d="M850 600 q30 20 10 70 M1070 600 q-30 20 -10 70" stroke="#6a8a80" stroke-width="5" fill="none" opacity=".6"/>`:''}
 ${v==0?bubbles(92,40,700,1220,100,900)+`<path d="M0 120 C400 90 900 140 1920 100" stroke="#bfe8ff" stroke-width="40" opacity=".12" filter="url(#b20)"/>`:''}
 ${yard?[...Array(120)].map(()=>`<circle cx="${(r()*W).toFixed(0)}" cy="${(r()*H).toFixed(0)}" r="${(1.5+r()*3).toFixed(1)}" fill="#fff" opacity="${(.4+r()*.5).toFixed(2)}"/>`).join(''):''}
 ${drown?bubbles(93,24,860,1060,700,1080):''}`};
/* ---------- 93: the golden comb. c=0 frozen in the ice, 1 dripping in a hand, 2 on the ice by the hole, 3 thrown ---------- */
S[93]=()=>{const c=qp('c',0);
 if(c==0)return `${iceBg('i93')}${cracks(931,30,.6)}<rect width="${W}" height="${H}" fill="#e8f6ff" opacity=".15"/>${gComb(960,560,1.6,-12,1)}<rect width="${W}" height="${H}" fill="#cfe8f8" opacity=".35"/>${cracks(932,18,.7,'#ffffff')}`;
 if(c==1)return `<defs><radialGradient id="h93" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#5a4a3a"/><stop offset="1" stop-color="#120c08"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#h93)"/>
  <path d="M500 1080 C520 900 600 820 760 800 L1220 790 C1320 800 1380 900 1400 1080Z" fill="#c49a76"/>${[620,760,900,1040].map(x=>`<path d="M${x} 810 C${x+10} 760 ${x+50} 750 ${x+80} 770" stroke="#9a7456" stroke-width="5" fill="none"/>`).join('')}
  ${gComb(960,620,1.4,-6,1)}`;
 if(c==2)return `<rect width="${W}" height="${H}" fill="#0a1626"/><ellipse cx="960" cy="560" rx="900" ry="600" fill="#3a5a78" opacity=".5"/>${cracks(933,30,.45)}
  <ellipse cx="1180" cy="640" rx="360" ry="200" fill="#010306"/>${hairStrands(934,30,1180,640,6,500,6,'#010203')}${gComb(640,640,1.0,8,0)}${night(.2)}`;
 return `<rect width="${W}" height="${H}" fill="#050a12"/><ellipse cx="1400" cy="500" rx="400" ry="460" fill="#2a4a50" opacity=".5" filter="url(#b40)"/>
  ${[0,1,2].map(i=>`<path d="M${200+i*80} ${700-i*40} L${700+i*60} ${560-i*30}" stroke="#ffe08a" stroke-width="${6-i*2}" opacity="${.5-i*.12}"/>`).join('')}${gComb(860,520,1.1,-30,0)}
  <g transform="translate(1420 520) scale(.9)"><ellipse cx="0" cy="0" rx="170" ry="220" fill="#c8d8d4"/><ellipse cx="-60" cy="-30" rx="36" ry="28" fill="#f0f4f0"/><ellipse cx="60" cy="-30" rx="36" ry="28" fill="#f0f4f0"/><ellipse cx="0" cy="110" rx="50" ry="70" fill="#06100e"/></g>${hairStrands(935,30,1420,320,1.4,800,10,'#020406')}`};
/* ---------- 94: Yerlan. v=0 grinning, 1 pale with wet hair; 2 adult Daulet, wet hair ---------- */
S[94]=()=>{const v=qp('v',0),pale=v>=1,adult=v==2,wetP=qp('wet',0);const skin=pale?'#c8ccc8':'#c8925e';
 const eye=(x,y)=>`<path d="M${x-34} ${y} C${x-14} ${y-15} ${x+14} ${y-15} ${x+34} ${y} C${x+14} ${y+10} ${x-14} ${y+10} ${x-34} ${y}Z" fill="#f2ebe2"/><circle cx="${x+2}" cy="${y-1}" r="${pale?8:12}" fill="#2a1a10"/><circle cx="${x+2}" cy="${y-1}" r="5" fill="#000"/><circle cx="${x-1}" cy="${y-5}" r="3" fill="#fff"/>${pale?`<path d="M${x-30} ${y+22} q30 12 60 0" stroke="#6a7a8a" stroke-width="9" fill="none" opacity=".45"/>`:''}`;
 if(wetP)return `<rect width="${W}" height="${H}" fill="#0a0e16"/><path d="M200 300 C600 240 1300 240 1720 300 C1800 500 1800 800 1720 980 L200 980 C120 800 120 500 200 300Z" fill="#c8ccd4"/>
  <ellipse cx="960" cy="560" rx="440" ry="200" fill="#5a6a70" opacity=".55"/>${hairStrands(941,24,960,470,2,380,5,'#1a1e22')}${[...Array(10)].map((_,i)=>`<ellipse cx="${700+i*60}" cy="${640+(i%3)*30}" rx="8" ry="12" fill="#bfe0ff" opacity=".6"/>`).join('')}${night(.35)}`;
 return `<defs><radialGradient id="bg94" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${pale?'#1c2636':'#6a5a40'}"/><stop offset="1" stop-color="${pale?'#04060c':'#1a140c'}"/></radialGradient>
 <radialGradient id="sk94" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="${pale?'#6a7078':'#6a4228'}"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg94)"/>
 <path d="M620 1080 C640 890 760 830 960 830 C1160 830 1280 890 1300 1080Z" fill="${adult?'#2a2e36':pale?'#c8ccd8':'#4a3a6a'}"/><path d="M900 760 L1020 760 L1030 850 L890 850Z" fill="${pale?'#b8b8b4':'#b07a50'}"/>
 <path d="M820 460 C805 610 850 730 920 775 C945 790 975 790 1000 775 C1070 730 1115 610 1100 460 C1090 330 830 330 820 460Z" fill="url(#sk94)"/>
 ${pale?`<path d="M800 520 C770 330 880 262 960 262 C1050 262 1150 330 1120 520 C1110 470 1100 440 1080 420 L1086 560 L1060 430 L1040 600 L1020 420 L990 580 L970 410 L940 590 L920 420 L896 570 L880 430 L850 560 L840 440 C820 460 810 490 800 520Z" fill="${adult?'#2a2622':'#0e0a0a'}"/>
  ${[...Array(9)].map((_,i)=>`<ellipse cx="${850+i*28}" cy="${600+(i%3)*24}" rx="5" ry="9" fill="#bfe0ff" opacity=".8"/>`).join('')}`
  :`<path d="M806 470 C790 320 880 270 960 270 C1050 270 1130 320 1114 470 C1090 400 1040 370 960 368 C880 370 830 400 806 470Z" fill="#0e0a0a"/>`}
 ${eye(890,530)}${eye(1030,530)}<path d="M852 478 Q890 ${pale?470:458} 930 474 M990 474 Q1030 ${pale?470:458} 1068 478" stroke="#120808" stroke-width="8" fill="none" stroke-linecap="round"/>
 <path d="M960 550 C955 590 945 615 950 626 C958 634 970 634 978 628" stroke="${pale?'#8a9098':'#7a4a30'}" stroke-width="4" fill="none"/>
 ${adult?`<path d="M880 690 Q960 740 1040 690 L1040 720 Q960 780 880 720Z" fill="#3a3430" opacity=".4"/>`:''}
 ${pale?`<path d="M930 684 Q960 678 990 684" stroke="#6a6a78" stroke-width="5" fill="none"/><rect width="${W}" height="${H}" fill="#0a1638" opacity=".35" style="mix-blend-mode:multiply"/>`
  :`<path d="M890 668 Q960 740 1035 664 Q960 700 890 668Z" fill="#5a1410"/><path d="M905 672 Q960 690 1020 668" fill="#f2ece4"/>`}`};
/* ---------- 95: Ata, 74: fur hat (tymak), white beard. e=calm|stern|fear, lamp=1, dark=1 ---------- */
S[95]=()=>{const e=qp('e','calm'),lamp=qp('lamp',0),dark=qp('dark',0);
 const eye=(x,y)=>e=='fear'?`<path d="M${x-30} ${y} C${x-12} ${y-18} ${x+12} ${y-18} ${x+30} ${y} C${x+12} ${y+12} ${x-12} ${y+12} ${x-30} ${y}Z" fill="#f2ebe2"/><circle cx="${x}" cy="${y-2}" r="7" fill="#1a1008"/>`
  :`<path d="M${x-30} ${y} Q${x} ${y-12} ${x+30} ${y}" stroke="#2a1608" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y+2}" r="6" fill="#1a1008"/><path d="M${x-26} ${y+14} q26 8 52 0" stroke="#7a5a40" stroke-width="3" fill="none"/>`;
 const br=e=='stern'?'M850 470 Q890 470 930 486 M990 486 Q1030 470 1070 470':e=='fear'?'M850 480 Q890 462 930 456 M990 456 Q1030 462 1070 480':'M850 474 Q890 464 930 472 M990 472 Q1030 464 1070 474';
 return `<defs><radialGradient id="bg95" cx="40%" cy="40%" r="80%"><stop offset="0" stop-color="${lamp?'#6a4a2a':'#4a4a50'}"/><stop offset="1" stop-color="#0a0806"/></radialGradient>
 <radialGradient id="sk95" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#b8865e"/><stop offset="1" stop-color="#5a3a24"/></radialGradient>
 <radialGradient id="lp95" cx="10%" cy="100%" r="90%"><stop offset="0" stop-color="#ffa040" stop-opacity=".5"/><stop offset="1" stop-color="#ffa040" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg95)"/>
 <path d="M600 1080 C620 880 760 820 960 820 C1160 820 1300 880 1320 1080Z" fill="#3a3028"/><path d="M820 840 L1100 840 L1080 1080 L840 1080Z" fill="#5a4a3a"/>
 <path d="M820 460 C805 610 850 720 920 770 C945 785 975 785 1000 770 C1070 720 1115 610 1100 460 C1090 330 830 330 820 460Z" fill="url(#sk95)"/>
 <path d="M830 640 C840 780 900 900 960 920 C1020 900 1080 780 1090 640 C1060 700 1020 720 960 722 C900 720 860 700 830 640Z" fill="#e8e4dc"/><path d="M900 690 Q960 670 1020 690" stroke="#e8e4dc" stroke-width="16" fill="none"/>
 <path d="M760 470 C740 300 860 220 960 216 C1060 220 1180 300 1160 470 C1120 440 1060 430 960 430 C860 430 800 440 760 470Z" fill="#6a4a30"/><path d="M760 470 C780 420 860 400 960 400 C1060 400 1140 420 1160 470" stroke="#8a6a48" stroke-width="40" fill="none"/>
 <path d="M760 460 C730 560 740 640 770 700 L820 690 C800 620 800 540 820 480Z M1160 460 C1190 560 1180 640 1150 700 L1100 690 C1120 620 1120 540 1100 480Z" fill="#7a5a3a"/>
 ${eye(890,530)}${eye(1030,530)}<path d="${br}" stroke="#d8d4cc" stroke-width="10" fill="none" stroke-linecap="round"/>
 <path d="M960 550 C952 600 940 630 948 642 C958 650 972 650 982 642" stroke="#6a4028" stroke-width="5" fill="none"/>
 <path d="M850 600 q20 30 10 60 M1070 600 q-20 30 -10 60 M880 432 q80 -12 160 0" stroke="#5a3a24" stroke-width="3" fill="none" opacity=".7"/>
 ${lamp?`<rect width="${W}" height="${H}" fill="url(#lp95)"/>`:''}${dark?`<rect width="${W}" height="${H}" fill="#0a1638" opacity=".55" style="mix-blend-mode:multiply"/>`:''}`};
/* ---------- 96: wet footprints on the floor (n=1) / green water: k=1 cup from the kettle, k=2 bathtub ---------- */
S[96]=()=>{const n=qp('n',1),k=qp('k',0),r=rng(96);
 if(n==1)return `<rect width="${W}" height="${H}" fill="#3a2a1c"/>${[...Array(12)].map((_,i)=>`<rect x="0" y="${i*92}" width="${W}" height="88" fill="${['#5a3e26','#4e3620','#62442a'][i%3]}"/><rect x="${(i*397)%W}" y="${i*92}" width="6" height="88" fill="#2a1a10"/>`).join('')}
  ${[...Array(9)].map((_,i)=>{const x=1700-i*190,y=900-i*70+(i%2)*60;return `<g transform="translate(${x} ${y}) rotate(-70)"><ellipse cx="0" cy="0" rx="34" ry="60" fill="#1a1008" opacity=".55"/><ellipse cx="0" cy="0" rx="34" ry="60" fill="none" stroke="#9ab8c8" stroke-width="2" opacity=".5"/>${[0,1,2,3,4].map(t=>`<circle cx="${-24+t*12}" cy="${-70-Math.abs(t-1.5)*4}" r="${8-t}" fill="#1a1008" opacity=".55"/>`).join('')}</g>`}).join('')}
  <rect width="${W}" height="${H}" fill="#0a1020" opacity=".35"/>`;
 if(k==1)return `<rect width="${W}" height="${H}" fill="#2a2018"/><ellipse cx="960" cy="760" rx="700" ry="120" fill="#4a3a2a"/>
  <path d="M720 420 L1200 420 L1160 800 C1150 840 770 840 760 800Z" fill="#e8e4dc"/><ellipse cx="960" cy="420" rx="240" ry="54" fill="#e8e4dc"/><ellipse cx="960" cy="430" rx="220" ry="44" fill="#4a6a3a"/>
  ${[...Array(10)].map(()=>`<path d="M${(820+r()*280).toFixed(0)} ${(410+r()*30).toFixed(0)} l${(r()*40-20).toFixed(0)} ${(r()*14-7).toFixed(0)}" stroke="#2a3a18" stroke-width="5"/>`).join('')}<path d="M1200 500 C1300 500 1300 700 1180 700" stroke="#e8e4dc" stroke-width="30" fill="none"/>`;
 return `<rect width="${W}" height="${H}" fill="#c8ccd0"/>${[...Array(12)].map((_,i)=>`<path d="M0 ${i*90} L${W} ${i*90} M${(i%4)*480} 0 L${(i%4)*480} ${H}" stroke="#a8acb0" stroke-width="3"/>`).join('')}
  <path d="M200 380 L1720 380 L1660 900 C1640 980 280 980 260 900Z" fill="#f2f2f0"/><path d="M260 420 L1660 420 L1620 860 C1600 920 320 920 300 860Z" fill="#3a5a30"/>
  ${hairStrands(961,20,960,640,6,400,4,'#1a2a10')}${[...Array(14)].map(()=>`<path d="M${(360+r()*1200).toFixed(0)} ${(460+r()*380).toFixed(0)} l${(r()*80-40).toFixed(0)} ${(r()*20-10).toFixed(0)}" stroke="#6a7a2a" stroke-width="6"/>`).join('')}${night(.3)}`};
/* ---------- 97: knocking. k=0 a white hand pressed under the ice, 1 water seeping between floorboards ---------- */
S[97]=()=>{const k=qp('k',0);
 if(k==1)return `<rect width="${W}" height="${H}" fill="#1a120c"/>${[...Array(9)].map((_,i)=>`<path d="M${i*240} 0 L${i*240+40} ${H}" stroke="#0a0604" stroke-width="10"/>`).join('')}
  ${[...Array(9)].map((_,i)=>`<rect x="${i*240+6}" y="0" width="226" height="${H}" fill="${['#3a2818','#33231a','#402c1c'][i%3]}"/>`).join('')}
  ${[2,3,4,5].map(i=>`<path d="M${i*240} 300 C${i*240+20} 500 ${i*240+10} 700 ${i*240+30} 1080" stroke="#5a8a9a" stroke-width="${10+i}" opacity=".55" fill="none"/>`).join('')}
  <ellipse cx="960" cy="640" rx="380" ry="90" fill="#3a6a7a" opacity=".3" filter="url(#b20)"/>${night(.45)}`;
 return `${iceBg('k97',1)}<rect width="${W}" height="${H}" fill="#0a2030" opacity=".4"/>
  <g transform="translate(960 560) rotate(-8)" opacity=".85"><path d="M-110 300 C-120 160 -110 40 -80 -20 L80 -20 C110 40 120 160 110 300Z" fill="#c8dcdc"/>
  ${[-66,-22,22,66].map((x,i)=>`<path d="M${x} -10 C${x-4} -90 ${x+2} -150 ${x} ${-190+Math.abs(i-1.5)*24}" stroke="#c8dcdc" stroke-width="40" stroke-linecap="round" fill="none"/>`).join('')}
  <path d="M90 60 C150 20 170 -30 160 -80" stroke="#c8dcdc" stroke-width="40" stroke-linecap="round" fill="none"/>${hairStrands(971,16,0,300,3,300,5,'#020406')}</g>
  <rect width="${W}" height="${H}" fill="#bcdcf0" opacity=".22"/>${cracks(972,34,.55,'#ffffff')}${bubbles(973,30,500,1400,200,900)}`};
/* ---------- 98: the fishing hole at night. h=0 hair spreading out, 1 white hand on an ankle, 2 hair around a wrist ---------- */
S[98]=()=>{const h=qp('h',0);
 return `<defs><radialGradient id="ic98" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#5a7a90"/><stop offset=".6" stop-color="#2a3a50"/><stop offset="1" stop-color="#05080e"/></radialGradient>
 <radialGradient id="lp98" cx="20%" cy="10%" r="80%"><stop offset="0" stop-color="#ffb060" stop-opacity=".35"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#ic98)"/>${cracks(981,26,.4)}<ellipse cx="960" cy="600" rx="330" ry="190" fill="#c8e0f0" opacity=".3"/><ellipse cx="960" cy="600" rx="290" ry="160" fill="#010204"/>
 ${hairStrands(982,h==0?60:30,960,600,6.28,h==0?820:420,7,'#010203')}
 ${h==1?`<path d="M700 0 L740 520 C745 560 800 580 860 570 L1200 520 L1220 440 L900 460 L880 0Z" fill="#5a4a40"/><path d="M720 0 L760 500 L880 490 L870 0Z" fill="#3a3a4a"/>
  <g><path d="M760 690 C720 620 760 540 840 540 C920 540 960 560 980 600 L1060 650" stroke="#d8e4e4" stroke-width="56" stroke-linecap="round" fill="none"/>${[0,1,2,3].map(i=>`<path d="M${800+i*40} ${520+i*4} C${810+i*40} 480 ${840+i*40} 470 ${860+i*40} 490" stroke="#d8e4e4" stroke-width="22" stroke-linecap="round" fill="none"/>`).join('')}</g>`:''}
 ${h==2?`<path d="M1920 300 C1500 360 1200 470 1020 560" stroke="#b8866e" stroke-width="90" stroke-linecap="round" fill="none"/><path d="M1920 300 C1500 360 1200 470 1020 560" stroke="#3a3a4a" stroke-width="96" stroke-linecap="round" fill="none" stroke-dasharray="0 600 2000"/>
  ${[0,1,2,3,4,5,6].map(i=>`<ellipse cx="${1120+i*36}" cy="${520-i*14}" rx="18" ry="56" fill="none" stroke="#020304" stroke-width="7" transform="rotate(${-20} ${1120+i*36} ${520-i*14})"/>`).join('')}`:''}
 <rect width="${W}" height="${H}" fill="url(#lp98)"/>`};
