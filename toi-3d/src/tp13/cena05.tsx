// 5 · Escola: a Duda, o Canudo, e o saco de biscoito. ESBOÇO
import React from "react";
import { Cam, Ctx, Saida } from "../v4/palco";
import { F, M, seq } from "../v4/cena-util";
import type { Key, PoseP } from "../v4/cena-util";
import { PI, V3, cl, ease, kf3, mix, rnd, sm } from "../v4/num";
import { both } from "../v4/util-l2";
import { tremor } from "../v4/efeitos";
import type { SaidaC } from "../cidade/cena";
import { DUDA, HEROI, TEO } from "../elenco/gente";
import { GilE } from "../elenco/objetos-adultos";
import { Fora, luzSala } from "../v4/cena09";
import { LUGAR, Sala, TAB, senta } from "../v4/lugar-sala";
import { Ambiente } from "../pecas/luz";
import { Comprido } from "../pecas/cachorro/morro";
import { RACAS } from "../pecas/cachorro/racas";
import { P } from "../pecas/formas";
import { GEO } from "../v4/malha";
import { CasacoGil, ComCao, DUDA_L, ELE_L, FELIZ, GILP, Gente, KE, LEVA, Meio, NA_MESA, NO_LARGO, Saco, TEO_L, Turma, diz, em, figura, noLargo } from "./coisas04";
import { Plano13, TAM, cena, fala } from "./util";

const CAN = RACAS.canudo;
const naAula = (c: Ctx, cam: Cam, nos: React.ReactNode, de: V3 | "frente" | "turma", o: Partial<Saida> = {}, sala: any = {}): Saida => ({ arte: 2, vin: 0.2, ao: 0.25, cam, luz: <>{luzSala(cam.l, 6, de)}<Ambiente a="manha" /></>, nos: <><Sala t={c.t} fora={<Fora t={c.t}>{sala.fora}</Fora>} porta={sala.porta} />{nos}</>, ...o } as Saida);
const [EX, EZ] = LUGAR(ELE_L), [DX, DZ] = LUGAR(DUDA_L);
/** a mão passa do cabelo, para o lado: por cima, a cabeça a esconde */
const MAO_ALTA: PoseP = { m1: [0.72, 1.16, 0.16], h1: "aberta", cr: 0.1 };

// ---------------- 05a · a mão chega antes da pergunta ----------------
const GQ: V3 = [0.62, TAB, -3.82];
/** por trás dela: a mão já no alto; lá na frente o giz dele nem encostou */
const p05a = (c: Ctx): Saida => { const { tt } = c, vai = 0.75 * ease("sm", cl((tt - 0.15) / 1.0)), giz: V3 = [mix(0.35, -0.02, vai), mix(1.35, 1.92, vai), mix(-3.6, -4.18, vai)], cam: Cam = { p: [0.72, 1.4, 2.95], l: [1.02, 1.2, -2.6], fov: 36 };
  return naAula(c, cam, <><Turma t={tt} cam={cam.p} sem={[11, 12, 13, 14]} ks={(i) => (i === DUDA_L ? [[0, [F.sorriso, NA_MESA]], [0.22, [MAO_ALTA, { cp: -0.1, np: -0.12 }], 0.16]] : [[0, [F.neutro, NA_MESA, { np: -0.05 + 0.2 * rnd(i) }]], [0.7 + 0.2 * rnd(i), [{ ny: (DX - LUGAR(i)[0]) * 0.2, np: 0 }], 0.25]])} />
    <Gente t={tt} cam={cam.p} L={[{ d: GilE, p: GQ, ry: -2.6, q: 1100, w: { w0: [giz, 1] }, ks: diz([[0, [F.tedio, { ny: 0.75, gx: 0.7, m1: [0.1, -0.85, 0.15], h0: "pinca" }]], [1.2, [{ b0: 0.4, b1: 0.4, o0: 0.65, o1: 0.65, gx: 0.9 }], 0.14]], 0.1, 1.15) }]} /><P geo={GEO.capo} p={giz} r={[1.2, 0, 0.4]} s={[0.012, 0.045, 0.012]} m="papel" c="#ffffff" /></>, "frente", { foco: [1.5, 1.2, 0.2], faixa: 4 }); };
