import re,sys,os,json,subprocess,base64,urllib.request,numpy as np
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'.');from lines import L;OUT='tts';os.makedirs(OUT,exist_ok=True)
# voices: N Mirjalol (uz), O Dilzoda (uz), H Bauyrzhan, S Nur, U Azhar; A/M reuse with pitch fx in mix
V={'N':'cfWx14ZbaEUT4BjIA5tH','O':'dQR1p9Ft6NUixxE7xn1l','H':'vY2S8PHajlkrBS0F2Mpt','S':'zUd7njkwDnRf7HMG4g8N','U':'biokABXKofsvZPlKbROC','L':'biokABXKofsvZPlKbROC','A':'zUd7njkwDnRf7HMG4g8N','M':'vY2S8PHajlkrBS0F2Mpt','B':'zUd7njkwDnRf7HMG4g8N','W':'cfWx14ZbaEUT4BjIA5tH','F':'zUd7njkwDnRf7HMG4g8N'}
def tts(text,voice):
  body=json.dumps({"text":text,"model_id":"eleven_v3","language_code":"kk"}).encode()
  for k in range(4):
    try:
      r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=pcm_24000",body,{"xi-api-key":"x","Content-Type":"application/json"})
      return json.load(urllib.request.urlopen(r,timeout=180))
    except Exception as e:
      print('retry',e,flush=True);import time;time.sleep(5*(k+1))
  raise SystemExit('tts failed')
def one(i):
  spk,disp,say,shot,ex=L[i];out=f'{OUT}/{i:03d}'
  if os.path.exists(out+'.json') and '-f' not in sys.argv:return
  say=say or re.sub(r'[\^~]','',disp).replace('_',' ')
  tag=ex.get('tag','');text=(tag+' '+say).strip()
  d=tts(text,V[spk]);a=np.frombuffer(base64.b64decode(d['audio_base64']),np.int16).astype(np.float32)/32768;sr=24000
  al=d['alignment'];ch=al['characters'];st=al['character_start_times_seconds'];en=al['character_end_times_seconds']
  s=''.join(ch);off=len(tag)+1 if tag else 0
  # sentence spans in say text
  sents=[x for x in re.split(r'(?<=[.!?…])\s+',say) if x];spans=[];p=0
  for x in sents:
    j=say.index(x,p);k=j+len(x);p=k
    cs=[c for c in range(off+j,off+k) if c<len(st) and ch[c].strip()]
    spans.append([st[cs[0]],en[cs[-1]]])
  t0=max(0,spans[0][0]-.04);t1=min(len(a)/sr,spans[-1][1]+.12)
  a=a[int(t0*sr):int(t1*sr)];a=a/max(1e-4,np.abs(a).max())*.89
  spans=[[x-t0,y-t0] for x,y in spans]
  subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le',out+'.wav'],input=a.tobytes(),check=True)
  json.dump({'dur':len(a)/sr,'sents':sents,'spans':spans},open(out+'.json','w'),ensure_ascii=False);print(i,spk,round(len(a)/sr,2),flush=True)
with ThreadPoolExecutor(4) as ex:list(ex.map(one,range(len(L))))
