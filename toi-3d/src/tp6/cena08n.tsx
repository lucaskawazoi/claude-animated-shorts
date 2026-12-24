// TP6 · cena 8, fala nova (8.4a): o recreio inteiro parou para olhar os dois no banco. A Duda vira a cabeça, e ninguém estava olhando.
import React from "react";
import { Def, F, Pose, PoseP, seq, soma } from "../v4/cena-util";
import { PI, V3, cl, ease, rnd, sm, win } from "../v4/num";
import { Cam, Saida } from "../v4/palco";
import { P0 } from "../v4/util-l2";
import { GEO } from "../v4/malha";
import { Patio } from "../v4/mundo";
import { Folhinha } from "../v4/efeitos";
import { DUDA, TEO, TURMA } from "../elenco/gente";
import { POSES_TURMA } from "../elenco/rosto/caretas/turma";
import { NaMao } from "../pecas/arte";
import { P } from "../pecas/formas";
import { CAIO } from "../pecas/roupa/rivais";
import { A, C6, PAL, Plano6, pl } from "./t6";
import { EUDIA } from "./gente6";
import { pes, sentaEm, sol6 } from "./cena06";
import { FB, YA } from "./arte/escola-planos";
import { GizChaoN } from "./arte/escola-coisas";
import { GibiN } from "./arte/escola-gibi";
import { Ele, leva, rumo } from "./u6";

/** quem parou no meio do que fazia, e o disfarce que cada um arranja. `d2`: 0 assobia para o céu · 1 mãos para trás · 2 olha o próprio tênis · 3 coça a cabeça · 4 Caio · 5 Teo */
const REC: { d: Def; p: V3; d2: number }[] = [
  { d: CAIO, p: [4.35, 0, -5.55], d2: 4 }, { d: TEO, p: [3.2, 0, -6.55], d2: 5 }, { d: TURMA[8], p: [4.75, 0, -4.35], d2: 0 }, { d: TURMA[1], p: [3.3, 0, -4.75], d2: 1 }, { d: TURMA[4], p: [2.2, 0, -5.6], d2: 0 },
  { d: TURMA[3], p: [2.3, 0, -3.9], d2: 3 }, { d: TURMA[7], p: [3.0, 0, -7.45], d2: 2 }, { d: TURMA[6], p: [1.0, 0, -4.7], d2: 1 }, { d: TURMA[9], p: [1.1, 0, -6.6], d2: 0 }, { d: TURMA[0], p: [0.4, 0, -3.4], d2: 3 }];
const PARADO: PoseP[] = [{ m0: [0.16, -0.9, 0.2], m1: [0.16, -0.9, 0.2] }, { m0: [0.7, 0.1, 0.5], h0: "aberta", f1: [0, 0.3, -0.35] }, { m0: [0.1, 0.2, 0.6], m1: [0.1, 0.2, 0.6], h0: "aberta", h1: "aberta" }, { m1: [0.4, 0.8, 0.2], h1: "aberta", f0: [0, 0.16, 0.3] }];
/** parado, de olho nos dois */
const olha = (i: number): PoseP[] => [F.espanto, PARADO[i % 4], { mo: 0.35, o0: 1.2, o1: 1.2, np: 0.04 }];
/** «eu? eu não estava olhando nada» */
const finge = (d2: number, u: number): PoseP[] => d2 === 4 ? [F.neutro, { np: 0.12, gy: -0.3, o0: 0.95, o1: 0.95, b0: 0.7, b1: 0.7, m0: [0.0, -0.06, 0.66], m1: [0.0, -0.06, 0.66], h0: "punho", h1: "punho", sh: 0.5 }]
  : d2 === 5 ? [F.neutro, { m0: [0.62, 0.72, 0.1], m1: [0.62, 0.72, 0.1], h0: "aberta", h1: "aberta", np: -0.08, gy: 0.8, o0: 1.05, o1: 1.05, mo: 0, f0: [0, 0, 0], f1: [0, 0, 0] }]
  : d2 === 0 ? [F.neutro, { np: -0.3, gy: 0.9, ny: 0.7, mo: 0.22, mw: 0.12, b0: 0.8, b1: 0.8, m0: [0.05, -0.6, -0.5], m1: [0.05, -0.6, -0.5], nr: 0.1 * Math.sin(u * 7) }]
  : d2 === 1 ? [F.sorriso, { ny: -0.9, gx: -0.8, m0: [0.05, -0.6, -0.5], m1: [0.05, -0.6, -0.5], mc: 0.3, b0: 0.6, b1: 0.6 }]
  : d2 === 2 ? [F.neutro, { np: 0.55, gy: -0.9, cp: 0.2, f1: [0, 0.14, 0.34], p1: 0.3, m0: [0.05, -0.6, -0.5], m1: [0.05, -0.6, -0.5] }]
  : [F.neutro, { m1: [0.12, 1.02, 0.05], h1: "aberta", ny: 0.8, gx: 0.8, mw: 0.5, mc: -0.1 }];
