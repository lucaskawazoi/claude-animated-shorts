// Lote 2 · cena 21 (724,58–736,19): «Eu estava aqui.» — a cadeira vazia, a trilha de pegadas, o copo de água, o pedaço guardado
import React from "react";
import * as THREE from "three";
import { F, M, P, PoseP, World, anda, seq } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, mix, mix3, ring, rnd, sm, win } from "./num";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { GEO, TM } from "./malha";
import { Cx } from "./mundo";
import { Halo } from "./coisas";
import { DEGRAU, LuzCozinha, MESA } from "./lugar-cozinha";
import { MaoG, Pegada, maoPlana, naPos } from "./coisas-l2";
import { At, P0, W, fala } from "./util-l2";
import { Chama, PC, YCOROA } from "./festa-l2";
import { CopoAgua, HeroiG, MicroN, Noite, PAVIO_FATIA } from "./noite-l2";
import { CHAO } from "./cena05b";
import { LiaP, Passo, andar, sentado } from "./cena21";

/** mãos largadas nas coxas de quem está sentado na mesa */
const COXA: PoseP = { m0: [0.42, -0.72, 0.42], m1: [0.42, -0.72, 0.42], h0: "solta", h1: "solta" };
/** as duas mãos da Lia no copo em `g` (base), corpo virado para `r` */
const duas = (g: V3, r: number): { w0: [V3, number]; w1: [V3, number] } => ({ w0: [[g[0] - 0.085 * Math.cos(r), g[1] + 0.045, g[2] + 0.085 * Math.sin(r)], 1], w1: [[g[0] + 0.085 * Math.cos(r), g[1] + 0.045, g[2] - 0.085 * Math.sin(r)], 1] });
const lua = (alvo: V3, r: number, amb = 1.05, dir?: V3) => <LuzCozinha hora="lua" alvo={alvo} r={r} amb={amb} dir={dir} />;

// ── 21.6 · «Eu estava aqui.» — o polegar agora chega no peito ──────────
const p216 = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: mix3([1.2, 0.84, -1.62], [1.06, 0.89, -1.36], ease("io", cl(tt / 1.4))) as V3, l: [0.22, 1.2, 0.13], fov: 31 };
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.neutro, { o0: 1.04, o1: 1.04, mo: 0, mw: 0.34, mc: -0.1, a0: 0.5, a1: 0.5, b0: 0.3, b1: 0.3 }), CHAO, COXA, { ny: 0.12, gx: 0.2, gy: -0.25, br: 0.4, cp: -0.03 }]], [0.16, [{ gx: 0.05, gy: -0.02 }], 0.08], [0.3, [{ m1: [0.1, -0.25, 0.66], h1: "joia", cp: 0.03 }], 0.16, "io"], [0.5, [{ m1: [-0.2, -0.12, 0.5], h1: "joia", cp: -0.05, sq: 0.02, np: -0.05, la: 0.12, mc: -0.18 }], 0.12, "back"], [1.18, [{ a0: 0.7, a1: 0.7, b0: 0.4, b1: 0.4, mc: -0.35, cp: 0.02 }], 0.2, "io"]]), w: sentado(0.22, 0.13, 2.42) });
  const g = cl((tt - 1.0) / 0.36), G: V3 = [0.33, 1.6 - 0.95 * g * g, -0.06];
  return { cam, luz: lua([0.22, 0.9, 0], 1.6, 1.12), foco: [0.3, 1.25, 0], faixa: 1.1, boke: 1.7, ao: 0.08, vin: 0.38,
    nos: (<><Noite c={c} cam={cam.p} /><HeroiG {...fala(he, c, [724.58, 725.79])} cam={cam.p} q={1100} seed={33} vida={0.25} acucar={0.55} />{g > 0 && g < 1 ? <TM geo={GEO.sph} c="#ffffff" p={G} s={0.017} ol={0.5} sh={false} /> : null}</>) };
};

