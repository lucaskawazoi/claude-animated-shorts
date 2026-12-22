// Cena 19 · a festa (638,07–675,71), primeira parte (19.1 a 19.7): a Lia guardou o lugar dele, e ele está na mesa
import React from "react";
import * as THREE from "three";
import { F, M, P, PoseP, anda, corre, seq } from "./cena-util";
import { HEROI, TEO } from "./elenco";
import { PI, V3, cl, ease, kf, kf3, mix, mix3, win } from "./num";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { GEO, TM, toonM } from "./malha";
import { Estalo, Poeira, tremor } from "./efeitos";
import { Bone } from "./ator";
import { Cadeira, Carro, LuzCozinha, MESA } from "./lugar-cozinha";
import { Fino, MaoG, Migalhas, maoPlana, maoToque } from "./coisas-l2";
import { At, H, Heroi, P0, W, both, fala, kH, mundo, olha } from "./util-l2";
import { CADF, CopoPapel, CoroaPapel, Garfo, LIAV, LiaV, PBONE, PC, Prato, YCOROA } from "./festa-l2";
import { Micro, Muda, Sala, Turma } from "./turma-l2";

const LIAM = { ...LIAV, arm: 1.12 }, LIAL = { ...LIAV, arm: 1.25 }, CAD2 = CADF.slice(0, 2), CADV1 = [CADF[1]];
/** boné do Teo no mundo: p = base da copa, bico para −x, rz = inclina o bico para baixo */
const BoneT: React.FC<{ p: V3; rz?: number }> = ({ p, rz = 0 }) => <group position={p} rotation={[0, 0, rz]}><group rotation={[0, -PI / 2, 0]} scale={TEO.k}><Bone d={TEO} /></group></group>;
const DedoTeo: React.FC<{ p: V3 }> = ({ p }) => <group position={p} rotation={[0, PI, 0]}><MaoG {...maoToque([0, 0, 0], 1)} manga="#ffc42e" punho="#e09a12" /></group>;
/** cara de «um boné?» */
const QUE: PoseP = { ...F.neutro, b0: 0.95, b1: -0.15, o0: 1.12, o1: 0.82, mo: 0.16, mr: 0.6, mw: 0.42 };
const reage = (ks: string, t0: number, passo: number, p: PoseP | PoseP[], dur = 0.12): Record<string, Muda> => Object.fromEntries(ks.split("").map((k, i) => [k, [[t0 + i * passo, p, dur]] as Muda]));
/** acena com os dois braços por cima da cabeça */
const acena = (u: number, f = 17, a = 1): PoseP => ({ m0: [0.5 - 0.42 * a * Math.sin(u * f), 0.86, 0.1], m1: [0.5 + 0.42 * a * Math.sin(u * f), 0.86, 0.1], h0: "aberta", h1: "aberta" });

/* ---- 19.1 · o boné chega como quem traz um bolo ---- */
const p191a = (c: Ctx): Saida => {
  const { tt } = c, q = ease("io", cl(tt / 1.4)), cam: Cam = { p: mix3([0.35, 1.05, 1.0], [-1.6, 1.32, 2.2], q), l: mix3([2.3, 0.94, -0.2], [1.1, 0.82, -0.42], q), fov: mix(42, 40, q) };
  const xT = (s: number) => mix(2.45, 1.5, cl(s / 1.5)), zT = (s: number) => mix(-0.16, 0, cl(s / 1.5)), tomba = (s: number) => 0.34 * win(s, 0.5, 1.02, 0.13) * (1 + 0.3 * Math.sin((s - 0.5) * 24));
  const cp: V3 = [xT(tt) - 0.45, 0.8 + 0.012 * Math.sin(-xT(tt) * 8.4) - 0.05 * tomba(tt), zT(tt)];
  const teo: At = (s) => {
    const x = xT(s), z = zT(s), r = tomba(s), p = seq(s, [[0, [P(F.prosa), { np: -0.34, cp: -0.12, gx: 0, gy: -0.1 }]], [0.54, [F.susto, { np: 0.12, cp: 0.1, gy: -0.6 }], 0.07], [1.04, [F.prosa, { np: -0.36, cp: -0.14, gy: -0.1, gx: 0 }], 0.13, "back"]]);
    const w = W(x, z, -PI / 2); w.w0 = [[x - 0.44 - 0.1 * r, 0.8 - 0.1 * r, z - 0.29], 1]; w.w1 = [[x - 0.44 - 0.1 * r, 0.8 - 0.1 * r, z + 0.29], 1];
    return { p: P0(p as PoseP, anda(-x * 4.2, 0.85), { nr: 0 }), w };
  };
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0.6, 0.6, -0.1]} r={3} />, foco: [cp[0], 1, 0], faixa: 2, boke: 1.2,
    nos: (<><Sala c={c} cam={cam.p} cad={CAD2} /><Turma c={c} cam={cam.p} so="adb0123l" pos={{ "2": [-0.72, 0.95, PI], "3": [1.2, 1.0, -2.6], "1": [1.32, -0.72, -0.9] }} olhar={(s) => [xT(s) - 0.4, 1.05, 0]} muda={{ ...reage("l0a", 0.62, 0.07, [QUE, { pit: 0.1 }]), ...reage("132db", 0.72, 0.06, [QUE, { pit: 0.1 }]) }} />
      <Carro p={[7.4, 0, -0.4]} /><Vivo d={TEO} at={teo} t={tt} t0={0} cam={cam.p} q={512} seed={9} semBone /><BoneT p={cp} rz={tomba(tt)} /></>) };
};
const p191b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0, 2.3, 0.5], l: [0, MESA, -0.08], fov: 50 }, T0 = 0.44;
  const alt = (s: number) => (s < T0 ? mix(0.42, 0, ease("in", s / T0)) : 0.035 * Math.abs(Math.sin((s - T0) * 17)) * Math.exp(-(s - T0) * 8)), B0: V3 = [PBONE[0], PBONE[1] + alt(tt), PBONE[2]];
  const teo: At = (s) => {
    const y = PBONE[1] + alt(s) + 0.07, solta = cl((s - 0.72) / 0.2), p = seq(s, [[0, [P(F.prosa), { pit: 0.4, np: 0.1 }]], [0.8, [F.prosa, { pit: 0.18 }], 0.3], [1.0, both([0.7, 0.3, 0.5])]]);
    const w = W(0.06, 1.13, PI); w.w0 = [[0.3 + 0.12 * solta, y + 0.1 * solta, 0.24 + 0.3 * solta], 1]; w.w1 = [[-0.3 - 0.12 * solta, y + 0.1 * solta, 0.24 + 0.3 * solta], 1]; return { p, w };
  };
  const he: At = (s) => ({ p: P0(F.alegre, acena(s, 20)), w: W(B0[0], B0[2], PI, kH, B0[1] + 0.317) });
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0, 0.6, -0.2]} r={2.4} />, foco: [0, 0.75, 0], faixa: 1.6, boke: 1.2, tremor: tremor(tt, [[T0, 0.12]]),
    nos: (<><Sala c={c} cam={cam.p} lustre={false} mf={{ confete: 60 }} />
      <Turma c={c} cam={cam.p} so="abd0123l" pos={{ a: [0.5, -0.76, 0], d: [0.02, -1.02, 0], b: [1.3, -0.28, -PI / 2], "0": [-0.98, -0.7, 0.7], "1": [1.24, 0.42, -2], "2": [-0.66, 0.88, PI], "3": [0.8, 0.9, PI] }} olhar={(s) => (s < 0.98 ? [0, 0.6, 0.19] : [0.06, 1.5, 0.75])}
        muda={{ ...reage("la0", 0.42, 0.06, [QUE, { pit: 0.34 }]), ...reage("bd", 0.46, 0.06, [QUE, { pit: 0.42, ag: 0.35 }]), ...reage("231", 0.5, 0.06, [QUE, { pit: 0.3 }]) }} />
      <Vivo d={TEO} at={teo} t={tt} t0={0} cam={cam.p} q={400} seed={9} semBone /><BoneT p={B0} /><Poeira p={[0, MESA, 0.19]} t={tt - T0} s={0.1} n={8} dur={0.4} abre={2.4} />
      <Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={256} seed={1} /></>) };
};

