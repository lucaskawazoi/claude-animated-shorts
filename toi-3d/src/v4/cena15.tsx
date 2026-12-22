// CENA 15 · o melhor lugar da cidade (499,90–547,16 s), parte A: 15.1 a 15.9. Direção: ep1/v4/direcao-cenas-05-31.md.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { F, M, P, Pose, PoseP, World, anda, naCabeca, seq, solve } from "./cena-util";
import { W3 } from "./atuar";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, kick, mix, mix3, rnd, sm, win } from "./num";
import { GEO, INK, Seg, TM, Traco, toonM } from "./malha";
import { Impacto, Poeira, Riscos, tremor } from "./efeitos";
import { Cx, NuvemFofa, chaoM } from "./mundo";
import { At, P0, both, fala, mundo, qY } from "./util-l2";
import { Bicicleta } from "./cena11";
import { KL, LIAD } from "./cena22b";
import { GuardaChuva, comum } from "./gente-fila";
import { Orelha } from "./lugar-lia";
import { MAO, MangaSolta, MaoGigante, pulsoEm, qMao } from "./mao-gigante";
import { Baloes, BarracaV, Bairro, pracaT } from "./cena3";
import { giga } from "./cena07";
import { Ceu7, Luz7, PomboVoa, Predio } from "./lugar-rua";
import { Pombo } from "./coisas-l1";
import { Cartola, CartolaPapel, Drone, LencoSemFim, MAGICO, MalaMagica, Multidao, PEGA, roda } from "./coisas-l5";

export const luzT = (alvo: V3, r = 3, dir?: V3, k = 1) => <Luz7 hora="tarde" alvo={alvo} r={r} dir={dir} k={k} />;
const TOLDO = ["#4fb4ff", "#5fd06a", "#ff9a3c", "#ff5f6d", "#ffd23f", "#9a5bea", "#ff8fc0", "#38a0a8"];
/** a praça no fim da tarde, com as barracas em volta e um vão no meio para a roda */
export const Praca15: React.FC<{ t: number; perto?: boolean; semCeu?: boolean; semFrente?: boolean }> = ({ t, perto = true, semCeu, semFrente }) => (<Traco.Provider value={0.015}>{semCeu ? null : <Ceu7 hora="tarde" t={t} nuvens />}<Bairro t={t} semFrente={semFrente} /><mesh rotation={[-PI / 2, 0, 0]} material={chaoM("#ffffff", pracaT())} receiveShadow><ringGeometry args={[0, 12.6, 64, 10]} /></mesh>{perto ? [[-4.4, -3.4, 0.45], [0.2, -4.6, 0], [4.7, -3.2, -0.45], [-8.6, 0.6, 1.2], [8.7, 0.8, -1.2], [-7.2, 6.4, 2.3], [7.4, 6.2, -2.3]].map(([x, z, r], i) => <group key={i} position={[x, 0, z]} rotation={[0, r, 0]}><BarracaV i={i} c={TOLDO[i % 8]} t={t} /></group>) : null}{perto ? <><Baloes p={[-2.2, 0, -4.4]} t={t} /><Baloes p={[6.6, 0, -1.6]} t={t + 2} s={0.9} /></> : null}</Traco.Provider>);

