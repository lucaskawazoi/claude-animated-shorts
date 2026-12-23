// TP2 · A JANELA: o plano único da cena 21. A câmera sai do rosto da Rosa no muro, atravessa a praça de costas enquanto a cidade volta 61 anos,
// entra pelo vidro da janela, encosta no ombro da menina que está dando tchau do lado de dentro, gira até o lugar do fotógrafo… e o clarão congela a foto antiga.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Ctx, Plano, Saida } from "../v4/palco";
import { F, M, P, Pose, PoseP, World, seq } from "../v4/cena-util";
import { PI, V3, add3, cl, kf, mix, nrm3, sm, sub3 } from "../v4/num";
import { HEROI, LIA, TEO } from "../v4/elenco";
import { V as Vv } from "../v4/l1-util";
import { Clarao } from "../v4/efeitos";
import { MOCAS, Menina, Rosa } from "./gente";
import { CAIXOTE, CX_H, LuzPraca, MURO_Y, Praca2 } from "./praca";
import { Costura, MOCA_P } from "./costura";
import { trilho, trilho1 } from "./util";
import { Sol } from "../v4/luz";

/** o tchau da avó, o da Rosa e o da menina: a mesma mão, o mesmo compasso (1,5 por segundo). `a` 0..1 */
export const tchau = (t: number, a = 1): PoseP => { const s = Math.sin(t * PI * 2 * 1.5); return { m1: [0.42 + 0.2 * s * a, 0.72 - 0.05 * Math.abs(s), 0.16], h1: "aberta", w1: 0, e1: 0.15, cr: -0.03 * s * a, nr: -0.05 + 0.05 * s * a }; };
/** sentada na beirada do muro, de frente para a praça (+z) */
export const NO_MURO: World = { pos: [0, MURO_Y - 0.27, 0.0], ry: 0 };
export const SENTA_M: PoseP = { f0: [0.06, 0.34, 0.5], f1: [0.06, 0.34, 0.5], k0: 0.05, k1: 0.05, p0: 0.35, p1: 0.35, m0: [0.42, -0.72, 0.05], h0: "aberta" };
/** a mão da menina: acena de lado e, quando a câmera chega ao perfil, encosta no vidro (senão tapa o rosto) */
const aoVidro = (u: number): PoseP => { const s = Math.sin(u * PI * 2 * 1.5), k = sm(10.2, 12, u), a: V3 = [0.42 + 0.2 * s, 0.72 - 0.05 * Math.abs(s), 0.16], b: V3 = [0.02 + 0.1 * s, 0.42, 0.86]; return { m0: [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)], h0: "aberta", m1: [0.3, -0.2, 0.62], h1: "aberta", e0: 0.15, cr: 0.03 * s }; };
const CLAR = 13.9, FIM_A = 14.05;

/** a sala 61 anos antes, com as dez moças e a menina; quem chama dá o tempo do plano único (0–14,05 s) em `c.tt` */
const menina = (_: Ctx) => (u: number): { p: Pose; w: World } => ({ p: { ...seq(u, [[0, [P(F.alegre), { np: 0.06, pit: 0.05 }]], [10.4, [F.gargalha, { np: -0.02 }], 0.3], [11.4, [F.alegre, { ny: -0.72, cy: -0.26, np: 0 }], 0.7, "io"]]), ...aoVidro(u) }, w: { pos: [CAIXOTE[0], CAIXOTE[1] + CX_H, CAIXOTE[2]], ry: PI } });
export const SalaAntes: React.FC<{ c: Ctx; cam: V3; q?: number }> = ({ c, cam, q = 256 }) => { const { t } = c; return (<Costura t={t} antes>{MOCAS.map((d, i) => { const [x, z] = MOCA_P[i]; return <Vv key={i} c={c} d={d} cam={cam} q={q} lod={1} seed={i * 2.3} at={(u) => ({ p: seq(u, [[0, [P([F.neutro, F.tedio, F.sorriso][i % 3]), { np: 0.4, cp: 0.16, m0: [-0.1, -0.52, 0.72], m1: [0.02, -0.52, 0.72], h0: "aberta", h1: "aberta", o0: 0.6, o1: 0.6 }]], [12.0 + 0.09 * i, [[F.neutro, F.tedio, F.neutro, F.desconfia][i % 4], { np: -0.04, cp: 0, ny: 0.12 }], 0.24]]), w: { pos: [x - 0.56, 4.3 + 0.04, z], ry: PI / 2 } })} />; })}
        <Menina c={c} at={menina(c)} cam={cam} seed={2} q={768} vento={[0, 0]} /></Costura>); };
