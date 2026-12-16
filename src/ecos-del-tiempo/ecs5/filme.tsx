// ECS5 «Saltó en noviembre. Sus billetes llegaron al río en primavera» (D. B. Cooper) — Short em pé, 1080×1920, 77,67 s:
// o filme inteiro, preso às palavras de palavras.json (roteiro travado de 16/12, 16 falas). Planos e costuras:
//   CIE0 céu de novembro (0–2,67): ele pula com a sacola, folha NOVIEMBRE voando, avião ao longe → CORTE SECO em «Pero»
//   RIO  rio na primavera (2,67–5,93): a folha MAYO pousa na água (prova sem som aos 2–3 s) → dissolução
//   CAB  cabine (5,93–8,9): ele estende o bilhete; a comissária lê, alarme contido
//   PIS  pista (8,9–13,77): 200.000 · 4 PARACAÍDAS; sacola e paraquedas sobem a escada
//   VUE  céu (13,77–15,1): o jato em pleno voo → corte em «bajó»
//   ESC  escada traseira (15,1–20,23): ele no alto, salta, some; a escada vazia balança → nuvem
//   BAN  cofre do banco (20,23–25,77): clique do microfilme, a lista real, 10.000 notas → mergulho no oval de uma nota
//   PLA  praia do rio, 1980 (25,77–41,63): pai, menino, lenha, a mão na areia, três maços; a tabela real acende
//   NOM  céu (41,63–43,33): ele de terno e óculos caindo com a sacola, «D. B. COOPER» acima dele (conserto 1)
//   VAC  cofre (43,33–47,6): a sacola vazia, 194.200 DÓLARES: NO HAN APARECIDO
//   LAB  laboratório, 2020 (47,6–53,33): pinça, os dois investigadores → mergulho no monitor do microscópio
//   MIC  microscópio (53,33–59,43): fibras, as algas aparecem, «Asterionella»
//   VIR  a virada (59,43–70,53): a estrela floresce; MAYO–JUNIO cheio × NOVIEMBRE quase vazio; X; NOVIEMBRE pula a MAYO
//   DUO  (70,53–72,87): escada na chuva × rio ao sol, «?» entre as datas
//   NOT  (72,87–77,63): a nota; ele some ao longe; mergulho no oval → o quadro 0 (laço); LAZ = o quadro 0 congelado
import "./medidas";
import React from "react";
import { Img, staticFile } from "remotion";
import type { Layer, Mv } from "../vertical/motor";
import { FRAME } from "../vertical/motor";
import type { Shot } from "./motor";
import { HB, mergulhoJanela, outC } from "../vertical/kit";
import { cena, Wc, pxc, fatias, nitido, FONT, lin, vida, Fumaca, Stamp, janelaL, useNow } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, portal, ptP, dP, mvs, voa, aparece, surge, Contador, Xis, PecaImg, Rotulo } from "./pecas";
import type { Pc } from "./pecas";
import { Cal, Grande, Ondas, Clarao, Acende, Interroga, Veu, Serie, AZUL, ALGA } from "./pecas2";
import PAL from "./palavras.json";

export const PALAVRAS = PAL as { text: string; start: number; end: number }[];
const U = 1 / 30;
export const FIM = 2330 / 30; // fim da última palavra (77,065) + 0,6 s
const T_RIO = 80 / 30, T_CAB = 178 / 30, T_PIS = 267 / 30, T_VUE = 413 / 30, T_ESC = 453 / 30, T_BAN = 607 / 30, T_PLA = 773 / 30, T_NOM = 1249 / 30,
  T_VAC = 1300 / 30, T_LAB = 1428 / 30, T_MIC = 1600 / 30, T_VIR = 1783 / 30, T_DUO = 2116 / 30, T_NOT = 2186 / 30, T_LAZ = FIM - U;

// ---------- cenas (profundidades = 4º número de cada faixa do <cena>-prof.json; o céu tem duas faixas vazias) ----------
const CIE = cena("cen-cielo", [40, 16, 6], 1024, 1536); // o céu foi refatiado em 3 (p0 céu, p1 nuvens e chuva, p2 pinheiros)
const RIO = cena("cen-rio-primavera", [40, 40, 17.71, 9.11, 6], 1024, 1536);
const CAB = cena("cen-cabina", [40, 25.67, 13.31, 9.35, 6], 1024, 1536);
const PIS = cena("cen-pista", [40, 40, 19.94, 15.68, 6], 1024, 1536);
const ESC = cena("cen-escalera", [40, 40, 9.16, 7.61, 6], 1024, 1536);
const BAN = cena("cen-banco", [40, 31.08, 14.97, 10.32, 6], 1024, 1536);
const PLA = cena("cen-playa", [40, 40, 22.02, 10.29, 6], 1024, 1536);
const LAB = cena("cen-lab", [40, 27.61, 13, 9.14, 6], 1024, 1536);
const MIC = cena("cen-micro", [40, 19.77, 9.7, 7.23, 6], 1024, 1536);
const rioBG: Layer = { src: "cen-rio-primavera.jpg", x: 0, y: 0, h: HB, d: 10, cover: 1024 / 1536, sharp: true };

const CAL_A = 863 / 1071, NOTA_A = 1468 / 688;
const calL = (c: Cena, mes: string | ((t: number) => string), cor: string | ((t: number) => string), [px, py]: V2, d: number, ph: number,
  extra: Partial<Layer> = {}, estrelas: [number, number][] = [], soco: number[] = []) =>
  Hc(c, (w, h) => <Cal w={w} h={h} mes={mes} cor={cor} estrelas={estrelas} soco={soco} />, [px, py], d, ph * CAL_A, ph, extra);
const grande = (c: Cena, t: string, p: V2, d: number, pw: number, ph: number, from: number, o: { cor?: string; write?: number; soco?: number; to?: number; sai?: number } = {}) =>
  Hc(c, (w, h) => <Grande w={w} h={h} t={t} cor={o.cor} from={from} write={o.write} soco={o.soco} />, p, d, pw, ph,
    { from, to: o.to, mv: o.sai !== undefined ? aparece(from, 0.01, o.sai, 0.25) : undefined });
