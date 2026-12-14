# Builds timeline.json / shots.js for Zhalmauyz: shots (2D or 3D), word-timed subtitles placed around the frame, audio events.
import json,re,subprocess,sys
sys.path.insert(0,'.')
from lines import L
def dur(f):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode())
def clean(s):return re.sub(r'\s+',' ',re.sub(r'\[[^\]]*\]\s*','',s)).strip()
VIEWHINT={'village':{},'room':{},'lake':{}}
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
DANGER={'never','knocked.','knocked','underneath','barefoot.','smiling.','white','hand','hair.','hair','black','wet.','wet','soaking','drowned.','drowned','dripping.','mine!','yerlan!','now!','crack.','groan.','empty.','empty','singing.','under','floor.','face.','mouth.','water…','green.','swollen.','one','for','one.','one…','don\'t','answer…','answer.','give','back…','print','pulled.','wrapped','threw'}
KEY={'daulet','daulet,','daulet.','yerlan','yerlan.','yerlan,','yerlan…','yerlan\'s','ata','ata,','ata.','balkhash.','balkhash','su','anasy.','anasy','golden','comb.','comb','gold,','1993.','almaty','mother','grandfather','grandfather\'s','lamp','thirty-three','beautiful','beautiful?','take','it!','leave','it','there.','it.','swear','mistake.','fell','asleep.','touched','last.'}
HARD=set(range(idx('Then she came up'),idx('Everything stopped')))|set(range(0,7))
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
    lab={'A':'Ata','D':'Daulet','Y':'Yerlan','M':'Mother','W':'Su Anasy'}.get(spk)
    subs.append(dict(s=round(s0,3),e=round(e0,3),words=words,place=place,big=1 if punch else 0,lab=lab or '',rot=0))
  for name in ([ex['sfx']] if 'sfx' in ex else []):sfx.append((name,vs+0.05,1.0))
  t=t1
shots[0]['fadeIn']=0.25
shots[-1]['fadeOut']=3.0;shots[-1]['t1']+=1.2;T=shots[-1]['t1']
# scare flashes
FL=[(idx('and took him by the ankle'),2.0),(idx('Then she came up'),0.2),(idx('And then she looked at Ata'),0.6),(idx('my hair is wet'),1.6)]
flashes=[]
for ln,off in FL:
  tt=lt[ln]+off;flashes.append(round(tt,3));sfx.append(('scare',tt-.03,1.0))
for nm,ln,off in [('drip',idx('wet footprints on the floor'),0.5),('water',idx('kettle came out cloudy'),0.3),('whisper',idx('someone was singing'),0.8),('knock',idx('It was coming from under the floor'),1.2),('knock',idx('It was coming from under the floor'),1.7),('scrape',idx('started to open the window'),2.0),('water',idx('Spreading out of the hole'),0.0),('water',idx('She pulled. Yerlan slid'),0.0),('drip',idx('his pillow was wet'),1.5),('knock',idx('I knelt down and knocked'),2.0),('knock',idx('I knelt down and knocked'),2.6),('knock',idx('And something knocked back'),1.2),('knock',idx('And something knocked back'),1.8),('knock',idx('And something knocked back'),2.4)]:
  sfx.append((nm,lt[ln]+off,0.8))
json.dump(dict(shots=shots,subs=subs,voice=voice,sfx=sfx,cues=cues,T=T,lt=lt,flashes=flashes),open('timeline.json','w'),indent=0)
open('shots.js','w').write('window.SHOTS='+json.dumps(shots)+';window.SUBS='+json.dumps(subs)+';window.FLASH='+json.dumps(flashes)+';')
print('total',round(T,1),'s shots',len(shots),'3d',sum(1 for s in shots if 'd3' in s),'subs',len(subs))
for c,ct in cues:print(c,round(ct,1))
