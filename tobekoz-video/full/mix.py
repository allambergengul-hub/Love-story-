import json,subprocess
d=json.load(open('timeline.json'));T=d['T'];lt=d['lt']+[T]
inp=[];flt=[];vl=[];ml=[];sl=[];idx=0
def add(path,loop=False):
  global idx
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);idx+=1;return idx-1
ms=lambda t:int(max(t,0)*1000)
for (i,vs,spk) in d['voice']:
  k=add(f'tts/{i:03d}.mp3')
  e={'N':',asetrate=48000*0.97,aresample=48000,atempo=1.031','B':',asetrate=48000*0.95,aresample=48000,atempo=1.053',
   'D':',highpass=f=300,lowpass=f=3400,volume=1.3','R':',highpass=f=400,lowpass=f=3000,volume=1.3'}.get(spk,'')
  flt.append(f'[{k}]aresample=48000{e},adelay={ms(vs)}|{ms(vs)}[v{k}]');vl.append(f'[v{k}]')
VOL={'intro':.5,'legend':.42,'story':.34,'story2':.34,'dread':.42,'night':.4,'tension':.44,'tension2':.44,'climax0':.46,'climax':.58,'needle':.42,'ending':.42,'ending2':.44,'outro':.4}
cues=d['cues']
for n,(c,t0) in enumerate(cues):
  t1=cues[n+1][1] if n+1<len(cues) else T
  L=t1-t0+2.0;k=add(f'music/{c}.mp3',loop=True);fi=0.3 if c in('intro','climax') else 1.5
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d={fi},afade=t=out:st={L-2.5:.2f}:d=2.5,volume={VOL[c]*0.72:.3f},adelay={ms(t0)}|{ms(t0)}[m{k}]');ml.append(f'[m{k}]')
SV={'rumble':.9,'drip':.7,'hum':.5,'knock':.9,'wind':.7,'whirl':.8,'wedding':.5,'gallop':.6,'bark':.6,'whoosh':.8,'birds':.5,'crickets':.5,'knock':1.0,'ting':.7,'crack':.9,'drip':.8,'water':.6,'scrape':.6,'hit':.6,'hit2':.75,'low':.8,'scare':1.0,'breath':.9,'scream':.8,'heart':.7,'whisper':.6,'crow':.9,'match':1.0,'fire':.8,'door':.8,'creak':.7,'flicker':.6}
for (name,t,v) in d['sfx']:
  k=add(f'sfx/{name}.mp3');flt.append(f'[{k}]aresample=48000,volume={SV.get(name,.8)*v},adelay={ms(t)}|{ms(t)}[s{k}]');sl.append(f'[s{k}]')
def bed(f,a,b,v):
  t0=lt[a];t1=lt[b+1];L=t1-t0;k=add(f'sfx/{f}.mp3',loop=True)
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d=1.5,afade=t=out:st={max(L-1.5,0):.2f}:d=1.5,volume={v},adelay={ms(t0)}|{ms(t0)}[a{k}]');sl.append(f'[a{k}]')
import sys;sys.path.insert(0,'.');from lines import L
def ix(t):return next(i for i,l in enumerate(L) if t in l[1])
B=[('drone',0,7,.14),('drip',0,7,.12),('heart',3,7,.18),('room',8,14,.06),
 ('hum',ix('In the autumn of 1979'),ix('he put down two pieces'),.08),('village',ix('In the autumn of 1979'),ix('Our mine stood at the edge'),.08),
 ('hum',ix('In November we started'),ix('the mine started to change'),.1),('drip',ix('It was a cave. Round'),ix('the mine started to change'),.12),('drone',ix('We are standing on his head'),ix('the mine started to change'),.1),
 ('drip',ix('First, the bread'),ix('Bakhyt-aga went to the director'),.1),('drone',ix('Then the knocking'),ix('Bakhyt-aga went to the director'),.12),
 ('hum',ix('On the twelfth of December'),ix('He pulled the first plank'),.1),('rumble',ix('He pulled the first plank'),ix('A wall of stone'),.2),
 ('drip',ix('Four of us were alive'),ix('He didn\'t scream'),.12),('drone',ix('The air was better in the cave'),ix('He didn\'t scream'),.14),('heart',ix('The circle moved'),ix('He didn\'t scream'),.2),
 ('drip',ix('We sat in the dark for three days'),ix('And mine.'),.14),('breath',ix('Every few hours we heard him'),ix('Every few hours we heard him'),.15),
 ('drone',ix('He kissed my forehead'),ix('And the light went out.'),.14),('heart',ix('We dug.'),ix('And the light went out.'),.24),
 ('room',ix('The newspaper wrote'),ix('I told every one of them'),.06),('winter',ix('Kanat left the mine'),ix('I told every one of them'),.1),
 ('night',ix('My oldest grandson'),ix('He stopped laughing'),.1),('drone',ix('At the thirty-fifth second the black'),ix('He stopped laughing'),.14),('drip',ix('Did your grandparents tell you'),len(L)-1,.08)]
for f,a,b,v in B:bed(f,a,b,v)
flt.append(''.join(vl)+f'amix=inputs={len(vl)}:normalize=0,asplit=2[voice][vsc]')
flt.append(''.join(ml)+f'amix=inputs={len(ml)}:normalize=0[mus]')
flt.append('[mus][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500:makeup=1[mduck]')
flt.append(''.join(sl)+f'amix=inputs={len(sl)}:normalize=0[sfx]')
flt.append(f'[voice][mduck][sfx]amix=inputs=3:normalize=0,atrim=0:{T:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
open('mix_filter.txt','w').write(';\n'.join(flt))
subprocess.run(['ffmpeg','-loglevel','error','-y']+inp+['-filter_complex_script','mix_filter.txt','-map','[out]','-ar','48000','-ac','2','mix_full.wav'],check=True);print('ok',idx,'inputs')
