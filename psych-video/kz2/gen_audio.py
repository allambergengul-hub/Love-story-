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
def wt(line,frag):
  r=next((w['t0'] for w in W if w['line']==line and frag.lower() in w['w'].lower()),None)
  if r is None:print('WT MISS',line,frag)
  return r if r is not None else L[line]['vs']
def wt_old(line,frag):return next((w['t0'] for w in W if w['line']==line and frag.lower() in w['w'].lower()),L[line]['vs'])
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
cue(0,B('tr_meet'),70,['Am','F','E','Am'],'mystery',-38,('dream',.4))
cue(B('tr_meet'),B('tr_turn'),92,['F','C','Dm','Bb'],'warm',-38)
cue(B('tr_turn'),B('tr_bye'),66,['Am','F','C','G'],'dream',-38,('dream',.5))
cue(B('tr_bye'),B('kit_lie'),92,['F','C','Dm','Bb'],'warm',-38)
cue(B('kit_lie'),B('title'),70,['Am','Dm','E','Am'],'anx',-39)
cue(B('title'),B('p1_contag'),110,['G','Em','C','D'],'show',-38,('room',.2))
cue(B('p1_contag'),B('p2_intro'),96,['Em','C','Am','G'],'mystery',-38,('dream',.4))
cue(B('p2_intro'),B('hq_in'),104,['Am','F','C','G'],'lab',-38,('room',.25))
cue(B('hq_in'),B('p3_other'),84,['Am','Dm','E','Am'],'anx',-39)
cue(B('p3_other'),B('p4_intro'),76,['Em','C','Am','G'],'mystery',-38,('dream',.45))
cue(B('p4_intro'),B('tips'),92,['F','C','Dm','Bb'],'warm',-38)
cue(B('tips'),B('recap'),112,['C','Am','F','G'],'bouncy',-38,('room',.25))
cue(B('recap'),B('end_kit'),104,['Am','F','C','G'],'lab',-38,('room',.25))
cue(B('end_kit'),B('outro'),66,['F','Am','Bb','C'],'dream',-38,('dream',.5))
cue(B('outro'),TL['T'],116,['C','Am','F','G'],'bouncy',-35,('room',.25))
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
def snip(v=1.):x=np.zeros(int(.3*SR));a=hp(noise(.05),3000)*np.exp(-tt(.05)*80);x[:len(a)]+=a*v;x[int(.12*SR):int(.12*SR)+len(a)]+=a*v;return x
def water(d):t=tt(d);return lp(noise(d),400)*.4*(.7+.3*np.sin(2*np.pi*.2*t))
def blub(v=1.):t=tt(.15);return v*np.sin(2*np.pi*np.cumsum(300+900*t/.15)/SR)*np.exp(-t*20)*.5

def steps(i,a,b,dt=.4):
  k=a
  while k<b:put(FX,step(.5),k,pan=.2);k+=dt
def buzz(v=1.):t=tt(.5);return v*lp(np.sin(2*np.pi*180*t)*(np.sin(2*np.pi*22*t)>0),900)*.5
def coin(v=1.):x=beep(v,1975,.06);y=beep(v,2637,.25);z=np.zeros(int(.35*SR));z[:len(x)]+=x;z[int(.06*SR):int(.06*SR)+len(y)]+=y;return z
def heartbeat(d):
  x=np.zeros(int(d*SR));k=0
  while k<d-.4:
    for o,v in ((0,1),(.18,.7)):a=thud(.5*v);s=int((k+o)*SR);x[s:s+len(a)]+=a[:len(x)-s]
    k+=.55
  return x
def wind(d):t=tt(d);return lp(noise(d),500)*.5*(.6+.4*np.sin(2*np.pi*.15*t))

OFFS=('off_arrive','off_boss','off_thanks','off_inside','off_voice','off_prep','off_clap','off_lucky','off_spy','why_dk3','why_back','why_back2','why_new','good_study','good_why','t3_rewrite','t4_send','end_pres','end_boss','end_beat','end_h')
def applause(d):t=tt(d);return bp(noise(d),800,5000)*.6*np.minimum(1,t*3)*np.minimum(1,(d-t)*1.5)*(.7+.3*np.abs(np.sin(2*np.pi*7*t)))
def typing(d):
  x=np.zeros(int(d*SR));k=0
  while k<d-.1:a=wood(2400+np.random.rand()*600,.15);s=int(k*SR);x[s:s+len(a)]+=a[:len(x)-s];k+=.08+np.random.rand()*.12
  return x
def clack(d):
  x=lp(noise(d),260)*.5;k=0.
  while k<d-.3:
    for o in (0,.11):a=thud(.35);a=a+hp(noise(.3),1500)*np.exp(-tt(.3)*40)*.25;i=int((k+o)*SR);x[i:i+len(a)]+=a[:len(x)-i]
    k+=.92
  return x
