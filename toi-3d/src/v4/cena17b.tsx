// cena 17 (580,62 a 617,85) «ninguém», parte do meio: dentro do relógio. Unidade = «herói» (1 = 1 m quando ele tem 1,38 m); câmera em +z, tela direita = +x
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { G } from "../paint";
import { PI, V3, add3, cl, ease, kf, mix, mix3, rnd, sm, sub3, win } from "./num";
import { F, M, P, Pose, PoseP, World, anda, corre, seq } from "./cena-util";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "./malha";
import { GIL, HEROI } from "./elenco";
import { Clarao, Estalo, Estrelas, Impacto, Poeira, Riscos, tremor } from "./efeitos";
import { Cx } from "./mundo";
import { Facho } from "./cabine";
import { GIL8, OlhoGigante } from "./coisas-l1";
import { DenteSolto, FURINHO, Interior17, Parafuso, RG, Roda, RodaGigante, pino } from "./lugar-relogio";
import { AT, P0, S, V, both, dia } from "./l1-util";
const X = (g: G) => g as unknown as CanvasRenderingContext2D;

/** luz de dentro do relógio: ouro de meio-dia vindo do mostrador, rosto sempre claro */
export const ouro = (alvo: V3, r = 6, o: object = {}) => dia(alvo, r, { dir: [-0.5, 0.8, 0.62], cor: "#ffe2a0", ceu: "#ffeccb", chao: "#a98ac8", ...o });
export const NEV17: [string, number, number] = ["#7a4a78", 16, 75];
const DEN: Partial<Saida> = { nevoa: NEV17, faixa: 6, boke: 1.3, ao: 0.2 };

// ---------------------------------------------------------------- 17.4 · a engrenagem é roda-gigante: ele sobe balançando a perna; no alto ela para, como toda roda-gigante, e a gôndola balança
const A4 = 589.4, FIM4 = 2.02, ANG0 = -0.72;
export const ang17 = (t: number) => { const u = t - A4 - FIM4; return u < 0 ? mix(ANG0, PI / 2, 1 + u / FIM4) : PI / 2 + 0.045 * Math.exp(-5 * u) * Math.sin(20 * u); };
const bal17 = (t: number) => { const u = t - A4 - FIM4; return u < 0 ? 0.05 * Math.sin(t * 5) * cl(-u * 5) : -0.6 * Math.exp(-1.9 * u) * Math.sin(8.2 * u); };
const naGondola = (u: number, amp = 1): World => { const s = Math.sin(u * 8.5) * amp; return { pos: [0, -2.06, 0.28], ry: 0, wf0: [[-0.1, -1.96 + 0.05 * Math.max(0, s), 0.55 + 0.11 * s], 1], wf1: [[0.1, -1.96 + 0.05 * Math.max(0, -s), 0.55 - 0.11 * s], 1] }; };
const Roda17: React.FC<{ c: Ctx; cam: Cam; at: AT; q?: number }> = ({ c, cam, at, q = 1152 }) => { const a = ang17(c.t), pn = pino(a), cg = sub3(cam.p, pn); return <RodaGigante t={c.t} ang={a} bal={(i) => (i ? 0.7 * bal17(c.t - 0.03 * i) + 0.03 * Math.sin(c.t * 3 + i * 2) : bal17(c.t))} quem={(i) => (i === 0 ? <V c={c} at={at} d={HEROI} cam={cg} q={q} seed={4} /> : i % 3 === 0 ? null : <Parafuso p={[i % 2 ? 0.2 : -0.18, -1.8, 0.05]} r={[0, 0, 0.05 * Math.sin(c.t * 4 + i)]} s={0.95} giro={c.t * 0.8 + i} c={i % 2 ? "#cfd6ea" : "#ffd98a"} />)} />; };
const p174a = (c: Ctx): Saida => { const { t, tt } = c, a = ang17(t), seat = add3(pino(a), [0, -1.8, 0]), z = sm(0, 1.6, tt), cam: Cam = { p: add3(seat, [mix(-1.7, -1.0, z), mix(0.25, 0.6, z), mix(5.0, 4.3, z)]), l: add3(seat, [mix(0.5, 0.25, z), 0.42, 0]), fov: 36 };
  const at: AT = (u) => ({ w: { ...naGondola(u), w0: [[-0.56, -1.28, 0.14], 1] }, p: seq(u, [
    [0, [F.espanto, { gx: 0.5, gy: 0.9, np: -0.3, ny: 0.15, m1: [0.2, -0.4, 0.5], h1: "solta", h0: "punho" }]],
    [0.42, [F.gargalha, { np: -0.12, ny: -0.12, nr: 0.08, m1: [0.5, 0.86, 0.12], h1: "aberta" }], 0.18],
    [0.86, [F.alegre, { gx: 0.95, gy: -0.3, ny: 0.5, np: 0.1, m1: [0.86, 0.12, 0.4], h1: "aponta" }], 0.16],
    [1.3, [F.gargalha, { ny: -0.1, np: -0.2, nr: -0.1, m1: [0.42, 0.9, 0.15], h1: "aberta", sq: 0.05 }], 0.16]]) });
  return S(cam, <><Interior17 t={t} giro={7 * a} sem="A" /><Roda17 c={c} cam={cam} at={at} /><Roda p={[-3.9, 5.2, 0.4]} s={2.6} n={10} e={0.2} giro={-a * 2.4} c="#c9682a" cE="#8a3f1a" /></>,
    { ...DEN, luz: ouro(seat, 6), dom: <Clarao op={1 - sm(0, 0.3, tt)} c="#1a0c26" /> }); };
