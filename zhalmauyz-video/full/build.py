# Builds timeline.json / shots.js for Zhalmauyz: shots (2D or 3D), word-timed subtitles placed around the frame, audio events.
import json,re,subprocess,sys
sys.path.insert(0,'.')
from lines import L
def dur(f):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode())
def clean(s):return re.sub(r'\s+',' ',re.sub(r'\[[^\]]*\]\s*','',s)).strip()
VIEWHINT={'steppe':{'wide':'tr','storm':'tl','kids':'tr','light':'tl','back':'top','forest':'top','mountain':'bl','road':'tl'},
 'yurt':{'far':'tl','door':'tr','shadow':'tl','mid':'tl'},'inside':{'wide':'top','fire':'tl','kids':'tl','crone':'tr','wall':'br','door':'top','up':'bl'},
 'home':{'wide':'tr','door':'tl','inside':'top'},'river':{'wide':'top','bank':'bl','kids':'tr'}}
HINT2={60:'tl',61:'br',62:'bl',63:'top',64:'bl',65:'top',66:'tl',67:'bl',39:'br',0:'center',68:'center'}
MIRROR={'ctop':'ctop','cbot':'cbot','tl':'tr','tr':'tl','bl':'br','br':'bl','top':'bl','center':'center','left':'right','right':'left'}
def parse(x):
  if x.startswith('3:'):
    _,st,view,par=x.split(':');p=dict(kv.split('=') for kv in par.split('&') if kv)
    return dict(d3=dict(set=st,view=view,p=p),hint=VIEWHINT[st].get(view,'bl'),s=-1,vb='',par='')
  s,vb,par=x[2:].split('|');s=int(s)
  return dict(s=s,vb=vb or '0,0,1920,1080',par=par,hint=HINT2.get(s,'bl'))
moves=[[1.0,1.08,0,0,50,50],[1.08,1.0,0,0,50,50],[1.1,1.1,40,-40,50,50],[1.1,1.1,-40,40,50,50],[1.0,1.07,0,0,50,40],[1.0,1.1,0,0,50,55]]
def idx(txt):return next(i for i,l in enumerate(L) if txt in l[1])
HARD=set(range(idx('I know you are awake'),idx('the sun came up')+1))|set(range(0,7))
shots=[];subs=[];voice=[];sfx=[];cues=[];lt=[]
t=0.0;n=0
def addshot(i,x,t0,t1,extra):
  global n
  sh=parse(x);d=t1-t0
  sh.update(i=n,line=i,t0=round(t0,3),t1=round(t1,3),m=moves[n%len(moves)] if d>1.6 else [1.0,1.04,0,0,50,50])
  if 'd3' in sh:sh['d3'].update(k=.14 if d>1.6 else .05,dx=[0,.35,-.35][n%3],rev=1 if n%4==3 else 0)
  sh.update(extra);shots.append(sh);n+=1;return sh
