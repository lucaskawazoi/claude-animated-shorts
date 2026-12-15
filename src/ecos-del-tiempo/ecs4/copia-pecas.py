# Gera ecs4/pecas.tsx a partir de ecs3/pecas.tsx (sem as cenas, medidas e peças daquele episódio). Rodado uma vez.
from pathlib import Path
E = Path(__file__).resolve().parent.parent
s = (E / "ecs3/pecas.tsx").read_text()
a = s.index("// provas reais"); b = s.index("// ---------- peça na pintura")
s = s[:a] + s[b:]
for name in ["// folhinha de parede", "// placa pendurada", "// a gaveta do índice", "// a ficha de 1909 desenhada"]:
    i = s.index(name); j = s.find("\n};\n", i) + 4; s = s[:i] + s[j:]
s = s.replace("// Peças comuns do ECS3 «La huella de la Mona Lisa»", "// Peças comuns do ECS4 «Alves dos Reis» (cópia de ../ecs3/pecas.tsx sem as cenas e peças daquele episódio)")
s = s.replace('import { F, asp, clamp, outC, medidas } from "../vertical/kit";', 'import { F, asp, clamp, outC } from "../vertical/kit";')
s = s.replace('import { cena, Wc, pxc, janelaL, useNow, lin } from "../vertical/camadas";', 'import { Wc, pxc, janelaL, useNow, lin } from "../vertical/camadas";')
(E / "ecs4/pecas.tsx").write_text(s)
c = (E / "ecs3/cartoes.tsx").read_text().replace("Cartões FOTO REAL do ECS3", "Cartões FOTO REAL do ECS4 (cópia de ../ecs3/cartoes.tsx)")
(E / "ecs4/cartoes.tsx").write_text(c)
print("ok")