// ---------------- o mágico ----------------
/** o tripé do mágico: volta em 30.1 */
export const camMagico = (k = 0): Cam => ({ p: [0.1, 1.28, mix(5.4, 4.9, k)], l: [0.1, 1.04, 0], fov: 39 });
export const MG: V3 = [-0.2, 0, 0];
export const Magico15: React.FC<{ at: At; t: number; tt: number; cam: V3; semMala?: boolean; inc?: number; mao?: React.ReactNode }> = ({ at, t, tt, cam, semMala, inc = 0 }) => (<><Vivo d={MAGICO} at={at} t={tt} t0={0} cam={cam} q={1024} seed={2} cabeca={<Cartola inc={0.04 * Math.sin(tt * 7) + inc} />} /><Bicicleta p={[2.15, 0, -1.1]} ry={PI / 2 + 0.25} c="#8d6bff" />{semMala ? null : <MalaMagica p={[0.95, 0, -0.35]} ry={-0.2} u={1} t={t} s={0.95} />}</>);
export const costas = (n: number, x: number, z: number, ry: number, tt: number, cam: V3, o: PoseP = {}, k = 0.62, q = 256) => <Vivo key={`${n}${x}`} d={comum(n)} at={() => ({ p: P0(F.esperanca, o), w: { pos: [x, 0, z], ry, k } })} t={tt} t0={0} cam={cam} q={q} seed={n} />;
export const p151a = (c: Ctx): Saida => {
  const { t, tt } = c, cam = camMagico(tt / 1.3 * 0.3), L = mix(0.5, 1.9, ease("io", tt / 1.2));
  const mg: At = (u) => ({ p: seq(u, [[0, [F.vergonha, { sweat: 0, blush: 0.5, mw: 0.3, np: 0.08, m0: [0.75, 0.0, 0.5], h0: "punho", m1: [0.5, 0.25, 0.6], h1: "pinca" }]], [0.34, { m1: [0.9, 0.42, 0.45] }, 0.16], [0.5, [F.sorriso, { blush: 0.5, m0: [0.75, 0.0, 0.5], h0: "punho", m1: [0.42, 0.2, 0.62], h1: "pinca" }], 0.14], [0.78, { m1: [0.92, 0.55, 0.4], np: -0.06 }, 0.16], [0.96, [F.prosa, { cp: -0.1, m0: [0.75, 0.05, 0.5], h0: "punho", m1: [0.95, 0.6, 0.35], h1: "pinca" }], 0.14]]), w: { pos: MG, ry: 0.06, k: 0.63 } }), j = solve(MAGICO, mg(tt).p, mg(tt).w), a = mundo(j, 0), b = mundo(j, 1);
  return { cam, luz: luzT([0, 0.9, 0.3], 3), foco: [0, 1, 0.1], faixa: 1.3, boke: 1.4,
    nos: (<><Praca15 t={t} /><Magico15 at={mg} t={t} tt={tt} cam={cam.p} /><LencoSemFim a={a} b={b} n={Math.round(4 + 6 * L)} t={t} bar={0.16 + 0.34 * L} s={0.15} />{costas(6, mix(-2.9, -1.55, ease("out", tt / 0.5)), 1.9, PI - 0.35, tt, cam.p, {}, 0.46)}{costas(9, mix(3.4, 1.7, ease("out", (tt - 0.35) / 0.5)), 2.0, PI + 0.4, tt, cam.p, {}, 0.64)}{costas(14, mix(4.1, 2.35, ease("out", (tt - 0.42) / 0.5)), 1.8, PI + 0.5, tt, cam.p, {}, 0.6)}</>) };
};
const p151b = (c: Ctx): Saida => {
  const { t, tt } = c, ch = cl(tt / 1.5), d = ease("in", (tt - 1.5) / 0.38), cam: Cam = { p: mix3([0.6, mix(17, 27, ease("out", tt / 1.4)), 6.5], [1.4, 1.2, 6.8], d), l: mix3([0, 0, 0.4], [0.4, 1.05, 1.2], d), fov: mix(44, 42, d), far: 900 };
  const mg: At = (u) => ({ p: P0(F.alegre, { m0: [0.95, 0.3 + 0.2 * Math.sin(u * 8), 0.2], m1: [0.95, 0.3 - 0.2 * Math.sin(u * 8), 0.2] }), w: { pos: MG, ry: u * 1.4, k: 0.63 } }), g = roda([-0.2, 0, 0.1], 2.5, 200, ch, 3);
  return { cam, luz: luzT([0, 1, 0], 13), foco: 24, faixa: 60, boke: 0, ao: 0.5, borra: d > 0.1 ? { zoom: 0.05 * d } : undefined, nos: (<><Praca15 t={t} /><Magico15 at={mg} t={t} tt={tt} cam={cam.p} /><Multidao g={g} /></>) };
};
// ---------------- 15.2 · só costas ----------------
export const MURO: [number, number, number, number, number][] = [[2, -1.75, 0.72, 0.1, 0.72], [8, -1.0, 0.45, -0.12, 0.78], [11, -0.28, 0.66, 0.1, 0.74], [17, 0.46, 0.42, -0.05, 0.8], [4, 1.18, 0.66, -0.14, 0.73], [15, 1.9, 0.5, -0.1, 0.77], [19, 2.55, 0.8, -0.2, 0.72], [10, -2.45, 0.9, 0.2, 0.74]];
const p152 = (c: Ctx): Saida => {
  const { t, tt } = c, p1 = 0.36, p2 = 0.92, vira = 1.42, pl = (u: number) => Math.max(0, Math.sin(cl((u - p1) / 0.4) * PI)) + Math.max(0, Math.sin(cl((u - p2) / 0.4) * PI)), cam: Cam = { p: [0.62, 0.98, 4.1], l: [0.12, 1.12, 0.4], fov: 39 };
  const li: At = (u) => ({ p: seq(u, [[0, [F.esperanca, { np: -0.3, gy: 0.8, p0: 0.7, p1: 0.7, y: 0.05 }]], [p1, [F.alegre, { np: -0.3, m0: [0.4, 0.7, 0.2], m1: [0.4, 0.7, 0.2], h0: "aberta", h1: "aberta" }], 0.08], [p1 + 0.36, [F.murcha, { np: -0.1, ...both(M.baixo) }], 0.08], [p2 - 0.02, [F.determinado, { np: -0.3, m0: [0.4, 0.8, 0.2], m1: [0.4, 0.8, 0.2], h0: "aberta", h1: "aberta" }], 0.08], [p2 + 0.38, [F.murcha, { np: 0, ...both(M.baixo) }], 0.08], [vira, [F.bravo, { line: 0, puff: 1, mw: 0.24, mo: 0, np: 0.05, m0: M.quadril, m1: M.quadril, h0: "punho", h1: "punho" }], 0.12, "back"]]), w: { pos: [-0.05, 0.42 * pl(u), 1.62], ry: PI + 0.5 - (PI + 0.35) * ease("io", (u - vira + 0.12) / 0.2), k: KL } });
  const ct = win(tt, p1 + 0.08, p1 + 0.36, 0.09), gc = win(tt, p2 + 0.06, p2 + 0.38, 0.09);
  return { cam, luz: luzT([0, 0.9, 1.2], 2.4), foco: [0, 0.95, 1.4], faixa: 1.0, boke: 1.6,
    nos: (<><Praca15 t={t} />{MURO.map(([n, x, z, r, k]) => costas(n, x, z, PI + r, tt, cam.p, { np: -0.05 }, k, 128))}{[[-1.35, 0.5, "#c98438"], [0.86, 0.36, "#e0457b"]].map(([x, z, co], i) => <group key={i} position={[x as number, 0.72, (z as number) + 0.62]}><Cx s={[0.36, 0.28, 0.12]} p={[0, 0, 0]} c={co as string} rd={0.05} /><TM geo={GEO.torF} c={co as string} p={[0, 0.2, 0]} s={[0.24, 0.3, 0.3]} /></group>)}
      {ct > 0 ? <Traco.Provider value={0.012}><group position={[0.74, 1.4 + 0.66 * ct, -0.7]} scale={0.66} rotation={[0, 0, 0.16]}><Cartola y={0} /></group></Traco.Provider> : null}{gc > 0 ? <group position={[1.42, 1.5 + 0.5 * gc, -0.5]}><GuardaChuva abre={gc} s={1.15} c="#8d6bff" /></group> : null}<Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1152} seed={6} cabeca={<CartolaPapel />} /></>) };
};
// ---------------- 15.3 · o cadarço ----------------
/** o tênis dele parado atrás dela (só pé e canela do gigante) */
const PE15: V3 = [3.1, 0, -4.4];
const PeGigante: React.FC<{ tt: number; cam: V3; bate?: number }> = ({ tt, cam, bate = 0 }) => <Vivo d={HEROI} at={() => ({ p: { ...P0(F.neutro), p0: 0, p1: 0, t0: 0, t1: 0, f1: [0.02, 0.02 * bate, 0] } as Pose, w: giga({ pos: PE15, ry: -0.5 }) })} t={tt} t0={0} cam={cam} q={64} lod={0} seed={1} semMola />;
/** cadarço do tamanho de uma corda: laço no peito do tênis, descendo com barriga até a mão dela, e a ponta que sobra */
const Cadarco: React.FC<{ a: V3; b: V3; estica: number }> = ({ a, b, estica }) => { const bar = mix(1.05, 0.06, estica), g = React.useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0, 0.15, 0.32, 0.5, 0.68, 0.85, 1].map((u) => new THREE.Vector3(mix(a[0], b[0], u), mix(a[1], b[1], u) - bar * Math.sin(PI * u), mix(a[2], b[2], u)))), 48, 0.062, 10), [a.join(), b.join(), Math.round(bar * 200)]); return (<><Traco.Provider value={0.03}><group position={a} rotation={[-0.5, -0.4, 0.06 * estica]}>{[-1, 1].map((k) => <TM key={k} geo={GEO.torF} c="#f5892a" p={[k * 0.62, 0.16 - 0.1 * estica, 0]} r={[0, 0, k * (0.5 - 0.25 * estica)]} s={[1.25, 0.78, 1.7]} />)}<TM geo={GEO.sph} c="#f5892a" s={[0.46, 0.4, 0.4]} /><Seg a={[-0.05, -0.1, 0.1]} b={[-0.72, -0.72, 0.42]} r={0.085} c="#f5892a" /></group></Traco.Provider><Traco.Provider value={0.016}><TM geo={g} c="#f5892a" /><Seg a={b} b={[b[0] - 0.12, Math.max(0.1, b[1] - 0.66), b[2] + 0.1]} r={0.062} c="#f5892a" /><TM geo={GEO.cyl} c="#fff6e4" p={[b[0] - 0.13, Math.max(0.13, b[1] - 0.75), b[2] + 0.11]} s={[0.14, 0.24, 0.14]} /></Traco.Provider></>); };
const p153a = (c: Ctx): Saida => {
  const { t, tt } = c, x1 = 0.5, x2 = 1.0, cam: Cam = { p: [-2.6 + 0.2 * tt, 1.05, 5.6], l: [0.75, 1.35, -0.6], fov: 45, far: 900 }, px = (u: number) => win(u, x1 - 0.1, x1 + 0.14, 0.09) + win(u, x2 - 0.1, x2 + 0.14, 0.09), L0: V3 = [3.9, 2.3, -2.2];
  const li0: At = (u) => ({ p: seq(u, [[0, [F.determinado, { np: -0.5, gy: 0.9, ny: 0.2 }]], [x1 - 0.08, [F.forcaUm ?? F.forca, { vein: 0, np: -0.3 }], 0.08], [x1 + 0.18, [F.determinado, { np: -0.55, gy: 1 }], 0.1], [x2 - 0.08, [F.forca, { vein: 0, line: 0, np: -0.3 }], 0.08], [x2 + 0.2, [F.esperanca, { np: -0.75, gy: 1, mw: 0.3 }], 0.12]]), w: { pos: [-1.4, 0, 2.15], ry: 0.95, k: KL } }), Hd = (u: number): V3 => [-0.96 - 0.12 * px(u), 1.04 - 0.36 * px(u), 2.3], li: At = (u) => { const s = li0(u), h = Hd(u); return { p: { ...s.p, h0: "punho", h1: "punho", cp: 0.25 * px(u), ag: 0.05 + 0.3 * px(u) }, w: { ...s.w, w0: [add3(h, [-0.04, 0.12, 0.02]), 1], w1: [add3(h, [0.02, -0.06, 0.02]), 1] } }; };
  return { cam, luz: luzT([0.2, 1.2, 1.2], 4.4), foco: [-1.1, 1.0, 2.2], faixa: 2.2, boke: 0.9, tremor: tremor(tt, [[x1, 0.01], [x2, 0.012]]),
    nos: (<><Praca15 t={t} /><PeGigante tt={tt} cam={cam.p} bate={px(tt)} /><Cadarco a={L0} b={Hd(tt)} estica={px(tt)} />{MURO.slice(0, 5).map(([n, x, z, r, k]) => costas(n, x * 0.9 - 2.8, z - 3.4, PI + r, tt, cam.p, {}, k, 96))}<Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1152} seed={6} cabeca={<CartolaPapel />} />{[x1, x2].map((b) => tt > b && tt < b + 0.24 ? [0, 1, 2].map((i) => { const u = (tt - b) / 0.24, a = 0.6 + i * 0.5; return <Seg key={`${b}${i}`} a={[L0[0] + Math.cos(a) * (1.3 + 0.4 * u), L0[1] + 0.3 + Math.sin(a) * (0.9 + 0.4 * u), L0[2] + 0.3]} b={[L0[0] + Math.cos(a) * (1.75 + 0.7 * u), L0[1] + 0.3 + Math.sin(a) * (1.35 + 0.7 * u), L0[2] + 0.3]} r={0.05 * (1 - u)} c="#fff3a0" />; }) : null)}</>) };
};
const p153b = (c: Ctx): Saida => {
  const { t, tt } = c, tira = 0.12, cresce = ease("io", (tt - 0.42) / 0.66), cam: Cam = { p: [0.12, 1.12 + 0.05 * tt, mix(2.7, 2.15, ease("io", tt / 1.3))], l: [0.02, 0.76, 0], fov: 34 };
  const li0: At = (u) => { const cr = ease("io", (u - 0.42) / 0.66); return { p: { ...seq(u, [[0, [F.sagaz, { np: -0.2, gy: 0.9 }]], [tira + 0.1, [F.neutro, { np: 0.18, gy: 0.7, mw: 0.24, mc: -0.15 }], 0.16], [0.46, [F.esperanca, { np: 0.26, gy: 0.85, mw: 0.2, mc: -0.25, b0: 0.6, b1: 0.6, a0: 0.6, a1: 0.6, blush: 0.6 }], 0.24]]), es: 1 + 0.62 * cr, tears: 0.25 * cr, my: 0.05 * cr } as Pose, w: { pos: [0, 0, 0], ry: 0.02, k: KL } }; }, li: At = (u) => { const s = li0(u), k = ease("io", (u - tira) / 0.24), topo = naCabeca(LIAD, solve(LIAD, s.p, s.w), [0, 0.44, 0.1]), H = mix3(topo, [0.0, 0.24, 0.29], k); return { p: { ...s.p, h0: "punho", h1: "punho" }, w: { ...s.w, w0: [add3(H, [-0.2, 0.05, 0.03]), 1], w1: [add3(H, [0.2, 0.05, 0.03]), 1] } }; }, s = li0(tt), k = ease("io", (tt - tira) / 0.24), topo = naCabeca(LIAD, solve(LIAD, s.p, s.w), [0, 0.32, 0]), H = mix3(topo, [0.0, 0.2, 0.28], k);
  return { cam, luz: luzT([0, 0.8, 0.1], 1.6), foco: [0, 0.9, 0.2], faixa: 0.7, boke: 1.9, vin: mix(0.26, 0.44, cresce),
    nos: (<><Praca15 t={t} />{MURO.slice(0, 7).map(([n, x, z, r, kk]) => costas(n, x, z - 2.9, PI + r, tt, cam.p, {}, kk, 96))}<Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1536} seed={6} vida={0.2} />{tt < tira ? <Traco.Provider value={0.0195 * KL}><group position={topo} scale={KL}><CartolaPapel y={0} /></group></Traco.Provider> : <Traco.Provider value={0.0195 * KL}><group position={H} rotation={[0.3 * k, 0, 0.05 * k]} scale={KL * mix(1, 0.8, k)}><CartolaPapel y={0} inc={0.1 * (1 - k)} /></group></Traco.Provider>}
      {cresce > 0.7 ? [0, 1, 2, 3].map((i) => { const u = (tt * 1.6 + i / 4) % 1, a = 0.5 + i * 0.7; return <TM key={i} geo={GEO.sphL} c="#fff6c8" p={[Math.cos(a) * 0.42, 1.0 + Math.sin(a) * 0.3 + 0.08 * u, 0.1]} s={0.03 * Math.sin(PI * u)} noOl />; }) : null}</>) };
};
const p153c = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [2.0, 4, 26], l: [0, 19.4, 0], fov: 41, far: 900 };
  const g: At = (u) => ({ p: seq(u, [[0, [F.espanto, { mo: 0, mw: 0.24, np: 0.45, gy: -0.9, m1: M.baixo }]], [0.08, [F.fofo ?? F.sorriso, { np: 0.42, gy: -0.9, blush: 1, nr: 0.12, b0: 0.6, b1: 0.6, a0: 0.6, a1: 0.6, mo: 0, mv: 0.4, mw: 0.3, tears: 0.2, m1: M.peito, h1: "aberta", sh: 0.6 }], 0.14, "back"]]), w: giga({ pos: [0, 0, 0] }) });
  return { cam, luz: luzT([0, 17, 3], 13), foco: 28, faixa: 90, boke: 0, nos: (<><Ceu7 hora="tarde" t={t} nuvens /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={1536} seed={1} semMola /><NuvemFofa p={[mix(-8, -17, tt / 0.46), 24, -9]} s={2.8} n={2} /></>) };
};
// ---------------- 15.4 · me põe no ombro? ----------------
/** dois pulos de «me leva» com os braços abanando; o que vem junto da pose de 15.4 */
const pulos154 = (u: number) => [0.06, 0.4, 1.06].reduce((q, b, i) => q + (i > 1 ? 0.16 : 0.42) * Math.max(0, Math.sin(cl((u - b) / 0.3) * PI)), 0);
const p154 = (c: Ctx): Saida => {
  const { t, tt } = c, entra = 0.86, cam: Cam = { p: [0.4, 11.5 - 0.8 * tt, 4.6], l: [0.12, 0.62, -0.05], fov: 17.5, far: 900 }, dsc = ease("io", (tt - entra) / 0.46);
  const li: At = (u) => { const h = pulos154(u), ab = 0.22 * Math.sin(u * 21); return { p: { ...seq(u, [[0, [F.esperanca, { np: -0.9, gy: 0.7, es: 1.2, p0: 0.8, p1: 0.8, y: 0.08, m0: [0.2, 0.95, 0.25], m1: [0.2, 0.95, 0.25], h0: "aberta", h1: "aberta" }]], [0.7, [F.sorriso, { np: -0.92, gy: 0.7, blush: 0.6, p0: 0.8, p1: 0.8, y: 0.09 + 0.02 * Math.sin(u * 20), m0: [0.2, 0.95, 0.25], m1: [0.2, 0.95, 0.25], h0: "aberta", h1: "aberta" }], 0.14]]), y: 0.08 + h, f0: [0.1, 0.3 * h, 0.2 * h], f1: [0.1, 0.3 * h, -0.3 * h], m0: [0.3 + ab, 0.92, 0.25], m1: [0.3 - ab, 0.92, 0.25] } as Pose, w: { pos: [0, 0, 0], ry: 0.05, k: KL } }; }, q = qMao([-0.72, -0.62, 0.3], [-0.5, 0.78, 0.36]), em: V3 = mix3([4.2, 5.2, -2.6], [0.62, 1.75, -0.42], dsc), pu = pulsoEm(PEGA, 1, 0, em, q, 2.44);
  return { cam, luz: luzT([0, 0.5, 0], 3.2), foco: [0, 0.8, 0], faixa: 3, boke: 0.8,
    nos: (<><Praca15 t={t} /><Multidao g={roda([0.6, 0, -7.5], 2.4, 130, 1, 3)} />{MURO.slice(0, 6).map(([n, x, z, r, kk]) => costas(n, x * 1.1, z - 3.0, PI + r, tt, cam.p, {}, kk, 64))}<Vivo d={LIAD} {...fala(li, c, [508.36, 509.4])} cam={cam.p} q={1152} seed={6} cabeca={<CartolaPapel inc={-0.4} y={0.26} />} />{tt > entra ? <><MaoGigante pose={PEGA} lado={1} p={pu} q={q} s={2.44} semManga /><MangaSolta a={pu} b={add3(pu, [5, 4.5, -2.4])} s={2.44} /></> : null}</>) };
};
// ---------------- 15.5 · o elevador ----------------
const Q_NUCA = () => qMao([-0.12, -0.78, 0.6], [0.05, 0.6, 0.78]);
export const KO = 0.7; /* no ombro ela é 35% maior: senão some ao lado da cabeça de 11 m */
const p155a = (c: Ctx): Saida => {
  const { t, tt } = c, pega = 0.3, sobe = ease("in", (tt - 0.5) / 0.92), Y = 2.6 * sobe, cam: Cam = { p: [1.35, 1.25 + 0.9 * sobe, 4.9], l: [0.1, 1.0 + 1.0 * sobe, 0], fov: 41 }, pd = (u: number) => (u > 0.5 ? 1 : 0);
  const li: At = (u) => { const y = 2.6 * ease("in", (u - 0.5) / 0.92), s = pd(u); return { p: { ...seq(u, [[0, [F.esperanca, { np: -0.5, gy: 0.9, m0: [0.2, 0.9, 0.2], m1: [0.2, 0.9, 0.2] }]], [pega, [F.espanto, { sh: 0.9, np: 0.1, ...both([0.6, 0.2, 0.3], "aberta") }], 0.06], [0.52, [F.gargalha, { sh: 0.9, np: -0.05, blush: 0.6, ...both([0.75, 0.25, 0.3], "aberta") }], 0.12]]), f0: [0.05, 0.05, 0.4 * s * Math.sin(u * 19)], f1: [0.05, 0.05, -0.4 * s * Math.sin(u * 19)], p0: 0.4 * s, p1: 0.4 * s, rol: 0.1 * s * Math.sin(u * 9) } as Pose, w: { pos: [0.1 * s * Math.sin(u * 9), y, 0], ry: 0.1, k: KL } }; }, NC: V3 = [li(tt).w.pos[0], 0.7 + Y, -0.24], q = Q_NUCA(), ap = ease("in", tt / pega), em: V3 = add3(NC, [0.02, 0.5, -0.46]), pu = pulsoEm(PEGA, 1, 0, mix3([0.7, 4.8, -2.8], em, ap), q, 2.44);
  return { cam, luz: luzT([0, 1.2 + Y * 0.7, 0], 3), foco: [0, 1 + Y, 0], faixa: 2, boke: 1.3,
    nos: (<><Praca15 t={t} />{MURO.slice(0, 7).map(([n, x, z, r, kk]) => costas(n, x, z - 3.2, PI + r, tt, cam.p, {}, kk, 96))}<MaoGigante pose={PEGA} lado={1} p={pu} q={q} s={2.44} semManga /><MangaSolta a={pu} b={add3(pu, [1.6, 5.6, -3.4])} s={2.44} />{tt > pega ? <Seg a={add3(NC, [0, -0.06, 0.1])} b={add3(em, [0, -0.1, 0.12])} r={0.2} r2={0.07} c="#ff7fae" /> : null}<Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1152} seed={6} semMola cabeca={<CartolaPapel inc={0.2} />} /></>) };
};
const p155b = (c: Ctx): Saida => {
  const { t, tt } = c, Y = mix(1.8, 15.5, ease("sm", tt / 1.6)), cam: Cam = { p: [1.6, Y + 0.35, 6.1], l: [-0.5, Y + 0.3 - 1.0 * ease("io", tt / 1.5), 0], fov: 46, far: 900 };
  const li: At = (u) => ({ p: { ...seq(u, [[0, [F.gargalha, { sh: 0.9, blush: 0.6, ...both([0.8, 0.3, 0.25], "aberta") }]], [0.7, [F.alegre, { sh: 0.9, ny: -0.4, gx: -0.5, ...both([0.8, 0.2, 0.3], "aberta") }], 0.16], [1.2, [F.sorriso, { sh: 0.9, ny: -0.1, np: 0.24, gy: -0.8, ...both([0.5, 0, 0.5], "aberta") }], 0.18]]), f0: [0.05, 0.05, 0.3 * Math.sin(u * 13)], f1: [0.05, 0.05, -0.3 * Math.sin(u * 13)], p0: 0.4, p1: 0.4, rol: 0.12 * Math.sin(u * 6) } as Pose, w: { pos: [0.12 * Math.sin(u * 6), mix(1.8, 15.5, ease("sm", u / 1.6)), 0], ry: 0.15, k: KL } }), q = Q_NUCA(), em: V3 = [li(tt).w.pos[0] + 0.02, Y + 1.2, -0.7], pu = pulsoEm(PEGA, 1, 0, em, q, 2.44);
  return { cam, luz: luzT([0, Y + 0.5, 0], 4), foco: [0, Y + 0.6, 0], faixa: 3, boke: 1.0, borra: { dir: [0, 0.006 * win(tt, 0.1, 1.4, 0.2)] },
    nos: (<><Praca15 t={t} /><Multidao g={roda([-0.5, 0, -7], 2.4, 130, 1, 3)} />{[-6.5, -2.4, 3.2, 7].map((x, i) => <group key={i} position={[x, 0, -3.6]}><BarracaV i={i} c={TOLDO[i]} t={t} /></group>)}<Predio p={[-7.5, 0, -9.5]} n={3} w={9} d={6} c="#ffe98f" /><group position={[-4.6, 9.4, -6.8]}><Seg a={[0, 0, 0]} b={[0, 4.4, 0]} r={0.05} c="#5b6aa0" />{[1.6, 2.5, 3.4].map((y, i) => <Seg key={y} a={[-0.9 + 0.2 * i, y, 0]} b={[0.9 - 0.2 * i, y, 0]} r={0.035} c="#5b6aa0" />)}</group><Predio p={[9.5, 0, -10]} n={4} w={9} d={6} c="#ffc7dc" /><PomboVoa p={[mix(-3.6, 4.4, tt / 1.5), 7.4 + 0.4 * tt, -1.6]} t={t} s={1.5} ry={0.2} /><MaoGigante pose={PEGA} lado={1} p={pu} q={q} s={2.44} semManga /><MangaSolta a={pu} b={add3(pu, [2.6, 5.2, -4])} s={2.44} /><Seg a={[li(tt).w.pos[0], Y + 0.64, -0.14]} b={add3(em, [0, -0.1, 0.12])} r={0.2} r2={0.07} c="#ff7fae" /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1152} seed={6} semMola cabeca={<CartolaPapel inc={0.2} />} /></>) };
};
/** a orelha dele, baixa o bastante para ela alcançar do ombro */
export const OrelhaG: React.FC<{ tr?: number }> = ({ tr = 0 }) => <group position={[-0.1, -0.25, 0.02]} rotation={[0, 0, -0.34]}><Orelha tremor={tr} ab={0.5} /></group>;
export const orelhaW = (j: ReturnType<typeof solve>): V3 => naCabeca(HEROI, j, [0.361, -0.445, 0.02]);
export const ombroW = (j: ReturnType<typeof solve>, dx = 0): V3 => add3(W3(j, j.sho[1]), [0.34 + dx, 0.94 - 0.34 * Math.max(0, dx), 0.42]);
/** chão bem lá embaixo: a praça 14 m mais funda que o real, para a altura aparecer */
export const Fundao: React.FC<{ t: number; y?: number; roda0?: V3; ch?: number; n?: number }> = ({ t, y = -14, roda0 = [6.5, 0, 7], ch = 1, n = 200 }) => (<><Ceu7 hora="tarde" t={t} nuvens /><group position={[0, y, 0]}><Praca15 t={t} semCeu /><Multidao g={roda(roda0, 1.6, n, ch, 3)} ol={0.05} /><group position={roda0} scale={1.6}><TM geo={GEO.cyl} c="#2b2550" p={[0, 1.6, 0]} s={[0.9, 0.06, 0.9]} /><TM geo={GEO.cyl} c="#2b2550" p={[0, 1.9, 0]} s={[0.6, 0.6, 0.6]} /></group></group></>);
const gOmbro = (u: number, o: PoseP): { p: Pose; w: World } => ({ p: { ...P0(o), sh: 0.35, nr: (o.nr ?? 0) - 0.1, ny: (o.ny ?? 0) + 0.26 } as Pose, w: giga({ pos: [0, 0, 0] }) });
const p155c = (c: Ctx): Saida => {
  const { t, tt } = c, pousa = 0.16, g: At = (u) => gOmbro(u, seq(u, [[0, [F.sorriso, { ny: 0.1 }]], [0.6, [F.alegre, { ny: 0 }], 0.2]])), j = solve(HEROI, g(tt).p, g(tt).w), O = ombroW(j), cam: Cam = { p: add3(O, [3.0 - 0.2 * tt, 3.3, 3.6]), l: add3(O, [0.35, 0.62, -0.1]), fov: 47, far: 900 };
  const li: At = (u) => { const y = 0.5 * (1 - ease("in", u / pousa)), tr = 0.02 * Math.sin(u * 40) * sm(0.9, 1.1, u); return { p: seq(u, [[0, [F.gargalha, { ...both([0.8, 0.3, 0.2], "aberta") }]], [pousa, [F.alegre, { ag: 0.4, ...both([0.8, -0.1, 0.3], "aberta") }], 0.08], [0.4, [F.sorriso, { ag: 0.2, np: 0.45, gy: -0.9, ...both([0.85, 0.05, 0.2], "aberta") }], 0.16], [0.72, [F.nervoso, { sweat: 0.6, ag: 0.45, np: 0.35, gy: -1, mw: 0.34, sh: 0.6, ...both([0.7, -0.35, 0.3], "aberta") }], 0.2], [1.08, [F.nervoso, { sweat: 1, ag: 0.55, np: 0.1, gx: 0.9, gy: -0.2, mw: 0.26, mv: 0.2, sh: 0.9, ...both([0.5, -0.6, 0.3], "aberta") }], 0.12], [1.28, { gx: -0.9 }, 0.08]]), w: { pos: add3(O, [tr, y, 0]), ry: 0.5, k: KO } }; };
  return { cam, luz: luzT(add3(O, [0, 0.6, 0]), 4), foco: O, faixa: 5, boke: 1.1, ao: 0.3, tremor: tremor(tt, [[pousa, 0.02]]),
    nos: (<><Fundao t={t} /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={1536} seed={1} semMola ol={0.55} cabeca={<OrelhaG />} /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1152} seed={6} cabeca={<CartolaPapel inc={0.16} />} /></>) };
};
// ---------------- 15.6 · um pontinho ----------------
const O6: V3 = [4.0, 15.0, 0.12];
const cam156 = (tt: number): Cam => ({ p: add3(O6, [0.42 + 0.03 * Math.sin(tt * 2), 1.62, 0.7]), l: [O6[0] + 1.35, -14, O6[2] + 4.2], fov: 50, near: 0.05, far: 900 });
const PesDela: React.FC<{ tt: number }> = ({ tt }) => (<Traco.Provider value={0.012}>{[-1, 1].map((k) => <group key={k} position={add3(O6, [0.44 + k * 0.19, 0.12, 0.46 + 0.02 * Math.sin(tt * 30 + k)])} rotation={[0.1, k * 0.12, 0]}><TM geo={GEO.sph} c="#ffd23f" s={[0.26, 0.2, 0.42]} p={[0, 0, 0.06]} /><TM geo={GEO.sph} c="#ffffff" s={[0.28, 0.07, 0.44]} p={[0, -0.09, 0.06]} /><TM geo={GEO.cyl} c="#6a5bd8" p={[0, 0.2, -0.06]} s={[0.2, 0.36, 0.2]} /></group>)}</Traco.Provider>);
const Beira: React.FC = () => (<Traco.Provider value={0.05}><TM geo={GEO.esf} c="#17a38f" p={[O6[0] - 0.5, O6[1] - 1.72, O6[2] - 0.45]} s={[4.6, 3.5, 3.1]} /></Traco.Provider>);
const p156a = (c: Ctx): Saida => { const { t, tt } = c, cam = cam156(tt); return { cam, luz: luzT([O6[0] + 1, 14, O6[2] + 1], 4), foco: 30, faixa: 60, boke: 0.8, nos: (<><Fundao t={t} roda0={[O6[0] + 1.35, 0, O6[2] + 7.2]} n={130} /><Beira /><PesDela tt={tt} />{/* um pombo passa lá embaixo, entre os pés dela e a praça: é a altura que se vê */}<Pombo p={kf3(tt, [[0.1, [O6[0] + 6.4, 9.6, 3.0]], [1.3, [O6[0] - 5.4, 10.4, 3.9]]])} ry={-PI / 2 - 0.1} s={2.1} t={t} voa={1} /></>) }; };
const p156b = (c: Ctx): Saida => {
  const { t, tt } = c, cam = cam156(tt + 1.39), e = ease("back", (tt - 0.06) / 0.3), alvo: V3 = [O6[0] + 0.52, 13.25, O6[2] + 1.42], tip = mix3([O6[0] + 3.4, 12.4, O6[2] + 2.6], alvo, e), tr = 0.04 * Math.sin(tt * 26) * win(tt, 0.36, 0.7, 0.05), q = qMao([-0.86, -0.1, -0.5], [-0.12, 0.99, 0.0]), pu = pulsoEm(MAO.aponta, 1, 0, add3(tip, [tr, 0, 0]), q, 2.44);
  return { cam, luz: luzT([O6[0] + 1, 9, O6[2] + 1], 6), foco: 10, faixa: 30, boke: 0.6, nos: (<><Fundao t={t} roda0={[O6[0] + 1.35, 0, O6[2] + 7.2]} n={130} /><Beira /><PesDela tt={tt} /><MaoGigante pose={MAO.aponta} lado={1} p={pu} q={q} s={2.44} semManga /><MangaSolta a={pu} b={add3(pu, [6, -1.6, 2.8])} s={2.44} /></>) };
};
// ---------------- 15.7 · o drone ----------------
const p157a = (c: Ctx): Saida => {
  const { t, tt } = c, para = 0.95, g: At = (u) => gOmbro(u, seq(u, [[0, [F.sorriso, { o0: 0, o1: 0, fe: 1, ny: -0.15, mc: 0.8 }]], [1.7, [F.tedio, { ny: 0.2, gx: 0.8, b0: -0.3, b1: 0.3 }], 0.16]])), j = solve(HEROI, g(tt).p, g(tt).w), O = ombroW(j), D: V3 = kf3(tt, [[0, add3(O, [4.6, -4.2, 2.6])], [para, add3(O, [2.05, 1.5, 1.2]), "out"], [1.5, add3(O, [1.9, 1.35, 1.25]), "sm"], [2.24, add3(O, [2.05, 1.55, 1.15]), "sm"]]), cam: Cam = { p: add3(O, [0.95, 1.25, 6.4 - 0.25 * tt]), l: add3(O, [0.55, 1.05, 0]), fov: 42, far: 900 };
  const li: At = (u) => ({ p: seq(u, [[0, [F.nervoso, { sweat: 0.8, ag: 0.55, sh: 0.8, gx: 0.2, mw: 0.28, ...both([0.4, -0.55, 0.35], "aberta") }]], [0.5, [F.espanto, { mo: 0.1, ag: 0.5, ny: 0.5, gx: 0.8, gy: -0.4, sh: 0.8, ...both([0.4, -0.55, 0.35], "aberta") }], 0.16], [para, [F.susto, { sweat: 0.6, ag: 0.5, ny: 0.62, gx: 0.7, gy: 0.2, cp: -0.14, ...both([0.1, 0.2, 0.7], "aberta") }], 0.12]]), w: { pos: O, ry: 0.35, k: KO } }), v = sm(para - 0.2, para + 0.1, tt);
  return { cam, luz: luzT(add3(O, [0.6, 0.8, 0]), 4), foco: add3(O, [0.6, 1, 0.4]), faixa: 3, boke: 1.0, ao: 0.3,
    nos: (<><Fundao t={t} /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={2048} seed={1} semMola ol={0.55} cabeca={<OrelhaG />} /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1152} seed={6} cabeca={<CartolaPapel inc={0.16 + 0.12 * v * Math.sin(tt * 30)} />} /><Drone p={D} r={[0.14 * Math.sin(tt * 5), -2.4 + 5.5 * (1 - ease("out", tt / para)), 0.1 * Math.sin(tt * 7)]} s={1.75} t={t} />{v > 0.1 ? [0, 1, 2, 3, 4].map((i) => { const u = (tt * 3 + i / 5) % 1; return <Seg key={i} a={add3(D, [-0.7 - 1.0 * u, -0.25 + 0.16 * i - 0.1, 0.1])} b={add3(D, [-1.0 - 1.1 * u, -0.27 + 0.16 * i - 0.1, 0.1])} r={0.012 * Math.sin(PI * u)} c="#ffffff" noOl />; }) : null}</>) };
};
const p157b = (c: Ctx): Saida => {
  const { t, tt } = c, xo = 0.42, cam: Cam = { p: [6, 7.5, 58 - 2 * tt], l: [1.2, 15.2, 0], fov: 35, far: 1200 }, vai = win(tt, xo - 0.06, xo + 0.3, 0.1);
  const g: At = (u) => gOmbro(u, seq(u, [[0, [F.tedio, { ny: 0.3, gx: 0.7, m1: [0.5, -0.3, 0.4], h1: "aberta" }]], [0.12, [F.bravo, { line: 0, ny: 0.34, gx: 0.8, o0: 0.5, o1: 0.5, m1: [0.72, 0.95, 0.1], h1: "aberta" }], 0.16, "back"], [xo, { m1: [0.95, 0.25, 0.42] }, 0.09, "in"], [xo + 0.16, { m1: [0.7, 0.85, 0.15] }, 0.12], [0.86, [F.sorriso, { ny: 0, o0: 0, o1: 0, fe: 1, m1: [0.4, -0.6, 0.3] }], 0.18]])), j = solve(HEROI, g(tt).p, g(tt).w), O = ombroW(j), D: V3 = kf3(tt, [[0, add3(O, [5.4, 3.2, 1])], [xo, add3(O, [5.0, 3.0, 1.2]), "sm"], [1.27, add3(O, [22, -6, 4]), "out"]]);
  return { cam, luz: luzT([1, 14, 0], 20, [-0.8, 0.55, 0.45]), foco: 58, faixa: 300, boke: 0, ao: 1.2, vin: 0.3,
    nos: (<><Praca15 t={t} /><Multidao g={roda([8, 0, 9], 1.6, 200, 1, 3)} />{[[-34, -40, 9], [-18, -52, 12], [20, -50, 10], [38, -42, 13], [52, -58, 9], [-52, -56, 11]].map(([x, z, n], i) => <Predio key={i} p={[x, 0, z]} n={n} w={13} d={9} c={["#ffd9b0", "#e4ccff", "#ffc7dc", "#bfe3ff", "#ffe98f", "#ffb3a1"][i]} />)}<Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={1024} seed={1} semMola cabeca={<OrelhaG />} /><Vivo d={LIAD} at={() => ({ p: P0(F.susto, { ag: 0.5, ...both([0.1, 0.4, 0.6], "aberta") }), w: { pos: O, ry: 0.4, k: 0.95 } })} t={tt} t0={0} cam={cam.p} q={256} seed={6} cabeca={<CartolaPapel inc={0.2} />} /><Drone p={D} r={[0.3 * vai, 0.4 + 9 * Math.max(0, tt - xo), 1.2 * Math.max(0, tt - xo) * 4]} s={4.4} t={t} /></>) };
};
// ---------------- 15.8 · o grito ----------------
const p158a = (c: Ctx): Saida => {
  const { t, tt } = c, pas = 0.24, g: At = (u) => gOmbro(u, { ...F.tedio, ny: 0.3, sh: 0.35 }), j = solve(HEROI, g(tt).p, g(tt).w), O = ombroW(j), esc = 0.5 * sm(pas, 0.7, tt), cam: Cam = { p: add3(O, [1.1, 1.2, 5.2]), l: add3(O, [0.45, 0.8, 0]), fov: 42, roll: 0.16 * sm(pas - 0.04, pas + 0.16, tt), far: 900 };
  const li: At = (u) => { const e = 0.5 * sm(pas, 0.7, u); return { p: seq(u, [[0, [F.espanto, { ag: 0.45, ny: 0.5, gx: 0.8, mo: 0.2, ...both([0.2, 0.2, 0.6], "aberta") }]], [pas - 0.06, [F.susto, { sweat: 0.5, ag: 0.5, cp: -0.2, ny: 0.2, ...both([0.7, 0.4, 0.2], "aberta") }], 0.08], [pas + 0.1, [F.susto, { sweat: 1, mo: 0.4, rol: 0.4, ag: 0.7, ...both([0.9, 0.1, 0.2], "aberta") }], 0.12]]), w: { pos: add3(O, [e, -0.42 * e * e - 0.12 * e, 0.1 * e]), ry: 0.3, k: KO } }; };
  const mx = mix(9, -7, cl((tt - 0.02) / 0.5)), q = qMao([-0.1, 0.96, -0.25], [0.3, 0.1, 0.94]), hv = Math.max(0, tt - pas), LH = naCabeca(LIAD, solve(LIAD, li(tt).p, li(tt).w), [0, 0.32, 0]);
  return { cam, luz: luzT(add3(O, [0.4, 0.7, 0]), 4), foco: O, faixa: 2.5, boke: 1.2, tremor: tremor(tt, [[pas, 0.05]]), dom: <Riscos t={c.t} tipo="lado" op={0.6 * win(tt, 0.12, 0.6, 0.08)} dir={-1} n={36} />,
    nos: (<><Fundao t={t} /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={2048} seed={1} semMola ol={0.55} cabeca={<OrelhaG />} /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1152} seed={6} cabeca={tt < pas ? <CartolaPapel inc={0.2} /> : undefined} />{tt >= pas ? <Traco.Provider value={0.0195 * KO}><group position={add3(LH, [-1.2 * hv - 3.4 * hv * hv, 1.7 * hv, 0.5 * hv])} rotation={[hv * 6, hv * 3, hv * 10]} scale={KO}><CartolaPapel y={0} /></group></Traco.Provider> : null}<MaoGigante pose={MAO.aberta} lado={1} p={add3(O, [mx, -2.4, 1.9])} q={q} s={2.44} semManga /><MangaSolta a={add3(O, [mx, -2.4, 1.9])} b={add3(O, [mx + 2, -8, 1])} s={2.44} /></>) };
};
/** agarrada na orelha por fora, de perfil: peito na orelha, rosto virado para a câmera da frente */
const agarrada = (O: V3, E: V3, u: number, o: PoseP): { p: Pose; w: World } => ({ p: { ...P0(o), f0: [0.3, 0.42, 0.55], f1: [0.3, 0.3, 0.6], cp: 0.12 } as Pose, w: { pos: [E[0] + 0.8, E[1] - 1.04, E[2] + 0.42], ry: -PI / 2 - 0.12, k: KO, w0: [add3(E, [0.05, 0.3, -0.5]), 1], w1: [add3(E, [0.0, 0.0, 1.0]), 1] } });
const p158b = (c: Ctx): Saida => {
  const { t, tt } = c, pega = 0.2, g: At = (u) => gOmbro(u, seq(u, [[0, [F.sorriso, { ny: 0 }]], [pega + 0.1, [F.fofo ?? F.sorriso, { nr: 0.05, o0: 0, o1: 0, fe: 1, blush: 0.6 }], 0.14]])), j = solve(HEROI, g(tt).p, g(tt).w), O = ombroW(j), E = orelhaW(j), cam: Cam = { p: add3(E, [1.5, 0.15, 5.2 - 0.5 * tt]), l: add3(E, [0.42, -0.2, 0]), fov: 36, far: 900 };
  const li: At = (u) => { const k = ease("back", u / pega), A = agarrada(O, E, u, seq(u, [[0, [F.susto, { sweat: 0, ny: 0.9 }]], [pega, [F.dor, { sweat: 0.4, mo: 1, mw: 1.1, mr: 0.4, te: 0.2, li: 1, mc: -0.3, tears: 0.7, line: 0, ny: 1.12, np: -0.2, nr: 0.05 * Math.sin(u * 60) }], 0.06, "back"]])); return { p: A.p, w: { ...A.w, pos: mix3(add3(O, [0.5, -0.1, 0.3]), A.w.pos, cl(k)) } }; };
  const im = tt > pega ? 1 : 0;
  return { cam, luz: luzT(E, 3), foco: E, faixa: 2, boke: 0.6, tremor: im ? [0.004 * Math.sin(tt * 90), 0.004 * Math.cos(tt * 77), 0] : [0, 0, 0],
    nos: (<>{im ? <Impacto k="frio" at={add3(E, [0, -0.4, 0])} cam={cam.p} fov={cam.fov} t={tt - pega} d={0.8} /> : <Fundao t={t} />}<Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={2048} seed={1} semMola ol={0.5} cabeca={<OrelhaG tr={0.05 * Math.sin(tt * 40) * im} />} /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1280} seed={6} vida={0} /></>) };
};
const p158c = (c: Ctx): Saida => {
  const { t, tt } = c, u = tt / 0.48, y = mix(11, -6, u * u * 0.8 + 0.2 * u), cam: Cam = { p: [4.6, 16.2, 2.2], l: [6.4, -14, 6.6], fov: 34, far: 900 };
  return { cam, luz: luzT([6, 4, 5], 9), foco: 24, faixa: 60, boke: 0.4, nos: (<><Fundao t={t} roda0={[7.2, 0, 7.4]} /><Traco.Provider value={0.03}><group position={[mix(5.1, 6.6, u), y, mix(3.2, 6.2, u)]} rotation={[tt * 9, tt * 5, tt * 13]} scale={0.95}><CartolaPapel y={0} /></group></Traco.Provider></>) };
};
// ---------------- 15.9 · está vendo? ----------------
const p159 = (c: Ctx): Saida => {
  const { t, tt } = c, g: At = (u) => gOmbro(u, seq(u, [[0, [F.sorriso, { ny: 0.05, gx: 0.2, gy: -0.3, mc: 0.7, cp: -0.05 }]], [0.5, [F.alegre, { ny: 0.05, gx: 0.2, gy: -0.3, blush: 0.4 }], 0.2], [1.0, [F.sorriso, { ny: 0.1, gx: 0.3, mc: 0.75, mw: 0.62, ms: 0, o0: 0.7, o1: 0.7, blush: 0.6, cp: -0.12, np: -0.05 }], 0.18]])), G0 = g(tt), j = solve(HEROI, G0.p, G0.w), O = ombroW(j), E = orelhaW(j), cam: Cam = { p: [7.6 - 0.2 * tt, 19.3, 13.4], l: [1.9, 19.1, 0], fov: 46, far: 900 };
  const li: At = (u) => agarrada(O, E, u, seq(u, [[0, [F.dor, { tears: 0, line: 0, mo: 0.05, ny: 0.9 }]], [0.42, { ny: 0.6 }, 0.1], [0.56, { ny: 1.2 }, 0.12], [0.7, { ny: 0.6 }, 0.12], [0.84, [F.espanto, { o0: 1.1, o1: 0, mo: 0.05, mw: 0.2, ny: 1.0, np: 0.3, gy: -1 }], 0.1], [1.08, [F.dor, { mo: 0.1, tears: 0.3, ny: 0.8, np: 0, sh: 0.8 }], 0.1]]));
  return { cam, luz: luzT([2, 18, 2], 9), foco: 15, faixa: 30, boke: 0, ao: 0.4, vin: 0.28,
    nos: (<><Fundao t={t} /><NuvemFofa p={[-16, 24, -16]} s={3} n={2} /><NuvemFofa p={[14, 27, -20]} s={3.4} n={4} /><Vivo d={HEROI} {...fala((u) => g(u), c, [522.38, 523.5])} cam={cam.p} q={2048} seed={1} semMola ol={0.7} cabeca={<OrelhaG />} /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={768} seed={6} vida={0} /></>) };
};
export const CENA15A: Plano[] = [
  { id: "15.1a", t0: 499.9, f: p151a }, { id: "15.1b", t0: 501.19, f: p151b }, { id: "15.2", t0: 503.07, f: p152 }, { id: "15.3a", t0: 504.92, f: p153a }, { id: "15.3b", t0: 506.59, f: p153b }, { id: "15.3c", t0: 507.9, f: p153c }, { id: "15.4", t0: 508.36, f: p154 },
  { id: "15.5a", t0: 509.72, f: p155a }, { id: "15.5b", t0: 511.14, f: p155b }, { id: "15.5c", t0: 512.8, f: p155c }, { id: "15.6a", t0: 514.32, f: p156a }, { id: "15.6b", t0: 515.71, f: p156b }, { id: "15.7a", t0: 516.79, f: p157a }, { id: "15.7b", t0: 519.03, f: p157b },
  { id: "15.8a", t0: 520.3, f: p158a }, { id: "15.8b", t0: 521.04, f: p158b }, { id: "15.8c", t0: 521.9, f: p158c }, { id: "15.9", t0: 522.38, f: p159 },
];
void anda; void P; void qY; void kf; void kick; void rnd; void INK; void toonM; void Poeira; void mundo;
