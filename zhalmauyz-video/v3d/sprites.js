/* 2D cut-out characters for the Zhalmauyz 3D sets */
const SP={};
const eyesK=(x,y,sc,r=6)=>`<ellipse cx="${x-9}" cy="${y}" rx="${4.2*sc}" ry="${(sc>1?5:4)}" fill="#f2ece4"/><ellipse cx="${x+9}" cy="${y}" rx="${4.2*sc}" ry="${(sc>1?5:4)}" fill="#f2ece4"/><circle cx="${x-9}" cy="${y}" r="2.4" fill="#120808"/><circle cx="${x+9}" cy="${y}" r="2.4" fill="#120808"/>`;
/* Asel: 12, brown coat to the knee, blue headscarf, felt boots */
function asel(o={}){const run=o.run,sc=o.scared?1.3:1;return `<g>
 ${run?`<path d="M-14 -70 L-40 -4 M14 -70 L34 -6" stroke="#2a1c14" stroke-width="16" stroke-linecap="round"/>`:`<path d="M-14 -70 L-16 -4 M14 -70 L16 -4" stroke="#2a1c14" stroke-width="16" stroke-linecap="round"/>`}
 <path d="M-28 -150 C-40 -110 -44 -80 -42 -60 L42 -60 C44 -80 40 -110 28 -150Z" fill="#6a3e26"/>
 <path d="M-26 -150 C-10 -158 10 -158 26 -150 L22 -100 L-22 -100Z" fill="#5a3420"/><path d="M0 -150 L0 -62" stroke="#3a2214" stroke-width="3"/>
 ${run?`<path d="M-24 -140 C-46 -120 -56 -104 -60 -86" stroke="#6a3e26" stroke-width="14" stroke-linecap="round" fill="none"/>`:`<path d="M-24 -140 C-34 -120 -36 -104 -34 -86" stroke="#6a3e26" stroke-width="14" stroke-linecap="round" fill="none"/>`}
 <path d="M24 -140 C40 -126 46 -112 50 -100" stroke="#6a3e26" stroke-width="14" stroke-linecap="round" fill="none"/>
 <path d="M-27 -176 C-32 -216 32 -216 27 -176 C30 -156 22 -144 14 -140 L-14 -140 C-22 -144 -30 -156 -27 -176Z" fill="#2e5a9a"/>
 <ellipse cx="0" cy="-174" rx="17" ry="20" fill="#d6a47e"/>
 <path d="M-26 -182 C-14 -200 14 -200 26 -182" stroke="#e8c050" stroke-width="3" fill="none" stroke-dasharray="5 3"/>
 ${eyesK(0,-178,sc)}${o.scared?`<ellipse cx="0" cy="-163" rx="4" ry="5" fill="#3a0e0a"/>`:`<path d="M-5 -164 q5 2 10 0" stroke="#7a3a30" stroke-width="2" fill="none"/>`}
 <path d="M-30 -4 L-2 -4 M2 -4 L30 -4" stroke="#1a1210" stroke-width="10" stroke-linecap="round"/></g>`}
