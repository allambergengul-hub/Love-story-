/* ---------- 59: scare face (flash insert) ---------- */
S[59]=()=>`<defs><radialGradient id="f59" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#c8d0bc"/><stop offset=".6" stop-color="#8a9585"/><stop offset="1" stop-color="#3a4236"/></radialGradient>
 <radialGradient id="e59" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000"/><stop offset=".75" stop-color="#050404"/><stop offset="1" stop-color="#2a2a22" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${H}" fill="#000"/>
 <path d="M660 -40 C600 300 640 700 760 1120 L1160 1120 C1280 700 1320 300 1260 -40Z" fill="url(#f59)"/>
 <path d="M760 980 C820 1060 1100 1060 1160 980" stroke="#2a3026" stroke-width="8" fill="none"/>
 <ellipse cx="830" cy="430" rx="110" ry="140" fill="url(#e59)"/><ellipse cx="1090" cy="430" rx="110" ry="140" fill="url(#e59)"/>
 <circle cx="842" cy="440" r="9" fill="#f4f8e8"/><circle cx="1078" cy="440" r="9" fill="#f4f8e8"/>
 <circle cx="842" cy="440" r="40" fill="#f4f8e8" opacity=".15" filter="url(#b6)"/><circle cx="1078" cy="440" r="40" fill="#f4f8e8" opacity=".15" filter="url(#b6)"/>
 <path d="M940 520 L920 640 L960 650 Z" fill="#5a6456" opacity=".7"/>
 <path d="M800 720 C840 690 1080 690 1120 720 C1110 900 1040 1010 960 1010 C880 1010 810 900 800 720Z" fill="#050303"/>
 ${[...Array(13)].map((_,i)=>`<path d="M${818+i*22} ${712+Math.abs(6-i)*2} l${5} ${44+(i%3)*14} l${6} ${-46-(i%3)*14}Z" fill="#d8d4c0"/>`).join('')}
 ${[...Array(11)].map((_,i)=>`<path d="M${836+i*24} ${985-Math.abs(5-i)*6} l5 -${30+(i%2)*12} l6 ${30+(i%2)*12}Z" fill="#c8c4b0"/>`).join('')}
 <path d="M700 300 C740 360 760 420 740 520 M1220 280 C1180 360 1170 440 1190 520 M900 160 L880 260 L910 300" stroke="#3a4236" stroke-width="4" fill="none" opacity=".7"/>
 ${strands(560,-20,420,1150,90,591,1,50)}${strands(1360,-20,420,1150,90,592,1,50)}${strands(960,-40,380,300,40,593,1,30)}
 ${drops(960,1000,500,14,594)}<rect width="${W}" height="${H}" fill="#300000" opacity=".25"/>`;
