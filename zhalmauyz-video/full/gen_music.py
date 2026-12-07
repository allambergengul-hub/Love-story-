import json,urllib.request,urllib.error,os,time
C={
'intro':(40,"Dark cinematic horror intro, howling winter blizzard texture, deep sub-bass drone, a distant old woman humming a lullaby, very sparse, ominous, instrumental"),
'legend':(100,"Mysterious dark Central Asian folklore ambient, frozen steppe at night, slow kobyz bowed string with long reverb, low cello drones, icy wind texture, eerie whispering choir, ominous fairy tale, instrumental"),
'story':(140,"Warm but melancholic Kazakh folk ambient, gentle slow dombra melody, soft strings, winter yurt and fire, grandmother's stories, tender with a faint uneasy undertone, instrumental"),
'dread':(110,"Cold unsettling dark ambient, rising blizzard wind, low drones, detuned music box, children lost in snow, creeping dread, instrumental"),
'night':(60,"Eerie hopeful-but-wrong ambient, a warm light in a blizzard, soft detuned lullaby on kobyz, low drone, deceptive warmth, instrumental"),
'tension':(140,"Slow suffocating horror suspense score, crackling fire texture, an old woman's distorted humming, pulsing low strings, heavy slow heartbeat drum, dissonant choir, rising dread, cinematic, instrumental"),
'climax':(150,"Intense horror chase score, aggressive dissonant strings, pounding taiko and dhol hits, screeching metallic textures, frantic running through a snowstorm, terrifying, builds and builds, instrumental"),
'needle':(60,"Sunrise after a nightmare, trembling high strings resolving into a fragile warm chord, cold wind fading, solemn and relieved, slow kobyz, instrumental"),
'ending':(130,"Haunting twist ending, quiet minor key music box melody over low drone, winter night road, wind, cold and unsettling, slowly building to dread, instrumental"),
'outro':(45,"Dark atmospheric outro, slow dombra and soft drone, calm but mysterious, cinematic, instrumental"),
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