def glass(v=1.):t=tt(.6);return v*(np.sin(2*np.pi*2350*t)+.5*np.sin(2*np.pi*3710*t))*np.exp(-t*9)*.25
TRS=('hk_whisper','hk_who','hk_back','tr_meet','tr_tea','tr_thanks','tr_where','tr_home','tr_small','tr_turn','tr_confess','tr_reply','tr_story','tr_h2','tr_night','tr_dark','tr_bye','r1_a','r1_b','r1_c','p4_limit')
KITS=('hk_secret','kit_home','kit_ask','kit_lie','kit_beat','r3_a','r3_b','r3_c','p4_write','p4_close','p4_but','t1_do','end_kit','end_say','end_told','end_mom','end_sleep')
for l in L:
  s=l['shot'];a,b=l['t0'],l['t1'];st=s.split('_')[0]
  if s in TRS:put(FX,clack(b-a),a,.9)
  if st=='hq':put(FX,hum(b-a),a,.1)
  if st=='p1' and s in('p1_old','p1_air','p1_result'):put(FX,murmur(b-a),a,.1)
  if s in('t2_h','t2_d','t2_ok','t3_say','t3_reply','t3_why'):put(FX,murmur(b-a),a,.14)
  if s in('p3_net','p3_why','p3_chat','p3_danger'):put(FX,wind(b-a)*.5,a,.25)
prevc=None
for l in L:
  ex=l.get('ex',{})
  if 'banner' in ex:put(FX,whoosh(.6,True,.7),l['t0']-.25);put(FX,kick(.9),l['t0']+.05);put(FX,stamp(.5),l['t0']+.1);put(FX,sparkle(.3,.6),l['t0']+.15)
  c=ex.get('corner')
  if c and c!=prevc and 'banner' not in ex:put(FX,pop(.5,800),l['t0']+.05)
  prevc=c
# ---- cold-open hook ----
i=idx['hk_whisper'];put(FX,kick(1.3),0.02);put(FX,sting(.6),0.05);put(FX,heartbeat(L[i]['t1']+1.5)*1.0,0.1)
i=idx['hk_who'];put(FX,stamp(.8),lt(i)+.4)
i=idx['hk_secret'];put(FX,whoosh(.5,True,.7),lt(i)-.2);put(FX,kick(1.1),wt(i,'анасына'));put(FX,stamp(.8),wt(i,'анасына'))
i=idx['hk_why'];put(FX,kick(1.3),lt(i));put(FX,whoosh(.7,True,.8),lt(i)-.15);put(FX,sting(.5),lt(i)+.1)
i=idx['hk_promise']
for w in [lt(i)]+[wt(i,f) for f in ('қулығын','себебін','үйренуге')]:put(FX,whoosh(.35,True,.7),w-.12);put(FX,kick(.8),w)
i=idx['hk_back'];put(FX,scratch(.8),lt(i)+L[i]['t1']*0+ (L[i]['t1']-L[i]['t0'])*.35-.1);put(FX,whoosh(1.2,False,.8),lt(i)+(L[i]['t1']-L[i]['t0'])*.35)
# ---- story ----
i=idx['tr_tea'];put(FX,glass(.8),lt(i)+.2);put(FX,glass(.6),lt(i)+.5)
i=idx['tr_thanks'];put(FX,glass(.5),lt(i)+.1)
i=idx['tr_turn'];put(FX,sting(.35),L[i]['t1']-.6)
i=idx['tr_confess'];put(FX,heartbeat(L[i]['t1']-lt(i))*.8,lt(i));put(FX,stamp(.6),wt(i,'шығып'))
i=idx['tr_reply'];put(FX,ding(.4),lt(i)+1.6)
i=idx['tr_bye'];steps(i,wt(i,'қоштасты')+1.5,wt(i,'қоштасты')+3.0);put(FX,sparkle(.3,.8),lt(i)+.2)
i=idx['kit_home'];put(FX,glass(.5),lt(i)+.6)
i=idx['kit_lie'];put(FX,sting(.4),lt(i)+.9)
i=idx['title'];put(FX,whoosh(.8,True,.7),lt(i)+.6);put(FX,kick(1.),lt(i)+1.0);put(FX,sparkle(.5,1.),lt(i)+1.0)
i=idx['p1_stat'];put(FX,stamp(.7),lt(i)+.2)
for j in range(13):put(FX,pop(.3,600+j*50),lt(i)+.3+j*.12)
put(FX,sting(.4),wt(i,'бесеуін'))
for s in ('p1_contag','p1_you','p1_heavy','p1_mind','p4_proverb','p4_practice','p4_load','t2_do'):put(FX,whoosh(.4,True,.5),lt(idx[s])+.2)
i=idx['p2_intro'];put(FX,stamp(.8),wt(i,'себебі'))
i=idx['r2_b']
for f in ('жақсы','мықты'):put(FX,pop(.5,900),wt(i,f))
put(FX,scratch(.5),wt(i,'сынады'))
i=idx['r3_a'];put(FX,sting(.4),wt(i,'уайымдайды'))
i=idx['r4_a'];w=wt(i,'ауыл')-.4
for j in range(6):put(FX,pop(.35,700+j*80),w+.18*(j+1))
put(FX,murmur(2.0)*.8,w,.15)
i=idx['hq_in'];put(FX,whoosh(.9,False,.7),lt(i))
i=idx['hq_alarm'];put(FX,siren(L[i]['t1']-lt(i),.25),lt(i))
i=idx['hq_mgr'];put(FX,ding(.4),wt(i,'кетеді'))
i=idx['p3_other']
for f in ('Таксист','Шаштараз','көрші'):put(FX,pop(.5,850),wt(i,f)-.2)
i=idx['p3_net']
for j in range(2):put(FX,notif(.5),lt(i)+1+j*.8)
i=idx['p3_chat']
for j in range(3):put(FX,typing(.6),lt(i)+.2+j*1.6,.35);put(FX,notif(.4),lt(i)+1.0+j*1.6)
i=idx['p3_danger'];put(FX,buzzer(.5),lt(i)+.3)
i=idx['p4_write'];put(FX,scribble(2.5),lt(i)+1.0,.4)
i=idx['p4_result'];put(FX,ding(.4),wt(i,'сирек'))
i=idx['tips'];put(FX,stamp(.8),wt(i,'кеңес'));put(FX,sparkle(.5,1.),wt(i,'кеңес'))
i=idx['t1_do'];put(FX,scribble(2.0),lt(i)+.5,.4)
i=idx['t2_onion']
for f in ('ауа','арманың','терең'):put(FX,pop(.5,700),wt(i,f)-.2)
i=idx['t2_d'];put(FX,boing(.3),lt(i)+.1)
i=idx['t2_ok'];put(FX,ding(.5),lt(i)+.6);put(FX,sparkle(.3,.8),lt(i)+.6)
i=idx['t3_reply'];put(FX,ding(.5),wt(i,'Мен'))
i=idx['t4_do'];put(FX,ding(.4),wt(i,'кәсіби'))
i=idx['bonus'];put(FX,stamp(.7),lt(i)+.6)
i=idx['bonus2'];put(FX,sparkle(.5,1.),lt(i)+.3)
for s,ws in (('recap',('салдары','бейнең','аяйсың','ел не')),('recap2',('қағазға','Кішкентайдан','өзің','маманға'))):
  i=idx[s]
  for f in ws:put(FX,ding(.35),wt(i,f.split()[0])-.1);put(FX,whoosh(.3,True,.4),wt(i,f.split()[0])-.2)
