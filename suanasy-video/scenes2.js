/* ===== Additional scenes for the full episode ===== */
const qp=(k,d)=>{const v=q.get(k);return v===null?d:(isNaN(+v)?v:+v)};
S[0]=()=>`<rect width="${W}" height="${H}" fill="#000"/>`;

/* ---------- shared characters ---------- */
function horse(x,y,s,col,flip,gallop,saddle){const legs=gallop?
 `L120 -40 L150 -30 L148 -18 L112 -26 L60 -58 L70 -48 L100 -8 L92 0 L52 -50 C10 -62 -40 -64 -70 -60 L-110 -20 L-150 -14 L-150 -26 L-118 -36 L-96 -62 L-130 -40 L-160 -44 L-156 -56 L-122 -54 L-112 -95`:
 `L75 0 L63 0 L58 -55 L45 -55 L48 0 L36 0 L30 -60 C-10 -62 -50 -62 -70 -60 L-72 0 L-84 0 L-88 -55 L-96 -55 L-100 0 L-112 0 C-118 -40 -120 -70 -112 -95`;
 return `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><path d="M-110 -120 C-80 -135 20 -130 60 -125 C80 -150 95 -175 110 -190 C120 -200 135 -200 145 -190 L175 -150 C180 -140 172 -132 162 -135 L120 -155 C105 -130 95 -110 80 -95 C75 -80 70 -70 72 -60 ${legs} C-125 -90 -140 -70 -138 -40 C-130 -70 -118 -100 -110 -120Z" fill="${col}"/>
 <path d="M112 -188 L100 -200 L116 -196Z M60 -125 C70 -150 90 -172 104 -186" fill="${col}" stroke="${col}" stroke-width="10"/>
 ${saddle?`<path d="M-30 -128 Q0 -140 30 -128 L28 -110 Q0 -118 -28 -110Z" fill="#3a2418"/><path d="M0 -112 L0 -80" stroke="#2a1a10" stroke-width="3"/><path d="M150 -150 C120 -110 60 -100 20 -118" stroke="#2a1a10" stroke-width="3" fill="none"/>`:''}</g>`}
