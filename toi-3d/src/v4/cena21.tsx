// Lote 2 · cena 21 (708,52–724,58): «o tamanho certo na hora errada» — o desenho no embaçado, a última mão que se mexe, o «puf» de açúcar, a festa que acabou e os pés descalços
import React from "react";
import * as THREE from "three";
import { Def, F, M, P, Pose, PoseP, World, anda, seq } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, nrm3, ring, rnd, sm, sub3, win } from "./num";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { GEO, Seg, TM, desenho } from "./malha";
import { Halo } from "./coisas";
import { Ciscos, Clarao, tremor } from "./efeitos";
import { Cx } from "./mundo";
import { DEGRAU, LuzCozinha, MESA, dois } from "./lugar-cozinha";
import { CabeloLia, Gente, LIAPC, naPos } from "./coisas-l2";
import { At, Heroi, P0, SENTA, W, YS, both } from "./util-l2";
import { Acucareiro, CADF, CoroaPapel, FatiaBolo, Garfo, LIAV, LiaV, Linha, Monte, PACU, PC, Prato, Torrao, YCOROA, vidroP } from "./festa-l2";
import { Micro } from "./turma-l2";
import { Coluna, CopoAgua, HeroiG, MicroN, Noite, PES, T0 } from "./noite-l2";
import { CHAO } from "./cena05b";

/** altura do açúcar no pote a r metros do centro */
export const CHA = (r: number) => MESA + 0.0352 + 0.009 * Math.sqrt(Math.max(0, 1 - (r / 0.053) ** 2));
/** ponto de quem está virado para `ry`: solta a mão num ponto do mundo com peso */
const cola = (w: World, i: 0 | 1, p: V3, q = 1) => { if (q <= 0) return; if (i) w.w1 = [p, q]; else w.w0 = [p, q]; };

