// Cena 17 «ninguém», segunda metade (601,29 → 617,85): os dois toques do Gil, o meio-dia, as doze batidas, a praça, a foto.
// 17.9 a 17.11 em unidades do herói (1 = a altura dele / 1,38). De 17.12 em diante em metros, com ele a 2,3 cm em cima do 12.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { G } from "../paint";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, rnd, sm, sub3, win } from "./num";
import { B, F, M, Pose, PoseP, World, naCabeca, seq, solve } from "./cena-util";
import { Def } from "./atuar";
import { GEO, Seg, TM, Traco, desenho, toonM } from "./malha";
import { HEROI, TEO } from "./elenco";
import { Arvore, Ceu, Cx, Nuvem } from "./mundo";
import { Halo, Sino } from "./coisas";
import { Ciscos, Clarao, Estalo, Estrelas, Impacto, Poeira, tremor } from "./efeitos";
import { Facho } from "./cabine";
import { Bandeirinhas, CabecaGil, GIL8, Pombo, RelogioGil, espalha, noMundo, noPeito } from "./coisas-l1";
import { PEDRA_Y } from "./lugar-escola";
import { Interior17, Roda } from "./lugar-relogio";
import { PX, PZ, RY, Rua } from "./cena08";
import { Onda, camPedra } from "./cena08b";
import { OlhosSino } from "./cena18";
import { AT, Gil, P0, S, V, W, both, dia } from "./l1-util";
import { NEV17, ouro } from "./cena17b";
import { Confete, Enfeite, Povo, PovoLonge, grade } from "./praca-l1";

const X = (g: G) => g as unknown as CanvasRenderingContext2D;
const MINI = 0.0094;
/** onde ele fica em cima do 12, na beirada do aro */
export const H12: V3 = [0, 9.17, 0.735];
/** raiz do boneco para a cabeça dele cair em `alvo` */
const raizDe = (d: Def, p: Pose, alvo: V3, ry: number, k: number): V3 => { const j = solve(d, p, { pos: [0, 0, 0], ry, k }); return sub3(alvo, noMundo(j, j.head)); };

