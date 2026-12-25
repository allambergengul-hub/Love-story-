# Synthesises the whole soundtrack (music + SFX) in numpy and mixes it with the voices.
import json,subprocess,numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
SR=48000;rng=np.random.default_rng(5)
TL=json.load(open('timeline.json'));T=TL['T']+.5;N=int(T*SR)
Ls={}
for l in TL['lines']:Ls.setdefault(l['shot'],l);W=TL['words']
def wt(line,frag):return next(w['t0'] for w in W if w['line']==line and frag.lower() in w['w'].lower())
def tt(n):return np.arange(int(n*SR))/SR
def lp(x,f):return sosfilt(butter(2,f/(SR/2),'low',output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f/(SR/2),'high',output='sos'),x)
def bp(x,a,b):return sosfilt(butter(2,[a/(SR/2),b/(SR/2)],'band',output='sos'),x)
def ir(sec,dec):t=tt(sec);return [rng.standard_normal(len(t))*np.exp(-t/dec)*.02 for _ in range(2)]
IRS={'room':ir(1.2,.25),'hall':ir(3.0,.9),'dream':ir(4.5,1.6)}
def verb(x,kind='hall',wet=.3):
  if x.ndim==1:x=np.stack([x,x])
  a=IRS[kind];y=np.stack([fftconvolve(x[0],a[0])[:x.shape[1]],fftconvolve(x[1],a[1])[:x.shape[1]]])
  return x*(1-wet)+y*wet*3
def put(buf,x,t,g=1.,pan=0.):
  i=int(t*SR)
  if x.ndim==1:x=np.stack([x*(1-max(pan,0)),x*(1+min(pan,0))])
  n=min(x.shape[1],buf.shape[1]-i)
  if n>0 and i>=0:buf[:,i:i+n]+=x[:,:n]*g
mtof=lambda m:440*2**((m-69)/12)
# ---------------- instruments ----------------
def mbox(f,d=1.6,v=1.):t=tt(d);return v*np.exp(-t*3.2)*(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*4)+.12*np.sin(2*np.pi*f*4.03*t)*np.exp(-t*8))*np.minimum(1,t*400)
def celesta(f,d=1.2,v=1.):t=tt(d);return v*np.exp(-t*4)*(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*3*t)*np.exp(-t*9)+.2*np.sin(2*np.pi*f*5.02*t)*np.exp(-t*14))*np.minimum(1,t*600)
def pizz(f,d=.45,v=1.):t=tt(d);return v*np.minimum(1,t*800)*sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+k*5))/k for k in range(1,7))
def bass(f,d=.5,v=1.):t=tt(d);return v*np.minimum(1,t*300)*np.exp(-t*4)*(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t))
def pad(fs,d,v=1.,att=.6):
  t=tt(d);x=sum(np.sin(2*np.pi*f*(1+dt)*t+ph) for f in fs for dt,ph in ((0,0),(.004,1),(-.004,2)))
  e=np.minimum(1,t/att)*np.minimum(1,(d-t)/.8);return lp(x*e*v/len(fs)/3,1800)
def kick(v=1.):t=tt(.4);f=45+75*np.exp(-t*30);return v*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
def snap(v=1.):t=tt(.12);return v*bp(rng.standard_normal(len(t)),1500,4000)*np.exp(-t*45)
def hat(v=1.):t=tt(.06);return v*hp(rng.standard_normal(len(t)),7000)*np.exp(-t*70)
def wood(f=900,v=1.):t=tt(.12);return v*np.sin(2*np.pi*f*t)*np.exp(-t*50)
def bell(f,d=3,v=1.):t=tt(d);return v*sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*dk) for r,a,dk in ((1,1,1.2),(2.76,.5,2),(5.4,.25,3.5),(8.9,.12,5)))
# ---------------- music ----------------
MUS=np.zeros((2,N))
def norm(x,t0=None,t1=None,db=-36):
  a=x if t0 is None else x[:,int(t0*SR):int(t1*SR)]
  r=np.sqrt((a**2).mean())+1e-9;return x*(10**(db/20)/r)
