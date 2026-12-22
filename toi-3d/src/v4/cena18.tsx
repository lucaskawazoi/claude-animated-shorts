// Cena 18 · dormir não se manda, primeira metade (617,85 → 630,15): os dois deitam no banco, o Teo apaga em um segundo, os patos, os cinco carimbos.
// A segunda metade (18.5 → 18.8) está em cena18b.tsx; o cenário, a cama e o pato do sonho, em lugar-banco.tsx.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { G } from "../paint";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, rnd, sm, win } from "./num";
import { Def, F, M, P, Pose, PoseP, World, corre, naCabeca, seq, solve } from "./cena-util";
import { GEO, INK, TM, Traco, desenho, toonM, useTubo } from "./malha";
import { HEROI, TEO, TURMA } from "./elenco";
import { Bone } from "./ator";
import { Clarao, Estalo, Impacto, Poeira, Riscos, tremor } from "./efeitos";
import { Nuvem } from "./mundo";
import { Sino } from "./coisas";
import { AT, P0, S, V, W, both, dia } from "./l1-util";
import { BY, Banco18, BolhaL, CAMA, Cama18, DEITA, Folhona, H, Jardim18, KH, Mascara, Patio18, PatoSonho, SOL14, SOL15, SOLF, Sombrao, noBanco } from "./lugar-banco";

const X = (g: G) => g as unknown as CanvasRenderingContext2D;
export const mini = (alvo: V3, dir: V3, r = 0.13) => dia(alvo, r, { far: 8, dir });
export const MIN = { faixa: 0.06, boke: 2.4, ao: 0.008 };
/** o herói de 2 cm com a máscara de dormir */
export const Dorm: React.FC<{ c: Ctx; at: AT; cam: V3; mk?: { sobe?: number; canto?: number } | null; q?: number; seed?: number; nos?: React.ReactNode } & Record<string, any>> = ({ mk = {}, nos, q = 1024, ...r }) => <V {...(r as any)} q={q} d={HEROI} cabeca={<>{mk ? <Mascara {...mk} /> : null}{nos}</>} />;
export const deit = (o: Partial<World> = {}): World => ({ pos: DEITA, ry: PI / 2, k: KH, ...o });
export const DT: PoseP = { fx: -PI / 2, ag: 0.02, f0: [0.02, 0, 0], f1: [0.02, 0, 0] };

// ---------------- o Teo de bruços do outro lado (cabeça para −x, queixo nas luvas, rosto virado para a cama do herói) ----------------
export const TD: PoseP = P(F.dormindo, { fx: PI / 2, np: -1.4, ...both([-0.2, 0.6, 0.1], "solta"), f0: [0.02, 0, 0], f1: [0.02, 0, 0] }), TW: World = { pos: [0.15, 0.105, 0.03], ry: -PI / 2 };
/** sol de mentira para o rosto dele, que olha para −x */
export const SOLT: V3 = [-0.6, 0.8, 0.5];
/** onde o boné fica pendurado no encosto */
export const CABIDE: V3 = [-0.75, 1.09, -0.27];
export const BoneSolto: React.FC<{ p: V3; r?: V3 }> = ({ p, r = [0.05, 0.25, 0.1] }) => <group position={p} rotation={r} scale={TEO.k}><Traco.Provider value={0.0105}><group position={[0, -0.25, 0]}><Bone d={TEO} /></group></Traco.Provider></group>;
/** rastro branco de quem voa */
const Rastro: React.FC<{ f: (u: number) => V3; t: number; de: number; r: number; d?: number; op?: number }> = ({ f, t, de, r, d = 0.16, op = 0.9 }) => { const tb = useTubo(18, 8), a = Math.max(de, t - d); if (t - a < 0.02 || op <= 0.02) return null; const ps = Array.from({ length: 18 }, (_, i) => new THREE.Vector3(...f(mix(a, t, i / 17)))); return <mesh geometry={tb.set(ps, (u) => { const q = r * u; return [q, q]; }, new THREE.Vector3(0, 0, 1))}><meshBasicMaterial color="#ffffff" transparent opacity={op} /></mesh>; };

// ---------------------------------------------------------------- 18.1a · o relógio bate as duas; a cama dele pronta, bocejo de profissional, a sombra do amigo
const a181: AT = (u) => { const d = ease("io", (u - 1.3) / 0.2), tapa = u < 0.52 ? Math.abs(Math.sin(u * 14)) : 0;
  const p = seq(u, [
    [0, [F.sorriso, { ag: 0.8, f0: [0.05, 0.02, 0.8], f1: [0.05, 0.02, 0.8], ny: 0.75, np: 0.14, nr: 0.12, cr: 0.16, m0: M.barriga, h1: "aberta", m1: [0.5, -0.3, -0.7], gx: 0.35, gy: -0.3 }]],
    [0.56, [F.grito, { o0: 0, o1: 0, fe: -1, mo: 1, mw: 0.6, mc: 0, b0: 0.75, b1: 0.75, np: -0.3, ny: 0.6, nr: 0, cr: 0, sq: 0.09, cp: -0.16, ...both([0.6, 0.86, 0.02], "punho") }], 0.2],
    [0.93, [F.sorriso, { o0: 0.45, o1: 0.45, mc: 0.6, np: 0.02, ny: 0.7, sq: 0, cp: 0, m0: M.barriga, m1: [-0.16, 0.86, 0.42], h0: "solta", h1: "punho" }], 0.14],
    [1.07, [F.sorriso, { mc: 1, mw: 0.7, np: 0.14, m1: [-0.24, 0.46, 0.66], sq: -0.06 }], 0.07],
    [1.26, [{ np: 0, sq: 0, m0: M.barriga, m1: M.barriga, h0: "solta", h1: "solta" }], 0.14],
    [1.5, [{ f0: [0.02, 0, 0], f1: [0.02, 0, 0], ag: 0.02, ny: 0.95, np: 0.2 }], 0.14],
    [1.74, [F.espanto, { o0: 1.2, o1: 1.2, mo: 0, mc: -0.1, mw: 0.3, gy: 0.9, gx: -0.5, ny: 0.8, np: 0.05, m1: [-0.12, 0.66, 0.62], h1: "pinca" }], 0.1]]);
  const s: V3 = [H[0] + 0.0045, CAMA - 0.0007, H[2]]; return { p: { ...p, fx: (-PI / 2) * d } as Pose, w: { pos: mix3(s, DEITA, d), ry: mix(PI / 2 + 0.55, PI / 2, d), k: KH, w1: [[H[0] - 0.0135, CAMA + 0.0048 + 0.0022 * tapa, H[2] - 0.002], 1 - sm(0.46, 0.56, u)] } }; };
