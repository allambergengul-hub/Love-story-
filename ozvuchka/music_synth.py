import numpy as np, wave, sys
SR=44100; DUR=float(sys.argv[1]) if len(sys.argv)>1 else 15.5
N=int(SR*DUR); L=np.zeros(N); R=np.zeros(N)
def f(m): return 440*2**((m-69)/12)
def piano(m, t0, length=3.5, vel=0.25, pan=0.5):
    n=int(length*SR); t=np.arange(n)/SR; fr=f(m)
    env=np.exp(-t*(1.6+fr/900))*(1-np.exp(-t*300))
    s=sum(a*np.sin(2*np.pi*fr*h*t*(1+0.0004*h*h)) for h,a in [(1,1),(2,.45),(3,.2),(4,.1),(5,.05)])
    s*=env*vel; i=int(t0*SR); e=min(N,i+n)
    L[i:e]+=s[:e-i]*(1-pan); R[i:e]+=s[:e-i]*pan
def pad(ms, t0, length, vel=0.035):
    n=int(length*SR); t=np.arange(n)/SR
    env=np.minimum(1,t/1.5)*np.minimum(1,(length-t)/1.5).clip(0)
    s=sum(np.sin(2*np.pi*f(m)*t)+0.5*np.sin(2*np.pi*f(m)*1.003*t) for m in ms)*env*vel
    i=int(t0*SR); e=min(N,i+n); L[i:e]+=s[:e-i]; R[i:e]+=s[:e-i]
# A minor: Am F C G Am
chords=[(57,[45,57,60,64]),(53,[41,53,57,60]),(48,[48,55,60,64]),(55,[43,55,59,62])]
melody=[[76,74,72],[72,69,72],[67,72,76],[74,71,74]]
step=3.8; t=0.0; k=0
while t < DUR-0.5:
    root,ch=chords[k%4]
    pad(ch[1:], t, step+1.2)
    piano(ch[0], t, 4, 0.22, 0.45)
    arp=[ch[1],ch[2],ch[3],ch[2]+12 if ch[2]+12<84 else ch[2],ch[3],ch[2]]
    for j,m in enumerate(arp): piano(m, t+j*step/6, 3, 0.12, 0.35+0.3*(j%2))
    for j,m in enumerate(melody[k%4]): piano(m, t+0.95*j*step/3+0.2, 3.5, 0.10, 0.6)
    t+=step; k+=1
x=np.stack([L,R],1); fade=int(2.5*SR)
x[:int(1.2*SR)]*=np.linspace(0,1,int(1.2*SR))[:,None]; x[-fade:]*=np.linspace(1,0,fade)[:,None]
x/=np.abs(x).max()*1.12
w=wave.open('music_raw.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