// nota de 20 com o número de série escrito no vão do alto à direita (x 0,66–0,90; y 0,22–0,36)
const NotaN: React.FC<{ w: number; h: number; n?: string; velha?: boolean }> = ({ w, h, n, velha }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <Img src={staticFile(FRAME.dir + "obj-nota-20.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h,
      filter: velha ? "sepia(.55) brightness(.82) contrast(1.05)" : undefined }} />
    {n ? <div style={{ position: "absolute", left: w * 0.655, top: h * 0.215, width: w * 0.25, height: h * 0.15 }}><Serie w={w * 0.25} h={h * 0.15} n={n} /></div> : null}
  </div>
);
const notaL = (c: Cena, p: V2, d: number, ph: number, extra: Partial<Layer> = {}, n?: string, velha = false) =>
  Hc(c, (w, h) => <NotaN w={w} h={h} n={n} velha={velha} />, p, d, ph * NOTA_A, ph, extra);
const rotulo = (c: Cena, txt: string, p: V2, d: number, pw: number, ph: number, from: number, to: number) =>
  Hc(c, (w, h) => <Rotulo w={w} h={h} txt={txt} />, p, d, pw, ph, { from, to, mv: aparece(from, 0.15, to - 0.2, 0.2) });
const fumaca = (c: Cena, p: V2, d: number, t0: number) => Hc(c, (w, h) => <Fumaca w={w} h={h} t0={t0} />, p, d, 1500, 2100, { from: t0 - 0.05, to: t0 + 0.8 });

// =====================================================================================================================
// CIE0 · 0 → 2,67 · «Saltó de un avión con el dinero en noviembre.» Quadro 0 = último quadro (laço): câmera em z = 0, a
// frase grande no alto (index.tsx), o homem pulando com a sacola, a folha NOVIEMBRE voando, o jato pequeno ao longe.
// «noviembre» → soco; ele vira de costas e cai para a nuvem.
// =====================================================================================================================
const AV0: Pc = { src: "obj-avion", px: 745, py: 560, ph: 70, d: 15 };
const C30: Pc = { src: "c3-salta", px: 560, py: 800, ph: 300, d: 8 };
const CAL0 = { px: 300, py: 700, ph: 230, d: 6, rot: -16 };
const cie0Layers = (): Layer[] => [FONT, ...nitido(fatias(CIE)),
  L(CIE, AV0, { mv: (t) => ({ dx: dP(CIE, -22 * t), dy: dP(CIE, -8 * t) }) }),
  L(CIE, C30, { swap: [[1.92, "c4-cae.png"]], mv: (t) => ({ dx: dP(CIE, 24 * t), dy: dP(CIE, 26 * t * t), rot: t < 1.92 ? 5 * t : 0, s: 1 - 0.6 * outC(lin(t, 1.92, 2.7)) }) }),
  calL(CIE, "NOVIEMBRE", AZUL, [CAL0.px, CAL0.py], CAL0.d, CAL0.ph, { mv: (t) => ({ rot: CAL0.rot - 14 * t, dx: dP(CIE, -6 * t), dy: dP(CIE, 30 * t) }) }, [], [1.92])];
const sCIE0: Shot = { a: 0, b: T_RIO, fade: 0, hits: [1.92], flash: [1.92], focus: 8, layers: cie0Layers(),
  cam: [KV(0, [0, 0, 0]), KV(1.85, ver(CIE, [455, 830], 8, 1.2), 0, "io"), KV(T_RIO, ver(CIE, [520, 930], 8, 1.28), 0, "l")] };
// o mesmo quadro 0 dentro do oval da nota (mergulho final): a pintura e as peças nas mesmas posições de t = 0
const Cie0NaFoto: React.FC = () => {
  const ph = CAL0.ph, pw = ph * CAL_A;
  return <>
    <PecaImg p={AV0} />
    <PecaImg p={C30} />
    <div style={{ position: "absolute", left: CAL0.px - pw / 2, top: CAL0.py - ph / 2, width: pw, height: ph, transform: `rotate(${CAL0.rot}deg)` }}>
      <Cal w={pw} h={ph} mes="NOVIEMBRE" cor={AZUL} />
    </div>
  </>;
};

// =====================================================================================================================
// RIO · 2,67 → 5,93 · «Pero los billetes dicen que llegaron al río en primavera.» Corte seco para o mesmo rio ao sol; a folha
// MAYO cai e pousa na água (anéis); «primavera» → soco no mês.
// =====================================================================================================================
const sRIO: Shot = { a: T_RIO, b: T_CAB, fade: 0, hits: [4.74], flash: [], linhas: false, focus: 8.9,
  atmos: { raios: { x: 0.1, ang: -22, forca: 0.5 }, poeira: 14, seed: 3 },
  layers: [FONT, ...fatias(RIO),
    Hc(RIO, (w, h) => <Ondas w={w} h={h} t0={T_RIO + 0.8} />, [505, 1015], 8.95, 430, 95),
    calL(RIO, "MAYO", ALGA, [505, 925], 8.9, 210, { mv: (t) => { const q = 1 - outC(lin(t, T_RIO, T_RIO + 0.85));
      return { dy: dP(RIO, -620 * q + 5 * Math.sin(t * 2.4)), dx: dP(RIO, 140 * q), rot: 7 + 35 * q + 2 * Math.sin(t * 1.7) }; } }, [], [4.74])],
  cam: [KV(T_RIO, ver(RIO, [505, 860], 10, 1.1)), KV(3.6, ver(RIO, [505, 900], 10, 1.18), 0, "o"), KV(T_CAB + 0.2, ver(RIO, [505, 910], 10, 1.3), 0, "l")] };

