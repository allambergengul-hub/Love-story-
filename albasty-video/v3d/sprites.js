/* 2D character sprites cut out for the 3D sets. Each returns SVG content; the page crops to its bbox. */
const SP={};
/* Albasty seen from behind, standing in water, combing hair */
SP.albBack=()=>albBack(0,0,1).replace(/\$\{drops[^}]*\}/,'');
/* Albasty facing us: tall, thin, hair over face (modern corner + window) */
SP.albFront=()=>`<g><path d="M-50 0 C-70 -300 -64 -560 -40 -660 L40 -660 C64 -560 70 -300 50 0Z" fill="#2c3228"/>
 <ellipse cx="0" cy="-710" rx="44" ry="56" fill="#1a1e16"/>
 <path d="M-40 -620 C-60 -560 -76 -480 -80 -380 M40 -620 C60 -560 76 -480 80 -380" stroke="#2c3228" stroke-width="20" fill="none" stroke-linecap="round"/>
 ${[0,1,2,3].map(i=>`<path d="M-80 -380 l${-8+i*5} 46 M80 -380 l${8-i*5} 46" stroke="#3a4236" stroke-width="6" stroke-linecap="round"/>`).join('')}
 ${strands(0,-760,96,700,60,561,.9,20)}
 <circle cx="-14" cy="-700" r="5" fill="#dfe8c8" opacity=".9"/><circle cx="16" cy="-698" r="5" fill="#dfe8c8" opacity=".9"/></g>`;
/* Albasty silhouette in the window, from outside (black) */
SP.albWin=()=>`<g><path d="M-36 0 C-40 -70 -38 -160 -20 -190 C-16 -210 16 -210 20 -190 C36 -160 40 -70 36 0Z" fill="#020309"/><ellipse cx="0" cy="-200" rx="20" ry="25" fill="#020309"/>${strands(0,-210,34,200,14,381,.6,10)}</g>`;
/* Albasty crouched on someone's chest, seen from the side */
SP.albChest=()=>`<g><path d="M0 0 C0 -60 30 -140 80 -180 C120 -230 170 -250 220 -230 C280 -210 300 -140 290 -60 C285 -10 260 20 220 30 L0 30Z" fill="#1a2016"/>
 <path d="M130 -10 C120 -60 140 -100 170 -110" stroke="#2a3226" stroke-width="22" fill="none" stroke-linecap="round"/>
 <ellipse cx="170" cy="-200" rx="48" ry="54" fill="#1a2016"/>${strands(170,-240,120,300,46,382,.95,26)}
 <circle cx="196" cy="-196" r="5" fill="#dfe8c8" opacity=".85"/></g>`;
/* the long arm reaching across the room */
SP.albArm=()=>`<g><path d="M0 40 C140 20 260 -30 400 0 C560 40 740 110 920 180" stroke="#3a4236" stroke-width="18" fill="none" stroke-linecap="round"/>
 ${[0,1,2,3].map(i=>`<path d="M920 180 q${30+i*8} ${-30+i*14} ${70+i*10} ${-10+i*22}" stroke="#4a5446" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
/* Albasty crawled into the corner, small, shaking, needle in sleeve */
SP.albCorner=()=>`<g><path d="M-230 0 C-240 -120 -200 -230 -100 -270 C-20 -300 60 -290 120 -250 C200 -190 230 -100 220 0Z" fill="#20261c"/>
 ${strands(-10,-280,300,300,70,511,1,30)}<path d="M-180 -40 C-230 -10 -260 10 -280 0" stroke="#3a4236" stroke-width="16" stroke-linecap="round" fill="none"/>
 ${[0,1,2].map(i=>`<path d="M-280 0 l-30 ${-10+i*12}" stroke="#4a5446" stroke-width="5" stroke-linecap="round"/>`).join('')}
 <g transform="translate(160 -150) rotate(55)"><path d="M0 -70 L3 60 L0 70 L-3 60Z" fill="#f4f8ff"/></g>
 <circle cx="-40" cy="-150" r="6" fill="#dfe8c8"/><circle cx="-6" cy="-152" r="6" fill="#dfe8c8"/></g>`;