def seq(t0,t1,bpm,bars,fn):
  b=60/bpm;t=t0;i=0
  while t<t1:
    for bar in bars:
      if t>=t1:break
      fn(t,bar,b,i);t+=4*b;i+=1
# 1) night lullaby (0 -> wake)
wake=wt(1,'wakes')
night=np.zeros((2,N))
CH={'F':[53,57,60,64],'Em':[52,55,59,62],'Dm':[50,53,57,60],'C':[48,52,55,59],'Am':[45,48,52,55],'G':[43,47,50,55],'E':[40,44,47,52],'Fm':[53,56,60,63]}
mel=[[72,None,76,74,None,72,69,None],[71,None,74,72,None,71,67,None],[69,None,72,74,None,77,76,None],[76,None,74,72,None,71,72,None]]
def nightbar(t,ch,b,i):
  put(night,pad([mtof(m) for m in CH[ch]],4*b+.8,.18),t)
  for k,m in enumerate(mel[i%4]):
    if m:put(night,mbox(mtof(m),2.0,.22),t+k*b/2,pan=.2*np.sin(k))
  put(night,bass(mtof(CH[ch][0]-12),3,.25),t)
seq(.4,wake,72,['F','Em','Dm','C'],nightbar)
night=verb(night,'dream',.45)
# tape stop at wake
i0=int((wake-.45)*SR);i1=int(wake*SR)
seg=night[:,i0:i1].copy();n=seg.shape[1];idx=np.cumsum(np.linspace(1,0.05,n));idx=idx[idx<n-1].astype(int)
night[:,i0:i0+len(idx)]=seg[:,idx]*np.linspace(1,0,len(idx));night[:,i0+len(idx):]=0
MUS+=norm(night,.4,wake,-37)
# 2) quirky pizzicato (brain pop -> freeze)
qs=Ls['brain_pop']['t0']+.1;fz=Ls['cafe_freeze']['t0']
quirky=np.zeros((2,N));qmel=[[72,74,76,None,79,None,76,74],[72,None,69,72,None,76,None,None],[77,76,74,None,72,None,74,76],[79,None,77,76,74,None,71,None]]
def qbar(t,ch,b,i):
  r=CH[ch];put(quirky,pizz(mtof(r[0]-12),.5,.7),t);put(quirky,pizz(mtof(r[2]-12),.5,.55),t+2*b)
  for k in (1,3):put(quirky,sum(pizz(mtof(m),.3,.18) for m in r[1:]),t+k*b,pan=.3)
  for k,m in enumerate(qmel[i%4]):
    if m:put(quirky,pizz(mtof(m),.4,.33),t+k*b/2,pan=-.25)
  for k in (1,3):put(quirky,snap(.25),t+k*b,pan=.4)
  for k in range(8):put(quirky,hat(.06 if k%2 else .1),t+k*b/2,pan=-.3)
seq(qs,fz,112,['C','Am','F','G'],qbar)
quirky=verb(quirky,'room',.25);quirky[:,int(fz*SR):]=0
e=np.ones(N);e[:int(qs*SR)]=0;i0=int(qs*SR);e[i0:i0+int(.6*SR)]=np.linspace(0,1,int(.6*SR));MUS+=norm(quirky*e,qs,fz,-36)
# 3) freeze: low drone only
d0=fz+.3;d1=Ls['bed_memories']['t0'];t=tt(d1-d0);dr=(np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.4*t)+.3*np.sin(2*np.pi*110.3*t))*(.6+.4*np.sin(2*np.pi*.5*t))*np.minimum(1,t/1.5)*np.minimum(1,(d1-d0-t)/.4)
put(MUS,norm(verb(lp(dr,600),'hall',.4),db=-40),d0)
# 4) anxious music box (memories + replay)
a0=Ls['bed_memories']['t0'];a1=Ls['archive']['t0']
anx=np.zeros((2,N));amel=[[76,None,72,None,69,None,72,74],[77,None,74,None,70,None,74,77],[76,None,75,None,76,None,80,None],[81,None,76,None,72,None,69,None]]
def abar(t,ch,b,i):
  put(anx,pad([mtof(m) for m in CH[ch]],4*b+.6,.16),t)
  for k in range(8):put(anx,pizz(mtof(CH[ch][0]),.25,.2),t+k*b/2,pan=.35)
  for k in range(4):put(anx,wood(1100 if k%2 else 800,.18),t+k*b,pan=-.4)
  for k,m in enumerate(amel[i%4]):
    if m:
      x=mbox(mtof(m),1.4,.25);tm=tt(len(x)/SR);x=x*(1+.25*np.sin(2*np.pi*5*tm));put(anx,x,t+k*b/2,pan=.15)
