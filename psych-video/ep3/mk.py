h=open('../ep1/anim.html').read();p=open('../ep1/part2.js').read();e2=open('../ep2/ep2.js').read();e3=open('ep3.js').read()
h=h[:h.index('// =================== FRAME')].replace('src="timeline.js"','src="timeline.js?3"')
open('anim.html','w').write(h+p[:p.index('window.frame=async')]+e2[:e2.index('// =================== FRAME')]+e3+'</script></body></html>')
