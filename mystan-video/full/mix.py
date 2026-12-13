import json,subprocess
d=json.load(open('timeline.json'));T=d['T'];lt=d['lt']+[T]
inp=[];flt=[];vl=[];ml=[];sl=[];idx=0
def add(path,loop=False):
  global idx
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);idx+=1;return idx-1
ms=lambda t:int(max(t,0)*1000)
for (i,vs,spk) in d['voice']:
  k=add(f'tts/{i:03d}.mp3')
  e={'WW':',asetrate=48000*0.72,aresample=48000,atempo=1.389,aecho=0.8:0.6:90|210:0.45|0.28,volume=1.5','W':',asetrate=48000*0.9,aresample=48000,atempo=1.111,aecho=0.8:0.7:120|260:0.35|0.2,volume=1.1',
   'S':',asetrate=48000*1.1,aresample=48000,atempo=0.909','K':',asetrate=48000*1.12,aresample=48000,atempo=0.893','D':',asetrate=48000*1.16,aresample=48000,atempo=0.862','G':',asetrate=48000*0.93,aresample=48000,atempo=1.075'}.get(spk,'')
  flt.append(f'[{k}]aresample=48000{e},adelay={ms(vs)}|{ms(vs)}[v{k}]');vl.append(f'[v{k}]')
VOL={'intro':.5,'legend':.42,'story':.34,'story2':.34,'dread':.42,'night':.4,'tension':.44,'tension2':.44,'climax0':.46,'climax':.58,'needle':.42,'ending':.42,'ending2':.44,'outro':.4}
cues=d['cues']
for n,(c,t0) in enumerate(cues):
  t1=cues[n+1][1] if n+1<len(cues) else T
  L=t1-t0+2.0;k=add(f'music/{c}.mp3',loop=True);fi=0.3 if c in('intro','climax') else 1.5
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d={fi},afade=t=out:st={L-2.5:.2f}:d=2.5,volume={VOL[c]*0.72:.3f},adelay={ms(t0)}|{ms(t0)}[m{k}]');ml.append(f'[m{k}]')
SV={'hit':.6,'hit2':.75,'low':.8,'scare':1.0,'breath':.9,'scream':.8,'heart':.7,'whisper':.6,'crow':.9,'match':1.0,'fire':.8,'door':.8,'creak':.7,'flicker':.6}
for (name,t,v) in d['sfx']:
  k=add(f'sfx/{name}.mp3');flt.append(f'[{k}]aresample=48000,volume={SV.get(name,.8)*v},adelay={ms(t)}|{ms(t)}[s{k}]');sl.append(f'[s{k}]')
def bed(f,a,b,v):
  t0=lt[a];t1=lt[b+1];L=t1-t0;k=add(f'sfx/{f}.mp3',loop=True)
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d=1.5,afade=t=out:st={max(L-1.5,0):.2f}:d=1.5,volume={v},adelay={ms(t0)}|{ms(t0)}[a{k}]');sl.append(f'[a{k}]')
import sys;sys.path.insert(0,'.');from lines import L
def ix(t):return next(i for i,l in enumerate(L) if t in l[1])
B=[('hum',0,6,.12),('fire',0,6,.25),('wind',8,15,.1),('village',ix('I was ten. We lived'),ix("That was the last time I heard"),.1),('reeds',ix('I was ten. We lived'),ix('My father worked'),.12),
 ('night',ix("That night I couldn't sleep"),ix("he didn't come back"),.16),('drone',ix('I looked out. And it was Marat'),ix('Towards her house'),.14),
 ('reeds',ix('The whole village searched'),ix('Nothing. No body'),.14),('day',ix('The militia said'),ix('And that same week'),.08),('night',ix('And that same week'),ix('By August'),.14),
 ('room',ix('I told my mother about the hair'),ix('she put a knife'),.1),('fire',ix('There was only one person'),ix('Keep it on your head'),.12),
 ('night',ix('I waited until my mother'),ix('I went inside.'),.16),('fire',ix('It smelled of wet wool'),ix('And then the spindle stopped'),.22),('heart',ix('I could hear them'),ix('And then the spindle stopped'),.18),('whisper',ix('I could hear them'),ix('The old woman was sitting by'),.12),
 ('drone',ix('PUT. IT. BACK'),ix('Then everything was quiet'),.18),('fire',ix('And I struck a match'),ix('Then everything was quiet'),.4),
 ('reeds',ix('At dawn, the shepherds'),ix('I laughed until I cried'),.14),('wind',ix('The old house burned'),ix('They never found her body'),.12),
 ('room',ix('I live in Almaty now'),ix('Of course, Papa'),.08),('drone',ix("Last night at two"),ix('bring matches'),.18),('heart',ix('She was standing in the hallway'),ix('bring matches'),.2),('night',ix('Did your grandmother ever'),len(L)-1,.12)]
for f,a,b,v in B:bed(f,a,b,v)
flt.append(''.join(vl)+f'amix=inputs={len(vl)}:normalize=0,asplit=2[voice][vsc]')
flt.append(''.join(ml)+f'amix=inputs={len(ml)}:normalize=0[mus]')
flt.append('[mus][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500:makeup=1[mduck]')
flt.append(''.join(sl)+f'amix=inputs={len(sl)}:normalize=0[sfx]')
flt.append(f'[voice][mduck][sfx]amix=inputs=3:normalize=0,atrim=0:{T:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
open('mix_filter.txt','w').write(';\n'.join(flt))
subprocess.run(['ffmpeg','-loglevel','error','-y']+inp+['-filter_complex_script','mix_filter.txt','-map','[out]','-ar','48000','-ac','2','mix_full.wav'],check=True);print('ok',idx,'inputs')
