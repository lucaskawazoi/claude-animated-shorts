// Cena 20 · a festa, segunda parte (20.8 a 20.13): oito fogueiras, a sombra do tamanho certo, «Ninguém.» e o sopro.
// Ele subiu no lugar mais alto da festa para ser visto: do 20.8 ao sopro, o herói está EM CIMA do bolo, entre as velas.
import React from "react";
import * as THREE from "three";
import { Def, F, M, P, Pose, PoseP, World, corre, seq, solve } from "./cena-util";
import { HEROI } from "./elenco";
import { Ator } from "./ator";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, nrm3, rnd, sm, win } from "./num";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { Seg, desenho } from "./malha";
import { Halo } from "./coisas";
import { Estalo, Impacto, Poeira, Riscos, tremor } from "./efeitos";
import { Hora, Lustre, LuzCozinha, MESA } from "./lugar-cozinha";
import { Avo, Fino, MaoG, maoLapis, naPos } from "./coisas-l2";
import { At, H, Heroi, P0, SENTA, W, YS, both, fala, mundo } from "./util-l2";
import { CADF, Chama, CoroaPapel, LIAV, LiaV, PACU, PBOLO, PC, POSVELA, YCOROA } from "./festa-l2";
import { Micro, Sala, Turma } from "./turma-l2";
import { camPorta } from "./cena19";

/* ==== o topo do bolo ==== */
/** altura do glacê acima do tampo (para `H(x, z, ry, YB)`) */
const YB = 0.178;
/** pavio da vela i, no mundo */
const PAVIO = (i: number): V3 => add3(add3(PBOLO, POSVELA(i)), [0, 0.066, 0]);
/** granulado no glacê: cada confeito tem um quarto do tamanho dele */
const GRAN = Array.from({ length: 56 }, (_, i) => { const a = rnd(i * 3.1) * PI * 2, r = 0.024 + 0.086 * Math.sqrt(rnd(i * 5.7 + 2)), g = rnd(i * 7.3) * PI; return { p: [Math.sin(a) * r, 0.7, -0.3 + Math.cos(a) * r] as V3, d: [0.0025 * Math.cos(g), 0, 0.0025 * Math.sin(g)] as V3, c: ["#5aa2ff", "#ffd23f", "#35c4b0", "#ffffff", "#8d6bff"][i % 5] }; });
const Granulado: React.FC = () => <Fino v={0.0006}>{GRAN.map(({ p, d, c }, i) => <Seg key={i} a={add3(p, d, -1)} b={add3(p, d)} r={0.0009} c={c} />)}</Fino>;
/** luzes de fogo: [lugar, força]; tremem de leve */
const Luzes: React.FC<{ l: [V3, number, number?][]; t: number; c?: string }> = ({ l, t, c = "#ffb04a" }) => (<>{l.map(([p, i, d], k) => i <= 0 ? null : <pointLight key={k} position={p} color={c} intensity={i * (1 + 0.05 * Math.sin(t * 13.7 + k * 2) + 0.03 * Math.sin(t * 22.3 + k))} distance={d ?? 2.6} decay={1.2} />)}</>);
/** a festa vista de cima do bolo, a 2 cm: `f`/`deita` = chamas; `I` = força do fogo no herói */
const Topo: React.FC<Omit<React.ComponentProps<typeof Micro>, "hora" | "mf"> & { f?: (i: number) => number; deita?: (i: number) => number; I?: number; hora?: Hora; mf?: React.ComponentProps<typeof Micro>["mf"] }> = ({ f = () => 1, deita, I = 0.24, hora = "vela", mf, children, ...r }) => (
  <Micro tr={0.001} hora={hora} rel={17.7} pano={[-0.3, 0, -0.2]} sol={RISCO} lustre={{ acesa: false }} {...r} mf={{ falta: true, f, deita, halo: 0.16, ...mf }}><Granulado /><Luzes l={[[[0, 0.82, -0.3], I]]} t={r.c.t} />{children}</Micro>);
/** do sol, só um risco no chão */
const RISCO = { c: "#ff7a35", larg: 0.13, comp: 2.3, op: 0.9 };

/* ==== a sombra do tamanho certo dele, na parede da esquerda, atrás da cadeira vazia ==== */
const ROXO = "#0b0519";
/** o boneco de verdade, todo de uma cor só; achatado na parede ele vira sombra e copia cada gesto do herói */
const VULTO: Def = { ...HEROI, id: "vulto", ink: ROXO, skin: ROXO, top: ROXO, topD: ROXO, legs: ROXO, shoe: ROXO, shoeD: ROXO, cord: ROXO, hairC: "#000000", hairD: "#000000", paint: undefined };
const POCA = desenho("poca-vela-20", 2.8, 2.4, 160, (g) => { const r = g.createRadialGradient(0, 0, 0.2, 0, 0, 1.15); r.addColorStop(0, "rgba(255,206,120,1)"); r.addColorStop(0.5, "rgba(255,166,80,.82)"); r.addColorStop(1, "rgba(255,140,60,0)"); g.fillStyle = r; g.fillRect(-1.4, -1.2, 2.8, 2.4); });
/** tudo que está dentro vira uma cor só, sem rosto, sem faceta e sem contorno: é sombra, não é gente vestida de preto */
const SOMBRA_M = new THREE.MeshBasicMaterial({ color: "#3a2246" });
const Chapado: React.FC<{ children: React.ReactNode }> = ({ children }) => { const r = React.useRef<THREE.Group>(null); React.useLayoutEffect(() => { r.current?.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.material = SOMBRA_M; m.castShadow = false; } }); }); return <group ref={r}>{children}</group>; };
/** `n` 0..1.1 = claridade (a poça e a sombra encolhem juntas até um ponto); `z` = lugar na parede; `y` = altura do chão da sombra */
const Sombra: React.FC<{ pose: Pose; z: number; n: number; t: number; cam: V3; k?: number; y?: number; ry?: number }> = ({ pose, z, n, t, cam, k = 0.74, y = -0.12, ry = PI / 2 - 0.16 }) => (n <= 0.02 ? null : <>
  <mesh position={[-2.565, 1.2, z]} rotation={[0, PI / 2, 0]} scale={n * (1 + 0.012 * Math.sin(t * 11))}><planeGeometry args={[2.8, 2.4]} /><meshBasicMaterial map={POCA} transparent depthWrite={false} opacity={0.86} /></mesh>
  <group position={[-2.53, 0, 0]} scale={[0.01, 1, 1]}><Chapado><Ator d={VULTO} p={pose} w={{ pos: [0, mix(1.2, y, Math.min(1, n)), z + 0.006 * Math.sin(t * 9)], ry, k: k * mix(0.12, 1, n) }} t={t} cam={cam} tint="#000000" ol={0.4} /></Chapado></group></>);

