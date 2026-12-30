# Assemble KZ6 page: EN ep5 engine + Kazakh text + realism + hook layer
import re,ast
h=open('../ep5/anim.html').read()
TAIL="await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');\nawait window.frame(0);"
assert TAIL in h
base=h[:h.index(TAIL)].replace('src="timeline.js?5"','src="timeline.js?kz6"')
ff=''
for fam,ws in (('Mont',(600,700,800,900)),('Pop',(800,900))):
  for w in ws:
    ff+=f"@font-face{{font-family:{fam};font-weight:{w};src:url(../fonts/montserrat-cyrillic-{w}-normal.woff2);unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}}\n"
    ff+=f"@font-face{{font-family:{fam};font-weight:{w};src:url(../fonts/montserrat-cyrillic-ext-{w}-normal.woff2);unicode-range:U+0460-052F,U+1C80-1C88,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F}}\n"
base=base.replace('<style>','<style>\n'+ff,1)
pre="await Promise.all(['600','700','800','900'].map(w=>document.fonts.load(w+' 60px Mont','ӘҚҢӨҰҮІа'))).then(()=>document.fonts.load('800 60px Pop','ӘҚҢӨҰҮІа'));\n"
base=base.replace('<script type="module">','<script type="module">\n'+pre,1)
# ---- literal translations inside the ep5 section only (not inside wt() calls)
LIT={'GAVE UP':'ТАСТАП КЕТТІ','INTERMITTENT REINFORCEMENT':'КЕЗДЕЙСОҚ МАРАПАТ','FOOD EVERY TIME':'ЖЕМ ӘР ЖОЛЫ','FOOD AT RANDOM':'ЖЕМ КЕЗДЕЙСОҚ',
 'PECKS: ':'ШОҚУ: ','FOOD:  ':'ЖЕМ:  ','BAR':'БАР','SAM':'САМАТ','KINDNESS · 24/7':'МЕЙІРІМ · 24/7','EVERY TIME ✓':'ӘР ЖОЛЫ ✓','NEVER KNOW WHAT’S NEXT':'НЕ БОЛАРЫ БЕЛГІСІЗ',
 'TASTIER!':'ДӘМДІРЕК!','LUNA':'АЙЫМ','MY LIFE':'МЕНІҢ ӨМІРІМ','SCARCITY PRINCIPLE':'ТАПШЫЛЫҚ ПРИНЦИПІ','FRIENDS':'ДОСТАР','HOBBIES':'ХОББИ','GOALS':'МАҚСАТТАР',
 'SCARY BRIDGE':'ҚОРҚЫНЫШТЫ КӨПІР','SAFE BRIDGE':'ҚАУІПСІЗ КӨПІР','FEAR → "LOVE"?':'ҚОРҚЫНЫШ → «МАХАББАТ»?','☎ CALL ME':'☎ ҚОҢЫРАУ ШАЛ',
 'BUSY?':'БОС ЕМЕС?','HATES ME?':'ЖЕК КӨРЕ МЕ?','VOLCANO?!':'ЖАНАРТАУ?!','BORING...':'ҚЫЗЫҚСЫЗ...','IGNORES = EXCITING?':'ЕЛЕМЕЙДІ = ҚЫЗЫҚ?','CARES = BORING?':'ҚАМҚОР = ҚЫЗЫҚСЫЗ?',
 'WHAT DID "k" MEAN?':'«ЖАҚСЫ» НЕНІ БІЛДІРДІ?','DOES SHE LIKE ME?':'МЕНІ ҰНАТА МА?','IS SHE MAD?':'АШУЛЫ МА?','WHAT IF...':'ЕГЕР...',
 'CHEMISTRY?':'ҒАШЫҚТЫҚ?','NO. UNCERTAINTY.':'ЖОҚ. БЕЛГІСІЗДІК.','URGE PASSED ✓':'НИЕТ БАСЫЛДЫ ✓','ANXIETY':'УАЙЫМ','CHASE ≠ CONNECTION':'ҚУҒЫН ≠ ЖАҚЫНДЫҚ',
 'BOSSES':'БАСТЫҚТАР','LIKES':'ЛАЙКТАР','NOT PAID → REMEMBERED':'ТӨЛЕНБЕДІ → ЕСТЕ','PAID → FORGOTTEN':'ТӨЛЕНДІ → ҰМЫТЫЛДЫ',
 'FAST REPLY → GREAT DAY':'ТЕЗ ЖАУАП → КЕРЕМЕТ КҮН','SLOW REPLY → RUINED DAY':'БАЯУ ЖАУАП → БҮЛІНГЕН КҮН','THINKING: 6 HOURS':'ОЙЛАУ: 6 САҒАТ','TALKING: 4 MINUTES':'СӨЙЛЕСУ: 4 МИНУТ',
 'JUST BUSY':'ЖАЙ БОС ЕМЕС','JUST SHY':'ЖАЙ ҰЯЛШАҚ','BAD AT PHONES?':'ТЕЛЕФОНДЫ ЖАҚТЫРМАЙ МА?','THE ZEIGARNIK EFFECT':'ЗЕЙГАРНИК ЭФФЕКТІСІ',
 'INTERRUPTED  →  REMEMBERED ✓':'БӨЛІНДІ  →  ЕСТЕ ҚАЛДЫ ✓','FINISHED  →  FORGOTTEN ✗':'АЯҚТАЛДЫ  →  ҰМЫТЫЛДЫ ✗','DOPAMINE':'ДОФАМИН','SURE THING':'АНЫҚ НӘРСЕ','MAYBE?':'БӘЛКІМ?',
 '0 NEW MESSAGES':'0 ЖАҢА ХАТ','(checked 47 times)':'(47 рет тексерілді)','WANTING vs LIKING':'ҚАЛАУ vs ҰНАТУ','WANTING':'ҚАЛАУ','LIKING':'ҰНАТУ',
 'LUNA REPORT':'АЙЫМ ЕСЕБІ','felt bad: 12×':'ренжіді: 12×','felt good: 2×':'қуанды: 2×','⚠ SHE PULLED AWAY':'⚠ ОЛ АЛЫСТАДЫ','CHASE! CHASE! CHASE!':'ҚУ! ҚУ! ҚУ!',
 'UNIVERSITY OF VIRGINIA · 2011':'ВИРДЖИНИЯ УНИВЕРСИТЕТІ · 2011','LIKES YOU<br>A LOT':'ҚАТТЫ<br>ҰНАТАДЫ','LIKES YOU<br>AVERAGE':'ОРТАША<br>ҰНАТАДЫ','LIKES YOU<br>???':'ҰНАТА МА?<br>???',
 'does she like me?':'мені ұната ма?','what did "k" mean':'«жақсы» нені білдірді','is she mad':'ашулы ма','her last post':'соңғы посты','YES':'ИӘ','NO':'ЖОҚ',
 'hey! how was your day? :)':'сәлем! күнің қалай өтті? :)','5:02 PM · Seen':'17:02 · Көрілді','11:06 PM':'23:06','Luna':'Айым','Seen':'Көрілді','k.':'жақсы.',
 'Morning! :)':'Қайырлы таң! :)','9:14 AM':'09:14','saw this and thought of you haha':'мұны көріп сені есіме алдым хаха','9:15 AM':'09:15','haha nice':'хаха керемет','11:40 AM':'11:40',
 'how was your day?':'күнің қалай өтті?','11:42 AM · 2 min':'11:42 · 2 мин','Hey! Want to grab coffee tomorrow? ☕':'Сәлем! Ертең кофе ішейік пе? ☕','Sam':'Самат','now':'қазір',
 'Seen · 1 min':'Көрілді · 1 мин','Seen · 9 hours':'Көрілді · 9 сағат','RANDOM MODE':'КЕЗДЕЙСОҚ РЕЖИМ','EVERY PECK':'ӘР ШОҚУ','SKINNER BOX':'СКИННЕР ҚОРАБЫ','JACKPOT?':'ҰТЫС?',
 'THOUGHT ABOUT MOST':'ЕҢ КӨП ОЙЛАДЫ','MOST ATTRACTIVE':'ЕҢ ТАРТЫМДЫ','hey :)':'сәлем :)','WANT THEM':'ҚАЛАУ','LIKE THEM':'ҰНАТУ','↑ MORE':'↑ КӨБЕЙДІ','↓ LESS':'↓ АЗАЙДЫ',
 'RANDOM REWARDS ARE ADDICTIVE':'КЕЗДЕЙСОҚ СЫЙЛЫҚ ТӘУЕЛДІ ЕТЕДІ','RARE FEELS VALUABLE':'СИРЕК = ҚЫМБАТ','UNCERTAINTY KEEPS YOU THINKING':'БЕЛГІСІЗДІК ОЙЛАТАДЫ','ANXIETY FEELS LIKE BUTTERFLIES':'УАЙЫМ ҒАШЫҚТЫҚ СИЯҚТЫ',
 'NAME IT':'АТЫН АТА','WATCH ACTIONS':'ІСКЕ ҚАРА','FILL YOUR OWN JAR':'ӨЗ ҚҰМЫРАҢДЫ ТОЛТЫР','GIVE CALM A CHANCE':'ТЫНЫШТЫҚҚА МҮМКІНДІК','WAIT 24 HOURS':'24 САҒАТ КҮТ',
 '✓ SUBSCRIBED':'✓ ЖАЗЫЛДЫҢЫЗ','🔔 SUBSCRIBE':'🔔 ЖАЗЫЛУ','5 TRICKS':'5 ӘДІС','THANKS FOR WATCHING':'КӨРГЕНІҢІЗГЕ РАХМЕТ',
 '<div style="font-size:40px;color:#ffd23f;margin-bottom:6px">LAST 2 WEEKS: HOW DID THEY MAKE YOU FEEL?</div>':'<div style="font-size:40px;color:#ffd23f;margin-bottom:6px">СОҢҒЫ 2 АПТА: ОЛ САҒАН ҚАНДАЙ СЕЗІМ СЫЙЛАДЫ?</div>',
}
i0=base.index('// =================== EPISODE 5')
sec=base[i0:];miss=[]
for a,b in LIT.items():
  pat=r"(?<!wt\(S\.i,)'"+re.escape(a)+"'"
  sec,n=re.subn(pat,"'"+b.replace('\\','\\\\')+"'",sec)
  if not n:miss.append(a)
