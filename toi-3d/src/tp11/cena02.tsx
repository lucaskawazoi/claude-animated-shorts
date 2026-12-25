// CENA 2 · casa e escola: como funciona o poder, onde ele falha e quem percebe. Tudo sai da voz; a volta é a MESMA função com o tempo para trás.
import React from "react";
import type { Cam, Ctx, Saida } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { Def, F, Key, PoseP, World, naCabeca, seq, solve } from "../v4/atuar";
import { PI, V3, add3, cl, ease, kf, mix, mix3, nrm3, rnd, sm, sub3, win } from "../v4/num";
import { DUDA, HEROI, TEO, TURMA } from "../elenco/gente";
import { MAE } from "../elenco/mae";
import { AVO as coloDef } from "../elenco/adultos";
import { AD_GIL, PROFESSOR } from "../elenco/gil";
import { GilE, Mae } from "../elenco/objetos-adultos";
import { SENTA, mundo, olha } from "../v4/util-l2";
import { qMao } from "../v4/mao-gigante";
import { Fora, luzSala } from "../v4/cena09";
import { Caderno, LUGAR as LUG, Sala, senta } from "../v4/lugar-sala";
import { Ambiente } from "../pecas/luz";
import * as THREE from "three";
import { P as Pc, Torno, geo } from "../pecas/formas";
import { GEO } from "../v4/malha";
import { CopoNovo } from "../pecas/comida/louca";
import { BuleNovo, JarraNova, Vapor, Xicara } from "../pecas/comida/servir";
import { Carteira } from "../pecas/dobro/carteira";
import { Biscoito, Novelo } from "../pecas/miudos/miudos";
import { CadeiraCozinha, CestaPao, JogoAmericano, MesaNua } from "../pecas/cozinha/mesa";
import { LUGAR, TAMPO } from "../pecas/cozinha/planta";
import { A, Plano11, W, cena, naCozinha } from "./util";
import { Gota, Jorro, Liquido, MaoFecha, SEM_MAO_H, fecha, TOCA, Vara, VoP, VoTricota, coloDe, jorro, poseTrico, Poca, leiteM } from "./coisas-02";

// ================= A MESA DO CAFÉ =================
const EU: V3 = [-0.42, 0.11, -0.72], VO: V3 = [-1.4, 0.14, 0.3], VRY = 0.72, COPO: V3 = [-0.83, TAMPO, -0.43], KC = 1.7, JARRA: V3 = [0.05, TAMPO, -0.4], KJ = 1.25, TORRE_B: V3 = [-0.36, TAMPO, -0.26];
const Aqui: React.FC<{ q: "vo" | "avo"; p: V3; ry: number }> = ({ q, p, ry }) => { const L = LUGAR[q]; return <group position={[p[0], 0, p[2]]} rotation={[0, ry - L.ry, 0]}><group position={[-L.x, 0, -L.z]}><CadeiraCozinha q={q} /></group></group>; };
/** a mesa posta para dois; `cai` = os biscoitos da torre: 1 no chão da mesa, 0 empilhados */
const N_B = 5, CAIDOS: [number, number, number][] = [[-0.2, 0.17, 0.4], [0.13, 0.2, 1.9], [0.25, 0.05, 2.7], [-0.06, 0.29, 3.6], [0.07, 0.07, 5.1]];
const Biscoitos: React.FC<{ cai: (i: number) => number }> = ({ cai }) => <>{CAIDOS.map(([dx, dz, g], i) => { const u = cai(i), alt = 0.022 * i + 0.012, s = Math.sin(PI * u); return <Biscoito key={i} mordido={i === 4} s={0.115} p={[TORRE_B[0] + 0.004 * Math.sin(i * 2.4) + dx * u, TAMPO + mix(alt, 0.012, u) + 0.09 * s, TORRE_B[2] + 0.004 * Math.cos(i * 2.4) + dz * u]} r={[-PI / 2 + 5.4 * s * (i % 2 ? 1 : -1) * 0.5, g * 0.12 * s, g * u]} />; })}</>;
const Mesa: React.FC<{ t: number; cai?: (i: number) => number; semVo?: boolean }> = ({ t, cai = () => 0, semVo }) => <><MesaNua /><JogoAmericano q="vo" /><Aqui q="vo" p={EU} ry={0} /><CestaPao p={[0.56, TAMPO, 0.12]} n={5} /><BuleNovo p={[0.46, TAMPO, -0.3]} ry={-0.5} s={1.15} /><Xicara p={[-0.62, TAMPO, 0.2]} s={1.25} c="#ffc531" t={t} /><Biscoitos cai={cai} />{semVo ? null : <><Aqui q="avo" p={VO} ry={VRY} /><Novelo p={[-1.02, 0.085, 0.86]} s={0.17} /></>}</>;
const PRONTA: PoseP = { ...SENTA, cp: 0.08, h0: "solta", h1: "solta", m0: [-0.02, -0.35, 0.66], m1: [0.24, -0.35, 0.62] };
const Eu: React.FC<{ tt: number; cam: V3; ks: Key[]; w?: (u: number) => Partial<World>; q?: number; vida?: number; /** muda a hora da piscada */ sem?: number; d?: Def }> = ({ tt, cam, ks, w, q = 1200, vida, sem = 1, d = HEROI }) => <Vivo d={d} at={(u) => ({ p: seq(u, [[ks[0][0], [PRONTA, ...(Array.isArray(ks[0][1]) ? ks[0][1] : [ks[0][1]])]], ...ks.slice(1)]), w: { pos: EU, ry: -0.1, ...(w?.(u) ?? {}) } })} t={tt} t0={0} cam={cam} q={q} seed={sem} vida={vida} />;
const Vo: React.FC<Omit<VoP, "at" | "ry">> = (p) => <VoTricota at={VO} ry={VRY} {...p} />;
/** onde a língua cai: o meio do colo dela */
const CV = coloDe(poseTrico([[0, F.neutro]], 1, 0), { pos: VO, ry: VRY }), COLO_P = CV.S(0, 0.95), COLO_N = CV.N(0, 0.95);
/** o tombo do copo (ou da jarra) no `u` da língua: gira em volta da beira de baixo e fica deitado */
const Tomba: React.FC<{ p: V3; d: [number, number]; q: number; raio: number; children: React.ReactNode }> = ({ p, d, q, raio, children }) => <group position={[p[0] + d[0] * 0.05 * q, p[1], p[2] + d[1] * 0.05 * q]} rotation={[0, Math.atan2(d[0], d[1]), 0]}><group position={[0, raio * Math.sin(1.62 * q) * 0.9, 0]} rotation={[1.62 * q, 0, 0]}>{children}</group></group>;
const tomba = (u: number) => ease("out", cl(u / 0.2)) + 0.05 * Math.sin(u * 40) * win(u, 0.2, 0.42, 0.05);
const Copo: React.FC<{ u: number }> = ({ u }) => <Tomba p={COPO} d={[-0.45, 0.89]} q={tomba(u)} raio={0.036 * KC}><CopoNovo s={KC} liq="nada" />{u < 0.13 ? <group scale={[KC, KC * (1 - 0.92 * cl(u / 0.13)), KC]}><Torno pts={[[0, 0.0068], [0.0215, 0.0068], [0.0292, 0.078], [0.0275, 0.0794], [0, 0.079]]} rd={0.002} m={leiteM() as any} /></group> : null}</Tomba>;
const Jarra: React.FC<{ u: number }> = ({ u }) => <Tomba p={JARRA} d={[-0.82, 0.57]} q={tomba(u)} raio={0.07 * KJ}><group rotation={[0, -0.6 + PI, 0]}><JarraNova s={KJ} liq={u < 0.13 ? "suco" : "nada"} nivel={0.12 * (1 - 0.8 * cl(u / 0.13))} /></group></Tomba>;
const LEITE: Jorro = { de: add3(COPO, [-0.07, 0.09, 0.15]), ate: add3(COLO_P, COLO_N, 0.02), alto: 0.33, r: 0.036, larg: 0.044, sem: 1, chao: COLO_N }, SUCO: Jorro = { de: add3(JARRA, [-0.17, 0.12, 0.12]), ate: add3(COLO_P, COLO_N, 0.025), alto: 0.26, r: 0.038, larg: 0.046, n: 36, sem: 5, chao: COLO_N };
/** o suco que ficou na mesa: da boca da jarra até a beira, entre ele e ela */
const BEIRA: V3 = [-1.075, TAMPO, 0.1], NaMesa: React.FC<{ u: number }> = ({ u }) => <><Poca p={[-0.32, TAMPO, -0.1]} rx={0.2} rz={0.1} ry={-0.5} u={sm(0.12, 0.6, u)} c="suco" /><Poca p={[-0.72, TAMPO, 0.08]} rx={0.13} rz={0.055} ry={-0.2} u={sm(0.4, 0.8, u)} c="suco" sem={3} /><Poca p={[-0.97, TAMPO, 0.1]} rx={0.115} rz={0.05} u={sm(0.5, 0.95, u)} c="suco" sem={5} /></>;
const SUJO = () => <><Copo u={0} /><Jarra u={1} /><NaMesa u={1} /></>;
const molhado = (u: number) => sm(TOCA, 0.92, u);
const LENDO_AGULHA: PoseP = { ...F.sorriso, mw: 0.4, mc: 0.5, gy: -0.75, np: 0.2, o0: 0.62, o1: 0.62 };
const P_ELE: PoseP = { ny: 0.85, gx: 0.75, gy: 0.05, np: 0.02 }, P_ELA: PoseP = { ny: -0.62, gx: -0.55, gy: -0.1 };

