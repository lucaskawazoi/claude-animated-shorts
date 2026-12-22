// Lote 2 · cena 20, primeira parte (675,71–694,81): três jeitos de chamar. A voz, a orelha, a música; e o código, que nunca falhou
import React from "react";
import * as THREE from "three";
import { Def, F, M, P, Pose, PoseP, World, corre, naCabeca, seq, solve, viva } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, sm, win } from "./num";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "./malha";
import { Estalo, Folhinha, Poeira, tremor } from "./efeitos";
import { LuzCozinha, MESA } from "./lugar-cozinha";
import { Cao, MaoG, Pegada, ell, maoLapis } from "./coisas-l2";
import { At, H, Heroi, P0, SENTA, W, YS, both, mundo } from "./util-l2";
import { Bala, ChapeuFesta, CopoPapel, Garfo, LIAV, LiaV, TECLA, Tecladinho } from "./festa-l2";
import { Orelha } from "./lugar-lia";
import { Micro, Muda, Sala, Turma } from "./turma-l2";
import { PORTAO, camPorta } from "./cena19";
import { Celular, telaT } from "./coisas-l4b";
import { FioVoz, VOZ } from "./fio-voz";

/** cinco da tarde: o retângulo da porta já é laranja e comprido */
export const TARDE = { hora: "laranja" as const, rel: 17, sol: { c: "#ff9a4a", comp: 2.0 } };
/** gente rindo de sacudir os ombros, de `at` em diante */
const ri = (at: number, n = 6): Muda => Array.from({ length: n * 2 }, (_, i) => [at + i * 0.17, [P(F.gargalha), both(M.barriga), { pit: i % 2 ? -0.12 : 0.12, np: i % 2 ? -0.22 : 0.06, sh: i % 2 ? 0.2 : 0 }], 0.14]) as Muda;
const naCab = (d: Def, at: At, u: number, v: V3): V3 => { const a = at(u); return naCabeca(d, solve(d, viva(a.p, u, 1, 1), a.w), v); };

// ── 20.1 · a voz sai do tamanho dele ─────────────────────────────────────────────────────────
/** o fio de voz do lote 7 a 2 cm: em unidades de 1 cm, porque ele guarda a curva arredondando os pontos em 3 casas */
const U = 0.01, emCm = (p: V3): V3 => [p[0] / U, p[1] / U, p[2] / U];
const Fio: React.FC<Omit<React.ComponentProps<typeof FioVoz>, "c"> & { c?: string }> = ({ pts, c = VOZ.heroi, ...r }) => <group scale={U}><FioVoz pts={pts.map(emCm)} c={c} r={0.075} onda={0.09} voltas={4} ol={0.0003} {...r} /></group>;
const riso = (c: string) => desenho(`riso-${c}`, 2, 1, 512, (g) => {
  g.fillStyle = c; g.fillRect(-1, -0.5, 2, 1); g.strokeStyle = INK; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 0.034;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.18, -0.05); g.lineTo(s * 0.115, -0.13); g.lineTo(s * 0.05, -0.05); g.stroke(); }
  g.fillStyle = "#5a1030"; g.beginPath(); g.moveTo(-0.14, 0.01); g.quadraticCurveTo(0, -0.02, 0.14, 0.01); g.quadraticCurveTo(0.11, 0.2, 0, 0.2); g.quadraticCurveTo(-0.11, 0.2, -0.14, 0.01); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#ff8fa6"; ell(g, 0, 0.14, 0.065, 0.036); g.fill(); });