/* Aigerim lying on the pillow */
SP.aigSleep=()=>`<ellipse cx="0" cy="-20" rx="130" ry="50" fill="#e8e0d0"/>${lyingHead(0,-10,1,'closed')}`;
SP.aigWide=()=>`<ellipse cx="0" cy="-20" rx="130" ry="50" fill="#e8e0d0"/>${lyingHead(0,-10,1,'open')}`;
const seatedA=a=>seated(0,0,1,'#e6e0d4','#c99a72','short',{arm:a=='hold'?[110,-200]:a=='up'?[70,-250]:undefined,legs:'#7a2a2a'})+(a=='hold'?`<ellipse cx="125" cy="-205" rx="60" ry="30" fill="#f0ece4"/><circle cx="165" cy="-210" r="20" fill="#d8a882"/>`:'')+`<path d="M-50 -280 C-70 -240 -80 -160 -70 -100" stroke="#0c0806" stroke-width="18" fill="none"/>`;
SP.aigSit=()=>seatedA('sit');SP.aigHold=()=>seatedA('hold');SP.aigUp=()=>seatedA('up');
/* Kulpash Apa standing */
SP.kul=()=>`<g><path d="M-80 0 C-90 -200 -70 -380 -20 -430 C20 -450 60 -430 70 -400 C90 -300 100 -150 90 0Z" fill="#2a2030"/><path d="M-40 -380 C-20 -330 20 -330 40 -380" stroke="#c0b090" stroke-width="5" fill="none"/></g>${phead(15,-440,1.15,'#b08a68','short',{kimeshek:true,wrinkle:true,flip:true})}`;
/* Kulpash with a lantern (doorway) */
SP.kulLan=()=>`<g><path d="M-110 0 C-120 -250 -100 -480 -40 -540 C0 -560 40 -560 80 -540 C120 -480 130 -250 120 0Z" fill="#141018"/>
 <ellipse cx="20" cy="-600" rx="62" ry="74" fill="#efece6"/><ellipse cx="20" cy="-590" rx="40" ry="50" fill="#8a6a54"/>
 <path d="M2 -600 q8 -4 14 0 M28 -600 q8 -4 14 0" stroke="#2a1a12" stroke-width="3" fill="none"/><path d="M10 -560 q12 -4 22 0" stroke="#4a2a20" stroke-width="3" fill="none"/>
 <path d="M60 -420 C120 -380 160 -330 180 -300" stroke="#141018" stroke-width="40" stroke-linecap="round" fill="none"/>
 <g transform="translate(190 -250)"><path d="M0 -60 v18" stroke="#333" stroke-width="4"/><rect x="-24" y="-42" width="48" height="64" rx="8" fill="#ffd28a"/><path d="M-24 -42 h48 M-24 22 h48" stroke="#4a3a2a" stroke-width="6"/></g></g>`;
/* boy with lantern */
SP.boy=()=>`<g><path d="M-30 0 C-34 -60 -30 -110 0 -130 C30 -110 34 -60 30 0Z" fill="#141a2a"/><circle cx="0" cy="-152" r="24" fill="#a87a52"/><path d="M-24 -160 C-20 -186 20 -186 24 -160Z" fill="#101010"/>
 <circle cx="-8" cy="-152" r="2.5" fill="#1a1010"/><circle cx="8" cy="-152" r="2.5" fill="#1a1010"/><path d="M-6 -140 q6 -3 12 0" stroke="#4a2a20" stroke-width="2" fill="none"/>
 <path d="M-22 -40 L-24 0 M22 -40 L24 0" stroke="#0a0e18" stroke-width="12"/>
 <path d="M20 -100 L60 -80" stroke="#141a2a" stroke-width="14"/><g transform="translate(70 -40)"><path d="M0 -50 v14" stroke="#222" stroke-width="3"/><rect x="-16" y="-36" width="32" height="44" rx="5" fill="#ffcf7a"/></g></g>`;
