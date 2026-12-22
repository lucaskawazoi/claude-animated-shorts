// Cena 18, segunda metade (630,15 → 638,07): três e cinquenta no relógio que ele mesmo consertou, o Teo acorda novinho, «desta altura», o boné com ele dentro.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { G } from "../paint";
import { PI, V3, add3, cl, ease, kf, mix, mix3, nrm3, rnd, sm, sub3, win } from "./num";
import { F, M, Pose, PoseP, World, anda, corre, seq } from "./cena-util";
import { GEO, INK, TM, Traco, desenho, toonM } from "./malha";
import { HEROI, TEO, TURMA } from "./elenco";
import { Bone } from "./ator";
import { Clarao, Estalo, Estrelas, tremor } from "./efeitos";
import { Passarinho } from "./coisas";
import { PILOTO, Piloto } from "./piloto";
import { MAO, MaoGigante, PoseMao, mixMao, pontaMao, pulsoEm, qMao } from "./mao-gigante";
import { calota, useTela } from "./coisas-l1";
import { AT, P0, S, V, W, both, dia } from "./l1-util";
import { BY, Banco18, BolhaL, CAMA, Cama18, H, Jardim18, KH, Patio18, SOLF, Sombrao } from "./lugar-banco";
import { BoneSolto, CABIDE, DT, Dorm, MIN, SOLT, TD, TW, bolhaP, bolhaT18, cam182, camP, deit, mini } from "./cena18";

const X = (g: G) => g as unknown as CanvasRenderingContext2D;
/** Olhos de quem não pregou o olho, por cima dos do rosto (nó da cabeça): branco rosado, veias, pálpebra pesada, olheira. `a` = abertura [esquerda, direita da tela] */
export const OlhosRuins: React.FC<{ a: [number, number]; gx?: number; gy?: number }> = ({ a, gx = 0, gy = 0 }) => { const q = 1024, tex = useTela(q, q, (g0) => { const g = X(g0), k = q / 0.7; g.setTransform(k, 0, 0, k, q / 2, q / 2); g.lineCap = "round"; g.lineJoin = "round"; [-1, 1].forEach((s, i) => { const o = cl(a[i]), rx = 0.092, ry = 0.128; g.save(); g.translate(s * 0.158, 0.036); g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(0, 0, rx + 0.018, ry + 0.022, 0, 0, 7); g.fill();
    g.strokeStyle = "#b79fe0"; g.lineWidth = 0.013; for (const [d, w] of [[0.03, 0.72], [0.056, 0.5]]) { g.beginPath(); g.ellipse(0, d + 0.02, rx * 0.98, ry * 0.92, 0, PI / 2 - w, PI / 2 + w); g.stroke(); }
    g.save(); g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, 7); g.clip(); const gr = g.createRadialGradient(0, 0, 0.03, 0, 0, 0.125); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.5, "#ffe9ea"); gr.addColorStop(1, "#ff8c98"); g.fillStyle = gr; g.fillRect(-0.2, -0.2, 0.4, 0.4); g.strokeStyle = "#e23a4b"; g.lineWidth = 0.0062;
    for (let v = 0; v < 9; v++) { const an = (v / 9) * PI * 2 + 0.3 + i; let r = 1.02, x = Math.cos(an) * rx * r, y = Math.sin(an) * ry * r; g.beginPath(); g.moveTo(x, y); for (let n = 0; n < 4; n++) { r -= 0.13; const b = an + (rnd(v * 7 + n + i * 31) - 0.5) * 0.5; x = Math.cos(b) * rx * r; y = Math.sin(b) * ry * r; g.lineTo(x, y); } g.stroke(); }
    g.fillStyle = INK; g.beginPath(); g.ellipse(gx * 0.035, -gy * 0.045 + 0.012, 0.036, 0.046, 0, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(gx * 0.035 - 0.012, -gy * 0.045 - 0.006, 0.011, 0.014, 0, 0, 7); g.fill();
    const y0 = -ry + 2 * ry * (1 - o); g.fillStyle = "#dccff3"; g.beginPath(); g.moveTo(-0.2, -0.2); g.lineTo(0.2, -0.2); g.lineTo(0.2, y0 + 0.02 * s); g.quadraticCurveTo(0, y0 + 0.03, -0.2, y0 - 0.02 * s); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.024; g.beginPath(); g.moveTo(-0.2, y0 - 0.02 * s); g.quadraticCurveTo(0, y0 + 0.03, 0.2, y0 + 0.02 * s); g.stroke(); g.restore();
    g.strokeStyle = INK; g.lineWidth = 0.02; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, 7); g.stroke(); g.restore(); }); });
  return <mesh geometry={calota(0.7)} position={[0, 0, 0.503]} scale={1.006} material={toonM("#ffffff", "skin", tex, { op: 0.999 })} renderOrder={6} />; };

