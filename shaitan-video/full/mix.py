import json,subprocess
d=json.load(open('timeline.json'));T=d['T'];lt=d['lt']+[T]
inp=[];flt=[];vl=[];ml=[];sl=[];idx=0
def add(path,loop=False):
  global idx
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);idx+=1;return idx-1
ms=lambda t:int(max(t,0)*1000)
for (i,vs,spk) in d['voice']:
  k=add(f'tts/{i:03d}.mp3')
  e={'B':',asetrate=48000*1.08,aresample=48000,atempo=0.926','S':',asetrate=48000*1.12,aresample=48000,atempo=0.893','G':',asetrate=48000*0.93,aresample=48000,atempo=1.075',
   'X':',asetrate=48000*0.74,aresample=48000,atempo=1.25,aecho=0.8:0.7:90|220:0.45|0.3,volume=1.5','P':',asetrate=48000*0.8,aresample=48000,atempo=1.25,aecho=0.8:0.75:70|180|340:0.5|0.35|0.2,flanger=delay=3:depth=4:speed=0.4,volume=1.4','K':',asetrate=48000*1.16,aresample=48000,atempo=0.862'}.get(spk,'')
  flt.append(f'[{k}]aresample=48000{e},adelay={ms(vs)}|{ms(vs)}[v{k}]');vl.append(f'[v{k}]')
VOL={'intro':.5,'legend':.42,'story':.34,'story2':.34,'dread':.42,'night':.4,'tension':.44,'tension2':.44,'climax0':.46,'climax':.58,'needle':.42,'ending':.42,'ending2':.44,'outro':.4}
cues=d['cues']
for n,(c,t0) in enumerate(cues):
  t1=cues[n+1][1] if n+1<len(cues) else T
  L=t1-t0+2.0;k=add(f'music/{c}.mp3',loop=True);fi=0.3 if c in('intro','climax') else 1.5
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d={fi},afade=t=out:st={L-2.5:.2f}:d=2.5,volume={VOL[c]*0.72:.3f},adelay={ms(t0)}|{ms(t0)}[m{k}]');ml.append(f'[m{k}]')
SV={'wind':.7,'whirl':.8,'wedding':.5,'gallop':.6,'bark':.6,'whoosh':.8,'birds':.5,'crickets':.5,'knock':1.0,'ting':.7,'crack':.9,'drip':.8,'water':.6,'scrape':.6,'hit':.6,'hit2':.75,'low':.8,'scare':1.0,'breath':.9,'scream':.8,'heart':.7,'whisper':.6,'crow':.9,'match':1.0,'fire':.8,'door':.8,'creak':.7,'flicker':.6}
for (name,t,v) in d['sfx']:
  k=add(f'sfx/{name}.mp3');flt.append(f'[{k}]aresample=48000,volume={SV.get(name,.8)*v},adelay={ms(t)}|{ms(t)}[s{k}]');sl.append(f'[s{k}]')
def bed(f,a,b,v):
  t0=lt[a];t1=lt[b+1];L=t1-t0;k=add(f'sfx/{f}.mp3',loop=True)
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d=1.5,afade=t=out:st={max(L-1.5,0):.2f}:d=1.5,volume={v},adelay={ms(t0)}|{ms(t0)}[a{k}]');sl.append(f'[a{k}]')
import sys;sys.path.insert(0,'.');from lines import L
def ix(t):return next(i for i,l in enumerate(L) if t in l[1])
B=[('wind',0,7,.12),('heart',4,7,.2),('wind',8,14,.08),('birds',ix('Every summer my parents'),ix('I slept with it under my pillow'),.12),('crickets',ix('Every summer my parents'),ix('I slept with it under my pillow'),.06),
 ('birds',ix('It was a hot, still afternoon'),ix('Then the grass began'),.12),('whirl',ix('And then it rose up'),ix('And I threw my grandfather'),.2),('wedding',ix('The strangest thing was the sound'),ix('And I threw my grandfather'),.12),
 ('crickets',ix('When Azhe heard what'),ix('And then we heard a horse'),.08),('fire',ix('That evening she made a fire'),ix('And then we heard a horse'),.12),('wind',ix('A rider was coming down'),ix('Only a circle of burnt grass'),.08),('drone',ix('He stopped in front of our yurt'),ix('They were on backwards'),.14),
 ('wind',ix('After that, the camp'),ix('Not for fifty'),.1),('wedding',ix('there was music. Dombras'),ix('Not for fifty'),.22),('fire',ix('And then Asel started'),ix('In the morning she remembered'),.08),('drone',ix('And then Asel started'),ix('In the morning she remembered'),.14),('whisper',ix('The boy cut our bride'),ix('The boy cut our bride'),.2),
 ('fire',ix('Azhe didn\'t sleep at all'),ix('The seventh night came'),.1),('crickets',ix('She poured a circle of salt'),ix('The seventh night came'),.06),('whirl',ix('the wind began to rise'),ix('But it was my fault'),.3),('wedding',ix('It grew and grew'),ix('But it was my fault'),.16),
 ('wedding',ix('Inside, it was quiet'),ix('So I closed my eyes'),.3),('fire',ix('Inside, it was quiet'),ix('The music stopped'),.12),('heart',ix('And there, on his belt'),ix('BISMILLAH'),.24),('whirl',ix('I grabbed Asel and pulled'),ix('You cut my bride twice'),.3),
 ('birds',ix('When the sun came up'),ix('That was my second mistake'),.08),('day',ix('That was thirty-seven'),ix('And my daughter, in the back seat'),.08),('whirl',ix('a whirlwind crossed the road'),ix('And my daughter, in the back seat'),.12),
 ('night',ix('That night, in the hotel'),ix('Pointing the wrong way'),.12),('wedding',ix('Dana turns ten'),ix('Dana turns ten'),.22),('wind',ix('Did your grandparents have rules'),len(L)-1,.08)]
for f,a,b,v in B:bed(f,a,b,v)
flt.append(''.join(vl)+f'amix=inputs={len(vl)}:normalize=0,asplit=2[voice][vsc]')
flt.append(''.join(ml)+f'amix=inputs={len(ml)}:normalize=0[mus]')
flt.append('[mus][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500:makeup=1[mduck]')
flt.append(''.join(sl)+f'amix=inputs={len(sl)}:normalize=0[sfx]')
flt.append(f'[voice][mduck][sfx]amix=inputs=3:normalize=0,atrim=0:{T:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
open('mix_filter.txt','w').write(';\n'.join(flt))
subprocess.run(['ffmpeg','-loglevel','error','-y']+inp+['-filter_complex_script','mix_filter.txt','-map','[out]','-ar','48000','-ac','2','mix_full.wav'],check=True);print('ok',idx,'inputs')
