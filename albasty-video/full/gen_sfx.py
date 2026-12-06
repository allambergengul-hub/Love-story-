import json,urllib.request,urllib.error,os,time
C={'hit':(4,"Deep cinematic horror impact boom with reverse whoosh, trailer hit"),
'hit2':(3,"Sharp horror jump scare string stinger, dissonant screech hit"),
'drip':(3,"Single heavy water drop falling onto fabric and then onto a wooden floor in a silent room, close, echo"),
'low':(5,"Low ominous pressure rumble, sub bass swell, horror"),
'metal':(2,"Steel knife blade sliding, soft metallic shing"),
'howl':(5,"Lonely village dog howling at night near a lake, distant"),
'knock':(3,"Three urgent knocks on an old wooden door at night"),
'door':(3,"Old wooden door closing softly, latch click"),
'door2':(3,"Old wooden door slammed open violently, bang"),
'creak':(5,"Leather whip slowly swinging on a nail, rope creaking, eerie"),
'baby':(5,"Newborn baby crying in a dark room, muffled, distant"),
'ting':(2,"Tiny bright metallic ting of a silver needle, magical shimmer"),
'needle':(4,"Sharp metallic ring followed by an inhuman female shriek that cuts off suddenly"),
'crawl':(4,"Something wet crawling fast across a wooden floor, scratching"),
'reeds':(22,"Wind through tall reeds by a lake at night, rustling, water lapping softly, frogs far away, ambience"),
'room':(20,"Silent old room at night, clock ticking slowly, faint wind outside, ambience"),
'roomnew':(20,"Quiet modern apartment at night, refrigerator hum, distant city traffic, ambience"),
'village':(20,"Quiet Kazakh village during the day, distant sheep, chickens, soft wind, ambience"),
'night':(20,"Village at night, crickets, distant dog, soft wind, ambience"),
'scare':(2,"Violent horror jump scare stinger, screeching dissonant violins and a deep boom, very sudden"),
'whisper':(8,"Creepy overlapping female whispers in a dark room, unintelligible, close to the ear, horror"),
'flicker':(3,"Kerosene oil lamp flame sputtering and flickering, glass rattling slightly"),
'drone':(20,"Dark horror drone, deep unsettling low hum with distant metallic scrapes, ambience"),
'breath':(4,"Slow raspy inhuman breathing very close, wet, horror"),
'heart':(10,"Slow heavy heartbeat, muffled, close, horror")}
for k,(d,p) in C.items():
  if os.path.exists(f'sfx/{k}.mp3'):continue
  body=json.dumps({"text":p,"duration_seconds":d,"prompt_influence":0.5}).encode()
  for t in range(8):
    try:
      data=urllib.request.urlopen(urllib.request.Request("https://api.elevenlabs.io/v1/sound-generation",data=body,headers={"xi-api-key":"dummy","Content-Type":"application/json"}),timeout=180).read();break
    except urllib.error.HTTPError as e:
      print('retry',k,e.code,flush=True);time.sleep(20)
  open(f'sfx/{k}.mp3','wb').write(data);print('ok',k,flush=True)