/** ela, com a calma de quem já sabe; o Teo ergue a mão, vê, e desce */
const p05a2 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [2.05, 1.28 - 0.02 * tt, -1.7 + 0.06 * tt], l: [1.42, 0.98, 1.0], fov: 32 };
  return naAula(c, cam, <Turma t={tt} cam={cam.p} q={600} sem={[3, 4]} perto={[7, 9, TEO_L]} ks={(i) => (i === DUDA_L ? [[0, [F.sorriso, NA_MESA, MAO_ALTA, { cp: -0.1, np: -0.08, gy: 0.2 }]], [0.55, [F.alegre, { fe: 0, o0: 0.95, o1: 0.95, mo: 0.4 }], 0.12], [0.8, [{ mo: 0.12 }], 0.09], [1.0, [{ mo: 0.4 }], 0.09], [1.25, [F.sorriso, { m1: [-0.12, -0.42, 0.62], h1: "solta", np: 0, gy: 0 }], 0.22]] : i === TEO_L ? [[0, [F.espanto, NA_MESA, { m1: [0.3, 0.55, 0.2], h1: "aberta" }]], [0.85, [F.tedio, NA_MESA], 0.3]] : i === ELE_L ? [[0, [F.neutro, NA_MESA, { ny: 0.6, gx: 0.6 }]], [1.1, [F.sorriso, { ny: 0.6, gx: 0.6 }], 0.25]] : [[0, [F.neutro, NA_MESA, { ny: cl((LUGAR(i)[0] - DX) * 0.4, -0.7, 0.7) * -1, gx: cl((LUGAR(i)[0] - DX) * 0.5, -0.7, 0.7) * -1 }]], [1.3 + 0.1 * rnd(i), [{ np: 0.2, gy: -0.5, ny: 0 }], 0.2]])} />, "turma", { foco: [DX, 1, DZ], faixa: 0.9, boke: 1.4 }); };

// ---------------- 05b · ele passa, e passa, e passa ----------------
const CAM_JAN: Cam = { p: [0.55, 1.7, 0.35], l: [-5, 1.32, 0.05], fov: 46 }, XC = -6.3, YC = 0.62;
/** o cachorro lá fora, da cabeça em `z0` até o rabo, `L` metros depois */
const La: React.FC<{ z0: number; L: number; t: number; rabo?: number }> = ({ z0, L, t, rabo = 0.6 }) => <Comprido espinha={Array.from({ length: 9 }, (_, i) => [XC + 0.1 * Math.sin(i * 1.3), YC, z0 + (L * i) / 8] as V3)} t={t} s={1.15} raca={CAN} f={{ ...FELIZ, abre: 0.6 }} passo={1} rabo={rabo} olha={-0.7} />;
const janela = (c: Ctx, z0: number, L: number, ks: (i: number) => Key[], vazias: number[] = [], nos: React.ReactNode = null): Saida => naAula(c, CAM_JAN, <><Turma t={c.tt} cam={CAM_JAN.p} sem={[3, 4, 9, 14, 13, 12, 2, 7]} vazias={vazias} ks={ks} />{nos}</>, "frente", { foco: [-4.5, 1.2, 0], faixa: 8 }, { fora: <La z0={z0} L={L} t={c.t} /> });
const vira = (i: number): PoseP => ({ ny: 0.95, gx: 0.75, np: -0.05, yaw: 0.25 + 0.04 * i });
/** 1 · a aula: a cabeça */
const p05b = (c: Ctx): Saida => janela(c, 3.6 - 3.3 * c.tt, 14, (i) => [[0, [F.neutro, NA_MESA, { np: 0.2, gy: -0.5 }]], [0.25 + 0.13 * (2 - Math.floor(i / 5)) + 0.06 * rnd(i), [F.espanto, NA_MESA, vira(i), { mo: 0.15 }], 0.2]]);
/** 2 · o recreio: ninguém sentado, e ele ainda passando */
const p05b2 = (c: Ctx): Saida => { const { tt } = c, v = tt * 2.4; return janela(c, -9 - 3.3 * tt, 24, () => [[0, F.neutro]], [0, 1, 5, 6, 7, 8, 10, 11], <Gente t={tt} cam={CAM_JAN.p} L={[
  { d: figura(3), p: [-2.4, 0, 2.6 - v], ry: PI, k: 0.5, q: 700, ks: () => corre(v) }, { d: TEO, p: [-3.95, 0, 0.75], ry: 1.0, k: 0.5, q: 800, ks: [[0, [F.alegre, both([0.0, -0.1, 0.7], "aberta")]], [0.5, [F.gargalha, both([-0.3, 0.2, 0.5], "aberta")], 0.2]] },
  { d: HEROI, p: [-4.25, 0, -1.6], ry: -PI / 2 - 0.35, k: KE, q: 800, ks: [[0, [F.sorriso, both([0.05, 0.05, 0.7], "aberta"), { np: 0.05 }]]] }, { d: DUDA, p: [-4.2, 0, -2.5], ry: -PI / 2 + 0.4, k: 0.5, q: 800, ks: [[0, [F.alegre, { m1: M.aceno, h1: "aberta" }]], [0.4, [{ m1: [0.7, 0.66, 0.2] }], 0.2], [0.7, [{ m1: M.aceno }], 0.2], [1.0, [{ m1: [0.7, 0.66, 0.2] }], 0.2]] }]} />); };