// =====================================================================================================================
// CAB · 5,93 → 8,9 · «Había secuestrado el avión con una simple nota.» Cabine de 1971: pousa nele, que estende o bilhete;
// passa à comissária; «nota» → ela lê, a mão treme (soco).
// =====================================================================================================================
const C1: Pc = { src: "c1-nota", px: 365, py: 1290, ph: 560, d: 9.3 };
const E1: Pc = { src: "e1-toma", px: 700, py: 1300, ph: 700, d: 9.3, flip: false };
const sCAB: Shot = { a: T_CAB, b: T_PIS, hits: [8.12], flash: [], focus: 9.3, atmos: { poeira: 14, seed: 7 },
  layers: [FONT, ...fatias(CAB), Gente(CAB, C1), Gente(CAB, E1, { swap: [[8.12, "e2-lee.png"]] })],
  cam: [KV(T_CAB - 0.15, ver(CAB, [520, 840], 9.3, 1.0)), KV(7.0, ver(CAB, [430, 1000], 9.3, 1.35), 0, "io"), KV(7.55, ver(CAB, [460, 995], 9.3, 1.4), 0, "l"),
    KV(8.1, ver(CAB, [650, 900], 9.3, 1.55), 0, "io"), KV(T_PIS + 0.15, ver(CAB, [665, 870], 9.3, 1.75), 0, "l")] };

// =====================================================================================================================
// PIS · 8,9 → 13,77 · «Pidió doscientos mil dólares y cuatro paracaídas. Se los dieron.» Pátio molhado: a sacola ao pé da
// escada, o contador amarelo, os quatro paraquedas; «Se los dieron» → sobem a escada (soco).
// =====================================================================================================================
const SAC: Pc = { src: "obj-sacola", px: 520, py: 1045, ph: 125, d: 19.8, base: true };
const PAR: Pc = { src: "obj-paracaidas", px: 655, py: 1050, ph: 140, d: 19.8, base: true };
const sobe = (t0: number, t1: number) => (t: number) => { const p = lin(t, t0, t1); return { dx: dP(PIS, -110 * p), dy: dP(PIS, -270 * p) - Math.abs(Math.sin(p * 18)) * 6, s: 1 - 0.3 * p }; };
const sPIS: Shot = { a: T_PIS, b: T_VUE, hits: [10.06, 12.28], flash: [12.28], focus: 19.8, atmos: { poeira: 10, seed: 9 },
  layers: [FONT, ...fatias(PIS),
    L(PIS, SAC, { mv: sobe(12.3, 13.5) }),
    L(PIS, PAR, { from: 10.62, mv: mvs(surge(10.62), sobe(12.45, 13.65)) }),
    Hc(PIS, (w, h) => <Contador w={w} h={h} n={200000} t0={9.26} t1={10.06} />, [600, 690], 19.85, 240, 62, { from: 9.2, to: 12.4, mv: aparece(9.2, 0.01, 12.15, 0.2) }),
    grande(PIS, "DÓLARES", [600, 744], 19.85, 170, 32, 10.06, { cor: "#ffffff", sai: 12.15, to: 12.4 }),
    grande(PIS, "4 PARACAÍDAS", [600, 790], 19.85, 240, 34, 10.62, { write: 0.35, soco: 11.02, sai: 12.15, to: 12.4 })],
  cam: [KV(T_PIS - 0.15, ver(PIS, [560, 880], 19.8, 1.3)), KV(10.5, ver(PIS, [575, 900], 19.8, 1.4), 0, "io"), KV(12.25, ver(PIS, [585, 905], 19.8, 1.45), 0, "l"),
    KV(T_VUE + 0.15, ver(PIS, [455, 770], 19.8, 1.9), 0, "io")] };

// =====================================================================================================================
// VUE · 13,77 → 15,1 · «Ya de noche, en pleno vuelo,» o jato atravessa a noite de chuva (grande, de baixo).
// =====================================================================================================================
const sVUE: Shot = { a: T_VUE, b: T_ESC, focus: 14,
  layers: [FONT, ...fatias(CIE), L(CIE, { src: "obj-avion", px: 470, py: 700, ph: 250, d: 14 }, { mv: (t) => ({ dx: dP(CIE, 150 * (t - T_VUE)), dy: dP(CIE, -35 * (t - T_VUE)), rot: 4 }) })],
  cam: [KV(T_VUE - 0.15, ver(CIE, [450, 740], 14, 1.12)), KV(T_ESC + 0.15, ver(CIE, [600, 690], 14, 1.28), 0, "l")] };

// =====================================================================================================================
// ESC · 15,1 → 20,23 · «bajó la escalera de atrás… y saltó. Nunca lo encontraron.» De dentro da traseira: ele no alto da
// escada, de costas, a gravata ao vento; «saltó» → pula e some na tempestade (soco); a escada vazia balança em silêncio;
// a câmera entra na nuvem (fumaça) e sai no cofre do banco.
// =====================================================================================================================
const C2: Pc = { src: "c2-escalera", px: 600, py: 1185, ph: 610, d: 7.0 };
const sESC: Shot = { a: T_ESC, b: T_BAN, fade: 0, hits: [16.97], flash: [16.97], focus: (t) => (t < 17.9 ? 7 : 7 + 33 * lin(t, 17.9, 18.5)), atmos: { poeira: 8, seed: 13 },
  layers: [FONT, ...fatias(ESC),
    Gente(ESC, C2, { to: 16.97, mv: (t) => ({ rot: 2.5 * Math.sin(t * 7) }) }),
    L(ESC, { src: "c3-salta", px: 610, py: 820, ph: 430, d: 7.0 }, { from: 16.97, to: 18.0, mv: (t) => { const p = lin(t, 16.97, 17.95);
      return { dx: dP(ESC, 70 * p), dy: dP(ESC, 360 * p * p - 60 * p), s: 1 - 0.85 * p, rot: 25 * p, o: 1 - lin(t, 17.6, 17.95) }; } }),
    fumaca(ESC, [600, 600], 4.6, T_BAN - 0.35)],
  cam: [KV(T_ESC - U, ver(ESC, [600, 790], 7, 1.0)), KV(16.9, ver(ESC, [600, 850], 7, 1.22), 0, "io"), KV(18.1, ver(ESC, [610, 960], 7, 1.15), 0, "o"),
    KV(19.0, ver(ESC, [600, 930], 7, 1.2), 2.2, "io"), KV(19.6, ver(ESC, [600, 860], 7, 1.3), -1.8, "io"), KV(T_BAN + 0.15, ver(ESC, [600, 600], 7, 2.6), 0, "i")] };

