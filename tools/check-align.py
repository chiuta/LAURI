#!/usr/bin/env python3
"""Verifică alinierea /tmp/tc/<cod>-<N>.json cu sursa: o deplasare produce multe nepotriviri de cifre/lungime pe un interval."""
import json,re,sys
sig=lambda x:sorted(re.findall(r'\d+',x))
for c in sys.argv[1:]:
    for n in (0,1):
        try:s=json.load(open(f'/tmp/tc/src-{n}.json'));t=json.load(open(f'/tmp/tc/{c}-{n}.json'))
        except Exception as e:print(c,n,'ERR',e);continue
        if len(s)!=len(t):print(c,n,'lungime',len(t));continue
        bad=[i for i in range(len(s)) if sig(s[i])!=sig(t[i]) and not (len(s[i])>40)]
        # nepotriviri consecutive (în raza de 3) = deplasare
        runs=[i for i in bad if any(abs(i-j)<=2 for j in bad if j!=i)]
        print(c,n,'nepotriviri cifre',len(bad),'în grup',len(runs),runs[:6])
