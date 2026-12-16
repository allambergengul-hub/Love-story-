/* ===== OBYR episode 2D scenes (70-77) ===== */
const fireOrb=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*5}" fill="#ff2a0a" opacity=".22" filter="url(#b40)"/><circle cx="${x}" cy="${y}" r="${r*2.2}" fill="#ff5a1a" opacity=".6" filter="url(#b40)"/>
 <circle cx="${x}" cy="${y}" r="${r}" fill="#ffb060"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#fff0c0"/>`;
/* ---------- 70: title ---------- */
S[70]=()=>`<defs><linearGradient id="redTxt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd0a0"/><stop offset=".45" stop-color="#e0401c"/><stop offset="1" stop-color="#6a0e06"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="#05040a"/>${mist(70,600,950,8,.06)}
 <path d="M0 900 C400 880 800 910 1200 890 C1500 880 1700 900 1920 890 L1920 1080 L0 1080Z" fill="#0a0808"/>
 ${[...Array(9)].map((_,i)=>`<path d="M${120+i*210} 900 l0 ${-40-(i*37)%50} q20 -30 40 0 l0 ${40+(i*37)%50}Z" fill="#0e0c10"/>`).join('')}
 ${fireOrb(1480,860,26)}
 <text x="960" y="580" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="230" letter-spacing="40" fill="url(#redTxt)" filter="url(#glow)">OBYR</text>
 <text x="960" y="680" text-anchor="middle" font-family="Corm" font-style="italic" font-size="58" fill="#d8c8c0">The Thing That Leaves the Grave</text>
 <path d="M660 715 L1260 715" stroke="#a03018" stroke-width="2" opacity=".7"/>
 <text x="960" y="775" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" letter-spacing="8" fill="#8f9ab4">KAZAKH HORROR LEGENDS</text>`;
/* ---------- 71: parchment legend ---------- */
const pGrave=(x,y,s,hole)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-220 0 C-200 -90 200 -90 220 0Z" fill="#4a2e16" fill-opacity=".2"/><path d="M-40 -60 L-40 -260 C-40 -310 40 -310 40 -260 L40 -60"/><path d="M-12 -250 a22 22 0 1 0 24 -4 a16 16 0 1 1 -24 4Z" fill="#4a2e16" fill-opacity=".5"/>
 ${hole?`<ellipse cx="110" cy="-34" rx="16" ry="8" fill="#4a2e16"/><path d="M110 -44 C120 -90 90 -120 110 -160" stroke-dasharray="8 8"/>`:''}</g>`;
const pHouse=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-160 0 L-160 -160 L160 -160 L160 0Z" fill="#4a2e16" fill-opacity=".12"/><path d="M-180 -160 L180 -160"/><path d="M-110 -120 L-40 -120 L-40 -60 L-110 -60Z" fill="#4a2e16" fill-opacity=".35"/><path d="M40 0 L40 -110 L100 -110 L100 0"/></g>`;
const pBall=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#a02a12" fill-opacity=".55"/>${[...Array(8)].map((_,i)=>{const a=i/8*Math.PI*2;return `<path d="M${(x+Math.cos(a)*r*1.3).toFixed(0)} ${(y+Math.sin(a)*r*1.3).toFixed(0)} l${(Math.cos(a)*r*.6).toFixed(0)} ${(Math.sin(a)*r*.6).toFixed(0)}" stroke="#a02a12"/>`}).join('')}`;
S[71]=()=>{const k=qp('k',1);let g='',lab='ОБЫР';
 if(k==1)g=`${pGrave(960,800,1.5,1)}<path d="M200 800 L1700 800"/>`;
 if(k==2){lab='THE BALL OF FIRE';g=`${pGrave(420,800,.9,1)}${pBall(820,760,34)}${pBall(1060,770,26)}${pBall(1280,770,20)}<path d="M480 770 C700 740 1100 760 1500 770" stroke-dasharray="14 10"/>${pHouse(1560,800,.7)}<path d="M200 800 L1750 800"/>`}
 if(k==3){lab='THE YOUNGEST BLOOD';g=`${pHouse(960,800,1.5)}${pBall(720,760,40)}<path d="M200 800 L1700 800"/>`}
 return parch(g,lab)};