function sheep(x,y,s,col='#cfc8bb',head='#2a2420'){return `<g transform="translate(${x} ${y}) scale(${s})">
 <g stroke="${head}" stroke-width="5"><path d="M-22 -18 L-24 0"/><path d="M-10 -18 L-9 0"/><path d="M14 -18 L15 0"/><path d="M24 -18 L26 0"/></g>
 ${[[-22,-30,16],[-6,-36,18],[12,-34,17],[24,-28,14],[0,-24,20],[-16,-22,14],[16,-22,14]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${col}"/>`).join('')}
 <ellipse cx="40" cy="-34" rx="11" ry="8" fill="${head}"/><ellipse cx="34" cy="-40" rx="6" ry="3" fill="${head}"/></g>`}
function dog(x,y,s,col='#d9d4ca',pose='stand',flip=false){
 if(pose=='lie')return `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><path d="M-90 0 C-95 -30 -70 -52 -20 -54 C20 -56 50 -50 64 -40 C74 -62 92 -74 112 -70 C126 -68 140 -60 150 -52 L148 -42 C134 -40 120 -40 110 -38 C104 -26 100 -14 98 -6 L150 -4 L150 4 L-90 4Z" fill="${col}"/><path d="M100 -70 L96 -88 L110 -72Z" fill="${col}"/><path d="M-90 0 C-110 -6 -126 -14 -132 -26" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="1" cy="0" r="0" fill="#111"/><path d="M62 -44 C70 -36 74 -28 76 -20" stroke="#1a1a1a" stroke-width="7" fill="none"/></g>`;
 return `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><path d="M-90 -95 C-60 -105 30 -105 60 -100 C75 -105 85 -120 95 -125 C110 -132 130 -128 150 -118 L152 -108 C135 -102 118 -100 108 -98 C95 -80 85 -65 75 -55 L78 0 L66 0 L62 -50 L54 -50 L56 0 L44 0 L40 -55 C0 -60 -40 -60 -60 -58 L-58 0 L-70 0 L-76 -45 L-84 -45 L-88 0 L-100 0 L-96 -70 C-110 -80 -125 -100 -118 -115 C-110 -105 -100 -97 -90 -95Z" fill="${col}"/>
 <path d="M106 -124 L98 -144 L94 -122Z" fill="${col}"/><path d="M70 -104 C78 -92 84 -82 88 -70" stroke="#1a1a1a" stroke-width="8" fill="none"/></g>`}
/* profile head facing right; skin, hair type */
function phead(x,y,s,skin,hair,opt={}){const f=opt.flip?-s:s;
 let h=`<g transform="translate(${x} ${y}) scale(${f} ${s})">`;
 if(opt.kimeshek)h+=`<path d="M-62 30 C-70 -40 -60 -110 -10 -128 C30 -140 60 -120 64 -90 C66 -70 60 -40 52 0 C50 20 40 40 30 50 Z" fill="#ecebe6"/><path d="M-40 -110 C-30 -150 30 -160 50 -120 C30 -132 -10 -132 -40 -110Z" fill="#f6f5f0"/>`;
 h+=`<path d="M-30 -10 C-45 -40 -48 -80 -20 -95 C5 -108 30 -98 36 -75 C38 -68 40 -62 46 -55 L52 -45 C48 -42 44 -41 42 -40 C44 -35 44 -31 41 -28 C42 -24 40 -18 34 -14 C25 -10 15 -5 10 0 L10 30 L-25 30Z" fill="${skin}"/>`;
 if(opt.kimeshek)h+=`<path d="M-62 30 C-66 -20 -56 -70 -30 -92 C-20 -60 -24 -20 -14 20Z" fill="#e2e0da"/><path d="M-30 -92 C-10 -102 20 -102 34 -84 C20 -92 -10 -94 -30 -92Z" fill="#f6f5f0"/>`;
 if(hair=='short')h+=`<path d="M-32 -30 C-46 -60 -40 -96 -14 -102 C10 -110 34 -98 38 -80 C24 -86 6 -84 -8 -78 C-14 -60 -20 -44 -32 -30Z" fill="#14100e"/>`;
 if(hair=='cap')h+=`<path d="M-30 -78 C-26 -104 20 -110 36 -82 Z" fill="#141016"/><path d="M-28 -84 C0 -92 20 -90 34 -84" stroke="#b08a3a" stroke-width="3" fill="none" stroke-dasharray="4 3"/>`;
 if(opt.beard)h+=`<path d="M10 0 C20 -6 32 -12 40 -24 C44 0 36 24 20 36 C10 30 4 14 10 0Z" fill="#e6e3dc"/><path d="M30 -36 C36 -38 42 -36 46 -34" stroke="#e6e3dc" stroke-width="4"/>`;
 h+=`<path d="M22 -64 Q28 -66 32 -62" stroke="#1a1210" stroke-width="3" fill="none"/>`;
 if(opt.smile)h+=`<path d="M30 -30 Q36 -28 40 -32" stroke="#4a2a20" stroke-width="2.5" fill="none"/>`;
 if(opt.wrinkle)h+=`<path d="M14 -52 q6 4 12 0 M16 -44 q5 3 10 0 M-4 -40 q-4 10 4 18" stroke="#6b4a3a" stroke-width="2" fill="none"/>`;
 h+=`<ellipse cx="-2" cy="-55" rx="7" ry="11" fill="${skin}" stroke="#00000033"/></g>`;return h}
/* seated figure (cross-legged) facing right; body colour */
function seated(x,y,s,body,skin,hair,opt={}){const f=opt.flip?-s:s;
 return `<g transform="translate(${x} ${y}) scale(${f} ${s})">
 <path d="M-120 0 C-120 -40 -80 -60 -20 -60 C40 -60 90 -40 110 0Z" fill="${opt.legs||'#2a2a35'}"/>
 <path d="M-70 -50 C-80 -140 -70 -230 -30 -260 C0 -275 40 -268 52 -240 C66 -190 70 -120 60 -50Z" fill="${body}"/>
 ${opt.arm?`<path d="M30 -220 C70 -190 110 -160 ${opt.arm[0]} ${opt.arm[1]}" stroke="${body}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${opt.arm[0]}" cy="${opt.arm[1]}" r="16" fill="${skin}"/>`:
 `<path d="M30 -220 C60 -170 70 -120 60 -80" stroke="${body}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="58" cy="-74" r="15" fill="${skin}"/>`}
 ${opt.quilt?[...Array(7)].map((_,i)=>`<path d="M-66 ${-70-i*28} C-30 ${-76-i*28} 20 ${-76-i*28} 58 ${-70-i*28}" stroke="#00000040" stroke-width="2" fill="none"/>`).join(''):''}
 </g>${phead(x+(opt.flip?-10:10)*s,y-270*s,s*1.05,skin,hair,{...opt,flip:opt.flip})}`}

/* ---------- 8: parchment illustration ---------- */
S[8]=()=>{const ink='#4a2e16';return `<defs>
 <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .42  0 0 0 0 .25  0 0 0 .35 0"/></filter>
 <radialGradient id="burn" cx="50%" cy="50%" r="70%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a160a" stop-opacity=".85"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#140c08"/>
 <path d="M90 70 L1830 50 L1850 1010 L70 1030Z" fill="#d9c49a"/>
 <path d="M90 70 L1830 50 L1850 1010 L70 1030Z" fill="#d9c49a" filter="url(#paper)"/>
 <path d="M90 70 L1830 50 L1850 1010 L70 1030Z" fill="url(#burn)"/>
 <rect x="150" y="120" width="1620" height="840" fill="none" stroke="${ink}" stroke-width="4" opacity=".7"/>
 <rect x="168" y="138" width="1584" height="804" fill="none" stroke="${ink}" stroke-width="1.5" opacity=".6"/>
 ${[[168,138,1],[1752,138,-1],[168,942,1],[1752,942,-1]].map(c=>`<path d="M${c[0]} ${c[1]} c${30*c[2]} 0 ${50*c[2]} 20 ${40*c[2]} 40 c${-8*c[2]} 14 ${-26*c[2]} 10 ${-24*c[2]} -4" stroke="${ink}" stroke-width="3" fill="none"/>`).join('')}
 <path d="M200 760 C500 740 900 770 1300 750 C1500 744 1650 760 1720 755" stroke="${ink}" stroke-width="3" fill="none" opacity=".7"/>
 <g opacity=".85">${horse(620,770,1.25,ink,false,false,false)}
 <path d="M640 600 L615 640 L660 640Z M638 588 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0" fill="${ink}"/>
 <path d="M612 598 Q638 570 664 598Z" fill="${ink}"/></g>
 <g transform="translate(1150 760)" opacity=".85"><ellipse cx="0" cy="-10" rx="120" ry="30" fill="none" stroke="${ink}" stroke-width="4"/>
 <path d="M-120 -10 L-120 50 Q0 80 120 50 L120 -10" fill="none" stroke="${ink}" stroke-width="4"/>
 ${[...Array(5)].map((_,i)=>`<path d="M${-110+i*48} 10 v40" stroke="${ink}" stroke-width="2"/>`).join('')}</g>
 <g transform="translate(1360 762)" fill="${ink}" opacity=".88"><path d="M-30 -300 C-40 -200 -52 -100 -66 0 L66 0 C52 -100 40 -200 30 -300Z"/><ellipse cx="0" cy="-322" rx="22" ry="26"/>
 <path d="M-22 -330 C-34 -260 -40 -180 -30 -110 L30 -110 C40 -180 34 -260 22 -330Z"/><path d="M-28 -290 C-60 -250 -70 -200 -84 -150" stroke="${ink}" stroke-width="18" fill="none" stroke-linecap="round"/></g>
 ${[...Array(40)].map((_,i)=>`<path d="M${200+i*38} ${775+(i%3)*4} l6 -14 l6 14" stroke="${ink}" stroke-width="1.5" fill="none" opacity=".5"/>`).join('')}
 <text x="960" y="230" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="34" letter-spacing="10" fill="${ink}" opacity=".7">ЖЕЗТЫРНАҚ</text>`};

/* ---------- 9: riderless horse at dawn / empty with collar ---------- */
S[9]=()=>{const empty=qp('empty',0);return `<defs><linearGradient id="sky9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3350"/><stop offset=".55" stop-color="#8d6a80"/><stop offset=".85" stop-color="#e3a588"/><stop offset="1" stop-color="#f3c79c"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sky9)"/>${stars(60,23,260)}
 <ellipse cx="1500" cy="760" rx="600" ry="120" fill="#ffd7a6" opacity=".35" filter="url(#b40)"/>
 <path d="${ridge(740,[[16,.003],[8,.01]],24)}" fill="#5b4a5e"/>
 ${[1560,1640,1700].map((x,i)=>`<path d="M${x-30} 742 L${x-30} 722 Q${x} 700 ${x+30} 722 L${x+30} 742Z" fill="#3e3245"/>`).join('')}
 <path d="${ridge(800,[[12,.004],[6,.012]],25)}" fill="#3b2f3d"/>
 <path d="M0 1080 L0 880 C500 850 1300 860 1920 870 L1920 1080Z" fill="#1f1820"/>
 ${empty?`<g transform="translate(980 930)"><path d="M-70 0 C-70 -26 70 -26 70 0 C70 22 -70 22 -70 0Z" fill="none" stroke="#0b0809" stroke-width="12"/><rect x="-14" y="-24" width="28" height="14" fill="#7a7060"/></g>
 ${grass(400,27,860,160,'#140f14',0,W)}`:
 `<ellipse cx="560" cy="860" rx="420" ry="50" fill="#c9a08a" opacity=".35" filter="url(#b20)"/>${horse(900,880,1.6,'#120c10',false,true,true)}${grass(300,26,900,120,'#120c11',0,W)}`}`};

/* ---------- 10: yurt interior ---------- */
S[10]=()=>{let lat='';for(let i=-20;i<40;i++){lat+=`<path d="M${i*60} 200 L${i*60+420} 760" stroke="#5a3a22" stroke-width="7"/><path d="M${i*60+420} 200 L${i*60} 760" stroke="#5a3a22" stroke-width="7"/>`}
 let poles='';for(let i=0;i<14;i++){const x=-200+i*170;poles+=`<path d="M${x} 210 L960 -400" stroke="#6b4426" stroke-width="12"/>`}
 return `<defs><radialGradient id="lamp" cx="50%" cy="56%" r="55%"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset=".4" stop-color="#ff9a3a" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <pattern id="orn" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#6e1f1f"/><path d="M40 10 c-18 0 -22 22 -6 26 c-14 4 -10 26 6 26 c16 0 20 -22 6 -26 c16 -4 12 -26 -6 -26z" fill="none" stroke="#d9a441" stroke-width="3"/><path d="M0 0 h80 M0 80 h80" stroke="#2a0d0d" stroke-width="4"/></pattern></defs>
 <rect width="${W}" height="${H}" fill="#1a0f0a"/>
 <rect y="0" width="${W}" height="220" fill="#2a1a10"/>${poles}
 <rect y="200" width="${W}" height="560" fill="#24150d"/>
 <g opacity=".75">${lat}</g>
 <rect x="1380" y="260" width="460" height="420" fill="url(#orn)" opacity=".85"/><rect x="1380" y="260" width="460" height="420" fill="none" stroke="#d9a441" stroke-width="6"/>
 <path d="M0 760 L${W} 760 L${W} ${H} L0 ${H}Z" fill="#3a1d14"/>
 <path d="M0 800 L${W} 800 L${W} ${H} L0 ${H}Z" fill="url(#orn)" opacity=".55"/>
 <path d="M0 760 L${W} 760" stroke="#d9a441" stroke-width="4" opacity=".6"/>
 ${seated(640,860,1.05,'#2c2433','#c99a72','',{kimeshek:1,arm:[200,-150],legs:'#3a2c3c'})}
 <path d="M840 715 l26 -10 l-6 28Z" fill="#b8282c" stroke="#e8c060" stroke-width="2"/>
 ${seated(1260,860,1.08,'#5a5e66','#b9865c','short',{flip:1,quilt:1,legs:'#2a2a33'})}
 <ellipse cx="960" cy="670" rx="200" ry="34" fill="#2a160c"/><rect x="780" y="670" width="360" height="40" fill="#24120a"/>
 <g transform="translate(960 640)"><path d="M-26 30 L26 30 L20 0 L-20 0Z" fill="#7a5a2a"/><path d="M-16 0 C-28 -30 -24 -70 0 -84 C24 -70 28 -30 16 0Z" fill="#fff3d0" opacity=".55"/><path d="M0 -10 C-6 -22 -4 -34 0 -44 C4 -34 6 -22 0 -10Z" fill="#ffb347"/><path d="M-18 -84 L18 -84" stroke="#3a2a1a" stroke-width="4"/></g>
 <rect width="${W}" height="${H}" fill="url(#lamp)"/>
 <circle cx="960" cy="600" r="380" fill="#ffb44a" opacity=".12" filter="url(#b40)"/>`};

/* ---------- 11: dry village day, Arman leaves ---------- */
S[11]=()=>{const e=qp('e',0);return `<defs><linearGradient id="sky11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f9cc2"/><stop offset=".7" stop-color="#d9d2b8"/><stop offset="1" stop-color="#efe2b8"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sky11)"/>
 <circle cx="1650" cy="170" r="70" fill="#fff6d8" opacity=".9"/><circle cx="1650" cy="170" r="200" fill="#fff6d8" opacity=".25" filter="url(#b40)"/>
 <path d="${ridge(640,[[18,.003],[10,.009]],31)}" fill="#c9b68a"/>
 ${e?'':`${[160,260,360].map((x,i)=>`<g><path d="M${x-50} 650 L${x-50} 600 L${x} 570 L${x+50} 600 L${x+50} 650Z" fill="#e8e1d0"/><path d="M${x-58} 604 L${x} 566 L${x+58} 604" stroke="#8a6a4a" stroke-width="8" fill="none"/><rect x="${x-12}" y="618" width="24" height="32" fill="#5a4030"/></g>`).join('')}
 <path d="M470 652 L470 610 Q520 580 570 610 L570 652Z" fill="#efe8d8"/>`}
 <path d="${ridge(720,[[22,.0025],[9,.008]],32)}" fill="#bfa36a"/>
 <path d="M0 1080 L0 800 C600 760 1300 790 1920 770 L1920 1080Z" fill="#a98a52"/>
 ${grass(500,33,820,200,'#8b6d3c',0,W)}
 ${e?'':`${[[700,860],[780,880],[860,850],[640,900],[920,895],[760,930],[560,870]].map((p,i)=>sheep(p[0],p[1],.9,'#efe9dc','#3a2e26')).join('')}
 ${dog(1000,900,.75,'#e4dfd4')}
 ${horse(1220,860,1.25,'#5a3a26',false,false,true)}
 ${seated(1215,700,0.62,'#6a6e76','#b9865c','short',{legs:'#2a2a33',quilt:1})}`}
 ${grass(220,34,950,120,'#7a5e32',0,W)}`};

/* ---------- 12: Red Hill, green pasture ---------- */
S[12]=()=>`<defs><linearGradient id="sky12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f6a"/><stop offset=".5" stop-color="#b8607a"/><stop offset=".8" stop-color="#f0a060"/><stop offset="1" stop-color="#ffd08a"/></linearGradient>
 <linearGradient id="hill12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b0503a"/><stop offset="1" stop-color="#6e2c22"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sky12)"/>
 <circle cx="420" cy="600" r="90" fill="#ffe2a8"/><circle cx="420" cy="600" r="320" fill="#ffc27a" opacity=".35" filter="url(#b40)"/>
 <path d="${ridge(650,[[14,.003],[6,.01]],41)}" fill="#8a4a5a"/>
 <path d="M700 700 C900 520 1300 480 1600 560 C1750 600 1850 680 1920 700 L1920 760 L700 760Z" fill="url(#hill12)"/>
 ${[[1050,560,120,90],[1200,520,90,120],[1330,530,140,80],[1500,575,90,60]].map((r,i)=>`<path d="M${r[0]} ${r[1]} L${r[0]} ${r[1]-r[3]} L${r[0]+r[2]*.3} ${r[1]-r[3]-10} L${r[0]+r[2]*.6} ${r[1]-r[3]+8} L${r[0]+r[2]} ${r[1]-r[3]-4} L${r[0]+r[2]} ${r[1]}Z" fill="#7a3328"/><path d="M${r[0]+r[2]*.6} ${r[1]-r[3]+8} L${r[0]+r[2]} ${r[1]-r[3]-4}" stroke="#ffc08a" stroke-width="3"/>`).join('')}
 <path d="M0 1080 L0 760 C500 720 1200 740 1920 720 L1920 1080Z" fill="#3f6a2e"/>
 <path d="M0 1080 L0 820 C600 790 1300 810 1920 790 L1920 1080Z" fill="#2f5a24"/>
 ${grass(700,42,780,260,'#4d8a34',0,W)}
 ${[[300,830],[420,860],[560,840],[700,880],[860,850],[1000,870],[1160,840],[1300,880],[480,920],[760,930]].map(p=>sheep(p[0],p[1],.85,'#f2e6d2','#3a2a22')).join('')}
 ${horse(180,860,.9,'#4a2e1e',false,false,true)}
 ${grass(260,43,930,120,'#2c5a1e',0,W)}
 <rect width="${W}" height="${H}" fill="#ff9a50" opacity=".08"/>`;

/* ---------- 13: well at dusk, Arman leaning over, dog afraid ---------- */
S[13]=()=>{const a=qp('a',1);return `<defs><linearGradient id="sky13" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2040"/><stop offset=".6" stop-color="#5a3a5a"/><stop offset="1" stop-color="#c0705a"/></linearGradient>
 <linearGradient id="wellshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset=".5" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#ffb08a" stop-opacity=".15"/></linearGradient>
 <linearGradient id="wallg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1d2a"/><stop offset="1" stop-color="#6a3a3a"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sky13)"/>${stars(80,51,300)}
 ${wallChunk(60,360,700,230,61)}${arch(1240,340,705,330,62)}${wallChunk(1620,300,700,170,63)}
 <path d="${ridge(720,[[10,.003],[6,.01]],52)}" fill="#2a2030"/>
 <path d="M0 1080 L0 760 C700 740 1300 750 1920 740 L1920 1080Z" fill="#1d1622"/>
 ${well(900,780,1.15)}
 ${a?`<g><path d="M720 780 C700 700 720 640 770 610" stroke="#4e525c" stroke-width="56" fill="none" stroke-linecap="round"/>
  <path d="M700 960 L712 790 M740 960 L742 790" stroke="#22222a" stroke-width="26" stroke-linecap="round"/>
  ${phead(805,628,0.95,'#9a6e4c','short',{})}
  <path d="M770 640 C800 680 820 700 830 730" stroke="#4e525c" stroke-width="26" fill="none" stroke-linecap="round"/></g>`:''}
 ${dog(1460,900,1.05,'#bdb8ae','stand',true)}
 ${mist(53,840,980,6,.08)}${grass(200,54,950,120,'#0e0a10',0,W)}`};

/* ---------- woman variants (front / crouch) ---------- */
function womanFront(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})">
 <ellipse cx="0" cy="4" rx="90" ry="10" fill="#000" opacity=".45" filter="url(#b6)"/>
 <ellipse cx="0" cy="-220" rx="150" ry="300" fill="#dfe8ff" opacity=".08" filter="url(#b40)"/>
 <path d="M-46 -352 C-60 -300 -40 -262 -38 -240 C-60 -160 -82 -70 -96 4 L104 4 C88 -70 64 -160 40 -240 C42 -262 60 -300 46 -352 C20 -362 -20 -362 -46 -352Z" fill="url(#dressF)"/>
 <path d="M-46 -350 C-66 -300 -74 -230 -70 -180 L-92 -120 C-80 -112 -58 -112 -48 -120 L-50 -180 C-50 -240 -42 -300 -30 -340Z" fill="#d6deed"/>
 <path d="M46 -350 C66 -300 74 -230 72 -180 L94 -120 C82 -112 60 -112 50 -120 L52 -180 C52 -240 44 -300 32 -340Z" fill="#b9c4da"/>
 <path d="M-34 -400 C-46 -330 -50 -240 -46 -150 L-22 -150 C-26 -240 -24 -330 -18 -380Z M34 -400 C46 -330 50 -240 46 -150 L22 -150 C26 -240 24 -330 18 -380Z" fill="#05060a"/>
 <ellipse cx="0" cy="-392" rx="20" ry="27" fill="#e9e6e2"/>
 <path d="M-24 -404 C-22 -430 22 -430 24 -404 C14 -416 -14 -416 -24 -404Z" fill="#05060a"/>
 <circle cx="-7" cy="-394" r="2.6" fill="#1a1010"/><circle cx="7" cy="-394" r="2.6" fill="#1a1010"/>
 <circle cx="-7" cy="-395" r="1" fill="#ffb060"/><circle cx="7" cy="-395" r="1" fill="#ffb060"/>
 <path d="M-4 -376 Q0 -374 4 -376" stroke="#7a3a3e" stroke-width="2" fill="none"/></g>`}