const p174b = (c: Ctx): Saida => { const { t, tt } = c, a = ang17(t), seat = add3(pino(a), [0, -1.8, 0]), ab = ease("io", (tt - 0.62) / 0.5), fecha = FIM4 - (591.09 - A4), sp = add3(seat, [-1.0, 0.6, 4.3]), cam: Cam = { p: mix3(sp, [0.6, 12.4, 12.4], ab), l: mix3(add3(seat, [0.25, 0.42, 0]), [1.1, 11.3, -4.4], ab), fov: mix(36, 42, ab) };
  const py = 14.9 - 4.6 * (tt - 0.18), at: AT = (u) => ({ w: { ...naGondola(u, 1 - 0.7 * sm(fecha, fecha + 0.3, u)), w0: [[-0.56, -1.28, 0.14], 1] }, p: seq(u, [
    [0, [F.gargalha, { ny: -0.1, np: -0.2, m1: [0.42, 0.9, 0.15], h1: "aberta" }]],
    [fecha + 0.02, [F.susto, { np: 0.18, ny: 0, m1: [0.9, 0.35, 0.3], h1: "aberta", sq: 0.12, k0: 0.7, k1: 0.7 }], 0.06, "out"],
    [fecha + 0.24, [F.desconfia, { gx: -0.8, gy: 0.5, ny: -0.42, np: -0.06, sq: 0, m1: [0.2, -0.45, 0.4], h1: "solta" }], 0.12],
    [0.86, [F.tedio, { gx: 0, gy: 0.35, ny: 0.05, np: -0.12, nr: 0.14, mc: -0.3, b0: 0.9, b1: 0.2, m1: [0.62, -0.02, 0.5], h1: "aberta", sh: 0.6 }], 0.14]]) });
  return S(cam, <><Interior17 t={t} giro={7 * a} sem="A" /><Roda17 c={c} cam={cam} at={at} />
    <group position={[-0.35, py, -2.9]}>{[-0.4, 0.4].map((x) => <Seg key={x} a={[x, 0, 0]} b={[x, 22, 0]} r={0.04} c="#b98a5a" />)}<Cx s={[1.0, 0.14, 0.7]} c="#e8923c" rd={0.04} /><Parafuso p={[0, 0.07, 0]} s={1.05} giro={kf(tt, [[0.2, -1.2], [0.6, 0.6, "io"], [0.9, 0.6]])} c="#ffd98a" /></group></>,
    { ...DEN, luz: ouro(mix3(seat, [1, 11, -4], ab), mix(6, 11, ab)), tremor: tremor(tt, [[fecha, 0.09]]) }); };

