# Dark, adult, premium thumbnails (1280x720) for episode 1
HEAD='''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Play;font-weight:400;src:url(../../../fonts/playfair-display-latin-400-normal.woff2)}
@font-face{font-family:Play;font-weight:400;font-style:italic;src:url(../../../fonts/playfair-display-latin-400-italic.woff2)}
@font-face{font-family:Play;font-weight:700;src:url(../../../fonts/playfair-display-latin-700-normal.woff2)}
@font-face{font-family:Play;font-weight:700;font-style:italic;src:url(../../../fonts/playfair-display-latin-700-italic.woff2)}
@font-face{font-family:Play;font-weight:900;src:url(../../../fonts/playfair-display-latin-900-normal.woff2)}
@font-face{font-family:Inter;font-weight:600;src:url(../../../fonts/inter-latin-600-normal.woff2)}
@font-face{font-family:Inter;font-weight:300;src:url(../../../fonts/inter-latin-300-normal.woff2)}
html,body{margin:0;width:1280px;height:720px;overflow:hidden;background:#0a0a0d}
.edge{position:absolute;inset:0;box-shadow:inset 0 0 0 6px rgba(240,196,106,.0)}
.abs{position:absolute}
.h{white-space:nowrap;font-family:Play;color:#f3efe6;line-height:1;letter-spacing:-.5px;text-shadow:0 4px 30px rgba(0,0,0,.8)}
.sc{font-family:Inter;font-weight:600;letter-spacing:7px;font-size:22px;color:#c9a45c}
.brand{font-family:Inter;font-weight:600;letter-spacing:5px;font-size:15px;color:rgba(243,239,230,.45)}
.led{font-family:"DejaVu Sans Mono",monospace;font-weight:bold;color:#ff3b30;text-shadow:0 0 12px #ff3b30,0 0 40px rgba(255,40,30,.7)}
.grain{position:absolute;inset:0;opacity:.09;mix-blend-mode:screen}
</style><script src="../../../proto/guy.js"></script></head><body>'''
GRAIN='<svg class="grain" width="1280" height="720"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.2 -.3"/></filter><rect width="1280" height="720" filter="url(#g)"/></svg>'
END='<div class="abs brand" style="left:48px;bottom:38px">HMM. PSYCHOLOGY</div>'+GRAIN+'</body></html>'
V={}
# 1: 3:07 AM, lit by the clock
V['1']='''
<div class="abs" style="inset:0;background:radial-gradient(circle at 66% 30%,rgba(255,45,30,.20),rgba(0,0,0,0) 38%),radial-gradient(ellipse at 30% 70%,rgba(60,70,120,.18),rgba(0,0,0,0) 55%)"></div>
<svg class="abs" width="1280" height="720" id="sv"></svg>
<div class="abs" style="left:0;top:0;width:1280px;height:720px;background:linear-gradient(95deg,rgba(90,90,105,1) 0%,rgba(190,180,190,1) 26%,rgba(255,170,160,1) 42%,#fff 56%);mix-blend-mode:multiply"></div>
<div class="abs led" style="left:700px;top:72px;font-size:96px">3:07<span style="font-size:40px;margin-left:12px">AM</span></div>
<div class="abs h" style="left:700px;top:270px;font-size:66px;font-style:italic;font-weight:400">Why can't I</div>
<div class="abs h" style="left:700px;top:338px;font-size:118px;font-weight:900">forget it?</div>
<div class="abs" style="left:704px;top:500px;width:90px;height:2px;background:#c9a45c"></div>
<div class="abs sc" style="left:704px;top:528px">THE PSYCHOLOGY OF CRINGE</div>
<script>let s=GUY({x:330,y:1060,s:2.25,arms:[[-150,-25],[150,25]],eyes:'wide',look:[.7,-.3],mouth:'wobble',sweat:1,shadow:false});
s+=`<path d="M-20 600 Q330 560 1300 640 L1300 740 L-20 740Z" fill="#11131c"/><path d="M-20 600 Q330 560 1300 640" stroke="#2a2f45" stroke-width="3" fill="none"/>`;
document.getElementById('sv').innerHTML=s</script>'''
# 2: a single memory that won't fade
V['2']='''
<div class="abs" style="inset:0;background:radial-gradient(circle at 34% 42%,rgba(201,164,92,.22),rgba(0,0,0,0) 42%)"></div>
<svg class="abs" width="1280" height="720" id="sv"></svg>
<div class="abs h" style="left:700px;top:170px;font-size:88px;font-weight:700">Your brain</div>
<div class="abs h" style="left:700px;top:266px;font-size:88px;font-weight:700"><i style="font-weight:700;color:#e0473c">never</i> forgets.</div>
<div class="abs" style="left:704px;top:400px;width:90px;height:2px;background:#c9a45c"></div>
<div class="abs sc" style="left:704px;top:428px">WHY CRINGE REPLAYS AT 3 AM</div>
<script>const K='#16141b';let m=`<rect width="800" height="520" fill="#e9d9bb"/><rect x="0" y="420" width="800" height="100" fill="#b89a74"/><rect x="130" y="330" width="300" height="190" fill="#f6efe2" stroke="${K}" stroke-width="5"/>`+
GUY({x:280,y:470,s:.85,arms:[[-30,20],[150,-10]],mouth:'grin',eyes:'happy',look:[1,0],shadow:false})+GUY({x:600,y:480,s:.85,face:-1,shirt:'#2b2b33',mouth:'flat',eyes:'open',look:[-1,0],shadow:false})+
`<rect x="190" y="80" width="250" height="90" rx="20" fill="#fff" stroke="${K}" stroke-width="5"/><text x="315" y="140" font-family="Play" font-style="italic" font-weight="700" font-size="50" text-anchor="middle" fill="#b0302a">"You too."</text>`;
let s=`<defs><filter id="sep"><feColorMatrix type="matrix" values=".39 .77 .19 0 0  .35 .69 .17 0 0  .27 .53 .13 0 0  0 0 0 1 0"/></filter><filter id="sh"><feDropShadow dx="0" dy="24" stdDeviation="22" flood-color="#000" flood-opacity=".8"/></filter></defs>`;
s+=`<g transform="translate(110 120) rotate(-5)" filter="url(#sh)"><rect x="-22" y="-22" width="524" height="400" fill="#f4efe4"/><svg x="0" y="0" width="480" height="312" viewBox="0 0 800 520"><g filter="url(#sep)">${m}</g></svg><text x="240" y="355" font-family="Play" font-style="italic" font-size="26" text-anchor="middle" fill="#5a4a3a">the café, 2014</text></g>`;
document.getElementById('sv').innerHTML=s</script>'''
# 3: the spotlight effect
V['3']='''
<svg class="abs" width="1280" height="720" id="sv"></svg>
<div class="abs h" style="left:690px;top:200px;font-size:96px;font-weight:700">Nobody</div>
<div class="abs h" style="left:690px;top:296px;font-size:96px;font-weight:700">noticed.</div>
<div class="abs h" style="left:694px;top:410px;font-size:58px;font-style:italic;color:#c9a45c">Except you.</div>
<div class="abs sc" style="left:696px;top:510px;font-size:19px;color:rgba(243,239,230,.6)">THE SPOTLIGHT EFFECT</div>
<script>let s=`<defs><linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d6" stop-opacity=".0"/><stop offset=".25" stop-color="#fff4d6" stop-opacity=".10"/><stop offset="1" stop-color="#fff4d6" stop-opacity=".22"/></linearGradient><radialGradient id="pool"><stop offset="0" stop-color="#fff4d6" stop-opacity=".45"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient></defs>`;
s+=`<path d="M290 -10 L370 -10 L560 650 L100 650Z" fill="url(#cone)"/><ellipse cx="330" cy="652" rx="250" ry="46" fill="url(#pool)"/>`;
for(const [x,f] of [[60,1],[600,-1]])s+=`<g opacity=".28">`+GUY({x,y:690,s:1.0,face:f,shirt:'#3a3a44',mouth:'flat',eyes:'open',look:[f*.2,1],arms:[[-20,30],[40,-100]],shadow:false})+`</g>`;
s+=GUY({x:330,y:655,s:1.55,arms:[[-30,40],[-10,-150]],frontArm:0,head:{rot:-6},eyes:'closed',mouth:'wobble',sweat:1,shadow:false});
document.getElementById('sv').innerHTML=s</script>'''
V['4']='''
<div class="abs" style="inset:0;background:#13233d"></div><div class="abs" style="inset:0;background:radial-gradient(ellipse at 26% 100%,rgba(255,236,190,.22),rgba(0,0,0,0) 55%)"></div><svg class="abs" width="1280" height="720" id="sv"></svg>
<div class="abs h" style="left:640px;top:150px;font-size:124px;font-weight:900">Nobody</div>
<div class="abs h" style="left:640px;top:272px;font-size:124px;font-weight:900">noticed.</div>
<div class="abs h" style="left:646px;top:418px;font-size:82px;font-style:italic;font-weight:700;color:#f0c46a">Except you.</div>
<div class="abs sc" style="left:650px;top:548px;font-size:22px;color:rgba(243,239,230,.75)">THE SPOTLIGHT EFFECT</div>
<script>let s=`<defs><linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d6" stop-opacity=".0"/><stop offset=".25" stop-color="#fff4d6" stop-opacity=".22"/><stop offset="1" stop-color="#fff4d6" stop-opacity=".42"/></linearGradient><radialGradient id="pool"><stop offset="0" stop-color="#fff4d6" stop-opacity=".7"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient></defs>`;
s+=`<path d="M290 -10 L370 -10 L560 650 L100 650Z" fill="url(#cone)"/><ellipse cx="330" cy="652" rx="250" ry="46" fill="url(#pool)"/>`;
for(const [x,f] of [[60,1],[600,-1]])s+=`<g opacity=".5">`+GUY({x,y:690,s:1.0,face:f,shirt:'#2a3550',mouth:'flat',eyes:'open',look:[f*.2,1],arms:[[-20,30],[40,-100]],shadow:false})+`</g>`;
s+=GUY({x:330,y:670,s:1.7,arms:[[-30,40],[-10,-150]],frontArm:0,head:{rot:-6},eyes:'closed',mouth:'wobble',sweat:1,shadow:false});
document.getElementById('sv').innerHTML=s</script>'''
for k,b in V.items():open(f'thumb_dark_{k}.html','w').write(HEAD+b+END)