const corre = (m: number): PoseP => { const f = m * 6.5, s = Math.sin(f); return { ...F.gargalha, pit: 0.16, bob: 0.05 * Math.abs(Math.cos(f)), f0: [0.02, 0.22 * Math.max(0, Math.cos(f)), 0.5 * s], f1: [0.02, 0.22 * Math.max(0, -Math.cos(f)), -0.5 * s], m0: [0.1, -0.5, -0.5 * s], m1: [0.1, -0.5, 0.5 * s], h0: "punho", h1: "punho" }; };
/** 3 · a aula de novo, todo mundo no lugar: o rabo */
const p05b3 = (c: Ctx): Saida => janela(c, 3.9 - 3.1 * c.tt - 26, 26, (i) => [[0, [F.tedio, NA_MESA, vira(i), { np: 0.1, m1: M.queixo, h1: "punho" }]], [1.05 + 0.08 * rnd(i), [F.tedio, NA_MESA, { ny: 0, gx: 0, gy: -0.4, np: 0.2, yaw: 0 }], 0.25]]);

// ---------------- 05c · a outra metade estava na esquina ----------------
const SC = 0.62, DUDA_P: V3 = [-3.75, 0, -4.42];
const p05c = (c: Ctx): SaidaC => { const { tt } = c, i0 = 1.9, u = cl((tt - i0) / 3.1), e = ease("sm", u), K3: [number, V3][] = [[0, [-2.75, 1.02, -1.55]], [0.4, [-2.9, 0.95, 1.6]], [0.75, [-3.3, 0.92, 6.4]], [1, [-4.75, 0.82, 10.9]]], L3: [number, V3][] = [[0, [-3.55, 0.84, -4.2]], [0.4, [-5.3, 0.6, 1.0]], [0.75, [-5.6, 0.55, 6.6]], [1, [-7.35, 0.62, 8.35]]], cam: Cam = { p: kf3(e, K3 as any) as V3, l: kf3(e, L3 as any) as V3, fov: mix(41, 36, u) }, P0c = cam.p, tr = 0.008 * Math.sin(tt * 31), sobe = 0.36 + tr;
  const esp: V3[] = [[-3.05, sobe, -3.98], [-3.6, sobe, -4.06], [-4.3, 0.12, -4.08], [-5.0, 0, -3.5], [-5.3, 0, -1.8], [-5.28, 0, 0.4], [-5.34, 0, 2.8], [-5.34, 0, 5.2], [-5.4, 0, 7.1], [-6.0, 0, 8.1], [-7.0, 0, 8.4], [-7.9, 0, 8.45]];
  return noLargo(cam, <><Comprido espinha={esp} t={c.t} s={SC} raca={CAN} f={{ ...FELIZ, abre: 0.7 }} rabo={1} olha={mix(-0.75, -0.2, sm(0.9, 1.5, tt))} />
    <Gente t={tt} cam={P0c} L={[u < 0.7 && { d: DUDA, p: DUDA_P, ry: 0.12, k: 0.5, q: 1300, w: { w0: [[-3.98, sobe + 0.4, -4.0], 1], w1: [[-3.4, sobe + 0.42, -3.96], 1] }, ks: [[0, [F.forca, { cp: -0.16, sweat: 0.5, np: -0.05, h0: "aberta", h1: "aberta", m0: [0, -0.4, 0.6], m1: [0, -0.4, 0.6] }]], [0.9, [F.forcaUm, { nr: 0.12, sweat: 0.8 }], 0.2], [1.6, [F.forca, { gx: -0.5, ny: -0.25 }], 0.2]] },
      u < 0.7 && { d: GilE, p: GILP, ry: -PI / 2 + 0.3, q: 900, a: () => ({ caderno: 1, caneta: true }), ks: [[0, [F.tedio, { gx: -0.4, gy: -0.3, np: 0.15, m0: [-0.2, -0.32, 0.6], h0: "punho", m1: [-0.3, -0.26, 0.6], h1: "pinca" }]], [1.0, [{ gx: 0.6, ny: 0.4, pit: 0.08, gy: 0, b0: 0.4, b1: 0.4 }], 0.4]] },
      ...[-2.4, -0.9, 0.7, 2.2, 4.6, 5.8].map((z, i) => ({ d: figura(i + 6), p: [-5.8, 0, z] as V3, ry: PI / 2 - 0.35 + 0.2 * (i % 3), q: 650, seed: i + 3, ks: [[0, [[F.espanto, F.neutro, F.desconfia][i % 3], { mo: 0.1, gy: -0.5, np: 0.2 }]], [i0 + 0.45 + 0.22 * i, [{ ny: -0.5, gx: -0.7, gy: -0.2, np: 0.05 }], 0.25]] as Key[] }))]} />
    {u > 0.6 ? <Gente t={tt} cam={P0c} L={[{ d: figura(17), p: [-9.0, 0, 8.95], ry: PI / 2 + 0.25, q: 900, seed: 8, ks: [[0, [F.espanto, { mo: 0.1, gy: -0.5, np: 0.2 }]], [i0 + 1.9, [F.desconfia, { gy: 0, gx: -0.4, ny: -0.35, np: 0 }], 0.2]] }]} /> : null}
    {u < 0.7 ? <ComCao f={{ d: HEROI, p: [-5.0, 0, -4.75], ry: 0.7, k: KE, q: 1000, ks: [[0, [LEVA, F.neutro, { gx: 0.4, gy: -0.3 }]], [1.3, [F.espanto, { mo: 0.1, ny: -0.5, gx: -0.6 }], 0.25]] }} s={TAM(40)} t={tt} T={c.t} cam={P0c} cao={{ idade: 0 }} /> : null}</>, { foco: cam.l, faixa: 2.4, sombra: { p: cam.l, r: 8 } }); };

