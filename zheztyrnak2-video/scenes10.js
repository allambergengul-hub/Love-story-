/* ===== SHAITAN episode 2D scenes (100-109) ===== */
(()=>{
const dustSwirl=(seed,cx,by,h,w0,w1,n,col='#8a6a44',op=.5)=>{const r=rng(seed);let s='';for(let i=0;i<n;i++){const t=r(),y=by-t*h,w=w0+(w1-w0)*t,dx=(r()-.5)*w*.3;
 s+=`<ellipse cx="${(cx+dx+Math.sin(t*9+seed)*w*.15).toFixed(0)}" cy="${y.toFixed(0)}" rx="${(w*(.4+r()*.6)).toFixed(0)}" ry="${(6+r()*14).toFixed(0)}" fill="none" stroke="${col}" stroke-width="${(2+r()*7).toFixed(1)}" opacity="${(op*(.3+r()*.7)).toFixed(2)}"/>`}return s};
const steppeSky=(id,k)=>{const c={day:['#5a86b8','#d8d2b8'],dusk:['#2a2040','#e09a68'],night:['#02040c','#16244a']}[k];return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`};
const hills=(y,col,seed,amp=60)=>{const r=rng(seed);let d=`M0 ${y}`;for(let x=0;x<=W;x+=120)d+=` Q${x+60} ${y-amp*r()} ${x+120} ${y-amp*.3*r()}`;return `<path d="${d} L${W} ${H} L0 ${H}Z" fill="${col}"/>`};
const shHat=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130 0 C-130 -260 130 -260 130 0Z" fill="#050404"/><path d="M-160 0 C-160 -40 160 -40 160 0 C160 30 -160 30 -160 0Z" fill="#2a2018"/></g>`;
/* ---------- 100: title ---------- */
S[100]=()=>`${steppeSky('t100','dusk')}${hills(760,'#3a2a2a',100,80)}${hills(860,'#1a1414',101,50)}
 ${dustSwirl(100,1640,880,620,40,230,90,'#5a3a24',.6)}${dustSwirl(102,1640,880,620,30,200,40,'#c89a64',.35)}
 <text x="760" y="520" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="210" letter-spacing="26" fill="#f0d8b0" filter="url(#glow)">SHAITAN</text>
 <text x="760" y="620" text-anchor="middle" font-family="Corm" font-style="italic" font-size="62" fill="#f4e4cc">The Devil's Wedding</text>
 <path d="M440 655 L1080 655" stroke="#c88a50" stroke-width="2" opacity=".7"/>
 <text x="760" y="715" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" letter-spacing="8" fill="#c8b4a0">KAZAKH HORROR LEGENDS</text>`;
/* ---------- 101: parchment legend k=1 wedding in the whirlwind, 2 sit+spit, 3 knife into it, 4 rider at the yurt ---------- */
const pFig=(x,y,s,arms)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 L-6 -60 L6 -60 L14 0"/><path d="M-10 -60 L-12 -120 L12 -120 L10 -60Z" fill="#4a2e16" fill-opacity=".35"/><circle cx="0" cy="-136" r="14"/>${arms?'<path d="M-10 -110 L-34 -150 M10 -110 L34 -150"/>':'<path d="M-10 -110 L-24 -70 M10 -110 L24 -70"/>'}</g>`;
S[101]=()=>{const k=qp('k',1);let g='',lab='КҰЙЫН · KUIYN';
 const funnel=`<path d="M860 820 C840 700 760 560 700 300 M1060 820 C1080 700 1160 560 1220 300" stroke-width="5"/>${[...Array(9)].map((_,i)=>`<ellipse cx="960" cy="${800-i*60}" rx="${60+i*30}" ry="${10+i*3}" fill="none" stroke-dasharray="${14+i*2} 10"/>`).join('')}`;
 if(k==1){lab='THE SHAITANS\' WEDDING';g=funnel+[0,1,2,3,4,5].map(i=>pFig(860+i*40,780-(i%2)*14,.55,1)).join('')}
 if(k==2){lab='SIT · SPIT · BISMILLAH';g=`<g transform="translate(700 800)"><path d="M-60 0 C-60 -60 -20 -100 20 -100 C60 -100 80 -60 70 0Z" fill="#4a2e16" fill-opacity=".3"/><circle cx="0" cy="-130" r="26"/><path d="M-30 -140 l-30 -10 M-34 -128 l-34 -4 M-30 -116 l-30 6" stroke-dasharray="6 6"/></g>
  <g transform="translate(780 330) scale(.6)" opacity=".6">${funnel}</g><path d="M200 820 L1720 820"/>`}
 if(k==3){lab='NEVER THROW IRON';g=funnel+`<path d="M300 760 C500 560 700 520 900 560" stroke-dasharray="16 12"/><path d="M900 560 L960 560 M920 548 L960 560 L920 572" stroke-width="6"/>${pFig(300,820,1.1,0)}<path d="M200 820 L1720 820"/>`}
 if(k==4){lab='HE COMES TO ASK';g=`<path d="M1200 820 L1200 700 C1200 600 1500 600 1500 700 L1500 820Z" fill="#4a2e16" fill-opacity=".15"/><path d="M1320 820 L1320 730 L1380 730 L1380 820" fill="#4a2e16" fill-opacity=".5"/>
  <g transform="translate(700 820)"><path d="M-120 -130 C-120 -170 100 -170 110 -130 C110 -100 -100 -100 -120 -130Z" fill="#4a2e16" fill-opacity=".6"/><path d="M-90 -110 L-90 0 M-60 -110 L-60 0 M60 -110 L60 0 M90 -110 L90 0"/>
  <path d="M100 -150 C120 -190 140 -220 150 -240"/><path d="M-30 -160 L-30 -260 L20 -260 L20 -160Z" fill="#4a2e16" fill-opacity=".8"/><path d="M-40 -270 C-40 -320 30 -320 30 -270Z" fill="#4a2e16"/></g><path d="M200 820 L1720 820"/>`}
 return parch(g,lab)};
/* ---------- 102: the stranger. v=0 face in shadow under the hat; 1 scare: burnt-paper face; 2 a face made of dust in the whirlwind ---------- */
S[102]=()=>{const v=qp('v',0),r=rng(102);
 if(v==1)return `<defs><radialGradient id="b102" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#3a1a0a"/><stop offset="1" stop-color="#050202"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#b102)"/>
  <path d="M760 380 C740 640 820 860 960 900 C1100 860 1180 640 1160 380 C1120 220 800 220 760 380Z" fill="#cfc6b4"/>
  ${[...Array(26)].map(()=>{const x=780+r()*360,y=300+r()*560;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l${(r()*60-30).toFixed(0)} ${(r()*60-30).toFixed(0)} l${(r()*50-25).toFixed(0)} ${(r()*50-25).toFixed(0)}" stroke="#3a2a1a" stroke-width="${(2+r()*4).toFixed(1)}" fill="none"/>`}).join('')}
  <path d="M800 430 C840 300 1080 300 1120 430 C1090 380 1020 360 960 360 C900 360 830 380 800 430Z" fill="#6a5a44" opacity=".6"/>
  <ellipse cx="880" cy="530" rx="58" ry="74" fill="#050202"/><ellipse cx="1040" cy="530" rx="58" ry="74" fill="#050202"/><circle cx="880" cy="540" r="10" fill="#ff5a1a"/><circle cx="1040" cy="540" r="10" fill="#ff5a1a"/>
  <path d="M840 720 C880 820 1040 820 1080 720 C1040 760 880 760 840 720Z" fill="#050202"/>${[...Array(14)].map((_,i)=>`<path d="M${852+i*16} ${728+Math.sin(i/13*Math.PI)*30} l6 ${i%2?28:20} l6 ${i%2?-28:-20}" fill="#e8e0cc"/>`).join('')}
  ${shHat(960,350,1.35)}`;
 if(v==2)return `<rect width="${W}" height="${H}" fill="#120a06"/>${dustSwirl(120,960,1100,1200,200,900,160,'#7a5a3a',.6)}
  <g opacity=".55"><ellipse cx="960" cy="520" rx="220" ry="280" fill="#a8885c" opacity=".35" filter="url(#b20)"/><ellipse cx="880" cy="480" rx="44" ry="54" fill="#0a0604"/><ellipse cx="1040" cy="480" rx="44" ry="54" fill="#0a0604"/>
  <path d="M860 660 C900 720 1020 720 1060 660 C1020 690 900 690 860 660Z" fill="#0a0604"/></g><circle cx="880" cy="486" r="7" fill="#ff7a2a"/><circle cx="1040" cy="486" r="7" fill="#ff7a2a"/>${dustSwirl(121,960,1100,1200,300,1000,60,'#c89a64',.35)}`;
 return `<defs><radialGradient id="b102" cx="50%" cy="80%" r="80%"><stop offset="0" stop-color="#e08a50"/><stop offset=".5" stop-color="#5a2a24"/><stop offset="1" stop-color="#140a10"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#b102)"/>
  <path d="M560 1080 C580 820 720 740 960 740 C1200 740 1340 820 1360 1080Z" fill="#060405"/><path d="M960 740 L940 1080" stroke="#1a1416" stroke-width="5"/>
  <path d="M800 420 C780 600 840 720 960 740 C1080 720 1140 600 1120 420Z" fill="#0e0a0c"/>${shHat(960,440,1.55)}
  <circle cx="900" cy="560" r="9" fill="#ff7a2a"/><circle cx="1020" cy="560" r="9" fill="#ff7a2a"/><circle cx="900" cy="560" r="26" fill="#ff5a1a" opacity=".25" filter="url(#b6)"/><circle cx="1020" cy="560" r="26" fill="#ff5a1a" opacity=".25" filter="url(#b6)"/>
  <path d="M900 660 Q960 690 1020 660" stroke="#2a1a1a" stroke-width="4" fill="none"/>`};
/* ---------- 103: the knife. c=0 in a hand, 1 gone: black drops on the grass, 2 the empty drawer, 3 on the groom's belt ---------- */
const pchak=(x,y,s,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><defs><linearGradient id="bl103" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c8d0da"/><stop offset="1" stop-color="#6a7480"/></linearGradient></defs>
 <path d="M0 -24 L420 -18 C460 -10 470 0 480 6 L0 26Z" fill="url(#bl103)" stroke="#4a5460" stroke-width="3"/><path d="M20 -10 L400 -8" stroke="#8a96a4" stroke-width="2"/>
 <rect x="-30" y="-34" width="34" height="68" rx="6" fill="#c8a040"/><path d="M-280 -26 C-300 -26 -310 -10 -310 0 C-310 14 -300 28 -280 28 L-30 30 L-30 -30Z" fill="#e8dcc0"/>
 ${[0,1,2,3,4].map(i=>`<path d="M${-260+i*50} -24 L${-240+i*50} 26" stroke="#8a7a58" stroke-width="3"/>`).join('')}<circle cx="-290" cy="0" r="6" fill="#5a4a2a"/></g>`;
S[103]=()=>{const c=qp('c',0),r=rng(103);
 if(c==1)return `<rect width="${W}" height="${H}" fill="#6a7040"/>${[...Array(500)].map(()=>{const x=r()*W,y=r()*H;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(r()*20-10).toFixed(0)} -${(20+r()*40).toFixed(0)} ${(r()*30-15).toFixed(0)} -${(40+r()*50).toFixed(0)}" stroke="${['#8a9450','#5a6030','#a8a060'][Math.floor(r()*3)]}" stroke-width="4" fill="none"/>`}).join('')}
  <ellipse cx="960" cy="560" rx="420" ry="220" fill="#4a3a24" opacity=".35"/>${[...Array(22)].map(()=>`<ellipse cx="${(700+r()*520).toFixed(0)}" cy="${(420+r()*300).toFixed(0)}" rx="${(8+r()*30).toFixed(0)}" ry="${(6+r()*18).toFixed(0)}" fill="#0a0404"/>`).join('')}
  <path d="M960 560 m-40 0 a40 40 0 1 0 80 0" stroke="#0a0404" stroke-width="6" fill="none"/>`;
 if(c==2)return `<rect width="${W}" height="${H}" fill="#1a1612"/><rect x="260" y="200" width="1400" height="760" fill="#5a3e26"/><rect x="320" y="260" width="1280" height="640" fill="#2a1c10"/>
  <rect x="320" y="260" width="1280" height="640" fill="none" stroke="#7a5a3a" stroke-width="10"/><path d="M500 560 C700 520 1100 520 1400 560" stroke="#8a6a40" stroke-width="3" opacity=".4" stroke-dasharray="10 8"/>
  <path d="M640 520 L1260 530 L1270 600 L640 610Z" fill="#000" opacity=".4"/>${night(.35)}`;
 if(c==3)return `<rect width="${W}" height="${H}" fill="#0c0808"/><path d="M0 0 L${W} 0 L${W} ${H} L0 ${H}Z" fill="#160e0e"/><rect x="0" y="380" width="${W}" height="120" fill="#3a2414"/>
  <path d="M760 400 L1160 400 L1140 900 L780 900Z" fill="#1a0e0a"/>${pchak(980,640,1.1,88)}<rect width="${W}" height="${H}" fill="#ff5a1a" opacity=".08"/>`;
 return `<defs><radialGradient id="b103" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#d8c8a0"/><stop offset="1" stop-color="#5a4a30"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#b103)"/>
  <path d="M0 900 C300 860 500 700 640 640 L760 600 L780 720 C600 800 400 940 300 1080 L0 1080Z" fill="#c89468"/><path d="M640 640 C660 600 720 580 770 600 L790 700 C740 720 690 720 660 700Z" fill="#b8845a"/>
  ${pchak(800,640,1.3,-8)}`};
/* ---------- 104: Nurlan close-up. v=0 boy grinning, 1 boy scared, 2 adult ---------- */
S[104]=()=>{const v=qp('v',0),ad=v==2;
 const eye=(x,y)=>`<path d="M${x-32} ${y} C${x-12} ${y-16} ${x+12} ${y-16} ${x+32} ${y} C${x+12} ${y+10} ${x-12} ${y+10} ${x-32} ${y}Z" fill="#f2ebe2"/><circle cx="${x+2}" cy="${y-1}" r="${v==1?8:12}" fill="#2a1a10"/><circle cx="${x+2}" cy="${y-1}" r="5" fill="#000"/><circle cx="${x-1}" cy="${y-5}" r="3" fill="#fff"/>`;
 return `<defs><radialGradient id="bg104" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${ad?'#3a3a44':v==1?'#4a2a1a':'#8a9a6a'}"/><stop offset="1" stop-color="${ad?'#0a0a10':'#1a140c'}"/></radialGradient>
 <radialGradient id="sk104" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#c89468"/><stop offset="1" stop-color="#6a4228"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg104)"/>
 <path d="M620 1080 C640 890 760 830 960 830 C1160 830 1280 890 1300 1080Z" fill="${ad?'#2a2e36':'#ece8de'}"/><path d="M900 760 L1020 760 L1030 850 L890 850Z" fill="#b07a50"/>
 <path d="M820 460 C805 610 850 730 920 775 C945 790 975 790 1000 775 C1070 730 1115 610 1100 460 C1090 330 830 330 820 460Z" fill="url(#sk104)"/>
 <path d="M806 470 C790 320 880 270 960 270 C1050 270 1130 320 1114 470 C1090 400 1040 370 960 368 C880 370 830 400 806 470Z" fill="${ad?'#2a2420':'#0e0a0a'}"/>
 ${ad?`<path d="M830 420 q130 -40 260 0" stroke="#8a8a88" stroke-width="6" fill="none" opacity=".6"/>`:`<path d="M812 400 C820 300 1100 300 1108 400Z" fill="#141414"/><path d="M812 398 L1108 398" stroke="#e8e0c8" stroke-width="10"/><path d="M880 360 q40 -30 80 0 q40 30 80 0" stroke="#e8e0c8" stroke-width="7" fill="none"/>`}
 ${eye(890,530)}${eye(1030,530)}<path d="M852 ${v==1?470:478} Q890 ${v==1?452:462} 930 ${v==1?466:474} M990 ${v==1?466:474} Q1030 ${v==1?452:462} 1068 ${v==1?470:478}" stroke="#120808" stroke-width="8" fill="none" stroke-linecap="round"/>
 <path d="M960 550 C955 590 945 615 950 626 C958 634 970 634 978 628" stroke="#7a4a30" stroke-width="4" fill="none"/>
 ${v==0?`<path d="M890 668 Q960 740 1035 664 Q960 700 890 668Z" fill="#5a1410"/><path d="M905 672 Q960 690 1020 668" fill="#f2ece4"/>`:v==1?`<ellipse cx="960" cy="690" rx="26" ry="34" fill="#3a0e0a"/>`:`<path d="M910 690 Q960 700 1010 690" stroke="#5a3a2a" stroke-width="5" fill="none"/><path d="M860 640 q100 120 200 0 L1060 700 Q960 800 860 700Z" fill="#2a2420" opacity=".35"/>`}`};
/* ---------- 105: Azhe. e=calm|stern|fear, lamp=1, h=white ---------- */
S[105]=()=>{const e=qp('e','calm'),lamp=qp('lamp',0),wh=qp('h','')=='white';
 const eye=(x,y)=>e=='fear'?`<path d="M${x-30} ${y} C${x-12} ${y-18} ${x+12} ${y-18} ${x+30} ${y} C${x+12} ${y+12} ${x-12} ${y+12} ${x-30} ${y}Z" fill="#f2ebe2"/><circle cx="${x}" cy="${y-2}" r="7" fill="#1a1008"/>`
  :`<path d="M${x-30} ${y} Q${x} ${y-12} ${x+30} ${y}" stroke="#2a1608" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y+2}" r="6" fill="#1a1008"/>`;
 const br=e=='stern'?'M850 470 Q890 470 930 486 M990 486 Q1030 470 1070 470':e=='fear'?'M850 480 Q890 462 930 456 M990 456 Q1030 462 1070 480':'M850 474 Q890 464 930 472 M990 472 Q1030 464 1070 474';
 return `<defs><radialGradient id="bg105" cx="40%" cy="40%" r="80%"><stop offset="0" stop-color="${lamp?'#7a4a2a':'#5a4a3a'}"/><stop offset="1" stop-color="#0a0604"/></radialGradient>
 <radialGradient id="sk105" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#b8906a"/><stop offset="1" stop-color="#5a3a24"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg105)"/>
 <path d="M560 1080 C580 860 740 800 960 800 C1180 800 1340 860 1360 1080Z" fill="#3a3048"/>
 <path d="M720 520 C700 300 840 200 960 196 C1080 200 1220 300 1200 520 C1210 700 1150 860 960 880 C770 860 710 700 720 520Z" fill="#ece8de"/>
 <path d="M830 470 C815 610 855 720 925 765 C948 778 972 778 995 765 C1065 720 1105 610 1090 470 C1080 380 840 380 830 470Z" fill="url(#sk105)"/>
 ${wh?`<path d="M836 450 C850 400 1070 400 1084 450 C1050 420 870 420 836 450Z" fill="#f8f8f8"/>`:`<path d="M836 450 C850 400 1070 400 1084 450 C1050 420 870 420 836 450Z" fill="#6a6a6a"/>`}
 <path d="M820 410 C840 360 1080 360 1100 410" stroke="#ece8de" stroke-width="40" fill="none"/>
 ${eye(890,535)}${eye(1030,535)}<path d="${br}" stroke="${wh?'#f0f0f0':'#8a8478'}" stroke-width="8" fill="none" stroke-linecap="round"/>
 <path d="M960 555 C952 600 942 625 950 636 C958 644 972 644 980 636" stroke="#6a4028" stroke-width="5" fill="none"/>
 <path d="M860 590 q14 30 4 60 M1060 590 q-14 30 -4 60 M870 520 q-10 10 -24 6 M1050 520 q10 10 24 6" stroke="#5a3a24" stroke-width="3" fill="none" opacity=".7"/>
 ${e=='fear'?`<ellipse cx="960" cy="690" rx="22" ry="26" fill="#2a0e0a"/>`:e=='stern'?`<path d="M915 688 L1005 688" stroke="#4a2a1a" stroke-width="6"/>`:`<path d="M915 684 Q960 704 1005 684" stroke="#5a2a1a" stroke-width="5" fill="none"/>`}
 ${lamp?`<rect width="${W}" height="${H}" fill="#ff9a40" opacity=".12"/>`:''}`};
