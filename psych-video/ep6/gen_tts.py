import re,sys,os,json,subprocess,numpy as np
sys.path.insert(0,'.');from lines import L;OUT='tts'
from kokoro_onnx import Kokoro
K=Kokoro('/home/user/kokoro/kokoro-v1.0.onnx','/home/user/kokoro/voices-v1.0.bin')
V={'N':('am_michael','en-us',1.13),'B':('am_puck','en-us',1.18),'W':('bm_lewis','en-gb',1.08),'H':('am_echo','en-us',1.12),'F':('am_fenrir','en-us',1.1),'A':('am_puck','en-us',1.2),'M':('bm_george','en-gb',1.05),'U':('bm_daniel','en-gb',1.05),'R':('am_onyx','en-us',1.12),'L':('af_sky','en-us',1.05),'S':('am_liam','en-us',1.1),'O':('bf_emma','en-gb',1.05)}
def trim(a,sr):
  idx=np.where(np.abs(a)>0.012)[0]
  return a[max(idx[0]-int(.03*sr),0):idx[-1]+int(.06*sr)]
for i,(spk,disp,say,shot,ex) in enumerate(L):
  out=f'{OUT}/{i:03d}'
  if os.path.exists(out+'.json') and '-f' not in sys.argv:continue
  voice,lang,sp=V[spk];say=say or re.sub(r'[\^~]','',disp).replace('_',' ')
  sents=[s for s in re.split(r'(?<=[.!?])\s+',say.replace('…','...')) if s]
  sr=24000;audio=[];spans=[];t=0
  for j,s in enumerate(sents):
    a,sr=K.create(s,voice=voice,speed=sp,lang=lang);a=trim(np.asarray(a,np.float32),sr)
    spans.append([t,t+len(a)/sr]);audio.append(a);t+=len(a)/sr
    if j<len(sents)-1:
      g=.16 if s.endswith(('...',':')) else .1;audio.append(np.zeros(int(g*sr),np.float32));t+=g
  a=np.concatenate(audio);a=a/np.abs(a).max()*.89
  subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le',out+'.wav'],input=a.tobytes(),check=True)
  json.dump({'dur':t,'sents':sents,'spans':spans},open(out+'.json','w'));print(i,spk,round(t,2),flush=True)