/** os dois no banco, lado a lado, com um lugar de sobra entre eles */
const XH = FB[0] - 0.42, XD = FB[0] + 0.42, noB = (d: Def, x: number, ry = 0) => sentaEm(d, x, YA, FB[2] + 0.1, ry);
/** os ramos que o Teo segura: ele é uma árvore */
const Ramo: React.FC<{ p: V3; s: number; t: number }> = ({ p, s, t }) => (<NaMao><group position={p} rotation={[0, PI / 2, s * 0.25 + 0.05 * Math.sin(t * 9 + s)]}><P geo={GEO.cyl} p={[0, 0.12, 0]} s={[0.022, 0.44, 0.022]} m="madeiraCrua" c="#8a5a34" />{Array.from({ length: 9 }, (_, i) => <P key={i} geo={GEO.sphM} p={[(i % 2 ? 0.08 : -0.08) * (1.1 - i * 0.06), 0.06 + i * 0.036, 0.02 * Math.sin(i * 3)]} r={[0.2 * Math.sin(i), 0.4 * Math.sin(i * 2), (i % 2 ? -0.9 : 0.9) + 0.1 * Math.sin(t * 7 + i)]} s={[0.065, 0.17, 0.02]} m="folha" c={["#4fb04a", "#6cc94f", "#3f9d46"][i % 3]} />)}</group></NaMao>);
const COR: Partial<{ dir: V3 }> = { dir: [0.75, 0.9, 0.6] };
/** a mão do mundo de um deles, para pôr coisa nela */
const RY = (p: V3) => rumo(p, FB);
const lado = (p: V3, ry: number, x: number, y: number, z: number): V3 => [p[0] + x * Math.cos(ry) + z * Math.sin(ry), y, p[2] - x * Math.sin(ry) + z * Math.cos(ry)];

const gente = (c: C6, cam: Cam, vira: number, so: number[], q: number) => so.map((i) => { const { d, p, d2 } = REC[i], ry = RY(p), g = d2 === 4 ? 1 : 0, r = d2 === 5 ? 1 : 0, ma = 0.05 * rnd(i * 7);
  return <Ele key={i} d={d} c={c} cam={cam} q={i < 3 ? q : q * 0.6} lod={i < 4 ? 0 : 1} seed={i + 4} vida={0.5} at={(u) => { const on = sm(vira, vira + 0.13, u - ma); return { p: seq(u, [[0, olha(i)], [vira + ma, finge(d2, u), 0.13, "out"]]), w: { pos: p, ry, ...(g ? { w0: [lado(p, ry, -0.2, 1.0, 0.5), on], w1: [lado(p, ry, 0.2, 1.0, 0.5), on] } : {}), ...(r ? { w0: [lado(p, ry, -0.52, 1.42, 0.12), on], w1: [lado(p, ry, 0.52, 1.42, 0.12), on] } : {}) } }; }} />; });
/** o gibi do Caio e os ramos do Teo sobem quando eles precisam */
const Disfarce: React.FC<{ t: number; e: number; vira?: number; cai?: number; tr?: number }> = ({ t, e, vira = 0, cai = 99, tr = 0 }) => { const cp = REC[0].p, cr = RY(cp), tp = REC[1].p, tr2 = RY(tp), y = 1.0 - 0.9 * (1 - e); void cai; return <>{e > 0.02 ? <GibiN p={[lado(cp, cr, 0, 0, 0.53)[0], y + 0.03 + tr, lado(cp, cr, 0, 0, 0.53)[2]]} r={[-0.12, cr, PI * (1 - vira)]} s={1.25} /> : null}{e > 0.02 ? [-1, 1].map((s) => { const q = lado(tp, tr2, s * 0.53, 0, 0.16); return <Ramo key={s} p={[q[0], 1.42 - 0.7 * (1 - e), q[2]]} s={s} t={t} />; }) : null}</>; };