// ── 21.1 · «Lá de dentro, você vê a Lia comer o bolo, olhando para a porta.» ──────────
// referencial do pote: a = direita da tela, h = altura acima do açúcar, b = para dentro da tela (rumo à Lia)
const O1: V3 = [PACU[0], MESA + 0.044, PACU[2]], RY1 = 0.874, FR: V3 = [-0.767, 0, -0.641], DI: V3 = [0.641, 0, -0.767];
const I1 = (a: number, h: number, b: number): V3 => add3(add3([O1[0], O1[1] + h, O1[2]], DI, a), FR, b);
const CHI = (a: number, b: number) => -0.012 + 0.013 * Math.sqrt(Math.max(0, 1 - (a * a + b * b) / 0.0072));
const HEROL: Def = { ...HEROI, arm: 1.02 };
const EMB = { a: -0.0085, h: 0.0126, b: 0.0641, r: 0.0138 }, VIDRO: [number, number][] = [[-0.0615, 0.029], [-0.0255, 0.065], [0.0255, 0.065], [0.0615, 0.029]];
/** o embaçado: 0 = só bafo; 1 e 2 = o menino (cabeça, inteiro); 3 e 4 = a menina */
const EMBT = [0, 1, 2, 3, 4].map((k) => desenho(`embacado-${k}`, 2, 2, 256, (g) => {
  g.fillStyle = "#d3e0ff"; g.fillRect(-1, -1, 2, 2); g.fillStyle = "#e6eeff"; for (let i = 0; i < 40; i++) { g.beginPath(); const x = rnd(i + 5) * 2 - 1, y = rnd(i + 90) * 2 - 1, r = 0.1 + 0.14 * rnd(i + 31); g.ellipse(x, y, r, r * 0.8, 0, 0, 7); g.fill(); }
  if (k) { g.save(); g.beginPath(); g.rect(-1, -1, 1, k === 1 ? 0.96 : 2); if (k > 2) g.rect(0, -1, 1, k === 3 ? 0.96 : 2); g.clip(); g.lineWidth = 0.085; g.lineCap = "round"; g.lineJoin = "round"; dois(g, 0, 0.55, 0.98, true, "#2c3c94"); g.restore(); }
}));
const EMBM = EMBT.map((map) => new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0.93, depthWrite: false, side: THREE.DoubleSide, fog: false }));
const MANCHA = (() => { const g = new THREE.CircleGeometry(1, 60), p = g.attributes.position, uv = g.attributes.uv; for (let i = 1; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)), r = 0.93 + 0.045 * Math.sin(3 * a + 1) + 0.025 * Math.sin(5 * a); p.setXY(i, Math.cos(a) * r, Math.sin(a) * r); uv.setXY(i, 0.5 + 0.5 * Math.cos(a) * r, 0.5 + 0.5 * Math.sin(a) * r); } return g; })();
const VIDD = new Map<number, THREE.Material>(), BRILHO = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide, fog: false });
const vidD = (op: number) => { let m = VIDD.get(op); if (!m) { m = vidroP(op).clone(); m.side = THREE.DoubleSide; VIDD.set(op, m); } return m; };
/** vassourinha de mesa em contraluz: some com tudo que havia na frente do vidro */
const Vassourinha: React.FC<{ x: number; b: number }> = ({ x, b }) => (<group position={O1} rotation={[0, RY1, 0]}><group position={[x, 0, -b]} rotation={[0, 0, 0.22]}>{Array.from({ length: 15 }, (_, i) => <Seg key={i} a={[(i - 7) * 0.012, 0.13, 0]} b={[(i - 7) * 0.0185 + 0.03, -0.05, 0.004 * (i % 3)]} r={0.0075} r2={0.0095} c={i % 2 ? "#241d47" : "#31285c"} noOl />)}<Cx s={[0.21, 0.05, 0.05]} p={[0, 0.15, 0]} c="#1b1638" rd={0.015} noOl /><Seg a={[0, 0.16, 0]} b={[-0.05, 0.6, 0.02]} r={0.016} c="#1b1638" noOl /></group></group>);
const p211 = (c: Ctx): Saida => {
  const { tt } = c, B = 1.62, C = I1(0, 0.022, mix(-0.019, -0.013, ease("io", cl(tt / 3.6)))), cam: Cam = { p: C, l: add3(C, [FR[0], 0.036, FR[2]]), fov: 47, near: 0.003 };
  // o bafo cresce, o desenho nasce em quatro traços, o vidro seca das bordas para o meio
  const q = kf(tt, [[B, 0], [1.78, 0.72, "out"], [1.96, 1, "out"], [3.12, 1], [3.36, 0.72, "io"], [3.5, 0.68], [3.76, 0, "in"]]), k = tt < 2.2 ? 0 : tt < 2.42 ? 1 : tt < 2.68 ? 2 : tt < 2.9 ? 3 : 4;
  EMBT[k].repeat.set(q, q); EMBT[k].offset.set((1 - q) / 2, (1 - q) / 2);
  const he: At = (s) => {
    const an = kf(s, [[2.44, 0], [2.56, 0.0078, "io"], [2.92, 0.0078], [3.02, -0.0032, "io"]]), a = -0.0205 + an, b = 0.0552;
    const p = seq(s, [[0, [P(F.esperanca, { a0: 0.5, a1: 0.5, tears: 0.15 }), { gx: 0.75, gy: 0.75, ny: -0.16, np: -0.3, m0: [0.35, -0.2, 0.55], h0: "aberta", h1: "aberta" }]], [0.55, [{ gx: 0.9, gy: 0.55, ny: 0.0 }], 0.18, "io"], [1.02, [{ gx: 0.2, gy: 0.7, ny: -0.35, mc: 0.1, mw: 0.35 }], 0.2, "io"], [1.36, [F.sorriso, { o0: 1.15, o1: 1.15, b0: 0.7, b1: 0.7, gx: 0.6, gy: 0.1, np: -0.05, ny: -0.2, cp: -0.12, br: 0.6 }], 0.12, "back"], [B, [{ mo: 0.5, mr: 1, mw: 0.3, mc: 0, cp: 0.16, br: -0.2, puff: 0.5, o0: 0.75, o1: 0.75, ny: 0.05 }], 0.08], [1.98, [F.determinado, { puff: 0, br: 0, cp: 0.04, li: 0.9, mo: 0.12, mw: 0.32, mc: 0.5, gx: 0.85, gy: 0.35, ny: -0.12, np: -0.1, h1: "aponta" }], 0.1], [2.24, [{ gy: -0.15, np: 0.06 }], 0.12, "io"], [2.48, [{ gy: 0.35, np: -0.1 }], 0.1, "io"], [2.72, [{ gy: -0.15, np: 0.06 }], 0.12, "io"],
      [2.94, [F.alegre, { li: 0, mo: 0.4, gx: 0.5, gy: 0.6, np: -0.28, h1: "punho", ny: -0.2 }], 0.1, "back"], [3.3, [F.esperanca, { gx: 0.6, gy: 0.7, mw: 0.36, mc: 0.1, fe: 0, h1: "aberta" }], 0.1], [3.48, [F.triste, { tears: 0.3, gx: 0.85, gy: 0.05, np: 0.06, ny: -0.12, o0: 0.95, o1: 0.95 }], 0.22, "io"]]);
    const w: World = { pos: I1(a, CHI(a, b) - 0.0004, b), ry: 4.016 - 2.0, k: 0.0094 }, G = (x: number, h: number, z = 0): V3 => I1(x, h, EMB.b - 0.0011 - z);
    // a mão 1 (a do lado do vidro): espalmada, depois risca cabeça, corpo e pernas de cada um, depois bate de punho
    const R = EMB.r, fig = (u: number, cx: number): V3 => { const X = EMB.a + cx * R, L = (y: number) => EMB.h - y * R; if (u < 0.42) { const o = (u / 0.42) * PI * 2 - PI / 2; return G(X + 0.186 * R * Math.cos(o), L(-0.234 - 0.186 * Math.sin(o))); } return G(X + 0.05 * R * Math.sin((u - 0.42) * 26), L(mix(-0.05, 0.5, (u - 0.42) / 0.58))); };
    const soco = [3.0, 3.13, 3.26].reduce((x, h) => Math.max(x, 1 - Math.abs(s - h) / 0.055), 0);
    if (s < 1.9) { cola(w, 1, G(a + 0.0066, 0.0095), 1 - sm(1.3, 1.44, s) + sm(1.5, 1.6, s)); }
    else if (s < 2.46) cola(w, 1, fig(cl((s - 2.02) / 0.4), -0.294), sm(1.9, 2.02, s)); else if (s < 2.94) cola(w, 1, fig(cl((s - 2.54) / 0.36), 0.294), 1);
    else if (s < 3.36) cola(w, 1, G(a + 0.0068, 0.0142, 0.0052 * (1 - Math.max(0, soco))), 1); else cola(w, 1, G(a + 0.007, 0.0086), 1);
    return { p, w };
  };
  // ela come: duas garfadas (0,78 e 2,46), mastigando sem tirar o olho da porta
  const M1 = 0.78, M2 = 2.46, sobeG = (s: number) => kf(s, [[M1 - 0.46, 0], [M1 - 0.08, 1, "io"], [M1 + 0.1, 1], [M1 + 0.5, 0, "io"], [M2 - 0.46, 0], [M2 - 0.08, 1, "io"], [M2 + 0.1, 1], [M2 + 0.5, 0, "io"]]), mast = (s: number) => Math.sin(s * 6.2) * Math.max(win(s, M1 + 0.16, M2 - 0.5, 0.15), win(s, M2 + 0.16, 5, 0.15), s < M1 - 0.5 ? 1 : 0), morde = (s: number) => Math.max(win(s, M1 - 0.16, M1 + 0.04, 0.09), win(s, M2 - 0.16, M2 + 0.04, 0.09));
  const garfo = (s: number) => { const u = sobeG(s), T: V3 = [mix(-0.262, -0.278, u) + 0.03 * Math.sin(PI * u), mix(0.578, 0.742, u), mix(-0.53, -0.738, u) + 0.05 * Math.sin(PI * u)], d = nrm3(mix3([-0.62, -0.25, 0.74], [-0.6, 0.1, 0.62], u) as V3); return { T, d, cabo: add3(T, d, -0.135) }; };
  const lia: At = (s) => { const g = garfo(s), S: V3 = [-0.38, 0.56, -0.86], a = nrm3(sub3(S, g.cabo)); return { p: P0(P(F.tedio), SENTA, { bags: 0, o0: 0.82, o1: 0.82, ny: 0.86, gx: 0.55, gy: 0.05, np: 0.02 + 0.03 * mast(s) - 0.06 * morde(s), mc: -0.16, mw: 0.3 + 0.05 * mast(s), mx: 0.2 * mast(s * 0.5), mo: 0.04 + 0.05 * Math.max(0, mast(s)) + 0.5 * morde(s), puff: 0.12 + 0.42 * Math.min(1, Math.abs(mast(s)) * 1.6), h0: "aberta", h1: "punho" }), w: { ...W(-0.5, -0.82, 0.35, undefined, YS), w0: [[-0.342, 0.522, -0.585], 1], w1: [add3(g.cabo, a, 0.045), 1] } }; };
  const G0: V3 = [-0.5, 0.84, -0.82], fg = garfo(tt), qg = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(...fg.d)), cheio = (tt > M1 - 0.6 && tt < M1) || (tt > M2 - 0.6 && tt < M2);
  const uma = (i: number) => (<group key={i} position={C} rotation={[0, -i * 0.45, 0]}><group position={[-C[0], -C[1], -C[2]]}><group position={G0} rotation={[0, RY1, i * -0.13]}><group scale={i ? [1.1, 0.93, 1] : [1, 1, 1]} rotation={[0, -RY1, 0]}><group position={[-G0[0], -G0[1], -G0[2]]}>
    <LiaV d={{ ...LIAV, arm: 1.12 }} at={lia} t={tt} t0={0} cam={C} q={900} seed={4} /><Prato p={[-0.28, 0.545, -0.528]} c="#ffffff" s={0.66} /><FatiaBolo p={[-0.262, 0.556, -0.505]} r={[0, 0.9, 0]} s={0.5} vela={false} /><group position={add3(fg.T, fg.d, -0.084)} quaternion={qg}><Garfo p={[0, 0, 0]} s={1} c="#f2f6ff" />{cheio ? <><Cx s={[0.05, 0.03, 0.046]} p={[0.078, 0.012, 0]} c="#ffe2a0" rd={0.008} ol={0.7} /><Cx s={[0.053, 0.015, 0.049]} p={[0.078, 0.033, 0]} c="#ff7fae" rd={0.006} ol={0.7} /></> : null}</group></group></group></group></group></group>);
  const vx = mix(0.42, -0.02, ease("io", cl((tt - 3.68) / 0.33)));
  return { cam, luz: <LuzCozinha hora="noite" alvo={[0.1, 0.7, -0.25]} r={1.4} />, foco: 0.085, faixa: 1.7, boke: 1.5, ao: 0.004, vin: 0.36, dom: <Clarao op={0.45 * sm(3.66, 3.96, tt)} c="#0e0b26" />,
    nos: (<Micro c={c} cam={cam} hora="noite" sem="abci" cad={[CADF[0], CADF[1]]} tr={0.0004} sol={false} porta={0.4} rel={19.4} mf={{ confete: 40 }}>
      {[-1, 0, 1].map(uma)}<CoroaPapel p={[PC[0], MESA + 0.128, PC[2]]} r={[PI, PI / 2, 0]} />
      <group position={O1} rotation={[0, RY1, 0]}>
        <TM geo={GEO.sph} c="#ffffff" p={[0, -0.012, 0]} s={[0.17, 0.026, 0.17]} mk="soft" noOl />{([[-0.041, 0.026, 0.4, 0.013], [0.036, 0.043, 1.0, 0.014], [0.047, 0.03, 0.2, 0.012], [0.024, 0.052, 0.7, 0.009]] as [number, number, number, number][]).map(([a, b, r, s], i) => <Torrao key={i} p={[a, CHI(a, b) + s * 0.42, -b]} r={[0.12, r, 0.1]} s={s} />)}
        {VIDRO.slice(0, 3).map(([a, b], i) => { const [a2, b2] = VIDRO[i + 1]; return <mesh key={i} position={[(a + a2) / 2, 0.03, -(b + b2) / 2]} rotation={[0, Math.atan2(b2 - b, a2 - a), 0]} material={vidD(i === 1 ? 0.06 : 0.17)} renderOrder={6}><planeGeometry args={[Math.hypot(a2 - a, b2 - b), 0.09]} /></mesh>; })}
        {VIDRO.slice(1, 3).map(([a, b], i) => <React.Fragment key={i}><Linha a={[a, -0.012, -b]} b={[a, 0.075, -b]} r={0.00055} c="#eaf6ff" /><Linha a={[a + (i ? 0.0008 : -0.0008), -0.012, -b + 0.0002]} b={[a + (i ? 0.0008 : -0.0008), 0.075, -b + 0.0002]} r={0.00022} c="#4a5aa8" /></React.Fragment>)}
        {[[-0.0205, 0.044, 0.0032], [-0.0158, 0.047, 0.0012], [0.039, 0.05, 0.0026]].map(([x, h, w], i) => <mesh key={i} position={[x, h, i < 2 ? -0.0644 : -0.0485]} rotation={[0, i < 2 ? 0 : -0.785, -0.42]} material={BRILHO} renderOrder={6}><planeGeometry args={[w, 0.034]} /></mesh>)}
        {q > 0.02 ? <mesh geometry={MANCHA} material={EMBM[k]} position={[EMB.a, EMB.h, -EMB.b]} scale={EMB.r * q} renderOrder={7} /> : null}</group>
      <Heroi at={he} c={c} cam={cam} d={HEROL} seed={5} vida={0.8} />
      {tt > 3.6 ? <Vassourinha x={vx} b={0.2} /> : null}</Micro>) };
};

