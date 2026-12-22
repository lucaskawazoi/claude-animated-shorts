// Lote 2 · cena 5: na casa da avó altura é assunto de todo café da manhã, e hoje o irmão mais velho é menor que o cereal (132,92–171,92 s)
import React from "react";
import * as THREE from "three";
import { B, Def, F, M, P, Pose, PoseP, World, anda, naCabeca, seq, solve } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, kick, len3, mix, mix3, mul3, nrm3, ring, rnd, sm, sub3, win } from "./num";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { Seg, TM, GEO, Traco } from "./malha";
import { Estalo, Poeira, tremor } from "./efeitos";
import { Cx } from "./mundo";
import { BAT, Cozinha, LuzCozinha, MESA, Perto, camBatente } from "./lugar-cozinha";
import { Anel, Avo, CabeloLia, CaixaCereal, Canela, Gente, GenteP, Jarra, LIAP, LIAPC, Lapis, MaoG, Migalhas, Tigela, Torrada, maoPinca } from "./coisas-l2";
import { At, CADS, J, JOGOS, P0, Posta, SENTA, TA, TH, TL, W, YS, both, fala, mundo, qY, quica } from "./util-l2";

const LIAB: Def = { ...LIAPC, arm: 1.12 }, K52 = 0.52, LY = 1.1212, LX = (u: number) => BAT.x - 0.155 + 0.143 * u;

