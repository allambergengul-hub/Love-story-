import json,subprocess
d=json.load(open('timeline.json'));T=d['T'];sh={s['i']:s for s in d['shots']}
inp=[];flt=[];vl=[];ml=[];sl=[]
def add(path,loop=False):
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);return len(inp_idx)
inp_idx=[]
def I(path,loop=False):
  inp.extend((['-stream_loop','-1'] if loop else [])+['-i',path]);inp_idx.append(path);return len(inp_idx)-1
ms=lambda t:int(max(t,0)*1000)
# voices
for (i,vs,echo) in d['voice']:
  k=I(f'tts3/{i:03d}.mp3');e=',aecho=0.8:0.6:140|280:0.45|0.25' if echo else ''
  flt.append(f'[{k}]aresample=48000,volume=1.0{e},adelay={ms(vs)}|{ms(vs)}[v{k}]');vl.append(f'[v{k}]')
# music cues
VOL={'intro':.55,'legend':.42,'story':.38,'dread':.45,'night':.42,'tension':.48,'climax':.6,'dawn':.42,'ending':.45,'outro':.4}
cues=d['cues']
for n,(c,t0) in enumerate(cues):
  t1=cues[n+1][1] if n+1<len(cues) else T
  L=t1-t0+2.0;k=I(f'music/{c}.mp3',loop=True)
  fi=0.3 if c in('intro','climax') else 1.5
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d={fi},afade=t=out:st={L-2.5:.2f}:d=2.5,volume={VOL[c]*0.72:.3f},adelay={ms(t0)}|{ms(t0)}[m{k}]');ml.append(f'[m{k}]')
# sfx
SV={'claw':1.0,'hit':.6,'hit2':.8,'gallop':.7,'drip':.8,'growl':.8,'hum':.55,'step':.9,'whoosh':.8,'fireburst':.9,'scream':.75,'bark':.75}
for (name,t,v) in d['sfx']:
  k=I(f'sfx/{name}.mp3');flt.append(f'[{k}]aresample=48000,volume={SV.get(name,.8)*v},adelay={ms(t)}|{ms(t)}[s{k}]');sl.append(f'[s{k}]')
# ambience beds: (file, from line, to line, vol)
def bed(f,a,b,v):
  t0=sh[a]['t0'];t1=sh[b]['t1'];L=t1-t0;k=I(f'sfx/{f}.mp3',loop=True)
  flt.append(f'[{k}]aresample=48000,atrim=0:{L:.2f},afade=t=in:d=1.5,afade=t=out:st={max(L-1.5,0):.2f}:d=1.5,volume={v},adelay={ms(t0)}|{ms(t0)}[a{k}]');sl.append(f'[a{k}]')
bed('wind',0,6,.25);bed('fire',0,4,.3);bed('wind',8,24,.18);bed('room',25,40,.12);bed('wind',41,51,.2)
bed('fire',52,105,.28);bed('crickets',52,56,.3);bed('wind',57,106,.2);bed('birds',108,117,.25);bed('room',118,122,.15);bed('wind',123,127,.2);bed('fire',128,130,.3)
flt.append(''.join(vl)+f'amix=inputs={len(vl)}:normalize=0,asplit=2[voice][vsc]')
flt.append(''.join(ml)+f'amix=inputs={len(ml)}:normalize=0[mus]')
flt.append('[mus][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500:makeup=1[mduck]')
flt.append(''.join(sl)+f'amix=inputs={len(sl)}:normalize=0[sfx]')
flt.append(f'[voice][mduck][sfx]amix=inputs=3:normalize=0,atrim=0:{T:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]')
open('mix_filter.txt','w').write(';\n'.join(flt))
cmd=['ffmpeg','-loglevel','error','-y']+inp+['-filter_complex_script','mix_filter.txt','-map','[out]','-ar','48000','-ac','2','mix_full.wav']
subprocess.run(cmd,check=True);print('ok',len(inp_idx),'inputs')
