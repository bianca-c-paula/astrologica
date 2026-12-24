import json,subprocess,os,re
H={};X=[]
for l in open('textos.txt'):
    l=l.strip()
    if l[0]=='@':k,s,d,q=l[1:].split('|');X.append((k,s,d,q,[]));H[k]={"titulo":s,"textos":[]}
    else:f,t=l.split('|');X[-1][4].append(f);H[X[-1][0]]["textos"].append(t)
json.dump(H,open('h.json','w'),ensure_ascii=False,indent=1)
C=dict(ter='') 
for k,s,d,q,f in X:
    assert len(f)==12
    T=H[k]["textos"];assert all('melhor' in t for t in T),k
    print(k,min(map(len,T)),max(map(len,T)),max(map(len,f)),any(c in ''.join(T+f) for c in '—–'))
    json.dump({"semana":s,"data":d,"frases":f},open(q+'.json','w'),ensure_ascii=False)
P=[subprocess.Popen(['python3','/home/user/bianca-c-paula/astrologica-social/scripts/horoscopo_semana.py','horo/'+q,'h.json',k,q+'.json']) for k,s,d,q,f in X]
assert not any(p.wait() for p in P)
