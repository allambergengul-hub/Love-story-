h=open('../ep1/anim.html').read();p=open('../ep1/part2.js').read();e2=open('../ep2/ep2.js').read();e3=open('../ep3/ep3.js').read();e5=open('../ep5/ep5.js').read();e6=open('ep6.js').read()
F='// =================== FRAME'
h=h[:h.index(F)].replace('src="timeline.js"','src="timeline.js?6"')
open('anim.html','w').write(h+p[:p.index('window.frame=async')]+e2[:e2.index(F)]+e3[:e3.index(F)]+e5[:e5.index(F)]+e6+'</script></body></html>')
