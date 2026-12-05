import json,re,subprocess,sys
sys.path.insert(0,'.')
from lines import L
from tags import tagged

def dur(f):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode())
WORLD={1:[(1180,792,520)],14:[(1000,830,700)],10:[(960,610,900)],22:[(230,690,700)]}
NIGHT={1,4,5,6,13,14}
HARD=set(range(1,8))|set(range(84,108))
moves=[[1.0,1.08,0,0,50,50],[1.08,1.0,0,0,50,50],[1.1,1.1,40,-40,50,50],[1.1,1.1,-40,40,50,50],[1.0,1.07,0,0,50,40]]
shots=[];subs=[];voice=[];sfx=[];cues=[];amb=[]
t=0.0
def clean(s):return re.sub(r'\[[^\]]*\]\s*','',s).strip()
def br(h,plain):
  if len(plain)<=52:return h
  # break near middle at a space (on plain text positions)
  mid=len(plain)//2;cands=[m.start() for m in re.finditer(' ',plain)]
  k=min(cands,key=lambda c:abs(c-mid));word_before=plain[:k].split(' ')[-1]
  # insert <br> after k-th space in html (count spaces)
  n=plain[:k].count(' ');parts=h.split(' ')
  return ' '.join(parts[:n+1])+'<br>'+' '.join(parts[n+1:])
def hl(text,words):
  h=text
  for w in words or []:h=h.replace(w,'<b>'+w+'</b>',1)
  return h
for i,(spk,text,shot,ex) in enumerate(L):
  s,vb,par=shot.split('|')
  s=int(s);vb=vb or '0,0,1920,1080'
  vx,vy,vw,vh=[float(a) for a in vb.split(',')]
  if 'cue' in ex:cues.append((ex['cue'],t))
  if spk=='TITLE':
    d=ex['dur'];shots.append(dict(i=i,s=s,vb=vb,par=par,t0=t,t1=t+d,title=1,m=[1.07,1.0,0,0,50,50]))
    sfx.append(('hit',t+0.2,0.8));t+=d;continue
  lead=ex.get('lead',0.25);a=f'tts3/{i:03d}';d=dur(a+'.mp3')
  al=json.load(open(a+'.json'));chars=''.join(al['characters']);st=al['character_start_times_seconds'];en=al['character_end_times_seconds']
  # speech bounds (ignore tags)
  idx=[k for k,c in enumerate(chars)]
  p=ex.get('p',0.35)
  vs=t+lead;voice.append((i,vs,ex.get('echo',0)))
  # trailing silence trim: use alignment last char end
  speech_end=en[-1] if en else d
  t1=vs+max(speech_end,0.6)+p
  # subtitles: split long text into chunks by sentence punctuation
  plain=text
  chunks=[c.strip() for c in re.split(r'(?<=[.!?:])\s+',plain) if c.strip()]
  # merge tiny chunks
  merged=[]
  for c in chunks:
    if merged and (len(merged[-1])<22 or len(c)<14) and len(merged[-1])+len(c)<70:merged[-1]+=' '+c
    else:merged.append(c)
  pos=0;cs=[]
  for c in merged:
    key=c[:12].replace('…','')
    k=chars.find(key.strip(),pos)
    if k<0:k=pos
    cs.append((c,st[min(k,len(st)-1)] if st else 0));pos=k+1
  for j,(c,cst) in enumerate(cs):
    s0=vs+cst-0.05 if j else vs-0.05
    e0=vs+cs[j+1][1]-0.08 if j+1<len(cs) else vs+speech_end+0.35
    h=br(hl(c,ex.get('hl')),c)
    if spk in 'GZAK':h={'G':'<i>Grandmother:</i> ','Z':'<i>Her:</i> ','A':'<i>Arman:</i> ','K':'<i>Grandson:</i> '}[spk]+h
    subs.append(dict(s=round(s0,3),e=round(e0,3),h=h))
  m=moves[i%len(moves)] if (t1-t)>1.6 else [1.0,1.04,0,0,50,50]
  sh=dict(i=i,s=s,vb=vb,par=par,t0=t,t1=t1,m=m,spk=spk)
  if ex.get('shake'):sh['shake']=1
  if i not in HARD and i>0:sh['xf']=0.35
  if i==0:sh['fadeIn']=1.6
  pd=dict(kv.split('=') for kv in par.split('&') if kv)
  f=float(pd.get('f',1))
  gl=[]
  for (wx,wy,R) in WORLD.get(s,[]):
    k=1920/vw;inten=f if s==14 else 1
    if inten>0.02:gl.append([round((wx-vx)*k,1),round((wy-vy)*k,1),round(R*k*(0.4+0.6*inten),1),round(0.45*inten+0.1,2)])
  if s in (15,16,24,17):gl.append([480,1000,1700,0.25])
  sh['glows']=gl
  if s in (1,14) and f>0.3:
    k=1920/vw;wx,wy,_=WORLD[s][0];sh['emb']=[round((wx-vx)*k,1),round((wy-vy)*k-20*k,1),round(4*k**0.5,1),round(230*k**0.6,1)]
  if s in NIGHT and vw>700:sh['mist']=1
  for name in ([ex['sfx']] if 'sfx' in ex else []):sfx.append((name,vs+(0.0 if name in('claw','step','whoosh','hit2') else 0.1),1.0))
  shots.append(sh);t=t1
shots[-1]['fadeOut']=3.0;shots[-1]['t1']+=1.0;T=shots[-1]['t1']
# fade to black before & after the title is handled in anim
json.dump(dict(shots=shots,subs=subs,voice=voice,sfx=sfx,cues=cues,T=T),open('timeline.json','w'),indent=0)
open('shots.js','w').write('window.SHOTS='+json.dumps(shots)+';window.SUBS='+json.dumps(subs)+';')
print('total',round(T,1),'s  shots',len(shots),'subs',len(subs))
for c,ct in cues:print(c,round(ct,1))