const FITAS: [string, number, number][] = [["#ff5f9a", 0.066, 1.0], ["#ffd23f", 0.0755, 1.09], ["#4fb4ff", 0.0575, 1.17]], RISOS = FITAS.map(([c]) => riso(c));
/** a risada da festa: uma fita grossa com uma cara rindo na ponta, que passa por cima dele da direita para a esquerda */
const Risada: React.FC<{ i: number; tt: number; t: number }> = ({ i, tt, t }) => {
  const [c, y, t0] = FITAS[i], u = (tt - t0) * 1.2; if (u < 0 || u > 1.55) return null;
  const x = QP[0] - 0.02 - 0.003 * i, a: V3 = [x, MESA + y, -0.01], b: V3 = [x, MESA + y + 0.004, -0.43], k = Math.min(1, u), p = mix3(a, b, k), o = 0.0035 * Math.sin(t * 13 + i * 2);
  return (<><group scale={U}><FioVoz pts={[a, mix3(a, b, 0.33), mix3(a, b, 0.66), b].map((q) => emCm(q as V3))} t={t} c={c} de={Math.max(0, u - 0.5)} ate={k} r={0.34} onda={0.32} voltas={5} vel={13} ol={0.0006} luz={0.2} /></group>
    {u < 1 ? <TM geo={GEO.sph} map={RISOS[i]} c={c} p={[p[0] - 0.002, p[1] + o, p[2] - 0.003]} r={[0, PI, 0.16 * Math.sin(t * 24 + i)]} s={0.0165} /> : null}</>);
};
/** onde ele fica: em pé na beira do prato, de frente para a irmã */
const QP: V3 = [-0.48, MESA + 0.0152, -0.1085];
const enche = (s: number) => kf(s, [[0.06, 0], [0.16, 0.42, "back"], [0.28, 0.4], [0.38, 0.75, "back"], [0.5, 0.72], [0.62, 1, "back"], [0.8, 1.04], [0.86, 0, "in"]]);
const bexiga = (v: number): Def => ({ ...HEROI, girth: HEROI.girth * (1 + 0.55 * v), depth: HEROI.depth * (1 + 0.55 * v), sh: HEROI.sh * (1 + 0.4 * v) });
const p201a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-0.474, MESA + 0.02, -0.168], l: [QP[0], MESA + 0.0285, QP[2]], fov: 42, near: 0.003 };
  const he: At = (s) => {
    const v = enche(s), g = seq(s, [[0, [P(F.determinado), { np: -0.04, gy: 0.3, ...both([0.45, -0.6, 0.12], "punho") }]], [0.08, [{ ...both([0.66, -0.28, 0.12], "punho"), np: -0.16, mo: 0.12, mr: 1, mw: 0.3, b0: 0.5, b1: 0.5 }], 0.5, "io"], [0.84, [F.grito, { cp: 0.32, np: -0.14, gy: 0.3, ...both([0.5, -0.45, -0.65], "aberta"), sq: 0.08 }], 0.06, "back"]]);
    return { p: P0(g as PoseP, { puff: v, sh: 0.5 * v, y: 0.05 * v, p0: 0.7 * v, p1: 0.7 * v, rol: s > 0.86 ? 0.035 * Math.sin(s * 60) : 0 }), w: H(QP[0], QP[2], PI, 0.0146) };
  };
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[QP[0], MESA + 0.02, QP[2]]} r={0.3} dir={[0.5, 0.8, -0.6]} />, foco: [QP[0], MESA + 0.03, QP[2]], faixa: 0.05, boke: 2.4, ao: 0.006, tremor: tremor(tt, [[0.86, 0.006]]),
    nos: (<Micro c={c} cam={cam} {...TARDE} pano={[-0.48, 0, 0]} cad={[]} tr={0.001} sem="i" frente><Heroi d={bexiga(enche(tt))} at={he} c={c} cam={cam} seed={3} /><Turma c={c} cam={cam.p} so="23" pos={{ "2": [-1.0, 0.95, 2.7], "3": [-0.02, 0.95, -2.7] }} olhar={() => [-0.5, 0.75, 0.9]} muda={{ "2": ri(0), "3": ri(0.09) }} ol={0.7} /></Micro>) };
};
const SOBE: V3[] = [[0, 0, 0], [0, 0.001, -0.004], [0, 0.005, -0.0075], [0, 0.012, -0.007], [0, 0.02, -0.0045], [0, 0.029, -0.0055], [0, 0.038, -0.003], [0, 0.046, -0.0045]];
/** o fio caído por cima da cabeça, no espaço da cabeça (x > 0 = lado da câmera) */
const CAI: V3[] = [[0.16, -0.5, 0.6], [0.14, -0.12, 0.66], [0.14, 0.24, 0.54], [0.15, 0.55, 0.22], [0.14, 0.6, -0.06], [0.1, 0.36, -0.46], [0.06, -0.1, -0.62], [0.05, -0.55, -0.58]];
const p201b = (c: Ctx): Saida => {
  const { tt, t } = c, S = 0.44, R = 1.27, C = 1.56, PG = 1.74;
  const cam: Cam = { p: kf3(tt, [[0.5, [-0.585, MESA + 0.032, -0.1065]], [1.1, [-0.66, MESA + 0.049, -0.11], "io"], [1.3, [-0.66, MESA + 0.049, -0.11]], [1.62, [-0.575, MESA + 0.031, -0.104], "io"]]), l: kf3(tt, [[0.5, [-0.48, MESA + 0.0285, -0.104]], [1.1, [-0.48, MESA + 0.047, -0.1], "io"], [1.3, [-0.48, MESA + 0.047, -0.1]], [1.62, [-0.48, MESA + 0.029, -0.106], "io"]]), fov: 24, near: 0.004 };
  const he: At = (s) => {
    const g = seq(s, [[0, [P(F.grito), { cp: 0.3, np: -0.14, ny: 0.5, ...both([0.5, -0.45, -0.65], "aberta"), sq: 0.05 }]], [0.24, [{ b0: 0.95, b1: -0.05, gy: -0.7, gx: 0.2 }], 0.1], [S, [F.espanto, { mo: 0.3, mr: 1, mw: 0.34, cv: 0.55, gy: 0, cp: 0.12, np: -0.06, ny: 0.45, ...both([0.42, -0.62, 0.3], "aberta") }], 0.1, "back"], [0.76, [F.esperanca, { mo: 0.24, mr: 1, cv: 0, gy: 0.9, np: -0.42, ny: 0.4, ...both([0.3, -0.3, 0.5], "aberta") }], 0.2],
      [1.14, [F.espanto, { gy: 1, np: -0.5, sq: -0.05, ...both([0.5, 0.2, 0.4], "aberta") }], 0.1], [R + 0.04, [F.susto, { gy: 0.9, np: -0.4, ag: 0.12, ...both([0.55, 0.4, 0.4], "aberta") }], 0.08], [C, [F.neutro, { o0: 0, o1: 0, mo: 0, mc: -0.3, mw: 0.4, np: 0.26, ag: 0.22, sq: -0.09, ...both([0.4, -0.75, 0.15], "aberta") }], 0.06], [C + 0.14, [{ o0: 1.1, o1: 0, b0: 0.6, np: 0.04, ag: 0, sq: 0 }], 0.1, "back"],
      [PG, [F.desconfia, { o0: 1.05, o1: 1.05, cv: 0.75, np: 0.06, ny: 0.42, m1: [-0.28, 0.42, 0.8], h1: "pinca", m0: [0.35, -0.8, 0.1] }], 0.14, "back"], [2.02, [F.murcha, { cv: 0.2, gy: -0.1, np: 0.12, b0: 0.5, b1: -0.2 }], 0.12]]);
    return { p: P0(g as PoseP, { rol: s < 0.5 ? 0.03 * Math.sin(s * 60) : 0 }), w: H(QP[0], QP[2], PI + 0.45, 0.0146) };
  };
  const boca = naCab(HEROI, he, tt, [0, -0.13, 0.5]), dobra = sm(1.17, R, tt), k = ease("in", cl((tt - R) / (C - R))), a = he(tt), mao = mundo(solve(HEROI, viva(a.p, tt, 1, 1), a.w), 1), peg = sm(PG, PG + 0.14, tt);
  const pts = SOBE.map((o, i): V3 => { const A = add3(boca, [0, o[1], o[2] - 0.02 * dobra * (i / 7) ** 2]); const D = naCab(HEROI, he, tt, CAI[i]), q = mix3(A, D, cl(k * (1.35 - 0.05 * i))) as V3; return peg > 0 && i < 2 ? (mix3(q, add3(mao, [0, i ? 0.0004 : -0.0035, 0]), peg) as V3) : q; });
  const ate = kf(tt, [[S, 0], [0.62, 0.2, "out"], [1.14, 1, "io"]]);
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[QP[0], MESA + 0.03, QP[2]]} r={0.3} dir={[-0.55, 0.85, 0.5]} />, foco: [QP[0], MESA + 0.03, QP[2]], faixa: 0.05, boke: 2.4, ao: 0.006, tremor: tremor(tt, [[1.2, 0.008], [C, 0.008]]),
    nos: (<Micro c={c} cam={cam} {...TARDE} pano={[-0.46, 0, -0.08]} cad={[]} tr={0.001} sem="i"><Heroi at={he} c={c} cam={cam} seed={3} /><CopoPapel p={[-0.4, MESA, -0.05]} c="#ff7f9f" /><Turma c={c} cam={cam.p} so="1b" muda={{ "1": ri(0.1), b: ri(0) }} ol={0.7} />
      {tt >= S ? <Fio pts={pts} t={t} ate={ate} puido={sm(R, R + 0.1, tt) * 0.9 + 0.1} onda={0.09 * (1 - 0.7 * k)} cai={0.35 * sm(0.8, 1.14, tt) * (1 - k)} /> : null}
      {[0, 1, 2].map((i) => <Risada key={i} i={i} tt={tt} t={t} />)}<Estalo p={[QP[0] - 0.004, MESA + 0.066, QP[2] - 0.012]} t={tt - R} s={0.02} cam={cam.p} c="#fff3c4" dur={0.14} o={8} /></Micro>) };
};