/* ---------- 106: Asel close-up. v=0 smiling, 1 possessed (black eyes), 2 veiled bride ---------- */
S[106]=()=>{const v=qp('v',0),pos=v==1,br=v==2;const skin=pos||br?'#d0c8c0':'#d4a27a';
 const eye=(x,y)=>pos?`<ellipse cx="${x}" cy="${y}" rx="34" ry="30" fill="#020101"/><circle cx="${x+6}" cy="${y-8}" r="4" fill="#5a3a2a"/>`:br?`<path d="M${x-30} ${y} Q${x} ${y+14} ${x+30} ${y}" stroke="#3a2a2a" stroke-width="5" fill="none"/>`
  :`<path d="M${x-30} ${y} C${x-12} ${y-16} ${x+12} ${y-16} ${x+30} ${y} C${x+12} ${y+12} ${x-12} ${y+12} ${x-30} ${y}Z" fill="#f2ebe2"/><circle cx="${x+2}" cy="${y-1}" r="12" fill="#2a1a10"/><circle cx="${x+2}" cy="${y-1}" r="5" fill="#000"/><circle cx="${x-1}" cy="${y-5}" r="3.4" fill="#fff"/>`;
 return `<defs><radialGradient id="bg106" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${pos?'#3a1a10':br?'#3a3028':'#c8a860'}"/><stop offset="1" stop-color="${pos?'#050202':'#1a140c'}"/></radialGradient>
 <radialGradient id="sk106" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="${pos?'#6a5a50':'#7a4a2a'}"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg106)"/>
 <path d="M820 470 C760 640 740 900 720 1080 M1100 470 C1160 640 1180 900 1200 1080" stroke="#0e0808" stroke-width="44" fill="none" stroke-linecap="round"/>
 <path d="M640 1080 C660 900 770 850 960 850 C1150 850 1260 900 1280 1080Z" fill="${br?'#f4f0e8':pos?'#e8e4dc':'#e8b830'}"/><path d="M905 780 L1015 780 L1025 860 L895 860Z" fill="${skin}"/>
 <path d="M830 470 C815 620 855 735 925 780 C948 793 972 793 995 780 C1065 735 1105 620 1090 470 C1080 340 840 340 830 470Z" fill="url(#sk106)"/>
 <path d="M816 480 C800 320 880 276 960 276 C1040 276 1120 320 1104 480 C1080 400 1030 380 960 378 C890 380 840 400 816 480Z" fill="#0e0808"/>
 ${eye(892,540)}${eye(1028,540)}<path d="M960 560 C955 595 948 615 952 624 C958 630 968 630 974 624" stroke="#7a4a30" stroke-width="4" fill="none"/>
 ${pos?`<path d="M880 680 Q960 760 1040 680 Q960 712 880 680Z" fill="#1a0404"/><path d="M890 684 Q960 704 1030 684" stroke="#d8d0c0" stroke-width="5" fill="none"/>`:br?`<path d="M930 690 Q960 696 990 690" stroke="#7a5a5a" stroke-width="4" fill="none"/>`:`<path d="M900 676 Q960 730 1020 676 Q960 700 900 676Z" fill="#7a1a1a"/>`}
 ${!pos&&!br?`<ellipse cx="862" cy="620" rx="30" ry="16" fill="#e08070" opacity=".4"/><ellipse cx="1058" cy="620" rx="30" ry="16" fill="#e08070" opacity=".4"/>`:''}
 ${br?`<path d="M700 1080 C700 600 760 220 960 200 C1160 220 1220 600 1220 1080Z" fill="#ffffff" opacity=".45"/><path d="M880 240 C880 150 1040 150 1040 240" fill="#e8e0d0"/><path d="M960 160 L960 60" stroke="#c8a040" stroke-width="10"/><circle cx="960" cy="56" r="16" fill="#d8b040"/>${dustSwirl(160,960,1080,1080,300,700,40,'#8a6a44',.3)}`:''}
 ${pos?`<rect width="${W}" height="${H}" fill="#300000" opacity=".25"/>`:''}`};