// ---------------- 2a · a mão abre e é a cozinha; a torre de biscoitos volta
const T2A = A("2.1"), T2A2 = W("2.1", "fecha") - 0.04, T2A3 = W("2.1", "último") - 0.08;
const HAND: V3 = [-0.7, 0.87, -0.2], QM = (g = 0, inc = 0) => qMao([0.1 + g, 1, 0.12 + inc], [0.42, 0.1, -0.9]);
const TROCA = 0.84, p2a = (c: Ctx): Saida => { const { tt, t } = c, k = ease("io", cl((tt - 0.42) / 0.75)), cam: Cam = { p: mix3([-0.66, 1.02, 0.42], [-0.28, 1.06, 1.95], k), l: mix3([-0.6, 0.985, -0.2], [-0.84, 0.78, -0.15], k), fov: mix(27, 35, k) }, d = ease("in", cl((tt - 0.5) / 0.4));
  return naCozinha(c, cam, <><Mesa t={t} cai={() => 1} /><Copo u={0} /><Jarra u={0} />{/* a mão grande é a ponta do braço dele: solta, ficava em pé sozinha na mesa quando a câmera abria */}{tt < TROCA ? <MaoFecha semManga p={add3(HAND, [0.03 * d, -0.1 * d, -0.04 * d])} q={QM(0, 0.5 * d)} u={1 - sm(0.06, 0.4, tt)} /> : null}
    <Eu sem={3} d={SEM_MAO_H} tt={tt} cam={cam.p} w={(u) => { const e = ease("in", cl((u - 0.5) / 0.4)); return { w0: [add3(HAND, [0.03 * e, -0.1 * e, -0.04 * e]), 1 - sm(TROCA, TROCA + 0.24, u)] as [V3, number], pl0: [-0.9, -0.5, 0.2] as V3 }; }} ks={[[0, [F.sagaz, { h0: "nenhuma" as any, mc: 0.05, mw: 0.44, ms: 0.4, o0: 0.74, o1: 0.8, b0: 0.02, b1: 0.42, a0: -0.12, a1: 0.05, la: 0, lb: 0, np: 0.14, ny: 0.05, gy: -0.7, gx: -0.1, m0: [-0.06, -0.38, 0.62] }]], [TROCA, [{ h0: "solta" }], 0.02], [1.02, [F.sagaz, { np: -0.02, gy: 0.05, gx: 0.05, ny: 0.05, nr: 0.06 }], 0.18]]} />
    <Vo t={tt} cam={cam.p} ks={[[0, LENDO_AGULHA], [0.95, [{ gx: 0.7, ny: 0.35, gy: -0.2, np: 0.08, b0: 0.35, b1: 0.35 }], 0.2]]} fase={9 * t} q={700} /></>, { foco: mix3(HAND, [-0.42, 1.05, -0.45], sm(0.45, 0.9, tt)), faixa: mix(0.25, 0.9, k), boke: 2, r: 1.9, alvo: [-0.7, 0.7, 0], ao: mix(0.05, 0.25, k) }); };
