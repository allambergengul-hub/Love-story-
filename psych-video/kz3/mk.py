# Assemble KZ3 page: EN ep1 (part1 + part2) engine, Kazakh text, realism + hook layer
h=open('../ep1/anim.html').read();p=open('../ep1/part2.js').read()
F='// =================== FRAME';TAIL="await document.fonts.load('700 60px Mont');"
hpre=h[:h.index(F)].replace('src="timeline.js"','src="timeline.js?kz3"')
fr1=h[h.index('window.frame=async'):h.index(TAIL)]
fr1=fr1[:fr1.index("{const W=['WHY'")]
fr1=fr1.replace('window.frame=async function(t){','const frame1=async function(t){',1)
p2pre=p[:p.index('window.frame=async')]
fr2=p[p.index('window.frame=async'):p.index(TAIL)].replace('window.frame=async function(t){','const frame2=async function(t){',1)
ff=''
for fam,ws in (('Mont',(600,700,800,900)),('Pop',(800,900))):
  for w in ws:
    ff+=f"@font-face{{font-family:{fam};font-weight:{w};src:url(../fonts/montserrat-cyrillic-{w}-normal.woff2);unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}}\n"
    ff+=f"@font-face{{font-family:{fam};font-weight:{w};src:url(../fonts/montserrat-cyrillic-ext-{w}-normal.woff2);unicode-range:U+0460-052F,U+1C80-1C88,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F}}\n"
hpre=hpre.replace('<style>','<style>\n'+ff,1)
pre="await Promise.all(['600','700','800','900'].map(w=>document.fonts.load(w+' 60px Mont','ӘҚҢӨҰҮІа'))).then(()=>document.fonts.load('800 60px Pop','ӘҚҢӨҰҮІа'));\n"
hpre=hpre.replace('<script type="module">','<script type="module">\n'+pre)
tail=("await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');"
 "await document.fonts.load('900 60px Mont','ӘҚҢӨҰҮІ');await document.fonts.load('800 60px Pop','ӘҚҢӨҰҮІ');await document.fonts.load('700 60px Mont','ӘҚҢӨҰҮІ');\n"
 "await window.frame(0);\ndocument.body.dataset.ready=1;\n</script></body></html>")
