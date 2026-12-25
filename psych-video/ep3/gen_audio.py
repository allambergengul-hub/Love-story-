# Soundtrack for part 2 (minutes 1-9): reuses the instruments/SFX of gen_audio.py
import json,subprocess,numpy as np,re
src=open('../ep1/gen_audio.py').read()
inst=src[:src.index('# 1) night lullaby')]
fxdefs=src[src.index('FX=np.zeros'):src.index('# placements')]
inst=inst.replace("TL=json.load(open('timeline.json'))","TL=json.load(open('timeline.json'))")
exec(inst);exec(fxdefs)
L=TL['lines'];T=TL['T']+.5;N=int(T*SR);FX=np.zeros((2,N));MUS=np.zeros((2,N))
SH={}
for l in L:SH.setdefault(l['shot'],l)
def wt(line,frag):return next((w['t0'] for w in W if w['line']==line and frag.lower() in w['w'].lower()),L[line]['vs'])
CH={'F':[53,57,60,64],'Em':[52,55,59,62],'Dm':[50,53,57,60],'C':[48,52,55,59],'Am':[45,48,52,55],'G':[43,47,50,55],'E':[40,44,47,52],'Fm':[53,56,60,63]}
CH.update({'Bb':[46,50,53,57],'D':[50,54,57,62],'A':[45,49,52,57],'Gm':[43,46,50,55],'Cm':[48,51,55,58],'Ab':[44,48,51,56],'Eb':[51,55,58,62]})
def lt(i):return L[i]['t0']
def tom(f=90,v=1.):t=tt(.5);return v*np.sin(2*np.pi*np.cumsum(f*(1+.6*np.exp(-t*20)))/SR)*np.exp(-t*7)
def flute(f,d,v=1.):t=tt(d);vib=1+.006*np.sin(2*np.pi*5*t);x=np.sin(2*np.pi*np.cumsum(f*vib)/SR)+.15*bp(noise(d),f*.8,f*1.5);return lp(x*v*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.3),3000)
def piano(f,d=2.,v=1.):t=tt(d);return v*np.minimum(1,t*500)*np.exp(-t*1.6)*sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*k*.8)/k**1.3 for k in range(1,6))
def cue(t0,t1,bpm,chords,style,db,wet=('hall',.3)):
  buf=np.zeros((2,N));b=60/bpm;R=np.random.default_rng(int(t0*10))
  def bar(t,ch,b,i):
    r=CH[ch]
    if style=='cave':
      put(buf,pad([mtof(m-12) for m in r[:3]],4*b+.8,.22,1.),t)
      for k,(o,v) in enumerate([(0,1),(1.5,.6),(2,.9),(3,.5),(3.5,.6)]):put(buf,tom(70 if k%2==0 else 110,.6*v),t+o*b,pan=.3*np.sin(k))
      if i%2==0:
        for k,m in enumerate([r[3]+12,r[2]+12,r[1]+12]):put(buf,flute(mtof(m),b*1.3,.12),t+k*b*1.3,pan=-.2)
    if style=='night':
      put(buf,pad([mtof(m) for m in r],4*b+.8,.18),t);put(buf,bass(mtof(r[0]-12),3,.22),t)
      for k in (0,3,4,6):put(buf,mbox(mtof(r[k%4]+12),1.8,.18),t+k*b/2,pan=.2)
    if style=='lab':
      put(buf,bass(mtof(r[0]-12),.4,.5),t);put(buf,bass(mtof(r[0]-12),.4,.4),t+2.5*b)
      for k in range(8):put(buf,pizz(mtof(r[(k*3)%4]+12),.25,.22),t+k*b/2,pan=.4*np.sin(k))
      for k in range(4):put(buf,beep(.25,mtof(r[k]+24),.07),t+k*b+b*.75,pan=-.3)
      for k in (1,3):put(buf,snap(.22),t+k*b)
      for k in range(8):put(buf,hat(.07),t+k*b/2,pan=.3)
      put(buf,kick(.5),t);put(buf,kick(.4),t+2*b)
    if style=='mystery':
      put(buf,pad([mtof(m) for m in r],4*b+.5,.2),t);put(buf,bass(mtof(r[0]-12),3,.3),t)
      for k in range(8):put(buf,celesta(mtof(r[k%4]+12+(12 if k>=4 else 0)),1.0,.18),t+k*b/2,pan=.3*np.sin(k*1.3))
    if style=='anx':
      put(buf,pad([mtof(m) for m in r],4*b+.6,.16),t)
      for k in range(8):put(buf,pizz(mtof(r[0]),.25,.2),t+k*b/2,pan=.35)
      for k in range(4):put(buf,wood(1100 if k%2 else 800,.15),t+k*b,pan=-.4)
      for k in (0,2,3,5):put(buf,mbox(mtof(r[(k+1)%4]+24),1.2,.16),t+k*b/2)
    if style=='bouncy':
      put(buf,pizz(mtof(r[0]-12),.5,.7),t);put(buf,pizz(mtof(r[2]-12),.5,.55),t+2*b)
      for k in (1,3):put(buf,sum(pizz(mtof(m),.3,.16) for m in r[1:]),t+k*b,pan=.3)
      mel=[r[3]+12,None,r[2]+12,r[1]+12,None,r[2]+12,r[3]+12,None] if i%2 else [r[1]+12,r[2]+12,None,r[3]+12,None,r[2]+12,None,r[1]+12]
      for k,m in enumerate(mel):
        if m:put(buf,pizz(mtof(m),.4,.3),t+k*b/2,pan=-.25)
      for k in (1,3):put(buf,snap(.25),t+k*b,pan=.4)
      for k in range(8):put(buf,hat(.06 if k%2 else .1),t+k*b/2,pan=-.3)
      put(buf,kick(.45),t)
    if style=='show':
      put(buf,kick(.8),t);put(buf,kick(.6),t+2*b);
      for k in (1,3):put(buf,snap(.35),t+k*b)
      for k in range(8):put(buf,hat(.08),t+k*b/2)
      put(buf,bass(mtof(r[0]-12),.4,.55),t);put(buf,bass(mtof(r[0]),.3,.4),t+1.5*b);put(buf,bass(mtof(r[2]-12),.4,.5),t+2*b);put(buf,bass(mtof(r[0]),.3,.4),t+3.5*b)
      for k,m in enumerate([r[1]+12,r[2]+12,r[3]+12,r[2]+12]):put(buf,bell(mtof(m+12),1.0,.08),t+k*b,pan=.3)
    if style=='warm':
      put(buf,pad([mtof(m) for m in r],4*b+.8,.2,.8),t);put(buf,bass(mtof(r[0]-12),3,.25),t)
      for k in range(8):put(buf,celesta(mtof(r[[0,2,1,3,2,1,3,2][k]]+12),1.0,.13),t+k*b/2,pan=.25*np.sin(k))
      put(buf,wood(700,.1),t+b);put(buf,wood(700,.1),t+3*b)
    if style=='dream':
      put(buf,pad([mtof(m) for m in r],4*b+1.,.22,1.2),t)
      for k in (0,3,5):put(buf,mbox(mtof(r[k%4]+24),2.4,.12),t+k*b/2,pan=.3)
    if style=='emo':
      put(buf,pad([mtof(m) for m in r],4*b+.8,.18,1.),t);put(buf,bass(mtof(r[0]-12),3,.28),t)
      for k,m in enumerate([r[0]+12,r[2]+12,r[3]+12,r[1]+24,r[3]+12,r[2]+12]):put(buf,piano(mtof(m),2.2,.2),t+k*b*2/3,pan=.15)
    if style=='happy':
      put(buf,pizz(mtof(r[0]-12),.5,.7),t);put(buf,pizz(mtof(r[2]-12),.5,.6),t+2*b)
      for k in range(8):put(buf,celesta(mtof(r[(k*2)%4]+24),.6,.15),t+k*b/2,pan=.3*np.sin(k))
      for k in (1,3):put(buf,snap(.28),t+k*b)
      put(buf,kick(.5),t);put(buf,kick(.4),t+2*b)
      for k in range(8):put(buf,hat(.07),t+k*b/2)
  seq(t0,t1,bpm,chords,bar)
  buf=verb(buf,*wet);buf[:,int(min(t1+.8,T)*SR):]=0
  e=np.ones(N);i0=int(t0*SR);i1=int(t1*SR);f=int(.6*SR);e[:i0]=0;e[i0:i0+f]=np.linspace(0,1,f);e[i1:min(N,i1+f)]=np.linspace(1,0,len(e[i1:min(N,i1+f)]));e[i1+f:]=0
  global MUS;MUS+=norm(buf*e,t0,t1,db)

