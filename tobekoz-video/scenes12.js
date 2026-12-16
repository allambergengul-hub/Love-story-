/* ===== TOBEKOZ — The Eye Below: 2D scenes (120-129) ===== */
(()=>{
const R=(a,b,c,d,f)=>`<rect x="${a}" y="${b}" width="${c}" height="${d}" fill="${f}"/>`;
const rock=(seed,col='#1a1816',n=60,op=.5)=>{const r=rng(seed);let s='';for(let i=0;i<n;i++){const x=r()*W,y=r()*H,w=40+r()*200;s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} l${(w*.5).toFixed(0)} ${(-w*.2).toFixed(0)} l${(w*.5).toFixed(0)} ${(w*.3).toFixed(0)} l${(-w*.3).toFixed(0)} ${(w*.3).toFixed(0)}Z" fill="${col}" opacity="${(op*(.3+r()*.7)).toFixed(2)}"/>`}return s};
/* the giant eye seen from above. o: 0 closed (black water), .5 half open, 1 open; look: pupil offset */
const bigEye=(cx,cy,rx,ry,o,lx=0,ly=0,shine=1)=>{const k=o;
 let s=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#020203"/>`;
 if(k>0)s+=`<clipPath id="ec${cx}"><ellipse cx="${cx}" cy="${cy}" rx="${rx*k}" ry="${ry*k}"/></clipPath><g clip-path="url(#ec${cx})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#d8d2c4"/>
  ${[...Array(14)].map((_,i)=>{const a=i/14*6.28;return `<path d="M${cx+Math.cos(a)*rx} ${cy+Math.sin(a)*ry} Q${cx+Math.cos(a+.2)*rx*.7} ${cy+Math.sin(a+.2)*ry*.7} ${cx+Math.cos(a)*rx*.45} ${cy+Math.sin(a)*ry*.45}" stroke="#a04040" stroke-width="3" fill="none" opacity=".6"/>`}).join('')}
  <ellipse cx="${cx+lx}" cy="${cy+ly}" rx="${rx*.42}" ry="${ry*.42}" fill="#6a5a2a"/><ellipse cx="${cx+lx}" cy="${cy+ly}" rx="${rx*.3}" ry="${ry*.3}" fill="#020202"/>
  ${shine?`<ellipse cx="${cx+lx-rx*.1}" cy="${cy+ly-ry*.12}" rx="${rx*.05}" ry="${ry*.05}" fill="#fff8d8"/><ellipse cx="${cx+lx+rx*.06}" cy="${cy+ly-ry*.08}" rx="${rx*.025}" ry="${ry*.025}" fill="#fff8d8"/><ellipse cx="${cx+lx-rx*.02}" cy="${cy+ly-ry*.16}" rx="${rx*.02}" ry="${ry*.02}" fill="#fff8d8"/>`:''}
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#000" stroke-width="${rx*.12}" opacity=".5"/></g>`;
 return s};
const helmet=(x,y,s,lit=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130 0 C-130 -120 130 -120 130 0 L150 6 C150 18 -150 18 -150 6Z" fill="#c8a020"/><path d="M-20 -110 L20 -110 L16 0 L-16 0Z" fill="#a88010" opacity=".6"/>
 <rect x="-34" y="-74" width="68" height="44" rx="10" fill="#2a2a2a"/><circle cx="0" cy="-52" r="16" fill="${lit?'#fff6c8':'#3a3a30'}"/>${lit?'<circle cx="0" cy="-52" r="60" fill="#fff0a0" opacity=".35" filter="url(#b20)"/>':''}</g>`;
/* ---------- 120: title ---------- */
S[120]=()=>`<rect width="${W}" height="${H}" fill="#030304"/>${rock(120,'#141210',80,.6)}
 <g opacity=".9">${bigEye(1440,900,460,150,.55,-30,10)}</g><ellipse cx="1440" cy="900" rx="520" ry="190" fill="none" stroke="#2a2420" stroke-width="40"/>
 <circle cx="560" cy="160" r="300" fill="#ffd060" opacity=".08" filter="url(#b40)"/>
 <text x="660" y="470" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="200" letter-spacing="22" fill="#e8dcc0" filter="url(#glow)">TOBEKOZ</text>
 <text x="660" y="560" text-anchor="middle" font-family="Corm" font-style="italic" font-size="70" fill="#f4e4cc">The Eye Below</text>
 <path d="M340 600 L980 600" stroke="#c8a050" stroke-width="2" opacity=".7"/>
 <text x="660" y="655" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" letter-spacing="8" fill="#c8b4a0">KAZAKH HORROR LEGENDS</text>`;
/* ---------- 121: parchment ---------- */
const pF=(x,y,s,lie)=>`<g transform="translate(${x} ${y}) scale(${s}) ${lie?'rotate(-90)':''}"><path d="M-14 0 L-6 -60 L6 -60 L14 0"/><path d="M-10 -60 L-12 -120 L12 -120 L10 -60Z" fill="#4a2e16" fill-opacity=".35"/><circle cx="0" cy="-136" r="14"/><path d="M-10 -110 L-24 -70 M10 -110 L24 -70"/></g>`;
const giant=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-120 0 L-90 -260 L90 -260 L120 0Z" fill="#4a2e16" fill-opacity=".15"/><path d="M-90 -260 C-160 -200 -180 -120 -190 -40 M90 -260 C160 -200 180 -120 190 -40" stroke-width="10"/>
 <path d="M-80 -260 C-90 -380 90 -380 80 -260Z" fill="#4a2e16" fill-opacity=".2"/><ellipse cx="0" cy="-362" rx="40" ry="12" fill="#f4e8cc"/><circle cx="0" cy="-362" r="9" fill="#4a2e16"/>
 ${[-40,-20,0,20,40].map(d=>`<path d="M${d} -380 L${d*2.4} -470" stroke-dasharray="8 8" stroke-width="3"/>`).join('')}</g>`;
S[121]=()=>{const k=qp('k',1);let g='',lab='ТӨБЕКӨЗ · TOBEKOZ';
 if(k==1){lab='EYE ON THE TOP OF THE HEAD';g=`<path d="M200 840 L1720 840"/>${giant(960,840,1.0)}${pF(1400,840,1.0)}${pF(520,840,1.0)}`}
 if(k==2){lab='THE LOWER WORLD';g=`<path d="M200 420 L1720 420"/><path d="M380 420 L380 360 C380 300 520 300 520 360 L520 420" fill="#4a2e16" fill-opacity=".2"/>
  <path d="M900 420 L900 700 M1020 420 L1020 700" stroke-dasharray="10 10"/>${pF(960,610,.7)}<path d="M200 760 C600 720 1300 720 1720 760" stroke-dasharray="4 12"/>${giant(1400,880,.55)}
  ${[...Array(6)].map((_,i)=>`<path d="M${300+i*70} 820 l20 -10 l20 10" stroke-width="3"/>`).join('')}`}
 if(k==3){lab='HE SEES ONLY WHAT SHINES ABOVE';g=`<path d="M200 840 L1720 840"/>${giant(760,840,.9)}<g transform="translate(760 330)"><path d="M-30 0 L30 0 L20 -50 L-20 -50Z" fill="#c86a20" fill-opacity=".5"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${Math.cos(i*.785)*50} ${-25+Math.sin(i*.785)*50} l${Math.cos(i*.785)*40} ${Math.sin(i*.785)*40}" stroke-width="3"/>`).join('')}</g>
  ${pF(1300,826,1.0,1)}<text x="1300" y="760" text-anchor="middle" font-family="Corm" font-style="italic" font-size="50" fill="#4a2e16" stroke="none">lie still</text><path d="M1180 640 L1420 640 M1300 600 L1300 680" stroke-width="0"/>`}
 if(k==4){lab='FEEDING THE MASTER';g=`<path d="M200 840 L1720 840"/><path d="M200 300 L1720 300"/>${[400,800,1200,1600].map(x=>`<path d="M${x-120} 840 L${x-100} 300 M${x+120} 840 L${x+100} 300 M${x-130} 320 L${x+130} 320" stroke-width="10"/>`).join('')}
  <path d="M860 640 L1060 640 L1060 660 L860 660Z" fill="#4a2e16" fill-opacity=".4"/><path d="M900 640 C900 590 1020 590 1020 640Z" fill="#c8964a" fill-opacity=".6"/>${pF(700,840,1.0)}${helmet(700,700,.12,1)}`}
 return parch(g,lab)};
/* ---------- 122: the eye. v=0 black round lake lit by lamps, 1 the eyelid pulling back, 2 fully open (scare), 3 a grey hand rising from the dark ---------- */
S[122]=()=>{const v=qp('v',0);
 const cave=`<defs><radialGradient id="c122" cx="50%" cy="20%" r="80%"><stop offset="0" stop-color="#4a4238"/><stop offset=".6" stop-color="#1a1814"/><stop offset="1" stop-color="#030303"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#c122)"/>${rock(122,'#0c0a08',70,.5)}`;
 if(v==3)return `${cave}${bigEye(960,860,900,240,1,0,-20)}<rect width="${W}" height="${H}" fill="#000" opacity=".45"/>
  <g transform="translate(1300 1080)"><path d="M-140 0 C-150 -300 -120 -520 -60 -620 L60 -620 C120 -520 150 -300 140 0Z" fill="#6a6660"/>
  ${[-90,-30,30,90].map((d,i)=>`<rect x="${d-28}" y="${-860+Math.abs(i-1.5)*40}" width="56" height="${300-Math.abs(i-1.5)*40}" rx="28" fill="#7a766e"/><ellipse cx="${d}" cy="${-842+Math.abs(i-1.5)*40}" rx="16" ry="12" fill="#3a3630"/><path d="M${d-18} -720 q18 -10 36 0 M${d-18} -820 q18 -8 36 0" stroke="#4a4640" stroke-width="5" fill="none"/>`).join('')}
  <path d="M-140 -300 C-220 -360 -260 -460 -270 -560 C-250 -600 -220 -580 -210 -540 C-190 -460 -150 -400 -110 -380Z" fill="#7a766e"/></g>
  <circle cx="300" cy="180" r="80" fill="#fff0a0" opacity=".25" filter="url(#b20)"/>`;
 const o=[0,.45,1][v],ly=v==2?-40:0;
 return `${cave}${bigEye(960,760,820,300,o,v==2?-60:0,ly,1)}
  ${v==0?`<ellipse cx="840" cy="680" rx="120" ry="24" fill="#fff6c8" opacity=".25"/><ellipse cx="1120" cy="700" rx="80" ry="16" fill="#fff6c8" opacity=".2"/><ellipse cx="960" cy="760" rx="820" ry="300" fill="none" stroke="#2a2620" stroke-width="8"/>`:''}
  ${v==2?`<rect width="${W}" height="${H}" fill="#ff2000" opacity=".06"/>`:''}
  <circle cx="960" cy="140" r="200" fill="#fff0a0" opacity=".14" filter="url(#b40)"/>`};
/* ---------- 123: close-ups. v=0 helmet lamp + battery, 3 the old helmet with a strange number ---------- */
S[123]=()=>{const v=qp('v',0);
 if(v==3)return `<rect width="${W}" height="${H}" fill="#0a0806"/>${rock(123,'#1a1612',50,.6)}<circle cx="960" cy="540" r="420" fill="#ffd890" opacity=".12" filter="url(#b40)"/>
  <g transform="translate(960 700) scale(2.6)"><path d="M-130 0 C-130 -120 130 -120 130 0 L150 6 C150 18 -150 18 -150 6Z" fill="#5a4a2a"/><path d="M-60 -90 C-40 -40 -50 -20 -70 0" stroke="#2a1a0a" stroke-width="6" fill="none"/>
  <rect x="-34" y="-74" width="68" height="44" rx="10" fill="#2a2018"/><circle cx="0" cy="-52" r="16" fill="#1a1410"/><text x="60" y="-30" font-family="Mont" font-weight="700" font-size="34" fill="#d8c8a0">№ 0</text></g>
  ${[...Array(9)].map((_,i)=>`<path d="M${500+i*110} 960 q30 -${20+i%3*10} 60 0" stroke="#d8d0c0" stroke-width="10" fill="none" opacity=".6"/>`).join('')}`;
 return `<rect width="${W}" height="${H}" fill="#050403"/>${rock(124,'#141210',40,.5)}${helmet(760,600,2.6,1)}
  <g transform="translate(1340 520)"><rect x="-150" y="-220" width="300" height="440" rx="20" fill="#2a2a2e"/><rect x="-110" y="-150" width="220" height="80" rx="8" fill="#101810"/>
  <text x="0" y="-92" text-anchor="middle" font-family="Mont" font-weight="700" font-size="54" fill="#8af08a">12 h</text><path d="M-60 40 L60 40 M-60 90 L60 90" stroke="#4a4a50" stroke-width="12"/></g>
  <path d="M1000 520 C1100 480 1140 440 1190 420" stroke="#1a1a1a" stroke-width="18" fill="none"/>`};
/* ---------- 124: Bakhyt-aga. e=calm|stern|fear|lamp ---------- */
S[124]=()=>{const e=qp('e','calm'),lamp=e=='lamp';
 const eye=(x,y)=>e=='fear'?`<path d="M${x-30} ${y} C${x-12} ${y-18} ${x+12} ${y-18} ${x+30} ${y} C${x+12} ${y+12} ${x-12} ${y+12} ${x-30} ${y}Z" fill="#efe8de"/><circle cx="${x}" cy="${y-2}" r="7" fill="#1a1008"/>`
  :`<path d="M${x-30} ${y} Q${x} ${y-12} ${x+30} ${y}" stroke="#1a0e06" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y+2}" r="6" fill="#1a1008"/>`;
 const br=e=='stern'?'M850 470 Q890 470 930 486 M990 486 Q1030 470 1070 470':e=='fear'?'M850 480 Q890 462 930 456 M990 456 Q1030 462 1070 480':'M850 474 Q890 464 930 472 M990 472 Q1030 464 1070 474';
 return `<defs><radialGradient id="bg124" cx="50%" cy="${lamp?'90%':'30%'}" r="80%"><stop offset="0" stop-color="${lamp?'#3a2e1a':'#3a3630'}"/><stop offset="1" stop-color="#030303"/></radialGradient>
 <radialGradient id="sk124" cx="45%" cy="${lamp?'80%':'40%'}" r="65%"><stop offset="0" stop-color="${lamp?'#e8c088':'#b08a62'}"/><stop offset="1" stop-color="#3a2416"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg124)"/>
 <path d="M560 1080 C580 860 740 800 960 800 C1180 800 1340 860 1360 1080Z" fill="#2a2e34"/><path d="M720 1080 L760 880 M1200 1080 L1160 880" stroke="#c8a020" stroke-width="14" opacity=".8"/>
 <path d="M820 470 C805 620 850 730 920 772 C945 786 975 786 1000 772 C1070 730 1115 620 1100 470 C1090 340 830 340 820 470Z" fill="url(#sk124)"/>
 <path d="M850 650 C870 760 930 790 960 790 C990 790 1050 760 1070 650 C1040 720 1000 740 960 742 C920 740 880 720 850 650Z" fill="#9a9690" opacity=".7"/>
 <path d="${br}" stroke="#8a8680" stroke-width="10" fill="none" stroke-linecap="round"/>${eye(890,530)}${eye(1030,530)}
 <path d="M880 500 q10 8 20 0 M1020 500 q10 8 20 0 M870 600 q30 14 50 0 M1000 600 q30 14 50 0" stroke="#5a3a24" stroke-width="3" fill="none" opacity=".6"/>
 <path d="M960 550 C955 590 945 615 950 626 C958 634 970 634 978 628" stroke="#5a3420" stroke-width="4" fill="none"/>
 ${e=='fear'?`<ellipse cx="960" cy="690" rx="22" ry="16" fill="#2a0c08"/>`:`<path d="M915 690 Q960 ${e=='calm'?712:696} 1005 690" stroke="#4a2414" stroke-width="5" fill="none"/>`}
 <path d="M790 440 C780 300 1140 300 1130 440 L1160 450 C1160 470 760 470 760 450Z" fill="#c8a020"/><path d="M930 318 L990 318 L986 440 L934 440Z" fill="#a88010" opacity=".6"/>
 <rect x="924" y="350" width="72" height="50" rx="10" fill="#2a2a2a"/><circle cx="960" cy="375" r="17" fill="${lamp||e=='calm'||e=='stern'?'#fff6c8':'#4a4a40'}"/>${lamp?'<circle cx="960" cy="375" r="80" fill="#fff0a0" opacity=".35" filter="url(#b20)"/>':''}
 ${lamp?`<rect width="${W}" height="${H}" fill="#000" opacity=".15"/>`:''}`};
/* ---------- 125: Sergei. v=0 grin with a horse skull, 1 terrified ---------- */
S[125]=()=>{const v=qp('v',0),t=v==1;
 return `<defs><radialGradient id="bg125" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="${t?'#2a2a30':'#4a4438'}"/><stop offset="1" stop-color="#030303"/></radialGradient>
 <radialGradient id="sk125" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${t?'#d8c8b8':'#e8c0a0'}"/><stop offset="1" stop-color="#6a4a3a"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg125)"/>
 <path d="M560 1080 C580 860 740 800 960 800 C1180 800 1340 860 1360 1080Z" fill="#3a4a5a"/>
 <path d="M825 470 C810 620 850 730 920 772 C945 786 975 786 1000 772 C1070 730 1110 620 1095 470 C1085 340 835 340 825 470Z" fill="url(#sk125)"/>
 <path d="M830 470 C830 400 860 380 900 380 C940 390 1000 380 1050 380 C1090 390 1096 420 1094 470 C1080 430 1040 420 960 420 C880 420 840 430 830 470Z" fill="#c8a060"/>
 <circle cx="890" cy="530" r="44" fill="none" stroke="#1a1a1a" stroke-width="6"/><circle cx="1030" cy="530" r="44" fill="none" stroke="#1a1a1a" stroke-width="6"/><path d="M934 530 L986 530" stroke="#1a1a1a" stroke-width="6"/>
 <circle cx="890" cy="530" r="${t?7:10}" fill="#1a2a4a"/><circle cx="1030" cy="530" r="${t?7:10}" fill="#1a2a4a"/>
 <path d="M850 ${t?470:480} Q890 ${t?450:470} 930 ${t?466:478} M990 ${t?466:478} Q1030 ${t?450:470} 1070 ${t?470:480}" stroke="#8a6a3a" stroke-width="7" fill="none" stroke-linecap="round"/>
 <path d="M960 560 C955 600 945 620 950 630 C958 638 970 638 978 632" stroke="#8a5a40" stroke-width="4" fill="none"/>
 ${t?`<ellipse cx="960" cy="695" rx="24" ry="30" fill="#2a0c08"/><path d="M1080 520 q8 30 0 50 M840 560 q-6 24 0 40" stroke="#c8e0f0" stroke-width="5" fill="none" opacity=".7"/>`:`<path d="M890 670 Q960 740 1030 670 Q960 700 890 670Z" fill="#5a1410"/><path d="M905 674 Q960 690 1015 672" fill="#f2ece4"/>`}
 <path d="M790 440 C780 300 1140 300 1130 440 L1160 450 C1160 470 760 470 760 450Z" fill="#e8e4dc"/><rect x="924" y="350" width="72" height="50" rx="10" fill="#2a2a2a"/><circle cx="960" cy="375" r="17" fill="#fff6c8"/>
 ${t?'':`<g transform="translate(1420 760) rotate(-10)"><path d="M-160 0 C-170 -80 -120 -160 -40 -180 L120 -150 C170 -130 180 -60 150 -10 L80 40 L-40 50Z" fill="#e0d8c4"/><ellipse cx="-40" cy="-90" rx="30" ry="22" fill="#1a1612"/><path d="M60 -20 l20 30 l20 -30 l20 30" stroke="#8a826e" stroke-width="5" fill="none"/></g>
  <path d="M1200 1080 C1220 900 1260 840 1300 800" stroke="#3a4a5a" stroke-width="60" fill="none"/>`}`};
/* ---------- 126: the grandson's video. v=0 chat, 1 borehole camera 00:12, 2 00:35 the eye turns, 3 signal lost ---------- */
S[126]=()=>{const v=qp('v',0);
 const cam=(o,ly)=>`<rect x="0" y="0" width="${W}" height="${H}" fill="#020303"/><g opacity=".9">${bigEye(960,560,620,560,o,0,ly,1)}</g>
  <circle cx="960" cy="560" r="720" fill="none" stroke="#000" stroke-width="420"/><rect width="${W}" height="${H}" fill="#0a2010" opacity=".25"/>
  ${[...Array(60)].map((_,i)=>`<rect x="0" y="${i*18}" width="${W}" height="2" fill="#fff" opacity=".04"/>`).join('')}
  <text x="70" y="90" font-family="Mont" font-weight="700" font-size="40" fill="#e8f0e8">CAM-2 · ● REC</text><text x="70" y="1020" font-family="Mont" font-weight="700" font-size="40" fill="#e8f0e8">DEPTH 600.4 m</text>
  <text x="1850" y="1020" text-anchor="end" font-family="Mont" font-weight="700" font-size="40" fill="#e8f0e8">00:${v==2?'35':'12'}</text>`;
 if(v==1)return cam(0,0)+`<ellipse cx="960" cy="560" rx="560" ry="500" fill="none" stroke="#3a4a3a" stroke-width="6" opacity=".7"/><ellipse cx="960" cy="560" rx="300" ry="270" fill="none" stroke="#3a4a3a" stroke-width="3" opacity=".5"/><ellipse cx="960" cy="470" rx="110" ry="40" fill="#e8f0d8" opacity=".45" filter="url(#b6)"/>`;if(v==2)return cam(.8,-120);
 if(v==3)return `<rect width="${W}" height="${H}" fill="#101010"/>${[...Array(900)].map((_,i)=>{const r=rng(i)();return `<rect x="${(i*137)%W}" y="${(i*71)%H}" width="${4+r*16}" height="3" fill="#fff" opacity="${(r*.6).toFixed(2)}"/>`}).join('')}
  <text x="960" y="560" text-anchor="middle" font-family="Mont" font-weight="700" font-size="80" fill="#ff4a3a">SIGNAL LOST</text><text x="1850" y="1020" text-anchor="end" font-family="Mont" font-weight="700" font-size="40" fill="#e8f0e8">00:40</text>`;
 return `<defs><radialGradient id="bg126" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#2a2a30"/><stop offset="1" stop-color="#020306"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg126)"/>
 <circle cx="960" cy="540" r="420" fill="#6a8ac8" opacity=".12" filter="url(#b40)"/>
 <rect x="740" y="90" width="440" height="900" rx="56" fill="#0c0e12" stroke="#3a3e46" stroke-width="6"/><rect x="760" y="110" width="400" height="860" rx="44" fill="#0e1620"/>
 <rect x="760" y="110" width="400" height="90" rx="44" fill="#1a2634"/><text x="960" y="168" text-anchor="middle" font-family="Mont" font-weight="700" font-size="32" fill="#fff">Daniyar</text>
 <rect x="800" y="250" width="320" height="250" rx="20" fill="#020303"/><ellipse cx="960" cy="375" rx="110" ry="80" fill="#000"/><circle cx="960" cy="375" r="34" fill="#fff" opacity=".85"/><path d="M948 358 L978 375 L948 392Z" fill="#000"/>
 <text x="810" y="480" font-family="Mont" font-weight="600" font-size="20" fill="#9ab">0:40</text>
 <rect x="800" y="530" width="320" height="140" rx="20" fill="#2a5a8a"/><text x="820" y="580" font-family="Mont" font-weight="600" font-size="24" fill="#fff">Ata, look at this.</text><text x="820" y="620" font-family="Mont" font-weight="600" font-size="24" fill="#fff">35th second… 🤔</text>
 <text x="1100" y="655" text-anchor="end" font-family="Mont" font-weight="600" font-size="18" fill="#cde">02:47</text>
 <path d="M1180 1080 C1200 900 1240 820 1300 760 C1340 720 1360 640 1340 600 L1260 640 C1240 700 1200 740 1160 760Z" fill="#9a7458"/>`};
/* ---------- 127: v=0 the five-year-plan banner in the mine office, 1 the newspaper ---------- */
S[127]=()=>{const v=qp('v',0);
 if(v==1)return `<rect width="${W}" height="${H}" fill="#2a2018"/><g transform="rotate(-3 960 540)"><rect x="360" y="80" width="1200" height="940" fill="#e8e0c8"/>
  <text x="960" y="190" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="62" fill="#1a1a1a">ИНДУСТРИАЛЬНАЯ КАРАГАНДА</text><path d="M400 220 L1520 220 M400 230 L1520 230" stroke="#1a1a1a" stroke-width="3"/>
  <text x="420" y="270" font-family="Mont" font-weight="600" font-size="24" fill="#3a3a3a">14 декабря 1979 г.</text>
  <text x="420" y="370" font-family="Mont" font-weight="700" font-size="66" fill="#1a1a1a">АВАРИЯ НА ШАХТЕ</text>
  <rect x="420" y="410" width="520" height="380" fill="#5a5a5a"/><path d="M600 790 L640 470 L720 470 L760 790 M600 600 L760 600 M620 520 L740 520" stroke="#2a2a2a" stroke-width="10" fill="none"/><circle cx="680" cy="460" r="40" fill="none" stroke="#2a2a2a" stroke-width="10"/><rect x="420" y="410" width="520" height="380" fill="#e8e0c8" opacity=".2"/>
  ${[...Array(14)].map((_,i)=>`<rect x="980" y="${420+i*30}" width="${480-(i%4)*40}" height="12" fill="#5a5a5a"/>`).join('')}${[...Array(6)].map((_,i)=>`<rect x="420" y="${830+i*30}" width="${1040-(i%3)*60}" height="12" fill="#5a5a5a"/>`).join('')}
  <text x="980" y="880" font-family="Mont" font-weight="700" font-size="30" fill="#1a1a1a" opacity=".0">.</text></g>${night(.15)}`;
 return `<rect width="${W}" height="${H}" fill="#3a3a32"/><rect x="200" y="200" width="1520" height="300" fill="#b81a1a"/>
  <text x="960" y="330" text-anchor="middle" font-family="Mont" font-weight="700" font-size="96" fill="#f4e4b0">ПЛАН — ЗАКОН!</text><text x="960" y="430" text-anchor="middle" font-family="Mont" font-weight="700" font-size="48" fill="#f4e4b0">ПЯТИЛЕТКУ — ДОСРОЧНО!</text>
  <path d="M1500 260 l30 60 l60 0 l-50 40 l20 60 l-60 -36 l-60 36 l20 -60 l-50 -40 l60 0Z" fill="#f4c040"/>
  <rect x="300" y="560" width="1320" height="520" fill="#5a4a38"/><rect x="340" y="600" width="400" height="260" fill="#e8e0c8"/><path d="M380 640 L700 640 M380 690 L700 690 M380 740 L640 740" stroke="#5a5a5a" stroke-width="10"/>
  <circle cx="1300" cy="760" r="120" fill="#1a1a1a" opacity=".5"/>${night(.25)}`};
/* ---------- 128: young Erlan. v=0 calm, 1 scared in dust and lamplight, 2 in total darkness ---------- */
S[128]=()=>{const v=qp('v',0),dk=v==2,dust=qp('dust',0);
 const eye=(x,y)=>`<path d="M${x-32} ${y} C${x-12} ${y-16} ${x+12} ${y-16} ${x+32} ${y} C${x+12} ${y+10} ${x-12} ${y+10} ${x-32} ${y}Z" fill="#f2ebe2"/><circle cx="${x+(v?-6:2)}" cy="${y-1}" r="${v?8:11}" fill="#2a1a10"/><circle cx="${x+(v?-6:2)}" cy="${y-1}" r="4.5" fill="#000"/>`;
 return `<defs><radialGradient id="bg128" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="${dk?'#0a0a0c':v==1?'#4a3a24':'#3a3a3a'}"/><stop offset="1" stop-color="#020202"/></radialGradient>
 <radialGradient id="sk128" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${dk?'#3a3430':'#c89468'}"/><stop offset="1" stop-color="${dk?'#0a0806':'#4a2a18'}"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg128)"/>
 <path d="M600 1080 C620 880 760 820 960 820 C1160 820 1300 880 1320 1080Z" fill="${dk?'#0c0c10':'#2a3440'}"/>
 <path d="M815 460 C800 610 850 735 920 778 C945 792 975 792 1000 778 C1070 735 1120 610 1105 460 C1095 330 825 330 815 460Z" fill="url(#sk128)"/>
 ${v==1?`<path d="M830 560 q40 30 20 80 M1060 520 q-20 40 10 90" stroke="#1a1410" stroke-width="16" fill="none" opacity=".5"/>`:''}
 ${eye(890,530)}${eye(1030,530)}<path d="M852 ${v?466:480} Q890 ${v?452:468} 930 ${v?470:478} M990 ${v?470:478} Q1030 ${v?452:468} 1068 ${v?466:480}" stroke="#120808" stroke-width="9" fill="none" stroke-linecap="round"/>
 ${dk?'':'<path d="M960 550 C955 590 945 615 950 626 C958 634 970 634 978 628" stroke="#6a3a24" stroke-width="4" fill="none"/>'}
 ${v?`<ellipse cx="960" cy="690" rx="20" ry="24" fill="#2a0e0a"/>`:`<path d="M915 690 Q960 708 1005 690" stroke="#5a2a1a" stroke-width="5" fill="none"/>`}${dk?'<path d="M1040 560 q6 30 0 60" stroke="#8a9aaa" stroke-width="4" fill="none" opacity=".6"/>':''}
 <path d="M790 440 C780 300 1140 300 1130 440 L1160 450 C1160 470 760 470 760 450Z" fill="${dk?'#2a2410':'#c8a020'}"/><rect x="924" y="350" width="72" height="50" rx="10" fill="#1a1a1a"/><circle cx="960" cy="375" r="17" fill="${dk?'#1a1a18':'#fff6c8'}"/>
 ${dust||v==1?[...Array(120)].map((_,i)=>{const r=rng(i+9);return `<circle cx="${(r()*W).toFixed(0)}" cy="${(r()*H).toFixed(0)}" r="${(1+r()*4).toFixed(1)}" fill="#c8b890" opacity="${(.2+r()*.4).toFixed(2)}"/>`}).join('')+`<rect width="${W}" height="${H}" fill="#6a5a40" opacity=".18"/>`:''}
 ${dk?`<rect width="${W}" height="${H}" fill="#000" opacity=".35"/>`:''}`};
/* ---------- 129: old Erlan at home ---------- */
S[129]=()=>`<defs><radialGradient id="bg129" cx="30%" cy="30%" r="90%"><stop offset="0" stop-color="#6a4a2a"/><stop offset="1" stop-color="#0a0604"/></radialGradient>
 <radialGradient id="sk129" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#b8906a"/><stop offset="1" stop-color="#4a2e1c"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg129)"/>
 <rect x="1300" y="160" width="360" height="300" fill="#1a2440"/><path d="M1480 160 L1480 460 M1300 310 L1660 310" stroke="#3a2a1a" stroke-width="16"/>
 <path d="M560 1080 C580 860 740 800 960 800 C1180 800 1340 860 1360 1080Z" fill="#4a4a52"/><path d="M880 800 L960 900 L1040 800" stroke="#2a2a30" stroke-width="16" fill="none"/>
 <path d="M820 470 C805 620 850 730 920 772 C945 786 975 786 1000 772 C1070 730 1115 620 1100 470 C1090 330 830 330 820 470Z" fill="url(#sk129)"/>
 <path d="M812 470 C800 360 860 300 960 300 C1060 300 1120 360 1108 470 C1090 400 1040 370 960 368 C880 370 830 400 812 470Z" fill="#c8c4bc"/>
 <path d="M852 480 Q890 468 930 476 M990 476 Q1030 468 1068 480" stroke="#d8d4cc" stroke-width="11" fill="none" stroke-linecap="round"/>
 <path d="M860 530 Q890 518 920 530 M1000 530 Q1030 518 1060 530" stroke="#1a0e06" stroke-width="6" fill="none"/><circle cx="890" cy="533" r="6" fill="#1a1008"/><circle cx="1030" cy="533" r="6" fill="#1a1008"/>
 <path d="M860 420 q100 -16 200 0 M850 590 q30 20 60 6 M1010 596 q30 14 60 -6 M880 640 q-20 40 0 80 M1040 640 q20 40 0 80" stroke="#5a3a24" stroke-width="3" fill="none" opacity=".7"/>
 <path d="M960 550 C955 590 945 615 950 626 C958 634 970 634 978 628" stroke="#5a3420" stroke-width="4" fill="none"/><path d="M900 690 Q960 680 1020 690 Q960 704 900 690Z" fill="#9a9690"/><path d="M915 700 Q960 708 1005 700" stroke="#4a2414" stroke-width="4" fill="none"/>`;
})();