out=hpre+p2pre+fr1+'\n'+fr2+'\n'+open('kz3_sets.js').read()+'\n'+open('kz_real3.js').read()+'\n'+open('kz3_fx.js').read()+'\n'+tail
R=[("x.font=`900 ${sz}px Mont`;x.fillStyle=c||col;x.fillText(t,512,y)","let z=sz;x.font=`900 ${z}px Mont`;while(x.measureText(t).width>900&&z>20){z-=2;x.font=`900 ${z}px Mont`}x.fillStyle=c||col;x.fillText(t,512,y)"),("'\"YOU TOO?!\"'","'«СІЗГЕ ДЕ?!»'"),('>"You too!"<','>«Сізге де!»<'),('>"Thanks, Mom!"<','>«Рахмет, апа!»<'),("'\"Hi, I\\'m Alex!\"'","'«Сәлем, мен Әлихан!»'"),
 ("'2014 · CAFÉ · \"YOU TOO!\"'","'2021 · КАФЕ · «СІЗГЕ ДЕ!»'"),("'5:00 MIN'","'5:00 МИН'"),("'ALARM VOLUME'","'ДАБЫЛ ДЫБЫСЫ'"),("'ALARM: OFF'","'ДАБЫЛ: ӨШІК'"),
 ("'AUTOPILOT: ON'","'АВТОПИЛОТ: ҚОСУЛЫ'"),("'AUTOPILOT'","'АВТОПИЛОТ'"),("'B · E · D'","'ЗАТТАР'"),("'BRAIN HQ'","'МИ ШТАБЫ'"),
 ("'BRAIN.exe  v50,000 BC'","'МИ.exe  б.з.д. 50 000'"),("'Cake  3.5'","'Торт  1200'"),("'Coffee  2.5'","'Кофе  900'"),("'Soup  4.0'","'Сорпа  1800'"),("'Tea  2.0'","'Шай  400'"),
 ("'DANGER!'","'ҚАУІП!'"),("'DANGER'","'ҚАУІП'"),("'EXTRA #47'","'МАССОВКА #47'"),("'IMPORTANT!'","'МАҢЫЗДЫ!'"),("'IMPORTANT'","'МАҢЫЗДЫ'"),
 ("'IN 5 YEARS?'","'5 ЖЫЛДАН КЕЙІН?'"),("'MAX TIME:'","'ЕҢ КӨП УАҚЫТ:'"),("'PSYCH 101'","'ПСИХОЛОГИЯ'"),("'REMEMBER EVERY'","'ӘР ҚАТЕҢДІ'"),("'MISTAKE.'","'ЕСІҢДЕ САҚТА.'"),("'RULE #1'","'1-ЕРЕЖЕ'"),("'FOREVER.'","'МӘҢГІ.'"),
 ("'SAVED ✓'","'САҚТАЛДЫ ✓'"),("'SCENE 1'","'1-КӨРІНІС'"),("'SCENE 2'","'2-КӨРІНІС'"),("'SEARCHING OLD FILES…'","'ЕСКІ ФАЙЛДАРДЫ ІЗДЕУДЕ…'"),("'SILENCE  +  TIRED  +  CORTISOL'","'ТЫНЫШТЫҚ + ШАРШАУ + КОРТИЗОЛ'"),
 ("'Social Psychology'","'Әлеуметтік психология'"),("'TEACHER · MOM · GRANDMA'","'АПАЙ · АПА · ӘЖЕ'"),("'THANKS FOR WATCHING'","'КӨРГЕНІҢІЗГЕ РАХМЕТ'"),("'THE CRINGE'","'ҰЯТ'"),
 (">THEY GUESSED<",">ОЙЛАҒАНЫ<"),(">REALITY<",">ШЫНЫНДА<"),("'Today: The Spotlight Effect'","'Бүгін: прожектор эффектісі'"),("'WILL THIS MATTER'","'БҰЛ МАҢЫЗДЫ БОЛА МА'"),
 ("'Waved back… he wasn\\'t waving at me'","'Қол бұлғадым… ол маған емес екен'"),("'Went for a high five… got a handshake'","'Алақан соқпақ едім… ол қол берді'"),
 ("'all systems normal'","'бәрі қалыпты'"),("'manager online'","'менеджер жұмыста'"),("● REPLAY","● ҚАЙТАЛАУ"),('<span class="bell">🔔</span> SUBSCRIBE','<span class="bell">🔔</span> ЖАЗЫЛУ'),
 ("'✓ SUBSCRIBED':'🔔 SUBSCRIBE'","'✓ ЖАЗЫЛДЫҢЫЗ':'🔔 ЖАЗЫЛУ'"),('<div class="lb">CRINGE</div>','<div class="lb">ҰЯТ</div>'),('<div class="mx">MAX</div>','<div class="mx">МАКС</div>'),
 ("'3 TRICKS'","'3 ӘДІС'"),('<div id="stamp">2014<','<div id="stamp">2021<'),("label3(PRK,'2014'","label3(PRK,'2021'"),("'TODAY'","'БҮГІН'"),("'NOPE.'","'ЖОҚ.'"),("'CORTISOL'","'КОРТИЗОЛ'"),
 ("'2014 · 2016 · 2019 · 2009'","'2021 · 2019 · 2017 · 2012'"),("'= CRINGE REPLAY'","'= ҰЯТ ҚАЙТАЛАНАДЫ'"),("'now playing: “you too” (rerun #847)'","'эфирде: «сізге де» (847-қайталау)'"),
 ("lab('School play, 2009')","lab('Мектеп кеші, 2012')"),('REPLAY<b>HD</b>','ҚАЙТАЛАУ<b>HD</b>'),("'KEYS'","'КІЛТТЕР'"),("'CHANNEL'","'АРНА'"),("c.fillText('MENU'","c.fillText('МӘЗІР'"),
 ("['ANCIENT ALARM',\"alarm\"],['SILENCE + TIRED MANAGER + CORTISOL',\"silence\"],['NOBODY ELSE REMEMBERS',\"remembers\"]","['ЕЖЕЛГІ ДАБЫЛ',\"alarm\"],['ТЫНЫШТЫҚ + ШАРШАУ + КОРТИЗОЛ',\"silence\"],['ЕШКІМ ЕСІНДЕ САҚТАМАЙДЫ',\"remembers\"]")]
for a,b in R:
  if a not in out:print('MISS',a)
  out=out.replace(a,b)
open('anim.html','w').write(out)