const cam181: Cam = { p: [-1.125, BY + 0.016, -0.028], l: [-1.118, BY + 0.0255, 0.05], fov: 38 };
const p181a = (c: Ctx): Saida => { const { t, tt } = c, cam = cam181, f = ease("io", (tt - 0.3) / 0.22), min = 839 + ease("back", (tt - 0.1) / 0.1);
  return S(cam, <><Patio18 t={t} min={min} /><Banco18 macro><Cama18 t={t} cam={cam.p} amassa={0.25 * sm(1.42, 1.5, tt)} /><Dorm c={c} at={a181} cam={cam.p} seed={3} mk={{ sobe: 1 - ease("back", (tt - 1.0) / 0.1), canto: ease("back", (tt - 1.72) / 0.12) }} /></Banco18>
    <Estalo p={[H[0] - 0.003, CAMA + 0.018, H[2] - 0.006]} t={tt - 1.07} s={0.014} cam={cam.p} tras /><Sombrao u={ease("io", (tt - 1.5) / 0.22)} dir={SOL14} /></>,
    { luz: mini(H, SOL14), foco: Math.exp(mix(Math.log(24), Math.log(0.079), f)), faixa: mix(6, 0.05, f), boke: 1.5, ao: 0.008 }); };

// ---------------------------------------------------------------- 18.1b · o Teo deita na outra ponta: o banco vira gangorra e ele sai voando
const teoCai: AT = (u) => { const y = kf(u, [[0, 0.55], [0.14, 0, "in"], [0.26, 0.05, "out"], [0.38, 0, "in"], [1, 0]]); return { p: { ...seq(u, [
    [0, [F.alegre, { np: -1.1, m0: [0.35, 0.85, -0.1], m1: [0.9, 0.35, -0.1], h0: "aberta", h1: "aberta", f0: [0.2, 0.2, -0.2], f1: [0.2, 0.3, -0.3] }]],
    [0.15, [F.gargalha, { sq: -0.14, np: -1.3, m0: [0.3, 0.8, 0.35], m1: [0.85, 0.35, 0.45], f0: [0.2, 0.3, -0.4], f1: [0.2, 0.4, -0.5] }], 0.05],
    [0.27, [{ sq: 0.05, np: -1.45, m0: [0.3, 0.85, 0.1], m1: [0.8, 0.45, 0.15] }], 0.1],
    [0.42, [F.alegre, { sq: 0, np: -1.4, ...both([-0.2, 0.6, 0.1], "solta"), f0: [0.02, 0.5, -0.5], f1: [0.02, 0.35, -0.35] }], 0.16]]), fx: PI / 2 } as Pose, w: { pos: [TW.pos[0], 0.105 + y, TW.pos[2]], ry: -PI / 2 } }; };
const incl = (u: number) => kf(u, [[0, 0], [0.14, 0], [0.22, 0.13, "out"], [0.36, 0.11], [0.5, -0.012, "in"], [0.57, 0.02], [0.64, 0], [2, 0]]);
const VOO = 0.17, vooB = (u: number): V3 => u < VOO ? noBanco([H[0] - 0.004, CAMA + 0.004, H[2]], incl(u)) : kf3(u, [[VOO, noBanco([H[0] - 0.004, CAMA + 0.004, H[2]], incl(VOO))], [0.3, [-1.5731, 0.802, 0.902], "out"], [0.45, [-1.5785, 0.799, 0.9129], "sm"], [0.72, [-1.13, 0.64, 0.1], "in"]]);
const heroiVoa: AT = (u) => { const no = u >= VOO, v = vooB(u), lente = win(u, 0.29, 0.45, 0.05); const p = seq(u, [
    [0, [F.espanto, { ...DT, mo: 0, mc: -0.1, mw: 0.3, gy: 0.9, ny: -0.7, m0: M.barriga, m1: M.barriga }]],
    [VOO + 0.02, [F.susto, { ...both([0.95, 0.5, 0.2]), f0: [0.6, 0.2, 0.2], f1: [0.6, 0.35, -0.1], ny: 0 }], 0.05],
    [0.5, [F.panico, both([0.7, 0.75, 0.3])], 0.08]]);
  const gira = no ? kf(u, [[VOO, -PI / 2], [0.3, -PI * 2, "out"], [0.45, -PI * 2 - 0.25], [0.72, -PI * 4 - 0.4, "in"]]) : -PI / 2;
  return { p: { ...p, fx: gira, sq: 0.18 * (no ? 1 - lente : 0) } as Pose, w: no ? { pos: add3(v, [0, -0.005, 0]), ry: mix(PI / 2, -0.54, sm(VOO, 0.28, u)), k: KH } : { pos: add3(v, [0.009, -0.0073, 0]), ry: PI / 2, k: KH } }; };
const mascVoa = (u: number): V3 => add3(vooB(Math.max(VOO, u - 0.05)), [0.03 * sm(0.2, 0.4, u), 0.028 * sm(0.18, 0.32, u), -0.02]);
/** máscara solta no ar */
const MascaraSolta: React.FC<{ p: V3; r: V3; k?: number }> = ({ p, r, k = KH }) => <Traco.Provider value={0.018 * k}><group position={p} rotation={r} scale={k}><group position={[0, 0, -0.42]}><Mascara /></group></group></Traco.Provider>;
const p181b = (c: Ctx): Saida => { const { t, tt } = c, th = incl(tt), cam: Cam = { p: [-1.62, 0.8, 0.98], l: [-0.42, 0.79, 0.04], fov: 42 }, volta = ease("in", (tt - 0.4) / 0.2), perto = tt > 0.25 && tt < 0.5, pul = kf(tt, [[0, 0], [VOO, 0], [0.3, 0.03, "out"], [0.44, 0.02], [0.56, 0, "in"]]);
  return S(cam, <><Jardim18 t={t} /><Banco18 th={th}><V c={c} at={teoCai} d={TEO} cam={cam.p} q={1024} semBone seed={2} /><BoneSolto p={add3(mix3([-0.5, kf(tt, [[0, 1.75], [0.14, 1.5], [0.4, 2, "out"]]), 0], CABIDE, volta), [0, 0.03 * win(tt, 0.62, 0.64, 0.03), 0])} r={[0.05, 0.25 + 5 * (1 - volta), 0.1 + 0.7 * (1 - volta)]} /><Cama18 t={t} cam={cam.p} pula={pul} travesseiro={[[-0.004 * sm(0.2, 0.4, tt), pul * 1.4, 0.004], [pul * 30, 0, pul * 24]]} /></Banco18>
    <Dorm c={c} at={heroiVoa} cam={cam.p} q={1024} seed={9} mk={tt < VOO ? { canto: 1 } : null} />{tt >= VOO ? <MascaraSolta p={mascVoa(tt)} r={[tt * 9, 0.4, tt * 6]} /> : null}<Rastro f={vooB} t={tt} de={VOO} r={0.006} op={0.9 * (1 - sm(0.26, 0.33, tt))} />
    <Poeira p={[-0.35, BY + 0.02, 0.24]} t={tt - 0.14} s={0.16} n={12} dur={0.5} /><Poeira p={[-0.95, 0.02, 0.2]} t={tt - 0.5} s={0.1} n={8} dur={0.4} /></>,
    { luz: dia([-0.5, 0.75, 0.1], 1.7, { dir: SOLT }), foco: perto ? vooB(tt) : [-0.6, 0.82, 0.1], faixa: perto ? 0.05 : 0.6, boke: 1.1, ao: 0.07, tremor: tremor(tt, [[0.14, 0.12], [0.5, 0.05]]) }); };

