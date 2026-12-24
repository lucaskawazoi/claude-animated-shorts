// estúdio das coisas da história: ALVO=src/pecas/parque/estudio-historia.tsx src/pecas/estudio/ver.sh bombom@12,medalhao@1 folha.jpg
// `peça@012` = distância (longe, meio, colado) · `peça!px:py:pz:lx:ly:lz:fov` = câmera à mão (a mesma de um plano do filme) · HOJE=1 junta o velho (só a primeira distância)
import React from "react";
import type { Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import type { Peca } from "../Bancada";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import { HISTORIA } from "./bancada-historia";
const plano = (q: Peca, k: number, v: 1 | 2, mao?: number[]): Saida => { const [w, h, d] = q.cx, c = q.c ?? ([0, h / 2, 0] as V3), R = Math.max(w, h, d) * 0.62 + 0.02, ry = (q.ry ?? 0.5) + [0, 0, 0.35][k], el = q.alto ?? 0.32, D = (R / Math.tan((30 * Math.PI) / 360)) * [2.2, 0.82, 0.42][k], al: V3 = mao ? [mao[3], mao[4], mao[5]] : k === 2 ? [c[0] + 0.18 * w, c[1] + 0.2 * h, c[2] + 0.3 * d] : c, p: V3 = mao ? [mao[0], mao[1], mao[2]] : [al[0] + D * Math.sin(ry) * Math.cos(el), al[1] + D * Math.sin(el), al[2] + D * Math.cos(ry) * Math.cos(el)], N = v === 2 ? q.nova : q.hoje ?? (() => null), tras = Math.cos(ry) < 0 ? -1 : 1;
  return { arte: v, cam: { p, l: al, fov: mao?.[6] ?? 30, near: 0.004 }, foco: al, faixa: R * 2.2, boke: 0.8, ao: R * 0.5, luz: <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7 * tras, 0.9, 0.75 * tras]} alvo={c} c="#ffe6c4" i={2.2} r={R * 1.6} far={R * 9} sombra mole={0.28} /><Dir dir={[0.9 * tras, 0.3, -0.5 * tras]} alvo={c} c="#8fa2ff" i={0.7} />{v === 2 ? <Ambiente a={q.luz ?? "neutro"} /> : null}</>,
    nos: <><Caixa s={[R * 40, 0.1, R * 40]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[R * 60, R * 30, 0.1]} p={[0, R * 15 - 0.05, -R * 3.6 * tras]} m="parede" c="#dcb98f" /><N t={0.4} /></> }; };
export const estudio = (ids: string[], o: { hoje?: number }) => ids.flatMap((x) => { const [a, mao] = x.split("!"), [nome, ks] = a.split("@"), q = HISTORIA.find((p) => p.nome === nome); if (!q) throw new Error(`não achei ${nome}`); const m = mao?.split(":").map(Number); return (o.hoje && q.hoje ? [1, 2] : [2]).flatMap((v) => (v === 1 ? (ks ?? "1")[0] : ks ?? "1").split("").map(Number).map((k) => ({ id: `${nome}-${v}-${k}`, s: () => plano(q, k, v as 1 | 2, m) }))); });
