// CENA 7 · parte B: a sola, o cadarço de coleira, a banheira de leite e a caixa-d'água de cereal (7.5 a 7.9).
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { B, F, M, P, Pose, PoseP, World, anda, seq, solve } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, kick, mix, mix3, rnd, sm, win } from "./num";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "./malha";
import { Estalo, Poeira, Riscos, tremor } from "./efeitos";
import { Cx, NuvemFofa, chaoM } from "./mundo";
import { Halo } from "./coisas";
import { At, both, mundo } from "./util-l2";
import { AVO, Avo, CaixaCereal, Lapis } from "./coisas-l2";
import { EscadaL } from "./coisas-l1";
import { MAO, MangaSolta, MaoGigante, mixMao, pulsoEm, qMao } from "./mao-gigante";
import { KL, LIAD } from "./cena22b";
import { VIZINHO, comum } from "./gente-fila";
import { BaldeTinta, Banheira, CaixaDagua, CaminhaoLeite, Cone, KG, PanelaCap, Patinho, Sola } from "./coisas-l4";
import { Bici, Bairro, Caramelo, Ceu7, Chao7, Luz7, Predio, Rua7, CasaDeles } from "./lugar-rua";
import { G0, giga } from "./cena07";

const LAR = "#ff8a1f";
/** fio de chiclete entre dois pontos: afina no meio */
const Chiclete: React.FC<{ a: V3; b: V3; f?: number }> = ({ a, b, f = 0.12 }) => (<>{Array.from({ length: 7 }, (_, i) => { const q = (u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u) - f * 4 * u * (1 - u), mix(a[2], b[2], u)]; const w = (u: number) => 0.045 - 0.12 * u * (1 - u); return <Seg key={i} a={q(i / 7)} b={q((i + 1) / 7)} r={w(i / 7)} r2={w((i + 1) / 7)} c="#ff9ac8" ol={0.7} />; })}</>);
/** corda grossa (o cadarço dele) passando por pontos */
const Cadarco: React.FC<{ pts: V3[]; r?: number }> = ({ pts, r = 0.07 }) => { const g = React.useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 60, r, 10), [JSON.stringify(pts), r]); React.useEffect(() => () => g.dispose(), [g]); return <TM geo={g} c="#fff6e4" />; };

// ---------------- 7.5 · ele levanta o pé ----------------
const p75a = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-7 + 0.8 * tt, 10, 62], l: [1.8, 14.6, 8], fov: 35, far: 900 }, oba = 0.12 * Math.sin(tt * 9);
  const g: At = (u) => ({ p: seq(u, [[0, [F.neutro, { ...both([0.2, -0.8, 0.2]) }]], [0.1, [F.desconfia, { f0: [0.62, 0.62, 0.62], p0: -1.15, t0: 0.5, rol: 0.12, cp: 0.06, np: 0.34, ny: -0.42, gy: -0.6, gx: -0.6, m1: [0.86, 0.14, 0.1], h1: "aberta", m0: [0.75, 0.05, 0.3], h0: "aberta" }], 0.26, "back"], [0.5, [F.murcha, { np: 0.5, mv: 0.4, blush: 0.6 }], 0.14]]), w: giga({ ry: 0.06 }) }), s = g(tt); s.p = { ...s.p, rol: s.p.rol + 0.03 * oba };
  const j = solve(HEROI, s.p, s.w), pe = j.ank[0].clone().applyMatrix4(j.root), P1: V3 = [pe.x, pe.y, pe.z];
  return { cam, luz: <Luz7 hora="manha" alvo={[2, 12, 9]} r={24} />, foco: 52, faixa: 80, boke: 0, ao: 1.8, vin: 0.28,
    nos: (<><Ceu7 hora="manha" t={t} /><Chao7 /><Bairro t={t} filas={3} /><CasaDeles t={t} />{/* os prédios longe do braço aberto dele: mais perto, a mão entrava pela fachada */}<Predio p={[21.4, 0, 3.2]} n={6} w={10} d={9} c="#ffc9b0" /><Predio p={[33, 0, 1.6]} n={4} w={11} d={9} c="#c9e6ff" /><Vivo d={HEROI} at={() => s} t={tt} t0={0} cam={cam.p} q={768} seed={1} semMola />
      <Bici p={add3(P1, [-0.3, 1.7, 1.9])} r={[0.15, -0.2, 0.6]} s={2.3} /><Cone p={add3(P1, [-0.5, -0.9, 1.7])} r={[1.3, 0, 0.3]} s={2.6} /><Vivo d={LIAD} at={(u) => ({ p: seq(u, [[0, [F.espanto, { np: -0.5, gy: 1 }]]]), w: { pos: [P1[0] - 2.6, 0, P1[2] + 3.4], ry: 0.6 + PI * 0.6, k: KL } })} t={tt} t0={0} cam={cam.p} q={128} lod={2} semMola /><NuvemFofa p={[-17, 25, -2]} s={2.4} n={2} /><NuvemFofa p={[16, 30, -6]} s={2.2} n={4} /></>) };
};
/** o estúdio da sola: tudo nas mesmas medidas de 7.5b a 7.6 (e de 15.20 e 27.6) */
export const SOLA = { p: [0.35, 3.1, 9] as V3, h: 4.9 };
const noSola = (x: number, y: number, z = 0): V3 => [SOLA.p[0] + x * SOLA.h, SOLA.p[1] - y * SOLA.h, SOLA.p[2] + z];
/** «sola»: de frente, parada. Volta em 15.20 e 27.6 */
export const camSola = (): Cam => ({ p: [0.1, 2.9, 16.6], l: [0.1, 3.02, 9], fov: 40 });
const Fundo75: React.FC<{ t: number }> = ({ t }) => (<><Rua7 t={t} hora="manha" filas={2} /><group>{/* a canela sobe atrás da sola */}<Seg a={[0.35, 1.6, 7.6]} b={[0.9, 9.5, 5.4]} r={1.15} c="#33407a" /></group></>);
const p75b = (c: Ctx): Saida => {
  const { t, tt } = c, solta = 0.3, cam: Cam = { p: [-2.5, 1.25, 14.4], l: [-0.45, 1.42, 9.4], fov: 38 }, b1 = noSola(-0.12, 0.37, 0.12), cp = tt < solta ? mix3(add3(b1, [-0.12, 0, 0.12]), add3(b1, [-0.62, -0.2, 0.5]), ease("in", tt / solta)) : add3(b1, [-1.05, -0.28 - 0.3 * sm(solta, solta + 0.2, tt), 0.75]), cai = Math.max(0, tt - 0.42);
  const li: At = (u) => ({ p: seq(u, [[0, [F.forca, { pit: -0.16, cp: -0.1, ag: 0.2, np: -0.05, gx: 0.6, ...both([0.02, 0.05, 0.95], "aberta") }]], [solta, [F.espanto, { pit: -0.36, mo: 0.3 }], 0.06], [solta + 0.14, [F.alegre, { pit: 0, ag: 0.05, ny: -0.4, ...both([0.1, 0.4, 0.7], "aberta") }], 0.16, "back"]]), w: { pos: [-1.5 - 0.3 * sm(solta, solta + 0.12, u), 0, 9.95], ry: PI / 2 - 0.1 - 1.1 * sm(solta + 0.06, solta + 0.24, u), k: KL } });
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 2, 9.6]} r={4.6} />, foco: [-0.9, 1.2, 9.9], faixa: 2.2, boke: 1.2, tremor: tremor(tt, [[solta, 0.03], [0.62, 0.02]]),
    nos: (<><Fundo75 t={t} /><Sola p={SOLA.p} h={SOLA.h} r={[0.02 * kick(tt - solta, 24, 7), 0, 0.02 * kick(tt - solta, 20, 7)]} /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={768} seed={4} cabeca={<PanelaCap />} /><Cone p={cp} r={tt < solta ? [PI / 2 - 0.7, 0, 0.5] : [0.2, 0, 0.5 - 3 * (tt - solta)]} s={1.05} />
      {tt < solta ? [-0.08, 0, 0.07].map((d, i) => <Chiclete key={i} a={add3(b1, [d, d * 0.8, -0.1])} b={add3(cp, [d * 0.6, 0.05 + d, -0.05])} f={0.1 * (1 - tt / solta)} />) : null}<Estalo p={add3(b1, [-0.1, 0, 0.2])} t={tt - solta} s={0.9} cam={cam.p} c="#fff3a0" />
      <Bici p={[noSola(0.05, 0.1)[0] + 0.2 * cai, Math.max(0.05, noSola(0, 0.1)[1] - 9 * cai * cai), 9.35 + 1.1 * cai]} r={[0.1 + cai * 2, 0.2, 0.55 - cai * 3]} s={1.5} />{tt < 0.46 ? <Chiclete a={noSola(0.02, 0.1, 0.03)} b={add3(noSola(0.05, 0.1), [0, 0.2, 0.3])} f={0.05} /> : null}</>) };
};
/** a Lia na escada, com o rolo de cabo comprido; `ponta` = onde o rolo encosta */
const EY = 1.62, EX = -1.5;
const LiaPinta: React.FC<{ at: At; tt: number; cam: V3; ponta?: V3; giro?: number; treme?: number; tinta?: number }> = ({ at, tt, cam, ponta, giro = 0, treme = 0 }) => { const s = at(tt), j = solve(LIAD, s.p, s.w), h = mundo(j, 1), tr = 0.05 * Math.sin(tt * 60) * treme; return (<group position={[tr, 0, 0]}><EscadaL a={[-1.98, 0, 11.0]} b={[-0.7, 4.8, 9.12]} l={0.62} passo={0.34} c="#ff8a5f" r={0.045} /><Vivo d={LIAD} at={at} t={tt} t0={0} cam={cam} q={896} seed={4} cabeca={<PanelaCap />} /><group position={[EX - 0.62, EY - 0.42, 10.5]}><BaldeTinta p={[0, 0, 0]} s={1.25} /></group>
  {ponta ? <CaboRolo a={h} b={ponta} giro={giro} /> : null}</group>); };