// ---------------------------------------------------------------- 18.1c · cai de volta já deitado; a máscara chega depois; «boa noite» com a mão
const POUSA = 0.24, a181c: AT = (u) => { const cai = kf(u, [[0, 0.055], [POUSA, 0, "in"], [POUSA + 0.1, 0.0035, "out"], [POUSA + 0.19, 0, "in"], [2, 0]]), p = seq(u, [
    [0, [F.panico, { ...both([0.8, 0.7, 0.3]), f0: [0.5, 0.3, 0.2], f1: [0.5, 0.1, -0.2] }]],
    [POUSA, [F.dor, { sq: -0.22, ...both([0.8, 0.1, -0.05]), f0: [0.3, 0.05, 0.25], f1: [0.3, 0.05, 0.1], ny: -0.85, np: 0.2 }], 0.05],
    [POUSA + 0.1, [F.sorriso, { o0: 0, o1: 0, sq: 0.05, mc: 0.95, mw: 0.7 }], 0.08],
    [0.45, [{ sq: 0, f0: [0.02, 0, 0], f1: [0.02, 0, 0], m0: M.barriga, m1: M.barriga }], 0.12],
    [0.6, [{ m0: [0.22, 0.42, 0.92], h0: "aberta", ny: -0.7, e0: 0 }], 0.12]]);
  return { p: { ...p, fx: -PI / 2 - (u < POUSA ? (1 - u / POUSA) * PI * 3 : 0), h0: u > 0.55 ? "aberta" : p.h0 } as Pose, w: deit({ pos: add3(DEITA, [0.012 * (1 - cl(u / POUSA)), cai, 0]) }) }; };
export const camP = (x = 0, y = 0, d = 0.09, fov = 38): Cam => ({ p: [H[0] + 0.012 + x, BY + 0.02 + y, H[2] + d], l: [H[0] + x, BY + 0.0125 + y, H[2]], fov });
const p181c = (c: Ctx): Saida => { const { t, tt } = c, cam = camP(0.002, 0.001), puf = kf(tt, [[0, 0], [POUSA, 0], [POUSA + 0.04, 1, "out"], [POUSA + 0.2, 0.2], [2, 0.25]]), mt = 0.47, ch = cl(tt / mt), mp: V3 = [mix(H[0] + 0.004, H[0] - 0.0058, ch), CAMA + 0.004 + 0.052 * (1 - ch * ch), H[2] + 0.0035];
  return S(cam, <><Jardim18 t={t} /><Banco18 macro><Cama18 t={t} cam={cam.p} amassa={puf} travesseiro={[[0, 0.006 * win(tt, POUSA, POUSA + 0.12, 0.06), 0], [0, 0, 0.2 * win(tt, POUSA, POUSA + 0.12, 0.06)]]} /><Dorm c={c} at={a181c} cam={cam.p} seed={5} mk={tt < mt ? null : {}} />{tt < mt ? <MascaraSolta p={mp} r={[-PI / 2 + 0.6 * (1 - ch) + 0.5 * Math.sin(tt * 16) * (1 - ch), -0.7 * ch, 0.5 * Math.cos(tt * 13) * (1 - ch)]} /> : null}</Banco18>
    <Rastro f={(u) => add3(a181c(u).w.pos, [-0.005, 0.005, 0])} t={tt} de={0} r={0.0042} d={0.12} op={1 - sm(POUSA, POUSA + 0.08, tt)} /><Poeira p={[H[0] - 0.002, CAMA, H[2] + 0.012]} t={tt - POUSA} s={0.0085} n={11} dur={0.42} /></>,
    { luz: mini(H, SOLF), ...MIN, boke: 1.5, tremor: tremor(tt, [[POUSA, 0.05]]) }); };

// ---------------------------------------------------------------- 18.2a · o Teo cruza as mãos e apaga; a bolha cresce até encostar na cama do outro
const teoApaga: AT = (u) => { const b = 0.09 * Math.sin(u * 20) * (1 - sm(0.2, 0.32, u)); return { p: seq(u, [[0, [TD, F.alegre, { f0: [0.02, 0.42 + b, -0.42 - b], f1: [0.02, 0.42 - b, -0.42 + b] }]], [0.14, [F.sorriso], 0.1], [0.3, [F.dormindo, { mo: 0.5, mr: 0.6, mw: 0.46 }], 0.045], [0.36, [{ f0: [0.02, 0, 0] }], 0.1], [0.47, [{ f1: [0.02, 0, 0] }], 0.1]]), w: TW }; };
export const nariz = (() => { let v: V3 | undefined; return () => (v ??= naCabeca(TEO, solve(TEO, P0(TD), TW), [0.03, -0.1, 0.52])); })();
/** raio da bolha do Teo: cresce e respira com o ronco */
export const bolhaT18 = (u: number) => 0.17 * ease("out", (u - 0.33) / 0.6) + (u > 0.9 ? 0.007 * Math.sin((u - 0.9) * 7) : 0);
/** centro dela: pendurada no nariz, para o lado da cama do herói */
export const bolhaP = (r: number): V3 => add3(nariz(), [-0.684 * r, -0.489 * r, -0.44 * r]);
export const cam182: Cam = { p: [-1.33, 0.655, 0.74], l: [-0.62, 0.77, 0.02], fov: 48 };
const p182a = (c: Ctx): Saida => { const { t, tt } = c, cam = cam182, r = bolhaT18(tt);
  return S(cam, <><Jardim18 t={t} /><Banco18><V c={c} at={teoApaga} d={TEO} cam={cam.p} q={1400} semBone seed={2} vida={1.4} /><BoneSolto p={CABIDE} /><Cama18 t={t} cam={cam.p} /></Banco18><Dorm c={c} cam={cam.p} seed={5} at={(u) => ({ p: P0(DT, F.sorriso, { ny: -0.6, m1: M.barriga, m0: [0.3 + 0.12 * Math.sin(u * 13), 0.42, 0.88], h0: "aberta" }), w: deit() })} /><BolhaL p={bolhaP(r)} r={r} cam={cam.p} /></>,
    { luz: dia([-0.65, 0.75, 0.05], 1.4, { dir: SOLT }), foco: [-0.65, 0.82, 0.06], faixa: 0.5, boke: 0.9, ao: 0.05 }); };

