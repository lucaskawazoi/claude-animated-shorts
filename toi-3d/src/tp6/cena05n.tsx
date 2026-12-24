// TP6 · cena 5, falas novas: o mesmo calo na mão dos dois. «De lápis.» E ela conta para a ponte que tem um filho estudioso.
import React from "react";
import * as THREE from "three";
import { F, PoseP, seq, soma } from "../v4/cena-util";
import { PI, V3, cl, ease, mix, mix3, ring, rnd, sm } from "../v4/num";
import type { Cam, Saida } from "../v4/palco";
import { At, J } from "../v4/util-l2";
import { solve } from "../v4/cena-util";
import { GEO, TM } from "../v4/malha";
import { Estalo, Poeira, tremor } from "../v4/efeitos";
import { MAO, mixMao, qMao } from "../v4/mao-gigante";
import { Cano, P } from "../pecas/formas";
import { NaMao } from "../pecas/arte";
import { MAE } from "../elenco/adultos";
import { MaoMacia } from "./coisas6";
import { POSES } from "../elenco/rosto/caretas";
import { POSES_TURMA } from "../elenco/rosto/caretas/turma";
import type { SaidaC } from "../cidade/cena";
import { MAE_P } from "../cidade/lugares/ponte";
import { A, C6, PAL, Plano6, pc, pl } from "./t6";
import { EU } from "./gente6";
import { Corr5, Mae5 } from "./cena05";
import { QB, foto6 } from "./cena03";
import { Ele, leva, palma6 } from "./u6";

// ---------------- 5.7 · na porta, o mesmo lugar e a mesma luz da 5g ----------------
/** o rosto dela na 5g: olha para ele como quem derrete, cansada */
const DERRETE: PoseP = { ...F.sorriso, o0: 0.5, o1: 0.5, bags: 0.55, b0: 0.5, b1: 0.5, a0: 0.5, a1: 0.5, mw: 0.95, mc: 1, blush: 0.6, nr: 0.14 };
const RISCOS: [number, 0 | 1][] = Array.from({ length: 19 }, (_, q) => [0.86 + (0.42 * q) / 19, (q % 3 === 2 ? 1 : 0) as 0 | 1]);
const Porta5: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => <QB t={t} hora="manha" cam={cam} semChao luar={1.2} porta={{ riscos: RISCOS, abre: 1.45, quem: <Corr5 /> }} camaLia={null} />;
const manha = (cam: Cam, nos: React.ReactNode, foco: V3, o: Partial<Saida> = {}): Saida => ({ ...foto6(cam, nos, { hora: "manha", foco, faixa: 1.3, boke: 1.0, alvo: [-1.7, 0.9, 0.6], r: 1.7, dir: [1.4, 2.4, 1.6] }), ...o });
/** onde as duas mãos se encontram, onde cada um está */
const G: V3 = [-1.74, 0.74, 0.8], ELA5: V3 = [-2.2, 0, 0.62], ELE5: V3 = [-1.34, 0, 0.86], RYA = PI / 2 - 0.3, RYE = -PI / 2 + 0.35, AGACHA: PoseP = { ag: 0.42, cp: 0.2, f0: [0.16, 0, 0.3], f1: [0.16, 0, -0.35] };
/** colher torta: ele torceu sem perceber. Origem na mão, cabo para cima */
const ColherTorta: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => (<NaMao><group position={p} rotation={r} scale={s}><Cano pts={[[0, -0.07, 0], [0, 0.03, 0], [0.004, 0.075, 0], [0.03, 0.108, 0], [0.07, 0.106, 0], [0.095, 0.082, 0]]} d={0.013} m="inox" c="#e6ebf5" /><P geo={GEO.sphM} m="inox" c="#e6ebf5" p={[0.112, 0.055, 0]} r={[0, 0, -0.95]} s={[0.075, 0.02, 0.052]} /></group></NaMao>);