// ---------------- 05d a 05g · o lugar vazio entre os dois ----------------
const VAZIAS = [ELE_L, 7, DUDA_L];
/** os dois virados um para o outro, o lugar 7 vazio no meio; a turma conversa no fundo */
const Dois: React.FC<{ t: number; cam: V3; ele: any; ela: any; wEla?: any; qEle?: number; qEla?: number; turma?: (i: number) => Key[]; ryEle?: number; ryEla?: number; sem?: number[] }> = ({ t, cam, ele, ela, wEla = {}, qEle = 1200, qEla = 1200, turma = (i) => [[0, [[F.alegre, F.neutro, F.sorriso][i % 3], NA_MESA, { ny: i % 2 ? 0.7 : -0.7 }]]], ryEle = 2.15, ryEla = -2.15, sem = [] }) => <><Turma t={t} cam={cam} vazias={VAZIAS} sem={sem} ks={turma} />
  <Gente t={t} cam={cam} L={[{ d: HEROI, p: [EX, 0.17, EZ], ry: ryEle, k: KE, q: qEle, ks: ele, w: { ...senta(EX, EZ, ryEle, { t, y: 0.17 }), k: KE } }, { d: DUDA, p: [DX, 0.14, DZ], ry: ryEla, q: qEla, ks: ela, w: (u: number) => ({ ...senta(DX, DZ, ryEla, { t, y: 0.14 }), ...(typeof wEla === "function" ? wEla(u) : wEla) }) }]} /></>;