// ── 20.2 · a corrida até a orelha ────────────────────────────────────────────────────────────
/** a Lia com o queixo no punho e a orelha virada para a câmera (≈ [-.266, .78, -.496]); `v` 0→1 = a cabeça vira para a porta e a orelha vai embora */
const LIAO: Def = { ...LIAV, arm: 1.0 };
const poseO = (v: number, e: PoseP = {}): Pose => P0(F.tedio, { bags: 0, o0: 0.8, o1: 0.8, mc: -0.25, mw: 0.4, pit: mix(0.2, 0.06, v), nr: mix(0.12, 0, v), ny: mix(-0.45, 1.05, v), gx: mix(-0.5, 0.8, v) }, SENTA, { h1: "punho", m0: M.baixo, e1: -0.3 }, e);
/** o quanto o punho anda quando ela vira */
const VAI = (v: number): V3 => [0.02 * v, -0.012 * v, 0.012 * v];
const mundoO = (v: number): World => { const w = W(-0.5, -0.7, 0, undefined, YS); w.w1 = [add3([-0.25, 0.665, -0.5], VAI(v)), 1]; return w; };
const XR = -0.345, zc = (s: number) => -0.02 - 0.2 * s;
const p202a = (c: Ctx): Saida => {
  const { tt } = c, z = zc(tt), cam: Cam = { p: [-0.455, MESA + 0.037, z + 0.014], l: [XR, MESA + 0.0135, z - 0.006], fov: 30, near: 0.004 }, J0 = 0.62, J1 = 1.04, E0 = 1.42;
  const he: At = (s) => {
    const u = cl((s - J0) / (J1 - J0)), v = win(s, J0, J1, 0.07), e = win(s, E0, E0 + 0.3, 0.08), w = H(XR, zc(s), PI + 0.4, 0.07 * u * (1 - u) + 0.004 * e);
    const g = seq(s, [[0, [P(F.determinado), { mo: 0.4, te: 1, mw: 0.7 }]], [J0 - 0.04, [F.forca], 0.08], [J1, [F.sagaz, { b0: 0.4 }], 0.1], [E0, [F.susto], 0.06], [E0 + 0.32, [F.determinado], 0.1]]), r = corre(s * 28, 1), m = (a: V3 | undefined, b: V3, k: number): V3 => mix3(a ?? [0.3, -0.5, 0], b, k) as V3;
    const a = 14 * (s - E0);
    return { p: P0(r, g as PoseP, { ny: 0.6, f0: m(m(r.f0, [0.15, 0.62, -0.85], v), [0.1, 0.25, 0.9], e), f1: m(m(r.f1, [0.05, 0.8, 0.95], v), [0.1, 0.5, 1.0], e), m0: m(m(r.m0, [0.3, 0.55, 0.75], v), [0.7, 0.7 * Math.sin(a), 0.7 * Math.cos(a)], e), m1: m(m(r.m1, [0.5, 0.25, -0.7], v), [0.7, -0.7 * Math.sin(a), -0.7 * Math.cos(a)], e), cp: mix(r.cp ?? 0.2, 0.5, v) - 0.75 * e, fx: -0.32 * e }), w };
  };
  const passos = Array.from({ length: 24 }, (_, k) => k - 7).filter((k) => { const q = -0.02 - 0.0224 * k; return q > z + 0.006 && !(q < zc(J0) - 0.004 && q > zc(J1) + 0.004); });
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[XR, MESA, z]} r={0.3} dir={[-0.6, 0.8, 0.55]} />, foco: [XR, MESA + 0.014, z], faixa: 0.06, boke: 2.3, ao: 0.006, borra: { dir: [0.012, 0], zoom: 0 },
    nos: (<Micro c={c} cam={cam} {...TARDE} pano={[XR, 0, z]} cad={[]} tr={0.0011} sem="i"><Heroi at={he} c={c} cam={cam} seed={5} />
      <Garfo p={[XR + 0.004, MESA, zc(0.83)]} r={[0, 0.06, 0]} />{passos.map((k) => <Pegada key={k} p={[XR + (k % 2 ? 0.0028 : -0.0028), MESA + 0.0007, -0.02 - 0.0224 * k]} ry={PI} />)}
      {Array.from({ length: 17 }, (_, k) => k * 0.112).filter((k) => tt > k && tt < k + 0.4 && !(k > J0 - 0.05 && k < J1 - 0.05)).map((k) => <Poeira key={k} p={[XR, MESA + 0.001, zc(k) + 0.003]} t={tt - k} s={0.0036} n={5} c="#ffffff" dur={0.36} dir={[0, 0.004, 0.02]} />)}
      <TM geo={GEO.sphM} c="#ffcf7a" p={[XR + 0.05 * sm(E0, E0 + 0.5, tt), MESA + 0.0028, zc(E0) - 0.006 * sm(E0, E0 + 0.3, tt)]} s={[0.0075, 0.0056, 0.0066]} r={[0, 0, -8 * cl(tt - E0)]} />
      <Turma c={c} cam={cam.p} so="1b3" pos={{ "3": [1.35, 0.35, -1.7] }} olhar={() => [0.4, 0.9, -0.6]} ol={0.7} /></Micro>) };
};
/** fiapos do cabelo dela que mexem com o sopro dele (rima de 6.7) */
const Fiapos: React.FC<{ v: number }> = ({ v }) => <>{[0, 1, 2].map((i) => <TM key={i} geo={GEO.mecha} c="#8a431d" p={[0.452 - i * 0.02, 0.125 - i * 0.012, 0.11 + i * 0.045]} r={[0.2, 0.2, PI - 0.12 + 0.22 * i - 0.55 * v]} s={[0.032, 0.15, 0.032]} ol={0.5} />)}</>;
/** a orelha (6.7): ele escala a manga, enche o peito… e a orelha vai embora. Um plano só, de 681,23 a 683,95 */
const orelha = (c: Ctx, s0: number): Saida => {
  const tt = c.tt + s0, V0 = 1.5, Q0 = 2.1, Q1 = 2.44, vira = (s: number) => ease("io", cl((s - V0) / 0.38)), topo: V3 = [-0.2515, 0.7335, -0.47], solto = add3(topo, VAI(1)) as V3, chao: V3 = [-0.255, MESA + 0.0006, -0.345];
  const onde = (s: number): V3 => { if (s >= Q0) { const u = cl((s - Q0) / (Q1 - Q0)); return [mix(solto[0], chao[0], u) + 0.02 * Math.sin(PI * u), mix(solto[1], chao[1], u * u), mix(solto[2], chao[2], ease("out", u))]; } const p = add3(kf3(s, [[0, [-0.21, 0.63, -0.47]], [0.2, [-0.212, 0.662, -0.468]], [0.4, [-0.217, 0.7, -0.468]], [0.5, [-0.232, 0.724, -0.469]], [0.62, topo, "out"]]) as V3, VAI(vira(s))); return [p[0], p[1] + 0.008 * win(s, 0.5, 0.62, 0.05), p[2]]; };
  const he: At = (s) => {
    const a = 0.5 + 0.5 * Math.sin(s * 21), b = 1 - a, u = cl((s - Q0) / (Q1 - Q0));
    const g = seq(s, [[0, [P(F.forca), { m0: [0.12, 0.2 + 0.7 * a, 0.55], m1: [0.12, 0.2 + 0.7 * b, 0.55], h0: "punho", h1: "punho", f0: [0.05, 0.15 + 0.4 * b, 0.4], f1: [0.05, 0.15 + 0.4 * a, 0.4], np: -0.3, gy: 0.5 }]], [0.58, [F.determinado, { ...both([0.6, -0.2, 0.2], "aberta"), f0: [0, 0, 0], f1: [0, 0, 0], ag: 0.25, sq: -0.06, np: -0.1 }], 0.07], [0.74, [F.neutro, { o0: 1, o1: 1, ag: 0, sq: 0, m0: M.boca, m1: M.boca, h0: "aberta", h1: "aberta", np: -0.24, gy: 0.5, mw: 0.3, mc: 0.2 }], 0.14, "back"],
      [1.06, [{ cp: -0.22, np: -0.32, puff: 0.6, y: 0.05, o0: 0, o1: 0, mo: 0, b0: 0.5, b1: 0.5, sh: 0.3 }], 0.34, "io"], [1.46, [{ cp: 0.2, np: -0.14, puff: 0, y: 0.03, p0: 0.6, p1: 0.6, mo: 0.4, mr: 1, mw: 0.42, sh: 0 }], 0.08, "back"], [1.62, [{ mo: 0.16 }], 0.06], [1.7, [{ mo: 0.42 }], 0.06], [1.82, [F.espanto, { cp: 0.05, np: -0.1, gx: -0.5, gy: 0.4 }], 0.08], [1.94, [F.panico, { ...both([0.85, 0.5, 0.1], "aberta"), p0: 0, p1: 0, cp: -0.2 }], 0.09], [Q0, [F.susto, { ...both([0.6, 0.75, 0.2], "aberta"), f0: [0.3, 0.3, 0.5], f1: [0.3, 0.2, -0.4] }], 0.08], [Q1, [F.tonto, { cp: 0.3, np: 0.15, ...both([0.6, -0.55, 0.3], "aberta"), f0: [0.12, 1.02, 0.9], f1: [0.12, 1.02, 0.9], p0: -0.4, p1: -0.4, sq: -0.1 }], 0.06], [Q1 + 0.14, [F.espanto, { sq: 0, np: -0.1, ny: 0.5, gx: 0.7 }], 0.1]]);
    const w = H(0, 0, 0); w.pos = onde(s); w.ry = s < Q0 ? mix(-PI / 2, -PI / 2 + 0.42, sm(0.5, 0.75, s)) : mix(-PI / 2 + 0.42, 0.5, u); if (s >= Q1) w.pos = [chao[0], chao[1] - 0.47 * 0.0094, chao[2]];
    return { p: u > 0 && u < 1 ? P0(g as PoseP, { fx: -4 * PI * u, hs: 0.12 }) : P0(g as PoseP, { rol: s > 1.94 && s < Q0 ? 0.35 * Math.sin((s - 1.94) * 40) : 0 }), w };
  };
  const cai = sm(Q0 - 0.03, Q1 - 0.05, tt), dy = kf(tt, [[0, -0.085], [0.5, -0.02], [0.66, 0, "out"]]), dx = kf(tt, [[0, 0.022], [0.5, 0.01], [0.66, 0, "out"]]);
  const cam: Cam = { p: mix3([-0.24 + dx, 0.764 + dy, -0.33], [-0.243, MESA + 0.048, -0.2], cai) as V3, l: mix3([-0.246 + dx, 0.76 + dy, -0.48], [-0.258, MESA + 0.018, -0.35], cai) as V3, fov: 36, near: 0.01 };
  const sopro = win(tt, 1.46, 1.8, 0.08) * (0.6 + 0.4 * Math.sin(tt * 40)) + 0.35 * win(tt, 1.06, 1.4, 0.12);
  return { cam, luz: <LuzCozinha hora="laranja" alvo={mix3([-0.25, 0.75, -0.49], chao, cai) as V3} r={0.35} dir={[0.85, 0.75, 0.75]} />, foco: mix3(topo, chao, cai) as V3, faixa: 0.12, boke: 2.4, ao: 0.02, tremor: tremor(tt, [[Q1, 0.008]]),
    nos: (<Micro c={c} cam={cam} {...TARDE} pano={[-0.2, 0, -0.4]} cad={[]} tr={0.0014} sem="i"><LiaV d={LIAO} at={(s) => { const k = vira(s); return { p: poseO(k, k > 0.3 ? { o0: 1.15, o1: 1.15, b0: 0.5, b1: 0.5, mc: 0.1 } : {}), w: mundoO(k) }; }} t={tt} t0={0} cam={cam.p} q={2048} seed={7} ol={0.42} cabeca={<><Orelha k={0.62} ab={0.75} /><Fiapos v={sopro} /></>} />
      <Heroi at={he} c={{ ...c, tt }} cam={cam} seed={4} /><Poeira p={chao} t={tt - Q1} s={0.0044} n={7} c="#ffffff" dur={0.45} /></Micro>) };
};
const p202b = (c: Ctx) => orelha(c, 0), p203a = (c: Ctx) => orelha(c, 1.47);

