// Os quatro adultos do TOPETE · folha de conferência (composição ADULTOS). 0–4 s: retrato de cada um (frente, três quartos, costas, rosto). 4–20: os gestos lado a lado, 4 s por pessoa.
// 20–44: um plano mudo de 6 s por pessoa, em que ela faz UMA coisa que conta quem ela é.
import React from "react";
import { Cam, Ctx, Filme, Plano, Saida } from "../v4/palco";
import { F, M, Pose, World, blend, seq, soma } from "../v4/atuar";
import { PI, V3, cl, ease, mix, mix3, sm } from "../v4/num";
import { P0, W } from "../v4/util-l2";
import { GEO, Seg, TM, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { Sol } from "../v4/luz";
import { Estalo } from "../v4/efeitos";
import { Pombo } from "../v4/coisas-l1";
import { Pote } from "../tp2b/coisas";
import { Macaneta } from "../tp2b/lugar-entrada";
import { Jeito, dois, pulso } from "./jeito";
import { AD_MAE, TURNO } from "./mae";
import { AD_AVO, TAMPO_AVO, VO } from "./avo";
import { AD_GIL, AdGil, CANETA, ESCRITA, LENDO, PE_NO_AR, PROFESSOR } from "./gil";
import { AD_NORA, CANTINA, GIRA, TAMPO_NORA } from "./nora";
import { AvoE, BalcaoE, GilE, Mae, Mesinha, NoraE, PanoMao, Pedaco, PratoE, Tabua } from "./objetos-adultos";

type S = { p: Pose; w: World };
type Gente4 = { J: Jeito; C: React.FC<any>; AD: Record<string, (u: number) => any>; /** móvel da folha de gestos */ movel?: (g: string, u: number) => React.ReactNode };
const mesaVo = (g: string, u: number) => { const m = AD_AVO[g]?.(u).mesa; return m ? <><Mesinha p={[0, 0, 0.36]} l={0.62} f={0.28} y={TAMPO_AVO} />{m.tabua !== undefined ? <Tabua p={[-0.02, TAMPO_AVO, 0.35]} resta={m.tabua} n={Math.round(7 * (1 - m.tabua))} /> : null}{m.prato !== undefined ? <PratoE p={[m.x ?? (g === "orgulho" ? -0.02 : 0), TAMPO_AVO, 0.36]} n={m.prato} s={0.95} /> : null}</> : null; };
const balcao = (g: string) => (g === "espera" ? <BalcaoE p={[0, 0, 0.36]} l={0.86} f={0.3} y={TAMPO_NORA - 0.03} ponto={-0.06} /> : g === "pote" ? <><BalcaoE p={[0.52, 0, 0.12]} l={0.36} f={0.3} y={TAMPO_NORA} ponto={-9} /><Pote p={[0.52, TAMPO_NORA, 0.12]} s={0.8} /></> : null);
export const ADULTOS: Gente4[] = [{ J: TURNO, C: Mae, AD: AD_MAE }, { J: VO, C: AvoE, AD: AD_AVO, movel: mesaVo }, { J: PROFESSOR, C: GilE, AD: AD_GIL }, { J: CANTINA, C: NoraE, AD: AD_NORA, movel: balcao }];

const alto = (J: Jeito) => J.d.k * (J.d.foot + J.d.leg + J.d.torso + 1);
const retrato = ({ J, C }: Gente4) => (c: Ctx): Saida => { const d = J.d, H = alto(J), z = H / 1.35, cam: Cam = { p: [0.06 * z, H * 0.62, 5.2 * z], l: [0.06 * z, H * 0.5, 0], fov: 21 };
  return { cam, luz: <Sol alvo={[0, 0.8, 0]} r={3} />, faixa: 9, boke: 0, ao: 0.12, nos: (<><mesh rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30, 6, 6]} /><primitive object={toonM("#ffd9a8", "soft")} attach="material" /></mesh><mesh position={[0, 3, -3]}><planeGeometry args={[30, 12]} /><meshBasicMaterial color="#ffb872" /></mesh>
    {([[-1.3, 0.1], [-0.62, 0.75], [0.06, 3.3]] as const).map(([x, ry], i) => <C key={i} at={() => ({ p: P0(i === 1 ? F.sorriso : F.neutro), w: W(x * z, 0, ry) })} t={c.t} t0={0} cam={cam.p} seed={i} />)}
    <C at={() => ({ p: P0(F.neutro), w: { pos: [1.05 * z, H * 0.47 - 1.18 * z * (d.foot + d.leg + d.torso + 0.42 * d.headK), -0.3] as V3, ry: -0.12, k: 1.18 * z } })} t={c.t} t0={0} cam={cam.p} q={2048} seed={5} /></>) }; };