// ---------------------------------------------------------------- 18.5a · do lugar dele, por entre os dedos: o relógio da escola, exato, brilhando
const O185: V3 = [H[0] + 0.004, BY + 0.021, 0.045], F185 = nrm3(sub3([-1, 9.4, 24], O185)), U185: V3 = [0, F185[2], -F185[1]], R185: V3 = [-1, 0, 0];
const v185 = (x: number, y: number, d: number): V3 => add3(add3(add3(O185, F185, d), R185, x), U185, y);
const dedos = (n: number): PoseMao => { const p = MAO.punho, a = MAO.aberta; return { ...(n > 3 ? a : p), d: p.d.map((x, i) => (i < n ? a.d[i] : x)) as PoseMao["d"] }; };
const p185a = (c: Ctx): Saida => { const { t, tt } = c, z = ease("io", (tt - 0.56) / 0.2), cai = ease("in", (tt - 0.5) / 0.18), cam: Cam = { p: O185, l: [-1, 9.4, 24], fov: mix(31, 14.5, z), near: 0.03 }, n = tt < 0.16 ? 0 : tt < 0.32 ? 1 : 2, s = 0.0115;
  const pe = mixMao(dedos(n), dedos(n + 1), ease("back", (tt - 0.04 - n * 0.16) / 0.08)), qe = qMao(nrm3(add3(U185, R185, 0.16)), F185), le = v185(-0.0165, -0.0185 - 0.03 * cai, 0.062);
  const pt = pontaMao(pe, -1, Math.min(2, n) as 0 | 1 | 2), alvo = add3(le, new THREE.Vector3(...pt).multiplyScalar(s).applyQuaternion(qe).toArray() as V3), qd = qMao(nrm3(add3([1, 0, 0], U185, 0.35)), F185), tap = 0.0022 * Math.abs(Math.cos((tt - 0.12) * PI / 0.16)), ld = add3(add3(add3(pulsoEm(MAO.aponta, 1, 0, alvo, qd, s), R185, 0.0016 + tap), F185, -0.001), U185, -0.034 * cai);
  return S(cam, <><Patio18 t={t} min={949 + ease("back", (tt - 0.72) / 0.08)} /><Traco.Provider value={0.00045}>{cai < 1 ? <><MaoGigante pose={pe} p={le} q={qe} s={s} lado={-1} /><MaoGigante pose={MAO.aponta} p={ld} q={qd} s={s} lado={1} /></> : null}</Traco.Provider><Estalo p={[-0.35, 10.15, 23.6]} t={tt - 0.74} s={1.1} cam={cam.p} dur={0.24} /></>,
    { luz: dia([-1, 9, 23], 4, { dir: [-0.5, 0.8, -0.9], far: 40 }), foco: Math.exp(mix(Math.log(0.062), Math.log(25), ease("io", (tt - 0.48) / 0.18))), faixa: mix(0.04, 9, ease("io", (tt - 0.48) / 0.18)), boke: 1.1, ao: 0.02 }); };

// ---------------------------------------------------------------- 18.5b · traído pela própria obra; o bocejo engole a tela
const p185b = (c: Ctx): Saida => { const { t, tt } = c, z = ease("io", (tt - 0.24) / 0.4), boc = sm(0.24, 0.4, tt), cam: Cam = { p: [H[0] + mix(0.0105, 0.006, z), BY + mix(0.0215, 0.02, z), H[2] + mix(0.0275, 0.0188, z)], l: [H[0] + 0.0036, BY + mix(0.0192, 0.0185, z), H[2] - 0.001], fov: 38 };
  const at: AT = (u) => ({ p: seq(u, [
      [0, [F.triste, { ag: 0.8, f0: [0.05, 0.02, 0.8], f1: [0.05, 0.02, 0.8], ny: 0.2, np: -0.12, gy: 0.8, gx: -0.1, mv: 0.8, mw: 0.5, m0: M.barriga, m1: [0.5, 0.2, 0.62], h1: "aponta" }]],
      [0.2, [{ mv: 0, mo: 0.16, mw: 0.32, np: 0.05, m1: [0.3, -0.3, 0.6], h1: "solta", sh: 0.4 }], 0.08],
      [0.46, [F.grito, { mo: 1.42, mw: 0.86, mr: 0.55, te: 0, o0: 0, o1: 0, fe: -1, b0: 0.9, b1: 0.9, np: -0.2, ny: 0.12, sq: 0.1, cp: -0.14, sh: 0, tears: 0.6, ...both([0.68, 0.86, -0.02], "punho") }], 0.24]]), w: { pos: [H[0] + 0.0036, CAMA - 0.0007, H[2] - 0.004], ry: 0.05, k: KH } });
  return S(cam, <><Jardim18 t={t} /><Banco18 macro><Cama18 t={t} cam={cam.p} amassa={0.2} /><Dorm c={c} at={at} cam={cam.p} seed={14} mk={{ sobe: 1 }} vida={0.4} nos={boc < 0.5 ? <OlhosRuins a={[0.62 - 0.9 * boc, 0.72 - 0.9 * boc]} gx={-0.1} gy={0.8} /> : null} /></Banco18></>, { luz: mini(H, SOLF), ...MIN, boke: 1.5, faixa: 0.02, ao: 0.006, tremor: [0.004 * boc * Math.sin(tt * 60), 0, 0] }); };