// ---------------- 17.9: «toc, toc»: obrigado ----------------
const corteT = () => desenho("corte-parede", 1, 14, 150, (g) => { const x = X(g); for (let i = 0; i < 10; i++) { const y = -7 + i * 1.4; x.save(); x.beginPath(); x.rect(-0.5, y, 1, 1.4); x.clip(); x.fillStyle = i % 2 ? "#e0a565" : "#cf9050"; x.fillRect(-0.5, y, 1, 1.4); x.strokeStyle = "rgba(120,62,24,0.5)"; x.lineWidth = 0.026; for (let k = 1; k < 9; k++) { x.beginPath(); x.ellipse(rnd(i * 3) * 0.6 - 0.3, y + 1.5, 0.13 * k, 0.2 * k, 0, 0, 7); x.stroke(); } x.restore(); x.strokeStyle = "#5e3315"; x.lineWidth = 0.05; x.beginPath(); x.moveTo(-0.5, y); x.lineTo(0.5, y); x.stroke(); } });
const fundoT = () => desenho("tabua-dentro", 14, 12, 100, (g) => { const x = X(g); x.fillStyle = "#9a5a38"; x.fillRect(-7, -6, 14, 12); for (let i = 0; i < 12; i++) { const a = -7 + i * 1.2; x.fillStyle = ["#a7643c", "#95553a", "#b06d42"][i % 3]; x.fillRect(a + 0.03, -6, 1.14, 12); x.strokeStyle = "rgba(70,28,30,0.4)"; x.lineWidth = 0.03; for (let k = 0; k < 4; k++) { const b = a + 0.2 + 0.25 * k; x.beginPath(); x.moveTo(b, -6); x.bezierCurveTo(b + 0.14, -2, b - 0.12, 2, b + 0.05, 6); x.stroke(); } x.fillStyle = "#4a2430"; for (const y of [-5.5, -1.8, 1.8, 5.5]) { x.beginPath(); x.arc(a + 0.6, y, 0.05, 0, 7); x.fill(); } } });
const p179 = (c: Ctx): Saida => {
  const { t, tt } = c, b1 = 0.98, b2 = 1.24, cam: Cam = { p: [0, 2.2, 14], l: [0, 1.98, 0], fov: 34 }, KG = 6.4;
  const base = P0(F.desconfia), raiz = raizDe(GIL8, base, [-5.9, 2.35, -4], 1.0, KG), bate = (u: number) => win(u, b1 - 0.02, b1 + 0.05, 0.06) + win(u, b2 - 0.02, b2 + 0.05, 0.06);
  const gil: AT = (u) => ({ w: { pos: add3(raiz, [-0.5, -2.4, 0], ease("io", cl((u - 1.62) / 0.5))), ry: 1.0, k: KG, w1: [[mix(-2.55, -1.62, bate(u)), -0.55 + 0.3 * bate(u), -4.2], sm(0.7, 0.92, u) * (1 - sm(1.5, 1.7, u))] }, p: seq(u, [
    [0, [F.desconfia, { np: -0.06, mc: -0.3, o0: 0.6, o1: 0.6 }]], [0.14, { np: 0.24 }, 0.12], [0.28, { np: -0.05 }, 0.12], [0.42, [F.neutro, { np: 0.24, o0: 0.1, o1: 0.1, fe: 1, blush: 0.4 }], 0.12], [0.56, { np: 0 }, 0.14],
    [0.68, [F.desconfia, { ny: -0.75, gx: -0.4, o0: 0.75, o1: 0.75, h1: "punho", m1: M.peito }], 0.14],
    [b1 - 0.1, [F.fofo, { ny: 0.05, gx: 0.6, gy: -0.1, blush: 0.5, o0: 0.7, o1: 0.7 }], 0.1], [1.6, [F.fofo, { ny: -0.1, np: 0.12, gy: -0.6, h1: "aberta" }], 0.16],
  ]) });
  const pousa = b1 + 0.34, heroi: AT = (u) => ({ w: W(2.9, 6, -1.15), p: seq(u, [
    [0, [F.sagaz, { ...both(M.quadril, "punho"), np: -0.1, gx: -0.3 }]], [0.42, [F.alegre, { m1: M.aceno, h1: "joia" }], 0.12], [b1 + 0.02, [F.espanto, { np: -0.3, gy: 0.9, ...both([0.4, -0.5, 0.3], "aberta") }], 0.1],
    [pousa, [F.dor, { np: 0.2, sh: 0.6, sq: -0.08, gy: 0 }], 0.06], [pousa + 0.18, [F.alegre, { np: 0, sh: 0, sq: 0 }], 0.12],
    [1.66, [F.fofo, { pit: 0.35, cp: 0.55, np: 0.5, m1: [-0.45, -0.5, 0.5], m0: [0.75, 0.05, -0.45], h0: "aberta", h1: "aberta", o0: 0.06, o1: 0.06, fe: 1, f1: [0.02, 0, 0.16], ag: 0.12 }], 0.18],
    [2.0, [F.gargalha, { pit: 0, cp: -0.08, np: -0.12, m0: M.lado, m1: M.peito, ag: 0.04 }], 0.14],
  ]) });
  const pilha = tt > pousa ? <>{espalha(9, (i) => <TM key={i} geo={GEO.sph} c={i % 3 ? "#ffcf4a" : "#fff0a8"} p={[0.3 * (rnd(i) - 0.5), 0.5 + 0.03 * rnd(i * 5), 0.26 * (rnd(i * 3) - 0.5)]} s={0.05 + 0.04 * rnd(i * 7)} ol={0.6} />)}</> : null;
  const cai = (b: number, s: number) => espalha(11, (i) => { const u = (tt - b - 0.02 - 0.05 * rnd(i + s)) / 0.33, x = 2.9 + 1.0 * (rnd(i * 3 + s) - 0.5), pt = Math.abs(x - 2.9) < 0.3; if (u < 0 || u > (pt ? 1 : 1.35)) return null; return <TM key={`${s}${i}`} geo={GEO.sph} c={i % 3 ? "#ffcf4a" : "#fff0a8"} p={[x, mix(5.1, 1.5, u * u), 6 + 0.5 * (rnd(i * 7 + s) - 0.5)]} s={[0.07, 0.07 + 0.05 * u, 0.07]} ol={0.6} />; });
  const treme = 0.05 * (Math.exp(-Math.max(0, tt - b1) * 20) * (tt > b1 ? 1 : 0) + Math.exp(-Math.max(0, tt - b2) * 20) * (tt > b2 ? 1 : 0)) * Math.sin(tt * 90);
  return S(cam, <><Ceu t={t} />{([[-15, 6.4, -30, 2.2], [-9, 1.2, -34, 1.7], [-20, 0.2, -30, 2.4]] as const).map(([x, y, z, s], i) => <Nuvem key={i} p={[x + 0.12 * tt, y, z]} s={s} n={i} />)}<group position={[-12, -13.5, -22]}><Arvore p={[0, 0, 0]} s={3} n={1} t={t} /><Arvore p={[7.5, -1, 2]} s={2.6} n={3} t={t} /></group>
    <Bandeirinhas a={[-0.9, 7.1, -2]} b={[-15, 4.6, -10]} n={13} s={1.15} t={t} cai={0.1} />
    <Gil c={c} at={gil} cam={cam.p} q={1536} seed={5} cab={{ tufos: [0.3 + 0.2 * bate(tt), 0.2], sobe: kf(tt, [[0.36, 0], [0.5, 0.75, "back"], [0.66, 0.7], [0.74, -0.1], [b1 - 0.08, 0], [b1 + 0.1, 0.8, "back"]]) }} />
    <group position={[treme, 0, 0]}><mesh position={[0, 2, 7.2]} material={toonM("#ffffff", "body", corteT())}><planeGeometry args={[0.62, 14]} /></mesh><Cx s={[0.6, 14, 14.2]} p={[0, 2, 0.08]} c="#b8743e" rd={0.02} /><Cx s={[0.1, 14, 14.2]} p={[-0.35, 2, 0.1]} c="#fff0c9" rd={0.02} />
      <mesh position={[0, 2.28, 7.22]}><planeGeometry args={[0.64, 0.24]} /><meshBasicMaterial color="#ffd873" /></mesh><Halo p={[-0.6, 2.3, 5]} s={1.1} c="#ffd873" op={0.55} cam={cam.p} /></group>
    <mesh position={[7.6, 3, -6]} material={toonM("#ffffff", "soft", fundoT())} receiveShadow><planeGeometry args={[15.2, 13]} /></mesh><Cx s={[13.4, 0.5, 13]} p={[6.8, -0.25, 1]} c="#c88a4e" rd={0.04} />
    <Roda p={[5.6, 5.5, -4.6]} s={2.7} n={14} giro={0.1 * tt} /><Roda p={[9.6, 2.5, -4.9]} s={2.25} n={12} giro={-0.12 * tt} c="#ff8a63" cE="#d9573f" /><Roda p={[2.2, 1.2, -5]} s={1.5} n={10} giro={-0.18 * tt} c="#d99a3a" /><Facho a={[9.5, 8.5, 1]} b={[3.2, 0, 4.5]} r={1.5} op={0.3} c="#ffe39a" livre />
    <Ciscos p={[5, 2.6, 4]} s={[7, 5, 4]} t={t} n={34} k={0.045} c="#ffe08a" />{cai(b1, 1)}{cai(b2, 40)}<Poeira p={[2.9, 1.5, 6]} t={tt - pousa} s={0.3} n={9} c="#ffe08a" dur={0.4} />
    <V c={c} at={heroi} d={HEROI} cam={cam.p} q={1024} seed={2} cabeca={pilha} />
    <Estalo p={[-1.05, -0.2, -3]} t={tt - b1} s={1.1} cam={cam.p} dur={0.16} /><Estalo p={[-1.05, -0.2, -3]} t={tt - b2} s={1.1} cam={cam.p} dur={0.16} /></>,
    { luz: dia([0, 2, 0], 9.5, { dir: [-0.3, 0.75, 0.8], far: 90 }), foco: [2, 2, 3], faixa: 14, boke: 0.6, ao: 0.22 });
};

// ---------------- 17.10: os ponteiros se encontram ----------------
const SN: V3 = [0, 5.5, -4.2], SS = 4.4, B0: V3 = [0, 0, -2.6];
const invis = <meshBasicMaterial colorWrite={false} depthWrite={false} />;
/** sombra dos dois ponteiros no chão, girando em volta de `piv`; `a` = meia abertura (0 = juntos, em cima dele) */
const SombraPonteiros: React.FC<{ a: number; dir: V3; piv?: V3 }> = ({ a, dir, piv = [0, 0, 1.4] }) => { const q = add3(piv, dir, 3.6 / dir[1]); return <>{[[1, 1.15, 5.4], [-1, 0.8, 7]].map(([s, w, L], i) => <group key={i} position={q} rotation={[0, s * a, 0]}><mesh position={[0, 0, -L / 2]} castShadow><boxGeometry args={[w, 0.05, L]} />{invis}</mesh><mesh position={[0, 0, -L]} rotation={[0, PI / 4, 0]} castShadow><boxGeometry args={[w * 1.15, 0.05, w * 1.15]} />{invis}</mesh></group>)}</>; };
const p1710 = (c: Ctx): Saida => {
  const { t, tt } = c, tac = 0.2, olha = 0.4, nao = 0.7, v = ease("io", cl((tt - olha) / 0.34)), dir: V3 = [0, 0.85, 0.6], cam: Cam = { p: mix3([0, 0.8, 1.5], [0, 0.42, 3.5], v), l: mix3([0, 0.98, -2.6], [0, 2.35, -3.6], v), fov: 42 };
  const at: AT = (u) => ({ w: { pos: B0, ry: 0 }, p: seq(u, [
    [0, [F.sagaz, { ...both(M.quadril, "punho"), np: -0.1, blush: 0.4 }]], [tac + 0.03, [F.espanto, { np: 0, sh: 0.4, gx: 0, gy: 0.2, mo: 0.12 }], 0.08],
    [olha, [F.susto, { np: -0.42, gy: 1, ...both(M.baixo, "aberta"), sh: 0.1, mo: 0.2, mw: 0.08, shk: 0 }], 0.16],
    [nao, [F.triste, { np: -0.4, gy: 1, mo: 0.1, mw: 0.2, a0: 0.9, a1: 0.9, sweat: 1, sh: 0.6, tu: 0.8, ag: 0.14 }], 0.1],
  ]) });
  return S(cam, <><Interior17 t={t} giro={8} h={12} m={0} sem="CE" /><SombraPonteiros a={kf(tt, [[0, 0.62], [tac, 0, "in"], [tac + 0.06, 0.03], [tac + 0.12, 0]])} dir={dir} />
    <Sino p={SN} s={SS} a={0} /><Ciscos p={[0, 2.2, -1.6]} s={[7, 4.6, 3]} t={Math.min(t, 603.45 + tac)} n={60} k={0.04} c="#ffe08a" op={0.95} /><V c={c} at={at} d={HEROI} cam={cam.p} q={1152} seed={8} vida={0.4} /></>,
    { luz: ouro([0, 1.2, -2.6], 6, { dir, amb: 1.2, i: 2.7 }), nevoa: NEV17, foco: [0, 1.4, -2.6], faixa: 6, boke: 1.1, ao: 0.2, tremor: tremor(tt, [[tac, 0.01]]) });
};