/** em cima: andar, espera, ouve, ri, mente; embaixo: vergonha, orgulho e as manias */
const gestos = ({ J, C, AD, movel }: Gente4) => (c: Ctx): Saida => { const u = c.tt, G: [string, (u: number) => Pose][] = [["anda", (u) => ({ ...P0(F.neutro), ...J.anda(u * (J === VO ? 0.42 : J === CANTINA ? 0.34 : 0.72) * J.passo) }) as Pose], ["espera", J.espera], ["ouve", J.ouve], ["ri", J.ri], ["mente", J.mente], ["vergonha", J.vergonha], ["orgulho", J.orgulho], ...Object.entries(J.mania)];
  const H = alto(J), A = H * (J === CANTINA ? 1.1 : 1), y1 = A + 0.36, Hv = y1 + A + 0.36, D = Hv / 2 / Math.tan((6 * PI) / 180), dx = (1.76 * Hv - 0.62 * H) / 4.5, my = Hv / 2 - 0.12, cam: Cam = { p: [0, my + 0.085 * D, D], l: [0, my, 0], fov: 12 };
  return { cam, luz: <Sol alvo={[0, y1 * 0.9, 0]} r={4.8} />, faixa: 60, boke: 0, ao: 0.12, nos: (<><mesh position={[0, 3, -1.6]}><planeGeometry args={[34, 18]} /><meshBasicMaterial color="#ffb872" /></mesh>{[0, y1].map((y) => <mesh key={y} position={[0, y - 0.03, 0.1]} receiveShadow><boxGeometry args={[12, 0.06, 1.7]} /><primitive object={toonM("#ffd9a8", "soft")} attach="material" /></mesh>)}
    {G.slice(0, 10).map(([g, f], i) => { const pos: V3 = [(-2 + (i % 5)) * dx, i < 5 ? y1 : 0, 0], ry = i === 0 && J !== CANTINA ? 0.9 : 0.2; return <React.Fragment key={g}><C at={(x: number) => ({ p: f(x), w: { pos, ry } })} a={AD[g]} t={u} t0={0} cam={cam.p} q={768} seed={i} vida={0.5} />{movel ? <group position={pos} rotation={[0, ry, 0]}>{movel(g, u)}</group> : null}</React.Fragment>; })}</>) }; };

// ---------------- cenário simples: chão, parede, um móvel ----------------
const Sala: React.FC<{ parede: string; chao: string; barra: string; z?: number; children?: React.ReactNode }> = ({ parede, chao, barra, z = -0.62, children }) => (<><mesh rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[16, 16, 6, 6]} /><primitive object={toonM(chao, "soft")} attach="material" /></mesh><mesh position={[0, 2.5, z]} receiveShadow><planeGeometry args={[16, 5]} /><primitive object={toonM(parede, "soft")} attach="material" /></mesh><Cx s={[16, 0.13, 0.05]} p={[0, 0.065, z + 0.02]} c={barra} rd={0.01} />{children}</>);
const T0 = { t0: 0 };

