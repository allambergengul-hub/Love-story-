import json,base64,urllib.request,os,sys,time,concurrent.futures as cf
sys.path.insert(0,'.');from lines import L
V={'N':'nPczCjzI2devNBz1zQrb','K':'XrExE9yKIg1WjnnlVkGX','A':'pFZP5JQG7iQjIQuC4Bku','P':'pFZP5JQG7iQjIQuC4Bku','Y':'Xb7hH8MSUJpSbSDYk0k2','X':'Xb7hH8MSUJpSbSDYk0k2'}
STAB={'N':0.5,'K':0.5,'A':0.5,'P':0.0,'Y':0.5,'X':0.0}
def job(i):
  spk,text,_,_=L[i];out=f'tts/{i:03d}'
  if spk not in V or os.path.exists(out+'.json'):return i
  body={"text":text,"model_id":"eleven_v3","voice_settings":{"stability":STAB[spk]}}
  req=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V[spk]}/with-timestamps",data=json.dumps(body).encode(),headers={"xi-api-key":"dummy","Content-Type":"application/json"})
  for k in range(8):
    try:d=json.load(urllib.request.urlopen(req,timeout=180));break
    except Exception as e:
      print('retry',i,e,flush=True)
      if k==7:raise
      time.sleep(15)
  open(out+'.mp3','wb').write(base64.b64decode(d['audio_base64']));json.dump(d['alignment'],open(out+'.json','w'));return i
idx=[int(a) for a in sys.argv[1:]] or range(len(L))
with cf.ThreadPoolExecutor(3) as ex:
  for i in ex.map(job,idx):pass
print('done',len(L))