/* ---- 19.2 · a aba é um escorregador, e o dedo do Teo, uma coluna ---- */
const m4 = () => new THREE.Matrix4(), ABA_FIM = m4().multiply(m4().makeRotationY(-PI / 2)).multiply(m4().makeScale(TEO.k, TEO.k, TEO.k)).multiply(m4().makeRotationX(-0.14)).multiply(m4().makeTranslation(0, 0.15, 0.485)).multiply(m4().makeRotationX(0.2));
/** o boné inclinado em cima do bico da aba: br = quanto a copa está levantada */
const pivo = (br: number): V3 => [-0.456, MESA + 0.019 - 0.05 * cl(br / 0.4), 0.19];
const aba = (w: number, br: number): V3 => { const T = pivo(br), v = new THREE.Vector3(0, 0.03 * Math.sqrt(Math.max(0, 1 - w * w)), 0.31 * w).applyMatrix4(m4().makeTranslation(...T).multiply(m4().makeRotationZ(br)).multiply(m4().makeTranslation(0.456, -0.069, 0)).multiply(ABA_FIM)); return [v.x, v.y, v.z]; };
const DEDO: V3 = [-0.4945, MESA, 0.193];
const p192 = (c: Ctx): Saida => {
  const { tt } = c, inc = (s: number) => mix(0.1, 0.4, ease("back", cl(s / 0.24))), br = inc(tt), q = ease("io", cl((tt - 0.5) / 0.5)), T = pivo(br);
  const cam: Cam = { p: mix3([-0.4, MESA + 0.05, -0.03], [-0.474, MESA + 0.0165, 0.1], q), l: mix3([-0.402, MESA + 0.062, 0.19], [-0.4795, MESA + 0.0185, 0.19], q), fov: 38, near: 0.004 };
  const he: At = (s) => {
    const b = inc(s), w = mix(0.32, 0.98, ease("in", cl((s - 0.14) / 0.48))), a = aba(w, b), v = cl((s - 0.62) / 0.15);
    const pos: V3 = v <= 0 ? [a[0], a[1] - 0.5 * kH, a[2] - 0.003] : [mix(a[0], -0.471, v), mix(a[1] - 0.5 * kH, MESA + 0.0006, v * v) + 0.007 * Math.sin(PI * v), 0.187];
    const tap = win(s, 1.74, 2.02, 0.05) * Math.sin((s - 1.74) * 44);
    const p = seq(s, [[0, [P(F.espanto), { f0: [0.14, 0.78, 0.95], f1: [0.14, 0.78, 0.95], p0: -0.4, p1: -0.4, cp: -0.12, ...both([0.75, 0.35, 0.2]) }]], [0.16, [F.gargalha, both(M.altoV), { cp: -0.24 }], 0.12], [0.62, [F.alegre, both(M.aviao), { f0: [0.12, 0.35, 0.35], f1: [0.12, 0.2, -0.2], p0: 0.4, p1: 0.4, cp: 0 }], 0.08], [0.77, [F.forca, both([0.75, -0.15, 0.35]), { ag: 0.5, sq: -0.1, f0: [0.12, 0, 0], f1: [0.12, 0, 0], p0: 0, p1: 0, cp: 0.16 }], 0.04, "out"],
      [0.94, [F.alegre, both([0.95, 0.4, 0.2]), { ag: 0, sq: 0, cp: -0.18, np: -0.1, o0: 1.12, o1: 1.12, fe: 0, y: 0.05 }], 0.15, "back"], [1.12, { y: 0 }, 0.1], [1.42, [F.susto, { ny: 0.5, gx: 0.6, cp: -0.05, sh: 0.4, ...both([0.5, 0.05, 0.4]) }], 0.05], [1.66, [F.prosa, { ny: 0.55, gx: 0.5, sh: 0, m0: M.quadril, h0: "punho", m1: [0.92, 0.12, 0.3], h1: "aberta" }], 0.12],
      [2.04, [F.alegre, { o0: 0.95, o1: 0.95, fe: 0, te: 0.95, mo: 0.55, ms: 0, ny: -0.05, np: -0.12, gx: 0, gy: 0.2, m0: [0.95, 0.35, 0.2], m1: [0.95, 0.35, 0.2], h0: "aberta" }], 0.13, "back"]]);
    return { p: { ...p, m1: [p.m1[0], p.m1[1] + 0.22 * tap, p.m1[2]] }, w: { pos, ry: kf(s, [[0.6, -PI / 2 - 0.6], [0.92, -PI + 0.12, "out"]]), k: kH } };
  };
  const teo: At = (s) => { const w = W(-0.2, 0.92, PI, undefined, -0.52); w.w0 = [[0.2, 0.86, 0.42], 1]; w.w1 = [[-0.5, 0.78 + 0.16 * (1 - cl((s - 1.22) / 0.2)), 0.45], 1]; return { p: seq(s, [[0, [P(F.sorriso), { np: 0.1, gy: -0.3, gx: 0.2 }]], [1.5, [F.alegre, { np: 0.05 }], 0.15]]), w }; };
  const cai = 1 - ease("in", cl((tt - 1.2) / 0.22)), D: V3 = [DEDO[0] + 0.0004 * Math.sin(tt * 40) * cl((tt - 2.0) / 0.2), MESA + 0.17 * cai + 0.002 * win(tt, 1.42, 1.56, 0.05), DEDO[2]];
  return { cam, luz: <LuzCozinha hora="festa" alvo={[-0.46, MESA, 0.19]} r={0.3} dir={[0.55, 0.9, -0.75]} />, foco: mix3([-0.4, MESA + 0.05, 0.19], [-0.474, MESA + 0.015, 0.19], q), faixa: 0.09, boke: 2, ao: 0.008, tremor: tremor(tt, [[0.78, 0.05], [1.42, 0.16]]),
    nos: (<Micro c={c} cam={cam} pano={[-0.46, 0, 0.19]} cad={[]} frente mf={{ confete: 0 }}>
      <group position={T} rotation={[0, 0, br]}><group position={[0.456, -0.069, 0]} rotation={[0, -PI / 2, 0]} scale={TEO.k}><Bone d={TEO} /></group></group>
      <Turma c={c} cam={cam.p} so="23" pos={{ "2": [-0.95, 1.0, PI], "3": [0.55, 1.05, PI] }} olhar={() => [-0.47, 0.5, 0.2]} ol={0.6} /><Vivo d={TEO} at={teo} t={tt} t0={0} cam={cam.p} q={400} seed={9} semBone ol={0.6} />
      <Heroi at={he} c={c} cam={cam} />{tt > 1.1 ? <DedoTeo p={D} /> : null}
      <Poeira p={[-0.471, MESA + 0.001, 0.188]} t={tt - 0.77} s={0.0042} n={7} dur={0.4} abre={2} /><Poeira p={DEDO} t={tt - 1.42} s={0.0065} n={9} dur={0.45} abre={2.2} />{tt > 0.74 && tt < 0.95 ? <Estalo p={[-0.471, MESA + 0.003, 0.187]} t={tt - 0.77} s={0.016} cam={cam.p} c="#ffffff" tras /> : null}</Micro>) };
};

