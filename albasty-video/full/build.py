import json,re,subprocess,sys
sys.path.insert(0,'.')
from lines import L
from crops import CR
def dur(f):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode())
def clean(s):return re.sub(r'\s+',' ',re.sub(r'\[[^\]]*\]\s*','',s)).strip()
def spec(x):
  s,vb,par=x.split('|');s=int(s)
  if vb.startswith('@'):vb=CR[(s,vb[1:])]
  return s,vb or '0,0,1920,1080',par
def glows(s,vb,par):
  vx,vy,vw,vh=[float(a) for a in vb.split(',')];k=1920/vw
  pd=dict(kv.split('=') for kv in par.split('&') if kv);g=lambda a,d:float(pd.get(a,d))
  W=[]
  if s==38 and not g('day',0):W.append((1270,560,520,g('l',1)))
  if s==48 and not g('day',0):W.append((400,500,600,g('l',1)))
  if s==37 and pd.get('t') in('night','dusk'):W.append((830,635,260,.8))
  if s==37 and pd.get('boy'):W.append((1449,862,280,1))
  if s==52:W.append((1150,770,520,1))
  if s==51 and g('lit',0):W.append((200,500,800,1))
  if s==39 and g('lan',0):W.append((200,1100,1100,1))
  out=[]
  for (wx,wy,R,i) in W:
    if i>0.05:out.append([round((wx-vx)*k,1),round((wy-vy)*k,1),round(R*k*(0.4+0.6*i),1),round(0.4*i+0.08,2)])
  return out
moves=[[1.0,1.08,0,0,50,50],[1.08,1.0,0,0,50,50],[1.1,1.1,40,-40,50,50],[1.1,1.1,-40,40,50,50],[1.0,1.07,0,0,50,40],[1.0,1.1,0,0,50,55]]
HARD=set(range(0,11))|set(range(69,96))
MIST={34,58,35}
shots=[];subs=[];voice=[];sfx=[];cues=[];lt=[]
t=0.0;n=0
def addshot(i,x,t0,t1,extra):
  global n
  s,vb,par=spec(x);d=t1-t0
  m=moves[n%len(moves)] if d>1.6 else [1.0,1.04,0,0,50,50]
  sh=dict(i=n,line=i,s=s,vb=vb,par=par,t0=round(t0,3),t1=round(t1,3),m=m,glows=glows(s,vb,par))
  if s in MIST and float(vb.split(',')[2])>700:sh['mist']=1
  sh.update(extra);shots.append(sh);n+=1
for i,(spk,text,shot,ex) in enumerate(L):
  lt.append(t)
  if 'cue' in ex:cues.append((ex['cue'],t))
  if spk in('TITLE','BLACK'):
    d=ex['dur'];addshot(i,shot,t,t+d,{'title':1} if spk=='TITLE' else {})
    if 'sfx' in ex:sfx.append((ex['sfx'],t+0.2,0.9))
    t+=d;continue
  lead=ex.get('lead',0.25);a=f'tts/{i:03d}';al=json.load(open(a+'.json'))
  chars=''.join(al['characters']);st=al['character_start_times_seconds'];en=al['character_end_times_seconds']
  vs=t+lead;voice.append((i,vs,ex.get('echo',0)))
  # speech end: last non-space char end
  ke=max([k for k,c in enumerate(chars) if c.strip()] or [0]);speech_end=en[ke] if en else dur(a+'.mp3')
  t1=vs+max(speech_end,0.6)+ex.get('p',0.35)
  plain=clean(text)
  # subtitles
  chunks=[c.strip() for c in re.split(r'(?<=[.!?:…])\s+',plain) if c.strip()]
  merged=[]
  for c in chunks:
    if merged and (len(merged[-1])<22 or len(c)<14) and len(merged[-1])+len(c)<70:merged[-1]+=' '+c
    else:merged.append(c)
  pos=0;cs=[]
  for c in merged:
    key=c.replace('…','').strip()[:10];k=chars.find(key,pos)
    if k<0:k=pos
    cs.append((c,st[min(k,len(st)-1)]));pos=k+1
  for j,(c,cst) in enumerate(cs):
    s0=vs+cst-0.05 if j else vs-0.05
    e0=vs+cs[j+1][1]-0.08 if j+1<len(cs) else vs+speech_end+0.35
    h=c
    for w in ex.get('hl',[]):h=h.replace(w,'<b>'+w+'</b>',1)
    if len(c)>52:
      sp=[m.start() for m in re.finditer(' ',c)];kk=min(sp,key=lambda q:abs(q-len(c)//2));nb=c[:kk].count(' ');parts=h.split(' ')
      h=' '.join(parts[:nb+1])+'<br>'+' '.join(parts[nb+1:])
    lab={'K':'Kulpash Apa','A':'Her','P':'Her','Y':'Grandmother','X':'A voice'}.get(spk)
    if lab:h=f'<i>{lab}:</i> '+h
    subs.append(dict(s=round(s0,3),e=round(e0,3),h=h))
  # sub-shots
  parts=shot if isinstance(shot,list) else [(None,shot)]
  times=[t]
  pos=0
  for anc,_ in parts[1:]:
    k=chars.find(anc,pos)
    if k<0:print('ANCHOR MISSING',i,anc);k=pos
    times.append(vs+st[k]-0.08);pos=k+1
  times.append(t1)
  for j,(anc,x) in enumerate(parts):
    e={}
    if j==0:
      if i not in HARD and i>0:e['xf']=0.35
      if ex.get('shake'):e['shake']=1
    else:
      e['xf']=0.0 if i in HARD else 0.22
    addshot(i,x,times[j],times[j+1],e)
  for name in ([ex['sfx']] if 'sfx' in ex else []):sfx.append((name,vs+0.05,1.0))
  t=t1
shots[0]['fadeIn']=1.6
shots[-1]['fadeOut']=3.0;shots[-1]['t1']+=1.2;T=shots[-1]['t1']
json.dump(dict(shots=shots,subs=subs,voice=voice,sfx=sfx,cues=cues,T=T,lt=lt),open('timeline.json','w'),indent=0)
open('shots.js','w').write('window.SHOTS='+json.dumps(shots)+';window.SUBS='+json.dumps(subs)+';')
print('total',round(T,1),'s shots',len(shots),'subs',len(subs))
for c,ct in cues:print(c,round(ct,1))
