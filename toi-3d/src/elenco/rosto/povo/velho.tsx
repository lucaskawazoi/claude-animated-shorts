// O VELHO · é o herói, setenta anos depois. O olho de pálpebra reta, a sobrancelha da direita sempre mais alta, a boca e o riso que começa por um lado só são os do herói A (`rosto/heroi.tsx`); o tempo veio de Dorival Caymmi (a calma, a pálpebra que desce sem pressa) e Lima Duarte (as linhas de quem riu muito).
// Nenhum dos dois é ele. Quem põe o menino do lado vê: o olho verde de gato é o mesmo, agora guardado dentro de uma pálpebra pesada; o curativo continua na mesma bochecha.
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { V3, cl, mix, sm } from "../../../v4/num";
import { TM, fioLiso, useTubo } from "../../../v4/malha";
import { Forma, Nariz, Orelhas, cabeca, desvio, dirc, peleDe } from "../volume";
import { CabeloHeroi } from "../heroi";
import { careta } from "../../../v4/careta";
import { Cara, Rosto, arregala, cara, pesos, proprio, vai } from "../traco";

// ---------------- pelo em volume: um fio grosso que assenta na pele, no mesmo lugar em que o desenho do rosto cairia ----------------
/** `cam(q)`, da raiz (0) à ponta (1): [ângulo, altura no desenho (+ = baixo), quanto sai da pele]. `ini`/`fim` = grossura nas pontas; `pico` = onde é mais cheio */
export type FioP = { cam: (q: number) => V3; w: number; th: number; ini?: number; pico?: number; fim?: number; cor?: string; /** pontos do caminho (caracol pede mais) */ n?: number };
const  el = (y: number) => Math.asin(cl(-y / 0.507, -1, 1));
const Fio: React.FC<{ m: FioP; pele: ReturnType<typeof peleDe>; p: Pose; cor: string; ol: number; anda: (a: number) => number }> = ({ m, pele, p, cor, ol, anda }) => { const NF = m.n ?? 16, tb = useTubo(NF, 14), pico = m.pico ?? 0.4, ini = m.ini ?? 0.6, fim = m.fim ?? 0, a0 = m.cam(0);
  return <TM geo={tb.set(Array.from({ length: NF }, (_, i) => { const [a, y, f] = m.cam(i / (NF - 1)); return pele(anda(a), el(y), f, p); }), (u) => { const f = u < pico ? mix(ini, 1, Math.sin(((u / pico) * Math.PI) / 2)) : mix(fim, 1, Math.max(0, Math.cos((((u - pico) / (1 - pico)) * Math.PI) / 2)) ** 0.8); return [Math.max(0.003, m.w * 0.5 * f), Math.max(0.003, m.th * 0.5 * (0.35 + 0.65 * f))]; }, dirc(anda(a0[0]), el(a0[1])))} c={m.cor ?? cor} mat={fioLiso(m.cor ?? cor)} ol={ol} pz={0} />; };
/** os fios de cada lado, espelhados: `fios(lado)`, −1 = esquerda da tela. `anda` = quanto acompanham o rosto quando ele vira (1 = como o olho); `some` = o do lado de lá sai de cena no perfil */
export const Fios: React.FC<{ forma: Forma; p: Pose; az: number; cor: string; ol?: number; perfil?: number; anda?: number; some?: boolean; fios: (lado: number) => FioP[] }> = ({ forma, p, az, cor, ol = 0.55, perfil = 0.38, anda = 0.55, some, fios }) => { const pele = peleDe(forma), ds = desvio(az, perfil), aa = Math.abs(az), ca = Math.sign(az), sai = some && !!careta(p); /* na careta a sobrancelha vem desenhada */
  return (<>{[-1, 1].map((s) => (sai || (some && aa > 1.1 && aa < 2.2 && s !== ca) ? null : <React.Fragment key={s}>{fios(s).map((m, j) => <Fio key={j} m={m} pele={pele} p={p} cor={cor} ol={ol} anda={(a) => s * a + ds * (some || s === ca ? anda : anda * 0.3)} />)}</React.Fragment>))}</>); };