/** a foto antiga: o instante do clarão, congelado, visto de onde se quiser */
export const fotoAntiga = (c0: Ctx, cam: Saida["cam"], o: Partial<Saida> = {}): Saida => { const c: Ctx = { ...c0, t: 545.05 + FIM_A, tt: FIM_A }; return { cam: { near: 0.03, far: 700, ...cam }, foco: 4, faixa: 9, boke: 0.6, sat: 0.02, vin: 0.5, filtro: "sepia(0.92) contrast(1.06) brightness(1.02)", luz: <Sol alvo={[-1.2, 5.2, 38.8]} r={5.4} far={40} dir={[0.32, 0.62, -0.95]} cor="#ffdf9e" i={2.5} amb={1.55} ceu="#ffe9c2" chao="#d9a877" />, nos: <><Praca2 t={c.t} ep={() => 1} cam={cam.p} g={1} janela={{ vidro: 0.035 }} /><SalaAntes c={c} cam={cam.p} q={512} /></>, dom: <Moldura />, ...o }; };

export const janelaPlano = (c0: Ctx): Saida => {
  const congela = c0.tt >= FIM_A, c: Ctx = congela ? { ...c0, t: c0.t - c0.tt + FIM_A, tt: FIM_A } : c0, { t, tt } = c;
  const p = trilho(tt, [[0, [0.55, 3.3, 2.0]], [1.5, [0.5, 3.36, 2.35]], [3.0, [0.5, 3.9, 7]], [4.8, [0.56, 4.9, 19.5]], [6.4, [0.56, 5.62, 32.5]], [7.4, [0.54, 5.86, 37.4]], [8.6, [0.34, 5.98, 40.1]], [10.2, [0.34, 6.0, 40.7]], [11.6, [2.3, 5.9, 39.9]], [12.9, [3.35, 5.74, 38.3]], [15, [3.5, 5.72, 38.1]]]);
  const fov = trilho1(tt, [[0, 36], [2.4, 34], [5, 30], [7, 29], [8.6, 26], [10.2, 25], [11.6, 32], [12.9, 35], [15, 34]]);
  const alvoR: V3 = [mix(0, 0.0, 1), mix(3.02, 2.92, sm(1, 5, tt)), 0], d1 = nrm3(sub3(alvoR, p)), d2 = nrm3(sub3([-1.55, 5.36, 38.35], p)), w = sm(10.0, 12.9, tt), dir = nrm3([mix(d1[0], d2[0], w), mix(d1[1], d2[1], w), mix(d1[2], d2[2], w)]), D = tt < 6.6 ? 6 : 3.2, l = add3(p, dir, D);
  const zc = p[2], ep = (z: number) => (z === 30.5 ? sm(33, 35.5, zc) : z === 17 ? sm(9, 17.5, zc - z) : sm(6.5, 15, zc - z)), g = sm(6, 34, zc), dentro = zc > 34.5, atras = dentro ? 1 : 0;
  const cresce = mix(1, 1.5, sm(6, 34, zc)); // truque de escala: a Rosa cresce enquanto se afasta, para o tchau continuar visível do outro lado da praça
  const rosa = (u: number): { p: Pose; w: World } => ({ p: { ...seq(u, [[0, [P(F.sorriso), SENTA_M, { np: -0.04 }]], [0.75, [F.espanto, { nk: 0.05, cp: -0.05, np: -0.1 }], 0.14], [1.35, [F.alegre, { nk: 0.02, np: -0.12 }], 0.2]]), ...tchau(u) }, w: { ...NO_MURO, k: 0.55 * cresce, pos: [0, NO_MURO.pos[1] - 0.12 * (cresce - 1), 0] } });
  const amigo = (x: number, z: number, ry: number) => (u: number) => ({ p: seq(u, [[0, [P(F.alegre), { np: -0.45, m1: M.altoV, h1: "aberta" as const, m0: M.quadril, h0: "punho" as const }]], [3, [F.gargalha, { np: -0.35 }]]]), w: { pos: [x, 0, z] as V3, ry } });
  const zoom = congela ? sm(0.35, 2.4, c0.tt - FIM_A) : 0, cam = { p, l: zoom ? add3(p, nrm3([mix(dir[0], -3.72, zoom * 0.5), mix(dir[1], 0.0, zoom * 0.5), mix(dir[2], -0.75, zoom * 0.5)]), D) : l, fov: mix(fov, 20, zoom), near: 0.03, far: 700 };
  return { cam, foco: tt < 6.8 ? Math.min(60, zc + 0.4) : tt < 10.4 ? mix(12, 30, sm(7.4, 8.6, tt)) : 3.9, faixa: tt < 6.8 ? 30 : tt < 10.6 ? 60 : 5, boke: tt < 6.8 ? 0.8 : 0.9, sat: mix(0.08, 0.02, g), vin: mix(0.32, 0.5, g), nevoa: [g > 0.5 ? "#ffe7bd" : "#cfe8ff", 40, 260],
    filtro: congela ? "sepia(0.92) contrast(1.06) brightness(1.02)" : undefined,
    luz: zc > 36.2 ? <Sol alvo={[-1.2, 5.2, 38.8]} r={5.4} far={40} dir={[0.32, 0.62, -0.95]} cor="#ffdf9e" i={2.5} amb={1.55} ceu="#ffe9c2" chao="#d9a877" /> : <LuzPraca alvo={[0, 1.5, mix(0.5, 14, sm(3, 20, zc))]} r={mix(4, 19, sm(3, 14, zc))} g={g} />,
    nos: <><Praca2 t={t} ep={ep} cam={p} g={g} semMercado={zc < 30} janela={{ vidro: mix(0.12, 0.035, sm(35, 37, zc)) }} />
      {zc > 30 ? <SalaAntes c={c} cam={p} /> : null}
      <Rosa c={c} at={rosa} cam={p} seed={1} q={tt < 4 ? 1024 : 384} vento={[0.04 * Math.sin(t * 3), 0]} />
      <Vv c={c} d={HEROI} at={amigo(-1.05, 0.95, 0.35)} cam={p} q={384} seed={3} lod={atras} /><Vv c={c} d={TEO} at={amigo(1.25, 0.9, -0.4)} cam={p} q={384} seed={4} lod={atras} /><Vv c={c} d={LIA} at={amigo(-1.9, 1.05, 0.6)} cam={p} q={384} seed={5} lod={atras} /></>,
    dom: <AbsoluteFill>{congela ? <Moldura /> : null}<Clarao op={kf(c0.tt, [[CLAR - 0.04, 0], [CLAR + 0.02, 1, "lin"], [CLAR + 0.16, 1], [CLAR + 0.6, 0]])} /></AbsoluteFill> }; };