// =====================================================================================================================
// BAN · 20,23 → 25,77 · «Pero el banco había fotografiado el número de cada billete. Diez mil billetes de veinte.» Sai da
// nuvem no cofre: o bancário fotografa (clarão, soco); a lista real (cartão); as notas correm numeradas; 10.000 BILLETES
// DE 20; uma nota voa à câmera → mergulho no oval dela, que é a praia de 1980.
// =====================================================================================================================
const J1: Pc = { src: "j1-microfilme", px: 330, py: 1235, ph: 620, d: 10.3 };
const NB: V2 = [520, 800], NB_D = 7, NB_H = 175, NB_MV = voa(24.45, 24.9, dP(BAN, 300), dP(BAN, 380), 25);
const PlaNaFoto: React.FC = () => <><PecaImg p={{ src: "p1-lenha", px: 690, py: 1215, ph: 460, d: 10.25, base: true }} /><PecaImg p={{ src: "n1-barre", px: 420, py: 1180, ph: 300, d: 10.25, base: true }} /></>;
const PB = portal(BAN, [NB[0], NB[1] - 0.02 * NB_H], NB_D - 0.01, NB_H * 0.6, 9 / 16, PLA, <PlaNaFoto />, { from: 24.45, mv: mvs(NB_MV, aparece(24.95, 0.3)) });
const KB: V2 = [NB[0], NB[1] - 0.02 * NB_H];
const KBD = ver(BAN, KB, NB_D, 1.3);
const esteira = (): Layer[] => Array.from({ length: 7 }, (_, i) => notaL(BAN, [470 + i * 175, 770], 10.25, 70,
  { from: 22.9, mv: (t) => ({ dx: dP(BAN, -260 * (t - 22.9)), o: lin(t, 22.9, 23.1) }) }, `${String(i * 1431 + 7).padStart(8, "0")} A`));
const sBAN: Shot = { a: T_BAN, b: T_PLA, hits: [21.17, 23.86], flash: [21.17], focus: (t) => (t < 24.4 ? 10.3 : 7), atmos: { poeira: 16, seed: 17 },
  layers: [FONT, ...fatias(BAN), fumaca(BAN, [430, 860], 6.5, T_BAN - 0.35),
    Gente(BAN, J1),
    Hc(BAN, (w, h) => <Clarao w={w} h={h} t0={21.17} />, ptP({ ...J1, base: true }, 0.86, 0.3), 10.2, 300, 300, { from: 21.1, to: 21.6 }),
    ...esteira(),
    Hc(BAN, (w, h) => <Contador w={w} h={h} n={10000} t0={23.53} t1={23.86} />, [560, 600], 10.2, 230, 62, { from: 23.45 }),
    grande(BAN, "BILLETES DE 20", [560, 655], 10.2, 250, 36, 24.17, { write: 0.5, cor: "#ffffff" }),
    notaL(BAN, NB, NB_D, NB_H, { from: 24.45, mv: NB_MV }, undefined, false),
    PB.layer],
  cam: [KV(T_BAN - 0.15, ver(BAN, [420, 880], 10.3, 1.15)), KV(21.1, ver(BAN, [400, 920], 10.3, 1.3), 0, "io"), KV(22.5, ver(BAN, [420, 905], 10.3, 1.36), 0, "l"),
    KV(23.3, ver(BAN, [560, 720], 10.3, 1.3), 0, "io"), KV(24.5, ver(BAN, [550, 730], 10.3, 1.36), 0, "l"), KV(24.95, KBD, 0, "io"),
    ...mergulhoJanela(24.95, T_PLA, [KBD[0], KBD[1]], KBD[2], PB.alvo, PB.d, PB.hp).slice(1)] };

// =====================================================================================================================
// PLA · 25,77 → 43,33 · «Años después, un niño de ocho años ayuda a su papá a hacer una fogata a la orilla de un río. Barre la
// arena con la mano… y aparecen tres fajos de billetes, medio deshechos. Los números coinciden. Es el dinero del hombre al que
// la prensa llamó D. B. Cooper.» Praia de inverno, 1980: pai com lenha, a lenha cai (fogata), a mão do menino na areia, os
// três maços sobem da areia (soco em «tres»), espanto; a tabela real do FBI com as linhas acendendo verde; o cartão da foto
// real dos billetes; D. B. COOPER escrito no céu.
// =====================================================================================================================
const P1: Pc = { src: "p1-lenha", px: 690, py: 1215, ph: 460, d: 10.25 };
const N1: Pc = { src: "n1-barre", px: 420, py: 1180, ph: 300, d: 10.25 };
// conserto 2 (16/12): maços maiores, ao lado da mão, subindo da areia em «aparecen» (33,53); a duna borrada da frente (fatia
// p4) desce e recua na hora do close (31–36 s) para não cobrir o menino; areia espirra da mão a cada varrida
const MAC: Pc = { src: "obj-tres-macos", px: 324, py: 1205, ph: 120, d: 10.2, base: true };
const fPLA = fatias(PLA).map((l, i, a) => (i < a.length - 1 ? l : { ...l, mv: (t: number): Mv => {
  const k = outC(lin(t, 30.9, 31.7)) * (1 - outC(lin(t, 36.0, 36.9)));
  return { dx: dP(PLA, -60 * k), dy: dP(PLA, 75 * k) }; } }));
