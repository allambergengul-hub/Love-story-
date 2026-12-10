import json,subprocess
d=json.load(open('timeline.json'));T=d['T'];lt=d['lt']+[T]
inp=[];flt=[];vl=[];ml=[];sl=[];idx=0
def add(path,loop=False):
  global idx
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);idx+=1;return idx-1
ms=lambda t:int(max(t,0)*1000)
for (i,vs,spk) in d['voice']:
  k=add(f'tts/{i:03d}.mp3')
  e={'O':',asetrate=48000*0.78,aresample=48000,atempo=1.25,aecho=0.8:0.6:90|210:0.45|0.28,volume=1.4','OA':',asetrate=48000*0.94,aresample=48000,atempo=1.06,aecho=0.8:0.7:160|340:0.5|0.3,volume=1.1'}.get(spk,'')
  flt.append(f'[{k}]aresample=48000{e},adelay={ms(vs)}|{ms(vs)}[v{k}]');vl.append(f'[v{k}]')
VOL={'intro':.5,'legend':.42,'story':.36,'dread':.42,'night':.4,'tension':.46,'climax':.58,'needle':.42,'ending':.44,'outro':.4}
cues=d['cues']
for n,(c,t0) in enumerate(cues):
  t1=cues[n+1][1] if n+1<len(cues) else T
  L=t1-t0+2.0;k=add(f'music/{c}.mp3',loop=True);fi=0.3 if c in('intro','climax') else 1.5
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d={fi},afade=t=out:st={L-2.5:.2f}:d=2.5,volume={VOL[c]*0.72:.3f},adelay={ms(t0)}|{ms(t0)}[m{k}]');ml.append(f'[m{k}]')
SV={'hit':.6,'hit2':.75,'low':.8,'scare':1.0,'breath':.9,'howl':.6,'thud':1.0,'scream':.8,'rumble':.8,'roll':.7,'stove':.8,'dig':.6,'heart':.7,'whisper':.6}
for (name,t,v) in d['sfx']:
  k=add(f'sfx/{name}.mp3');flt.append(f'[{k}]aresample=48000,volume={SV.get(name,.8)*v},adelay={ms(t)}|{ms(t)}[s{k}]');sl.append(f'[s{k}]')
def bed(f,a,b,v):
  t0=lt[a];t1=lt[b+1];L=t1-t0;k=add(f'sfx/{f}.mp3',loop=True)
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d=1.5,afade=t=out:st={max(L-1.5,0):.2f}:d=1.5,volume={v},adelay={ms(t0)}|{ms(t0)}[a{k}]');sl.append(f'[a{k}]')
import sys;sys.path.insert(0,'.');from lines import L
def ix(t):return next(i for i,l in enumerate(L) if t in l[1])
B=[('graves',0,4,.2),('heart',0,4,.25),('whisper',2,4,.14),('drone',6,9,.16),('day',ix('This is how it happened'),ix('Nothing in the world'),.12),('room',ix('Then, in October'),ix('It is not the dead'),.1),
 ('night',ix('every dog in the village'),ix('rolled under my sister'),.18),('drone',ix('Something was rolling'),ix('rolled under my sister'),.16),('room',ix("Aruzhan didn't come"),ix('This is not an illness'),.12),('heart',ix('I had a dream'),ix('two small blue marks'),.22),
 ('night',ix('That evening she took me'),ix('we walked to the cemetery'),.14),('graves',ix("Kosbay's grave was"),ix('And the ground screamed'),.2),('heart',ix('And then I found it'),ix('I lifted the stake'),.26),
 ('whisper',ix("Why did you leave me"),ix('Turn around. Look at me'),.16),('drone',ix('BOY. PUT'),ix('very, very quiet'),.2),('day',ix('the sun was coming up'),ix('She never told her'),.12),
 ('day',ix('Three days later'),ix('From the inside'),.07),('drone',ix('was scratched'),ix('From the inside'),.18),('day',ix('Thirty years have passed'),ix('So they threw it away'),.07),('night',ix('howled until morning'),ix('calls you from behind'),.16),('drone',ix('howled until morning'),ix('calls you from behind'),.2),('night',ix('Did your grandparents'),len(L)-1,.12)]
for f,a,b,v in B:bed(f,a,b,v)
flt.append(''.join(vl)+f'amix=inputs={len(vl)}:normalize=0,asplit=2[voice][vsc]')
flt.append(''.join(ml)+f'amix=inputs={len(ml)}:normalize=0[mus]')
flt.append('[mus][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500:makeup=1[mduck]')
flt.append(''.join(sl)+f'amix=inputs={len(sl)}:normalize=0[sfx]')
flt.append(f'[voice][mduck][sfx]amix=inputs=3:normalize=0,atrim=0:{T:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
open('mix_filter.txt','w').write(';\n'.join(flt))
subprocess.run(['ffmpeg','-loglevel','error','-y']+inp+['-filter_complex_script','mix_filter.txt','-map','[out]','-ar','48000','-ac','2','mix_full.wav'],check=True);print('ok',idx,'inputs')
