import json,re,sys;sys.path.insert(0,'.');from lines import L;TD='tts';OUTN='timeline'
t=0;lines=[];words=[]
for i,(spk,disp,say,shot,ex) in enumerate(L):
  d=json.load(open(f'{TD}/{i:03d}.json'))
  t0=t;t+=ex.get('lead',.08);vs=t
  toks=disp.split(' ');sents=[[]]
  for w in toks:
    sents[-1].append(w)
    if re.sub(r'[\^~]','',w)[-1:] in '.!?…':sents.append([])
  sents=[s for s in sents if s]
  spans=d['spans'] if len(spans:=d['spans'])==len(sents) else [[0,d['dur']]]
  if len(spans)!=len(sents):sents=[sum(sents,[])]
  for s,(a,b) in zip(sents,spans):
    wt=[len(re.sub(r'[\^~_]','',w))+2 for w in s];T=sum(wt);c=a
    for w,k in zip(s,wt):
      e=c+(b-a)*k/T;sty='key' if '^' in w else 'emo' if '~' in w else ''
      words.append(dict(w=re.sub(r'[\^~]','',w).replace('_',' '),t0=round(vs+c,3),t1=round(vs+e,3),sty=sty,line=i,spk=spk));c=e
  for eng,kz in ex.get('al',{}).items():
    cand=[w for w in words if w['line']==i and kz.lower() in w['w'].lower()]
    if not cand:print('ALIAS MISS',i,eng,kz)
    else:cand[0]['w']=f'<b hidden>{eng}</b>'+cand[0]['w']
  t=vs+d['dur']+ex.get('tail',.08)+ex.get('gap',0)
  lines.append(dict(i=i,spk=spk,shot=shot,ex={k:v for k,v in ex.items() if k in('banner','corner')},t0=round(t0,3),vs=round(vs,3),ve=round(vs+d['dur'],3)))
for k,l in enumerate(lines):l['t1']=lines[k+1]['t0'] if k+1<len(lines) else round(t,3)
json.dump(dict(T=round(t,3),lines=lines,words=words),open(OUTN+'.json','w'),indent=0,ensure_ascii=False)
open(OUTN+'.js','w').write('window.TL='+json.dumps(dict(T=round(t,3),lines=lines,words=words),ensure_ascii=False))
for l in lines:print(l['i'],l['shot'],l['t0'],l['vs'],l['ve'],l['t1'])
print('T',round(t,2))