// ---------------- 17.11: doze batidas, doze poses ----------------
const cam1711: Cam = { p: [0.8, 1.0, 1.7], l: [0.8, 1.75, -4.2], fov: 44 }, BT = 0.257, PIVO: V3 = [3.55, 5.2, -4.1], CABO = 2.95;
const cabMart = (a: number): V3 => [PIVO[0] + CABO * Math.sin(a), PIVO[1] - CABO * Math.cos(a), PIVO[2]], BATE = -0.42, VOLTA = 0.2;
/** martelo do sino: `a` = ângulo a partir de pendurado (− = para o sino) */
const MarteloSino: React.FC<{ a: number }> = ({ a }) => (<group position={PIVO} rotation={[0, 0, a]}><Cx s={[0.5, 0.5, 0.7]} p={[0, 0.05, 0]} c="#8a5636" rd={0.08} /><TM geo={GEO.cyl} c="#c7cbe0" p={[0, 0, 0.42]} r={[PI / 2, 0, 0]} s={[0.24, 0.12, 0.24]} /><Seg a={[0, 0, 0]} b={[0, -CABO, 0]} r={0.1} c="#d9dcea" />
  <group position={[0, -CABO, 0]} rotation={[0, 0, 0.42]}><TM geo={GEO.cyl} c="#5b5f8a" r={[0, 0, PI / 2]} s={[0.86, 1.15, 0.86]} />{[-1, 1].map((k) => <TM key={k} geo={GEO.cyl} c="#ffb52e" p={[k * 0.56, 0, 0]} r={[0, 0, PI / 2]} s={[0.98, 0.14, 0.98]} />)}<TM geo={GEO.sph} c="#ffb52e" p={[0, 0, 0.42]} s={0.2} /></group></group>);
