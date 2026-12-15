/* ---------- 68: title card ---------- */
S[68]=()=>`<rect width="${W}" height="${H}" fill="#04060c"/>${mist(68,600,900,8,.06)}${snow(260,68,.5,.35,1)}
 <g opacity=".35" fill="#0c0e18">${[[-260,520,-40],[-170,470,-25],[-85,440,-12],[0,425,0],[85,440,12],[170,470,25],[260,520,40]].map(([dx,y,r])=>`<path d="M960 760 C${960+dx*.3} 640 ${960+dx*.8} ${y+80} ${960+dx} ${y}" stroke="#0c0e18" stroke-width="${dx?26:40}" fill="none"/><ellipse cx="${960+dx}" cy="${y}" rx="${dx?42:56}" ry="${dx?50:64}" transform="rotate(${r} ${960+dx} ${y})"/>`).join('')}</g>
 <text x="960" y="560" text-anchor="middle" font-family="Cinzel" font-weight="800" font-size="150" letter-spacing="16" fill="url(#copperTxt)" filter="url(#glow)">ZHALMAUYZ</text>
 <text x="960" y="660" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="80" letter-spacing="30" fill="#cfd6e6">KEMPIR</text>
 <text x="960" y="735" text-anchor="middle" font-family="Corm" font-style="italic" font-size="52" fill="#cfd6e6">The Seven-Headed Grandmother</text>
 <path d="M660 770 L1260 770" stroke="#b08a3a" stroke-width="2" opacity=".6"/>
 <text x="960" y="830" text-anchor="middle" font-family="Mont" font-weight="600" font-size="28" letter-spacing="8" fill="#8f9ab4">KAZAKH HORROR LEGENDS</text>`;

/* ---------- 67: parchment drawings of the legend ---------- */
const pYurt=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-200 0 L-200 -120 C-150 -240 150 -240 200 -120 L200 0Z"/><path d="M-200 -120 L200 -120"/><path d="M-40 0 L-40 -100 L40 -100 L40 0Z" fill="#4a2e16" fill-opacity=".5"/>
 ${[...Array(9)].map((_,i)=>`<path d="M${-180+i*45} -10 l30 -100 M${-150+i*45} -10 l-30 -100" stroke-width="2" opacity=".5"/>`).join('')}<path d="M-30 -220 C-20 -260 20 -270 10 -320 C0 -360 30 -380 20 -420" stroke-width="3" opacity=".6"/></g>`;
const pCrone=(x,y,s,heads)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0 C-80 -100 -60 -190 -20 -220 C20 -230 60 -210 70 -150 C80 -90 80 -40 76 0Z" fill="#4a2e16" fill-opacity=".2"/>
 ${heads?[-3,-2,-1,0,1,2,3].map(k=>`<path d="M0 -210 C${k*20} -260 ${k*45} -280 ${k*60} ${-300+Math.abs(k)*30}"/><ellipse cx="${k*60}" cy="${-326+Math.abs(k)*30}" rx="${k?24:32}" ry="${k?28:36}"/><path d="M${k*60-8} ${-326+Math.abs(k)*30} l4 3 M${k*60+6} ${-326+Math.abs(k)*30} l4 3"/>`).join('')
 :`<path d="M-40 -240 C-50 -300 40 -310 40 -240 C30 -220 -30 -220 -40 -240Z"/><circle cx="0" cy="-260" r="26"/><path d="M-60 -230 C-70 -200 -70 -160 -64 -120 M60 -230 C70 -200 70 -160 64 -120"/>`}
 <path d="M70 -150 C110 -150 140 -170 160 -210"/><path d="M160 -210 l10 -20 M160 -210 l20 -10"/></g>`;
const pKid=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 L-30 -80 C-30 -110 30 -110 30 -80 L30 0Z" fill="#4a2e16" fill-opacity=".2"/><circle cx="0" cy="-125" r="24"/></g>`;
S[67]=()=>{const k=qp('k',1);let g='',lab='ЖАЛМАУЫЗ КЕМПІР';
 if(k==1)g=`${pYurt(700,780,1.4)}${pCrone(1280,800,1.2,0)}<path d="M200 780 L1700 780"/>${[...Array(30)].map((_,i)=>`<circle cx="${200+(i*197)%1500}" cy="${260+(i*83)%480}" r="4" fill="#4a2e16"/>`).join('')}`;
 if(k==2){lab='SEVEN HEADS';g=`${pCrone(960,860,1.6,1)}<path d="M300 860 L1620 860"/>`}
 if(k==3){lab='THE LOST';g=`${pYurt(1350,800,1.1)}${pCrone(1350,800,.9,0).replace('fill-opacity=".2"','fill-opacity=".5"')}${pKid(560,800,1.2)}${pKid(650,800,.95)}
  <path d="M640 690 C800 600 1000 600 1150 680" stroke-dasharray="14 10"/><path d="M200 800 L1700 800"/>${[...Array(40)].map((_,i)=>`<circle cx="${200+(i*197)%1500}" cy="${260+(i*83)%480}" r="4" fill="#4a2e16"/>`).join('')}`}
 return parch(g,lab)};