/** ela pega a mão dele no meio da pescada de sono */
const p5n1 = (c: C6): Saida => { const { tt, t, x } = c, PG = x(PAL("5.7a", "pega")) + 0.06, MA = x(PAL("5.7a", "mao")) + 0.02, sobe = sm(MA - 0.1, MA + 0.22, tt), cam = leva(cl(tt / c.d), { p: [-0.86, 1.0, 2.5], l: [-1.74, 0.98, 0.72], fov: 42 }, { p: [-1.02, 0.98, 2.24], l: [-1.74, 1.0, 0.74], fov: 41 }), g: V3 = [G[0], G[1] + 0.12 * sobe, G[2]];
  const ele: At = (u) => ({ p: soma(seq(u, [[0, [F.dormindo, { bags: 1, np: 0.24, ny: 0.7, rol: 0.05, m1: [0.24, -0.72, -0.4], h1: "punho", h0: "solta" }]], [PG + 0.02, [F.tedio, { bags: 1, o0: 0.85, o1: 0.7, b0: 0.6, b1: 0.4, np: -0.08, ny: 0.55, gx: -0.4, gy: 0.4, mo: 0.1, mr: 0.8, rol: 0, h0: "aberta" }], 0.1, "out"], [MA + 0.12, [F.vergonha, { bags: 1, ny: 0.7, np: 0, gx: -0.2, gy: 0.1, o0: 0.6, o1: 0.55 }], 0.2]]), { nr: 0.03 * Math.sin(u * 2.1) }), w: { pos: ELE5, ry: RYE, w0: [[g[0] + 0.055, g[1], g[2]], sm(PG - 0.02, PG + 0.14, u)] } });
  const ela: At = (u) => ({ p: soma(seq(u, [[0, [DERRETE, AGACHA, { ag: 0.2, cp: 0.12, np: 0.1, ny: -0.12, gx: 0.3, gy: -0.6, m0: [0.0, -0.4, 0.6], h0: "aberta", m1: [0.36, -0.1, 0.1], h1: "solta" }]], [PG - 0.14, [DERRETE, AGACHA], 0.2], [MA + 0.1, [F.fofo, AGACHA, { bags: 0.5, tears: 0, np: 0.16, ny: -0.2, gy: -0.7, gx: 0.3, nr: 0.08 }], 0.2]]), { nr: 0.03 * Math.sin(u * 3) }), w: { pos: ELA5, ry: RYA, w0: [[g[0] - 0.06, g[1] - 0.015, g[2] + 0.01], sm(PG - 0.24, PG, u)] } });
  const s = ele(tt), m = palma6(solve(EU, s.p, s.w) as J, 1).p;
  return manha(cam, <><Porta5 t={t} cam={cam.p} /><Ele at={ele} c={c} cam={cam} q={1400} vida={0.5} /><ColherTorta p={[m.x, m.y, m.z]} r={[0.3, 0.3, -0.5]} /><Mae5 at={ela} c={c} cam={cam} q={1400} vida={0.5} /></>, [-1.7, 0.95, 0.8]); };