/* ---------- 72: Aruzhan close-up. v=0 teasing, 1 pale & sick, 2 healthy, 3 marks on the neck ---------- */
S[72]=()=>{const v=qp('v',0),sick=v==1||v==3,happy=v==0||v==2;
 const skin=sick?'#d8d0c8':'#d6a47e',bg=sick?['#2a3040','#0a0c14']:v==2?['#8a7050','#2a2018']:['#6a5a48','#201810'];
 const eye=(x,y)=>sick?`<path d="M${x-34} ${y} Q${x} ${y+12} ${x+34} ${y}" stroke="#2a1a1a" stroke-width="6" fill="none"/><path d="M${x-30} ${y+22} q30 12 60 0" stroke="#7a6a90" stroke-width="10" fill="none" opacity=".45"/>`
  :`<path d="M${x-36} ${y} C${x-16} ${y-16} ${x+16} ${y-16} ${x+36} ${y} C${x+16} ${y+12} ${x-16} ${y+12} ${x-36} ${y}Z" fill="#f2ebe2"/><circle cx="${x}" cy="${y-1}" r="12" fill="#2a1a10"/><circle cx="${x}" cy="${y-1}" r="6" fill="#000"/><circle cx="${x-3}" cy="${y-5}" r="3" fill="#fff"/><path d="M${x-36} ${y} C${x-16} ${y-16} ${x+16} ${y-16} ${x+36} ${y}" stroke="#120808" stroke-width="5" fill="none"/>`;
 const lying=sick;
 return `<defs><radialGradient id="bg72" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient>
 <radialGradient id="sk72" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="${sick?'#8a8a90':'#7a5038'}"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg72)"/>
 ${lying?`<path d="M200 200 C700 140 1220 140 1720 200 C1800 420 1800 720 1720 960 C1220 1020 700 1020 200 960 C120 720 120 420 200 200Z" fill="#cfc8bc" opacity=".55"/>`:''}
 <path d="M770 640 C740 420 800 280 960 270 C1120 280 1180 420 1150 640 C1150 760 1140 900 1120 1080 L800 1080 C780 900 770 760 770 640Z" fill="#0e0a0c"/>
 <path d="M650 1080 C670 900 770 840 960 840 C1150 840 1250 900 1270 1080Z" fill="${sick?'#e6e0d6':'#b02a24'}"/>
 <path d="M900 760 L1020 760 L1030 860 L890 860Z" fill="${sick?'#c8c0b8':'#b8885e'}"/>
 
 <path d="M820 470 C810 600 850 720 920 770 C945 785 975 785 1000 770 C1070 720 1110 600 1100 470 C1090 340 830 340 820 470Z" fill="url(#sk72)"/>
 <path d="M800 500 C790 340 880 270 960 272 C1050 274 1130 340 1120 500 C1090 400 1040 360 960 352 C880 360 830 400 800 500Z" fill="#0e0a0c"/>
 ${eye(890,525)}${eye(1030,525)}${v==3?`<circle cx="995" cy="800" r="34" fill="#6a3a8a" opacity=".35"/><circle cx="995" cy="800" r="13" fill="#2a1a5a"/><circle cx="1040" cy="790" r="34" fill="#6a3a8a" opacity=".35"/><circle cx="1040" cy="790" r="13" fill="#2a1a5a"/>`:''}
 <path d="M${sick?855:850} 475 Q890 ${sick?470:462} 930 478 M990 478 Q1030 ${sick?470:462} ${sick?1065:1070} 475" stroke="#120808" stroke-width="7" fill="none" stroke-linecap="round"/>
 <path d="M960 545 C955 585 945 612 950 624 C958 632 970 632 978 626" stroke="${sick?'#9a9090':'#8a6048'}" stroke-width="4" fill="none"/>
 ${happy?`<path d="M905 672 Q960 ${v==0?722:712} 1015 672" stroke="#7a2a24" stroke-width="7" fill="${v==0?'#5a1410':'none'}"/><circle cx="860" cy="620" r="26" fill="#e07a6a" opacity=".35"/><circle cx="1060" cy="620" r="26" fill="#e07a6a" opacity=".35"/>`
  :`<path d="M930 680 Q960 672 990 680" stroke="#7a6a6a" stroke-width="5" fill="none"/>`}
 ${sick?`<rect width="${W}" height="${H}" fill="#0a1638" opacity=".45" style="mix-blend-mode:multiply"/>`:''}`};