print('LITMISS',miss)
base=base[:i0]+sec
tail=("await document.fonts.load('700 60px Mont');await document.fonts.load('900 60px Mont');await document.fonts.load('800 60px Pop');"
 "await document.fonts.load('900 60px Mont','ӘҚҢӨҰҮІ');await document.fonts.load('800 60px Pop','ӘҚҢӨҰҮІ');await document.fonts.load('700 60px Mont','ӘҚҢӨҰҮІ');\n"
 "await window.frame(0);\ndocument.body.dataset.ready=1;\n</script></body></html>")
out=base+open('kz6_sets.js').read()+'\n'+open('kz_real6.js').read()+'\n'+open('kz6_fx.js').read()+'\n'+tail
R=[
 ("c.font=`900 ${o.fs||120}px Mont`;c.textAlign='center';c.textBaseline='middle';","let _z=o.fs||120;c.font=`900 ${_z}px Mont`;while(c.measureText(txt).width>w*.9&&_z>16){_z-=2;c.font=`900 ${_z}px Mont`}c.textAlign='center';c.textBaseline='middle';"),
 ("x.font=`900 ${sz}px Mont`;x.fillStyle=c||col;x.fillText(t,512,y)","let z=sz;x.font=`900 ${z}px Mont`;while(x.measureText(t).width>900&&z>20){z-=2;x.font=`900 ${z}px Mont`}x.fillStyle=c||col;x.fillText(t,512,y)"),
 ('<span class="s">WHY</span> <span class="s">WE</span> <span class="s">WANT</span></span><span class="l"><span class="s">PEOPLE</span> <span class="s">WHO</span> <span class="s r">IGNORE</span> <span class="s">US</span></span><span class="sm"><span class="s">THE PSYCHOLOGY OF THE CHASE</span>',
  '<span class="s">НЕГЕ</span> <span class="s">БІЗДІ</span> <span class="s r">ЕЛЕМЕЙТІН</span></span><span class="l"><span class="s">АДАМҒА</span> <span class="s">ҚҰЛАЙМЫЗ?</span></span><span class="sm"><span class="s">ҚУҒЫН ПСИХОЛОГИЯСЫ · ХМ. НЕГЕ?</span>'),
 ("quote('Unpredictable love<br>can start to feel<br>like <span style=\\'color:#ffd23f\\'>home</span>.'","quote('Болжаусыз махаббат<br>бірте-бірте<br><span style=\\'color:#ffd23f\\'>үй</span> сияқты сезіледі.'"),
 ("quote('That \"nothing\"<br>isn\\'t boredom.<br>It\\'s <span style=\\'color:#9be37a\\'>safety</span>.'","quote('Бұл «түк»<br>қызықсыздық емес.<br>Бұл — <span style=\\'color:#9be37a\\'>қауіпсіздік</span>.'"),
 ("quote('Your brain isn\\'t broken.<br>And brains can <span style=\\'color:#9be37a\\'>learn</span>.'","quote('Миың бұзылған жоқ.<br>Ал ми <span style=\\'color:#9be37a\\'>үйрене</span> алады.'"),
 ("quote('Games win a <span style=\\'color:#ff8fc4\\'>chase</span>.<br>They cost you <span style=\\'color:#ffd23f\\'>trust</span>.'","quote('Ойын <span style=\\'color:#ff8fc4\\'>қуғынды</span> ұтады.<br>Бірақ <span style=\\'color:#ffd23f\\'>сенімді</span> жоғалтады.'"),
 ("quote('<span style=\\'color:#ffd23f\\'>Intermittent<br>reinforcement</span><br>random = addictive'","quote('<span style=\\'color:#ffd23f\\'>Кездейсоқ<br>марапат</span><br>кездейсоқ = тәуелді'"),
 ('<span class="bell">🔔</span> SUBSCRIBE','<span class="bell">🔔</span> ЖАЗЫЛУ'),
 ("['BRAIN HQ',120,", "['МИ ШТАБЫ',120,"),
 ("'all systems normal'", "'бәрі қалыпты'"),
 ("['DANGER',120,", "['ҚАУІП',120,"),
 ("'ALARM: OFF'", "'ДАБЫЛ: ӨШІК'"),
 ("'manager online'", "'менеджер жұмыста'"),
 ("'ALARM VOLUME'", "'ДАБЫЛ ДЫБЫСЫ'"),
 ("${c||'TASK'}", "${c||'ІС'}"),
 ('>CHIPS<', '>ЧИПС<'),
 ("x.fillText('JUST',w/2,140);x.fillText('DO IT',w/2,200)", "x.fillText('ҚАЗІР',w/2,140);x.fillText('БАСТА',w/2,200)"),
 ("x.fillText('(later)'", "x.fillText('(ертең)'"),
 ("x.fillText('ESSAY.docx',30,48)", "x.fillText('ЭССЕ.docx',30,48)"),
 ("'The History of Bridges'", "'Көпірлердің тарихы'"),
 ("n.toLocaleString('en')+' words'", "n.toLocaleString('ru')+' сөз'"),
 ("'10 CATS vs 1 CUCUMBER'", "'10 МЫСЫҚ пен 1 ҚИЯР'"),
 ("'HOW PYRAMIDS WERE BUILT'", "'ПИРАМИДАЛАР ҚАЛАЙ САЛЫНДЫ'"),
 ("'Article 12 of 12:'", "'12-мақала (12-ден):'"),
 ('\'"The Complete History of\'', "'«Көпірлердің толық'"),
 ('\' Bridges, Part 7"\'', "' тарихы, 7-бөлім»'"),
 ("'ESSAY MASTER PLAN ✦'", "'ЭССЕНІҢ ҮЛКЕН ЖОСПАРЫ ✦'"),
 ("'JUST TWO MINUTES'", "'ТЕК ЕКІ МИНУТ'"),
 ("x.fillText('ESSAY',w/2,84)", "x.fillText('ЭССЕ',w/2,84)"),
 ("['OPEN DOC','1 UGLY SENTENCE','OUTLINE','INTRO']", "['ҚҰЖАТТЫ АШ','1 ЖАМАН СӨЙЛЕМ','ЖОСПАР','КІРІСПЕ']"),
 ("label3(HQ,'ESCAPE',", "label3(HQ,'ҚАШУ',"),
 ("x.fillText('ESSAY.docx',70,90)", "x.fillText('ЭССЕ.docx',70,90)"),
 ("x.fillText('0 words',512,360)", "x.fillText('0 сөз',512,360)"),
 ("'THREAT DETECTED'", "'ҚАУІП ТАБЫЛДЫ'"),
 ("['ESSAY.docx',70,", "['ЭССЕ.docx',70,"),
 ("'hard · boring · scary'", "'қиын · қызықсыз · қорқынышты'"),
 ("'+ DOPAMINE'", "'+ ДОФАМИН'"),
 ("'relief: 100%'", "'жеңілдік: 100%'"),
 ("'ALARM: CALM'", "'ДАБЫЛ: ТЫНЫШ'"),
 ("'guilt: 0%'", "'ұят: 0%'"),
 ("[['ESCAPE',150,", "[['ҚАШУ',150,"),
 ("const LOOP=['TASK','BAD FEELING','ESCAPE','RELIEF','GUILT']", "const LOOP=['ІС','ЖАМАН СЕЗІМ','ҚАШУ','ЖЕҢІЛДІК','ҰЯТ']"),
 ("const LOOPW=['Task','feeling','Escape','Relief','guilt']", "const LOOPW=['Іс','сезім','Қашу','Жеңілдік','ұят']"),
 ("x.fillText('PROCRASTINATION',512,200)", "x.fillText('СОЗБАЛАҚТЫҚ',512,200)"),
 ("'why do we do it?'", "'неге біз солай істейміз?'"),
 ("x.fillText('TIME problem',512,190)", "x.fillText('УАҚЫТ мәселесі',512,190)"),
 ("'EMOTION problem ✓'", "'СЕЗІМ мәселесі ✓'"),
 ("x.fillText('EXAM #2',512,230)", "x.fillText('2-ЕМТИХАН',512,230)"),
 ("'good luck!'", "'сәттілік!'"),
 ("['BOREDOM','STRESS','SELF-DOUBT','FEAR']", "['ЗЕРІГУ','СТРЕСС','СЕНІМСІЗДІК','ҚОРҚЫНЫШ']"),
 ("['STRESS ↑','SLEEP ↓','HEALTH ↓']", "['СТРЕСС ↑','ҰЙҚЫ ↓','ДЕНСАУЛЫҚ ↓']"),
 ("'ESSAY  C-?'", "'ЭССЕ  «3»?'"),
 ("['ESSAY','TAXES','GYM','EMAIL','DIET','CALL MOM']", "['ЭССЕ','САЛЫҚ','СПОРТ','ХАТ','ДИЕТА','АНАҒА ҚОҢЫРАУ']"),
 ('>You, age 70<', '>Сен, 70 жаста<'),
 ('\'BRAIN SCAN: "ME" vs "FUTURE ME"\'', "'«МЕН» және «БОЛАШАҚ МЕН»'"),
 ("'CLOTHES'", "'КИІМ'"),
 ("'0 WORDS'", "'0 СӨЗ'"),
 ("'DONE! ✓'", "'БІТТІ! ✓'"),
 ("'LAZY?'", "'ЖАЛҚАУ?'"),
 ("'NOT LAZY'", "'ЖАЛҚАУ ЕМЕС'"),
 ("'NOT PERFECT ✗'", "'МІНСІЗ ЕМЕС ✗'"),
 ("'B O R I N G'", "'Қ Ы З Ы Қ С Ы З'"),
 ("'✓ SUBSCRIBED':'🔔 SUBSCRIBE'", "'✓ ЖАЗЫЛДЫҢЫЗ':'🔔 ЖАЗЫЛУ'"),
 ('<span class="bell">🔔</span> SUBSCRIBE', '<span class="bell">🔔</span> ЖАЗЫЛУ'),
 ("b3.textContent='THANKS FOR WATCHING'", "b3.textContent='КӨРГЕНІҢІЗГЕ РАХМЕТ'"),
 ('>THEY GUESSED<', '>ОЙЛАҒАНЫ<'),
 ('>REALITY<', '>ШЫНЫНДА<'),
 ('<div class="lb">CRINGE</div>', '<div class="lb">ҰЯТ</div>'),
 ('<div class="mx">MAX</div>', '<div class="mx">МАКС</div>'),
 ("'PSYCH 101'", "'ПСИХОЛОГИЯ'"),
 ("'Social Psychology'", "'Әлеуметтік психология'"),
 ("'Today: The Spotlight Effect'", "'Бүгін: қуғын психологиясы'"),
 ("c.fillText('MENU'", "c.fillText('МӘЗІР'"),
 ("'Cake  3.5'", "'Торт  1200'"),
 ("'Coffee  2.5'", "'Кофе  900'"),
 ("'Soup  4.0'", "'Сорпа  1800'"),
 ("'Tea  2.0'", "'Шай  400'"),
]
for a,b in R:
  if a not in out:print('MISS',a[:70])
  out=out.replace(a,b)
open('anim.html','w').write(out)
