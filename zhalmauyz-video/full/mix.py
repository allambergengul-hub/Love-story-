import json,subprocess
d=json.load(open('timeline.json'));T=d['T'];lt=d['lt']+[T]
inp=[];flt=[];vl=[];ml=[];sl=[];idx=0
def add(path,loop=False):
  global idx
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);idx+=1;return idx-1
ms=lambda t:int(max(t,0)*1000)
for (i,vs,spk) in d['voice']:
  k=add(f'tts/{i:03d}.mp3')
  e=',asetrate=48000*0.86,aresample=48000,atempo=1.163,aecho=0.8:0.6:90|210:0.45|0.28,volume=1.25' if spk=='ZZ' else (',aecho=0.8:0.4:70:0.2' if spk=='Z' else '')
  flt.append(f'[{k}]aresample=48000{e},adelay={ms(vs)}|{ms(vs)}[v{k}]');vl.append(f'[v{k}]')
VOL={'intro':.5,'legend':.42,'story':.36,'dread':.42,'night':.4,'tension':.46,'climax':.58,'needle':.42,'ending':.44,'outro':.4}
cues=d['cues']
for n,(c,t0) in enumerate(cues):
  t1=cues[n+1][1] if n+1<len(cues) else T
  L=t1-t0+2.0;k=add(f'music/{c}.mp3',loop=True);fi=0.3 if c in('intro','climax') else 1.5
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d={fi},afade=t=out:st={L-2.5:.2f}:d=2.5,volume={VOL[c]*0.72:.3f},adelay={ms(t0)}|{ms(t0)}[m{k}]');ml.append(f'[m{k}]')
SV={'hit':.6,'hit2':.75,'drip':1.0,'low':.8,'metal':.7,'ting':.8,'crawl':.8,'scare':1.0,'breath':.8,'scream':.7,'crack':.8,'rumble':.8,'water':.7,'drink':.9,'scrape':.9,'door2':.9,'hum':.6}
for (name,t,v) in d['sfx']:
  k=add(f'sfx/{name}.mp3');flt.append(f'[{k}]aresample=48000,volume={SV.get(name,.8)*v},adelay={ms(t)}|{ms(t)}[s{k}]');sl.append(f'[s{k}]')
def bed(f,a,b,v):
  t0=lt[a];t1=lt[b+1];L=t1-t0;k=add(f'sfx/{f}.mp3',loop=True)
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d=1.5,afade=t=out:st={max(L-1.5,0):.2f}:d=1.5,volume={v},adelay={ms(t0)}|{ms(t0)}[a{k}]');sl.append(f'[a{k}]')
bed('winter',0,6,.18);bed('drone',3,6,.15);bed('winter',8,22,.1);bed('fire',23,31,.12);bed('winter',32,34,.14)
bed('blizzard',35,40,.3);bed('blizzard',41,43,.12);bed('fire',44,62,.14);bed('heart',52,64,.28);bed('drone',54,64,.2);bed('whisper',55,58,.15)
bed('blizzard',65,79,.22);bed('heart',65,82,.25);bed('drone',80,82,.2);bed('winter',83,86,.12);bed('fire',87,88,.1)
bed('winter',90,93,.12);bed('drone',94,98,.2);bed('whisper',96,98,.14);bed('winter',103,103,.15)
flt.append(''.join(vl)+f'amix=inputs={len(vl)}:normalize=0,asplit=2[voice][vsc]')
flt.append(''.join(ml)+f'amix=inputs={len(ml)}:normalize=0[mus]')
flt.append('[mus][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500:makeup=1[mduck]')
flt.append(''.join(sl)+f'amix=inputs={len(sl)}:normalize=0[sfx]')
flt.append(f'[voice][mduck][sfx]amix=inputs=3:normalize=0,atrim=0:{T:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
open('mix_filter.txt','w').write(';\n'.join(flt))
subprocess.run(['ffmpeg','-loglevel','error','-y']+inp+['-filter_complex_script','mix_filter.txt','-map','[out]','-ar','48000','-ac','2','mix_full.wav'],check=True);print('ok',idx,'inputs')