// ---------------------------------------------------------------- 18.6a · os dois lados do banco: a bolha estoura, um acorda novinho, o outro nem dormiu
const teoAcorda: AT = (u) => ({ p: seq(u, [[0, [TD, { mo: 0.5, mr: 0.6, mw: 0.46 }]], [0.1, [F.susto, { o0: 1.15, o1: 1.15, mo: 0.2, np: -1.55 }], 0.05], [0.24, [F.alegre, { o0: 1.1, o1: 1.1, np: -1.4 }], 0.1],
  [0.5, [F.gargalha, { fe: 1, o0: 0, o1: 0, mo: 1, mw: 0.8, np: -1.6, sq: 0.07, cp: -0.3, m0: [0.3, 0.9, -0.3], m1: [0.75, 0.7, -0.3], h0: "punho", h1: "punho", f0: [0.02, 0.5, -0.5], f1: [0.02, 0.35, -0.35] }], 0.2],
  [0.86, [F.alegre, { np: -1.25, gy: -0.6, gx: -0.4, sq: 0, cp: 0, ...both([-0.2, 0.6, 0.1], "solta") }], 0.16]]), w: TW });
const gota = (i: number): V3 => { const a = rnd(i * 3 + 1) * PI * 2, b = rnd(i * 7 + 2) * PI - PI / 2; return [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)]; };
const p186a = (c: Ctx): Saida => { const { t, tt } = c, cam = cam182, r = bolhaT18(1.2), b = bolhaP(r), u = tt - 0.08, pv = ease("out", (tt - 0.3) / 0.3);
  return S(cam, <><Jardim18 t={t} /><Banco18><V c={c} at={teoAcorda} d={TEO} cam={cam.p} q={1400} semBone seed={2} /><BoneSolto p={CABIDE} /><Cama18 t={t} cam={cam.p} /></Banco18>
    <Dorm c={c} cam={cam.p} seed={5} mk={{ sobe: 1 }} at={() => ({ p: P0(DT, F.tedio, { ny: -0.62, tu: 2.1, ...both(M.barriga), mc: -0.6, o0: 0.5, o1: 0.5 }), w: deit() })} nos={<OlhosRuins a={[0.62, 0.7]} />} />
    {u < 0 ? <BolhaL p={b} r={r * (1 + 0.05 * sm(-0.06, 0, u))} cam={cam.p} /> : null}<Estalo p={b} t={u} s={0.32} cam={cam.p} dur={0.2} />
    {u > 0 && u < 0.5 ? Array.from({ length: 14 }, (_, i) => { const g = gota(i), e = ease("out", u / 0.4); return <TM key={i} geo={GEO.sph} c="#c4efff" p={[b[0] + g[0] * r * (0.9 + 0.5 * e), b[1] + g[1] * r * (0.9 + 0.5 * e) - 0.9 * u * u, b[2] + g[2] * r * (0.9 + 0.5 * e)]} s={0.014 * (1 - u / 0.5) * (0.6 + rnd(i))} ol={0.3} />; }) : null}
    <Estrelas p={[-0.45, 0.92, 0.1]} t={tt - 0.4} s={0.1} cam={cam.p} n={5} r={0.44} op={win(tt, 0.42, 1.3, 0.1)} /><Passarinho p={mix3([-1.3, 1.02, 0.3], [-0.94, BY, 0.13], pv)} ry={-1.9} s={1} t={t} voa={1 - sm(0.52, 0.6, tt)} />
    {[0, 1].map((i) => { const k = (tt - 0.62 - i * 0.2) / 0.5; return k > 0 && k < 1 ? <group key={i} rotation={[0, PI, 0]}><Nota p={[1.0 + 0.05 * k, 0.665 + 0.12 * k, -0.13]} s={0.05 * ease("back", k / 0.25) * (1 - sm(0.75, 1, k))} c={["#ff5f9a", "#2f7df0"][i]} rz={0.25 * Math.sin(k * 7 + i)} /></group> : null; })}</>,
    { luz: dia([-0.65, 0.75, 0.05], 1.4, { dir: SOLT }), foco: [-0.65, 0.82, 0.06], faixa: 0.5, boke: 0.8, ao: 0.05, sat: 0.12 * sm(0.3, 0.6, tt) }); };