const marteloEm = (x: number) => { const u = cl(x / BT); return BATE + (VOLTA - BATE) * Math.pow(Math.sin(PI * u), 0.75); };
const OURO: Def = { ...HEROI, id: "heroi-ouro", ink: "#5a2c10", skin: "#ffcf4a", top: "#f2ab33", topD: "#b8701c", legs: "#d98f28", shoe: "#ffd96b", shoeD: "#b8701c", cord: "#ffe9a0", hairC: "#ffdf7a", hairD: "#fff3c0", face: { ...HEROI.face, ink: "#5a2c10", mouth: "#8a4a14", plaster: false } };
type Quadro = { p: PoseP[]; pos: V3; ry?: number; copias?: number[]; d?: Def; chapa?: number; choque?: number; tonto?: boolean; trofeu?: boolean };
const rijo: PoseP = { m0: [0.12, -0.98, 0.02], m1: [0.12, -0.98, 0.02], h0: "aberta", h1: "aberta", f0: [-0.02, 0, 0], f1: [-0.02, 0, 0], ag: 0, t0: 0.05, t1: 0.05 };
/** as doze, uma por batida; `x` = tempo desde a batida, `m` = onde está a cabeça do martelo */
const DOZE: ((x: number, m: V3) => Quadro)[] = [
  (x) => ({ pos: [-0.1, 1.27 - 0.3 * ease("in", x / BT), -2.05], chapa: 0.26, p: [F.susto, { ...both([0.86, 0.52, 0], "aberta"), f0: [0.5, 0.26, 0], f1: [0.5, 0.3, 0], fz: 0.24, mw: 0.34, mo: 0.3, te: 0.8, shk: 1 }] }),
  (x) => ({ pos: [-0.2, 0.82 + 0.1 * Math.sin(x * 20), -2.6], p: [F.grito, { fz: PI + 0.24 * Math.sin(x * 22), ...both([0.4, 0.9, 0.1], "aberta"), f0: [0.08, 0.02, 0.05], f1: [0.1, 0.3, 0.2], o0: 0.05, o1: 0.05, fe: -1 }] }),
  (x, m) => ({ pos: [m[0] - 0.02, m[1] + 0.04, m[2] + 0.42], ry: -0.25, p: [F.gargalha, { fz: 0.2 * Math.cos((x / BT) * PI), m0: [0.42, 0.86, 0.1], m1: [0.3, 0.5, 0.1], h0: "aberta", h1: "punho", f0: [0.08, 0.2 + 0.14 * Math.sin(x * 26), 0.62], f1: [0.08, 0.2 - 0.14 * Math.sin(x * 26), 0.62] }] }),
  () => ({ pos: [-0.2, 0, -2.6], copias: [-0.36, 0.36], p: [rijo, F.vesgo, { mv: 1, mw: 0.3, mo: 0.06, cv: 1 }] }),
  () => ({ pos: [-0.2, 0, -2.6], copias: [-0.86, 0, 0.86], p: [rijo, F.furia, { mw: 0.36, mo: 0.24, te: 1, ...both([0.5, -0.76, 0.1], "punho") }] }),
  (x) => ({ pos: [-0.75, 0.12 * Math.abs(Math.sin(x * 14)), -2.45], ry: 0.3, tonto: true, p: [F.tonto, { ag: 0.8, f0: [0.2, 0.02, 0.8], f1: [0.2, 0.02, 0.8], ...both([0.42, -0.62, 0.1], "aberta"), nr: 0.3, li: 0.9, mo: 0.3 }] }),
  () => ({ pos: [0.1, 0.34, -2.5], choque: 1, p: [F.susto, { ...both([0.9, 0.42, 0], "aberta"), f0: [0.34, 0.12, 0], f1: [0.34, 0.12, 0], shk: 1, mo: 0.6, mw: 0.12, tu: 0.2 }] }),
  (x) => ({ pos: [-0.2, 0.2, -2.6], d: OURO, trofeu: true, p: [F.neutro, { m0: [0.42, 0.9, 0.02], m1: M.quadril, h0: "punho", h1: "punho", cr: 0.05 * Math.sin(x * 50), f0: [0.02, 0, 0], f1: [0.02, 0, 0], ag: 0, mw: 0.16, mo: 0, mc: 0.2, b0: 0.7, b1: 0.7 }] }),
  (x) => ({ pos: [0.3, 0, -2.4], p: [F.murcha, { sq: -0.42 + 0.12 * Math.sin(x * 40), ag: 0.7, ...both([0.86, -0.3, 0.1], "aberta"), f0: [0.3, 0, 0], f1: [0.3, 0, 0], k0: 0.9, k1: 0.9, puff: 1, o0: 0.4, o1: 0.4 }] }),
  (x) => ({ pos: [-0.2, 0.02, -2.4], p: [F.forca, { sq: 0.46 + 0.08 * Math.sin(x * 40), ...both([0.12, 1.0, 0.02], "punho"), f0: [-0.02, 0, 0], f1: [-0.02, 0, 0], p0: 0.7, p1: 0.7 }] }),
  (x) => ({ pos: [-0.35, 2.12, -3.3], p: [F.dormindo, { ...both(M.alto), f0: [0.14, 0.12 + 0.1 * Math.cos(x * 40), 0.34 * Math.sin(x * 40)], f1: [0.14, 0.12 - 0.1 * Math.cos(x * 40), -0.34 * Math.sin(x * 40)] }] }),
  () => ({ pos: [0, 0, -2.5], p: [rijo, F.neutro, { mw: 0.2, mo: 0, mc: 0, b0: 0.9, b1: 0.9 }] }),
];
const cena1711 = (c: Ctx, nos: React.ReactNode, a: number, balanca: number, o: Partial<Saida> = {}): Saida => S(cam1711, <>{nos}<Sino p={SN} s={SS} a={balanca} /><MarteloSino a={a} /></>, { luz: ouro([0.2, 2, -3], 7), nevoa: NEV17, foco: [0, 1.1, -2.6], faixa: 7, boke: 1.1, ao: 0.2, ...o });
const p1711a = (c: Ctx): Saida => {
  const { t, tt } = c, a = kf(tt, [[0, 0.3], [0.2, VOLTA + 0.3, "io"], [0.26, VOLTA + 0.34], [0.43, BATE, "in"]]);
  const at: AT = (u) => ({ w: { pos: B0, ry: 0 }, p: seq(u, [[0, [F.espanto, { np: -0.24, ny: 0.55, gx: 0.8, gy: 0.7, sh: 0.4, ...both([0.4, -0.5, 0.3], "aberta") }]], [0.16, [F.panico, { np: 0, ny: 0.3, ...both([0.3, 0.74, 0.1], "aberta"), ag: 0.3, sh: 0.8, gy: 0.4 }], 0.1], [0.32, [{ o0: 0.03, o1: 0.03, mw: 0.3, mo: 0.2, te: 1, ag: 0.42, a0: -0.5, a1: -0.5 }], 0.08]]) });
  return cena1711(c, <><Interior17 t={t} giro={8} h={12} m={0} sem="CE" /><Ciscos p={[0.5, 2.6, -1.6]} s={[9, 5, 3]} t={604.0} n={60} k={0.04} c="#ffe08a" op={0.95} /><V c={c} at={at} d={HEROI} cam={cam1711.p} q={1024} seed={3} vida={0.3} /></>, a, 0);
};
const p1711b = (c: Ctx): Saida => {
  const { t, tt } = c, i = Math.min(11, Math.floor((tt + 1e-4) / BT)), x = tt - i * BT, ult = i === 11, a = ult ? kf(x, [[0, BATE], [0.2, 0.36, "out"], [0.34, 0.3]]) : marteloEm(x), m = cabMart(a), q = DOZE[i](x, m), f = Math.round(tt * 25), im = (i === 0 && x < 0.13) || (ult && x < 0.15);
  const mola = Math.exp(-x * 15) * Math.cos(x * 62), vib = q.copias ? (f % 2 ? 0.05 : -0.05) : ult && x < 0.14 ? (f % 2 ? 0.03 : -0.03) : 0, base = P0(...q.p), pose = { ...base, sq: base.sq + 0.16 * mola * (q.chapa ? 0.3 : 1), tu: (q.p.some((o) => o.tu !== undefined) ? base.tu : 0) + kf(x, [[0, -1.5], [0.07, -1.5], [0.12, 1.3, "out"], [0.19, -0.2], [0.24, 0]]) } as Pose;
  const um = (dx: number, k: number) => <V key={`${i}${k}`} c={c} at={() => ({ p: pose, w: { pos: add3(q.pos, [dx + vib, 0, 0]), ry: q.ry ?? 0 } as World })} d={q.d ?? HEROI} cam={cam1711.p} q={q.copias ? 768 : 1024} seed={i} vida={0} semMola choque={q.choque ?? 0} cabeca={ult ? <OlhosSino a={0.6 * Math.sin(x * 26) * Math.exp(-x * 2.2)} s={1.12} /> : undefined} />;
  const ele = q.copias ? q.copias.map(um) : um(0, 0);
  return cena1711(c, <>{im ? <Impacto k={ult ? "sol" : "quente"} at={[0.8, 2.03, -6.4]} cam={cam1711.p} fov={cam1711.fov} t={t} d={0.01} /> : <Interior17 t={t} giro={8} h={12} m={0} sem="CE" />}
    {q.chapa ? <group position={[0, 0, q.pos[2]]} scale={[1.12, 1.08, q.chapa]}><group position={[0, 0, -q.pos[2]]}>{ele}</group></group> : ele}
    {q.trofeu ? <><Cx s={[0.86, 0.12, 0.7]} p={[q.pos[0], 0.06, q.pos[2]]} c="#8a4a2a" rd={0.05} /><Cx s={[0.62, 0.1, 0.5]} p={[q.pos[0], 0.16, q.pos[2]]} c="#a65c30" rd={0.04} /></> : null}
    {q.tonto ? <Estrelas p={[q.pos[0], 1.3, q.pos[2]]} t={t} s={0.26} cam={cam1711.p} n={4} r={0.5} gira /> : null}
    <Estalo p={[1.95, 2.9, -3.3]} t={x} s={1.5} cam={cam1711.p} dur={0.13} tras /><Onda p={[0, 2.6, -6.6]} t={x} r={5.2} c="#fff2c0" /></>, a, 0.17 * Math.exp(-x * 5) * Math.sin(x * 34 + 1.2), { tremor: tremor(x, [[0, ult || i === 0 ? 0.03 : 0.016]]), ...(im ? { nevoa: undefined } : {}) });
};