const COLO: PoseP = both([-0.1, -0.7, 0.42], "solta");
const p05d = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.1, 1.22, -2.6], l: [0, 0.82, 0.8], fov: 42 };
  return naAula(c, cam, <Dois t={tt} cam={cam.p} sem={[0, 1, 2, 3, 4]} ele={[[0, [F.neutro, COLO, { ny: -0.1 }]], [1.4, [F.espanto, { mo: 0.05, b0: 0.5, b1: 0.5 }], 0.2]]} ela={diz([[0, [F.sorriso, COLO]], [0.9, [F.sorriso, { m0: [0.1, -0.35, 0.6], m1: [0.1, -0.35, 0.6], h0: "aberta", h1: "aberta", np: -0.05 }], 0.25], [2.2, [COLO], 0.3]], 0.1, 1.55)} />, "turma", { foco: [0, 0.9, 0.75], faixa: 1.6 }); };
/** a câmera é ele. Ela não olha para cima */
const p05d2 = (c: Ctx): Saida => { const { tt } = c, f = fala("05d", 1) + 0.0 - 2.75, f2 = fala("05d", 2) - 2.75, u = ease("sm", cl(tt / 4.2)), pe: V3 = [mix(-0.95, 0.3, u), 1.1, mix(0.12, 0.3, u)], cam: Cam = { p: pe, l: [DX - 0.02, mix(0.95, 1.03, u), DZ - 0.05], fov: 31 }, olhaVoce = em("05d", 1, 0.56) - 2.75;
  return naAula(c, cam, <Dois t={tt} cam={cam.p} sem={[6, 5, 10]} qEla={2000} qEle={8} ryEla={-1.95} ele={[[0, F.neutro]]} ela={[[0, [F.neutro, COLO, { gy: -0.45, np: 0.14, mc: 0.25 }]], [f + 0.6, [{ gy: -0.55, o0: 0.75, o1: 0.75 }], 0.2], [olhaVoce, [F.neutro, { gy: 0, np: 0, o0: 1.05, o1: 1.05, b0: 0.2, b1: 0.2, mc: 0.3 }], 0.2], [f2, [F.sorriso, { mc: 0.7, a0: 0.3, a1: 0.3 }], 0.35]]} />, "turma", { foco: [DX, 1, DZ], faixa: 0.5, boke: 1.9 }); };

const MESA_D: V3 = [1.42, 0.69, 0.2];
/** ela parte o biscoito, compara, e a metade maior vai para o saco */
const p05e = (c: Ctx): Saida => { const { tt } = c, q = 0.95, ab = ease("back", cl((tt - q) / 0.2)), g = ease("sm", cl((tt - 1.95) / 0.45)), guardou = tt > 2.42, pB: V3 = [mix(1.62, 1.33, g), mix(0.95, 0.94, g) + 0.1 * Math.sin(g * PI), mix(0.26, 0.16, g)], pA: V3 = [1.5 - 0.09 * ab, 0.95 - 0.12 * sm(1.7, 1.95, tt), 0.24], pb: V3 = [pB[0] - 0.09 * (1 - ab) * (1 - g), pB[1] - (guardou ? 0.12 : 0), pB[2]], cam: Cam = { p: [0.72, 1.36, -0.85], l: [1.47, 0.92, 0.42], fov: 35 };
  return naAula(c, cam, <><Dois t={tt} cam={cam.p} sem={[0, 1, 2, 3, 4, 7]} qEla={1600} qEle={300} ryEla={-2.75} ele={[[0, [F.neutro, COLO, { ny: -0.2 }]]]} wEla={{ w0: [[pA[0] - 0.03, pA[1] - 0.04, pA[2] + 0.05], 1], w1: [[pb[0] + 0.05, pB[1] - 0.03, pb[2] + 0.06], 1] }} ela={[[0, [F.neutro, { np: 0.22, gy: -0.7, h0: "pinca", h1: "pinca", mc: 0.3 }]], [q - 0.15, [F.determinado, { np: 0.2, gy: -0.7 }], 0.12], [q + 0.1, [F.sorriso, { np: 0.18, gy: -0.6, gx: 0.3 }], 0.15], [1.6, [F.sagaz, { np: 0.18, gy: -0.6, gx: -0.35 }], 0.15], [2.0, [F.sorriso, { np: 0.22, gy: -0.7, gx: 0 }], 0.2]]} />
    <Saco p={[1.33, 0.685, 0.14]} r={[0, -0.4, 0]} s={1.35} cheio={guardou ? 0.9 : 0.7} aberto={1 - sm(2.7, 2.95, tt)} /><Meio p={pA} r={[1.1, 0, -0.25 * ab - 1.57]} r2={0.062} /><Meio p={pb} r={[1.1, 0, 0.25 * ab + 1.57]} r2={guardou ? 0.0001 : 0.082} /></>, "turma", { foco: MESA_D, faixa: 0.5, boke: 1.6 }); };
