# Builds timeline.json / shots.js for Zhalmauyz: shots (2D or 3D), word-timed subtitles placed around the frame, audio events.
import json,re,subprocess,sys
sys.path.insert(0,'.')
from lines import L
def dur(f):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode())
def clean(s):return re.sub(r'\s+',' ',re.sub(r'\[[^\]]*\]\s*','',s)).strip()
VIEWHINT={'village':{},'room':{},'graves':{},'well':{}}
HINT2={}
MIRROR={'ctop':'ctop','cbot':'cbot','tl':'tr','tr':'tl','bl':'br','br':'bl','top':'bl','center':'center','left':'right','right':'left'}
def parse(x):
  if x.startswith('3:'):
    _,st,view,par=x.split(':');p=dict(kv.split('=') for kv in par.split('&') if kv)
    return dict(d3=dict(set=st,view=view,p=p),hint=VIEWHINT[st].get(view,'bl'),s=-1,vb='',par='')
  s,vb,par=x[2:].split('|');s=int(s)
  return dict(s=s,vb=vb or '0,0,1920,1080',par=par,hint=HINT2.get(s,'bl'))
moves=[[1.0,1.08,0,0,50,50],[1.08,1.0,0,0,50,50],[1.1,1.1,40,-40,50,50],[1.1,1.1,-40,40,50,50],[1.0,1.07,0,0,50,40],[1.0,1.1,0,0,50,55]]
def idx(txt):return next(i for i,l in enumerate(L) if txt in l[1])
DANGER={'never','claws','copper.','waited','dark.','died','scratches.','scratches','scratches,','green','green.','bleeding.','smaller.','lied.','her','law.','yes.','baby.','born','yet.','papa?','closer.','seven','five.','three.','barked.','screamed','dragged','secret','don\'t','answer.','answer?','tink.','bare','feet.','wasn\'t'}
KEY={'arman','arman.','arman,','timur','timur.','armanov.','kulpash,','kulpash','aktös','aktös.','aigerim','aigerim\'s','ata','balam','zheztyrnak','itbay.','well','well,','fire','name','name.','name,','lamp','lamp.','forty','days','amulet','amulet.','saxaul','red','hill.','lullaby.','sunrise.','august.'}
HARD=set(range(idx('Seven steps.'),idx('Something very old')))|set(range(0,8))
shots=[];subs=[];voice=[];sfx=[];cues=[];lt=[]
t=0.0;n=0
def addshot(i,x,t0,t1,extra):
  global n
  sh=parse(x);d=t1-t0
  sh.update(i=n,line=i,t0=round(t0,3),t1=round(t1,3),m=moves[n%len(moves)] if d>1.6 else [1.0,1.04,0,0,50,50])
  if 'd3' in sh:sh['d3'].update(k=.14 if d>1.6 else .05,dx=[0,.35,-.35][n%3],rev=1 if n%4==3 else 0)
  sh.update(extra);shots.append(sh);n+=1;return sh
SKIP=set()
for i,(spk,text,shot,ex) in enumerate(L):
  lt.append(t)
  if i in SKIP:continue
  ex=dict(ex)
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
  m2=[]
  for c in merged:
    ws_=c.split(' ');cur=''
    for w in ws_:
      if cur and len(cur)+1+len(w)>44:m2.append(cur);cur=w
      else:cur=(cur+' '+w).strip()
    if cur:
      if m2 and len(cur)<10 and len(m2[-1])+len(cur)<52:m2[-1]+=' '+cur
      else:m2.append(cur)
  merged=m2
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
    place='bot'
    hs={x.strip('…,.!?"').lower() for x in hl.split()}-{'a','the','her','has','of','and','is','in','to','one','ever'}
    def hv(w):
      k=w.strip('…,.!?"\'').lower().replace("'s",'')
      if k in DANGER:return 2
      if k in hs or k in KEY:return 1
      return 0
    words=[dict(w=w,t=tt,h=hv(w)) for w,tt in ws]
    lab={'T':'Timur','A':'Ata','G':'Kulpash','Z':'Zheztyrnak','Q':'Ata?','Y':'Aigerim?','C':'?','W':'Aigerim','M':'The mullah'}.get(spk)
    subs.append(dict(s=round(s0,3),e=round(e0,3),words=words,place=place,big=1 if punch else 0,lab=lab or '',rot=0))
  for name in ([ex['sfx']] if 'sfx' in ex else []):sfx.append((name,vs+0.05,1.0))
  t=t1
shots[0]['fadeIn']=0.25
shots[-1]['fadeOut']=3.0;shots[-1]['t1']+=1.2;T=shots[-1]['t1']
# scare flashes
FL=[(idx('Arman… Arman'),0.6),(idx('Who is that at the gate'),2.2),(idx('Nobody but her'),2.0),(idx('And Aktös barked'),0.1),(idx('she sang my son'),2.6)]
flashes=[]
for ln,off in FL:
  tt=lt[ln]+off;flashes.append(round(tt,3));sfx.append(('scare',tt-.03,1.0))
for nm,ln,off in [('wind',idx('stood a woman in a white dress'),0.0),('door',idx('My hand was on the lock'),0.6),('wind',idx('I reached the Red Hill'),0.3),('lullaby',idx('somebody was singing. Very quietly'),1.0),('lullaby',idx('someone began to sing'),0.6),('phone',idx('my phone rang at three'),0.8),('phone',idx('Last night at three'),0.6),('lullaby',idx('singing a lullaby. The old one'),0.2),('whisper',idx('Then she was there'),0.4),('breath',idx('I opened my mouth'),0.2),('heart',idx('Everything in me wanted'),0.2),('scrape',idx('dragged their claws'),2.5),('birds',idx('Aktös was sitting next to me'),0.0),('ting',idx('On the metal of the car'),0.0)]:
  sfx.append((nm,lt[ln]+off,0.8))
json.dump(dict(shots=shots,subs=subs,voice=voice,sfx=sfx,cues=cues,T=T,lt=lt,flashes=flashes),open('timeline.json','w'),indent=0)
open('shots.js','w').write('window.SHOTS='+json.dumps(shots)+';window.SUBS='+json.dumps(subs)+';window.FLASH='+json.dumps(flashes)+';')
print('total',round(T,1),'s shots',len(shots),'3d',sum(1 for s in shots if 'd3' in s),'subs',len(subs))
for c,ct in cues:print(c,round(ct,1))