for i,(spk,text,shot,ex) in enumerate(L):
  lt.append(t)
  if 'cue' in ex:cues.append((ex['cue'],t))
  if spk in('TITLE','BLACK'):
    d=ex['dur'];addshot(i,shot,t,t+d,{'title':1} if spk=='TITLE' else {})
    if 'sfx' in ex:sfx.append((ex['sfx'],t+0.2,0.9))
    t+=d;continue
  lead=ex.get('lead',0.25);a=f'tts/{i:03d}';al=json.load(open(a+'.json'))
  chars=''.join(al['characters']);st=al['character_start_times_seconds'];en=al['character_end_times_seconds']
  vs=t+lead;voice.append((i,vs,spk))
  ke=max([k for k,c in enumerate(chars) if c.strip()] or [0]);speech_end=en[ke]
  t1=vs+max(speech_end,0.6)+ex.get('p',0.35)
  plain=clean(text)
  # sub-shots
  parts=shot if isinstance(shot,list) else [(None,shot)]
  times=[t];pos=0
  for anc,_ in parts[1:]:
    k=chars.find(anc,pos)
    if k<0:print('ANCHOR MISSING',i,anc);k=pos
    times.append(vs+st[k]-0.08);pos=k+1
  times.append(t1);made=[]
  for j,(anc,x) in enumerate(parts):
    e={}
    if j==0:
      if i not in HARD and i>0:e['xf']=0.35
      if ex.get('shake'):e['shake']=1
    else:e['xf']=0.0 if i in HARD else 0.22
    made.append(addshot(i,x,times[j],times[j+1],e))
  # subtitles: chunks by sentence, every word timed
  chunks=[c.strip() for c in re.split(r'(?<=[.!?…])\s+',plain) if c.strip()]
  merged=[]
  for c in chunks:
    if merged and (len(merged[-1])<16 or len(c)<10) and len(merged[-1])+len(c)<60:merged[-1]+=' '+c
    else:merged.append(c)
  pos=0;cs=[]
  for c in merged:
    ws=[];
    for w in c.split(' '):
      key=w.strip('…,.!?"\'').strip() or w
      k=chars.find(key,pos)
      if k<0:k=pos
      ws.append([w,round(vs+st[min(k,len(st)-1)],3)]);pos=k+len(key)
    cs.append(ws)
  hl=' '.join(ex.get('hl',[]))
  for j,ws in enumerate(cs):
    s0=ws[0][1]-0.12;e0=(cs[j+1][0][1]-0.1) if j+1<len(cs) else vs+speech_end+0.45
    sh=next((m for m in made if m['t0']<=ws[0][1]<m['t1']),made[-1])
    txt=' '.join(w for w,_ in ws);punch=len(txt)<=26 and (any(w.strip('.,!?…') in hl for w,_ in ws) or len(cs)==1 and len(txt)<=18)
    place=('cbot' if sh['hint'] in('tl','tr','top') else 'ctop') if punch else (sh['hint'] if j%2==0 else MIRROR[sh['hint']])
    words=[dict(w=w,t=tt,h=1 if w.strip('…,.!?') and w.strip('…,.!?') in hl.split() else 0) for w,tt in ws]
    lab={'Z':'The old woman','ZZ':'The old woman','G':'Grandmother','A':'Asel'}.get(spk)
    subs.append(dict(s=round(s0,3),e=round(e0,3),words=words,place=place,big=1 if punch else 0,lab=lab or '',rot=round(((i*7+j*3)%5-2)*.6,1)))
  for name in ([ex['sfx']] if 'sfx' in ex else []):sfx.append((name,vs+0.05,1.0))
  t=t1
shots[0]['fadeIn']=1.6
shots[-1]['fadeOut']=3.0;shots[-1]['t1']+=1.2;T=shots[-1]['t1']
# scare flashes
FL=[(idx('they turned toward the children'),1.2),(idx('sharpening her teeth'),2.2),(idx('ASEL!'),0.25),(idx('There are no yurts'),2.0)]
flashes=[]
for ln,off in FL:
  tt=lt[ln]+off;flashes.append(round(tt,3));sfx.append(('scare',tt-.03,1.0))
for nm,ln,off in [('breath',idx('I know you are awake'),0.0),('scrape',idx('Scrape. Scrape'),0.2),('hum',idx('began to hum'),1.5),('breath',idx('And an old woman, waving him in'),0.5)]:
  sfx.append((nm,lt[ln]+off,0.8))
json.dump(dict(shots=shots,subs=subs,voice=voice,sfx=sfx,cues=cues,T=T,lt=lt,flashes=flashes),open('timeline.json','w'),indent=0)
open('shots.js','w').write('window.SHOTS='+json.dumps(shots)+';window.SUBS='+json.dumps(subs)+';window.FLASH='+json.dumps(flashes)+';')
print('total',round(T,1),'s shots',len(shots),'3d',sum(1 for s in shots if 'd3' in s),'subs',len(subs))
for c,ct in cues:print(c,round(ct,1))