// ---------------------------------------------------------------- 18.6b · de perto: cai um pingo da bolha na testa e ele nem se mexe; a pálpebra sobe até a metade e desiste
const p186b = (c: Ctx): Saida => { const { t, tt } = c, cam = camP(-0.0035, 0.0005, 0.052, 34), a = kf(tt, [[0, 0.5], [0.16, 0.5], [0.19, 0.12], [0.27, 0.46], [0.42, 0.46], [0.56, 0.82, "out"], [0.62, 0.78], [0.76, 0.34, "in"], [1, 0.32]]), pl = tt - 0.16, tp: V3 = [H[0] - 0.0062, CAMA + 0.0095, H[2] + 0.001];
  const at: AT = (u) => ({ p: seq(u, [[0, [DT, F.tedio, { ny: -0.78, np: 0.05, tu: 2.1, ...both(M.barriga), mc: -0.55, ms: 0, mw: 0.42, o0: 0.5, o1: 0.5, b0: 0.1, b1: 0.35, a0: 0.4, a1: 0.4 }]], [0.18, [{ sq: -0.05, mv: 0.7 }], 0.04], [0.3, [{ sq: 0, mv: 0 }], 0.08], [0.56, [{ b1: 0.7, b0: 0.4 }], 0.1], [0.76, [{ b1: -0.2, b0: -0.3, mc: -0.8, mw: 0.5, np: 0.14 }], 0.1]]), w: deit() });
  return S(cam, <><Jardim18 t={t} /><Banco18 macro><Cama18 t={t} cam={cam.p} amassa={0.3} /><Dorm c={c} at={at} cam={cam.p} q={1400} seed={5} vida={0.4} mk={{ sobe: 1 }} nos={<OlhosRuins a={[a, Math.min(1, a * 1.12)]} gx={0.1} />} /></Banco18>
    <Traco.Provider value={0.00016}>{pl < 0 ? <TM geo={GEO.sph} c="#c4efff" p={[tp[0], tp[1] - pl * 0.32, tp[2]]} s={[0.0021, 0.0034, 0.0021]} ol={0.5} /> : pl < 0.35 ? Array.from({ length: 9 }, (_, i) => { const w = (i / 9) * PI * 2, d = 0.03 * pl; return <TM key={i} geo={GEO.sph} c="#c4efff" p={[tp[0] + Math.cos(w) * d, tp[1] + 0.045 * pl * (0.7 + rnd(i)) - 0.22 * pl * pl, tp[2] + Math.sin(w) * d]} s={0.0013 * (1 - pl / 0.35)} ol={0.6} />; }) : null}</Traco.Provider><Sombrao u={ease("io", (tt - 0.62) / 0.24)} dir={SOLF} /></>,
    { luz: mini(H, SOLF), ...MIN, boke: 1.5, ao: 0.006 }); };

// ---------------------------------------------------------------- 18.7a · do chão do banco: o Teo no céu, com o boné na mão. «Vai do jeito que está.» Ele mostra «desta altura»; o Teo entende tchau
export const camSol: Cam = { p: [-1.082, BY + 0.0095, -0.086], l: [-1.082, BY + 0.3295, 0.914], fov: 56 };
const SIL = [0.1, 0.24, 0.36, 0.5, 0.64, 0.76, 0.9], fala18 = (u: number) => SIL.reduce((m, s, i) => Math.max(m, [0.75, 0.45, 0.5, 0.4, 0.45, 0.4, 0.8][i] * win(u, s, s + 0.05, 0.045)), 0);
const TS: World = { pos: [-0.76, 0, 1.12], ry: PI };
const forroG = new THREE.SphereGeometry(0.54, 40, 16, 0, PI * 2, 0, 1.3);
const bonMao = <group position={[0, 0.16, 0.05]} rotation={[2.5, 0, 0.25]}><group position={[0, -0.3, -0.62]}><Bone d={TEO} /><mesh geometry={forroG} rotation={[-0.14, 0, 0]} material={toonM("#8f1f17", "body", undefined, { side: THREE.BackSide })} /></group></group>;
const HS: V3 = [-1.105, BY, -0.026];
const p187a = (c: Ctx): Saida => { const { t, tt } = c, cam = camSol, fa = fala18(tt);
  const teo: AT = (u) => ({ p: { ...seq(u, [[0, [F.sorriso, { np: 0.5, ny: 0.22, m1: [0.62, 0.05, 0.62], h1: "pinca", m0: M.baixo }]], [0.16, [F.sorriso, B18.ombros, { m0: [0.72, -0.12, 0.42], h0: "aberta", np: 0.42, nr: 0.16, b0: 0.6, b1: 0.6 }], 0.12], [0.62, [{ sh: 0, nr: 0, np: 0.48, m0: M.baixo, h0: "solta" }], 0.14], [0.8, [F.alegre, { np: 0.46, m0: M.aceno, h0: "aberta", nr: -0.12 }], 0.13]]), ...(u < 1.0 ? { mo: Math.max(0.05, fa), mw: 0.42 + 0.14 * fa } : {}), e0: u > 0.7 ? 0.35 * Math.sin(u * 22) : 0 } as Pose, w: TS });
  const she: AT = (u) => ({ p: seq(u, [[0, [F.tedio, { ny: 0.1, np: -0.42, tu: 2.1, ...both(M.baixo) }]], [0.16, [{ m1: [0.5, 1.2, 0.1], h1: "aberta", sq: 0.1, p0: 0.7, p1: 0.7, np: -0.3 }], 0.12], [0.6, [{ m1: [0.78, 0.35, 0.15], sq: -0.05, p0: 0, p1: 0, ag: 0.15 }], 0.12], [0.84, [{ ...both([0.62, -0.1, 0.4], "aberta"), sh: 0.5, nr: 0.16, ag: 0 }], 0.1]]), w: { pos: HS, ry: -0.42, k: KH } });
  return S(cam, <><Patio18 t={t} min={951} /><Banco18 macro /><V c={c} d={TEO} at={teo} cam={cam.p} q={1200} seed={3} semBone mao1={bonMao} /><Dorm c={c} at={she} cam={cam.p} seed={5} mk={{ sobe: 1 }} /></>,
    { luz: dia([-0.9, 0.9, 0.6], 1.3, { dir: [-0.3, 0.55, -0.8], far: 14 }), foco: 0.5, faixa: 0.9, boke: 0.55, ao: 0.02 }); };