// ---------------------------------------------------------------- 17.5 · o dente torto: a roda tropeça nele e volta; o ombro endireita o dente e entorta
const HC: V3 = [3.2, -7.6, -4], HR = 9, HN = 18, DX = 3.2;
/** a engrenagem grande que sai do chão: `g` = ângulo do dente especial fora do alto (+ = para a esquerda), `torto` em rad */
export const RodaH: React.FC<{ g: number; torto: number; c?: string; sq?: number }> = ({ g, torto, c = "#d9773a", sq }) => (<>
  <mesh rotation={[-PI / 2, 0, 0]} position={[3.2, 0.006, -4]} material={toonM("#3a1f3f")}><planeGeometry args={[17, 1.9]} /></mesh>{[-1, 1].map((s) => <Cx key={s} s={[17.2, 0.09, 0.16]} p={[3.2, 0.03, -4 + s * 0.98]} c="#e0a45a" rd={0.02} />)}
  <Roda p={HC} s={HR} n={HN} e={0.16} giro={PI / 2 + g} falta={0} c="#ffc93f" cE="#c9682a"><DenteSolto n={HN} e={0.16} i={0} torto={torto} c={c} sq={sq} /></Roda>
  <Roda p={[9.7, 3.6, -4]} s={4} n={8} e={0.3} giro={-(g * HR) / 4 + 0.32} c="#e8923c" cE="#a84f1f" /></>);
const g175 = (u: number) => kf(u, [[0, 0.34], [0.34, -0.15, "in"], [0.42, 0.12, "out"], [0.62, 0.56, "io"], [0.74, 0.56], [1.06, -0.15, "in"], [1.16, 0.06, "out"], [1.3, 0, "io"], [3, 0]]);
const p175a = (c: Ctx): Saida => { const { t, tt } = c, g = g175(tt), cam: Cam = { p: [mix(0.1, 0.5, sm(0, 1.5, tt)), 1.4, 2.35], l: [1.35, 0.98, -3.2], fov: 41 }, bx = DX + 9.6 * Math.sin(-g);
  const at: AT = (u) => { const q = g175(u - 0.05), hx = cl((3.2 - 9.6 * q - 1.0) / 5, -1, 1); return { p: { ...seq(u, [
    [0, [F.desconfia, { m0: M.quadril, m1: [-0.26, 0.05, 0.5], h1: "punho", ag: 0.1 }]],
    [0.36, [F.susto, { sh: 0.6, ag: 0.2 }], 0.06], [0.56, [F.desconfia, { sh: 0, ag: 0.1 }], 0.12],
    [1.1, [F.dor, { sh: 0.7, o0: 0.2, o1: 1 }], 0.06], [1.32, [F.determinado, { sh: 0, ag: 0.06, m0: M.quadril, m1: [0.05, 0.2, 0.95], h1: "joia", nr: 0.14, o0: 0.1, b0: -0.4, mr: 0 }], 0.13]]), ny: hx * 0.75, gx: hx, gy: -0.1 } as Pose, w: { pos: [0.35, 0, -2.45], ry: 0.55 } }; };
  const bate = [0.34, 1.06];
  return S(cam, <><Interior17 t={t} giro={-9 * g} sem="AGF" /><RodaH g={g} torto={0.5 + 0.06 * Math.sin(tt * 60) * win(tt, 1.06, 1.4)} /><V c={c} at={at} d={HEROI} cam={cam.p} q={1152} seed={6} />
    {bate.map((b, i) => <React.Fragment key={i}><Estalo p={[5.7, 0.95, -2.9]} t={tt - b} s={1.5} cam={cam.p} c="#fff3b0" /><Estrelas p={[5.6, 1.2, -2.8]} t={tt - b} s={0.22} cam={cam.p} n={4} r={0.8} /></React.Fragment>)}<Poeira p={[bx, 0.05, -3]} t={tt - 1.1} s={0.5} n={7} c="#ffe2a0" /></>,
    { ...DEN, luz: ouro([1, 0.8, -2.8], 5), foco: [0.35, 1, -2.45], faixa: 4, tremor: tremor(tt, [[0.34, 0.07], [1.06, 0.07]]) }); };