/** a mão da avó com o fósforo: `p` = ponta acesa; o palito sobe para o fundo (−z), de onde ela está */
const PAU: V3 = [0.004, 0.026, -0.037];
const Fosforo: React.FC<{ p: V3; t: number; f: number; cam: V3 }> = ({ p, t, f, cam }) => (<><Seg a={add3(p, [0, -0.002, 0])} b={add3(p, PAU, 1.25)} r={0.0014} c="#ffdca0" /><Seg a={add3(p, [0, -0.0035, 0.001])} b={add3(p, PAU, 0.13)} r={0.0023} c="#a8283a" /><Chama p={p} f={f} t={t} cam={cam} halo={0.3} s={0.9} />
  <group position={add3(p, PAU, 1.05)} rotation={[0, PI / 2, 0]}><MaoG {...maoLapis([0, 0, 0], 1)} manga="#c8434f" punho="#8f2438" /></group></>);

// ── 20.8 · «A avó acende 8 velas no bolo.» ────────────────────────────────────────────────
/** 20.8a · a avó puxa a cordinha: a lâmpada apaga. No escuro, um risco, e o fósforo acende o rosto dela */
const p208a = (c: Ctx): Saida => {
  const { t, tt } = c, ON = 0.17, FG = 0.37, acesa = tt < ON, hora: Hora = acesa ? "laranja" : "vela", cam: Cam = { p: [0.54, 1.0, 0.55], l: [0.52, 0.94 + 0.01 * tt, -0.78], fov: 36 };
  const pux = kf(tt, [[0, 0.1], [ON - 0.02, 1, "in"], [ON + 0.14, 0, "out"]]), CO: V3 = [0.2, mix(1.13, 1.03, pux), -0.54], bal = 0.1 * Math.sin((tt - ON) * 14) * cl((tt - ON) / 0.05) * Math.exp(-3 * Math.max(0, tt - ON));
  const m1 = kf3(tt, [[0, [0.8, 0.72, -0.5]], [0.2, [0.78, 0.72, -0.44]], [0.3, [0.86, 0.68, -0.42], "io"], [FG, [0.8, 0.9, -0.47], "in"], [FG + 0.12, [0.79, 0.88, -0.48], "out"]]), f = kf(tt, [[FG - 0.02, 0], [FG + 0.04, 1.7, "out"], [FG + 0.14, 0.95], [FG + 0.22, 1.1]]), FP: V3 = add3(m1, [0.02, 0.1, 0.03]);
  const at: At = (u) => { const p = seq(u, [[0, [P(F.sorriso), { gx: -0.7, gy: 0.75, ny: -0.28, np: -0.16, m0: M.alto, m1: M.baixo }]], [0.2, [F.neutro, { gx: 0.2, gy: 0.1, ny: 0, np: 0.02, o0: 1.12, o1: 1.12, mc: 0.05, mw: 0.35 }], 0.06], [0.3, [F.determinado, { gx: 0.5, gy: -0.2, ny: 0.16, np: 0.08 }], 0.08], [FG, [F.sorriso, { gx: 0.55, gy: 0.1, ny: 0.2, np: 0, o0: 0.95, o1: 0.95, b0: 0.25, b1: 0.25, cr: -0.03 }], 0.12, "back"]]); const w = W(0.42, -0.78); w.w0 = [CO, 1 - sm(0.24, 0.4, u)]; w.w1 = [m1, 1]; return { p, w }; };
  return { cam, luz: <LuzCozinha hora={hora} alvo={[0.4, 0.8, -0.7]} r={1.5} />, foco: [0.42, 0.95, -0.55], faixa: 0.8, boke: 1.6, ao: 0.04,
    nos: (<><Sala c={c} cam={cam.p} hora={hora} rel={17.7} sol={RISCO} lustre={false} mf={{ falta: true }} />
      <Lustre p={[0.16, 1.62, -0.6]} acesa={acesa} bal={bal} /><Seg a={[0.16, 1.4, -0.6]} b={tt < 0.3 ? CO : [0.17, 1.12, -0.58]} r={0.008} c="#e8483f" />
      <Turma c={c} cam={cam.p} so="db" pos={{ d: [-0.1, -1.3, 0.1], b: [1.25, -1.3, -0.4] }} olhar={() => (acesa ? [0.2, 1.3, -0.5] : [0.82, 1.0, -0.45])} muda={{ d: [[0, { y: -0.35 }], [0.42, F.espanto]], b: [[0, { y: -0.35 }], [0.42, F.alegre]] }} />
      <Avo at={at} t={tt} t0={0} cam={cam.p} q={900} seed={4} /><Seg a={add3(m1, [0.005, 0.03, 0.02])} b={add3(FP, [0, -0.004, 0])} r={0.0035} c="#ffdca0" /><Seg a={add3(FP, [0, -0.006, 0])} b={add3(FP, [0, 0.004, 0])} r={0.0055} c="#a8283a" />
      <Chama p={FP} f={f} t={t} s={1.5} cam={cam.p} halo={0.55} /><Estalo p={FP} t={tt - FG + 0.02} s={0.16} cam={cam.p} c="#ffe27a" dur={0.18} /><Luzes l={[[add3(FP, [-0.04, 0.08, 0.12]), 0.75 * Math.min(1.3, f)]]} t={t} /></>) };
};

