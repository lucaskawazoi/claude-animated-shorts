// Capa do TP9 na arte nova: a Lia gargalha, o medidor dela estoura em moedas, e ele, seríssimo e espantado, tenta segurar. Foto: z-capa@0.5 e z-capab@0.5 no estúdio, W=1920 H=1080.
import React from "react";
import type { Ctx } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import { M } from "../v4/atuar";
import { rnd, V3 } from "../v4/num";
import { Moeda } from "../pecas/comida/ar";
import { POSES } from "../elenco/rosto/caretas";
import { DUDA9, EU, F, Gente, Gil9, LIA9, Nora9, TEO9, seq, soma } from "./gente9";
import { naRua } from "./lugar9";
const bez = (a: number, b: number, c: number, d: number, u: number) => a * (1 - u) ** 3 + 3 * b * u * (1 - u) ** 2 + 3 * c * u * u * (1 - u) + d * u ** 3, SECO = { sweat: 0, tears: 0 };
/** jorro: sai da fenda dela, sobe pelo vão entre os dois, abre no céu e cai em volta dele. `fora` = rostos (x, y, raio) */
const Jorro: React.FC<{ de: V3; n: number; fora: [number, number, number][] }> = ({ de, n, fora }) => <>{Array.from({ length: n }, (_, i) => { const u = 0.02 + 0.98 * ((i + rnd(i)) / n), e = (k: number) => (rnd(i * k + 3) - 0.5) * (0.05 + 0.5 * u * u), x = bez(de[0], de[0] + 0.62, de[0] + 0.55, 1.15, u) + 1.3 * e(5), y = bez(de[1], de[1] + 0.15, 2.35, 1.72, u) + e(7), z = de[2] + 0.08 + 0.3 * u * (rnd(i * 11 + 4) - 0.3); return fora.some(([a, b, r]) => Math.hypot(x - a, y - b) < r) ? null : <Moeda key={i} p={[x, y, z]} s={4.4 + 2.2 * rnd(i * 13)} r={[Math.PI / 2 + (rnd(i * 17) - 0.5) * 1.5, (rnd(i * 19) - 0.5) * 1.7, rnd(i * 23) * 6]} />; })}</>;
export const capa9 = (b: boolean) => (c: Ctx): SaidaC => { const cam = { p: [0, 1.1, 4.15] as V3, l: [0.02, 1.13, 0] as V3, fov: 30 };
  return naRua(cam, <><Jorro de={[-0.62, 0.62, 1.0]} n={b ? 120 : 90} fora={[[-0.72, 1.2, 0.42], [0.86, 1.16, 0.42], [0.86, 1.6, 0.2]]} /><Gente c={c} cam={cam} q={2600} G={[
    { d: LIA9, p: [-0.74, 0, 0.55], ry: 0.2, k: (LIA9.k ?? 1) * 1.62, vida: 0, at: () => seq(0, [[0, [F.gargalha, SECO, { te: 1, mw: 1.15, np: -0.18, nr: 0.14, cp: -0.1, blush: 0.6, m0: [0.55, 0.5, 0.35], h0: "aberta", m1: M.barriga, h1: "aberta" }]]]) },
    { d: EU, p: [0.88, 0, 0.62], ry: -0.3, k: (EU.k ?? 1) * 1.12, vida: 0, at: () => soma(seq(0, [[0, [POSES.choque, SECO, { gx: -0.5, gy: 0, ny: -0.12, m0: [0.5, 0.72, 0.4], m1: [0.62, 0.5, 0.3], h0: "aberta", h1: "aberta" }]]]), {}) },
    { d: TEO9, p: [-1.9, 0, -1.5], ry: 0.5, q: 900, vida: 0, at: () => seq(0, [[0, [F.espanto, SECO, { gx: 0.5, m0: M.baixo, m1: M.baixo }]]]) },
    { d: DUDA9, p: [1.95, 0, -1.2], ry: -0.5, q: 900, vida: 0, at: () => seq(0, [[0, [F.espanto, SECO, { gx: -0.6, m0: M.baixo, m1: M.baixo }]]]) },
    { d: Nora9, p: [0.2, 0, -1.6], ry: -0.1, q: 900, vida: 0, at: () => seq(0, [[0, [F.espanto, SECO, { gx: -0.3, m0: M.baixo, m1: M.baixo }]]]) },
    { d: Gil9, p: [-0.95, 0, -2.6], ry: 0.2, q: 900, vida: 0, at: () => seq(0, [[0, [F.espanto, SECO, { m0: M.baixo, m1: M.baixo }]]]) }]} /></>, { faixa: 3.4, boke: 0.9 }); };
