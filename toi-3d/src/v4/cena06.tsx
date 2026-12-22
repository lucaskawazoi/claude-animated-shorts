// CENA 6 · a promessa do tamanho de uma noz (171,92–218,68 s). Direção: ep1/v4/direcao-cenas-05-31.md. Parte A: a noite (6.1 a 6.11).
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { B, F, M, P, Pose, PoseP, World, anda, naCabeca, seq, solve, viva } from "./cena-util";
import { HEROI } from "./elenco";
import { Def } from "./atuar";
import { PI, V3, add3, cl, ease, kf, kf3, kick, mix, mix3, rnd, ring, sm, win } from "./num";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "./malha";
import { Estalo, Estrelas, Poeira, tremor } from "./efeitos";
import { Sol } from "./luz";
import { At, P0, W, both, mundo } from "./util-l2";
import { CabeloLia, LIAPC, MaoG, MaoGP, maoMindinho, maoPinca } from "./coisas-l2";
import { AbajurPato, CAB, CLX, CLY, CasacoMonstro, CascaNoz, Estrelinha, LAMPA, Linha, LuzLia, MES, No, Orelha, PORTA, Petala, QuartoLia, TRAV, Travesseiro, yT } from "./lugar-lia";

/** 2 cm de altura */
export const HK = 0.0082;
export const T0 = MES[1], S = (cam: Cam, nos: React.ReactNode, o: Partial<Saida> = {}): Saida => ({ cam, nos, ...o });
/** onde a noz fica no criado-mudo (o comprimento dela corre em z) */
export const NOZ: V3 = [0.2, T0, -1.19];
/** a Lia de pijama, com o cabelo próprio de close */
export const Lia: React.FC<{ at: At; t: number; cam: V3; q?: number; mais?: React.ReactNode; alto?: number | [number, number]; vida?: number; seed?: number; tint?: string; diz?: [number, number]; t0?: number; d?: Def; ol?: number }> = ({ at, t, cam, ol = 0.5, q = 1600, mais, alto = 0, vida = 0.7, seed = 3, tint, diz, t0 = 0, d = LIAPC }) => <Vivo d={d} at={at} t={t} t0={t0} cam={cam} q={q} ol={ol} seed={seed} vida={vida} tint={tint} diz={diz} cabeca={<><CabeloLia alto={alto} />{mais}</>} />;
/** ajoelhada na cama, queixo na altura do tampo, olhando para +x (o criado-mudo) */
const ajoelha = (dx = 0, dy = 0, ry = PI / 2): World => ({ pos: [-0.35 + dx, 0.675 + dy - 0.728, -1.18], ry, k: 0.455 });
/** a câmera do criado-mudo: rente ao tampo, olhando para −x; a direita da tela é −z */
export const camMesa = (d = 0.09, z = -1.19, y = 0, l = 0, sobe = 0.2): Cam => ({ p: [NOZ[0] + d, T0 + 0.0072 + y, z + l], l: [NOZ[0], T0 + 0.0072 + y + sobe * d, z], fov: 47, near: 0.004 });
/** deitado na noz, cabeça para −z (direita da tela), rosto para a câmera */
export const naNoz = (o: PoseP = {}): PoseP => P({ fx: -PI / 2, np: 0.32, ny: 0.95, m0: [0.55, 0.85, -0.35], m1: [0.55, 0.85, -0.35], f0: [0.08, 0, 0.05], f1: [0.08, 0, 0.05], p0: 0.6, p1: 0.6 }, o);
export const LNOZ = (y = 0): World => ({ pos: [NOZ[0], T0 + 0.0142 + y - 0.56 * HK, NOZ[2] + 0.001], ry: 0, k: HK });
const Dedal: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => (<group position={p} rotation={r}><Traco.Provider value={0.0005}><TM geo={DEDAL_G} c="#cfd8ea" p={[0, 0.0085, 0]} s={[0.017, 0.017, 0.017]} /><TM geo={GEO.sph} c="#dfe7f6" p={[0, 0.017, 0]} s={[0.0145, 0.006, 0.0145]} /><TM geo={GEO.tor} c="#eef3fc" p={[0, 0.001, 0]} r={[PI / 2, 0, 0]} s={[0.018, 0.018, 0.012]} />{Array.from({ length: 27 }, (_, i) => { const a = (i % 9) * (PI * 2 / 9) + Math.floor(i / 9) * 0.35, y = 0.0065 + Math.floor(i / 9) * 0.0038, q = 0.0083 - y * 0.075; return <mesh key={i} geometry={GEO.sphL} material={toonM("#93a0bd", "soft")} position={[Math.cos(a) * q, y, Math.sin(a) * q]} scale={0.0016} />; })}</Traco.Provider></group>);
const DEDAL_G = new THREE.CylinderGeometry(0.42, 0.5, 1, 40, 1);
const Ervilha: React.FC = () => <TM geo={GEO.hemi} c="#7fce4a" p={[0, 0.1, -0.01]} s={[1.12, 1.0, 1.12]} />;
const Arroz: React.FC = () => <TM geo={GEO.capo} c="#fffbe9" p={[0, 0.24, 0.03]} s={[0.1, 0.24, 0.1]} />;
/** fundo da mesa de perto: o quarto inteiro, desfocado, com o abajur-pato aceso */
export const Perto: React.FC<{ t: number; cam: V3; sem?: boolean }> = ({ t, cam }) => <QuartoLia t={t} hora="abajur" cam={cam} casaco={false} semPorta colcha={false} semTrav fino />;