// ---------------------------------------------------------------- 18.2b · a mão de boa noite ainda no ar; a bolha encosta e empurra; inveja; ele aperta os olhos
const p182b = (c: Ctx): Saida => { const { t, tt } = c, cam = camP(0.004, 0, 0.082), emp = 0.0035 * ease("out", (tt - 0.05) / 0.2) + 0.0009 * Math.sin(tt * 8), rb = 0.17;
  const at: AT = (u) => { const p = seq(u, [[0, [DT, F.sorriso, { ny: -0.75, m1: M.barriga, m0: [0.22, 0.42, 0.92], h0: "aberta" }]], [0.12, [F.espanto, { mo: 0.12, gx: 0.8, ny: -0.5, sq: -0.05, k0: 0.6, k1: 0.6 }], 0.08], [0.36, [F.tedio, { gx: 0.8, gy: 0.15, mc: -0.5, ms: -0.4, o0: 0.5, o1: 0.62, ny: -0.62, m0: [0.4, -0.1, 0.7], h0: "solta" }], 0.14], [0.56, [F.forca, { o0: 0, o1: 0, fe: 0, mo: 0, mv: 0.9, mw: 0.4, te: 0, b0: -0.6, b1: -0.6, ny: -0.8, np: 0.12, sh: 0.5, ...both(M.barriga, "punho") }], 0.09]]); return { p, w: deit({ pos: add3(DEITA, [-emp, 0, 0]) }) }; };
  return S(cam, <><Jardim18 t={t} /><Banco18 macro><Cama18 t={t} cam={cam.p} amassa={0.25} ronca={Math.sin(tt * 8)} /><Dorm c={c} at={at} cam={cam.p} seed={5} mk={{ sobe: ease("back", (tt - 0.02) / 0.1) }} /></Banco18><BolhaL p={[H[0] + 0.0235 - emp * 1.2 + rb, BY + 0.05, H[2] + 0.004]} r={rb} cam={[H[0] + rb, BY + 0.05, 2]} fina /></>,
    { luz: mini(H, SOLF), ...MIN, boke: 1.5 }); };

// ---------------------------------------------------------------- 18.3a · visto de cima, como página de livro: os patos pulam a cerca no balão do pensamento
/** câmera a pino sobre a cama: o alto da tela é a ponta do banco (−x), a direita é −z */
const aPino = (x: number, z: number, alt: number, fov = 34): Cam => ({ p: [x + 0.0015, BY + alt, z], l: [x, BY, z], fov });
const Q_PINO = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0)));
let _n: THREE.CanvasTexture | undefined; const nuvemT = () => (_n ??= desenho("nuvem-sonho", 10.4, 5.6, 190, (g) => { const x = X(g), bolas = (d: number) => { x.beginPath(); for (let i = 0; i < 17; i++) { const a = (i / 17) * PI * 2, r = 0.95 + 0.18 * rnd(i * 3) - d, cx = 3.85 * Math.cos(a), cy = 1.6 * Math.sin(a); x.moveTo(cx + r, cy); x.arc(cx, cy, r, 0, PI * 2); } x.moveTo(3.95 - d, 0); x.ellipse(0, 0, 3.95 - d, 1.75 - d, 0, 0, PI * 2); };
  bolas(-0.075); x.fillStyle = INK; x.fill(); bolas(0); x.fillStyle = "#ffffff"; x.fill(); x.save(); bolas(0.2); x.clip(); const gr = x.createLinearGradient(0, -2.6, 0, 1.4); gr.addColorStop(0, "#ff9fcb"); gr.addColorStop(0.6, "#ffd7dd"); gr.addColorStop(1, "#fff2cf"); x.fillStyle = gr; x.fillRect(-6, -3, 12, 6);
  for (const [cx, cy, r] of [[-1.9, -0.9, 0.34], [2.5, -0.55, 0.42], [0.7, -1.7, 0.3]]) { x.fillStyle = "rgba(255,255,255,0.9)"; x.beginPath(); for (const [dx, dy, q] of [[-1, 0.1, 0.7], [0, -0.2, 1], [1, 0.1, 0.75]]) { x.moveTo(cx + dx * r + q * r, cy + dy * r); x.arc(cx + dx * r, cy + dy * r, q * r, 0, PI * 2); } x.fill(); }
  x.fillStyle = "#fff6b8"; x.beginPath(); x.arc(-3.3, -1.35, 0.52, 0, PI * 2); x.fill(); x.fillStyle = "#ffb3d2"; x.beginPath(); x.arc(-3.06, -1.5, 0.45, 0, PI * 2); x.fill(); for (let i = 0; i < 16; i++) { const cx = -4 + 8 * rnd(i * 7), cy = -2.3 + 1.8 * rnd(i * 3), r = 0.05 + 0.05 * rnd(i); x.fillStyle = "#fffbe0"; x.beginPath(); for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2, q = k % 2 ? r * 0.35 : r * 1.4; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.fill(); }
  x.fillStyle = "#c9f5d9"; x.beginPath(); x.ellipse(-2.6, 2.7, 3.4, 2.1, 0, 0, PI * 2); x.fill(); x.beginPath(); x.ellipse(3, 2.6, 3, 1.9, 0, 0, PI * 2); x.fill(); x.fillStyle = "#8fe0ae"; x.beginPath(); x.ellipse(0, 4.1, 7.5, 2.95, 0, 0, PI * 2); x.fill(); x.restore(); }));