idx={l['shot']:l['i'] for l in L[::-1]}
B=lambda s:lt(idx[s])
cue(0,B('bank_tv'),112,['C','Am','F','G'],'bouncy',-37,('room',.25))
cue(B('bank_tv'),B('q_big'),96,['Em','C','Am','G'],'mystery',-37,('dream',.4))
cue(B('q_big'),B('title'),72,['F','Em','Dm','C'],'night',-38,('dream',.45))
cue(B('title'),B('cls_intro'),116,['G','Em','C','D'],'show',-37,('room',.2))
cue(B('cls_intro'),B('park_rex'),104,['Am','F','C','G'],'lab',-37,('room',.25))
cue(B('park_rex'),B('circle_small'),112,['C','Am','F','G'],'bouncy',-37,('room',.25))
cue(B('circle_small'),B('graph_intro'),72,['F','Em','Dm','C'],'night',-38,('dream',.45))
cue(B('graph_intro'),B('gtr_month'),116,['G','Em','C','D'],'show',-37,('room',.2))
cue(B('gtr_month'),B('gtr_progress'),80,['Am','Dm','E','Am'],'anx',-38)
cue(B('gtr_progress'),B('twist'),76,['C','G','Am','F'],'emo',-37)
cue(B('twist'),B('hq_ego'),96,['Em','C','Am','G'],'mystery',-37,('dream',.4))
cue(B('hq_ego'),B('expert'),104,['Am','F','C','G'],'lab',-37,('room',.25))
cue(B('expert'),B('tricks'),92,['F','C','Dm','Bb'],'warm',-37)
cue(B('tricks'),B('t4_title'),104,['C','G','Am','F'],'bouncy',-37,('room',.25))
cue(B('t4_title'),B('b1'),66,['F','Am','Bb','C'],'dream',-38,('dream',.5))
cue(B('b1'),B('recap'),112,['C','F','G','C'],'happy',-37,('room',.25))
cue(B('recap'),B('end_gtr'),92,['F','C','Dm','Bb'],'warm',-37)
cue(B('end_gtr'),B('outro'),76,['C','G','Am','F'],'emo',-36)
cue(B('outro'),TL['T'],120,['C','Am','F','G'],'bouncy',-33,('room',.25))
fe=np.ones(N);fs=int((TL['T']-2.5)*SR);fe[fs:]=np.linspace(1,0,N-fs);MUS*=fe
# ---------------- SFX ----------------
def span(a,b):return lt(idx[a]),lt(idx[b])
def crackle(d):
  x=lp(noise(d),500)*.25
  for k in range(int(d*14)):
    s=hp(noise(.02),2000)*np.exp(-tt(.02)*200);i=int(rng.random()*(len(x)-len(s)));x[i:i+len(s)]+=s*rng.random()*1.5
  return x
