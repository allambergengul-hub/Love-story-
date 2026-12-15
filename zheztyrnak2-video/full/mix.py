import json,subprocess
d=json.load(open('timeline.json'));T=d['T'];lt=d['lt']+[T]
inp=[];flt=[];vl=[];ml=[];sl=[];idx=0
def add(path,loop=False):
  global idx
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);idx+=1;return idx-1
ms=lambda t:int(max(t,0)*1000)
for (i,vs,spk) in d['voice']:
  k=add(f'tts/{i:03d}.mp3')
  e={'A':',asetrate=48000*0.94,aresample=48000,atempo=1.064','G':',asetrate=48000*0.93,aresample=48000,atempo=1.075',
   'Z':',asetrate=48000*0.95,aresample=48000,atempo=1.053,aecho=0.8:0.6:60|140:0.35|0.2,volume=1.3',
   'Q':',asetrate=48000*0.9,aresample=48000,atempo=1.11,aecho=0.8:0.7:80|200:0.45|0.3,flanger=delay=3:depth=3:speed=0.3,volume=1.4',
   'Y':',aecho=0.8:0.7:80|200:0.45|0.3,flanger=delay=3:depth=3:speed=0.3,volume=1.3',
   'C':',asetrate=48000*1.22,aresample=48000,atempo=0.82,aecho=0.8:0.8:120|300:0.5|0.35,volume=1.4',
   'W':',highpass=f=320,lowpass=f=3300,volume=1.3','M':',aecho=0.8:0.7:120|280:0.4|0.25,volume=1.1'}.get(spk,'')
  flt.append(f'[{k}]aresample=48000{e},adelay={ms(vs)}|{ms(vs)}[v{k}]');vl.append(f'[v{k}]')
VOL={'intro':.5,'legend':.42,'story':.34,'story2':.34,'dread':.42,'night':.4,'tension':.44,'tension2':.44,'climax0':.46,'climax':.58,'needle':.42,'ending':.42,'ending2':.44,'outro':.4}
cues=d['cues']
for n,(c,t0) in enumerate(cues):
  t1=cues[n+1][1] if n+1<len(cues) else T
  L=t1-t0+2.0;k=add(f'music/{c}.mp3',loop=True);fi=0.3 if c in('intro','climax') else 1.5
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d={fi},afade=t=out:st={L-2.5:.2f}:d=2.5,volume={VOL[c]*0.72:.3f},adelay={ms(t0)}|{ms(t0)}[m{k}]');ml.append(f'[m{k}]')
SV={'lullaby':.55,'phone':.6,'wind':.7,'whirl':.8,'wedding':.5,'gallop':.6,'bark':.6,'whoosh':.8,'birds':.5,'crickets':.5,'knock':1.0,'ting':.7,'crack':.9,'drip':.8,'water':.6,'scrape':.6,'hit':.6,'hit2':.75,'low':.8,'scare':1.0,'breath':.9,'scream':.8,'heart':.7,'whisper':.6,'crow':.9,'match':1.0,'fire':.8,'door':.8,'creak':.7,'flicker':.6}
for (name,t,v) in d['sfx']:
  k=add(f'sfx/{name}.mp3');flt.append(f'[{k}]aresample=48000,volume={SV.get(name,.8)*v},adelay={ms(t)}|{ms(t)}[s{k}]');sl.append(f'[s{k}]')
def bed(f,a,b,v):
  t0=lt[a];t1=lt[b+1];L=t1-t0;k=add(f'sfx/{f}.mp3',loop=True)
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d=1.5,afade=t=out:st={max(L-1.5,0):.2f}:d=1.5,volume={v},adelay={ms(t0)}|{ms(t0)}[a{k}]');sl.append(f'[a{k}]')
import sys;sys.path.insert(0,'.');from lines import L
def ix(t):return next(i for i,l in enumerate(L) if t in l[1])
B=[('wind',0,7,.12),('heart',4,7,.2),('wind',8,14,.08),
 ('village',ix('In March, my grandmother called'),ix('Go to him'),.1),('room',ix('He has been waiting for you'),ix('He died at sunrise'),.1),('heart',ix('On the third night, he grabbed'),ix('Not to your name'),.18),
 ('wind',ix('The funeral was the next day'),ix('Arman Serikuly. 1957'),.08),('crow',ix('And they put up the stone'),ix('And they put up the stone'),.25),('wind',ix('When everyone was walking back'),ix('Get in the car'),.14),('drone',ix('I turned around. Far away'),ix('Get in the car'),.14),
 ('room',ix('That night, in the kitchen'),ix('And then the door is open'),.1),('drone',ix('I will wait for your name'),ix('And then the door is open'),.1),
 ('night',ix('I should have gone back'),ix('Every morning, the circle'),.1),('crickets',ix('So I stayed. For forty'),ix('Every morning, the circle'),.06),
 ('wind',ix('on the twentieth night'),ix('Right next to the lock'),.16),('drone',ix('Timur… Timur, balam'),ix('Who is that at the gate'),.16),
 ('room',ix('On the thirty-ninth day'),ix('That is her law'),.1),('village',ix('So on the fortieth day'),ix('And Aktös jumped'),.1),
 ('wind',ix('I reached the Red Hill'),ix('And from the ruins'),.1),('crickets',ix('I reached the Red Hill'),ix('I made the fire right next')+0,.1),('fire',ix('I made the fire right next'),ix('Three.'),.14),
 ('drone',ix('Then she was there'),ix('Nobody but her'),.14),('heart',ix('At three in the morning'),ix('I opened my mouth'),.22),('wind',ix('The wood was running out'),ix('I opened my mouth'),.14),
 ('fire',ix('And I threw the half'),ix('very, very tired'),.2),('birds',ix('And then the sun touched'),ix('licking my hand'),.12),('village',ix('When I drove into the village'),ix('That was the end of it'),.1),
 ('night',ix('My son was born in August'),ix('she sang my son'),.1),('wind',ix('Did your grandparents give'),len(L)-1,.08)]
for f,a,b,v in B:bed(f,a,b,v)
flt.append(''.join(vl)+f'amix=inputs={len(vl)}:normalize=0,asplit=2[voice][vsc]')
flt.append(''.join(ml)+f'amix=inputs={len(ml)}:normalize=0[mus]')
flt.append('[mus][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500:makeup=1[mduck]')
flt.append(''.join(sl)+f'amix=inputs={len(sl)}:normalize=0[sfx]')
flt.append(f'[voice][mduck][sfx]amix=inputs=3:normalize=0,atrim=0:{T:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
open('mix_filter.txt','w').write(';\n'.join(flt))
subprocess.run(['ffmpeg','-loglevel','error','-y']+inp+['-filter_complex_script','mix_filter.txt','-map','[out]','-ar','48000','-ac','2','mix_full.wav'],check=True);print('ok',idx,'inputs')