const CaboRolo: React.FC<{ a: V3; b: V3; giro: number }> = ({ a, b, giro }) => { const cb = add3(b, [-0.2, -0.05, 0.16]); return (<><Seg a={add3(a, [(a[0] - cb[0]) * 0.18, (a[1] - cb[1]) * 0.18, (a[2] - cb[2]) * 0.18])} b={cb} r={0.028} c="#ffd23f" /><Seg a={cb} b={add3(b, [-0.2, 0, 0.12])} r={0.016} c="#b9c4dc" /><group position={add3(b, [0, 0, 0.12])} rotation={[giro, 0, 0]}><TM geo={GEO.cyl} c={LAR} r={[0, 0, PI / 2]} s={[0.24, 0.36, 0.24]} /></group><TM geo={GEO.cyl} c="#dfe6f6" p={add3(b, [-0.2, 0, 0.12])} r={[0, 0, PI / 2]} s={[0.07, 0.05, 0.07]} /></>); };
const naEscada = (o: Partial<World> = {}): World => ({ pos: [EX, EY, 10.62], ry: PI / 2 - 0.22, k: KL, ...o });
const p75c = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-3.6, 2.6, 15.0], l: [-0.55, 2.62, 9.6], fov: 34 }, toca = 0.5, tr = win(tt, toca + 0.06, 9, 0.08);
  const li: At = (u) => ({ p: seq(u, [[0, [F.neutro, { o0: 0, o1: 0.95, b0: -0.4, b1: 0.6, mo: 0.12, mc: 0.4, mw: 0.34, fg: 1, ny: -0.05, np: -0.06, gx: 0.6, m0: [0.0, 0.22, 0.92], h0: "joia", m1: [0.15, -0.6, 0.5], h1: "punho" }]], [0.24, { nr: 0.16, m0: [0.0, 0.3, 0.9] }, 0.12], [toca - 0.12, [F.determinado, { nr: 0, m0: [0.1, -0.5, 0.5], h0: "punho", m1: [0.05, 0.16, 0.95] }], 0.12]]), w: naEscada() });
  return { cam, luz: <Luz7 hora="manha" alvo={[-0.6, 2.4, 9.8]} r={3.4} />, foco: [-1.5, 2.5, 10.5], faixa: 1.8, boke: 1.4,
    nos: (<><Fundo75 t={t} /><Sola p={SOLA.p} h={SOLA.h} r={[0, 0, 0.03 * Math.sin(tt * 55) * tr]} /><LiaPinta at={li} tt={tt} cam={cam.p} treme={tr} ponta={mix3([-0.9, 2.2, 9.9], noSola(0, 0.2, 0.02), ease("io", (tt - toca + 0.14) / 0.16))} /></>) };
};
/** lá em cima: o riso preso */
const p75d = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-1.5, 17.5, 32], l: [0.6, 22.0, 9], fov: 33, far: 900 };
  const g: At = (u) => { const q = 0.02 * Math.sin(u * 62), p = seq(u, [[0, [F.nervoso, { sweat: 0, o0: 1.1, o1: 1.1, rol: 0.1, m1: [0.86, 0.14, 0.1], h1: "aberta", m0: [-0.05, -0.12, 0.6], h0: "punho", np: 0.24 }]], [0.1, [F.vergonha, { puff: 1.3, mv: 0.6, o0: 0, o1: 0, fe: 1, blush: 1, tears: 0.3, sh: 0.8, np: 0.14 }], 0.12, "back"], [0.42, { np: 0.3, nr: 0.16, puff: 1.5 }, 0.12]]); return { p: { ...p, nr: p.nr + q * 2, cp: p.cp + q, sq: p.sq + q }, w: giga({ ry: -0.06 }) }; };
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 20, 9]} r={13} />, foco: 24, faixa: 40, boke: 0, ao: 1.4,
    nos: (<><Ceu7 hora="manha" t={t} /><Chao7 /><Bairro t={t} filas={3} /><Predio p={[15.5, 0, 4.6]} n={6} w={10} d={9} c="#ffc9b0" /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={1280} seed={1} /><NuvemFofa p={[-15, 24, -4]} s={2.2} n={2} /><NuvemFofa p={[15, 28, -8]} s={2.0} n={4} /></>) };
};
const p75e = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-3.6, 2.6, 15.0], l: [-0.75, 2.62, 9.6], fov: 32 }, tr = 1 - sm(0.2, 0.36, tt);
  const li: At = (u) => ({ p: seq(u, [[0, [F.nervoso, { sweat: 0, o0: 0, o1: 0, ...both([0.6, 0.2, 0.5], "aberta"), sh: 0.5 }]], [0.14, [F.bravo, { ny: 0.45, np: -0.42, gy: 1, gx: 0.4, mo: 0.5, te: 0.3, m0: M.quadril, h0: "punho", m1: [0.4, 0.86, 0.5], h1: "aponta" }], 0.14, "back"], [0.42, { m1: [0.3, 0.92, 0.56], mo: 0 }, 0.08]]), w: naEscada({ ry: 0.75 }) });
  return { cam, luz: <Luz7 hora="manha" alvo={[-0.6, 2.4, 9.8]} r={3.4} />, foco: [-1.5, 2.5, 10.5], faixa: 1.8, boke: 1.4,
    nos: (<><Fundo75 t={t} /><Sola p={SOLA.p} h={SOLA.h} r={[0, 0, 0.03 * Math.sin(tt * 55) * tr]} /><LiaPinta at={li} tt={tt} cam={cam.p} treme={tr} /><Gota7 p={[EX - 0.3, EY - 0.2, 10.7]} t={tt - 0.02} /></>) };
};
const Gota7: React.FC<{ p: V3; t: number }> = ({ p, t }) => { if (t < 0 || t > 0.6) return null; return <TM geo={GEO.sph} c={LAR} p={[p[0] - 0.2 * t, p[1] + 0.8 * t - 4.6 * t * t, p[2] + 0.3 * t]} s={[0.07, 0.1, 0.07]} ol={0.7} />; };
// ---------------- 7.6 · um risco e uma seta ----------------
const p76a = (c: Ctx): Saida => {
  const { t, tt } = c, u = ease("io", (tt - 0.12) / 0.86), pt = noSola(0.004 + 0.004 * Math.sin(u * 12), mix(0.2, -0.27, u), 0.01), cam = camSola();
  const li: At = (x) => { const v = ease("io", (x - 0.12) / 0.86); return { p: { ...seq(x, [[0, [F.determinado, { ny: -0.08, gx: 0.8, mo: 0.14, mc: 0.5, mw: 0.34, m0: [0.05, -0.1, 0.8], h0: "punho", h1: "punho" }]], [1.0, [F.sorriso, { ny: -0.1, np: -0.3 }], 0.12]]), m1: [0.0, mix(-0.2, 0.75, v), mix(0.95, 0.62, v)], np: mix(0.06, -0.42, v), gy: mix(-0.3, 0.7, v) } as Pose, w: naEscada() }; };
  return { cam, luz: <Luz7 hora="manha" alvo={[0.1, 3, 9.6]} r={4.6} />, foco: [0, 3, 9.6], faixa: 4, boke: 0.8,
    nos: (<><Fundo75 t={t} /><Sola p={SOLA.p} h={SOLA.h} risco={u} /><LiaPinta at={li} tt={tt} cam={cam.p} ponta={pt} giro={-u * 19} />{[0.3, 0.55, 0.8].map((a, i) => <Gota7 key={i} p={noSola(0.02 * (i - 1), mix(0.2, -0.27, ease("io", (a - 0.12) / 0.86)), 0.2)} t={tt - a} />)}</>) };
};
const p76b = (c: Ctx): Saida => {
  const { t, tt } = c, cam = camSola(), a = cl(tt / 0.2), b = cl((tt - 0.24) / 0.2), topo: [number, number] = [0, -0.29], pt: V3 = tt < 0.22 ? noSola(-0.105 * a, topo[1] + 0.115 * a, 0.01) : noSola(0.105 * b, topo[1] + 0.115 * b, 0.01);
  const li: At = (x) => ({ p: seq(x, [[0, [F.determinado, { ny: -0.08, np: -0.42, gx: 0.7, gy: 0.7, mo: 0.16, mc: 0.5, mw: 0.34, m0: [0.05, 0.1, 0.8], h0: "punho", m1: [0, 0.75, 0.62], h1: "punho" }]], [0.2, { m1: [0.16, 0.72, 0.6], nr: 0.1 }, 0.08], [0.42, { m1: [0.04, 0.6, 0.7], nr: -0.05 }, 0.1]]), w: naEscada() });
  return { cam, luz: <Luz7 hora="manha" alvo={[0.1, 3, 9.6]} r={4.6} />, foco: [0, 3, 9.6], faixa: 4, boke: 0.8,
    nos: (<><Fundo75 t={t} /><Sola p={SOLA.p} h={SOLA.h} risco={1} seta={0.5 * a + 0.5 * b} /><LiaPinta at={li} tt={tt} cam={cam.p} ponta={pt} giro={-tt * 20} /></>) };
};
/** a assinatura: uma mãozinha laranja no pé da seta */
const p76c = (c: Ctx): Saida => {
  const { t, tt } = c, bate = 0.1, sai = 0.24, cam: Cam = { p: [-0.25, 1.2, 14.1], l: [-0.05, 1.28, 9.6], fov: 36 }, alvo = noSola(0.0, 0.365, 0.06), v = ease("io", (tt - sai) / 0.2);
  const li: At = (u) => ({ p: seq(u, [[0, [F.determinado, { ny: -0.3, np: -0.1, gx: 0.6 }]], [sai + 0.02, [F.alegre, { ny: -0.1, np: -0.1, m1: [0.7, 0.3, 0.55], h1: "aberta", m0: M.quadril, h0: "punho", cp: -0.12 }], 0.16, "back"], [0.52, [F.sagaz, { np: -0.14, ny: 0.1 }], 0.1]]), w: { pos: [mix(-0.46, -1.0, ease("io", (u - sai) / 0.2)), 0, mix(9.75, 10.3, ease("io", (u - sai) / 0.2))], ry: mix(2.2, 0.32, ease("io", (u - sai + 0.04) / 0.22)), k: KL, w1: [mix3(add3(alvo, [-0.3, -0.2, 0.5]), add3(alvo, [0, -0.02, 0.04]), ease("in", u / bate)), 1 - sm(sai, sai + 0.1, u)] } });
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1.4, 9.8]} r={2.6} />, foco: [-0.4, 1.1, 10], faixa: 1.4, boke: 1.5, tremor: tremor(tt, [[bate, 0.03]]),
    nos: (<><Fundo75 t={t} /><Sola p={SOLA.p} h={SOLA.h} risco={1} seta={1} mao={tt > sai ? 1 : 0} /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={1152} seed={4} cabeca={<><PanelaCap pulo={0.1 * Math.max(0, kick(tt - 0.46, 26, 9))} />{tt > sai + 0.04 ? <><mesh geometry={GEO.sphL} material={toonM(LAR)} position={[0.03, -0.03, 0.5]} scale={[0.09, 0.075, 0.03]} />{tt > 0.46 ? <TM geo={GEO.capo} c={LAR} p={[0.2, 0.68, 0.34]} s={[0.12, 0.1, 0.1]} ol={0.6} /> : null}</> : null}</>} mao1={<TM geo={GEO.sph} c={LAR} p={[0, 0.12, -0.05]} s={[0.2, 0.26, 0.05]} noOl />} />
      {tt > bate && tt < bate + 0.14 ? Array.from({ length: 8 }, (_, i) => { const an = (i / 8) * PI * 2, r = 0.16 + 1.6 * (tt - bate); return <TM key={i} geo={GEO.sphL} c={LAR} p={add3(alvo, [Math.cos(an) * r, Math.sin(an) * r, 0.05])} s={0.05} ol={0.6} />; }) : null}{tt > 0.3 && tt < 0.46 ? <TM geo={GEO.sph} c={LAR} p={[-0.88, mix(3.2, 1.34, ease("in", (tt - 0.3) / 0.16)), 10.4]} s={[0.05, 0.1, 0.05]} ol={0.6} /> : null}</>) };
};
// ---------------- 7.7 · «Para todo mundo saber de quem você é.» ----------------
const SENHORA = { ...comum(11), id: "senhora7", k: 0.6 } as typeof VIZINHO;
const p77a = (c: Ctx): Saida => {
  const { t, tt } = c, x = -1.9 + 1.75 * cl(tt / 0.82), sen = 0.5, cam: Cam = { p: [mix(-0.5, 0.35, tt), 0.92, 16.4], l: [mix(-0.2, 0.5, tt), 1.12, 11.7], fov: 39 }, passo = (tt + 0.18) / 0.5, fp = passo % 1, lado = Math.floor(passo) % 2;
  const li: At = (u) => { const a = anda(u * 11, 1), an = u < 0.82; return { p: { ...seq(u, [[0, [F.prosa, { fg: 1, np: -0.3, ny: 0.1, o0: 0.35, o1: 0.35, m0: [0.0, -0.1, -0.5], h0: "punho", m1: M.quadril, h1: "punho" }]], [0.7, { ny: 0.35, gx: 0.8, np: -0.14, o1: 0.7 }, 0.12]]), ...(an ? { f0: a.f0, f1: a.f1, p0: a.p0, p1: a.p1, bob: a.bob } : {}) } as Pose, w: { pos: [-1.9 + 1.75 * cl(u / 0.82), 0.1, 11.75], ry: PI / 2 - 0.42, k: KL } }; }, jl = solve(LIAD, li(tt).p, li(tt).w), hl = mundo(jl, 0);
  const se: At = (u) => ({ p: seq(u, [[0, [F.sorriso, { ny: -0.2, m0: M.baixo, m1: [0.2, -0.5, 0.4], h1: "punho" }]], [sen - 0.14, [F.prosa, { np: 0.36, gy: -0.8, gx: -0.4, m0: [0.1, -0.55, 0.7], h0: "aponta" }], 0.12, "back"], [sen + 0.2, [F.sorriso, { np: 0.05, gy: 0 }], 0.14]]), w: { pos: [1.95, 0.1, 11.6], ry: -0.5, k: 0.6 } });
  const g: At = (u) => { const q = (u + 0.18) / 0.5, f = q % 1, l = Math.floor(q) % 2, up = 0.2 * Math.sin(PI * f), z = mix(-0.34, 0.34, ease("io", f)); return { p: { ...seq(0, [[0, gigP]]), f0: l ? [0.02, up, z] : [0.02, 0, -z], f1: l ? [0.02, 0, -z] : [0.02, up, z] } as Pose, w: giga({ pos: [-7.5 + 6.2 * u, 0, 8.2], ry: PI / 2 }) }; }, pg = -7.5 + 6.2 * tt;
  return { cam, luz: <Luz7 hora="manha" alvo={[0.2, 1, 11.4]} r={3.6} />, foco: [0.2, 0.9, 11.7], faixa: 1.8, boke: 1.4, ao: 0.3, tremor: tremor(tt, [[0.32, 0.03], [0.82, 0.03]]),
    nos: (<><Rua7 t={t} hora="manha" filas={2} /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={256} seed={1} semMola lod={0} ol={0.45} /><Cadarco pts={[hl, [hl[0] - 0.5, hl[1] - 0.1, 11.5], [pg + 5.6, 1.0, 10.6], [pg + 4.0, 1.9, 9.2]]} r={0.055} /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={768} seed={4} /><Vivo d={SENHORA} at={se} t={tt} t0={0} cam={cam.p} q={640} seed={8} />
      <Caramelo p={[1.15, 0.1, 11.95]} ry={PI + 0.35} t={t} senta={ease("back", (tt - sen) / 0.14)} olha={0.35} s={1.15} /><Cadarco pts={[mundo(solve(SENHORA, se(tt).p, se(tt).w), 1), [1.7, 0.75, 12], [1.12, 0.52, 11.98]]} r={0.016} /><Poeira p={[pg + 3.5, 0.05, 10]} t={fp * 0.5} s={0.6} n={8} dur={0.35} />{void lado}</>) };
};
const gigP: PoseP = P(F.sorriso, { np: 0.4, ...both([0.14, -0.9, 0.14]) });
const p77b = (c: Ctx): Saida => {
  const { t, tt } = c, manda = 0.1, cai = 0.52, pu = Math.max(0, kick(tt - cai, 10.5, 3.6)), cam: Cam = { p: [-1.9, 1.0, 33.4], l: [0.1, 11.6, 8.4], fov: 64, far: 900 };
  const sent = (u: number) => ease("in", (u - manda - 0.12) / (cai - manda - 0.12));
  const g: At = (u) => ({ p: seq(u, [[0, [F.desconfia, { np: 0.6, gy: -0.8, ...both([0.14, -0.9, 0.14]) }]], [manda + 0.12, [F.tedio, { ag: 0.9, f0: [0.2, 0.36, 0.86], f1: [0.2, 0.3, 0.92], t0: 0.5, t1: 0.5, np: 0.5, ...both([0.42, -0.7, 0.2], "aberta") }], cai - manda - 0.12, "in"], [cai, { sq: -0.1, ...both([0.62, -0.2, 0.2], "aberta") }, 0.06], [cai + 0.12, [F.sorriso, { sq: 0, np: 0.52, gy: -0.7, blush: 0.4, ...both([0.02, -0.8, 0.5], "aberta") }], 0.18, "back"]]), w: giga({ pos: [G0[0], YSENT * sent(u), G0[2]] }) });
  const li: At = (u) => ({ p: seq(u, [[0, [F.prosa, { fg: 1, np: -0.1, ny: 0.5, o0: 0.35, o1: 0.35, m1: [0.5, 0.5, 0.5], h1: "aponta", m0: M.quadril, h0: "punho" }]], [manda, { m1: [0.3, -0.7, 0.7], np: 0.1 }, 0.1, "back"], [cai + 0.3, [F.sagaz, { ny: 0.2, gx: 0.9, np: -0.1, m1: M.quadril, h1: "punho" }], 0.14]]), w: { pos: [-1.55, 0.34 * pu, 27.9], ry: 0.2, k: KL } });
  const se: At = (u) => ({ p: seq(u, [[0, [F.espanto, { np: -0.6, ny: -0.3, gy: 1, m0: M.baixo, m1: [0.2, -0.5, 0.4], h1: "punho" }]], [cai, [F.susto, { np: -0.2, ...both([0.1, 0.1, 0.7], "aberta") }], 0.1], [cai + 0.26, [F.espanto, { np: 0.1, gy: -0.4, ...both([-0.2, -0.3, 0.6], "aberta") }], 0.12]]), w: { pos: [0.75, 0.3 * pu, 27.7], ry: -0.3, k: 0.6 } }), voa = cl((tt - cai) / 0.34);
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 7, 9]} r={16} />, foco: 10, faixa: 60, boke: 0, ao: 1.2, tremor: tremor(tt, [[cai, 0.09]]),
    nos: (<><Ceu7 hora="manha" t={t} /><Chao7 /><group position={[0, 0.85 * Math.max(0, kick(tt - cai - 0.03, 12, 4.2)), 0]}><Bairro t={t} filas={2} /><CasaDeles t={t} /></group><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={896} seed={1} semMola />{[-6, 6].map((x) => <Poeira key={x} p={[x, 0.2, 12]} t={tt - cai} s={2.4} n={9} dur={0.6} />)}<Poeira p={[0, 0.2, 14]} t={tt - cai} s={2} n={8} dur={0.5} /><Vivo d={LIAD} at={li} t={tt} t0={0} cam={cam.p} q={768} seed={4} /><Vivo d={SENHORA} at={se} t={tt} t0={0} cam={cam.p} q={512} seed={8} />
      <Caramelo p={tt < cai ? [-0.05, 0, 28.1] : mix3([-0.05, 0, 28.1], [0.62, 0.78, 28.02], voa).map((v, i) => (i === 1 ? v + 1.3 * voa * (1 - voa) : v)) as V3} ry={tt < cai ? PI + 0.4 : -0.6} t={t} senta={1} susto={sm(cai, cai + 0.05, tt)} s={1.15} /></>) };
};
// ---------------- 7.8 · a banheira de leite ----------------
const BANH: V3 = [0.7, 0.1, 11.75];
const p78a = (c: Ctx): Saida => {
  const { t, tt } = c, enche = ease("sm", (tt - 0.05) / 1.1), prova = 1.0, cam: Cam = { p: [mix(2.3, 1.9, tt / 1.7), 1.95, 15.0], l: [0.4, 0.78, 11.7], fov: 38 };
  const av: At = (u) => ({ p: seq(u, [[0, [F.determinado, { np: 0.2, gy: -0.6, gx: 0.4, ...both([-0.1, -0.2, 0.85], "punho") }]], [prova - 0.16, { np: 0.3 }, 0.1], [prova, [F.tedio, { np: 0.24, cp: 0.3, gy: -0.7, gx: 0.5, m1: [0.3, -0.62, 0.5], e1: 0.7, h1: "punho" }], 0.14], [prova + 0.3, [F.esperanca, { cp: 0.05, np: 0, gy: 0.2, gx: 0.2, mc: 0.6, m1: [0.25, 0.3, 0.6], h1: "joia" }], 0.16, "back"]]), w: { pos: [-0.62, 0.1, 12.0], ry: 0.95, k: 0.53 } }), ja = solve(AVO, av(tt).p, av(tt).w), bico: V3 = tt < prova - 0.1 ? add3(mundo(ja, 1), [0.16, 0.04, 0.02]) : [-0.35, 0.16, 12.6], jorra = tt < prova - 0.12;
  return { cam, luz: <Luz7 hora="manha" alvo={[0.3, 0.8, 11.6]} r={3} />, foco: [0.2, 0.8, 11.9], faixa: 1.7, boke: 1.4,
    nos: (<><Rua7 t={t} hora="manha" filas={2} /><CaminhaoLeite p={[-3.5, 0, 9.0]} ry={0.05} t={t} /><Banheira p={BANH} leite={0.1 + 0.9 * enche} t={t} s={1.05} /><Avo at={av} t={tt} t0={0} cam={cam.p} q={1024} seed={4} /><Cadarco pts={[bico, add3(bico, [-0.35, -0.02, 0.12]), [-1.5, 0.16, 12.2], [-2.4, 0.2, 10.8], [-2.9, 1.0, 9.9]]} r={0.045} />
      {jorra ? <><Seg a={bico} b={[BANH[0] - 0.42, mix(0.42, 0.72, enche), BANH[2]]} r={0.05} r2={0.07} c="#ffffff" mk="skin" />{[0, 1, 2, 3, 4].map((i) => { const u = (tt * 3.4 + i / 5) % 1; return <TM key={i} geo={GEO.sphL} c="#ffffff" mk="skin" p={[BANH[0] - 0.42 + 0.3 * u * Math.cos(i * 2.2), mix(0.45, 0.74, enche) + 0.5 * u * (1 - u), BANH[2] + 0.3 * u * Math.sin(i * 2.2)]} s={0.05 * (1 - 0.6 * u)} ol={0.6} />; })}</> : null}</>) };
};
/** dois dedos de gigante pegam a banheira pela borda, mindinho em pé */
const p78b = (c: Ctx): Saida => {
  const { t, tt } = c, pega = 0.24, sobe = ease("in", (tt - pega - 0.06) / 0.4), b: V3 = add3(BANH, [0, 3.4 * sobe, 0]), cam: Cam = { p: [2.5, 1.5 + 1.2 * sobe, 16.4], l: [0.5, 1.25 + 2.4 * sobe, 11.6], fov: 42 }, em: V3 = tt < pega ? mix3([1.75, 3.4, 11.8], [1.55, 0.98, 11.8], ease("io", tt / pega)) : add3(b, [0.85, 0.88, 0.04]), q = qMao([-0.72, -0.66, 0.12], [0.5, 0.72, 0.42]), pose = MAO.pinca, s = 1.35, pu = pulsoEm(pose, 1, 0, em, q, s);
  const av: At = (u) => ({ p: seq(u, [[0, [F.sorriso, { np: -0.3, gy: 0.9, m0: M.quadril, h0: "punho" }]], [0.3, { np: -0.6, ny: 0.2 }, 0.2]]), w: { pos: [-0.75, 0.1, 12.0], ry: 0.6, k: 0.53 } });
  return { cam, luz: <Luz7 hora="manha" alvo={[0.5, 1.6, 11.6]} r={4} />, foco: [0.6, 1.1, 11.8], faixa: 2.4, boke: 1.2, ao: 0.3,
    nos: (<><Rua7 t={t} hora="manha" filas={2} /><CaminhaoLeite p={[-3.5, 0, 9.0]} ry={0.05} t={t} /><Banheira p={b} r={[0, 0, 0.05 * Math.sin(tt * 9) * sobe]} leite={1} t={t} s={1.05} /><MaoGigante pose={pose} s={s} p={pu} q={q} semManga /><MangaSolta a={pu} b={add3(pu, [2.6, 2.6, -1.6])} s={s} /><Avo at={av} t={tt} t0={0} cam={cam.p} q={640} seed={4} /></>) };
};
/** a boca dele: xícara, e o bigode de leite com o patinho no meio */
export const Bigode: React.FC<{ u: number; pato?: boolean; limpa?: number }> = ({ u, pato = true, limpa = 0 }) => (/* no quadro em que nasce, u ≈ 1e-14: achatado, sobrava só o contorno */ u < 0.05 ? null : <group position={[0, -0.158, 0.452]} scale={[1, 0.82 * u, 1]}>{[-1, 1].map((k) => (limpa > (k < 0 ? 0.5 : 0.98) ? null : <React.Fragment key={k}><TM geo={GEO.sph} c="#ffffff" mk="skin" p={[k * 0.085, 0, 0.025]} r={[0.2, k * 0.3, -k * 0.22]} s={[0.19, 0.085, 0.06]} ol={0.8} /><TM geo={GEO.sph} c="#ffffff" mk="skin" p={[k * 0.175, -0.012, -0.008]} r={[0.2, k * 0.55, k * 0.42]} s={[0.1, 0.05, 0.045]} ol={0.8} /></React.Fragment>))}{pato && limpa < 0.5 ? <Patinho p={[0, 0.005, 0.055]} r={[0.25, 0.4, 0]} s={0.3} /> : null}</group>);
const p78c = (c: Ctx): Saida => {
  const { t, tt } = c, baixa = 0.34, cam: Cam = { p: [-1.8, 15.4, 33], l: [0.4, 16.2, 9], fov: 36, far: 900 }, v = ease("back", (tt - baixa) / 0.22);
  const g: At = (u) => ({ p: seq(u, [[0, [F.dormindo, { fe: 1, mo: 0.3, mr: 1, SENTA: 0, ...SENT, np: -0.16, m1: [0.02, 0.32, 0.86], h1: "pinca", m0: [0.02, -0.75, 0.5] } as PoseP]], [0.2, { np: -0.3 }, 0.14], [baixa, [F.alegre, { ...SENT, mo: 0.2, np: 0.04, m1: [0.3, -0.1, 0.72], h1: "pinca" }], 0.16, "back"], [baixa + 0.2, [F.fofo, { mc: 0.7, mw: 0.4 }], 0.1]]), w: giga({ pos: [0, YSENT, 8.4] }) }), s = g(tt), j = solve(HEROI, s.p, s.w), h = mundo(j, 1);
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 12, 10]} r={11} />, foco: 22, faixa: 40, boke: 0, ao: 1.2,
    nos: (<><Ceu7 hora="manha" t={t} /><Chao7 /><Bairro t={t} filas={3} /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={1280} seed={1} cabeca={<Bigode u={cl(v)} />} /><Banheira p={add3(h, [mix(-1.5, -1.0, cl(v)), mix(-1.1, -1.5, cl(v)), 0.5])} r={[0.1, 0.3, mix(0.62, 0.03, cl(v))]} leite={tt > baixa ? 0.02 : 0.6} s={2.3} t={t} pato={false} /><NuvemFofa p={[-16, 21, -6]} s={2.4} n={2} /></>) };
};
/** sentado no chão, joelhos para cima */
export const SENT: PoseP = { ag: 0.9, f0: [0.2, 0.36, 0.86], f1: [0.2, 0.3, 0.92], t0: 0.5, t1: 0.5 }, YSENT = -1.47;
// ---------------- 7.9 · a caixa-d'água de cereal ----------------
const TL: V3 = [0, 15, 21];
const Telhado7: React.FC<{ t: number }> = ({ t }) => (<group position={TL}><mesh rotation={[-PI / 2, 0, 0]} material={chaoM("#d9cfe6")} receiveShadow><planeGeometry args={[14, 8]} /></mesh>{([[0, -4, 14.2, 0.2], [-7, 0, 0.2, 8], [7, 0, 0.2, 8]] as [number, number, number, number][]).map(([x, z, w, d], i) => <Cx key={i} s={[w, 0.7, d]} p={[x, 0.35, z]} c="#ffd9b0" rd={0.05} />)}<Cx s={[14.4, 0.1, 0.32]} p={[0, 0.74, -4]} c="#fff6ea" rd={0.03} />
  {[2.6, 4.9].map((x) => <Seg key={x} a={[x, 0, -1.2]} b={[x, 1.7, -1.2]} r={0.035} c="#8a94bd" />)}<Seg a={[2.6, 1.62, -1.2]} b={[4.9, 1.62, -1.2]} r={0.008} c="#fff6e4" ol={0.5} />{[[2.95, "#ff8a75"], [3.45, "#ffffff"], [3.95, "#4fb4ff"], [4.5, "#ffd23f"]].map(([x, k], i) => <mesh key={i} position={[x as number, 1.34 + 0.02 * Math.sin(t * 3 + i), -1.2 + 0.05 * Math.sin(t * 2.4 + i)]} rotation={[0.1 * Math.sin(t * 2.4 + i), 0, 0]} material={toonM(k as string, "soft", undefined, { side: THREE.DoubleSide })} castShadow><planeGeometry args={[0.4, 0.5]} /></mesh>)}
  <Seg a={[-5.2, 0, -2.4]} b={[-5.2, 2.0, -2.4]} r={0.03} c="#8a94bd" />{[1.2, 1.5, 1.8].map((y, i) => <Seg key={y} a={[-5.65 + 0.1 * i, y, -2.4]} b={[-4.75 - 0.1 * i, y, -2.4]} r={0.014} c="#8a94bd" />)}</group>);