/** a macro da assinatura: a mão na frente, o rosto dele desfocado atrás */
const macro = (c: Ctx, u: number, est: number, cara: Key[], o: { giro?: number; semRisco?: boolean; cena?: React.ReactNode; dy?: number; extra?: React.ReactNode; cai?: number } = {}): Saida => { const cam: Cam = { p: [-0.57, 1.04, 0.62], l: [-0.555, 0.985, -0.2], fov: 26 }; return naCozinha(c, cam, <><Mesa t={c.t} semVo cai={() => o.cai ?? 0} />{o.cena}<Eu tt={c.tt} cam={cam.p} ks={cara.map((k, i) => (i ? k : [k[0], [...(Array.isArray(k[1]) ? k[1] : [k[1]]), { m0: [0.1, -0.75, -0.25] }]])) as Key[]} q={600} />
  <MaoFecha p={add3(HAND, [0, (o.dy ?? 0) - 0.008 * est * (1 - est) * 4, 0])} q={QM(o.giro)} u={u} estala={est} semRisco={o.semRisco} />{o.extra}</>, { foco: [HAND[0], 0.96, HAND[2] + 0.05], faixa: 0.2, boke: 2.6, r: 0.9, alvo: [-0.6, 0.95, -0.2], ao: 0.05 }); };
const p2a2 = (c: Ctx): Saida => { const { u, est } = fecha(c.tt, W("2.1", "mão") - T2A2 + 0.05); return macro(c, u, est, [[0, [F.sagaz, { gx: -0.5, ny: -0.25, gy: -0.25 }]]], { cai: 1 }); };
const p2a3 = (c: Ctx): Saida => { const { tt, t } = c, cam: Cam = { p: mix3([-0.6, 1.0, 1.1], [-0.58, 0.97, 1.18], sm(0, 1.9, tt)), l: [-0.38, 0.96, -0.5], fov: 45 }, sobe = (i: number) => 1 - ease("out", cl((tt - 0.12 - 0.2 * i) / 0.3)), feito = 1.24;
  return naCozinha(c, cam, <><Mesa t={t} cai={sobe} semVo /><Copo u={0} /><Jarra u={0} /><group position={[0.32, TAMPO + 0.24, -0.24]} scale={[1, 1 - 0.9 * sm(0.1, 1.1, tt), 1]}><Vapor t={9 - 2.4 * tt} R={0.03} h={0.2} op={0.8 * (1 - sm(0.8, 1.2, tt))} /></group>
    <Eu tt={tt} cam={cam.p} w={() => ({ w0: [[-0.68, 0.83, -0.34], 1], pl0: [-0.9, -0.5, 0.2] })} ks={[[0, [F.sagaz, { h0: "punho", gy: -0.7, np: 0.16, ny: 0.08 }]], [0.35, [{ gy: -0.45, np: 0.1, tu: -0.2 }], 0.5], [feito, [F.sorriso, { ms: 0.8, mw: 0.6, h0: "punho", gy: 0.02, np: -0.04, nr: 0.1, b1: 0.5, o0: 0.7, o1: 0.78 }], 0.16]]} />
</>, { coz: { t: T2A3 - 9 * Math.min(tt, feito), min: 4 }, foco: [-0.4, 0.95, -0.4], faixa: 1.1, boke: 1.5, r: 1.9, alvo: [-0.6, 0.8, -0.2] }); };

// ---------------- 2b · o cotovelo, o copo, a língua branca
const T2B = A("2.2"), BATE = W("2.2", "leite") - T2B - 0.18, T2B2 = W("2.2", "da") - 0.02, CAI = W("2.2", "avó") - T2B - 0.02;
/** 0..1 do voo no segundo `x` contado do corte de 2b: câmera lenta no meio do arco */
const voo = (x: number) => kf(x, [[BATE, 0], [BATE + 0.2, 0.17, "lin"], [CAI - 0.16, 0.47, "lin"], [CAI, TOCA, "lin"], [CAI + 0.6, 1, "out"]]);
const CAM_MESA: Cam = { p: [-0.3, 1.06, 2.05], l: [-0.86, 0.72, -0.1], fov: 34 };
const eu2b: Key[] = [[0, [F.sorriso, { ms: 0.5, ny: 0.42, gx: 0.6, gy: -0.3, cy: 0.18, m1: [0.45, -0.28, 0.72], m0: [0.05, -0.3, 0.5] }]], [BATE - 0.16, [{ m1: [0.62, -0.26, 0.72], m0: [0.36, -0.07, 0.42], cy: 0.34, cr: -0.12, pit: 0.16 }], 0.2], [BATE + 0.1, [F.espanto, { mo: 0.14, mr: 0.6, mw: 0.32, ny: -0.3, gx: -0.8, gy: -0.3, cy: 0.1, pit: 0.04 }], 0.14], [BATE + 0.5, [{ ny: -0.62, gx: -0.7, m1: [0.2, -0.2, 0.7], h1: "aberta", h0: "aberta", m0: [0.3, -0.1, 0.62], cr: 0, sh: 0.3 }], 0.3]];
const eu2bw = () => ({ pl0: [-1, -0.12, 0.42] as V3 });
const vo2b: Key[] = [[0, LENDO_AGULHA], [CAI + 0.08, [F.neutro, { o0: 0.95, o1: 0.95, b0: 0.2, b1: 0.2, mw: 0.3, gy: -0.85, np: 0.26, sh: 0.2 }], 0.08], [CAI + 0.34, [{ ...P_ELE, sh: 0, o0: 0.72, o1: 0.72, b0: 0, b1: 0.25 }], 0.22]];
const Derrama: React.FC<{ x: number; cam: Cam; q?: number }> = ({ x, cam, q }) => { const u = voo(x); return <><Copo u={u} /><Jarra u={0} /><Liquido L={jorro(LEITE, u)} c="leite" /><Eu tt={x} cam={cam.p} ks={eu2b} w={eu2bw} q={q} /><Vo t={x} cam={cam.p} ks={vo2b} fase={9 * Math.min(x, CAI + 0.02)} leite={molhado(u)} q={q} /></>; };
const p2b = (c: Ctx): Saida => { const x = c.tt, k = sm(0.2, 1.5, x), cam: Cam = { p: mix3([-0.2, 1.1, 2.0], [-0.32, 1.03, 1.9], k), l: mix3([-0.78, 0.76, -0.15], [-0.9, 0.74, -0.08], k), fov: 34 };
  return naCozinha(c, cam, <><Mesa t={c.t} /><Derrama x={x} cam={cam} /></>, { foco: mix3([-0.6, 0.8, -0.5], [-0.95, 0.78, 0], k), faixa: 1.0, boke: 1.6, r: 2, alvo: [-0.8, 0.7, 0] }); };
const p2b2 = (c: Ctx): Saida => { const x = c.t - T2B, cam: Cam = { p: [-0.48, 1.12, 1.95], l: [-1.07, 0.79, 0.36], fov: 33 }, b = x - CAI;
  return naCozinha(c, cam, <><Mesa t={c.t} /><Derrama x={x} cam={cam} /></>, { foco: [-1.2, 0.75, 0.55], faixa: 0.7, boke: 1.8, r: 1.4, alvo: [-1.2, 0.7, 0.4], tremor: [0, 0.006 * win(b, 0, 0.16, 0.03) * Math.sin(b * 110), 0] }); };
