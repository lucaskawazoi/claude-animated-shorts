// Cena 17 «ninguém», segunda metade (601,29 → 617,85): os dois toques do Gil, o meio-dia, as doze batidas, a praça, a foto.
// 17.9 a 17.11 em unidades do herói (1 = a altura dele / 1,38). De 17.12 em diante em metros, com ele a 2,3 cm em cima do 12.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { G } from "../paint";
import { PI, V3, add3, cl, dist3, ease, kf, kf3, mix, mix3, rnd, sm, sub3, win } from "./num";
import { B, F, M, Pose, PoseP, World, naCabeca, seq, solve } from "./cena-util";
import { Def } from "./atuar";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "./malha";
import { HEROI, TEO } from "./elenco";
import { Arvore, Ceu, Cx, Nuvem, NuvemFofa } from "./mundo";
import { Conta, Halo, Sino } from "./coisas";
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
    <Conta key={`n${i}`} n={i + 1} p={[i > 8 ? 2.62 : 3.05, 0.86, -2.9]} s={ult ? 1.3 : 1.1} t={x + 0.02} cam={cam1711.p} cor={ult ? "#ffd23c" : "#ffffff"} />
    <Estalo p={[1.95, 2.9, -3.3]} t={x} s={1.5} cam={cam1711.p} dur={0.13} tras />{im ? null : <Onda p={[0, 2.6, -6.6]} t={x} r={5.2} c="#fff2c0" />}</>, a, 0.17 * Math.exp(-x * 5) * Math.sin(x * 34 + 1.2), { tremor: tremor(x, [[0, ult || i === 0 ? 0.03 : 0.016]]), ...(im ? { nevoa: undefined } : {}) });
};