const B18 = { ombros: { sh: 0.9 } as PoseP };

// ---------------------------------------------------------------- 18.7b · «não, não, não», com a sombra do boné descendo
const p187b = (c: Ctx): Saida => { const { t, tt } = c, cam: Cam = { p: [HS[0] + 0.009, BY + 0.0165, HS[2] + 0.047], l: [HS[0] - 0.001, BY + 0.0152, HS[2]], fov: 37 }, x = Math.sin(tt * 21);
  const at: AT = (u) => ({ p: seq(u, [[0, [F.panico, { o0: 1, o1: 1, ny: 0.1, np: -0.18, tu: 2.1, mo: 0.55, mw: 0.5, mc: -0.3, ...both([0.3, 0.1, 0.8], "aberta") }]], [0.36, [F.susto, { np: -0.42, ny: 0, ag: 0.35, mo: 0.35, sweat: 1, ...both([0.42, 0.62, 0.5], "aberta") }], 0.12]]), w: { pos: HS, ry: 0.12, k: KH } });
  return S(cam, <><Jardim18 t={t} /><Banco18 macro /><V c={c} d={HEROI} at={(u) => { const r = at(u), z = 1 - sm(0.3, 0.42, u); return { ...r, p: { ...r.p, ny: r.p.ny + 0.32 * x * z, m0: add3(r.p.m0 as V3, [-0.42 * x * z, 0, 0]), m1: add3(r.p.m1 as V3, [0.42 * x * z, 0, 0]) } as Pose }; }} cam={cam.p} q={1024} seed={8} vida={0.3} cabeca={<OlhosRuins a={[0.95, 1]} gy={0.75 * sm(0.3, 0.4, tt)} />} /></>,
    { luz: mini(HS, SOLF), ...MIN, boke: 1.6, vin: 0.25 + 0.5 * sm(0.34, 0.6, tt), dom: <div style={{ position: "absolute", left: -300, right: -300, top: mix(-1500, -520, ease("in", (tt - 0.34) / 0.29)), height: 1400, borderRadius: "0 0 50% 50% / 0 0 34% 34%", background: "linear-gradient(#240808,#4a100d 82%,#6d1813)", opacity: tt > 0.34 ? 1 : 0, filter: "blur(4px)" }} /> }); };