// ---------------- 2c · macro, e 2d · «nunca derrubou»
const T2C = W("2.2", "Fecha") - 0.02, T2D = W("2.2", "Nunca") - 0.34;
const p2c = (c: Ctx): Saida => { const { u, est } = fecha(c.tt, W("2.2", "mão") - T2C); return macro(c, u, est, [[0, [F.nervoso, { sweat: 0, mv: 0.5, gx: -0.8, ny: -0.4 }]], [0.3, [F.determinado, { gx: -0.5, ny: -0.3, mc: 0.2 }], 0.14]], { cena: <><Copo u={1} /><Jarra u={0} /></> }); };
const TAPA: V3 = [COPO[0] + 0.025, TAMPO + 0.178, COPO[2] - 0.05];
const p2d = (c: Ctx): Saida => { const { tt, t } = c, u = kf(tt, [[0.04, 1], [0.6, 0, "io"]]), cam: Cam = { ...CAM_MESA, p: mix3(CAM_MESA.p, [-0.24, 1.0, 1.7], sm(0.5, 1.5, tt)), l: mix3(CAM_MESA.l, [-0.78, 0.8, -0.2], sm(0.5, 1.5, tt)) }, tp = ease("back", cl((tt - 0.62) / 0.2));
  return naCozinha(c, cam, <><Mesa t={t} /><Copo u={u} /><Jarra u={0} /><Liquido L={jorro(LEITE, u)} c="leite" />
    <Eu sem={3} tt={tt} cam={cam.p} w={() => ({ w0: [mix3([-0.72, 0.9, -0.34], TAPA, tp), 1], pl0: [-1, -0.2, 0.3] })} ks={[[0, [F.determinado, { h0: "punho", ny: -0.5, gx: -0.6, gy: -0.2, mc: 0.1 }]], [0.6, [{ h0: "aberta" }], 0.08], [0.82, [F.sagaz, { h0: "aberta", ms: 0.6, mc: 0.36, ny: -0.12, gx: -0.75, gy: 0.02, nr: 0.08, np: -0.04, tu: -0.25 }], 0.16]]} />
    <Vo t={tt} cam={cam.p} ks={[[0, [vo2b[1][1] as PoseP, vo2b[2][1] as any].flat() as PoseP[]], [0.32, LENDO_AGULHA, 0.2], [1.1, [{ mc: 0.75, nr: 0.06 }], 0.2]]} fase={9 * (CAI + 0.02) - 9 * Math.min(tt, 0.6) + 9.5 * Math.max(0, tt - 0.66)} leite={molhado(u)} /></>, { foco: [-0.7, 0.85, -0.2], faixa: 1.2, boke: 1.4, r: 2, alvo: [-0.8, 0.7, 0], coz: { t: t - 8 * Math.min(tt, 0.6) } }); };

// ---------------- 2e · a outra manga: a jarra
const T2E = A("2.3"), BATS = W("2.3", "derruba") - T2E - 0.12, CAIS = W("2.3", "suco") - T2E + 0.2;
const vooS = (x: number) => kf(x, [[BATS, 0], [BATS + 0.14, 0.17, "lin"], [CAIS - 0.1, 0.48, "lin"], [CAIS, TOCA, "lin"], [CAIS + 0.42, 1, "out"]]);
const p2e = (c: Ctx): Saida => { const { tt, t } = c, u = vooS(tt), k = sm(0.35, 1.0, tt), cam: Cam = { p: mix3([-0.42, 1.1, 1.98], [-0.52, 1.06, 1.86], k), l: mix3([-0.74, 0.79, -0.12], [-0.86, 0.77, -0.05], k), fov: 35 };
  return naCozinha(c, cam, <><Mesa t={t} /><Copo u={0} /><Jarra u={u} /><NaMesa u={u} /><Liquido L={jorro(SUCO, u)} c="suco" />
    <Eu sem={3} tt={tt} cam={cam.p} w={() => ({ w0: [TAPA, 1], pl0: [-1, -0.2, 0.3], pl1: [1, -0.12, 0.42] })} ks={[[0, [F.sagaz, { h0: "aberta", ms: 0.6, mc: 0.36, ny: -0.12, gx: -0.7, nr: 0.08 }]], [BATS - 0.18, [{ m1: [0.4, -0.28, 0.4], h1: "punho", cy: -0.16, cr: 0.1 }], 0.18], [BATS + 0.12, [F.espanto, { mo: 0.12, mr: 0.6, mw: 0.3, ny: 0.25, gx: 0.7, gy: -0.4, h0: "aberta" }], 0.12], [BATS + 0.42, [{ ny: -0.55, gx: -0.7, gy: -0.25, h1: "aberta", m1: [0.24, -0.16, 0.62] }], 0.24]]} />
    <Vo t={tt} cam={cam.p} ks={[[0, [LENDO_AGULHA, { mc: 0.75 }]], [CAIS + 0.06, [F.neutro, { o0: 0.95, o1: 0.95, b0: 0.3, b1: 0.3, mw: 0.28, gy: -0.85, np: 0.26, sh: 0.25 }], 0.08]]} fase={9.5 * Math.min(tt, CAIS + 0.02)} suco={molhado(u)} /></>, { foco: mix3([-0.3, 0.8, -0.4], [-0.95, 0.75, 0.1], k), faixa: 1.1, boke: 1.5, r: 2.1, alvo: [-0.7, 0.7, 0] }); };
// ---------------- 2f · a mesma macro, confiante · 2g · nada
const T2F = W("2.3", "Fecha") - 0.02, T2G = A("2.4") - 0.06;