seq(a0+.2,a1,84,['Am','Dm','E','Am'],abar)
anx=verb(anx,'hall',.35);anx[:,int(a1*SR):]=0;MUS+=norm(anx,a0+.2,a1,-37)
# 5) archive mystery + riser
m0=a1;m1=Ls['title']['t0']
mys=np.zeros((2,N))
def mbar(t,ch,b,i):
  r=CH[ch];put(mys,pad([mtof(m) for m in r],4*b+.5,.2),t);put(mys,bass(mtof(r[0]-12),3,.35),t)
  for k in range(8):put(mys,celesta(mtof(r[k%4]+12+(12 if k>=4 else 0)),1.0,.2),t+k*b/2,pan=.3*np.sin(k*1.3))
seq(m0,m1,96,['Em','C','Am','G'],mbar)
mys=verb(mys,'dream',.4);mys[:,int(m1*SR):]=0;MUS+=norm(mys,m0,m1,-36)
rt=tt(1.6);ris=hp(rng.standard_normal(len(rt)),800)*(rt/1.6)**2*.25+np.sin(2*np.pi*np.cumsum(200+600*(rt/1.6)**2)/SR)*(rt/1.6)**2*.12;put(MUS,norm(verb(ris,'room',.3),db=-31),m1-1.6)
# 6) title theme hit + motif
th=np.zeros((2,N));tb=60/120
put(th,kick(1.2),m1);put(th,lp(rng.standard_normal(int(2*SR))*np.exp(-tt(2)*2.5),6000)*.25,m1)
put(th,sum(pizz(mtof(m),1.0,.4) for m in [48,55,64,67,72]),m1)
mot=[(0,67),(.5,72),(1,76),(1.5,74),(2,72),(2.75,79),(3.5,77),(4,76)]
for b,m in mot:put(th,bell(mtof(m),2.2,.18),m1+1.1+b*tb,pan=.2);put(th,pizz(mtof(m-12),.5,.3),m1+1.1+b*tb)
for k in range(10):put(th,kick(.7),m1+1.1+k*tb*2);put(th,snap(.3),m1+1.1+k*tb*2+tb)
put(th,pad([mtof(m) for m in [48,55,60,64,67]],3.5,.3,.2),m1+1.1+4*tb)
th=verb(th,'hall',.3);fe=np.ones(N);fs=int((TL['T']-1.2)*SR);fe[fs:]=np.linspace(1,0,N-fs);MUS+=norm(th*fe,m1,TL['T'],-29)
# ---------------- SFX ----------------
FX=np.zeros((2,N))
def noise(d):return rng.standard_normal(int(d*SR))
def whoosh(d=.7,up=True,v=1.):
  t=tt(d);x=noise(d);f=np.linspace(300,3000,len(t)) if up else np.linspace(3000,300,len(t));y=np.zeros_like(x)
  for k in range(0,len(x),2400):y[k:k+2400]=bp(x[k:k+2400],max(f[k]*.6,60),f[k]*1.4)
  return v*y*np.sin(np.pi*t/d)**2*.8
