import json,urllib.request,urllib.error,os,time
C={
'intro':(45,"Dark cinematic horror intro, night graveyard, deep sub-bass drone, distant dogs howling texture, a faint girl's voice echo, sparse heartbeat, ominous, instrumental"),
'legend':(50,"Mysterious dark Central Asian folklore ambient, slow kobyz bowed string with long reverb, low cello drone, crackling ember texture, eerie whispering choir, instrumental"),
'story':(90,"Nostalgic melancholic 1980s village ambient, gentle slow dombra melody, soft strings, autumn evening, distant train, tender with a faint uneasy undertone, instrumental"),
'dread':(70,"Cold creeping horror ambient, dogs howling far away, low pulsing drone, detuned music box, something moving in the dark street, rising dread, instrumental"),
'night':(80,"Sad unsettling sickroom ambient, slow solo piano in minor, soft breathing pads, clock ticking texture, a girl getting weaker, quiet dread, instrumental"),
'tension':(80,"Slow suffocating horror suspense score, midnight walk to a cemetery, pulsing low strings, heavy slow heartbeat drum, dissonant choir, rising, cinematic, instrumental"),
'climax':(90,"Intense horror climax score, aggressive dissonant strings, pounding taiko hits, screeching metallic textures, a monster rushing closer, terrifying, builds to a huge hit, instrumental"),
'needle':(45,"Sunrise after a nightmare, trembling high strings resolving into a fragile warm chord, birds, solemn and relieved, slow kobyz, instrumental"),
'ending':(110,"Haunting twist ending, quiet minor key music box melody over low drone, slowly building to dread, distant dogs, cold and unsettling, instrumental"),
'outro':(40,"Dark atmospheric outro, slow dombra and soft drone, calm but mysterious, cinematic, instrumental"),
}
for k,(d,p) in C.items():
  if os.path.exists(f'music/{k}.mp3'):continue
  body=json.dumps({"prompt":p,"music_length_ms":d*1000}).encode()
  for t in range(10):
    try:
      data=urllib.request.urlopen(urllib.request.Request("https://api.elevenlabs.io/v1/music",data=body,headers={"xi-api-key":"dummy","Content-Type":"application/json"}),timeout=600).read();break
    except urllib.error.HTTPError as e:
      print('retry',k,e.code,flush=True);time.sleep(30)
  open(f'music/{k}.mp3','wb').write(data);print('ok',k,flush=True)
