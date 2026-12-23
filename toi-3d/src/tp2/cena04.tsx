// TP2 · cena 4 (116,27 a 131,82 s): o muro mais alto da rua, e o tchau para uma janela fechada. É o mistério do filme: a cena 21 responde.
import React from "react";
import { Ctx, Plano, Saida } from "../v4/palco";
import { F, M, P, Pose, PoseP, World, anda, seq } from "../v4/cena-util";
import { PI, V3, cl, kf, mix, sm } from "../v4/num";
import { HEROI, LIA } from "../v4/elenco";
import { V as Vv } from "../v4/l1-util";
import { Mochila } from "../v4/mundo";
import { Gato, Passarinho } from "../v4/coisas";
import { NaLente, Galho } from "../v4/efeitos";
import { GEO, Seg, TM } from "../v4/malha";
import { Vo } from "./gente";
import { JAN, LuzPraca, MURO_Y, Praca2 } from "./praca";
import { tchau } from "./uau";
import { trilho } from "./util";

const praca = (c: Ctx, cam: V3, nos: React.ReactNode, o: Partial<React.ComponentProps<typeof Praca2>> = {}) => <Praca2 t={c.t} cam={cam} {...o}>{nos}</Praca2>;
/** pirulito: a Lia não larga dele a cena inteira */
export const Pirulito: React.FC = () => <group position={[0, 0.1, 0.03]}><Seg a={[0, -0.02, 0]} b={[0, 0.24, 0.04]} r={0.014} c="#ffffff" ol={0.6} /><TM geo={GEO.sph} c="#ff5f8f" p={[0, 0.31, 0.05]} s={[0.2, 0.2, 0.09]} /><TM geo={GEO.tor} c="#fff" p={[0, 0.31, 0.09]} s={[0.1, 0.1, 0.12]} noOl /></group>;
const vai = (x0: number, v: number, para: number, pose: PoseP[], base: PoseP, k = 9.6) => (u: number): { p: Pose; w: World } => { const a = cl((para - u) / 0.22), x = x0 + v * (u < para ? u : para) - (u > para - 0.22 ? 0 : 0); return { p: { ...seq(u, [[0, [P(...pose), base]], [para, [{ ...P(...pose) }, base], 0.1]]), ...(a > 0 ? { ...anda(u * k, 0.95 * a), ...base } : {}) }, w: { pos: [x, 0, 1.25], ry: PI / 2 - 0.55 * (1 - a) } }; };

// 4.1 «No caminho da escola, ela para…» de lado, andando; ela para e os dois batem nela
const p41 = (c: Ctx): Saida => { const { tt } = c, para = 1.12, cam = { p: [mix(-2.1, -0.35, sm(0, 1.7, tt)), 0.98, 5.0] as V3, l: [mix(-2.0, -0.15, sm(0, 1.7, tt)), 0.98, 0] as V3, fov: 34 };
  const vo = (u: number) => ({ p: { ...seq(u, [[0, [P(F.sorriso), { np: -0.05 }]], [para, [F.esperanca, { np: -0.5, cp: -0.12, m0: M.quadril, h0: "punho", ny: -0.25 }], 0.22, "back"]]), ...(u < para ? { ...anda(u * 9, 0.9 * cl((para - u) / 0.15 + 0.15)) } : {}) }, w: { pos: [-1.9 + 1.55 * Math.min(u, para), 0, 1.2] as V3, ry: PI / 2 - 0.6 * sm(para - 0.1, para + 0.3, u) } });
  const he = (u: number) => { const b = para + 0.16; return { p: { ...seq(u, [[0, [P(F.sorriso), { np: 0 }]], [b, [F.susto, { sweat: 0, cp: -0.12, sq: -0.12, y: 0.04 }], 0.05], [b + 0.2, [F.desconfia, { cp: 0, sq: 0, y: 0, np: -0.42, ny: -0.2 }], 0.18]]), ...(u < b ? anda(u * 10.5 + 1, 0.95) : {}) }, w: { pos: [-2.98 + 1.62 * Math.min(u, b), 0, 1.3] as V3, ry: PI / 2 - 0.45 * sm(b, b + 0.3, u) } }; };
  const li = (u: number) => { const b = para + 0.32; return { p: { ...seq(u, [[0, [P(F.tedio), { np: 0.12, m1: [-0.1, 0.22, 0.6], h1: "punho" }]], [b, [F.espanto, { sq: -0.14, cp: -0.1 }], 0.05], [b + 0.18, [F.tedio, { sq: 0, cp: 0, np: 0.05, gx: 0.2 }], 0.2]]), ...(u < b ? { f0: anda(u * 12, 1).f0, f1: anda(u * 12, 1).f1, bob: 0.03 * Math.sin(u * 24) } : {}) }, w: { pos: [-3.86 + 1.66 * Math.min(u, b), 0, 1.35] as V3, ry: PI / 2 - 0.5 * sm(b, b + 0.3, u) } }; };
  return { cam, luz: <LuzPraca alvo={[cam.l[0], 1, 1]} r={4.2} />, foco: 4.4, faixa: 4, nos: praca(c, cam.p, <><Vo c={c} cam={cam.p} at={vo} seed={2} q={768} /><Vv c={c} d={HEROI} cam={cam.p} at={he} seed={1} q={768} /><Vv c={c} d={LIA} cam={cam.p} at={li} seed={4} q={640} mao1={<Pirulito />} /><NaLente cam={cam} d={1.2}><Galho k={1} t={c.t} /></NaLente></>, { semMercado: true }) }; };
