// Lote 2 · cena 5, terceira parte: a tigela, a colher, o cachorro, «um dedo» e a boia de cereal (155,14–171,92 s)
import React from "react";
import * as THREE from "three";
import { Def, F, M, P, PoseP, World, seq, viva } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, ring, rnd, sm, win } from "./num";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { GEO, Seg, TM, Traco } from "./malha";
import { Clarao, Estalo, Impacto, Riscos, tremor } from "./efeitos";
import { toonM } from "./malha";
import { Ator, Raio } from "./ator";
import { Cozinha, LuzCozinha, MESA, Perto, camDedo, camJanela } from "./lugar-cozinha";
import { Anel, AnelMordido, Avo, BocaG, COR_ANEL, CabeloLia, Cao, Casinha, Colher, CoroaLeite, FitaCaida, Gente, Jornal, LIAPC, MaoG, Migalhas, Torrada, maoMindinho, naPos } from "./coisas-l2";
import { At, JOGOS, P0, Posta, SENTA, W, YS, both, fala } from "./util-l2";
import { CADV, CHAO } from "./cena05b";

const KH = 0.0094, LEITE = MESA + 0.052, TAX: V3 = [0.45, LEITE, -0.2], AV: [number, number] = [0.47, -0.72];
/** pingos de leite no cabelo (espaço da cabeça) */
const PINGOS = (<>{([[-0.31, 0.43, 0.22, 0.15], [0.13, 0.56, 0.13, 0.13], [0.39, 0.36, 0.22, 0.12], [-0.05, 0.47, 0.37, 0.09], [-0.5, 0.2, 0.18, 0.1]] as number[][]).map(([x, y, z, s], i) => <TM key={i} geo={GEO.sph} c="#ffffff" mk="skin" p={[x, y, z]} s={[s, s * 0.85, s]} ol={0.5} />)}</>);
/** um pingo que cai de `de` (nasce em t = 0, cresce, solta em 0,16 s) */
const Pinga: React.FC<{ de: V3; t: number; ate: number; s?: number }> = ({ de, t, ate, s = 0.0013 }) => { if (t < 0) return null; const u = Math.max(0, t - 0.16), y = de[1] - 0.45 * u * u; return y < ate ? null : <TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[de[0], y, de[2]]} s={[s * cl(t / 0.12), s * cl(t / 0.12) * (1 + u * 3), s * cl(t / 0.12)]} ol={0.35} />; };
/** de férias na boia: deitado no anel, mãos na nuca */
const BOIA: PoseP = { fx: -0.65, f0: [0.08, 0.85, 1.0], f1: [-0.06, 1.0, 0.92], p0: -0.3, p1: -0.3, m0: M.nuca, m1: M.nuca, h0: "aberta", h1: "aberta" };
/** a colher cheia, com o anel boiando no meio */
const Servida: React.FC<{ S: V3; anel?: V3 | null; gira?: V3 }> = ({ S, anel = [0, 0.0022, 0], gira = [0, 0, 0] }) => (<group position={S} rotation={gira}><Colher r={[0, PI, 0]} leite={1} cabo={0.15} />{anel ? <Anel p={anel} r={[PI / 2, 0, 0]} c="#ff8a3c" /> : null}</group>);
/** pulso da avó no cabo da colher */
const noCabo = (S: V3): V3 => [S[0] + 0.178, S[1] - 0.02, S[2] - 0.043];
/** anéis d'água no leite, em volta de quem boia */
const Marola: React.FC<{ p: V3; t: number; r?: number }> = ({ p, t, r = 0.034 }) => (<>{[0, 1, 2].map((i) => { const u = (t * 0.55 + i / 3) % 1, R = mix(0.0125, r, u) * 2; return <mesh key={i} geometry={GEO.torF} position={[p[0], LEITE + 0.0002, p[2]]} rotation={[PI / 2, 0, 0]} scale={[R, R, 0.02 * (1 - u)]} material={toonM("#c3daf8", "skin")} />; })}</>);
/** leite escorrendo da colher: fios que afinam, arrebentam e viram pingo. `u` = s desde que saiu da tigela */
const Escorre: React.FC<{ S: V3; u: number }> = ({ S, u }) => (<>{([[-0.92, 1, 0.55], [-0.16, 0.55, 1], [0.62, 0.8, 0.78]] as V3[]).map(([a, R, C], i) => { const L = 0.075 * C * Math.min(1, u * 6) * (1 - sm(0.25 + 0.16 * i, 0.75 + 0.16 * i, u)), x = S[0] + 0.0245 * Math.sin(a), z = S[2] + 0.0165 * Math.cos(a) + 0.001, y = S[1] - 0.003, on = (g: number) => 0.0009 * Math.sin(g * 7 + u * 15 + i * 2) * g; return u <= 0 ? null : (<React.Fragment key={i}>
  {L > 0.004 ? <>{[0, 1, 2].map((k) => <Seg key={k} a={[x + on(k / 3), y - (L * k) / 3, z]} b={[x + on((k + 1) / 3), y - (L * (k + 1)) / 3, z]} r={R * mix(0.0034, 0.0011, Math.sqrt(k / 3))} r2={R * mix(0.0034, 0.0011, Math.sqrt((k + 1) / 3))} c="#ffffff" mk="skin" ol={0.7} />)}<TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[x + on(1), y - L, z]} s={[0.0044 * R, 0.006 * R, 0.0044 * R]} ol={0.7} /></> : null}
  {[0, 1].map((k) => { const g = (u * 1.9 + rnd(i * 3 + k)) % 1, q = 0.0042 * (1 - sm(1.0, 1.7, u)); return q > 0.0008 ? <TM key={"p" + k} geo={GEO.sphL} c="#ffffff" mk="skin" p={[x, y - L - 0.09 * g * g - 0.004, z]} s={[q * 0.8, q * (1 + g), q * 0.8]} ol={0.7} /> : null; })}</React.Fragment>); })}</>);

