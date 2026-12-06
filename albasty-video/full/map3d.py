# Turns the 2D timeline into the 2D-characters / 3D-backgrounds timeline (timeline3.json, shots3.js)
import json,sys
sys.path.insert(0,'.')
from crops import CR
d=json.load(open('timeline.json'))
INV={(s,v):n for (s,n),v in CR.items()}
def pp(par):return dict(kv.split('=') for kv in par.split('&') if kv)
def spec(sh):
  s=sh['s'];vb=sh['vb'];p=pp(sh['par']);line=sh['line']
  name='full' if vb=='0,0,1920,1080' else INV.get((s,vb),'?')
  if s==34:
    v={'full':'wide'}.get(name,name);q={'w':p.get('w','0')}
    if q['w']=='0' and line in(13,14,77):q['hid']=1
    return dict(set='lake',view=v,p=q)
  if s==58:
    return dict(set='lake',view='dog',p={'dog':1,'t':p.get('t','night')},zoom=.7 if name=='dog' else 1)
  if s==37:
    v={'full':'wide'}.get(name,name);q=dict(p)
    if p.get('t')=='night' and not p.get('boy'):q['hid']=1
    return dict(set='house',view=v,p=q)
  if s==38:
    q=dict(p);v={'full':'wide'}.get(name,name)
    if v=='wide' and p.get('alb'):v='bed'
    if v=='wide' and float(p.get('l',1))<.5 and not p.get('alb') and not p.get('day') and line in(19,70):q['hid']=1
    if v=='lamp' and line==69:q['l']=1;q['dying']=1
    return dict(set='room',view=v,p=q)
  if s==51:
    q={'l':0,'a':'up','corner':1}
    if p.get('lit'):q.update(lan=1,open=1)
    v,z={'full':('corner',1),'crop1':('cornerc',1),'crop2':('cornerc',.7),'crop3':('cornerc',.5),'needle':('cornerc',.45)}[name]
    return dict(set='room',view=v,p=q,zoom=z)
  if s==52:
    return dict(set='room',view='doorc' if name=='kul' else 'door',p={'l':0,'lan':1,'open':p.get('open',0),'a':'up'})
  if s==47 and name=='full':return dict(set='room',view='arm',p={'l':0,'a':'wide','alb':1})
  if s==41 and p.get('sw') and name=='full':return dict(set='room',view='whip',p={'l':0,'sw':1,'a':'wide'})
  if s==31:return dict(set='modern',view='dark' if name=='full' else 'fig',p={'fig':1})
  if s==55:return dict(set='modern',view={'full':'wide'}.get(name,name),p={'fig':1 if line in(9,121) else 0})
  if s==56:return dict(set='modern',view='corner' if name=='full' else 'fig',p={'fig':1,'near':1 if name=='fig' else 0})
  if s==57:return dict(set='graves',view='one' if name=='one' else 'wide',p={})
  return None
n3=0
for k,sh in enumerate(d['shots']):
  sp=spec(sh)
  if sp:
    dur=sh['t1']-sh['t0'];sp['k']=.14 if dur>1.6 else .05;sp['dx']=[0,.35,-.35][k%3];sp['rev']=1 if k%4==3 else 0
    sh['d3']=sp;n3+=1
# scare flashes: (line, offset from line start in s)
SC={6:.35,21:.5,74:.9,90:.4}
flashes=[]
for ln,off in SC.items():
  t=d['lt'][ln]+off;flashes.append(t);d['sfx'].append(('scare',t-.03,1.0))
# last line of the story: flash right after the voice ends (before the black card)
t=d['lt'][125]-.25;flashes.append(t);d['sfx'].append(('scare',t-.03,1.0))
d['flashes']=flashes
extra=[('flicker',d['lt'][67]+.3,.8),('flicker',d['lt'][69]+1.6,1.0),('breath',d['lt'][75]+.2,.9),('breath',d['lt'][98]+.1,.7),('breath',d['lt'][123]+1.0,.8)]
d['sfx']+=extra
json.dump(d,open('timeline3.json','w'),indent=0)
open('shots3.js','w').write('window.SHOTS='+json.dumps(d['shots'])+';window.SUBS='+json.dumps(d['subs'])+';window.FLASH='+json.dumps(flashes)+';')
print('3d shots',n3,'of',len(d['shots']),'3d secs',round(sum(s['t1']-s['t0'] for s in d['shots'] if 'd3' in s),1))