def howl(v=1.):t=tt(2.4);f=420+180*np.sin(np.pi*t/2.4)-80*t;return verb(v*np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/2.4)**1.5*.4,'hall',.5)
def siren(d,v=1.):t=tt(d);f=np.where((t*2.5)%1<.5,880,660);return v*np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.12*np.minimum(1,t*30)*np.minimum(1,(d-t)*30)
def sizzle(d=1.2):t=tt(d);return hp(noise(d),3000)*np.exp(-t*2)*.4
def birds(d):
  x=np.zeros(int(d*SR))
  for k in range(int(d*1.3)):
    n=rng.integers(2,5);f0=2500+rng.random()*2000;s=np.concatenate([np.sin(2*np.pi*np.cumsum(f0+800*np.sin(np.pi*tt(.09)/.09))/SR)*np.sin(np.pi*tt(.09)/.09)*.12 for _ in range(n)]+[np.zeros(1)])
    i=int(rng.random()*(len(x)-len(s)));x[i:i+len(s)]+=s
  return x
def city(d):t=tt(d);return lp(noise(d),350)*.35+bp(noise(d),300,1200)*.08*(.5+.5*np.sin(2*np.pi*.13*t))
def static(d=.4):return bp(noise(d),800,6000)*.4
def buzzer(v=1.):t=tt(.5);return v*lp(np.sign(np.sin(2*np.pi*110*t))*.3,1500)*np.minimum(1,(.5-t)*40)
def drumroll(d=.8,v=1.):
  x=np.zeros(int(d*SR));k=0.
  while k<d-.05:s=snap(.25*(.4+.6*k/d));i=int(k*SR);x[i:i+len(s)]+=s[:len(x)-i];k+=.035
  return x*v
