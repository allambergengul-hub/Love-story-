import json,sys,base64,urllib.request
vid,text,out=sys.argv[1],sys.argv[2],sys.argv[3]
body=json.dumps({"text":text,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":0.55,"similarity_boost":0.8,"style":0.25,"use_speaker_boost":True}}).encode()
req=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{vid}/with-timestamps",data=body,headers={"xi-api-key":"dummy","Content-Type":"application/json"})
d=json.load(urllib.request.urlopen(req))
open(out+'.mp3','wb').write(base64.b64decode(d['audio_base64']))
json.dump(d['alignment'],open(out+'.json','w'))
print('ok',d['alignment']['character_end_times_seconds'][-1])