/** pingo que nasce, estica e cai: `x` segundos desde que se solta */
const pingo = (p: V3, x: number, r = 0.012): Gota[] => (x < -0.35 ? [] : x < 0 ? [[p[0], p[1] - 0.012 * sm(-0.35, 0, x), p[2], r * sm(-0.35, 0, x)]] : [[p[0], p[1] - 0.012 - 4.2 * x * x, p[2], r], [p[0], p[1] + 0.008 - 4.2 * x * x, p[2], r * 0.55]]);
const p2f = (c: Ctx): Saida => { const { u, est } = fecha(c.tt, W("2.3", "mão") - T2F - 0.03); return macro(c, u, est, [[0, [F.sagaz, { ms: 1, gx: -0.3, ny: -0.15 }]], [0.42, [F.sorriso, { ms: 0.9, o0: 0.6, o1: 0.75, nr: 0.1 }], 0.14]], { cena: SUJO(), giro: 0.16 * Math.sin(PI * cl(c.tt / 0.5)) * (1 - cl(c.tt / 0.7)) }); };
const p2g = (c: Ctx): Saida => { const { tt } = c, u = kf(tt, [[0.04, 1], [0.2, 0.0, "out"], [0.3, 0, "lin"], [0.5, 1, "lin"]]), est = cl((tt - 0.48) / 0.2); return macro(c, u, est, [[0, [F.sorriso, { ms: 0.9, o0: 0.6, o1: 0.75, nr: 0.1 }]], [0.1, [F.espanto, { mo: 0, mw: 0.34, o0: 1.05, o1: 1.05, gx: -0.35, ny: -0.2, nr: 0 }], 0.12], [0.55, [{ gx: -0.9, gy: -0.3, b0: 0.5, b1: 0.3 }], 0.1]], { cena: SUJO(), semRisco: true, extra: <Liquido L={pingo([HAND[0] + 0.012, 0.83, HAND[2] + 0.1], tt - 0.56, 0.0085)} c="suco" h={0.004} k={0.005} /> }); };
// ---------------- 2h · a pausa: ninguém se mexe; pinga
const T2H = A("2.5"), T2H2 = W("2.5", "Só") - 0.06, PINGOS = [0.62, 1.38, 2.14];
const p2h = (c: Ctx): Saida => { const { tt, t } = c, /* ninguém se mexe: quem chega perto, devagar e sem parar, é a câmera (parado de tudo, o plano parecia travado) */ za = cl(tt / 2.8), cam: Cam = { p: mix3([-1.14, 1.12, 2.1], [-1.02, 1.09, 1.38], za), l: mix3([-0.84, 0.965, -0.2], [-0.86, 0.99, -0.2], za), fov: 42 };
  return naCozinha(c, cam, <><Mesa t={t} />{SUJO()}<Liquido L={PINGOS.flatMap((p) => pingo(BEIRA, tt - p, 0.015))} c="suco" h={0.005} k={0.006} />
    <Eu sem={3} tt={tt} cam={cam.p} vida={0.25} w={() => ({ w0: [[-0.72, 0.9, -0.36], 1], pl0: [-1, -0.4, 0.2] })} ks={[[0, [F.sorriso, { h0: "punho", mc: 1, mw: 0.72, ny: -0.12, gx: 0, gy: 0.05, o0: 1.0, o1: 1.0, sh: 0.25, b0: 0.45, b1: 0.45 }]], [PINGOS[0] + 0.12, [{ gx: -0.85, gy: -0.25, mc: 0.7 }], 0.1], [PINGOS[1] - 0.1, [{ gx: 0.05, gy: 0.1, mc: 0.45, mw: 0.78, te: 0.6, mo: 0.12, a0: 0.45, a1: 0.45 }], 0.12], [PINGOS[2] + 0.1, [{ sh: 0.5, sweat: 0.7, gx: -0.7, nk: -0.05 }], 0.14]]} />
    <Vo t={tt} cam={cam.p} vida={0} ks={[[0, [F.neutro, P_ELE, { o0: 0.78, o1: 0.78, mw: 0.3, mc: -0.05, b0: -0.05, b1: 0.05 }]]]} fase={9.5 * (CAIS + 0.02)} suco={1} esc={sm(0, 1.8, tt)} /></>, { foco: [-0.85, 1.0, -0.1], faixa: 1.3, boke: 1.2, r: 2.1, alvo: [-0.8, 0.8, 0], coz: { min: 5 } }); };
/** a meia rodela de laranja que ficou na testa dela e escorrega: casca, o branco e quatro gomos */
const fatia = (k: string, R: number, a0: number, a1: number, e: number, dentro = 0) => geo(`tp11-fatia-${k}`, () => { const s = new THREE.Shape(), m = (a0 + a1) / 2, cx = dentro * Math.cos(m), cy = dentro * Math.sin(m); s.moveTo(cx, cy); for (let i = 0; i <= 24; i++) { const a = mix(a0, a1, i / 24); s.lineTo(R * Math.cos(a), R * Math.sin(a)); } s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: true, bevelSize: 0.0016, bevelThickness: 0.0016, bevelSegments: 3, curveSegments: 24 }); g.translate(0, 0, -e / 2); return g; });
const Gomo: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}><Pc geo={fatia("casca", 0.055, PI, 2 * PI, 0.012)} m="cera" c="#ff8412" /><Pc geo={fatia("branco", 0.0505, PI, 2 * PI, 0.0142)} m="cera" c="#fff0cf" />{[0, 1, 2, 3].map((i) => <Pc key={i} geo={fatia(`gomo${i}`, 0.046, PI + (i * PI) / 4 + 0.07, PI + ((i + 1) * PI) / 4 - 0.07, 0.0168, 0.009)} m="plasticoBrilho" c={["#ffa02c", "#ff9420", "#ffa436", "#ff981f"][i]} o={{ em: "#ff8a00", ei: 0.18 }} />)}</group>;
const p2h2 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: mix3([-0.62, 1.12, 1.06], [-0.7, 1.11, 0.98], sm(0, 2, tt)), l: [-1.35, 1.06, 0.33], fov: 38 }, cai = kf(tt, [[0.5, 0], [1.25, 0.5, "in"], [1.5, 0.62, "out"]]), solta = cl((tt - 1.62) / 0.3);
  const ks: Key[] = [[0, [F.neutro, { ny: 0.5, gx: 0.6, gy: 0.05, o0: 0.78, o1: 0.78, mw: 0.3, mc: -0.05, b0: -0.05, b1: 0.05 }]], [0.75, [{ gx: 0.1, gy: 0.75, cv: 0.35, b0: 0.3, b1: 0.45 }], 0.14], [1.4, [{ o0: 0.35, o1: 0.35, gy: -0.1, gx: 0.55, cv: 0, b0: -0.15, b1: 0.05 }], 0.18]], w: World = { pos: VO, ry: VRY }, j = solve(coloDef, poseTrico(ks, tt, 9.5 * CAIS), w), a = mix(0.35, 0.03, cl(cai / 0.62)), g = naCabeca(coloDef, j, [0.05 - 0.07 * cai, a, 0.56 + 0.05 * sm(0.3, 0, a)]);
  return naCozinha(c, cam, <><Mesa t={c.t} />{SUJO()}<Vo t={tt} cam={cam.p} vida={0} ks={ks} fase={9.5 * (CAIS + 0.02)} suco={1} esc={1} q={2000} /><Gomo p={add3(g, [0.04 * solta, -1.4 * solta * solta, 0.05 * solta])} r={[-0.25 * (1 - cai), VRY + 0.55, 0.45 - 0.7 * cai + 3 * solta]} s={1.35} /></>, { foco: [-1.2, 1.08, 0.5], faixa: 0.5, boke: 2, r: 0.9, alvo: [-1.35, 1.0, 0.35], ao: 0.12 }); };