/* village dog */
SP.dog=()=>`<g fill="#cfcabe"><path d="M-56 0 C-66 -50 -56 -90 -24 -110 C0 -120 30 -112 42 -90 C56 -60 60 -20 56 0Z"/>
 <path d="M-26 -104 C-30 -124 -26 -140 -10 -150 L14 -150 C28 -140 30 -122 26 -104Z"/><ellipse cx="0" cy="-160" rx="30" ry="26"/>
 <path d="M-26 -172 C-44 -170 -50 -150 -44 -130 C-36 -140 -30 -152 -22 -160Z M26 -172 C44 -170 50 -150 44 -130 C36 -140 30 -152 22 -160Z" fill="#a8a294"/>
 <path d="M54 -4 C90 0 120 -4 140 -16" stroke="#cfcabe" stroke-width="14" fill="none" stroke-linecap="round"/>
 <circle cx="-10" cy="-164" r="3" fill="#111"/><circle cx="10" cy="-164" r="3" fill="#111"/><ellipse cx="0" cy="-148" rx="6" ry="4" fill="#222"/></g>`;
SP.besik=()=>besik(0,0,1);
SP.whip=()=>whipOn(0,0,1,0);
SP.lamp=()=>lampSVG(0,0,1,1).replace(/<circle r=[^>]*>/,'');
SP.lampOff=()=>lampSVG(0,0,0,1);
SP.carpet=()=>`<rect x="0" y="0" width="500" height="330" fill="#8a1e22"/><rect x="20" y="20" width="460" height="290" fill="none" stroke="#e0b040" stroke-width="6"/>
 ${[...Array(3)].map((_,i)=>`<path d="M${110+i*140} 70 c40 0 40 40 0 60 c-40 -20 -40 -60 0 -60Z M${110+i*140} 200 c40 0 40 40 0 60 c-40 -20 -40 -60 0 -60Z" fill="#e0b040" opacity=".8"/>`).join('')}
 <path d="M40 165 h420" stroke="#e0b040" stroke-width="3" stroke-dasharray="12 8"/>`;
/* Dana asleep in the modern flat */
SP.dana=()=>`<ellipse cx="0" cy="-20" rx="140" ry="44" fill="#8a96b0"/><circle cx="20" cy="-44" r="40" fill="#d8ae8a"/><path d="M-24 -44 C-24 -90 60 -90 66 -44 C50 -70 -10 -70 -24 -44Z" fill="#1a120e"/>
 <path d="M30 -44 q-6 6 -12 0 M6 -50 q6 4 10 0" stroke="#3a2a20" stroke-width="2" fill="none"/>`;
/* the baby in the cradle, seen close */
SP.baby=()=>`<path d="M-440 400 C-440 60 -260 -140 0 -150 C260 -140 440 60 440 400Z" fill="#f0ece4"/>
 <ellipse cx="0" cy="-60" rx="170" ry="180" fill="#e6b28a"/><path d="M-160 -100 C-160 -230 160 -230 160 -100 C120 -180 -120 -180 -160 -100Z" fill="#f0ece4"/>
 <path d="M-70 -74 q25 12 50 0 M20 -74 q25 12 50 0" stroke="#5a2a1a" stroke-width="5" fill="none"/><path d="M-20 12 q20 10 40 0" stroke="#a05a4a" stroke-width="5" fill="none"/>
 <circle cx="-80" cy="-20" r="30" fill="#f08a7a" opacity=".3"/><circle cx="80" cy="-20" r="30" fill="#f08a7a" opacity=".3"/>`;
SP.babyCry=()=>SP.baby().replace(/<path d="M-70 -74[^>]*>/,'<path d="M-70 -90 q30 -14 50 4 M20 -86 q20 -18 50 -4" stroke="#5a2a1a" stroke-width="6" fill="none"/>').replace(/<path d="M-20 12[^>]*>/,'<ellipse cx="0" cy="20" rx="40" ry="30" fill="#5a1a1a"/>');
SP.grave=()=>`<path d="M-60 0 L-60 -170 C-60 -210 -20 -230 0 -230 C20 -230 60 -210 60 -170 L60 0Z" fill="#6a5a60"/><path d="M-60 -170 C-60 -210 -20 -230 0 -230" stroke="#8a7a80" stroke-width="5" fill="none"/>
 <path d="M12 -180 a26 26 0 1 0 0 44 a20 20 0 1 1 0 -44Z" fill="#4a3a44"/>`;