/** acende a vela i no instante k: estica, encolhe e assenta */
const fogo = (tt: number, k: number) => kf(tt - k, [[0, 0], [0.05, 1.5, "out"], [0.13, 0.86], [0.22, 1]]);
const KA = (i: number) => 0.4 + 0.085 * i;
/** 20.8b · lá no alto do bolo, ele acena. Um fósforo do tamanho de um poste passa por cima, e as fogueiras nascem uma a uma */
const p208b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-0.205, 0.7105, -0.298], l: [-0.105, 0.7325, -0.3], fov: 44, near: 0.004 };
  const f = (i: number) => (i < 6 ? fogo(tt, KA(i)) : 0), n = [0, 1, 2, 3, 4, 5].reduce((s, i) => s + Math.min(1, f(i)), 0) / 8;
  const mp = kf3(tt, [[0, [-0.165, 0.84, -0.43]], [0.2, [-0.13, 0.79, -0.315], "out"], [0.4, [-0.083, 0.782, -0.318], "io"], [0.5, [-0.075, 0.782, -0.285], "io"], [0.6, [-0.04, 0.782, -0.33], "io"], [0.7, [-0.028, 0.782, -0.26], "io"], [0.8, [0.03, 0.785, -0.34], "io"], [0.92, [0.045, 0.79, -0.29], "io"]]);
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.esperanca), { m0: M.alto, m1: [0.6, 0.7, 0.1], h0: "aberta", h1: "aberta", y: 0.05, p0: 0.7, p1: 0.7, mo: 0.3, mc: 0.5, np: -0.06 }]], [0.09, [{ m0: [0.6, 0.7, 0.1], m1: M.alto }], 0.1, "io"], [0.18, [F.espanto, { m0: M.ombros, m1: M.ombros, np: -0.4, gy: 1, y: 0, p0: 0, p1: 0, ag: 0.12, mo: 0.36 }], 0.1, "back"], [0.36, [{ gy: 0.9, ny: 0.24, m0: [0.3, -0.5, 0.25], m1: [0.3, -0.5, 0.25], ag: 0 }], 0.14], [0.52, [F.susto, { np: -0.24, ny: -0.3, gx: 0.6, gy: 0.9, m0: M.peito, m1: M.peito, sweat: 0 }], 0.1, "back"], [0.8, [F.fofo, { np: -0.26, ny: -0.3, gx: 0.6, gy: 0.9, tears: 0, mo: 0.3, m0: M.ombros, m1: M.ombros }], 0.1, "back"]]), w: H(-0.12, -0.3, mix(-PI / 2, -0.5, ease("io", cl((s - 0.42) / 0.26))), YB) });
  return { cam, luz: <LuzCozinha hora="vela" alvo={[-0.09, 0.71, -0.3]} r={0.2} dir={[0.4, 0.95, 0.35]} />, foco: [-0.118, 0.715, -0.3], faixa: 0.09, boke: 1.8, ao: 0.006, vin: 0.42,
    nos: (<Topo c={c} cam={cam} f={f} I={0.03 + 0.22 * n}><Heroi at={he} c={c} cam={cam} seed={7} /><Fosforo p={mp} t={t} f={1} cam={cam.p} /><Luzes l={[[add3(mp, [-0.01, 0.02, 0]), 0.13, 0.7]]} t={t} /><Turma c={c} cam={cam.p} so="b1" pos={{ b: [1.75, -0.7, -1.4], "1": [1.55, 0.25, -1.7] }} olhar={() => [0, 0.75, -0.3]} ol={0.6} /></Topo>) };
};

/** 20.8c · do fogo para a parede: a luz joga a sombra dele atrás da cadeira vazia, do tamanho que ele devia ter */
const p208c = (c: Ctx): Saida => {
  const { t, tt } = c, V = 0.15, cam: Cam = { p: [-0.02, 0.739, -0.3], l: [-0.12, 0.7445, -0.3], fov: 56, near: 0.004 };
  const n = kf(tt, [[V - 0.02, 0], [V + 0.07, 1.12, "out"], [V + 0.16, 0.97], [V + 0.26, 1]]), I = mix(0.17, 0.25, Math.min(1.25, n));
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.fofo), { tears: 0, mo: 0.2, mc: 0.8, mw: 0.5, m0: M.peito, m1: M.peito, gy: 0.7, np: -0.12 }]], [V, [F.alegre, { mo: 0.3, cp: -0.1, m0: M.ombros, m1: M.ombros }], 0.06, "back"], [0.4, [{ o0: 0.9, o1: 0.9, fe: 0, mo: 0.15, mc: 0.4, m0: M.baixo, m1: M.baixo, ny: -0.3, gx: -0.9, gy: 0.5, cp: 0 }], 0.16, "io"], [0.6, [F.espanto, { ny: -0.42, gx: -0.95, gy: 0.85, np: -0.2, mo: 0.3, y: 0.02 }], 0.1, "back"], [0.8, [F.esperanca, { nr: -0.34, ny: -0.42, gx: -0.95, gy: 0.85, np: -0.2, mo: 0.3 }], 0.12, "back"], [0.98, [{ nr: 0.34, mo: 0.42 }], 0.12, "back"]]), w: H(-0.114, -0.3176, mix(1.25, 0.95, ease("io", cl((s - 0.36) / 0.22))), YB) });
  const S = seq(tt, [[0, [P(F.neutro), { m0: M.ombros, m1: M.ombros }]], [0.4, [{ m0: M.baixo, m1: M.baixo }], 0.16, "io"], [0.8, [{ nr: -0.34 }], 0.12, "back"], [0.98, [{ nr: 0.34 }], 0.12, "back"]]);
  return { cam, luz: <LuzCozinha hora="vela" alvo={[-0.1, 0.71, -0.31]} r={0.2} dir={[0.75, 0.8, 0.2]} />, foco: [-0.114, 0.715, -0.317], faixa: 0.12, boke: 0.9, ao: 0.006, vin: 0.36,
    nos: (<Topo c={c} cam={cam} cad={[CADF[1]] as any} I={I} mf={{ halo: 0.05 }}><Heroi at={he} c={c} cam={cam} seed={9} /><Sombra pose={S} z={0.26} n={n} t={t} cam={cam.p} /><Luzes l={[[[-0.9, 1.1, 0.1], 0.9]]} t={t} /></Topo>) };
};