// ---------------- 5.8 a: de cipó, por cima da mesa posta ----------------
const CIPO = new THREE.CatmullRomCurve3(([[-0.84, 0.585, 0.1], [-0.42, 0.617, 0.08], [0, 0.612, 0.05], [0.3, 0.65, -0.03], [0.47, 0.74, -0.1]] as V3[]).map((p) => new THREE.Vector3(...p)));
const cipo = (q: number): V3 => { const v = CIPO.getPointAt(cl(q)); return [v.x, v.y, v.z]; };
const p58a = (c: Ctx): Saida => {
  const { t, tt } = c, Q = (u: number) => 1 - (1 - cl(u / 1.15)) ** 1.25, G = cipo(Q(tt)), L = cipo(Q(tt - 0.03)), inc = mix(0.44, -0.3, sm(0.1, 1.15, tt)), esc = 0.02 * sm(0.9, 1.15, tt) ** 1.4;
  const up: V3 = [Math.sin(inc), Math.cos(inc), 0], ri: V3 = [Math.cos(inc), -Math.sin(inc), 0], g = add3(G, up, -esc);
  const cam: Cam = { p: [L[0] - 0.024 + 0.03 * tt, L[1] + 0.001, L[2] + 0.115], l: [L[0] + 0.006, L[1] - 0.0055, L[2]], fov: 36, near: 0.003 };
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.alegre), { fz: inc, mo: 1, np: -0.24, nr: -0.08, f0: [0.15, 0.25, -0.5], f1: [0.1, 0.05, -0.25], p0: 0.6, p1: 0.6, gx: 0.4, gy: 0.4, h0: "punho", h1: "punho" }]], [0.3, [F.gargalha, { np: -0.06, f0: [0.2, 0.4, -0.2], f1: [0.1, 0.5, 0.3] }], 0.16], [0.56, [F.prosa, { np: -0.02, ny: -0.3, gx: -0.4, ms: 0.7, f0: [0.1, 0.3, 0.4], f1: [0.1, 0.15, 0.2] }], 0.12, "back"],
      [0.84, [F.espanto, { np: 0.12, ny: 0.1, gx: 0.4, gy: -0.8, mo: 0.2 }], 0.07, "out"], [0.98, [F.panico, { np: -0.12, gy: 0.3, f0: [0.35, 0.5, 0.3], f1: [0.35, 0.2, -0.3] }], 0.07, "out"]]);
    p.fz = inc; const w: World = naPos(HEROI, p, [g[0], g[1] - 0.0017, g[2] + 0.0055], 0.4, KH); w.w0 = [add3(add3(g, ri, -0.0055), [0, 0, 0.0015]), 1]; w.w1 = [add3(add3(add3(g, ri, 0.0045), up, -0.0005), [0, 0, 0.0015]), 1]; return { p, w };
  };
  const al: At = (u) => ({ p: seq(u, [[0, [P(F.espanto), SENTA, { cp: 0.1, np: 0.1, ny: -0.1, gx: 0, gy: -0.6, mo: 0.1 }, both(M.barriga)]], [0.2, { ny: 0.25, gx: 0.7 }, 0.16], [0.42, [F.alegre, { ny: 0.7, gx: 1, np: 0.02, mo: 0.5 }], 0.2]]), w: W(-0.5, -0.82, 0, undefined, YS) });
  const av: At = () => ({ p: P0(F.tedio, { cp: 0.16, np: 0.18, ny: -0.1, gy: -0.6, m0: M.segura, m1: M.segura }), w: { ...W(...AV), w0: [[0.25, MESA + 0.16, -0.42], 1], w1: [[0.66, MESA + 0.16, -0.42], 1] } });
  const bal = 0.004 * Math.sin(tt * 24);
  return { cam, luz: <LuzCozinha hora="manha" alvo={[g[0], MESA + 0.05, -0.05]} r={0.34} />, foco: g, faixa: 0.07, boke: 2.4, ao: 0.008, borra: { dir: [0.011 * win(tt, 0.05, 0.8, 0.12), 0] },
    dom: <Riscos t={t} tipo="lado" op={0.3 * win(tt, 0.02, 0.78, 0.1)} dir={-1} n={22} />,
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.003} /><Traco.Provider value={0.0024}><Posta leite={[0.046, 0.045, 0.05]} aneis={[8, 14, 12]} t={tt} /><Colher p={[0.46, MESA + 0.035, -0.2]} r={[0, PI, -0.5]} /></Traco.Provider><Perto k="madeira" p={[G[0], MESA, 0.06]} L={0.4} />
      <Traco.Provider value={0.004}><Gente d={LIAPC} at={al} t={tt} t0={0} cam={cam.p} q={400} seed={2} cabeca={<CabeloLia />} /><Avo at={av} t={tt} t0={0} cam={cam.p} q={256} seed={4} /><Jornal p={[0.45, MESA + 0.2, -0.4]} r={[-0.12, 0, 0]} /></Traco.Provider>
      <FitaCaida pts={[add3(add3(G, up, 0.13), ri, 0.012), add3(add3(G, up, 0.055), ri, 0.002), add3(G, up, 0.012), add3(add3(G, up, -0.012), ri, -0.002), add3(add3(G, up, -0.028), ri, -0.007 + bal)]} cam={cam.p} larg={0.014} />
      <Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} /></Traco.Provider>) };
};
// ---------------- 5.8 b1: o cabo da colher é um escorregador, e o fim é leite ----------------
const p58b1 = (c: Ctx): Saida => {
  const { t, tt } = c;
  const on = (u: number): V3 => kf3(u, [[0, [0.594, MESA + 0.19, -0.2]], [0.16, [0.585, MESA + 0.1165, -0.2], "in"], [0.24, [0.58, MESA + 0.114, -0.2]], [0.56, [0.5, MESA + 0.068, -0.2], "in"], [0.65, [0.455, MESA + 0.05, -0.198], "lin"], [0.7, [0.45, MESA + 0.024, -0.198]]]);
  const L = on(Math.max(0, tt - 0.05)), Ly = cl(L[1] + 0.006, MESA + 0.058, MESA + 0.122), cam: Cam = { p: [mix(0.5, L[0], 0.75) - 0.014, Ly + 0.05, -0.018], l: [L[0] - 0.012, Ly, -0.2], fov: 32, near: 0.004 };
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.susto), CHAO, both(M.altoV), { np: -0.2, cp: -0.1 }]], [0.17, [F.dor, { sq: -0.2, np: 0.16, cp: 0.1 }, both(M.aviao)], 0.04, "out"], [0.28, [F.alegre, { sq: 0.05, np: -0.1, ny: 0.55, mo: 1, cp: -0.24 }, both(M.altoV)], 0.08, "back"], [0.52, [F.susto, { np: 0.04, ny: 0.3, gy: -0.7, cp: 0.05 }], 0.06, "out"]]);
    const o = on(u); return { p, w: W(o[0], o[2], -0.95, KH, o[1] + 0.002 - 0.47 * KH) };
  };
  const av: At = (u) => ({ p: P0(F.tedio, { cp: 0.16, np: 0.18, ny: 0.05, gy: -0.6 }), w: { ...W(...AV), w0: [[0.25, MESA + 0.16, -0.42], 1], w1: [[0.66, MESA + 0.16, -0.42], 1] } });
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.5, MESA + 0.05, -0.2]} r={0.24} />, foco: [0.52, MESA + 0.07, -0.2], faixa: 0.12, boke: 2.2, ao: 0.012, tremor: tremor(tt, [[0.16, 0.03], [0.63, 0.04]]),
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.003} /><Traco.Provider value={0.0022}><Posta leite={[0.046, 0.045, 0.052]} aneis={[8, 14, 11]} t={tt} ondasA={[tt - 0.63, tt - 0.76]} /></Traco.Provider><Perto k="madeira" p={[0.5, MESA, 0]} />
      <Traco.Provider value={0.0036}><Avo at={av} t={tt} t0={0} cam={cam.p} q={256} seed={4} /><Jornal p={[0.45, MESA + 0.215, -0.4]} r={[-0.12, 0, 0]} vira={sm(0.1, 0.6, tt)} /></Traco.Provider>
      <Colher p={[0.46, MESA + 0.035, -0.2]} r={[0, PI, -0.5 + 0.09 * ring(tt - 0.16, 34, 8)]} />
      {tt < 0.67 ? <Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={640} seed={1} /> : null}<CoroaLeite p={[0.453, LEITE, -0.198]} u={(tt - 0.62) / 0.34} s={0.021} /></Traco.Provider>) };
};
// ---------------- 5.8 b2: três notas graves e uma barbatana ----------------
const FUNDO_B = [[-0.045, -0.03], [0.035, -0.045], [-0.01, -0.054], [0.052, -0.014], [-0.054, 0.012], [0.02, -0.056]];
const p58b2 = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [0.453, LEITE + 0.0074, -0.15], l: [0.4515, LEITE + 0.0096, -0.21], fov: 36, near: 0.002 };
  const o = (u: number): V3 => kf3(u, [[0, [-0.034, 0, -0.036]], [0.4, [-0.012, 0, -0.022], "io"], [0.68, [0.002, 0, -0.004], "in"], [0.74, [0.0, 0, -0.006]]]), q = o(tt), v = o(tt + 0.04), dir = Math.atan2(-(v[2] - q[2]) || 0, v[0] - q[0] || 1e-6), F0: V3 = [TAX[0] + q[0], LEITE, TAX[2] + q[2]];
  const bate = ring(tt - 0.69, 24, 6), A: V3 = [TAX[0] + 0.0125 + 0.004 * sm(0.69, 0.76, tt) - 0.003 * sm(0.8, 0.9, tt), LEITE + 0.0014, TAX[2] - 0.001], sobe = ease("back", sm(0.72, 0.84, tt));
  const at: At = (u) => { const p = seq(u, [[0, [P(F.neutro), { ny: 0.1 }]], [0.74, [F.determinado, { o0: 1, o1: 1, gx: 0.5, gy: 0.1, np: -0.05 }], 0.05], [0.86, [F.sagaz, { gx: 0, gy: 0 }], 0.06]]); const w = W(TAX[0] - 0.0005, TAX[2] - 0.006, 0.15, KH, LEITE - 0.0232 + 0.0098 * sobe); w.w1 = [[A[0] - 0.0045, LEITE + mix(-0.006, 0.0046, sm(0.76, 0.84, u)), A[2] + 0.0035], 1]; return { p, w }; };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.45, LEITE, -0.2]} r={0.14} />, foco: [0.452, LEITE, -0.2], faixa: 0.035, boke: 2.4, ao: 0.005,
    nos: (<Traco.Provider value={0.0009}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.003} /><Traco.Provider value={0.0016}><Posta sem="cj" leite={[0.046, 0.045, 0.052]} aneis={[8, 14, 0]} t={tt} /></Traco.Provider>
      {FUNDO_B.map(([x, z], i) => <Anel key={i} p={[TAX[0] + x, LEITE + 0.0012 + 0.0004 * Math.sin(t * 3 + i * 2), TAX[2] + z]} r={[PI / 2 + (rnd(i) - 0.5) * 0.4, (rnd(i + 3) - 0.5) * 0.4, 0]} c={COR_ANEL[i % 5]} />)}
      <Anel p={A} r={[PI / 2 + 0.16 * bate, 0.2 * bate - 0.28 * sm(0.8, 0.88, tt), 0]} c="#ff8a3c" />
      {tt < 0.86 ? <Raio p={[F0[0], LEITE - 0.0008 - 0.01 * sm(0.72, 0.8, tt), F0[2]]} r={[0, 0.5 * dir, -0.12]} s={0.022} c="#2b2764" /> : null}
      <Marola p={[A[0], 0, A[2]]} t={t} r={0.03} />
      {tt < 0.74 ? [-1, 1].map((k) => { const a = dir + PI + k * 0.42, n = 0.016 * sm(0, 0.15, tt); return <Seg key={k} a={[F0[0], LEITE + 0.0002, F0[2]]} b={[F0[0] + Math.cos(a) * n, LEITE + 0.0002, F0[2] - Math.sin(a) * n]} r={0.0007} r2={0.0002} c="#a9c9f5" noOl mk="skin" />; }) : null}
      {tt > 0.7 ? <Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} cabeca={PINGOS} /> : null}</Traco.Provider>) };
};
// ---------------- 5.9 a: férias no leite, e uma sombra prateada por baixo ----------------
const p59a = (c: Ctx): Saida => {
  const { t, tt } = c, b = 0.0006 * Math.sin(t * 3.2), O: V3 = [0.44 + 0.003 * Math.sin(t * 1.1), LEITE + 0.0024 + b, -0.198], cam: Cam = { p: [0.446, MESA + 0.1, -0.12], l: [0.44, MESA + 0.0575, -0.2], fov: mix(31, 29, sm(0, 1.1, tt)), near: 0.003 };
  const at: At = (u) => { const p = seq(u, [[0, [P(F.sorriso), BOIA, { np: 0.12, o0: 0, o1: 0, ms: 0.3 }]], [0.3, { nr: 0.12, f1: [-0.06, 1.12, 0.86] }, 0.16], [0.5, { nr: -0.1, f1: [-0.06, 1.0, 0.92], mo: 0.25 }, 0.16], [0.72, { nr: 0.1, f1: [-0.06, 1.12, 0.86], mo: 0 }, 0.16], [0.92, { nr: -0.08, f1: [-0.06, 1.0, 0.92] }, 0.16]]); return { p, w: W(O[0], O[2] + 0.0004, 0.12 + 0.1 * Math.sin(t * 0.9), KH, O[1] - 0.001 - 0.47 * KH) }; };
  const s = sm(0.62, 1.14, tt);
  return { cam, luz: <LuzCozinha hora="manha" alvo={O} r={0.16} />, foco: O, faixa: 0.05, boke: 2.4, ao: 0.006,
    nos: (<Traco.Provider value={0.0009}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.003} /><Traco.Provider value={0.0016}><Posta sem="cj" leite={[0.046, 0.045, 0.052]} aneis={[8, 14, 0]} t={tt} /></Traco.Provider>
      {FUNDO_B.concat([[0.042, 0.026], [-0.03, 0.044]]).map(([x, z], i) => <Anel key={i} p={[TAX[0] + x, LEITE + 0.0012 + 0.0004 * Math.sin(t * 3 + i * 2), TAX[2] + z]} r={[PI / 2 + (rnd(i) - 0.5) * 0.4, (rnd(i + 3) - 0.5) * 0.4, 0]} c={COR_ANEL[i % 5]} />)}
      <mesh geometry={GEO.cyl} position={[O[0], LEITE + 0.0004, O[2] + 0.001]} scale={[0.06 * s, 0.0002, 0.043 * s]}><meshBasicMaterial color="#8fa6cf" transparent opacity={0.62 * s} depthWrite={false} /></mesh>
      <Marola p={[O[0], 0, O[2]]} t={t} /><Anel p={O} r={[PI / 2, 0.04 * Math.sin(t * 2.6), 0]} c="#ff8a3c" /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} cabeca={PINGOS} /></Traco.Provider>) };
};
// ---------------- 5.9 b: a colher sobe como um navio, e a boca entra por cima ----------------
const SOBE = (u: number): V3 => kf3(u, [[0, [0.447, MESA + 0.038, -0.2]], [0.22, [0.447, MESA + 0.056, -0.2], "io"], [1.55, [0.45, 0.8, -0.395], "io"], [2, [0.45, 0.818, -0.41], "lin"]]);
const p59b = (c: Ctx): Saida => {
  const { t, tt } = c, S = SOBE(tt), Sc = SOBE(tt - 0.04), des = sm(0.12, 1.3, tt), cam: Cam = { p: add3(Sc, [0.012, mix(0.085, 0.01, des), mix(0.125, 0.16, des)]), l: add3(Sc, [0, mix(0.01, 0.021, des), 0]), fov: mix(38, 48, des), near: 0.004 }, O: V3 = [S[0], Math.max(S[1] + 0.0022, LEITE + 0.0012), S[2]];
  const at: At = (u) => {
    const ace = Math.floor(Math.max(0, u - 1.2) / 0.1) % 2, p = seq(u, [[0, [P(F.sorriso), BOIA, { np: 0.12, o0: 0, o1: 0, ms: 0.3 }]], [0.3, { nr: 0.1, np: 0.06 }, 0.14], [0.56, [F.desconfia, { o0: 0.1, o1: 1, gx: 0.4, gy: 0.5, np: 0.1 }], 0.08], [0.78, [F.espanto, { fx: -0.2, np: 0.05, ny: 0.35, gx: 0.6, gy: -0.7, m0: [0.7, -0.6, -0.1], m1: [0.7, -0.6, -0.1] }], 0.1, "back"], [0.98, [F.susto, { ny: 0.5, np: 0.25 }], 0.06, "out"],
      [1.16, [F.panico, { fx: 0, f0: [0, 0, 0], f1: [0, 0, 0], p0: 0, p1: 0, ny: 0.1, np: -0.1, ag: 0.05 }, both(M.altoV)], 0.1, "back"], [1.32, [F.grito, { ny: -0.1, np: -0.16 }], 0.08], [1.72, [F.susto, { ny: -0.55, np: -0.2 }], 0.07, "out"]]);
    if (u > 1.24) { p.m0 = ace ? [0.25, 0.95, 0.1] : [0.85, 0.5, 0.1]; p.m1 = ace ? [0.85, 0.5, 0.1] : [0.25, 0.95, 0.1]; }
    return { p, w: W(O[0], O[2] + 0.0004, 0.1, KH, mix(O[1] - 0.001 - 0.47 * KH, S[1] - 0.0004, sm(1.08, 1.2, u))) };
  };
  const av: At = (u) => { const p = seq(u, [[0, [P(F.tedio), { cp: 0.12, np: 0.1, ny: -0.34, gx: -0.8, gy: -0.2 }]], [0.86, { mo: 0.12, np: 0.02 }, 0.2], [1.5, { mo: 1.1, mw: 0.92, np: 0.02, ny: -0.03 }, 0.5, "io"]]), w = W(0.452, -0.72); w.w0 = [[0.02, 0.74, -0.42], 1]; w.w1 = [noCabo(S), sm(0, 0.12, u)]; p.h1 = "punho"; return { p, w }; };
  return { cam, luz: <LuzCozinha hora="manha" alvo={S} r={0.3} />, foco: O, faixa: 0.07, boke: 2.3, ao: 0.01, tremor: tremor(tt, [[0.1, 0.02]]),
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.004} /><Traco.Provider value={0.0022}><Posta leite={[0.046, 0.045, 0.05]} aneis={[8, 14, 11]} t={tt} ondasA={[tt - 0.1, tt - 0.34, tt - 0.6]} /></Traco.Provider>
      <Traco.Provider value={0.0036}><Avo at={av} t={tt} t0={0} cam={cam.p} q={1024} seed={4} ol={0.3} /><Jornal p={[0.1, 0.84, -0.47]} r={[0, 0.5, 0]} s={0.9} /></Traco.Provider>
      <Servida S={S} anel={null} /><Anel p={O} r={[PI / 2, 0, 0]} c="#ff8a3c" />{tt < 0.3 ? <Marola p={[O[0], 0, O[2]]} t={t} /> : null}<Escorre S={S} u={tt - 0.3} />
      <Pinga de={[S[0] - 0.012, S[1] - 0.012, S[2] + 0.015]} t={tt - 1.42} ate={S[1] - 0.1} s={0.003} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} cabeca={PINGOS} /></Traco.Provider>) };
};
// ---------------- 5.10 a: na janela, o focinho e o vidro embaçando ----------------
const p510a = (c: Ctx): Saida => {
  const { t, tt } = c, cam = camJanela(), viu = sm(1.02, 1.14, tt), boc = win(tt, 0.3, 0.82, 0.16);
  const al: At = (u) => ({ p: seq(u, [[0, [P(F.neutro), SENTA, { cp: 0.06, np: 0.02 }, both(M.barriga)]], [0.16, { np: 0.14, nr: 0.05 }, 0.12], [0.34, { np: 0, nr: -0.04 }, 0.12], [0.52, { np: 0.14, nr: 0.05 }, 0.12], [0.7, { np: 0.02, nr: 0 }, 0.12], [1.4, { ny: -0.25 }, 0.2]]), w: W(-0.5, -0.82, PI - 0.7, undefined, YS) });
  return { cam, luz: <LuzCozinha hora="manha" alvo={[-0.7, 1, -1.6]} r={2.2} />, foco: [-0.75, 1.4, -2.2], faixa: 1, boke: 1.9,
    nos: (<><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} embaca={mix(0.34 + 0.3 * Math.abs(Math.sin(tt * 3.1)), 0.24, viu)} />
      <Cao p={[-0.75, 0.02 * Math.sin(tt * 3.1) * (1 - viu) + 0.05 * viu + 0.04 * sm(1.7, 1.94, tt), -2.95]} s={0.92} t={t} boca={mix(0.2 + 0.1 * Math.sin(tt * 6.2) + 0.7 * boc, 0, viu)} olho={mix(0.45 - 0.42 * boc, 1.12, viu)} sobr={mix(-0.2, 0.5, sm(1.4, 1.6, tt)) } olhar={[mix(-0.2, 0.6, viu), mix(0, -0.8, viu)]} orelha={viu + ring(tt - 1.05, 20, 5) * 0.3} cab={[mix(0.04, -0.06, viu) - 0.26 * boc - 0.1 * sm(1.62, 1.9, tt), 0.12 * viu, -0.14 * (1 - viu) + 0.16 * win(tt, 1.2, 1.62, 0.1)]} rabo={1 - viu} sus={0.5 * sm(1.62, 1.9, tt)} />
      <Gente d={LIAPC} at={al} t={tt} t0={0} cam={cam.p} q={256} seed={2} cabeca={<CabeloLia />} /></>) };
};
// ---------------- 5.10 b: o latido, de fora ----------------
const LAT = [0.18, 0.52];
const p510b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-4.3, 1.35, -4.3], l: [-0.6, 1.14, -2.9], fov: 34 }, b = Math.max(...LAT.map((a) => win(tt, a, a + 0.17, 0.035))), enche = Math.max(...LAT.map((a) => win(tt, a - 0.12, a - 0.01, 0.05))), tr = LAT.reduce((s, a) => s + ring(tt - a, 70, 9), 0);
  return { cam, luz: <LuzCozinha hora="manha" alvo={[-0.8, 0.8, -3]} r={3} dir={[-0.8, 0.95, -0.7]} />, foco: [-0.75, 1.2, -2.9], faixa: 2, boke: 1.4, tremor: tremor(tt, LAT.map((a) => [a, 0.09])),
    nos: (<><Cozinha t={t} hora="manha" cam={[-3.3, 1.35, -5.2]} fora treme={0.014 * tr} /><Casinha p={[1.9, 0, -3.4]} ry={PI - 0.9} />
      <Cao p={[-0.75, 0.09 * b, -2.95 - 0.05 * enche]} s={0.92} t={t} boca={b} olho={1.1 - 0.5 * b} sobr={1} orelha={0.4 + 0.9 * b} cab={[0.16 * enche - 0.28 * b, 0, 0]} rabo={0.4} sus={enche - 0.4 * b} />
      {LAT.map((a) => <Estalo key={a} p={[-0.8, 1.62, -2.95]} t={tt - a} s={1.5} cam={cam.p} c="#fff3c4" dur={0.24} o={3} tras />)}</>) };
};
// ---------------- 5.10 c: ninguém entende, e a colher continua vindo ----------------
const p510c = (c: Ctx): Saida => {
  const { t, tt } = c, tr = LAT.reduce((s, a) => s + ring(tt - a, 46, 5), 0), S: V3 = [0.45 + 0.003 * tr, 0.818 + 0.0025 * ring(tt - 0.02, 40, 5), -0.412 - 0.012 * sm(0.55, 0.96, tt)], cam: Cam = { p: [0.522, 0.85, -0.232], l: [0.337, 0.862, -0.468], fov: 50, near: 0.004 };
  const at: At = (u) => { const p = seq(u, [[0, [P(F.susto), { ag: 0.3, np: 0, ny: 0.2 }, both(M.aviao)]], [0.18, { ag: 0.05, cr: 0.2 }, 0.1], [0.34, { cr: -0.18 }, 0.1], [0.5, [F.esperanca, { cr: 0, ny: -0.5, gx: -0.8, gy: 0.3, np: -0.1 }, both(M.peito)], 0.12], [0.74, [F.panico, { ny: 0.55, gx: 0.8, np: 0 }, both(M.cara)], 0.07, "out"]]); return { p, w: W(S[0], S[2] + 0.0004, 0.6, KH, S[1] - 0.0004) }; };
  const av: At = (u) => { const p = seq(u, [[0, [P(F.tedio), { ny: -0.24, mo: 0.7, mw: 0.6, gx: -0.4 }]], [0.1, [F.bravo, { ny: -0.8, mo: 0.5, mw: 0.6, mc: 0, gx: -1, gy: 0.2, np: -0.04, o0: 0.7, o1: 0.7 }], 0.12, "back"], [0.62, [F.tedio, { ny: -0.55, mo: 0.75, mw: 0.62, gx: -0.8 }], 0.2, "io"]]); const w = W(...AV); w.w0 = [[0.3, 0.6, -0.5], 1]; w.w1 = [noCabo(S), 1]; p.h1 = "punho"; return { p, w }; };
  const al: At = (u) => { const p = seq(u, [[0, [P(F.susto), SENTA, { sh: 0.5, np: 0.1 }]], [0.1, [F.forca, { o0: 0, o1: 0, np: 0.16, sh: 0.7 }], 0.08], [0.6, [F.bravo, { np: 0, ny: -0.5, mo: 0.4, sh: 0.2 }], 0.14]]), w = W(-0.5, -0.82, 0.35, undefined, YS), s = 1 - sm(0.56, 0.7, u); w.w0 = [[-0.74, 0.86, -0.72], s]; w.w1 = [[-0.27, 0.86, -0.72], s]; return { p, w }; };
  return { cam, luz: <LuzCozinha hora="manha" alvo={S} r={0.34} />, foco: S, faixa: 0.12, boke: 2.1, ao: 0.012,
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.004} treme={0.006 * tr} /><Traco.Provider value={0.0036}><Avo at={av} t={tt} t0={0} cam={cam.p} q={1024} seed={4} ol={0.35} /><Gente d={LIAPC} at={al} t={tt} t0={0} cam={cam.p} q={400} seed={2} ol={0.6} cabeca={<CabeloLia b={tr * 0.25} />} /></Traco.Provider>
      <Servida S={S} gira={[0, 0, 0.05 * tr]} />{[0, 1, 2].map((i) => <Pinga key={i} de={[S[0] - 0.016 + 0.014 * i, S[1] - 0.014, S[2] + 0.014]} t={tt - 0.06 - i * 0.2} ate={S[1] - 0.12} s={0.003} />)}<Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} cabeca={PINGOS} /></Traco.Provider>) };
};
// ---------------- 5.11 a: um dedo ----------------
const CDEDO: V3 = [0.45, 0.82, -0.4];
const p511a = (c: Ctx): Saida => {
  const { t, tt } = c, C = CDEDO, cam = camDedo(C, 0.058), puxa = win(tt, 0.46, 0.97, 0.09), sopra = win(tt, 1.16, 1.56, 0.08), en = 0.03 * (1 - ease("out", sm(0, 0.36, tt))), S: V3 = [C[0] + 0.034 + en, C[1] - 0.021 + 0.0008 * ring(tt - 0.34, 30, 6), C[2]], dx = -0.0062 * sm(0.5, 0.95, tt) + 0.0052 * sm(1.18, 1.5, tt);
  const at: At = (u) => {
    const p = seq(u, [[0, [P(F.susto), { ny: 0.35, np: -0.06, ag: 0.12 }, both(M.aviao)]], [0.34, [F.espanto, { np: -0.12, mo: 0.06, gy: 0.4, ny: 0.2, o0: 1.1, o1: 1.1 }, both(M.peito)], 0.09], [0.5, [F.forca, { fx: -0.34, ag: 0.2, ny: 0.45, np: 0.1, f0: [0.1, 0, 0.35], f1: [0.05, 0, 0.12], m0: [0.3, 0.1, -0.7], m1: [0.3, 0.1, -0.7], h0: "aberta", h1: "aberta" }], 0.1, "back"], [0.74, [F.panico, { fx: -0.42 }], 0.08],
      [1.0, [F.susto, { fx: -0.1, ag: 0.05, np: -0.1, ny: 0.3, gy: 0.4, m0: M.baixo, m1: M.baixo }], 0.08, "back"], [1.18, [F.forca, { fx: 0.2, o0: 0, o1: 0, np: 0.22, ny: 0.35, ag: 0.15, m0: M.cara, m1: M.cara }], 0.07, "out"], [1.5, [F.tonto, { fx: 0, np: 0, ny: 0.35, ag: 0.05, m0: M.baixo, m1: M.baixo }], 0.1]]);
    return { p, w: W(S[0] - 0.0075 + dx, S[2] + 0.001, -0.85, KH, S[1] + 0.0046) };
  };
  const a = at(tt), abre = kf(tt, [[0, 0.62], [0.42, 0.62], [0.6, 1, "back"], [1.02, 1], [1.2, 0.55, "io"], [1.56, 0.62], [1.75, 0.7]]);
  return { cam, luz: <LuzCozinha hora="manha" alvo={C} r={0.12} />, foco: [S[0] - 0.006, S[1] + 0.014, S[2]], faixa: 0.05, boke: 2.1, ao: 0.006, tremor: [0.02 * puxa * Math.sin(tt * 88), 0.02 * puxa * Math.cos(tt * 71), 0],
    nos: (<Traco.Provider value={0.0009}>{puxa > 0.02 ? <Impacto k="frio" at={cam.l} cam={cam.p} fov={cam.fov} t={t} op={puxa} /> : null}<Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.004} /><BocaG p={[C[0] - 0.0245, C[1] + 0.002, C[2]]} ry={0.95} abre={abre} /><Servida S={S} />
      {puxa + sopra > 0.02 ? Array.from({ length: 9 }, (_, i) => { const d = puxa > sopra ? 1 : -1, u = (tt * 3.4 + rnd(i * 3.1)) % 1, f = d > 0 ? u : 1 - u, y0 = (i % 2 ? 1 : -1) * (0.013 + 0.012 * rnd(i + 5)), X = (g: number): V3 => [C[0] + mix(0.05, -0.02, g), C[1] + 0.002 + y0 * (1 - 0.75 * g), C[2] - 0.004 - 0.008 * rnd(i + 9) * (1 - g)]; return <Seg key={i} a={X(f)} b={X(cl(f + 0.16))} r={0.00045 * Math.sin(PI * u) * Math.max(puxa, sopra)} c="#ffffff" mk="skin" noOl />; }) : null}
      {[0, 1, 2].map((i) => { const u = cl((tt - 0.56 - i * 0.1) / 0.24); return u > 0 && u < 1 ? <TM key={i} geo={GEO.sphL} c="#ffffff" mk="skin" p={[mix(S[0] - 0.012, C[0] - 0.024, u * u), S[1] + 0.017 + 0.005 * i + 0.004 * Math.sin(PI * u), C[2] + 0.002]} s={[0.0022, 0.0014, 0.0014]} ol={0.6} /> : null; })}
      <Pinga de={[S[0] - 0.02, S[1] - 0.004, S[2] + 0.012]} t={tt - 1.3} ate={S[1] - 0.05} s={0.0022} />
      <Ator d={HEROI} p={viva(a.p, tt, 1, 1)} w={a.w} t={t} cam={cam.p} q={900} sec={[-0.95 * puxa + 0.95 * sopra, 0]} cabeca={PINGOS} /></Traco.Provider>) };
};
// ---------------- 5.11 b: ela procura, fica vesga e acha ----------------
const p511b = (c: Ctx): Saida => {
  const { t, tt } = c, S: V3 = [0.452, 0.802 - 0.004 * sm(0.3, 0.5, tt), -0.385], cam: Cam = { p: [0.452, 0.866, -0.09], l: [0.452, 0.9, -0.47], fov: 46, near: 0.004 };
  const av: At = (u) => { const p = seq(u, [[0, [P(F.espanto), { mo: 0.5, mw: 0.5, np: 0.04, gx: 0, gy: 0.2 }]], [0.2, { gy: -0.8, np: 0.08, mo: 0.4 }, 0.08], [0.34, [F.vesgo, { np: 0.12, mo: 0.2, mw: 0.35, gy: -0.9 }], 0.09, "back"], [0.66, [F.espanto, { np: 0.1, gy: -0.9, gx: 0, mo: 0.02, b0: 1.1, b1: 1.1 }], 0.08], [0.88, [F.sorriso, { np: 0.1, gy: -0.8, o0: 0.8, o1: 0.8, b0: 0.5, b1: 0.5 }], 0.12, "back"]]); const w = W(0.452, -0.72); w.w1 = [noCabo(S), 1]; w.w0 = [[0.2, 0.62, -0.5], 1]; p.h1 = "punho"; return { p, w }; };
  const at: At = (u) => { const p = seq(u, [[0, [P(F.susto), { np: -0.1, ag: 0.2, sh: 0.5, ny: 0.1 }, both(M.cara)]], [0.4, [F.nervoso, { ny: -0.1, sh: 0.5 }], 0.1], [0.72, [F.alegre, { ag: 0, sh: 0, np: -0.05, ny: 0.1, m0: M.quadril, h0: "punho", m1: M.altoV, h1: "aberta" }], 0.1, "back"], [0.84, { m1: M.aceno }, 0.08], [0.94, { m1: M.altoV }, 0.08], [1.04, { m1: M.aceno }, 0.08], [1.14, { m1: M.altoV }, 0.08]]); return { p, w: W(S[0] - 0.004, S[2] + 0.002, 0.1, KH, S[1] + 0.0046) }; };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.45, 0.85, -0.45]} r={0.5} />, foco: [0.452, 0.85, -0.42], faixa: 0.3, boke: 1.6, ao: 0.014,
    nos: (<Traco.Provider value={0.0014}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.004} /><Traco.Provider value={0.0036}><Avo at={av} t={tt} t0={0} cam={cam.p} q={1200} seed={4} ol={0.45} oculos={0.85 * ease("io", sm(0.46, 0.62, tt))} /></Traco.Provider><Servida S={S} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={400} seed={1} cabeca={PINGOS} /></Traco.Provider>) };
};
// ---------------- 5.12: "come, que cresce" ----------------
const p512 = (c: Ctx): Saida => {
  const { t, tt } = c, hx = 0.196, hz = 0.14, cam: Cam = { p: [0.222, MESA + 0.0065, 0.236], l: [0.222, MESA + 0.0065 + 0.29, 0.236 - 1], fov: 42, near: 0.003 };
  const ax = kf(tt, [[0.12, hx + 0.06], [0.56, hx + 0.0125, "io"], [1.37, hx + 0.0122]]), sai = sm(0.72, 1.0, tt), dedo: V3 = [ax + 0.0118 + 0.09 * sai, MESA + 0.0125 + 0.03 * sai, hz - 0.002];
  const av: At = (u) => { const p = seq(u, [[0, [P(F.tedio), { cp: 0.34, np: 0.34, ny: -0.14, gx: -0.2, gy: -0.8 }]], [0.3, { b1: 0.9, np: 0.3 }, 0.12], [0.62, [F.bravo, { mo: 0, gx: -0.2, gy: -0.8, np: 0.38, a0: -0.4, a1: -0.4 }], 0.12], [1.08, [F.sorriso, { ms: 0.4, gx: -0.2, gy: -0.8, np: 0.34, o0: 0.7, o1: 0.7 }], 0.14]]); const w = W(0.32, -0.72); w.w0 = [[0.02, MESA + 0.03, -0.42], 1]; return { p, w }; };
  const at: At = (u) => { const p = seq(u, [[0, [P(F.tonto), { cr: 0.14, np: 0.05 }, both(M.baixo)]], [0.24, { cr: -0.1 }, 0.14], [0.42, [F.espanto, { cr: 0, ny: 0.5, gx: 0.8, gy: -0.2, mo: 0.08 }], 0.09], [0.6, { cp: -0.1, np: -0.06 }, 0.06], [0.76, [F.determinado, { ny: 0.1, np: -0.18, cp: -0.14, sh: 0.2, m1: [0.5, 0.75, 0.3], h1: "aberta", w1: 0.6 }], 0.1, "back"], [1.12, [F.alegre, { ny: 0.45, np: 0.05, cp: 0, cr: -0.1, sh: 0.1 }], 0.1, "back"]]), w = W(hx, hz, 0.12, KH, MESA + 0.0006); w.w1 = [[ax - 0.0052, MESA + 0.0152, hz + 0.0028], sm(1.08, 1.18, u)]; w.w0 = [[ax - 0.0072, MESA + 0.0086, hz + 0.004], sm(1.1, 1.2, u)]; return { p, w }; };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.21, MESA + 0.01, 0.12]} r={0.3} />, foco: tt < 1.02 ? [0.26, 0.8, -0.4] : [hx, MESA + 0.014, hz], faixa: tt < 1.02 ? 1.1 : 0.4, boke: 1.6, ao: 0.012,
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.004} /><Perto k="madeira" p={[0.21, MESA, 0.12]} /><Traco.Provider value={0.0024}><Posta sem="jc" leite={[0.046, 0.045, 0.05]} aneis={[8, 14, 11]} t={tt} /></Traco.Provider>
      <Traco.Provider value={0.0042}><Avo {...fala(av, c, [167.9, 169.05])} cam={cam.p} q={1024} seed={4} ol={0.45} /></Traco.Provider><Anel p={[ax, MESA + 0.0104, hz]} r={[0, 0, -(ax - hx) / 0.01]} c="#ff8a3c" /><MaoG {...maoMindinho(dedo, 1)} manga="#c8434f" punho="#8f2438" />
      <Pinga de={[hx - 0.004, MESA + 0.013, hz + 0.005]} t={tt - 0.2} ate={MESA + 0.0008} s={0.0012} /><Migalhas p={[0.235, MESA + 0.0008, 0.16]} r={0.018} n={7} s={0.0016} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} cabeca={PINGOS} /></Traco.Provider>) };
};
// ---------------- 5.13 a: a mordida ----------------
const p513a = (c: Ctx): Saida => {
  const { t, tt } = c, hx = 0.19, hz = 0.14, cam: Cam = { p: [hx + 0.006, MESA + 0.0185, hz + 0.072], l: [hx, MESA + 0.0132, hz], fov: 34, near: 0.002 }, nh = 0.55, m = tt > nh ? 1 : 0;
  const yA = kf(tt, [[0, 0.0275], [0.1, 0.0285], [0.22, 0.0168, "in"], [0.3, 0.0082, "lin"], [0.36, 0.0088], [0.44, 0.0086, "io"], [0.55, 0.0084], [0.7, 0.0072, "io"]]), inc = kf(tt, [[0, 0], [0.32, 0], [0.46, 0.62, "back"], [0.6, 0.62], [0.75, 0.2, "io"]]), zA = kf(tt, [[0.32, 0], [0.46, 0.0016, "io"]]), sA = 0.0143 * (1 + 0.16 * win(tt, 0.13, 0.27, 0.05));
  const at: At = (u) => { const p = seq(u, [[0, [P(F.determinado), { np: -0.2, gy: 0.9 }, both(M.alto, "punho")]], [0.14, [F.forcaUm, { np: 0.12, sq: -0.06 }], 0.08], [0.32, [F.alegre, { np: 0, sq: 0.04, mo: 0.4 }], 0.08, "back"], [0.42, [F.grito, { np: -0.1, cp: -0.06, mo: 1.05, mw: 0.9, o0: 0.9, o1: 0.9, gy: -0.8 }], 0.08, "back"], [0.55, [F.forca, { np: 0.13, cp: 0.12, mo: 0.3, mw: 0.7, te: 0.9, o0: 0, o1: 0, sq: -0.08 }], 0.04, "out"], [0.68, { np: 0.02, cp: -0.06, sq: 0.04 }, 0.07, "back"], [0.78, [F.fofo, { np: -0.02, cp: 0, sq: 0, puff: 0.9, mo: 0, mw: 0.3 }], 0.08]]), w = W(hx, hz, 0.06, KH, MESA + 0.0006), y = MESA + yA; w.w0 = [[hx - 0.0086, y - 0.0004, hz + zA + 0.0012], 1]; w.w1 = [[hx + 0.0086, y - 0.0004, hz + zA + 0.0012], 1]; return { p, w }; };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[hx, MESA + 0.01, hz]} r={0.16} />, foco: [hx, MESA + 0.014, hz + 0.003], faixa: 0.035, boke: 2.4, ao: 0.006, tremor: tremor(tt, [[0.3, 0.02], [nh, 0.07]]),
    nos: (<Traco.Provider value={0.0009}>{tt > nh && tt < nh + 0.34 ? <Impacto k="sol" at={cam.l} cam={cam.p} fov={cam.fov} t={t} op={win(tt, nh, nh + 0.28, 0.06)} /> : null}<Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.004} /><Perto k="madeira" p={[hx, MESA, 0.1]} /><Traco.Provider value={0.002}><Posta sem="j" leite={[0.046, 0.045, 0.05]} aneis={[8, 14, 11]} t={tt} /></Traco.Provider>
      <AnelMordido p={[hx, MESA + yA, hz + zA]} r={[PI / 2 - inc, 0, PI]} s={sA} m={m} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} cabeca={PINGOS} />
      {tt > nh ? Array.from({ length: 14 }, (_, i) => { const u = tt - nh, ld = i % 2 ? 1 : -1, v = 0.05 + 0.06 * rnd(i + 5), y = 0.0128 + (0.05 + 0.09 * rnd(i + 8)) * u - 0.42 * u * u; return y < 0.0006 && u > 0.5 ? null : <TM key={i} geo={GEO.sphL} c={i % 3 ? "#ffb76a" : "#ff8a3c"} mk="soft" p={[hx + ld * (0.0034 + v * u * (1 - 0.5 * u)), MESA + Math.max(0.0007, y), hz + 0.0085 + 0.03 * rnd(i + 2) * u]} s={0.0009 + 0.0009 * rnd(i + 3)} ol={0.5} />; }) : null}</Traco.Provider>) };
};
// ---------------- 5.13 b: ele confere se já cresceu ----------------
/** braço que alcança o alto da própria cabeça */
const HEROI_B: Def = { ...HEROI, arm: 1.02 };
const p513b = (c: Ctx): Saida => {
  const { t, tt } = c, hx = 0.19, hz = 0.14, B: V3 = [0.2145, MESA + 0.0104, 0.186], vai = ease("in", sm(1.3, 1.7, tt)), p0: V3 = [0.2, MESA + 0.008, 0.236], l0: V3 = [0.2, MESA + 0.008 + 0.225, 0.236 - 1], cam: Cam = { p: mix3(p0, [B[0], B[1], B[2] + 0.004], vai), l: mix3(l0, [B[0], B[1], B[2] - 1], vai), fov: 40, near: 0.001 };
  const RY = hx + 0.031, at: At = (u) => {
    const mast = 0.5 + 0.5 * Math.sin(u * 34), p = seq(u, [[0, [P(F.determinado), { puff: 0.9, mo: 0, np: -0.02, ny: 0 }, both(M.barriga)]], [0.4, [F.sagaz, { puff: 0.7, ny: 0.55, gx: 0.8, gy: 0.3, np: -0.05 }], 0.1], [0.56, { sh: 0.2, nk: 0.04 }, 0.08], [0.9, [F.esperanca, { puff: 0.3, y: 0.08, p0: 0.85, p1: 0.85, nk: 0.1, ny: 0.5, gx: 0.8 }], 0.09, "back"], [1.18, [F.tedio, { puff: 0, y: 0, p0: 0, p1: 0, nk: 0, sh: -0.1, ny: 0.1, gx: 0, gy: 0 }], 0.1, "out"], [1.34, { cr: 0.08, np: 0.1 }, 0.1]]);
    p.mw = p.puff > 0.5 ? 0.2 + 0.12 * mast : p.mw; const w = W(hx, hz, 0.08, KH, MESA + 0.0006), h = 0.0218 + (u > 0.9 && u < 1.18 ? 0.0011 : 0); w.w1 = [[hx + 0.0062, MESA + h - 0.0002, hz + 0.0054], win(u, 0.5, 1.16, 0.06)]; return { p, w };
  };
  const al: At = (u) => { const p = seq(u, [[0, [P(F.determinado), SENTA, { puff: 0.9, cp: 0.16, np: 0.2, ny: 0.2, gx: 0.5, gy: -0.8 }]], [0.6, [F.sagaz, { puff: 0.7, nr: 0.12, gx: 0.6, gy: -0.8 }], 0.1], [1.0, [F.espanto, { puff: 0.2, np: 0.26, nr: 0, gx: 0.5, gy: -0.9, mo: 0.05 }], 0.1], [1.26, [F.tedio, { puff: 0, nr: 0.1, gx: 0.5, gy: -0.8 }], 0.12]]), w = W(-0.1, -0.68, 0.25, undefined, YS); w.w0 = [[-0.3, MESA + 0.03, -0.44], 1]; w.w1 = [[0.2, MESA + 0.04, -0.43], 1]; return { p, w }; };
  return { cam, luz: <LuzCozinha hora="manha" alvo={[0.2, MESA + 0.01, 0.13]} r={0.22} />, foco: [hx, MESA + 0.014, hz], faixa: 0.4, boke: 1.8, ao: 0.01, dom: <Clarao op={sm(1.55, 1.68, tt)} c="#0b0a1e" />,
    nos: (<Traco.Provider value={0.0012}><Cozinha t={t} hora="manha" cam={cam.p} jogos={JOGOS} cadeiras={CADV} traco={0.004} /><Perto k="madeira" p={[hx, MESA, 0.1]} /><Traco.Provider value={0.0024}><Posta sem="jc" leite={[0.046, 0.045, 0.05]} aneis={[8, 14, 11]} t={tt} /></Traco.Provider>
      <Traco.Provider value={0.0042}><Gente d={LIAPC} at={al} t={tt} t0={0} cam={cam.p} q={900} seed={2} ol={0.5} cabeca={<CabeloLia />} /></Traco.Provider><Torrada p={[0.2, MESA + 0.1, -0.405]} r={[0.1, 0, 0.1]} mord={3} />
      <AnelMordido p={[hx, MESA + 0.0082, hz]} r={[PI / 2 - 0.12, 0, PI]} m={1} /><Colher p={[RY, MESA + 0.0222, hz - 0.004]} r={[0, PI, 0]} /><Anel p={B} c="#ffc83a" /><Migalhas p={[hx, MESA + 0.0008, hz + 0.008]} r={0.014} n={9} s={0.0014} c="#ffb76a" />
      <Vivo d={HEROI_B} at={at} t={tt} t0={0} cam={cam.p} q={900} seed={1} cabeca={PINGOS} /></Traco.Provider>) };
};

export const CENA5C: Plano[] = [
  { id: "5.8a", t0: 155.14, f: p58a }, { id: "5.8b1", t0: 156.29, f: p58b1 }, { id: "5.8b2", t0: 157.03, f: p58b2 }, { id: "5.9a", t0: 157.97, f: p59a }, { id: "5.9b", t0: 159.11, f: p59b },
  { id: "5.10a", t0: 161.11, f: p510a }, { id: "5.10b", t0: 163.05, f: p510b }, { id: "5.10c", t0: 163.95, f: p510c }, { id: "5.11a", t0: 164.91, f: p511a }, { id: "5.11b", t0: 166.66, f: p511b },
  { id: "5.12", t0: 167.9, f: p512 }, { id: "5.13a", t0: 169.27, f: p513a }, { id: "5.13b", t0: 170.22, f: p513b },
];