def thud(v=1.):t=tt(.3);return v*(np.sin(2*np.pi*70*t)*np.exp(-t*18)+lp(noise(.3),300)*np.exp(-t*25)*.5)
def scribble(d=1.2):t=tt(d);return bp(noise(d),2000,6000)*(.5+.5*np.sign(np.sin(2*np.pi*7*t)))*.25
def click(v=1.):x=wood(2200,v);h=hat(v*.6);x[:len(h)]+=h;return x

def notif(v=1.):x=beep(v,1320,.09);y=beep(v,1760,.12);z=np.zeros(int(.25*SR));z[:len(x)]+=x;z[int(.1*SR):int(.1*SR)+len(y)]+=y;return z
def strum(v=1.,f0=110,bad=False):
  x=np.zeros(int(1.6*SR))
  for j,m in enumerate([0,7,12,16,19,24]):
    f=f0*2**(m/12)*(1.03 if bad and j%2 else 1);s=pizz(f,1.5,v*.25);i=int(j*.012*SR);x[i:i+len(s)]+=s[:len(x)-i]
  return x
def flashS(v=1.):return hp(noise(.3),2000)*np.exp(-tt(.3)*14)*v*.6+beep(v*.5,2500,.06)[:int(.3*SR)].sum()*0
for l in L:
  s=l['shot'];a,b=l['t0'],l['t1']
  if s in('bank_walk','bank_cam'):put(FX,murmur(b-a),a,.15)
  if s in('bank_tv','bank_juice','bank_dunning'):put(FX,hum(b-a),a,.12)
  if s in('bank_lemon','bank_polaroid','t1_desk','t1_check'):put(FX,crickets(b-a),a,.5)
  if s.startswith('cls') or s in ('expert','t3_teacher','t4_humble'):put(FX,murmur(b-a),a,.12)
  if s.startswith('park') or s in ('t2_park','t2_rex','b1','b1_ask','b1_h','b1_rex'):put(FX,birds(b-a),a,.6)
  if s.startswith('cafe'):put(FX,murmur(b-a),a,.22)
  if s.startswith('hq'):put(FX,hum(b-a),a,.1)
  if s.startswith('gtr') or s.startswith('end'):put(FX,birds(b-a),a,.35)
prevc=None
for l in L:
  ex=l.get('ex',{})
  if 'banner' in ex:put(FX,whoosh(.6,True,.7),l['t0']-.25);put(FX,kick(.9),l['t0']+.05);put(FX,stamp(.5),l['t0']+.1);put(FX,sparkle(.3,.6),l['t0']+.15)
  c=ex.get('corner')
  if c and c!=prevc and 'banner' not in ex:put(FX,pop(.5,800),l['t0']+.05)
  prevc=c