const CRR = 0.93;
const p175b = (c: Ctx): Saida => { const { t, tt } = c, z = ease("io", (tt - 1.08) / 0.24), solta = 1.38, resp = 1.5, cam: Cam = { p: [mix(0.9, 1.2, z), mix(1.3, 1.22, z), mix(2.3, 0.4, z)], l: [mix(1.7, 1.75, z), mix(0.95, 0.92, z), -3.0], fov: 39 };
  const torto = kf(tt, [[0, 0.5], [0.12, 0.44], [0.3, 0.5], [CRR, 0.5], [CRR + 0.05, -0.16, "out"], [CRR + 0.16, 0.05], [CRR + 0.26, 0], [9, 0]]), gir = 1.5 * sm(resp, 1.95, tt) * (tt - resp > 0 ? 1 : 0);
  const px = (u: number) => kf(u, [[0, 2.02], [0.1, 2.08], [0.36, 2.04], [0.62, 0.35, "out"], [0.76, 0.2], [CRR, 2.12, "in"], [CRR + 0.16, 1.62, "out"], [9, 1.62]]);
  const at: AT = (u) => { const x = px(u), emp = win(u, 0, 0.38, 0.05), r = Math.sin(u * 46) * emp; return { w: { pos: [x, 0.14 * win(u, 0.42, 0.6, 0.06) + 0.24 * win(u, 0.82, CRR, 0.04), -3.1 + 0.35 * sm(CRR, CRR + 0.2, u)], ry: mix(1.25, 0.35, sm(CRR + 0.05, CRR + 0.3, u)) }, p: seq(u, [
    [0, [F.forca, { rol: 0, pit: 0.5, ag: 0.3, f0: [0.02, 0, -0.42 + 0.25 * r], f1: [0.02, 0, -0.1 - 0.25 * r], m0: [-0.2, 0, 0.75], m1: [-0.1, 0.1, 0.6], h0: "aberta", h1: "aberta", np: 0.1 }]],
    [0.4, [F.tedio, corre(u * 11, 0.6), { pit: -0.1 }], 0.08],
    [0.62, [F.determinado, { pit: 0.55, ag: 0.62, f0: [0.03, 0, 0.3], f1: [0.03, 0, -0.45], m0: [0.1, -0.7, 0.3], m1: [0.1, -0.5, -0.5], h0: "punho", h1: "punho" }], 0.1],
    [0.8, [F.grito, corre(u * 16, 1), { pit: 0.7, sh: 0.5, cy: 0.7 }], 0.06],
    [CRR, [F.dor, { pit: 0.2, ag: 0, sq: -0.2, cy: 0.5, f0: [0.1, 0, 0.2], f1: [0.1, 0, -0.2], m0: [0.8, 0.2, -0.2], m1: [0.3, 0.1, 0.4] }], 0.03, "out"],
    [CRR + 0.15, [F.vesgo, { pit: 0, sq: 0, cy: 0, cr: -0.42, nr: 0.2, sh: 0, ag: 0.05, f0: [0, 0, 0], f1: [0, 0, 0], m1: [0.02, -1.02, 0.1], h1: "solta", m0: M.baixo, h0: "solta", mo: 0.2 }], 0.12],
    [solta - 0.13, [F.nervoso, { m0: [-0.62, 0.02, 0.4], h0: "aberta", gx: 0.7, gy: -0.1, ny: 0.2 }], 0.08],
    [solta, [F.grito, { cr: 0.14, nr: -0.16, sq: 0.1, tu: 1 }], 0.04, "out"],
    [solta + 0.14, [F.sagaz, { cr: 0, nr: 0.06, sq: 0, ny: -0.1, gx: -0.2, gy: 0, m0: M.quadril, h0: "punho", m1: [0.62, -0.35, 0.1], h1: "punho", br: 0.6 }], 0.13]]) }; };
  return S(cam, <><Interior17 t={t} giro={-9 * 0 + gir * 3} sem="AGF" /><RodaH g={0} torto={torto} c={tt > CRR ? "#ffc93f" : "#d9773a"} sq={1 + 0.1 * win(tt, CRR, CRR + 0.12, 0.03)} /><V c={c} at={at} d={HEROI} cam={cam.p} q={1152} seed={3} />
    <Estalo p={[2.75, 1.0, -2.8]} t={tt - CRR} s={1.6} cam={cam.p} c="#ffffff" /><Estrelas p={[1.62, 1.5, -2.7]} t={tt - CRR - 0.04} s={0.13} cam={cam.p} n={4} r={0.42} gira /><Estalo p={[1.92, 0.7, -2.6]} t={tt - solta} s={0.42} cam={cam.p} c="#fff3b0" /><Poeira p={[1.7, 0.05, -2.9]} t={tt - 0.04} s={0.26} n={6} c="#ffe2a0" dir={[-1, 0.2, 0.2]} />
    {[0, 1, 2, 3, 4].map((i) => <Poeira key={i} p={[-4 + i * 2.6, 3.2 + rnd(i) * 3, -8]} t={tt - resp - i * 0.03} s={1.1} n={6} c="#ffe6b0" dir={[0, -0.3, 1]} />)}</>,
    { ...DEN, luz: ouro([1.7, 0.8, -3], 5), foco: [1.7, 1, -3], faixa: 4, tremor: tremor(tt, [[CRR, 0.1], [solta, 0.03]]) }); };