// ── 21.2 · «Às 10 da noite, você finalmente pega no sono.» ──────────
const PE2: V3 = [PACU[0] + 0.0265, 0, PACU[2] - 0.0045], CAB2: V3 = [PACU[0] + 0.0225, MESA + 0.0556, PACU[2] - 0.0135];
const p212 = (c: Ctx): Saida => {
  const { t, tt } = c, AP = 1.36, on = tt < AP, q = ease("io", cl((tt - 0.45) / 2.6)), R = mix(0.064, 0.118, q), E = mix(0.0135, 0.021, q);
  const cam: Cam = { p: [CAB2[0] + 0.85 * R, CAB2[1] + mix(0.002, 0.012, q), CAB2[2] + 0.527 * R], l: [CAB2[0] - 0.527 * E, CAB2[1] - mix(0.001, 0.002, q), CAB2[2] + 0.85 * E], fov: 34, near: 0.003 };
  // ela desvira a coroa (volta do 20.12), pousa no prato dele, demora a tirar a mão, sai; a lâmpada apaga
  const v = 1 - ease("io", cl((tt - 0.06) / 0.52)), CR: V3 = [PC[0], mix(MESA + YCOROA, MESA + 0.128, v) + 0.075 * Math.sin(PI * v) + 0.004 * Math.max(0, kf(tt, [[0.58, 0], [0.64, 1, "out"], [0.7, 0, "in"]])), PC[2]];
  const lia: At = (s) => { const u = ease("io", cl((s - 1.42) / 1.05)), x = mix(-1.08, -0.1, u), z = mix(-0.42, -1.4, u), p = seq(s, [[0, [P(F.tedio, { bags: 0, o0: 0.85, o1: 0.85, mc: -0.45, mw: 0.36, a0: 0.55, a1: 0.55 }), both(M.baixo), { gy: -0.5, gx: -0.45, ny: -0.12, np: 0.12, h0: "solta" }]], [0.95, [{ o0: 0.6, o1: 0.6, mc: -0.6 }], 0.2, "io"], [1.24, [{ np: 0.06, gy: -0.1, ny: 0.2 }], 0.2, "io"]]), w = W(x, z, mix(1.0, 2.35, cl(u * 2.5))); if (u <= 0) cola(w, 0, add3(CR, [-0.062, 0.05 + 0.03 * v, -0.075]), 1 - sm(1.04, 1.24, s)); return { p: u > 0 && u < 1 ? P0(p as PoseP, anda(u * 8.6, 0.8)) : p, w }; };
  const resp = Math.sin(tt * 3.1 - 0.6) * (tt < 2.6 ? 1 : 0) + (tt >= 2.6 ? kf(tt, [[2.6, 0.95], [3.05, 1.35, "io"], [3.22, 1.35]]) : 0);
  const he: At = (s) => { const x = PACU[0] + 0.0225, z = PACU[2] - 0.0135, k = 0.0094; const p = seq(s, [[0, [P(F.murcha, { tears: 0.35 }), CHAO, { f0: [0.1, 1.02, 0.5], f1: [0.1, 1.02, 0.5], m0: [-0.36, -0.52, 0.62], m1: [-0.36, -0.52, 0.62], h0: "aberta", h1: "aberta", ny: -0.42, gx: -0.75, gy: 0.35, np: 0.02, o0: 0.95, o1: 0.95 }]], [0.98, [{ gy: 0.2, mc: -0.5, o0: 0.86, o1: 0.86 }], 0.2, "io"], [1.42, [{ o0: 1.1, o1: 1.1, gy: 0.75, gx: -0.35, np: -0.1 }], 0.08], [1.7, [{ o0: 0.5, o1: 0.5, gx: -0.5, gy: 0.05, np: 0.06, b0: -0.05, b1: -0.05 }], 0.3, "io"], [2.0, [{ o0: 0.68, o1: 0.68, np: 0.0 }], 0.1], [2.24, [{ o0: 0.26, o1: 0.26, np: 0.14, nr: 0.08 }], 0.26, "io"], [2.52, [{ o0: 0, o1: 0, fe: -0.8, tears: 0, np: 0.24, nr: 0.2, ny: -0.3, mc: -0.45, mw: 0.28, a0: 0.6, a1: 0.6 }], 0.24, "io"]]) as PoseP; return { p: P0(p, { br: 0.22 * resp, sq: 0.012 * resp }), w: { pos: [x, CHA(0.026) - 0.47 * k, z], ry: 0.64, k } }; };
  const des = ease("io", cl((tt - 2.12) / 0.46)), pe: V3 = [PE2[0], CHA(0.027) + 0.0006, PE2[2]];
  return { cam, luz: on ? <LuzCozinha hora="noite" alvo={[-0.2, 0.65, 0]} r={1.4} /> : <LuzCozinha hora="lua" alvo={[PACU[0], MESA + 0.05, PACU[2]]} r={0.34} dir={[-0.2, 0.9, 0.62]} k={1.0} amb={0.95} />, foco: CAB2, faixa: on ? 1.7 : 1.2, boke: 1.5, ao: 0.008, vin: 0.42, nevoa: on ? undefined : ["#171445", 0.25, 3.0],
    nos: (<MicroN c={c} cam={cam} hora={on ? "noite" : "lua"} puf={false} rel={22} lustre={{ acesa: on }} luar={!on} coroa={{ p: CR, r: [PI * v, PI / 2, 0] }} tr={0.001} panos={[PACU]}>
      <Acucareiro p={PACU} tampa={[0, 0]} cam={cam.p} op={0.08} semTorroes />{on ? null : <Halo p={[PACU[0] - 0.012, MESA + 0.06, PACU[2] - 0.035]} s={0.085} c="#93a8ff" op={0.6} cam={cam.p} />}
      <Torrao p={[PACU[0] + 0.0095, CHA(0.03) + 0.0062, PACU[2] - 0.0262]} r={[0.06, 0.62, -0.08]} s={0.021} />
      <LiaV d={{ ...LIAV, arm: 1.12 }} at={lia} t={tt} t0={0} cam={cam.p} q={700} seed={6} /><Heroi at={he} c={c} cam={cam} seed={9} vida={0.7} />
      {[0, 1, 2, 3, 4].map((i) => { const u = cl(des * 1.35 - 0.07 * i); return u <= 0 ? null : <TM key={i} geo={GEO.sph} c="#ffffff" mk="soft" p={mix3([pe[0] - 0.012, pe[1] + 0.0035, pe[2] - 0.009], [pe[0] + (rnd(i + 3) - 0.5) * 0.006, pe[1] + 0.0004 * i, pe[2] + (rnd(i + 8) - 0.5) * 0.006], u) as V3} s={[0.0066 * u + 0.001, 0.0034 * u + 0.0005, 0.006 * u + 0.001]} ol={0.5} />; })}
      {tt > 2.1 ? <Ciscos p={[pe[0] - 0.004, pe[1] + 0.003, pe[2] - 0.003]} s={[0.012, 0.004, 0.01]} t={t} n={14} k={0.0007} c="#ffffff" op={win(tt, 2.12, 2.7, 0.1)} /> : null}</MicroN>) };
};