// ---------------- A MÃE: chega do turno, aperta a maçaneta frouxa, toc toc, e dorme em pé, segurando a porta (ou a porta segurando ela) ----------------
const PX = 0.62, MACX = 0.24, MACY = 0.84, ZP = -0.6, CHEGA = 1.75, TOCS = [3.12, 3.36], DORME = 4.05;
/** quanto a maçaneta pende: cai quando ela encosta, endireita em duas roscadas */
const frouxa = (t: number) => (t < CHEGA ? 0.5 : 0.5 + 0.55 * Math.exp(-(t - CHEGA) * 5) * Math.sin((t - CHEGA) * 24)) - 0.25 * sm(2.2, 2.4, t) - 0.25 * sm(2.62, 2.82, t);
const roscada = (t: number) => sm(2.2, 2.42, t) - sm(2.46, 2.6, t) + sm(2.62, 2.84, t);
const mae6 = (c: Ctx): Saida => { const t = c.tt, x0 = -1.42, x1 = -0.2;
  const at = (u: number): S => { const e = u < CHEGA ? (u / CHEGA) * 1.02 - 0.02 * (u / CHEGA) ** 6 : 1, x = mix(x0, x1, e), an = 1 - sm(CHEGA - 0.25, CHEGA + 0.05, u), so = sm(DORME, DORME + 0.5, u), r = roscada(u); let b = 0; for (const k of TOCS) b += pulso(u, k, 0.09);
    const anda = { ...P0(F.tedio), ...TURNO.anda((x - x0) * TURNO.passo, { turno: 0.9 }), ny: -0.34 } as Pose;
    const faz = seq(u, [[0, [F.tedio, { bags: 0.55, ag: 0.1, cp: 0.12, m0: [0.02, -0.86, 0.3], h0: "punho", m1: [0.2, -0.8, 0.2], h1: "solta" }]], [CHEGA, [F.desconfia, { bags: 0.5, ny: 0.24, gx: 0.8, gy: -0.3, np: 0.12, m1: [0.3, -0.1, 0.5], h1: "punho" }], 0.16], [2.16, [F.determinado, { bags: 0.5, ny: 0.24, gx: 0.8, gy: -0.3, np: 0.14 }], 0.12], [2.98, [F.neutro, { bags: 0.5, ny: 0.16, gx: 0.7, np: 0.04 }], 0.14], [3.55, [F.prosa, { bags: 0.5, ny: -0.12, gx: 0, o0: 0.55, o1: 0.55, np: -0.06, cp: 0 }], 0.16], [DORME - 0.1, [F.tedio, { bags: 0.6, o0: 0.4, o1: 0.4, ny: -0.2, np: 0.05, m0: [0.1, -0.97, 0.1], h0: "solta" }], 0.3]]);
    const sono = { ...TURNO.espera(Math.min(2.85, Math.max(0, u - DORME) * 1.35)), ny: -0.16, yaw: 0, m1: faz.m1, h1: "punho" as const };
    let p = so > 0 ? blend(faz, sono, so) : faz; if (an > 0.01) p = blend(faz, anda, an); p = soma(p, { cy: 0.14 * r, pr: 0.05 * r, w1: 1.5 * r - 0.6 * (u > 2.1 && u < 3 ? 1 : 0), np: 0.05 * b });
    const ry = mix(mix(0.92, 0.5, sm(CHEGA - 0.2, CHEGA + 0.15, u)), 0.2, sm(3.5, 3.85, u)), toca = sm(CHEGA - 0.22, CHEGA, u), larga = pulso(u, 3.0, 0.14), alvo: V3 = [MACX + 0.0 - 0.02 * r - 0.1 * (u > 2.95 && u < 3.5 ? 1 : 0), MACY - 0.018 - 0.02 * sm(CHEGA, CHEGA + 0.1, u) * (1 - sm(2.2, 2.4, u)) + 0.2 * sm(2.95, 3.05, u) * (1 - sm(3.48, 3.6, u)), ZP + 0.2 + 0.1 * larga + (u > 2.95 && u < 3.5 ? 0.1 - 0.1 * b : 0)];
    return { p, w: { pos: [x + 0.05 * so * Math.sin((u - DORME) * 1.6), 0, 0.0], ry, w1: [alvo, toca] } }; };
  const a = (u: number) => { const s = Math.max(0, u - DORME - 0.3); return { bal: u < CHEGA + 0.4 ? 0.2 * Math.sin(u * 8) * (1 - sm(CHEGA, CHEGA + 0.4, u)) : 0, vida: u > DORME + 0.4 ? 0 : 0.7, solta: 0.25 + 0.75 * sm(DORME + 0.3, DORME + 0.8, u), bolha: s > 0 ? cl(s * 1.8) * (0.62 + 0.36 * Math.sin(s * 4.4 - 1)) : 0 }; };
  let b = 0; for (const k of TOCS) b += pulso(t, k + 0.05, 0.08); const k = ease("io", (t - 3.5) / 1.6), cam: Cam = { p: [mix(0.1, -0.02, k), mix(1.16, 1.3, k), mix(4.5, 3.35, k)], l: [mix(-0.12, -0.06, k), mix(0.95, 1.16, k), 0], fov: 32 };
  return { cam, luz: <Sol alvo={[0, 0.9, 0]} r={2.8} dir={[-0.72, 0.95, 0.72]} cor="#ffe2b0" ceu="#cdd8ff" chao="#d0b0e0" />, faixa: 6, boke: 0.6, ao: 0.14, vin: 0.24, nos: (<Sala parede="#ffd79a" chao="#c98a5a" barra="#fff3dc">
    <Cx s={[1.08, 2.14, 0.09]} p={[PX, 1.07, ZP]} c="#fff3dc" rd={0.02} /><group position={[PX, 0, ZP + 0.03 - 0.006 * b]}><Cx s={[0.92, 2.02, 0.07]} p={[0, 1.01, 0]} c="#3f8fd8" rd={0.02} />{[[0, 1.5, 0.7], [0, 0.46, 0.66]].map(([x, y, h]) => <Cx key={y} s={[0.66, h, 0.025]} p={[x, y, 0.035]} c="#5fa8ea" rd={0.03} ol={0.7} />)}
      <TM geo={GEO.cyl} c="#e0a21a" p={[MACX - PX, MACY, 0.04]} r={[PI / 2, 0, 0]} s={[0.14, 0.02, 0.14]} ol={0.6} /><group position={[MACX - PX, MACY, 0.04]} rotation={[0.75 * frouxa(t), 0, -0.9 * frouxa(t) + 2.4 * roscada(t)]}><Macaneta /></group></group>
    {TOCS.map((k) => <Estalo key={k} p={[MACX - 0.1, MACY + 0.2, ZP + 0.16]} t={t - k} s={0.34} cam={cam.p} dur={0.16} />)}
    <Mae at={at} a={a} t={t} {...T0} cam={cam.p} q={1400} /></Sala>) }; };