const VARRE = [31.62, 32.2, 32.78];
const Areia: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>{VARRE.flatMap((t0, k) => Array.from({ length: 18 }, (_, i) => {
    const p = (NOW - t0) / 0.6;
    if (p < 0 || p > 1) return null;
    const a = 0.35 + (i / 18) * 0.9, v = 0.55 + ((i * 37 + k * 11) % 10) / 18; // ângulo acima do chão (para a esquerda) e força de cada grão
    const x = w * 0.9 - Math.cos(a) * v * p * w * 0.85, y = h * 0.9 - Math.sin(a) * v * p * h * 1.5 + p * p * h * 1.2;
    return <circle key={`${k}-${i}`} cx={x} cy={y} r={h * (0.045 + (i % 3) * 0.012) * (1 - 0.4 * p)} fill={i % 2 ? "#f2d49c" : "#d4a86c"} stroke="#5a3a1c" strokeWidth={h * 0.008} opacity={1 - p * p} />;
  }))}</svg>;
};
const TAB: V2 = [512, 905];
const sPLA: Shot = { a: T_PLA, b: T_NOM, fade: 0, hits: [26.11, 29.39, 33.53, 34.05, 37.92], flash: [34.05], desf: (t) => lin(t, T_PLA, T_PLA + 0.6),
  focus: (t) => (t > 37.3 && t < 38.9 ? 6 : 10.25), atmos: { poeira: 18, seed: 21, de: T_PLA, raios: { x: 0.08, ang: -24, forca: 0.45 } },
  layers: [FONT, ...fPLA,
    grande(PLA, "1980", [512, 330], 22, 300, 110, 25.9, { soco: 26.11, sai: 27.0, to: 27.3 }),
    Gente(PLA, P1, { life: 0, mv: vida(T_PLA, 1) }),
    L(PLA, { src: "obj-lenha", px: 575, py: 1238, ph: 110, d: 10.24, base: true }, { from: 29.39, mv: (t) => ({ dy: dP(PLA, -60 * (1 - outC(lin(t, 29.2, 29.39)))) }) }),
    Gente(PLA, N1, { life: 0, swap: [[34.92, "n2-mira.png"]], mv: mvs(vida(T_PLA, 2), (t) => { const v = t > 31.55 && t < 33.4 ? Math.sin((t - 31.55) * 10.8) : 0; return { dx: dP(PLA, 9 * v), rot: 2.2 * v }; }) }),
    Hc(PLA, (w, h) => <Areia w={w} h={h} />, [300, 1125], 10.22, 240, 130, { from: 31.6, to: 33.45 }),
    L(PLA, MAC, { from: 33.5, mv: (t) => { const p = outC(lin(t, 33.53, 34.05)); return { dy: dP(PLA, 55 * (1 - p)), o: Math.min(1, p * 3), s: 0.85 + 0.15 * p }; } }),
    Hc(PLA, (w, h) => <div style={{ width: w, height: h, position: "relative", background: "#f4efe3", boxShadow: "0 18px 40px rgba(0,0,0,.6)" }}>
      <Img src={staticFile(FRAME.dir + "arquivo/lista06-p3-tabela.jpg")} maxRetries={10} style={{ position: "absolute", left: w * 0.03, top: h * 0.03, width: w * 0.94, height: h * 0.94 }} />
      <div style={{ position: "absolute", left: w * 0.03, top: h * 0.03 }}><Acende w={w * 0.94} h={h * 0.94} linhas={[[0.3, 37.6], [0.52, 37.76], [0.74, 37.92]]} /></div>
    </div>, TAB, 6, 330, 330 * 1120 / 1210 + 20, { from: 37.3, to: 39.0, mv: mvs(voa(37.3, 37.6, 0, dP(PLA, 500), -8), aparece(-1, 0.01, 38.75, 0.25)) }),
    rotulo(PLA, "DOCUMENTO REAL · FBI", [512, 718], 5.98, 330, 34, 37.5, 39.0)],
  cam: [KV(T_PLA - U, [0, 0, 0]), KV(27.4, ver(PLA, [560, 955], 10.25, 1.25), 0, "io"), KV(28.2, ver(PLA, [650, 940], 10.25, 1.4), 0, "io"),
    KV(29.2, ver(PLA, [640, 960], 10.25, 1.45), 0, "l"), KV(29.8, ver(PLA, [560, 1050], 10.25, 1.5), 0, "io"), KV(31.4, ver(PLA, [520, 1060], 10.25, 1.55), 0, "l"),
    KV(32.1, ver(PLA, [470, 1050], 10.25, 1.45), 0, "io"), KV(33.4, ver(PLA, [450, 1060], 10.25, 1.5), 0, "l"), KV(34.1, ver(PLA, [420, 1075], 10.25, 1.62), 0, "o"),
    KV(34.9, ver(PLA, [425, 1070], 10.25, 1.62), 0, "l"), KV(35.6, ver(PLA, [445, 1000], 10.25, 1.45), 0, "io"), KV(37.15, ver(PLA, [440, 995], 10.25, 1.48), 0, "l"),
    KV(37.6, ver(PLA, TAB, 6, 1.22), 0, "io"), KV(38.8, ver(PLA, [512, 910], 6, 1.27), 0, "l"), KV(39.6, ver(PLA, [470, 985], 10.25, 1.32), 0, "io"),
    KV(T_NOM + 0.15, ver(PLA, [500, 978], 10.25, 1.3), 0, "l")] };

// =====================================================================================================================
// NOM · 41,63 → 43,33 · «… D. B. Cooper.» Conserto 3 (16/12): o nome sobre a praia fazia o pai passar por Cooper. Corte seco
// para o céu de novembro: ele, de terno e óculos escuros, caindo com a sacola, grande; «D. B. COOPER» logo acima da cabeça.
// =====================================================================================================================
const C3N: Pc = { src: "c3-salta", px: 520, py: 800, ph: 520, d: 8 };
const sNOM: Shot = { a: T_NOM, b: T_VAC, fade: 0, hits: [41.72], flash: [41.72], focus: 8,
  layers: [FONT, ...nitido(fatias(CIE)),
    L(CIE, C3N, { mv: (t) => { const p = lin(t, T_NOM, T_VAC + 0.3); return { dy: dP(CIE, 70 * p), rot: 4 * Math.sin((t - T_NOM) * 2.4), s: 1 - 0.08 * p }; } }),
    grande(CIE, "D. B. COOPER", [512, 462], 7.9, 520, 96, 41.72, { soco: 41.72 })],
  cam: [KV(T_NOM - 0.15, ver(CIE, [512, 800], 8, 1.0)), KV(T_VAC + 0.15, ver(CIE, [512, 815], 8, 1.08), 0, "l")] };

