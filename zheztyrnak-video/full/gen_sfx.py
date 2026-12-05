import json,urllib.request,urllib.error,os,time
C={'claw':(4,"Three slow sharp metallic taps of a copper claw on stone, tink, tink, tink, eerie silence between"),
'hit':(4,"Deep cinematic horror impact boom with reverse whoosh, trailer hit"),
'hit2':(3,"Sharp horror jump scare string stinger, dissonant screech hit"),
'gallop':(6,"A single horse galloping fast across dry ground, passing by, panicked whinny"),
'drip':(4,"Water dripping deep inside an old stone well, echoing, hollow"),
'growl':(4,"Big dog growling low and menacing, close"),
'hum':(10,"Distant eerie woman humming a slow sad lullaby without words, echoing in ruins at night"),
'step':(1.5,"Single soft footstep on dry sand and gravel, close"),
'whoosh':(2,"Fast aggressive whoosh lunge"),
'fireburst':(3,"Burning branch swung fast through air, whoosh of fire and sparks"),
'scream':(4,"Inhuman monster scream that sounds like metal scraping metal, horror"),
'bark':(3,"Large dog barking aggressively and attacking, snarling"),
'wind':(22,"Cold night wind blowing softly over an empty steppe, dry grass rustling, ambient, no music"),
'fire':(20,"Small campfire crackling and popping softly at night, close"),
'crickets':(20,"Night crickets chirping in the steppe, calm ambience"),
'birds':(15,"Early morning birds in the steppe at dawn, soft wind"),
'room':(15,"Quiet room ambience at night, wood stove crackling softly, clock ticking")}
for k,(d,p) in C.items():
  if os.path.exists(f'sfx/{k}.mp3'):continue
  body=json.dumps({"text":p,"duration_seconds":d,"prompt_influence":0.5}).encode()
  for t in range(6):
    try:
      data=urllib.request.urlopen(urllib.request.Request("https://api.elevenlabs.io/v1/sound-generation",data=body,headers={"xi-api-key":"dummy","Content-Type":"application/json"}),timeout=180).read();break
    except urllib.error.HTTPError as e:
      if e.code==429:time.sleep(20);continue
      raise
  open(f'sfx/{k}.mp3','wb').write(data);print('ok',k,flush=True)