// ---------------------------------------------------------------- 6.1 · estaciona a mão dela como avião
const p61 = (c: Ctx): Saida => {
  const { t, tt } = c, esq = 1.42, para = 2.06, solta = 2.5; const cam = camMesa(mix(0.092, 0.082, sm(0, 3.3, tt)), -1.2, 0, 0.004, 0.2);
  const alvo: V3 = [0.2, T0, -1.224], g = kf3(tt, [[0, [0.15, T0 + 0.062, -1.262]], [0.42, [0.158, T0 + 0.046, -1.258], "back"], [0.8, [0.164, T0 + 0.046, -1.256]], [0.92, [0.172, T0 + 0.032, -1.25], "back"], [1.22, [0.172, T0 + 0.032, -1.25]], [1.36, [0.184, T0 + 0.018, -1.244], "back"], [esq + 0.12, [0.184, T0 + 0.018, -1.244]], [esq + 0.46, [0.2, T0 + 0.012, -1.224], "sm"], [para, [0.2, T0 + 0.0012, -1.224], "in"], [solta, [0.2, T0 + 0.0012, -1.224]], [solta + 0.06, alvo, "in"], [9, alvo]]);
  const mao = kf3(tt, [[solta + 0.12, [0, 0, 0]], [solta + 0.62, [-0.02, 0.07, -0.02], "io"], [9, [-0.02, 0.07, -0.02]]]), G: V3 = tt < solta + 0.1 ? add3(g, [0, 0.0145, 0]) : add3(add3(alvo, [0, 0.0145, 0]), mao);
  const he = (u: number): { p: Pose; w: World } => { const v = Math.sin(u * 10.5), vem: PoseP = { m0: [0.34, 0.42 + 0.42 * v, 0.46 - 0.2 * v], m1: [0.34, 0.42 + 0.42 * v, 0.46 - 0.2 * v], h0: "punho", h1: "punho", y: 0.03 * Math.max(0, v), np: -0.12 };
    if (u < esq) return { p: P0(F.determinado, vem, { mo: 0.22 + 0.22 * Math.max(0, v), mr: 0.7, te: 0, ny: -0.25 }), w: W(0.202, -1.183, PI / 2 + 0.42, HK, T0) };
    return { p: seq(u, [[esq, [F.determinado, { m0: [0.92, 0.12, 0.2], m1: [-0.3, 0.12, 0.86], h0: "punho", h1: "punho", rol: 0.14, ny: -0.35, mo: 0.3, mr: 0.8 }]], [esq + 0.3, { m0: [0.98, 0.2, 0.1], m1: [-0.36, 0.2, 0.84], rol: 0.2 }, 0.12], [para - 0.1, [F.grito, { rol: 0, ny: 0.1, np: -0.14, m0: [-0.24, 0.92, 0.36], m1: [-0.24, 0.92, 0.42], y: 0.09, sq: 0.06 }], 0.1, "back"], [para + 0.06, { y: 0, sq: -0.04, mo: 0.35 }, 0.08], [solta + 0.1, [F.desconfia, { sq: 0, ny: -0.6, np: 0.3, gy: -0.6 }], 0.14], [solta + 0.44, [F.sagaz, B.orgulho, { ny: 0.12, np: -0.2, cp: -0.24 }], 0.2, "back"]]), w: W(0.202, -1.183, PI / 2 + 0.42, HK, T0) }; };
  const li = (u: number) => ({ p: seq(u, [[0, [F.vesgo, { cv: 0.35, mo: 0.0, mc: 0.2, mw: 0.42, ny: -0.12, np: 0.12, gx: -0.3, gy: -0.7 }]], [0.42, { np: 0.18 }, 0.12], [0.92, { np: 0.22 }, 0.12], [1.36, { np: 0.26, nr: 0.05 }, 0.12], [para - 0.02, [F.espanto, { mo: 0, mc: -0.1, mw: 0.3, sh: 0.6, puff: 1, gy: -0.7, gx: -0.2 }], 0.08], [solta + 0.2, [F.alegre, { puff: 0, sh: 0, np: 0.1, nr: -0.1 }], 0.2, "back"]]), w: ajoelha() });
  return S(cam, (<><Perto t={t} cam={cam.p} /><Lia at={li} t={tt} cam={cam.p} mais={tt < para ? <TM geo={GEO.sph} c="#ff7f98" p={[0.1, -0.31, 0.415]} r={[0.5, 0.2, 0.4]} s={[0.1, 0.13, 0.05]} /> : null} /><Traco.Provider value={0.0006}><Dedal p={g} r={[0, 0, tt < solta ? 0.05 * Math.sin(tt * 17) : 0]} /><MaoG {...maoPinca(G, 0.0035, -1)} ol={0.0008} /></Traco.Provider><Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={1024} seed={1} cabeca={<Ervilha />} mao0={<Arroz />} mao1={<Arroz />} />
    <Poeira p={[0.2, T0 + 0.0006, -1.224]} t={tt - solta - 0.05} s={0.004} n={9} dur={0.4} /></>), { luz: <LuzLia hora="abajur" alvo={[0.2, T0, -1.2]} r={0.09} perto />, foco: [0.2, T0 + 0.01, -1.19], faixa: 0.06, boke: 2.0, ao: 0.012, vin: 0.42, tremor: tremor(tt, [[solta + 0.05, 0.03]]) });
};
// ---------------------------------------------------------------- 6.2a · a casca pousa e balança como canoa
const p62a = (c: Ctx): Saida => {
  const { t, tt } = c, pousa = 0.34, pula = 0.86, cai = 1.08; const cam = camMesa(0.094, -1.19, 0.004, 0.006, 0.17);
  const y = kf(tt, [[0, 0.052], [pousa, 0, "in"], [9, 0]]), emb = tt < pousa ? 0.06 * Math.sin(tt * 14) : 0.42 * Math.exp(-(tt - pousa) * 2.6) * Math.sin((tt - pousa) * 13) + (tt > cai ? 0.5 * Math.exp(-(tt - cai) * 2.2) * Math.sin((tt - cai) * 12) : 0);
  const G = kf3(tt, [[0, [NOZ[0], T0 + 0.079, NOZ[2]]], [pousa, [NOZ[0], T0 + 0.027, NOZ[2]], "in"], [pousa + 0.1, [NOZ[0], T0 + 0.027, NOZ[2]]], [pousa + 0.5, [NOZ[0] - 0.05, T0 + 0.12, NOZ[2] - 0.03], "io"], [9, [NOZ[0] - 0.05, T0 + 0.12, NOZ[2] - 0.03]]]);
  const he = (u: number): { p: Pose; w: World } => { const v = cl((u - pula) / (cai - pula)), p0: V3 = [0.206, T0, -1.158], p1: V3 = [NOZ[0], T0 + 0.0065, NOZ[2] + 0.004];
    if (u < pula) return { p: seq(u, [[0, [F.espanto, { np: -0.4, gy: 0.8, m0: M.cabeca, m1: M.cabeca, h0: "aberta", h1: "aberta", ag: 0.35 }]], [pousa, [F.susto, { y: 0.35, ag: 0, sweat: 0, np: 0.1, ...both([0.8, 0.5, 0.2]) }], 0.07], [pousa + 0.18, [F.desconfia, { y: 0, np: 0.12, m0: M.quadril, h0: "punho", m1: [-0.2, -0.1, 0.8], ny: -0.3 }], 0.12], [pula - 0.14, [F.sagaz, { ag: 0.45, ...both([0.3, -0.7, -0.6]) }], 0.1]]), w: W(p0[0], p0[2], PI / 2 + 0.55, HK, p0[1]) };
    if (u < cai) return { p: P0(F.alegre, { ...both([0.6, 0.75, 0.3]), f0: [0.05, 0.4, 0.5], f1: [0.05, 0.4, 0.5], fx: -0.9 * v }), w: { pos: [mix(p0[0], p1[0], v), mix(p0[1], p1[1], v) + 0.022 * 4 * v * (1 - v), mix(p0[2], p1[2], v)], ry: PI / 2 + 0.55, k: HK } };
    const e = 0.5 * Math.exp(-(u - cai) * 2.2) * Math.sin((u - cai) * 12); return { p: seq(u, [[cai, [F.espanto, { f0: [0.12, 0.5, 0.62], f1: [0.12, 0.5, 0.62], m0: [0.9, -0.2, 0.1], m1: [0.9, -0.2, 0.1], cp: -0.1, rol: e }]], [cai + 0.24, [F.sorriso, { rol: e }], 0.14]]), w: W(p1[0], p1[2], PI / 2, HK, T0 + 0.0018) }; };
  const li = (u: number) => ({ p: seq(u, [[0, [F.esperanca, { np: 0.16, gy: -0.7, gx: -0.2 }]], [pousa + 0.3, [F.sorriso, { np: 0.12, nr: 0.08 }], 0.2], [cai + 0.06, [F.gargalha, { mo: 0.4, np: 0.05 }], 0.14]]), w: ajoelha() });
  return S(cam, (<><Perto t={t} cam={cam.p} /><Lia at={li} t={tt} cam={cam.p} /><Dedal p={[0.2, T0, -1.24]} /><CascaNoz p={[NOZ[0], T0 + y, NOZ[2]]} r={[0, PI / 2, 0]} emb={emb} /><Traco.Provider value={0.0006}><MaoG {...maoPinca(G, 0.002, -1)} ol={0.0008} /></Traco.Provider><Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={1024} seed={1} cabeca={tt < pousa + 0.02 ? <Ervilha /> : undefined} />{tt > pousa ? <group position={[0.192, T0 + 0.0002 + 0.012 * Math.max(0, kick(tt - pousa, 13, 5)), -1.146 + 0.034 * ease("out", (tt - pousa) / 0.6)]} rotation={[0.5 * Math.max(0, kick(tt - pousa, 13, 5)), 7 * ease("out", (tt - pousa) / 0.7), 0]} scale={HK}><Traco.Provider value={0.0195 * HK}><TM geo={GEO.hemi} c="#7fce4a" s={1.12} /></Traco.Provider></group> : null}
    <Poeira p={[NOZ[0], T0 + 0.0006, NOZ[2]]} t={tt - pousa} s={0.007} n={12} dur={0.45} /></>), { luz: <LuzLia hora="abajur" alvo={[0.2, T0, -1.19]} r={0.09} perto />, foco: [0.2, T0 + 0.01, -1.19], faixa: 0.06, boke: 2.0, ao: 0.012, vin: 0.42, tremor: tremor(tt, [[pousa, 0.07], [cai, 0.03]]) });
};
// ---------------------------------------------------------------- 6.2b · a pétala de paraquedas
const p62b = (c: Ctx): Saida => {
  const { t, tt } = c, cobre = 0.66, sai = 0.84, sopra = 1.04; const u = cl(tt / cobre), z0 = 0.02 * Math.sin(u * PI * 2.4) * (1 - u), e = ease("io", u), cam: Cam = { p: [NOZ[0] + 0.088, T0 + mix(0.05, 0.043, e), NOZ[2] + 0.008], l: [NOZ[0], T0 + mix(0.032, 0.0165, e), NOZ[2] - 0.001], fov: 44, near: 0.004 };
  const pt: V3 = [NOZ[0] + 0.014 * Math.cos(u * 7) * (1 - u), T0 + mix(0.074, 0.0172, u), NOZ[2] + 0.0052 + z0], emb = 0.1 * Math.exp(-Math.max(0, tt - cobre) * 3) * Math.sin(tt * 9);
  const he = (q: number): { p: Pose; w: World } => ({ p: seq(q, [[0, [F.espanto, naNoz({ np: 0.1, ny: 0.7, gy: 0.8 })]], [cobre - 0.12, [F.susto, { sweat: 0, m0: [0.4, 0.2, 0.8], m1: [0.4, 0.2, 0.8] }], 0.1], [sai, [F.espanto, { np: 0.5, ny: 1.05, mo: 0.12 }], 0.1, "back"], [sopra, [F.dormindo, naNoz({ np: 0.36, ny: 1.0, mo: 0, mc: 0.9, mw: 0.6, fe: 1, blush: 0.4 })], 0.2]]), w: LNOZ() });
  const li = (q: number) => ({ p: seq(q, [[0, [F.fofo, { np: 0.1, gy: -0.5, blush: 0 }]], [sopra - 0.1, [F.shh, { mw: 0.3, mo: 0.1, puff: 0.7, np: 0.16 }], 0.12], [sopra + 0.2, [F.sorriso, { puff: 0 }], 0.12]]), w: ajoelha() }), sop = win(tt, sopra, sopra + 0.26, 0.08);
  return S(cam, (<><Perto t={t} cam={cam.p} /><Lia at={li} t={tt} cam={cam.p} /><CascaNoz p={NOZ} r={[0, PI / 2, 0]} emb={emb} /><mesh geometry={GEO.sph} material={toonM("#fffdf6", "soft")} position={[NOZ[0], T0 + 0.0125, NOZ[2] - 0.0125]} scale={[0.021, 0.0075, 0.013]} /><Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={1280} seed={1} vida={0.4} />
    <Petala p={pt} r={[0.18 * Math.sin(u * 9) * (1 - u) + (tt > sai ? -0.02 : 0), 0.2 * Math.sin(u * 5) * (1 - u), 0.35 * Math.cos(u * 8) * (1 - u)]} curva={mix(-0.003, 0.0026, sm(0.7, 1, u))} levanta={0.0035 * sop} /></>), { luz: <LuzLia hora="abajur" alvo={[0.2, T0 + 0.01, -1.19]} r={0.08} perto />, foco: [0.2, T0 + 0.012, -1.198], faixa: 0.05, boke: 2.2, ao: 0.01, vin: 0.44 });
};