// =====================================================================================================================
// VAC · 43,33 → 47,6 · «Del resto, hasta hoy no ha aparecido ni un billete.» Diante do cofre aberto, a sacola da fala 1 vazia
// e murcha; 194.200 conta; DÓLARES: NO HAN APARECIDO.
// =====================================================================================================================
const VAC: Pc = { src: "obj-sacola-vacia", px: 715, py: 1075, ph: 250, d: 10.3, base: true };
// conserto 3 (16/12): a sacola cai do alto, quica, e vai murchando para o lado; a câmera desliza da direita para a esquerda e
// se aproxima; o contador parte de 176.000 e assenta em 194.200 aos 44,25 (legível 3,3 s; antes mostrava «0» em 43 s)
const caiSacola = (t: number): Mv => {
  const t1 = T_VAC + 0.4, q = 1 - lin(t, T_VAC, t1) ** 2, u = Math.max(0, t - t1), b = t > t1 ? Math.exp(-u * 6) * Math.sin(u * 20) : 0;
  return { dy: dP(BAN, -560 * q - 22 * Math.abs(b)), rot: 12 * q - 5 * b + 6 * outC(lin(t, 44.0, 47.4)), dx: dP(BAN, -18 * outC(lin(t, 44.0, 47.4))), s: 1 + 0.06 * b };
};
const sVAC: Shot = { a: T_VAC, b: T_LAB, hits: [44.81, 45.98], flash: [], linhas: false, focus: 10.3, atmos: { poeira: 14, seed: 27 },
  layers: [FONT, ...fatias(BAN),
    L(BAN, VAC, { mv: caiSacola }),
    Hc(BAN, (w, h) => <Contador w={w} h={h} n={194200} de={176000} t0={43.45} t1={44.25} />, [705, 560], 10.2, 250, 66, { from: 43.4 }),
    grande(BAN, "DÓLARES:", [705, 618], 10.2, 170, 34, 44.3, { cor: "#ffffff" }),
    grande(BAN, "NO HAN APARECIDO", [705, 668], 10.2, 280, 38, 44.81, { write: 0.55, cor: "#ff6a4a", soco: 45.98 })],
  cam: [KV(T_VAC - 0.15, ver(BAN, [710, 852], 10.3, 1.46)), KV(44.4, ver(BAN, [704, 840], 10.3, 1.47), 0, "io"), KV(46.4, ver(BAN, [692, 815], 10.3, 1.5), 0, "l"),
    KV(T_LAB + 0.15, ver(BAN, [680, 795], 10.3, 1.6), 0, "io")] };

// =====================================================================================================================
// LAB · 47,6 → 53,33 · «Cuarenta años después, dos investigadores miran al microscopio un pedacito de uno de esos billetes.»
// Laboratório branco, 2020: a pinça com o fragmento de perto; os dois investigadores; o microscópio; o monitor acende com a
// imagem do microscópio → mergulho no monitor.
// =====================================================================================================================
const S1: Pc = { src: "s1-micro", px: 235, py: 1160, ph: 560, d: 9.1 };
const S2: Pc = { src: "s2-pinca", px: 770, py: 1170, ph: 620, d: 9.1 };
const MON: V2 = [478, 600];
const PM = portal(LAB, MON, 12.9, 140, 9 / 16, MIC, null, { mv: aparece(50.85, 0.35) });
const KLD = ver(LAB, MON, 12.9, 1.9);
const sLAB: Shot = { a: T_LAB, b: T_MIC, hits: [48.34], flash: [], linhas: false, focus: (t) => (t < 51.4 ? 9.1 : 12.9), atmos: { poeira: 10, seed: 31 },
  layers: [FONT, ...fatias(LAB), Gente(LAB, S1), Gente(LAB, S2), PM.layer,
    grande(LAB, "2020", [770, 500], 9.0, 200, 80, 47.75, { soco: 48.34, sai: 49.05, to: 49.35 })],
  cam: [KV(T_LAB - 0.15, ver(LAB, ptP({ ...S2, base: true }, 0.62, 0.17), 9.1, 2.0)), KV(48.75, ver(LAB, ptP({ ...S2, base: true }, 0.58, 0.2), 9.1, 2.05), 0, "l"),
    KV(49.6, ver(LAB, [500, 900], 9.1, 1.18), 0, "io"), KV(50.25, ver(LAB, [480, 880], 9.1, 1.22), 0, "l"), KV(50.95, ver(LAB, [430, 760], 9.1, 1.55), 0, "io"),
    KV(51.5, KLD, 0, "io"), ...mergulhoJanela(51.5, T_MIC, [KLD[0], KLD[1]], KLD[2], PM.alvo, PM.d, PM.hp).slice(1)] };

