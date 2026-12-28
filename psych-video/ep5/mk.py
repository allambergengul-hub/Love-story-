h=open('../ep1/anim.html').read();p=open('../ep1/part2.js').read();e2=open('../ep2/ep2.js').read();e3=open('../ep3/ep3.js').read();e4=open('ep5.js').read()
h=h[:h.index('// =================== FRAME')].replace('src="timeline.js"','src="timeline.js?5"')
open('anim.html','w').write(h+p[:p.index('window.frame=async')]+e2[:e2.index('// =================== FRAME')]+e3[:e3.index('// =================== FRAME')]+e4+'</script></body></html>')