// ---------------------------------------------------------------- 18.8a · o boné desce feito tampa, visto de dentro: a última coisa na luz é a mão pedindo espera
let _f: THREE.CanvasTexture | undefined; const forroT = () => (_f ??= desenho("forro-bone", 6, 2, 220, (g) => { const x = X(g); x.fillStyle = "#b52c20"; x.fillRect(-3, -1, 6, 2); x.strokeStyle = "rgba(80,8,8,0.32)"; x.lineWidth = 0.008; for (let i = -3; i < 3; i += 0.05) { x.beginPath(); x.moveTo(i, -1); x.lineTo(i, 1); x.stroke(); } for (let i = -1; i < 1; i += 0.05) { x.beginPath(); x.moveTo(-3, i); x.lineTo(3, i); x.stroke(); } for (let i = 0; i < 6; i++) { const a = -2.5 + i; x.fillStyle = "#8f1f17"; x.fillRect(a - 0.06, -1, 0.12, 2); x.strokeStyle = "#5e0f0b"; x.lineWidth = 0.014; x.beginPath(); x.moveTo(a, -1); x.lineTo(a, 1); x.stroke(); x.strokeStyle = "#ffb3a0"; x.lineWidth = 0.012; x.setLineDash([0.05, 0.035]); for (const d of [-0.042, 0.042]) { x.beginPath(); x.moveTo(a + d, -1); x.lineTo(a + d, 1); x.stroke(); } x.setLineDash([]); } }));
const domoG = (() => { let g: THREE.BufferGeometry | undefined; return () => (g ??= new THREE.SphereGeometry(1, 72, 28, 0, PI * 2, 0, PI / 2)); })();
/** forro da aba, com as costuras em arco */
const abaT = () => desenho("abaforro", 1, 1, 640, (g) => { const x = X(g); x.fillStyle = "#8f231b"; x.fillRect(-0.5, -0.5, 1, 1); x.lineCap = "round"; for (let i = 0; i < 6; i++) { x.strokeStyle = i ? "#c9786a" : "#6b1611"; x.lineWidth = i ? 0.008 : 0.03; x.setLineDash(i ? [0.03, 0.02] : []); x.beginPath(); x.arc(0, 0, 0.482 - i * 0.058, 0, 7); x.stroke(); } x.setLineDash([]); });
/** O boné do Teo por dentro, em metros: `y` = altura da borda; frente (aba) para +z. Quem está embaixo dele tem 2 cm */
export const BoneTampa: React.FC<{ x?: number; z?: number; y: number; r?: number; incl?: number }> = ({ x = -1.1, z = 0, y, r = 0.3, incl = 0 }) => <group position={[x, y, z - r]} rotation={[incl, 0, 0]}><group position={[0, 0, r]}>
  <mesh geometry={domoG()} material={toonM("#ffffff", "body", forroT(), { side: THREE.BackSide })} scale={[r, r * 0.95, r]} castShadow /><TM geo={GEO.torF} c="#ffe9d6" r={[PI / 2, 0, 0]} s={[2 * r, 2 * r, r * 1.5]} noOl /><TM geo={GEO.sph} c="#7d1712" p={[0, 0.012, r * 1.32]} r={[0.1, 0, 0]} s={[r * 1.72, 0.03, r * 1.5]} noOl /><mesh position={[0, -0.007, r * 1.32]} rotation={[PI / 2 + 0.1, 0, 0]} scale={[r * 1.7, r * 1.48, 1]} material={toonM("#ffffff", "body", abaT(), { side: THREE.DoubleSide })}><circleGeometry args={[0.5, 56]} /></mesh>
  {[[-0.62, 0.7], [0.7, 0.62], [2.6, 0.5], [-2.5, 0.55]].map(([a, th], i) => <group key={i} position={[Math.sin(a) * Math.sin(th) * r * 0.985, Math.cos(th) * r * 0.935, Math.cos(a) * Math.sin(th) * r * 0.985]}><mesh geometry={GEO.sphL} scale={0.02}><meshBasicMaterial color="#fffbe6" fog={false} /></mesh><TM geo={GEO.tor} c="#e9d7a0" s={0.026} q={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(Math.sin(a) * Math.sin(th), Math.cos(th), Math.cos(a) * Math.sin(th)))} noOl /></group>)}
</group></group>;
const p188a = (c: Ctx): Saida => { const { t, tt } = c, cam = camSol, d = kf(tt, [[0, 0.5], [0.12, 0.44], [0.46, 0.13, "in"], [0.6, 0.075], [0.72, 0, "in"], [2, 0]]), esc = sm(0.42, 0.012, d);
  const she: AT = (u) => ({ p: seq(u, [[0, [F.susto, { np: -0.4, ...both([0.5, 0.5, 0.4], "aberta") }]], [0.18, [corre(u * 9, 0.8), { np: -0.15, m1: [0.05, 0.42, 0.98], h1: "aberta" }], 0.12], [0.42, [F.panico, { ag: 0.25, f0: [0.1, 0, 0.5], f1: [0.1, 0, -0.45], m1: [0.02, 0.5, 1], h1: "aberta", m0: [0.5, -0.4, -0.3], np: -0.1, sq: 0.06 }], 0.12], [0.62, [{ ag: 0.62, np: 0.2, m1: [0.02, -0.15, 1.05] }], 0.12]]), w: { pos: add3(HS, [-0.004 * sm(0.14, 0.44, u), 0, 0.008 * sm(0.14, 0.44, u)]), ry: -0.95, k: KH } });
  return S(cam, <><Patio18 t={t} min={951} /><Banco18 macro /><V c={c} d={TEO} at={() => ({ p: P0(F.sorriso, { np: 0.5, ny: 0.15, ...both([-0.05, 0.42, 0.95]) }), w: TS })} cam={cam.p} q={900} seed={3} semBone /><BoneTampa x={-1.09} z={0.01} y={BY + 0.016 + d} incl={0.28 * sm(0, 0.4, d)} /><V c={c} d={HEROI} at={she} cam={cam.p} q={900} seed={8} vida={0.3} /></>,
    { luz: dia([-1.1, BY, 0.02], 0.4, { dir: [-0.12, mix(0.7, 0.16, esc), 1], far: 6, amb: mix(1.5, 0.62, esc), i: mix(2.2, 2.6, esc) }), foco: 0.07, faixa: 0.3, boke: 0.5, ao: 0.01, vin: 0.3 + 0.4 * esc, dom: <Clarao op={sm(0.7, 0.84, tt) * 0.94} c="#0b0410" />, tremor: tremor(tt, [[0.72, 0.06]]) }); };

