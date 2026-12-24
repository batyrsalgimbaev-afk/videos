"""Подол рубашек между ног следует за тазом, а не за бёдрами, иначе он вытягивается полосой.
Запуск после build_people.py: python3 fix_hem.py ../assets/people"""
import json, sys
import numpy as np
d = sys.argv[1]
m = json.load(open(f'{d}/people.json')); names = [b['n'] for b in m['bones']]
pel = names.index('pelvis'); thighs = [i for i, n in enumerate(names) if n.startswith('thigh')]
for p in m['people']:
    path = f"{d}/{p['id']}.bin"; b = bytearray(open(path, 'rb').read()); L = p['lay']
    g = lambda k, t: np.frombuffer(b, t, L[k][1], L[k][0])
    P = g('pos', '<f4').reshape(-1, 3); I = g('idx', '<u4'); si = g('si', 'u1').reshape(-1, 4); sw = g('sw', '<u2').reshape(-1, 4); n = 0
    for G in p['groups']:
        if G['k'] != 'cloth': continue
        t = I[G['s']:G['s'] + G['c']].reshape(-1, 3); key = {}; w = {}
        for v in np.unique(t): w[v] = key.setdefault(tuple(np.round(P[v], 4)), len(key))
        par = list(range(len(key)))
        def f(x):
            while par[x] != x: par[x] = par[par[x]]; x = par[x]
            return x
        for tri in t:
            a = f(w[tri[0]])
            for q in tri[1:]: par[f(w[q])] = a
        comp = np.array([f(w[a]) for a in t[:, 0]])
        for c in np.unique(comp):
            vs = np.unique(t[comp == c])
            if P[vs, 1].min() < .8: continue  # штаны и комбинезон не трогаем
            for v in vs:
                k = float(np.clip((abs(P[v, 0]) - .05) / .08, 0, 1)) * .6; tot = {}
                for j in range(4):
                    x = float(sw[v, j]); i = int(si[v, j])
                    if i in thighs: tot[pel] = tot.get(pel, 0) + x * (1 - k); x *= k; n += 1
                    tot[i] = tot.get(i, 0) + x
                top = sorted(tot.items(), key=lambda q: -q[1])[:4]; s = sum(q[1] for q in top)
                for j in range(4): si[v, j], sw[v, j] = (top[j][0], round(top[j][1] / s * 65535)) if j < len(top) else (0, 0)
    open(path, 'wb').write(b); print(p['id'], 'исправлено весов', n)