// ---------------------------------------------------------------- a orelha: tampa a luz do furinho como um eclipse
const tuboG = (() => { const m = new Map<string, THREE.BufferGeometry>(); return (k: string, r: number, pts: V3[]) => { let g = m.get(k); if (!g) { g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 72, r, 12); m.set(k, g); } return g; }; })();
/** orelha gigante de frente para +z, 2 de altura (s = 1), com um pelo só; `pele` já na cor da sombra */
export const OrelhaGigante: React.FC<{ p: V3; r?: V3; s?: number; t: number; pele?: string; fundo?: string }> = ({ p, r, s = 1, t, pele = "#d9b0c4", fundo = "#7d4a70" }) => (<group position={p} rotation={r} scale={s}>
  <TM geo={GEO.sphL} c={pele} mk="skin" p={[-0.9, 0.05, -0.75]} s={[5.2, 5.4, 1.3]} noOl /><TM geo={GEO.sphL} c={pele} mk="skin" p={[0.02, 0, 0]} s={[1.36, 1.96, 0.42]} ol={3} />
  <TM geo={GEO.sphL} c={fundo} mk="skin" p={[-0.08, -0.12, 0.15]} s={[0.62, 0.86, 0.2]} noOl />
  <TM geo={tuboG("helice", 0.14, [[-0.36, 0.02, 0.16], [-0.44, 0.42, 0.2], [-0.24, 0.8, 0.2], [0.16, 0.92, 0.18], [0.52, 0.66, 0.18], [0.62, 0.16, 0.16], [0.46, -0.36, 0.16], [0.24, -0.74, 0.16], [0, -0.92, 0.14], [-0.24, -0.78, 0.14]])} c={pele} mk="skin" ol={2.4} />
  <TM geo={tuboG("anti", 0.1, [[0.06, 0.58, 0.17], [0.28, 0.34, 0.2], [0.32, -0.06, 0.2], [0.16, -0.42, 0.2], [-0.12, -0.56, 0.18]])} c={pele} mk="skin" noOl /><TM geo={GEO.sphL} c={pele} mk="skin" p={[-0.4, -0.16, 0.22]} s={[0.26, 0.4, 0.26]} ol={2} />
  <group position={[-0.04, -0.1, 0.24]} rotation={[0.12 * Math.sin(t * 9), 0.1 * Math.sin(t * 7), 0]}><TM geo={tuboG("pelo", 0.022, [[0, 0, 0], [0.06, 0.02, 0.14], [0.16, 0.12, 0.26], [0.12, 0.26, 0.34], [0, 0.24, 0.4], [0.02, 0.1, 0.46], [0.16, 0.08, 0.54], [0.22, 0.22, 0.62]])} c={INK} noOl /></group></group>);