// =====================================================================================================================
// MIC · 53,33 → 59,43 · «Entre un billete y otro hay algas. Tan pequeñas que no se ven a simple vista.» Fibras do papel em
// camadas; «algas» → a alga-estrela e a alga-bastão aparecem nos vãos (soco); «Asterionella» escrito junto da estrela;
// cartões das figuras reais do estudo (index.tsx).
// =====================================================================================================================
const AE: Pc = { src: "obj-alga-estrela", px: 330, py: 700, ph: 230, d: 7.0 };
const Nome: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontWeight: 700, fontSize: h * 0.78, color: ALGA, WebkitTextStroke: `${h * 0.08}px #0b120a`,
      paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 3px 0 rgba(0,0,0,.6)" }} data-from={from}>Asterionella</div></div>;
};
const sMIC: Shot = { a: T_MIC, b: T_VIR, fade: 0, hits: [55.37], flash: [55.37], desf: (t) => lin(t, T_MIC, T_MIC + 0.6), focus: 7.1,
  atmos: { poeira: 12, seed: 37, de: T_MIC },
  layers: [FONT, ...fatias(MIC),
    L(MIC, AE, { from: 55.37, mv: mvs(surge(55.37, 0.2), (t) => ({ rot: (t - 55.37) * 22 })) }),
    L(MIC, { src: "obj-alga-baston", px: 715, py: 985, ph: 165, d: 7.0, rot: -12 }, { from: 55.5, mv: mvs(surge(55.5, 0.2), (t) => ({ dy: dP(MIC, 4 * Math.sin(t * 2)) })) }),
    Hc(MIC, (w, h) => <Nome w={w} h={h} from={55.9} />, [330, 860], 6.9, 250, 46, { from: 55.9, to: 58.6, mv: mvs(surge(55.9, 0.2), aparece(-1, 0.01, 58.2, 0.25)) })],
  cam: [KV(T_MIC - U, [0, 0, 0]), KV(54.6, ver(MIC, [480, 780], 7.23, 1.25), 0, "io"), KV(55.3, ver(MIC, [470, 790], 7.23, 1.28), 0, "l"),
    KV(56.3, ver(MIC, [380, 760], 7.0, 1.5), 0, "io"), KV(57.9, ver(MIC, [395, 780], 7.0, 1.55), 0, "l"), KV(58.6, ver(MIC, [560, 880], 7.0, 1.35), 0, "io"),
    KV(T_VIR + 0.15, ver(MIC, [545, 870], 7.0, 1.38), 0, "l")] };

// =====================================================================================================================
// VIR · 59,43 → 70,53 · a virada, sem trilha. «Una de ellas florece en ese río en mayo y junio. En noviembre, casi no hay. O
// sea: según ellos, el dinero no tocó el agua la noche del salto. Llegó al río meses después.» A estrela gira e floresce
// (cresce e brotam estrelas em volta); MAYO–JUNIO entra cheio de estrelas (na cor da alga); NOVIEMBRE entra com uma só; X
// vermelho em «no tocó»; em «Llegó» a folha de NOVIEMBRE pula mês a mês até MAYO, enche de estrelas, carimbo.
// =====================================================================================================================
// conserto 1 (16/12): sem a folha que trocava de mês no lugar (MARZO no meio lia como erro). Em «meses» a folha NOVIEMBRE é
// arrancada (voa para fora do quadro, para cima e à esquerda, opaca) e deixa à vista a de MAYO, que estava embaixo: uma folha
// por vez, nenhuma fusão. A MAYO–JUNIO não volta no fim.
const arranca = (t0: number, t1: number) => (t: number): Mv => { const p = lin(t, t0, t1) ** 2; return { dx: dP(MIC, -380 * p), dy: dP(MIC, -900 * p), rot: -40 * p, s: 1 + 0.25 * p }; };
const CHEIO = (t0: number, dt: number): [number, number][] => Array.from({ length: 35 }, (_, i) => i).filter((i) => ![3, 9, 16, 24, 30].includes(i)).map((i, n) => [i, t0 + n * dt]);
const brota = (): Layer[] => Array.from({ length: 9 }, (_, i) => {
  const a = (i / 9) * Math.PI * 2, r = 210 + (i % 3) * 40;
  return L(MIC, { src: "obj-alga-estrela", px: 512 + Math.cos(a) * r * 0.85, py: 560 + Math.sin(a) * r, ph: 70 + (i % 3) * 18, d: 5.3 },
    { from: 60.2 + i * 0.05, to: 62.6, mv: mvs(surge(60.2 + i * 0.05, 0.2), aparece(-1, 0.01, 62.2, 0.3), (t) => ({ rot: t * 50 + i * 30 })) });
});
const XNOV: V2 = [380, 680], MJ: V2 = [644, 680], CAL_H = 300; // as duas folhas inteiras dentro da faixa segura (≥ 200 px da borda)
const sVIR: Shot = { a: T_VIR, b: T_DUO, hits: [60.12, 61.24, 62.53, 66.5, 69.7], flash: [61.24, 66.5, 69.7], linhas: false, focus: 5.1,
  layers: [FONT, ...fatias(MIC), Hc(MIC, (w, h) => <Veu w={w} h={h} t0={T_VIR - 0.15} o={0.74} />, [512, 768], 6.6, 1600, 2200),
    L(MIC, { src: "obj-alga-estrela", px: 512, py: 560, ph: 300, d: 5.2 }, { to: 62.6,
      mv: (t) => ({ rot: (t - T_VIR) * 40 + Math.max(0, t - 60.12) * 70, s: 1 + 0.45 * outC(lin(t, 60.12, 60.6)), o: 1 - lin(t, 62.2, 62.55) }) }),
    ...brota(),
    calL(MIC, "MAYO–JUNIO", ALGA, MJ, 5.0, CAL_H, { from: 61.2, to: 65.2, mv: mvs(voa(61.24, 61.55, dP(MIC, 420), 0, 18), (t) => ({ dx: dP(MIC, 560) * outC(lin(t, 64.45, 65.0)) })) }, CHEIO(61.4, 0.022), [61.24]),
    calL(MIC, "MAYO", ALGA, XNOV, 5.02, CAL_H, { from: 69.2 }, CHEIO(69.75, 0.012), [69.7]),
    calL(MIC, "NOVIEMBRE", AZUL, XNOV, 5.0, CAL_H, { from: 62.45, to: 69.75, mv: mvs(voa(62.53, 62.85, dP(MIC, -420), 0, -18), arranca(69.31, 69.66)) }, [[17, 62.9]], [62.53]),
    Hc(MIC, (w, h) => <Xis w={w} h={h} t0={66.5} />, XNOV, 4.95, 210, 210, { from: 66.5, to: 68.6, mv: aparece(66.5, 0.03, 68.3, 0.25) }),
    Hc(MIC, (w, h) => <Stamp txt="MESES DESPUÉS" from={69.7} rot={-9} w={w} h={h} />, [XNOV[0], XNOV[1] + 95], 4.94, 280, 60, { from: 69.7 })],
  cam: [KV(T_VIR - 0.15, ver(MIC, [512, 620], 5.2, 1.25)), KV(60.9, ver(MIC, [512, 600], 5.2, 1.32), 0, "l"), KV(61.6, ver(MIC, [610, 680], 5, 1.2), 0, "io"),
    KV(62.4, ver(MIC, [600, 680], 5, 1.2), 0, "l"), KV(63.05, ver(MIC, [512, 685], 5, 1.0), 0, "io"), KV(64.3, ver(MIC, [512, 685], 5, 1.03), 0, "l"),
    KV(65.2, ver(MIC, [380, 700], 5, 1.33), 0, "io"), KV(68.5, ver(MIC, [380, 700], 5, 1.42), 0, "l"), KV(69.65, ver(MIC, [380, 705], 5, 1.48), 0, "l"),
    KV(T_DUO + 0.15, ver(MIC, [380, 705], 5, 1.55), 0, "l")] };

