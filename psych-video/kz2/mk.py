h=open('../ep1/anim.html').read();p=open('../ep1/part2.js').read();e2=open('../ep2/ep2.js').read();e3=open('../ep3/ep3.js').read();e5=open('../ep5/ep5.js').read()
kb0=open('../kz1/kz1_base.js').read();fx=open('kz_real.js').read()+'\n'+open('kz2_fx.js').read()
F='// =================== FRAME'
TAIL="await document.fonts.load('700 60px Mont');"
h=h[:h.index(F)].replace('src="timeline.js"','src="timeline.js?kz2"')
ff=''
for fam,ws in (('Mont',(600,700,800,900)),('Pop',(800,900))):
  for w in ws:
    ff+=f"@font-face{{font-family:{fam};font-weight:{w};src:url(../fonts/montserrat-cyrillic-{w}-normal.woff2);unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}}\n"
    ff+=f"@font-face{{font-family:{fam};font-weight:{w};src:url(../fonts/montserrat-cyrillic-ext-{w}-normal.woff2);unicode-range:U+0460-052F,U+1C80-1C88,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F}}\n"
h=h.replace('<style>','<style>\n'+ff,1)
i0=kb0.index(F);ti=kb0.index(TAIL)
kb=kb0[:i0]+open('kz2_sets.js').read()+'\n'+open('kz2_frame.js').read()+'\n'+kb0[ti:]
i=kb.index(TAIL)
tail=kb[i:].replace(TAIL,TAIL+"await document.fonts.load('900 60px Mont','ӘҚҢӨҰҮІ');await document.fonts.load('800 60px Pop','ӘҚҢӨҰҮІ');await document.fonts.load('700 60px Mont','ӘҚҢӨҰҮІ');await document.fonts.load('800 60px Mont','ӘҚҢӨҰҮІ');await document.fonts.load('600 60px Mont','ӘҚҢӨҰҮІ');")
pre="await Promise.all(['600','700','800','900'].map(w=>document.fonts.load(w+' 60px Mont','ӘҚҢӨҰҮІа'))).then(()=>document.fonts.load('800 60px Pop','ӘҚҢӨҰҮІа'));\n"
h=h.replace('<script type="module">','<script type="module">\n'+pre)
out=h+p[:p.index('window.frame=async')]+e2[:e2.index(F)]+e3[:e3.index(F)]+e5[:e5.index(F)]+kb[:i]+fx+tail+'</script></body></html>'
for a,b in [("'PSYCH 101'","'ПСИХОЛОГИЯ'"),("'Social Psychology'","'Әлеуметтік психология'"),("'Today: The Spotlight Effect'","'Бүгін: бөтен адамға сыр'"),("['BRAIN HQ',120,","['МИ ШТАБЫ',110,"),("'all systems normal'","'бәрі қалыпты'"),("c.fillText('MENU'","c.fillText('МӘЗІР'"),('<span class="bell">🔔</span> SUBSCRIBE','<span class="bell">🔔</span> ЖАЗЫЛУ')]:
  if a not in out:print('MISS',a)
  out=out.replace(a,b)
open('anim.html','w').write(out)