/* ---------- 107: signs. k=0 black milk, 1 sheep in a ring, 2 backward footprints in dust, 4 dogs under the cart ---------- */
S[107]=()=>{const k=qp('k',0),r=rng(107+k);
 if(k==0)return `<rect width="${W}" height="${H}" fill="#2a1c12"/><rect x="0" y="700" width="${W}" height="380" fill="#5a3a22"/>
  <ellipse cx="960" cy="720" rx="460" ry="120" fill="#e8e0d0"/><ellipse cx="960" cy="700" rx="400" ry="92" fill="#050303"/><ellipse cx="900" cy="680" rx="120" ry="18" fill="#3a3030" opacity=".6"/>
  <path d="M500 720 C520 900 1400 900 1420 720" fill="#d8d0c0"/><path d="M560 760 C700 800 1220 800 1360 760" stroke="#2a5aa0" stroke-width="12" fill="none"/>${night(.25)}`;
 if(k==1)return `${steppeSky('s107','dusk')}<rect x="0" y="420" width="${W}" height="660" fill="#5a5a30"/>${hills(430,'#3a3a24',107,40)}
  ${[...Array(7)].map((_,i)=>{const a=i/7*Math.PI*2,x=960+Math.cos(a)*420,y=760+Math.sin(a)*170,rot=a*180/Math.PI+180;return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(rot).toFixed(0)}) scale(1.4 .8)"><ellipse cx="0" cy="0" rx="70" ry="40" fill="#e4dccc"/><ellipse cx="70" cy="0" rx="24" ry="18" fill="#2a2420"/><path d="M-40 30 l-20 20 M-10 34 l-10 24 M20 34 l10 22" stroke="#2a2420" stroke-width="7"/></g>`}).join('')}
  <circle cx="960" cy="760" r="26" fill="#1a0a06"/>${night(.3)}`;
 if(k==2)return `<rect width="${W}" height="${H}" fill="#8a6e4a"/>${[...Array(300)].map(()=>`<circle cx="${(r()*W).toFixed(0)}" cy="${(r()*H).toFixed(0)}" r="${(1+r()*3).toFixed(1)}" fill="#6a5034" opacity=".5"/>`).join('')}
  ${[0,1,2,3,4,5].map(i=>{const x=420+i*230,y=i%2?600:480;return `<g transform="translate(${x} ${y}) rotate(-90)"><path d="M-70 -34 C-90 -34 -100 0 -90 30 C-70 46 -40 40 -36 20 L-30 -20 C-36 -32 -50 -36 -70 -34Z" fill="#3a2a18"/>
   <path d="M10 -40 C60 -44 100 -20 100 0 C100 24 60 42 10 38 C-6 30 -6 -30 10 -40Z" fill="#3a2a18"/>${[0,1,2,3,4].map(j=>`<ellipse cx="${-112}" cy="${-30+j*15}" rx="10" ry="7" fill="#3a2a18"/>`).join('')}</g>`}).join('')}
  <path d="M200 900 L400 900 M300 880 L200 900 L300 920" stroke="#f4e4c8" stroke-width="6" fill="none" opacity=".0"/>${night(.15)}`;
 return `${steppeSky('s107b','dusk')}<rect x="0" y="560" width="${W}" height="520" fill="#4a4428"/>
  <rect x="520" y="420" width="900" height="80" fill="#5a3a20"/><path d="M600 500 L600 900 M1340 500 L1340 900" stroke="#3a2410" stroke-width="30"/><circle cx="620" cy="860" r="90" fill="none" stroke="#2a1a0a" stroke-width="20"/><circle cx="1320" cy="860" r="90" fill="none" stroke="#2a1a0a" stroke-width="20"/>
  <rect x="520" y="500" width="900" height="400" fill="#0a0806" opacity=".7"/>
  ${[[820,820],[1100,830]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="120" ry="50" fill="#8a7a60"/><ellipse cx="110" cy="-10" rx="44" ry="34" fill="#8a7a60"/><path d="M90 -40 l-20 -20 M130 -40 l10 -24" stroke="#6a5a40" stroke-width="12"/><circle cx="124" cy="-14" r="6" fill="#f0e8d8"/><circle cx="124" cy="-14" r="3" fill="#000"/></g>`).join('')}${night(.35)}`};
/* ---------- 109: ending. v=0 car on the road + whirlwind (w=1), wave=1 daughter waving; v=1 hotel room at night, x=1 tall man at the window ---------- */
S[109]=()=>{const v=qp('v',0),w=qp('w',0),wave=qp('wave',0),x=qp('x',0);
 if(v==1)return `<rect width="${W}" height="${H}" fill="#0a0c16"/><rect x="1200" y="160" width="460" height="560" fill="#1a2440"/><rect x="1200" y="160" width="460" height="560" fill="none" stroke="#2a2a34" stroke-width="20"/><path d="M1430 160 L1430 720 M1200 440 L1660 440" stroke="#2a2a34" stroke-width="12"/>
  ${x?`<g transform="translate(1430 720)"><path d="M-90 0 C-96 -200 -80 -360 -50 -420 L50 -420 C80 -360 96 -200 90 0Z" fill="#020203"/><ellipse cx="0" cy="-470" rx="40" ry="50" fill="#020203"/>${shHat(0,-490,.5)}<circle cx="-14" cy="-470" r="5" fill="#ff7a2a"/><circle cx="14" cy="-470" r="5" fill="#ff7a2a"/></g>`:''}
  <rect x="0" y="760" width="${W}" height="320" fill="#1a1620"/><path d="M200 700 L1100 700 L1140 860 L160 860Z" fill="#d8d4e0" opacity=".25"/>
  <g transform="translate(560 700)"><ellipse cx="0" cy="0" rx="300" ry="60" fill="#e8e4f0" opacity=".3"/><ellipse cx="-200" cy="-30" rx="44" ry="40" fill="#d4a27a" opacity=".75"/><path d="M-246 -40 C-240 -90 -160 -90 -154 -40Z" fill="#100a0a"/>
  <ellipse cx="-214" cy="-30" rx="5" ry="6" fill="#120808"/><ellipse cx="-188" cy="-30" rx="5" ry="6" fill="#120808"/></g>${night(.35)}`;
 const r=rng(109);
 return `${steppeSky('s109','day')}${hills(560,'#7a8a58',109,60)}<rect x="0" y="600" width="${W}" height="480" fill="#8a9a5a"/>
  <path d="M760 600 L1160 600 L1700 1080 L220 1080Z" fill="#4a4a50"/><path d="M960 600 L960 1080" stroke="#e8e0c0" stroke-width="10" stroke-dasharray="40 40"/>
  ${w?`${dustSwirl(109,960,640,520,30,170,90,'#8a6a44',.6)}${dustSwirl(110,960,640,520,20,150,40,'#c8a070',.4)}`:''}
  <path d="M0 1080 L0 760 C200 700 500 690 700 700 L760 1080Z" fill="#14161c"/><path d="M1920 1080 L1920 760 C1720 700 1420 690 1220 700 L1160 1080Z" fill="#14161c"/>
  <path d="M0 640 C400 600 1520 600 1920 640 L1920 560 L0 560Z" fill="#101216"/><rect x="0" y="0" width="${W}" height="80" fill="#101216"/>
  <rect x="140" y="80" width="1640" height="500" fill="#ffffff" opacity=".06"/>
  <g transform="translate(330 1080)"><path d="M-170 0 C-170 -200 -100 -260 0 -260 C100 -260 170 -200 170 0Z" fill="#6a8ac8"/><ellipse cx="0" cy="-330" rx="80" ry="90" fill="#100a0a"/><ellipse cx="-84" cy="-320" rx="14" ry="22" fill="#c89468"/><ellipse cx="84" cy="-320" rx="14" ry="22" fill="#c89468"/>
   <path d="M76 -360 C120 -320 120 -260 100 -220" stroke="#100a0a" stroke-width="30" stroke-linecap="round" fill="none"/>
   ${wave?`<path d="M120 -200 C200 -260 230 -360 220 -440" stroke="#6a8ac8" stroke-width="50" stroke-linecap="round" fill="none"/><ellipse cx="222" cy="-470" rx="34" ry="40" fill="#d4a27a"/>`:``}</g>`};

})();
