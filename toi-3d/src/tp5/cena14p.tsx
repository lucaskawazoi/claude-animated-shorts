// TP5 · fim da cena 14 · «E a casa inteira desaba, com um barulho de mil copos.» Por fora, na praça, antes de clarear. Coordenadas de `CASA5`: zero na soleira, +z = para a praça.
import React from "react";
import type { Cam, Ctx } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import { Multidao } from "../cidade/gente";
import { F, PoseP, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Vivo } from "./vivo5";
import { toonM } from "../v4/malha";
import { tremor } from "../v4/efeitos"; import { Poeira } from "./poeira5";
import { IRMA } from "../elenco/lia";
import { BROGY, CARTEIRO, DORRY, MAE_BEBE, MAGICO, PADEIRO, PIPOQUEIRO } from "../cidade/moradores";
import { LIA, MOCA } from "./gente5";
import { Alguem5, At, Ele, sopra } from "./cena01";
import { PRACA, PoDeVidro } from "./cena15";
import { CasaFora } from "./lugar-fora5";
import { Cid, marcha } from "./coisas-c";
import { em, palavra } from "./tempo";
import type { Plano5 } from "./ep5";

const T0 = em(14, 19, 0, -0.05), CAI = palavra(14, 19, "desaba") - 0.12, cam5 = (p: V3, l: V3, fov: number, roll = 0): Cam => ({ p, l, fov, roll });
const FECHA: PoseP = { ...F.neutro, o0: 0, o1: 0, fe: -1, mw: 0.3, mc: 0.1, sh: 0.2, m0: [0.42, -0.62, 0.12], m1: [0.42, -0.62, 0.12] };
const FILA = [PADEIRO, MOCA, DORRY, CARTEIRO, MAGICO, BROGY, MAE_BEBE, PIPOQUEIRO], ONDE: [number, number][] = [[-3.35, 1.95], [-2.5, 2.4], [-1.62, 2.65], [1.42, 2.8], [2.2, 2.55], [3.0, 2.15], [3.8, 1.65], [-4.2, 1.45]];
/** a multidão que já saiu, de costas para a casa, de olho fechado */
const Resto: React.FC<{ c: Ctx; cam: Cam; n?: number }> = ({ c, cam, n = 90 }) => <Multidao n={n} t={c.t} cam={cam.p} v={0.01} semente={40} anda={(i, t) => { const L = i % 2 ? 1 : -1, x = L * (4.4 + 6 * rnd(i * 3)), z = 0.6 + 6.4 * rnd(i * 7); return { p: [x, 0, z], ry: L * 0.15 + 0.1 * Math.sin(i), fase: t + i, anda: 0.03 }; }} />;
// 14p1 · a casa, inteira, atrás; na frente, uma fila de gente de olho fechado e mão dada, virada para nós, que não vê nada. Ele é o único virado para trás. A fachada pisca, geme, e vem abaixo; as lâmpadas estouram em ordem.
const p1 = (c: Ctx): SaidaC => { const { t, tt } = c, cai = t - CAI, /* a cerca do brinquedo passa em z 4,8: a lente fica do lado de cá, e a fila chegou para perto da casa */ C = cam5([0.45, 1.2 + 0.05 * tt, 4.74 - 0.04 * tt], [0.05, 1.62, 0], 62, 0.012 * Math.sin(tt * 2)), bate = sm(0.55, 0.8, cai);
  return { cam: C, foco: [0, 1.2, 2.3], faixa: 5, boke: 0.6, tremor: tremor(tt, [[CAI - T0 + 0.1, 0.077], [CAI - T0 + 0.75, 0.242], [CAI - T0 + 1.15, 0.198], [CAI - T0 + 1.6, 0.132]]), nos: <><CasaFora t={t} cai={cai} pano={null} treme={sm(-0.9, -0.1, cai)} dentro={0.3 * (1 - bate)} />
    {FILA.map((d, i) => <Alguem5 key={i} i={i} d={d} c={c} cam={C} q={640} at={(q) => { const v = q - CAI - 0.62 - 0.03 * i; return { p: seq(v, [[-9, [FECHA, { np: 0.05 }]], [0, [{ sh: 1, np: 0.26, cp: 0.12, ag: 0.1, mw: 0.4, mc: -0.3 }], 0.09], [0.55, [{ mc: -0.1 }], 0.2]]), w: { pos: [ONDE[i][0], 0, ONDE[i][1]], ry: -0.05 * ONDE[i][0] } }; }} />)}
    <Ele c={c} cam={C} q={800} at={(q) => { const v = q - CAI; return { p: { ...seq(v, [[-9, [F.susto, { sweat: 0, m0: [0.42, -0.6, 0.12], m1: [0.42, -0.6, 0.12] }]], [0.5, [{ m0: [0.3, 0.45, 0.35], m1: [0.42, -0.6, 0.12], h0: "aberta", cp: -0.14, np: -0.2, sh: 0.7 }], 0.12]]), ...sopra(q) }, w: { pos: [-0.42, 0, 2.95], ry: PI - 0.12 } }; }} />
    <Vivo d={LIA} t={t} t0={t - tt - 1} cam={C.p} q={900} seed={2} at={(q) => { const v = q - CAI - 0.6; return { p: seq(v, [[-9, [FECHA, { mc: 0.3 }]], [0, [{ sh: 0.8, np: 0.1 }], 0.08], [0.5, [{ sh: 0.1, np: -0.05, mc: 0.2, puff: 0.3 }], 0.25]]), w: { pos: [0.42, 0, 3.05], ry: 0.05 } }; }} /><Resto c={c} cam={C} /></> }; };
