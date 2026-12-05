import json,urllib.request,urllib.error,os,time
C={
'intro':(45,"Dark cinematic horror intro, deep sub-bass drone, slow heartbeat, a breathy distant female voice humming, ticking clock texture, very sparse, ominous, instrumental"),
'legend':(115,"Mysterious dark folklore ambient, cold lake at night, slow kobyz bowed string with long reverb, low cello drones, water drops texture, eerie female choir breaths, Central Asian mystical, ominous, instrumental"),
'story':(170,"Warm but melancholic Kazakh folk ambient, gentle slow dombra melody, soft strings, village life, tender lullaby feeling with a faint uneasy undertone, instrumental"),
'dread':(100,"Unsettling dark ambient, low drones, sparse detuned music box notes, creeping dread, night by a lake, slow, instrumental"),
'night':(100,"Quiet tense night ambient, soft slow lullaby melody played on a detuned kobyz, low drone, very sparse, growing unease, sleepy and dangerous, instrumental"),
'tension':(170,"Slow suffocating horror suspense score, pulsing low strings, heavy slow heartbeat drum, dissonant breathy female choir, sleep paralysis dread, rising tension, cinematic, instrumental"),
'climax':(80,"Intense horror climax score, aggressive dissonant strings, pounding taiko hits, screeching metallic textures, frantic and terrifying, builds to a huge hit, instrumental"),
'needle':(110,"Eerie aftermath, trembling high strings, low drone, cold and uncanny, quiet whispers texture, solemn ritual feeling, slow kobyz, instrumental"),
'ending':(120,"Haunting twist ending, quiet minor key music box melody over low drone, modern city night ambience, cold and unsettling, slowly building to dread, instrumental"),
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