// ================= A SALA DE AULA =================
const DELE = 6, DA_DUDA = 8, DO_TEO = 13, KDUDA = [...LUG(DA_DUDA)], EUA: V3 = [LUG(DELE)[0], 0.15, LUG(DELE)[1]];
const CTOP = ["#ff9f6e", "#6fc4ff", "#ffd86b", "#8fdc9a", "#c9a4ff"], CCAB = ["#5a3a2e", "#2f2a4a", "#a8623a", "#d8a24a", "#3a3f5c"];
const aluno = (i: number): Def => { if (i === DELE) return HEROI; if (i === DO_TEO) return TEO; if (i === DA_DUDA) return DUDA; const b = TURMA[((i === 7 ? 8 : i) * 3 + 1) % 10]; return i < 10 ? b : ({ ...b, id: `${b.id}-tp11`, top: CTOP[i % 5], topD: "#3a3560", hairC: CCAB[(i * 2) % 5], hairD: "#2a2036", glasses: undefined } as Def); };
const naAula = (c: Ctx, cam: Cam, nos: React.ReactNode, de: V3 | "frente" | "turma", o: Partial<Saida> = {}): Saida => ({ arte: 2, vin: 0.22, ao: 0.25, cam, luz: <>{luzSala(cam.l, 5, de)}<Ambiente a="manha" /></>, nos: <><Sala t={c.t} fora={<Fora t={c.t} />} />{nos}</>, ...o } as Saida);
/** cada um escreve no seu ritmo: a mão corre a linha e volta */
const escreve = (i: number, t: number): PoseP => { const x = (t * 0.8 + i * 0.37) % 1, r = Math.sin(t * 23 + i * 5); return { ...SENTA, ...(i % 4 === 2 ? F.determinado : i % 3 ? F.neutro : F.sorriso), gy: -0.95, np: i === DO_TEO ? 0.6 : 0.5, cp: 0.18, cr: 0.03 * Math.sin(i * 2), nr: 0.08 * Math.sin(i * 3.1), mw: 0.36, mo: 0, te: 0, h0: "solta", h1: "punho", m0: [-0.16, i === DO_TEO ? -0.28 : -0.07, 0.68], m1: [-0.3 + 0.16 * x, (i === DO_TEO ? -0.24 : -0.03) + 0.012 * r, 0.7] }; };
const seco = { sweat: 0, tears: 0, shk: 0 };
/** o caderno aberto na carteira e o lápis na mão de quem escreve */
const Material: React.FC<{ i: number; at: (u: number) => { p: any; w: World }; tt: number; lapis: boolean }> = ({ i, at, tt, lapis }) => { const [x, z] = LUG(i), s = at(tt), m = lapis ? mundo(solve(aluno(i), s.p, s.w), 1, 0.02) : null; return <><Caderno p={[x + 0.03 * Math.sin(i * 5), 0.679, z - 0.4]} r={[0, PI + 0.12 * Math.sin(i * 3), 0]} aberto />{m ? <Vara a={add3(m, [-0.05, 0.1, 0.07])} b={add3(m, [0.028, -0.052, -0.045])} d={0.016} m="madeiraPintada" c={["#ffc93c", "#e8574c", "#38b089", "#4aa3df"][i % 4]} ponta="#f0cf9c" /> : null}</>; };
/** quem está fora do quadro não entra: quinze crianças inteiras pesam */
const noQuadro = (c: Cam, x: number, z: number, y = 0.9) => { const v = sub3([x, y, z], c.p), f = nrm3(sub3(c.l, c.p)), L = Math.hypot(...v), an = Math.acos(cl((v[0] * f[0] + v[1] * f[1] + v[2] * f[2]) / L, -1, 1)); return an < Math.atan(Math.tan((c.fov * PI) / 360) * 2.04) + Math.atan(0.5 / L); };
const Turma: React.FC<{ t: number; tt: number; cam: Cam; ks: (i: number) => Key[]; sem?: number[]; perto?: number[]; w?: (i: number) => Partial<World>; q?: number }> = ({ t, tt, cam, ks, sem = [], perto = [], w, q = 420 }) => <>{Array.from({ length: 15 }, (_, i) => { const [x, z] = LUG(i), n = perto.includes(i); if (!noQuadro(cam, x, z)) return null; return <group key={i}><Carteira p={[x, 0, z]} ry={PI} i={i === DELE ? 0 : i + 1} />{(() => { const at = (u: number) => ({ p: seq(u, ks(i)), w: { ...senta(x, z, PI, { t, i, y: i === DO_TEO ? -0.03 : 0.14 }), ...(w?.(i) ?? {}) } as World }); return <><Material i={i} at={at} tt={tt} lapis={i !== DELE && i !== DA_DUDA && !sem.includes(i)} />{sem.includes(i) ? null : <Vivo d={aluno(i)} at={at} t={tt} t0={0} cam={cam.p} q={n ? 1500 : q} lod={n ? 0 : 1} seed={i * 1.7 + 1} />}</>; })()}</group>; })}</>;
const paraEle = (i: number): PoseP => { if (i === 1) return { ny: -0.95, gx: -0.9, cy: -0.45, gy: 0.05 }; const [x, z] = LUG(i), o = olha(x, z, PI, 1.15, [EUA[0], 1.12, EUA[2]]); return { ...o, cy: cl((o.ny ?? 0) * 0.5, -0.7, 0.7), ny: cl((o.ny ?? 0) * 0.8, -1.25, 1.25) }; };
// 2i · «professor Gil, mãe…»
const T2I = A("2.6"), MAE_I = W("2.6", "mãe") - T2I, T2I2 = W("2.6", "mãe") + 0.44, T2I3 = W("2.6", "da") - 0.04;
const ERGUE: PoseP = { m0: [0.55, 0.82, 0.08], h0: "aberta", cr: 0.08, cp: -0.02 }, NA_FOLHA: PoseP = { m1: [-0.16, -0.07, 0.68], h1: "solta" };
const camEle = (k = 0): Cam => ({ p: [-0.86, 1.12 + 0.04 * k, -0.98 + 0.1 * k], l: [-1.56, 1.1, 0.7], fov: 36 });
const p2i = (c: Ctx): Saida => { const { tt, t } = c, cam = camEle(sm(0, 1.6, tt));
  return naAula(c, cam, <Turma t={t} tt={tt} cam={cam} perto={[DELE, 7]} ks={(i) => (i === DELE ? [[0, [F.neutro, seco, SENTA, NA_FOLHA, { gy: 0.2, m0: [-0.1, -0.17, 0.66] }]], [0.1, [F.sorriso, ERGUE, { np: -0.08, ny: -0.42, gx: -0.25, gy: 0.25, b0: 0.35, b1: 0.35 }], 0.24], [MAE_I - 0.45, [{ np: -0.04, m0: [0.6, 0.86, 0.1] }], 0.16], [MAE_I, [{ mo: 0.5, mw: 0.5, mr: 0.2, np: -0.12 }], 0.06], [MAE_I + 0.24, [{ mo: 0.08, mr: 0.5, mw: 0.3, mc: 0, o0: 1.15, o1: 1.15, b0: 0.75, b1: 0.75, np: 0.02, gy: 0.1, gx: 0 }], 0.07]] : [[0, [escreve(i, t), seco]]])} />, [-0.5, 0.8, -0.6], { foco: [-1.5, 1.12, 0.5], faixa: 0.7, boke: 1.8 }); };