// ---------------------------------------------------------------- 18.8b · por fora: o Teo ajeita o boné com as duas mãos, o raio-x mostra quem está lá, e ele sai assobiando
const p188b = (c: Ctx): Saida => { const { t, tt } = c, sai = Math.max(0, tt - 0.5), x0 = -0.8 - 0.62 * sai * sai * 1.4, rx = ease("io", (tt - 0.3) / 0.16), cam: Cam = { p: [-1.12, 1.3, -1.45], l: [-0.92, 1.6, 0.9], fov: 41 }, aj = 0.2 * Math.sin(tt * 26) * (1 - sm(0.2, 0.34, tt));
  const at: AT = (u) => ({ p: seq(u, [[0, [F.dor, { o0: 0, o1: 0, fe: 1, np: 0.12, ...both([-0.02, 0.8, 0.34]), h0: "pinca", h1: "pinca", sq: -0.06 }]], [0.16, [F.sorriso, { np: -0.02, nr: 0.1, sq: 0.03 }], 0.1], [0.34, [F.sorriso, { mr: 1, mo: 0.2, mw: 0.24, mc: 0, b0: 0.5, b1: 0.5, nr: -0.06, gx: 0.6, ...both(M.quadril), sq: 0 }], 0.14], [0.54, [anda(sai * 9, 0.9), { mr: 1, mo: 0.2, mw: 0.24, nr: 0.06 * Math.sin(u * 14) }], 0.1]]), w: { pos: [x0, 0.03 * Math.abs(Math.sin(sai * 9)), 0.92], ry: PI + 0.75 * sm(0.46, 0.66, u) } });
  return S(cam, <><Patio18 t={t} min={952}>{TURMA.slice(1, 5).map((d, k) => <V key={d.id} c={c} d={d} lod={2} q={160} cam={cam.p} seed={k} semMola at={(x) => ({ p: P0(F.alegre, corre(x * 10 + k * 2, 0.8)), w: W(-3.4 + k * 1.9 + 1.2 * x * (k % 2 ? 1 : -1), -1 - (k % 2) * 2.2, k % 2 ? PI / 2 : -PI / 2) })} />)}</Patio18><Banco18 />
    <V c={c} d={TEO} at={at} cam={cam.p} q={1200} seed={3} bone={-0.16 * (1 - sm(0, 0.16, tt)) + 0.1 * aj} raiox={rx} cabeca={rx > 0.05 ? <Piloto pose={P0(PILOTO.segura, F.panico, both([0.62, 0.5, 0.62], "aberta"), { ag: 0.2, np: -0.05, sweat: 1, ny: 0.35 * Math.sin(tt * 16) })} t={tt} cam={cam.p} solto={[true, true]} /> : null} />
    {[0, 1, 2].map((i) => { const u = (tt - 0.42 - i * 0.16) / 0.5; return u > 0 && u < 1 ? <Nota key={i} p={[x0 - 0.34 - 0.24 * u, 1.3 + 0.34 * u + 0.05 * Math.sin(u * 9 + i), 0.6]} s={0.15 * ease("back", u / 0.25) * (1 - sm(0.75, 1, u))} c={["#ffd43a", "#ff5f9a", "#2fd0c0"][i]} rz={0.25 * Math.sin(u * 7 + i)} /> : null; })}</>,
    { luz: dia([-0.9, 1.2, 0.7], 1.7, { dir: [-0.45, 0.75, -0.8] }), foco: [x0, 1.4, 0.7], faixa: 0.8, boke: 1.1, ao: 0.06, tremor: tremor(tt, [[0.02, 0.05]]) }); };
/** notinha de assobio (colcheia), sem letra */
const Nota: React.FC<{ p: V3; s: number; c: string; rz: number }> = ({ p, s, c, rz }) => <group position={p} rotation={[0, PI, rz]} scale={s}><TM geo={GEO.sph} c={c} p={[0, 0, 0]} r={[0, 0, 0.4]} s={[0.52, 0.38, 0.2]} /><TM geo={GEO.capo} c={c} p={[0.21, 0.42, 0]} s={[0.1, 0.38, 0.1]} /><TM geo={GEO.capo} c={c} p={[0.34, 0.72, 0]} r={[0, 0, 0.95]} s={[0.1, 0.16, 0.1]} /></group>;

