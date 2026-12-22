// Lote 2 · cena 5, segunda parte: o cereal, o avô no caixote, a linha lá em cima e o risquinho rente ao chão (142,72–155,14 s)
import React from "react";
import * as THREE from "three";
import { B, Def, F, M, P, PoseP, naCabeca, seq, solve } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, kick, mix, mix3, nrm3, ring, rnd, sm, win } from "./num";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { GEO, Seg, TM, Traco } from "./malha";
import { Estrelas, Poeira, tremor } from "./efeitos";
import { NuvemFofa } from "./mundo";
import { BAT, Cozinha, LuzCozinha, MESA, Perto } from "./lugar-cozinha";
import { Anel, Avo, COR_ANEL, CabeloLia, CaixaCereal, FitaCaida, Gente, Jarra, LIAPC, Lapis, MaoG, Migalhas, Torrada, maoLapis, maoPlana, naPos } from "./coisas-l2";
import { At, CADS, J, JOGOS, P0, Posta, SENTA, W, YS, both, fala, qY } from "./util-l2";

const K52 = 0.52, KH = 0.0094, LIAB: Def = { ...LIAPC, arm: 1.12 };
/** cadeira dela afastada: a avó está de pé na cabeceira */
export const CADV: [number, number, number, string?][] = [[-0.5, -0.85, 0], [1.02, -0.98, -0.5], [-1.35, 0, 1.57], [1.35, 0, -1.57]];
/** sentado no chão (raiz desce 0,47·k) */
export const CHAO: PoseP = { f0: [0.1, 1.02, 0.9], f1: [0.1, 1.02, 0.9], p0: -0.4, p1: -0.4 };
export const noBoneco = (j: J, p: V3): V3 => { const q = new THREE.Vector3(...p).applyMatrix4(j.root.clone().invert()); return [q.x, q.y, q.z]; };