const p2i2 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.5, 1.5, -0.75], l: [1.0, 1.4, -3.05], fov: 32 }, u0 = 0.55, at = (u: number) => ({ p: PROFESSOR.ouve(u0 + Math.min(u, 0.86)), w: { pos: [1.02, 0.18, -3.1] as V3, ry: -0.12 } }); return naAula(c, cam, <GilE at={at} t={tt} cam={cam.p} q={1700} a={(u) => AD_GIL.ouve(u0 + Math.min(u, 0.86))} />, "frente", { foco: [1.0, 1.6, -2.85], faixa: 0.8, boke: 1.8 }); };
const p2i3 = (c: Ctx): Saida => { const { tt, t } = c, v = 0.1, cam: Cam = { p: mix3([-0.2, 1.8, -3.35], [-0.32, 1.68, -2.75], ease("out", cl(tt / 1.1))), l: [-1.15, 0.95, 0.65], fov: 42 };
  return naAula(c, cam, <Turma t={t} tt={tt} cam={cam} perto={[DELE, 1, 2]} q={600} ks={(i) => (i === DELE ? [[0, [SENTA, F.espanto, seco, NA_FOLHA, ERGUE, { mo: 0.06, mw: 0.3 }]], [v + 0.16, [F.vergonha, { gx: 0.5, gy: 0.1, sh: 0.5, blush: 1, ny: 0.3 }], 0.12], [v + 0.5, [{ gx: -0.6, ny: -0.25, m0: [0.55, 0.6, 0.2], ag: 0.12, hz: 0.04, nk: -0.06 }], 0.14], [v + 0.85, [{ gx: 0, gy: -0.2, m0: [0.4, 0.1, 0.44], h0: "solta" }], 0.24]] : [[0, [escreve(i, t), seco]], [v + 0.05 * rnd(i), [[F.espanto, F.neutro, F.desconfia][i % 3], seco, { mo: 0, te: 0, mw: 0.3, mc: 0.05, o0: 0.95, o1: 0.95, np: 0, gy: 0, h1: "punho" }, paraEle(i)], 0.11]])} />, "turma", { foco: [-1.5, 1.0, 0.5], faixa: 2.6, boke: 1.2 }); };
// 2j · por baixo da carteira
const T2J = A("2.7"), T2J2 = W("2.7", "Ufa") - 0.24;
const p2j = (c: Ctx): Saida => { const { tt, t } = c, f0 = W("2.7", "mão") - T2J, cam: Cam = { p: [-0.72, 0.78, -0.66], l: [-1.24, 0.62, 0.42], fov: 36 };
  return naAula(c, cam, <Turma t={t} tt={tt} cam={cam} perto={[DELE]} sem={[1]} ks={(i) => (i === DELE ? [[0, [SENTA, F.vergonha, seco, NA_FOLHA, { m0: [0.34, -0.8, 0.12], h0: "aberta", ny: 0 }]], [f0, { h0: "solta", m0: [0.34, -0.77, 0.14] }, 0.08], [f0 + 0.14, { h0: "punho", m0: [0.34, -0.72, 0.18] }, 0.08], [f0 + 0.3, { m0: [0.34, -0.76, 0.14] }, 0.14]] : [[0, [escreve(i, t), seco, paraEle(i), { gy: 0, np: 0 }]]])} />, [0.3, 0.7, -0.7], { foco: [-1.15, 0.5, 0.45], faixa: 0.5, boke: 1.8, ao: 0.08 }); };
const p2j2 = (c: Ctx): Saida => { const { tt, t } = c, cam = camEle(1 - 0.4 * sm(0, 0.8, tt)), b = 0.24;
  return naAula(c, cam, <Turma t={t} tt={tt} cam={cam} perto={[DELE, 7]} ks={(i) => (i === DELE ? [[0, [SENTA, F.vergonha, seco, NA_FOLHA, { m0: [0.0, -0.82, 0.34], h0: "punho", sh: 0.6, gx: 0.6, ny: 0.2 }]], [b, [F.alegre, { mo: 0.2, mr: 0.6, te: 0, mw: 0.42, mc: 0.55, sh: -0.45, cp: 0.24, np: -0.16, nr: 0.16, bob: -0.05, hz: 0.06, ny: 0, blush: 0.5, tu: 0.5, h0: "solta", m1: [-0.16, 0.12, 0.68], b0: 0.1, b1: 0.1, a0: 0.4, a1: 0.4 }], 0.26]] : [[0, [escreve(i, t), seco, paraEle(i), { np: 0 }]], [0.02 + 0.03 * rnd(i), [escreve(i, t), { ny: 0, cy: 0, gx: 0 }], 0.16]])} />, [-0.5, 0.8, -0.6], { foco: [-1.5, 1.08, 0.5], faixa: 0.7, boke: 1.8 }); };
