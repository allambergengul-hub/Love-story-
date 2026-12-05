import json,urllib.request,urllib.error,sys,concurrent.futures as cf,os
C={
'intro':(45,"Dark cinematic horror intro, low sub-bass drones, distant Kazakh kobyz bowed string wail, eerie throat singing hum, sparse and slow, ominous, instrumental"),
'legend':(110,"Mysterious dark folklore ambient score, slow dombra plucks with long reverb, low cello drones, Central Asian mystical atmosphere, ominous but beautiful, storytelling, instrumental"),
'story':(170,"Melancholic Kazakh folk cinematic ambient, gentle slow dombra melody, soft warm strings, open steppe feeling, nostalgic but slightly uneasy undertone, instrumental"),
'dread':(70,"Unsettling dark ambient, low drones, sparse distant kobyz notes, creeping dread, slow, instrumental"),
'night':(140,"Creepy night horror ambient, very sparse, distant eerie female humming lullaby without words, low drone, wind, unsettling and quiet, instrumental"),
'tension':(180,"Slow building suspense horror score, pulsing low strings ostinato, heartbeat-like deep drum, dissonant kobyz scrapes, rising tension, cinematic, instrumental"),
'climax':(100,"Intense horror climax score, aggressive dissonant strings, heavy taiko percussion hits, screeching metallic textures, chaotic and terrifying, instrumental"),
'dawn':(110,"Sad haunting aftermath at dawn, soft slow piano and solo kobyz, grief and emptiness, gentle, cinematic, instrumental"),
'ending':(110,"Eerie twist ending, quiet music box melody in minor key over low drone, unsettling and cold, slowly building, instrumental"),
'outro':(45,"Dark atmospheric outro, warm slow dombra and soft drone, calm but mysterious, cinematic, instrumental"),
}
def job(k):
  if os.path.exists(f'music/{k}.mp3'):return k
  d,p=C[k];body=json.dumps({"prompt":p,"music_length_ms":d*1000}).encode()
  r=urllib.request.Request("https://api.elevenlabs.io/v1/music",data=body,headers={"xi-api-key":"dummy","Content-Type":"application/json"})
  import time
  for t in range(8):
    try:
      data=urllib.request.urlopen(r,timeout=600).read();break
    except urllib.error.HTTPError as e:
      if e.code==429: time.sleep(30);continue
      raise
  open(f'music/{k}.mp3','wb').write(data);return k
with cf.ThreadPoolExecutor(1) as ex:
  for k in ex.map(job,C):print('ok',k,flush=True)