// ---------------- 17.12: a praça inteira, e ninguém vê ----------------
const Chapeu: React.FC<{ p: V3; r: V3; c: string; s?: number }> = ({ p, r, c, s = 0.17 }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c={c} s={[2.1, 0.1, 2.1]} /><TM geo={GEO.cyl} c={c} p={[0, 0.42, 0]} s={[1.2, 0.8, 1.2]} /><TM geo={GEO.cyl} c="#ffffff" p={[0, 0.17, 0]} s={[1.25, 0.2, 1.25]} noOl /></group>;
const Chapeus: React.FC<{ t: number; z0?: number; z1?: number; n?: number }> = ({ t, z0 = 7, z1 = 17, n = 14 }) => <>{espalha(n, (i) => { const u = (t * 0.75 + rnd(i * 3)) % 1, h = 1.5 + 4 * u * (1 - u) * (2.2 + 1.8 * rnd(i)); return <Chapeu key={i} p={[mix(-8, 8, rnd(i * 7)), h, mix(z0, z1, rnd(i * 11))]} r={[t * 5 + i, i, 0.4 * Math.sin(t * 6 + i)]} c={["#e63b2e", "#2f73e0", "#ffd23f", "#8a5636", "#5fd06a"][i % 5]} />; })}</>;
const G12 = grade(-8.5, 8.5, 8.5, 19, 1.75), L12 = grade(-13, 13, 20, 34, 1.25, undefined, 300), LADO = [...grade(-14, -9.5, 7, 20, 1.3, undefined, 600), ...grade(9.5, 14, 7, 20, 1.3, undefined, 800)];
const Festa: React.FC<{ t: number; cam: V3; olha?: [number, number]; semPerto?: boolean }> = ({ t, cam, olha = [0, 0], semPerto }) => (<>{semPerto ? null : <Povo t={t} cam={cam} g={G12} modo="palma" olha={olha} q={160} />}<PovoLonge t={t} g={L12} olha={olha} /><PovoLonge t={t + 0.2} g={LADO} olha={olha} /></>);
const artista = (u: number): Pose => seq(u, [
  [0, [F.gargalha, { ...both([0.7, 0.6, 0.1], "aberta"), np: -0.1 }]],
  [0.2, [F.fofo, { yaw: 0.9, cp: 0.6, pit: 0.25, np: 0.35, m1: [-0.4, -0.5, 0.5], m0: [0.8, 0.12, -0.4], o0: 0.05, o1: 0.05, fe: 1 }], 0.16],
  [0.52, [F.gargalha, { yaw: 0, cp: 0, pit: 0, np: -0.1, ...both([0.7, 0.6, 0.1]) }], 0.12],
  [0.68, [F.fofo, { yaw: -0.9, cp: 0.6, pit: 0.25, np: 0.35, m0: [-0.4, -0.5, 0.5], m1: [0.8, 0.12, -0.4], o0: 0.05, o1: 0.05, fe: 1 }], 0.16],
  [1.0, [F.alegre, { yaw: -0.7, cp: 0, pit: 0, np: 0, m0: [-0.36, 0.42, 0.6], m1: M.quadril, h0: "aberta", mo: 0.04, mw: 0.06, o0: 0.05, o1: 0.05, fe: 1 }], 0.14],
  [1.2, [F.gargalha, { yaw: -0.5, m0: [0.75, 0.45, 0.6], blush: 0.6 }], 0.12],
]);
const p1712a = (c: Ctx): Saida => {
  const { t, tt } = c, v = ease("io", tt / 1.39), cam: Cam = { p: add3(H12, [mix(0.03, 0.036, v), mix(0.03, 0.034, v), mix(-0.062, -0.07, v)]), l: add3(H12, [-0.012, 0.004, 0.012]), fov: 44, near: 0.004 };
  return S(cam, <><Rua c={c} h={12} m={0} /><Enfeite t={t} cam={cam.p} portao={false} faixa={false} baloes={false} /><Festa t={t} cam={cam.p} /><Chapeus t={t} />
    <Confete c={[0, 6, 10]} s={[18, 9, 14]} t={t} n={120} k={0.13} /><Confete c={add3(H12, [-0.08, 0.02, 0.22])} s={[0.5, 0.4, 0.3]} t={t} n={9} k={0.03} v={0.25} />
    <V c={c} at={(u) => ({ p: artista(u), w: { pos: H12, ry: 0, k: MINI } })} d={HEROI} cam={cam.p} q={1024} seed={9} /></>,
    { luz: dia(H12, 0.35, { far: 40, dir: [-0.45, 0.85, 0.5] }), foco: add3(H12, [0, 0.012, 0]), faixa: 0.12, boke: 0.42, ao: 0.008 });
};
/** papel picado visto por quem tem 2 cm: um lençol. `alto` = altura enquanto cai, `cobre` 0..1, em unidades do herói */
const Lencol: React.FC<{ alto: number; cobre: number; c?: string }> = ({ alto, cobre, c = "#ffd23f" }) => { const g = React.useMemo(() => { const g = new THREE.PlaneGeometry(2.7, 1.9, 46, 34); g.rotateX(-PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), s = Math.hypot(x, z), an = Math.atan2(z, x), R = 0.36, q = s / R, dobra = 0.07 * Math.sin(an * 6 + 0.6) * cl((s - 0.4) * 2.4); let h = 0, y = 0; if (q < PI / 2) { h = R * Math.sin(q); y = 1.02 + R * Math.cos(q) + 0.26 * Math.exp(-((s / 0.13) ** 2)); } else { const f = s - (R * PI) / 2, chao = 1.0 / 0.95; h = R + Math.min(f, chao) * 0.3 + Math.max(0, f - chao); y = Math.max(0.03, 1.02 - f * 0.95); } h += dobra; p.setXYZ(i, mix(x, h * Math.cos(an), cobre), mix(alto + 0.16 * Math.sin(x * 2.4 + 1), y, cobre), mix(z, h * Math.sin(an), cobre)); } g.computeVertexNormals(); return g; }, [alto, cobre]); return <mesh geometry={g} material={toonM(c, "soft", undefined, { side: THREE.DoubleSide })} castShadow receiveShadow />; };
const p1712b = (c: Ctx): Saida => {
  const { t, tt } = c, vai = 0.3, chega = 0.6, cobre = 0.62, sai = 0.8, ombro = 0.96, v = ease("io", cl((tt - vai) / (chega - vai))), A: V3 = [0.7, 1.72, 19.5], Z: V3 = add3(H12, [0.012, 0.02, 0.088]), alvo = add3(H12, [0, 0.0105, 0]), d = Math.pow(0.0047, v), cam: Cam = { p: mix3(Z, add3(alvo, sub3(A, alvo), d), cl((1 - v) * 1.4 + d)), l: mix3([0, 5.6, 0.6], alvo, ease("out", cl(v * 1.6))), fov: mix(40, 34, v) };
  const at: AT = (u) => ({ w: { pos: H12, ry: 0.08, k: MINI }, p: u < cobre ? artista(0.6 + u) : seq(u - cobre, [[0, [F.dormindo, rijo, { tu: 0 }]], [sai - cobre, [F.espanto, { np: -0.04, gx: 0.2, gy: 0.3, mo: 0.16, mw: 0.08, ...both([0.3, -0.7, 0.2], "solta") }], 0.08], [ombro - cobre, [F.sorriso, B.encolhe, { nr: 0.14, mc: 0.7, a0: 0.35, a1: 0.35, gx: 0, gy: 0 }], 0.12]]) });
  const cai = cl((tt - 0.44) / (cobre - 0.44)), co = sm(cobre - 0.05, cobre + 0.05, tt), es = ease("io", cl((tt - sai + 0.08) / 0.16));
  return S(cam, <><Rua c={c} h={12} m={0} /><Enfeite t={t} cam={cam.p} /><Festa t={t} cam={cam.p} semPerto={v > 0.6} />{v < 0.6 ? <Chapeus t={t} z0={6} z1={15} /> : null}<Confete c={[0, 5, 9]} s={[14, 9, 12]} t={t} n={110} k={0.12} />
    <V c={c} at={at} d={HEROI} cam={cam.p} q={1152} seed={14} />
    {tt > 0.44 ? <group position={H12} scale={MINI / 0.56}><group position={[0, -0.2 * es, -0.62 * es]} rotation={[-0.5 * es, 0, 0]}><Lencol alto={mix(5, 1.5, cai)} cobre={co} /></group></group> : null}</>,
    { luz: dia(v > 0.5 ? H12 : [0, 4, 8], v > 0.5 ? 0.3 : 14, { far: v > 0.5 ? 40 : 90 }), ao: v > 0.5 ? 0.008 : 0.4, ...(v > 0.5 ? { foco: alvo, faixa: 0.08, boke: 1 } : { faixa: 30, boke: 0.4 }) });
};