// ---------------- 17.12: a praça inteira, e ninguém vê ----------------
const Chapeu: React.FC<{ p: V3; r: V3; c: string; s?: number }> = ({ p, r, c, s = 0.17 }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c={c} s={[2.1, 0.1, 2.1]} /><TM geo={GEO.cyl} c={c} p={[0, 0.42, 0]} s={[1.2, 0.8, 1.2]} /><TM geo={GEO.cyl} c="#ffffff" p={[0, 0.17, 0]} s={[1.25, 0.2, 1.25]} noOl /><TM geo={GEO.cyl} c="#3a2a4a" p={[0, -0.05, 0]} s={[1.14, 0.02, 1.14]} noOl /></group>;
const Chapeus: React.FC<{ t: number; z0?: number; z1?: number; n?: number; x?: number; alto?: number }> = ({ t, z0 = 7, z1 = 17, n = 14, x = 8, alto = 2.2 }) => <>{espalha(n, (i) => { const u = (t * 0.75 + rnd(i * 3)) % 1, h = 1.5 + 4 * u * (1 - u) * (alto + 1.8 * rnd(i)); return <Chapeu key={i} p={[mix(-x, x, rnd(i * 7)), h, mix(z0, z1, rnd(i * 11))]} r={[0.75 * Math.sin(t * 5 + i), i + t * 4, 0.6 * Math.sin(t * 6 + i)]} c={["#e63b2e", "#2f73e0", "#ffd23f", "#8a5636", "#5fd06a"][i % 5]} />; })}</>;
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
// ---- o rebordo do relógio para a câmera a 7 cm (de perto o traço da fachada, de 2 cm, vira um degrau preto): chão de latão com régua gravada, parede caiada, papel picado do tamanho de um lençol
const R12 = 1.62, C12 = 7.55; // topo do aro em y 9,17
/** tira que acompanha o aro: `perfil` = [raio, z]; textura de `tw` metros de largura centrada no 12 */
const tiraAro = (perfil: [number, number][], tw = 0.34, larg = 0.75, n = 90) => { const m = perfil.length, L = [0], P: number[] = [], U: number[] = [], I: number[] = []; for (let j = 1; j < m; j++) L.push(L[j - 1] + Math.hypot(perfil[j][0] - perfil[j - 1][0], perfil[j][1] - perfil[j - 1][1]));
  for (let i = 0; i <= n; i++) { const a = mix(-larg, larg, i / n) / R12; for (let j = 0; j < m; j++) { P.push(perfil[j][0] * Math.sin(a), C12 + perfil[j][0] * Math.cos(a), perfil[j][1]); U.push((a * R12) / tw + 0.5, 1 - L[j] / L[m - 1]); if (i < n && j < m - 1) { const k = i * m + j; I.push(k, k + 1, k + m, k + 1, k + m + 1, k + m); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
const CHAO12 = tiraAro([[1.62, 0.515], [1.62, 0.76], [1.6185, 0.7655], [1.615, 0.768]]), BISEL12 = tiraAro([[1.615, 0.768], [1.6, 0.79]]), NOITE12 = tiraAro([[1.6, 0.79], [1.539, 0.876], [1.404, 0.8895], [1.35, 0.84]]);
/** chão: x para o lado, y da parede (−0,1275) à beira (+0,1275); ele fica em y 0,0925 */
const pisoT = () => desenho("piso12", 0.34, 0.255, 6000, (g0) => { const g = X(g0), f = g.createLinearGradient(0, -0.1275, 0, 0.1275), risco = (a: [number, number], b: [number, number], w: number, c: string) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
  f.addColorStop(0, "#d88f22"); f.addColorStop(0.55, "#eda52d"); f.addColorStop(1, "#f8bb3e"); g.fillStyle = f; g.fillRect(-0.17, -0.1275, 0.34, 0.255); g.lineCap = "round";
  for (const [x, w] of [[-0.13, 0.03], [-0.085, 0.01], [-0.012, 0.034], [0.034, 0.008], [0.095, 0.026]]) { g.fillStyle = "rgba(255,216,120,0.5)"; g.beginPath(); g.moveTo(x, 0.1275); g.lineTo(x + w, 0.1275); g.lineTo(x + w + 0.07, -0.1275); g.lineTo(x + 0.07, -0.1275); g.fill(); }
  for (let i = 0; i < 70; i++) { const x = mix(-0.17, 0.17, rnd(i)), y = mix(-0.12, 0.1, rnd(i * 3)), d = 0.006 + 0.02 * rnd(i * 5); risco([x, y], [x + d, y + d * (rnd(i * 7) - 0.5) * 0.5], 0.0002 + 0.0003 * rnd(i * 9), i % 3 ? "rgba(255,240,190,0.55)" : "rgba(130,70,10,0.32)"); }
  // pegadas de pombo, cada uma maior que ele
  for (const [x, y, r] of [[-0.062, 0.036, 0.5], [-0.028, -0.004, 0.25], [-0.055, -0.05, 0.1], [0.062, -0.03, -0.35], [0.085, -0.078, -0.2]]) { g.save(); g.translate(x, y); g.rotate(r); for (const a of [-0.62, 0, 0.62, PI]) { const L = a === PI ? 0.009 : 0.021; g.strokeStyle = "rgba(120,66,14,0.3)"; g.lineWidth = 0.0032; g.beginPath(); g.moveTo(0, 0); g.lineTo(L * Math.sin(a), -L * Math.cos(a)); g.stroke(); } g.restore(); }
  // régua dos minutos na beira, e o 12 gravado aos pés dele
  risco([-0.17, 0.1125], [0.17, 0.1125], 0.0007, "#8f5210"); risco([-0.17, 0.1133], [0.17, 0.1133], 0.0004, "#ffe39a"); risco([-0.17, 0.1236], [0.17, 0.1236], 0.0007, "#8f5210");
  for (let i = -17; i <= 17; i++) risco([i * 0.01, 0.1132], [i * 0.01, i % 5 ? 0.1175 : 0.1228], i % 5 ? 0.0006 : 0.0012, "#8f5210");
  g.fillStyle = "rgba(110,62,14,0.55)"; for (let i = 0; i < 150; i++) { const y = -0.1275 + 0.02 * rnd(i * 3) ** 2; g.beginPath(); g.arc(mix(-0.17, 0.17, rnd(i)), y, 0.0004 + 0.0011 * rnd(i * 5), 0, 7); g.fill(); }
  const s = g.createLinearGradient(0, -0.1275, 0, -0.098); s.addColorStop(0, "rgba(110,54,20,0.6)"); s.addColorStop(1, "rgba(110,54,20,0)"); g.fillStyle = s; g.fillRect(-0.17, -0.1275, 0.34, 0.03);
  risco([-0.17, -0.127], [0.17, -0.127], 0.0014, INK); risco([-0.17, 0.127], [0.17, 0.127], 0.0012, INK); }, 2048);
const biselT = () => desenho("bisel12", 0.34, 0.0266, 6000, (g0) => { const g = X(g0), f = g.createLinearGradient(0, -0.0133, 0, 0.0133); f.addColorStop(0, "#ffe07a"); f.addColorStop(0.4, "#ffcb4a"); f.addColorStop(1, "#df9a26"); g.fillStyle = f; g.fillRect(-0.17, -0.0133, 0.34, 0.0266); g.fillStyle = "rgba(255,247,206,0.62)"; for (const [x, w] of [[-0.128, 0.02], [-0.1, 0.005], [-0.034, 0.026], [0.002, 0.005], [0.07, 0.018], [0.13, 0.006]]) { g.beginPath(); g.moveTo(x, 0.0133); g.lineTo(x + w, 0.0133); g.lineTo(x + w + 0.012, -0.0133); g.lineTo(x + 0.012, -0.0133); g.fill(); }
  g.lineCap = "round"; for (let i = 0; i < 46; i++) { const x = mix(-0.17, 0.17, rnd(i * 3)), y = mix(-0.012, 0.012, rnd(i)), l = 0.003 + 0.012 * rnd(i * 5); g.strokeStyle = i % 3 ? "rgba(255,250,220,0.7)" : "rgba(140,80,12,0.4)"; g.lineWidth = 0.0002 + 0.0003 * rnd(i * 7); g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + l * (rnd(i * 9) - 0.5) * 0.4); g.stroke(); } }, 2048);
const cal12T = () => desenho("parede12", 0.9, 0.44, 2270, (g0) => { const g = X(g0), papel = ["#ff6f91", "#3f8fe8", "#5fd06a", "#ffffff", "#9a6fe0"]; g.fillStyle = "#ffd98a"; g.fillRect(-0.45, -0.22, 0.9, 0.44); g.lineCap = "round"; g.lineJoin = "round";
  for (let i = 0; i < 60; i++) { const x = mix(-0.45, 0.45, rnd(i)), y = mix(-0.22, 0.22, rnd(i * 3)), d = 0.05 + 0.12 * rnd(i * 5); g.strokeStyle = i % 2 ? "rgba(255,240,190,0.5)" : "rgba(226,160,74,0.3)"; g.lineWidth = 0.004 + 0.008 * rnd(i * 7); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d / 2, y + 0.012, x + d, y + 0.004); g.stroke(); }
  const s = g.createLinearGradient(0, 0.22, 0, 0.165); s.addColorStop(0, "rgba(150,74,24,0.55)"); s.addColorStop(1, "rgba(150,74,24,0)"); g.fillStyle = s; g.fillRect(-0.45, 0.16, 0.9, 0.06);
  // reboco lascado com o tijolo aparecendo, e a rachadura que sai dele
  g.fillStyle = "#d8794c"; g.strokeStyle = "#8f4a2a"; g.lineWidth = 0.0016; g.beginPath(); [[-0.152, 0.196], [-0.128, 0.164], [-0.094, 0.168], [-0.07, 0.15], [-0.05, 0.176], [-0.062, 0.2], [-0.1, 0.206]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-0.142, 0.184); g.lineTo(-0.055, 0.184); g.moveTo(-0.104, 0.184); g.lineTo(-0.104, 0.205); g.moveTo(-0.085, 0.184); g.lineTo(-0.085, 0.16); g.stroke();
  g.strokeStyle = "#a8623a"; g.lineWidth = 0.0014; g.beginPath(); g.moveTo(-0.07, 0.15); g.lineTo(-0.05, 0.122); g.lineTo(-0.056, 0.1); g.lineTo(-0.03, 0.07); g.moveTo(-0.05, 0.122); g.lineTo(-0.026, 0.114); g.stroke();
  // papel picado que grudou na tinta
  for (const [x, y, r, i] of [[0.052, 0.182, 0.3, 0], [0.118, 0.158, -0.5, 1], [0.15, 0.2, 0.9, 2], [-0.012, 0.142, 0.7, 3], [0.074, 0.128, -0.2, 4], [-0.16, 0.13, 0.4, 1], [0.2, 0.14, 0.2, 0]]) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = papel[i]; g.strokeStyle = INK; g.lineWidth = 0.0012; g.beginPath(); g.rect(-0.012, -0.008, 0.024, 0.016); g.fill(); g.stroke(); g.restore(); } }, 2048);
const folhaT = (c: string) => desenho(`folha12-${c}`, 1, 0.7, 380, (g0) => { const g = X(g0); g.fillStyle = c; g.fillRect(-0.5, -0.35, 1, 0.7); g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 0.03; g.beginPath(); g.moveTo(-0.36, 0.2); g.lineTo(0.1, -0.24); g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.05; g.strokeRect(-0.5, -0.35, 1, 0.7); });
const FOLHA = (() => { const g = new THREE.PlaneGeometry(1, 0.7, 14, 8); g.rotateX(-PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 0.02 + 0.2 * Math.pow(Math.max(0, x + 0.1), 2) * 1.6 + 0.06 * Math.max(0, -z - 0.1)); } g.computeVertexNormals(); return g; })();
/** serpentina: fita enrolada deitada no chão */
const SERPE = (() => { const P: number[] = [], I: number[] = [], n = 160; for (let i = 0; i <= n; i++) { const u = i / n, a = u * 5.4 * PI * 2, r = 0.0062 + 0.0012 * Math.sin(u * 9), x = 0.044 * u + 0.004 * Math.sin(u * 7); for (const k of [0, 1]) P.push(x + 0.0042 * k, r + 0.0002 - r * Math.cos(a), r * Math.sin(a) + 0.006 * Math.sin(u * 5)); if (i < n) { const j = i * 2; I.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; })();
const Rebordo: React.FC = () => (<><mesh geometry={CHAO12} material={toonM("#ffffff", "soft", pisoT(), { side: THREE.DoubleSide })} receiveShadow /><mesh geometry={BISEL12} material={toonM("#ffffff", "soft", biselT(), { side: THREE.DoubleSide })} /><mesh geometry={NOITE12} material={toonM("#2a2350", "soft", undefined, { side: THREE.DoubleSide })} />
  <mesh material={toonM("#ffffff", "soft", cal12T())} position={[0, 9.388, 0.5215]} receiveShadow><planeGeometry args={[0.9, 0.44]} /></mesh><Traco.Provider value={0.003}><TM geo={GEO.sph} c="#d98a14" p={[0, 9.035, 0.876]} s={[0.061, 0.061, 0.04]} /></Traco.Provider>
  {([[-0.034, 0.0002, 0.018, 0.5, "#ff6f91", 0.027], [0.043, 0.0002, 0.004, 2.5, "#3f8fe8", 0.028], [0.052, 0.0002, -0.05, 0.9, "#5fd06a", 0.03], [-0.078, 0.0002, -0.03, 1.9, "#ff8a3c", 0.028], [0.092, 0.0002, -0.12, 0.2, "#9a6fe0", 0.03], [-0.02, 0.0002, -0.145, 2.9, "#ffffff", 0.027], [-0.125, 0.0002, -0.13, 1.2, "#3f8fe8", 0.03]] as [number, number, number, number, string, number][]).map(([x, y, z, r, c, k], i) => <mesh key={i} geometry={FOLHA} material={toonM("#ffffff", "soft", folhaT(c), { side: THREE.DoubleSide })} position={add3(H12, [x, y - (x * x) / (2 * R12), z])} rotation={[0, r, -x / R12]} scale={k} castShadow receiveShadow />)}
  <mesh geometry={SERPE} material={toonM("#ff8fc4", "soft", undefined, { side: THREE.DoubleSide })} position={add3(H12, [-0.062, 0, -0.062])} rotation={[0, 0.35, 0]} castShadow /></>);
/** «um pontinho em cima do 12»: de longe ele teria um pixel; aqui tem dezoito (em 1080p), e some a 2 m, quando o de verdade tem o mesmo tamanho */
const Pontinho: React.FC<{ cam: V3 }> = ({ cam }) => { const d = dist3(cam, H12), s = 0.011 * d; return d < 2.05 ? null : <><TM geo={GEO.sph} c={HEROI.top} p={add3(H12, [0, 0.3 * s, 0])} s={[0.62 * s, 0.7 * s, 0.5 * s]} noOl sh={false} /><TM geo={GEO.sph} c={HEROI.hairC} p={add3(H12, [0, 0.8 * s, 0])} s={0.6 * s} noOl sh={false} /></>; };
// na beira do aro, a praça enche o quadro: ele de costas, como artista no palco
const P12: V3 = add3(H12, [0, 0, 0.022]);
/** o vale atrás das casas, visto de cima do relógio: roça em faixas, estrada até o morro, açude e árvores */
const valeT = () => desenho("vale12", 150, 76, 13, (g0) => { const g = g0 as unknown as CanvasRenderingContext2D, faixa = (p: [number, number][], c: string, r: string, d: V3, n: number) => { g.save(); g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = c; g.fill(); g.clip(); g.strokeStyle = r; g.lineWidth = 1.6; for (let i = 0; i < n; i++) { const x = d[0] + i * 3.4; g.beginPath(); g.moveTo(x, -40); g.lineTo(x + d[1], 40); g.stroke(); } g.restore(); g.strokeStyle = "#3f9c4b"; g.lineWidth = 0.9; g.lineJoin = "round"; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke(); };
  g.fillStyle = "#6cc85a"; g.fillRect(-75, -38, 150, 76);
  faixa([[-70, -26], [-20, -24], [-16, -4], [-66, -2]], "#8ed468", "#7bc65b", [-90, 14, 0], 30); faixa([[-60, 3], [-15, 0], [-10, 20], [-52, 24]], "#e8d873", "#d9c55f", [-80, -10, 0], 26);
  faixa([[20, -26], [72, -24], [68, -6], [17, -8]], "#a6dc6c", "#93cd5d", [-10, -12, 0], 30); faixa([[40, -1], [72, 0], [66, 22], [36, 20]], "#7fcf74", "#6fbf66", [20, 16, 0], 20);
  const rio = () => { g.beginPath(); g.moveTo(0.5, -39); g.bezierCurveTo(-1, -26, 9, -22, 6, -12); g.bezierCurveTo(3, -2, -9, 0, -6, 12); g.bezierCurveTo(-4, 21, 4, 24, 2, 39); }; g.lineCap = "round"; g.strokeStyle = "#d8b483"; g.lineWidth = 5.4; rio(); g.stroke(); g.strokeStyle = "#ffe9c4"; g.lineWidth = 4; rio(); g.stroke();
  g.fillStyle = "#4aa857"; g.beginPath(); g.ellipse(20, 8, 11.6, 8, 0.1, 0, 7); g.fill(); g.fillStyle = "#6fc6f2"; g.beginPath(); g.ellipse(20, 8, 10.4, 6.8, 0.1, 0, 7); g.fill(); g.fillStyle = "#c5ebff"; g.beginPath(); g.ellipse(17, 10, 4.4, 1.1, 0.1, 0, 7); g.fill(); g.beginPath(); g.ellipse(24, 5.4, 2.6, 0.7, 0.1, 0, 7); g.fill();
  for (let i = 0; i < 90; i++) { const x = -16 + 32 * rnd(i * 3), y = -36 + 30 * rnd(i * 3 + 1); if (Math.abs(x - 4) < 6) continue; g.fillStyle = ["#fff7e0", "#ffe15a", "#ff9ec4"][i % 3]; g.beginPath(); g.arc(x, y, 0.42, 0, 7); g.fill(); } });
const Vale12: React.FC<{ t: number }> = ({ t }) => (<Traco.Provider value={0.05}><mesh rotation={[-PI / 2, 0, 0]} position={[0, 0.1, 80]} material={toonM("#ffffff", "soft", valeT())}><planeGeometry args={[150, 76, 30, 15]} /></mesh>
  {([[-12, 50, 1.5], [12, 51, 1.3], [-7, 60, 1.2], [13, 63, 1.5], [-15, 69, 1.7], [-1, 71, 1.2], [11, 79, 1.4], [32, 83, 1.7], [30, 94, 1.5], [-13, 85, 1.5], [-24, 90, 1.8], [4, 98, 1.6], [-14, 105, 1.9], [13, 108, 1.8]] as V3[]).map(([x, z, s], i) => <Arvore key={i} p={[x, 0.1, z]} s={s} n={i} t={t} c={["#3da84a", "#58b33f", "#4a9f5c"][i % 3]} />)}</Traco.Provider>);
const p1712a = (c: Ctx): Saida => {
  const { t, tt } = c, v = ease("out", tt / 1.39), q: V3 = add3(P12, [mix(-0.012, -0.021, v), mix(0.04, 0.047, v), mix(-0.058, -0.068, v)]), cam: Cam = { p: q, l: add3(q, [0, -0.0204, 0.0665]), fov: 44, near: 0.004 };
  return S(cam, <><Rua c={c} h={12} m={0} semRelogio /><Vale12 t={t} /><Rebordo /><Enfeite t={t} cam={cam.p} portao={false} faixa={false} baloes={false} /><Festa t={t} cam={cam.p} /><Chapeus t={t} z0={9} z1={20} n={16} alto={3.4} /><Chapeus t={t * 0.55 + 0.35} z0={2.2} z1={5} n={7} x={2.6} alto={6.4} />
    <Confete c={[0, 6, 10]} s={[18, 9, 14]} t={t} n={120} k={0.13} /><Confete c={add3(P12, [-0.06, 0.02, 0.2])} s={[0.5, 0.4, 0.3]} t={t} n={9} k={0.03} v={0.25} />
    <V c={c} at={(u) => ({ p: artista(u), w: { pos: P12, ry: 0, k: MINI } })} d={HEROI} cam={cam.p} q={1024} seed={9} /></>,
    { luz: dia(H12, 0.35, { far: 40, dir: [-0.45, 0.85, 0.5] }), foco: add3(P12, [0, 0.012, 0]), faixa: 0.12, boke: 0.42, ao: 0.008 });
};
/** papel picado visto por quem tem 2 cm: um lençol. `alto` = altura enquanto cai, `cobre` 0..1, em unidades do herói */
const Lencol: React.FC<{ alto: number; cobre: number; c?: string }> = ({ alto, cobre, c = "#f0463f" }) => { const g = React.useMemo(() => { const g = new THREE.PlaneGeometry(2.7, 1.9, 46, 34); g.rotateX(-PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), s = Math.hypot(x, z), an = Math.atan2(z, x), R = 0.41, q = s / R, dobra = 0.07 * Math.sin(an * 6 + 0.6) * cl((s - 0.64) * 2.4); let h = 0, y = 0; if (q < PI / 2) { h = R * Math.sin(q); y = 1.02 + R * Math.cos(q) + 0.26 * Math.exp(-((s / 0.13) ** 2)); } else { const f = s - (R * PI) / 2, chao = 1.0 / 0.95; h = R + Math.min(f, chao) * 0.3 + Math.max(0, f - chao); y = Math.max(0.03, 1.02 - f * 0.95); } h += dobra; p.setXYZ(i, mix(x, h * Math.cos(an), cobre), mix(alto + 0.16 * Math.sin(x * 2.4 + 1), y, cobre), mix(z, h * Math.sin(an), cobre)); } g.computeVertexNormals(); return g; }, [alto, cobre]); return <mesh geometry={g} material={toonM(c, "soft", undefined, { side: THREE.DoubleSide })} castShadow receiveShadow />; };
const p1712b = (c: Ctx): Saida => {
  const { t, tt } = c, vai = 0.3, chega = 0.6, cobre = 0.62, sai = 0.8, ombro = 0.96, v = ease("io", cl((tt - vai) / (chega - vai))), A: V3 = [0.7, 1.72, 19.5], Z: V3 = add3(H12, [0.012, 0.02, 0.088]), alvo = add3(H12, [0, 0.0105, 0]), d = Math.pow(0.0047, v), cam: Cam = { p: mix3(Z, add3(alvo, sub3(A, alvo), d), cl((1 - v) * 1.4 + d)), l: mix3([0, 5.6, 0.6], alvo, ease("out", cl(v * 1.6))), fov: mix(40, 34, v) };
  const at: AT = (u) => ({ w: { pos: H12, ry: 0.08, k: MINI }, p: u < cobre ? artista(0.6 + u) : seq(u - cobre, [[0, [F.dormindo, rijo, { tu: 0 }]], [sai - cobre, [F.espanto, { np: -0.04, gx: 0.2, gy: 0.3, mo: 0.16, mw: 0.08, ...both([0.3, -0.7, 0.2], "solta") }], 0.08], [ombro - cobre, [F.sorriso, B.encolhe, { nr: 0.14, mc: 0.7, a0: 0.35, a1: 0.35, gx: 0, gy: 0 }], 0.12]]) });
  const cai = cl((tt - 0.44) / (cobre - 0.44)), co = sm(cobre - 0.05, cobre + 0.05, tt), es = ease("io", cl((tt - sai + 0.08) / 0.16));
  return S(cam, <><Rua c={c} h={12} m={0} semRelogio={v > 0.66} />{v > 0.66 ? <Rebordo /> : <Pontinho cam={cam.p} />}<Enfeite t={t} cam={cam.p} /><Festa t={t} cam={cam.p} semPerto={v > 0.6} />{v < 0.6 ? <Chapeus t={t} z0={6} z1={15} /> : null}<Confete c={[0, 5, 9]} s={[14, 9, 12]} t={t} n={110} k={0.12} />
    <V c={c} at={at} d={HEROI} cam={cam.p} q={1152} seed={14} />
    {tt > 0.44 ? <group position={H12} scale={MINI / 0.56}><group position={[0, -0.2 * es, -0.62 * es]} rotation={[-0.5 * es, 0, 0]}><Lencol alto={mix(5, 1.5, cai)} cobre={co} /></group></group> : null}</>,
    { luz: dia(v > 0.5 ? H12 : [0, 4, 8], v > 0.5 ? 0.3 : 14, { far: v > 0.5 ? 40 : 90 }), ao: v > 0.5 ? 0.008 : 0.4, ...(v > 0.5 ? { foco: alvo, faixa: 0.08, boke: 1 } : { faixa: 30, boke: 0.4 }) });
};

// ---------------- 17.13: uma lágrima só ----------------
export const GILSEM: Def = { ...GIL8, id: "gil8-sem", glasses: undefined };
/** os óculos dele soltos (unidades da cabeça): origem na ponte */
export const OculosGil: React.FC = () => (<>{[-1, 1].map((s) => <group key={s} position={[s * 0.158, 0, 0]} rotation={[0, s * 0.2, 0]}><TM geo={GEO.torF} c="#4a3a6a" s={[0.255, 0.255, 0.42]} noOl /><mesh geometry={GEO.sphL} material={toonM("#cfe4ff", "skin", undefined, { op: 0.16 })} scale={[0.25, 0.25, 0.03]} renderOrder={6} /><mesh position={[-0.05, 0.03, 0.022]} rotation={[0, 0, 0.5]} material={toonM("#ffffff", "skin", undefined, { op: 0.5 })} renderOrder={7}><planeGeometry args={[0.03, 0.13]} /></mesh><Seg a={[s * 0.13, 0.02, 0]} b={[s * 0.2, 0.03, -0.42]} r={0.012} c="#4a3a6a" noOl /></group>)}<Seg a={[-0.035, 0.03, 0.01]} b={[0.035, 0.03, 0.01]} r={0.014} c="#4a3a6a" noOl /></>);
/** fita larga (gravata) de `a` a `b` por dois pontos de controle, virada para a câmera */
const Fita: React.FC<{ a: V3; c1: V3; c2: V3; b: V3; w0: number; w1: number; cor: string; lado: V3 }> = ({ a, c1, c2, b, w0, w1, cor, lado }) => { const [tinta, g] = React.useMemo(() => [0.02, 0].map((ex) => { const n = 20, P: number[] = [], I: number[] = [], cu = new THREE.CubicBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3(...c1), new THREE.Vector3(...c2), new THREE.Vector3(...b)); for (let i = 0; i <= n; i++) { const u = i / n, p = cu.getPoint(u), tg = cu.getTangent(u), l = new THREE.Vector3(...lado).cross(tg).normalize(), w = ex + (u > 0.9 ? mix(w1, 0.004, (u - 0.9) / 0.1) : mix(w0, w1, u)); for (const s of [-1, 1]) P.push(p.x + (l.x * s * w) / 2, p.y + (l.y * s * w) / 2, p.z + (l.z * s * w) / 2); if (i < n) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), [a, b, c1, c2, w0, w1, lado]); return <><mesh geometry={tinta} position={[-0.006 * lado[0], -0.006 * lado[1], -0.006 * lado[2]]}><meshBasicMaterial color={INK} side={THREE.DoubleSide} toneMapped={false} /></mesh><mesh geometry={g} material={toonM(cor, "soft", undefined, { side: THREE.DoubleSide })} castShadow /></>; };
const G13 = grade(-9, 9, 15.5, 24, 1.6, (x, z) => x > 0.5 || x < -1.6 || z > 18);
const p1713 = (c: Ctx): Saida => {
  const { t, tt } = c, pega = 0.16, tira = 0.3, seca = 0.52, volta = 1.0, pousa = 1.26, chora = 1.34, cam: Cam = { p: [0.06, 1.66, 10.22 + 0.06 * tt], l: [-0.06, 1.5, 12], fov: 34 };
  const w: World = W(0, 12, PI - 0.12), esfrega = win(tt, seca, volta - 0.1, 0.06) * Math.sin(tt * 26);
  const pose = (u: number) => seq(u, [
    [0, [F.esperanca, { np: -0.16, gy: 0.6, mo: 0, b0: 0.5, b1: 0.5, ...both(M.baixo) }]],
    [pega, [F.nervoso, { sweat: 0, np: -0.02, gy: 0.1, m1: [-0.1, 0.62, 0.5], h1: "pinca", mo: 0 }], 0.12],
    [tira + 0.14, [F.triste, { np: 0.12, gy: -0.3, m1: [0.5, 0.16, 0.6], m0: [-0.12, 0.5, 0.56], h0: "pinca", o0: 0.3, a0: 0.6, a1: 0.6, mo: 0 }], 0.14],
    [seca, [{ nr: -0.12, o0: 0.05, o1: 0.62, gx: 0.3 }], 0.1],
    [volta, [F.neutro, { np: 0, nr: 0, m1: [-0.1, 0.62, 0.5], m0: M.peito, h0: "solta", a0: 0.4, a1: 0.4, o0: 0.7, o1: 0.7 }], 0.12],
    [volta + 0.2, [{ m1: M.baixo, h1: "solta", m0: M.baixo }], 0.14],
    [pousa + 0.04, [F.desconfia, { ny: 0.3, nr: -0.32, gx: 0.9, gy: -0.2, sh: 0.15 }], 0.1],
    [pousa + 0.3, [F.esperanca, { ny: 0.04, nr: -0.25, gx: 0, gy: 0.4, np: -0.08, mo: 0, a0: 0.75, a1: 0.75, blush: 0.5, tears: 0.25 }], 0.14],
  ]), p = pose(tt), j = solve(GILSEM, p, w);
  const rosto = naCabeca(GILSEM, j, [0, -0.04, 0.512]), mao = noMundo(j, j.wri[1]), solto = ease("io", cl((tt - tira) / 0.16)) * (1 - ease("io", cl((tt - volta + 0.02) / 0.16))), torto = sm(volta, volta + 0.12, tt), qo = j.qh.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.7 * solto, -0.5 * solto, 0.18 * torto + 0.5 * solto)));
  const olho = naCabeca(GILSEM, j, [-0.17 + 0.015 * esfrega, -0.05 + 0.02 * esfrega, 0.5]), gola = noPeito(j, [0, 0.16, 0.36]).p, ua = sm(tira + 0.06, seca, tt) * (1 - sm(volta - 0.08, volta + 0.08, tt)), ponta = mix3(add3(gola, [0, -0.42, -0.1]), olho, ua), cq = cl((tt - chora) / 0.4), ombro = add3(noMundo(j, j.sho[1]), [-0.05, 0.055, 0]);
  const at: AT = (u) => ({ p: pose(u), w: ua > 0.02 && Math.abs(u - tt) < 1e-6 ? { ...w, w0: [add3(olho, [0.02, -0.12, -0.06]), ua] } : w });
  return S(cam, <><Rua c={c} h={12} m={0} semAlas /><Enfeite t={t} cam={cam.p} portao={false} baloes={false} faixa={false} /><Povo t={t} cam={cam.p} g={G13} modo="palma" olha={[0, 0]} q={160} /><PovoLonge t={t} g={L12} olha={[0, 0]} /><Chapeus t={t} z0={16} z1={24} n={9} /><Confete c={[0, 2.2, 16]} s={[9, 5, 6]} t={t} n={70} k={0.1} />
    <V c={c} at={at} d={GILSEM} cam={cam.p} q={1536} seed={5} cabeca={<CabecaGil t={t} tufos={[0.2, 0.2]} sobe={kf(tt, [[seca, -0.1], [pousa + 0.3, 0], [pousa + 0.46, 0.4, "back"]])} vib={0.03 * win(tt, seca - 0.1, volta, 0.1)}>{cq > 0 && cq < 1 ? <TM geo={GEO.sph} c="#8fd4ff" mk="skin" p={[mix(0.17, 0.215, cq), mix(-0.19, -0.43, cq * cq), mix(0.475, 0.36, cq)]} s={[0.05, 0.075, 0.03]} ol={0.6} /> : null}</CabecaGil>} />
    <group position={mix3(rosto, add3(mao, [0.02, 0.09, -0.06]), solto)} quaternion={qo} scale={0.6}><OculosGil /></group>
    {ua > 0.02 ? <Fita a={gola} c1={add3(gola, [0.02, -0.34, -0.2])} c2={add3(ponta, [0.1, -0.36, -0.16])} b={ponta} w0={0.05} w1={0.1} cor="#f0862a" lado={[0, 0, -1]} /> : null}
    <Pombo p={mix3([1.15, 2.35, 13.1], ombro, ease("out", cl((tt - pousa + 0.34) / 0.34)))} ry={-1.82} s={0.62} t={t} seed={3} penacho={0.35} voa={1 - sm(pousa - 0.04, pousa + 0.04, tt)} cab={[kf(tt, [[pousa + 0.1, 0], [pousa + 0.2, -2, "back"], [pousa + 0.38, -2], [pousa + 0.46, -1.2, "back"]]), kf(tt, [[pousa + 0.38, 0], [pousa + 0.46, -0.3, "back"]]), 0]} /></>,
    { luz: dia([0, 1.5, 12], 2.2, { far: 60, dir: [-0.5, 0.85, -0.75] }), foco: [0, 1.5, 11.8], faixa: 1.1, boke: 1.7, ao: 0.1 });
};