/** a borda branca da foto antiga */
export const Moldura: React.FC<{ b?: number }> = ({ b = 46 }) => <div style={{ position: "absolute", inset: 0, border: `${b}px solid #fff7e4`, borderBottomWidth: b * 1.9, boxShadow: "inset 0 0 90px rgba(70,35,5,0.55)" }} />;
/** 21b, segunda frase: a Rosa de hoje no muro, na mesma risada da foto */
const hojePlano = (c: Ctx): Saida => { const p: V3 = [1.15 - 0.05 * c.tt, 3.35, 1.55]; return { cam: { p, l: [-0.12, 3.02, 0], fov: 30 }, boke: 1.4, luz: <LuzPraca alvo={[0, 2.6, 0]} r={3} />, nos: <><Praca2 t={c.t} cam={p} semMercado /><Rosa c={c} cam={p} q={1024} seed={1} at={(u) => ({ p: { ...seq(u, [[0, [P(F.alegre), SENTA_M, { ny: 0.2, np: -0.02 }]], [0.7, [F.esperanca, { np: -0.08 }], 0.25]]), ...tchau(u + 0.2) }, w: NO_MURO })} vento={[0.05 * Math.sin(c.t * 3), 0]} /></> }; };
export const UAU: Plano[] = [{ id: "t21.9", t0: 0, f: janelaPlano }, { id: "t21.11", t0: 15.72, f: hojePlano }];
void cl;