// ── 21.3 · «O açucareiro explode.» ──────────
/** 21.3a · dormindo, ele cresce em três solavancos; a tampa sobe na cabeça dele */
const p213a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [PACU[0] + 0.265, MESA + 0.088, PACU[2] + 0.125], l: [PACU[0], MESA + 0.054, PACU[2]], fov: 30, near: 0.004 }, X = [0.09, 0.29, 0.49];
  const kk = (s: number) => kf(s, [[0, 0.0094], [X[0], 0.0089], [X[0] + 0.05, 0.0165, "out"], [X[1] - 0.03, 0.0152, "io"], [X[1], 0.0148], [X[1] + 0.05, 0.0232, "out"], [X[2] - 0.03, 0.0216, "io"], [X[2], 0.021], [X[2] + 0.06, 0.0318, "out"], [0.72, 0.0305, "io"]]), k = kk(tt), u = cl((k - 0.0094) / 0.02), topo = CHA(0.02) + 1.62 * k + 0.0068, lev = Math.max(0, topo - (MESA + 0.086));
  const he: At = (s) => { const kn = kk(s), n = cl((kn - 0.0094) / 0.02); return { p: P0(P(F.dormindo, { mc: -0.35, mw: 0.3, mo: 0.08 }), CHAO, { f0: [0.1, 1.02, 0.5], f1: [0.1, 1.02, 0.5], m0: [-0.36, -0.52, 0.62], m1: [-0.36, -0.52, 0.62], np: 0.24, nr: 0.2, ny: -0.1, br: 0.3 }, { sq: 0.12 * ring(s - X[0], 40, 12) + 0.12 * ring(s - X[1], 40, 12) + 0.1 * ring(s - X[2], 40, 12) }), w: { pos: [PACU[0] + 0.0225 * (1 - n), CHA(0.026 * (1 - n)) - 0.47 * kn - 0.003 * n, PACU[2] - 0.0135 * (1 - n)], ry: mix(0.64, 1.0, n), k: kn } }; };
  const bate = X.reduce((a, h) => a + ring(tt - h, 52, 11), 0);
  return { cam, luz: <LuzCozinha hora="lua" alvo={[PACU[0], MESA + 0.05, PACU[2]]} r={0.34} dir={[-0.2, 0.9, 0.62]} k={1.05} amb={0.98} />, foco: [PACU[0] + 0.02, MESA + 0.05, PACU[2] + 0.01], faixa: 0.3, boke: 2.2, ao: 0.012, vin: 0.44, nevoa: ["#171445", 0.36, 3.2], tremor: tremor(tt, [[X[0], 0.012], [X[1], 0.02], [X[2], 0.034]]),
    nos: (<MicroN c={c} cam={cam} puf={false} rel={23.6} tr={0.001} panos={[PACU]}><Halo p={[PACU[0] - 0.05, MESA + 0.06, PACU[2] - 0.028]} s={0.19} c="#a9b8ff" op={0.5 + 0.35 * u} cam={cam.p} />
      <group position={[0, 0.0022 * Math.max(0, bate), 0]}><Acucareiro p={PACU} tampa={[lev + 0.004 * Math.max(0, bate), 0.09 * bate, 0.004 * u]} cam={cam.p} op={0.08} acucar={0.034 + 0.008 * u} semTorroes /></group>
      <Torrao p={[PACU[0] + 0.0095 - 0.022 * u, CHA(0.03) + 0.0062 - 0.004 * u, PACU[2] - 0.0262 - 0.012 * u]} r={[0.06 - 0.7 * u, 0.62, -0.08 + 0.5 * u]} s={0.021} /><Heroi at={he} c={c} cam={cam} seed={9} vida={0.2} ol={mix(1, 0.62, u)} /></MicroN>) };
};
/** o herói grande deitado na mesa, de costas, um braço para fora */
const HD: V3 = [-0.3, MESA + 0.285, 0.2];
const DEITA: PoseP = { fx: -PI / 2, np: 0.46, f0: [0.12, 0.06, -0.34], f1: [0.3, 0.12, -0.3], p0: 0.5, p1: 0.5 };
const deitado = (p: Pose): World => naPos(HEROI, p, HD, PI / 2);
/** 21.3b · o «puf»: a cozinha inteira branca no escuro */
const p213b = (c: Ctx): Saida => {
  const { t, tt } = c, u = t - T0, cam: Cam = { p: [0.32, 1.02, 3.0], l: [0.36, 1.22, 0], fov: 41 }, br = kf(tt, [[0, 0], [0.05, 0], [0.12, 1, "out"], [0.94, 0.5, "io"]]);
  return { cam, luz: <LuzCozinha hora="lua" alvo={[0.1, 0.9, -0.2]} r={2.6} amb={1 + 0.22 * br} />, foco: [0.5, 1, 0.1], faixa: 3, boke: 1.1, vin: 0.4, tremor: tremor(tt, [[0.05, 0.022]]),
    nos: (<><Noite c={c} cam={cam.p} puf={u > 0} fatia={false} />{u > 0 ? <><pointLight position={[PACU[0] - 0.1, 1.3, PACU[2] + 0.4]} color="#dfe8ff" intensity={2.2 * br} distance={4.5} decay={1.4} /><Halo p={[PACU[0] - 0.05, 1.15, PACU[2] - 0.2]} s={3.0} c="#8fa4ff" op={0.42 * br} cam={cam.p} /><Coluna u={u} /></> : <Acucareiro p={PACU} tampa={[0.012, 0.1]} />}</>) };
};