// ── 21.7 · «Onde?» — só os olhos viram; a cadeira, outra vez ──────────
const RL = -0.5, GL: V3 = [1.14 + 0.21 * Math.sin(RL), 0.285, -1.7 + 0.21 * Math.cos(RL)];
const p217a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.5, 0.92, -0.72], l: [1.125, 0.74, -1.7], fov: 31 };
  const at: At = (s) => ({ p: seq(s, [[0, [P(F.neutro, { o0: 0.82, o1: 0.82, la: -0.35, mw: 0.32, mc: -0.12, a0: 0.55, a1: 0.55, b0: 0.2, b1: 0.2 }), { h0: "solta", h1: "solta", ny: -0.02, gx: 0.05, gy: 0.35, np: -0.02 }]], [0.2, [{ gx: -0.85, gy: -0.05, ny: -0.08, la: -0.15, o0: 1.0, o1: 1.0, b0: 0.3, b1: 0.3 }], 0.1, "io"]]), w: { ...W(1.14, -1.7, RL), ...duas(GL, RL) } });
  return { cam, luz: lua([1.1, 0.7, -1.6], 1.1, 1.1, [-0.7, 0.8, 0.45]), foco: [1.1, 0.75, -1.5], faixa: 0.6, boke: 2, ao: 0.08, vin: 0.38,
    nos: (<><Noite c={c} cam={cam.p} /><LiaP at={at} c={c} cam={cam.p} q={1100} seed={22} vida={0.5} diz={[726.03, 726.84]} copo={() => ({ p: GL, incl: [0.05 * Math.sin(tt * 9), 0] })} /></>) };
};
const p217b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [mix(0.06, 0.0, cl(tt / 0.5)), 0.9, 0.34], l: [-1.2, 0.63, 0.02], fov: 36 };
  return { cam, luz: lua([-1.0, 0.6, 0.05], 1.3, 1.02, [-0.35, 0.95, 0.5]), foco: [-1.15, 0.65, 0.05], faixa: 1.1, boke: 1.4, ao: 0.06, vin: 0.44, nos: (<Noite c={c} cam={cam.p} fatia={false} />) };
};