// ---------------- A AVÓ: corta miúdo, a faca para, e ela põe mais um pedaço. E mais um ----------------
const Y2 = 0.44, PARA2 = 1.95, PEGA = [3.2, 4.35], TX = 0.16, PRATO: V3 = [-0.36, Y2, 0.42];
/** a faca sai do caminho (ponta para baixo, do lado de fora) antes de a outra mão pegar o pedaço */
const LADO2 = (u: number) => sm(PEGA[0] - 0.3, PEGA[0] - 0.08, u) * (1 - sm(5.2, 5.4, u));
/** para onde a ponta olha: para a frente no corte, na horizontal na parada (nunca na frente do rosto), para baixo e para fora enquanto a outra mão trabalha. Nunca para a mão que segura a carne */
const PONTA2 = (u: number) => mix3(mix3([-0.6, -0.2, 0.7], [-0.47, 0, 0.61], sm(PARA2, PARA2 + 0.12, u) * (1 - sm(5.25, 5.4, u))), [-0.28, -0.56, 0.75], LADO2(u));
const avo6 = (c: Ctx): Saida => { const t = c.tt, corte = (u: number) => (u < PARA2 ? u * 3.4 : u > 5.35 ? PARA2 * 3.4 + (u - 5.35) * 3.4 : PARA2 * 3.4), resta = (u: number) => 1 - 0.095 * Math.min(6, Math.floor(corte(u) + 0.6)), fio = (u: number) => TX - 0.07 + 0.24 * (resta(u) - 0.5) + 0.01;
  /** pedaço na mão: 0 na tábua, 1 no prato */
  const leva = (u: number, i: number) => sm(PEGA[i] + 0.2, PEGA[i] + 0.55, u);
  const at = (u: number): S => { const f = corte(u) % 1, on = u < PARA2 || u > 5.35 ? 1 : 0, d = on * (sm(0, 0.3, f) - sm(0.42, 0.95, f)); let n = 0; for (const k of PEGA) n += pulso(u, k + 0.62, 0.16);
    const p = soma(seq(u, [[0, [F.sorriso, { mw: 0.46, o0: 0.6, o1: 0.6, gy: -0.75, np: 0.22, cp: 0.12, h0: "punho", h1: "punho" }]], [PARA2 + 0.14, [F.nervoso, { sweat: 0, mv: 0, mo: 0.1, mr: 0.6, mw: 0.32, gx: 0, gy: 0.15, np: -0.1, cp: 0.02, sh: 0.25, o0: 1.12, o1: 1.12 }], 0.24, "out"], [2.75, [F.esperanca, { mc: 0.55, mw: 0.44, gy: 0.1, sh: 0, nr: 0.12 }], 0.24], [PEGA[0], [F.sorriso, { mw: 0.46, gy: -0.7, gx: -0.2, np: 0.2, nr: 0, h0: "pinca", cp: 0.1 }], 0.16], [PEGA[0] + 0.62, [{ h0: "aberta", gx: -0.6 }], 0.08], [3.98, [F.desconfia, { gx: -0.6, gy: -0.6, np: 0.22, nr: 0.16 }], 0.12], [PEGA[1], [F.sorriso, { mw: 0.5, gx: -0.2, gy: -0.7, nr: 0, h0: "pinca" }], 0.12], [PEGA[1] + 0.62, [F.alegre, { mo: 0, mc: 1, mw: 0.64, np: -0.12, cp: -0.04, blush: 0.4, h0: "aberta" }], 0.14], [5.4, [F.sorriso, { mw: 0.56, mc: 1, o0: 0.85, o1: 0.85, gy: 0.1, np: 0.02, h0: "punho", cp: 0.1 }], 0.18]]), { np: 0.02 * d + 0.06 * n, sh: 0.06 * d, br: 0.08 * sm(4.98, 5.05, u) * (1 - sm(5.3, 5.42, u)) * Math.sin(u * 17) });
    const bife: V3 = [TX - 0.215, Y2 + 0.12, 0.4], monte: V3 = [TX + 0.14, Y2 + 0.11, 0.42], pr: V3 = [PRATO[0] + 0.03, Y2 + 0.16, PRATO[2] - 0.02]; let h0 = bife; for (let i = 0; i < 2; i++) { const k = PEGA[i]; if (u > k - 0.05 && u < k + 1) { const v = leva(u, i), vai = sm(k - 0.05, k + 0.16, u), vem = sm(k + 0.72, k + 1, u), m = mix3(mix3(bife, monte, vai), pr, v); h0 = mix3([m[0], m[1] + 0.13 * Math.sin(v * PI) + 0.04 * Math.sin(vai * PI), m[2]], bife, vem); } }
    const sobe = sm(PARA2, PARA2 + 0.1, u) * (1 - sm(5.25, 5.4, u)), lado = LADO2(u), h1: V3 = [fio(u) + 0.165 + 0.073 * sobe * (1 - lado) + 0.215 * lado, Y2 + 0.2 - 0.085 * d - 0.0 * sobe + 0.02 * sobe + 0.003 * sobe * (1 - lado) * Math.sin(u * 60), 0.31 + 0.03 * lado];
    return { p, w: { ...W(0.02, 0, 0.0), w0: [h0, 1], w1: [h1, 1] } }; };
  const n = Math.min(6, Math.floor(corte(t) + 0.6)), foi = PEGA.filter((k) => t > k + 0.14).length, no = PEGA.filter((k) => t > k + 0.68).length, k = ease("io", (t - PARA2) / 0.5) - 0.75 * ease("io", (t - 3.0) / 0.5), cam: Cam = { p: [mix(0.0, 0.02, k), mix(1.04, 1.0, k), mix(2.75, 2.2, k)], l: [0.0, mix(0.68, 0.8, k), 0.08], fov: 32 };
  return { cam, luz: <Sol alvo={[0, 0.6, 0.2]} r={1.9} cor="#fff0d0" />, faixa: 4, boke: 0.6, ao: 0.1, vin: 0.22, nos: (<Sala parede="#9fd8c4" chao="#e8b27a" barra="#fff3dc"><mesh position={[0, 1.12, -0.612]}><planeGeometry args={[16, 0.05]} /><primitive object={toonM("#fff3dc", "soft")} attach="material" /></mesh>
    <Mesinha p={[0, 0, 0.42]} l={1.5} f={0.44} y={Y2} /><Tabua p={[TX, Y2, 0.42]} resta={resta(t)} n={Math.max(0, n - foi)} /><PratoE p={PRATO} n={5 + no} s={1.05} />
    <AvoE at={at} t={t} {...T0} cam={cam.p} q={1400} a={(u) => ({ faca: PONTA2(u), vida: u > PARA2 && u < 2.7 ? 0.2 : 0.8 })} />
    {PEGA.map((k, i) => { if (t <= k + 0.14 || t >= k + 0.68) return null; const s = at(t).w.w0![0] as V3; return <Pedaco key={i} p={[s[0] + 0.02, s[1] - 0.07 - 0.03 * sm(k + 0.55, k + 0.68, t), s[2] + 0.05]} s={0.46} />; })}</Sala>) }; };

