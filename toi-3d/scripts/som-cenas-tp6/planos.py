# bun scripts/tp6-quadros.tsx | python3 scripts/som-cenas-tp6/planos.py   → som-planos.json {plano: [início, duração]}
import json, sys
from pathlib import Path
d = {}
for l in sys.stdin:
    p = l.split()
    try: d[p[0]] = [float(p[1]), float(p[2])]
    except (IndexError, ValueError): pass
(Path.home() / ".local/share/my-hub/topete-ep2/linha/tp6/som-planos.json").write_text(json.dumps(d)); print(len(d), "planos")