// ── 21.8 · «Você aponta o açucareiro quebrado.» ──────────
const p218a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [1.86, 1.16, 1.62], l: [0.42, 0.94, 0.08], fov: 36 };
  const he: At = (s) => { const p = seq(s, [[0, [P(F.murcha, { o0: 0.9, o1: 0.9, mw: 0.36 }), CHAO, COXA, { ny: -0.42, gx: -0.6, gy: 0.1 }]], [0.05, [{ m0: [0.5, -0.1, 0.8], h0: "aponta", gy: -0.5, gx: -0.35, np: 0.1 }], 0.16, "back"], [0.3, [P(F.vergonha, { blush: 0.4, gx: -0.4, gy: -0.5, mw: 0.4, a0: 0.6, a1: 0.6 }), { cp: 0.08 }], 0.12, "io"]]), w = sentado(0.22, 0.13, 1.55); w.w0 = [[0.585, MESA + 0.155 + 0.008 * Math.sin(s * 15), 0.235], sm(0.06, 0.2, s)]; return { p, w }; };
  const u = cl(tt / 0.75), x = mix(0.98, 0.42, u), z = mix(-1.56, -1.1, u), r = -0.95, G: V3 = [x + 0.21 * Math.sin(r), 0.285 + 0.008 * Math.sin(x * 26), z + 0.21 * Math.cos(r)];
  const lia: At = () => ({ p: P0(P(F.neutro, { o0: 0.9, o1: 0.9, mw: 0.32, mc: -0.15, a0: 0.4, a1: 0.4, gx: 0.3 }), anda(x * 6.5, 0.8), { h0: "solta", h1: "solta", ny: 0.2 }), w: { ...W(x, z, r), ...duas(G, r) } });
  return { cam, luz: lua([0.4, 0.7, 0], 1.9, 1.1, [-0.45, 0.9, 0.55]), foco: [0.4, 1, 0.15], faixa: 1.1, boke: 1.7, ao: 0.07, vin: 0.38,
    nos: (<><Noite c={c} cam={cam.p} fatia={false} /><HeroiG at={he} t={tt} t0={0} cam={cam.p} q={900} seed={41} acucar={0.5} /><LiaP at={lia} c={c} cam={cam.p} q={420} traco={0.0028} copo={() => ({ p: G, incl: [0.1 * Math.sin(tt * 9), 0] })} /></>) };
};
/** as pegadinhas que ele deixou a tarde inteira: da bandeja ao prato dela, do prato ao lugar da mão */
const CAMINHO = new THREE.CatmullRomCurve3([[0.44, 0.03], [0.3, -0.06], [0.16, -0.07], [0.05, -0.125], [-0.05, -0.15], [-0.125, -0.21], [-0.2, -0.212], [-0.296, -0.24]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
const TRILHA = (() => { const n = 112; return Array.from({ length: n }, (_, i) => { const u = i / (n - 1), a = CAMINHO.getPointAt(u), d = CAMINHO.getTangentAt(u), l = (i % 2 ? 1 : -1) * 0.0029, ry = Math.atan2(d.x, d.z) + (rnd(i + 4) - 0.5) * 0.3; return { p: [a.x + d.z * l, MESA + 0.0012, a.z - d.x * l] as V3, ry }; }); })();
const p218b = (c: Ctx): Saida => {
  const { tt } = c, q = ease("io", cl(tt / 0.95)), cam: Cam = { p: mix3([0.045, MESA + 0.036, -0.112], [-0.045, MESA + 0.047, -0.146], q) as V3, l: mix3([-0.2, MESA + 0.004, -0.222], [-0.268, MESA + 0.0165, -0.262], q) as V3, fov: 36, near: 0.004 }, d = 1 - ease("out", cl((tt - 0.46) / 0.2));
  return { cam, luz: <LuzCozinha hora="lua" alvo={[-0.15, MESA, -0.2]} r={0.4} dir={[-0.6, 0.8, 0.3]} k={1.05} amb={1.05} />, foco: mix3([-0.05, MESA, -0.15], [-0.27, MESA, -0.245], q) as V3, faixa: 0.16, boke: 1.8, ao: 0.006, vin: 0.44,
    nos: (<MicroN c={c} cam={cam} tr={0.0009} luar={false} fatia={false} panos={[[-0.13, 0, -0.2]]}>{TRILHA.map((g, i) => <Pegada key={i} p={g.p} ry={g.ry} s={0.0064} />)}
      {d < 1 ? <group position={[-0.3, MESA + 0.0014 + 0.2 * d, -0.336 - 0.1 * d]} rotation={[0, PI / 2, 0]}><MaoG {...maoPlana([0, 0, 0], 1)} /></group> : null}</MicroN>) };
};
const p218c = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.03, 0.8, 0.24], l: [-0.215, 0.715, -0.78], fov: 34 }, G: V3 = [-0.06, MESA, -0.44];
  const at: At = (s) => ({ p: seq(s, [[0, [P(F.neutro, { o0: 0.8, o1: 0.8, mw: 0.3, mc: -0.1, a0: 0.3, a1: 0.3 }), { gx: -0.05, gy: -0.75, np: 0.2, m0: M.baixo, h0: "solta", h1: "punho" }]], [0.12, [F.espanto, { o0: 1.15, o1: 1.15, mo: 0.14, mr: 1, mw: 0.26, gy: -0.7, np: 0.16 }], 0.09], [0.3, [F.triste, { o0: 1.0, o1: 1.0, tears: 0.55, mw: 0.34, mc: -0.75, mo: 0, a0: 0.95, a1: 0.95, gx: 0.5, gy: 0.4, np: -0.04, ny: 0.2 }], 0.18, "io"]]), w: { ...W(-0.25, -0.79, 0.06), w1: [[G[0] + 0.045, G[1] + 0.028, G[2] - 0.055], 1] } });
  return { cam, luz: lua([-0.2, 0.7, -0.6], 1.0, 1.12, [-0.45, 0.85, 0.6]), foco: [-0.22, 0.72, -0.6], faixa: 0.5, boke: 2, ao: 0.08, vin: 0.38,
    nos: (<><Noite c={c} cam={cam.p} /><LiaP at={at} c={c} cam={cam.p} q={1100} seed={29} vida={0.4} copo={() => ({ p: G, incl: [0.12 * ring(tt, 14, 5), 0] })} /></>) };
};