// ---------------- 5.1 a: a régua da casa ----------------
const p51a = (c: Ctx): Saida => {
  const { t, tt } = c, cam = camBatente(-0.12), risca = (u: number) => ease("io", cl((u - 1.0) / 0.42));
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.sagaz), { o0: 0, o1: 0, fe: 0, np: -0.18, cp: -0.12 }, both(M.baixo, "punho")]], [0.2, { np: 0.1, cp: 0.1, sh: 0.3 }, 0.06, "out"], [0.3, [{ np: -0.14, cp: -0.14, nk: 0.05, y: 0.05, p0: 0.7, p1: 0.7 }, both(M.cabeca, "pinca")], 0.16, "back"], [0.52, { nk: 0.09, sh: 0.9, sq: 0.05, mv: 0.6, line: 1 }, 0.14, "out"],
      [0.86, [F.sagaz, { o0: 0, o1: 0, nk: 0.08, sh: 0.8, ny: -0.12 }], 0.14], [1.06, { o1: 0, o0: 1, gx: -0.6, gy: 0.7, ms: -0.7, nr: -0.1 }, 0.12], [1.5, [F.alegre, { y: 0, p0: 0, p1: 0, nk: 0, sh: 0, sq: -0.05, m1: [0.62, 0.5, 0.2], h1: "aberta" }], 0.1, "out"], [1.6, { sq: 0 }, 0.1]]);
    const w = W(1.15, kf(u, [[0, -1.3], [0.2, -1.62, "in"]]), 0, K52), j = solve(LIAB, p, w), r = risca(u);
    const tip: V3 = [LX(r), LY, -1.893], g = add3(tip, [0.012, 0.085, 0.055]);
    w.w0 = [mix3(naCabeca(LIAB, j, [-0.56, 0.42, 0.02]), g, sm(0.72, 0.95, u)), win(u, 0.34, 1.52, 0.1)];
    w.w1 = [naCabeca(LIAB, j, [0.56, 0.44, 0.02]), win(u, 0.34, 1.46, 0.08)];
    return { p, w };
  };
  const s = at(tt), j = solve(LIAB, s.p, s.w), h = mundo(j, 0), des = sm(0.8, 0.98, tt), r = risca(tt), tip = mix3(add3(h, [-0.04, 0.05, 0.03]), [LX(r), LY, -1.893], des);
  const cai = (de: number) => 1 - sm(0, 0.09, tt - de), sobe = sm(0.36, 0.66, tt);
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.85, 0.7, -1.6]} r={2} />, foco: [0.95, 0.9, -1.6], faixa: 1.2, boke: 1.8, tremor: tremor(tt, [[0.2, 0.035]]),
    nos: (<><Cozinha t={t} hora="manha" cam={cam.p} mesa={false} novo={r} cadeiras={[[-0.1, -1.1, 0.5]]} /><Gente d={LIAB} at={at} t={tt} t0={0} cam={cam.p} q={640} seed={2} cabeca={<CabeloLia alto={[sobe * cai(0.76), sobe * cai(1.5)]} b={[ring(tt - 0.8, 24, 5) * 0.5, ring(tt - 1.54, 24, 5) * 0.5]} />} />
      <Lapis p={tip} q={qY(sub3(h, tip))} s={1.35} c="#ff5f8f" />{r > 0.02 && r < 0.98 ? <Poeira p={tip} t={(tt * 5) % 1 * 0.3} s={0.02} n={4} c="#ffc2d6" dur={0.3} /> : null}</>) };
};
// ---------------- 5.1 b: cento e doze, de novo ----------------
const p51b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [0.98, 0.98, -0.14], l: [0.95, 0.94, -1.85], fov: 36 };
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.gargalha), { cp: -0.2, np: -0.2, m1: M.alto, h1: "punho", m0: M.quadril, h0: "punho" }]], [0.32, [F.prosa, { cp: -0.1, np: -0.05, gx: -0.8, gy: 0.35, o0: 0.8, o1: 0, m1: [0.5, 0.5, 0.3] }], 0.14], [0.58, [F.espanto, { gx: -0.5, gy: 0.35, mo: 0.12, np: -0.12, m1: [0.5, 0.3, 0.4], h1: "aberta" }], 0.07, "out"],
      [0.86, [F.desconfia, { cp: 0.28, np: 0.02, nk: 0.06, gx: -0.4, gy: 0.4, m1: M.quadril, h1: "punho" }], 0.13, "back"], [1.02, { mv: 0.7, la: 0.5, h0: "aberta" }, 0.12], [1.7, [F.neutro, { cv: 0.4, o0: 1, o1: 1, gx: 0, gy: -0.1, mc: -0.2, mw: 0.3, cp: 0.05, nk: 0, m0: [-0.12, 0.3, 0.66], h0: "aberta" }], 0.14], [1.9, [F.tedio, { mc: -0.6 }], 0.1],
      [2.0, [F.prosa, { mo: 0.45, o0: 0.75, o1: 0.75, a0: -0.3, b1: 0.9, gx: 0.1, np: -0.12, yaw: 0.45, m0: [0.2, 0.42, 0.6], h0: "pinca" }], 0.12, "back"], [2.16, { mo: 0.15, np: 0 }, 0.08], [2.26, { mo: 0.5, np: -0.1 }, 0.08]]);
    const w = W(1.14, -1.46, -0.6, K52), e = win(u, 1.0, 1.68, 0.08); if (e > 0) w.w0 = [[0.8 + 0.022 * Math.sin(u * 32), 1.115, -1.855], e]; return { p, w };
  };
  const ap = kick(tt - 0.58, 20, 8);
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.95, 0.8, -1.6]} r={1.6} />, foco: [1.05, 0.95, -1.5], faixa: 0.9, boke: 2, tremor: [0, ap * 0.004, 0],
    nos: (<><Cozinha t={t} hora="manha" cam={cam.p} mesa={false} novo={1} borrao={sm(1.02, 1.65, tt)} /><Gente d={LIAB} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={2} cabeca={<CabeloLia b={ring(tt + 0.25, 24, 5) * 0.4 + ap * 0.15} />} mao0={tt > 1.06 ? <TM geo={GEO.sph} c="#ff5f8f" mk="soft" p={[0, 0.15, 0]} s={[0.1, 0.09, 0.105]} noOl /> : undefined} /></>) };
};
// ---------------- 5.2 a: a calça ficou curta (a prova contra ela: é ela que puxa) ----------------
const LIAL: Def = { ...LIAPC, leg: 0.48, arm: 0.95 }, CX: V3 = [1.37, 0, -1.4];
const PUXA = (u: number) => kf(u, [[0.34, 0], [0.6, 0.95, "back"], [1.24, 0.9], [1.34, 0.25, "in"], [1.42, 0.25], [1.54, 0.95, "back"]]);
const p52a = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [1.16, 0.68, 0.0], l: [1.16, 0.665, -1.4], fov: 39 }, puxa = PUXA(tt);
  const at: At = (u) => {
    const h = PUXA(u);
    const p = seq(u, [[0, [P(F.determinado), { cp: -0.08, m0: M.quadril, h0: "punho", m1: M.baixo }]], [0.16, [F.forca, { cr: -0.1, ag: 0.1, sq: -0.04 }], 0.06, "out"], [0.34, [F.determinado, { cr: 0.22, cp: 0.12, np: 0.2, ny: 0.35, gy: -0.6, gx: 0.6, h1: "punho" }], 0.12], [0.6, [F.alegre, { cr: 0.1, np: -0.05, ny: 0.1, m0: [-0.3, -0.25, 0.75], h0: "aberta" }], 0.12, "back"],
      [0.8, [F.grito, { np: -0.1, nr: 0.12, o0: 1, o1: 1, gx: 0.5, gy: -0.5 }], 0.1], [0.98, { mo: 0.4, np: 0.02 }, 0.08], [1.08, [F.tedio, { mc: -0.35, nr: 0, ny: 0, np: 0.05, gx: 0, b0: 0.6, b1: 0.6, m0: M.quadril, h0: "punho" }], 0.12], [1.24, { np: 0.2, o0: 0, o1: 0 }, 0.1], [1.4, { o0: 0, o1: 0.4, gx: 0.8, gy: -0.6, np: 0.1 }, 0.08], [1.56, [F.prosa, { np: -0.08, o0: 0.5, o1: 0.5, gx: 0 }], 0.1, "back"]]);
    const w = W(1.02, -1.42, 0.05, K52); w.wf1 = [kf3(u, [[0, [1.14, 0.05, -1.36]], [0.08, [1.28, 0.5, -1.36], "out"], [0.16, [1.345, 0.362, -1.36], "in"]]), 1];
    w.w1 = [[1.25 - h * 0.05, 0.4 + h * 0.045, -1.3], win(u, 0.24, 3, 0.1)]; /* t1: o bico da pantufa para o lado; de frente, o pé na caixa lia como um pote na mão dela */ return { p: { ...p, p1: 0, t1: 1.3 }, w };
  };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[1.1, 0.6, -1.5]} r={1.6} />, foco: [1.1, 0.7, -1.35], faixa: 0.9, boke: 1.9, tremor: tremor(tt, [[0.16, 0.05]]),
    nos: (<><Cozinha t={t} hora="manha" cam={cam.p} mesa={false} novo={1} borrao={1} cadeiras={[[-0.1, -1.1, 0.5]]} /><group position={CX}><Cx s={[0.3, 0.31, 0.26]} c="#ef8a35" p={[0, 0.155, 0]} rd={0.012} />{[0.09, 0.22].map((y) => <Cx key={y} s={[0.27, 0.045, 0.02]} c="#b8561d" p={[0, y, 0.125]} rd={0.008} ol={0.5} />)}</group>
      <Gente d={LIAL} at={at} t={tt} t0={0} cam={cam.p} q={800} seed={2} cabeca={<CabeloLia b={ring(tt - 0.16, 24, 6) * 0.35} />} corpo={(j) => <Canela d={LIAL} j={j} i={1} h={puxa * 0.92} />} />
      <Poeira p={[1.36, 0.315, -1.28]} t={tt - 0.16} s={0.09} n={6} dur={0.45} /></>) };
};
// ---------------- 5.2 b: «só um pouquinho»: a câmera cai do rosto para o vão dos dedos, e ele está embaixo ----------------
const VAO = (u: number) => kf(u, [[0, 0.01], [1.1, 0.01], [1.3, 0.0145, "back"], [1.38, 0.0138], [1.56, 0.0245, "back"], [1.72, 0.0236], [1.8, 0.0207, "out"], [1.88, 0.0214]]);
const p52b = (c: Ctx): Saida => {
  const { t, tt } = c, G: V3 = [-0.355, MESA, 0.07], q = ease("io", cl((tt - 0.18) / 0.4)), l0: V3 = [-0.42, 0.85, -0.82], l1: V3 = [-0.3605, MESA + 0.0135, 0.07], d0 = 1.15, d1 = 0.088;
  const D = d0 * Math.pow(d1 / d0, q), l = mix3(l0, l1, ease("out", q)), cam: Cam = { p: add3(l, [0.02 * D, mix(0.09, -0.09, q) * D, D]), l, fov: 38, near: 0.004 };
  const lia: At = (u) => ({ p: seq(u, [[0, [P(F.fofo, SENTA), { m0: M.peito, h0: "aberta", m1: [0.5, -0.4, 0.6], nr: 0.12, tears: 0, np: 0.04 }]], [0.95, { gy: -0.7, np: 0.22 }, 0.16], [1.36, [F.sorriso, { b0: 0.6, b1: 0.6, gy: -0.7 }], 0.14], [1.7, [F.alegre, { np: 0.12, nr: -0.14 }], 0.12, "back"]]), w: W(-0.42, -0.82, 0, undefined, YS) });
  const at: At = (u) => {
    const x = kf(u, [[0, -0.0185], [0.92, -0.0185], [1.08, -0.0112, "io"], [1.56, -0.0098], [1.7, -0.0005, "io"]]), v = VAO(u);
    const p = seq(u, [[0, [P(F.desconfia, B.cruz), { ny: 0.35, np: 0.02, cp: 0.05, gx: 0.6, gy: 0.2 }]], [0.6, { np: -0.12, gy: 0.4, b1: 0.8 }, 0.12], [0.76, [F.tedio, { nr: 0.12, gx: 0.6, ny: 0 }], 0.12], [0.92, [F.determinado, { ag: 0.35, cp: 0.2, np: -0.1 }, both([0.1, 0.1, 0.7], "aberta")], 0.14], [1.1, [F.forca, { ag: 0.55, cp: 0.25, ...both([0.1, 0.3, 0.8], "aberta") }], 0.08, "out"],
      [1.3, { ag: 0.3, cp: 0.05, np: -0.15 }, 0.18, "out"], [1.38, [F.forcaUm, { ag: 0.42 }], 0.07], [1.56, [F.grito, { ag: 0, cp: -0.05, sq: 0.05 }], 0.16, "out"], [1.72, [F.sagaz, { ag: 0, cp: -0.1, np: -0.06, ...both(M.quadril, "punho") }], 0.1, "out"], [1.8, { sq: -0.09, ag: 0.12 }, 0.06, "out"], [1.88, [F.prosa, { sq: 0, ag: 0.05, nr: 0.08 }], 0.1, "back"]]);
    const w = W(G[0] + x, 0.07, kf(u, [[0, 0.75], [0.92, 0.8], [1.08, 1.05], [1.56, 1.0], [1.7, 0.12, "io"]]), 0.0094, MESA + 0.0006), e = win(u, 1.02, 1.6, 0.05);
    if (e > 0) { w.w0 = [[G[0] - 0.0045, MESA + v + 0.0012, 0.0738], e]; w.w1 = [[G[0] - 0.0045, MESA + v + 0.0012, 0.0662], e]; } return { p, w };
  };
  return { cam, luz: <LuzCozinha hora="manha" alvo={mix3([-0.4, 0.7, -0.7], [-0.36, MESA, 0.07], sm(0.25, 0.5, tt))} r={mix(1.4, 0.24, sm(0.25, 0.5, tt))} />, foco: l, faixa: mix(0.7, 0.07, q), boke: 2.4, ao: mix(0.12, 0.008, q), tremor: [0, (kick(tt - 1.3, 22, 9) + kick(tt - 1.56, 22, 9)) * 0.006, 0],
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADS} traco={0.0014} novo={1} borrao={1} /><Perto k="madeira" p={[-0.36, MESA, 0.06]} /><Traco.Provider value={0.0022}><Posta sem="t" /></Traco.Provider>
      <Gente d={LIAP} at={lia} t={tt} t0={0} cam={cam.p} q={900} seed={2} ol={0.55} /><Migalhas p={[-0.385, MESA, 0.06]} r={0.03} n={7} s={0.0011} />
      {q > 0.25 ? <><MaoG {...maoPinca(G, VAO(tt))} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} />{[1.12, 1.42].map((x) => <Poeira key={x} p={[G[0] - 0.012, MESA + 0.0008, 0.073]} t={tt - x} s={0.0032} n={5} dur={0.35} />)}</> : null}</Traco.Provider>) };
};
// ---------------- 5.3 a: chuva de cereal do tamanho de pneu ----------------
const HX = (u: number) => kf(u, [[0, -0.362], [0.4, -0.288, "lin"], [0.5, -0.279, "out"], [0.68, -0.272], [0.78, -0.256, "in"], [1.12, -0.2, "lin"], [1.38, -0.182, "out"], [1.98, -0.179]]);
/** pneus: [quando bate, x, z, giro, cor] */
const PNEUS: [number, number, number, number, number][] = [[0.12, -0.316, 0.05, 0.4, 0], [0.38, -0.252, 0.088, -0.5, 1], [0.6, -0.196, 0.035, 0.9, 2], [0.75, -0.335, 0.105, 0.2, 3], [1.42, -0.228, 0.02, 0.6, 4], [0.24, -0.27, 0.0, 1.2, 0], [0.92, -0.14, 0.01, 0.3, 1]];
const p53a = (c: Ctx): Saida => {
  const { t, tt } = c, x = HX(tt), l: V3 = [mix(x + 0.014, -0.168, sm(1.1, 1.5, tt)), MESA + 0.0125, 0.07], cam: Cam = { p: add3(l, [0.012, 0.0065, 0.092]), l, fov: 38, near: 0.002 };
  const pula = (u: number) => { const q = (u - 0.8) / 0.32; return q > 0 && q < 1 ? 4 * q * (1 - q) : 0; };
  const at: At = (u) => {
    const X = HX(u), anda0 = u < 0.42 || (u > 0.7 && u < 1.3), v = pula(u);
    const p = seq(u, [[0, [P(F.susto), both([0.7, 0.7, 0.1])]], [0.12, F.panico, 0.08], [0.36, [F.susto, { cp: -0.35, np: -0.3, ag: 0.25, ...both([0.5, 0.2, 0.6]), f1: [0.1, 0.1, 0.55] }], 0.08, "out"], [0.56, [F.forca, { ag: 0.5, cp: 0.35, np: 0.1, gx: 0.6, f1: [0.02, 0, 0], ...both(M.tras, "punho") }], 0.12], [0.78, [F.grito, { ag: 0, cp: -0.1, ...both(M.altoV), f0: [0.12, 0.42, 0.3], f1: [0.12, 0.36, -0.4] }], 0.1, "out"],
      [1.12, [F.forca, { ag: 0.45, f0: [0.02, 0, 0], f1: [0.02, 0, 0], ...both([0.8, 0.1, 0.1]) }], 0.08], [1.24, [F.susto, { ag: 0.1 }], 0.1], [1.42, [F.nervoso, { cp: 0.15, m0: M.peito, m1: M.baixo, h0: "aberta", gx: 0.7, sweat: 1, ny: 0.4 }], 0.14], [1.78, [F.gargalha, { cp: -0.18, np: -0.2, ny: 0, ...both(M.barriga, "aberta") }], 0.12, "back"]]);
    let q = p; if (anda0 && v === 0) { const ph = X * 417, a = cl(win(u, -0.1, 0.42, 0.05) + win(u, 0.68, 0.8, 0.03) + win(u, 1.14, 1.32, 0.05)); q = seq(1, [[0, p]]); q = { ...p, f0: [0.04, Math.max(0, Math.sin(ph)) * 0.42 * a, Math.cos(ph) * 0.62 * a], f1: [0.04, Math.max(0, -Math.sin(ph)) * 0.42 * a, -Math.cos(ph) * 0.62 * a], p0: 0.4 * a, p1: 0.4 * a, bob: 0.05 * Math.abs(Math.sin(ph)) * a, cp: p.cp + 0.28 * a, m0: [0.3, -0.35 + 0.5 * Math.cos(ph), 0.5 * -Math.cos(ph)] as V3, m1: [0.3, -0.35 - 0.5 * Math.cos(ph), 0.5 * Math.cos(ph)] as V3 }; }
    return { p: q, w: W(X, 0.07, kf(u, [[0, 1.35], [0.34, 1.25], [0.46, 0.7], [0.62, 0.9], [0.78, 1.2], [1.3, 1.1], [1.44, 0.55]]), 0.0094, MESA + 0.0006 + v * 0.0165) };
  };
  const bate: [number, number][] = PNEUS.map(([b]) => [b, 0.05]); bate.push([1.0, 0.05]);
  const rola = cl((tt - 0.76) / 0.6), gira = cl((tt - 1.0) / 0.76), deita = Math.pow(1 - gira, 1.4), ang = tt < 1 ? 0 : 24 * (1 - Math.pow(1 - gira, 1.9));
  const qF = new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, 0, 0)); const inc = deita * 1.45, qM = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang)), inc).multiply(qF);
  return { cam, luz: <LuzCozinha hora="manha" alvo={[x + 0.02, MESA, 0.06]} r={0.24} />, foco: [x, MESA + 0.012, 0.07], faixa: 0.06, boke: 2.4, ao: 0.008, tremor: tremor(tt, bate),
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADS} traco={0.0014} semQuintal /><Perto k="madeira" p={[-0.26, MESA, 0.05]} /><Traco.Provider value={0.0022}><Posta sem="t" /></Traco.Provider>
      <Vivo d={LIAP} at={(u) => ({ p: seq(u, [[0, [P(F.esperanca, SENTA), { np: 0.24, gy: -0.6 }]], [0.3, [F.gargalha, { np: 0.1 }], 0.12], [0.8, [F.alegre, { np: 0.22, nr: 0.12 }], 0.14], [1.3, [F.gargalha, { np: 0.08, nr: -0.1 }], 0.12], [1.7, [F.sorriso, { np: 0.2 }], 0.14]]), w: W(-0.5, -0.82, 0, undefined, YS) })} t={tt} t0={0} cam={cam.p} q={256} seed={2} ol={0.5} />
      <Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} />
      {PNEUS.map(([b, X, z, g, k], i) => { const y = quica(tt - b, 0.11, 0.2, 0.42), sp = cl((tt - b) / 0.5), vis = tt > b - 0.24; return vis ? <group key={i} position={[X + sp * 0.006 * Math.cos(g), MESA + 0.0037 + y, z]} rotation={[y * 18 * (g > 0.5 ? 1 : -1), g, y * 25]}><group scale={[1 + kick(tt - b, 24, 12) * 0.1, 1 - kick(tt - b, 24, 12) * 0.25, 1 + kick(tt - b, 24, 12) * 0.1]}><Anel p={[0, 0, 0]} r={[PI / 2, 0, 0]} c={["#f2a33c", "#ff7f5a", "#ffc83a", "#e98a3a", "#ff9db0"][k]} /></group></group> : null; })}
      {PNEUS.map(([b, X, z], i) => <Poeira key={i} p={[X, MESA + 0.001, z + 0.004]} t={tt - b} s={0.0046} n={5} c="#ffe3b0" dur={0.35} />)}
      {tt > 0.7 ? <Anel p={[mix(-0.18, -0.36, rola), MESA + 0.0104, 0.072]} r={[0, 0, rola * 17]} c="#ff9db0" /> : null}
      {tt > 0.82 ? <Anel p={[-0.152, MESA + (tt < 1 ? 0.0104 + quica(tt - 1.0, 0.11, 0.2, 0.3) : mix(0.0036, 0.0104, Math.sin(inc))), 0.074]} q={tt < 1 ? new THREE.Quaternion() : qM} c="#ffc83a" /> : null}
      <Migalhas p={[-0.26, MESA, 0.05]} r={0.05} n={12} s={0.0011} longe={0} /></Traco.Provider>) };
};

void B; void GEO; void TM; void Seg; void Estalo; void Lapis; void len3; void mul3; void rnd; void anda; void Avo; void ({} as GenteP);
export const CENA5A: Plano[] = [{ id: "5.1a", t0: 132.92, f: p51a }, { id: "5.1b", t0: 134.7, f: p51b }, { id: "5.2a", t0: 137.05, f: p52a }, { id: "5.2b", t0: 138.72, f: p52b }, { id: "5.3a", t0: 140.74, f: p53a }];