// ── 21.4 · «Você acorda na mesa, coberto de açúcar, com 1 metro e 38.» ──────────
/** 21.4a · de cima: um olho, a mão grande, a outra mão grande */
const p214a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-0.02, mix(2.1, 2.02, ease("io", cl(tt / 1.17))), 0.42], l: [-0.02, MESA, 0.2], fov: 41 };
  const he: At = (s) => {
    const p = seq(s, [[0, [P(F.dormindo, { mo: 0.1, mw: 0.3 }), DEITA, { m1: [0.62, -0.62, 0.05], h0: "solta", h1: "solta", gx: 0 }]], [0.2, [{ np: 0.52, sq: 0.01, mx: 0.1, b1: 0.3 }], 0.06], [0.28, [{ np: 0.44, mx: 0, o1: 0.62, fe: 0, gx: 0, gy: -0.6, cv: 0.4 }], 0.08], [0.46, [{ cv: 0, gx: 0.75, gy: 0.05, o1: 0.95, ny: 0.24, h1: "aberta" }], 0.09], [0.6, [F.susto, { o0: 1.2, o1: 1.2, sweat: 0, mo: 0.45, mw: 0.42, gx: 0.8, gy: 0.05, ny: 0.3, h1: "aberta" }], 0.08, "back"], [0.86, [{ gx: -0.7, ny: -0.2, mo: 0.6, h0: "aberta" }], 0.08], [1.0, [F.espanto, { mc: 0.6, mo: 0.5, mw: 0.7, gx: 0, ny: 0.02, te: 0.3 }], 0.1, "back"]]);
    const w = deitado(P0(p as PoseP, { ny: 0 })), A = kf3(s, [[0, [-0.02, MESA - 0.24, 0.56]], [0.8, [-0.02, MESA - 0.24, 0.56]], [0.94, [0.15, 1.13, 0.4], "out"], [1.17, [0.16, 1.15, 0.39]]]) as V3;
    cola(w, 0, A, 1); const su = sm(0.4, 0.58, s); if (su > 0) cola(w, 1, mix3([0.1, 0.72, -0.2], [0.15, 1.12 + 0.012 * Math.sin(s * 22), 0.07], su) as V3, sm(0.36, 0.44, s)); return { p, w };
  };
  return { cam, luz: <LuzCozinha hora="lua" alvo={[0.1, 0.6, 0.15]} r={1.3} dir={[-0.5, 1, -0.45]} amb={1.05} />, foco: [-0.1, 0.8, 0.2], faixa: 1.3, boke: 1.3, ao: 0.08, vin: 0.4,
    nos: (<><Noite c={c} cam={cam.p} lustre={false} fatia={false} /><HeroiG at={he} t={tt} t0={0} cam={cam.p} q={1100} seed={14} nariz={kf(tt, [[0.18, 1], [0.24, 0.8], [0.56, 0.72], [0.62, 0, "out"]])} /></>) };
};
/** o herói grande sentado na mesa: `x`, `z`, para onde vira */
export const sentado = (x: number, z: number, ry: number): World => W(x, z, ry, undefined, MESA - 0.47 * 0.56);
/** 21.4b · senta num pulo, vira para mostrar; não tem para quem */
const p214b = (c: Ctx): Saida => {
  const { t, tt } = c, q = ease("io", cl((tt - 0.35) / 2.3)), cam: Cam = { p: mix3([0.72, 1.36, 2.02], [0.62, 1.5, 3.6], q) as V3, l: mix3([0.34, 1.16, 0.0], [0.22, 0.92, -0.3], q) as V3, fov: mix(36, 40, q) };
  const he: At = (s) => {
    const p = seq(s, [[0, [P(F.espanto, { mc: 0.7, mw: 0.8, mo: 0.6, te: 0.4 }), CHAO, { cp: -0.9, hz: -0.05, m0: [0.5, 0.1, 0.6], m1: [0.5, 0.1, 0.6], h0: "aberta", h1: "aberta", sq: 0.05 }]], [0.05, [{ cp: 0.22, sq: -0.06, hz: 0 }], 0.1, "out"], [0.17, [{ cp: 0, sq: 0.04, m0: [0.42, 0.1, 0.72], m1: [0.42, 0.1, 0.72], np: 0.14, gy: -0.3, gx: -0.5 }], 0.12, "back"], [0.4, [{ gx: 0.5 }], 0.08], [0.54, [F.gargalha, { sq: 0.05, np: -0.12, m0: [0.7, 0.75, 0.2], m1: [0.7, 0.75, 0.2], gx: 0, gy: 0 }], 0.1, "back"], [0.98, [F.alegre, { mo: 0.5, sq: 0 }], 0.1],
      [1.12, [F.sorriso, { fe: 0, o0: 1.12, o1: 1.12, mw: 0.85, mc: 0.9, mo: 0.35, te: 0.5, yaw: 0.5, ny: 0.45, gx: 0.6, m0: [0.55, 0.2, 0.55], m1: [0.85, 0.3, 0.3] }], 0.18, "back"], [1.52, [{ mw: 0.7, mo: 0.16, mc: 0.6, b0: 0.35, b1: 0.35 }], 0.14, "io"], [1.7, [{ yaw: -0.5, ny: -0.45, gx: -0.6, m0: [0.75, 0.0, 0.35], m1: [0.5, -0.05, 0.45] }], 0.24, "io"], [2.06, [{ mo: 0, mw: 0.52, mc: 0.25, te: 0, o0: 1.0, o1: 1.0, a0: 0.45, a1: 0.45, m0: [0.55, -0.45, 0.35], m1: [0.45, -0.5, 0.35] }], 0.24, "io"], [2.36, [F.murcha, { o0: 0.82, o1: 0.82, mw: 0.42, mc: -0.35, yaw: 0, ny: 0, gx: 0.1, gy: -0.25, np: 0.12, cp: 0.1, m0: [0.42, -0.72, 0.42], m1: [0.42, -0.72, 0.42], h0: "solta", h1: "solta" }], 0.3, "io"], [2.74, [{ o0: 1.05, o1: 1.05, gx: 0.8, gy: 0.05, ny: 0.4, np: -0.05, mc: -0.1, mw: 0.34, cp: 0.02 }], 0.1]]);
    const w = sentado(0.22, 0.13, 0); w.pos[1] += 0.05 * Math.sin(PI * cl(s / 0.22)); return { p, w };
  };
  // o açúcar que escorre do capuz e vira montinho no pano
  const esc = win(tt, 1.9, 2.92, 0.1);
  return { cam, luz: <LuzCozinha hora="lua" alvo={[0.1, 0.8, -0.2]} r={2.8} amb={1.02} />, foco: [0.22, 1.2, 0.13], faixa: mix(1.1, 2.6, q), boke: 1.5, vin: 0.38, tremor: tremor(tt, [[0.12, 0.012]]),
    nos: (<><Noite c={c} cam={cam.p} fatia={false} /><HeroiG at={he} t={tt} t0={0} cam={cam.p} q={900} seed={21} acucar={kf(tt, [[0, 1.15], [0.2, 0.9], [1.9, 0.9], [2.9, 0.55]])} />
      {esc > 0.05 ? <><Seg a={[0.06, MESA + 0.5, 0.06]} b={[0.045, MESA + 0.02, 0.07]} r={0.007 * esc} r2={0.004 * esc} c="#ffffff" noOl /><Ciscos p={[0.05, MESA + 0.2, 0.07]} s={[0.04, 0.22, 0.04]} t={t * 3} n={26} k={0.007} c="#ffffff" op={esc} /></> : null}
      {tt > 1.95 ? <Monte p={[0.045, MESA, 0.08]} s={0.13 * ease("out", cl((tt - 1.95) / 0.9))} h={0.42} /> : null}</>) };
};