def pop(v=1.,f0=600):t=tt(.12);return v*np.sin(2*np.pi*np.cumsum(f0+900*np.exp(-t*40))/SR)*np.exp(-t*30)
def ding(v=1.):return verb(bell(1318,2.5,v*.5),'hall',.3)
def tick(v=1.):t=tt(.04);return v*(hp(noise(.04),2500)*np.exp(-t*160)*.6+np.sin(2*np.pi*3200*t)*np.exp(-t*200)*.3)
def scratch(v=1.):
  t=tt(.55);f=np.where(t<.25,np.linspace(900,250,len(t)),np.linspace(250,1100,len(t)));x=bp(noise(.55),400,3500)*.6+np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.25
  return v*x*np.exp(-np.maximum(0,t-.4)*20)
def sting(v=1.):
  t=tt(1.6);x=sum(np.sign(np.sin(2*np.pi*f*t))*.15+np.sin(2*np.pi*f*t)*.3 for f in (233,247,330,349));return verb(lp(x,2200)*np.exp(-t*2)*v,'hall',.3)
def heart(v=1.):t=tt(.5);b=lambda o:np.sin(2*np.pi*48*(t-o))*np.exp(-np.maximum(0,t-o)*18)*(t>o);return v*(b(0)+.7*b(.17))
def clink(v=1.):return v*(bell(2400,.6,.4)+bell(3100,.6,.25))
def step(v=1.):t=tt(.1);return v*lp(noise(.1),900)*np.exp(-t*40)
def boing(v=1.):t=tt(.5);f=220+160*np.sin(2*np.pi*7*t)*np.exp(-t*4);return v*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*5)*.6
def sparkle(v=1.,d=1.0):
  x=np.zeros(int(d*SR))
  for k in range(14):
    s=bell(2000+rng.random()*3000,.4,.12);i=int(rng.random()*(len(x)-len(s)));x[i:i+len(s)]+=s
  return verb(x*v,'hall',.4)
def beep(v=1.,f=1200,d=.12):t=tt(d);return v*np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)*80)*.4
def rustle(v=1.,d=.8):t=tt(d);return v*bp(noise(d),500,3000)*np.sin(np.pi*t/d)*(.6+.4*np.sin(2*np.pi*13*t))*.5
def gulp(v=1.):t=tt(.25);return v*np.sin(2*np.pi*np.cumsum(300-200*t/.25)/SR)*np.exp(-((t-.08)/.05)**2)*.6
def poof(v=1.):t=tt(.6);return v*lp(noise(.6),2500)*np.exp(-t*7)*.6
def shine(v=1.):x=sum(bell(mtof(m),3.5,.2) for m in (64,67,71,76,79));return verb(x*v,'dream',.5)
def stamp(v=1.):t=tt(.25);return v*(lp(noise(.25),400)*np.exp(-t*25)+np.sin(2*np.pi*90*t)*np.exp(-t*20))
def crickets(d):
  t=tt(d);x=np.zeros(len(t))
  for f,r,ph in ((4300,7,0),(4700,5.3,1.3),(3900,6.1,2.2)):g=(np.sin(2*np.pi*r*t+ph)>.6)*(np.sin(2*np.pi*.4*t+ph)>-.2);x+=np.sin(2*np.pi*f*t)*lp(g.astype(float),60)*.08
  return x
def murmur(d):
  x=np.zeros(int(d*SR))
  for k in range(7):
    t=tt(d);v=bp(noise(d),200+k*40,900+k*80)*(.4+.6*np.abs(np.sin(2*np.pi*(1.5+k*.37)*t+k)))**2;x+=v*.15
  for k in range(int(d*1.2)):
    s=clink(.12);i=int(rng.random()*(len(x)-len(s)));x[i:i+len(s)]+=s*rng.random()
  return x
