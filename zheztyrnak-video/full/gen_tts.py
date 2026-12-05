import json,base64,urllib.request,os,sys,concurrent.futures as cf
sys.path.insert(0,'.');from lines import L;from tags import tagged
V={'N':'nPczCjzI2devNBz1zQrb','G':os.environ.get('GV','FRVFjgtFKQ4rMUQm94rj'),'Z':'pFZP5JQG7iQjIQuC4Bku','A':'TX3LPaxmHKxFdv7VOQHJ','K':'iP95p4xoKVk53GoZ742B'}
ST={'N':(0.55,0.8,0.25),'G':(0.5,0.8,0.3),'Z':(0.35,0.75,0.55),'A':(0.4,0.8,0.45),'K':(0.5,0.8,0.3)}
def job(i):
  spk,text,_,_=L[i]
  out=f'tts3/{i:03d}'
  text=tagged(i,text)
  if spk not in V or os.path.exists(out+'.json'):return i
  prev=' '.join(L[j][1] for j in range(max(0,i-2),i) if L[j][0]==spk)[-300:]
  nxt=L[i+1][1] if i+1<len(L) and L[i+1][0]==spk else ''
  st,sb,sty=ST[spk]
  body={"text":text,"model_id":"eleven_v3","voice_settings":{"stability":0.5}}
  req=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V[spk]}/with-timestamps",data=json.dumps(body).encode(),headers={"xi-api-key":"dummy","Content-Type":"application/json"})
  import time
  for k in range(8):
    try:
      d=json.load(urllib.request.urlopen(req,timeout=180));break
    except Exception as e:
      if k==7:raise
      time.sleep(15)
  open(out+'.mp3','wb').write(base64.b64decode(d['audio_base64']));json.dump(d['alignment'],open(out+'.json','w'))
  return i
idx=[int(a) for a in sys.argv[1:]] or range(len(L))
with cf.ThreadPoolExecutor(3) as ex:
  for i in ex.map(job,idx):pass
print('done',len(L))