// ---------------- 17.13: uma lágrima só ----------------
export const GILSEM: Def = { ...GIL8, id: "gil8-sem", glasses: undefined };
/** os óculos dele soltos (unidades da cabeça): origem na ponte */
export const OculosGil: React.FC = () => (<>{[-1, 1].map((s) => <group key={s} position={[s * 0.158, 0, 0]} rotation={[0, s * 0.2, 0]}><TM geo={GEO.torF} c="#4a3a6a" s={[0.255, 0.255, 0.42]} noOl /><mesh geometry={GEO.sphL} material={toonM("#cfe4ff", "skin", undefined, { op: 0.16 })} scale={[0.25, 0.25, 0.03]} renderOrder={6} /><mesh position={[-0.05, 0.03, 0.022]} rotation={[0, 0, 0.5]} material={toonM("#ffffff", "skin", undefined, { op: 0.5 })} renderOrder={7}><planeGeometry args={[0.03, 0.13]} /></mesh><Seg a={[s * 0.13, 0.02, 0]} b={[s * 0.2, 0.03, -0.42]} r={0.012} c="#4a3a6a" noOl /></group>)}<Seg a={[-0.035, 0.03, 0.01]} b={[0.035, 0.03, 0.01]} r={0.014} c="#4a3a6a" noOl /></>);
/** fita larga (gravata) de `a` a `b` por dois pontos de controle, virada para a câmera */
const Fita: React.FC<{ a: V3; c1: V3; c2: V3; b: V3; w0: number; w1: number; cor: string; lado: V3 }> = ({ a, c1, c2, b, w0, w1, cor, lado }) => { const g = React.useMemo(() => { const n = 20, P: number[] = [], I: number[] = [], cu = new THREE.CubicBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3(...c1), new THREE.Vector3(...c2), new THREE.Vector3(...b)); for (let i = 0; i <= n; i++) { const u = i / n, p = cu.getPoint(u), tg = cu.getTangent(u), l = new THREE.Vector3(...lado).cross(tg).normalize(), w = u > 0.9 ? mix(w1, 0.004, (u - 0.9) / 0.1) : mix(w0, w1, u); for (const s of [-1, 1]) P.push(p.x + (l.x * s * w) / 2, p.y + (l.y * s * w) / 2, p.z + (l.z * s * w) / 2); if (i < n) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }, [a, b, c1, c2, w0, w1, lado]); return <><mesh geometry={g} material={toonM(cor, "soft", undefined, { side: THREE.DoubleSide })} castShadow /></>; };
const G13 = grade(-9, 9, 15.5, 24, 1.6, (x, z) => Math.abs(x) > 0.5 || z > 18);
const p1713 = (c: Ctx): Saida => {
  const { t, tt } = c, pega = 0.16, tira = 0.3, seca = 0.52, volta = 1.0, pousa = 1.26, chora = 1.34, cam: Cam = { p: [0.06, 1.66, 10.22 + 0.06 * tt], l: [-0.06, 1.5, 12], fov: 34 };
  const w: World = W(0, 12, PI - 0.12), esfrega = win(tt, seca, volta - 0.1, 0.06) * Math.sin(tt * 26);
  const pose = (u: number) => seq(u, [
    [0, [F.esperanca, { np: -0.16, gy: 0.6, mo: 0, b0: 0.5, b1: 0.5, ...both(M.baixo) }]],
    [pega, [F.nervoso, { np: -0.02, gy: 0.1, m1: [-0.1, 0.62, 0.5], h1: "pinca", mo: 0 }], 0.12],
    [tira + 0.14, [F.triste, { np: 0.12, gy: -0.3, m1: [0.52, -0.02, 0.6], m0: [-0.12, 0.5, 0.56], h0: "pinca", o0: 0.3, a0: 0.6, a1: 0.6, mo: 0 }], 0.14],
    [seca, [{ nr: -0.12, o0: 0.05, o1: 0.62, gx: 0.3 }], 0.1],
    [volta, [F.neutro, { np: 0, nr: 0, m1: [-0.1, 0.62, 0.5], m0: M.peito, h0: "solta", a0: 0.4, a1: 0.4, o0: 0.7, o1: 0.7 }], 0.12],
    [volta + 0.2, [{ m1: M.baixo, h1: "solta", m0: M.baixo }], 0.14],
    [pousa + 0.04, [F.desconfia, { ny: 0.3, gx: 0.9, gy: -0.2, sh: 0.15 }], 0.08],
    [pousa + 0.3, [F.esperanca, { ny: 0.04, gx: 0, gy: 0.4, np: -0.08, mo: 0, a0: 0.75, a1: 0.75, blush: 0.5, tears: 0.25 }], 0.14],
  ]), p = pose(tt), j = solve(GILSEM, p, w);
  const rosto = naCabeca(GILSEM, j, [0, -0.04, 0.512]), mao = noMundo(j, j.wri[1]), solto = ease("io", cl((tt - tira) / 0.16)) * (1 - ease("io", cl((tt - volta + 0.02) / 0.16))), torto = sm(volta, volta + 0.12, tt), qo = j.qh.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.7 * solto, -0.5 * solto, 0.18 * torto + 0.5 * solto)));
  const olho = naCabeca(GILSEM, j, [-0.17 + 0.015 * esfrega, -0.05 + 0.02 * esfrega, 0.5]), gola = noPeito(j, [0, 0.16, 0.36]).p, ua = sm(tira + 0.06, seca, tt) * (1 - sm(volta - 0.08, volta + 0.08, tt)), ponta = mix3(add3(gola, [0, -0.42, -0.1]), olho, ua), cq = cl((tt - chora) / 0.4), ombro = add3(noMundo(j, j.sho[1]), [0.01, 0.055, 0]);
  const at: AT = (u) => ({ p: pose(u), w: ua > 0.02 && Math.abs(u - tt) < 1e-6 ? { ...w, w0: [add3(olho, [0.02, -0.12, -0.06]), ua] } : w });
  return S(cam, <><Rua c={c} h={12} m={0} semAlas /><Enfeite t={t} cam={cam.p} portao={false} baloes={false} faixa={false} /><Povo t={t} cam={cam.p} g={G13} modo="palma" olha={[0, 0]} q={160} /><PovoLonge t={t} g={L12} olha={[0, 0]} /><Chapeus t={t} z0={16} z1={24} n={9} /><Confete c={[0, 2.2, 16]} s={[9, 5, 6]} t={t} n={70} k={0.1} />
    <V c={c} at={at} d={GILSEM} cam={cam.p} q={1536} seed={5} cabeca={<CabecaGil t={t} tufos={[0.2, 0.2]} sobe={kf(tt, [[seca, -0.1], [pousa + 0.3, 0], [pousa + 0.46, 0.4, "back"]])} vib={0.03 * win(tt, seca - 0.1, volta, 0.1)}>{cq > 0 && cq < 1 ? <TM geo={GEO.sph} c="#8fd4ff" mk="skin" p={[mix(0.17, 0.215, cq), mix(-0.19, -0.43, cq * cq), mix(0.475, 0.36, cq)]} s={[0.05, 0.075, 0.03]} ol={0.6} /> : null}</CabecaGil>} />
    <group position={mix3(rosto, add3(mao, [0.02, 0.09, -0.06]), solto)} quaternion={qo} scale={0.6}><OculosGil /></group>
    {ua > 0.02 ? <Fita a={gola} c1={add3(gola, [0.02, -0.34, -0.2])} c2={add3(ponta, [0.1, -0.36, -0.16])} b={ponta} w0={0.05} w1={0.1} cor="#f0862a" lado={[0, 0, -1]} /> : null}
    <Pombo p={mix3([-1.5, 2.6, 13], ombro, ease("out", cl((tt - pousa + 0.34) / 0.34)))} ry={PI - 0.3} s={0.62} t={t} seed={3} penacho={0.35} voa={1 - sm(pousa - 0.04, pousa + 0.04, tt)} cab={[kf(tt, [[pousa + 0.1, 0], [pousa + 0.2, -0.7, "back"], [pousa + 0.45, -0.7], [pousa + 0.52, 0.2]]), 0, 0.2]} /></>,
    { luz: dia([0, 1.5, 12], 2.2, { far: 60, dir: [-0.5, 0.85, -0.75] }), foco: [0, 1.5, 11.8], faixa: 1.1, boke: 1.7, ao: 0.1 });
};

