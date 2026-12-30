# Assemble KZ5 page: EN ep4 engine + Kazakh text + realism + hook layer
h=open('../ep4/anim.html').read()
TAIL="await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');\nawait window.frame(0);"
assert TAIL in h
base=h[:h.index(TAIL)].replace('src="timeline.js?4"','src="timeline.js?kz5"')
ff=''
for fam,ws in (('Mont',(600,700,800,900)),('Pop',(800,900))):
  for w in ws:
    ff+=f"@font-face{{font-family:{fam};font-weight:{w};src:url(../fonts/montserrat-cyrillic-{w}-normal.woff2);unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}}\n"
    ff+=f"@font-face{{font-family:{fam};font-weight:{w};src:url(../fonts/montserrat-cyrillic-ext-{w}-normal.woff2);unicode-range:U+0460-052F,U+1C80-1C88,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F}}\n"
base=base.replace('<style>','<style>\n'+ff,1)
pre="await Promise.all(['600','700','800','900'].map(w=>document.fonts.load(w+' 60px Mont','ӘҚҢӨҰҮІа'))).then(()=>document.fonts.load('800 60px Pop','ӘҚҢӨҰҮІа'));\n"
base=base.replace('<script type="module">','<script type="module">\n'+pre,1)
tail=("await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');"
 "await document.fonts.load('900 60px Mont','ӘҚҢӨҰҮІ');await document.fonts.load('800 60px Pop','ӘҚҢӨҰҮІ');await document.fonts.load('700 60px Mont','ӘҚҢӨҰҮІ');\n"
 "await window.frame(0);\ndocument.body.dataset.ready=1;\n</script></body></html>")