/* ---------- 73: the hole in the grave. st=1 stake driven in, scr=1 scratch marks, br=1 warm breath ---------- */
S[73]=()=>{const st=qp('st',0),scr=qp('scr',0),day=scr;const r=rng(73);
 return `<defs><radialGradient id="e73" cx="50%" cy="55%" r="70%"><stop offset="0" stop-color="${day?'#8a7458':'#6a4a30'}"/><stop offset=".6" stop-color="${day?'#5a4634':'#2a1a10'}"/><stop offset="1" stop-color="#0a0604"/></radialGradient>
 <radialGradient id="h73" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000"/><stop offset=".7" stop-color="#0a0604"/><stop offset="1" stop-color="#2a1a10" stop-opacity="0"/></radialGradient>
 <radialGradient id="lp73" cx="15%" cy="20%" r="80%"><stop offset="0" stop-color="#ffb060" stop-opacity="${day?0:.35}"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#e73)"/>
 ${[...Array(160)].map(()=>`<ellipse cx="${(r()*W).toFixed(0)}" cy="${(r()*H).toFixed(0)}" rx="${(4+r()*16).toFixed(0)}" ry="${(3+r()*9).toFixed(0)}" fill="${r()<.5?'#1a0e08':'#8a6a48'}" opacity="${(.15+r()*.3).toFixed(2)}"/>`).join('')}
 ${[...Array(14)].map(()=>{const x=r()*W,y=r()*H;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(r()*40-20).toFixed(0)} -30 ${(r()*30-15).toFixed(0)} -70" stroke="#3a3218" stroke-width="3" fill="none"/>`}).join('')}
 <ellipse cx="960" cy="600" rx="150" ry="90" fill="url(#h73)"/><ellipse cx="960" cy="600" rx="78" ry="46" fill="#000"/>
 ${qp('br',0)&&!st?[0,1,2,3].map(i=>`<ellipse cx="${960+i*14}" cy="${520-i*90}" rx="${70+i*40}" ry="${30+i*16}" fill="#ffd0a0" opacity="${.32-i*.06}" filter="url(#b40)"/>`).join(''):''}
 ${st?`<path d="M930 600 L940 120 L980 110 L990 600Z" fill="#cdb890"/><path d="M948 590 L955 130" stroke="#9a8460" stroke-width="4"/><ellipse cx="960" cy="114" rx="22" ry="8" fill="#a8946c"/>
  <path d="M880 610 C900 640 1020 640 1040 610" stroke="#1a0e08" stroke-width="10" fill="none"/>`:''}
 ${scr?[...Array(9)].map((_,i)=>{const a=i/9*Math.PI*2,x=960+Math.cos(a)*190,y=600+Math.sin(a)*120;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l${(Math.cos(a)*90).toFixed(0)} ${(Math.sin(a)*60).toFixed(0)} M${(x+12).toFixed(0)} ${(y+8).toFixed(0)} l${(Math.cos(a)*80).toFixed(0)} ${(Math.sin(a)*54).toFixed(0)} M${(x-12).toFixed(0)} ${(y-8).toFixed(0)} l${(Math.cos(a)*70).toFixed(0)} ${(Math.sin(a)*50).toFixed(0)}" stroke="#0a0604" stroke-width="7" stroke-linecap="round"/>`}).join(''):''}
 <rect width="${W}" height="${H}" fill="url(#lp73)"/>${day?'':night(.25)}`};
/* ---------- 74: the obyr's face (scare) ---------- */
S[74]=()=>`<defs><radialGradient id="bg74" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#3a0a06"/><stop offset="1" stop-color="#050202"/></radialGradient>
 <radialGradient id="sk74" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#4a3a2a"/><stop offset="1" stop-color="#140c08"/></radialGradient>
 <radialGradient id="ey74"><stop offset="0" stop-color="#fff4c0"/><stop offset=".3" stop-color="#ff3010"/><stop offset="1" stop-color="#ff1000" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg74)"/>
 <path d="M560 1080 C540 700 640 240 960 200 C1280 240 1380 700 1360 1080Z" fill="url(#sk74)"/>
 ${[...Array(26)].map((_,i)=>{const r=rng(i+740);const x=640+r()*640,y=260+r()*760;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(r()*60-30).toFixed(0)} ${(r()*40).toFixed(0)} ${(r()*90-45).toFixed(0)} ${(20+r()*50).toFixed(0)}" stroke="#0a0604" stroke-width="${(2+r()*5).toFixed(1)}" fill="none" opacity=".7"/>`}).join('')}
 <path d="M700 470 C760 420 880 420 920 470 C880 520 760 530 700 470Z M1000 470 C1040 420 1160 420 1220 470 C1160 530 1040 520 1000 470Z" fill="#080404"/>
 <circle cx="810" cy="472" r="70" fill="url(#ey74)"/><circle cx="1110" cy="472" r="70" fill="url(#ey74)"/><circle cx="810" cy="472" r="9" fill="#fff"/><circle cx="1110" cy="472" r="9" fill="#fff"/>
 <path d="M940 520 L920 640 L1000 640 L980 520" fill="#0a0604" opacity=".7"/>
 <path d="M700 740 C780 700 1140 700 1220 740 C1180 900 740 900 700 740Z" fill="#080202"/>
 ${[...Array(15)].map((_,i)=>`<path d="M${720+i*33} ${742-Math.sin(i/14*Math.PI)*20} l14 ${60+(i%3)*14} l14 ${-60-(i%3)*14}Z" fill="#cfc4a8"/>`).join('')}
 ${[...Array(13)].map((_,i)=>`<path d="M${760+i*31} ${870-Math.sin(i/12*Math.PI)*26} l13 ${-46-(i%2)*14} l13 ${46+(i%2)*14}Z" fill="#b8ac90"/>`).join('')}
 <rect width="${W}" height="${H}" fill="#ff0000" opacity=".08"/>`;
/* ---------- 75: Kosbay watching through his window ---------- */
S[75]=()=>`<defs><radialGradient id="c75" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#3a3428"/><stop offset="1" stop-color="#0a0806"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#8a7458"/><rect x="420" y="120" width="1080" height="860" fill="#3a2a1a"/><rect x="470" y="170" width="980" height="760" fill="url(#c75)"/>
 <path d="M680 930 C700 760 800 700 960 700 C1120 700 1220 760 1240 930Z" fill="#141216"/>
 <ellipse cx="960" cy="520" rx="150" ry="185" fill="#c8bfae"/><path d="M810 470 C810 300 1110 300 1110 470 C1040 400 880 400 810 470Z" fill="#0a0a0c"/>
 <path d="M880 650 C910 760 1010 760 1040 650 C1000 680 920 680 880 650Z" fill="#dcd8d0"/>
 <circle cx="900" cy="520" r="15" fill="#0a0606"/><circle cx="1020" cy="520" r="15" fill="#0a0606"/><circle cx="904" cy="516" r="4" fill="#d8d0c0"/><circle cx="1024" cy="516" r="4" fill="#d8d0c0"/>
 <path d="M850 478 l70 16 M1070 478 l-70 16" stroke="#2a2420" stroke-width="10" stroke-linecap="round"/><path d="M920 630 L1000 630" stroke="#5a4a40" stroke-width="7"/>
 <path d="M860 560 q20 20 10 50 M1060 560 q-20 20 -10 50" stroke="#8a7a68" stroke-width="4" fill="none"/>
 <rect x="470" y="170" width="980" height="760" fill="#9ab0c8" opacity=".12"/><path d="M520 220 L760 520 M600 220 L820 500" stroke="#fff" stroke-width="10" opacity=".08"/>
 <rect x="952" y="170" width="16" height="760" fill="#3a2a1a"/><rect x="470" y="540" width="980" height="16" fill="#3a2a1a"/>
 <rect width="${W}" height="${H}" fill="#0a1638" opacity=".35" style="mix-blend-mode:multiply"/>`;
/* ---------- 76: hands raising the aspen stake (POV) ---------- */
S[76]=()=>`<defs><radialGradient id="g76" cx="30%" cy="80%" r="80%"><stop offset="0" stop-color="#ffa050" stop-opacity=".45"/><stop offset="1" stop-color="#ffa050" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#0a0c14"/>${stars(120,76,500)}
 <path d="M0 760 C400 720 1200 740 1920 720 L1920 1080 L0 1080Z" fill="#2a1e14"/><ellipse cx="960" cy="880" rx="520" ry="120" fill="#3a2a1a"/><ellipse cx="1010" cy="880" rx="26" ry="12" fill="#000"/>
 <g transform="rotate(-8 960 400)"><path d="M930 60 L990 60 L1000 640 L960 720 L920 640Z" fill="#d8c49c"/><path d="M948 80 L952 640" stroke="#9a8460" stroke-width="5"/><path d="M972 100 L974 620" stroke="#b8a47c" stroke-width="3"/>
 <path d="M820 300 C860 260 920 250 950 270 L960 330 C930 350 870 350 830 340Z" fill="#d2a07a"/><path d="M1100 330 C1060 290 1000 280 970 300 L962 360 C990 380 1050 380 1090 370Z" fill="#d2a07a"/>
 <path d="M700 1080 L830 340 L900 350 L840 1080Z M1260 1080 L1090 370 L1030 380 L1120 1080Z" fill="#1e2a4a"/></g>
 <rect width="${W}" height="${H}" fill="url(#g76)"/>`;
/* ---------- 77: pills thrown into the stove ---------- */
S[77]=()=>`<rect width="${W}" height="${H}" fill="#1a1008"/><rect x="360" y="180" width="1200" height="900" rx="30" fill="#d8d0c0"/><rect x="560" y="420" width="800" height="520" rx="20" fill="#0a0604"/>
 ${fire(960,900,2.2)}<circle cx="960" cy="720" r="420" fill="#ff7a2a" opacity=".25" filter="url(#b40)"/>
 ${[[820,560,0],[900,520,40],[1010,580,-30],[1090,530,70],[960,610,10]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-26" y="-12" width="52" height="24" rx="12" fill="#f4f0e8"/><rect x="0" y="-12" width="26" height="24" rx="0" fill="#e05a4a"/></g>`).join('')}
 <path d="M1500 140 C1400 260 1280 330 1160 380" stroke="#b08a6a" stroke-width="70" stroke-linecap="round" fill="none"/>`;