/** «É para o Canudo.» O saco no peito */
const p05e2 = (c: Ctx): Saida => { const { tt } = c, f2 = em("05e", 0, 0.78) - em("05e", 0, 0.53), cam: Cam = { p: [0.2, 1.08, -0.35], l: [1.5, 0.92, 0.7], fov: 30 }, s: V3 = [1.36, 0.74 + 0.03 * sm(f2, f2 + 0.3, tt), 0.42];
  return naAula(c, cam, <><Dois t={tt} cam={cam.p} sem={[1, 6, 0, 2, 5]} qEla={1900} qEle={8} ryEla={-2.35} ele={[[0, F.neutro]]} wEla={{ w0: [[s[0] - 0.055, s[1] + 0.02, s[2] + 0.03], 1], w1: [[s[0] + 0.045, s[1] + 0.02, s[2] - 0.06], 1] }} ela={diz([[0, [F.sorriso, { h0: "aberta", h1: "aberta", gx: -0.15 }]], [0.5, [F.alegre, { fe: 0, o0: 1, o1: 1, np: -0.05 }], 0.2], [f2 - 0.1, [F.esperanca, { gx: -0.35, ny: -0.15, gy: 0.35, np: -0.1 }], 0.3], [f2 + 1.0, [F.sorriso, { gx: -0.1, ny: 0, gy: 0, np: 0.06 }], 0.3]], 0.05, 2.4)} /><Saco p={s} r={[0.1, -2.35 + PI, 0]} s={1.3} cheio={0.9} /></>, "turma", { foco: [1.5, 0.95, 0.65], faixa: 0.5, boke: 1.8 }); };
/** a boca abre; e fecha */
const p05f = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [-0.52, 1.0, -0.32 + 0.02 * tt], l: [EX + 0.02, 0.98, EZ - 0.02], fov: 28 };
  return naAula(c, cam, <Dois t={tt} cam={cam.p} sem={[1, 2, 7, 8, 3]} qEle={2000} qEla={8} ryEle={2.3} ela={[[0, F.neutro]]} ele={[[0, [F.neutro, COLO, { gx: 0.35, gy: -0.45 }]], [0.8, [F.neutro, { gx: 0.35, gy: 0.05, b0: 0.3, b1: 0.3, a0: 0.3, a1: 0.3 }], 0.2], [1.3, [{ mo: 0.34, mw: 0.42, cp: -0.06, np: -0.04 }], 0.14], [1.95, [{ mo: 0.12 }], 0.2], [2.3, [{ mo: 0, mc: 0.2, mw: 0.4, gy: -0.6, np: 0.12, cp: 0.06, a0: 0.5, a1: 0.5 }], 0.22]]} />, "turma", { foco: [EX, 1, EZ], faixa: 0.5, boke: 1.8 }); };
const OLHA_ELA = (i: number): Key[] => { const [x, z] = LUGAR(i), a = Math.atan2(DX - x, DZ - 0.4 - z), d = Math.atan2(Math.sin(a - PI), Math.cos(a - PI)); return [[0, [F.neutro, NA_MESA, { yaw: cl(d, -1.4, 1.4) * 0.45, ny: cl(d * 0.6, -0.9, 0.9), gx: cl(d * 0.6, -0.7, 0.7), gy: -0.2, a0: 0.3, a1: 0.3, mw: 0.42 }]]]; };
/** a sala inteira olha o saco; na porta, o Gil, com o casaco no braço */
const p05g = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [-1.7, 2.02, -3.6], l: [1.45, 0.8, 0.95], fov: 47 }, s: V3 = [1.38, 0.76, 0.42];
  return naAula(c, cam, <><Dois t={tt} cam={cam.p} sem={[1, 2]} qEle={900} qEla={900} ryEla={-2.35} turma={OLHA_ELA} ele={[[0, [F.neutro, COLO, { gy: -0.3, a0: 0.3, a1: 0.3 }]]]} wEla={{ w0: [[s[0] - 0.055, s[1] + 0.02, s[2] + 0.03], 1], w1: [[s[0] + 0.045, s[1] + 0.02, s[2] - 0.06], 1] }} ela={[[0, [F.sorriso, { h0: "aberta", h1: "aberta", np: 0.15, gy: -0.5 }]]]} /><Saco p={s} r={[0.1, 0.8, 0]} s={1.3} cheio={0.9} /><NaPorta t={tt} cam={cam.p} q={700} /></>, "turma", { foco: [1.6, 0.9, 0.8], faixa: 4 }, { porta: 1.6 }); };