/* ---------- 65: the three gifts: comb, whetstone, mirror ---------- */
const comb=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-160 -40 C-160 -90 160 -90 160 -40 L160 -20 L-160 -20Z" fill="#c89a5a"/><path d="M-150 -60 C-60 -80 60 -80 150 -60" stroke="#8a5a2a" stroke-width="5" fill="none"/>
 ${[...Array(26)].map((_,i)=>`<rect x="${-152+i*12}" y="-22" width="7" height="${80+(i%2)*4}" rx="3" fill="#b8874a"/>`).join('')}<circle cx="0" cy="-58" r="8" fill="#a02a1e"/></g>`;
const stone=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-190 -30 C-200 -60 180 -70 200 -40 L196 30 C160 56 -170 60 -196 30Z" fill="#6a6e78"/><path d="M-190 -30 C-100 -46 100 -52 200 -40" stroke="#9aa0ac" stroke-width="5" fill="none"/>
 ${[...Array(12)].map((_,i)=>`<circle cx="${-170+i*30}" cy="${(i*37)%40-10}" r="3" fill="#4a4e58"/>`).join('')}<path d="M-196 0 C-230 -10 -250 10 -260 40" stroke="#5a3a22" stroke-width="8" fill="none"/></g>`;
const mirror=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><circle r="120" fill="#b08a3a"/><circle r="100" fill="#9ab4d8"/><path d="M-60 -60 C-20 -90 40 -90 70 -50" stroke="#e8f2ff" stroke-width="14" fill="none" opacity=".8"/>
 ${[...Array(16)].map((_,i)=>{const a=i/16*Math.PI*2;return `<circle cx="${(Math.cos(a)*110).toFixed(1)}" cy="${(Math.sin(a)*110).toFixed(1)}" r="6" fill="#e0c060"/>`}).join('')}<rect x="-18" y="118" width="36" height="130" rx="10" fill="#8a5a2a"/></g>`;
S[65]=()=>{const g=qp('g','all');const glowAt=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd090" opacity=".22" filter="url(#b40)"/>`;
 const bg=`<defs><radialGradient id="cl65" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#7a2a22"/><stop offset="1" stop-color="#1a0806"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#cl65)"/>${[...Array(10)].map((_,i)=>`<path d="M0 ${i*120} C600 ${i*120+40} 1300 ${i*120-30} 1920 ${i*120+20}" stroke="#e0b040" stroke-opacity=".12" stroke-width="6" fill="none"/>`).join('')}`;
 if(g=='all')return bg+glowAt(960,540,520)+comb(520,560,1.3,-12)+stone(1000,420,1.0,8)+mirror(1420,600,1.25,14)+night(.15);
 if(g=='comb')return bg+glowAt(960,540,600)+comb(960,560,3.2,-6)+night(.1);
 if(g=='stone')return bg+glowAt(960,540,600)+stone(960,540,2.8,6)+night(.1);
 return bg+glowAt(960,540,600)+mirror(960,470,2.6,0)+night(.1)};

/* ---------- 66: close-ups: iron teeth / copper-nailed hand on the whetstone ---------- */
S[66]=()=>{const t=qp('t','teeth');
 if(t=='teeth')return `<defs><radialGradient id="m66" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="#3a0a08"/><stop offset="1" stop-color="#050202"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#1a0e0a"/>
 <path d="M200 200 C500 80 1420 80 1720 200 L1760 1080 L160 1080Z" fill="#8a6a54"/>
 <path d="M420 420 C700 300 1220 300 1500 420 C1460 820 1260 960 960 960 C660 960 460 820 420 420Z" fill="url(#m66)"/>
 <path d="M420 420 C700 300 1220 300 1500 420" stroke="#5a2a20" stroke-width="30" fill="none"/>
 ${[...Array(15)].map((_,i)=>{const x=470+i*66,h=90+((i*7)%5)*22;return `<path d="M${x} ${388+Math.abs(7-i)*-4} l26 ${h} l26 ${-h}Z" fill="#7a7e86" stroke="#3a3c42" stroke-width="3"/><path d="M${x+10} ${398} l10 ${h*.6}" stroke="#c8ccd4" stroke-width="3" opacity=".7"/>`}).join('')}
 ${[...Array(13)].map((_,i)=>{const x=520+i*68,h=70+((i*5)%4)*20;return `<path d="M${x} ${920-Math.abs(6-i)*6} l26 ${-h} l26 ${h}Z" fill="#6a6e76" stroke="#3a3c42" stroke-width="3"/>`}).join('')}
 <circle cx="960" cy="640" r="300" fill="#ff6a2a" opacity=".08" filter="url(#b40)"/>${night(.25)}`;
 return `<rect width="${W}" height="${H}" fill="#140a06"/><circle cx="1500" cy="900" r="700" fill="#ff7a2a" opacity=".22" filter="url(#b40)"/>
 ${stone(1000,780,2.4,-4)}
 <g transform="translate(560 700) rotate(-8)"><path d="M-500 120 C-300 60 -150 40 0 20 C60 10 110 -10 140 -40 L180 60 C120 80 60 110 0 120 C-150 150 -300 200 -500 260Z" fill="#7a6252"/>
 ${[[-20,-60],[40,-70],[100,-62],[150,-40]].map(([x,y],i)=>`<path d="M${x} 10 C${x+30} ${y} ${x+80} ${y-20} ${x+120} ${y-10}" stroke="#7a6252" stroke-width="34" stroke-linecap="round" fill="none"/>
  <path d="M${x+110} ${y-24} C${x+200} ${y-30} ${x+280} ${y+10} ${x+330} ${y+70} C${x+250} ${y+30} ${x+180} ${y+20} ${x+120} ${y+6}Z" fill="#c87a3a" stroke="#ffb070" stroke-width="3"/>`).join('')}
 ${[...Array(10)].map((_,i)=>`<path d="M${-400+i*40} ${150+i*5} q20 -10 30 0" stroke="#4a3a30" stroke-width="3" fill="none"/>`).join('')}</g>
 ${[...Array(18)].map((_,i)=>{const r=rng(660+i);return `<circle cx="${P(1150+r()*500)}" cy="${P(650+r()*200)}" r="${P(2+r()*4)}" fill="#ffd27a" opacity="${P(.5+r()*.5)}"/>`}).join('')}${night(.2)}`};