// =====================================================================================================================
// DUO · 70,53 → 72,87 · «Dónde estuvo todo ese tiempo, nadie lo sabe.» A escada vazia na chuva (NOV. 1971) e o rio ao sol
// (MAYO), lado a lado em duas fotos; «?» entre as datas.
// =====================================================================================================================
const ESC2 = cena("cen-escalera", [], 1024, 1536), RIO2 = cena("cen-rio-primavera", [], 1024, 1536);
const foto = (c: Cena, [px, py]: V2, k: number): Layer => {
  const [xw, yw] = Wc(CIE, px, py, 8);
  return janelaL(c, [], xw, yw, 8, 590, 0.62, { moldura: "foto", mv: (t) => ({ rot: 2.2 * Math.sin(t * 1.2 + k) * (k ? 1 : -1), dy: 6 * Math.sin(t * 1.6 + k) }) });
};
const sDUO: Shot = { a: T_DUO, b: T_NOT, fade: 0, focus: 8, // corte seco em «Dónde» (a dissolução fundia a folha com as fotos) linhas: false, hits: [71.9],
  layers: [FONT, ...fatias(CIE), Hc(CIE, (w, h) => <Veu w={w} h={h} t0={T_DUO - 0.4} o={0.55} />, [512, 768], 9, 1600, 2200),
    foto(ESC2, [337, 735], 0), foto(RIO2, [687, 735], 1),
    grande(CIE, "NOV. 1971", [337, 510], 8, 250, 52, T_DUO, { cor: AZUL }),
    grande(CIE, "MAYO", [687, 510], 8, 160, 52, T_DUO + 0.15, { cor: ALGA }),
    Hc(CIE, (w, h) => <Interroga w={w} h={h} t0={70.6} />, [512, 735], 7.9, 150, 200)],
  cam: [KV(T_DUO - 0.15, ver(CIE, [512, 758], 8, 1.0)), KV(T_NOT + 0.15, ver(CIE, [514, 748], 8, 1.025), 0, "l")] }; // centrada: as duas fotos inteiras desde o 1º quadro (corte seco)

// =====================================================================================================================
// NOT · 72,87 → 77,63 · «Nunca se supo quién era. Solo queda lo que cuentan estos billetes:» A nota velha boia no céu de
// novembro; ao longe ele cai e some na nuvem; «estos billetes» → mergulho no oval da nota, que é o quadro 0 (laço).
// =====================================================================================================================
const NF: V2 = [512, 790], NF_D = 7, NF_H = 230;
const NF_MV = (t: number) => { const q = 1 - lin(t, 74.4, 75.55); return { rot: 5 * q * Math.sin(t * 1.3), dy: dP(CIE, 8 * q * Math.sin(t * 1.9)) }; };
const PF = portal(CIE, [NF[0], NF[1] - 0.02 * NF_H], NF_D - 0.01, NF_H * 0.6, 9 / 16, CIE, <Cie0NaFoto />, { mv: mvs(NF_MV, aparece(75.4, 0.3)) });
const KF: V2 = [NF[0], NF[1] - 0.02 * NF_H];
const KFD = ver(CIE, KF, NF_D, 1.35);
const sNOT: Shot = { a: T_NOT, b: T_LAZ, focus: 7,
  layers: [FONT, ...fatias(CIE), Hc(CIE, (w, h) => <Veu w={w} h={h} t0={T_NOT - 0.4} o={0.35} />, [512, 768], 16, 1600, 2200),
    L(CIE, { src: "c4-cae", px: 330, py: 500, ph: 260, d: 14 }, { to: 74.6, mv: (t) => { const p = lin(t, T_NOT, 74.5); return { dy: dP(CIE, 160 * p * p), s: 1 - 0.8 * p, o: 1 - lin(t, 74.1, 74.5), rot: 30 * p }; } }),
    notaL(CIE, NF, NF_D, NF_H, { mv: NF_MV }, undefined, true),
    PF.layer],
  cam: [KV(T_NOT - 0.15, ver(CIE, [460, 640], 7, 1.0)), KV(74.4, ver(CIE, [490, 720], 7, 1.12), 0, "io"), KV(75.65, KFD, 0, "io"),
    ...mergulhoJanela(75.65, T_LAZ, [KFD[0], KFD[1]], KFD[2], PF.alvo, PF.d, PF.hp).slice(1)] };

// LAZ · último quadro = quadro 0 (relógio das camadas congelado em 0; câmera em z = 0)
const sLAZ: Shot = { a: T_LAZ, b: FIM + 1, fade: 0, focus: 8, clock: () => 0, layers: cie0Layers(), cam: [KV(T_LAZ - U, [0, 0, 0])] };

export const SHOTS: Shot[] = [sCIE0, sRIO, sCAB, sPIS, sVUE, sESC, sBAN, sPLA, sNOM, sVAC, sLAB, sMIC, sVIR, sDUO, sNOT, sLAZ];