// ── 20.3 · a porta, pela segunda vez: foi só o vento ─────────────────────────────────────────
const p203b = (c: Ctx): Saida => {
  const { tt, t } = c, cam = camPorta(), u = cl(tt / 0.72);
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[0.9, 0.6, -0.6]} r={2.3} />, foco: [2.0, 0.7, -0.3], faixa: 1.9, boke: 1.3,
    nos: (<><Sala c={c} cam={cam.p} cad={[]} sem="ci" {...TARDE} porta={0.9 - 0.16 * Math.sin(tt * 7.5)} /><Turma c={c} cam={cam.p} so="a1d" pos={PORTAO} muda={{ a: [[0, [P(F.prosa), both(M.barriga)]]], "1": ri(0.05), d: [[0, [P(F.sorriso), both(M.barriga)]]] }} olhar={() => [1.9, 0.95, 1.6]} /><Folhinha p={[mix(2.75, 1.5, u), 0.06 + 0.34 * Math.abs(Math.sin(u * 7.5)) * (1 - 0.6 * u), mix(-0.05, -0.42, u)]} t={t} s={0.17} /></>) };
};
const p203c = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.16, 0.93, -0.12], l: [-0.49, 0.855, -0.7], fov: 38, near: 0.05 };
  const L: At = (s) => ({ p: P0(seq(s, [[0, [P(F.esperanca), { ny: 0.72, gx: 0.75, gy: 0.05, np: -0.05, mc: 0.2, mo: 0.06, y: 0.02 }]], [0.24, [F.neutro, { o0: 0.85, o1: 0.85, b0: -0.1, b1: -0.1, mc: -0.35, mw: 0.42, gx: 0.6, gy: -0.1, y: 0 }], 0.18, "io"], [0.42, [{ gy: -0.7, gx: 0.1, o0: 0.6, o1: 0.6, np: 0.12, a0: 0.5, a1: 0.5 }], 0.14, "io"]]) as PoseP, SENTA, both(M.baixo), { yaw: 0.2 }), w: W(-0.5, -0.72, 0, undefined, YS) });
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[-0.4, 0.7, -0.6]} r={1.2} dir={[0.95, 0.6, 0.5]} />, foco: [-0.42, 0.95, -0.6], faixa: 0.5, boke: 2, ao: 0.1,
    nos: (<><Sala c={c} cam={cam.p} cad={[[-0.5, -0.85, 0]] as any} {...TARDE} /><LiaV at={L} t={tt} t0={0} cam={cam.p} q={1280} seed={8} /><Turma c={c} cam={cam.p} so="0" pos={{ "0": [-1.5, -0.95, 0.9] }} muda={{ "0": ri(0) }} /></>) };
};