// ---------------------------------------------------------------- 6.3 · «deixa a porta aberta»
export const deitaL = (dz = 0, ry = 0): World => ({ pos: [CLX, CLY + 0.2 - 0.5 * 0.455, -0.72 + dz], ry, k: 0.455 });
export const cama = (o: PoseP = {}): PoseP => P({ fx: -PI / 2, np: 0.1, m0: [0.28, -0.86, 0.22], m1: [0.28, -0.86, 0.22], h0: "solta", h1: "solta", f0: [0.1, 0, 0.04], f1: [0.1, 0, 0.04], p0: 0.6, p1: 0.6 }, o);
const p63 = (c: Ctx): Saida => {
  const { t, tt } = c, dedo = 0.5, volta = 0.86, chega = 1.5, fecha = 1.62; const ab = kf(tt, [[0, 0.98], [dedo + 0.06, 0.4, "sm"], [volta, 0.4], [volta + 0.32, 0.7, "back"], [9, 0.7]]), ate = kf(tt, [[volta + 0.1, 0.42], [chega, 1, "io"], [9, 1]]), e = ease("io", (tt - volta - 0.1) / 0.85);
  const cam: Cam = { p: mix3([3.05, 0.8, 0.0], [0.98, 0.9, -0.28], e), l: mix3([-0.1, 0.72, -0.72], [-0.36, 0.66, -0.9], e), fov: mix(37, 33, e) };
  const at = (u: number) => ({ p: seq(u, [[0, [F.espanto, cama({ np: 0.62, ny: 0.95, mo: 0, mc: -0.1, m0: [0.1, -0.9, -0.2] })]], [dedo - 0.16, [F.determinado, { m1: [0.5, 0.2, 0.86], h1: "aponta", np: 0.7 }], 0.16, "back"], [volta + 0.2, [F.sorriso, { mc: 0.5 }], 0.16], [chega - 0.1, [F.fofo, { h1: "aberta", m1: [0.72, -0.35, 0.34], np: 0.42, ny: 1.0, gy: -0.4, blush: 0.3 }], 0.18], [fecha, { h1: "punho" }, 0.08], [fecha + 0.16, [F.dormindo, { mo: 0, mc: 0.8, mw: 0.42, fe: 1 }], 0.2]]), w: deitaL() });
  const th = 1.75 * ab, w = PORTA.z1 - PORTA.z0 - 0.02, bx = PORTA.x + 0.02 + Math.sin(th) * w, bz = PORTA.z0 + Math.cos(th) * w;
  return S(cam, (<><QuartoLia t={t} hora="abajur" cam={cam.p} porta={ab} faixa={0.92} ate={tt < volta ? 0.42 : ate} casaco={false} /><Lia at={at} t={tt} cam={cam.p} q={1280} /><CascaNoz p={NOZ} r={[0, PI / 2, 0]} /><Petala p={[NOZ[0], T0 + 0.0165, NOZ[2] + 0.0035]} curva={0.002} />
    <Traco.Provider value={0.006}><MaoG {...maoDaPorta([bx + 0.03, 1.0, bz - 0.01])} manga="#8a55dd" punho="#e9defa" ol={0.004} /><Seg a={[bx + 0.33, 0.85, bz - 0.04]} b={[bx + 0.8, 0.7, bz + 0.05]} r={0.046} c="#8a55dd" /><TM geo={GEO.sphM} c="#8a55dd" p={[bx + 0.33, 0.85, bz - 0.04]} s={0.092} /></Traco.Provider></>), { luz: <><LuzLia hora="abajur" alvo={[-0.2, 0.6, -0.7]} r={1.7} />{tt > volta ? <pointLight position={[1.3, 1.1, -0.2]} color="#ffd98a" intensity={0.55 * sm(volta, chega, tt)} distance={2.6} decay={1.4} /> : null}</>, foco: [-0.36, 0.7, -0.9], faixa: 1.0, boke: 1.6, vin: 0.45 });
};
const maoDaPorta = (t: V3): MaoGP => { const X = (x: number, y: number, z: number): V3 => [t[0] + x, t[1] + y, t[2] + z]; return { dedos: [0.036, 0.012, -0.012, -0.036].map((y) => ({ p: [X(0.05, y + 0.01, 0.012), X(0.024, y, 0.026), X(-0.012, y, 0.018)] as [V3, V3, V3], r: 0.0105, n: [0, 0, 1] as V3 })), palma: X(0.075, 0.0, 0.0), tam: [0.07, 0.1, 0.05], braco: [X(0.1, -0.012, -0.01), X(0.3, -0.15, -0.03)], rb: 0.04 }; };

