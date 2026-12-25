// 4 · Cidade: a lei. Colos de todo jeito, a fila da praça, «Coube.», os adultos que olham para o teto, e o professor Gil. ESBOÇO
import React from "react";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { F, M, anda, naCabeca, seq, solve } from "../v4/cena-util";
import type { Def, PoseP } from "../v4/cena-util";
import { PI, V3, add3, cl, ease, kf, mix, rnd, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { Estalo, Poeira, tremor } from "../v4/efeitos";
import type { SaidaC } from "../cidade/cena";
import { ancora } from "../cidade/mapa";
import { MOTORISTA, PADEIRO, PASSANTES, PREFEITO, VELHINHO } from "../cidade/moradores";
import { DUDA, HEROI, LIA, TEO } from "../elenco/gente";
import { PROFESSOR } from "../elenco/gil";
import { TURNO } from "../elenco/mae";
import { AvoE, GilE, Mae } from "../elenco/objetos-adultos";
import { NOIVA, PADRE, VIZINHO } from "../v4/gente-fila";
import { Sala } from "../v4/lugar-sala";
import { Fora, luzSala } from "../v4/cena09";
import { Ambiente } from "../pecas/luz";
import { CabideAula } from "../pecas/aula/detalhes";
import { RACAS } from "../pecas/cachorro/racas";
import { FatiaNova } from "../pecas/comida/bolo";
import { CopoNovo, PratoNovo } from "../pecas/comida/louca";
import { GarfoNovo } from "../pecas/comida/talher";
import { MesaCozinha } from "../pecas/cozinha/mesa";
import { ColeiraNova, GuiaNova } from "../pecas/oficio/coleira";
import { BoloPiquenique } from "../pecas/comida/feio";
import { Quase } from "./capa";
import { AGACHA, ATRAS, Aviao, CAM_FILA, Cao, CasacoGil, ComCao, EU, Escova, FELIZ, FILA_L, Fig, FormaBolo, GILP, Gente, GuiaVazia, KE, KL, LEVA, LapisP, LataLixo, MENTE, NA_MESA, NO_LARGO, Pagina, Turma, VEZ, colo, diz, em, figura, naFila, noLargo, pontaRisco, seco } from "./coisas04";
import { Bicho, Matilha } from "./coisas13";
import { Turba } from "./coisas07";
import { Plano13, TAM, cena, fala, naCozinha, naSala } from "./util";

const RC = RACAS, passo = (m: number, p = 8.5): PoseP => anda(m * p);
/** magro, para o dogue parecer maior */
const MAGRO: Def = { ...VIZINHO, id: "magro13", girth: 0.74, k: 0.66, hairC: "#6b4630", hairD: "#3f2718", top: "#7fd06a", topD: "#4f9a3f", face: { ...VIZINHO.face, stache: "#6b4630", brow: "#4a2f20" } } as Def;
export const NOIVO4: Def = { ...VIZINHO, id: "noivo13", hairC: "#4a2f22", hairD: "#2c1a12", top: "#2b2b55", topD: "#17173a", legs: "#2b2b55", paint: "liso", face: { ...VIZINHO.face, stache: undefined, wr: false, brow: "#2c1a12" } } as Def;

// ---------------- 04a · a calçada como desfile ----------------
/** a calçada da rua dele: y 0,13, z −60,2 a −61,9 */
const RY = -PI / 2 + 0.6, ZC = -61.05, YC = 0.13;
/** o dogue atravessado nos ombros, as patas penduradas */
const NosOmbros: React.FC<{ d: Def; p: V3; ry: number; s: number; t: number; T: number; cam: V3; m: number }> = ({ d, p, ry, s, t, T, cam, m }) => { const pesc = (d.foot + d.leg + d.torso) * d.k * 0.96, by = 0.02 * Math.abs(Math.sin(m * 8.5));
  return <><Gente t={t} cam={cam} L={[{ d, p, ry, q: 1000, ks: [[0, [passo(m), F.forca, { sweat: 0.6, line: 0, m0: [0.34, 0.2, 0.34], m1: [0.34, 0.2, 0.34], h0: "punho", h1: "punho", np: 0.12, gy: -0.1 }]]] }]} /><Cao p={[p[0] - 0.16 * s - 0.06, p[1] + pesc - 0.1 * s + by, p[2] - 0.17]} ry={PI / 2 - 0.12} s={s} t={T} raca={RC.preto} pose="deita" maos={[[-0.3, -0.42, 0.72], [0.34, -0.42, 0.78]]} cab={[0.05, -0.9, 0]} f={{ ...FELIZ, abre: 0.6 }} rabo={0.5} /></>; };
const p04a = (c: Ctx): SaidaC => { const { tt } = c, v = 0.72, x = (d: number): V3 => [-149.8 + d - v * tt, YC, ZC], m = v * tt, cam: Cam = { p: [-152.0 - 0.12 * tt, 1.2, -56.95], l: [-150.55 - 0.12 * tt, 0.98, ZC], fov: 37 }, P = cam.p;
  const anda1 = (k: number, cara: PoseP): Fig["ks"] => [[0, [passo(m + k), cara, LEVA]]];
  return { arte: 2, cam, foco: [-150.4, 1, ZC], faixa: 3, nos: <><NosOmbros d={MAGRO} p={x(0.1)} ry={RY} s={0.62} t={tt} T={c.t} cam={P} m={m} />
    <ComCao f={{ d: PADRE, p: x(-1.35), ry: RY, ks: anda1(0.3, { ...F.tedio, np: -0.1 }), q: 900 }} lado={-1} s={0.42} t={tt} T={c.t} cam={P} raca={RC.poodle} cao={{ cab: [-0.15, 0.3, 0] }} />
    <DoisColos p={x(1.45)} ry={RY} t={tt} T={c.t} cam={P} ks={[[0, [passo(m + 0.7), F.sorriso, { np: -0.05 }]]]} />
    <ComCao f={{ d: TEO, p: x(2.75), ry: RY, ks: anda1(1.1, F.alegre), q: 900, k: 0.5 }} lado={-1} s={0.4} t={tt} T={c.t} cam={P} raca={RC.caramelo} />
    <ComCao f={{ d: PASSANTES[2], p: x(3.95), ry: RY, ks: anda1(0.2, F.neutro), q: 800 }} s={0.5} t={tt} T={c.t} cam={P} raca={RC.lobo} lado={-1} />
    <ComCao f={{ d: PASSANTES[0], p: [-153.2 + 0.8 * tt, YC, ZC - 0.62], ry: PI / 2 - 0.3, ks: anda1(0.5, F.neutro), q: 600 }} s={0.3} t={tt} T={c.t} cam={P} raca={RC.pirata} /></> }; };
/** a mãe com um em cada braço */
const DoisColos: React.FC<{ p: V3; ry: number; t: number; T: number; cam: V3; ks: Fig["ks"]; q?: number; olha?: number }> = ({ p, ry, t, T, cam, ks, q = 1000, olha = 0 }) => { const D = PASSANTES[0], a = colo(D, p, ry, 0.27, { lado: -1 }), b = colo(D, p, ry, 0.27, { lado: 1 });
  return <><Gente t={t} cam={cam} L={[{ d: D, p, ry, ks, q, w: { w0: a.w.w1, w1: b.w.w0 } }]} /><Cao p={a.cao} ry={a.ry} s={0.27} t={T} raca={RC.pingo} pose="senta" idade={0} cab={[-0.1, 0.5 * olha, -0.1]} f={FELIZ} rabo={0.6} /><Cao p={b.cao} ry={b.ry} s={0.27} t={T} raca={RC.farofa} pose="senta" idade={0} cab={[-0.1, -0.7 * olha, 0.1]} f={{ ...FELIZ, abre: 0.6 }} rabo={0.6} /></>; };
/** as duas línguas chegam juntas; ela aperta os olhos e ri */
const p04a2 = (c: Ctx): SaidaC => { const { tt } = c, cam: Cam = { p: [-151.55, 1.38, -58.85], l: [-151.0 - 0.05 * tt, 1.2, ZC], fov: 35 }, P = cam.p, L = sm(0.9, 1.2, tt);
  return { arte: 2, cam, foco: [-151, 1.1, ZC], faixa: 1.2, boke: 1.3, nos: <><DoisColos p={[-151 - 0.05 * tt, YC, ZC]} ry={-0.2} t={tt} T={c.t} cam={P} q={1400} olha={L} ks={[[0, [F.sorriso, { cp: -0.08, gx: -0.4 }]], [1.0, [F.alegre, { nr: 0.1, np: -0.12 }], 0.18]]} />
    <ComCao f={{ d: MOTORISTA, p: [-149.0 - 0.55 * tt, YC, ZC - 0.62], ry: RY, ks: [[0, [passo(0.55 * tt), F.sorriso, LEVA]]], q: 700 }} lado={-1} s={0.46} t={tt} T={c.t} cam={P} raca={RC.sao} />
    <ComCao f={{ d: TEO, p: [-152.7 + 0.5 * tt, YC, ZC - 0.55], ry: PI / 2 - 0.4, k: 0.5, ks: [[0, [passo(0.5 * tt), F.espanto, LEVA, { mo: 0.2, gx: 0.5 }]]], q: 700 }} s={0.32} t={tt} T={c.t} cam={P} raca={RC.caramelo} /></> }; };

// ---------------- 04b · só patas e tênis ----------------
const p04b = (c: Ctx): SaidaC => { const { tt } = c, sobe = 0.4 * ease("back", cl((tt - 0.35) / 0.45)), puxa = sm(0.9, 1.15, tt), tr = 0.012 * Math.sin(tt * 34) * puxa, X = -152.0, cam: Cam = { p: [X, 0.33, -58.9], l: [X - 0.02, 0.43, -61.05], fov: 33 }, P = cam.p;
  return { arte: 2, cam, foco: [X, 0.33, -60.85], faixa: 0.9, boke: 1.6, tremor: tremor(tt, [[1.15, 0.006]]), nos: <>
    <Gente t={tt} cam={P} L={[{ d: PASSANTES[2], p: [X - 0.62, YC, -61.37], ry: 0.1, q: 900, ks: [[0, [F.sorriso, { ag: 0.4, m0: [0.0, -0.7, 0.5], m1: [0.0, -0.7, 0.5], h0: "aberta", h1: "aberta" }]], [0.35, [{ ag: 0.05, m0: [0.05, -0.45, 0.6], m1: [0.05, -0.45, 0.6] }], 0.35]] }, { d: MAGRO, p: [X + 0.78 + tr, YC, -61.45], ry: -0.1, q: 900, ks: [[0, [F.forca, { ag: 0.42, pit: 0.2, m0: [0.0, -0.75, 0.5], m1: [0.0, -0.75, 0.5], h0: "aberta", h1: "aberta" }]], [0.95, [{ ag: 0.12, pit: -0.05, p0: 0.7, p1: 0.7 }], 0.25]] }]} />
    <Cao p={[X - 0.58, YC + sobe, -60.87]} ry={-0.55} s={0.46} t={c.t} raca={RC.caramelo} pose="quatro" passo={[0.4 + 0.5 * Math.sin(tt * 7) * (sobe > 0.05 ? 1 : 0), 0.35]} f={FELIZ} rabo={0.8} />
    <Cao p={[X + 0.5, YC + 0.012 * puxa * Math.abs(Math.sin(tt * 17)), -60.85]} ry={0.75} s={0.6} t={c.t} raca={RC.sao} pose="quatro" f={{ palp: 0.4, sorri: 0.4 }} rabo={0.3} /><Poeira p={[X + 0.7, YC + 0.02, -61.0]} t={tt - 1.15} s={0.14} n={7} dir={[0, 0.1, 0.5]} /></> }; };

// ---------------- 04c · do alto, a fila dá a volta ----------------
const NFILA = 25, PM = (FILA_L - 0.6) / NFILA, ordem = ["caramelo", "pingo", "sao", "poodle", "farofa", "preto", "lobo", "pirata", "dalmata"];
/** um pedaço da fila, de perto. Dois com o cachorro no colo, um com ele no chão */
const Fila: React.FC<{ t: number; T: number; cam: V3; de: number; ate: number; q?: number }> = ({ t, T, cam, de, ate, q = 300 }) => <>{Array.from({ length: ate - de }, (_, j) => { const i = de + j, u = naFila(i * PM), d = figura(i + 3), s = 0.24 + 0.24 * rnd(i * 3 + 1), noColo = i % 3 !== 1, raca = (RC as any)[ordem[(i * 4) % 9]], cr = i % 4 ? F.neutro : F.tedio;
  return noColo ? <ComCao key={i} f={{ d, p: u.p, ry: u.ry + 0.3 * Math.sin(i * 2.3 + t * 0.4), q, seed: i + 2, lod: 1, ks: [[0, [LEVA, cr, { rol: 0.05 * Math.sin(t * 1.4 + i) }]]] } as Fig} s={s} t={t} T={T} cam={cam} raca={raca} lado={i % 2 ? 1 : -1} /> : <React.Fragment key={i}><Gente t={t} cam={cam} L={[{ d, p: u.p, ry: u.ry, q, seed: i + 2, lod: 1, ks: [[0, [cr, { np: 0.2, gy: -0.5 }]]] }]} /><Cao p={[u.p[0] + 0.42 * Math.cos(u.ry), 0, u.p[2] - 0.42 * Math.sin(u.ry)]} ry={u.ry + 0.4} s={s + 0.14} t={T} raca={raca} pose="senta" f={FELIZ} rabo={0.5} /></React.Fragment>; })}</>;
/** a mesma fila vista de longe: gente e cachorro repetidos, baratos */
const FilaLonge: React.FC<{ t: number; T: number; cam: V3; anda: number; sem: number[] }> = ({ t, T, cam, anda: an, sem }) => { const u = (i: number) => (sem.includes(i) ? null : naFila(i * PM - an)); return <><Turba n={NFILA} t={T} cam={cam} semente={5} onde={(i) => { const q = u(i); return q ? [q.p, q.ry + 0.3 * Math.sin(i * 2.3 + t * 0.4)] : null; }} />
  <Matilha t={T} cam={cam} L={Array.from({ length: NFILA }, (_, i): Bicho | null => { const q = u(i); if (!q) return null; const s = 0.26 + 0.24 * rnd(i * 3 + 1), a = q.ry, noColo = i % 3 !== 1, x = noColo ? 0.12 : 0.42, z = noColo ? 0.3 : 0.05; return { p: [q.p[0] + x * Math.cos(a) + z * Math.sin(a), noColo ? 0.36 : 0, q.p[2] - x * Math.sin(a) + z * Math.cos(a)], ry: a + (noColo ? -0.3 : 0.4), s: noColo ? s : s + 0.14, c: i * 5, pose: 2, abana: 1, seed: i }; }).filter(Boolean) as Bicho[]} /></>; };
const DE_C2 = 1.5;
const filaTroca = (c: Ctx, T4: number, cam: Cam, o: Partial<SaidaC>, q = 700): SaidaC => { const tt = T4, an = 0.45 * sm(0.4, 1.3, tt), n = 20, a = naFila(n * PM - an), b = naFila((n + 1) * PM - an), u = ease("sm", cl((tt - 2.05) / 0.85)), P = cam.p;
  const volta: V3 = [0.75 * Math.sin(u * PI) * Math.cos(a.ry), 0, -0.75 * Math.sin(u * PI) * Math.sin(a.ry)], pb: V3 = [mix(b.p[0], a.p[0], u) + volta[0], -0.09 * Math.sin(u * PI), mix(b.p[2], a.p[2], u) + volta[2]], pa: V3 = [mix(a.p[0], b.p[0], u) - 0.5 * volta[0] + 0.5, 0.045 * Math.sin(u * PI), mix(a.p[2], b.p[2], u) - 0.5 * volta[2] + 0.12]; /* +0,5: a lixeira da praça fica em cima da fila */
  return noLargo(cam, <><FilaLonge t={tt} T={c.t} cam={P} anda={an} sem={[n, n + 1]} /><Gente t={tt} cam={P} L={[{ d: GilE, p: GILP, ry: -PI / 2 + 0.3, q: 500, ks: (x) => PROFESSOR.espera(x), a: () => ({ caderno: 1, caneta: true }) }]} />
    <ComCao f={{ d: NOIVO4, p: pa, ry: a.ry + PI * 0.55 * sm(1.5, 1.8, tt), q, ks: [[0, [LEVA, F.sorriso]], [1.75, [F.sorriso, { pit: 0.28, np: 0.15 }], 0.25], [2.8, [{ pit: 0, np: 0 }], 0.3]] }} s={0.4} t={tt} T={c.t} cam={P} raca={RC.pirata} />
    <ComCao f={{ d: NOIVA, p: pb, ry: a.ry, q, ks: [[0, [LEVA, F.neutro]], [2.0, [passo(1.2 * u), LEVA, F.alegre], 0.2]] }} s={0.34} t={tt} T={c.t} cam={P} raca={RC.poodle} /></>, o); };
const p04c = (c: Ctx): SaidaC => filaTroca(c, c.tt, { p: [mix(12.2, 11.4, c.tt / 1.5), mix(8.8, 8.3, c.tt / 1.5), mix(-4.0, -3.7, c.tt / 1.5)], l: [1.1, 0, 1.0], fov: 44 }, { foco: [4, 0.5, 0], faixa: 14, sombra: { p: [1, 0, 1], r: 13 } });
/** no meio dela, o noivo deixa a noiva passar na frente */
const p04c2 = (c: Ctx): SaidaC => filaTroca(c, c.tt + DE_C2, { p: [CX2[0], 1.35, CX2[1]], l: [LX2[0], 0.72, LX2[1]], fov: 33 }, { foco: [LX2[0], 0.8, LX2[1]], faixa: 1.8, sombra: { p: [LX2[0], 0, LX2[1]], r: 6 } }, 1200);
const CX2 = [9.9, 0.75], LX2 = [6.8, -0.95];

// ---------------- 04d · três cortes no ritmo do lápis ----------------
const DONA = PASSANTES[0], SDONA = 0.42, GIL_A = () => ({ caderno: 1, caneta: true });
/** quem está na vez, com o cachorro no colo; e o Gil na frente */
const NaVez: React.FC<{ t: number; T: number; cam: V3; q?: number; cara?: any; cao?: any }> = ({ t, T, cam, q = 1000, cara = [[0, [LEVA, F.nervoso, { sweat: 0.3 }]]], cao = { cab: [0.05, 0.4, 0] } }) => <ComCao f={{ d: DONA, p: VEZ, ry: 0.85, ks: cara, q }} s={SDONA} t={t} T={T} cam={cam} raca={RC.caramelo} cao={cao} />;
/** o cachorro: nariz com nariz */
const p04d = (c: Ctx): SaidaC => { const { tt } = c, cam: Cam = { p: [-2.35, 1.22, -1.75], l: [-2.85, 1.17, -4.1], fov: 34 }, P = cam.p;
  return noLargo(cam, <><NaVez t={tt} T={c.t} cam={P} cao={{ cab: [-0.1, 0.55, 0.05], f: { ...FELIZ, abre: 0.2 + 0.5 * sm(1.0, 1.2, tt) }, rabo: 1 }} /><Gente t={tt} cam={P} L={[{ d: GilE, p: [-2.35, 0, -4.05], ry: -PI / 2 + 0.55, q: 1300, a: GIL_A, ks: [[0, [PROFESSOR.espera(0), F.tedio, { gx: -0.4, gy: -0.3 }]], [0.35, [{ pit: 0.26, np: 0.05, b0: 0.5, b1: -0.1, o0: 0.9, o1: 0.6, gy: -0.1 }], 0.4], [1.2, [{ np: -0.05, b0: 0.6, b1: 0.6, mc: 0.1 }], 0.12]] }]} /></>, { foco: [-2.9, 1.1, -4.05], faixa: 0.9, boke: 1.3 }); };
/** o colo: só braços, barriga e a pata que pende; os óculos entram pelo lado */
const p04d2 = (c: Ctx): SaidaC => { const { tt } = c, cam: Cam = { p: [-2.85, 1.0, -1.95], l: [-2.98, 0.93, -4.05], fov: 37 }, P = cam.p, e = ease("back", cl((tt - 0.05) / 0.3));
  return noLargo(cam, <><NaVez t={tt} T={c.t} cam={P} q={1200} cao={{ cab: [0, 0.2, 0], rabo: 1 }} cara={[[0, [LEVA, F.nervoso]], [0.25, [{ cp: -0.16, sh: 0.4 }], 0.15]]} /><Gente t={tt} cam={P} L={[{ d: GilE, p: [mix(-1.78, -2.22, e), 0, -3.98], ry: -PI / 2 + 0.35, q: 1200, a: () => ({}), ks: [[0, [F.desconfia, { ag: 0.95, pit: 0.62, np: -0.25, gx: -0.3, gy: -0.1, m0: M.tras, m1: M.tras }]]] }]} /></>, { foco: [-3.3, 0.75, -3.9], faixa: 0.6, boke: 1.6 }); };
/** lambe a ponta */
const p04d3 = (c: Ctx): SaidaC => { const { tt } = c, cam: Cam = { p: [-3.35, 1.52, -2.95], l: [-2.24, 1.5, -4.15], fov: 25 }, P = cam.p, L = sm(0.1, 0.25, tt), boca: V3 = [-2.39, 1.365, -4.03];
  return noLargo(cam, <><Gente t={tt} cam={P} L={[{ d: GilE, p: GILP, ry: -PI / 2 + 0.75, q: 1800, a: () => ({ caderno: 1, caneta: false }), w: { w1: [[boca[0] - 0.03, boca[1] - 0.24, boca[2] + 0.14], 1] }, ks: [[0, [F.tedio, { o0: 0.5, o1: 0.5, gy: -0.5, m1: M.boca, h1: "pinca", m0: [-0.2, -0.32, 0.6], h0: "punho" }]], [0.05, [{ mo: 0.34, mr: 0.5, li: 1, b0: 0.4, b1: 0.4 }], 0.1], [0.42, [{ mo: 0.02, li: 0, mc: 0.1 }], 0.1]] }]} /><LapisP p={[boca[0] - 0.02, boca[1] + 0.012 * L, boca[2] + 0.06]} r={[2.75, 0, 0.2]} s={1.15} /></>, { foco: boca, faixa: 0.5, boke: 1.8 }); };
/** a página: só risco */
const PG: V3 = [-2.6, 1.02, -4.02];
const p04d4 = (c: Ctx): SaidaC => { const { tt } = c, u = cl((tt - 0.05) / 0.75), t = pontaRisco(u), tr = 0.35, tip: V3 = [PG[0] + t[0], PG[1] + 0.02 + t[1] * Math.cos(tr) - t[2] * Math.sin(tr), PG[2] + t[2] * Math.cos(tr)], cam: Cam = { p: [-2.62, 1.62, -3.42], l: [PG[0] + 0.01, PG[1], PG[2] + 0.02], fov: 31 }, P = cam.p;
  return noLargo(cam, <><group position={PG} rotation={[tr, 0, 0]}><Pagina risca={u} s={1.05} /></group><LapisP p={[tip[0], tip[1] + (u >= 1 ? 0.03 : 0), tip[2]]} r={[-0.55, 0, -0.5]} s={1.05} /><Gente t={tt} cam={P} L={[{ d: GilE, p: [-2.62, 0, -4.68], ry: 0, q: 1100, a: () => ({}), w: { w0: [[PG[0] - 0.19, PG[1] - 0.1, PG[2] - 0.02], 1], w1: [[tip[0] + 0.1, tip[1] + 0.09, tip[2] - 0.17], 1] }, ks: [[0, [F.tedio, { np: 0.4, gy: -0.8, h0: "punho", h1: "pinca", m0: [0, -0.4, 0.6], m1: [0, -0.4, 0.6] }]]] }]} /></>, { foco: [tip[0], tip[1], tip[2]], faixa: 0.25, boke: 1.6 }); };
/** «Coube.» · a dona solta o ar; o próximo já vem */
const p04d5 = (c: Ctx): SaidaC => { const { tt } = c, cam: Cam = { p: [-3.05, 1.3, -0.9], l: [-3.2, 1.0, -4.1], fov: 33 }, P = cam.p;
  return noLargo(cam, <><NaVez t={tt} T={c.t} cam={P} cara={[[0, [LEVA, F.nervoso, { sweat: 0.5, sh: 0.5, gx: 0.4 }]], [0.42, [F.alegre, { sh: -0.2, sweat: 0, cp: 0.05 }], 0.16]]} cao={(u: number) => ({ cab: [0, u > 0.45 ? -0.3 : 0.4, 0], f: { ...FELIZ, abre: u > 0.45 ? 0.7 : 0.2 } })} />
    <Gente t={tt} cam={P} L={[{ d: GilE, p: GILP, ry: -PI / 2 + 0.6, q: 1100, a: GIL_A, ks: diz([[0, [PROFESSOR.espera(0), F.tedio, { gy: -0.5, np: 0.2 }]], [0.02, [{ gy: 0, np: 0, b0: 0.2, b1: 0.2 }], 0.12], [0.6, [{ gy: -0.5, np: 0.25 }], 0.15]], 0.05, 0.42) }]} />
    <ComCao f={{ d: MAGRO, p: [-4.95, 0, -4.05], ry: 0.8, q: 800, ks: [[0, [LEVA, F.neutro]], [0.5, [F.esperanca, { np: -0.1 }], 0.2]] }} s={0.5} t={tt} T={c.t} cam={P} raca={RC.preto} lado={-1} /></>, { foco: [-3, 1.1, -4.1], faixa: 1.4 }); };

// ---------------- 04e · «E quando não cabe?» ----------------
/** a coleira vazia passa por ele, arrastando */
const p04e = (c: Ctx): SaidaC => { const { tt } = c, x = -4.0 - 0.8 * tt, zm = -2.75, m = 0.8 * tt, cam: Cam = { p: [-4.0, 1.02, -0.25], l: [-4.75, 0.78, -4.05], fov: 37 }, P = cam.p, mao: V3 = [x - 0.02, 0.5, zm + 0.16], fim: V3 = [x + 0.95, 0.03, zm + 0.12 + 0.05 * Math.sin(tt * 5)];
  return noLargo(cam, <><Gente t={tt} cam={P} L={[{ d: PASSANTES[4] ?? PASSANTES[2], p: [x, 0, zm], ry: -PI / 2 + 0.55, q: 1200, w: { w1: [mao, 1] }, ks: [[0, [passo(m, 7), F.murcha, { np: 0.35, gy: -0.6, cp: 0.22, tears: 0.3, m0: [0.1, -0.9, 0.1], h1: "punho" }]]] }]} /><GuiaVazia a={mao} b={fim} />
    <ComCao f={{ d: HEROI, p: EU, ry: 0.45, k: KE, q: 1200, ks: diz([[0, [LEVA, F.neutro, { gx: 0.6, ny: 0.4 }]], [0.6, [F.neutro, { gx: 0, gy: -0.5, ny: 0, a0: 0.3, a1: 0.3 }], 0.5], [1.25, [{ gx: -0.8, ny: -0.5, gy: 0.4, np: -0.2, a0: 0.5, a1: 0.5 }], 0.25]], 1.3, 2.3) }} s={TAM(30)} t={tt} T={c.t} cam={P} cao={(u) => ({ idade: 0, cab: [0.1, mix(0.7, -0.6, cl(u / 2)), 0.1], f: { gx: mix(0.5, -0.5, cl(u / 2)), sorri: 0.2, baixo: 0.2 } })} />
    <Gente t={tt} cam={P} L={[{ d: Mae, p: [-5.72, 0, -4.25], ry: 0.5, q: 1000, ks: [[0, [F.neutro, { gx: 0.5, gy: -0.3, m0: [0.1, -0.85, 0.2] }]], [1.5, [F.neutro, { gx: 0.5, gy: -0.6, ny: 0.35, o0: 0.7, o1: 0.7 }], 0.25]] }]} /></>, { foco: [-4.6, 0.8, -4.0], faixa: 1.8 }); };
const COZ = { semFrente: true, luz: 0.7 };
/** a cozinha: ela enxuga um copo, responde depressa, e olha para o teto */
const cozMae = (c: Ctx, cam: Cam, de: number): Saida => { const u = c.tt + de, sobe = em("04e", 1, 0.7) - em("04e", 1, 0) + 0.05, esf = 0.03 * Math.sin(u * 9) * (1 - sm(sobe - 0.4, sobe, u)), bx = 0.32 * sm(sobe - 0.25, sobe + 0.1, u), MP: V3 = [0.52, 0, 1.78], ry = -0.5;
  return naCozinha(c, cam, <><MesaCozinha t={c.t} /><Gente t={c.tt} cam={cam.p} L={[{ d: Mae, p: MP, ry, q: 1500, w: { w0: [[0.36, 1.0 + esf - bx, 2.16 - 0.3 * bx], 1], w1: [[0.5 + esf, 1.02, 2.12], 1 - sm(sobe - 0.1, sobe + 0.25, u)] }, ks: (x) => diz([[0, [F.neutro, { gy: -0.5, np: 0.15, bags: 0.4, m0: [0, -0.4, 0.55], h0: "aberta", h1: "aberta", m1: [0, -0.4, 0.55] }]], [0.12, [F.neutro, { gx: -0.2, gy: -0.1, b0: 0.5, b1: 0.5, mc: 0.4, bags: 0.4 }], 0.12], [1.7, [F.sorriso, { mc: 0.5, gx: 0.5, gy: 0.1, bags: 0.4 }], 0.12], [sobe, [MENTE, { bags: 0.4 }], 0.35]], 0.1, 1.6)(x + de) }]} /><CopoNovo p={[0.43, 0.9 + 0.5 * esf - bx, 2.2 - 0.3 * bx]} r={[0.25, 0, 0.12]} s={1.5} cheio={0} />
    <ComCao f={{ d: HEROI, p: [-0.5, 0, 1.95], ry: 0.75, k: KE, q: 1100, ks: (x) => seq(x + de, [[0, [LEVA, F.neutro, { np: -0.25, gx: 0.4, gy: 0.5 }]], [sobe + 0.35, [{ np: -0.45, gx: 0.1, gy: 0.9 }], 0.3], [sobe + 1.0, [F.desconfia, { np: -0.2, gx: 0.5, gy: 0.4 }], 0.25]]) }} s={TAM(30)} t={c.tt} T={c.t} cam={cam.p} cao={(x) => ({ idade: 0, cab: [x + de > sobe + 0.5 ? -0.35 : 0, 0.4, 0.1], f: { gx: 0.4, gy: 0.4, sorri: 0.6 } })} /></>, { dia: 0.9, coz: COZ, foco: [0.3, 1.1, 1.8], faixa: 1.4 }); };
const p04e2 = (c: Ctx): Saida => cozMae(c, { p: [-0.1, 1.08, 4.25], l: [0.05, 0.92, 1.85], fov: 33 }, 0);
const DE3 = em("04e", 1, 0.66) - em("04e", 1, 0);
const p04e3 = (c: Ctx): Saida => cozMae(c, { p: [-0.12, 0.86, 3.25], l: [0.44, 1.32, 1.8], fov: 27 }, DE3);

// ---------------- 04f · o padeiro ----------------
/** o zero é a marca dele na calçada da padaria; a loja fica para +x */
const PAD = ancora([-95.6, 0.03, 20.6], 0), NA_PAD = { cidade: true, hora: 8.3, lugar: PAD, semGente: ["mercado"], sem: ["transito", "passeio"] };
const UP1 = em("04f", 0, 0.62), RP = -2.25, BANDEJA: V3 = [-0.24, 0.8, -0.2];
const oPadeiro = (tt: number, T: number, cam: V3, ks: any, menino: any, q = 1400) => <><Gente t={tt} cam={cam} L={[{ d: PADEIRO, p: [0, 0, 0], ry: RP, q, ks }]} /><ColeiraNova cor="#7a86c9" p={[-0.33, 0.52, -0.12]} r={[PI / 2 - 0.35, 0.2, 0.25]} raio={0.075} larg={0.03} />
  <ComCao f={{ d: HEROI, p: [0.3, 0, -0.86], ry: -1.15, k: KE, q: 1200, ks: menino }} s={TAM(30)} t={tt} T={T} cam={cam} lado={-1} cao={(u) => ({ idade: 0, cab: [-0.2, 0.3 * Math.sin(u), 0.05], f: { ...FELIZ, abre: 0.3, gy: 0.4 } })} /></>;
const p04f = (c: Ctx): SaidaC => { const { tt } = c, up = em("04f", 0, 0.8), cam: Cam = { p: [-2.95 + 0.05 * tt, 1.12, -2.55], l: [-0.35, 0.95, -0.25], fov: 32 }, P = cam.p;
  return { arte: 2, cam, foco: [-0.4, 1, -0.3], faixa: 1.2, boke: 1.2, nos: oPadeiro(tt, c.t, P, diz([[0, [F.sorriso, { gx: 0.35, gy: -0.45, np: 0.15, ny: 0.2, m0: [0.55, -0.1, 0.6], m1: [0.55, -0.1, 0.6], h0: "aberta", h1: "aberta" }]], [1.4, [F.alegre, { o0: 0.8, o1: 0.8, fe: 0, m0: [0.3, -0.05, 0.6], m1: [0.95, 0.1, 0.35], cp: -0.12 }], 0.3], [up - 0.6, [F.sorriso, { m0: [0.2, -0.8, 0.25], gx: 0.35, gy: -0.45 }], 0.25], [up, [MENTE], 0.35]], 0.1, up - 0.3), [[0, [LEVA, F.neutro, { np: -0.28, gy: 0.6, gx: -0.4, ny: -0.35 }]], [2.0, [F.espanto, { mo: 0.15, np: -0.28, gy: 0.6, gx: -0.4 }], 0.2]]) }; };
/** a frase do teto, de perto: o rosto, a mão na nuca, e no bolso do avental uma coleirinha velha */
const p04f1 = (c: Ctx): SaidaC => { const { tt } = c, vai = em("04f", 0, 0.8) - UP1, cam: Cam = { p: [-1.75, 1.12, -1.5], l: [-0.05, 1.06, -0.12], fov: 36 };
  return { arte: 2, cam, foco: [-0.2, 1.1, -0.2], faixa: 0.8, boke: 1.6, nos: oPadeiro(tt, c.t, cam.p, diz([[0, [F.sorriso, { gx: 0.35, gy: -0.45, np: 0.1, m0: [0.2, -0.8, 0.25], m1: [0.75, 0.0, 0.5], h1: "aberta" }]], [vai, [MENTE], 0.35]], 0, vai - 0.1), [[0, [LEVA, F.neutro, { np: -0.28, gy: 0.6, gx: -0.4 }]]], 1700) }; };
/** o que ele olha: céu, e um avião bem longe */
const p04f2 = (c: Ctx): SaidaC => { const { tt } = c, cam: Cam = { p: [-0.2, 1.3, -0.4], l: [-3.6, 10, 5.6], fov: 40 }; return { arte: 2, cam, foco: 40, faixa: 60, nos: <Aviao t={c.t} p={[-17.0 - 5.4 * tt, 62 + 0.5 * tt, 26 + 2.6 * tt]} ry={PI + 0.45} rz={0.07} s={3.2} /> }; };
/** ele continua olhando. O menino confere: em cima dele não tem nada */
const p04f3 = (c: Ctx): SaidaC => { const { tt } = c, cam: Cam = { p: [-1.75, 0.32, -3.5], l: [-0.35, 1.5, -0.1], fov: 44 }, P = cam.p;
  return { arte: 2, cam, foco: [-0.4, 1, -0.3], faixa: 3, nos: oPadeiro(tt, c.t, P, [[0, [MENTE]], [1.5, [{ gx: 0.8 }], 0.1], [1.78, [{ gx: 0.12 }], 0.1]], [[0, [LEVA, F.neutro, { np: -0.28, gy: 0.6 }]], [0.75, [{ np: -0.5, gy: 0.95, ny: 0 }], 0.35], [1.55, [F.desconfia, { np: -0.2, gy: 0.5, gx: -0.4, ny: -0.3 }], 0.2]], 1000) }; };

// ---------------- 04g · cinco adultos, o mesmo compasso ----------------
const BATE = 0.53, HA = 0.1;
/** o mesmo enquadramento em volta de quem está em `p`, virado para `ry`; `h` = altura da cabeça */
const busto = (p: V3, ry: number, h: number): Cam => ({ p: [p[0] + 1.75 * Math.sin(ry + 0.18), p[1] + h - 0.2, p[2] + 1.75 * Math.cos(ry + 0.18)], l: [p[0], p[1] + h + 0.02, p[2]], fov: 33 });
const GESTO: Fig["ks"] = [[0, [F.neutro, { gy: -0.1 }]], [HA, [MENTE], 0.18]];
const adulto5 = (d: any, p: V3, ry: number, h: number, c: Ctx) => { const cam = busto(p, ry, h); return { cam, nos: <Gente t={c.tt} cam={cam.p} L={[{ d, p, ry, ks: GESTO, q: 1500 }]} />, foco: [p[0], p[1] + h, p[2]] as V3, faixa: 0.8, boke: 1.6 }; };
const p04g = (c: Ctx): SaidaC => ({ arte: 2, ...adulto5(PADEIRO, [0, 0, 0], RP, 1.31, c) });
const p04g2 = (c: Ctx): Saida => { const a = adulto5(Mae, [0.3, 0, 1.6], 0, 1.43, c); return naCozinha(c, a.cam, <><MesaCozinha t={c.t} />{a.nos}</>, { dia: 0.9, coz: COZ, foco: a.foco, faixa: a.faixa, boke: a.boke }); };
const p04g3 = (c: Ctx): SaidaC => noLargo(busto([-5, 0, -4.6], 0.15, 1.32), adulto5(PREFEITO, [-5, 0, -4.6], 0.15, 1.32, c).nos, { foco: [-5, 1.32, -4.6], faixa: 0.8, boke: 1.6 });
const p04g4 = (c: Ctx): Saida => { const a = adulto5(AvoE, [-0.1, 0, -0.55], 0.1, 0.97, c); return naSala(c, a.cam, a.nos, { dia: true, foco: a.foco, faixa: a.faixa, boke: a.boke }); };
const p04g5 = (c: Ctx): SaidaC => ({ arte: 2, ...adulto5(MOTORISTA, [-150.4, 0, -57.3], 0.1, 1.32, c) });

// ---------------- 04h · madrugada ----------------
/** ele na frente, com o passo de sempre; atrás, um cachorro do tamanho de uma casa. Só ele não olha para cima */
const p04h = (c: Ctx): SaidaC => { const { tt } = c, v = 0.95, x = -137 + v * tt, S4 = 3.1, m = v * tt, cao: V3 = [x - 7.4, 0, -3.1], fase = m * 1.55, cam: Cam = { p: [-129.9 + 0.35 * tt, 0.62, 3.3], l: [-138.4 + 0.7 * tt, 1.95, -2.9], fov: 42 }, P = cam.p, mao: V3 = [x - 0.24, 0.92, -2.7], pesc: V3 = [cao[0] + 0.66 * S4, 0.78 * S4, cao[2] + 0.1];
  return { arte: 2, cam, foco: [x, 1.2, -2.8], faixa: 6, acesa: 0.25, exp: 1.15, molha: 0.5, nos: <><Gente t={tt} cam={P} L={[{ d: GilE, p: [x, 0, -2.8], ry: PI / 2 - 0.12, q: 1300, a: () => ({}), w: { w0: [mao, 1] }, ks: [[0, [PROFESSOR.anda(m * PROFESSOR.passo), F.tedio, { gy: -0.05, np: 0.02, h0: "punho", ny: -1.05 * sm(1.0, 1.4, tt) * (1 - sm(2.5, 2.9, tt)), gx: -0.8 * sm(1.0, 1.4, tt) * (1 - sm(2.5, 2.9, tt)) /* confere quem vem na ponta da guia */ }]]] }]} />
    {/* a escala fica no grupo: o pelo é contado como o de um cachorro comum (com s 3,1 a foto passava do limite) */}<group position={cao} scale={S4}><Cao ry={PI / 2 - 0.06} t={c.t} raca={RC.sao} pose="quatro" passo={[fase, 0.55]} cab={[0.35, 0.05, 0.04 * Math.sin(fase)]} f={{ gy: -0.5, palp: 0.25, sorri: 0.2 }} rabo={0.25} /></group><GuiaNova a={mao} b={pesc} folga={0.16} d={0.05} /></> } as SaidaC; };

// ---------------- 04i · o casaco ----------------
const GANCHO: V3 = [4.78, 1.62, 1.05];
const naAula = (c: Ctx, cam: Cam, nos: React.ReactNode, de: V3 | "frente" | "turma", o: Partial<Saida> = {}): Saida => ({ arte: 2, vin: 0.2, ao: 0.25, cam, luz: <>{luzSala(cam.l, 6, de)}<Ambiente a="manha" /></>, nos: <><Sala t={c.t} fora={<Fora t={c.t} />} />{nos}</>, ...o } as Saida);
/** escova: o pelo sai em nuvem, rodeia, e volta para o casaco */
const p04i = (c: Ctx): Saida => { const { tt } = c, sai = kf(tt, [[0, 0], [0.7, 0], [1.15, 1], [2.0, 0.1], [2.25, 0]]), esc = ease("sm", cl((tt - 0.5) / 0.5)) - ease("sm", cl((tt - 1.25) / 0.35)), y = mix(1.5, 0.98, esc), cam: Cam = { p: [2.55, 1.3, 0.55], l: [4.55, 1.16, 1.3], fov: 35 }, P = cam.p, mao: V3 = [4.46, y, 1.16];
  return naAula(c, cam, <><CabideAula p={[4.93, 1.66, 1.05]} r={[0, -PI / 2, 0]} n={3} vazio /><CasacoGil p={GANCHO} r={[0, -PI / 2, 0]} t={tt} sai={sai} /><Escova p={[4.5, y, 1.14]} r={[0, -PI / 2, -PI / 2]} /><Gente t={tt} cam={P} L={[{ d: GilE, p: [4.22, 0, 1.98], ry: 2.65, q: 1400, a: () => ({}), w: { w0: [mao, 1] }, ks: [[0, [F.tedio, { gx: -0.2, gy: -0.3, np: 0.12, h0: "punho", m1: [0.1, -0.85, 0.1] }]], [2.15, [F.tedio, { o0: 0.25, o1: 0.25, mc: -0.3, sh: -0.2 }], 0.2], [2.6, [{ o0: 0.5, o1: 0.5, gx: 0.2 }], 0.2]] }]} /></>, [-0.6, 0.8, 0.5], { foco: [4.5, 1.2, 1.2], faixa: 0.9, boke: 1.4 }); };
/** a turma inteira viu; quando ele se vira, ninguém viu nada */
const p04i2 = (c: Ctx): Saida => { const { tt } = c, vira = 0.62, cam: Cam = { p: [3.4, 2.25, -2.9], l: [-1.0, 0.62, 0.7], fov: 38 };
  return naAula(c, cam, <Turma t={tt} cam={cam.p} sem={[4]} ks={(i) => [[0, [F.espanto, NA_MESA, { mo: 0.12, ny: -0.85, gx: -0.6, gy: 0.1, np: -0.05 }]], [vira + 0.05 * rnd(i), [F.neutro, { ny: 0, gx: 0, gy: -0.5, np: 0.3, mw: 0.4, mc: i % 3 ? 0 : 0.3 }], 0.14], [vira + 0.55 + 0.1 * rnd(i * 3), [{ gx: i % 2 ? -0.85 : -0.7, ny: -0.3 }], 0.1]]} />, "turma", { foco: [-1, 0.8, 0.4], faixa: 5 }); };

// ---------------- 04j · o bolo ----------------
const VO_P: V3 = [-0.4, -0.27, -0.82], TP = 0.52, FAT: V3 = [-0.4, TP + 0.02, -0.4];
const mesaBolo = (c: Ctx, cam: Cam, u: number, o: any = {}): Saida => { const leva = kf(u, [[0, 0], [0.25, 0], [0.6, 1], [0.95, 1], [1.3, 0]]), pousa = em("04j", 0, 0.98), abre = em("04j", 1, 0.62), gar: V3 = [mix(-0.2, -0.25, leva), mix(TP + 0.05, 0.99, leva), mix(-0.36, -0.36, leva)], garf = u < pousa ? gar : ([-0.18, TP + 0.012, -0.36] as V3);
  return naCozinha(c, cam, <><MesaCozinha t={c.t} semPao /><PratoNovo p={[FAT[0], TP, FAT[2]]} s={1.1} /><FatiaNova p={FAT} vela={false} s={1.05} /><BoloPiquenique p={[0.16, TP, -0.02]} s={1.05} /><GarfoNovo p={garf} r={u < pousa ? [0.5 + 0.9 * leva, 0.5, 0] : [0, 0.6, 0]} />
    <Gente t={c.tt} cam={cam.p} L={[{ d: GilE, p: VO_P, ry: 0.12, q: 1500, a: () => ({}), w: { w1: [[garf[0], garf[1] - 0.03, garf[2] - 0.08], u < pousa + 0.15 ? 1 : 0.0], w0: [[-0.62, TP + 0.05, -0.42], 1], wf0: [[-0.5, 0.09, -0.42], 1], wf1: [[-0.28, 0.09, -0.42], 1] }, ks: (x) => { const y = x + (u - c.tt); return seq(y, [[0, [F.tedio, { np: 0.12, gy: -0.6, h0: "solta", h1: "pinca", m1: [0.1, -0.5, 0.4] }]], [0.5, [{ mo: 0.4, np: 0.05 }], 0.12], [0.75, [{ mo: 0, mc: 0, mw: 0.42 }], 0.1], [1.35, [{ mv: 0.35, b0: 0.2, b1: -0.3 }], 0.2], [pousa, [F.tedio, { gy: -0.3, mv: 0, np: 0.05 }], 0.15], [pousa + 0.7, [{ ny: 0.5, gx: 0.6, gy: -0.1, o0: 0.65, o1: 0.65 }], 0.3], [abre, [{ b0: 0.25, b1: 0.25, sh: 0.25, cp: -0.05 }], 0.2], [abre + 0.5, [{ mo: 0.42, mr: 0.4 }], 0.1]]); } },
      { d: AvoE, p: [0.62, 0, -0.72], ry: -0.75, q: 1300, ks: (x) => { const y = x + (u - c.tt); return seq(y, [[0, [F.esperanca, { np: 0.05, gx: -0.5, m0: M.peito, m1: M.peito, h0: "aberta", h1: "aberta" }]], [pousa + 0.15, [F.alegre, { pit: 0.18, np: 0, m0: M.queixo, m1: M.peito, fe: 0, o0: 1.1, o1: 1.1, mo: 0.1 }], 0.2], [abre + 0.2, [F.esperanca, { pit: 0.28, sh: 0.4 }], 0.3]]); } },
      { d: LIA, p: [1.12, 0.28, 0.1], ry: -PI / 2 + 0.3, k: KL, q: 900, w: { wf0: [[0.86, 0.28, -0.0], 1], wf1: [[0.86, 0.28, 0.2], 1] }, ks: (x) => seq(x + (u - c.tt), [[0, [F.neutro, { gx: -0.5, ...both([0, -0.5, 0.6]) }]], [pousa + 0.3, [F.espanto, { mo: 0.05, gx: -0.6 }], 0.15], [abre + 0.1, [{ sh: 0.8, np: 0.2, o0: 0.7, o1: 0.7, mw: 0.7, mc: -0.3 }], 0.2]]) }]} /></>, { dia: 0.8, coz: { ...COZ, luz: 0.8 }, ...o }); };
const p04j = (c: Ctx): Saida => mesaBolo(c, { p: [-0.12, 1.0, 1.1], l: [-0.4, 0.97, -0.75], fov: 34 }, c.tt, { foco: [-0.4, 1.05, -0.7], faixa: 0.6, boke: 1.5 });
const DEJ = em("04j", 1) - 0.1;
const p04j2 = (c: Ctx): Saida => mesaBolo(c, { p: [0.05, 1.12, 2.35 - 0.06 * c.tt], l: [0.12, 0.8, -0.6], fov: 35 }, c.tt + DEJ, { foco: [0.1, 0.9, -0.6], faixa: 1.6 });
/** a forma, no lixo; e a tampa */
const p04j3 = (c: Ctx): Saida => { const { tt } = c, bate = em("04j", 2, 0.72) - (em("04j", 2) - 0.12), ab = tt < bate ? 1 - 0.12 * sm(bate - 0.5, bate - 0.15, tt) * -1 : Math.max(0, 0.16 * Math.exp(-(tt - bate) * 9) * Math.abs(Math.sin((tt - bate) * 26))), f = tt < bate ? 1 - sm(bate - 0.09, bate, tt) : 0, cam: Cam = { p: [0.42, 1.0, 3.35], l: [-0.1, 0.66, 1.7], fov: 37 }, aberta = Math.max(f * Math.min(1.1, ab), tt < bate ? 0 : ab), tampa: V3 = [0.04, 0.47 + 0.4 * Math.sin(Math.min(1.5, 1.75 * aberta)), 1.62 + 0.34 * Math.cos(1.75 * aberta)];
  return naCozinha(c, cam, <><MesaCozinha t={c.t} /><LataLixo p={[0, 0, 1.82]} aberta={aberta}><FormaBolo p={[0.02, 0.36, 0.05]} r={[0.95, 0.3, 0.35]} /></LataLixo>
    <Gente t={tt} cam={cam.p} L={[{ d: AvoE, p: [-0.42, 0, 1.55], ry: 0.6, q: 1400, w: { w1: [tampa, tt < bate + 0.35 ? 1 : 0] }, ks: [[0, [F.tedio, { np: 0.3, gy: -0.7, gx: 0.3, mc: -0.4, m0: M.quadril, h0: "punho", h1: "aberta" }]], [bate - 0.45, [F.bravo, { np: 0.25, gy: -0.6, line: 0, sh: 0.4 }], 0.2], [bate + 0.2, [F.tedio, { ny: 0.3, gx: 0.2, gy: 0.2, np: -0.12, mc: -0.5, sh: 0, m1: M.quadril, h1: "punho" }], 0.25]] }]} /><Poeira p={[0, 0.5, 1.95]} t={tt - bate} s={0.13} n={8} /><Estalo p={[0.16, 0.52, 2.05]} t={tt - bate} s={0.22} cam={cam.p} /></>, { dia: 0.7, coz: COZ, foco: [0, 0.6, 1.85], faixa: 1, tremor: tremor(tt, [[bate, 0.022]]) }); };

const RUA4 = { cidade: true, hora: 8.2, semGente: ["casa"], sem: ["transito", "passeio"] };
export const CENA04: Plano13[] = cena([["04a", p04a, RUA4], ["04a.2", p04a2, { ...RUA4, em: 2.55 }], ["04b", p04b, RUA4], ["04c", p04c, NO_LARGO as any], ["04c.2", p04c2, { ...(NO_LARGO as any), em: DE_C2 }],
  ["04d", p04d, NO_LARGO as any], ["04d.2", p04d2, { ...(NO_LARGO as any), em: em("04d", 0, 0.45) }], ["04d.3", p04d3, { ...(NO_LARGO as any), em: em("04d", 0, 0.655) }], ["04d.4", p04d4, { ...(NO_LARGO as any), em: em("04d", 0, 0.8) }], ["04d.5", p04d5, { ...(NO_LARGO as any), em: fala("04d", 1) - 0.06 }],
  ["04e", p04e, NO_LARGO as any], ["04e.2", p04e2, { em: fala("04e", 1) - 0.1 }], ["04e.3", p04e3, { em: fala("04e", 1) + DE3 - 0.1 }],
  ["04f", p04f, NA_PAD], ["04f.1", p04f1, { ...NA_PAD, em: UP1 }], ["04f.2", p04f2, { ...NA_PAD, em: em("04f", 0, 0.98) - 0.35 }], ["04f.3", p04f3, { ...NA_PAD, em: fala("04f", 1) + 0.15 }],
  ["04g", p04g, NA_PAD], ["04g.2", p04g2, { em: BATE }], ["04g.3", p04g3, { ...(NO_LARGO as any), em: 2 * BATE }], ["04g.4", p04g4, { em: 3 * BATE }], ["04g.5", p04g5, { ...RUA4, em: 4 * BATE }],
  ["04h", p04h, { cidade: true, hora: 5.65, sem: ["transito", "passeio"], semGente: ["avenida"] }], ["04i", p04i], ["04i.2", p04i2, { em: fala("04i", 1) - 0.15 }],
  ["04j", p04j], ["04j.2", p04j2, { em: DEJ }], ["04j.3", p04j3, { em: em("04j", 2) - 0.12 }]]);
void Vivo; void P0; void add3; void naCabeca; void solve; void DUDA; void TURNO; void ATRAS; void CAM_FILA; void Quase; void VELHINHO; void AGACHA; void seco; void BANDEJA;