// 14p2 · o silêncio · a poeira dourada engole a fila, pelas costas: os cabelos vão para a frente, ninguém solta a mão, ninguém abre o olho; ela cobre a lente.
const CACO = 14;
const p2 = (c: Ctx): SaidaC => { const { t, tt } = c, C = cam5([1.35 - 0.1 * tt, 0.98, 4.72], [0.2, 1.0, 2.2], 48), on = ease("out", cl(tt / 1.6)), F2 = [CARTEIRO, MAGICO, MOCA, DORRY, PADEIRO, BROGY];
  return { cam: C, foco: [0.3, 1, 2.5], faixa: 1.6, boke: 1, ao: 0.33 * (1 - sm(1.2, 1.5, tt)) /* a sombra de contato desenhava as silhuetas por cima da poeira */, nos: <><CasaFora t={t} cai={9} pano={null} />{F2.map((d, i) => { const x = -1.9 + 0.82 * i + (i > 2 ? 0.75 : 0); return <Alguem5 key={i} i={i} d={d} c={c} cam={C} q={760} lod={0} at={(q) => ({ p: seq(q - t + tt, [[0, [FECHA, { sh: 0.9, np: 0.24, cp: 0.12, mc: -0.3 }]], [1.5 + 0.12 * i, [{ sh: 0.1, np: 0, cp: 0, mc: 0.05 }], 0.6]]), w: { pos: [x, 0, 2.5 + 0.12 * (i % 2)], ry: -0.06 * x } })} />; })}
    <Vivo d={LIA} t={t} t0={t - tt - 1} cam={C.p} q={1000} seed={2} at={(q) => ({ p: seq(q - t + tt, [[0, [FECHA, { sh: 0.7, np: 0.1 }]], [1.2, [{ sh: 0, np: -0.05, mc: 0.3 }], 0.4]]), w: { pos: [0.74, 0, 2.75], ry: 0 } })} />
    {Array.from({ length: 26 }, (_, i) => { const L = rnd(i * 3) * 9 - 4.5, s = 1.5 + 0.7 * rnd(i), /* a nuvem alcança ≈ 1,45 s à frente do centro: pára rente às costas da fila (z 2,3) até tt 1,35 e só então passa por eles */ z = mix(-3.2, 2.25 - 1.45 * s, cl(on * 1.25 - 0.3 * rnd(i * 7))) + 3 * sm(1.35 + 0.3 * rnd(i * 7), 1.95 + 0.27 * rnd(i * 7), tt); return <Poeira key={i} p={[L, 0.35 + 1.1 * rnd(i * 5), z]} t={0.55 + 0.35 * tt} s={s} n={9} c={i % 3 ? "#f3d2b0" : "#ffdfae"} dur={2.4} abre={0.6} />; })}
    {Array.from({ length: 16 }, (_, i) => <Poeira key={i} p={[0.73 + 2.1 * (rnd(i * 3 + 1) - 0.5), 0.75 + 0.95 * (rnd(i * 5 + 2) - 0.5), 3.35 + 0.25 * rnd(i * 7)]} t={tt - 1.5 - 0.35 * rnd(i * 11)} s={0.62} n={9} c={i % 3 ? "#f3d2b0" : "#ffdfae"} dur={2.4} abre={0.6} />) /* a cortina que tapa a lente no fim */}
    {Array.from({ length: CACO }, (_, i) => { const v = tt - 0.05 * i, y = Math.max(0.03, 0.9 * Math.abs(Math.cos(v * (4 + rnd(i)))) * Math.exp(-v * 1.5)); return <mesh key={i} position={[-1.5 + 3.4 * rnd(i * 3), y, 3.1 + 1.0 * rnd(i * 5)]} rotation={[-PI / 2 + 2.5 * y, v * 5 * Math.exp(-v), i]} material={toonM("#e6f5ff", "skin", undefined, { em: "#fff1c8", ei: 0.35 + 0.5 * Math.max(0, Math.sin(v * 9 + i)) })}><circleGeometry args={[0.05 + 0.05 * rnd(i), 3]} /></mesh>; })}<Resto c={c} cam={C} n={60} /><PoDeVidro p={[0.3, 1.2, 2.8]} t={t} n={70} s={[5, 2.4, 3]} /></> }; };