// ── 20.4 · o tecladinho ──────────────────────────────────────────────────────────────────────
/** o tecladinho na mesa: escala, lugar, e o centro de cada tecla (0 à esquerda … 7 à direita) */
export const KT = 0.55, TEC: V3 = [-0.05, MESA, 0.25];
export const tecla = (k: number): V3 => [TEC[0] + (k - 3.5) * 0.0415 * KT, MESA + TECLA(0)[1] * KT, TEC[2] + TECLA(0)[2] * KT];
type Jeito = "cai" | "dois" | "gira" | "abre" | "costas" | "volta" | "chuta" | "pose" | "fim";
/** a coreografia: segundo do filme, tecla (3.5 = pisa nas duas) e o jeito de pular. O som (c20.py) usa os mesmos instantes */
export const NOTAS: [number, number, Jeito][] = [[685.62, 3, "cai"], [686.25, 4, "dois"], [686.47, 6, "dois"], [686.7, 5, "gira"], [686.95, 3.5, "abre"], [687.18, 2, "costas"], [687.36, 1, "costas"], [687.62, 2, "volta"], [687.84, 4, "chuta"], [688.04, 5, "chuta"], [688.24, 4, "dois"], [688.5, 2, "pose"], [688.9, 4, "dois"], [689.1, 5, "gira"], [689.3, 7, "dois"], [689.55, 5.5, "abre"], [690.0, 7, "fim"]];
const acesas = (t: number) => Array.from({ length: 8 }, (_, k) => NOTAS.reduce((m, [a, q], i) => { const b = NOTAS[i + 1]?.[0] ?? 690.6; return Math.abs(k - q) < 0.6 && t >= a ? Math.max(m, 1 - sm(b - 0.08, b + 0.14, t)) : m; }, 0));
const BRACO: Record<Jeito, PoseP> = {
  cai: both([0.78, 0.25, 0.2], "aberta"), dois: both([0.5, 0.66, 0.3], "punho"), gira: both([0.12, 0.96, 0.12], "aberta"), abre: both([0.96, 0.2, 0.12], "aberta"),
  costas: { m0: [0.62, -0.2, -0.45], m1: [0.62, 0.5, 0.35], h0: "aberta", h1: "aberta" }, volta: { m0: M.quadril, h0: "punho", m1: [0.45, 0.85, 0.25], h1: "aberta" }, chuta: { m0: [0.75, 0.45, 0.3], m1: [0.75, 0.1, -0.5], h0: "aberta", h1: "aberta" },
  pose: { m0: M.quadril, h0: "punho", m1: [0.72, 0.72, 0.1], h1: "aberta", cr: -0.12, nr: 0.15 }, fim: both([0.86, 0.56, 0.12], "aberta") };
const CARAS: [number, PoseP][] = [[0, P(F.determinado, { mo: 0.16, mr: 0.5, li: 0.9, te: 0, mc: 0.1 }) as PoseP], [686.9, F.sorriso], [687.15, P(F.fofo) as PoseP], [687.8, F.alegre], [688.45, F.gargalha], [688.85, P(F.alegre, { o0: 1, o1: 1, fe: 0 }) as PoseP], [689.5, F.gargalha]];
const caraDe = (t: number) => CARAS.filter(([a]) => t >= a).pop()![1];
const voo = (i: number) => Math.min(NOTAS[i][0] - NOTAS[i - 1][0] - 0.07, 0.24);
const GINGA = NOTAS.slice(1).map(([a, , j], i) => [a - voo(i + 1), [caraDe(a), { cr: 0, nr: 0, cp: 0, np: 0, ...BRACO[j] }], 0.13, "back"]) as any[];
/** ele no tecladinho, no segundo `t` do filme: antes da primeira nota, pula a barra de trás e cai na tecla 3 */
const noTeclado = (t: number): { p: Pose; w: World } => {
  const g = seq(t, [[684, [P(F.determinado), { ...both([0.5, 0.7, 0.5], "punho"), np: -0.1 }]], [685.42, [F.esperanca, both([0.8, 0.6, 0.1], "aberta")], 0.1], [685.62, [F.espanto, { ...BRACO.cai, np: 0.3, gy: -0.7 }], 0.06], [685.84, [F.espanto, { np: 0.42, ny: 0.2, gy: -0.9, ...both([0.5, -0.5, 0.3], "aberta") }], 0.1], [685.98, [F.sagaz, { np: 0, ny: 0, gx: 0.6, gy: 0, b0: 0.9 }], 0.09, "back"], ...GINGA, [690.9, [P(F.gargalha), { ...BRACO.fim, np: -0.12 }], 0.2]]) as PoseP;
  const chao = (k: number) => tecla(k)[1] - MESA - 0.0025;
  if (t < NOTAS[0][0]) { const u = cl((t - 685.17) / 0.24), v = cl((t - 685.43) / 0.19), p = v > 0 ? (mix3([tecla(3)[0], 0.0187, 0.2225], [tecla(3)[0], chao(3), tecla(3)[2]], v) as V3) : (kf3(u, [[0, [tecla(3)[0] - 0.004, -0.004, 0.196]], [0.55, [tecla(3)[0], 0.012, 0.2]], [1, [tecla(3)[0], 0.0187, 0.2225], "back"]]) as V3); return { p: P0(g, { ag: 0.3 * (1 - v) * sm(0.6, 1, u), f0: [0.1, 0.5 * Math.sin(PI * u), 0.5 * Math.sin(PI * u)] }), w: H(p[0], p[2], 0, p[1] + 0.012 * 4 * v * (1 - v)) }; }
  let i = 0; while (i < NOTAS.length - 1 && NOTAS[i + 1][0] <= t) i++;
  const [ta, ka, ja] = NOTAS[i], n = NOTAS[i + 1], d = n ? voo(i + 1) : 1, v = n ? cl((t - (n[0] - d)) / d) : 0, b = Math.sin(PI * v), jn = n?.[2] ?? ja, kn = n?.[1] ?? ka, rumo = (j: Jeito) => (j === "costas" || j === "fim" ? PI : 0);
  const ry = jn === "gira" ? 2 * PI * ease("io", v) : jn === "volta" ? PI + PI * ease("io", v) : mix(rumo(ja), rumo(jn), ease("io", v)), cai = 1 - sm(0, 0.12, t - ta), arma = n && v === 0 ? sm(n[0] - d - 0.07, n[0] - d, t) : 0, m = (o: V3): V3 => [o[0] * b, o[1] * b, o[2] * b];
  const ab = (ja === "abre" ? 1 - v : 0) + (jn === "abre" && v > 0 ? v : 0), pe: Record<Jeito, [V3, V3]> = { cai: [[0, 0, 0], [0, 0, 0]], dois: [[0.12, 0.55, 0.2], [0.12, 0.55, 0.2]], gira: [[0, 0.35, 0.1], [0, 0.15, -0.2]], abre: [[0.5, 0.2, 0], [0.5, 0.2, 0]], costas: [[0.05, 0.3, -0.5], [0.05, 0.1, 0.3]], volta: [[0.1, 0.3, 0.2], [0.1, 0.5, 0.1]], chuta: [[0.05, 0.1, -0.3], [0.1, 0.65, 0.95]], pose: [[0.1, 0.4, 0.2], [0.3, 0.2, -0.2]], fim: [[0.15, 0.6, 0.1], [0.15, 0.4, -0.2]] }, [a0, a1] = v > 0 ? pe[jn].map(m) : [[0, 0, 0], [0, 0, 0]] as V3[];
  const x = mix(tecla(ka)[0], tecla(kn)[0], ease("io", v));
  return { p: P0(g, { ag: 0.34 * cai + 0.26 * arma, sq: -0.08 * cai + 0.06 * b, ny: (g.ny ?? 0) - 0.5 * win(t, 687.5, 688.77, 0.05), f0: [a0[0] + 0.62 * ab, a0[1], a0[2]], f1: [a1[0] + 0.62 * ab, a1[1], a1[2]], cp: 0.1 * cai }), w: H(x, tecla(0)[2], ry, chao(ka) + (0.009 + 0.034 * d) * 4 * v * (1 - v)) };
};
const Teclado: React.FC<{ t: number }> = ({ t }) => <Tecladinho p={TEC} s={KT} acesas={acesas(t)} />;
/** um brilho da cor da tecla sob o pé, na hora do «blim» */
const Blins: React.FC<{ t: number; cam: V3 }> = ({ t, cam }) => <>{NOTAS.filter(([a]) => t >= a && t < a + 0.22).map(([a, k]) => <Estalo key={a} p={add3(tecla(k), [0, 0.001, 0.016])} t={t - a} s={0.015} cam={cam} c="#fff6c8" dur={0.2} o={6} tras />)}</>;
const palco = (c: Ctx, cam: Cam, e: Partial<Saida>, gente: React.ReactNode, extra: Partial<React.ComponentProps<typeof Micro>> = {}): Saida => {
  const he: At = (s) => noTeclado(c.t - c.tt + s);
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[TEC[0], MESA + 0.02, TEC[2]]} r={0.32} dir={[-0.55, 0.9, 0.7]} />, foco: noTeclado(c.t).w.pos as V3, faixa: 0.1, boke: 2.2, ao: 0.006, ...e,
    nos: (<Micro c={c} cam={cam} {...TARDE} pano={[TEC[0], 0, TEC[2]]} cad={[]} tr={0.0012} {...extra}><Teclado t={c.t} /><Heroi at={he} c={c} cam={cam} seed={4} semMola /><Blins t={c.t} cam={cam.p} />{gente}</Micro>) };
};
const p204a = (c: Ctx): Saida => { const cam: Cam = { p: [-0.052 + 0.006 * c.tt, MESA + 0.036, 0.392], l: [tecla(3)[0], MESA + 0.027, 0.25], fov: 30, near: 0.004 }; return palco(c, cam, {}, <Turma c={c} cam={cam.p} so="la" pos={{ a: [0.62, -0.95, -0.4] }} olhar={() => [0.6, 0.9, -1.2]} ol={0.6} />); };
const p204b = (c: Ctx): Saida => { const cam: Cam = { p: [-0.03, MESA + 0.14, 0.462], l: [-0.05, MESA + 0.013, 0.252], fov: 31, near: 0.01 }; return palco(c, cam, { faixa: 0.2, boke: 1.6 }, null); };
const p204c = (c: Ctx): Saida => { const q = c.tt / 1.32, cam: Cam = { p: [mix(-0.215, -0.19, q), MESA + 0.043, 0.366], l: [mix(-0.075, -0.045, q), MESA + 0.034, 0.262], fov: 32, near: 0.004 }; return palco(c, cam, {}, <Turma c={c} cam={cam.p} so="ab1" pos={{ a: [0.62, -0.72, -0.5], b: [1.35, -0.75, -1], "1": [1.32, 0.02, -1.6] }} olhar={(u) => mix3([1.0, 0.9, -1.4], [-0.05, 0.56, 0.25], ease("io", cl((u - 0.75) / 0.3))) as V3} muda={{ a: [[0, P(F.prosa)], [0.8, F.espanto, 0.1]], "1": [[0, P(F.alegre)], [0.9, F.espanto, 0.1]] }} ol={0.6} />); };