// ---------------- 5.3 b: ela mede tudo o que passa pela frente, sem olhar ----------------
const XB = (u: number) => kf(u, [[0, -0.02], [0.26, -0.02], [0.42, 0.45, "io"], [0.7, 0.45]]);
const CXP = (u: number): V3 => kf3(u, [[0, [-0.14, MESA + 0.25, -0.2]], [0.26, [-0.14, MESA + 0.25, -0.2]], [0.42, [0.33, MESA + 0.27, -0.2], "io"], [0.68, [0.33, MESA + 0.25, -0.2]], [0.84, [0.2, MESA + 0.12, -0.3], "in"]]);
const CXR = (u: number) => kf(u, [[0, -2], [0.24, -2], [0.34, -1.5], [0.44, -2, "back"], [0.66, -2], [0.84, 0, "in"]]);
const FITA = (u: number): V3 => kf3(u, [[0.84, [0.55, 0.52, -0.46]], [0.94, [0.47, MESA + 0.075, -0.2], "out"], [1.12, [0.47, MESA + 0.075, -0.2]], [1.22, [-0.44, 0.71, -0.53], "out"], [1.48, [-0.44, 0.71, -0.53]], [1.6, [0.55, 0.52, -0.46], "in"]]);
const Jorro: React.FC<{ t: number; de: V3; yf: number; n?: number; seed: number }> = ({ t, de, yf, n = 11, seed }) => (<>{Array.from({ length: n }, (_, i) => { const u = t - i * 0.022, y = de[1] - 0.25 * u - 4 * u * u; return u < 0 || y < yf ? null : <Anel key={i} p={[de[0] + (rnd(i + seed) - 0.5) * 0.045 + u * 0.12, y, de[2] + (rnd(i + seed + 20) - 0.5) * 0.04]} r={[i * 1.7 + u * 20, i, u * 14]} c={COR_ANEL[i % COR_ANEL.length]} />; })}</>);
const p53b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-0.02, 1.2, 1.6], l: [-0.02, 0.82, -0.6], fov: 34 }, bx = CXP(tt);
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.tedio), { cp: 0.16, np: 0.1, gx: 0.3, gy: -0.1, cr: 0.05 }, both(M.segura)]], [0.3, { cr: 0.13, sq: -0.05, np: 0.04, nr: 0.1 }, 0.1], [0.44, { cr: -0.08, sq: 0.03, nr: 0 }, 0.1, "back"], [0.62, { cr: 0.04 }, 0.1], [0.84, { cp: 0.24, np: 0.2, sq: -0.05, cr: 0 }, 0.08, "out"],
      [0.96, { sq: 0, gx: 0.1, gy: -0.7, o0: 0.55, o1: 0.55, b1: 0.3 }, 0.08], [1.16, { cp: 0.1, np: 0.02, ny: -0.42, gx: -0.7, gy: 0 }, 0.1, "out"], [1.26, { b1: 1.2, o1: 0.85, nk: 0.04 }, 0.07, "back"], [1.5, { np: 0.2, nk: 0 }, 0.06, "out"], [1.58, { np: 0.02, ms: 0.35, b1: 0.4 }, 0.08]]);
    const w = W(XB(u) + 0.02, -0.72, 0, undefined, 0.02 * Math.sin(PI * cl((u - 0.26) / 0.16)));
    w.w0 = [add3(CXP(u), [-0.03, 0.03, 0.04]), win(u, -1, 0.92, 0.07)]; w.w1 = [kf3(u, [[1.12, [0.49, MESA + 0.17, -0.26]], [1.22, [0.14, 0.69, -0.5], "out"]]), win(u, 0.8, 1.6, 0.07)]; return { p, w };
  };
  const al: At = (u) => {
    const p = seq(u, [[0, [P(F.sorriso), SENTA, { cp: 0.06, np: 0.04, gx: 0.6, gy: 0.3, mo: 0.1 }]], [0.14, { mo: 0.4, np: 0.09 }, 0.06], [0.26, { mo: 0.05, np: 0.03 }, 0.06], [0.42, { mo: 0.4, np: 0.09, gx: 0.8 }, 0.06], [0.54, { mo: 0.05, np: 0.03 }, 0.06], [0.98, { gx: 0.8, gy: 0.1, o0: 0.9, o1: 0.9 }, 0.1],
      [1.2, [F.espanto, { nk: 0.1, cp: -0.14, np: -0.12, sh: 0.5, gx: 0.5, gy: 0.1, mo: 0.08 }], 0.07, "back"], [1.52, [F.alegre, { nk: 0, cp: 0.08, np: 0.06, sh: -0.1 }], 0.1, "out"]]);
    const w = W(-0.5, -0.82, 0, undefined, YS); w.w0 = [[-0.56, 0.69, -0.555], 1]; w.w1 = [[-0.44, 0.69, -0.555], 1]; return { p, w };
  };
  const ah: At = (u) => { const f = Math.abs(Math.sin(u * 9)); return { p: seq(1, [[0, [P(F.alegre), both(M.altoV), { np: -0.2, y: f * 0.5 }]]]), w: W(-0.16, 0.05, 0.2, KH, MESA + 0.0006) }; };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0, 0.6, -0.4]} r={1.6} />, foco: [0.1, 0.8, -0.65], faixa: 0.9, boke: 1.8, tremor: tremor(tt, [[0.84, 0.04]]),
    nos: (<><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} /><Posta sem="ct" leite={[0.042, 0, 0.05]} aneis={[7, Math.round(14 * sm(0.12, 0.42, tt)), Math.round(14 * sm(0.54, 0.82, tt))]} t={tt} />
      <Jorro t={tt + 0.1} de={[-0.022, MESA + 0.19, -0.2]} yf={MESA + 0.055} n={15} seed={1} /><Jorro t={tt - 0.42} de={[0.448, MESA + 0.19, -0.2]} yf={MESA + 0.065} seed={9} />
      <CaixaCereal p={bx} r={[0, -0.25 * sm(0.66, 0.84, tt), CXR(tt)]} /><Avo at={at} t={tt} t0={0} cam={cam.p} q={640} seed={4} puxa={(j: J) => (tt > 0.84 && tt < 1.6 ? noBoneco(j, FITA(tt)) : undefined)} />
      <Gente d={LIAPC} at={al} t={tt} t0={0} cam={cam.p} q={512} seed={2} cabeca={<CabeloLia b={ring(tt - 1.2, 22, 6) * 0.4} />} /><Torrada p={[-0.5, 0.695, -0.545]} r={[0.12, 0, 0]} mord={tt > 0.36 ? 2 : 1} />
      {[0, 1, 2, 3].map((i) => <Anel key={i} p={[-0.16 + [0.035, -0.03, 0.02, -0.05][i], MESA + 0.0036, 0.05 + [0.02, 0.03, -0.035, -0.01][i]]} r={[PI / 2, 0, i]} c={COR_ANEL[(i + 2) % COR_ANEL.length]} />)}<Vivo d={HEROI} at={ah} t={tt} t0={0} cam={cam.p} q={128} seed={1} /></>) };
};
// ---------------- 5.4 a: "o seu avô também jurava" ----------------
const p54a = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [0.25, 1.0, 0.95], l: [0.24, 0.97, -0.9], fov: 34 }, lt = mix(0.012, 0.045, sm(0, 0.78, tt));
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.tedio), { cp: 0.14, np: 0.12, gx: -0.1, gy: -0.6, m1: M.baixo, h0: "punho" }]], [0.12, { sh: 0.2, m1: [0.5, 0.25, 0.35], h1: "joia", np: 0.05 }, 0.09], [0.28, { cr: -0.08, cp: 0.04, np: -0.06, ny: 0.24, gx: 0.1, gy: 0.1, o0: 0.6, o1: 0.6, m1: [0.42, 0.62, -0.25], h1: "joia" }, 0.1, "back"], [0.5, [F.prosa, { ny: 0.1, np: -0.02, ms: 0.75, o0: 0.55, o1: 0.7, b1: 0.6, gx: 0, gy: 0 }], 0.1, "back"]]);
    const w = W(-0.12, -0.72); w.w0 = [[-0.125, 0.765, -0.25], 1]; w.w1 = [[0.17, 0.98 + 0.012 * Math.sin(u * 22) * win(u, 0.34, 0.7), -0.8], win(u, 0.22, 9, 0.09)]; return { p, w };
  };
  const al: At = (u) => { const p = seq(u, [[0, [P(F.neutro), SENTA, { cp: 0.05, ny: 0.5, gx: 0.8, gy: 0.4, cv: 0.4 }, both(M.barriga)]], [0.3, { ny: 0.75, np: -0.12, gy: 0.7 }, 0.12]]); return { p, w: W(-0.58, -0.84, 0, undefined, YS) }; };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0, 0.7, -0.6]} r={1.5} />, foco: [-0.1, 0.9, -0.5], faixa: 1.1, boke: 1.8,
    nos: (<><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} /><Posta sem="jt" leite={[0.042, lt, 0.05]} aneis={[7, 14, 14]} t={tt} />
      <Jarra p={[-0.2, 0.7, -0.2]} r={[0, PI, 1.75]} /><Seg a={[-0.043, 0.652, -0.2]} b={[-0.022, MESA + lt - 0.004, -0.2]} r={0.0075} r2={0.006} c="#ffffff" mk="skin" />
      <Avo {...fala(at, c, [144.34, 146])} cam={cam.p} q={900} seed={4} /><Gente d={LIAPC} at={al} t={tt} t0={0} cam={cam.p} q={256} seed={2} cabeca={<CabeloLia />} /></>) };
};
// ---------------- 5.4 b: o peito estufado desce até o caixote ----------------
const p54b = (c: Ctx): Saida => {
  const { t, tt } = c, y = kf(tt, [[0, 1.44], [0.2, 1.44], [0.52, 1.235, "io"]]), cam: Cam = { p: [0.47, y, -1.42], l: [0.455, y, -1.985], fov: 34 };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.45, 1.3, -1.95]} r={0.95} />, foco: [0.45, y, -1.97], faixa: 0.4, boke: 1.6, nos: <Cozinha t={t} hora="manha" cam={cam.p} mesa={false} retrato={{ q: 1024 }} /> };
};
// ---------------- 5.4 c: os dois irmãos torcem a cabeça para o mesmo lado ----------------
const p54c = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-0.62, MESA + 0.013, 0.17], l: [-0.568, 0.689, -0.816], fov: 44, near: 0.002 };
  const vira = (u: number, de: number): PoseP => ({ nr: 0.42 * ease("back", cl((u - de) / 0.12)) });
  const ah: At = (u) => ({ p: { ...seq(1, [[0, [P(F.neutro), { np: -0.06, cv: -0.1, mw: 0.3, b0: 0.6, b1: 0.9, gy: 0.2 }, both(M.quadril, "punho")]]]), ...vira(u, 0.08) }, w: W(-0.645, 0.09, 0.2, KH, MESA + 0.0006) });
  const al: At = (u) => ({ p: { ...seq(1, [[0, [P(F.neutro), SENTA, { np: 0.02, cp: 0.05, cv: -0.1, mw: 0.3, b0: 0.6, b1: 0.9, gy: 0.2 }, both(M.barriga)]]]), ...vira(u, 0.12) }, w: W(-0.5, -0.82, 0, undefined, YS) });
  return { cam, luz: <LuzCozinha hora="manha" alvo={[-0.6, MESA, -0.1]} r={0.5} />, foco: [-0.6, 0.7, -0.45], faixa: 1.1, boke: 1.4, ao: 0.02,
    nos: (<Traco.Provider value={0.0016}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.004} /><Perto k="madeira" p={[-0.62, MESA, 0.05]} /><Traco.Provider value={0.0026}><Posta leite={[0.042, 0.045, 0.05]} aneis={[7, 14, 14]} t={tt} /></Traco.Provider>
      <Gente d={LIAPC} at={al} t={tt} t0={0} cam={cam.p} q={900} seed={2} ol={0.6} cabeca={<CabeloLia b={ring(tt - 0.14, 22, 6) * 0.35} />} /><Vivo d={HEROI} at={ah} t={tt} t0={0} cam={cam.p} q={900} seed={1} /></Traco.Provider>) };
};
// ---------------- 5.5 a: a câmera escala a linha dele ----------------
const p55a = (c: Ctx): Saida => {
  const { t, tt } = c, q = ease("io", cl((tt - 0.3) / 0.2)), y = kf(tt, [[0.42, 0.985], [0.56, 0.985], [0.68, 1.125, "back"], [0.82, 1.125], [0.95, 1.255, "back"], [1.1, 1.255], [1.25, 1.375, "back"], [1.77, 1.385]]);
  const cam: Cam = { p: mix3([1.0, 0.93, -0.3], [0.9, y + 0.02, kf(tt, [[0.5, -0.82], [0.72, -1.16, "io"], [1.77, -1.2]])], q), l: mix3([0.99, 0.95, -1.9], [0.87, y, -1.9], q), fov: 34 };
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.alegre), { cp: -0.1, np: -0.1, m0: [0.6, 0.6, 0.2], h0: "aberta", m1: M.quadril, h1: "punho", ny: 0.2 }]], [0.16, [F.prosa, { np: -0.24, ny: 0.05, o0: 0.75, o1: 0.75, gx: -0.4, gy: 0.8, ms: 0.6 }], 0.1, "back"], [0.42, [F.esperanca, { np: -0.45, gx: -0.4, gy: 1 }], 0.14]]);
    const w = W(1.16, -1.44, -0.45, K52); w.w0 = [kf3(u, [[0, [0.84, 1.0, -1.72]], [0.2, [0.88, 1.13, -1.76], "back"]]), 1]; return { p, w };
  };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.9, 1.05, -1.7]} r={1.3} />, foco: tt < 0.4 ? [1.1, 0.85, -1.3] : cam.l, faixa: 0.9, boke: 1.9, borra: { dir: [0, 0.012 * win(tt, 0.34, 0.46, 0.05)] },
    nos: (<><Cozinha t={t} hora="manha" cam={cam.p} mesa={false} novo={1} /><Gente d={LIAB} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={2} cabeca={<CabeloLia b={ring(tt, 22, 5) * 0.3} />} /><Traco.Provider value={0.004}><NuvemFofa p={[0.8 + 0.09 * tt, 1.425, -1.8]} s={0.019} n={1} /></Traco.Provider></>) };
};
// ---------------- 5.5 b: do rodapé, a linha dele é o cume de uma montanha ----------------
const p55b1 = (c: Ctx): Saida => {
  const { t, tt } = c, a = kf(tt, [[0, 16], [0.12, 16], [0.62, 45, "io"], [1.24, 47]]) * PI / 180, p0: V3 = [0.858, 0.0035, -1.268], cam: Cam = { p: p0, l: [p0[0] - 0.02, p0[1] + Math.sin(a), p0[2] - Math.cos(a)], fov: 58, near: 0.002 };
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.neutro), { np: -0.2, m0: M.quadril, h0: "punho", m1: M.baixo }]], [0.14, { np: -0.85, cp: -0.2, nk: 0.06 }, 0.4, "io"], [0.5, { ag: 0.12, m1: [0.3, -0.2, 0.3] }, 0.08], [0.6, { ag: 0, y: 0.06, p0: 0.8, p1: 0.8, m1: M.altoV, h1: "aberta" }, 0.1, "back"], [0.74, { m1: M.aceno }, 0.09], [0.86, { m1: M.altoV }, 0.09], [0.98, { m1: M.aceno }, 0.09], [1.1, { m1: M.altoV }, 0.09]]);
    return { p, w: W(0.85, -1.3, PI - 0.15, KH, 0.0004) };
  };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.85, 0.02, -1.35]} r={0.3} />, foco: [0.85, 0.02, -1.31], faixa: 0.9, boke: 1.4, ao: 0.008,
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} mesa={false} novo={1} traco={0.006} semQuintal /><Perto k="piso" p={[0.85, 0, -1.42]} />
      <Traco.Provider value={0.005}><NuvemFofa p={[0.77 + 0.05 * tt, 1.29, -1.76]} s={0.04} n={1} /><NuvemFofa p={[1.02 - 0.03 * tt, 1.12, -1.7]} s={0.028} n={2} /></Traco.Provider><Estrelas p={[0.93, 1.41, -1.86]} t={tt} s={0.045} cam={cam.p} n={3} r={0.05} op={sm(0.5, 0.7, tt)} />
      <Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={256} seed={1} /></Traco.Provider>) };
};
const p55b2 = (c: Ctx): Saida => {
  const { t, tt } = c, cai = sm(0.52, 0.66, tt), hx = 0.85, hz = -1.3, ry = PI + 0.5, cam: Cam = { p: [0.8135, 0.0125, -1.344], l: [hx, mix(0.0142, 0.0098, sm(0.54, 0.8, tt)), hz], fov: 37, near: 0.002 };
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.alegre), { np: -0.35, m1: M.altoV, h1: "aberta", m0: M.quadril, h0: "punho", y: 0.06, p0: 0.8, p1: 0.8, nk: 0.05 }]], [0.1, { m1: M.aceno }, 0.09], [0.2, { m1: M.altoV }, 0.09], [0.28, [F.esperanca, { np: -0.42, m1: [0.5, 0.6, 0.1], o0: 1, o1: 1, mo: 0, cv: 0.15, a0: 0.5, a1: 0.5 }], 0.12], [0.44, [F.tonto, { np: -0.6, cr: 0.12, bob: 0, y: 0, p0: 0, p1: 0, m0: M.aviao, m1: [0.8, 0.3, 0] }], 0.1],
      [0.58, { cp: -0.5, ag: 0.5, sq: 0.06 }, 0.1, "in"], [0.68, [CHAO, { ag: 0, cp: 0.1, np: 0.1, sq: -0.14, m0: [0.7, -0.75, -0.2], m1: [0.7, -0.75, -0.2], h0: "aberta", h1: "aberta" }], 0.06, "out"], [0.76, { sq: 0 }, 0.12], [0.92, [F.susto, { ny: -0.3, gx: -0.5 }], 0.06, "out"]]);
    return { p, w: W(hx, hz, ry, KH, 0.0004 - 0.47 * KH * sm(0.58, 0.68, u)) };
  };
  const gy = 0.0012 + Math.max(0, 0.03 - 5 * Math.max(0, tt - 0.8) ** 2 * 1.0) * (tt < 0.88 ? 1 : 0) + 0.002 * Math.abs(Math.sin((tt - 0.88) * 18)) * Math.exp(-Math.max(0, tt - 0.88) * 9) * (tt > 0.88 ? 1 : 0);
  return { cam, luz: <LuzCozinha hora="manha" alvo={[hx, 0.01, hz]} r={0.2} dir={[-0.6, 0.9, -0.55]} />, foco: [hx, 0.014, hz], faixa: 0.035, boke: 2.4, ao: 0.006, tremor: tremor(tt, [[0.67, 0.05 * cai], [0.88, 0.03]]),
    nos: (<Traco.Provider value={0.0009}><Cozinha t={t} hora="manha" cam={cam.p} cadeiras={CADS} jogos={JOGOS} novo={1} traco={0.0016} /><Perto k="piso" p={[hx, 0, hz + 0.02]} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} />
      <Poeira p={[hx, 0.0008, hz]} t={tt - 0.67} s={0.004} n={9} dur={0.4} />{tt > 0.8 ? <TM geo={GEO.sphL} c="#cdbb95" mk="soft" p={[hx + 0.012, gy + 0.0012, hz - 0.013]} r={[tt * 9, 1, 0]} s={[0.0042, 0.0034, 0.0038]} /> : null}<Poeira p={[hx + 0.012, 0.0008, hz - 0.013]} t={tt - 0.88} s={0.0024} n={6} dur={0.3} /></Traco.Provider>) };
};
// ---------------- 5.6 a: o irmão mais velho faz tudo o que ela fez ----------------
const KB = 0.0084;
const p56a = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [0.715, 0.014, -1.862], l: [1.7075, 0.1359, -1.862], fov: 40, near: 0.002 };
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.determinado), { ny: -0.35, np: 0.1, cp: 0.1, ag: 0.1 }, both(M.baixo, "punho")]], [0.16, { cp: -0.12, np: -0.14, ag: 0, sh: 0.4, mv: 0.4 }, 0.1, "back"], [0.4, [F.forca, { o0: 0.3, o1: 0.3, y: 0.06, p0: 0.8, p1: 0.8, sh: 0.7, line: 1 }], 0.1, "back"], [0.62, { nk: 0.16, sq: 0.06, np: -0.18 }, 0.12, "back"], [0.84, [{ sh: 0.9 }, both(M.cabeca, "pinca")], 0.12, "back"],
      [1.0, [F.forcaUm, { nk: 0.2, tu: -0.25, sq: 0.09, m0: [-0.08, 1.02, 0.02], m1: [-0.08, 1.02, 0.02], h0: "pinca", h1: "pinca" }], 0.1, "back"], [1.24, [F.prosa, { nk: 0.18, gx: 0.6, gy: 0.3, tu: -0.25 }], 0.1]]);
    return { p, w: W(0.8, -1.893, -0.5 - 0.1 * u, KB, 0.0004) };
  };
  const pl = seq(tt, [[0, [P(F.neutro), { nr: -1.3, gx: 0, gy: 0, cv: 0.2, o0: 0.9, o1: 0.9 }]], [0.3, [F.espanto, { nr: -1.36, mo: 0.06, mw: 0.3, np: 0.04 }], 0.1, "out"], [0.72, [F.sorriso, { nr: -1.32 }], 0.12], [1.06, [F.desconfia, { nr: -1.4, o0: 0, o1: 0.9 }], 0.1, "back"]]), lia: At = () => ({ p: pl, w: naPos(LIAPC, pl, [1.5, 0.2, -1.665], -PI / 2, 0.455) });
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.95, 0.05, -1.8]} r={0.5} />, foco: [0.9, 0.05, -1.85], faixa: 0.8, boke: 1.5, ao: 0.012,
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} mesa={false} novo={1} cadeiras={[]} traco={0.003} semQuintal /><Perto k="piso" p={[0.85, 0, -1.76]} />
      <Traco.Provider value={0.005}><Seg a={[1.62, 0.1, -1.44]} b={[1.74, 0.12, -0.9]} r={0.13} r2={0.15} c="#8fd3ff" /></Traco.Provider><Vivo d={LIAPC} soCabeca at={lia} t={tt} t0={0} cam={cam.p} q={900} seed={2} ol={0.5} cabeca={<CabeloLia />} />
      <Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} /></Traco.Provider>) };
};
// ---------------- 5.6 b: um risco com precisão de cirurgiã ----------------
const RISCA = (u: number) => cl((u - 0.5) / 0.6);
const p56b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [BAT.x - 0.022, 0.016, BAT.z + 0.1], l: [BAT.x - 0.03, 0.0135, BAT.z], fov: 36, near: 0.002 }, r = RISCA(tt), hx = BAT.x - 0.045;
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.determinado), { np: -0.1, sh: 0.4, sq: 0.05, nk: 0.08, cp: -0.1, gy: 0.9, gx: -0.4 }, both(M.baixo, "punho")]], [0.24, [F.espanto, { gy: 1, gx: -0.7, mo: 0.08, np: -0.16 }], 0.08], [0.46, [F.prosa, { np: -0.05, o0: 0, o1: 0, ms: 0.6, sh: 0.5 }], 0.1, "back"],
      [0.66, [F.forcaUm, { nk: -0.07, sq: -0.12, ag: 0.14, np: 0.08, sh: 0.2 }], 0.06, "out"], [0.8, [F.neutro, { nk: 0, sq: 0, ag: 0.05, gy: 1, np: -0.08, cv: -0.2 }], 0.12, "back"], [0.98, [F.nervoso, { gx: 0, gy: 0.4, mw: 0.4 }], 0.08], [1.1, [F.espanto, { np: -0.3, cp: -0.16, mo: 0.3, o0: 0.25, o1: 0.25, b0: 1, b1: 1, m1: M.cara, h1: "aberta" }], 0.12], [1.32, [F.forca, { np: 0.5, cp: 0.5, ag: 0.12, o0: 0, o1: 0, mo: 0.7, m1: [0.5, 0, 0.5], m0: [0.5, 0, 0.5] }], 0.05, "out"], [1.48, [F.tedio, { np: 0, cp: 0, ag: 0.05, puff: 0 }, both(M.baixo)], 0.12]]);
    return { p, w: W(hx, BAT.z + 0.0065, 0.1, KB, 0.0004) };
  };
  const tip: V3 = kf3(tt, [[0.08, [BAT.x - 0.02, 0.07, BAT.z + 0.045]], [0.4, [BAT.x - 0.075, 0.0218, BAT.z + 0.002], "io"], [0.5, [BAT.x - 0.075, 0.0212, BAT.z + 0.0012]], [1.1, [BAT.x + 0.015, 0.0212, BAT.z + 0.0012], "lin"], [1.16, [BAT.x + 0.017, 0.0225, BAT.z + 0.003]], [1.5, [BAT.x + 0.07, 0.075, BAT.z + 0.04], "in"]]), dl = nrm3([0.34, 0.52, 0.8] as V3);
  return { cam, luz: <LuzCozinha hora="manha" alvo={[BAT.x - 0.03, 0.01, BAT.z + 0.01]} r={0.16} />, foco: [hx, 0.014, BAT.z + 0.004], faixa: 0.06, boke: 2.4, ao: 0.006, tremor: tremor(tt, [[0.5, 0.02], [1.32, 0.05]]),
    nos: (<Traco.Provider value={0.0009}><Cozinha t={t} hora="manha" cam={cam.p} mesa={false} novo={1} risco={r} cadeiras={[]} traco={0.0014} semQuintal /><Perto k="piso" p={[BAT.x, 0, BAT.z + 0.06]} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} />
      <Lapis p={tip} q={qY(dl)} c="#f5892a" /><MaoG {...maoLapis(add3(tip, dl, 0.05), 1)} />
      {[0, 1, 2, 3, 4].map((i) => { const u = tt - 0.68 - i * 0.045, y = 0.021 - 2.2 * u * u; return u < 0 || y < 0.0195 - (i % 2) * 0.0012 ? null : <TM key={i} geo={GEO.sphL} c="#c25a12" mk="soft" p={[hx - 0.002 + i * 0.0014, y, BAT.z + 0.007]} s={0.0011} noOl />; })}
      {tt > 0.8 && tt < 1.3 ? <Migalhas p={[hx, 0.0196, BAT.z + 0.0075]} r={0.0022} n={5} s={0.0009} c="#c25a12" /> : null}<Poeira p={[hx + 0.002, 0.012, BAT.z + 0.013]} t={tt - 1.32} s={0.0035} n={8} dur={0.3} dir={[0.01, 0, 0.03]} /></Traco.Provider>) };
};
// ---------------- 5.7: "você encolheu" ----------------
const LADO: V3 = [0.62, 0, -1.35], vira = ([x, y, z]: V3): V3 => [LADO[0] - z, y, LADO[2] + x];
const p57 = (c: Ctx): Saida => {
  const { t, tt } = c, cl0: V3 = [0, 0.018, 0.145], cam: Cam = { p: vira(cl0), l: vira([0, 0.018 + 0.14, -0.85]), fov: 40, near: 0.003 }, hx = 0.045;
  const pal = (u: number) => kf(u, [[0, 0.0], [0.62, 0], [0.68, 1, "out"], [0.78, 0], [0.86, 1, "out"], [0.96, 0], [1.03, 1, "out"], [1.12, 0]]);
  const at: At = (u) => {
    const s = pal(u) * (u > 0.6 ? 1 : 0);
    const p = seq(u, [[0, [P(F.neutro), { np: -0.2, gx: -0.7, gy: 0.9, ny: -0.2, cv: 0.2 }, both(M.baixo)]], [0.36, [F.espanto, { gy: 1, gx: 0.2, np: -0.28, mo: 0.08 }], 0.1], [0.66, [F.sorriso, { o0: 0, o1: 0, np: 0.06 }], 0.05, "out"], [0.9, [F.alegre, { ny: 0 }], 0.1], [1.1, [F.espanto, { o0: 1.1, o1: 1.1, mo: 0, np: 0, gx: -0.3, gy: 0.2 }], 0.07, "out"], [1.22, [F.bravo, { np: -0.1, cp: 0.14, ny: -0.5, mo: 0.55, gx: -0.8, gy: 0.4, m0: [0.75, 0.5, 0.2], h0: "aberta", m1: M.peito, h1: "aberta" }], 0.09, "back"], [1.36, { mo: 0.15, m0: [0.8, 0.72, 0.1] }, 0.07], [1.46, { mo: 0.6, m0: [0.75, 0.55, 0.2], np: -0.05 }, 0.07]]);
    return { p: { ...p, sq: p.sq - 0.16 * s, nk: p.nk - 0.09 * s, ag: p.ag + 0.16 * s }, w: W(hx, 0, -0.2, KH, 0.0004) };
  };
  const pl = (T: number) => { const u = T - (c.t - tt); return seq(u, [[0, [P(F.forcaUm), { te: 0, mo: 0.05, mc: 0, mw: 0.34, np: -0.02, nr: 0.06, gx: 0.3, gy: 0.2 }]], [0.3, [F.neutro, { gx: 0.4, gy: -0.3, np: 0.06, b0: 0.7, b1: 0.7 }], 0.1], [0.62, [F.triste, { tears: 0, tear: 0, gloom: 0, a0: 0.9, a1: 0.9, gx: 0.4, gy: -0.7, np: 0.14, nr: -0.12, mw: 0.5 }], 0.12, "back"], [1.06, { np: 0.2, gy: -0.8, o0: 0.75, o1: 0.75, mc: -0.5 }, 0.1], [1.24, [F.tedio, { gx: 0.45, gy: -0.6, a0: 0.5, a1: 0.5, np: 0.06, nr: 0.1 }], 0.12], [1.42, { np: 0.16 }, 0.07], [1.52, { np: 0.06 }, 0.07]] as any); };
  const lia: At = (T) => { const p = pl(T); return { p, w: naPos(LIAPC, p, [-0.27, 0.29, -0.98], 0.12, 0.455) }; };
  const cm: V3 = kf3(tt, [[0, [0.1, 0.372, -0.5]], [0.34, [0.1, 0.372, -0.5]], [0.42, [0.1, 0.395, -0.48]], [0.64, [hx + 0.012, 0.0262, 0], "in"], [0.76, [hx + 0.012, 0.0262, 0]]]), cb = add3(cm, [0, 0.0042 * (1 - pal(tt)) * (tt > 0.7 ? 1 : 0) - 0.0028 * pal(tt) + 0.05 * sm(1.14, 1.32, tt), 0]);
  const m = maoPlana(cb, 1), bal = Math.sin(tt * 9) * 0.02, lc: V3 = [0, 0.018, 0.145];
  return { cam, luz: <LuzCozinha hora="manha" alvo={vira([0.02, 0.05, -0.2])} r={0.6} />, foco: tt < 1.1 ? vira([-0.1, 0.15, -0.5]) : vira([hx, 0.014, 0]), faixa: tt < 1.1 ? 0.75 : 0.3, boke: 1.7, ao: 0.01, tremor: tremor(tt, [[0.66, 0.05], [0.85, 0.035], [1.02, 0.035]]),
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} novo={1} risco={1} jogos={JOGOS} cadeiras={[[-0.5, -0.85, 0], [-1.35, 0, 1.57], [1.35, 0, -1.57]]} traco={0.004} semQuintal />
      <group position={LADO} rotation={[0, -PI / 2, 0]}><Perto k="piso" p={[0.02, 0, -0.05]} /><Traco.Provider value={0.006}><Seg a={[-0.3, 0.12, -1.2]} b={[-0.34, 0.2, -1.8]} r={0.13} r2={0.15} c="#8fd3ff" /></Traco.Provider>
        <Vivo d={LIAPC} soCabeca {...fala((u) => lia(u + (c.t - tt)), c, [153.48, 154.6])} cam={lc} q={900} seed={2} ol={0.5} cabeca={<CabeloLia b={ring(tt - 0.66, 20, 5) * 0.25} />} /><MaoG {...m} braco={[add3(cb, [0.038, 0.014, -0.002]), add3(cb, [0.7, 0.06, -0.12])]} />
        <Vivo d={HEROI} at={at} t={tt} t0={0} cam={lc} q={900} seed={1} />{[0.66, 0.85, 1.02].map((a) => <Poeira key={a} p={[hx, 0.0008, 0.002]} t={tt - a} s={0.004} n={7} dur={0.3} />)}
        {tt > 1.36 ? <FitaCaida pts={[[hx + 0.05 + bal, 0.12, 0.02], [hx + 0.03 + bal, 0.075, 0.018], [hx + 0.012 + bal * 0.6, mix(0.09, 0.036, sm(1.36, 1.52, tt)), 0.016]]} cam={lc} larg={0.014} /> : null}</group></Traco.Provider>) };
};

export const CENA5B: Plano[] = [
  { id: "5.3b", t0: 142.72, f: p53b }, { id: "5.4a", t0: 144.34, f: p54a }, { id: "5.4b", t0: 145.12, f: p54b }, { id: "5.4c", t0: 145.84, f: p54c }, { id: "5.5a", t0: 146.24, f: p55a },
  { id: "5.5b1", t0: 148.01, f: p55b1 }, { id: "5.5b2", t0: 149.25, f: p55b2 }, { id: "5.6a", t0: 150.4, f: p56a }, { id: "5.6b", t0: 151.86, f: p56b }, { id: "5.7", t0: 153.48, f: p57 },
];