const Numero: React.FC<{ n: number; p: V3; t: number; s?: number }> = ({ n, p, t, s = 1 }) => { const tx = desenho(`num18-${n}`, 1.2, 1.4, 300, (g) => { const x = X(g); x.save(); x.translate(0, 0.42); x.scale(0.01, 0.01); x.font = "800 128px Baloo"; x.textAlign = "center"; x.lineJoin = "round"; x.lineWidth = 30; x.strokeStyle = INK; x.strokeText(String(n), 0, 0); x.lineWidth = 17; x.strokeStyle = "#ffffff"; x.strokeText(String(n), 0, 0); x.fillStyle = ["#ff5f9a", "#2f7df0", "#ff8a1f", "#22b07d", "#8a5bea", "#e8453b", "#ffb52e"][(n - 1) % 7]; x.fillText(String(n), 0, 0); x.restore(); }); const k = s * ease("elas", t / 0.3) * (1 - ease("in", (t - 0.34) / 0.1)); return t <= 0 || k <= 0.02 ? null : <mesh position={[p[0], p[1] + 0.35 * ease("out", t / 0.4), p[2]]} rotation={[0, 0, 0.12 * Math.sin(n * 5)]} scale={k} renderOrder={24}><planeGeometry args={[1.2, 1.4]} /><meshBasicMaterial map={tx} transparent depthWrite={false} fog={false} /></mesh>; };
/** cerquinha branca de sítio, 3 estacas, vista de três quartos */
const Cerca: React.FC<{ p: V3; ry?: number; n?: number }> = ({ p, ry = 0.85, n = 3 }) => <group position={p} rotation={[0, ry, 0]}>{Array.from({ length: n }, (_, i) => { const x = (i - (n - 1) / 2) * 0.42; return <React.Fragment key={i}><TM geo={GEO.capo} c="#ffffff" p={[x, 0.42, 0]} s={[0.2, 0.46, 0.12]} /></React.Fragment>; })}{[0.3, 0.62].map((y) => <TM key={y} geo={GEO.capo} c="#f3ecff" p={[0, y, -0.05]} r={[0, 0, PI / 2]} s={[0.1, (n * 0.42 + 0.1) / 2, 0.08]} />)}</group>;
const CAI = (i: number) => 0.17 + 0.185 * i;
const patoA = (i: number, u: number) => { const T = CAI(i), x = u < T - 0.24 ? mix(-5.2, -1.25, cl((u - T + 0.62) / 0.38)) : u < T ? mix(-1.25, 1.25, (u - T + 0.24) / 0.24) : mix(1.25, 5.4, cl((u - T) / 0.45)), v = cl((u - T + 0.24) / 0.24), y = u > T - 0.24 && u < T ? 1.35 * 4 * v * (1 - v) : 0; return { x, y, sq: u < T - 0.24 ? 0 : u < T ? 0.16 : -0.3 * Math.exp(-(u - T) * 16), ar: y > 0 }; };
const p183a = (c: Ctx): Saida => { const { t, tt } = c, z = ease("in", (tt - 1.02) / 0.18), cx = H[0] - 0.0218 - 0.0071 * z, cam = aPino(cx, H[2], mix(0.095, 0.058, z)), K = 0.0056;
  const at: AT = (u) => { let m = 0; for (let i = 0; i < 6; i++) m = Math.max(m, win(u, CAI(i) - 0.02, CAI(i) + 0.05, 0.04)); const p = seq(u, [[0, [DT, F.dormindo, { mo: 0, mc: 0.7, mw: 0.45, np: -0.28, ny: 0, ...both(M.barriga) }]], [CAI(2) + 0.03, [{ b0: 0.9, a0: -0.2, o0: 0, mc: 0.1, ms: -0.4, nr: 0.1 }], 0.1], [CAI(4), [{ b1: 0.5, mc: -0.35, nr: -0.06 }], 0.12]]); return { p: { ...p, mo: 0.24 * m, mr: 0.6 } as Pose, w: deit() }; };
  return S(cam, <><Jardim18 t={t} /><Banco18 macro><Cama18 t={t} cam={cam.p} amassa={0.25} /><Dorm c={c} at={at} cam={cam.p} seed={11} mk={{ sobe: 1 }} /></Banco18>
    <Traco.Provider value={0.0002}>{[[0.0118, 0.0062, 0.2], [0.0134, 0.0088, 0.29], [0.0153, 0.0112, 0.4]].map(([x, z0, r], i) => <mesh key={i} position={[H[0] - x, CAMA + 0.0135 + i * 0.0002, H[2] + z0]} quaternion={Q_PINO} scale={r * K * (1 + 0.08 * Math.sin(tt * 7 + i))} renderOrder={4}><circleGeometry args={[1, 40]} /><meshBasicMaterial color="#ffffff" fog={false} /></mesh>)}</Traco.Provider>
    <Traco.Provider value={0.03 * K}><group position={[H[0] - 0.0234, CAMA + 0.0135, H[2]]} quaternion={Q_PINO} scale={K * (1 + 0.012 * Math.sin(tt * 5))}><mesh position={[0, 0.98, -0.6]} renderOrder={3}><planeGeometry args={[10.4, 5.6]} /><meshBasicMaterial map={nuvemT()} transparent depthWrite={false} fog={false} /></mesh>
      <Cerca p={[0, 0, 0]} />{Array.from({ length: 6 }, (_, i) => { const a = patoA(i, tt), e = sm(4.3, 3.6, Math.abs(a.x)); return e > 0.02 ? <PatoSonho key={i} p={[a.x, a.y, 0.35]} ry={PI / 2 - 0.75} s={1.15 * e} esc={K} sq={a.sq} pit={a.ar ? -0.25 + 0.5 * (a.x + 1.2) / 2.4 : 0} asa={a.ar ? 0.42 + 0.18 * Math.sin(tt * 60) : 0} olho={0} passo={a.ar ? undefined : tt * 26 + i} /> : null; })}{Array.from({ length: 6 }, (_, i) => <Numero key={i} n={i + 1} p={[1.45, 1.5, 0.9]} t={tt - CAI(i)} s={1.05 + 0.07 * i} />)}</group></Traco.Provider></>,
    { luz: mini(H, [0.25, 0.9, 0.35]), foco: mix(0.08, 0.04, z), faixa: 0.03, boke: 1.6, ao: 0.004, borra: { zoom: 0.03 * z } }); };