/* Nurlan: 7, green coat, fur hat (tymak) */
function nurlan(o={}){const sc=o.scared?1.3:1;return `<g>
 <path d="M-10 -50 L-12 -4 M10 -50 L12 -4" stroke="#1e1e18" stroke-width="13" stroke-linecap="round"/>
 <path d="M-24 -112 C-34 -84 -36 -64 -34 -46 L34 -46 C36 -64 34 -84 24 -112Z" fill="#3a5a3a"/><path d="M-30 -60 L30 -60" stroke="#a02a1e" stroke-width="6"/>
 <path d="M-20 -104 C-30 -88 -32 -76 -30 -64 M20 -104 C30 -88 32 -76 30 -64" stroke="#3a5a3a" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M-26 -142 C-30 -124 -28 -108 -20 -98 L-16 -112 C-18 -122 -18 -132 -16 -140Z M24 -142 C30 -124 28 -108 20 -98 L16 -112 C18 -122 18 -132 16 -140Z" fill="#cdbca4"/>
 <ellipse cx="0" cy="-132" rx="16" ry="18" fill="#d8a882"/>
 <path d="M-24 -138 C-28 -176 28 -176 24 -138 C14 -152 -14 -152 -24 -138Z" fill="#7a2a1e"/>
 <path d="M-24 -146 C-10 -156 10 -156 24 -146" stroke="#ddd0bc" stroke-width="7" fill="none"/>
 ${eyesK(0,-134,sc)}${o.scared?`<ellipse cx="0" cy="-121" rx="3.5" ry="4.5" fill="#3a0e0a"/>`:''}
 <path d="M-24 -4 L-2 -4 M2 -4 L24 -4" stroke="#1a1210" stroke-width="9" stroke-linecap="round"/></g>`}
SP.kids=()=>`<g transform="translate(-34 0)">${asel({scared:1})}</g><g transform="translate(34 0)">${nurlan({scared:1})}</g><path d="M16 -112 C26 -106 40 -100 50 -96" stroke="#6a3e26" stroke-width="12" stroke-linecap="round"/>`;
SP.kidsRun=()=>`<g transform="translate(-40 0)">${asel({run:1,scared:1})}</g><g transform="translate(36 0) rotate(-6)">${nurlan({scared:1})}</g><path d="M-6 -110 C10 -104 24 -100 40 -94" stroke="#6a3e26" stroke-width="12" stroke-linecap="round"/>`;
/* kids inside: Asel sitting up, Nurlan asleep in a blanket */
SP.kidsIn=()=>`<g transform="translate(-60 0)"><path d="M-46 0 C-50 -30 -40 -50 -10 -54 L30 -54 C50 -50 56 -30 52 0Z" fill="#6a3e26"/>
 <path d="M-26 -50 C-36 -90 -26 -120 0 -124 C26 -120 34 -90 24 -50Z" fill="#6a3e26"/> <path d="M-27 -146 C-32 -186 32 -186 27 -146 C30 -126 22 -114 14 -110 L-14 -110 C-22 -114 -30 -126 -27 -146Z" fill="#2e5a9a"/><ellipse cx="0" cy="-144" rx="17" ry="20" fill="#d6a47e"/>
 ${eyesK(0,-148,1.2)}<path d="M-5 -134 q5 1 10 0" stroke="#7a3a30" stroke-width="2" fill="none"/></g>
 <g transform="translate(60 0)"><path d="M-70 0 C-76 -30 -60 -52 -20 -56 L50 -56 C76 -50 80 -24 76 0Z" fill="#8a2a2a"/><path d="M-60 -20 L70 -24" stroke="#e0b040" stroke-width="3" stroke-dasharray="8 5"/>
 <ellipse cx="-58" cy="-52" rx="17" ry="16" fill="#d8a882"/><path d="M-74 -58 C-74 -80 -42 -80 -42 -58Z" fill="#7a2a1e"/><path d="M-66 -52 q5 3 10 0 M-58 -52 q5 3 10 0" stroke="#2a1a12" stroke-width="2" fill="none"/></g>`;