// ---------------- 17.14: «Doze anos.» ----------------
const p1714 = (c: Ctx): Saida => {
  const { t, tt } = c, puxa = 0.08, cai = 0.3, quase = 0.84, torre = 1.0, guarda = 1.18, riso = 1.4, voa14 = 1.44, uv = cl((tt - voa14) / 0.3), cam = camPedra(), lente = (x: number, y: number, d: number): V3 => [cam.p[0] + 0.6295 * x * d, cam.p[1] + (0.1892 + 0.3477 * y) * d, cam.p[2] - (0.9819 - 0.067 * y) * d], T0: V3 = [PX + 0.2, 1.06, PZ + 0.34], w: World = W(PX, PZ, RY - 0.25, undefined, PEDRA_Y);
  const pose = (u: number) => seq(u, [
    [0, [F.nervoso, { sweat: 0, np: 0.2, gy: -0.7, gx: 0, m1: M.quadril, h1: "punho", h0: "pinca", sh: 0.3 }]],
    [cai, [F.nervoso, { sweat: 0, np: 0.34, gy: -0.9, h0: "aberta", sh: 0.5, sq: -0.03 }], 0.08], [cai + 0.12, [F.triste, { np: 0.3, gy: -0.85, sh: 0, sq: 0, a0: 0.5, a1: 0.5 }], 0.12],
    [quase, [{ m1: [-0.3, -0.3, 0.6], h1: "pinca", np: 0.32 }], 0.12], [torre, [F.esperanca, { np: -0.22, ny: 0.2, gx: 0.9, gy: 0.5, mo: 0, m1: [0.2, -0.5, 0.4], h1: "solta" }], 0.13],
    [guarda, [F.fofo, { np: 0.02, ny: 0.1, gx: 0, gy: 0, h0: "punho", m1: M.baixo, mo: 0 }], 0.14],
    [riso, [F.alegre, { np: -0.02, ny: -0.3, gx: -0.2, blush: 0.6, mo: 0, sh: 0.25, m0: M.barriga }], 0.12], [riso + 0.2, [{ gx: 0.7, ny: 0.1, a0: 0.5, a1: 0.5, sh: 0.45 }], 0.12],
  ]), p = pose(tt), j0 = solve(GIL8, p, w), bolso = noPeito(j0, [0.12, -0.62, 0.42]).p, volta = ease("io", cl((tt - guarda - 0.06) / 0.18));
  const alvo = tt < guarda ? kf3(tt, [[0, bolso], [puxa, bolso], [cai - 0.02, T0, "out"]]) : mix3(T0, bolso, volta), solta = 1 - sm(guarda + 0.2, guarda + 0.32, tt), at: AT = (u) => ({ p: pose(u), w: { ...w, w0: [alvo, solta] } }), j = solve(GIL8, p, at(tt).w), palma = add3(alvo, [0.03, 0.055, 0.05]), voo = kf3(tt, [[0, add3(bolso, [0, 0, 0.03])], [puxa, add3(bolso, [0, 0.02, 0.05])], [0.2, add3(T0, [0.1, 0.3, 0.05]), "out"], [cai, palma, "in"]]);
  return S(cam, <><Rua c={c} h={12} m={1} /><NuvemFofa p={[34, 62, -150]} s={9} /><NuvemFofa p={[-52, 80, -170]} s={11} /><Enfeite t={t} cam={cam.p} /><PovoLonge t={t} g={LONGE14} olha={[0, 0]} /><Chapeus t={t} z0={5} z1={15} n={10} alto={3} /><Confete c={[1, 4, 12]} s={[14, 8, 12]} t={t} n={60} k={0.12} />
    <Gil c={c} at={at} cam={cam.p} q={1536} seed={5} diz={[612.78, 613.4]} oculos={undefined} cab={{ tufos: [0.06, 0.06], sobe: kf(tt, [[riso - 0.02, 0], [riso + 0.08, 0.8, "back"], [riso + 0.18, 0.15], [riso + 0.28, 0.95, "back"]]), abre: kf(tt, [[riso, 0], [riso + 0.1, 0.5], [riso + 0.2, 0.1], [riso + 0.3, 0.6]]) }} />
    {tt < guarda + 0.2 ? <RelogioGil t={tt} p={tt < cai ? voo : palma} r={[-0.12 + (tt < cai ? 9 * (cai - tt) : 0), 0.34, 0]} s={0.062} h={12} m={0} tampa={0} corrente={[2.6, -5.5, -2]} elos={11} /> : null}
    <Pombo p={add3(mix3(naCabeca(GIL8, j, [0, 0.5, -0.02]), lente(mix(-0.54, 0.12, uv * uv), mix(0.68, -0.87, uv * uv), 3.58 * Math.pow(0.14, Math.pow(uv, 1.3))), cl(uv * 6)), [0, 0.02 * Math.abs(Math.sin(tt * 9)) * (tt > riso && tt < voa14 ? 1 : 0), 0])} ry={mix(RY + 0.05, 0, sm(voa14, voa14 + 0.12, tt))} rx={-0.3 * win(tt, voa14 + 0.06, 1.8, 0.08)} s={0.62} t={t} seed={3} voa={sm(voa14 - 0.03, voa14 + 0.05, tt)} penacho={0.35} cab={[kf(tt, [[torre + 0.1, 0.1], [torre + 0.2, 0.45, "back"], [guarda + 0.1, 0.45], [guarda + 0.2, 0, "back"]]), kf(tt, [[cai + 0.12, 0.15], [cai + 0.24, 0.75, "back"], [torre + 0.08, 0.75], [torre + 0.18, -0.25, "back"], [guarda + 0.2, 0]]), 0]} /></>,
    { luz: dia([PX, 1, PZ], 4, { far: 90 }), faixa: 3, boke: 0.9, ao: 0.4, dom: <Clarao op={sm(1.68, 1.77, tt)} /> });
};
const LONGE14 = grade(-10, 10, 3.5, 17, 1.35, undefined, 40);