const GP: V3 = [4.42, 0, 2.62];
const NaPorta: React.FC<{ t: number; cam: V3; q?: number; ks?: Key[] }> = ({ t, cam, q = 1500, ks = [[0, [F.neutro, { gy: -0.3, o0: 0.7, o1: 0.7, np: 0.06 }]]] }) => <><Gente t={t} cam={cam} L={[{ d: GilE, p: GP, ry: -PI / 2 - 0.35, q, a: () => ({}), w: { w0: [[GP[0] - 0.33, 0.98, GP[2] + 0.12], 1] }, ks: (u) => seq(u, [[0, [{ h0: "punho", m0: [-0.2, -0.45, 0.5], m1: [0.12, -0.9, 0.1] }, ...(ks[0][1] as PoseP[])]], ...ks.slice(1)]) }]} /><CasacoGil p={[GP[0] - 0.33, 1.05, GP[2] + 0.1]} r={[0, -PI / 2 - 0.35, 0]} s={1.45} t={t} /></>;
/** o único que quase sorri */
const p05g2 = (c: Ctx): Saida => { const cam: Cam = { p: [2.35, 1.42, 1.35], l: [4.3, 1.24, 2.55], fov: 37 }; return naAula(c, cam, <NaPorta t={c.tt} cam={cam.p} ks={[[0, [F.neutro, { gy: -0.2, gx: 0.1, o0: 0.7, o1: 0.7, np: 0.04, bags: 0.3 }]], [0.3, [{ mc: 0.42, ms: 0.35, mw: 0.44, o0: 0.6, o1: 0.6, a0: 0.4, a1: 0.4 }], 0.3]]} />, [-0.7, 0.8, -0.4], { foco: [4.3, 1.4, 2.55], faixa: 0.8, boke: 1.5 }, { porta: 1.6 }); };
/** «Nem você.» */
const p05g3 = (c: Ctx): Saida => { const cam: Cam = { p: [0.62, 1.12, -0.75], l: [-0.95, 0.88, 0.85], fov: 31 }; return naAula(c, cam, <Dois t={c.tt} cam={cam.p} sem={[1, 2, 7, 8, 3]} turma={OLHA_ELA} qEle={1500} qEla={8} ryEle={2.2} ela={[[0, F.neutro]]} ele={[[0, [F.neutro, COLO, { gy: -0.4, gx: 0.3, a0: 0.4, a1: 0.4 }]], [0.3, [F.sorriso, { mc: 0.4, mw: 0.45, gx: 0.25, gy: 0, a0: 0.5, a1: 0.5, np: -0.03 }], 0.3]]} />, "turma", { foco: [EX, 0.95, EZ], faixa: 0.7, boke: 1.5 }); };

export const CENA05: Plano13[] = cena([["05a", p05a], ["05a.2", p05a2, { em: fala("05a", 1) - 0.1 }], ["05b", p05b], ["05b.2", p05b2, { em: 1.55 }], ["05b.3", p05b3, { em: 3.0 }], ["05c", p05c, NO_LARGO as any], ["05d", p05d], ["05d.2", p05d2, { em: 2.75 }],
  ["05e", p05e], ["05e.2", p05e2, { em: em("05e", 0, 0.53) }], ["05f", p05f], ["05g", p05g], ["05g.2", p05g2, { em: 1.55 }], ["05g.3", p05g3, { em: em("05g", 0, 0.7) }]]);
void tremor;