// ---------------------------------------------------------------- 18.3b · o sétimo pato é ele: pula e no meio do ar tem um sino
export const HPATO: Def = { ...HEROI, id: "heroi-pato", top: "#ffd43a", topD: "#e6a91c", legs: "#ffd43a", shoe: "#ff8a1f", shoeD: "#d96a10", hair: "gorro", hairC: "#ffd43a", hairD: "#e6a91c", band: "#ffc21f" } as Def;
const Capuz = () => <><TM geo={GEO.sph} c="#ff8a1f" p={[0, 0.27, 0.5]} s={[0.36, 0.11, 0.34]} /><TM geo={GEO.sph} c="#e06c10" p={[0, 0.21, 0.47]} s={[0.28, 0.07, 0.26]} />{[-1, 1].map((k) => <React.Fragment key={k}><TM geo={GEO.sph} c="#ffffff" p={[k * 0.17, 0.44, 0.33]} s={[0.17, 0.19, 0.12]} /><TM geo={GEO.sph} c={INK} p={[k * 0.17, 0.44, 0.39]} s={[0.08, 0.1, 0.05]} noOl /></React.Fragment>)}</>;
const BATE = 0.62, SINO: V3 = [1.02, 3.02, 0];
const heroiPato: AT = (u) => { const v = cl((u - 0.34) / (BATE - 0.34)), solta = 1.12, x = u < 0.34 ? mix(-3.6, -1.45, cl(u / 0.34)) : mix(-1.45, 0.06, v), y = u < 0.34 ? 0 : u < solta ? 0.98 * (1 - (1 - v) ** 2) : 0.98 * (1 - cl((u - solta) / 0.2) ** 2), vib = u > BATE ? Math.sin(u * 95) * 0.05 * Math.exp(-(u - BATE) * 2.6) : 0;
  const p = seq(u, [[0, [F.sorriso, { o0: 0, o1: 0, fe: 1, np: 0 }, corre(u * 10.5, 1)]], [0.34, [F.alegre, both(M.aviao), { f0: [0.1, 0.2, 0.55], f1: [0.05, 0.3, -0.5], pit: 0.12, sq: 0.12 }], 0.1], [BATE, [F.dor, { sq: -0.24, hs: -0.05, np: -0.2, ...both([0.95, 0.35, 0.3]), f0: [0.3, 0.25, 0.45], f1: [0.35, 0.1, 0.35] }], 0.03], [0.84, [F.tonto, { sq: 0, ...both([0.75, -0.2, 0.2]), f0: [0.15, 0, 0.1], f1: [0.1, 0.05, -0.05], pit: 0 }], 0.12], [solta + 0.2, [F.tonto, { ag: 0.75, f0: [0.35, 0.02, 0.6], f1: [0.35, 0.02, 0.6], ...both([0.5, -0.6, -0.1]) }], 0.1]]);
  return { p, w: { pos: [x + vib, y + (u < 0.34 ? 0.07 * Math.abs(Math.sin(u * 10.5)) : 0), 0], ry: mix(PI / 2 - 0.5, 0.45, sm(BATE, BATE + 0.25, u)), k: 0.62 } }; };
const p183b = (c: Ctx): Saida => { const { t, tt } = c, b = tt - BATE, cam: Cam = { p: [0.25, mix(1.35, 1.62, sm(0.3, 0.6, tt)), 6.4 - 0.9 * sm(0.3, 0.6, tt)], l: [0.25, mix(1.25, 1.62, sm(0.3, 0.6, tt)), 0], fov: 38 }, bal = b > 0 ? 0.34 * Math.cos(b * 17) * Math.exp(-b * 1.6) : 0;
  return S(cam, <><mesh position={[0, 6, -26]}><planeGeometry args={[80, 40]} /><meshBasicMaterial map={ceuSonho()} fog={false} /></mesh><TM geo={GEO.esf} c="#8fe0ae" p={[0, -9, -1]} s={[46, 18, 20]} noOl rs /><TM geo={GEO.esf} c="#c9f5d9" p={[-9, -5, -12]} s={[22, 15, 10]} noOl /><TM geo={GEO.esf} c="#c9f5d9" p={[11, -5.5, -13]} s={[24, 16, 10]} noOl />
    <Nuvem p={[-3.7, 3.4, -5]} s={0.55} n={2} /><Nuvem p={[4.9, 4.1, -6]} s={0.6} n={3} /><Nuvem p={[SINO[0], SINO[1] + 0.75, -0.2]} s={0.42} n={1} /><Cerca p={[-0.95, 0, 0]} n={4} ry={1.0} />
    <TM geo={GEO.cyl} c="#c79a5a" p={[SINO[0], SINO[1] + 0.35, 0]} s={[0.07, 0.7, 0.07]} /><Sino p={SINO} a={bal} s={1.62} />
    <V c={c} at={heroiPato} d={HPATO} cam={cam.p} q={1024} seed={6} cabeca={<Capuz />} choque={0} />
    {Array.from({ length: 6 }, (_, i) => { const foge = sm(0.86 + 0.05 * i, 1.5 + 0.05 * i, tt), as = ease("out", (tt - 0.7 - 0.035 * i) / 0.12), x = 2.3 + (i % 3) * 0.78 + foge * 5.4, zz = -0.75 - 0.75 * Math.floor(i / 3) - 0.1 * (i % 3); return <PatoSonho key={i} p={[x, 0.03 + 0.1 * Math.abs(Math.sin(tt * 24 + i)) * (foge > 0 && foge < 1 ? 1 : 0), zz]} ry={mix(-PI / 2 + 0.85, PI / 2 - 0.35, sm(0.84, 0.94, tt))} s={0.84} asa={as} olho={tt < 0.64 ? 0.9 : 1.35} bico={tt > 0.64 ? 1 : 0} sq={-0.12 * win(tt, 0.66, 0.78, 0.04)} passo={foge > 0 ? tt * 24 + i : undefined} />; })}
    <Numero n={7} p={[-1.6, 2.1, 0.9]} t={tt - 0.44} s={0.9} />{[0, 1, 2].map((i) => { const u = (b - i * 0.13) / 0.55; return u > 0 && u < 1 ? <mesh key={i} position={[SINO[0], SINO[1] - 0.9, -0.3]} renderOrder={5}><ringGeometry args={[mix(0.7, 3.4, u) - 0.07 * (1 - u) - 0.012, mix(0.7, 3.4, u), 72]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.95 * (1 - u)} depthWrite={false} /></mesh> : null; })}
    <Impacto k="sol" at={[0.4, 2.1, 0]} cam={cam.p} fov={cam.fov} t={b} d={1.4} op={win(tt, BATE, BATE + 0.16, 0.03)} /><Estalo p={[0.35, 2.2, -0.45]} t={b} s={1.9} cam={cam.p} dur={0.22} tras /></>,
    { luz: dia([0.4, 1.2, 0], 3.4, { dir: [-0.4, 0.8, 0.75] }), boke: 0.6, faixa: 5, ao: 0.1, tremor: tremor(tt, [[BATE, 0.16]]), dom: <Riscos t={tt} tipo="foco" x={1010} y={420} op={0.5 * win(tt, BATE, BATE + 0.14, 0.03)} c="#ffffff" /> }); };
let _c: THREE.CanvasTexture | undefined; const ceuSonho = () => (_c ??= desenho("ceu-sonho", 2, 1, 900, (g) => { const x = X(g), gr = x.createLinearGradient(0, -0.5, 0, 0.5); gr.addColorStop(0, "#ff8fc3"); gr.addColorStop(0.5, "#ffc9d8"); gr.addColorStop(0.75, "#fff2cf"); x.fillStyle = gr; x.fillRect(-1, -0.5, 2, 1); x.fillStyle = "#fff6b8"; x.beginPath(); x.arc(-0.17, -0.04, 0.028, 0, 7); x.fill(); x.fillStyle = "#ffb1cf"; x.beginPath(); x.arc(-0.159, -0.047, 0.024, 0, 7); x.fill(); for (let i = 0; i < 70; i++) { const cx = -0.4 + 0.8 * rnd(i * 7), cy = -0.4 + 0.45 * rnd(i * 3), r = 0.0022 + 0.0026 * rnd(i); x.fillStyle = "#fffbe0"; x.beginPath(); for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2, q = k % 2 ? r * 0.35 : r * 1.4; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.fill(); } }));