// ── 21.5 · «A Lia desce de pijama para beber água e para.» ──────────
/** passos: [instante do contato, x, z, altura do piso, pé]; o corpo segue o meio, sem deslizar */
export type Passo = [number, number, number, number, 0 | 1];
export const andar = (ps: Passo[], s: number, lado: V3 | ((i: number) => V3), voo = 0.3): { x: number; z: number; y: number; f: [V3, V3]; ponta: [number, number] } => {
  const L = (i: number) => (typeof lado === "function" ? lado(i) : lado), pt = (i: number): V3 => { const [, x, z, y, k] = ps[i], l = L(i), d = k ? 0.062 : -0.062; return [x + l[0] * d, y + 0.055, z + l[2] * d]; };
  let n = -1; for (let i = 0; i < ps.length; i++) if (ps[i][0] <= s) n = i;
  const f = [0, 1].map((k) => { let a = -1, b = -1; ps.forEach((q, i) => { if (q[4] !== k) return; if (q[0] <= s) a = i; else if (b < 0) b = i; }); if (a < 0) return { p: pt(b), u: 0 }; if (b < 0) return { p: pt(a), u: 0 }; const u = cl((s - (ps[b][0] - voo)) / voo), A = pt(a), B = pt(b), e = ease("io", u); return { p: [mix(A[0], B[0], e), mix(A[1], B[1], B[1] > A[1] ? 1 - (1 - u) ** 2 : u * u) + 0.055 * Math.sin(PI * u), mix(A[2], B[2], e)] as V3, u }; });
  const a = Math.max(0, n), b = Math.min(ps.length - 1, a + 1), u = b === a ? 0 : cl((s - ps[a][0]) / (ps[b][0] - ps[a][0]));
  return { x: mix(ps[a][1], ps[b][1], u), z: mix(ps[a][2], ps[b][2], u), y: mix(ps[a][3], ps[b][3], ease("io", u)), f: [f[0].p, f[1].p], ponta: [0.6 * Math.sin(PI * f[0].u), 0.6 * Math.sin(PI * f[1].u)] };
};
const D = (n: number) => DEGRAU(n);
const DESCE: Passo[] = [[-0.36, D(3)[0], -2.8, D(3)[1], 0], [0.02, D(2)[0], -2.8, D(2)[1], 1], [0.38, D(1)[0], -2.8, D(1)[1], 0], [0.74, D(0)[0], -2.8, D(0)[1], 1], [1.04, 1.24, -2.52, 0, 0], [1.28, 1.21, -2.27, 0, 1], [1.5, 1.18, -2.05, 0, 0], [1.7, 1.17, -1.86, 0, 1], [1.9, 1.14, -1.67, 0, 0]];
const CREC = 1.9;
/** a Lia de pijama, descalça, com o copo nas duas mãos */
export const LiaP: React.FC<{ at: At; c: Ctx; cam: V3; copo?: (u: number) => { p: V3; incl?: [number, number] } | null; q?: number; seed?: number; b?: number; diz?: [number, number]; vida?: number; traco?: number }> = ({ at, c, cam, copo, q = 800, seed = 5, b = 0, diz, vida, traco }) => { const g = copo?.(c.tt); return (<><Gente d={LIAPC} at={(T) => at(T - (c.t - c.tt))} t={c.t} t0={c.t - c.tt} diz={diz} cam={cam} q={q} seed={seed} vida={vida} pes={PES} cabeca={<CabeloLia b={b} />} />{g ? <CopoAgua p={g.p} incl={g.incl} cam={cam} r={traco} /> : null}</>); };
const p215a = (c: Ctx): Saida => {
  const { tt } = c, sobe = ease("io", cl((tt - 1.98) / 0.42)), seg = ease("io", cl((tt - 0.4) / 1.2));
  const ry = (s: number) => kf(s, [[0.62, -PI / 2], [1.05, -0.35, "io"], [1.9, -0.42]]), lado = (i: number): V3 => { const r = ry(DESCE[i][0]); return [Math.cos(r), 0, -Math.sin(r)]; };
  const md = [-0.2, -0.13, -0.06, 0, 0.06, 0.13, 0.2].map((e) => andar(DESCE, tt + e, lado, 0.26)), A: V3 = [0, 1, 2].map((k) => md.reduce((x, a) => x + [a.x, a.y, a.z][k], 0) / 7) as V3;
  const cam: Cam = { p: mix3([1.26 + 0.4 * (A[0] - 1.14), A[1] + mix(0.4, 0.2, seg), A[2] + mix(1.02, 0.92, seg)], [0.92, 0.7, -0.52], sobe) as V3, l: mix3([A[0] - 0.02, A[1] + 0.14, A[2]], [1.12, 0.615, -1.66], sobe) as V3, fov: mix(36, 38, sobe) };
  const at: At = (s) => {
    const a = andar(DESCE, s, lado, 0.26), r = ry(s), bal = 0.012 * Math.sin(s * 17);
    const p = seq(s, [[0, [P(F.tedio, { o0: 0.45, o1: 0.45, mw: 0.3, mc: -0.05, bags: 0.2 }), { np: 0.1, h0: "solta", h1: "solta", nr: 0.05 }]], [CREC, [{ np: 0.34, gy: -0.6, o0: 0.75, o1: 0.75, b0: 0.3, b1: 0.3 }], 0.07], [2.06, [{ np: 0.02, gy: 0.1, gx: -0.2 }], 0.22, "io"], [2.22, [F.espanto, { o0: 1.1, o1: 1.1, mo: 0.12, mr: 1, mw: 0.26, b0: 0.7, b1: 0.7, gx: -0.25, gy: 0.35, np: -0.06, nr: 0 }], 0.09], [2.36, [{ o0: 1.0, o1: 1.0, a0: 0.45, a1: 0.45, mo: 0.06, mc: -0.2 }], 0.1, "io"]]) as PoseP;
    const w = W(a.x - 0.03 * Math.sin(r), a.z - 0.03 * Math.cos(r), r, undefined, a.y - 0.012 + (s < CREC ? 0.012 * Math.abs(Math.sin(s * 8.5)) : 0)); w.wf0 = [a.f[0], 1]; w.wf1 = [a.f[1], 1];
    const G = copo(s).p, S: V3 = [Math.cos(r), 0, -Math.sin(r)]; w.w0 = [add3([G[0], G[1] + 0.045, G[2]], S, -0.085), 1]; w.w1 = [add3([G[0], G[1] + 0.045, G[2]], S, 0.085), 1];
    return { p: P0(p, { t0: 0, p0: a.ponta[0], p1: a.ponta[1], rol: bal }), w };
  };
  function copo(s: number): { p: V3; incl: [number, number] } { const a = andar(DESCE, s, lado, 0.26), r = ry(s), o = 0.21, x = ring(s - CREC, 15, 4) * 0.34 + (s < CREC ? 0.1 * Math.sin(s * 8.6) : 0); return { p: [a.x + o * Math.sin(r), a.y + 0.285 + 0.01 * Math.sin(s * 8.6) - 0.006 * ring(s - CREC, 30, 9), a.z + o * Math.cos(r)], incl: [x, x * 0.6] }; }
  const k = tt - CREC;
  return { cam, luz: <LuzCozinha hora="lua" alvo={[1.2, 0.3, -1.9]} r={1.3} dir={[-0.55, 0.9, 0.35]} amb={1.08} />, foco: mix3([A[0], A[1] + 0.1, A[2] + 0.08], [1.1, 0.66, -1.5], sobe) as V3, faixa: 0.8, boke: 1.8, ao: 0.07, vin: 0.4, tremor: tremor(tt, [[CREC, 0.01]]),
    nos: (<><Noite c={c} cam={cam.p} /><LiaP at={at} c={c} cam={cam.p} copo={copo} q={1000} seed={18} traco={0.0018} />
      {Array.from({ length: 26 }, (_, i) => { const a = rnd(i + 2) * PI * 2, r = 0.05 + 0.11 * rnd(i + 50), u = Math.max(0, k), v = 0.55 + 0.5 * rnd(i + 90), h = Math.max(0, v * u - 4.9 * u * u), d = k > 0 ? Math.min(u, v / 4.9) : 0; return <TM key={i} geo={GEO.sphL} c="#ffffff" p={[1.12 + Math.cos(a) * (r + 0.35 * d), 0.012 + h, -1.62 + Math.sin(a) * (r + 0.35 * d)]} s={0.009 + 0.01 * rnd(i + 14)} noOl sh={false} />; })}
      {[0, 1].map((i) => <Monte key={i} p={[1.12 + 0.09 * i, 0.003, -1.6 - 0.12 * i]} s={0.16 - 0.05 * i} h={0.16} />)}</>) };
};
/** 21.5b · os dois longe um do outro */
const p215b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [2.36, 1.16, 0.98], l: [0.7, 0.9, -0.78], fov: 41 }, r = -0.44, G: V3 = [1.14 + 0.21 * Math.sin(r), 0.285, -1.7 + 0.21 * Math.cos(r)], S: V3 = [Math.cos(r), 0, -Math.sin(r)];
  const lia: At = () => ({ p: P0(P(F.espanto, { o0: 1.0, o1: 1.0, mo: 0.05, mr: 0, mw: 0.28, mc: -0.15, a0: 0.4, a1: 0.4, b0: 0.45, b1: 0.45, gx: -0.5, gy: 0.35, ny: 0.24, np: -0.04 }), { h0: "solta", h1: "solta" }), w: { ...W(1.14, -1.7, r), w0: [add3([G[0], G[1] + 0.045, G[2]], S, -0.085), 1], w1: [add3([G[0], G[1] + 0.045, G[2]], S, 0.085), 1] } });
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.espanto, { mo: 0.1, mr: 1, mw: 0.3, a0: 0.4, a1: 0.4 }), CHAO, { m0: [0.42, -0.72, 0.42], m1: [0.42, -0.72, 0.42], ny: -0.34, gx: 0.45, gy: -0.15 }]], [0.36, [{ mo: 0.2, mw: 0.34, cp: -0.03 }], 0.14, "io"]]), w: sentado(0.22, 0.13, 2.45) });
  return { cam, luz: <LuzCozinha hora="lua" alvo={[0.5, 0.8, -0.8]} r={2.6} amb={1.04} />, foco: [0.6, 0.9, -0.9], faixa: 3, boke: 1.2, vin: 0.4,
    nos: (<><Noite c={c} cam={cam.p} fatia={false} /><HeroiG at={he} t={tt} t0={0} cam={cam.p} q={620} seed={7} acucar={0.6} /><LiaP at={lia} c={c} cam={cam.p} q={620} seed={18} traco={0.003} copo={() => ({ p: G, incl: [0.12 * ring(tt, 12, 3), 0.05 * ring(tt, 12, 3)] })} /></>) };
};

export const CENA21A: Plano[] = [
  { id: "21.1", t0: 708.52, f: p211 }, { id: "21.2", t0: 712.53, f: p212 }, { id: "21.3a", t0: 715.75, f: p213a }, { id: "21.3b", t0: 716.46, f: p213b }, { id: "21.4a", t0: 717.4, f: p214a }, { id: "21.4b", t0: 718.57, f: p214b }, { id: "21.5a", t0: 721.54, f: p215a }, { id: "21.5b", t0: 724.0, f: p215b },
];