function womanCrouch(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-90 0 C-110 -60 -90 -150 -30 -180 C10 -196 50 -170 60 -120 C70 -80 70 -30 80 0Z" fill="url(#dressF)"/>
 <path d="M-40 -200 C-80 -160 -96 -90 -100 -10 L-60 -10 C-56 -80 -40 -140 -10 -170Z" fill="#05060a"/>
 <ellipse cx="-10" cy="-196" rx="24" ry="28" fill="#05060a"/>
 <path d="M30 -150 C70 -150 110 -130 140 -100" stroke="#d6deed" stroke-width="34" fill="none" stroke-linecap="round"/>
 ${[0,1,2,3].map(i=>`<path d="${taper([150,-104+i*8],[185+i*4,-120+i*10],[205+i*6,-70+i*12],9,1)}" fill="url(#copper)"/>`).join('')}</g>`}
const DRESSF=`<linearGradient id="dressF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d8aa6"/><stop offset=".45" stop-color="#e8edf6"/><stop offset=".8" stop-color="#ffd9b0"/><stop offset="1" stop-color="#c79a7a"/></linearGradient>
<linearGradient id="dress" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6c7896"/><stop offset=".4" stop-color="#d9e0ee"/><stop offset=".75" stop-color="#f2f5fb"/><stop offset="1" stop-color="#9aa6c0"/></linearGradient>
<linearGradient id="hair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#030407"/><stop offset=".7" stop-color="#0b0e16"/><stop offset="1" stop-color="#1c2438"/></linearGradient>`;

/* ---------- 14: night camp by the well ---------- */
S[14]=()=>{const f=qp('f',1),w=qp('w','none'),wood=qp('wood',6),dusk=qp('dusk',0);
 const fx=1000,fy=830,R=120+520*f;
 let woodpile='';for(let i=0;i<wood;i++)woodpile+=`<path d="M${1070+(i%3)*22} ${880-Math.floor(i/3)*12} l70 ${-6+(i%2)*10}" stroke="#2a1a10" stroke-width="10" stroke-linecap="round"/>`;
 const flame=f>0.12?`<g transform="translate(${fx} ${fy}) scale(${0.35+0.75*f})"><path d="M-26 0 C-30 -30 -10 -48 -4 -78 C2 -52 22 -40 24 0 Z" fill="url(#flame)" filter="url(#glow)"/><path d="M-14 0 C-16 -22 -2 -30 4 -52 C8 -32 18 -22 14 0 Z" fill="#fff3c4" opacity=".9"/></g>`:'';
 const coals=`<g transform="translate(${fx} ${fy})"><path d="M-40 6 L36 -2 M-34 -2 L40 8" stroke="#1a0d06" stroke-width="10" stroke-linecap="round"/>${f<=0.12&&f>0?`<ellipse cx="0" cy="2" rx="30" ry="8" fill="#ff5a1a" opacity=".9" filter="url(#b2)"/>`:''}</g>`;
 return `<defs><linearGradient id="sky14" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dusk?'#1a1c3a':'#04070f'}"/><stop offset="1" stop-color="${dusk?'#6a4058':'#18233c'}"/></linearGradient>
 <radialGradient id="fl14" cx="${fx/W*100}%" cy="${fy/H*100}%" r="${R/W*100}%" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#ffb050" stop-opacity="${.55*f}"/><stop offset="1" stop-color="#ff6a10" stop-opacity="0"/></radialGradient>
 <linearGradient id="wellshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset=".6" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#ffa050" stop-opacity="${.25*f}"/></linearGradient>
 <linearGradient id="wallg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#121726"/><stop offset="1" stop-color="#232c44"/></linearGradient>${DRESSF}</defs>
 <rect width="${W}" height="${H}" fill="url(#sky14)"/>${stars(300,71,560)}${moon(260,170,40)}
 ${wallChunk(40,330,640,190,72)}${arch(420,300,650,280,73)}${wallChunk(1500,380,650,160,74)}${tower(1360,650,60,230)}
 <path d="${ridge(660,[[10,.003],[6,.01]],75)}" fill="#111a2c"/>
 ${mist(76,600,700,8,.1)}
 <path d="M0 1080 L0 700 C700 690 1300 700 1920 690 L1920 1080Z" fill="#0d1220"/>
 ${w=='far'?womanFront(300,650,.55):''}
 ${[[1560,720],[1650,735],[1740,715],[1820,740],[1700,760]].map(p=>sheep(p[0],p[1],.7,'#8a8c96','#1a1a22')).join('')}
 ${w=='mid'?womanFront(420,760,.8):''}
 ${well(620,740,1)}
 ${w=='crouch'?womanCrouch(470,770,1.1):''}
 ${w=='near'?womanFront(450,840,1.05):''}
 ${woodpile}
 <rect width="${W}" height="${H}" fill="url(#fl14)"/>
 <circle cx="${fx}" cy="${fy}" r="${R}" fill="#ff9a3a" opacity="${.18*f}" filter="url(#b40)"/>
 ${coals}${flame}
 ${seated(1210,870,0.95,'#4e525c','#a0704c','short',{flip:1,quilt:1,legs:'#22222a'})}
 <path d="M1150 640 C1120 700 1110 760 1120 860" stroke="#ffb070" stroke-opacity="${.5*f}" stroke-width="4" fill="none"/>
 ${dog(1440,880,.95,'#a9a49a','lie',true)}
 ${grass(220,77,950,120,'#03050b',0,W)}`};

/* ---------- 15: Arman face close-up ---------- */
S[15]=()=>{const e=qp('e',1),sc=e==2;const skin='#b07a52';return `<defs><radialGradient id="fw15" cx="25%" cy="85%" r="80%"><stop offset="0" stop-color="#ff9a3a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
 <linearGradient id="sk15" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d79a66"/><stop offset=".55" stop-color="${skin}"/><stop offset="1" stop-color="#3a2418"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="#05070d"/>
 <path d="M560 1080 C600 900 740 830 960 830 C1180 830 1320 900 1360 1080Z" fill="#3c4048"/>
 ${[...Array(6)].map((_,i)=>`<path d="M${580+i*10} ${1080-i*40} C${760} ${1040-i*40} ${1160} ${1040-i*40} ${1340-i*10} ${1080-i*40}" stroke="#00000055" stroke-width="3" fill="none"/>`).join('')}
 <rect x="890" y="700" width="140" height="160" fill="#8a5c3c"/>
 <path d="M780 480 C770 330 850 250 960 250 C1070 250 1150 330 1140 480 C1135 600 1080 720 960 750 C840 720 785 600 780 480Z" fill="url(#sk15)"/>
 <ellipse cx="778" cy="500" rx="22" ry="40" fill="#c08a5c"/><ellipse cx="1142" cy="500" rx="22" ry="40" fill="#5a3824"/>
 <path d="M770 430 C760 300 840 220 960 222 C1080 222 1160 300 1150 430 C1130 360 1100 320 1040 300 C980 330 880 320 830 300 C800 340 780 380 770 430Z" fill="#100c0a"/>
 <path d="M${sc?868:872} ${sc?425:440} Q900 ${sc?405:420} 935 ${sc?425:435}" stroke="#140c08" stroke-width="9" fill="none" stroke-linecap="round"/>
 <path d="M985 ${sc?425:435} Q1020 ${sc?405:420} ${sc?1052:1048} ${sc?425:440}" stroke="#140c08" stroke-width="9" fill="none" stroke-linecap="round"/>
 ${[[903,470],[1017,470]].map(p=>`<path d="M${p[0]-32} ${p[1]} C${p[0]-14} ${p[1]-(sc?22:16)} ${p[0]+14} ${p[1]-(sc?22:16)} ${p[0]+32} ${p[1]} C${p[0]+14} ${p[1]+(sc?16:11)} ${p[0]-14} ${p[1]+(sc?16:11)} ${p[0]-32} ${p[1]}Z" fill="#ece4d8"/>
 <circle cx="${p[0]-(e==1?0:4)}" cy="${p[1]-1}" r="${sc?9:11}" fill="#2a1a10"/><circle cx="${p[0]-(e==1?0:4)}" cy="${p[1]-1}" r="${sc?4:5}" fill="#000"/><circle cx="${p[0]-8}" cy="${p[1]-5}" r="3" fill="#ffc070"/>
 <path d="M${p[0]-32} ${p[1]} C${p[0]-14} ${p[1]-(sc?22:16)} ${p[0]+14} ${p[1]-(sc?22:16)} ${p[0]+32} ${p[1]}" stroke="#140c08" stroke-width="4" fill="none"/>`).join('')}
 <path d="M960 480 C955 520 940 560 948 585 C958 592 972 590 980 584" stroke="#6a4028" stroke-width="5" fill="none"/>
 ${sc?`<ellipse cx="962" cy="650" rx="26" ry="16" fill="#3a1410"/>`:`<path d="M915 650 Q962 664 1005 648" stroke="#5a2a20" stroke-width="7" fill="none" stroke-linecap="round"/>`}
 <rect width="${W}" height="${H}" fill="url(#fw15)"/>
 <path d="M790 520 C790 620 840 710 950 745" stroke="#ffb070" stroke-width="5" fill="none" opacity=".6"/>`};

/* ---------- 16: woman face close-up ---------- */
S[16]=()=>{const v=qp('v',0),m=v==2;const skin=m?'#b9bec4':'#ece7e2';const jaw=m?820:690;
 const eye=(x,y)=>m?`<path d="M${x-40} ${y} C${x-18} ${y-26} ${x+18} ${y-26} ${x+40} ${y} C${x+18} ${y+22} ${x-18} ${y+22} ${x-40} ${y}Z" fill="#020202"/><circle cx="${x}" cy="${y}" r="5" fill="#e08a3a"/><circle cx="${x}" cy="${y}" r="14" fill="#e08a3a" opacity=".3" filter="url(#b6)"/>`:
  `<path d="M${x-36} ${y} C${x-16} ${y-19} ${x+16} ${y-19} ${x+36} ${y} C${x+16} ${y+14} ${x-16} ${y+14} ${x-36} ${y}Z" fill="#efe9e2"/><circle cx="${x}" cy="${y-1}" r="${v==1?14:12}" fill="#1a1010"/><circle cx="${x}" cy="${y-1}" r="6" fill="#000"/><circle cx="${x-4}" cy="${y-5}" r="3.5" fill="#ffb060"/>
  <path d="M${x-36} ${y} C${x-16} ${y-19} ${x+16} ${y-19} ${x+36} ${y}" stroke="#0a0606" stroke-width="5" fill="none"/>`;
 return `<defs><radialGradient id="bg16" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#1a2440"/><stop offset="1" stop-color="#04060c"/></radialGradient><radialGradient id="fw16" cx="50%" cy="110%" r="80%"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>
 <radialGradient id="sk16" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="${skin}"/><stop offset=".8" stop-color="${m?'#8a9096':'#c8c2c0'}"/><stop offset="1" stop-color="${m?'#4a5056':'#8a8488'}"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#bg16)"/>${mist(91,200,700,6,.05)}
 <path d="M600 1080 C660 880 760 800 960 800 C1160 800 1260 880 1320 1080Z" fill="#dfe4ee"/>
 <path d="M720 1080 C700 760 720 420 800 300 C850 220 900 196 960 194 C1020 196 1070 220 1120 300 C1200 420 1220 760 1200 1080 L1080 1080 C1090 860 1070 640 1060 520 L860 520 C850 640 830 860 840 1080Z" fill="#020204"/>
 <path d="M915 ${jaw-50} L1005 ${jaw-50} L1010 820 C990 840 930 840 910 820Z" fill="${m?'#8f959b':'#cfc8c2'}"/>
 <path d="M840 380 C830 470 850 600 900 ${jaw-30} C930 ${jaw} 990 ${jaw} 1020 ${jaw-30} C1070 600 1090 470 1080 380 C1070 290 850 290 840 380Z" fill="url(#sk16)"/>
 <path d="M826 450 C812 330 870 236 960 232 C1050 236 1108 330 1094 450 C1080 370 1040 318 966 300 L960 330 L954 300 C880 318 840 370 826 450Z" fill="#020204"/>
 <path d="M840 420 C826 520 830 600 850 680 L868 690 C850 600 846 520 856 440Z M1080 420 C1094 520 1090 600 1070 680 L1052 690 C1070 600 1074 520 1064 440Z" fill="#020204"/>
 <path d="M720 1080 C700 760 720 420 800 300 C850 220 900 196 960 194 C1020 196 1070 220 1120 300 C1200 420 1220 760 1200 1080" stroke="#7d93c8" stroke-width="4" fill="none" opacity=".55"/><g stroke="#3a4a70" stroke-width="2.5" fill="none" opacity=".8"><path d="M900 260 C840 330 800 600 790 1000"/><path d="M1020 260 C1080 330 1120 600 1130 1000"/></g>
 <path d="M872 440 Q905 425 938 440 M982 440 Q1015 425 1048 440" stroke="#0a0606" stroke-width="${m?7:4}" fill="none" stroke-linecap="round"/>
 ${eye(905,475)}${eye(1015,475)}
 ${m?`<path d="M870 500 q30 20 60 0 M990 500 q30 20 60 0" stroke="#3a3f46" stroke-width="6" fill="none"/>`:''}
 <path d="M960 490 C956 520 948 550 952 560 C958 566 966 566 972 562" stroke="${m?'#5a5f66':'#b8a8a2'}" stroke-width="3" fill="none"/>
 ${m?`<path d="M900 640 C930 ${jaw-60} 990 ${jaw-60} 1020 640 C1000 ${jaw-20} 920 ${jaw-20} 900 640Z" fill="#100506"/>
   ${[...Array(9)].map((_,i)=>`<path d="M${908+i*13} 646 l6 ${18+(i%2)*8} l6 ${-18-(i%2)*8}" fill="#d8d0c0"/>`).join('')}`:
  v==1?`<path d="M895 600 C930 625 990 625 1025 600 C995 640 925 640 895 600Z" fill="#8a3f45"/><path d="M895 600 L885 588 M1025 600 L1037 586" stroke="#8a3f45" stroke-width="4"/>
   <path d="M848 470 C846 540 860 600 885 650" stroke="#2a1a1a" stroke-width="2" fill="none" opacity=".7"/>`:
  `<path d="M925 600 C940 590 955 593 960 597 C965 593 980 590 995 600 C980 605 940 605 925 600Z" fill="#9a4a50"/><path d="M925 600 C945 620 975 620 995 600Z" fill="#8a3f45"/>`}
 <rect width="${W}" height="${H}" fill="url(#fw16)"/>`};

/* ---------- 17: dog growling close-up ---------- */
S[17]=()=>`<defs><radialGradient id="fw17" cx="90%" cy="90%" r="80%"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".4"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#05070d"/>${mist(81,300,800,8,.06)}
 <g transform="translate(1100 620)">
 <path d="M500 500 C420 300 360 140 260 60 C200 10 120 -30 40 -40 C-40 -50 -140 -40 -240 -10 C-330 16 -420 40 -470 70 C-500 90 -500 120 -470 140 C-420 170 -340 170 -260 160 C-200 190 -120 220 -40 230 C40 300 80 400 100 500Z" fill="#c9c3b8"/>
 <path d="M200 -10 C230 -110 280 -170 320 -180 C320 -110 300 -40 270 30Z" fill="#a9a398"/>
 <path d="M-470 70 C-500 90 -500 120 -470 140 L-440 140 C-450 120 -452 96 -440 80Z" fill="#141414"/>
 <path d="M-460 140 C-400 168 -320 170 -250 160 C-300 200 -380 210 -440 190Z" fill="#3a0d0d"/>
 ${[...Array(10)].map((_,i)=>`<path d="M${-450+i*22} ${142+(i%3)*3} l9 ${i%4==1?34:18} l9 ${i%4==1?-34:-18}Z" fill="#f2eee6"/>`).join('')}
 ${[...Array(8)].map((_,i)=>`<path d="M${-430+i*24} 172 l9 -${i%3==0?26:14} l9 ${i%3==0?26:14}Z" fill="#e8e2d8"/>`).join('')}
 <path d="M-360 40 C-320 20 -280 30 -260 50 M-340 70 C-300 60 -270 70 -250 90 M-300 0 C-260 -10 -230 0 -210 20" stroke="#6a645a" stroke-width="5" fill="none"/>
 <path d="M-120 -30 C-90 -50 -50 -50 -30 -30 C-50 -10 -100 -10 -120 -30Z" fill="#1a0f08"/><circle cx="-80" cy="-30" r="9" fill="#ffb050"/><circle cx="-80" cy="-30" r="4" fill="#000"/>
 <path d="M-140 -60 C-100 -80 -50 -76 -20 -56" stroke="#3a342c" stroke-width="10" fill="none"/>
 ${[...Array(30)].map((_,i)=>`<path d="M${-100+i*18} ${40+(i%4)*30} l${10+(i%3)*6} -${30+(i%5)*8}" stroke="#a49e92" stroke-width="5" fill="none"/>`).join('')}
 </g><rect width="${W}" height="${H}" fill="url(#fw17)"/>`;

/* ---------- 18: fire burst scream ---------- */
S[18]=()=>`<defs><radialGradient id="burst" cx="62%" cy="55%" r="60%"><stop offset="0" stop-color="#fff6d0"/><stop offset=".2" stop-color="#ffb040"/><stop offset=".5" stop-color="#c83a10" stop-opacity=".7"/><stop offset="1" stop-color="#100404" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#0a0404"/><rect width="${W}" height="${H}" fill="url(#burst)"/>
 ${[...Array(70)].map((_,i)=>{const a=i*2.4,r=200+(i*53)%600;return `<path d="M${1190+Math.cos(a)*120} ${594+Math.sin(a)*120} L${1190+Math.cos(a)*r} ${594+Math.sin(a)*r}" stroke="#ffd080" stroke-width="${1+(i%3)}" opacity=".7"/>`}).join('')}
 <g transform="translate(760 560)" fill="#050203">
 <path d="M-60 -200 C-140 -260 -260 -240 -360 -320 C-300 -220 -320 -160 -420 -120 C-300 -100 -260 -40 -360 40 C-240 20 -160 60 -120 160 C-100 60 -40 20 20 10 Z"/>
 <path d="M20 -170 C80 -170 120 -120 120 -60 L150 -30 L120 -10 L130 20 C110 40 90 60 60 70 L60 160 L-60 200 L-60 -120 C-50 -150 -20 -170 20 -170Z"/>
 <path d="M118 -12 L150 10 L140 40 L110 30Z" fill="#300808"/>
 <path d="M80 -90 L102 -84" stroke="#e08a3a" stroke-width="6"/>
 <path d="M60 160 C160 180 220 240 260 330 L-200 330 C-180 260 -120 210 -60 200Z"/></g>
 <path d="M1300 520 C1250 560 1220 600 1200 660" stroke="#3a1a08" stroke-width="22" stroke-linecap="round"/>`;

/* ---------- 19: dawn after ---------- */
S[19]=()=>`<defs><linearGradient id="sky19" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6a96"/><stop offset=".5" stop-color="#d6a0aa"/><stop offset=".8" stop-color="#f6c8a4"/><stop offset="1" stop-color="#ffe2bc"/></linearGradient>
 <linearGradient id="wellshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#ffd0b0" stop-opacity=".2"/></linearGradient>
 <linearGradient id="wallg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a4a5a"/><stop offset="1" stop-color="#b07a7a"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sky19)"/>
 <circle cx="1500" cy="660" r="70" fill="#fff0d0"/><circle cx="1500" cy="660" r="300" fill="#ffd8a8" opacity=".35" filter="url(#b40)"/>
 ${wallChunk(60,340,690,200,91)}${arch(1100,300,690,280,92)}
 <path d="${ridge(690,[[12,.003],[6,.01]],93)}" fill="#8a6a72"/>
 ${mist(94,640,760,8,.18)}
 <path d="M0 1080 L0 740 C700 720 1300 730 1920 720 L1920 1080Z" fill="#6a5a4a"/>
 ${grass(300,95,760,220,'#5a4a36',0,W)}
 ${[[1150,700],[1320,690],[1480,712],[1650,700],[1800,722],[1250,742]].map(p=>sheep(p[0],p[1],.75,'#efe4d4','#3a2e26')).join('')}
 ${well(700,780,1.1)}
 ${seated(900,900,0.9,'#4e525c','#a0704c','short',{quilt:1,legs:'#22222a',arm:[120,-60]})}
 <path d="M1012 846 L1080 810" stroke="#1a120c" stroke-width="10" stroke-linecap="round"/><circle cx="1080" cy="810" r="8" fill="#2a2a2a"/>
 <path d="M1550 900 L1550 800" stroke="#4a3a2a" stroke-width="12"/><path d="M1550 812 C1580 830 1600 860 1610 890" stroke="#8a7a5a" stroke-width="5" fill="none"/>
 <g fill="#3a2e22">${[...Array(6)].map((_,i)=>`<ellipse cx="${1640+i*36}" cy="${905+(i%2)*14}" rx="8" ry="5"/>`).join('')}</g>
 <rect width="${W}" height="${H}" fill="#ffb090" opacity=".08"/>`;

/* ---------- 20: well stones with 5 scratches ---------- */
S[20]=()=>{let st='';const r=rng(101);for(let row=0;row<6;row++)for(let i=0;i<8;i++){const x=-60+i*270+(row%2)*135,y=60+row*175;
 st+=`<rect x="${x}" y="${y}" width="${250+r()*10}" height="160" rx="40" fill="#7a7068"/>`}
 let sc='';for(let i=0;i<5;i++){const x0=620+i*130,y0=300+i*18;
  sc+=`<path d="${taper([x0,y0],[x0+170,y0+190],[x0+380,y0+430],64,4)}" fill="#1a1410"/>
  <path d="${taper([x0+6,y0+4],[x0+172,y0+192],[x0+372,y0+420],26,1)}" fill="#3f8f6f" opacity=".85"/>
  <path d="M${x0+18} ${y0} Q${x0+190} ${y0+180} ${x0+396} ${y0+420}" stroke="#f0d8b8" stroke-width="3" fill="none" opacity=".7"/>`}
 return `<defs><filter id="stone20" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="6" seed="20"/>
 <feDiffuseLighting surfaceScale="4" lighting-color="#ffe2c8" diffuseConstant="1.05"><fePointLight x="300" y="-200" z="500"/></feDiffuseLighting><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
 <rect width="${W}" height="${H}" fill="#2a241f"/><g>${st}</g><rect width="${W}" height="${H}" fill="#6a6058" filter="url(#stone20)" opacity=".75"/>
 ${sc}<rect width="${W}" height="${H}" fill="#ffd0a0" opacity=".08"/>`};

/* ---------- 21: amulet on padded jacket ---------- */
S[21]=()=>{const a=qp('a',1);let q='';for(let i=0;i<14;i++)q+=`<path d="M0 ${i*90} C600 ${i*90+20} 1300 ${i*90-20} 1920 ${i*90}" stroke="#2a2c32" stroke-width="5" fill="none"/>`;
 const tri=`<path d="M0 -150 L140 110 L-140 110Z" fill="#a8222a"/><path d="M0 -110 L105 85 L-105 85Z" fill="none" stroke="#e8c060" stroke-width="5"/>
 <path d="M0 -40 c-26 0 -30 32 -8 36 c-20 6 -14 36 8 36 c22 0 26 -30 8 -36 c22 -4 18 -36 -8 -36z" fill="none" stroke="#e8c060" stroke-width="5"/>`;
 return `<defs><linearGradient id="jk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a6e78"/><stop offset="1" stop-color="#3a3d45"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#jk)"/>${q}
 <path d="M960 120 C930 200 945 260 960 300" stroke="#c8b890" stroke-width="5" fill="none"/>
 ${a?`<g transform="translate(960 470)">${tri}</g>`:
 `<g transform="translate(900 480) rotate(-12)"><clipPath id="hL"><path d="M-200 -200 L40 -200 L10 -40 L50 20 L0 120 L-200 200Z"/></clipPath><g clip-path="url(#hL)">${tri}</g></g>
  <g transform="translate(1060 520) rotate(16)"><clipPath id="hR"><path d="M40 -200 L200 -200 L200 200 L0 120 L50 20 L10 -40Z"/></clipPath><g clip-path="url(#hR)" transform="translate(-60 0)">${tri}</g></g>
  ${[0,1,2,3].map(i=>`<path d="M${600+i*40} ${700+i*20} L${1300+i*40} ${880+i*20}" stroke="#141418" stroke-width="9"/><path d="M${600+i*40} ${700+i*20} L${1300+i*40} ${880+i*20}" stroke="#d8d2c0" stroke-width="2" opacity=".5" transform="translate(0 6)"/>`).join('')}
  <path d="M940 560 l-10 40 M960 570 l4 46 M990 560 l12 36" stroke="#e8c060" stroke-width="2"/>`}
 <rect width="${W}" height="${H}" fill="#ffd0a0" opacity=".06"/>`};

/* ---------- 22: old Arman and grandson, house interior ---------- */
S[22]=()=>`<defs><radialGradient id="st22" cx="15%" cy="70%" r="60%"><stop offset="0" stop-color="#ff9a3a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
 <pattern id="orn22" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#5a1a1e"/><path d="M40 10 c-18 0 -22 22 -6 26 c-14 4 -10 26 6 26 c16 0 20 -22 6 -26 c16 -4 12 -26 -6 -26z" fill="none" stroke="#c9943a" stroke-width="3"/></pattern></defs>
 <rect width="${W}" height="${H}" fill="#2a2420"/><rect y="0" width="${W}" height="760" fill="#3a3430"/>
 <rect x="600" y="140" width="760" height="420" fill="url(#orn22)" opacity=".8"/><rect x="600" y="140" width="760" height="420" fill="none" stroke="#c9943a" stroke-width="6"/>
 <rect x="1500" y="160" width="260" height="300" fill="#0a0e1a"/><path d="M1630 160 V460 M1500 310 H1760" stroke="#5a4a3a" stroke-width="14"/><rect x="1500" y="160" width="260" height="300" fill="none" stroke="#5a4a3a" stroke-width="16"/>
 <circle cx="1560" cy="220" r="16" fill="#e8ecf6" opacity=".7"/>
 <rect x="80" y="380" width="300" height="440" fill="#d8d0c4"/><rect x="150" y="620" width="160" height="110" fill="#1a0c06"/><ellipse cx="230" cy="690" rx="60" ry="26" fill="#ff8a2a" filter="url(#b6)"/>
 <path d="M0 760 L${W} 760 L${W} ${H} L0 ${H}Z" fill="#4a2e22"/><path d="M0 820 L${W} 820 L${W} ${H} L0 ${H}Z" fill="url(#orn22)" opacity=".5"/>
 ${seated(700,900,1.0,'#5a3a2a','#a87a58','cap',{beard:1,wrinkle:1,legs:'#2a2228'})}
 ${seated(1260,900,1.0,'#3a4a5a','#b9865c','short',{flip:1,legs:'#22262e'})}
 <rect x="900" y="720" width="160" height="60" fill="#3a2418"/><path d="M940 712 h40 v10 h-40z" fill="#e8e0d0"/>
 <rect width="${W}" height="${H}" fill="url(#st22)"/>`;

/* ---------- 23: wooden door at night ---------- */
S[23]=()=>{const sc=qp('sc',0);let pl='';for(let i=0;i<6;i++)pl+=`<rect x="${700+i*87}" y="120" width="85" height="860" fill="${['#4a3424','#523a28','#463020'][i%3]}"/><path d="M${740+i*87} 200 q10 40 0 80 M${730+i*87} 600 q12 30 0 70" stroke="#2a1a10" stroke-width="3" fill="none"/>`;
 let s='';if(sc)for(let i=0;i<5;i++){const x0=780+i*70,y0=360+i*10;s+=`<path d="${taper([x0,y0],[x0+70,y0+120],[x0+170,y0+300],22,2)}" fill="#120a06"/><path d="${taper([x0+3,y0+3],[x0+71,y0+121],[x0+166,y0+294],8,1)}" fill="#3f8f6f" opacity=".9"/>`}
 return `<defs><linearGradient id="moon23" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb7e8" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="#1a1e2a"/>
 ${[...Array(12)].map((_,i)=>`<path d="M0 ${i*95} H${W}" stroke="#141822" stroke-width="6"/>`).join('')}
 <rect x="660" y="90" width="600" height="920" fill="#2a1a10"/>${pl}
 <path d="M700 300 H1222 M700 800 H1222" stroke="#2a1a10" stroke-width="22"/>
 ${[740,1180].map(x=>[300,800].map(y=>`<circle cx="${x}" cy="${y}" r="7" fill="#7a7a80"/>`).join('')).join('')}
 <circle cx="1170" cy="560" r="22" fill="none" stroke="#6a6a72" stroke-width="7"/><rect x="1160" y="560" width="20" height="40" fill="#5a5a62"/>
 ${s}<rect width="${W}" height="${H}" fill="url(#moon23)"/>
 <path d="M0 1010 H${W} V${H} H0Z" fill="#0d0f16"/>`};

/* ---------- 24: old Arman face ---------- */
S[24]=()=>`<defs><radialGradient id="fw24" cx="15%" cy="60%" r="80%"><stop offset="0" stop-color="#ffa04a" stop-opacity=".5"/><stop offset="1" stop-color="#ffa04a" stop-opacity="0"/></radialGradient>
 <linearGradient id="sk24" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c8956a"/><stop offset=".6" stop-color="#9a6a48"/><stop offset="1" stop-color="#3a2418"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="#120e0c"/>
 <path d="M560 1080 C600 900 740 840 960 840 C1180 840 1320 900 1360 1080Z" fill="#5a3a2a"/>
 <path d="M780 480 C770 330 850 250 960 250 C1070 250 1150 330 1140 480 C1135 600 1080 720 960 750 C840 720 785 600 780 480Z" fill="url(#sk24)"/>
 <path d="M790 330 C800 230 1120 230 1130 330 C1080 300 840 300 790 330Z" fill="#141016"/><path d="M800 322 C900 296 1020 296 1120 322" stroke="#b08a3a" stroke-width="5" fill="none" stroke-dasharray="8 6"/>
 <path d="M860 620 C880 720 920 800 960 820 C1000 800 1040 720 1060 620 C1040 660 1000 680 960 680 C920 680 880 660 860 620Z" fill="#e8e4dc"/>
 <path d="M900 640 Q960 610 1020 640" stroke="#e8e4dc" stroke-width="14" fill="none" stroke-linecap="round"/>
 <path d="M872 430 Q905 418 938 432 M982 432 Q1015 418 1048 430" stroke="#e0dcd4" stroke-width="10" fill="none" stroke-linecap="round"/>
 ${[[905,470],[1015,470]].map(p=>`<path d="M${p[0]-28} ${p[1]} C${p[0]-12} ${p[1]-10} ${p[0]+12} ${p[1]-10} ${p[0]+28} ${p[1]} C${p[0]+12} ${p[1]+8} ${p[0]-12} ${p[1]+8} ${p[0]-28} ${p[1]}Z" fill="#e2dacc"/><circle cx="${p[0]+12}" cy="${p[1]-1}" r="8" fill="#2a1a10"/><circle cx="${p[0]+9}" cy="${p[1]-4}" r="2.5" fill="#ffc070"/>
 <path d="M${p[0]-30} ${p[1]+14} q30 12 60 0 M${p[0]+30} ${p[1]-4} l14 -6 M${p[0]+30} ${p[1]+4} l16 2" stroke="#5a3a28" stroke-width="3" fill="none"/>`).join('')}
 <path d="M860 380 q100 -14 200 0 M870 400 q90 -10 180 0" stroke="#6a4430" stroke-width="3" fill="none"/>
 <path d="M960 480 C955 520 940 560 948 585 C958 592 972 590 980 584" stroke="#5a3a24" stroke-width="5" fill="none"/>
 <rect width="${W}" height="${H}" fill="url(#fw24)"/>`;
