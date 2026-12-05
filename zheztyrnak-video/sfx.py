import json,sys,urllib.request
text,dur,out=sys.argv[1],float(sys.argv[2]),sys.argv[3]
body=json.dumps({"text":text,"duration_seconds":dur,"prompt_influence":0.5}).encode()
req=urllib.request.Request("https://api.elevenlabs.io/v1/sound-generation",data=body,headers={"xi-api-key":"dummy","Content-Type":"application/json"})
open(out,'wb').write(urllib.request.urlopen(req).read());print('ok',out)