/** embaixo do queixo todas as voltas chegam na mesma altura: sem furo no polo */
export const polo = (f: Forma): Forma => (x, y, z, p, o) => { f(x, y, z, p, o); if (y < -0.985) { const u = [0, 0, 0]; f(0, -1, 1e-6, p, u); o[1] = mix(o[1], u[1], sm(-0.985, -0.9995, y)); } };
const forma = polo(cabeca({ l: 1, cima: 1, baixo: 0.99, z: 1, boch: [0.046, -0.64, 0.36], queixo: [0.014, -1.02, 0.3], papo: 0.022, temp: 0.008, abre: 0.04 }));
/** a sobrancelha do menino: comprimento, arco e grossura de `drawFace`, agora em pelo branco */
const SB = { l: 0.18, y: -0.172, arco: 0.02, th: 0.33, w: 0.056, fora: 0.022, cai: -0.06, mov: 0.5 }, SBD = { ...SB, y: -0.204, arco: 0.04 };
export const ROSTO: Rosto = {
  // o olho do herói A (`rosto/heroi.tsx`), número por número, com a pele do tempo caída por cima
  olho: { th: 0.315, y: 0.02, w: 0.104, h: 0.046, ci: -0.04, co: -0.066, pico: 0.1, cheio: 0.75, fundo: 3.1, fcheio: 0.85, irx: 0.08, iry: 0.118, iy: 0.018, cor: "#1f9c8c", lc: 0.034, lb: 0.011, reta: 1, limpo: true, capuz: 0.3, vinco: [0.03, 0.0095], saco: [0.03, 0.0085, 0.6], feliz: [2.3, 0] },
  sobr: { l: 0, g: [0, 0, 0], arco: 0, pico: 0.5, y: 0, cor: "#fff" },
  fio: { l: 0.18, g: [0.044, 0.05, 0.02], arco: 0.03, pico: 0.4, y: -0.176, x: 0.006, cai: -0.02, cor: "#e6deea", tipo: "fios", d: { y: -0.2, arco: 0.042 } },
  boca: { w: 1, lw: 0.03, afina: 0.3, canto: [0.034, 0], labio: [0.056, 0.036, 0.0085], dente: { h: 0.95, n: 8 } },
  linhas: [
    { par: true, w: 0.0085, p: [[0.25, 0.185], [0.37, 0.21], [0.43, 0.275], [0.4, 0.345]], q: (f) => 0.6 + 0.4 * f.boch }, // do nariz à boca
    { par: true, w: 0.0085, p: [[0.53, 0.235], [0.565, 0.29], [0.54, 0.35]], q: (f) => 0.1 + 0.9 * f.boch }, // a segunda prega: só quem riu muito tem
    { par: true, w: 0.0085, p: [[0.565, 0.0], [0.65, -0.022], [0.73, -0.055]], q: (f) => 0.65 + 0.35 * f.boch }, { par: true, w: 0.0085, p: [[0.57, 0.036], [0.665, 0.034], [0.75, 0.022]], q: (f) => 0.7 + 0.3 * f.boch }, { par: true, w: 0.0075, p: [[0.56, 0.072], [0.65, 0.086], [0.72, 0.096]], q: (f) => 0.35 + 0.65 * f.boch },
    { w: 0.0085, p: [[-0.32, -0.292], [-0.16, -0.31], [0, -0.296], [0.16, -0.31], [0.32, -0.292]], q: (f) => 0.6 + 0.4 * cl(Math.max(f.b0, f.b1)) }, { w: 0.0075, p: [[-0.2, -0.348], [0, -0.336], [0.22, -0.35]], q: (f) => 0.45 + 0.55 * cl(Math.max(f.b0, f.b1)) },
    { par: true, w: 0.009, p: [[0.05, -0.05], [0.04, -0.09], [0.06, -0.125]], q: (f, w) => w.ra },
    { w: 0.0085, p: [[-0.13, 0.424], [0, 0.436], [0.13, 0.424]] },
  ],
  rubor: [0.7, 0.2, 0.1, 0.056, 0.18],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), viu = Math.max(w.su, sm(1.04, 1.14, Math.min(c.o0, c.o1))), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.7 * w.te);
    // a pálpebra pesa; no susto o menino inteiro aparece
    const fecha = (o: number, k: number) => (o < 0.1 ? o : o * (1 - k * sm(0.5, 0.95, o) * (1 - viu))); c.o0 = fecha(c.o0, 0.2); c.o1 = fecha(c.o1, 0.15);
    // parado: a mesma boca comprida, com o canto da direita já sabendo como termina
    c.ms += 0.5 * calma; c.mc += 0.16 * calma; c.mw *= 1 - 0.06 * calma; c.boch = Math.max(c.boch, 0.25 * calma); c.b1 += 0.08 * calma;
    // sorriso: primeiro um lado só, como sempre foi
    const abre = w.ri * (1 - w.gar); vai(c, "ms", 0.55, abre); c.mw *= 1 + 0.08 * abre; vai(c, "lb", 0.26, w.ri * sm(0.1, 0.4, c.o0)); c.b1 += 0.12 * abre; c.boch = Math.max(c.boch, w.ri);
    // susto: igual ao do menino, com menos fôlego
    vai(c, "shk", 0.72, w.su); vai(c, "mo", 0.62, w.su); vai(c, "mw", 0.55, w.su); c.my += 0.45 * w.su;
    // raiva: já não vale a pena gritar
    vai(c, "o0", 0.72, ra); vai(c, "o1", 0.7, ra); vai(c, "la", 0.62, ra); vai(c, "mw", 0.5, ra); vai(c, "ms", -0.12, ra);
    // mentira («quase.»): sorri certinho e olha para o tanto que faltou
    vai(c, "mc", 0.45, w.me); vai(c, "ms", -0.5, w.me); vai(c, "mw", 0.5, w.me); vai(c, "gx", 0.5, w.me); vai(c, "gy", -0.55, w.me); vai(c, "b0", 0.55, w.me); vai(c, "b1", 0.35, w.me); vai(c, "a0", 0.5, w.me); vai(c, "a1", 0.5, w.me);
    // vergonha: a do menino, e um canto que acha graça
    vai(c, "gx", -0.45, w.ve); vai(c, "gy", -0.75, w.ve); vai(c, "o0", 0.62, w.ve); vai(c, "o1", 0.62, w.ve); vai(c, "mv", 0.35, w.ve); vai(c, "ms", 0.4, w.ve); vai(c, "mw", 0.42, w.ve); c.blush *= 1 - 0.3 * w.ve; },
};
const P0 = proprio(ROSTO), jeito = cara(ROSTO), ag = arregala(ROSTO);
const olhos: Proprio["olhos"] = (g, d, f, t, S) => proprio(ag(f as Cara)).olhos(g, d, f, t, S);
/** sobrancelha em pelo, com o desenho de uma pintada: comprimento, arco, grossura no nariz, no meio e na têmpora */
export const sobrancelha = (c: Cara, s: number, o: { l: number; y: number; th: number; arco: number; w: number; fora?: number; cai?: number; mov?: number; ini?: number; fim?: number; pico?: number }, ey = 0.04): FioP => { const b = s < 0 ? c.b0 : c.b1, a = (s < 0 ? c.a0 : c.a1) * 0.55 + (o.cai ?? 0), y0 = ey - c.gy * 0.03 + o.y - b * 0.13 * (o.mov ?? 1), ca = Math.cos(a), sa = Math.sin(a);
  return { w: o.w, th: 0.05, ini: o.ini ?? 0.8, pico: o.pico ?? 0.35, fim: o.fim ?? 0.45, cam: (q) => { const X = (q - 0.5) * o.l, Y = -4 * o.arco * (1 + c.bc) * q * (1 - q); return [o.th + (X * ca - Y * sa) / 0.47 + s * c.gx * 0.1, y0 + X * sa + Y * ca, o.fora ?? 0.012]; } }; };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={0.6 * c.boch} fun={0.5 * w.ra} n={{ y: -0.114, p: [0.108, 0.094, 0.118], sobe: 0.05, ol: [0.35, 0.85], risco: [0.038, 0.0062] }} />
  <Orelhas lod={lod} o={{ x: 0.512, y: -0.075, s: [0.085, 0.265, 0.185], abano: 0.42, lobo: 0.1 }} />
  <Fios forma={forma} p={p} az={az} cor="#e9edfa" perfil={0.4} anda={1} some ol={0.72} fios={(s) => [sobrancelha(c, s, s > 0 ? SBD : SB)]} /></>); };
/** quem já traz corpo de velho pronto (`hair: "nenhum"`, o avô do TP7) fica com a cabeça, o cabelo, o bigode, as rugas e as cicatrizes dele: daqui só vêm o olho com pálpebra pesada e a boca. Sem curativo: ele entregaria a virada */
const SO = proprio({ ...ROSTO, fio: undefined, linhas: undefined, rubor: undefined });
/** o topete ao vento do menino, branco: a mesma silhueta de longe */
export const vestir = (d: Def): Def => (d.hair as string) === "nenhum" ? { ...d, face: { ...d.face, plaster: false, lashes: false, bags: 0, pesada: undefined, proprio: { ...SO, olhos } } }
  : { ...d, pessoa: { ...d.pessoa!, Cabelo: (p: any) => <CabeloHeroi {...p} v="A" d={d} />, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: { ...P0, olhos } } };