// ---------------------------------------------------------------- 6.4a · o casaco no escuro; o pé volta para a luz
const p64a = (c: Ctx): Saida => {
  const { t, tt } = c, puxa = 0.72; const pe = kf3(tt, [[0, [CLX - 0.4, CLY + 0.13, 0.06]], [puxa - 0.1, [CLX - 0.41, CLY + 0.13, 0.07]], [puxa + 0.16, [CLX + 0.02, CLY + 0.2, 0.0], "back"], [9, [CLX + 0.02, CLY + 0.2, 0.0]]]), cam: Cam = { p: [CLX + 0.02 - 0.03 * tt, 0.88, -0.86], l: [-1.0 + 0.04 * tt, 0.97, 0.12], fov: 48, roll: 0.05 * Math.sin(tt * 1.4) };
  const medo = 1 + 0.02 * Math.sin(tt * 3);
  return S(cam, (<><QuartoLia t={t} hora="abajur" cam={cam.p} porta={0.6} faixa={0.8} casaco={false} cesto={false} frente /><CasacoMonstro t={t} vivo={1} ry={2.45} olhar={kf(tt, [[0.26, 0], [0.34, 1, "back"], [puxa + 0.06, 1], [puxa + 0.16, 0, "back"], [9, 0]]) > 0.5 ? [-1, -1] : [0, 0.15]} /><group scale={medo} position={[-1.18 * (1 - medo), 0, 0.12 * (1 - medo)]} /><Traco.Provider value={0.008}>{[pe, [CLX + 0.16, CLY + 0.2, 0.0] as V3].map((q, i) => <group key={i} position={q} rotation={[-1.15, (i ? 0.12 : -0.3 + 0.3 * sm(puxa, puxa + 0.2, tt)) + (i ? 0 : 0.12 * Math.sin(tt * 38) * win(tt, 0.3, puxa, 0.1)), 0]}><TM geo={GEO.sph} c="#ff9ac0" s={[0.1, 0.09, 0.17]} /><TM geo={GEO.sph} c="#ff7fae" p={[0, 0, 0.055]} s={[0.092, 0.084, 0.075]} /></group>)}</Traco.Provider></>), { luz: <><Sol alvo={[-1.1, 0.9, 0.1]} r={1.9} far={12} dir={[1.35, -0.12, -0.75]} cor="#ffcf7a" i={1.15} amb={0.72} ceu="#8f88ff" chao="#4a3bb0" /></>, foco: [-1.1, 0.95, 0.12], faixa: 1.1, boke: 1.5, vin: 0.6, tremor: tremor(tt, [[puxa, 0.02]]) });
};
// ---------------------------------------------------------------- 6.4b · a linha, do mindinho dela à noz: três nós
const p64b = (c: Ctx): Saida => {
  const { t, tt } = c, no1 = 0.1, no2 = 0.26, no3 = 0.42, tum1 = 0.66, tum2 = 0.92; const cam = camMesa(0.112, -1.212, 0.004, 0.008, 0.16), nos3 = [no1, no2, no3].filter((q) => tt > q).length, pux = 0.0022 * win(tt, tum1, tum1 + 0.12, 0.05) - 0.004 * win(tt, tum2, tum2 + 0.14, 0.05);
  const DZ: V3 = [0.19, T0 + 0.012, -1.262 - 0.004 * win(tt, tum2, tum2 + 0.16, 0.05)], lig: V3 = [NOZ[0] + 0.0008, T0 + 0.014, NOZ[2] - 0.0218], hm = maoMindinho(DZ, -1);
  const he = (u: number): { p: Pose; w: World } => { const z = -1.2195 + 0.5 * pux; return { p: seq(u, [[0, [F.desconfia, { ny: 0.25, np: 0.1, m0: M.quadril, h0: "punho" }]], [tum1 - 0.16, [F.determinado, { ny: -0.5, m0: [-0.1, 0.0, 0.72], m1: [-0.1, 0.05, 0.72], h0: "punho", h1: "punho", cp: 0.05 }], 0.12], [tum1, { cp: -0.2, rol: 0, pit: -0.16, m0: [0.0, 0.0, 0.42], m1: [0.0, 0.05, 0.42] }, 0.08, "back"], [tum1 + 0.18, [F.espanto, { pit: 0, cp: 0 }], 0.1], [tum2, [F.susto, { sweat: 0, pit: 0.3, y: 0.1, m0: [0, 0.1, 0.95], m1: [0, 0.15, 0.95] }], 0.06], [tum2 + 0.16, [F.alegre, { pit: 0, y: 0, m1: [0.2, 0.7, 0.5], h1: "joia" }], 0.12, "back"]]), w: W(0.206, z, PI - 0.5, HK, T0) }; };
  const li = (u: number) => ({ p: seq(u, [[0, [F.determinado, { np: 0.18, gy: -0.7, mo: 0, ms: 0.2, mw: 0.35 }]], [no3 + 0.06, [F.sorriso, { np: 0.12 }], 0.14], [tum1 + 0.04, [F.espanto, { mo: 0.1, np: 0.05 }], 0.08], [tum2, [F.alegre, { np: 0.02, mo: 0.3 }], 0.12]]), w: ajoelha() });
  return S(cam, (<><Perto t={t} cam={cam.p} /><Lia at={li} t={tt} cam={cam.p} /><Dedal p={[0.17, T0, -1.158]} /><CascaNoz p={NOZ} r={[0, PI / 2, 0]} emb={0.12 * Math.max(0, pux * 300) * Math.sin(tt * 30)} /><Petala p={[NOZ[0], T0 + 0.0158, NOZ[2] + 0.004]} r={[0.06, 0, 0]} curva={0.0016} />
    <Traco.Provider value={0.0006}><MaoG {...hm} ol={0.0008} />{Array.from({ length: nos3 }, (_, i) => <No key={i} p={[DZ[0] - 0.0155 - i * 0.0036, DZ[1] + 0.0098, DZ[2]]} r={[0, 0, PI / 2 - 0.2]} s={0.98 * (1 + 0.5 * kick(tt - [no1, no2, no3][i], 24, 9))} />)}</Traco.Provider><Linha a={lig} b={[DZ[0] - 0.0155, DZ[1] + 0.001, DZ[2] + 0.0075]} folga={tt > tum1 - 0.1 ? 0.0012 : 0.007} tum={0.0016 * (Math.exp(-Math.max(0, tt - tum1) * 9) * (tt > tum1 ? 1 : 0) + Math.exp(-Math.max(0, tt - tum2) * 9) * (tt > tum2 ? 1 : 0))} t={t} />
    <group position={lig} rotation={[0, PI / 2, 0]}><mesh geometry={GEO.sphL} material={toonM("#ff3f5e", "soft")} scale={0.0034} />{[-1, 1].map((k) => <mesh key={k} geometry={GEO.torF} material={toonM("#ff3f5e", "soft")} position={[k * 0.003, 0.0006, 0]} rotation={[0, 0, k * 0.5]} scale={[0.0066, 0.0045, 0.006]} />)}</group><Vivo d={HEROI} at={he} t={tt} t0={0} cam={cam.p} q={1024} seed={1} /></>), { luz: <LuzLia hora="abajur" alvo={[0.2, T0, -1.21]} r={0.1} perto />, foco: [0.2, T0 + 0.01, -1.215], faixa: 0.07, boke: 1.9, ao: 0.012, vin: 0.42 });
};

export const CENA6A: Plano[] = [
  { id: "6.1", t0: 171.92, f: p61 }, { id: "6.2a", t0: 175.22, f: p62a }, { id: "6.2b", t0: 176.69, f: p62b }, { id: "6.3", t0: 178.01, f: p63 }, { id: "6.4a", t0: 180.21, f: p64a }, { id: "6.4b", t0: 181.61, f: p64b },
];
void Seg; void desenho; void Estalo; void Estrelas; void Sol; void AbajurPato; void CAB; void Estrelinha; void LAMPA; void Orelha; void TRAV; void Travesseiro; void yT; void anda; void naCabeca; void solve; void viva; void rnd; void ring; void INK; void mundo;