const p176b = (c: Ctx): Saida => { const { t, tt } = c, vem = 0.3, luzA = 1 - sm(vem, vem + 0.24, tt), ox = mix(4.6, 0.15, ease("out", (tt - vem + 0.06) / 0.36)), cam: Cam = { p: [1.15, 1.42, mix(0.95, 0.6, sm(0, 1.4, tt))], l: [-0.42, 1.72, -12], fov: 40 }, HX = 2.12, pa = 0.09;
  const at: AT = (u) => { const lim = u < vem + 0.34 ? 1 : 0, cx = 2.62 + pa * Math.cos(u * 22) * lim, cy = 1.0 + pa * Math.sin(u * 22) * lim; return { w: { pos: [HX, 0, -2.95], ry: 0.5, w1: [[cx - 0.04, cy, -3.02], 1], w0: [[2.42, 0.72, -2.92], 1] }, p: seq(u, [
    [0, [F.prosa, { li: 0.9, mo: 0.16, mw: 0.12, mx: 0.5, gx: 0.8, gy: 0, ny: 0.42, np: 0.02, nr: 0.12, o0: 0.75, o1: 0.75, h0: "aberta", h1: "aberta", ag: 0.06 }]],
    [vem + 0.28, [{ o0: 1.1, o1: 1.1, gx: 0.2, gy: 0.4, li: 0.9 }], 0.08],
    [vem + 0.5, [F.neutro, { gx: -0.9, gy: 0.3, ny: -0.1, li: 0.6, mo: 0.14, mw: 0.1 }], 0.12],
    [vem + 0.72, [F.susto, { shk: 1, gx: -0.9, gy: 0.3, ny: -0.42, np: -0.04, nr: 0, sh: 0.9, sq: 0.08, li: 0, h0: "aberta", h1: "aberta" }], 0.05, "out"]]) }; };
  return S(cam, <><Interior17 t={t} giro={1.2 * t} sem="AGF" furo={1} /><mesh position={[FURINHO[0] - 0.1, FURINHO[1], -12.9]}><circleGeometry args={[2.1, 48]} /><meshBasicMaterial color="#fffbe6" fog={false} toneMapped={false} /></mesh><RodaH g={0} torto={0} c="#ffc93f" />
    <OrelhaGigante p={[FURINHO[0] + ox, FURINHO[1] - 0.05, -12.55]} s={1.5} t={t} pele={luzA > 0.5 ? "#c99ab0" : "#b98aa8"} /><mesh position={[2.72 + pa * Math.cos(tt * 22) * (tt < vem + 0.34 ? 1 : 0), 1.0 + pa * Math.sin(tt * 22) * (tt < vem + 0.34 ? 1 : 0), -2.98]} rotation={[0, 0.25, 0.2]} material={toonM("#ff7f8f", "soft", undefined, { side: THREE.DoubleSide })}><planeGeometry args={[0.36, 0.3]} /></mesh>
    <V c={c} at={at} d={HEROI} cam={cam.p} q={1152} seed={9} vida={0.6} /></>,
    { ...DEN, luz: ouro([1.6, 1, -3], 6, { i: mix(1.35, 2.35, luzA), amb: mix(1.05, 1.62, luzA), cor: luzA > 0.5 ? "#ffe2a0" : "#c9b0ff" }), foco: [HX, 1, -2.95], faixa: 9, vin: mix(0.55, 0.12, luzA), sat: mix(-0.1, 0, luzA) }); };

// ---------------------------------------------------------------- 17.7 e 17.8 · o ciclope no buraco: «Quem está aí?» «Ninguém.» (a mesma câmera; volta trocada em 20.11)
/** câmera do ciclope: olho à esquerda, ele pequeno à direita */
export const camCiclope: Cam = { p: [-3.2, 1.95, -5.1], l: [-3.2, 1.95, -12], fov: 40 };
const EU: V3 = [-1.42, 0, -9.7];
const aroG = new THREE.RingGeometry(1.6, 2.52, 72), brilhoG = new THREE.RingGeometry(1.24, 1.44, 24, 1, 2.0, 0.75), brilho2G = new THREE.RingGeometry(1.24, 1.44, 12, 1, 1.72, 0.16);
/** o olho do Gil atrás da lente, tapando o furinho (na frente da parede, para o fundo poder mudar) */
export const OlhoNaLente: React.FC<{ t: number; f: Pose; dx?: number }> = ({ t, f, dx = 0 }) => (<group position={[FURINHO[0], FURINHO[1], -11.72]}><mesh position={[0, 0, -0.32]}><circleGeometry args={[1.9, 48]} /><meshBasicMaterial color="#6a3f66" /></mesh><group position={[dx, 0, -0.02]}><OlhoGigante d={{ ...GIL8.face }} f={f} t={t} s={11} janela={0.31} cilios={5} ciliosL={0.6} q={1024} /></group>
  <mesh geometry={aroG} material={toonM("#e9a93a", "body")} position={[0, 0, 0.03]} /><mesh position={[0, 0, 0.06]} material={toonM("#ffd76a", "body")}><torusGeometry args={[1.66, 0.13, 14, 64]} /></mesh><mesh position={[0, 0, 0.03]} material={toonM("#c9822a", "body")}><torusGeometry args={[2.46, 0.12, 12, 64]} /></mesh>{[0.6, 2.2, 3.8, 5.4].map((a) => <TM key={a} geo={GEO.sph} c="#8a4f1f" p={[2.08 * Math.cos(a), 2.08 * Math.sin(a), 0.06]} s={[0.26, 0.26, 0.14]} ol={2} />)}
  {[brilhoG, brilho2G].map((g, i) => <mesh key={i} geometry={g} position={[0, 0, 0.4]} renderOrder={6}><meshBasicMaterial color="#ffffff" transparent opacity={0.62} depthWrite={false} fog={false} /></mesh>)}</group>);