/* ---- 19.3 · «Ele está aí.»: a coroa vai para a porta ---- */
const p193a = (c: Ctx): Saida => {
  const { tt } = c, sobe = (s: number) => kf(s, [[0, 0.115], [0.05, 0.09], [0.27, 0.31, "out"], [0.45, 0.27]]), cam: Cam = { p: [0.42, 1.02, -0.2], l: [-0.33, mix(0.9, 1.0, ease("out", cl(tt / 0.28))), -0.8], fov: 36 };
  const cor = (s: number): V3 => kf3(s, [[0, [-0.6, 0.62, -0.2]], [0.3, [-0.2, 0.73, -0.5], "out"], [0.45, [-0.14, 0.76, -0.48]]]), K = cor(tt), a = ease("in", cl((tt - 0.1) / 0.4)) * 1.5;
  const li: At = (s) => { const k = cor(s), p = seq(s, [[0, [P(F.espanto), { f0: [0.02, 0.48, 0.5], f1: [0.02, 0.48, 0.5], ny: -0.2, gx: -0.5, gy: -0.6 }]], [0.07, [F.esperanca, { o0: 1.28, o1: 1.28, mo: 0.86, mw: 0.86, mc: 1, te: 0.4, b0: 0.95, b1: 0.95, blush: 0.5, ny: 0.15, np: -0.16, gx: 0.3, gy: 0.2, f0: [0.1, 0.12, -0.2], f1: [0.14, 0.4, 0.1], p0: 0.6, p1: 0.6, cp: -0.1 }], 0.1, "back"]]); const w = W(mix(-0.5, -0.34, ease("out", cl(s / 0.32))), -0.81, kf(s, [[0, 0.4], [0.28, 1.02, "out"]]), undefined, sobe(s)); w.w0 = [[k[0] - 0.09, k[1] + 0.02, k[2] - 0.06], 1]; w.w1 = [[k[0] + 0.07, k[1] + 0.02, k[2] - 0.12], 1]; return { p, w }; };
  return { cam, luz: <LuzCozinha hora="festa" alvo={[-0.4, 0.8, -0.8]} r={1.4} />, foco: [-0.3, 0.98, -0.72], faixa: 0.7, boke: 1.8,
    nos: (<><Sala c={c} cam={cam.p} cad={CADV1} sem="c" /><group position={[-0.5, 0, -1.05]} rotation={[-a, 0, 0]}><Cadeira p={[0, 0, 0.2]} ry={0} /></group>
      <Turma c={c} cam={cam.p} so="0d" pos={{ "0": [-1.12, -0.75, 1.1], d: [0.2, -1.4, 0.4] }} olhar={() => [2.4, 1.1, -0.2]} muda={reage("0d", 0.05, 0.05, [F.alegre])} />
      <LiaV d={LIAM} at={li} t={tt} t0={0} cam={cam.p} q={900} seed={5} alto={kf(tt, [[0, 0.05], [0.27, 0.12], [0.36, 0.6, "out"], [0.45, 0.42]])} b={0.08} /><CoroaPapel p={K} r={[0.1, 0.9, -0.12]} /></>) };
};
/** a câmera da porta: volta igual em 20.3 e 20.10 */
export const camPorta = (): Cam => ({ p: [-1.1, 0.6, -0.62], l: [2.4, 0.76, -0.68], fov: 38, near: 0.01 });
export const PORTAO: Record<string, [number, number, number]> = { a: [0.75, -1.62, 1.2], "1": [1.75, 0.78, 2.2], d: [2.1, 0.95, 2.6] };
const p193b = (c: Ctx): Saida => {
  const { tt } = c, cam = camPorta(), pesa = (s: number) => 0.05 * ease("io", cl((s - 0.5) / 0.4)) + 0.006 * Math.sin(s * 34) * cl((s - 0.45) / 0.3);
  const K: V3 = [1.75, 1.13 - pesa(tt), -0.3 + 0.03 * (1 - ease("back", cl(tt / 0.2)))];
  const li: At = (s) => { const y = 1.11 - pesa(s), p = seq(s, [[0, [P(F.esperanca), { y: 0.08, p0: 0.8, p1: 0.8, np: -0.24, cp: -0.05 }]], [0.5, { y: 0.05, sh: 0.2 }, 0.3]]), w = W(1.3, -0.26, PI / 2 - 0.05); w.w0 = [[1.7, y, -0.17], 1]; w.w1 = [[1.7, y, -0.43], 1]; return { p, w }; };
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.alegre), both([0.95, 0.35, 0.15]), { cp: -0.15, ny: 0.2 }]], [0.42, [F.neutro, { ny: 0.5, np: -0.12, cp: 0.05, m0: [0.55, -0.35, 0.3], m1: [-0.2, 0.62, 0.6], h1: "aberta", y: 0.06, p0: 0.6, p1: 0.6 }], 0.16]]), w: H(-0.74, -0.476, PI / 2 + 0.1) });
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0.9, 0.6, -0.6]} r={2.3} />, foco: [1.3, 0.9, -0.3], faixa: 1.8, boke: 1.3,
    nos: (<><Sala c={c} cam={cam.p} cad={[]} sem="ci" /><Turma c={c} cam={cam.p} so="a1d" pos={PORTAO} olhar={() => [2.6, 1.15, -0.2]} muda={reage("1ad", 0.05, 0.04, [F.esperanca])} /><Carro p={[7.4, 0, -0.4]} />
      <LiaV d={LIAL} at={li} t={tt} t0={0} cam={cam.p} q={512} seed={5} alto={0.3 * Math.exp(-tt * 6)} b={0.1} /><CoroaPapel p={K} r={[0, PI / 2, 0.02]} /><Heroi at={he} c={c} cam={cam} q={400} /></>) };
};