out=base+open('kz5_sets.js').read()+'\n'+open('kz_real5.js').read()+'\n'+open('kz5_fx.js').read()+'\n'+tail
R=[("label3(HQ,'ESCAPE',","label3(HQ,'ҚАШУ',"),
 ("c.font=`900 ${o.fs||120}px Mont`;c.textAlign='center';c.textBaseline='middle';","let _z=o.fs||120;c.font=`900 ${_z}px Mont`;while(c.measureText(txt).width>w*.9&&_z>16){_z-=2;c.font=`900 ${_z}px Mont`}c.textAlign='center';c.textBaseline='middle';"),
 ("x.font=`900 ${sz}px Mont`;x.fillStyle=c||col;x.fillText(t,512,y)","let z=sz;x.font=`900 ${z}px Mont`;while(x.measureText(t).width>900&&z>20){z-=2;x.font=`900 ${z}px Mont`}x.fillStyle=c||col;x.fillText(t,512,y)"),
 ("['BRAIN HQ',120,","['МИ ШТАБЫ',120,"),("'all systems normal'","'бәрі қалыпты'"),("['DANGER',120,","['ҚАУІП',120,"),("'ALARM: OFF'","'ДАБЫЛ: ӨШІК'"),("'manager online'","'менеджер жұмыста'"),
 ("label3(HAL,'EVENT BOUNDARY'","label3(HAL,'ОҚИҒА ШЕКАРАСЫ'"),("label3(HAL,'SAME ROOM'","label3(HAL,'СОЛ БӨЛМЕ'"),("label3(HAL,'THROUGH A DOOR'","label3(HAL,'ЕСІК АРҚЫЛЫ'"),("label3(HAL,'\"SCISSORS!\"'","label3(HAL,'«ҚАЙШЫ!»'"),
 ("label3(HAL,'GET... SOMETHING?'","label3(HAL,'БІРДЕҢЕ... АЛУ?'"),("label3(HAL,'RED SCISSORS · TOP DRAWER'","label3(HAL,'ҚЫЗЫЛ ҚАЙШЫ · ҮСТІҢГІ ТАРТПА'"),
 ("['WHERE WAS I?','WHAT WAS I LOOKING AT?','WHAT WAS I HOLDING?']","['ҚАЙДА ЕДІМ?','НЕГЕ ҚАРАП ТҰРДЫМ?','ҚОЛЫМДА НЕ БОЛДЫ?']"),("label3(HAL,'NOTE: scissors ✓'","label3(HAL,'ЖАЗБА: қайшы ✓'"),("label3(HAL,'✨ PERFECT ✨'","label3(HAL,'✨ КЕРЕМЕТ ✨'"),
 ("x.fillText('THE DOORWAY EFFECT',512,200)","x.fillText('ЕСІК ЭФФЕКТІСІ',512,200)"),("x.fillText('Radvansky · University of Notre Dame',512,300)","x.fillText('Радвански · Нотр-Дам университеті',512,300)"),
 ("wm1:slotScr(['GET SCISSORS ✂','','',''],'WORKING MEMORY')","wm1:slotScr(['ҚАЙШЫНЫ АЛ ✂','','',''],'ЖҰМЫС ЖАДЫ')"),
 ("['FILING: SCENE 1',80,'#ffd23f',200],['living room · present',46,'#fff',300],['get scissors',46,'#ff8fc4',380]","['МҰРАҒАТҚА: 1-КӨРІНІС',80,'#ffd23f',200],['қонақ бөлме · сыйлық',46,'#fff',300],['қайшыны ал',46,'#ff8fc4',380]"),
 ("slotScr(['FRIDGE','COFFEE SMELL','🔔 NOTIFICATION','PICKLE'],'WORKING MEMORY: FULL')","slotScr(['ТОҢАЗЫТҚЫШ','КОФЕ ИІСІ','🔔 ХАБАРЛАМА','ҚИЯР'],'ЖҰМЫС ЖАДЫ: ТОЛЫ')"),
 ("[['SCENE 2',140,'#fff',330],['KITCHEN',60,'#7ad3ff',430]]","[['2-КӨРІНІС',140,'#fff',330],['АСҮЙ',60,'#7ad3ff',430]]"),
 ("askD.innerHTML='WHAT ARE YOU CARRYING?","askD.innerHTML='ҚОЛЫҢДА НЕ БАР?"),(">BLUE CUBE</span><span style=\"border:4px solid;padding:10px 24px;border-radius:12px\">RED BALL<",">КӨК ТЕКШЕ</span><span style=\"border:4px solid;padding:10px 24px;border-radius:12px\">ҚЫЗЫЛ ДОП<"),
 ("letter-spacing:4px\">SCENE 1</div>","letter-spacing:4px\">1-КӨРІНІС</div>"),
 (">TEST ON LAND<",">ҚҰРЛЫҚТА ТЕКСЕРІС<"),(">TEST UNDERWATER<",">СУ АСТЫНДА ТЕКСЕРІС<"),(">LEARNED ON LAND<",">ҚҰРЛЫҚТА ЖАТТАДЫ<"),(">LEARNED UNDERWATER<",">СУ АСТЫНДА ЖАТТАДЫ<"),
 (">✓ BETTER<",">✓ ЖАҚСЫ<"),(">✗ WORSE<",">✗ НАШАР<"),
 ("<span class=\"s\">WHY</span> <span class=\"s\">YOU</span> <span class=\"s r\">FORGET</span></span><span class=\"l\"><span class=\"s\">WHY</span> <span class=\"s\">YOU</span> <span class=\"s\">WALKED</span> <span class=\"s\">IN</span></span><span class=\"sm\"><span class=\"s\">THE DOORWAY EFFECT</span>","<span class=\"s\">НЕГЕ</span> <span class=\"s r\">ҰМЫТАСЫҢ:</span></span><span class=\"l\"><span class=\"s\">НЕГЕ</span> <span class=\"s\">КЕЛДІМ?</span></span><span class=\"sm\"><span class=\"s\">ЕСІК ЭФФЕКТІСІ · ХМ. НЕГЕ?</span>"),
 ("hud.innerHTML=`LEVEL ${S.i-9}<br>CARRYING: ${sn==='vr_ask'||sn==='vr_result'?'???':'BLUE CUBE'}`","hud.innerHTML=`ДЕҢГЕЙ ${S.i-L.findIndex(l=>l.shot==='vr_pick')+1}<br>ҚОЛЫНДА: ${sn==='vr_ask'||sn==='vr_result'?'???':'КӨК ТЕКШЕ'}`"),
 ("textContent=pos.z<0?'SCENE 2':'SCENE 1'","textContent=pos.z<0?'2-КӨРІНІС':'1-КӨРІНІС'"),
 ("textContent='SAME ROOM'","textContent='СОЛ БӨЛМЕ'"),("textContent='THROUGH A DOOR'","textContent='ЕСІК АРҚЫЛЫ'"),("textContent='FORGOT LESS'","textContent='АЗ ҰМЫТТЫ'"),("textContent='FORGOT MORE'","textContent='КӨП ҰМЫТТЫ'"),
 ("quote('Not a memory problem.<br>Your brain is <span style=\\'color:#9be37a\\'>organizing</span><br>life into scenes.'","quote('Бұл жады ақауы емес.<br>Миың өмірді көріністерге<br><span style=\\'color:#9be37a\\'>реттеп</span> жатыр.'"),
 ("quote('The <span style=\\'color:#ffd23f\\'>production effect</span>:<br>say it → remember it.'","quote('<span style=\\'color:#ffd23f\\'>Айту эффектісі</span>:<br>айттың → есте қалды.'"),
 ("quote('Weird picture<br>= <span style=\\'color:#ff8fc4\\'>sticky</span> memory.'","quote('Оғаш сурет<br>= <span style=\\'color:#ff8fc4\\'>берік</span> естелік.'"),
 ("quote('Same place<br>= up to <span style=\\'color:#ffd23f\\'>~40%</span> better recall'","quote('Сол орын<br>= <span style=\\'color:#ffd23f\\'>~40%-ға</span> дейін жақсы еске түсіру'"),
 ("[['LIFE IS CUT INTO SCENES','scenes'],['A DOORWAY = A SCENE CUT','cut'],['WORKING MEMORY GETS WIPED','wiped'],['MEMORY IS FILED, NOT GONE','filed']]","[['ӨМІР КӨРІНІСТЕРГЕ БӨЛІНЕДІ','көріністерге'],['ЕСІК = КӨРІНІС АУЫСУЫ','ауысуы'],['ЖҰМЫС ЖАДЫ ӨШЕДІ','өшіріліп'],['ЕСТЕЛІК ЖОҒАЛМАЙДЫ, САҚТАЛАДЫ','сақталған']]"),
 ("[['SAY IT OUT LOUD','say'],['MAKE IT WEIRD','weird'],['CARRY A CLUE','Carry'],['GO BACK','back']]","[['ДАУЫСТАП АЙТ','айт'],['ОҒАШ ЕТ','оғаш'],['БЕЛГІ АЛА ЖҮР','Белгі'],['ҚАЙТЫП БАР','қайтып']]"),
 ("b3.textContent='4 TRICKS'","b3.textContent='4 ӘДІС'"),("b3.textContent='THANKS FOR WATCHING'","b3.textContent='КӨРГЕНІҢІЗГЕ РАХМЕТ'"),
 ("'✓ SUBSCRIBED':'🔔 SUBSCRIBE'","'✓ ЖАЗЫЛДЫҢЫЗ':'🔔 ЖАЗЫЛУ'"),('<span class="bell">🔔</span> SUBSCRIBE','<span class="bell">🔔</span> ЖАЗЫЛУ'),
 ("'PSYCH 101'","'ПСИХОЛОГИЯ'"),("'Social Psychology'","'Әлеуметтік психология'"),("'Today: The Spotlight Effect'","'Бүгін: есік эффектісі'"),

]
for a,b in R:
  if a not in out:print('MISS',a[:70])
  out=out.replace(a,b)
open('anim.html','w').write(out)