// ── 20.9 · «Vamos esperar mais alguém?» ───────────────────────────────────────────────────
/** 20.9 · de perfil, parada: ela com o fósforo; do outro lado, a cadeira e a sombra que levanta o braço. Ela não levanta os olhos */
const p209 = (c: Ctx): Saida => {
  const { t, tt } = c, SO = 1.8, cam: Cam = { p: [1.2, 1.12, 1.78], l: [-0.55, 0.9, -0.66], fov: 36 };
  const BR = (s: number): PoseP => { const k = win(s, 0.84, 2.3, 0.08); return { m0: mix3(M.baixo as V3, [0.36 + 0.24 * Math.sin((s - 0.84) * 15) * sm(0.95, 1.1, s), 0.9, 0.06], k), h0: "aberta" }; };
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.esperanca), BR(s)]]]), w: H(-0.112, -0.318, 1.15, YB) });
  const S = seq(tt, [[0, [P(F.neutro), { m1: M.baixo, y: 0.03 * win(tt, 0.84, 2.2, 0.1) }]]]), av: At = (u) => { const p = seq(u, [[0, [P(F.determinado), { ny: 0.3, gx: 0.3, gy: -0.1, m0: M.quadril, h0: "punho", b0: 0.1, b1: 0.1 }]], [0.42, [F.neutro, { ny: -0.05, gx: -0.8, gy: -0.15, np: 0.04, b0: 0.35, b1: 0.35, a0: 0.3, a1: 0.3, m0: M.barriga, h0: "aberta" }], 0.18, "io"], [1.02, [F.esperanca, { gy: -0.75, gx: -0.75, np: 0.16, mc: -0.1, b0: 0.7, b1: 0.7 }], 0.2, "io"], [SO - 0.22, [{ ny: 0.12, gx: 0.5, gy: 0.1, np: -0.06, puff: 0.7, o0: 0.7, o1: 0.7, cp: -0.06 }], 0.16, "io"], [SO, [F.shh, { puff: 0.2, ny: 0.16, cp: 0.14, o0: 0.2, o1: 0.2, b0: 0.2, b1: 0.2 }], 0.07]]); const w = W(0.1, -0.88, -0.2); w.w1 = [[0.5, 0.86, -0.7], 1]; return { p, w }; };
  const FP: V3 = [0.53, 0.99, -0.68], f = tt < SO ? 1 : kf(tt, [[SO, 0.9], [SO + 0.07, 0]]);
  const li: At = (s) => ({ p: P0(seq(s, [[0, [P(F.tedio), { bags: 0, o0: 0.85, o1: 0.85, mc: -0.25, mw: 0.36, gy: -0.2, gx: 0.3, np: 0.05 }]], [1.05, [{ gx: 0.75, gy: 0, ny: 0.2, np: 0 }], 0.24, "io"]]) as PoseP, SENTA, both(M.baixo)), w: { ...W(-0.5, -0.76, 0.25, undefined, YS), w0: [[-0.6, MESA + 0.03, -0.44], 1], w1: [[-0.38, MESA + 0.03, -0.46], 1] } });
  return { cam, luz: <LuzCozinha hora="vela" alvo={[-0.6, 0.7, -0.4]} r={2.6} />, foco: [-0.5, 0.9, -0.6], faixa: 2.2, boke: 0.9, ao: 0.06, vin: 0.44,
    nos: (<><Sala c={c} cam={cam.p} hora="vela" rel={17.7} sol={RISCO} cad={[CADF[0], CADF[1]] as any} lustre={{ acesa: false }} mf={{ falta: true, f: () => 1, halo: 0.4 }} />
      <Sombra pose={{ ...S, ...BR(tt) } as Pose} z={-0.74} n={1} t={t} cam={cam.p} k={0.72} y={-0.1} /><Heroi at={he} c={c} cam={cam} seed={9} />
      <Turma c={c} cam={cam.p} so="db" pos={{ d: [-1.2, -1.2, 0.7], b: [-0.45, -1.5, 0.3] }} olhar={() => [-1.2, 0.6, 0]} muda={{ d: [[0, [F.neutro, { mc: 0.1, y: -0.3 }]], [1.2, [F.murcha, { np: 0.3, o0: 0.2, o1: 0.2, m0: M.barriga, m1: M.barriga }], 0.3, "io"]], b: [[0, [F.neutro, { mc: 0.1, y: -0.3 }]], [1.34, [F.murcha, { np: 0.32, o0: 0.2, o1: 0.2, m0: M.barriga, m1: M.barriga }], 0.3, "io"]] }} />
      <LiaV at={li} t={tt} t0={0} cam={cam.p} q={900} seed={8} /><Avo {...fala(av, c, [697.57, 699.21])} cam={cam.p} q={900} seed={4} />
      <Seg a={[0.52, 0.895, -0.69]} b={add3(FP, [0, -0.004, 0])} r={0.0035} c="#ffdca0" /><Chama p={FP} f={f} t={t} s={1.4} cam={cam.p} halo={0.5} /><Poeira p={add3(FP, [0, 0.03, 0])} t={tt - SO - 0.05} s={0.09} n={5} c="#c9c3ea" dur={0.5} dir={[0, 0.5, 0]} />
      <Luzes l={[[[0, 0.98, -0.3], 1.35], [[-0.9, 1.0, -0.2], 0.8], [add3(FP, [0, 0.06, 0.06]), 0.35 * f]]} t={t} /></>) };
};

// ── 20.10 · «A Lia olha para a porta.» ────────────────────────────────────────────────────
/** 20.10a · a porta, pela terceira vez: do sol, só um risco no chão. O vento mexe a porta */
const p2010a = (c: Ctx): Saida => {
  const { t, tt } = c, cam = camPorta();
  return { cam, luz: <LuzCozinha hora="vela" alvo={[0.9, 0.6, -0.6]} r={2.3} />, foco: [2.0, 0.7, -0.3], faixa: 2.2, boke: 1.0, vin: 0.44,
    nos: (<><Sala c={c} cam={cam.p} cad={[]} sem="ci" hora="vela" rel={17.7} sol={RISCO} porta={0.82 - 0.2 * Math.sin(tt * 5.2)} lustre={{ acesa: false }} mf={{ falta: true, f: () => 1, halo: 0.4 }} /><Luzes l={[[[0, 1.0, -0.3], 1.2]]} t={t} /></>) };
};
/** 20.10b · a Lia nem pisca: o olho vai sozinho, por hábito, e não acende mais */
const p2010b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [0.16, 0.93, -0.12], l: [-0.49, 0.852, -0.7], fov: 38 - 1.5 * tt };
  const L: At = (s) => ({ p: P0(seq(s, [[0, [P(F.tedio), { bags: 0, o0: 0.9, o1: 0.9, mc: -0.1, mw: 0.34, gx: -0.1, gy: -0.25, ny: 0.1, np: 0.05 }]], [0.1, [{ gx: 0.8, gy: 0.15, ny: 0.2, np: 0 }], 0.14, "io"], [0.42, [{ o0: 0.72, o1: 0.72, la: -0.3, gx: 0.55, gy: -0.3, mc: -0.35, np: 0.08 }], 0.18, "io"]]) as PoseP, SENTA, both(M.baixo), { yaw: 0.2 }), w: W(-0.5, -0.72, 0, undefined, YS) });
  return { cam, luz: <LuzCozinha hora="vela" alvo={[-0.4, 0.7, -0.6]} r={1.2} />, foco: [-0.42, 0.95, -0.6], faixa: 0.5, boke: 2, ao: 0.08, vin: 0.44,
    nos: (<><Sala c={c} cam={cam.p} hora="vela" rel={17.7} sol={RISCO} cad={[CADF[0]] as any} lustre={{ acesa: false }} mf={{ falta: true, f: () => 1, halo: 0.4 }} /><LiaV at={L} t={tt} t0={0} cam={cam.p} q={1280} seed={11} /><Luzes l={[[[-0.05, 0.92, -0.3], 1.1]]} t={t} /></>) };
};