/* ---- 19.4 (pico 1) e 19.5 · a câmera passa por ele e aqui não volta ---- */
const p194a = (c: Ctx): Saida => {
  const { tt } = c, q = ease("io", cl(tt / 1.6)), cam: Cam = { p: mix3([-0.6, MESA + 0.022, 0.15], [-0.585, MESA + 0.024, 0.145], q), l: [1.25, 0.74, -0.02], fov: 38, near: 0.004 };
  const cor = (s: number): V3 => kf3(s, [[0, [1.02, 1.02, -0.5]], [0.3, [1.02, 1.0, -0.4]], [0.9, [1.04, 0.86, -0.12], "io"], [1.35, [1.03, 0.655, -0.02], "io"]]), K = cor(tt);
  const li: At = (s) => {
    const k = cor(s), gz: V3 = s < 0.95 ? [-0.5, 0.52, 0.19] : s < 1.2 ? [0.0, 0.55, 0.1] : [0.6, 0.5, -0.1];
    const p = seq(s, [[0, [P(F.esperanca), { mo: 0.3, y: 0.05, p0: 0.5, p1: 0.5 }]], [0.34, [F.espanto, { mo: 0.22 }], 0.12], [0.95, [F.neutro, { o0: 1.1, o1: 1.1, b0: 0.5, b1: 0.2, a0: 0.5, a1: 0.3, mc: 0.1, y: 0, p0: 0, p1: 0 }], 0.16], [1.25, [F.neutro, { o0: 0.92, o1: 0.92, a0: 0.55, a1: 0.55, mc: -0.25, sh: -0.2 }], 0.2]]);
    /* já entra meio virada: em 0,5 o braço da coroa furava a bochecha nos três primeiros quadros */ const ry = kf(s, [[0, -0.5], [0.34, -1.12, "back"]]), w = W(1.25, -0.44, ry); w.w0 = [[k[0], k[1], k[2] - 0.11], 1 - ease("io", cl((s - 0.5) / 0.3))]; w.w1 = [[k[0] + 0.03, k[1] + 0.01, k[2] + 0.1], 1];
    return { p: P0(p as PoseP, olha(1.25, -0.44, ry, 0.77, gz)), w };
  };
  const he: At = (s) => ({ p: P0(F.alegre, acena(s, 19), { y: 0.35 * Math.abs(Math.sin(s * 9.5)), cp: -0.12, np: -0.3, ...(Math.sin(s * 9.5) ** 2 > 0.12 ? { p0: 0.6, p1: 0.6 } : {}) }), w: H(-0.44, 0.166, PI / 2 + 0.12) });
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0.5, 0.6, -0.3]} r={2.2} />, foco: [1.1, 0.8, -0.4], faixa: 1.7, boke: 1.1, ao: 0.02,
    nos: (<><Micro c={c} cam={cam} pano={[-0.44, 0, 0.166]} cad={[]} tr={0.0022} sem="c"><Heroi at={he} c={c} cam={cam} />
        <DedoTeo p={[DEDO[0], MESA + 0.25 * ease("in", cl((tt - 1.25) / 0.4)), DEDO[2]]} /></Micro>
      <Turma c={c} cam={cam.p} so="ab" pos={{ a: [0.55, -0.95, 0.2], b: [1.95, -1.1, -1.2] }} olhar={(s) => (s < 0.4 ? [2.4, 1, -0.3] : [-0.4, 0.55, 0.1])} ol={0.8} /><LiaV d={LIAM} at={li} t={tt} t0={0} cam={cam.p} q={900} seed={6} ol={0.8} /><CoroaPapel p={K} r={[0.12, -PI / 2, 0]} /></>) };
};
/** migalhas grandes para ele sumir no meio */
const CASCA = ([[-0.115, 0.16, 0.011, 0.4], [-0.168, 0.15, 0.014, 1.9], [-0.21, 0.175, 0.008, 0.9], [-0.085, 0.2, 0.007, 2.4], [-0.265, 0.15, 0.01, 3.1], [-0.3, 0.19, 0.0065, 0.2]] as [number, number, number, number][]);
const p194b = (c: Ctx): Saida => {
  const { tt } = c, camX = (s: number) => kf(s, [[0, 0.66], [0.8, 0.06], [1.5, -0.42], [2.1, -0.655, "out"]]), X = camX(tt), up = ease("io", cl((tt - 1.55) / 0.6));
  const cam: Cam = { p: [X, MESA + mix(0.036, 0.03, up), mix(0.4, 0.42, up)], l: [X - 0.05 * (1 - up), MESA + mix(0.046, 0.03 + 0.1, up), mix(0, -0.07, up)], fov: 38, near: 0.004 };
  const xl = (s: number) => kf(s, [[0, 0.86], [0.8, 0.2], [1.5, -0.3], [2.1, -0.46, "out"]]);
  // a coroa: vem na mão dela, pousa no prato e um dedo ajeita
  const cor = (s: number): V3 => { const x = xl(s); return s < 1.7 ? [x - 0.36, 0.64, -0.5] : kf3(s, [[1.7, [xl(1.7) - 0.36, 0.64, -0.5]], [2.2, [PC[0] + 0.02, MESA + 0.1, -0.02], "io"], [2.42, [PC[0], MESA + YCOROA, PC[2]], "in"]]); };
  const K = cor(tt), gira = 0.35 * ease("io", cl((tt - 2.62) / 0.22)) - 0.3;
  const li: At = (s) => {
    const x = xl(s), k = cor(s), anda1 = cl((2.0 - s) / 0.25), pe = ease("io", cl((s - 1.9) / 0.3)), senta = ease("io", cl((s - 2.95) / 0.35));
    const p = seq(s, [[0, [P(F.neutro), { o0: 1.0, o1: 1.0, a0: 0.45, a1: 0.45, b0: 0.2, b1: 0.2, mc: -0.1 }]], [1.55, [F.neutro, { o0: 0.8, o1: 0.8, a0: 0.55, a1: 0.55, mc: -0.3 }], 0.25], [2.6, { h0: "aponta" }], [2.9, [F.murcha, { o0: 0.55, o1: 0.55, h0: "aberta" }], 0.28, "io"], [3.22, [F.sorriso, { o0: 0.82, o1: 0.82, a0: 0.55, a1: 0.55, b0: 0.3, b1: 0.3, mc: 0.6, mw: 0.6 }], 0.18]]);
    const gz: V3 = s < 1.45 ? [x - 0.32, 0.52, 0.1] : s < 3.2 ? [PC[0], 0.6, 0.05] : [0.7, 1.05, 0.9], ry = mix(-PI / 2 + 0.55, -0.12, pe), w = W(x, mix(-0.76, -0.66, pe), ry, undefined, 0.085 * pe - 0.075 * senta);
    const sai2 = cl((s - 2.88) / 0.24), t2: V3 = [PC[0] + 0.1, MESA + 0.095, PC[2] - 0.03 - 0.008 * Math.sin((s - 2.62) * 14)];
    w.w0 = [mix3([k[0] + 0.09, k[1] + 0.04, k[2] - 0.06], t2, cl((s - 2.46) / 0.14)), 1 - sai2];
    return { p: P0(p as PoseP, anda1 > 0 && s < 2.0 ? { ...anda(-x * 6.5, 0.8 * anda1), nr: 0 } : {}, olha(x, w.pos[2], ry, 0.8, gz)), w };
  };
  const hx = (s: number) => kf(s, [[1.02, -0.142], [1.6, -0.27, "lin"], [2.2, -0.42, "lin"], [2.86, -0.638, "out"]]), chega = tt > 2.86;
  const he: At = (s) => {
    if (s < 1.02) { const y = Math.max(0, Math.sin(s * 11)); return { p: P0(F.alegre, { o0: 1.1, o1: 1.1, fe: 0 }, acena(s, 21), { y: 0.5 * y, p0: 0.7 * y, p1: 0.7 * y, ag: 0.25 * (1 - y), np: -0.15 }), w: H(-0.142, 0.168, 0.1) }; }
    if (s < 2.8) { const fr = cl((s - 1.35) / 0.25), p = P0(corre(s * 27, 1), s < 1.4 ? F.grito : F.esperanca, { m1: [0.4, mix(0.92, 0.75, fr), 0.2 + 0.2 * Math.sin(s * 15)], h1: "aberta", ny: 0.35, mo: s < 1.4 ? 0.9 : 0.4 }); return { p, w: H(hx(s), kf(s, [[1.02, 0.168], [1.6, 0.2], [2.86, 0.155]]), -PI / 2 + 0.35) }; }
    const p = seq(s - 2.8, [[0, [P(F.esperanca), both([0.4, -0.5, 0.4]), { ag: 0.35, pit: -0.15, np: -0.3 }]], [0.1, [{ ag: 0.12, pit: 0.25, ...both([0.12, -0.72, 0.42]) }], 0.12], [0.34, [F.sorriso, { pit: 0, ag: 0, np: -0.42, ny: 0.2, gy: 0.8, m1: M.aceno, m0: M.baixo, h1: "aberta", o0: 1.15, o1: 1.15 }], 0.16]]);
    return { p: { ...p, bob: p.bob + 0.02 * Math.sin(s * 26) }, w: H(hx(s), 0.155, PI - 0.7) };
  };
  return { cam, luz: <LuzCozinha hora="festa" alvo={[X, 0.55, 0.05]} r={mix(0.85, 0.85, up)} />, foco: mix3([X, MESA + 0.03, 0.17], [X - 0.02, 0.62, -0.1], up), faixa: mix(0.32, 0.7, up), boke: mix(1.7, 1.5, up), ao: 0.012,
    nos: (<Micro c={c} cam={cam} cad={[]} tr={mix(0.0022, 0.0018, up)} sem="c" pano={[X, 0, 0.16]} mf={{ confete: 110 }}>
      {([[0.6, 0.13, "#ff7f9f"], [0.36, 0.12, "#5aa2ff"]] as [number, number, string][]).map(([x, z, k], i) => <group key={i}><Prato p={[x, MESA, z]} c={k} /><Migalhas p={[x, MESA + 0.0058, z]} r={0.04} n={12} s={0.0024} seed={i + 4} /><Garfo p={[x + 0.02, MESA + 0.012, z + 0.03]} r={[0, 0.5 + i, 0]} /></group>)}
      {([[0.2, 0.11, "#35c4b0", "#ff9a3c"], [0.1, 0.17, "#ffd23f", "#ff5f7e"], [0.0, 0.1, "#ff7f9f", "#ff9a3c"]] as [number, number, string, string][]).map(([x, z, k, s], i) => <CopoPapel key={i} p={[x, MESA, z]} c={k} suco={s} />)}
      {CASCA.map(([x, z, r, a], i) => <TM key={i} geo={GEO.sph} c={i % 2 ? "#ffcf8a" : "#ffb8c8"} p={[x, MESA + r * 0.62, z]} r={[a, a * 1.7, 0.4]} s={[r * 1.9, r * 1.35, r * 1.6]} rs />)}<Migalhas p={[-0.19, MESA, 0.17]} r={0.13} n={46} s={0.0026} seed={21} /><Migalhas p={[-0.42, MESA, 0.16]} r={0.12} n={12} s={0.002} seed={23} />
      <LiaV d={LIAL} at={li} t={tt} t0={0} cam={cam.p} q={900} seed={6} ol={0.7} /><CoroaPapel p={K} r={[0, gira, 0]} />
      <Turma c={c} cam={cam.p} so="db" pos={{ d: [0.35, -1.5, 0], b: [-1.25, -1.35, 0.5] }} olhar={() => [-0.3, 0.7, 0]} ol={0.7} />
      <Heroi at={he} c={c} cam={cam} />{tt > 1.02 && tt < 2.9 ? [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = 1.1 + i * 0.22; return <Poeira key={i} p={[hx(a) + 0.004, MESA + 0.001, kf(a, [[1.02, 0.17], [1.6, 0.2], [2.86, 0.155]])]} t={tt - a} s={0.0036} n={4} dur={0.3} abre={1.4} />; }) : null}</Micro>), tremor: [0, chega ? 0 : 0.012 * Math.sin(tt * 9), 0] };
};