/** muito perto: as duas palmas, uma grande e uma pequena, e o mesmo calo no mesmo lugar */
const CALO: [number, number, number][] = [[-0.29, 0.66, 1], [0.0, 0.7, 1.12], [0.28, 0.64, 0.9]];
const Calos: React.FC<{ k: number; seed: number }> = ({ k, seed }) => (<>{CALO.map(([x, y, s], i) => <group key={i} position={[x, y, -0.17]}><TM geo={GEO.sphM} c="#ff9f86" s={[0.25 * s, 0.17 * s, 0.1]} ol={0.7} /><TM geo={GEO.sphM} c="#ffd0bd" p={[0.01, 0.01, -0.026]} s={[(0.17 + 0.02 * k) * s, (0.1 + 0.02 * k) * s, 0.07]} noOl /><TM geo={GEO.sphM} c="#d9705c" p={[0.03 * (rnd(i) - 0.5), 0, -0.058]} r={[0, 0, 0.3 * (rnd(i * 3) - 0.5)]} s={[0.1 * s, 0.012, 0.012]} noOl /></group>)}<TM geo={GEO.sphM} c="#ff9f86" p={[-0.2, 0.24, -0.17]} s={[0.24, 0.16, 0.08]} ol={0.6} />{seed === 1 ? [0, 1, 2].map((i) => <TM key={`g${i}`} geo={GEO.sphM} c="#6a5f86" p={[0.12 + 0.07 * i, 0.3 - 0.05 * i, -0.2]} r={[0, 0, 0.6]} s={[0.12, 0.025, 0.02]} noOl />) : [0, 1].map((i) => <TM key={`l${i}`} geo={GEO.sphM} c="#8d86ad" p={[-0.13 + 0.06 * i, 0.38 - 0.08 * i, -0.2]} r={[0, 0, -0.5]} s={[0.1, 0.02, 0.02]} noOl />)}</>);
const p5n2 = (c: C6): Saida => { const { tt, t, x } = c, CA = x(PAL("5.7a", "calo")) - 0.06, IG = x(PAL("5.7a", "igual")) - 0.05, D = new THREE.Vector3(0.42, 0.1, 0.9).normalize(), C: V3 = [-1.7, 1.0, 0.95], R = new THREE.Vector3(0, 1, 0).cross(D).normalize(), em = (r: number, y: number, f = 0): V3 => [C[0] + R.x * r + D.x * f, C[1] + y, C[2] + R.z * r + D.z * f], u = cl(tt / c.d), cam: Cam = { p: em(mix(-0.05, 0.03, u), mix(0.05, 0.02, u), mix(1.32, 1.14, sm(0, 1, u))), l: em(0, 0.02), fov: 23 };
  const junta = ease("back", cl((tt - CA) / 0.2)), ela = ease("out", cl((tt + 0.1) / 0.32)), eu = ease("out", cl((tt - 0.06) / 0.34)), pul = Math.max(0, ring(tt - IG, 9, 3)) * (tt > IG ? 1 : 0), aw: V3 = [-D.x, -D.y, -D.z], dedos = (r: number): V3 => [R.x * r, 1, R.z * r], abre = (i: number) => mixMao(MAO.aberta, MAO.solta, 0.16 + 0.12 * Math.sin(tt * 3.4 + i * 2) + 0.5 * (1 - (i ? eu : ela)));
  return manha(cam, <><Porta5 t={t} cam={cam.p} />
    <MaoMacia pose={abre(0)} lado={1} s={0.13} p={em(mix(-0.24, -0.118, junta), mix(-0.36, -0.13, ela) + 0.008 * pul)} q={qMao(dedos(mix(-0.25, 0.06, junta)), aw)} pele={MAE.skin} manga={MAE.top} punho={MAE.topD} h={0.034}><Calos k={pul} seed={1} /></MaoMacia>
    <MaoMacia pose={abre(1)} lado={-1} s={0.108} p={em(mix(0.22, 0.112, junta), mix(-0.36, -0.12, eu) + 0.012 * pul)} q={qMao(dedos(mix(0.25, -0.06, junta)), aw)} pele={EU.skin} manga={EU.top} punho={EU.topD} h={0.034}><Calos k={pul} seed={2} /></MaoMacia>
    <Estalo p={em(-0.118, -0.04, 0.05)} t={tt - IG} s={0.13} cam={cam.p} c="#fff1b0" dur={0.3} /><Estalo p={em(0.112, -0.045, 0.05)} t={tt - IG - 0.12} s={0.12} cam={cam.p} c="#fff1b0" dur={0.3} /></>, C, { faixa: 0.3, boke: 1.6 }); };