// ── 20.11 · «Ninguém.» ───────────────────────────────────────────────────────────────────
/** 20.11 · quem fala está grande, à esquerda; ele, pequeno, à direita. O polegar vinha para o próprio peito e para no meio do caminho */
const p2011 = (c: Ctx): Saida => {
  const { t, tt } = c, N = 0.18, cam: Cam = { p: [-0.0524, 0.716, -0.2629], l: [-0.1224, 0.7335, -0.3329], fov: 44, near: 0.004 };
  const L: At = (s) => ({ p: P0(seq(s, [[0, [P(F.tedio), { bags: 0, o0: 0.85, o1: 0.85, mc: -0.2, mw: 0.36, gx: 0.5, gy: 0, ny: 0.42 }]], [0.1, [{ ny: 0.2, gx: 0.2 }], 0.12, "io"], [0.26, [{ ny: 0.5 }], 0.14, "io"], [0.44, [{ ny: 0.22, la: -0.3 }], 0.14, "io"], [0.64, [{ ny: 0.32, gy: -0.4, np: 0.1, o0: 0.6, o1: 0.6, mc: -0.45 }], 0.2, "io"]]) as PoseP, SENTA, both(M.baixo), { yaw: 0.15 }), w: W(-0.55, -0.72, 0.1, undefined, YS) });
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.determinado), { mo: 0.2, mc: 0.7, m1: M.quadril, h1: "punho", m0: [0.2, 0.1, 0.6], h0: "joia", ny: 0.5, gx: -0.5, gy: 0.75, np: -0.2, y: 0.03 }]], [N, [{ m0: [-0.02, -0.02, 0.6], sq: 0.03 }], 0.14, "io"], [N + 0.16, [F.espanto, { mo: 0.12, gx: -0.5, gy: 0.75, np: -0.12, sq: -0.05, y: 0 }], 0.06], [0.62, [F.murcha, { m0: [0.02, -0.32, 0.55], h0: "solta", gx: -0.3, gy: 0.3, np: 0.05, mc: -0.6, mw: 0.34, m1: M.baixo, h1: "solta" }], 0.26, "io"]]), w: H(-0.108, -0.352, -0.95, YB) });
  return { cam, luz: <LuzCozinha hora="vela" alvo={[-0.1, 0.71, -0.34]} r={0.2} dir={[0.6, 0.85, 0.5]} />, foco: mix3([-0.108, 0.715, -0.352], [-0.5, 0.86, -0.6], 0.03) as V3, faixa: 0.3, boke: 1.1, ao: 0.006, vin: 0.42,
    nos: (<Topo c={c} cam={cam} cad={[CADF[0]] as any} I={0.17} mf={{ semVela: [1] }}><Heroi at={he} c={c} cam={cam} seed={12} /><LiaV {...fala(L, c, [701.0, 701.7])} cam={cam.p} q={1280} seed={8} ol={0.5} /><Luzes l={[[[-0.3, 0.98, -0.42], 0.62]]} t={t} /></Topo>) };
};

// ── 20.12 · «Ela fecha os olhos, faz um pedido e sopra.» ─────────────────────────────────
const LIAM: Def = { ...LIAV, arm: 1.16 };
/** quanto o fôlego dela já puxou (0..1), em três goles */
const FOLEGO = (s: number) => kf(s, [[1.62, 0], [1.8, 0.35, "out"], [1.92, 0.32], [2.08, 0.66, "out"], [2.18, 0.62], [2.4, 1, "out"]]);
/** 20.12 · de trás dele, em cima do bolo: ela vira a coroa de cabeça para baixo, fecha os olhos bem na hora em que ele acena, pede sem som e enche as bochechas */
const p2012 = (c: Ctx): Saida => {
  const { t, tt } = c, fo = FOLEGO(tt), q = ease("io", cl((tt - 0.3) / 0.75)), a = mix(0.13, 0.42, q), th = mix(0.17, 0.27, q), C: V3 = [-0.0074, 0.7215, -0.334], cam: Cam = { p: C, l: add3(C, [-Math.cos(a) * Math.cos(th), Math.sin(th), -Math.sin(a) * Math.cos(th)], 0.1), fov: 56, near: 0.004 };
  const vira = cl((tt - 0.05) / 0.3), cy = 0.085 * Math.sin(PI * vira), CR: V3 = [PC[0], mix(MESA + YCOROA, MESA + 0.128, ease("io", vira)) + cy, PC[2]];
  const L: At = (s) => { const g = ease("io", cl((s - 0.28) / 0.6)), f = FOLEGO(s), p = P0(seq(s, [[0, [P(F.tedio), { bags: 0, o0: 0.7, o1: 0.7, mc: -0.3, mw: 0.36, gx: -0.95, gy: -0.55, ny: 0.02, np: 0.12, cp: 0.12 }]], [0.3, [{ gx: 0, gy: -0.1, ny: 0.05, np: 0.02, o0: 0.8, o1: 0.8 }], 0.14, "io"], [0.44, [{ o0: 0, o1: 0, fe: -0.6, mc: -0.1, b0: 0, b1: 0 }], 0.12], [1.02, [{ mo: 0.14, mw: 0.3, a0: 0.45, a1: 0.45, b0: 0.2, b1: 0.2 }], 0.08], [1.14, [{ mo: 0.03, mw: 0.4 }], 0.07], [1.26, [{ mo: 0.18, mr: 0.8, mw: 0.28, ap: 0.35 }], 0.08], [1.4, [{ mo: 0.03, mr: 0, mw: 0.42, a0: 0.8, a1: 0.8 }], 0.08], [1.52, [{ mo: 0.1, mw: 0.3, ap: 0.55 }], 0.08], [1.64, [{ mo: 0.2, mr: 1, mw: 0.24, np: -0.1 }], 0.1]]) as PoseP, SENTA, both(M.baixo), { puff: f * 1.1, cp: 0.2 - 0.14 * f, sq: 0.02 * f }); const c0 = mix3([-0.5, 0.86, -0.56], [-0.365 - 0.05 * f, 0.845 + 0.03 * f, -0.49 - 0.02 * f], g) as V3; return { p, w: { ...naPos(LIAM, p, c0, mix(0.72, 1.05, g)), w0: [add3(CR, [-0.02, 0.06, -0.09]), 1 - sm(0.36, 0.6, s)] } }; };
  const he: At = (s) => { const ru = ease("io", cl((s - 1.98) / 0.2)), an = mix(-1.95, 1.2, ease("io", cl((s - 1.56) / 0.12))), r2 = s < 1.95 ? an : mix(1.2, 0.35, cl((s - 1.95) / 0.1)); const p = seq(s, [[0, [P(F.murcha), both(M.baixo), { ny: 0.5, gx: 0.4, gy: 0 }]], [0.26, [F.esperanca, { ny: -0.1, m0: M.alto, m1: M.alto, h0: "aberta", h1: "aberta", y: 0.05, p0: 0.7, p1: 0.7 }], 0.12, "back"], [0.36, [{ m0: [0.75, 0.65, 0.05], m1: [0.75, 0.65, 0.05] }], 0.09, "io"], [0.46, [{ m0: M.alto, m1: M.alto }], 0.09, "io"], [0.56, [{ m0: [0.75, 0.65, 0.05], m1: [0.75, 0.65, 0.05] }], 0.09, "io"], [0.78, [F.murcha, both(M.baixo), { y: 0, p0: 0, p1: 0, np: -0.2, h0: "solta", h1: "solta", cp: 0.12 }], 0.24, "io"], [1.34, [{ cp: -0.08, np: -0.3, m0: [0.3, -0.7, 0], m1: [0.3, -0.7, 0] }], 0.16], [1.6, [F.panico, { np: -0.06, ny: 0, gx: 0, gy: 0, m0: M.ombros, m1: M.ombros, h0: "aberta", h1: "aberta", sq: 0.06 }], 0.08, "back"], [1.8, [{ gx: -0.8, ny: -0.2 }], 0.08], [2.16, [F.dor, { cp: 0.1, np: 0.05, m0: [0.1, 0.1, 0.9], m1: [0.1, 0.1, 0.9], fx: 0 }], 0.08]]); const x = mix(-0.104, -0.0815, ru), z = mix(-0.345, -0.3432, ru); const w = H(x, z, r2, YB); const ab = sm(2.12, 2.22, s); if (ab > 0) { w.w0 = [[-0.0862, 0.711, -0.334], ab]; w.w1 = [[-0.0766, 0.711, -0.334], ab]; } return { p: ru > 0 && ru < 1 ? P0(p as PoseP, corre(s * 30, 0.9)) : P0(p as PoseP, { tu: 1.4 * FOLEGO(s) }), w }; };
  return { cam, luz: <LuzCozinha hora="vela" alvo={[-0.1, 0.71, -0.34]} r={0.2} dir={[-0.5, 0.9, -0.2]} />, foco: mix3([-0.104, 0.713, -0.345], [-0.3, 0.8, -0.45], 0.1) as V3, faixa: 0.4, boke: 0.9, ao: 0.006, vin: 0.42, tremor: tremor(tt, [[1.78, 0.006], [2.06, 0.01], [2.36, 0.014]]),
    nos: (<Topo c={c} cam={cam} sem="c" cad={[CADF[1]] as any} I={0.16} f={(i) => 1 - 0.42 * fo * (0.8 + 0.2 * Math.sin(t * 31 + i))} deita={() => -0.55 * fo}><Heroi at={he} c={c} cam={cam} seed={12} /><CoroaPapel p={CR} r={[PI * ease("io", vira), PI / 2, 0]} /><LiaV d={LIAM} at={L} t={tt} t0={0} cam={cam.p} q={1280} seed={8} ol={0.45} /><Luzes l={[[[-0.16, 0.98, -0.3], 0.55 * (1 - 0.25 * fo)]]} t={t} /></Topo>) };
};

