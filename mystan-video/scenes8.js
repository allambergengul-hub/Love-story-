/* ===== MYSTAN KEMPIR episode 2D scenes (80-89) ===== */
const yarn=(x,y,r,o={})=>{const rr=rng(Math.round(x*7+y*13));let s=`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.col||'#8a8680'}"/>`;
 for(let i=0;i<(o.n||9);i++){const a=rr()*Math.PI,b=rr()*.8+.2;s+=`<ellipse cx="${x}" cy="${y}" rx="${(r*b).toFixed(1)}" ry="${(r*.98).toFixed(1)}" transform="rotate(${(a*57).toFixed(0)} ${x} ${y})" fill="none" stroke="${o.line||'#5a5650'}" stroke-width="${(r*.05+1).toFixed(1)}" opacity=".7"/>`}
 s+=`<circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.45}" fill="#fff" opacity=".1"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#2a2824" stroke-width="2" opacity=".6"/>`;
 return s};
const tag=(x,y,name,s=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -6 L0 10" stroke="#3a2a1a" stroke-width="2"/><rect x="-46" y="10" width="92" height="30" rx="3" fill="#d8ccb0"/><text x="0" y="31" text-anchor="middle" font-family="Mont" font-weight="700" font-size="17" fill="#3a2010">${name}</text></g>`;
const flames=(x,y,w,h,seed)=>{const r=rng(seed);let s=`<ellipse cx="${x}" cy="${y}" rx="${w*1.2}" ry="${h*.8}" fill="#ff6a10" opacity=".35" filter="url(#b40)"/>`;
 for(let i=0;i<7;i++){const fx=x+(r()-.5)*w*1.4,fh=h*(.5+r()*.7),fw=w*(.2+r()*.2);
  s+=`<path d="M${fx-fw} ${y} C${fx-fw} ${y-fh*.5} ${fx-fw*.2} ${y-fh*.6} ${fx+(r()-.5)*fw} ${y-fh} C${fx+fw*.3} ${y-fh*.6} ${fx+fw} ${y-fh*.4} ${fx+fw} ${y}Z" fill="url(#flame)" opacity=".8"/>`}
 return s};
const NAMES=['AIDOS','ZHANAR','BEKZAT','ALMA','NURLAN','DANA','ERLAN','SAULE','ASKAR','GULIM','TIMUR','AIGUL','ARMAN','ZHAN','ERBOL','MADINA','KAIRAT','ASEL'];
/* ---------- 80: title ---------- */
S[80]=()=>`<defs><linearGradient id="t80" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0ece0"/><stop offset=".5" stop-color="#a8a49a"/><stop offset="1" stop-color="#4a4640"/></linearGradient>
 <linearGradient id="sk80" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03040a"/><stop offset="1" stop-color="#141a2c"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sk80)"/>${stars(140,80,600)}${moon(1560,230,62)}
 <path d="M0 930 C400 910 800 930 1200 915 C1500 905 1700 920 1920 912 L1920 1080 L0 1080Z" fill="#07080c"/>
 <path d="M240 930 L240 820 L300 790 L330 830 L380 800 L420 822 L420 930Z" fill="#0b0c12"/><rect x="290" y="860" width="24" height="30" fill="#ff9a40" opacity=".55"/>
 <path d="M300 860 C600 700 900 980 1200 840 C1400 760 1500 900 1640 830" stroke="#c8c4bc" stroke-width="2" fill="none" opacity=".55"/>
 <g transform="translate(1640 830) rotate(-20)"><path d="M0 -70 L0 70" stroke="#6a4a2a" stroke-width="7"/><ellipse cx="0" cy="40" rx="28" ry="9" fill="#5a3a22"/>${yarn(0,-10,26)}</g>
 <text x="960" y="560" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="190" letter-spacing="26" fill="url(#t80)" filter="url(#glow)">MYSTAN</text>
 <text x="960" y="660" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="64" letter-spacing="34" fill="#b8b2a6">KEMPIR</text>
 <text x="960" y="735" text-anchor="middle" font-family="Corm" font-style="italic" font-size="52" fill="#d8ccc0">The Witch Who Spins Children</text>
 <text x="960" y="800" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" letter-spacing="8" fill="#8f9ab4">KAZAKH HORROR LEGENDS</text>`;
/* ---------- 81: parchment legend ---------- */
const mCrone=(x,y,s,spin=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0 C-70 -60 -60 -120 -20 -170 C0 -196 40 -200 56 -170 C70 -140 60 -110 40 -96 C60 -60 70 -30 66 0Z" fill="#4a2e16" fill-opacity=".75"/>
 <path d="M20 -176 C40 -210 80 -200 76 -168 C70 -150 46 -150 34 -160Z" fill="#4a2e16" fill-opacity=".9"/>
 <path d="M-50 -60 L-110 4" stroke-width="7"/>${spin?`<path d="M60 -110 L120 -70" stroke-width="5"/><path d="M130 -150 L130 -10" stroke-width="6"/><ellipse cx="130" cy="-40" rx="24" ry="8"/><circle cx="130" cy="-100" r="20" fill="#4a2e16" fill-opacity=".3"/>`:''}</g>`;
const mKid=(x,y,s,walk)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-118" r="18"/><path d="M0 -100 L0 -50 M0 -50 L-14 0 M0 -50 L14 0"/>${walk?'<path d="M0 -90 L-12 -50 M0 -90 L12 -50"/>':'<path d="M0 -90 L-22 -66 M0 -90 L24 -104"/>'}</g>`;
const mYurt=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-200 0 L-200 -140 C-120 -230 120 -230 200 -140 L200 0Z" fill="#4a2e16" fill-opacity=".12"/><path d="M-200 -140 L200 -140"/><path d="M-40 0 L-40 -110 L40 -110 L40 0" fill="#4a2e16" fill-opacity=".4"/>${[-150,-90,90,150].map(xx=>`<path d="M${xx} -140 L${xx} 0" stroke-dasharray="6 10"/>`).join('')}</g>`;
S[81]=()=>{const k=qp('k',1);let g='',lab='МЫСТАН КЕМПІР';
 if(k==1)g=`${mCrone(960,800,1.9)}<path d="M200 800 L1700 800"/>`;
 if(k==2){lab='SHE ONLY ASKS';g=`${mYurt(620,800,1.4)}${mCrone(1120,800,1.3,0)}<path d="M1180 640 C1220 620 1260 640 1270 660" stroke-width="5"/>${mKid(1420,800,1.5)}<path d="M200 800 L1750 800"/>`}
 if(k==3){lab='THE THREAD PULLS';g=`${mKid(560,800,1.6,1)}<path d="M560 610 C800 520 1100 700 1380 560" stroke-dasharray="4 8" stroke-width="3"/><path d="M1300 800 L1300 620 L1420 560 L1540 620 L1540 800" fill="#4a2e16" fill-opacity=".2"/><path d="M1400 800 L1400 700 L1460 700 L1460 800" fill="#4a2e16" fill-opacity=".6"/><path d="M200 800 L1750 800"/>`}
 return parch(g,lab)};
/* ---------- 82: the mystan's face. v=0 sweet granny by firelight, 1 true face (wool mouth), 2 grinning in the dark. burn=1 on fire ---------- */
S[82]=()=>{const v=qp('v',0),burn=qp('burn',0),r=rng(82);const mon=v==1;
 const skin=mon?'#8a8478':'#b8946e',bg=mon?['#3a0a06','#060202']:v==2?['#1a1a24','#020204']:['#5a3418','#120804'];
 const eye=(x,y,fl)=>mon?`<ellipse cx="${x}" cy="${y}" rx="40" ry="30" fill="#050302"/><circle cx="${x+fl*4}" cy="${y}" r="7" fill="#f0e8c0"/><circle cx="${x+fl*4}" cy="${y}" r="16" fill="#f0e8c0" opacity=".2" filter="url(#b6)"/>`
  :v==2?`<path d="M${x-32} ${y+4} Q${x} ${y-18} ${x+32} ${y+4} Q${x} ${y+8} ${x-32} ${y+4}Z" fill="#0a0806"/><circle cx="${x}" cy="${y-1}" r="5" fill="#e8d8a0"/>`
  :`<path d="M${x-32} ${y} Q${x} ${y-20} ${x+32} ${y}" stroke="#2a1608" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x-26} ${y+12} q26 10 52 0" stroke="#6a4a30" stroke-width="3" fill="none"/>`;
 const wr=[...Array(16)].map((_,i)=>{const x=820+r()*280,y=380+r()*380;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(18+r()*30).toFixed(0)} ${(r()*10-5).toFixed(0)} ${(40+r()*30).toFixed(0)} ${(r()*8-4).toFixed(0)}" stroke="${mon?'#4a4640':'#7a5638'}" stroke-width="3" fill="none" opacity=".6"/>`}).join('');
 const mouth=mon?`<path d="M860 660 C880 640 1040 640 1060 660 C1060 760 1020 860 960 880 C900 860 860 760 860 660Z" fill="#100a08"/>
  ${[...Array(26)].map(()=>{const x=880+r()*160;return `<path d="M${x.toFixed(0)} 660 C${(x+r()*40-20).toFixed(0)} 760 ${(x+r()*60-30).toFixed(0)} 860 ${(x+r()*80-40).toFixed(0)} ${(960+r()*120).toFixed(0)}" stroke="#a8a49a" stroke-width="${(2+r()*4).toFixed(1)}" fill="none" opacity=".85"/>`}).join('')}`
  :v==2?`<path d="M860 680 Q960 760 1060 680 Q960 730 860 680Z" fill="#1a0a06"/>${[...Array(14)].map((_,i)=>`<path d="M${872+i*14} ${688+Math.sin(i/13*Math.PI)*34} l7 -14 l7 14" fill="#e0d8b8"/>`).join('')}`
  :`<path d="M900 690 Q960 730 1020 690" stroke="#5a2a1a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 return `<defs><radialGradient id="bg82" cx="50%" cy="45%" r="80%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient>
 <radialGradient id="sk82" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="${mon?'#2a2622':'#4a2e1a'}"/></radialGradient>
 <radialGradient id="fl82" cx="${v==0?'15%':'50%'}" cy="100%" r="90%"><stop offset="0" stop-color="${mon?'#ff2a0a':'#ff9a30'}" stop-opacity="${v==2?.15:.55}"/><stop offset="1" stop-color="#ff7a20" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg82)"/>
 <path d="M${mon?560:640} 1080 C${mon?600:660} 820 760 ${mon?700:760} 960 ${mon?690:750} C1160 ${mon?700:760} ${mon?1320:1260} 820 ${mon?1360:1280} 1080Z" fill="#1a120e"/>
 <path d="M${mon?700:740} 560 C${mon?690:730} ${mon?220:300} 1230 ${mon?220:300} ${mon?1220:1180} 560 C${mon?1240:1200} 720 ${mon?1240:1200} 900 ${mon?1280:1230} 1080 L${mon?640:690} 1080 C${mon?680:720} 900 ${mon?680:720} 720 ${mon?700:740} 560Z" fill="#241a16"/>
 <path d="M${mon?800:820} 470 C${mon?790:810} ${mon?640:600} ${mon?820:850} ${mon?800:720} 920 ${mon?850:770} C945 ${mon?870:785} 975 ${mon?870:785} 1000 ${mon?850:770} C${mon?1100:1070} ${mon?800:720} ${mon?1130:1110} ${mon?640:600} ${mon?1120:1100} 470 C1100 340 820 340 ${mon?800:820} 470Z" fill="url(#sk82)"/>
 <path d="M760 520 C760 330 860 290 960 290 C1060 290 1160 330 1160 520 C1120 420 1060 400 960 400 C860 400 800 420 760 520Z" fill="#2e221c"/>
 <path d="M880 400 C900 380 1020 380 1040 400" stroke="#8a8478" stroke-width="10" fill="none" opacity=".7"/>
 ${wr}${eye(885,540,-1)}${eye(1035,540,1)}
 <path d="M960 560 C950 610 935 640 945 652 C955 660 975 660 985 650" stroke="${mon?'#2a2622':'#5a3a24'}" stroke-width="5" fill="none"/>${mouth}
 <rect width="${W}" height="${H}" fill="url(#fl82)"/>
 ${burn?flames(960,1080,500,520,820)+flames(760,500,140,260,821)+flames(1160,560,140,240,822):''}
 ${v==2?night(.35):''}`};
/* ---------- 83: hands. h=0 winding a hair on the spindle, 1 hair round a finger, 2 thread from a girl's hair under the door; o=1 spindle + wool, o=2 matches & red felt ---------- */
const oldHand=(x,y,s,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-70 120 C-80 40 -60 -20 -20 -40 L60 -40 C80 -20 80 40 70 120Z" fill="#8a6a4e"/>
 ${[-44,-14,16,46].map((fx,i)=>`<path d="M${fx} -36 C${fx-4} ${-100-i%2*20} ${fx+6} ${-150-i*6} ${fx+2} ${-180+i*8}" stroke="#8a6a4e" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M${fx-6} ${-90-i*4} q10 6 18 0 M${fx-6} ${-130-i*4} q10 6 18 0" stroke="#5a4030" stroke-width="3" fill="none"/>`).join('')}
 <path d="M60 10 C110 -10 130 -50 120 -90" stroke="#8a6a4e" stroke-width="28" stroke-linecap="round" fill="none"/></g>`;
S[83]=()=>{const h=qp('h',-1),s=qp('o',0),r=rng(83);let g='';
 const warm=`<defs><radialGradient id="bg83" cx="40%" cy="60%" r="80%"><stop offset="0" stop-color="#4a2a14"/><stop offset="1" stop-color="#0a0604"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bg83)"/>`;
 if(h==0||h==1){g=warm+(h==0?`<g transform="translate(1100 540) rotate(-25)"><path d="M0 -420 L0 420" stroke="#6a4a2a" stroke-width="22"/><ellipse cx="0" cy="260" rx="110" ry="34" fill="#5a3a22"/>${yarn(0,-40,150)}</g>
   <path d="M1180 420 C1000 380 800 420 560 300" stroke="#1a1410" stroke-width="2.5" fill="none"/>${oldHand(760,700,1.6,-20)}`
   :`${oldHand(960,760,2.2,0)}${[0,1,2,3,4].map(i=>`<ellipse cx="${958+i*2}" cy="${470-i*16}" rx="34" ry="9" fill="none" stroke="#120c08" stroke-width="2.4"/>`).join('')}<path d="M990 400 C1100 300 1200 340 1300 220" stroke="#120c08" stroke-width="2.4" fill="none"/>`)}
 if(h==2)g=`<rect width="${W}" height="${H}" fill="#05060c"/><rect x="1300" y="0" width="420" height="1080" fill="#0a0c16"/><rect x="1300" y="1000" width="420" height="14" fill="#c8b890" opacity=".35"/>
  <path d="M500 1080 C480 700 560 420 760 400 C960 420 1040 700 1020 1080Z" fill="#141012"/>${[...Array(18)].map((_,i)=>`<path d="M${600+i*14} 420 C${580+i*16} 600 ${590+i*15} 800 ${570+i*18} 1000" stroke="#22181a" stroke-width="5" fill="none"/>`).join('')}
  <path d="M760 520 C900 600 1100 900 1310 1006" stroke="#b8b4ac" stroke-width="2.5" fill="none" opacity=".85"/><path d="M760 520 C900 600 1100 900 1310 1006" stroke="#dcd8d0" stroke-width="8" fill="none" opacity=".15" filter="url(#b6)"/>${night(.25)}`;
 if(s==1)g=warm+`<g transform="translate(960 560) rotate(18)"><path d="M0 -520 L0 520" stroke="#6a4a2a" stroke-width="30"/><ellipse cx="0" cy="320" rx="150" ry="44" fill="#5a3a22"/><ellipse cx="0" cy="312" rx="150" ry="40" fill="none" stroke="#3a2412" stroke-width="5"/>${yarn(0,-60,210,{n:14})}
  ${[...Array(10)].map(()=>`<path d="M${(r()*300-150).toFixed(0)} -260 C${(r()*400-200).toFixed(0)} -400 ${(r()*600-300).toFixed(0)} -480 ${(r()*900-450).toFixed(0)} -560" stroke="#9a968e" stroke-width="2" fill="none" opacity=".6"/>`).join('')}</g>`;
 if(s==2)g=`<rect width="${W}" height="${H}" fill="#06070c"/><ellipse cx="960" cy="640" rx="760" ry="420" fill="#2a3450" opacity=".35" filter="url(#b40)"/>
  <path d="M520 1080 C540 860 600 760 700 720 L1220 720 C1320 760 1380 860 1400 1080Z" fill="#c69a74"/>${[580,700,820].map(x=>`<path d="M${x} 740 C${x+10} 690 ${x+40} 680 ${x+70} 700" stroke="#a07a58" stroke-width="4" fill="none"/>`).join('')}
  <g transform="translate(760 700) rotate(-8)"><rect x="-150" y="-80" width="300" height="160" rx="8" fill="#e0d4b4"/><rect x="-150" y="-80" width="300" height="34" fill="#b8241c"/><text x="0" y="40" text-anchor="middle" font-family="Mont" font-weight="700" font-size="36" fill="#3a2010">СІРІҢКЕ</text><rect x="-150" y="54" width="300" height="20" fill="#6a4a3a"/></g>
  <g transform="translate(1180 690) rotate(10)"><path d="M-130 -90 L130 -100 L140 90 L-120 100Z" fill="#6a5040"/>${[...Array(9)].map((_,i)=>`<path d="M${-110+i*28} -80 l14 160" stroke="#e8201a" stroke-width="7" stroke-dasharray="14 10"/>`).join('')}<path d="M-120 -40 L130 -50 M-118 40 L134 30" stroke="#e8201a" stroke-width="6" stroke-dasharray="12 8"/></g>`;
 return g};
/* ---------- 84: the wall of yarn. n=0 many balls with name tags, 1 the small one "MARAT", 2 burning ---------- */
S[84]=()=>{const n=qp('n',0),r=rng(84);let g=`<defs><radialGradient id="bg84" cx="50%" cy="${n==2?'90%':'70%'}" r="90%"><stop offset="0" stop-color="${n==2?'#8a3a10':'#4a2a16'}"/><stop offset="1" stop-color="#080404"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg84)"/>${[...Array(60)].map(()=>`<path d="M${(r()*W).toFixed(0)} ${(r()*H).toFixed(0)} l${(r()*80-40).toFixed(0)} ${(r()*20).toFixed(0)}" stroke="#1a100a" stroke-width="3" opacity=".5"/>`).join('')}`;
 if(n==1){g+=`<circle cx="960" cy="260" r="10" fill="#3a3028"/><path d="M960 260 L960 420" stroke="#8a8680" stroke-width="3"/>${yarn(960,520,110,{col:'#a8a49c'})}${tag(1010,640,'MARAT',2.2,8)}
  <path d="M960 410 C980 330 1100 200 1400 0" stroke="#bab6ae" stroke-width="2" fill="none" opacity=".8"/>${night(.15)}`;return g}
 let k=0;for(let row=0;row<4;row++)for(let c=0;c<7;c++){const x=230+c*245+(row%2)*90+(r()-.5)*40,y=180+row*230+(r()-.5)*30;if(x>1800)continue;const rad=40+r()*45,old=r()<.4;
  g+=`<circle cx="${x.toFixed(0)}" cy="${(y-rad-30).toFixed(0)}" r="6" fill="#2a2018"/><path d="M${x.toFixed(0)} ${(y-rad-30).toFixed(0)} L${x.toFixed(0)} ${(y-rad).toFixed(0)}" stroke="#6a665e" stroke-width="2"/>${yarn(+x.toFixed(0),+y.toFixed(0),+rad.toFixed(0),{col:old?'#8a7a5a':'#8e8a84',line:old?'#5a4a32':'#5a5650'})}${tag(+(x+rad*.5).toFixed(0),+(y+rad*.6).toFixed(0),NAMES[k++%NAMES.length],.9,(r()-.5)*20)}`}
 if(n==2)g+=flames(500,1080,500,700,841)+flames(1400,1080,500,640,842)+flames(960,700,300,420,843)+`<rect width="${W}" height="${H}" fill="#ff6a10" opacity=".12"/>`;
 return g};
/* ---------- 85: Marat. v=0 grinning, 1 pale sleepwalker ---------- */
S[85]=()=>{const v=qp('v',0),pale=v==1;const skin=pale?'#cfc8c0':'#c98e62';
 const eye=(x,y)=>pale?`<path d="M${x-34} ${y} C${x-14} ${y-14} ${x+14} ${y-14} ${x+34} ${y} C${x+14} ${y+10} ${x-14} ${y+10} ${x-34} ${y}Z" fill="#e8e6ee"/><circle cx="${x}" cy="${y-1}" r="9" fill="#b8bcc8"/><path d="M${x-30} ${y+22} q30 12 60 0" stroke="#6a6a8a" stroke-width="10" fill="none" opacity=".45"/>`
  :`<path d="M${x-34} ${y} C${x-14} ${y-16} ${x+14} ${y-16} ${x+34} ${y} C${x+14} ${y+10} ${x-14} ${y+10} ${x-34} ${y}Z" fill="#f2ebe2"/><circle cx="${x+4}" cy="${y-2}" r="12" fill="#2a1a10"/><circle cx="${x+4}" cy="${y-2}" r="6" fill="#000"/><circle cx="${x+1}" cy="${y-6}" r="3" fill="#fff"/>`;
 return `<defs><radialGradient id="bg85" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${pale?'#1c2236':'#7a6a48'}"/><stop offset="1" stop-color="${pale?'#04060c':'#2a2014'}"/></radialGradient>
 <radialGradient id="sk85" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="${pale?'#6a6a78':'#6a4228'}"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg85)"/>
 <path d="M660 1080 C680 900 770 840 960 840 C1150 840 1240 900 1260 1080Z" fill="${pale?'#c8ccd8':'#3a6a3a'}"/>${pale?'<path d="M700 900 L1220 900 M690 960 L1230 960 M680 1020 L1240 1020" stroke="#8a90a8" stroke-width="10" opacity=".6"/>':'<path d="M900 840 L960 900 L1020 840" fill="#e8e0d0"/>'}
 <path d="M900 760 L1020 760 L1030 860 L890 860Z" fill="${pale?'#b8b4b0':'#b07a50'}"/>
 <ellipse cx="808" cy="560" rx="26" ry="40" fill="${skin}"/><ellipse cx="1112" cy="560" rx="26" ry="40" fill="${skin}"/>
 <path d="M820 470 C810 600 850 720 920 770 C945 785 975 785 1000 770 C1070 720 1110 600 1100 470 C1090 340 830 340 820 470Z" fill="url(#sk85)"/>
 <path d="M806 480 C790 330 880 280 960 280 C1050 280 1130 330 1114 480 C1100 420 1080 400 1060 395 L1040 360 L1010 392 L980 350 L950 390 L920 352 L890 394 C850 400 820 430 806 480Z" fill="#120c0a"/>
 ${eye(890,530)}${eye(1030,530)}
 <path d="M${pale?855:850} 478 Q890 ${pale?474:458} 930 ${pale?482:470} M990 ${pale?482:470} Q1030 ${pale?474:458} ${pale?1065:1070} 478" stroke="#120808" stroke-width="8" fill="none" stroke-linecap="round"/>
 <path d="M960 550 C955 590 945 615 950 626 C958 634 970 634 978 628" stroke="${pale?'#9a9098':'#7a4a30'}" stroke-width="4" fill="none"/>
 ${pale?`<path d="M935 684 Q960 678 985 684" stroke="#7a7080" stroke-width="5" fill="none"/>
  <path d="M1000 300 C1200 200 1400 260 1920 120" stroke="#c8c4bc" stroke-width="3" fill="none" opacity=".8"/><path d="M1000 300 C1200 200 1400 260 1920 120" stroke="#e8e4dc" stroke-width="10" fill="none" opacity=".15" filter="url(#b6)"/>
  <rect width="${W}" height="${H}" fill="#0a1638" opacity=".4" style="mix-blend-mode:multiply"/>`
  :`<path d="M890 668 Q960 ${740} 1035 664 Q960 700 890 668Z" fill="#5a1410"/><path d="M905 672 Q960 690 1020 668" fill="#f2ece4"/><circle cx="850" cy="620" r="26" fill="#e07a5a" opacity=".3"/><circle cx="1070" cy="620" r="26" fill="#e07a5a" opacity=".3"/>`}`};
/* ---------- 86: mother Gulnar (e=smile|worry, dark=1) / adult Serik (who=papa) ---------- */
S[86]=()=>{const e=qp('e','smile'),dark=qp('dark',0),papa=qp('who','')=='papa';const skin=papa?'#c08c64':'#d2a07a';
 const eye=(x,y)=>`<path d="M${x-34} ${y} C${x-14} ${y-15} ${x+14} ${y-15} ${x+34} ${y} C${x+14} ${y+11} ${x-14} ${y+11} ${x-34} ${y}Z" fill="#f2ebe2"/><circle cx="${x}" cy="${y-1}" r="${e=='worry'?9:12}" fill="#2a1a10"/><circle cx="${x}" cy="${y-1}" r="5" fill="#000"/><circle cx="${x-3}" cy="${y-5}" r="3" fill="#fff"/><path d="M${x-34} ${y} C${x-14} ${y-15} ${x+14} ${y-15} ${x+34} ${y}" stroke="#120808" stroke-width="5" fill="none"/>`;
 const br=e=='worry'?'M850 478 Q890 470 930 452 M990 452 Q1030 470 1070 478':'M850 470 Q890 456 930 466 M990 466 Q1030 456 1070 470';
 return `<defs><radialGradient id="bg86" cx="40%" cy="40%" r="80%"><stop offset="0" stop-color="${papa?'#2a3448':'#7a5a3a'}"/><stop offset="1" stop-color="${papa?'#06080e':'#1a120a'}"/></radialGradient>
 <radialGradient id="sk86" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="#6a4430"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg86)"/>${papa?'<rect x="1300" y="160" width="360" height="460" fill="#1a2a48"/><path d="M1480 160 L1480 620 M1300 390 L1660 390" stroke="#0a0e18" stroke-width="16"/>'+[...Array(20)].map((_,i)=>`<rect x="${1320+(i*53)%320}" y="${420+(i*37)%180}" width="10" height="14" fill="#ffd080" opacity=".6"/>`).join(''):''}
 ${papa?'':`<path d="M740 1080 C730 700 740 380 960 300 C1180 380 1190 700 1180 1080Z" fill="#7a2a3a"/>`}
 <path d="M640 1080 C660 900 760 840 960 840 C1160 840 1260 900 1280 1080Z" fill="${papa?'#2a2e36':'#3a4a6a'}"/>
 <path d="M900 760 L1020 760 L1030 860 L890 860Z" fill="#b08060"/>
 <path d="M820 470 C810 600 850 720 920 770 C945 785 975 785 1000 770 C1070 720 1110 600 1100 470 C1090 340 830 340 820 470Z" fill="url(#sk86)"/>
 ${papa?`<path d="M810 480 C800 340 880 290 960 288 C1050 290 1124 340 1112 480 C1090 400 1040 370 960 368 C880 370 830 400 810 480Z" fill="#2a2420"/><path d="M820 470 C830 420 840 400 860 392" stroke="#8a8478" stroke-width="12" fill="none"/>
  <path d="M880 700 Q960 760 1040 700 L1040 740 Q960 800 880 740Z" fill="#3a3430" opacity=".5"/>`
  :`<path d="M780 520 C770 330 880 270 960 268 C1050 270 1150 330 1140 520 C1110 400 1050 360 960 356 C870 360 810 400 780 520Z" fill="#9a2a3a"/><path d="M800 420 C880 380 1040 380 1120 420" stroke="#e8c060" stroke-width="6" fill="none" stroke-dasharray="10 8"/>`}
 ${eye(890,530)}${eye(1030,530)}<path d="${br}" stroke="#1a0e08" stroke-width="7" fill="none" stroke-linecap="round"/>
 <path d="M960 550 C955 590 945 615 950 626 C958 634 970 634 978 628" stroke="#8a5a40" stroke-width="4" fill="none"/>
 ${e=='smile'?`<path d="M905 672 Q960 712 1015 672" stroke="#7a2a24" stroke-width="7" fill="none"/>`:`<path d="M920 684 Q960 672 1000 684" stroke="#6a3a30" stroke-width="6" fill="none"/>`}
 ${dark?`<rect width="${W}" height="${H}" fill="#0a1638" opacity=".55" style="mix-blend-mode:multiply"/>`:''}`};
/* ---------- 87: missing-children notices on the shop wall (n = number of notices) ---------- */
S[87]=()=>{const n=qp('n',1),r=rng(87);const poster=(x,y,rot,i)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-170" y="-230" width="340" height="460" fill="#e4dcc8"/><rect x="-170" y="-230" width="340" height="460" fill="#8a7a5a" opacity=".12"/>
 <text x="0" y="-180" text-anchor="middle" font-family="Mont" font-weight="700" font-size="30" fill="#8a1a10">ІЗДЕСТІРІЛУДЕ</text><text x="0" y="-145" text-anchor="middle" font-family="Mont" font-weight="700" font-size="22" letter-spacing="4" fill="#3a2a1a">MISSING</text>
 <rect x="-100" y="-120" width="200" height="220" fill="#5a5048"/><circle cx="0" cy="-30" r="56" fill="#8a7a6a"/><path d="M-90 100 C-80 40 80 40 90 100Z" fill="#8a7a6a"/>
 <text x="0" y="150" text-anchor="middle" font-family="Mont" font-weight="700" font-size="32" fill="#2a1a10">${['MARAT S.','ALMA K.','BEKZAT T.','DANA O.','ERLAN M.'][i]}</text><text x="0" y="190" text-anchor="middle" font-family="Mont" font-weight="600" font-size="20" fill="#3a2a1a">${[10,9,11,8,10][i]} YEARS OLD · 1979</text></g>`;
 return `<rect width="${W}" height="${H}" fill="#6a5a44"/>${[...Array(30)].map((_,i)=>`<path d="M0 ${i*38} L${W} ${i*38}" stroke="#4a3e2e" stroke-width="3"/>`).join('')}
 ${[...Array(Math.min(n,5))].map((_,i)=>{const N=Math.min(n,5);return poster(960+(i-(N-1)/2)*390,540+(r()-.5)*40,(r()-.5)*8,i)}).join('')}
 <rect width="${W}" height="${H}" fill="#0a1020" opacity=".35"/>`};
/* ---------- 88: Aisha, 8, in an Almaty flat. v=0 portrait, 1 cheerful with candy, 2 innocent (dark), 3 sleepwalking in the hallway ---------- */
S[88]=()=>{const v=qp('v',0),sw=v==3,dk=v>=2;const skin=sw?'#c8c0bc':'#d8aa86';
 const eye=(x,y)=>sw?`<path d="M${x-30} ${y} C${x-12} ${y-12} ${x+12} ${y-12} ${x+30} ${y} C${x+12} ${y+9} ${x-12} ${y+9} ${x-30} ${y}Z" fill="#e8e6ee"/><circle cx="${x}" cy="${y-1}" r="8" fill="#b8bcc8"/>`
  :`<path d="M${x-34} ${y} C${x-14} ${y-18} ${x+14} ${y-18} ${x+34} ${y} C${x+14} ${y+12} ${x-14} ${y+12} ${x-34} ${y}Z" fill="#f2ebe2"/><circle cx="${x}" cy="${y-2}" r="13" fill="#2a1a10"/><circle cx="${x}" cy="${y-2}" r="6" fill="#000"/><circle cx="${x-4}" cy="${y-7}" r="4" fill="#fff"/>`;
 return `<defs><radialGradient id="bg88" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${dk?'#1a2236':'#c8a880'}"/><stop offset="1" stop-color="${dk?'#04060c':'#4a3a2a'}"/></radialGradient>
 <radialGradient id="sk88" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="#7a5040"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg88)"/>
 ${sw?`<rect x="1260" y="0" width="300" height="1080" fill="#0c101c"/><rect x="1262" y="980" width="296" height="10" fill="#d8c8a0" opacity=".3"/><rect x="360" y="0" width="300" height="1080" fill="#0a0c16"/>`
  :`<rect x="1320" y="140" width="420" height="520" fill="${dk?'#0c1428':'#8ab0d8'}"/><path d="M1530 140 L1530 660 M1320 400 L1740 400" stroke="#e8e0d0" stroke-width="16"/>${dk?[...Array(24)].map((_,i)=>`<rect x="${1340+(i*61)%380}" y="${430+(i*29)%200}" width="10" height="12" fill="#ffd080" opacity=".7"/>`).join(''):'<path d="M1320 560 L1420 470 L1500 540 L1600 440 L1740 560 L1740 660 L1320 660Z" fill="#e8eef6"/>'}`}
 <path d="M760 760 C720 520 790 290 960 280 C1130 290 1200 520 1160 760 L1100 820 L820 820Z" fill="#1a120e"/>
 <path d="M680 1080 C700 920 780 860 960 860 C1140 860 1220 920 1240 1080Z" fill="${sw?'#c8c4d8':'#e86a8a'}"/>
 <path d="M910 770 L1010 770 L1020 870 L900 870Z" fill="${sw?'#b8b0ac':'#c8906a'}"/>
 <path d="M830 480 C820 600 856 710 920 760 C945 776 975 776 1000 760 C1064 710 1100 600 1090 480 C1080 360 840 360 830 480Z" fill="url(#sk88)"/>
 <path d="M820 490 C800 340 880 290 960 288 C1040 290 1120 340 1100 490 C1070 410 1020 380 960 376 C900 380 850 410 820 490Z" fill="#1a120e"/>
 <circle cx="1100" cy="420" r="22" fill="#e8304a"/><circle cx="820" cy="420" r="22" fill="#e8304a"/>
 ${eye(895,540)}${eye(1025,540)}<path d="M960 560 C956 594 948 614 952 624 C958 630 968 630 974 626" stroke="#9a6a50" stroke-width="4" fill="none"/>
 ${sw?`<path d="M940 680 Q960 676 980 680" stroke="#8a7a80" stroke-width="5" fill="none"/><path d="M1080 330 C1150 500 1200 800 1268 986" stroke="#c8c4bc" stroke-width="3" fill="none" opacity=".85"/><path d="M1080 330 C1150 500 1200 800 1268 986" stroke="#e8e4dc" stroke-width="10" fill="none" opacity=".15" filter="url(#b6)"/>`
  :`<path d="M905 670 Q960 ${v==1?724:704} 1015 670 ${v==1?'Q960 690 905 670':''}" stroke="#8a2a2a" stroke-width="6" fill="${v==1?'#6a1410':'none'}"/><circle cx="860" cy="620" r="24" fill="#ff7a8a" opacity=".35"/><circle cx="1060" cy="620" r="24" fill="#ff7a8a" opacity=".35"/>`}
 ${v==1?`<g transform="translate(1210 860) rotate(-20)"><path d="M-60 0 L-100 -30 L-100 30Z M60 0 L100 -30 L100 30Z" fill="#e8c020"/><ellipse cx="0" cy="0" rx="62" ry="40" fill="#d02a2a"/><path d="M-40 -20 L40 20 M-40 20 L40 -20" stroke="#f0e0a0" stroke-width="5"/></g><ellipse cx="1180" cy="900" rx="60" ry="40" fill="#d8aa86"/>`:''}
 ${dk?`<rect width="${W}" height="${H}" fill="#0a1638" opacity="${sw?.5:.3}" style="mix-blend-mode:multiply"/>`:''}`};
/* ---------- 89: the crow flies off over the village ---------- */
S[89]=()=>{const r=rng(89);const crow=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#020204"><path d="M0 0 C-80 -40 -200 -120 -360 -100 C-260 -60 -200 -20 -150 10 C-230 0 -290 30 -320 60 C-200 50 -100 40 -20 30Z"/>
 <path d="M0 0 C80 -60 180 -160 340 -170 C250 -110 200 -60 150 -10 C230 -20 280 10 300 40 C190 30 100 30 20 30Z"/><ellipse cx="0" cy="18" rx="70" ry="30"/><path d="M60 10 C90 0 110 4 130 16 L96 24Z"/><circle cx="70" cy="12" r="20"/>
 <path d="M-70 26 L-140 60 L-120 30Z"/><circle cx="76" cy="8" r="3" fill="#ff5a2a"/></g>`;
 return `<defs><linearGradient id="sk89" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070e"/><stop offset=".7" stop-color="#1a2440"/><stop offset="1" stop-color="#3a2a30"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sk89)"/>${stars(160,89,700)}${moon(1300,330,150)}
 <path d="${ridge(820,[[30,.002],[14,.007]],89)}" fill="#0a0e1a"/>
 ${[...Array(12)].map((_,i)=>{const x=80+i*160+r()*40,w=100+r()*50;return `<rect x="${x.toFixed(0)}" y="905" width="${w.toFixed(0)}" height="70" fill="#06070c"/>${r()<.5?`<rect x="${(x+20).toFixed(0)}" y="925" width="16" height="16" fill="#ffa040" opacity=".7"/>`:''}`}).join('')}
 <path d="M0 970 L${W} 970 L${W} ${H} L0 ${H}Z" fill="#040508"/>
 <path d="M1700 1080 C1690 1000 1720 950 1700 900 C1690 850 1740 820 1720 760" stroke="#3a3436" stroke-width="40" fill="none" opacity=".4" filter="url(#b20)"/>
 ${crow(1180,380,1.45)}${[...Array(30)].map(()=>`<path d="M${(1300+r()*400).toFixed(0)} ${(500+r()*400).toFixed(0)} l${(r()*14).toFixed(0)} ${(r()*6).toFixed(0)}" stroke="#08080a" stroke-width="5"/>`).join('')}`};