/** «Calo de quê?» Sobrancelha torta; e por meio segundo a mãe-chave */
const p5n3 = (c: C6): Saida => { const { tt, t, x } = c, QUE = x(PAL("5.7b", "que")), cam = leva(cl(tt / c.d), { p: [-1.72, 1.3, 1.92], l: [-2.12, 1.33, 0.7], fov: 34 }, { p: [-1.74, 1.33, 1.72], l: [-2.12, 1.36, 0.68], fov: 32 }), CH = POSES_TURMA.mae[1];
  const ela: At = (u) => ({ p: soma(seq(u, [[0, [F.neutro, { bags: 0.5, o0: 0.7, o1: 0.7, ny: -0.2, np: 0.22, gx: 0.3, gy: -0.9, cp: 0.08, m0: [0.0, -0.32, 0.6], m1: [-0.1, -0.35, 0.6], h0: "aberta", h1: "aberta" }]], [0.16, [F.desconfia, { bags: 0.5, ny: -0.42, np: -0.03, nr: 0.12, gx: 0.75, gy: -0.25, b0: -0.6, b1: 1.0, a1: 0.35, o0: 0.4, o1: 0.95, mw: 0.4 }], 0.14, "back"], [QUE + 0.3, [CH, { ny: -0.3, np: 0.02 }], 0.08], [QUE + 0.95, [F.desconfia, { bags: 0.5, ny: -0.42, np: 0.0, nr: -0.1, gx: 0.8, gy: -0.3, b0: 0.9, b1: -0.5, o0: 0.95, o1: 0.4, m0: [0.0, -0.32, 0.6], m1: [0.3, -0.62, 0.14], h0: "aberta", h1: "punho" }], 0.16]]), { mo: 0 }), w: { pos: ELA5, ry: RYA } });
  return manha(cam, <><Porta5 t={t} cam={cam.p} /><Mae5 at={ela} c={c} cam={cam} q={1700} vida={0.6} diz={[A("5.7b"), PAL("5.7b", "ela") - 0.12]} /></>, [-2.12, 1.4, 0.8], { faixa: 0.9 }); };

/** «De lápis.» E a colher torta na mão */
const p5n4 = (c: C6): Saida => { const { tt, t, x } = c, LA = x(PAL("5.7c", "lapis")) - 0.03, OL = LA + 0.72, cam = leva(cl(tt / c.d), { p: [-1.62, 0.98, 2.42], l: [-1.03, 1.0, 0.9], fov: 38 }, { p: [-1.58, 0.98, 2.28], l: [-1.03, 1.02, 0.9], fov: 37 });
  const ele: At = (u) => ({ p: soma(seq(u, [[0, [F.tedio, { bags: 1, ny: 0.4, np: -0.08, gx: -0.75, gy: 0.35, o0: 0.75, o1: 0.7, mo: 0.08, mr: 0.6, m1: [0.12, 0.02, 0.72], h1: "punho", h0: "aberta" }]], [LA, [POSES.mentindo, { ny: 0.45, np: -0.1, m1: [0.16, 0.05, 0.72], h1: "punho" }], 0.08], [OL, [F.shh, { bags: 1, ny: 0.62, np: -0.12, gx: 0.85, gy: 0.5, mo: 0.12, mr: 1, b0: 0.6, b1: 0.6, m1: [0.16, 0.0, 0.7], cp: 0, cr: 0, sh: 0.3, h1: "punho" }], 0.16], [OL + 0.42, [{ gx: 0.1, gy: -0.55, ny: 0.45, np: 0.08, b0: 0.9, b1: 0.9 }], 0.12], [OL + 0.72, [F.mentira, { bags: 1, ny: 0.6, np: -0.1, gx: 0.85, m1: [0.2, -0.72, -0.45] }], 0.14]]), {}), w: { pos: ELE5, ry: RYE, w0: [[G[0] + 0.06, G[1] + 0.1, G[2]], 1] } });
  const ela: At = () => ({ p: seq(0, [[0, [F.desconfia, AGACHA, { ag: 0.1, cp: 0.1, m0: [0, -0.4, 0.6], h0: "aberta", ny: 0.1 }]]]), w: { pos: ELA5, ry: RYA, w0: [[G[0] - 0.06, G[1] + 0.08, G[2]], 1] } });
  const s = ele(tt), m = palma6(solve(EU, s.p, s.w) as J, 1).p, lado = sm(OL + 0.72, OL + 0.86, tt);
  return manha(cam, <><Porta5 t={t} cam={cam.p} /><Mae5 at={ela} c={c} cam={cam} q={800} vida={0.4} /><Ele at={ele} c={c} cam={cam} q={1700} vida={0.5} /><ColherTorta p={[m.x, m.y + 0.01, m.z]} r={[0.1, -0.5, 0.06 * Math.sin(tt * 4) + 0.5 * lado]} s={1.25} /></>, [-1.34, 0.95, 1.0], { faixa: 0.9 }); };

