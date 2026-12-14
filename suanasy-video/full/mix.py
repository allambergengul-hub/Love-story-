import json,subprocess
d=json.load(open('timeline.json'));T=d['T'];lt=d['lt']+[T]
inp=[];flt=[];vl=[];ml=[];sl=[];idx=0
def add(path,loop=False):
  global idx
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);idx+=1;return idx-1
ms=lambda t:int(max(t,0)*1000)
for (i,vs,spk) in d['voice']:
  k=add(f'tts/{i:03d}.mp3')
  e={'W':',asetrate=48000*0.92,aresample=48000,atempo=1.087,aecho=0.8:0.8:60|140|300:0.5|0.35|0.2,flanger=delay=2:depth=3:speed=0.3,volume=1.3','D':',asetrate=48000*1.08,aresample=48000,atempo=0.926','Y':',asetrate=48000*1.04,aresample=48000,atempo=0.962','A':',asetrate=48000*0.93,aresample=48000,atempo=1.075'}.get(spk,'')
  flt.append(f'[{k}]aresample=48000{e},adelay={ms(vs)}|{ms(vs)}[v{k}]');vl.append(f'[v{k}]')
VOL={'intro':.5,'legend':.42,'story':.34,'story2':.34,'dread':.42,'night':.4,'tension':.44,'tension2':.44,'climax0':.46,'climax':.58,'needle':.42,'ending':.42,'ending2':.44,'outro':.4}
cues=d['cues']
for n,(c,t0) in enumerate(cues):
  t1=cues[n+1][1] if n+1<len(cues) else T
  L=t1-t0+2.0;k=add(f'music/{c}.mp3',loop=True);fi=0.3 if c in('intro','climax') else 1.5
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d={fi},afade=t=out:st={L-2.5:.2f}:d=2.5,volume={VOL[c]*0.72:.3f},adelay={ms(t0)}|{ms(t0)}[m{k}]');ml.append(f'[m{k}]')
SV={'knock':1.0,'ting':.7,'crack':.9,'drip':.8,'water':.6,'scrape':.6,'hit':.6,'hit2':.75,'low':.8,'scare':1.0,'breath':.9,'scream':.8,'heart':.7,'whisper':.6,'crow':.9,'match':1.0,'fire':.8,'door':.8,'creak':.7,'flicker':.6}
for (name,t,v) in d['sfx']:
  k=add(f'sfx/{name}.mp3');flt.append(f'[{k}]aresample=48000,volume={SV.get(name,.8)*v},adelay={ms(t)}|{ms(t)}[s{k}]');sl.append(f'[s{k}]')
def bed(f,a,b,v):
  t0=lt[a];t1=lt[b+1];L=t1-t0;k=add(f'sfx/{f}.mp3',loop=True)
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d=1.5,afade=t=out:st={max(L-1.5,0):.2f}:d=1.5,volume={v},adelay={ms(t0)}|{ms(t0)}[a{k}]');sl.append(f'[a{k}]')
import sys;sys.path.insert(0,'.');from lines import L
def ix(t):return next(i for i,l in enumerate(L) if t in l[1])
B=[('winter',0,6,.18),('heart',2,6,.2),('wind',8,14,.1),('winter',ix('We lived in a fishing village'),ix('broke the last one'),.12),('winter',ix('It was a grey afternoon'),ix('That was my mistake'),.14),
 ('room',ix('The first thing I noticed'),ix('Then the water in the house'),.1),('drip',ix('The first thing I noticed'),ix('Our well was thirty'),.14),('night',ix('someone was singing'),ix('coming from under the floor'),.14),('whisper',ix('A woman\'s voice. Very far'),ix('Isn\'t it beautiful'),.16),
 ('blizzard',ix('On the fifth night'),ix('Frozen into the frost'),.12),('drone',ix('There was a woman standing'),ix('Frozen into the frost'),.16),('room',ix('Ata didn\'t shout'),ix('he fell asleep'),.1),
 ('blizzard',ix('I woke up to the sound of the door'),ix('Then it went out'),.16),('drone',ix('And then we saw him'),ix('Then it went out'),.16),('heart',ix('The comb was in his hand'),ix('And the hair wrapped'),.22),('water',ix('Then she came up'),ix('Everything stopped'),.2),
 ('winter',ix('The men from the village'),ix('Nobody would have believed'),.1),('drip',ix('That was thirty-three'),ix('One for one. The lake'),.12),('winter',ix('This January I went back'),ix('I haven\'t slept since'),.14),('heart',ix('I knelt down and knocked'),ix('my hair is wet'),.2),('winter',ix('Have you ever found'),len(L)-1,.1)]
for f,a,b,v in B:bed(f,a,b,v)
flt.append(''.join(vl)+f'amix=inputs={len(vl)}:normalize=0,asplit=2[voice][vsc]')
flt.append(''.join(ml)+f'amix=inputs={len(ml)}:normalize=0[mus]')
flt.append('[mus][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500:makeup=1[mduck]')
flt.append(''.join(sl)+f'amix=inputs={len(sl)}:normalize=0[sfx]')
flt.append(f'[voice][mduck][sfx]amix=inputs=3:normalize=0,atrim=0:{T:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
open('mix_filter.txt','w').write(';\n'.join(flt))
subprocess.run(['ffmpeg','-loglevel','error','-y']+inp+['-filter_complex_script','mix_filter.txt','-map','[out]','-ar','48000','-ac','2','mix_full.wav'],check=True);print('ok',idx,'inputs')
