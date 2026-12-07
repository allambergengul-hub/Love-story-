import json,urllib.request,urllib.error,os,time
C={'hit':(4,"Deep cinematic horror impact boom with reverse whoosh, trailer hit"),
'hit2':(3,"Sharp horror jump scare string stinger, dissonant screech hit"),
'low':(5,"Low ominous pressure rumble, sub bass swell, horror"),
'metal':(2,"Iron scraping on iron, harsh metallic grind"),
'ting':(2,"Tiny bright magical shimmer ting, folk fairy tale"),
'wind':(5,"Sudden strong winter wind gust rising into a howling blizzard"),
'crawl':(4,"Something heavy running fast on all fours through deep snow, panting, getting closer"),
'crack':(4,"Huge trees bursting out of frozen ground, wood cracking and creaking, magical"),
'scream':(4,"Inhuman old woman's furious scream layered with several voices, distant, horror"),
'rumble':(5,"Mountain rising out of the earth, deep rock grinding rumble, magical"),
'water':(4,"Huge splash and rushing water spreading, ice cracking at the edges, magical"),
'drink':(5,"Monstrous loud gulping and slurping of water by several mouths, horror"),
'scrape':(4,"Slow rhythmic scraping of a blade on a whetstone, three strokes, close, quiet room"),
'door2':(3,"Felt door flap of a yurt thrown open violently, wind rushing in"),
'drip':(3,"Single heavy water drop in a silent room, echo"),
'scare':(2,"Violent horror jump scare stinger, screeching dissonant violins and a deep boom, very sudden"),
'breath':(4,"Slow raspy inhuman breathing very close, wet, horror"),
'blizzard':(22,"Howling winter blizzard in an open steppe, snow hissing, deep wind gusts, ambience"),
'fire':(20,"Inside a felt yurt during a snowstorm, crackling dung fire, muffled wind outside, ambience"),
'winter':(20,"Quiet winter steppe morning, soft wind, distant sheep, crunching snow, ambience"),
'heart':(10,"Slow heavy heartbeat, muffled, close, horror"),
'drone':(20,"Dark horror drone, deep unsettling low hum with distant metallic scrapes, ambience"),
'whisper':(8,"Creepy overlapping old women's whispers, unintelligible, close to the ear, horror"),
'hum':(10,"An old woman humming a slow creepy lullaby softly, close, no words")}
for k,(d,p) in C.items():
  if os.path.exists(f'sfx/{k}.mp3'):continue
  body=json.dumps({"text":p,"duration_seconds":d,"prompt_influence":0.5}).encode()
  for t in range(8):
    try:
      data=urllib.request.urlopen(urllib.request.Request("https://api.elevenlabs.io/v1/sound-generation",data=body,headers={"xi-api-key":"dummy","Content-Type":"application/json"}),timeout=180).read();break
    except urllib.error.HTTPError as e:
      print('retry',k,e.code,flush=True);time.sleep(20)
  open(f'sfx/{k}.mp3','wb').write(data);print('ok',k,flush=True)