// ---------------- 5.7d · ela conta para a ponte ----------------
/** a tábua dela balança com o relógio da cidade (segundo do filme + 40): a mesma conta de `lugares/ponte.tsx` */
const [MX, MY, MZ] = MAE_P, gira = (t: number, p: V3): V3 => { const h = 6.15 - MY, a = 0.045 * Math.sin((t + 40) * 1.7); return [MX + p[0] + (h - p[1]) * Math.sin(a) * 0.9, MY + p[1] + (h - p[1]) * (1 - Math.cos(a)), MZ + p[2]]; };
const TARDE5 = { hora: 17.7, some: ["mae"] };
/** sentada na tábua, de lado para a viga: `tapa` = distância da mão ao ferro */
const naTabua = (t: number, u: number, tapa: number, k0 = 1): ReturnType<At>["w"] => ({ pos: gira(t, [0.02, -0.5, -0.13]), ry: -PI / 2 + 0.1, w0: [[MX - 0.2 - 0.6 * tapa, 5.42 + 0.3 * tapa, MZ - 0.96 + tapa], k0], al0: 1.15, wf0: [gira(t, [-0.36 - 0.06 * Math.sin(u * 2.4), -0.66 + 0.04 * Math.sin(u * 2.7), -0.27]), 1], wf1: [gira(t, [-0.36 - 0.06 * Math.sin(u * 2.4 + 2), -0.66 + 0.04 * Math.sin(u * 2.7 + 2), 0.0]), 1] });
const fala5 = (u: number) => 0.18 + 0.3 * Math.max(0, Math.sin(u * 17)) * (0.6 + 0.4 * Math.sin(u * 5.1));
const p5n5 = (c: C6): SaidaC => { const { tt, t, x } = c, CO = x(PAL("5.7d", "conta")), cam = leva(cl(tt / c.d), { p: [-19.4, 5.35, 0.5], l: [-14.7, 5.35, -1.9], fov: 38 }, { p: [-18.6, 5.55, 0.0], l: [-14.7, 5.42, -1.95], fov: 36 }), tapa = tt > CO - 0.12 && tt < CO + 0.66 ? 0.17 * Math.abs(Math.sin(((tt - CO + 0.12) / 0.26) * PI)) : 0;
  const at: At = (u) => ({ p: soma(seq(u, [[0, [F.alegre, { bags: 0.45, mo: 0.2, ny: 0.3, np: -0.05, cr: -0.12, m1: [0.3, -0.6, 0.3], h0: "aberta", h1: "solta" }]], [CO - 0.1, [F.sorriso, { bags: 0.45, ny: -0.35, np: -0.1, gx: -0.5, gy: 0.2, cr: -0.24, o0: 0.8, o1: 0.8 }], 0.18], [CO + 0.72, [F.prosa, { bags: 0.45, ny: 0.05, np: -0.06, gx: -0.7, gy: 0.2, m1: [0.45, 0.05, 0.62], h1: "aberta", o0: 0.7, o1: 0.7 }], 0.18]]), { mo: fala5(u) * sm(CO - 0.1, CO, u), np: 0.03 * Math.sin(u * 9) }), w: naTabua(t, u, tapa) });
  return { cam, foco: [MX - 0.2, 5.6, MZ], faixa: 4.5, boke: 0.8, exp: 1.12, sombra: { p: [MX, 5.2, MZ], r: 6 }, luz: <pointLight position={[MX - 2.2, 6.0, MZ + 1.3]} color="#ffd2a0" intensity={5} distance={7} decay={1.5} />, nos: <><Ele d={MAE} at={at} c={c} cam={cam} q={1200} seed={10} />{[0, 1, 2].map((i) => <Poeira key={i} p={[MX - 0.25, 5.45, MZ - 0.95]} t={tt - CO - 0.14 - 0.26 * i} s={0.07} n={6} dur={0.4} c="#ffd9b0" />)}</> }; };