// ---------------- O GIL: corrige andando em linha reta; o pombo está na linha; ele espera, confere a hora, e segue no mesmo passo ----------------
const RY = 0.52, DIR: V3 = [Math.sin(RY), 0, Math.cos(RY)], VEL = 0.8, PAROU = 1.62, SEGUE = 4.35;
const gil6 = (c: Ctx): Saida => { const t = c.tt, s0 = -VEL * PAROU, anda = (u: number) => (u < PAROU ? s0 + VEL * u : u < SEGUE ? 0 : VEL * (u - SEGUE)), fase0 = 2.4; // nesta fase o pé 1 está no ar, indo para a frente: é assim que ele congela
  const at = (u: number): S => { const s = anda(u), ph = fase0 + s * PROFESSOR.passo, par = sm(PAROU - 0.02, PAROU + 0.06, u) * (1 - sm(SEGUE - 0.04, SEGUE + 0.06, u)), e = ESCRITA(u), base = { ...P0(F.tedio), ...PROFESSOR.anda(ph) } as Pose, hora = sm(2.45, 2.55, u) * (1 - sm(3.75, 3.85, u)), ver = seq(u, [[0, [LENDO]], [2.4, [{ m1: [-0.16, -0.72, 0.4], h1: "punho", np: 0.2, gx: 0.3 }], 0.18], [2.62, [{ m1: [-0.26, -0.2, 0.62], m0: [0.02, -0.62, 0.46], np: 0.12, gy: -0.45, ny: 0.08, o0: 0.62, o1: 0.62 }], 0.2], [3.2, [{ b0: 0.35, b1: 0.35 }], 0.1], [3.62, [{ m1: [-0.16, -0.72, 0.4], b0: -0.12, b1: -0.12, np: 0.24, gy: -0.8 }], 0.18], [3.85, [LENDO, { gx: 0, ny: 0 }], 0.2]]);
    let p = par > 0.001 ? blend(base, { ...PE_NO_AR, m0: ver.m0, m1: hora > 0 || u > 2.38 ? ver.m1 : ([CANETA[0] + e[0], CANETA[1] + e[1], CANETA[2]] as V3), h1: ver.h1, np: ver.np, gx: ver.gx, gy: ver.gy, ny: ver.ny, o0: ver.o0, o1: ver.o1, b0: ver.b0, b1: ver.b1, bob: 0 }, par) : base; const q = (u - PAROU) % 0.55;
    p = soma(p, { f1: [0, 0.03 * par * pulso(q, 0.14, 0.13), 0], p1: 0.25 * par * pulso(q, 0.14, 0.13), pit: 0.05 * Math.exp(-Math.max(0, u - PAROU) * 9) * (u > PAROU ? 1 : 0), ny: -0.12 }); return { p, w: { pos: [DIR[0] * s, 0, DIR[2] * s], ry: RY } }; };
  const a = (u: number): AdGil => { const r = u > 2.56 && u < 3.72, rir = u >= 4.12 && u < 4.2; return { vida: 0.3, caderno: 1, caneta: !r, relogio: r ? sm(2.7, 2.82, u) - sm(3.5, 3.62, u) : undefined, bigode: [0, rir ? 1 : 0], tufos: [0.1, 0.1 + 0.35 * pulso(u, PAROU + 0.1, 0.2)] }; };
  // o pombo: bica o chão, percebe, encara, e sai no próprio tempo
  const vai = sm(3.55, 4.25, t), pul = Math.abs(Math.sin(cl((t - 3.55) / 0.7) * 3 * PI)), PB = 0.84, pp: V3 = [DIR[0] * PB + 0.62 * vai, 0.05 * pul * (vai < 1 ? 1 : 0), DIR[2] * PB - 0.16 * vai], bica = t < 1.35 ? Math.max(0, Math.sin(t * 9)) : 0;
  const s = anda(t), k = ease("io", (t - 2.35) / 0.6) - ease("io", (t - 3.8) / 0.6), cam: Cam = { p: [mix(0.62, 0.42, k) + 0.4 * s, mix(1.12, 1.2, k), mix(5.1, 4.35, k) + 0.62 * Math.max(0, s)], l: [mix(0.14, 0.03, k) + 0.52 * s, mix(0.92, 0.98, k), 0.6 * s], fov: 30 };
  return { cam, luz: <Sol alvo={[DIR[0] * s, 0.8, DIR[2] * s]} r={3.2} />, faixa: 7, boke: 0.7, ao: 0.14, vin: 0.22, nos: (<><Sala parede="#a9d6f5" chao="#f0d9b8" barra="#ffffff" z={-2.1}><Cx s={[16, 0.62, 0.05]} p={[0, 0.42, -2.09]} c="#7fbde8" rd={0.01} />
    <group rotation={[0, RY, 0]}>{Array.from({ length: 15 }, (_, i) => [-1, 1].map((k) => <mesh key={`${i}${k}`} position={[0.31 * k + (k > 0 ? 0.31 : -0.31) * 0, 0.004, -3.4 + i * 0.62]} rotation={[-PI / 2, 0, 0]}><planeGeometry args={[0.6, 0.6]} /><primitive object={toonM((i + (k > 0 ? 1 : 0)) % 2 ? "#e6c79c" : "#f7e6ca", "soft")} attach="material" /></mesh>))}<mesh position={[0, 0.007, 0.6]} rotation={[-PI / 2, 0, 0]}><planeGeometry args={[0.05, 9]} /><primitive object={toonM("#e8574c", "soft")} attach="material" /></mesh></group>
    <group position={[-1.55, 0, -1.72]}><Seg a={[-0.5, 0, 0]} b={[-0.5, 0.4, 0]} r={0.03} c="#8f6fe0" /><Seg a={[0.5, 0, 0]} b={[0.5, 0.4, 0]} r={0.03} c="#8f6fe0" /><Cx s={[1.3, 0.06, 0.36]} p={[0, 0.42, 0]} c="#e2a45a" rd={0.02} /><Cx s={[1.3, 0.2, 0.05]} p={[0, 0.74, -0.16]} c="#e2a45a" rd={0.02} /></group></Sala>
    <Pombo p={pp} ry={mix(RY + PI, 1.45, sm(3.4, 3.62, t))} s={0.78} t={t} cab={[0.35 * Math.sin(Math.max(0, t - 1.5) * 1.6) * (t < 3.4 ? 1 : 0), t > PAROU && t < 3.4 ? -0.62 : 0.75 * bica, t > 2.2 && t < 3.3 ? 0.35 : 0]} palp={t > 2.8 && t < 3.5 ? 0.55 : 0.15} incha={pulso(t, 1.75, 0.35)} />
    <GilE at={at} a={a} t={t} {...T0} cam={cam.p} q={1400} hora={[7, 9 + t / 6]} /></>) }; };