// ── 21.9 · «Ela sobe sem dizer nada.» ──────────
const COPO: V3 = [0.12, MESA, -0.25];
/** 21.9a · rente à mesa: ela empurra o copo de água até ele, e solta */
const p219a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.5, MESA + 0.155, -0.71], l: [0.1, MESA + 0.072, -0.16], fov: 32 }, u = ease("out", cl(tt / 0.2)), G = mix3([0.0, MESA, -0.41], COPO, u) as V3, so = sm(0.24, 0.42, tt), x = ring(tt - 0.17, 17, 6) * 0.3;
  const lia: At = () => ({ p: P0(P(F.triste), { h0: "solta", m1: M.baixo }), w: { ...W(-0.06, -0.68, 0.2), w0: [mix3([G[0] - 0.062, G[1] + 0.052, G[2] - 0.05], [-0.24, 0.45, -0.62], so) as V3, 1] } });
  const he: At = () => ({ p: P0(P(F.murcha), CHAO, COXA, { np: 0.16, cp: 0.12, p0: 1.1, p1: 1.1 }), w: sentado(0.22, 0.13, 2.55) });
  return { cam, luz: lua([0.12, 0.65, -0.2], 0.95, 1.1, [-0.35, 0.9, -0.55]), foco: COPO, faixa: 0.32, boke: 2.2, ao: 0.03, vin: 0.4,
    nos: (<><Noite c={c} cam={cam.p} fatia={false} /><HeroiG at={he} t={tt} t0={0} cam={cam.p} q={400} seed={8} acucar={0.45} /><LiaP at={lia} c={c} cam={cam.p} q={300} seed={29} traco={0.0014} copo={() => ({ p: G, incl: [x, x * 0.4] })} /></>) };
};
/** 21.9b · de trás da escada: ela sobe na frente, um degrau de cada vez; pelo vão da porta, ele abre a boca, não tem o que explicar, fecha */
const D = DEGRAU, SOBE: Passo[] = [[-0.52, D(3)[0], -2.8, D(3)[1], 1], [-0.15, D(4)[0], -2.8, D(4)[1], 0], [0.22, D(5)[0], -2.8, D(5)[1], 1], [0.6, D(6)[0], -2.8, D(6)[1], 0], [0.98, D(7)[0], -2.8, D(7)[1], 1], [1.36, D(8)[0], -2.8, D(8)[1], 0]];
const p219b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [2.9, 0.95, -5.2], l: [1.522, 1.07, -0.394], fov: 20, near: 0.05 };
  const lia: At = (s) => { const a = andar(SOBE, s, [0, 0, -1], 0.3), w = W(a.x, a.z, PI / 2, undefined, a.y - 0.01); w.wf0 = [a.f[0], 1]; w.wf1 = [a.f[1], 1]; return { p: P0(P(F.triste), { np: 0.1, m0: [0.2, -0.86, 0.25 * Math.sin(s * 8.3)], m1: [0.2, -0.86, -0.25 * Math.sin(s * 8.3)], p0: a.ponta[0], p1: a.ponta[1] }), w }; };
  const he: At = (s) => ({ p: seq(s, [[0, [P(F.murcha, { o0: 0.95, o1: 0.95, mw: 0.36, mc: -0.3, a0: 0.6, a1: 0.6 }), CHAO, COXA, { ny: 0.06, gx: 0.25, gy: 0.15 }]], [0.34, [{ mo: 0.46, mr: 0.85, mw: 0.44, mc: -0.1, b0: 0.6, b1: 0.6, cp: -0.06, np: -0.08, gy: 0.35, m0: [0.4, -0.3, 0.66], h0: "aberta" }], 0.14, "io"], [0.62, [{ mo: 0.3, mw: 0.4 }], 0.14, "io"], [0.8, [{ mo: 0.14, mw: 0.36, cp: 0.05, m0: [0.42, -0.72, 0.42], h0: "solta" }], 0.22, "io"], [1.0, [{ mo: 0, mw: 0.32, mc: -0.55, gy: -0.35, gx: 0, np: 0.12, b0: 0.2, b1: 0.2 }], 0.16, "io"], [1.18, [{ o0: 0.45, o1: 0.45, np: 0.32, cp: 0.34, nr: -0.15, cr: -0.14 }], 0.22, "in"]]), w: sentado(0.22, 0.13, 2.6) });
  return { cam, luz: lua([0.9, 0.9, -1.2], 2.6, 1.12, [-0.5, 0.9, -0.5]), foco: [0.22, 1.2, 0.13], faixa: 4.5, boke: 1.2, vin: 0.42,
    nos: (<><Noite c={c} cam={cam.p} fatia={false} />{[1, 2, 3, 4, 5, 6, 7, 8].map((i) => <Cx key={i} s={[0.16, 0.16 * (i + 1) - 0.12, 0.014]} p={[1.27 + 0.24 * i, 0.08 * (i + 1) - 0.01, -3.266]} c="#e3cfa8" rd={0.006} ol={0.7} />)}<CopoAgua p={COPO} cam={cam.p} r={0.004} /><HeroiG at={he} t={tt} t0={0} cam={cam.p} q={700} seed={47} acucar={0.4} /><LiaP at={lia} c={c} cam={cam.p} q={300} b={0.12 * Math.sin(tt * 8.3)} /></>) };
};