// ---------------- 17.14: «Doze anos.» ----------------
const p1714 = (c: Ctx): Saida => {
  const { t, tt } = c, puxa = 0.08, cai = 0.3, quase = 0.84, torre = 1.0, guarda = 1.18, riso = 1.4, cam = camPedra(), T0: V3 = [PX + 0.2, 1.06, PZ + 0.34], w: World = W(PX, PZ, RY - 0.25, undefined, PEDRA_Y);
  const pose = (u: number) => seq(u, [
    [0, [F.nervoso, { np: 0.2, gy: -0.7, gx: 0, m1: M.quadril, h1: "punho", h0: "pinca", sh: 0.3 }]],
    [cai, [F.nervoso, { np: 0.34, gy: -0.9, h0: "aberta", sh: 0.5, sq: -0.03 }], 0.08], [cai + 0.12, [F.triste, { np: 0.3, gy: -0.85, sh: 0, sq: 0, a0: 0.5, a1: 0.5 }], 0.12],
    [quase, [{ m1: [-0.3, -0.3, 0.6], h1: "pinca", np: 0.32 }], 0.12], [torre, [F.esperanca, { np: -0.22, ny: 0.42, gx: 0.7, gy: 0.5, mo: 0, m1: [0.2, -0.5, 0.4], h1: "solta" }], 0.13],
    [guarda, [F.fofo, { np: 0.02, ny: 0.1, gx: 0, gy: 0, h0: "punho", m1: M.baixo, mo: 0 }], 0.14],
    [riso, [F.alegre, { np: -0.02, ny: -0.3, gx: -0.2, blush: 0.6, mo: 0, sh: 0.25, m0: M.barriga }], 0.12], [riso + 0.2, [{ gx: 0.7, ny: 0.1, a0: 0.5, a1: 0.5, sh: 0.45 }], 0.12],
  ]), p = pose(tt), j0 = solve(GIL8, p, w), bolso = noPeito(j0, [0.12, -0.62, 0.42]).p, volta = ease("io", cl((tt - guarda - 0.06) / 0.18));
  const alvo = tt < guarda ? kf3(tt, [[0, bolso], [puxa, bolso], [cai - 0.02, T0, "out"]]) : mix3(T0, bolso, volta), solta = 1 - sm(guarda + 0.2, guarda + 0.32, tt), at: AT = (u) => ({ p: pose(u), w: { ...w, w0: [alvo, solta] } }), j = solve(GIL8, p, at(tt).w), palma = add3(alvo, [0.03, 0.055, 0.05]), voo = kf3(tt, [[0, add3(bolso, [0, 0, 0.03])], [puxa, add3(bolso, [0, 0.02, 0.05])], [0.2, add3(T0, [0.1, 0.3, 0.05]), "out"], [cai, palma, "in"]]);
  return S(cam, <><Rua c={c} h={12} m={1} /><Enfeite t={t} cam={cam.p} /><PovoLonge t={t} g={LONGE14} olha={[0, 0]} /><Confete c={[1, 4, 12]} s={[14, 8, 12]} t={t} n={60} k={0.12} />
    <Gil c={c} at={at} cam={cam.p} q={1536} seed={5} diz={[612.78, 613.4]} oculos={undefined} cab={{ tufos: [0.06, 0.06], sobe: kf(tt, [[riso - 0.02, 0], [riso + 0.08, 0.8, "back"], [riso + 0.18, 0.15], [riso + 0.28, 0.95, "back"]]), abre: kf(tt, [[riso, 0], [riso + 0.1, 0.5], [riso + 0.2, 0.1], [riso + 0.3, 0.6]]) }} />
    {tt < guarda + 0.2 ? <RelogioGil t={tt} p={tt < cai ? voo : palma} r={[-0.12 + (tt < cai ? 9 * (cai - tt) : 0), 0.34, 0]} s={0.062} h={12} m={0} tampa={0} corrente={[2.6, -5.5, -2]} elos={11} /> : null}
    <Pombo p={add3(noMundo(j, j.sho[1]), [0, 0.055, 0])} ry={RY + 0.1} s={0.62} t={t} seed={3} penacho={0.35} cab={[kf(tt, [[0.5, 0], [0.6, -0.5, "back"], [torre + 0.05, -0.5], [torre + 0.12, 0.5]]), 0.1, 0]} /></>,
    { luz: dia([PX, 1, PZ], 4, { far: 90 }), faixa: 3, boke: 0.9, ao: 0.4, dom: <Clarao op={sm(1.68, 1.77, tt)} /> });
};
const LONGE14 = grade(-10, 10, 3.5, 17, 1.35, undefined, 40);