// 2k · «ninguém percebe»: a Duda
const T2K = A("2.8") - 0.04, OLHA_D = 0.42, VOLTA_D = 1.02;
const p2k = (c: Ctx): Saida => { const { tt, t } = c, cam: Cam = { p: mix3([0.62, 1.2, -0.95], [0.72, 1.17, -0.72], sm(0, 1.4, tt)), l: [1.34, 1.05, 0.75], fov: 35 }, masca = Math.sin(t * 15) * (tt > OLHA_D - 0.05 && tt < OLHA_D + 0.3 ? 0 : 1), kd: Key[] = [[0, [SENTA, F.tedio, { bags: 0, gy: -0.5, np: 0.16, mw: 0.3, m0: [-0.24, -0.38, 0.58], m1: [-0.22, -0.34, 0.6], h0: "solta", h1: "punho" }]], [OLHA_D, [{ gx: 1.2, gy: 0.05, o0: 0.55, o1: 0.7, b1: 0.4, np: 0.08, ny: 0.2 }], 0.08], [VOLTA_D, [{ gx: 0, gy: -0.5, o0: 0.42, o1: 0.42, b1: -0.12, np: 0.16, ny: 0 }], 0.1]];
  const wd = { ...senta(KDUDA[0], KDUDA[1], PI, { t, i: DA_DUDA, y: 0.14 }) }, pd = seq(tt, kd), j = solve(DUDA, pd, wd), b = naCabeca(DUDA, j, [-0.025, -0.215, 0.475]), e = naCabeca(DUDA, j, [-0.2, -0.2 + 0.03 * masca, 0.72]);
  return naAula(c, cam, <><Turma t={t} tt={tt} cam={cam} perto={[DA_DUDA, 7]} ks={(i) => (i === DA_DUDA ? kd.map((k, n) => (n ? k : [k[0], [...(k[1] as PoseP[]), {}]])) as Key[] : [[0, [escreve(i, t), seco]]])} /><Vara a={b} b={e} d={0.014} c="#fffdf4" />{[0.35, 0.62, 0.88].map((k) => <Pc key={k} geo={GEO.sphL} m="plasticoBrilho" c="#e2352f" p={mix3(b, e, k)} s={0.0165} />)}</>, [0.5, 0.8, -0.6], { foco: [1.5, 1.12, 0.5], faixa: 0.8, boke: 1.8 }); };

// ================= A MÃE, NA COZINHA VAZIA =================
const T2L = A("2.9") - 0.12, ENCHE = 0.86, OLHA_C = 1.42, BEBE = 1.98, MP: V3 = [0.12, 0, -0.92];
const p2l = (c: Ctx): Saida => { const { tt, t } = c, gole = kf(tt, [[0, 1], [0.34, 1.12, "sm"], [0.62, 0, "io"], [BEBE - 0.12, 0, "lin"], [BEBE + 0.16, 0.86, "io"]]), ch = sm(ENCHE, ENCHE + 0.24, tt), cam: Cam = { p: mix3([0.42, 1.5, 0.98], [0.36, 1.48, 0.86], sm(0, 2.3, tt)), l: [0.12, 1.2, -0.85], fov: 32 };
  const ks: Key[] = [[0, [F.neutro, { o0: 0, o1: 0, fe: -1, np: -0.26, mw: 0.34, mo: 0.06 }]], [0.42, [F.tedio, { fe: 0, np: 0.02, o0: 0.55, o1: 0.55, gx: 0.3, mw: 0.36, mc: 0.1 }], 0.22], [ENCHE + 0.1, [{ gy: -0.7, gx: 0.12, np: 0.2, o0: 0.8, o1: 0.8, b0: 0.3, b1: 0.1 }], 0.1], [OLHA_C, [{ gx: 0.2, gy: 0.02, ny: 0.14, np: 0.04, o0: 0.56, o1: 0.62, b0: -0.1, b1: 0.5, mc: 0.3, ms: 0.6 }], 0.12], [BEBE, [{ np: -0.12, o0: 0.5, o1: 0.55 }], 0.2]];
  const wb: World = { pos: MP, ry: 0.1 }, p = seq(tt, [[ks[0][0], [{ m0: [-0.1, -0.62, 0.46], h0: "aberta", h1: "punho" }, ...(ks[0][1] as PoseP[])]], ...ks.slice(1)]), j = solve(MAE, p, wb), boca = naCabeca(MAE, j, [0.02, -0.225, 0.5]), g = cl(gole, 0, 1.12), baixo: V3 = [0.24, 0.965, -0.5], xi = mix3(baixo, add3(boca, [0.0, -0.052, 0.062]), g), inc = 0.95 * Math.max(0, g - 0.25) - 0.3 * sm(0.3, 0, g);
  return naCozinha(c, cam, <><MesaNua /><CadeiraCozinha q="lia" /><CestaPao p={[0.62, TAMPO, 0.02]} n={2} /><BuleNovo p={[-0.4, TAMPO, -0.1]} ry={0.6} s={1.15} />
    <Mae at={(u) => ({ p: seq(u, [[ks[0][0], [{ m0: [-0.1, -0.62, 0.46], h0: "aberta", h1: "punho" }, ...(ks[0][1] as PoseP[])]], ...ks.slice(1)]), w: { ...wb, w1: [add3(xi, [0.112, 0.03, -0.005]), 1], pl1: [0.9, -0.5, 0.2], w0: [[-0.18, TAMPO + 0.04, -0.46], 1] } })} t={tt} cam={cam.p} q={1900} />
    <group position={xi} rotation={[-inc, 0, 0]}><Xicara p={[0, 0, 0]} ry={0} s={1.5} c="#ffc531" pires={false} cheia={ch > 0.96} t={t} />{ch > 0.02 && ch <= 0.96 ? <Torno pts={[[0, 0], [0.03 + 0.022 * ch, 0]]} p={[0, 0.02 + 0.055 * ch, 0]} m="plasticoBrilho" c="#3a1608" /> : null}</group>
    {ch > 0.3 ? <group position={add3(xi, [-0.02, 0.09, 0])} scale={[1.2, 1.1 * ch, 1.2]}><Vapor t={t} R={0.028} h={0.12} op={0.75 * ch} /></group> : null}</>, { foco: boca, faixa: 0.6, boke: 1.8, r: 1.2, alvo: [0.1, 1.1, -0.8], coz: { min: 40, hora: 7 } }); };

export const CENA02: Plano11[] = cena([
  ["2a", T2A, p2a], ["2a.2", T2A2, p2a2], ["2a.3", T2A3, p2a3], ["2b", T2B, p2b], ["2b.2", T2B2, p2b2], ["2c", T2C, p2c], ["2d", T2D, p2d], ["2e", T2E, p2e], ["2f", T2F, p2f], ["2g", T2G, p2g], ["2h", T2H, p2h], ["2h.2", T2H2, p2h2],
  ["2i", T2I, p2i], ["2i.2", T2I2, p2i2], ["2i.3", T2I3, p2i3], ["2j", T2J, p2j], ["2j.2", T2J2, p2j2], ["2k", T2K, p2k], ["2l", T2L, p2l],
]);
// para a conferência sem estúdio (só a forma do líquido e da mão)
export const LEITE_T = LEITE, SUCO_T = SUCO, QM_T = QM;