i=idx['bank_walk'];k=lt(i)+.2
while k<lt(i)+3.2:put(FX,step(.5),k,pan=.3);k+=.4
put(FX,buzzer(.3),lt(i)+3.4)
i=idx['bank_cam'];put(FX,beep(.4,1800,.08),lt(i)+.2);put(FX,shine(.3),lt(i)+.8)
i=idx['bank_tv'];put(FX,static(.5),lt(i)+.1);put(FX,sting(.5),lt(i)+2.0)
i=idx['bank_juice'];put(FX,boing(.4),lt(i)+.2)
i=idx['bank_lemon'];put(FX,rustle(.5,.5),lt(i)+.4);put(FX,sparkle(.4,.8),lt(i)+2.5)
i=idx['bank_polaroid'];d=wt(i,'Polaroid');put(FX,click(.8),d);put(FX,flashS(.8),d);put(FX,scratch(.5),wt(i,'Probably'));put(FX,boing(.4),wt(i,'wrong'))
i=idx['bank_dunning'];put(FX,rustle(.6,.6),lt(i)+.2)
i=idx['title'];put(FX,whoosh(.8,True,.7),lt(i)+.6);put(FX,kick(1.),lt(i)+1.0);put(FX,sparkle(.5,1.),lt(i)+1.0)
i=idx['cls_test'];put(FX,scribble(1.6),lt(i)+.5)
i=idx['cls_stat'];put(FX,ding(.4),wt(i,'12th'));put(FX,boing(.5),wt(i,'62nd')+.3)
i=idx['cls_proud'];put(FX,sparkle(.4,1.),lt(i)+.3)
i=idx['cls_curse'];put(FX,stamp(.6),lt(i)+.3)
i=idx['cls_board'];put(FX,ding(.4),wt(i,'perfect'))
i=idx['park_rex2'];put(FX,stamp(.6),wt(i,'easy'))
i=idx['cafe_rex2'];put(FX,scratch(.4),lt(i)+.1);put(FX,stamp(.5),lt(i)+.6)
i=idx['park_unk']
for j in range(6):put(FX,pop(.4,700+j*80),lt(i)+.5+j*.35)
i=idx['circle_big'];put(FX,whoosh(1.5,True,.5),lt(i)+.5);put(FX,shine(.3),lt(i)+2.5)
i=idx['graph_draw'];put(FX,whoosh(.6,True,.5),wt(i,'Peak'));put(FX,whoosh(.8,False,.5),wt(i,'Valley'));put(FX,sparkle(.4,1.),wt(i,'Slope'))
i=idx['graph_meme'];put(FX,stamp(.8),wt(i,'meme'))
i=idx['gtr_day1'];put(FX,strum(.8),lt(i)+1.2);put(FX,strum(.7,98),lt(i)+2.6)
i=idx['gtr_easy'];put(FX,strum(.8,131),lt(i)+.1);put(FX,sparkle(.4,1.),lt(i)+1.0)
i=idx['gtr_month'];put(FX,strum(.7,110,True),lt(i)+.5);put(FX,strum(.7,117,True),lt(i)+2.5)
i=idx['gtr_awful'];put(FX,strum(.6,104,True),lt(i)+.1)
i=idx['quote_darwin'];put(FX,rustle(.4,.6),lt(i)+.3)
i=idx['twist'];put(FX,scratch(.5),lt(i)+.1);put(FX,stamp(.7),lt(i)+2.6)
i=idx['hats']
for f in ('doctor','cars','programmer','cooking'):put(FX,pop(.5,800),wt(i,f))
i=idx['drivers'];put(FX,ding(.4),wt(i,'93%'));put(FX,buzzer(.4),wt(i,'impossible'))
i=idx['hq_ego'];put(FX,whoosh(.9,False,.7),lt(i))
a=lt(idx['hq_ego2']);put(FX,siren(L[idx['hq_ego2']]['t1']-a,.35),a)
i=idx['expert'];put(FX,heart(.4),lt(i)+2.5)
i=idx['zip_q'];put(FX,pop(.5,900),lt(i)+2.0)
i=idx['zip_yale'];put(FX,whoosh(.5,False,.6),wt(i,'dropped'));put(FX,boing(.4),wt(i,'dropped')+.3)
i=idx['tricks'];put(FX,stamp(.8),wt(i,'4'));put(FX,sparkle(.5,1.),wt(i,'4'))
i=idx['t1_desk'];put(FX,scribble(1.0),lt(i)+1.0)
i=idx['t1_check'];put(FX,ding(.5),lt(i)+.4)
i=idx['t2_rex'];put(FX,boing(.4),lt(i)+2.5)
i=idx['t3_teacher'];put(FX,scribble(.8),lt(i)+.5);put(FX,stamp(.5),lt(i)+1.2)
i=idx['t3_mirror']
for f in ('coaches','editors','surgeons'):put(FX,pop(.5,700),wt(i,f))
i=idx['t4_humble'];put(FX,ding(.4),lt(i)+.6)
i=idx['b1_rex'];put(FX,boing(.3),lt(i)+.3)
i=idx['b1_you'];put(FX,sparkle(.4,1.),lt(i)+.3)
for s,ws in (('recap',('little','overconfident','less','everyone')),('recap2',('predict','Explain','feedback','know'))):
  i=idx[s]
  for f in ws:put(FX,ding(.35),wt(i,f)-.1);put(FX,whoosh(.3,True,.4),wt(i,f)-.2)