// ---------------- 17.15: na foto da festa ----------------
const Moldura: React.FC<{ e?: number }> = ({ e = 1 }) => (<div style={{ position: "absolute", inset: 0, transform: `scale(${e})`, transformOrigin: "50% 38%" }}><div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 0 74px #a8642c, inset 0 0 0 82px #6d3a16, inset 0 0 0 128px #fff4dc, inset 0 0 0 133px #c9a36a" }} /><div style={{ position: "absolute", inset: 14, border: "10px solid rgba(255,214,150,0.55)" }} /><div style={{ position: "absolute", left: 133, top: 133, right: 133, bottom: 133, background: "linear-gradient(115deg, rgba(255,255,255,0.26) 0 12%, rgba(255,255,255,0) 12.2% 17%, rgba(255,255,255,0.16) 17.2% 21%, rgba(255,255,255,0) 21.2%)" }} /></div>);
const G15 = grade(-7, 7, 4.6, 9, 1.45, (x, z) => !(Math.abs(x) < 1.7 && z > 7.2)), CAM15: V3 = [0, 2.1, 19], OLHA15: V3 = [0, 4.75, 0.5];
const Foto: React.FC<{ c: Ctx; u: number; cam: V3 }> = ({ c, u, cam }) => { const pose = (d: Def, x: number, z: number, p: PoseP[], s: number, extra?: object) => <V c={c} at={() => ({ p: P0(...p), w: W(x, z, 0) })} d={d} cam={cam} lod={1} q={320} seed={s} semMola {...extra} />;
  return <><Rua c={c} h={12} m={0} semRelogio={u === 1} />{u === 1 ? <Rebordo /> : <Pontinho cam={cam} />}<Enfeite t={c.t} cam={cam} /><Povo t={c.t} cam={cam} g={G15} modo="pose" olha={[0, 60]} q={192} />{pose(TEO, -0.75, 8.9, [F.gargalha, { m1: [0.3, 0.92, 0.06], h1: "joia", m0: M.quadril, h0: "punho" }], 3)}
    <Gil c={c} at={() => ({ p: P0(F.neutro, { mc: 0.2, sh: 0.2, ...both([0.14, -0.96, 0.04]) }), w: W(0.65, 8.7, 0) })} cam={cam} q={320} seed={5} cab={{ tufos: [0.1, 0.1], sobe: 0.5 }} /><Confete c={[0, 5, 6]} s={[16, 9, 8]} t={c.t} n={70} k={0.12} />
    {u < 0.5 ? <Pombo p={add3(CAM15, [0.36, -0.42, -0.95])} ry={-0.32} s={0.95} t={c.t} seed={3} penacho={0.5} cab={[kf(c.t, [[614.6, 0], [614.7, 0.5, "back"], [615.0, 0.5], [615.08, -0.25, "back"]]), 0, kf(c.t, [[614.6, 0], [614.7, 0.35], [615.0, 0.35], [615.1, 0]])]} bico={0.1} /> : null}</>; };
const tchau = (u: number): Pose => { const p = seq(u, [[0, [F.esperanca, { ny: 0.7, gx: 0.6, m1: M.olhos, h1: "aberta" }]], [0.7, [F.esperanca, { ny: -0.6, gx: -0.6 }], 0.16], [1.22, [F.espanto, { ny: 0, gx: 0, np: 0.12, gy: 0.1, m1: M.baixo }], 0.1], [1.4, [F.gargalha, { m1: M.alto, h1: "aberta", np: 0.06, blush: 0.6 }], 0.12]]); return u < 1.45 ? p : ({ ...p, y: 0.12 * Math.abs(Math.sin((u - 1.45) * 11)), m1: [0.45 + 0.24 * Math.sin(u * 22), 0.86, 0.1], m0: u > 1.95 ? [0.45 - 0.24 * Math.sin(u * 22), 0.86, 0.1] : p.m0, h0: "aberta", p0: 0.4, p1: 0.4, cr: 0.08 * Math.sin(u * 11) } as Pose); };
const luz15 = () => dia([0, 3, 5], 13, { far: 90 });
/** círculo de caneta vermelha na foto, preso ao ponto do mundo: diz onde olhar antes do mergulho */
const Caneta: React.FC<{ cam: Cam; q: V3; u: number }> = ({ cam, q, u }) => {
  if (u <= 0) return null;
  const k = new THREE.PerspectiveCamera(cam.fov, 16 / 9, 0.001, 500); k.position.set(...cam.p); k.lookAt(...cam.l); k.updateMatrixWorld();
  const v = new THREE.Vector3(...q), e = k.position.distanceTo(v), v0 = new THREE.Vector3(...CAM15).distanceTo(v); v.project(k);
  const r = (54 * v0) / e, pts = Array.from({ length: 49 }, (_, i) => { const a = -2.2 + (i / 48) * 7.3, w = 1 + 0.05 * Math.sin(a * 2 + 1) + 0.0035 * i; return `${(1.18 * r * w * Math.cos(a)).toFixed(1)} ${(0.92 * r * w * Math.sin(a)).toFixed(1)}`; });
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><path transform={`translate(${960 + 960 * v.x} ${540 - 540 * v.y})`} d={`M${pts.join("L")}`} fill="none" stroke="#ef2f2a" strokeWidth={Math.min(60, (9 * v0) / e)} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl(u)} /></svg>;
};
const p1715a = (c: Ctx): Saida => { const { tt } = c; return S({ p: CAM15, l: OLHA15, fov: 40 }, <Foto c={c} u={0} cam={CAM15} />, { luz: luz15(), foco: 12, faixa: 30, boke: 0.35, ao: 0.4, sat: -0.12, dom: <><Moldura /><Caneta cam={{ p: CAM15, l: OLHA15, fov: 40 }} q={add3(H12, [0, 0.0125, 0])} u={ease("io", cl((tt - 0.44) / 0.3))} /><Clarao op={1 - sm(0.04, 0.4, tt)} /></> }); };
const p1715b = (c: Ctx): Saida => {
  const { tt } = c, v = ease("io", cl((tt - 0.08) / 1.24)), alvo = add3(H12, [0, 0.0125, 0]), Z = add3(H12, [0.006, 0.0165, 0.086]), d = Math.pow(0.0046, v), reta = add3(alvo, sub3(CAM15, alvo), d), cam: Cam = { p: mix3(mix3(reta, Z, sm(0.55, 1, v)), alvo, 0.16 * sm(1.3, 2.42, tt)), l: mix3(OLHA15, alvo, ease("out", cl(v * 1.9))), fov: mix(40, 34, v) }, perto = v > 0.72, pulo = tt < 1.45 ? 0 : 0.12 * Math.abs(Math.sin((tt - 1.45) * 11));
  return S(cam, <><Foto c={c} u={perto ? 1 : tt < 0.4 ? 0 : 0.6} cam={cam.p} /><V c={c} at={(u) => ({ p: tchau(u), w: { pos: H12, ry: 0, k: MINI } })} d={HEROI} cam={cam.p} q={1152} seed={6} />{perto ? <group position={add3(H12, [0, pulo * MINI, 0])} scale={MINI / 0.56}><group position={[0, -0.2, -0.62]} rotation={[-0.5, 0, 0]}><Lencol alto={1.5} cobre={1} /></group></group> : null}</>,
    { luz: perto ? dia(H12, 0.3, { far: 40 }) : luz15(), ...(perto ? { foco: alvo, faixa: 0.1, boke: 0.9, ao: 0.008 } : { faixa: 30, boke: 0.35, ao: 0.2 }), sat: mix(-0.12, 0.08, sm(0.2, 1, v)), dom: tt < 0.7 ? <><Moldura e={1 + 2.6 * ease("in", cl(tt / 0.6))} /><Caneta cam={cam} q={alvo} u={1} /></> : undefined });
};

export const CENA17C: Plano[] = [{ id: "17.9", t0: 601.29, f: p179 }, { id: "17.10", t0: 603.45, f: p1710 }, { id: "17.11a", t0: 604.42, f: p1711a }, { id: "17.11b", t0: 604.85, f: p1711b }, { id: "17.12a", t0: 608.19, f: p1712a }, { id: "17.12b", t0: 609.58, f: p1712b }, { id: "17.13", t0: 610.71, f: p1713 }, { id: "17.14", t0: 612.59, f: p1714 }, { id: "17.15a", t0: 614.36, f: p1715a }, { id: "17.15b", t0: 615.41, f: p1715b }];