// ── 20.13 · «O sopro te joga para fora do prato, direto no açucareiro.» (pico 2) ──────────
/** 20.13a · enquadramento «sopro»: ela à esquerda, de perfil; as chamas deitam e apagam em fila. Ele vira bandeira na vela */
const p2013a = (c: Ctx): Saida => {
  const { t, tt } = c, S0 = 0.04, cam: Cam = { p: [-0.084, 0.766, 0.13], l: [-0.084, 0.774, -0.34], fov: 36, near: 0.01 }, so = kf(tt, [[S0, 0], [S0 + 0.06, 1, "out"]]);
  const KF = (i: number) => 0.2 + 0.075 * i, f = (i: number) => (tt < KF(i) ? 0.62 + 0.5 * so : kf(tt - KF(i), [[0, 1], [0.05, 1.25], [0.12, 0]])), deita = (i: number) => mix(-0.5, 1, cl((tt - S0 - 0.012 * i) / 0.05)) + 0.06 * Math.sin(t * 40 + i);
  const vivas = [0, 1, 2, 3, 4, 5, 6, 7].reduce((s, i) => s + Math.min(1, f(i)), 0) / 8;
  const Lp = (s: number): Pose => P0(seq(s, [[0, [P(F.dormindo), { fe: 0, o0: 0, o1: 0, ap: 0.5, puff: 1.1, mo: 0.1, mr: 1, mw: 0.22, a0: 0.4, a1: 0.4, np: -0.1 }]], [S0, [{ mo: 0.3, mr: 1, mw: 0.27, puff: 0.95, np: 0.06, mc: 0 }], 0.05], [0.6, [{ puff: 0.4, np: 0.12 }], 0.3]]) as PoseP, SENTA, both(M.baixo));
  const L: At = (s) => { const p = Lp(s); return { p, w: naPos(LIAV, p, [mix(-0.455, -0.41, ease("out", cl((s - S0) / 0.09))), 0.865, -0.36], 1.22) }; };
  const G = 0.13, SOL = 0.62, i3 = PAVIO(3), VX: V3 = [i3[0] + 0.005, 0.7225, i3[2] + 0.004];
  const he: At = (s) => { const v = (s - SOL) / 0.26, solto = s >= SOL, u = ease("out", cl(s / G)), pos: V3 = solto ? [VX[0] + 0.35 * v + 0.02, VX[1] + 0.05 * v, VX[2] + 0.02] : mix3([-0.078, 0.703, -0.33], VX, u) as V3; const on = Math.sin(s * 44), p = seq(s, [[0, [P(F.panico), { m0: [0.2, 0.9, 0.3], m1: [0.2, 0.9, 0.3], h0: "punho", h1: "punho" }]], [G, [F.dor, { gx: 0.4 }], 0.06], [0.34, [F.panico, { gx: 0.6, ny: 0.3 }], 0.08], [SOL, [F.grito, { m0: M.altoV, m1: M.altoV, h0: "aberta", h1: "aberta" }], 0.05]]);
    const w: World = { pos: [pos[0], pos[1], pos[2]], ry: 0.12, k: 0.0094 }; if (!solto && s > 0.06) { w.w0 = [[i3[0] - 0.003, 0.7265, i3[2] + 0.0062], 1]; w.w1 = [[i3[0] + 0.005, 0.7285, i3[2] + 0.004], 1]; }
    return { p: P0(p as PoseP, solto ? { fz: -1.4 - 5 * v } : { fz: -PI / 2 - 0.1 + 0.16 * on, cr: 0.12 * Math.sin(s * 44 - 1), f0: [0.05, 0, 0.12 * Math.sin(s * 44 - 1.8)], f1: [0.05, 0, -0.12 * Math.sin(s * 44 - 1.8)], tu: 1.6 }), w }; };
  return { cam, luz: <LuzCozinha hora={vivas > 0.3 ? "vela" : "lua"} alvo={[-0.08, 0.74, -0.3]} r={0.5} dir={[0.3, 0.9, 0.7]} k={vivas > 0.3 ? 1 : 0.7} amb={vivas > 0.3 ? 1 : 0.78} />, foco: [-0.05, 0.77, -0.28], faixa: 0.5, boke: 1.0, ao: 0.012, vin: 0.4, tremor: tremor(tt, [[S0, 0.03], [0.3, 0.012]]), borra: { dir: [0.006 * so, 0] },
    dom: <Riscos t={tt} tipo="lado" op={0.55 * so * (1 - sm(0.7, 0.9, tt))} />,
    nos: (<Topo c={c} cam={cam} I={0.2 * vivas} f={f} deita={deita}>{tt < 0.52 ? <Impacto k="frio" at={[-0.02, 0.79, -0.42]} cam={cam.p} fov={36} t={tt - S0} d={0.5} /> : null}<Heroi at={he} c={c} cam={cam} seed={12} semMola /><LiaV at={L} t={tt} t0={0} cam={cam.p} q={1280} seed={8} ol={0.45} /><Luzes l={[[[-0.12, 0.9, -0.1], 0.35 * vivas + 0.05]]} t={t} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Poeira key={i} p={add3(PAVIO(i), [0.01, 0.012, 0])} t={tt - KF(i) - 0.08} s={0.03} n={4} c="#cfd4ff" dur={0.4} dir={[0.8, 0.5, 0]} />)}</Topo>) };
};
/** 20.13b · na parede, a sombra do menino apaga com as velas. Sobra a cadeira vazia */
const p2013b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [0.55, 1.02, 0.42], l: [-2.5, 1.02 - 0.02 * tt, 0.02], fov: 30 }, n = kf(tt, [[0, 1], [0.05, 1.04], [0.1, 0.82, "out"], [0.17, 0.86], [0.22, 0.6, "out"], [0.29, 0.64], [0.4, 0, "in"]]);
  const S = seq(tt, [[0, [P(F.neutro), { m0: M.alto, m1: M.alto, h0: "aberta", h1: "aberta" }]], [0.12, [{ m0: M.altoV, m1: M.alto, cr: 0.14, nr: 0.2 }], 0.1], [0.24, [{ m0: M.alto, m1: M.aviao, cr: 0.24 }], 0.1]]);
  return { cam, luz: <LuzCozinha hora={n > 0.3 ? "vela" : "lua"} alvo={[-1.4, 0.8, 0]} r={1.8} amb={n > 0.3 ? 1 : 0.82} />, foco: [-1.6, 0.9, 0.05], faixa: 1.6, boke: 0.8, ao: 0.06, vin: 0.46,
    nos: (<><Sala c={c} cam={cam.p} hora={n > 0.3 ? "vela" : "lua"} rel={17.7} sol={false} cad={[CADF[1]] as any} sem="b" lustre={{ acesa: false }} /><Sombra pose={S} z={0.02} n={n} t={t} cam={cam.p} /><Luzes l={[[[-0.7, 1.05, 0.1], 1.1 * n]]} t={t} /></>) };
};

