// VITRINE: o busto de uma ou mais pessoas passando pelas seis caras, 1,5 s cada, com a cabeça e o ombro que acompanham. `v` 0 = como era, 1 = como ficou. Para mostrar ao dono: dois filmes lado a lado (os dois com a mesma pele e a mesma luz: com a arte antiga de um lado, a pele nova parecia encardida).
import React from "react";
import { useVideoConfig } from "remotion";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { Def, F, Key, PoseP, seq } from "../v4/atuar";
import { V3 } from "../v4/num";
import { Sol } from "../v4/luz";
import { ARTE, poeArte } from "../pecas/arte";
import { PARES, ROSADA } from "./Rostos";
const MAO: PoseP = { m0: [0.12, -0.96, 0.1], m1: [0.12, -0.96, 0.1] };
/** a mesma sequência para todos: o que muda de um para o outro é a pessoa */
export const CARAS: Key[] = [[0, [F.neutro, MAO, { gx: 0, np: 0.02 }]], [0.75, [{ gx: 0.5, ny: 0.1 }], 0.16], [1.3, [F.sorriso, { nr: 0.08, np: -0.05, ny: 0 }], 0.24], [2.05, [F.alegre, { nr: 0.1, np: -0.1, cp: -0.05 }], 0.2], [2.8, [F.susto, { sweat: 0, nr: 0, np: -0.08, cp: -0.12, sh: 0.55 }], 0.12, "out"], [4.1, [F.bravo, { np: 0.12, cp: 0.06, sh: 0.2, nr: 0 }], 0.24], [5.4, [F.mentira, { np: -0.02, cp: 0, sh: 0.1, nr: -0.08, ny: -0.06 }], 0.24], [6.9, [F.vergonha, { np: 0.16, cp: 0.12, sh: 0.4, nr: 0.06, ny: 0.1 }], 0.26], [8.3, [F.sorriso, { np: 0, cp: 0, sh: 0, nr: 0.05, ny: 0, blush: 0 }], 0.3]];
export const DUR = 9;
/** fundo fundo: a pele da arte 2 pára em 90% de claro, e em fundo claro lia como cinza */
const FUNDO = ["#3f51b5", "#2f7f8c", "#7a4fb0", "#a8475e", "#2f6fb5", "#8a5a2c"];
const busto = (quem: string[], v: 0 | 1, asp: number) => (c: Ctx): Saida => { const n = quem.length, H = 1.42, tot = n * H, fov = 9, D = tot / 2 / Math.tan((fov * Math.PI) / 360), cam: Cam = { p: [0, 0, D], l: [0, 0, 0], fov }, W = tot * asp;
  return { arte: ARTE.v, cam, luz: <Sol alvo={[0, 0, 0]} r={Math.max(W, tot) * 0.62} {...(ARTE.v === 2 ? ROSADA : {})} />, faixa: 60, boke: 0, ao: 0.1, vin: 0, nos: (<>{quem.map((q, i) => { const d: Def = PARES[q][v], y = ((n - 1) / 2 - i) * H, ch = d.foot + d.leg * 0.95 + d.torso + 0.42 * d.headK + d.neck; return (<React.Fragment key={q}>
    <mesh position={[0, y, -3 + 0.01 * i]}><planeGeometry args={[W * 2, n > 1 ? H : H * 2]} /><meshBasicMaterial color={FUNDO[i % FUNDO.length]} /></mesh><Vivo d={{ ...d, id: `${d.id}~v${i}` }} at={(u) => ({ p: seq(u, CARAS), w: { pos: [0, y - ch + 0.12, 0] as V3, ry: 0, k: 1 } })} t={c.t} t0={0} cam={cam.p} q={1100} seed={i + 2} vida={0.7} /></React.Fragment>); })}</>) }; };
/** um instante só, para o estúdio de fotos */
export const instante = (quem: string, v: number, t: number, asp: number): Saida => busto(quem.split("+"), v ? 1 : 0, asp)({ t, tt: t, d: DUR, f: 0 });
export const Vitrine: React.FC<{ quem: string; v: 0 | 1; leve?: boolean; lista?: number[]; arte?: 1 | 2 }> = ({ quem, v, arte = 1, ...p }) => { poeArte(arte); const { width, height } = useVideoConfig(), L: Plano[] = React.useMemo(() => [{ id: `vit-${quem}-${v}`, t0: 0, f: busto(quem.split("+"), v, width / height) }], [quem, v, width, height]); return <Filme planos={L} fim={DUR} {...p} />; };