// ---------------- 17.15: na foto da festa ----------------
const Moldura: React.FC<{ e?: number }> = ({ e = 1 }) => (<div style={{ position: "absolute", inset: 0, transform: `scale(${e})`, transformOrigin: "50% 38%" }}><div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 0 74px #a8642c, inset 0 0 0 82px #6d3a16, inset 0 0 0 128px #fff4dc, inset 0 0 0 133px #c9a36a" }} /><div style={{ position: "absolute", inset: 14, border: "10px solid rgba(255,214,150,0.55)" }} /><div style={{ position: "absolute", left: 133, top: 133, right: 133, bottom: 133, background: "linear-gradient(115deg, rgba(255,255,255,0.26) 0 12%, rgba(255,255,255,0) 12.2% 17%, rgba(255,255,255,0.16) 17.2% 21%, rgba(255,255,255,0) 21.2%)" }} /></div>);
const G15 = grade(-7, 7, 4.6, 9, 1.45, (x, z) => !(Math.abs(x) < 1.7 && z > 7.2)), CAM15: V3 = [0, 2.1, 19], OLHA15: V3 = [0, 4.75, 0.5];
const Foto: React.FC<{ c: Ctx; u: number; cam: V3 }> = ({ c, u, cam }) => { const pose = (d: Def, x: number, z: number, p: PoseP[], s: number, extra?: object) => <V c={c} at={() => ({ p: P0(...p), w: W(x, z, 0) })} d={d} cam={cam} lod={1} q={320} seed={s} semMola {...extra} />;
  return <><Rua c={c} h={12} m={0} /><Enfeite t={c.t} cam={cam} /><Povo t={c.t} cam={cam} g={G15} modo="pose" olha={[0, 60]} q={192} />{pose(TEO, -0.75, 8.9, [F.gargalha, { m1: [0.3, 0.92, 0.06], h1: "joia", m0: M.quadril, h0: "punho" }], 3)}
    <Gil c={c} at={() => ({ p: P0(F.neutro, { mc: 0.2, sh: 0.2, ...both([0.14, -0.96, 0.04]) }), w: W(0.65, 8.7, 0) })} cam={cam} q={320} seed={5} cab={{ tufos: [0.1, 0.1], sobe: 0.5 }} /><Confete c={[0, 5, 6]} s={[16, 9, 8]} t={c.t} n={70} k={0.12} />
    {u < 0.5 ? <Pombo p={add3(CAM15, [0.36, -0.42, -0.95])} ry={-0.32} s={0.95} t={c.t} seed={3} penacho={0.5} cab={[kf(c.t, [[614.6, 0], [614.7, 0.5, "back"], [615.0, 0.5], [615.08, -0.25, "back"]]), 0, kf(c.t, [[614.6, 0], [614.7, 0.35], [615.0, 0.35], [615.1, 0]])]} bico={0.1} /> : null}</>; };
const tchau = (u: number): Pose => { const p = seq(u, [[0, [F.esperanca, { ny: 0.7, gx: 0.6, m1: M.olhos, h1: "aberta" }]], [0.7, [F.esperanca, { ny: -0.6, gx: -0.6 }], 0.16], [1.22, [F.espanto, { ny: 0, gx: 0, np: 0.12, gy: 0.1, m1: M.baixo }], 0.1], [1.4, [F.gargalha, { m1: M.alto, h1: "aberta", np: 0.06, blush: 0.6 }], 0.12]]); return u < 1.45 ? p : ({ ...p, y: 0.12 * Math.abs(Math.sin((u - 1.45) * 11)), m1: [0.45 + 0.24 * Math.sin(u * 22), 0.86, 0.1], m0: u > 1.95 ? [0.45 - 0.24 * Math.sin(u * 22), 0.86, 0.1] : p.m0, h0: "aberta", p0: 0.4, p1: 0.4, cr: 0.08 * Math.sin(u * 11) } as Pose); };
const luz15 = () => dia([0, 3, 5], 13, { far: 90 });
const p1715a = (c: Ctx): Saida => { const { tt } = c; return S({ p: CAM15, l: OLHA15, fov: 40 }, <Foto c={c} u={0} cam={CAM15} />, { luz: luz15(), foco: 12, faixa: 30, boke: 0.35, ao: 0.4, sat: -0.12, dom: <><Moldura /><Clarao op={1 - sm(0.04, 0.4, tt)} /></> }); };
const p1715b = (c: Ctx): Saida => {
  const { tt } = c, v = ease("io", cl((tt - 0.08) / 1.24)), alvo = add3(H12, [0, 0.0125, 0]), Z = add3(H12, [0.006, 0.0165, 0.086]), d = Math.pow(0.0046, v), reta = add3(alvo, sub3(CAM15, alvo), d), cam: Cam = { p: mix3(reta, Z, sm(0.55, 1, v)), l: mix3(OLHA15, alvo, ease("out", cl(v * 1.9))), fov: mix(40, 34, v) }, perto = v > 0.72;
  return S(cam, <><Foto c={c} u={perto ? 1 : tt < 0.4 ? 0 : 0.6} cam={cam.p} /><V c={c} at={(u) => ({ p: tchau(u), w: { pos: H12, ry: 0, k: MINI } })} d={HEROI} cam={cam.p} q={1152} seed={6} /></>,
    { luz: perto ? dia(H12, 0.3, { far: 40 }) : luz15(), ...(perto ? { foco: alvo, faixa: 0.1, boke: 0.9, ao: 0.008 } : { faixa: 30, boke: 0.35, ao: 0.2 }), sat: mix(-0.12, 0.08, sm(0.2, 1, v)), dom: tt < 0.7 ? <Moldura e={1 + 2.6 * ease("in", cl(tt / 0.6))} /> : undefined });
};

export const CENA17C: Plano[] = [{ id: "17.9", t0: 601.29, f: p179 }, { id: "17.10", t0: 603.45, f: p1710 }, { id: "17.11a", t0: 604.42, f: p1711a }, { id: "17.11b", t0: 604.85, f: p1711b }, { id: "17.12a", t0: 608.19, f: p1712a }, { id: "17.12b", t0: 609.58, f: p1712b }, { id: "17.13", t0: 610.71, f: p1713 }, { id: "17.14", t0: 612.59, f: p1714 }, { id: "17.15a", t0: 614.36, f: p1715a }, { id: "17.15b", t0: 615.41, f: p1715b }];
void Traco;