void IRMA;
// 14o · «Sai o último.» De fora, na boca da casa: sai o mágico. E sai o mágico de novo. (Mora aqui, e não na 14, porque é a fachada de verdade: a sala por dentro tem pano em volta.)
const QUIETO: PoseP = { ...F.neutro, o0: 0, o1: 0, fe: -1, mc: 0.9, ms: 0.6, mw: 0.42, b0: 0.15, b1: 0.15, nr: 0.1 };
const po = (c: Ctx): SaidaC => { const { t, tt } = c, V = 2.5, C = cam5([1.5, 1.1, 3.75], [-0.12, 1.32, 0], 47), y = (z: number) => 0.15 * (1 - sm(0.45, 0.95, z)), sai = (d: number) => (q: number) => { const v = q - d /* Cid entrega os segundos do plano */, s = Math.max(0, V * v), x = s < 1 ? 0 : -0.62 * (s - 1), z = -0.8 + Math.min(s, 1 + (s - 1) * 0.78); return { p: P0({ ...QUIETO, ...marcha(MAGICO, s, 1.35), m1: [0.3, 0.5 * sm(0.5, 0.8, v) - 0.7, 0.4] as V3, h1: "aberta" as const }), w: { pos: [x, y(z), z] as V3, ry: s < 1 ? 0 : -0.62 * cl((s - 1) * 3) } }; };
  return { cam: C, foco: [0, 1.1, 0.7], faixa: 2.4, boke: 0.8, nos: <><CasaFora t={t} pano={null} treme={0.35} dentro={0.9} />{[0, 0.46].map((d) => <Cid key={d} w="magico" c={c} cam={C} q={900} seed={3} at={sai(d) as any} mola />)}<Poeira p={[0, 0.3, 0.1]} t={(tt * 0.9) % 0.9} s={0.55} c="#c5cbf5" dur={0.9} /></> }; };
export const P14P: Plano5[] = [{ id: "14o", t0: em(14, 18, 0, -0.2), f: po, ...PRACA, hora: 5.7 }, { id: "14p", t0: T0, f: p1, ...PRACA, hora: 5.75 }, { id: "14p2", t0: em(14, 19, 1, 0.3), f: p2, ...PRACA, hora: 5.95 }];
