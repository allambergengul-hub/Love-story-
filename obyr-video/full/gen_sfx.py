import json,urllib.request,urllib.error,os,time
C={'hit':(4,"Deep cinematic horror impact boom with reverse whoosh, trailer hit"),
'hit2':(3,"Sharp horror jump scare string stinger, dissonant screech hit"),
'low':(5,"Low ominous pressure rumble, sub bass swell, horror"),
'scare':(2,"Violent horror jump scare stinger, screeching dissonant violins and a deep boom, very sudden"),
'breath':(4,"Slow raspy warm breathing coming out of a hole in the ground, wet, horror"),
'howl':(6,"Many village dogs howling together at night, eerie, distant and close"),
'thud':(3,"Heavy wooden stake driven hard into earth with one violent strike, deep thud"),
'scream':(5,"The ground itself screaming, inhuman distorted roar coming from under the earth, horror"),
'rumble':(5,"Earth shaking and rumbling under the ground, deep, low, horror"),
'roll':(6,"A burning ball rolling and crackling across dry ground, fire hiss and whoosh, approaching"),
'night':(20,"Quiet village at night in autumn, crickets, distant dog barking, wind through dry grass, ambience"),
'graves':(20,"Cemetery on the steppe at midnight, cold wind, dry grass rustling, very quiet, ambience"),
'room':(20,"Quiet old room at night, ticking wall clock, faint wind outside, ambience"),
'day':(20,"Village morning, roosters, distant cows, a train passing far away, ambience"),
'heart':(10,"Slow heavy heartbeat, muffled, close, horror"),
'drone':(20,"Dark horror drone, deep unsettling low hum with distant metallic scrapes, ambience"),
'whisper':(8,"Creepy overlapping whispers of a girl's voice, unintelligible, close to the ear, horror"),
'stove':(3,"Pills thrown into a burning stove, fire flaring up, crackle"),
'dig':(5,"Excavator digging earth, engine and metal bucket scraping soil"),
}
for k,(d,p) in C.items():
  if os.path.exists(f'sfx/{k}.mp3'):continue
  body=json.dumps({"text":p,"duration_seconds":d,"prompt_influence":0.5}).encode()
  for t in range(8):
    try:
      data=urllib.request.urlopen(urllib.request.Request("https://api.elevenlabs.io/v1/sound-generation",data=body,headers={"xi-api-key":"dummy","Content-Type":"application/json"}),timeout=180).read();break
    except urllib.error.HTTPError as e:
      print('retry',k,e.code,flush=True);time.sleep(20)
  open(f'sfx/{k}.mp3','wb').write(data);print('ok',k,flush=True)