// 4.2 «…no muro mais alto da rua.» do pé deles até o alto: um gato lá em cima, com vertigem
const p42 = (c: Ctx): Saida => { const u = sm(0.05, 1.25, c.tt), cam = { p: [-0.55, mix(0.32, 0.42, u), 2.75] as V3, l: [mix(-0.2, -0.15, u), mix(0.86, 2.75, u), 0] as V3, fov: mix(44, 40, u) };
  const parado = (x: number, z: number, ry: number, ...p: PoseP[]) => () => ({ p: seq(1, [[0, [P(...p)]]]), w: { pos: [x, 0, z] as V3, ry } });
  return { cam, luz: <LuzPraca alvo={[0, 1.4, 0.4]} r={3.6} />, foco: [0, 1.8, 0], faixa: 4, nos: praca(c, cam.p, <><Vo c={c} cam={cam.p} at={parado(0.55, 1.15, PI - 0.5, F.neutro, { np: -0.5, m0: M.quadril, h0: "punho" })} seed={2} q={384} /><Vv c={c} d={HEROI} cam={cam.p} at={parado(-0.2, 0.95, PI + 0.3, F.neutro, { np: -0.62, cp: -0.12 })} seed={1} q={384} /><Vv c={c} d={LIA} cam={cam.p} at={parado(-0.95, 1.15, PI + 0.9, F.neutro, { np: 0.1 })} seed={4} q={384} /><Gato p={[0.35, MURO_Y, -0.15]} ry={0.2 + 0.3 * Math.sin(c.tt * 2)} s={1.5} t={c.t} sus={1} /></>, { semMercado: true }) }; };
// 4.3 «Na sua idade, eu pulava esse muro.» ela, orgulhosa; a mão aberta desenha o pulo
const FALA3: [number, number] = [119.68, 121.96];
const p43 = (c: Ctx): Saida => { const cam = { p: [0.55, 1.12, 3.05 - 0.09 * c.tt] as V3, l: [0.02, 1.1, 0.9] as V3, fov: 33 };
  const vo = (u: number) => ({ p: seq(u, [[0, [P(F.prosa), { np: -0.12, ny: -0.1, m0: M.quadril, h0: "punho", m1: [0.2, -0.75, 0.2], h1: "aberta", cp: -0.08 }]], [0.35, [F.sorriso, { ny: 0.12, m1: [0.55, 0.1, 0.45] }], 0.2], [1.02, [F.esperanca, { np: -0.3, m1: [0.35, 0.95, 0.15], y: 0.05, sh: 0.4 }], 0.24, "back"], [1.5, [F.alegre, { np: -0.05, m1: [0.98, 0.08, 0.3], y: 0, ny: 0.22 }], 0.22, "back"], [2.1, [F.prosa, { m1: [0.3, -0.6, 0.16], ny: 0.05, fg: 0 }], 0.2]]), w: { pos: [0.1, 0, 1.15] as V3, ry: 0.12 } });
  const he = (u: number) => ({ p: seq(u, [[0, [P(F.desconfia), { np: -0.3, ny: 0.5 }]], [1.05, [F.espanto, { np: -0.62, ny: 0.35 }], 0.14], [1.6, [F.desconfia, { np: -0.12, ny: 0.55, gx: 0.6 }], 0.2]]), w: { pos: [-0.72, 0, 1.0] as V3, ry: 0.25 } });
  return { cam, luz: <LuzPraca alvo={[0, 1, 1]} r={2.6} />, foco: [0.1, 1.2, 1.3], faixa: 1.6, boke: 1.8, nos: praca(c, cam.p, <><Vo c={c} cam={cam.p} at={vo} diz={FALA3} seed={2} q={1024} /><Vv c={c} d={HEROI} cam={cam.p} at={he} seed={1} q={640} /></>, { semMercado: true }) }; };