i=idx['end_gtr']
for j in range(4):put(FX,strum(.7,[110,98,131,123][j]),lt(i)+.3+j*1.6)
i=idx['outro'];put(FX,click(.8),lt(i)+2.2);put(FX,ding(.5),lt(i)+2.3);put(FX,sparkle(.4,1.),lt(i)+2.3)
i=idx['outro2'];put(FX,scratch(.4),wt(i,'Look')+.3);put(FX,kick(1.),lt(i)+1.8);put(FX,shine(.4),lt(i)+1.8)
# ---------------- voices ----------------
VO=np.zeros((2,N))
EFX={'N':'','W':',asetrate=48000*0.94,aresample=48000,atempo=1.06','H':',asetrate=48000*1.1,aresample=48000,atempo=0.91',
 'A':',asetrate=48000*1.12,aresample=48000,atempo=0.9,vibrato=f=9:d=0.25','M':',asetrate=48000*0.96,aresample=48000,atempo=1.04','F':',asetrate=48000*1.05,aresample=48000,atempo=0.95','R':',asetrate=48000*0.97,aresample=48000,atempo=1.03'}
for l in L:
  i=l['i'];spk=l['spk']
  raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f'tts/{i:03d}.wav','-af','aresample=48000'+EFX[spk]+',highpass=f=70,acompressor=threshold=0.1:ratio=3:attack=5:release=80','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True,check=True).stdout
  a=np.frombuffer(raw,np.float32).copy()
  if not np.isfinite(a).all() or np.abs(a).max()>4:
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f'tts/{i:03d}.wav','-af','aresample=48000'+EFX[spk].replace(',vibrato=f=9:d=0.25','')+',highpass=f=70,acompressor=threshold=0.1:ratio=3:attack=5:release=80','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(raw,np.float32).copy();print('refixed',i)
  pan={'A':-.2,'M':.2,'W':-.2,'H':.15,'F':.2,'R':.2}.get(spk,0)
  if spk=='N':a=verb(a,'room',.08)
  put(VO,a,l['vs'],.95,pan)
env=lp(np.abs(VO).mean(0),6);env=env/max(env.max(),1e-6);duck=1-.5*np.clip(env*4,0,1)
mix=VO+MUS*duck*1.26+FX*.32
mix=mix/np.abs(mix).max()*.9
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-af',f'atrim=0:{TL["T"]:.3f},loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','mix.wav'],input=mix.T.astype(np.float32).tobytes(),check=True)
for nm,x in (('VO',VO),('MUS',MUS*duck*1.26),('FX',FX*.32)):print(nm,round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1))
print('ok',round(TL['T'],2))
