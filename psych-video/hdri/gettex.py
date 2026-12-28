# CC0 PBR textures from Poly Haven (2k jpg: diffuse, normal GL, roughness)
import json,urllib.request,os,sys
op=urllib.request.build_opener();op.addheaders=[('User-Agent','Mozilla/5.0 (video-renderer)')];urllib.request.install_opener(op)
IDS=sys.argv[1:] or ['laminate_floor_02','beige_wall_001','wood_table_001','white_plaster_02','kitchen_wood']
for i in IDS:
  f=json.load(urllib.request.urlopen(f'https://api.polyhaven.com/files/{i}'))
  for k,o in (('Diffuse','diff'),('nor_gl','nor'),('Rough','rough')):
    if k not in f:continue
    u=f[k]['2k']['jpg']['url'];out=f'tex/{i}_{o}.jpg'
    if not os.path.exists(out):urllib.request.urlretrieve(u,out)
  print(i,'ok')