// 4.4 «A Lia nem olha.» primeiro plano: o pirulito tem mais assunto. 4.5 «Aham.»
const p44 = (c: Ctx): Saida => { const cam = { p: [-0.35, 0.84, 3.35] as V3, l: [-0.58, 0.76, 1.6] as V3, fov: 31 };
  const li = (u: number) => ({ p: seq(u, [[0, [P(F.desconfia), { np: 0.06, ny: 0.18, m1: [0.44, 0.0, 0.6], h1: "punho", gx: 0.7, gy: -0.7, o0: 0.95, o1: 0.95, blush: 0 }]], [0.55, { ny: 0.26, m1: [0.46, 0.06, 0.6] }, 0.3], [1.15, [F.neutro, { ny: 0.05, np: 0.0, gx: 0.6, gy: 0.1, o0: 0.9, o1: 0.9, blush: 0, b0: -0.2, b1: -0.2 }], 0.14], [2.05, { ny: 0.22, gx: 0.7, gy: -0.7 }, 0.2]]), w: { pos: [-0.62, 0, 1.85] as V3, ry: 0.1 } });
  const vo = (u: number) => ({ p: seq(u, [[0, [P(F.sorriso), { np: -0.35, m0: M.quadril, h0: "punho", m1: M.altoV, h1: "aberta" }]], [1.4, [F.tedio, { np: 0, m1: [0.3, -0.6, 0.2], ny: -0.35, gx: -0.5 }], 0.2]]), w: { pos: [0.55, 0, 0.75] as V3, ry: -0.1 } });
  return { cam, luz: <LuzPraca alvo={[-0.3, 0.9, 1.5]} r={2.4} />, foco: [-0.62, 0.86, 2.1], faixa: 0.8, boke: 2.4, nos: praca(c, cam.p, <><Vv c={c} d={LIA} cam={cam.p} at={li} diz={[123.7, 124.6]} seed={6} q={1280} mao1={<Pirulito />} /><Vo c={c} cam={cam.p} at={vo} seed={2} q={512} /></>, { semMercado: true }) }; };
// 4.6 «E, como toda manhã, a sua avó dá tchau» de trás dela: a praça inteira, e a janela lá do outro lado
const p46 = (c: Ctx): Saida => { const { tt } = c, k = sm(1.55, 4.55, tt), cam = { p: trilho(tt, [[0, [1.5, 1.7, 0.3]], [1.5, [1.46, 1.74, 0.34]], [2.7, [1.0, 2.8, 6.5]], [3.8, [0.3, 5.0, 20]], [5.0, [0.12, 5.72, 30.6]], [6.6, [0.1, 5.76, 31.7]]]), l: [mix(-5.2, JAN[0], sm(1.4, 3.6, tt)), mix(-2.2, JAN[1], sm(1.3, 3.9, tt)), JAN[2]] as V3, fov: mix(40, 29, k), near: 0.03 };
  const vo = (u: number) => ({ p: { ...seq(u, [[0, [P(F.sorriso), { np: -0.2, m1: M.baixo }]], [0.16, { np: -0.25 }, 0.1]]), ...(u > 0.12 ? { ...tchau(u, cl((u - 0.12) / 0.3)), h1: "aberta" as const } : {}) }, w: { pos: [0.3, 0, 2.35] as V3, ry: -0.1 } });
  const he = (u: number) => ({ p: seq(u, [[0, [P(F.neutro), { ny: -0.4 }]], [0.5, [F.desconfia, { ny: 0.35, np: -0.2 }], 0.2]]), w: { pos: [-0.62, 0, 2.3] as V3, ry: 0.15 } });
  const bal = tt > 5.25 ? Math.exp(-(tt - 5.25) * 1.4) * Math.sin((tt - 5.25) * 5) : 0;
  return { cam, luz: <LuzPraca alvo={[0, mix(1, 5, k), mix(3, 34, k)]} r={mix(5, 9, k)} dir={[-0.5, 0.9, -0.75]} />, foco: mix(2.6, 6, sm(0.6, 4.6, tt)), faixa: mix(6, 5, k), boke: 1.1, nevoa: ["#cfe8ff", 30, 220],
    nos: praca(c, cam.p, <><Vo c={c} cam={cam.p} at={vo} seed={2} q={512} /><Vv c={c} d={HEROI} cam={cam.p} at={he} seed={1} q={384} /><Vv c={c} d={LIA} cam={cam.p} at={() => ({ p: seq(1, [[0, [P(F.tedio), { m1: [-0.1, 0.22, 0.6], h1: "punho" }]]]), w: { pos: [-1.35, 0, 2.2], ry: 0.5 } })} seed={6} q={384} mao1={<Pirulito />} /><Passarinho p={[0.62, JAN[1] - 0.98, 35.72]} ry={PI - 0.3} s={1.6} t={c.t} voa={0} /></>, { semEscola: true, janela: { escura: true, cortina: 0.8, vidro: 0.09, bal: 1.6 * bal } }) }; };
export const C04: Plano[] = [{ id: "t4.1", t0: 116.2, f: p41 }, { id: "t4.2", t0: 118.05, f: p42 }, { id: "t4.3", t0: 119.6, f: p43 }, { id: "t4.4", t0: 122.3, f: p44 }, { id: "t4.6", t0: 124.78, f: p46 }];
void Mochila; void kf;
