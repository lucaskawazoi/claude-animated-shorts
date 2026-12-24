// Poeira de freada, pancada e tropeço: na arte 2 é tufo de fumaça (o mesmo de `Repete tufo`); na arte 1, a de `v4/efeitos`. Mesmas propriedades: trocar só o endereço do import.
import React from "react";
import { PI, V3, ease } from "../v4/num";
import { Poeira as PoeiraV4 } from "../v4/efeitos";
import { arte2 } from "../pecas/arte";
import { Repete } from "./malhas";
import { rnd } from "./obra";

export const Poeira: typeof PoeiraV4 = (q) => { if (!arte2()) return <PoeiraV4 {...q} />; const { p, t, s = 0.3, n = 9, c = "#fbe2c6", dur = 0.6, dir = [0, 0, 0] as V3, abre = 1 } = q; if (t < 0 || t > dur) return null; const u = t / dur, e = ease("out", u), ar = Math.max(3, Math.round(n * 0.7));
  return <Repete nome="poeira" n={ar * 2} sombra={false} tufo={c} f={() => {}} onde={(j) => { const i = j % ar, m = j >= ar ? 1 : 0, a = (i / ar) * PI * 2 + rnd(i) * 0.7 + 0.4 * m, r = s * (0.85 + 1.35 * rnd(i + 3)) * e * abre * (m ? 0.6 : 1), k = s * (0.5 + 0.3 * rnd(i * 5 + m)) * Math.sin(Math.min(1, u * 1.02 + 0.2) * PI) * (m ? 0.8 : 1.15); if (k < 0.07 * s) return null; return { p: [p[0] + Math.cos(a) * r + dir[0] * e * s * 3 * (0.5 + rnd(i * 7)), p[1] + s * (0.24 + 0.7 * e * rnd(i * 9 + m)), p[2] + Math.sin(a) * r * 0.75 + dir[2] * e * s * 3 * (0.5 + rnd(i * 7))], k }; }} />; };