// ── 20.5 · o aplauso é para o cachorro ───────────────────────────────────────────────────────
/** o focinho do Hajrudin, um palmo acima do herói: para onde todo mundo olha */
const DOG: V3 = [0.05, 0.76, 0.6];
const bate = (t0: number, f: PoseP): Muda => Array.from({ length: 12 }, (_, i) => [t0 + i * 0.11, [f, both(i % 2 ? [-0.42, 0.05, 0.62] : [0.18, 0.12, 0.6], "aberta"), { np: i % 2 ? -0.06 : 0.02 }], 0.09]) as Muda;
/** a plateia atrás da mesa: cada um vira na sua vez e se acende; a Lia só levanta a sobrancelha */
const Plateia: React.FC<{ c: Ctx; cam: V3 }> = ({ c, cam }) => {
  const olha = (t0: number) => (u: number) => mix3([0.4, 0.9, -0.95], DOG, ease("io", cl((u - t0) / 0.2))) as V3, p = { a: [0.56, -0.8, -0.1] as V3, d: [0.02, -1.24, 0] as V3, l: [-0.5, -0.74, 0] as V3 };
  return (<>{([["l", 0.1, F.espanto], ["a", 0.2, F.alegre], ["d", 0.32, F.gargalha]] as [keyof typeof p, number, PoseP][]).map(([k, t0, f]) => <Turma key={k} c={c} cam={cam} so={k} pos={{ [k]: p[k] }} olhar={olha(t0)} ol={0.8} muda={k === "l" ? { l: [[0, [P(F.tedio, { bags: 0, o0: 0.82, o1: 0.82, mc: -0.2, mw: 0.4 }), SENTA]], [t0, [F.neutro, { o0: 1.12, o1: 1.12, b0: 0.6, b1: 0.45, mo: 0.08, mc: 0 }], 0.12]] } : { [k]: [[0, [P(F.prosa), both(M.barriga), { y: k === "d" ? -0.5 : 0 }]], [t0, [F.espanto], 0.1], [t0 + 0.2, [f, both(M.peito)], 0.14, "back"]] as Muda }} />)}</>);
};
const p205a = (c: Ctx): Saida => { const cam: Cam = { p: [0.0, MESA + 0.045, 0.42], l: [0, 0.795, -0.6], fov: 46, near: 0.004 }; return palco(c, cam, { faixa: 0.9, boke: 1.1, foco: [0, 0.7, -0.4] }, <Plateia c={c} cam={cam.p} />, { cad: [[-0.5, -0.88, 0]] as any }); };
/** o Hajrudin de chapéu: cabeça e ombros por cima da mesa, UMA pata nas teclas graves. O herói fica nas agudas, embaixo do focinho */
const Pianista: React.FC<{ t: number }> = ({ t }) => <Cao p={[0.05, -0.22, 0.95]} ry={PI} s={0.55} t={t} pose="pe" boca={0.55 + 0.2 * Math.sin(t * 9)} olho={1.05} olhar={[0, -0.25]} cab={[0.04, 0, 0.08 * Math.sin(t * 5)]} rabo={1} orelha={0.3} pata={[0.285, 1.45 + 0.03 * Math.max(0, Math.sin(t * 13)), 1.15]} chapeu={<ChapeuFesta c="#ff5f9a" c2="#ffd23f" />} />;
/** o que os celulares filmam: o cachorro */
const TELACAO = desenho("tela-cao", 0.07, 0.14, 2600, (g) => {
  g.fillStyle = "#ffb765"; g.fillRect(-0.035, -0.07, 0.07, 0.14); g.lineWidth = 0.0018; g.strokeStyle = INK;
  const bola = (x: number, y: number, a: number, b: number, c: string) => { g.fillStyle = c; ell(g, x, y, a, b); g.fill(); g.stroke(); };
  g.fillStyle = "#ff5f9a"; g.beginPath(); g.moveTo(-0.012, -0.018); g.lineTo(0, -0.05); g.lineTo(0.012, -0.018); g.closePath(); g.fill(); g.stroke();
  bola(-0.024, 0.006, 0.008, 0.016, "#c8641c"); bola(0.024, 0.006, 0.008, 0.016, "#c8641c"); bola(0, 0.006, 0.024, 0.025, "#f08a2c"); bola(0, 0.016, 0.014, 0.012, "#fff0d8"); bola(0, 0.01, 0.005, 0.0036, INK); bola(-0.009, -0.002, 0.0028, 0.004, INK); bola(0.009, -0.002, 0.0028, 0.004, INK);
  g.fillStyle = "#f7f2ff"; g.fillRect(-0.035, 0.05, 0.07, 0.02); bola(-0.027, -0.061, 0.0036, 0.0036, "#ff2f4e");
});
/** um convidado fora de quadro filmando: celular, mão e manga */
const Filma: React.FC<{ p: V3; ry: number; rz: number; manga: string; de: V3 }> = ({ p, ry, rz, manga, de }) => (<><Celular p={p} r={[0, ry + PI, rz]} tela={TELACAO} s={1.15} /><TM geo={GEO.sph} c="#ffffff" mk="skin" p={add3(p, [0, -0.082, 0.012])} s={[0.075, 0.066, 0.06]} ol={0.5} /><Seg a={de} b={add3(p, [0, -0.115, 0.014])} r={0.03} r2={0.026} c={manga} ol={0.5} /></>);
/** plano aberto, do meio da mesa: o cachorro inteiro, a pata nas teclas, as palmas, os celulares… e o herói, pequeno, embaixo do focinho */
const p205b = (c: Ctx): Saida => {
  const { tt, t } = c, cam: Cam = { p: [-0.02, 0.6, -0.06], l: [0.01, 0.785 - 0.012 * tt, 0.6], fov: 63 - 2 * tt, near: 0.01 }, u = cl((tt - 0.3) / 0.62);
  return palco(c, cam, { luz: <LuzCozinha hora="laranja" alvo={[0.03, 0.75, 0.55]} r={1.3} dir={[0.5, 0.85, -0.75]} />, faixa: 0.9, boke: 1.1, foco: [0.03, 0.6, 0.35] }, (<><Pianista t={t} />
    <Turma c={c} cam={cam.p} so="23" pos={{ "2": [-0.52, 1.0, 2.1], "3": [0.66, 1.0, -2.05] }} olhar={() => DOG} muda={{ "2": bate(0.02, P(F.gargalha) as PoseP), "3": bate(0.07, P(F.alegre) as PoseP) }} ol={0.8} />
    <Filma p={[0.2, 0.76, 0.17]} ry={-0.45} rz={0.12} manga="#c8434f" de={[0.3, 0.55, 0.11]} /><Filma p={[-0.235, 0.735, 0.17]} ry={0.62} rz={-0.1} manga="#3f86d8" de={[-0.35, 0.53, 0.11]} />
    {u > 0 && u < 1 ? <group position={[-0.34 + 0.16 * u, 1.0 + 0.3 * 4 * u * (1 - u), 0.85]} rotation={[tt * 6, 0, tt * 5]} scale={0.24}><ChapeuFesta c="#5aa2ff" c2="#ffd23f" /></group> : null}</>), { frente: true });
};
const p205b2 = (c: Ctx): Saida => { const cam: Cam = { p: [0.02, 0.595, 0.1], l: [0.042, 0.642, 0.45], fov: 56, near: 0.004 }; return palco(c, cam, { luz: <LuzCozinha hora="laranja" alvo={[0.03, MESA + 0.08, 0.35]} r={0.8} dir={[0.45, 0.85, -0.6]} />, faixa: 0.3, boke: 1.4 }, <Pianista t={c.t} />, { frente: true }); };
const p205c = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-0.28, 0.93, 0.16], l: [-0.49, 0.86, -0.7], fov: 38, near: 0.05 };
  const L: At = (s) => ({ p: P0(seq(s, [[0, [P(F.neutro), { o0: 1.1, o1: 1.1, b0: 0.5, b1: 0.4, mo: 0.08, ny: 0.34, gx: 0.3, gy: -0.25, np: 0.05 }]], [0.1, [F.sorriso, { o0: 1.15, o1: 1.15, mw: 0.7, b0: 0.6, b1: 0.6, y: 0.03 }], 0.14, "back"], [0.26, [F.gargalha, { o0: 0, o1: 0, fe: 1, mo: 0.8, te: 0.5, blush: 0.5, y: 0.05, np: -0.06, sh: 0.2 }], 0.12, "back"]]) as PoseP, SENTA, both(M.peito, "aberta")), w: W(-0.5, -0.72, 0, undefined, YS) });
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[-0.4, 0.7, -0.6]} r={1.2} dir={[0.8, 0.7, 0.9]} />, foco: [-0.47, 0.95, -0.55], faixa: 0.5, boke: 2, ao: 0.1,
    nos: (<><Sala c={c} cam={cam.p} cad={[[-0.5, -0.88, 0]] as any} {...TARDE} /><LiaV at={L} t={tt} t0={0} cam={cam.p} q={1280} seed={8} /></>) };
};
const p205d = (c: Ctx): Saida => {
  const { tt } = c, h = tecla(7), cam: Cam = { p: [h[0] - 0.004, h[1] + 0.007, h[2] - 0.05], l: [h[0] + 0.004, h[1] + 0.0245, h[2]], fov: 50, near: 0.003 };
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.gargalha), { ...BRACO.fim, np: -0.06, ny: 0.1 }]], [0.1, [F.sorriso, { o0: 1, o1: 1, gx: -0.4, gy: 0.4 }], 0.08], [0.2, [F.espanto, { ny: 0.75, gx: 0.8, gy: 0.5, ...both([0.75, 0.2, 0.15], "aberta") }], 0.1], [0.36, [F.neutro, { o0: 0.95, o1: 0.95, b0: -0.1, b1: 0.2, mc: -0.3, mw: 0.36, ny: 0.05, gx: -0.3, gy: 0.3, ...both([0.42, -0.6, 0.15], "aberta"), sq: -0.03 }], 0.13, "io"]]), w: H(h[0], h[2], PI, h[1] - MESA - 0.0006) });
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[0.03, MESA + 0.03, 0.27]} r={0.3} dir={[0.45, 0.85, -0.6]} />, foco: [h[0], h[1] + 0.016, h[2]], faixa: 0.05, boke: 2.4, ao: 0.006,
    nos: (<Micro c={c} cam={cam} {...TARDE} pano={[0, 0, 0.3]} cad={[]} tr={0.001} frente><Teclado t={695} /><Heroi at={he} c={c} cam={cam} seed={6} /><Pianista t={c.t} /></Micro>) };
};