/* the crone, standing in the doorway: white kimeshek, long dark chapan, waving */
SP.crone=()=>`<g><path d="M-56 0 C-66 -60 -64 -120 -40 -160 C-30 -178 -10 -190 10 -186 C40 -180 58 -150 62 -110 C66 -60 64 -20 60 0Z" fill="#1c1210"/>
 <path d="M-20 -180 L0 -60 L20 -180" stroke="#7a2a1e" stroke-width="4" fill="none" opacity=".7"/>
 <path d="M-40 -236 C-46 -190 -40 -170 -30 -160 L26 -160 C38 -172 44 -190 38 -236 C30 -262 -32 -262 -40 -236Z" fill="#ece6d8"/>
 <ellipse cx="-1" cy="-208" rx="20" ry="25" fill="#b08a6a"/><path d="M-14 -224 q6 3 10 0 M4 -224 q6 3 10 0 M-12 -200 q4 6 0 10 M14 -216 q4 6 0 10" stroke="#6a4a36" stroke-width="1.6" fill="none"/>
 <circle cx="-8" cy="-212" r="2.6" fill="#0a0404"/><circle cx="8" cy="-212" r="2.6" fill="#0a0404"/><path d="M-9 -195 q9 5 18 0" stroke="#3a1a12" stroke-width="2.5" fill="none"/>
 <path d="M40 -150 C70 -170 80 -200 76 -232" stroke="#1c1210" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M76 -232 l-8 -14 M76 -232 l0 -16 M76 -232 l8 -14 M76 -232 l12 -8" stroke="#b08a6a" stroke-width="4" stroke-linecap="round"/>
 <path d="M-40 -150 C-56 -120 -60 -90 -58 -60" stroke="#1c1210" stroke-width="15" stroke-linecap="round" fill="none"/></g>`;
/* the crone sitting by the fire, side-on, stirring */
SP.croneSit=()=>`<g><path d="M-80 0 C-84 -40 -60 -60 0 -62 C50 -60 76 -40 80 0Z" fill="#1c1210"/>
 <path d="M-40 -56 C-50 -110 -40 -150 -10 -164 C16 -170 36 -150 40 -110 C44 -80 40 -66 36 -56Z" fill="#1c1210"/>
 <path d="M-34 -210 C-40 -170 -34 -156 -24 -148 L24 -148 C34 -158 38 -176 32 -210 C24 -232 -26 -232 -34 -210Z" fill="#ece6d8"/>
 <ellipse cx="2" cy="-186" rx="17" ry="21" fill="#b08a6a"/><circle cx="-4" cy="-190" r="2.4" fill="#0a0404"/><circle cx="9" cy="-190" r="2.4" fill="#0a0404"/>
 <path d="M-5 -175 q7 4 14 0" stroke="#3a1a12" stroke-width="2.4" fill="none"/>
 <path d="M30 -120 C60 -110 80 -90 96 -70" stroke="#1c1210" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M96 -70 L150 -20" stroke="#5a3a22" stroke-width="5"/></g>`;
/* the true form: hunched, seven heads on long necks (dark) */
function seven(col,eye,bend){const H=[[-150,-300,-40],[-100,-350,-25],[-50,-385,-10],[0,-400,0],[50,-385,10],[100,-350,25],[150,-300,40]];
 return `<g fill="${col}"><path d="M-80 0 C-90 -90 -80 -170 -40 -210 C0 -230 40 -220 70 -190 C100 -150 96 -70 90 0Z"/>
 ${H.map(([x,y,r],i)=>{const yy=y+bend*(i==3?30:60);return `<path d="M${i==3?0:(x*.2)} -200 C${x*.4} ${-240} ${x*.8} ${yy+60} ${x} ${yy}" stroke="${col}" stroke-width="${i==3?26:16}" fill="none" stroke-linecap="round"/>
  <g transform="translate(${x} ${yy}) rotate(${r+bend*30})"><ellipse rx="${i==3?32:24}" ry="${i==3?38:28}"/>${[...Array(8)].map((_,k)=>`<path d="M${-20+k*5} -10 C${-30+k*6} 30 ${-26+k*7} 70 ${-34+k*8} ${90+k%3*20}" stroke="#4a4a46" stroke-width="2.5" fill="none" opacity=".8"/>`).join('')}
  <circle cx="-8" cy="0" r="${i==3?5:4}" fill="${eye}"/><circle cx="8" cy="0" r="${i==3?5:4}" fill="${eye}"/>
  <path d="M-10 14 l3 7 l3 -7 l3 7 l3 -7 l3 7" stroke="#b8b8b0" stroke-width="2" fill="none"/></g>`}).join('')}
 <path d="M-60 -120 C-110 -90 -140 -40 -150 0 M70 -120 C120 -90 150 -40 160 0" stroke="${col}" stroke-width="18" fill="none" stroke-linecap="round"/>
 <path d="M-150 0 l-12 8 M-150 0 l-4 12 M-150 0 l6 10 M160 0 l12 8 M160 0 l4 12 M160 0 l-6 10" stroke="#c87a3a" stroke-width="4" stroke-linecap="round"/></g>`}