i=idx['end_kit'];put(FX,glass(.4),lt(i)+.5)
i=idx['end_mom'];put(FX,sparkle(.4,1.),wt(i,'Бірге'))
i=idx['end_sleep'];put(FX,sparkle(.4,1.2),lt(i)+.3)
i=idx['outro'];put(FX,click(.8),lt(i)+2.2);put(FX,ding(.5),lt(i)+2.3);put(FX,sparkle(.4,1.),lt(i)+2.3)
i=idx['outro2'];put(FX,boing(.4),lt(i)+.2);put(FX,kick(1.),lt(i)+2.5);put(FX,shine(.4),lt(i)+2.5)
# ---------------- voices ----------------
VO=np.zeros((2,N))
EFX={'N':'','W':',asetrate=48000*0.94,aresample=48000,atempo=1.06','H':',asetrate=48000*1.04,aresample=48000,atempo=0.96',
 'A':',asetrate=48000*1.12,aresample=48000,atempo=0.9,vibrato=f=9:d=0.25','M':',asetrate=48000*0.96,aresample=48000,atempo=1.04','F':',asetrate=48000*1.05,aresample=48000,atempo=0.95','R':',asetrate=48000*0.97,aresample=48000,atempo=1.03','L':'','S':'','O':'','U':',asetrate=48000*0.98,aresample=48000,atempo=1.02'}
for l in L:
  i=l['i'];spk=l['spk']
  raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f'tts/{i:03d}.wav','-af','aresample=48000'+EFX[spk]+',highpass=f=70,acompressor=threshold=0.1:ratio=3:attack=5:release=80','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True,check=True).stdout
  a=np.frombuffer(raw,np.float32).copy()
  if not np.isfinite(a).all() or np.abs(a).max()>4:
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f'tts/{i:03d}.wav','-af','aresample=48000'+EFX[spk].replace(',vibrato=f=9:d=0.25','')+',highpass=f=70,acompressor=threshold=0.1:ratio=3:attack=5:release=80','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(raw,np.float32).copy();print('refixed',i)
  pan={'A':-.2,'M':.2,'W':-.2,'H':.15,'F':.2,'R':.2,'L':.2,'S':.2,'O':-.15,'U':.2}.get(spk,0)
  if spk=='N':a=verb(a,'room',.08)
  put(VO,a,l['vs'],.95,pan)
env=lp(np.abs(VO).mean(0),6);env=env/max(env.max(),1e-6);duck=1-.7*np.clip(env*4,0,1)
mix=VO*1.0+MUS*duck*.42+FX*.12
mix=mix/np.abs(mix).max()*.9
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-af',f'atrim=0:{TL["T"]:.3f},loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','mix.wav'],input=mix.T.astype(np.float32).tobytes(),check=True)
for nm,x in (('VO',VO),('MUS',MUS*duck*.42),('FX',FX*.12)):print(nm,round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1))
print('ok',round(TL['T'],2))