// ---------------- A DONA NORA: limpa o mesmo ponto, olha o pote duas vezes, olha o dedo, volta a limpar ----------------
const Y4 = 0.5, PONTO: V3 = [-0.16, Y4, 0.36], POTE: V3 = [0.6, Y4, 0.36], PAROU4 = 1.5, DEDO = 2.72, VOLTA4 = 4.75;
/** duas voltas, pausa, duas voltas */
const esfrega = (u: number): [number, number] => { const v = u < PAROU4 ? u : u > VOLTA4 ? (u - VOLTA4) * 1.25 : 9, g = (a: number) => (v > a && v < a + 0.6 ? (v - a) / 0.3 : -1), k = Math.max(g(0), g(0.78)), on = k >= 0 ? 1 : 0, th = Math.max(0, k) * 2 * PI; return [0.095 * on * Math.sin(th), 0.055 * on * (1 - Math.cos(th))]; };
const nora6 = (c: Ctx): Saida => { const t = c.tt;
  const at = (u: number): S => { const e = esfrega(u), g = GIRA(Math.max(0, (u - 3.4) * 1.75 + 0.7)), gi = Math.sin(g * 2 * PI), noDedo = sm(DEDO + 0.5, DEDO + 0.66, u) * (1 - 0.6 * sm(4.03, 4.17, u) - 0.4 * sm(VOLTA4 - 0.3, VOLTA4 - 0.06, u)), sobe = sm(DEDO - 0.05, DEDO + 0.22, u) * (1 - sm(VOLTA4 - 0.35, VOLTA4 - 0.08, u));
    const p = soma(seq(u, [[0, [F.neutro, { mc: 0.35, gy: -0.85, gx: -0.2, np: 0.24, cp: 0.1, h0: "aberta", h1: "aberta" }]], [PAROU4, [F.esperanca, { mc: 0.1, mw: 0.3, a0: 0.45, a1: 0.45, ny: 0.42, gx: 0.85, gy: -0.1, np: 0.04, cp: 0.06 }], 0.16], [1.98, [F.neutro, { mc: 0, gx: -0.2, gy: -0.8, np: 0.22, ny: 0 }], 0.13], [2.22, [F.esperanca, { mc: -0.15, mw: 0.3, ny: 0.42, gx: 0.85, gy: -0.1, np: 0.04 }], 0.15], [DEDO, [F.murcha, { ny: 0.06, gx: 0.25, gy: -0.8, np: 0.2, nr: 0.08 }], 0.22], [DEDO + 0.52, [{ h0: "pinca" }], 0.05], [4.08, [F.triste, { h0: "aberta", tears: 0.35, gx: 0, gy: 0.05, np: 0.0, nr: 0.14, cp: 0.04 }], 0.26], [VOLTA4 - 0.32, [F.neutro, { mv: 0.45, mw: 0.36, gy: -0.85, gx: -0.2, np: 0.26, nr: 0, cp: 0.14, a0: 0.5, a1: 0.5, tears: 0.2, h0: "aberta" }], 0.18], [5.55, [{ ny: 0.36, gx: 0.85, gy: -0.1, np: 0.1 }], 0.12]]), { cr: 0.5 * e[0], cy: -0.6 * e[0], pr: -0.5 * e[0], sh: 0.7 * Math.abs(e[0]) + 0.35 * pulso(u, 4.36, 0.26), br: 0.06 * pulso(u, 4.36, 0.26), w0: 0.7 * gi * noDedo });
    const m0: V3 = [PONTO[0] + e[0], Y4 + 0.085, PONTO[2] - 0.02 + e[1]], anel: V3 = [0.12, 0.745, 0.4], mao1: V3 = [0.15, 0.64, 0.28];
    return { p, w: { ...W(0.02, 0, 0.02), w0: [mix3(m0, [anel[0] - 0.02 + 0.014 * gi, anel[1] - 0.01, anel[2] + 0.02], noDedo), 1], w1: [mix3([0.27, Y4 + 0.075, 0.34], mao1, sobe), 1] } }; };
  const e = esfrega(t), k = ease("io", (t - DEDO + 0.1) / 0.6) - ease("io", (t - VOLTA4 + 0.3) / 0.5), cam: Cam = { p: [mix(0.2, 0.1, k), mix(1.02, 0.98, k), mix(2.95, 1.85, k)], l: [mix(0.15, 0.07, k), mix(0.7, 0.82, k), 0.08], fov: 32 };
  return { cam, luz: <Sol alvo={[0.1, 0.6, 0.2]} r={2} cor="#ffe6bc" dir={[-0.7, 0.8, 0.7]} />, faixa: 4, boke: 0.6, ao: 0.1, vin: 0.26, nos: (<Sala parede="#cfe9d6" chao="#e6c49a" barra="#ffffff"><Cx s={[16, 0.05, 0.03]} p={[0, 1.3, -0.6]} c="#8f6fe0" rd={0.01} /><Cx s={[1.1, 0.04, 0.2]} p={[-1.15, 1.02, -0.5]} c="#c98a4a" rd={0.01} />{[0, 1, 2].map((i) => <group key={i} position={[-1.45 + 0.27 * i, 1.04, -0.5]}><TM geo={GEO.cyl} c={["#ff7f6e", "#ffd23f", "#5fb0ea"][i]} p={[0, 0.07, 0]} s={[0.15, 0.14, 0.15]} ol={0.8} /><TM geo={GEO.tor} c={["#ff7f6e", "#ffd23f", "#5fb0ea"][i]} p={[0.09, 0.07, 0]} s={[0.08, 0.09, 0.2]} ol={0.6} /></group>)}
    <BalcaoE p={[0.06, 0, 0.38]} l={2.3} f={0.42} y={Y4} ponto={PONTO[0] - 0.06} /><Pote p={POTE} r={[0, -0.2, 0]} s={0.92} />
    <PanoMao p={[PONTO[0] + e[0], Y4 + 0.03, PONTO[2] + 0.06 + e[1]]} s={0.5} />
    <NoraE at={at} a={() => ({ pano: "nada" })} t={t} {...T0} cam={cam.p} q={1400} /></Sala>) }; };

export const PLANOSA: Plano[] = [...ADULTOS.map((g, i) => ({ id: `ad-${g.J.d.id}`, t0: i, f: retrato(g) })), ...ADULTOS.map((g, i) => ({ id: `ag-${g.J.d.id}`, t0: 4 + 4 * i, f: gestos(g) })), ...[mae6, avo6, gil6, nora6].map((f, i) => ({ id: `ap-${ADULTOS[i].J.d.id}`, t0: 20 + 6 * i, f }))];
export const FIMA = 44;
export const FolhaAdultos: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={PLANOSA} fim={FIMA} {...p} />;
void M; void dois;