def hum(d):t=tt(d);return lp(noise(d),200)*.25+np.sin(2*np.pi*60*t)*.04
# placements
b0=Ls['bed_open']['t0'];put(FX,crickets(fz-1)[:int((qs-b0)*SR)]*np.minimum(1,np.linspace(0,8,int((qs-b0)*SR))),b0,.9)
put(FX,crickets(a1-a0),a0,.8)
k=.5
while k<T:
  inbed=k<qs or (a0<=k<a1);infz=fz<=k<a0
  if inbed:put(FX,tick(.35),k,pan=.5)
  if infz:put(FX,tick(.45),k,pan=0)
  k+=1.0
put(FX,ding(.45),wake);put(FX,pop(.8,500),wake);put(FX,whoosh(.4,True,.6),wake-.1)
put(FX,pop(.6,700),qs+.1);put(FX,boing(.5),qs+.15);put(FX,sparkle(.35,.8),qs+.1)
ci=Ls['cafe_in']['t0'];put(FX,whoosh(.9,True,.5),ci-.35);put(FX,sparkle(.8,1.2),ci-.2);put(FX,stamp(.5),ci+.05)
put(FX,murmur(fz-ci),ci,.25)
tt0=ci+1.0;s=0
while tt0+s<ci+3.6:put(FX,step(.5),tt0+s,pan=.3);s+=.349
pl=Ls['cafe_waiter']['vs']+.3;put(FX,clink(.6),pl)
put(FX,scratch(.6),fz);put(FX,sting(.45),fz+.25);put(FX,whoosh(.4,False,.5),fz+1.2)
k=fz+.8
while k<a0-.3:put(FX,heart(.5),k);k+=.85
mt=tt(4.2);put(FX,np.sin(2*np.pi*np.cumsum(300+900*mt/4.2)/SR)*.05,fz+.3)
for j in range(3):put(FX,beep(.8,1500),fz+4.5+j*.25)
put(FX,whoosh(.8,False,.9),a0-.3);put(FX,sparkle(.7,1.2),a0+.1)
r0=Ls['bed_replay']['t0'];put(FX,beep(.6,1800,.08),r0+.05);put(FX,beep(.6,1800,.08),r0+.2);put(FX,whoosh(.6,True,.5),r0)
hd=wt(9,'trying');put(FX,rustle(.9),hd-.1);put(FX,gulp(.9),hd+.5)
put(FX,whoosh(.9,True,.5),a1-.3);put(FX,hum(m1-a1),a1,.08)
fg=wt(10,'forget');sp=wt(8,'spotlight');put(FX,stamp(.6),sp);put(FX,shine(.25),sp);put(FX,poof(.6),fg+.3);put(FX,sparkle(.4,.6),fg+.35)
kp=wt(10,'keep');put(FX,shine(.3),kp)
for j in range(8):put(FX,pop(.25,900),m1+1.2+j*.09)
# ---------------- voices ----------------
VO=np.zeros((2,N))
EFX={'N':'','B':',asetrate=48000*1.18,aresample=48000,atempo=0.85,aecho=0.6:0.4:40:0.25','W':',asetrate=48000*0.94,aresample=48000,atempo=1.06','H':',asetrate=48000*1.1,aresample=48000,atempo=0.91'}
for l in TL['lines']:
  i=l['i'];spk=l['spk'];f=f'tts/{i:03d}.wav'
  raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-af','aresample=48000'+EFX[spk]+',highpass=f=70,acompressor=threshold=0.1:ratio=3:attack=5:release=80','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True,check=True).stdout
  a=np.frombuffer(raw,np.float32).copy();pan={'B':.25,'W':-.2,'H':.15}.get(spk,0)
  if spk=='N':a=verb(a,'room',.08)
  put(VO,a,l['vs'],1.6 if spk=='B' else .95,pan)
# duck music under voice
env=lp(np.abs(VO).mean(0),6);env=env/max(env.max(),1e-6);duck=1-.5*np.clip(env*4,0,1)
mix=VO+MUS*duck*1.26+FX*.32
mix=mix/np.abs(mix).max()*.9
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-af',f'atrim=0:{TL["T"]:.3f},loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','mix.wav'],input=mix.T.astype(np.float32).tobytes(),check=True)
print('ok',round(TL['T'],2))