SP.seven=()=>seven('#0c0a0a','#ffcf6a',0);
SP.sevenDrink=()=>seven('#0c0a0a','#ffcf6a',1);
/* on all fours, running through the snow */
SP.hunt=()=>`<g fill="#0a0808"><path d="M-160 -40 C-150 -110 -60 -150 40 -140 C120 -130 170 -100 180 -60 L170 -40Z"/>
 <path d="M-140 -50 L-190 0 M-90 -60 L-70 0 M100 -60 L80 0 M150 -50 L200 0" stroke="#0a0808" stroke-width="20" stroke-linecap="round"/>
 ${[-70,-40,-10,20,50,80,110].map((x,i)=>`<path d="M${120} -120 C${160+i*8} ${-160-i*6} ${200+i*10} ${-130+x*.4} ${230+i*6} ${-100+x*.6}" stroke="#0a0808" stroke-width="${i==3?18:12}" fill="none" stroke-linecap="round"/>
  <ellipse cx="${236+i*6}" cy="${-100+x*.6}" rx="20" ry="16"/><circle cx="${244+i*6}" cy="${-104+x*.6}" r="3.5" fill="#ffcf6a"/><circle cx="${232+i*6}" cy="${-104+x*.6}" r="3.5" fill="#ffcf6a"/>`).join('')}
 ${[...Array(30)].map((_,k)=>`<path d="M${-120+k*9} -140 C${-140+k*9} -100 ${-150+k*9} -70 ${-170+k*8} -40" stroke="#5a5a54" stroke-width="2.5" fill="none" opacity=".7"/>`).join('')}</g>`;
/* grandmother seated (home), and a stain */
SP.granny=()=>seated(0,0,1,'#3a3048','#b08a6a','none',{kimeshek:true,wrinkle:true,legs:'#4a3a2a',flip:true});
SP.stain=()=>`<path d="M-300 0 C-260 -30 -120 -36 0 -30 C140 -36 260 -24 300 0 C240 30 100 40 0 34 C-120 40 -250 30 -300 0Z" fill="#0a0808"/>
 ${[...Array(9)].map((_,i)=>`<path d="M${-260+i*60} 0 l${-20+i*5} ${-60-i%3*30}" stroke="#0a0808" stroke-width="8" stroke-linecap="round"/>`).join('')}`;
SP.tree=()=>{const r=rng(5);let s='';const br=(x,y,a,l,w,d)=>{if(d>5)return;const x2=x+Math.sin(a)*l,y2=y-Math.cos(a)*l;s+=`<path d="M${x} ${y} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#060404" stroke-width="${w}" stroke-linecap="round"/>`;
 for(let k=0;k<2+(r()<.5);k++)br(x2,y2,a+(r()-.5)*1.4,l*(.6+r()*.2),w*.62,d+1)};br(0,0,0,220,34,0);return s};
SP.truck=()=>`<g><rect x="-180" y="-150" width="250" height="120" rx="6" fill="#20242c"/><rect x="70" y="-130" width="110" height="100" rx="10" fill="#2a3038"/><rect x="100" y="-120" width="60" height="40" fill="#1a2a40"/>
 <circle cx="-120" cy="-20" r="26" fill="#0a0a0a"/><circle cx="130" cy="-20" r="26" fill="#0a0a0a"/><circle cx="175" cy="-50" r="9" fill="#fff6d0"/></g>`;