// ---------------------------------------------------------------- 18.3c · abre os olhos: o sino ainda toca lá dentro; vira de lado
const sinoOlhoT = () => desenho("sino-olho", 1, 1, 400, (g) => { const x = X(g), f = () => { x.beginPath(); x.moveTo(-0.36, 0.24); x.quadraticCurveTo(-0.24, 0.14, -0.23, -0.06); x.quadraticCurveTo(-0.2, -0.36, 0, -0.38); x.quadraticCurveTo(0.2, -0.36, 0.23, -0.06); x.quadraticCurveTo(0.24, 0.14, 0.36, 0.24); x.closePath(); }; x.lineJoin = "round"; x.fillStyle = "#b5770f"; x.strokeStyle = INK; x.lineWidth = 0.05; x.beginPath(); x.arc(0, 0.3, 0.1, 0, 7); x.stroke(); x.fill(); f(); x.lineWidth = 0.09; x.stroke(); x.fillStyle = "#ffc42e"; x.fill(); x.fillStyle = "#fff0a8"; x.beginPath(); x.ellipse(-0.1, -0.1, 0.045, 0.16, 0.15, 0, 7); x.fill(); x.fillStyle = "#e39a16"; x.fillRect(-0.3, 0.15, 0.6, 0.05); });
export const OlhosSino: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => <>{[-1, 1].map((k) => <mesh key={k} position={[k * 0.15, -0.035, 0.492]} rotation={[0.05, k * 0.3, a * k]} scale={0.21 * s} renderOrder={8}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={sinoOlhoT()} transparent depthWrite={false} /></mesh>)}</>;
const p183c = (c: Ctx): Saida => { const { t, tt } = c, cam = aPino(H[0] - 0.0035, H[2], 0.0425), vira = ease("io", (tt - 0.66) / 0.18), fim = 1 - ease("in", (tt - 0.58) / 0.08);
  const at: AT = (u) => ({ p: seq(u, [[0, [DT, F.susto, { mo: 0.35, mw: 0.42, sweat: 0, sq: 0.06, np: -0.36, ny: 0, ...both([0.62, 0.2, 0.35], "aberta") }]], [0.14, [{ mv: 0.9, mo: 0, mw: 0.62, sq: 0 }], 0.1], [0.62, [F.tedio, { o0: 0.8, o1: 0.7, mc: -0.5, bags: 0.6, np: -0.2, nr: 0, ...both(M.barriga, "punho") }], 0.08], [0.72, [{ gx: 0.8, k0: 0.6, k1: 0.6, f0: [0.05, 0.3, 0.2], f1: [0.05, 0.35, 0.3], m0: [-0.3, -0.1, 0.6], m1: [-0.3, 0, 0.6] }], 0.12]]), w: deit({ pos: [DEITA[0], 0, 0] }) }), v = Math.sin(tt * 34) * (1 - 0.6 * tt);
  return S(cam, <><Jardim18 t={t} /><Banco18 macro><Cama18 t={t} cam={cam.p} amassa={0.25} /><group position={[0, DEITA[1] + 0.0053, H[2]]} rotation={[-0.85 * vira, 0, 0]}><group position={[0.0004 * v * fim, -0.0053, 0]}><Dorm c={c} at={at} cam={cam.p} seed={11} mk={{ sobe: 1 }} nos={fim > 0.05 ? <OlhosSino a={0.55 * v} s={fim * (1 + 0.1 * Math.abs(v))} /> : null} /></group></group></Banco18></>,
    { luz: mini(H, [0.25, 0.9, 0.35]), foco: 0.033, faixa: 0.02, boke: 1.8, ao: 0.004, tremor: [0.012 * v * fim, 0, 0.02 * v * fim] }); };

// ---------------------------------------------------------------- 18.4 · cinco jeitos, cinco carimbos: a câmera não se mexe, o relógio e a sombra andam, o olho abre cada vez mais
const CARIMBO = [0, 0.36, 0.72, 1.61, 2.17], MINS = [846, 868, 893, 917, 936];
const botaoT = () => desenho("botao-teo", 1, 1, 700, (g) => { const x = X(g); x.fillStyle = "#2f63d8"; x.beginPath(); x.arc(0, 0, 0.5, 0, 7); x.fill(); x.strokeStyle = "#5f8cf0"; x.lineWidth = 0.035; x.beginPath(); x.arc(0, 0, 0.4, 0, 7); x.stroke(); x.strokeStyle = "#1c3f97"; x.lineWidth = 0.03; x.beginPath(); x.arc(0, 0, 0.345, 0, 7); x.stroke(); for (const a of [-1, 1]) for (const b of [-1, 1]) { x.fillStyle = "#101a45"; x.beginPath(); x.arc(a * 0.125, b * 0.125, 0.068, 0, 7); x.fill(); } x.strokeStyle = "#ffe9a8"; x.lineCap = "round"; x.lineWidth = 0.05; x.beginPath(); x.moveTo(-0.125, -0.125); x.lineTo(0.125, 0.125); x.moveTo(0.125, -0.125); x.lineTo(-0.125, 0.125); x.stroke(); });
/** botão de casaco do tamanho dele (2 cm), quatro furos e um fiapo de linha */
export const Botao: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 0.0135 }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#2f63d8" r={[PI / 2, 0, 0]} s={[1, 0.17, 1]} /><TM geo={GEO.torF} c="#4a7bea" p={[0, 0, 0.07]} s={0.93} noOl /><mesh position={[0, 0, 0.088]} material={toonM("#ffffff", "body", botaoT())}><circleGeometry args={[0.44, 40]} /></mesh></group>;
export const cam184: Cam = { p: [-1.1205, BY + 0.0135, -0.018], l: [-1.115, BY + 0.0195, 0.05], fov: 40 };
const est184 = (i: number, u: number): { p: Pose; w: World } => { const e = 1 - ease("out", u / 0.12), sq = -0.2 * e, ab = sm(0.1, 0.3, u);
  if (i === 0) return { p: P0(F.tedio, { fx: PI / 2, sq, ny: -1.0, np: -0.1, o0: 0.3, o1: 0.38 * ab, mc: -0.4, m0: [0.75, 0.25, 0.75], m1: [0.6, 0.75, 0.1], f0: [0.12, 0, 0], f1: [0.2, 0.05, 0], gx: 0.2 }), w: { pos: [-1.095, CAMA - 0.0032, H[2]], ry: -PI / 2, k: KH } };
  if (i === 1) return { p: P0(DT, F.desconfia, { sq, ny: 0.85, np: 0.12, o0: 0.35 + 0.3 * ab, o1: 0.35 + 0.3 * ab, lb: 0, gx: 0.5 * Math.sin(u * 14), m0: [0.05, 0.12, 0.52], m1: [0.05, 0.12, 0.52], h0: "punho", h1: "punho" }), w: deit() };
  if (i === 2) return { p: P0(F.murcha, { fz: PI / 2, sq, la: 0, o0: 0.85, o1: 0.85, mc: -0.2, ms: 0.3, mw: 0.45, gy: 0.3, gx: 0.4 * Math.sin(u * 5), nr: -0.32, m0: [0.42, -0.35, 0.72], m1: [0.42, -0.35, 0.72], f0: [0.55, 0.42, 0.62], f1: [0.55, 0.42, 0.62], k0: 0.8, k1: 0.8, ag: 0.3 }), w: { pos: [H[0] + 0.0052, CAMA - 0.001 + 0.0006 * Math.sin(u * 7), H[2]], ry: PI, k: KH } };
  if (i === 3) return { p: P0(F.espanto, { fx: PI, sq, o0: 1.08, o1: 1.08, es: 1, mo: 0, mc: -0.5, mw: 0.45, blush: 0.6, ...both([0.75, 0.62, 0.34], "aberta"), f0: [0.12, 0.3 + 0.05 * Math.sin(u * 16), 0.25], f1: [0.1, 0.04, -0.08 + 0.05 * Math.sin(u * 13)], pr: 0.05 * Math.sin(u * 11), gx: 0.3 }), w: { pos: [H[0] + 0.0062, CAMA + 0.0126, H[2]], ry: 0, k: KH } };
  const abre = kf(u, [[0, 0], [0.34, 0], [0.42, 0.55, "out"], [0.52, 0.12], [0.62, 0.8, "out"], [0.7, 0.35], [0.8, 1.32, "elas"], [2, 1.32]]);
  return { p: P0(DT, F.forca, { sq, o0: abre, o1: abre, la: 0, lb: 0, fe: 0, vein: abre > 1 ? 1 : 0.5, mo: 0.35, te: 1, mw: 0.62, mc: -0.3, es: abre > 1 ? 1.12 : 1, gx: abre > 1 ? 0.15 * Math.sin(u * 40) : 0, ny: 0.92, np: -0.05, bags: 0.8, h0: "pinca", h1: "pinca" }), w: deit() }; };