// ── 20.6 e 20.7 · «quá, quá»: o código que nunca falhou ──────────────────────────────────────
/** onde ele chama: na toalha, entre o tecladinho e a irmã */
const HQ: V3 = [0.035, MESA, 0.14];
/** onda de som que sai da boca dele (a mesma de 6.13) */
const ARCO = new THREE.TorusGeometry(0.5, 0.05, 8, 24, 1.2);
const Onda: React.FC<{ p: V3; t: number; s: number }> = ({ p, t, s }) => (t < 0 || t > 0.5 ? null : <Traco.Provider value={0.0005}>{[0, 1, 2].map((i) => { const u = t / 0.5 - i * 0.16; return u < 0 || u > 1 ? null : <mesh key={i} geometry={ARCO} material={toonM("#ffffff", "soft")} position={[p[0] - (0.08 + 0.5 * u) * s, p[1], p[2]]} rotation={[0, 0, PI - 0.6]} scale={(0.1 + 0.36 * u) * s} />; })}</Traco.Provider>);
/** a festa calada atrás dele: rindo sem som, desfocada */
const Calada: React.FC<{ c: Ctx; cam: V3 }> = ({ c, cam }) => (<><Turma c={c} cam={cam} so="ab0" pos={{ a: [0.02, -1.12, -0.1], b: [0.95, -1.25, -0.5], "0": [-1.15, -0.75, 0.6] }} olhar={() => [0.5, 1.0, 0.4]} muda={{ a: [[0, [P(F.alegre), both(M.peito)]]], b: ri(0), "0": ri(0.08) }} ol={0.6} /></>);
const CHAMA_INSPIRA: PoseP = { ny: 0.2, gx: -0.2, m1: [-0.22, 0.42, 0.55], h1: "aberta", cp: -0.14, np: -0.1, puff: 0.6 }, CHAMA: PoseP = { mo: 0.74, mr: 0.7, te: 0, puff: 0, cp: 0.26, np: -0.14, y: 0.04 };
const p206a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [HQ[0] - 0.0135, MESA + 0.0106, HQ[2] + 0.034], l: [HQ[0] - 0.0175, MESA + 0.0174, HQ[2]], fov: 46, near: 0.003 }, Q = 1.1, Q2 = 1.28;
  const he: At = (s) => { const g = seq(s, [[0, [P(F.neutro), { ny: 0.1, np: -0.06, m0: [0.3, -0.6, 0.2], m1: [0.3, -0.6, 0.2], gy: 0.4, mc: -0.15, mw: 0.36, b0: 0.2, b1: 0.2 }]], [0.42, [F.determinado, { mw: 0.32, mc: 0.05, ny: 0.15, np: -0.12, gy: 0.6, m0: M.quadril, h0: "punho", b0: 0.3, b1: 0.3, a0: 0, a1: 0, la: 0 }], 0.16], [0.72, [CHAMA_INSPIRA], 0.2, "back"], [Q - 0.03, [CHAMA], 0.06, "back"], [Q + 0.09, [{ mo: 0.14, cp: 0.12, np: -0.02, y: 0 }], 0.06], [Q2 - 0.03, [CHAMA], 0.06, "back"], [Q2 + 0.16, [{ mo: 0.05, mr: 1, mw: 0.26, cp: 0.12, np: -0.1, y: 0.02 }], 0.08], [Q2 + 0.28, [F.esperanca, { mo: 0, mc: 0.2, mw: 0.3, m1: [-0.22, 0.42, 0.55], y: 0.05, p0: 0.7, p1: 0.7, gy: 0.7, np: -0.16, ny: 0.12 }], 0.14]]), u = ease("out", cl(s / 0.34)); const w = H(mix(HQ[0] + 0.022, HQ[0], u), mix(HQ[2] + 0.02, HQ[2], u), -PI / 2 + 0.62); return { p: u < 1 ? P0(corre(s * 26, 0.8), g as PoseP, { m0: g.m0, m1: g.m1 }) : g, w }; };
  const b = naCab(HEROI, he, tt, [0, -0.14, 0.55]);
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[HQ[0], MESA + 0.02, HQ[2]]} r={0.3} dir={[-0.35, 0.8, 0.75]} />, foco: [HQ[0], MESA + 0.016, HQ[2]], faixa: 0.05, boke: 2.6, ao: 0.006, vin: 0.42,
    nos: (<Micro c={c} cam={cam} {...TARDE} pano={HQ} cad={[[-0.5, -0.88, 0]] as any} tr={0.001}><Heroi at={he} c={c} cam={cam} seed={6} /><Onda p={b} t={tt - Q} s={0.03} /><Onda p={b} t={tt - Q2} s={0.03} /><Calada c={c} cam={cam.p} /><Turma c={c} cam={cam.p} so="l" pos={{ l: [-0.5, -0.74, 0] }} olhar={() => [0.35, 0.7, 0.9]} muda={{ l: [[0, [P(F.alegre), SENTA]]] }} ol={0.6} /></Micro>) };
};
const DIR: V3 = [-0.528, 0, -0.849], BL = add3(HQ, DIR, 0.125) as V3;
/** 20.6b e 20.7, sem corte: a mão para no ar, por meio segundo. Depois pega a bala, e atrás da bala está ele */
const p206b = (c: Ctx): Saida => {
  const { tt } = c, N = 0.57, cam: Cam = { p: add3(BL, DIR, mix(0.088, 0.004, ease("io", cl((tt - 0.82) / 0.3)))).map((v, i) => (i === 1 ? MESA + 0.0075 : v)) as V3, l: [HQ[0], MESA + 0.0105, HQ[2]], fov: 30, near: 0.003 };
  const h = kf(tt, [[0, 0.05], [0.13, 0.0165, "out"], [0.2, 0.0185], [N, 0.018], [N + 0.1, 0.0005, "io"], [N + 0.17, 0], [N + 0.46, 0.075, "in"]]), pega = tt > N + 0.13, bala: V3 = [BL[0], MESA + 0.0092 + (pega ? h : 0), BL[2]], tr = win(tt, 0.13, N, 0.05) * 0.0004 * Math.sin(tt * 47);
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.esperanca), { mo: 0, mc: 0.2, mw: 0.3, m1: [-0.22, 0.42, 0.55], h1: "aberta", m0: M.quadril, h0: "punho", y: 0.05, p0: 0.7, p1: 0.7, gy: 0.35, np: -0.1 }]], [N + 0.3, [{ gy: 1, np: -0.3 }], 0.2, "io"], [N + 0.52, [F.murcha, { m1: [-0.1, 0.1, 0.55], gy: 0.9, np: -0.26, y: 0, p0: 0, p1: 0, mc: -0.5, mw: 0.34, o0: 0.95, o1: 0.95 }], 0.2, "io"]]), w: H(HQ[0], HQ[2], Math.atan2(DIR[0], DIR[2]) - 0.12) });
  return { cam, luz: <LuzCozinha hora="laranja" alvo={[(HQ[0] + BL[0]) / 2, MESA + 0.01, (HQ[2] + BL[2]) / 2]} r={0.24} dir={[-0.75, 0.85, -0.25]} />, foco: mix3(bala, [HQ[0], MESA + 0.014, HQ[2]], sm(N + 0.2, N + 0.42, tt)) as V3, faixa: 0.04, boke: 2.4, ao: 0.006, vin: 0.42,
    nos: (<Micro c={c} cam={cam} {...TARDE} pano={HQ} cad={[]} tr={0.001} frente><Teclado t={695} /><Heroi at={he} c={c} cam={cam} seed={6} /><Bala p={bala} r={[pega ? 0.25 * sm(N + 0.17, N + 0.46, tt) : 0, 0.519, 0]} c="#ff5f7e" />
      <group position={[BL[0], MESA + 0.0125 + h + tr, BL[2]]} rotation={[0, -2.585, 0]}><MaoG {...maoLapis([0, 0, 0], 1)} manga="#2f63d8" punho="#17132c" /></group></Micro>) };
};

export const CENA20A: Plano[] = [
  { id: "20.1a", t0: 675.71, f: p201a }, { id: "20.1b", t0: 677.15, f: p201b }, { id: "20.2a", t0: 679.38, f: p202a }, { id: "20.2b", t0: 681.23, f: p202b }, { id: "20.3a", t0: 682.7, f: p203a }, { id: "20.3b", t0: 683.95, f: p203b }, { id: "20.3c", t0: 684.64, f: p203c },
  { id: "20.4a", t0: 685.17, f: p204a }, { id: "20.4b", t0: 686.05, f: p204b }, { id: "20.4c", t0: 687.45, f: p204c }, { id: "20.5a", t0: 688.77, f: p205a }, { id: "20.5b", t0: 689.6, f: p205b }, { id: "20.5b2", t0: 690.42, f: p205b2 }, { id: "20.5c", t0: 691.0, f: p205c }, { id: "20.5d", t0: 691.36, f: p205d },
  { id: "20.6a", t0: 691.78, f: p206a }, { id: "20.6b", t0: 693.54, f: p206b },
];