/** o voo: do bolo, por cima da bandeja, até o açucareiro */
const VOO = (s: number): V3 => kf3(s, [[0, [0.12, 0.735, -0.25]], [0.34, [0.3, 0.805, -0.115], "out"], [0.72, [0.5, 0.795, 0.035], "lin"], [0.93, [0.655, 0.735, 0.15], "lin"], [1.05, [0.715, 0.655, 0.2], "in"], [1.12, [PACU[0], MESA + 0.044, PACU[2]], "lin"]]);
/** 20.13c · em câmera lenta, uma folha: olha para trás (a sombra sumiu), olha para baixo (vidro), e entra de pé */
const p2013c = (c: Ctx): Saida => {
  const { t, tt } = c, h = VOO(tt), q = ease("io", cl((tt - 0.4) / 0.5)), L = mix3(add3(h, [0.002, 0.012 - 0.047 * q, 0]), [PACU[0], MESA + 0.077, PACU[2]], sm(0.97, 1.13, tt)) as V3, D = kf(tt, [[0, 0.085], [0.4, 0.092], [0.9, 0.3, "io"], [1.2, 0.25, "io"]]), dr = nrm3(mix3([0.12, 0.3, 0.9], [-0.22, 0.27, 0.93], q) as V3), cam: Cam = { p: add3(L, dr, D), l: L, fov: mix(40, 36, q), near: 0.004 };
  const he: At = (s) => { const p = seq(s, [[0, [P(F.panico), { m0: M.altoV, m1: M.aviao, h0: "aberta", h1: "aberta", f0: [0.2, 0.3, 0.3], f1: [0.25, 0.1, -0.3] }]], [0.22, [F.murcha, { ny: -0.6, gx: -0.9, gy: 0.2, mo: 0.15, m0: [0.8, 0.35, 0.2], m1: [0.9, 0.4, -0.1] }], 0.18, "io"], [0.6, [F.susto, { ny: 0.35, gx: 0.6, gy: -0.7, np: 0.25, sweat: 0, m0: M.alto, m1: M.altoV }], 0.12, "back"], [0.84, [F.grito, { ny: 0.1, gx: 0, gy: -0.3, np: 0.05, m0: M.alto, m1: M.alto, f0: [0.02, 0.25, 0.2], f1: [0.02, 0.1, 0.05] }], 0.12], [1.12, [F.dor, { ag: 0.5, sq: -0.06, m0: M.ombros, m1: M.ombros, f0: [0.1, 0, 0], f1: [0.1, 0, 0] }], 0.05]]); return { p: P0(p as PoseP, { fz: kf(s, [[0, -1.3], [0.4, -0.75, "out"], [0.86, 0, "io"]]), fx: kf(s, [[0, 0.3], [0.5, -0.35, "io"], [0.86, 0, "io"]]), tu: kf(s, [[0, 1.6], [0.5, 1.1], [0.9, -0.4]]) }), w: { pos: VOO(s), ry: kf(s, [[0, 0.5], [0.5, 0.1, "io"], [0.9, -0.1]]), k: 0.0094 } }; };
  const tam: [number, number, number] = [kf(tt, [[0.62, 0], [0.7, 0.02, "out"], [1.0, 0.075, "out"], [1.3, 0.085, "out"], [1.47, 0.07, "in"]]), kf(tt, [[0.62, 0], [1.0, -0.9], [1.47, -0.5]]), kf(tt, [[0.62, 0], [1.0, 0.105, "out"], [1.25, 0.11], [1.47, 0.05, "io"]])];
  return { cam, luz: <LuzCozinha hora="lua" alvo={mix3(h, [0.7, 0.58, 0.2], q) as V3} r={mix(0.16, 0.36, q)} dir={[-0.55, 0.9, 0.35]} k={0.9} amb={0.9} />, foco: h, faixa: mix(0.07, 0.3, q), boke: 1.8, ao: 0.008, vin: 0.42, nevoa: ["#171445", 0.3, 3.4], borra: { dir: [0.004 * (1 - q), 0] },
    nos: (<Micro c={c} cam={cam} hora="lua" rel={17.7} sol={RISCO} cad={[]} pano={[0.6, 0, 0.1]} tr={0.001} lustre={{ acesa: false }} mf={{ falta: true, tampa: tam, confete: 90, vid: 0.14 }}><Heroi at={he} c={c} cam={cam} seed={12} semMola /><Poeira p={[PACU[0], MESA + 0.044, PACU[2] - 0.012]} t={tt - 1.12} s={0.013} n={6} c="#ffffff" dur={0.4} /></Micro>) };
};
/** 20.13d · «clac»: a tampa fecha, e a festa fica do lado de fora. Palmas no escuro */
const p2013d = (c: Ctx): Saida => {
  const { t, tt } = c, CL = 0.1, q = ease("io", cl((tt - 0.2) / 0.7)), cam: Cam = { p: mix3([PACU[0] - 0.05, MESA + 0.075, PACU[2] + 0.235], [PACU[0] - 0.024, MESA + 0.0585, PACU[2] + 0.142], q) as V3, l: [PACU[0] + 0.004, MESA + mix(0.05, 0.0535, q), PACU[2]], fov: 34, near: 0.004 };
  const VI: V3 = [PACU[0] + 0.004, MESA + 0.0522, PACU[2] + 0.0548], CHA = (z: number) => MESA + 0.0352 + 0.009 * Math.sqrt(Math.max(0, 1 - (z / 0.053) ** 2));
  const he: At = (s) => { const u = ease("io", cl((s - 0.34) / 0.26)), p = seq(s, [[0, [P(F.dor), { ag: 0.45, m0: M.cabeca, m1: M.cabeca, h0: "aberta", h1: "aberta", np: 0.1 }]], [CL, [F.susto, { ag: 0.3, sq: -0.05, sweat: 0, m0: M.ombros, m1: M.ombros, np: -0.35, gy: 1 }], 0.05, "back"], [0.32, [F.nervoso, { ag: 0, np: 0, gy: 0, gx: 0.3 }], 0.1], [0.6, [F.panico, { m0: [0.3, 0.3, 0.7], m1: [0.3, 0.3, 0.7], sweat: 0 }], 0.08], [0.84, [F.murcha, { mo: 0.1, np: 0.04, mc: -0.7, mw: 0.34, gy: 0.2 }], 0.16, "io"]]); const w: World = { pos: [mix(PACU[0], PACU[0] + 0.004, u), CHA(0.049 * u), PACU[2] + 0.049 * u], ry: -0.12, k: 0.0094 }; if (u > 0.6) { const b = (i: number) => 0.0012 * Math.max(0, Math.sin((s - 0.6) * 24 + i * PI)) * win(s, 0.6, 0.84, 0.03); w.w0 = [add3(VI, [-0.0078, 0, -2.4 * b(0)]), sm(0.52, 0.6, s)]; w.w1 = [add3(VI, [0.0078, 0, -2.4 * b(1)]), sm(0.52, 0.6, s)]; } return { p: u > 0 && u < 1 ? P0(p as PoseP, corre(s * 26, 0.8), { m0: p.m0, m1: p.m1 }) : p, w }; };
  const pal = (d: number): [number, PoseP | PoseP[], number?, string?][] => [[0, [P(F.alegre), both(M.peito)]], ...Array.from({ length: 9 }, (_, i) => [d + i * 0.12, both(i % 2 ? ([-0.36, -0.1, 0.6] as V3) : ([0.12, -0.05, 0.62] as V3)), 0.06, "io"] as [number, PoseP, number, string])];
  return { cam, luz: <LuzCozinha hora="lua" alvo={[PACU[0], MESA + 0.05, PACU[2]]} r={0.34} dir={[-0.55, 0.9, 0.5]} k={0.9} amb={0.92} />, foco: [PACU[0], MESA + 0.05, PACU[2] + 0.03], faixa: 0.14, boke: 2.2, ao: 0.012, vin: 0.44, nevoa: ["#171445", 0.24, 2.3], tremor: tremor(tt, [[CL, 0.02]]),
    nos: (<Micro c={c} cam={cam} hora="lua" rel={17.7} sol={RISCO} cad={[]} pano={PACU} tr={0.001} sem="l" lustre={{ acesa: false }} mf={{ falta: true, vid: 0.08, tampa: [kf(tt, [[0, 0.07], [CL, 0, "in"], [CL + 0.05, 0.007, "out"], [CL + 0.1, 0, "in"]]), kf(tt, [[0, -0.5], [CL, 0, "in"], [CL + 0.05, 0.06], [CL + 0.1, 0]]), kf(tt, [[0, 0.05], [CL, 0, "in"]])] }}><Halo p={[PACU[0] + 0.004, MESA + 0.056, PACU[2] - 0.046]} s={0.13} c="#93a8ff" op={0.6 * q} cam={cam.p} /><Heroi at={he} c={c} cam={cam} seed={12} /><Estalo p={[PACU[0], MESA + 0.088, PACU[2] + 0.02]} t={tt - CL} s={0.05} cam={cam.p} c="#ffffff" dur={0.16} tras />
      <Turma c={c} cam={cam.p} so="a013" pos={{ a: [0.02, -1.5, 0.3], "0": [0.42, -1.2, 0.2], "1": [1.75, -1.15, -0.5], "3": [2.15, -1.5, -0.6] }} olhar={() => [-0.4, 0.8, -0.6]} muda={{ a: pal(0.02), "0": pal(0.05), "1": pal(0), "3": pal(0.08) }} ol={0.6} /></Micro>) };
};

export const CENA20B: Plano[] = [
  { id: "20.8a", t0: 694.81, f: p208a }, { id: "20.8b", t0: 695.46, f: p208b }, { id: "20.8c", t0: 696.42, f: p208c }, { id: "20.9", t0: 697.57, f: p209 }, { id: "20.10a", t0: 699.66, f: p2010a }, { id: "20.10b", t0: 700.36, f: p2010b }, { id: "20.11", t0: 701.0, f: p2011 }, { id: "20.12", t0: 702.0, f: p2012 },
  { id: "20.13a", t0: 704.49, f: p2013a }, { id: "20.13b", t0: 705.39, f: p2013b }, { id: "20.13c", t0: 705.98, f: p2013c }, { id: "20.13d", t0: 707.45, f: p2013d },
];
