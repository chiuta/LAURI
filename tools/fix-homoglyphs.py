#!/usr/bin/env python3
"""Corectează litere omoglife amestecate (latin în cuvinte chirilice și invers) în i18n/ct/<cod>.json. Folosire: python3 tools/fix-homoglyphs.py cod..."""
import json,re,sys
L2C=dict(zip('aceopxyABCEHKMOPTXYk','асеорхуАВСЕНКМОРТХУк'))
C2L={v:k for k,v in zip('aceopxyABCEHKMOPTXY','асеорхуАВСЕНКМОРТХУ')}
CYR=re.compile(r'[Ѐ-ӿ]');LAT=re.compile(r'[A-Za-zÀ-ɏ]')
def fix(w):
    nc=len(CYR.findall(w));nl=len(LAT.findall(w))
    if nc and nl:
        if nc>=nl*2 and nc>=3:  # cuvânt chirilic
            return ''.join(L2C.get(ch,ch) if LAT.match(ch) else ch for ch in w)
        if nl>=nc*2 and nl>=3:  # cuvânt latin
            return ''.join(C2L.get(ch,ch) if CYR.match(ch) else ch for ch in w)
    return w
for c in sys.argv[1:]:
    p=f'i18n/ct/{c}.json';a=json.load(open(p,encoding='utf8'));n=0;out=[]
    for s in a:
        t=re.sub(r'[^\s·()„”«»,.;:/\[\]|→—–−]+',lambda m:fix(m.group(0)),s)
        if t!=s:n+=1
        out.append(t)
    json.dump(out,open(p,'w',encoding='utf8'),ensure_ascii=False);print(c,'corectate',n,'intrări')