const p79a = (c: Ctx): Saida => {
  const { t, tt } = c, ab = ease("back", tt / 0.16), vira = sm(0.16, 0.3, tt), cai = tt > 0.26, mer = ease("in", (tt - 0.72) / 0.24), CX: V3 = add3(TL, [-2.7, 0, -0.7]);
  const cam: Cam = { p: [1.0, mix(20.7, 17.4, mer), mix(28.4, 27, mer)], l: [-0.5, mix(17.2, 12.6, mer), 15], fov: 45, far: 900 };
  const g: At = (u) => ({ p: seq(u, [[0, [F.esperanca, SENT, { np: 0.12, gy: -0.3, gx: 0.1, mo: 0.2, ...both([0.02, -0.8, 0.5], "aberta") }]], [0.4, [F.fofo, { mo: 0.35, te: 0, np: 0.18, blush: 0.4 }], 0.16]]), w: giga({ pos: [-0.4, YSENT, 8.4] }) });
  const av: At = (u) => ({ p: seq(u, [[0, [F.determinado, { np: 0.1, m0: [0.2, 0.4, 0.7], h0: "aberta", m1: [0.0, 0.3, 0.8], h1: "aberta" }]], [0.18, [F.tedio, { np: 0.3, gy: -0.8, ...both([-0.1, 0.42, 0.78], "aberta") }], 0.12]]), w: { pos: add3(CX, [1.75, 0.62, 0.35]), ry: -PI / 2 + 0.5, k: 0.53 } }), ja = solve(AVO, av(tt).p, av(tt).w), a = mundo(ja, 0), b = mundo(ja, 1), cx: V3 = [(a[0] + b[0]) / 2 - 0.12, (a[1] + b[1]) / 2 + 0.06, (a[2] + b[2]) / 2];
  return { cam, luz: <Luz7 hora="manha" alvo={add3(CX, [0.4, 1.2, 0])} r={5} />, foco: add3(CX, [0.6, 1.6, 0.6]), faixa: 14, boke: 0.5, ao: 0.6, borra: mer > 0.1 ? { dir: [0, 0.05 * mer] } : undefined,
    nos: (<><Ceu7 hora="manha" t={t} /><Chao7 /><Bairro t={t} filas={3} /><Vivo d={HEROI} at={g} t={tt} t0={0} cam={cam.p} q={1024} seed={1} cabeca={<Bigode u={1} />} /><Telhado7 t={t} /><CaixaDagua p={CX} s={1.12} tampa={ab} cereal={sm(0.3, 0.9, tt)} /><Cx s={[0.8, 0.62, 0.8]} p={add3(CX, [1.75, 0.31, 0.35])} c="#e8b266" rd={0.03} /><Avo at={av} t={tt} t0={0} cam={cam.p} q={768} seed={4} /><CaixaCereal p={cx} r={[0, 0.5, 0.35 + 1.75 * vira]} s={3.1} />
      {cai ? Array.from({ length: 22 }, (_, i) => { const u = (tt * 2.6 + i / 22) % 1; if (tt - 0.26 < u * 0.38) return null; const o: V3 = add3(cx, [-0.36, 0.1, 0]); return <TM key={i} geo={GEO.tor} c={["#f2a33c", "#ff7f5a", "#ffc83a", "#ff9db0", "#e98a3a"][i % 5]} p={[o[0] - 0.55 * u + 0.1 * (rnd(i) - 0.5), o[1] + 0.1 * u - 1.0 * u * u, o[2] + 0.22 * (rnd(i * 3) - 0.5)]} r={[i, u * 9, i * 2]} s={[0.17, 0.17, 0.28]} ol={0.6} />; }) : null}{[0, 1].map((i) => <CaixaCereal key={i} p={add3(CX, [2.7 + 0.42 * i, 0.38, 0.9 - 0.2 * i])} r={[0, 0.4 * i - 0.2, 0]} s={3.1} />)}</>) };
};
const azulT = () => { const t = desenho("azulejo-banho", 1, 1, 256, (g) => { g.fillStyle = "#bfe9f2"; g.fillRect(-0.5, -0.5, 1, 1); g.strokeStyle = "#ffffff"; g.lineWidth = 0.05; g.strokeRect(-0.5, -0.5, 1, 1); g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.moveTo(-0.38, -0.38); g.lineTo(0.0, -0.38); g.lineTo(-0.38, 0.0); g.fill(); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
let AZB: THREE.Texture | null = null;
/** touca de banho com bolinhas (coordenadas da cabeça) */
const Touca: React.FC = () => (<group position={[0, 0.14, -0.02]} rotation={[-0.16, 0, 0]}><TM geo={GEO.hemi} c="#ff9ac8" s={[1.16, 1.06, 1.16]} /><TM geo={GEO.torF} c="#ff7fae" p={[0, 0.01, 0]} r={[PI / 2, 0, 0]} s={[1.14, 1.14, 0.9]} />{Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, e = 0.35 + 0.8 * rnd(i); return <mesh key={i} geometry={GEO.sphL} material={toonM("#ffffff", "soft")} position={[Math.cos(a) * Math.cos(e) * 0.575, Math.sin(e) * 0.52, Math.sin(a) * Math.cos(e) * 0.575]} scale={0.075} />; })}</group>);
const NU = { ...VIZINHO, id: "vizinho-banho", top: "#ffffff", topD: "#e6ebf6", paint: "liso" } as typeof VIZINHO;
const p79b = (c: Ctx): Saida => {
  const { t, tt } = c, abre = 0.16, crec = 0.4, tira = 0.56, come = 0.78, desce = 1 - ease("out", tt / 0.16), cam: Cam = { p: [0.08, 1.45 + 0.4 * desce, 2.55], l: [0.04, 1.34 + 0.8 * desce, 0], fov: 35 };
  const vz: At = (u) => ({ p: seq(u, [[0, [F.alegre, { np: -0.16, nr: 0.12, ...both(M.cabeca, "aberta") }]], [abre + 0.12, [F.espanto, { mo: 0.1, mw: 0.3, np: -0.05, nr: 0, sh: 0.6, ...both([0.45, 0.3, 0.5], "aberta") }], 0.08], [tira - 0.1, [F.desconfia, { o0: 0.9, o1: 0, m1: [-0.28, 0.42, 0.62], h1: "pinca", m0: M.baixo }], 0.1], [tira + 0.06, [F.desconfia, { np: 0.1, gy: -0.3, gx: 0.3, m1: [-0.05, 0.12, 0.8], h1: "pinca", cv: 0.3, o0: 0.9, o1: 0.9 }], 0.1], [come, [F.sorriso, { m1: [-0.32, 0.26, 0.62], mo: 0, puff: 0.7, np: 0, b0: 0.7, b1: 0.7 }], 0.09]]), w: { pos: [0, 0, 0], ry: 0.06 } }), jv = solve(NU, vz(tt).p, vz(tt).w), hv = mundo(jv, 1), olho = jv.head.clone().add(new THREE.Vector3(0.17, 0.02, 0.47)).applyMatrix4(jv.root);
  AZB ??= (() => { const x = azulT(); x.repeat.set(20, 14); return x; })();
  return { cam, luz: <Luz7 hora="manha" alvo={[0, 1.2, 0]} r={2} dir={[-0.4, 0.9, 1.1]} />, foco: [0, 1.4, 0.3], faixa: 1.2, boke: 1, vin: 0.3, borra: desce > 0.15 ? { dir: [0, 0.045 * desce] } : undefined,
    nos: (<Traco.Provider value={0.012}><mesh position={[0, 1.6, -0.75]} material={chaoM("#ffffff", AZB)} receiveShadow><planeGeometry args={[5, 3.5]} /></mesh><Cx s={[5, 0.07, 0.04]} p={[0, 1.02, -0.73]} c="#4fb0d8" rd={0.01} /><Cx s={[5, 0.5, 0.5]} p={[0, 0.2, 0.75]} c="#ffffff" rd={0.12} />
      <Seg a={[0.62, 0.9, -0.7]} b={[0.62, 2.12, -0.7]} r={0.03} c="#c9d3e6" /><Seg a={[0.62, 2.12, -0.7]} b={[0.12, 2.14, -0.1]} r={0.03} c="#c9d3e6" /><group position={[0.08, 2.06, -0.05]} rotation={[0.2, 0, 0]}><TM geo={GEO.cone} c="#dfe6f6" s={[0.42, 0.2, 0.42]} /><TM geo={GEO.cyl} c="#a9b5d3" p={[0, -0.1, 0]} s={[0.42, 0.04, 0.42]} /></group><TM geo={GEO.torF} c="#ff5f6d" p={[0.62, 1.15, -0.64]} s={[0.16, 0.16, 0.4]} />
      {[-0.98, 1.06].map((x, k) => <group key={x}>{[0, 1, 2, 3].map((i) => <TM key={i} geo={GEO.capo} c={i % 2 ? "#ffe08a" : "#ffd23f"} p={[x + (k ? 1 : -1) * i * 0.13, 1.3, 0.3]} s={[0.17, 2.2, 0.12]} rs />)}</group>)}<Seg a={[-2.4, 2.34, 0.3]} b={[2.4, 2.34, 0.3]} r={0.025} c="#c9d3e6" />
      <Vivo d={NU} at={vz} t={tt} t0={0} cam={cam.p} q={1152} seed={7} cabeca={<><Touca />{tt > crec - 0.1 && tt < tira ? <TM geo={GEO.tor} c="#ff7f5a" p={[0.17, 0.02, 0.49]} r={[0, 0.25, 0]} s={[0.24, 0.24, 0.4]} ol={0.8} /> : null}</>} />{Array.from({ length: 17 }, (_, i) => { const a = i * 1.9, y = 0.5 + 0.045 * i; return <TM key={i} geo={GEO.sph} c="#ffffff" mk="skin" p={[Math.cos(a) * 0.23, y, 0.1 + Math.abs(Math.sin(a)) * 0.14]} s={0.16 + 0.1 * rnd(i)} ol={0.7} />; })}
      {tt > abre ? Array.from({ length: 34 }, (_, i) => { const u = ((tt - abre) * 1.9 + i / 34) % 1; if (tt - abre < u * 0.5) return null; const x = 0.08 + 0.42 * (rnd(i) - 0.5), y = 1.98 - 1.6 * u * (0.55 + 0.45 * u); return <TM key={i} geo={GEO.tor} c={["#f2a33c", "#ff7f5a", "#ffc83a", "#ff9db0", "#e98a3a"][i % 5]} p={[x * (1 + u * 0.7), y, 0.12 + 0.3 * rnd(i * 3) + 0.24 * u]} r={[i * 2, u * 8 + i, i]} s={[0.075, 0.075, 0.13]} ol={0.7} />; }) : null}
      {tt >= tira && tt < come + 0.04 ? <TM geo={GEO.tor} c="#ff7f5a" p={add3(hv, [-0.01, 0.05, 0.03])} r={[0.2, 0.4, 0]} s={[0.075, 0.075, 0.13]} ol={0.8} /> : null}{void olho}</Traco.Provider>) };
};
export const CENA7B: Plano[] = [
  { id: "7.5a", t0: 231.09, f: p75a }, { id: "7.5b", t0: 231.95, f: p75b }, { id: "7.5c", t0: 232.67, f: p75c }, { id: "7.5d", t0: 233.47, f: p75d }, { id: "7.5e", t0: 234.09, f: p75e }, { id: "7.6a", t0: 234.9, f: p76a }, { id: "7.6b", t0: 236.04, f: p76b }, { id: "7.6c", t0: 236.5, f: p76c },
  { id: "7.7a", t0: 237.13, f: p77a }, { id: "7.7b", t0: 238.15, f: p77b }, { id: "7.8a", t0: 239.16, f: p78a }, { id: "7.8b", t0: 240.89, f: p78b }, { id: "7.8c", t0: 241.5, f: p78c }, { id: "7.9a", t0: 242.17, f: p79a }, { id: "7.9b", t0: 243.12, f: p79b },
];
void B; void kf; void kf3; void INK; void Halo; void Lapis; void Riscos; void mixMao; void win;
