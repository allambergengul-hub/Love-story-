# Builds three thumbnail variants (1280x720) for episode 1
HEAD='''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Mont;font-weight:900;src:url(../../fonts/montserrat-latin-900-normal.woff2)}
@font-face{font-family:Pop;font-weight:800;src:url(../../fonts/poppins-latin-800-normal.woff2)}
html,body{margin:0;width:1280px;height:720px;overflow:hidden;background:#000}
.bg{position:absolute;inset:0}
.vig{display:none}
svg{position:absolute;inset:0}
.big{position:absolute;font-family:Mont;font-weight:900;color:#fff;line-height:.95;text-shadow:0 8px 0 #16141b,0 0 40px rgba(0,0,0,.7);-webkit-text-stroke:3px #16141b;paint-order:stroke fill;letter-spacing:-1px}
.pill{position:absolute;font-family:Pop;font-weight:800;border:5px solid #16141b;border-radius:18px;padding:4px 22px;box-shadow:0 7px 0 #16141b}
.clock{position:absolute;font-family:monospace;font-weight:bold;color:#ff3b4a;background:#0b0b12;border:6px solid #2b2546;border-radius:16px;padding:0 22px;text-shadow:0 0 18px #ff3b4a;box-shadow:0 8px 0 #16141b}
</style><script src="../../proto/guy.js"></script></head><body>'''
K='#16141b'
V={}
# A: bed at 3 AM with the memory bubble
V['A']=('#ffd23f','''
<div class="clock" style="left:56px;top:46px;font-size:78px">3:07</div>
<div class="big" style="left:640px;top:418px;font-size:170px;color:#ff3d5a;-webkit-text-stroke:5px #16141b;text-shadow:0 10px 0 #16141b">WHY?!</div>
<div class="pill" style="left:672px;top:612px;font-size:44px;background:#16141b;color:#fff;transform:rotate(-2deg)">MY BRAIN AT 3 AM</div>''','''

s+=GUY({x:300,y:1010,s:2.15,arms:[[-150,-25],[150,25]],eyes:'wide',look:[.5,-.4],mouth:'wobble',sweat:1,shock:1,shadow:false});
s+=`<rect x="20" y="560" width="600" height="220" rx="40" fill="#4b62b3" stroke="${K}" stroke-width="8"/><path d="M60 600 q240 -30 520 0" stroke="#3b4f9a" stroke-width="10" fill="none"/>`;
// thought bubble
s+=`<circle cx="545" cy="290" r="16" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="590" cy="240" r="24" fill="#fff" stroke="${K}" stroke-width="5"/>`;
s+=`<g transform="rotate(-3 900 200)"><rect x="625" y="40" width="580" height="350" rx="40" fill="#f6d7a8" stroke="${K}" stroke-width="8"/>
<rect x="660" y="300" width="190" height="90" fill="#fff" stroke="${K}" stroke-width="5"/>`+
GUY({x:760,y:388,s:.55,arms:[[-30,20],[150,-10]],mouth:'grin',eyes:'happy',look:[1,0],shadow:false})+
GUY({x:1060,y:388,s:.55,face:-1,shirt:'#2b2b33',shirtMark:'<path d="M0 -246 L-16 -256 L-16 -236Z M0 -246 L16 -256 L16 -236Z" fill="#c8323c" stroke="#16141b" stroke-width="3"/>',mouth:'o',eyes:'wide',look:[-1,0],shadow:false})+
`<rect x="660" y="70" width="330" height="96" rx="24" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M740 164 l-10 36 l40 -36z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><rect x="733" y="158" width="44" height="12" fill="#fff"/>
<text x="825" y="138" font-family="Mont" font-weight="900" font-size="56" text-anchor="middle" fill="#ff3d5a">"YOU TOO!"</text>
<text x="1150" y="130" font-family="Mont" font-weight="900" font-size="80" text-anchor="middle" fill="#16141b">?!</text></g>`;''')
# B: brain alarm
V['B']=('#ff4d4d','''
<div class="big" style="left:560px;top:110px;font-size:122px">CRINGE</div>
<div class="big" style="left:560px;top:232px;font-size:150px;color:#ffd23f">ALARM!</div>
<div class="pill" style="left:590px;top:432px;font-size:44px;background:#ffd23f;color:#16141b;transform:rotate(-2deg)">EVERY NIGHT AT 3 AM</div>''','''

for(const [x,y,r] of [[300,120,0]])s+='';
s+=`<rect x="250" y="120" width="100" height="36" rx="8" fill="#555" stroke="${K}" stroke-width="6"/><path d="M258 122 q42 -110 84 0z" fill="#ff3b3b" stroke="${K}" stroke-width="6"/><path d="M280 90 q8 -30 26 -36" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`;
s+=`<g stroke="#ffd23f" stroke-width="10" stroke-linecap="round"><path d="M170 70 l-40 -30"/><path d="M150 130 l-50 0"/><path d="M430 70 l40 -30"/><path d="M450 130 l50 0"/></g>`;
s+=GUY({x:300,y:1070,s:2.2,arms:[[-150,-25],[150,25]],eyes:'wide',look:[0,-.6],mouth:'o',sweat:1,shirt:'#16141b',shadow:false});
// memory card falling
s+=`<g transform="translate(600 520) rotate(6)"><rect width="300" height="180" rx="16" fill="#f6d7a8" stroke="${K}" stroke-width="7"/><text x="150" y="80" font-family="Mont" font-weight="900" font-size="40" text-anchor="middle" fill="#ff3d5a">"YOU TOO!"</text><text x="150" y="140" font-family="Mont" font-weight="900" font-size="34" text-anchor="middle" fill="#16141b">2014</text></g>`;
s+=`<g transform="translate(930 520) rotate(-5)"><rect width="300" height="150" rx="16" fill="#16141b" stroke="${K}" stroke-width="7"/><text x="150" y="98" font-family="Mont" font-weight="900" font-size="62" text-anchor="middle" fill="#fff">REPLAY</text></g>`;''')
# C: spotlight - nobody remembers
V['C']=('#2f6fd6','''
<div class="big" style="left:640px;top:90px;font-size:92px">NOBODY</div>
<div class="big" style="left:640px;top:184px;font-size:92px">REMEMBERS</div>
<div class="big" style="left:640px;top:278px;font-size:104px;color:#ffd23f">BUT YOU</div>
<div class="pill" style="left:660px;top:430px;font-size:40px;background:#fff;color:#16141b;transform:rotate(-2deg)">Waiter: Enjoy! &nbsp;Me: <span style="color:#ff3d5a">You too!</span></div>''','''

s+=GUY({x:300,y:700,s:1.75,arms:[[-30,40],[-10,-150]],frontArm:0,head:{rot:-6},eyes:'closed',mouth:'wobble',sweat:1,shadow:false});
for(const [x,f,c] of [[60,1,'#41b3a3'],[540,-1,'#e27d60'],[1130,-1,'#c38d9e']])s+=GUY({x,y:760,s:.85,face:f,shirt:c,mouth:'smile',eyes:'open',look:[f*.3,1],arms:[[-20,30],[40,-100]],shadow:false,hand:(p1,p2)=>`<rect x="${p2[0]-12}" y="${p2[1]-40}" width="24" height="42" rx="5" fill="#2b2b33" stroke="#16141b" stroke-width="4"/>`});''')
for k,(bg,html,js) in V.items():
  open(f'thumbs_{k}.html','w').write(HEAD+f'<div class="bg" style="background:{bg}"></div><div class="vig"></div><svg id="sv" width="1280" height="720"></svg>'+html+'<script>const K="#16141b";let s="";'+js+'document.getElementById("sv").innerHTML=`<defs><filter id="st" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feMorphology in="SourceAlpha" operator="dilate" radius="13" result="d2"/><feFlood flood-color="#16141b"/><feComposite in2="d2" operator="in" result="k"/><feOffset in="k" dy="8" result="ko"/><feMerge><feMergeNode in="ko"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#st)">`+s+`</g>`;document.fonts.ready.then(()=>document.body.dataset.ready=1);</script></body></html>')
