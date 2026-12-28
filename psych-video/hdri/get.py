# downloads CC0 HDRIs from Poly Haven (polyhaven.com) used by kz1 realism pass
import json,urllib.request,os,sys
op=urllib.request.build_opener();op.addheaders=[('User-Agent','Mozilla/5.0 (video-renderer)')];urllib.request.install_opener(op)
IDS=sys.argv[1:] or ['poly_haven_studio','park_bench','kiara_interior','comfy_cafe','school_hall','newman_lobby']
for i in IDS:
  f=json.load(urllib.request.urlopen(f'https://api.polyhaven.com/files/{i}'))
  u=f['hdri']['4k']['hdr']['url'];out=f'{i}_4k.hdr'
  if not os.path.exists(out):urllib.request.urlretrieve(u,out)
  print(i,os.path.getsize(out)//1e6,'MB')