// ---------------------------------------------------------------- 18.8c · lá dentro, só os olhos: quatro badaladas ao longe, preto
const BAD = [0.06, 0.22, 0.38, 0.54];
const p188c = (c: Ctx): Saida => { const { tt } = c, b = Math.max(...BAD.map((x) => win(tt, x, x + 0.03, 0.05))), n = BAD.filter((x) => tt >= x).length, ab = kf(tt, [[0, 1], [0.56, 1.06], [0.68, 0.02, "in"], [2, 0]]), gx = [0, -26, 24, -10, 0][n], gy = -20 - 10 * n, cx = 960, cy = 590 - 10 * b, ap = 1 - sm(0.68, 0.76, tt);
  return S({ p: [0, 0, 3], l: [0, 0, 0], fov: 40 }, null, { dom: <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}><defs><radialGradient id="esc18" cx="50%" cy="56%" r="60%"><stop offset="0" stopColor="#2b1420" /><stop offset="0.55" stopColor="#150a14" /><stop offset="1" stopColor="#070309" /></radialGradient></defs><rect width="1920" height="1080" fill="#070309" /><g opacity={ap}><rect width="1920" height="1080" fill="url(#esc18)" />
    {BAD.map((x, i) => { const u = (tt - x) / 0.5; return u > 0 && u < 1 ? <circle key={i} cx={cx} cy={cy} r={mix(260, 1150, u)} fill="none" stroke="#6b3a52" strokeWidth={10 * (1 - u)} opacity={0.7 * (1 - u)} /> : null; })}
    <path d={`M ${cx - 320} ${cy + 40} C ${cx - 330} ${cy - 250}, ${cx - 150} ${cy - 330}, ${cx - 20} ${cy - 330} L ${cx + 22} ${cy - 418} L ${cx - 2} ${cy - 414} L ${cx + 74} ${cy - 520} L ${cx + 58} ${cy - 442} L ${cx + 86} ${cy - 446} L ${cx + 62} ${cy - 326} L ${cx + 150} ${cy - 296} C ${cx + 290} ${cy - 210}, ${cx + 325} ${cy - 80}, ${cx + 320} ${cy + 40} C ${cx + 315} ${cy + 260}, ${cx + 160} ${cy + 330}, ${cx} ${cy + 330} C ${cx - 160} ${cy + 330}, ${cx - 315} ${cy + 260}, ${cx - 320} ${cy + 40} Z`} fill="#331d30" stroke="#5d3450" strokeWidth={5} strokeLinejoin="round" /><g transform={`translate(${cx - 214} ${cy + 168}) rotate(-24)`} opacity={0.55}><rect x={-46} y={-17} width={92} height={34} rx={17} fill="#8d6350" /><rect x={-15} y={-17} width={30} height={34} fill="#a87c66" /></g>
    {[-1, 1].map((s) => <g key={s} transform={`translate(${cx + s * 112} ${cy + 10})`}><clipPath id={`o18${s}`}><ellipse rx={74} ry={Math.max(1, 108 * ab)} /></clipPath><ellipse rx={74} ry={Math.max(4, 108 * ab)} fill="#fff6f2" /><g clipPath={`url(#o18${s})`}><ellipse rx={74} ry={108} fill="none" stroke="#f79aa2" strokeWidth={26} opacity={0.7} /><ellipse cx={gx} cy={gy} rx={22 - 5 * b} ry={27 - 6 * b} fill="#140a18" /><circle cx={gx - 7} cy={gy - 9} r={7} fill="#ffffff" /></g></g>)}
    {[-1, 1].map((s) => <path key={`s${s}`} d={`M ${cx + s * 176} ${cy - 122 - 12 * b} Q ${cx + s * 120} ${cy - 176 - 12 * b}, ${cx + s * 58} ${cy - 172 - 12 * b}`} fill="none" stroke="#8a6076" strokeWidth={15} strokeLinecap="round" />)}</g></svg> }); };

export const CENA18B: Plano[] = [
  { id: "18.5a", t0: 630.15, f: p185a }, { id: "18.5b", t0: 631.0, f: p185b },
  { id: "18.6a", t0: 631.77, f: p186a }, { id: "18.6b", t0: 632.97, f: p186b },
  { id: "18.7a", t0: 633.87, f: p187a }, { id: "18.7b", t0: 634.87, f: p187b },
  { id: "18.8a", t0: 635.48, f: p188a }, { id: "18.8b", t0: 636.35, f: p188b }, { id: "18.8c", t0: 637.33, f: p188c },
];