const luzCic = () => ouro([-1.6, 1, -9.7], 4.5, { dir: [-0.62, 0.62, 0.72], i: 2.1, amb: 1.25 });
const Poste: React.FC = () => <group position={[EU[0] + 0.12, 0, -10.75]}><Cx s={[1.15, 12, 0.9]} p={[0, 6, 0]} c="#a86a3c" rd={0.06} ol={2} />{[0.9, 3.4].map((y) => <Cx key={y} s={[1.24, 0.16, 0.98]} p={[0, y, 0]} c="#5a628a" rd={0.03} ol={1.4} />)}</group>;
const p177 = (c: Ctx): Saida => { const { t, tt } = c, cam = camCiclope, chega = 0.16;
  const at: AT = (u) => { const x = mix(1.5, 0, ease("out", u / 0.15)); return { w: { pos: add3(EU, [x, 0, 0]), ry: mix(-0.9, 0.12, sm(0.1, 0.2, u)) }, p: seq(u, [
    [0, [F.panico, corre(u * 14, 0.9)]], [0.16, [F.susto, { sh: 0.8, m0: [0.12, -0.98, 0.02], m1: [0.12, -0.98, 0.02], h0: "aberta", h1: "aberta", f0: [0, 0, 0], f1: [0, 0, 0], sq: 0.1, ag: 0, gx: -0.9, gy: 0.5, ny: -0.25, np: -0.1, t0: 0.9, t1: 0.9 }], 0.06, "out"],
    [0.4, [{ gx: 0.7, gy: -0.1, ny: -0.1, mo: 0.02, mw: 0.12, mv: 0.6 }], 0.1], [0.62, [{ gx: -0.9, gy: 0.4, ny: -0.2 }], 0.1],
    [0.86, [F.neutro, { gx: 0.2, gy: 0.9, sh: 0.2, sq: 0, b0: 0.8, b1: 0.2, mo: 0.04, mw: 0.16, ny: 0.05 }], 0.12], [1.02, [F.sagaz, { gx: -0.5, gy: 0.2, sh: 0, mr: 0, m1: [-0.4, 0.34, 0.6], h1: "aberta", ny: -0.1, np: 0 }], 0.1]]) }; };
  const olho = seq(tt, [[0, P(F.desconfia, { gx: -0.7, gy: 0.4, o0: 0.9, es: 1 })], [chega, P(F.espanto, { gx: 0.1, gy: 0.1, o0: 1, es: 1.08 }), 0.08], [0.34, P(F.desconfia, { gx: 0.95, gy: -0.45, o0: 0.62, la: 0.35, es: 1.02 }), 0.12], [0.72, P({ gx: 0.7, gy: -0.6, o0: 0.8 }), 0.14], [1.0, P({ gx: 0.95, gy: -0.45, o0: 0.95 }), 0.1]]);
  return S(cam, <><Interior17 t={t} giro={8 + 0.05 * Math.sin(t * 40)} sem="AGFC" furo={0} /><OlhoNaLente t={t} f={olho} dx={mix(-2.6, 0, ease("out", tt / chega))} /><Poste /><Facho livre semPe a={[-4.5, 2.9, -11.2]} b={[EU[0] + 0.1, 0.55, EU[2]]} r={0.86} op={0.4 * sm(0.1, 0.22, tt)} /><V c={c} at={at} d={HEROI} cam={cam.p} q={1152} seed={12} vida={0.5} /></>,
    { ...DEN, luz: luzCic(), foco: [-1.4, 1, -9.7], faixa: 6, vin: 0.42, tremor: tremor(tt, [[0.16, 0.03]]) }); };