/* ---- 19.6 · «Ele prometeu vir do tamanho dele.» ---- */
const p196a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-0.9, MESA + 0.011, 0.2], l: [-1.1245, MESA + 0.23, -0.189], fov: 72, near: 0.004 };
  const my = kf(tt, [[0, 0.98], [0.28, 1.4, "out"], [0.42, 1.36], [0.56, 1.4], [0.7, 1.36], [0.84, 1.385]]), MP: V3 = [-1.22, my, -0.32], OMB: V3 = [-1.09, 0.83, -0.62];
  const li: At = (s) => {
    const p = seq(s, [[0, [P(F.neutro), { a0: 0.5, a1: 0.5, b0: 0.35, b1: 0.35, mc: 0.05, m0: M.tras, m1: [0.2, -0.9, 0.2] }]], [0.3, [F.esperanca, { o0: 1.0, o1: 1.0, mc: 0.25, mw: 0.42 }], 0.16], [0.95, { a0: 0.75, a1: 0.75, o0: 0.85, o1: 0.85, mc: -0.2 }, 0.25]]);
    return { p: P0(p as PoseP, { ...olha(-1.0, -0.6, -0.55, 1.12, s < 0.5 ? [-1.9, 1.2, -0.1] : [-1.29, 1.42, -0.1]), np: s < 0.5 ? 0.05 : -0.18, nr: -0.1 }), w: W(-1.0, -0.6, -0.55, undefined, 0.36) };
  };
  const teo: At = (s) => { const p = seq(s, [[0, [P(F.neutro), { m1: M.nuca, h1: "aberta", m0: [0.25, -0.55, 0.45], h0: "aberta", b1: 0.6, mc: -0.1, mw: 0.42 }]], [0.5, [F.nervoso, { gx: 0 }], 0.15]]), al: V3 = s < 0.62 ? [-0.8, 0.52, 0.1] : [-1.25, 1.4, -0.35]; return { p: { ...P0(p as PoseP, olha(-1.98, -0.24, 1.25, 1.3, al)), m1: [0.18 + 0.05 * Math.sin(s * 30), 0.72, -0.2] }, w: W(-1.98, -0.24, 1.25) }; };
  const he: At = (s) => { const b = Math.max(0, Math.sin(s * 7)); return { p: P0(F.forcaUm, { ...both([0.05, 0.98, 0.12], "pinca"), y: 0.06 + 0.03 * b, p0: 0.85, p1: 0.85, np: -0.34, tu: -0.35, cp: -0.08, sh: 0.5 }), w: H(-0.932, 0.132, -2.618) }; };
  return { cam, luz: <LuzCozinha hora="festa" alvo={[-1.0, 0.7, -0.2]} r={1.3} dir={[0.8, 0.7, 0.9]} />, foco: [-0.98, 0.9, -0.2], faixa: 1.4, boke: 1, ao: 0.02,
    nos: (<><Micro c={c} cam={cam} pano={[-0.932, 0, 0.132]} cad={CADV1} tr={0.0014}><Heroi at={he} c={c} cam={cam} /></Micro>
      <LiaV d={LIAL} {...fala(li, c, [650.01, 652.07])} cam={cam.p} q={900} seed={7} ol={0.75} /><Vivo d={TEO} at={teo} t={tt} t0={0} cam={cam.p} q={640} seed={9} semBone ol={0.8} />
      <group position={MP} scale={1.5}><MaoG {...maoPlana([0, 0, 0], 1)} braco={[[0.038, 0.014, -0.002], [(OMB[0] - MP[0]) / 1.5, (OMB[1] - MP[1]) / 1.5, (OMB[2] - MP[2]) / 1.5]]} rb={0.023} manga="#2f63d8" punho="#17132c" /></group></>) };
};
const p196b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-1.028, MESA + 0.0135, 0.082], l: [-0.953, MESA + mix(0.0165, 0.0145, ease("io", cl((tt - 0.4) / 0.4))), 0.115], fov: 34, near: 0.003 };
  const he: At = (s) => { const p = seq(s, [[0, [P(F.esperanca), { ...both([0.08, 0.98, 0.1], "pinca"), y: 0.07, p0: 0.85, p1: 0.85, np: -0.3, gy: 0.75, tu: -0.3, sh: 0.5 }]], [0.3, [F.espanto, { np: -0.46, gy: 1, mo: 0.18 }], 0.12], [0.56, [F.murcha, { y: 0, p0: 0, p1: 0, np: 0.1, gy: -0.5, tu: 1.5, sh: -0.45, ...both([0.12, -0.96, 0.08]), cp: 0.12, ag: 0.12 }], 0.24, "io"]]); return { p, w: H(-0.953, 0.115, -PI / 2 - 0.5) }; };
  return { cam, luz: <LuzCozinha hora="festa" alvo={[-0.95, MESA, 0.11]} r={0.24} dir={[-0.5, 0.9, 0.7]} />, foco: [-0.953, MESA + 0.014, 0.115], faixa: 0.06, boke: 2.2, ao: 0.006,
    nos: (<Micro c={c} cam={cam} pano={[-0.95, 0, 0.115]} cad={[]} tr={0.0009} sem="tl"><Heroi at={he} c={c} cam={cam} /><Turma c={c} cam={cam.p} so="b" pos={{ b: [1.6, -0.2, -1.6] }} ol={0.6} /></Micro>) };
};