// ── 21.10 · «Do lado da sua cabeça, um pedaço de bolo guardado, com uma vela só.» ──────────
const HC: V3 = [-0.34, MESA + 0.27, -0.3], RY10 = -0.95, C0: V3 = [PC[0], MESA + YCOROA, PC[2]], CAI = new THREE.Vector3(-0.985, 0, -0.17).normalize(), EIXO = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), CAI).normalize(), DOBRA: V3 = add3(C0, [CAI.x, 0, CAI.z], 0.105), QB = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, PI / 2, 0));
const p2110 = (c: Ctx): Saida => {
  const { t, tt } = c, A = 1.56, G = 3.25, q = sm(-1.1, 6.1, tt), cam: Cam = { p: mix3([-0.945, MESA + 0.25, 0.95], [-0.868, MESA + 0.15, 0.52], q) as V3, l: mix3([-0.55, MESA + 0.165, -0.16], [-0.58, MESA + 0.171, -0.15], q) as V3, fov: 46, near: 0.01 };
  // o dedo ergue a beira, ela passa do ponto e deita de costas, com um quique
  const giro = (s: number) => kf(s, [[A - 0.04, 0], [A + 0.24, 0.4, "io"], [A + 0.32, 0.5, "io"], [A + 0.62, 1.66, "in"], [A + 0.73, 1.5, "out"], [A + 0.84, 1.62, "in"], [6, 1.62]]), naDobra = (o: V3, a: number) => { const v = new THREE.Vector3(...o).sub(new THREE.Vector3(...DOBRA)).applyAxisAngle(EIXO, a); return [DOBRA[0] + v.x, DOBRA[1] + v.y, DOBRA[2] + v.z] as V3; };
  const beira = (s: number) => naDobra(add3(C0, [-CAI.x, 0, -CAI.z], 0.106), Math.min(0.46, giro(s)));
  const acende = sm(G + 0.04, G + 0.5, tt), trem = 1 + 0.05 * Math.sin(t * 13.7) + 0.03 * Math.sin(t * 22.3);
  const he: At = (s) => {
    const p = seq(s, [[0, [P(F.murcha, { o0: 0.7, o1: 0.7, mw: 0.34, mc: -0.35, a0: 0.55, a1: 0.55, tears: 0 }), { fz: -PI / 2, f0: [0.1, 0.5, 0.5], f1: [0.1, 0.4, 0.35], m0: [0.3, -0.5, 0.7], m1: [0.12, -0.82, 0.3], h0: "solta", h1: "solta", gx: 0.1, gy: -0.2 }]], [0.62, [{ gx: -0.2, gy: 0.2, o0: 0.82, o1: 0.82 }], 0.2, "io"], [1.0, [{ o0: 0.94, o1: 0.94, b0: 0.22, b1: 0.22 }], 0.14, "io"], [1.2, [{ h0: "aponta" }], 0.1], [A + 0.3, [{ o0: 1.02, o1: 1.02 }], 0.12, "io"], [A + 0.6, [{ h0: "solta" }], 0.2, "io"], [A + 0.68, [{ o0: 1.15, o1: 1.15, b0: 0.45, b1: 0.45, mo: 0.07, mw: 0.2, mc: 0 }], 0.1], [G - 0.3, [{ mo: 0, mw: 0.28, mc: -0.12, o0: 1.04, o1: 1.04 }], 0.3, "io"], [G, [{ gy: 0.3 }], 0.3, "io"], [G + 0.95, [{ mc: 0.5, mw: 0.38, a0: 0.8, a1: 0.8 }], 0.45, "io"]]);
    p.tears = 0.53 * sm(2.5, 4.6, s); p.br = 0.05 * Math.sin(s * 2.4); p.sq = kf(s, [[0, -0.035], [0.16, 0.012, "out"], [0.34, 0, "io"]]); const w: World = naPos(HEROI, p, HC, RY10);
    const b = add3(beira(s), [0.088, -0.024, 0.014]), v = sm(1.12, A - 0.08, s), z = sm(A + 0.32, A + 0.52, s), z2 = sm(A + 0.5, A + 0.92, s); w.w0 = [mix3(mix3(mix3([-0.34, MESA + 0.05, 0.3], b, v) as V3, [-0.5, MESA + 0.04, 0.24], z) as V3, [-0.02, MESA + 0.05, 0.38], z2) as V3, 1]; return { p, w };
  };
  // o último grão desce como floco, pousa no pavio, e a vela acende sozinha
  const g = cl((tt - 2.1) / (G - 2.1)), V = PAVIO_FATIA, GR: V3 = [V[0] + 0.022 * Math.sin(g * 9) * (1 - g), V[1] + 0.003 + 0.3 * (1 - g), V[2] + 0.016 * Math.cos(g * 7) * (1 - g)], br = win(tt, G - 0.03, G + 0.2, 0.09);
  return { cam, luz: <LuzCozinha hora="lua" alvo={[-0.6, MESA + 0.12, -0.05]} r={0.95} dir={[-0.85, 0.75, 0.45]} k={1.05 - 0.35 * acende} amb={1.06 - 0.16 * acende} />, foco: mix3([-0.6, MESA + 0.14, -0.02], [-0.72, MESA + 0.12, 0.0], q) as V3, faixa: 0.5, boke: 2, ao: 0.05, vin: 0.46,
    nos: (<><Noite c={c} cam={cam.p} coroa={{ p: naDobra(C0, giro(tt)), q: new THREE.Quaternion().setFromAxisAngle(EIXO, giro(tt)).multiply(QB) }} /><HeroiG at={he} t={tt} t0={0} cam={cam.p} q={1200} seed={55} vida={0.22} acucar={0.4} />{tt > 2.1 && tt < G + 0.12 ? <TM geo={GEO.sph} c="#ffffff" p={GR} s={0.0095} noOl sh={false} /> : null}
      <Halo p={V} s={0.05 + 0.04 * br} c="#fff6d8" op={0.9 * br} cam={cam.p} />{acende > 0 ? <><Chama p={V} f={acende} s={1.05} t={t} cam={cam.p} halo={0.55} /><pointLight position={[V[0] + 0.02, V[1] + 0.035, V[2] + 0.03]} color="#ffad55" intensity={0.95 * acende * trem} distance={1.5} decay={1.2} /></> : null}</>) };
};

export const CENA21B: Plano[] = [
  { id: "21.6", t0: 724.58, f: p216 }, { id: "21.7a", t0: 726.03, f: p217a }, { id: "21.7b", t0: 726.62, f: p217b }, { id: "21.8a", t0: 727.13, f: p218a }, { id: "21.8b", t0: 727.75, f: p218b }, { id: "21.8c", t0: 728.7, f: p218c }, { id: "21.9a", t0: 729.29, f: p219a }, { id: "21.9b", t0: 729.75, f: p219b }, { id: "21.10", t0: 731.2, f: p2110 },
];
