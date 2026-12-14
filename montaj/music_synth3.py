import numpy as np, wave, sys
SR=44100; DUR=float(sys.argv[1]); N=int(SR*DUR)
L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(7)
def f(m): return 440*2**((m-69)/12)
def put(s,t0,pan=0.5):
    i=int(t0*SR); e=min(N,i+len(s))
    if e>i: L[i:e]+=s[:e-i]*(1-pan)*2**.5*.7; R[i:e]+=s[:e-i]*pan*2**.5*.7
def piano(m,t0,vel,length=4.0,pan=0.5):
    n=int(length*SR); t=np.arange(n)/SR; fr=f(m)
    env=np.exp(-t*(1.2+fr/1100))*(1-np.exp(-t*250))
    s=sum(a*np.sin(2*np.pi*fr*h*t*(1+0.0003*h*h)+h) for h,a in [(1,1),(2,.5),(3,.22),(4,.12),(5,.06),(6,.03)])
    put(s*env*vel,t0,pan)
def strings(ms,t0,length,vel,att=1.4):
    n=int(length*SR); t=np.arange(n)/SR
    env=np.clip(np.minimum(t/att,(length-t)/1.6),0,1)**1.5
    s=np.zeros(n)
    for m in ms:
        for d in (-0.004,0,0.0045):
            fr=f(m)*(1+d); vib=1+0.003*np.sin(2*np.pi*5.2*t+rng.random()*6)
            ph=2*np.pi*np.cumsum(fr*vib)/SR
            s+=sum(np.sin(h*ph)/h**1.4 for h in range(1,9))
    s*=env*vel/len(ms)
    i=int(t0*SR); e=min(N,i+n); L[i:e]+=s[:e-i]*0.95; R[i:e]+=s[:e-i]*1.05
def boom(t0,vel):
    n=int(3*SR); t=np.arange(n)/SR
    s=(np.sin(2*np.pi*(55*np.exp(-t*0.6))*t)*np.exp(-t*1.6)+0.3*rng.standard_normal(n)*np.exp(-t*25))*vel
    put(s,t0)
def swell(t0,length,vel):
    n=int(length*SR); t=np.arange(n)/SR; noise=rng.standard_normal(n)
    k=np.ones(200)/200; noise=np.convolve(noise,k,'same')
    put(noise*(t/length)**3*vel,t0)
# progression (Am F C G | F G Am E | Am F C G | F G Am)
prog=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62]),
      (41,[57,60,65]),(43,[55,59,62]),(45,[57,60,64]),(40,[56,59,64]),
      (45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62]),
      (41,[57,60,65]),(43,[55,59,62]),(45,[57,60,64,69])]
mel=[[76,None,74,72],[72,None,69,None],[67,None,72,76],[74,None,None,71],
     [72,74,76,77],[79,None,77,76],[76,None,None,None],[71,None,None,None],
     [81,None,79,76],[77,None,76,72],[79,None,76,72],[74,None,71,74],
     [77,76,74,72],[74,None,71,None],[69,None,None,None]]
step=2.2  # seconds per chord
k=0
while 0.4+k*step < DUR-1:
    b,ch=prog[k%15]; t=0.4+k*step
    sec=0 if t<DUR*0.3 else (1 if t<DUR*0.62 else 2)
    sv=[0.10,0.20,0.34][sec]
    strings(ch,t,step+1.4,sv)
    strings([b,b+12],t,step+1.4,sv*0.9,att=0.8)
    piano(b,t,0.20+0.08*sec,5,0.45)
    for j in range(4):
        m=mel[k%15][j]
        if m: piano(m,t+j*step/4,0.16+0.05*sec,4,0.58)
        a=[ch[0],ch[1],ch[2],ch[1]][j]; piano(a,t+j*step/4+step/8,0.06+0.02*sec,2.5,0.35)
    k+=1
# accents: door, transition, climax
BO=[float(x) for x in sys.argv[2].split(",")]
for tb,v in zip(BO,[0.5]+[0.55]*(len(BO)-2)+[0.9]): boom(tb,v)
swell(BO[1]-2.0,2.0,0.05); swell(BO[-1]-2.4,2.4,0.06)
x=np.stack([L,R],1)
fi=int(1.5*SR); fo=int(3.5*SR)
x[:fi]*=np.linspace(0,1,fi)[:,None]; x[-fo:]*=np.linspace(1,0,fo)[:,None]**1.5
x/=np.abs(x).max()*1.1
w=wave.open('music2_raw.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