const DIZ = 0.06, fala178 = (u: number) => { const s = (a: number, b: number, m: number) => m * Math.sin(PI * cl((u - a) / (b - a))) * (u > a && u < b ? 1 : 0); return Math.max(s(DIZ, DIZ + 0.2, 0.42), s(DIZ + 0.2, DIZ + 0.62, 0.62)); };
const p178 = (c: Ctx): Saida => { const { t, tt } = c, cam = camCiclope, im = win(tt, DIZ, DIZ + 0.62, 0.05), pisca = 0.82;
  const at: AT = (u) => ({ w: { pos: EU, ry: 0.12 }, p: { ...seq(u, [
    [0, [F.sagaz, { m1: [-0.4, 0.34, 0.6], h1: "aberta", ny: -0.1, m0: [0.12, -0.98, 0.02] }]],
    [DIZ + 0.02, [F.determinado, { ny: -0.14, np: -0.14, gx: -0.55, gy: 0.35, sq: 0.06, m1: [-0.2, -0.12, 0.5], h1: "joia", m0: M.quadril, h0: "punho", br: 0.7 }], 0.1],
    [0.78, [F.determinado, { mo: 0, mw: 0.16, mc: 0, sq: 0, np: -0.08 }], 0.1], [0.98, [{ mo: 0.03, mw: 0.26, mc: 0.9, mr: 0, gx: 0.5, gy: 0, o0: 0.75, o1: 0.75, b0: 0.2, b1: 0.7, blush: 0.4, ny: 0.12, sh: 0.3 }], 0.14]]), ...(fala178(u) > 0.02 ? { mo: fala178(u), mw: 0.2, mr: u < DIZ + 0.2 ? 0 : 0.5 } : {}) } as Pose });
  const olho = seq(tt, [[0, P(F.desconfia, { gx: 0.95, gy: -0.45, o0: 0.9, la: 0.2, es: 1.02 })], [DIZ + 0.1, P(F.espanto, { gx: 0.9, gy: -0.4, o0: 1.05, es: 1.1, la: 0 }), 0.08], [pisca - 0.05, P({ o0: 0.12 }), 0.06, "io"], [pisca + 0.08, P({ o0: 1, es: 1.02 }), 0.07, "out"], [pisca + 0.24, P({ o0: 0.12 }), 0.06, "io"], [pisca + 0.36, P(F.esperanca, { gx: 0.4, gy: 0.3, o0: 0.9 }), 0.08]]);
  return S(cam, <><Interior17 t={t} giro={8} sem="AGFC" furo={0} /><Impacto k="quente" at={[-3.2, 1.95, -11.35]} cam={cam.p} fov={cam.fov} t={t} d={0.2} op={im} /><OlhoNaLente t={t} f={olho} />{im > 0.4 ? null : <Poste />}<Facho livre semPe a={[-4.5, 2.9, -11.2]} b={[EU[0] + 0.1, 0.55, EU[2]]} r={0.86} op={0.4 * (1 - im)} /><V c={c} at={at} d={HEROI} cam={cam.p} q={1152} seed={5} vida={0.6} />
    {[0, 0.12, 0.24].map((d) => { const u = (tt - DIZ - 0.16 - d) / 0.42; return u > 0 && u < 1 ? <mesh key={d} position={[EU[0] - 0.02, 0.92, EU[2] + 0.5]}><ringGeometry args={[0.35 + 1.5 * u, 0.4 + 1.55 * u, 48]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.75 * (1 - u)} depthWrite={false} fog={false} /></mesh> : null; })}</>,
    { ...DEN, luz: luzCic(), foco: [-1.4, 1, -9.7], faixa: 6, vin: mix(0.42, 0.1, im), tremor: tremor(tt, [[DIZ + 0.22, 0.03]]) }); };

export const CENA17B: Plano[] = [{ id: "17.4a", t0: 589.4, f: p174a }, { id: "17.4b", t0: 591.09, f: p174b }, { id: "17.5a", t0: 592.38, f: p175a }, { id: "17.5b", t0: 593.97, f: p175b }, { id: "17.6b", t0: 597.2, f: p176b }, { id: "17.7", t0: 598.77, f: p177 }, { id: "17.8", t0: 599.97, f: p178 }];
void X; void desenho; void anda; void Riscos; void Traco; void RG; void GIL; void both; void ease; void P0;