/** o pátio inteiro parado, olhando. A Duda vira a cabeça: todo mundo vira junto, menos um pombo */
const p8n1 = (c: C6): Saida => { const { tt, t, x } = c, fi = x(PAL("8.4a", "finge")) - 0.06, du = fi - 0.2, cam: Cam = leva(cl(tt / c.d), { p: [FB[0] + 2.75, 1.85, FB[2] + 3.15], l: [FB[0] - 1.9, 0.8, FB[2] + 0.8], fov: 41 }, { p: [FB[0] + 2.55, 1.75, FB[2] + 3.0], l: [FB[0] - 1.85, 0.84, FB[2] + 0.8], fov: 40 });
  return sol6(cam, (<><Patio t={t} /><GizChaoN />{gente(c, cam, fi, REC.map((_, i) => i), 700)}<Disfarce t={t} e={ease("back", cl((tt - fi) / 0.16))} />
    <Ele d={EUDIA} c={c} cam={cam} q={1100} vida={0.4} at={(u) => ({ p: soma(P0(F.tedio, pes(EUDIA, YA, 0.62), { bags: 1, o0: 0.3, o1: 0.36, ny: 0.35, nr: 0.16, np: 0.1, m0: [0.02, -0.6, 0.42], m1: [0.02, -0.6, 0.42], mc: 0.3 }), { nr: 0.04 * Math.sin(u * 2.4) }), w: noB(EUDIA, XH, 0.2) })} />
    <Ele d={DUDA} c={c} cam={cam} q={1100} seed={8} at={(u) => ({ p: seq(u, [[0, [F.neutro, pes(DUDA, YA, 0.66), { cp: 0.14, np: 0.28, ny: 0.5, gy: -0.7, sh: 0.3, m0: [-0.12, -0.3, 0.55], m1: [-0.12, -0.3, 0.55], h0: "punho", h1: "punho" }]], [du, [F.desconfia, { ny: -0.02, gx: -1, np: 0.0, gy: 0.05, cp: 0.04, nr: 0.08 }], 0.12, "out"]]), w: noB(DUDA, XD) })} /></>), { alvo: [FB[0] - 2, 0.8, FB[2] + 1], r: 4.4, foco: tt < fi - 0.3 ? [FB[0] - 1, 1, FB[2] + 0.6] : [FB[0] - 1.6, 1, FB[2] + 0.9], faixa: 4.2, boke: 0.8, ...COR }); };
/** de perto: o Caio lendo o gibi de cabeça para baixo (percebe, desvira), e o Teo é uma árvore */
const p8n2 = (c: C6): Saida => { const { tt, t } = c, vi = 0.62, cam: Cam = leva(cl(tt / c.d), { p: [FB[0] - 0.45, 1.32, FB[2] + 1.2], l: [3.4, 1.18, -5.85], fov: 37 }, { p: [FB[0] - 0.75, 1.32, FB[2] + 1.3], l: [3.45, 1.2, -5.85], fov: 36 }), v = ease("back", cl((tt - vi) / 0.2)), cp = REC[0].p, cr = RY(cp), tp = REC[1].p, ty = RY(tp), fq = lado(tp, ty, 0.5, 0, 0.3), rp = lado(tp, ty, -0.53, 0, 0.16);
  return sol6(cam, (<><Patio t={t} /><GizChaoN />{gente(c, cam, -1, [3, 4, 5, 8], 800)}
    <Ele d={CAIO} c={c} cam={cam} q={1400} seed={21} vida={0.5} at={(u) => ({ p: soma(seq(u, [[0, [...finge(4, u), { gx: -0.5, gy: 0.1 }]], [0.26, [{ gx: 0.5, gy: 0.1 }], 0.1], [vi - 0.16, [F.espanto, { gx: 0, gy: -0.6, np: 0.14, mo: 0.1, sh: 0.6, m0: [0, -0.06, 0.66], m1: [0, -0.06, 0.66], h0: "punho", h1: "punho" }], 0.06], [vi + 0.2, [F.sorriso, { blush: 0.6, gx: 0.6, gy: 0.2, b0: 0.7, b1: 0.7, mw: 0.5, mc: 0.4, m0: [0, -0.06, 0.66], m1: [0, -0.06, 0.66], h0: "punho", h1: "punho", sh: 0.5 }], 0.12]]), {}), w: { pos: cp, ry: cr, w0: [lado(cp, cr, -0.2, 0.98, 0.5), 1 - win(u, vi - 0.02, vi + 0.2, 0.04)], w1: [lado(cp, cr, 0.2, 0.98, 0.5), 1 - win(u, vi - 0.02, vi + 0.2, 0.04)] } })} />
    <Ele d={TEO} c={c} cam={cam} q={1200} seed={6} vida={0.2} at={(u) => ({ p: soma({ ...P0(...finge(5, u)), ...(u > 0.72 && u < 1.3 ? { ct: (POSES_TURMA.teo[1] as PoseP).ct, cf: win(u, 0.72, 1.3, 0.2) } : {}), m0: [0.62, 0.72, 0.1], m1: [0.62, 0.72, 0.1], h0: "aberta", h1: "aberta" } as Pose, { rol: 0.05 * Math.sin(u * 3.2), nr: 0.05 * Math.sin(u * 3.2 + 0.6) }), w: { pos: tp, ry: ty, w0: [[rp[0], 1.42, rp[2]], 1], w1: [lado(tp, ty, 0.53, 1.42, 0.16), 1] } })} />
    <Disfarce t={t} e={1} vira={v} tr={0.01 * Math.sin(tt * 26) * win(tt, 0, vi + 0.2, 0.1)} /><Folhinha p={[fq[0] + 0.12 * Math.sin(tt * 5), 1.62 - 0.55 * tt, fq[2]]} t={t} s={0.1} c="#6cc94f" /></>), { alvo: [3.6, 0.9, -5.7], r: 2.8, foco: [4.0, 1.2, -5.8], faixa: 1.4, boke: 1.1, ...COR }); };

export const C08N: Plano6[] = [pl("8n1", A("8.4a") - 0.14, p8n1), pl("8n2", PAL("8.4a", "finge") + 0.42, p8n2)];
