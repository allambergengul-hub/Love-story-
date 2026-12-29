# Assemble KZ4 page: EN ep2 engine + Kazakh text + realism + hook layer
h=open('../ep2/anim.html').read()
TAIL="await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');\nawait window.frame(0);"
assert TAIL in h
base=h[:h.index(TAIL)].replace('src="timeline.js?2"','src="timeline.js?kz4"')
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
out=base+open('kz4_sets.js').read()+'\n'+open('kz_real4.js').read()+'\n'+open('kz4_fx.js').read()+'\n'+tail
R=[("c.font=`900 ${o.fs||120}px Mont`;c.textAlign='center';c.textBaseline='middle';","let _z=o.fs||120;c.font=`900 ${_z}px Mont`;while(c.measureText(txt).width>w*.9&&_z>16){_z-=2;c.font=`900 ${_z}px Mont`}c.textAlign='center';c.textBaseline='middle';"),("x.font=`900 ${sz}px Mont`;x.fillStyle=c||col;x.fillText(t,512,y)","let z=sz;x.font=`900 ${z}px Mont`;while(x.measureText(t).width>900&&z>20){z-=2;x.font=`900 ${z}px Mont`}x.fillStyle=c||col;x.fillText(t,512,y)"),
 ("['BRAIN HQ',120,","['МИ ШТАБЫ',120,"),("'all systems normal'","'бәрі қалыпты'"),("['DANGER',120,","['ҚАУІП',120,"),("'ALARM: OFF'","'ДАБЫЛ: ӨШІК'"),("'manager online'","'менеджер жұмыста'"),("'ALARM VOLUME'","'ДАБЫЛ ДЫБЫСЫ'"),
 ("${c||'TASK'}","${c||'ІС'}"),(">CHIPS<",">ЧИПС<"),("x.fillText('JUST',w/2,140);x.fillText('DO IT',w/2,200)","x.fillText('ҚАЗІР',w/2,140);x.fillText('БАСТА',w/2,200)"),("x.fillText('(later)'","x.fillText('(ертең)'"),
 ("x.fillText('ESSAY.docx',30,48)","x.fillText('ЭССЕ.docx',30,48)"),("'The History of Bridges'","'Көпірлердің тарихы'"),("n.toLocaleString('en')+' words'","n.toLocaleString('ru')+' сөз'"),
 ("'10 CATS vs 1 CUCUMBER'","'10 МЫСЫҚ пен 1 ҚИЯР'"),("'HOW PYRAMIDS WERE BUILT'","'ПИРАМИДАЛАР ҚАЛАЙ САЛЫНДЫ'"),("'Article 12 of 12:'","'12-мақала (12-ден):'"),("'\"The Complete History of'","'«Көпірлердің толық'"),("' Bridges, Part 7\"'","' тарихы, 7-бөлім»'"),
 ("'ESSAY MASTER PLAN ✦'","'ЭССЕНІҢ ҮЛКЕН ЖОСПАРЫ ✦'"),("'JUST TWO MINUTES'","'ТЕК ЕКІ МИНУТ'"),("x.fillText('ESSAY',w/2,84)","x.fillText('ЭССЕ',w/2,84)"),
 ("['OPEN DOC','1 UGLY SENTENCE','OUTLINE','INTRO']","['ҚҰЖАТТЫ АШ','1 ЖАМАН СӨЙЛЕМ','ЖОСПАР','КІРІСПЕ']"),("label3(HQ,'ESCAPE',","label3(HQ,'ҚАШУ',"),
 ("x.fillText('ESSAY.docx',70,90)","x.fillText('ЭССЕ.docx',70,90)"),("x.fillText('0 words',512,360)","x.fillText('0 сөз',512,360)"),("'THREAT DETECTED'","'ҚАУІП ТАБЫЛДЫ'"),("['ESSAY.docx',70,","['ЭССЕ.docx',70,"),("'hard · boring · scary'","'қиын · қызықсыз · қорқынышты'"),
 ("'+ DOPAMINE'","'+ ДОФАМИН'"),("'relief: 100%'","'жеңілдік: 100%'"),("'ALARM: CALM'","'ДАБЫЛ: ТЫНЫШ'"),("'guilt: 0%'","'ұят: 0%'"),("[['ESCAPE',150,","[['ҚАШУ',150,"),
 ("const LOOP=['TASK','BAD FEELING','ESCAPE','RELIEF','GUILT']","const LOOP=['ІС','ЖАМАН СЕЗІМ','ҚАШУ','ЖЕҢІЛДІК','ҰЯТ']"),("const LOOPW=['Task','feeling','Escape','Relief','guilt']","const LOOPW=['Іс','сезім','Қашу','Жеңілдік','ұят']"),
 ("x.fillText('PROCRASTINATION',512,200)","x.fillText('СОЗБАЛАҚТЫҚ',512,200)"),("'why do we do it?'","'неге біз солай істейміз?'"),("x.fillText('TIME problem',512,190)","x.fillText('УАҚЫТ мәселесі',512,190)"),("'EMOTION problem ✓'","'СЕЗІМ мәселесі ✓'"),
 ("x.fillText('EXAM #2',512,230)","x.fillText('2-ЕМТИХАН',512,230)"),("'good luck!'","'сәттілік!'"),
 ("['BOREDOM','STRESS','SELF-DOUBT','FEAR']","['ЗЕРІГУ','СТРЕСС','СЕНІМСІЗДІК','ҚОРҚЫНЫШ']"),("['STRESS ↑','SLEEP ↓','HEALTH ↓']","['СТРЕСС ↑','ҰЙҚЫ ↓','ДЕНСАУЛЫҚ ↓']"),("'ESSAY  C-?'","'ЭССЕ  «3»?'"),
 ("['ESSAY','TAXES','GYM','EMAIL','DIET','CALL MOM']","['ЭССЕ','САЛЫҚ','СПОРТ','ХАТ','ДИЕТА','АНАҒА ҚОҢЫРАУ']"),(">You, age 70<",">Сен, 70 жаста<"),("'BRAIN SCAN: \"ME\" vs \"FUTURE ME\"'","'«МЕН» және «БОЛАШАҚ МЕН»'"),
 ("'CLOTHES'","'КИІМ'"),("'0 WORDS'","'0 СӨЗ'"),("'DONE! ✓'","'БІТТІ! ✓'"),("'LAZY?'","'ЖАЛҚАУ?'"),("'NOT LAZY'","'ЖАЛҚАУ ЕМЕС'"),("'NOT PERFECT ✗'","'МІНСІЗ ЕМЕС ✗'"),("'B O R I N G'","'Қ Ы З Ы Қ С Ы З'"),
 ("textContent='ADULTS'","textContent='ЕРЕСЕКТЕР'"),("textContent='STUDENTS'","textContent='СТУДЕНТТЕР'"),
 ("[['NOT LAZINESS','laziness'],['RUNNING FROM A BAD FEELING','feeling'],['HOOKED ON RELIEF','hooked'],['DUMPED ON FUTURE YOU','future']]","[['ЖАЛҚАУЛЫҚ ЕМЕС','жалқаулық'],['ЖАМАН СЕЗІМНЕН ҚАШУ','сезімнен'],['ЖЕҢІЛДІККЕ ҮЙРЕНУ','үйреніп'],['БОЛАШАҚТАҒЫ ӨЗІҢЕ ТАСТАУ','болашақтағы']]"),
 ("[['START FOR 2 MINUTES','two'],['MAKE THE STEP TINY','tiny'],['FORGIVE YOURSELF','Forgive'],['ADD FRICTION','friction']]","[['2 МИНУТҚА БАСТА','екі'],['ҚАДАМДЫ КІШІРЕЙТ','кішкентай'],['ӨЗІҢДІ КЕШІР','кешір'],['КЕДЕРГІ ҚОС','кедергі']]"),
 ("'✓ SUBSCRIBED':'🔔 SUBSCRIBE'","'✓ ЖАЗЫЛДЫҢЫЗ':'🔔 ЖАЗЫЛУ'"),('<span class="bell">🔔</span> SUBSCRIBE','<span class="bell">🔔</span> ЖАЗЫЛУ'),("b3.textContent='4 TRICKS'","b3.textContent='4 ӘДІС'"),
 ("'\"I love deadlines.<br>I love the <span style=\\'color:#ff8fc4\\'>whooshing</span> noise<br>they make as they go by.\"<div style=\"font-size:40px;color:#fff;margin-top:20px\">— Douglas Adams</div>'","'«Мен мерзімдерді жақсы көремін.<br>Олардың жанымнан <span style=\\'color:#ff8fc4\\'>зу етіп</span><br>өтіп бара жатқан дыбысын жақсы көремін.»<div style=\"font-size:40px;color:#fff;margin-top:20px\">— Дуглас Адамс</div>'"),
 ("b3.textContent='THANKS FOR WATCHING'","b3.textContent='КӨРГЕНІҢІЗГЕ РАХМЕТ'"),
 (">THEY GUESSED<",">ОЙЛАҒАНЫ<"),(">REALITY<",">ШЫНЫНДА<"),('<div class="lb">CRINGE</div>','<div class="lb">ҰЯТ</div>'),('<div class="mx">MAX</div>','<div class="mx">МАКС</div>'),
 ("'PSYCH 101'","'ПСИХОЛОГИЯ'"),("'Social Psychology'","'Әлеуметтік психология'"),("'Today: The Spotlight Effect'","'Бүгін: созбалақтық'"),("c.fillText('MENU'","c.fillText('МӘЗІР'"),
 ("'Cake  3.5'","'Торт  1200'"),("'Coffee  2.5'","'Кофе  900'"),("'Soup  4.0'","'Сорпа  1800'"),("'Tea  2.0'","'Шай  400'"),
]
for a,b in R:
  if a not in out:print('MISS',a[:70])
  out=out.replace(a,b)
open('anim.html','w').write(out)
