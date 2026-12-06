import json,subprocess
d=json.load(open('timeline3.json'));T=d['T'];lt=d['lt']+[T]
inp=[];flt=[];vl=[];ml=[];sl=[]
def I(path,loop=False):
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);return len(inp)//2 if not loop else (len(inp)-2)//2
idx=0
def add(path,loop=False):
  global idx
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);idx+=1;return idx-1
ms=lambda t:int(max(t,0)*1000)
for (i,vs,echo) in d['voice']:
  k=add(f'tts/{i:03d}.mp3');e=',aecho=0.8:0.55:120|260:0.4|0.22' if echo else ''
  flt.append(f'[{k}]aresample=48000,volume=1.0{e},adelay={ms(vs)}|{ms(vs)}[v{k}]');vl.append(f'[v{k}]')
VOL={'intro':.5,'legend':.42,'story':.36,'dread':.42,'night':.4,'tension':.46,'climax':.58,'needle':.42,'ending':.44,'outro':.4}
cues=d['cues']
for n,(c,t0) in enumerate(cues):
  t1=cues[n+1][1] if n+1<len(cues) else T
  L=t1-t0+2.0;k=add(f'music/{c}.mp3',loop=True);fi=0.3 if c in('intro','climax') else 1.5
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d={fi},afade=t=out:st={L-2.5:.2f}:d=2.5,volume={VOL[c]*0.72:.3f},adelay={ms(t0)}|{ms(t0)}[m{k}]');ml.append(f'[m{k}]')
SV={'hit':.6,'hit2':.75,'drip':1.0,'low':.8,'metal':.7,'howl':.6,'knock':.9,'door':.8,'door2':.9,'creak':.8,'baby':.55,'ting':.8,'needle':.85,'crawl':.8,'scare':1.0,'flicker':.7,'breath':.8}
for (name,t,v) in d['sfx']:
  k=add(f'sfx/{name}.mp3');flt.append(f'[{k}]aresample=48000,volume={SV.get(name,.8)*v},adelay={ms(t)}|{ms(t)}[s{k}]');sl.append(f'[s{k}]')
def bed(f,a,b,v):
  t0=lt[a];t1=lt[b+1];L=t1-t0;k=add(f'sfx/{f}.mp3',loop=True)
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d=1.5,afade=t=out:st={max(L-1.5,0):.2f}:d=1.5,volume={v},adelay={ms(t0)}|{ms(t0)}[a{k}]');sl.append(f'[a{k}]')
bed('roomnew',0,10,.14);bed('reeds',12,18,.22);bed('room',19,33,.12);bed('village',34,47,.16);bed('night',48,57,.2);bed('reeds',48,50,.15)
bed('room',58,68,.14);bed('heart',69,95,.3);bed('drone',69,101,.22);bed('drone',119,124,.2);bed('whisper',78,82,.16);bed('whisper',123,124,.18);bed('drone',6,10,.15);bed('room',96,110,.1);bed('village',110,118,.1);bed('roomnew',119,124,.14);bed('night',126,130,.12)
flt.append(''.join(vl)+f'amix=inputs={len(vl)}:normalize=0,asplit=2[voice][vsc]')
flt.append(''.join(ml)+f'amix=inputs={len(ml)}:normalize=0[mus]')
flt.append('[mus][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500:makeup=1[mduck]')
flt.append(''.join(sl)+f'amix=inputs={len(sl)}:normalize=0[sfx]')
flt.append(f'[voice][mduck][sfx]amix=inputs=3:normalize=0,atrim=0:{T:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
open('mix3_filter.txt','w').write(';\n'.join(flt))
subprocess.run(['ffmpeg','-loglevel','error','-y']+inp+['-filter_complex_script','mix3_filter.txt','-map','[out]','-ar','48000','-ac','2','mix3_full.wav'],check=True);print('ok',idx,'inputs')
