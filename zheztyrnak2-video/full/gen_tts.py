# Free offline TTS (Kokoro). Each sentence is generated separately so sentence timing is exact;
# characters inside a sentence are spread by length (punctuation gets extra weight). Writes tts/NNN.mp3 + alignment json.
import re,sys,os,json,subprocess,numpy as np
sys.path.insert(0,'.');from lines import L
from kokoro_onnx import Kokoro
K=Kokoro('/home/user/kokoro/kokoro-v1.0.onnx','/home/user/kokoro/voices-v1.0.bin')
V={'N':('am_michael','en-us',1.06),'T':('am_michael','en-us',1.04),'A':('bm_lewis','en-gb',0.84),'G':('bf_alice','en-gb',0.86),
   'Z':('af_nicole','en-us',0.86),'Q':('bm_lewis','en-gb',0.84),'Y':('af_heart','en-us',1.02),'C':('af_sky','en-us',0.9),'W':('af_heart','en-us',1.0),'M':('bm_george','en-gb',0.84)}
SLOW=('whisper','slowly','ominous','softly','quietly','weak','sleepy','tired')
def mood_speed(text):
  tags=' '.join(re.findall(r'\[([^\]]*)\]',text)).lower()
  if any(w in tags for w in SLOW):return 0.94
  if any(w in tags for w in ('urgent','desperate','screaming','shouting','laughing','excited')):return 1.07
  return 1.0
def clean(s):return re.sub(r'\s+',' ',re.sub(r'\[[^\]]*\]\s*','',s)).strip()
def trim(a,sr):
  e=np.abs(a)>0.012;idx=np.where(e)[0]
  if len(idx)==0:return a[:int(sr*0.2)]
  return a[max(idx[0]-int(.03*sr),0):idx[-1]+int(.06*sr)]
def job(i):
  spk,text,_,_=L[i];out=f'tts/{i:03d}'
  if spk not in V or os.path.exists(out+'.json'):return
  voice,lang,sp=V[spk];sp*=mood_speed(text);plain=clean(text)
  sents=[s for s in re.split(r'(?<=[.!?…])\s+',plain) if s]
  sr=24000;audio=[];chars=[];st=[];en=[];t=0.0
  for j,s in enumerate(sents):
    say=s.replace('…','...')
    if s.isupper():say=s.capitalize()  # all-caps reads as letters otherwise
    a,sr=K.create(say,voice=voice,speed=sp,lang=lang);a=trim(np.asarray(a,dtype=np.float32),sr);d=len(a)/sr
    w=np.array([3.0 if c in ',;:—' else 1.0 if c!=' ' else 0.6 for c in s]);cum=np.concatenate([[0],np.cumsum(w)])/w.sum()*d*0.97
    for k,c in enumerate(s):chars.append(c);st.append(t+cum[k]);en.append(t+cum[k+1])
    audio.append(a);t+=d
    if j<len(sents)-1:
      gap=0.45 if s.endswith('…') else 0.32 if s.endswith(('.','!','?')) else 0.25
      audio.append(np.zeros(int(gap*sr),np.float32));chars.append(' ');st.append(t);en.append(t+gap);t+=gap
  a=np.concatenate(audio);a=a/max(np.abs(a).max(),1e-6)*0.89
  subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','160k',out+'.mp3'],input=a.tobytes(),check=True)
  json.dump(dict(characters=chars,character_start_times_seconds=[round(x,3) for x in st],character_end_times_seconds=[round(x,3) for x in en]),open(out+'.json','w'))
  print(i,spk,round(t,1),flush=True)
for i in ([int(a) for a in sys.argv[1:]] or range(len(L))):job(i)
print('done')