/* ---- 19.7 · a carona vai embora ---- */
const MIG: V3 = [-0.926, MESA, 0.095];
const p197a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-0.868, MESA + 0.02, 0.255], l: [-0.965, MESA + 0.068, -0.05], fov: 40, near: 0.004 }, BZ = [0.1, 0.42];
  const treme = BZ.reduce((s, a) => s + win(tt, a, a + 0.16, 0.03), 0), temBone = tt > 0.62;
  const desce = (s: number) => kf(s, [[0, 0.86], [0.1, 0.86], [0.16, 0.75, "out"], [0.42, 0.75], [0.48, 0.72, "out"], [0.72, 0.78], [1.04, 1, "io"]]);
  const bon = (s: number): V3 => kf3(s, [[0, [-1.62, 0.62, -0.7]], [0.1, [-1.62, 0.62, -0.7]], [0.2, [-1.63, 0.72, -0.7], "out"], [0.42, [-1.6, 0.7, -0.72]], [0.62, [-1.36, 1.24 - 0.52 * desce(0.62), -0.86], "in"]]);
  const teo: At = (s) => {
    const p = seq(s, [[0, [P(F.neutro), { m1: [0.3, -0.5, 0.5], gx: 0.3 }]], [0.1, [F.susto, { ny: 0.75, gx: 0.7, sh: 0.5, sq: 0.06 }], 0.05], [0.46, [F.espanto, { sh: 0.2 }], 0.08], [0.72, [F.nervoso, { gx: -0.8, gy: -0.7, ny: -0.25, np: 0.25, sweat: 0 }], 0.12], [0.95, { gx: 0.8, ny: 0.2 }, 0.1], [1.16, [F.sorriso, { gx: 0.35, gy: -0.75, ny: 0.15, np: 0.2, o0: 1.1, o1: 1.1 }], 0.1], [1.34, [F.determinado, { a0: 0.1, a1: 0.1, la: 0, b0: 0.2, b1: 0.2, mc: 0.25, ms: 0, np: 0.02, gy: -0.5 }], 0.12]]);
    const w = W(-1.36, -0.9, 0.4, undefined, -0.52 * desce(s)), hy = 1.3 - 0.52 * desce(s), con = ease("back", cl((s - 1.34) / 0.16)), k = bon(Math.min(s, 0.62));
    w.w0 = [[k[0] - 0.06, k[1] + 0.02, k[2] + 0.04], 1 - cl((s - 0.68) / 0.16)]; if (con > 0) w.w1 = [[-1.16, hy + 0.12, -0.72], con];
    return { p: { ...p, h1: con > 0 ? "aberta" : p.h1 }, w };
  };
  const he: At = (s) => { const y = Math.max(0, Math.sin(s * 12)), p = s < 1.2 ? P0(F.grito, acena(s, 21), { y: 0.45 * y, p0: 0.7 * y, p1: 0.7 * y, ag: 0.2 * (1 - y), np: -0.25 }) : seq(s - 1.2, [[0, [P(F.espanto), { m0: M.altoV, m1: M.altoV, np: -0.2, h0: "aberta", h1: "aberta" }]], [0.12, [F.desconfia, { ny: 0.7, gx: 0.8, np: 0.05, m0: [0.5, 0.2, 0.4], m1: [0.6, -0.2, 0.3] }], 0.12], [0.34, [F.tedio, { ny: 0.05, gx: 0, gy: 0, ...both(M.baixo), sh: -0.3, np: 0.04 }], 0.14]]); return { p, w: H(-0.958, 0.108, PI - 0.55 + (s < 1.2 ? 0 : 2.0 * ease("io", cl((s - 1.3) / 0.2)))) }; };
  return { cam, luz: <LuzCozinha hora="festa" alvo={[-0.95, MESA + 0.1, -0.1]} r={0.9} />, foco: [-0.95, MESA + 0.02, 0.1], faixa: 0.8, boke: 1.1, ao: 0.012, tremor: [0, treme * 0.03 * Math.sin(tt * 90), 0],
    nos: (<Micro c={c} cam={cam} pano={[-0.94, 0, 0.1]} cad={CADV1} tr={0.0016} sem="i"><Heroi at={he} c={c} cam={cam} /><TM geo={GEO.sph} c="#ffd98a" p={[MIG[0], MESA + 0.0068, MIG[2]]} r={[0.4, 0.9, 0.2]} s={[0.019, 0.0145, 0.016]} rs /><TM geo={GEO.sph} c="#ff8fb4" p={[MIG[0] + 0.006, MESA + 0.0125, MIG[2] + 0.002]} s={[0.009, 0.007, 0.008]} rs />
      <Vivo d={TEO} at={teo} t={tt} t0={0} cam={cam.p} q={900} seed={12} semBone={!temBone} ol={0.7} />{temBone ? null : <BoneT p={bon(tt)} rz={0.2} />}</Micro>) };
};
const SOMBRA = toonM("#9a7630", "body");
const p197b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-0.98, MESA + 0.034, -0.585], l: [2.4, 0.72, -0.4], fov: 38, near: 0.004 };
  const xT = (s: number) => mix(1.25, 3.9, cl(s / 0.8)), zT = (s: number) => kf(s, [[0, -0.72], [0.42, -0.25], [0.62, 0.1], [0.8, 1.3]]);
  const teo: At = (s) => ({ p: P0(F.neutro, corre(xT(s) * 4.6, 0.8), { m1: s < 0.5 ? [0.6, 0.75, 0.1] : [0.3, -0.4, 0.4], h1: "aberta" }), w: W(xT(s), zT(s), kf(s, [[0, 1.1], [0.5, 1.45]])) });
  const he: At = (s) => {
    if (s < 0.3) return { p: P0(corre(s * 28, 1), F.panico, { m1: [0.3, 0.6, 0.7], h1: "aberta" }), w: H(mix(-0.86, -0.765, s / 0.3), mix(-0.38, -0.468, s / 0.3), 1.9) };
    const g = s - 0.3, eq = Math.exp(-g * 3.4), p = seq(g, [[0, [P(F.susto), { pit: 0.35, ag: 0.2, cp: 0.1 }]], [0.1, [F.panico, { pit: 0.16 }], 0.1], [0.42, [F.murcha, { pit: 0, ag: 0.05, np: -0.05, gy: 0, m0: M.baixo, m1: [0.4, 0.4, 0.5] }], 0.18], [0.62, { ...both(M.baixo), sh: -0.4 }, 0.18]]);
    return { p: { ...p, pit: p.pit + 0.16 * eq * Math.sin(g * 20), ...(g < 0.4 ? { m0: [0.75 * Math.cos(g * 34), 0.75 * Math.sin(g * 34), 0.1], m1: [0.75 * Math.cos(g * 34 + 2.4), 0.75 * Math.sin(g * 34 + 2.4), 0.1] } : {}) } as any, w: H(-0.765, -0.47, 1.9 - 0.25 * cl(g / 0.3)) };
  };
  const X = xT(tt), Z = zT(tt), some = 1 - cl((X - 2.6) / 0.7);
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0.9, 0.5, -0.5]} r={2.2} />, foco: [-0.4, 0.55, -0.45], faixa: 2.4, boke: 1, ao: 0.02,
    nos: (<><Sala c={c} cam={cam.p} cad={[]} /><Turma c={c} cam={cam.p} so="a1d" pos={{ a: [0.5, -1.62, 0.9], "1": [1.75, 0.78, -1.9], d: [2.1, 0.95, -2.2] }} olhar={() => [0, 0.8, 0]} /><Carro p={[7.4, 0, -0.4 - 6 * ease("in", cl((tt - 0.85) / 0.35))]} />
      <Vivo d={TEO} at={teo} t={tt} t0={0} cam={cam.p} q={512} seed={9} />
      {some > 0.02 ? <group position={[X, 0.0065, Z]} rotation={[0, 0.62, 0]}><mesh geometry={GEO.sph} position={[-0.62 * some, 0, 0]} scale={[1.15 * some, 0.0008, 0.34]} material={SOMBRA} /><mesh geometry={GEO.sph} position={[-1.32 * some, 0, 0]} scale={[0.5 * some, 0.0008, 0.46]} material={SOMBRA} /></group> : null}
      <Heroi at={he} c={c} cam={cam} q={640} /><Poeira p={[-0.775, MESA + 0.001, -0.462]} t={tt - 0.3} s={0.0045} n={6} dur={0.4} abre={2} /><Fino v={0.0006}>{[0, 1, 2].map((i) => { const u = tt - 0.32 - i * 0.05; return u > 0 && u < 0.7 ? <TM key={i} geo={GEO.sph} c="#ffd98a" p={[-0.76 + 0.006 * i, MESA + 0.004 + 0.12 * u - 2.6 * u * u, -0.49 - 0.1 * u - 0.004 * i]} s={0.004 - 0.0007 * i} /> : null; })}</Fino></>) };
};

export const CENA19A: Plano[] = [
  { id: "19.1a", t0: 638.07, f: p191a }, { id: "19.1b", t0: 639.56, f: p191b }, { id: "19.2", t0: 641.15, f: p192 }, { id: "19.3a", t0: 643.45, f: p193a }, { id: "19.3b", t0: 643.9, f: p193b },
  { id: "19.4a", t0: 644.77, f: p194a }, { id: "19.4b", t0: 646.44, f: p194b }, { id: "19.6a", t0: 650.01, f: p196a }, { id: "19.6b", t0: 651.31, f: p196b }, { id: "19.7a", t0: 652.31, f: p197a }, { id: "19.7b", t0: 654.0, f: p197b },
];