/** «…um filho estudioso»: a mão no peito, o desenho dele pendurado na viga, e a ponte range que sim */
const p5n6 = (c: C6): SaidaC => { const { tt, t, x } = c, FI = x(PAL("5.7d", "filho")), ES = x(PAL("5.7d", "estudioso")), RA = ES + 0.5, ra = Math.max(0, tt - RA), range = tt > RA ? Math.exp(-ra * 2.6) : 0, cam = leva(cl(tt / c.d), { p: [-17.7, 5.55, 0.15], l: [-14.8, 5.72, -1.55], fov: 36 }, { p: [-17.3, 5.62, 0.0], l: [-14.8, 5.75, -1.6], fov: 34 });
  const at: At = (u) => ({ p: soma(seq(u, [[0, [F.prosa, { bags: 0.45, ny: 0.1, np: -0.08, gx: 0.5, gy: 0.4, m1: [0.5, 0.35, 0.6], h1: "aberta", o0: 0.7, o1: 0.7, h0: "aberta", m0: [0.1, -0.5, 0.4] }]], [FI, [F.gargalha, { mo: 0.4, bags: 0.45, ny: 0.35, np: -0.14, nr: 0.1, m1: [-0.28, -0.32, 0.5], cp: -0.16, sh: 0.2, blush: 0.6 }], 0.14], [ES + 0.3, [F.sorriso, { bags: 0.45, o0: 0.5, o1: 0.5, b0: 0.6, b1: 0.6, mw: 0.9, mc: 1, blush: 0.7, ny: 0.3, np: -0.12, nr: 0.16 }], 0.2], [RA + 0.08, [F.espanto, { bags: 0.45, ny: -0.1, np: -0.24, nr: 0, gx: -0.5, gy: 0.8, mo: 0.14, cp: -0.05 }], 0.09], [RA + 0.52, [F.alegre, { bags: 0.45, ny: 0.2, np: 0.05, nr: 0.12, mo: 0.35 }], 0.14]]), { mo: fala5(u) * (1 - sm(ES + 0.2, ES + 0.35, u)), np: u > RA + 0.55 ? 0.1 * Math.max(0, Math.sin((u - RA) * 13)) : 0 }), w: naTabua(t, u, 0.05 * Math.abs(Math.sin(u * 6)), 1) });
  return { cam, foco: [MX - 0.2, 5.7, MZ], faixa: 3.2, boke: 0.9, exp: 1.12, sombra: { p: [MX, 5.2, MZ], r: 5 }, tremor: tt > RA ? [0.006 * range * Math.sin(t * 31), 0.012 * range * Math.sin(t * 23), 0] : tremor(tt, []), luz: <pointLight position={[MX - 2.2, 6.1, MZ + 1.3]} color="#ffd2a0" intensity={5} distance={7} decay={1.5} />,
    nos: <><Ele d={MAE} at={at} c={c} cam={cam} q={1500} seed={10} />{/* a ferrugem que cai do tabuleiro quando ele range */}{[0, 1, 2, 3].map((i) => <Poeira key={i} p={mix3([MX - 0.9, 6.5, MZ - 1.1], [MX - 0.3, 6.5, MZ + 0.9], i / 3) as V3} t={tt - RA - 0.05 * i} s={0.12} n={9} dur={0.8} dir={[0, -1.6, 0]} c="#e0985c" />)}</> }; };

export const C05N: Plano6[] = [
  pl("5n1", A("5.7a") - 0.13, p5n1), pl("5n2", PAL("5.7a", "Tem") - 0.08, p5n2), pl("5n3", A("5.7b") - 0.13, p5n3), pl("5n4", A("5.7c") - 0.13, p5n4),
  pc("5n5", A("5.7d") - 0.13, TARDE5, p5n5), pc("5n6", PAL("5.7d", "tem") - 0.02, { ...TARDE5, deixas: { "mae.estala": PAL("5.7d", "estudioso") + 0.5 - PAL("5.7d", "tem") + 0.02 } }, p5n6),
];