const p184 = (c: Ctx): Saida => { const { t, tt } = c, i = CARIMBO.filter((x) => tt >= x).length - 1, u = tt - CARIMBO[i], fim = i === 4 ? ease("io", (u - 0.3) / 0.6) : 0, cam: Cam = { p: mix3(cam184.p, [-1.113, BY + 0.0128, 0.002], fim), l: mix3(cam184.l, [-1.1075, BY + 0.0112, 0.05], fim), fov: 40 }, dir = mix3(SOL14, SOL15, [0, 0.3, 0.55, 0.8, 1][i]), bat = 0.035 * (1 - sm(0, 0.12, u));
  const at: AT = (x) => { const s = est184(i, x - CARIMBO[i]); if (i !== 4) return s; const j = solve(HEROI, s.p, s.w), puxa = 0.02 * Math.sin(x * 30), op = s.p.o0; return { p: s.p, w: { ...s.w, w0: [naCabeca(HEROI, j, [-0.2, 0.05 + 0.1 * op + puxa, 0.6]), 1], w1: [naCabeca(HEROI, j, [0.2, 0.05 + 0.1 * op - puxa, 0.6]), 1] } }; };
  return S(cam, <><Patio18 t={t} min={MINS[i]}>{TURMA.slice(1, 5).map((d, k) => <V key={d.id} c={c} d={d} lod={2} q={160} cam={cam.p} seed={k} semMola at={(x) => ({ p: P0(F.alegre, corre(x * 10 + k * 2 + i, 0.8)), w: W(-2 + k * 2.1 + 1.2 * Math.sin(i * 2.3 + k) + 1.1 * x * (k % 2 ? 1 : -1), -2 - (k % 2) * 2.4 + i * 0.4, k % 2 ? PI / 2 : -PI / 2) })} />)}</Patio18>
    <Banco18 macro><Cama18 key={i} t={t} cam={cam.p} amassa={0.25 + 0.5 * (1 - sm(0, 0.12, u))} semColchao={i === 1} travesseiro={i === 0 ? [[0.0008, 0.0006, 0], [0, 0, 0]] : i === 3 ? [[0.0065, 0, 0], [0, 0.3, 0]] : i === 4 ? [[0, 0, 0], [0, 0, 0]] : undefined} />{i === 1 ? <Traco.Provider value={0.00016}><Folhona p={[H[0] + 0.0118, CAMA + 0.0072 + 0.0004 * Math.sin(tt * 9), H[2]]} r={[0, 0, -0.06]} s={0.0225} sy={1.35} /></Traco.Provider> : null}
      <Dorm key={`h${i}`} c={c} at={at} cam={cam.p} seed={[4, 7, 2, 12, 8][i]} mk={{ sobe: 1 }} vida={i === 4 ? 0 : 1} />{i === 2 ? <Traco.Provider value={0.00016}><Botao p={[H[0] + 0.0012, CAMA + 0.0055, H[2] - 0.0052]} r={[0.08, PI, 0.25 + 0.05 * Math.sin(u * 5)]} /></Traco.Provider> : null}</Banco18>
    <Poeira p={[H[0], CAMA, H[2] - 0.012]} t={u} s={0.006} n={8} dur={0.3} /></>,
    { luz: mini(H, dir), foco: mix(0.069, 0.047, fim), faixa: 0.03, boke: 0.9, ao: 0.008, tremor: [0, -bat, 0], dom: <Clarao op={0.35 * (1 - sm(0, 0.08, u)) * (i > 0 ? 1 : 0)} c="#ffffff" /> }); };

export const CENA18A: Plano[] = [
  { id: "18.1a", t0: 617.85, f: p181a }, { id: "18.1b", t0: 619.87, f: p181b }, { id: "18.1c", t0: 620.57, f: p181c },
  { id: "18.2a", t0: 621.38, f: p182a }, { id: "18.2b", t0: 622.4, f: p182b },
  { id: "18.3a", t0: 623.13, f: p183a }, { id: "18.3b", t0: 624.33, f: p183b }, { id: "18.3c", t0: 625.94, f: p183c },
  { id: "18.4", t0: 626.93, f: p184 },
];
