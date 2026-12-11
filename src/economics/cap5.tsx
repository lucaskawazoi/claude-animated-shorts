// Capítulo 5 do episódio «laundromat» do «The Economics Of» (filme em camadas, 10/12/2026): pista 4, falas pista4-1 … pista4-4,
// 235,28 → 268,51 s. Briefing: videos/economics-of-lavanderia/MONTAGEM-EPISODIO.md (my-hub). Uma câmera contínua na sala dos
// fundos (cen-lav-fundos, fatiada):
//   A  a sala vazia (costura do cap. 4); o Max cai no quadro com «CLUE 4»; «what do you actually own in there?»; a etiqueta
//      «USED · cheap» na lavadora; o Max se agacha e bate o marcador no ralo
//   B  «under the floor»: o chão da frente some e o corte aparece (laje, terra, os canos da loja, a caixa da cidade, o esgoto);
//      uma meia entra no ralo e espera na caixa; o dinheiro desce pelos canos até a caixa; a ligação abre no «sewer»
//   C  o recibo da ligação sobe da caixa: «SEWER HOOKUP · Roseville · 40 washers · about $280,000» com o selo da conferência;
//      a foto de uma lavanderia grampeada: «= a whole laundromat»
//   D  o Brody senta na cadeira em cima dos canos, que viram ouro («gold»); «PIPES INCLUDED!»; o Frank aponta o chão, as
//      braçadeiras são parafusadas («bolted») e a sombra do senhorio passa na parede («the landlord's»)
//   E  os canos da parede acendem («walls») e levam carimbos «LANDLORD'S»; o papel de San José (prova); a placa «SEWER FEE
//      PAID» rebitada na parede fica; o Brody pula da cadeira («next tenant»)
//   F  canos novos crescem sob o chão («fill it with pipes»); o Brody puxa um cano que não sai; o relógio
//      do contrato bate na parede e o vermelho corre até zero («countdown») → mergulho no mostrador, que é a parede do Max.
// Pessoas no plano da fatia do chão da frente (p3, d ≈ 8,9; ferramentas/chao.py), o corte no mesmo plano, logo à frente delas.
import React from "react";
import type { Key, Layer, Shot } from "./motor";
import { BGP, F, K, outC, mergulho } from "./kit";
import { PX, Wp, pt, Pg, H as H0, lin, nitido, FONT, DS_FUN, DIM, asp, STAMPL } from "./camadas";
import type { V2 } from "./camadas";
import * as P from "./pecas";
import * as Q from "./pecas5";
import PAL from "./palavras-episodio.json";
import MED from "./medidas.json";
import M5 from "./medidas5.json";
import CX from "./caixas.json";

// as três poses novas deste capítulo (medidas também em medidas5.json, se alguém regravar o medidas.json)
Object.assign(MED as unknown as Record<string, unknown>, M5);

// ---------- tempo da voz (só as falas deste capítulo) ----------
type Wd = { text: string; start: number; end: number; quem: string; trecho: string };
export const WS = (PAL as Wd[]).filter((w) => w.trecho.startsWith("pista4"));
const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
const acha = (txt: string, n = 1) => { let k = 0; for (const x of WS) if (nrm(x.text) === nrm(txt) && ++k === n) return x; throw new Error("palavra " + txt + " " + n); };
const fw = (txt: string, n = 1) => acha(txt, n).start;
export const A = 235.28, B = 268.51;
const T = {
  four: fw("four."), so: fw("So"), own: fw("own"), used: fw("Used"), cheap: fw("cheap."), value: fw("value"), floor: fw("floor.", 1),
  sock: fw("sock,"), charges: fw("charges"), sewer: fw("sewer.", 1), forty: fw("forty-washer"), two: fw("two"), price: fw("price"),
  whole: fw("whole"), then: fw("Then"), gold: fw("gold."), next: fw("next", 1), goldF: fw("Gold", 2), bolted: fw("bolted"),
  landlords: fw("landlord's", 1), what: fw("What", 2), walls: fw("walls"), landlords2: fw("landlord's", 2), landlords2e: acha("landlord's", 2).end,
  san: fw("San"), paid: fw("paid"), stays: fw("stays"), next2: fw("next", 2), you: fw("You", 2), fill: fw("fill"), pipes: fw("pipes"),
  and: fw("and"), lease: fw("lease"), countdown: fw("countdown."), countdownE: acha("countdown.").end,
};

// ---------- geometria ----------
// Escala da pintura dos fundos: horizonte na linha 560 da pintura, câmera a 0,8 m (lavadora de trás ≈ 1,6 m com a base).
type Cena = { hor: number; cam: number };
const FUN: Cena = { hor: 560, cam: 0.8 };
// altura da IMAGEM de cada pose em metros (agachado, sentado e o pulo mudam a altura da imagem, não a da pessoa)
const MT = (s: string) => s === "brody-placa" ? 1.3 : s === "max-surge" ? 2.1 : s === "max-agacha-chao" ? 1.12 : s === "frank-chave-inglesa" ? 1.58
  : s.startsWith("brody") ? 1.85 : s.startsWith("frank") ? 1.55 : s.startsWith("max") ? 1.75 : 1;
type Pos = { src: string; x: number; y: number; d: number; hw: number; flip?: boolean };
const mPx = (c: Cena, py: number) => (py - c.hor) / c.cam;
const pos = (c: Cena, src: string, px: number, py: number, d: number, m = MT(src), flip = false): Pos => {
  const [x, y] = Wp(px, py, d); return { src, x, y, d, hw: (m * mPx(c, py) * PX * d) / F, flip };
};
const como = (p: Pos, src: string, flip = p.flip, x = p.x): Pos => ({ ...p, src, flip, x, hw: (p.hw * MT(src)) / MT(p.src) });
const ponto = (p: Pos, fx: number, fy: number): V2 => pt(p.src, p.x, fx, fy, p.hw, p.y, p.flip);
const encosta = (p: Pos, fx: number, fy: number, ax: number): Pos => ({ ...p, x: p.x + ax - ponto(p, fx, fy)[0] });
const larg = (p: Pos) => p.hw * asp(p.src);
const em = (p: Pos, extra: Partial<Layer> = {}): Layer => ({ ...Pg(p.src, p.x, p.y, p.d, p.hw, { flip: p.flip }), caixa: [0, 0, 1, 1, asp(p.src)], sharp: true, ...extra });
const CXS = CX as Record<string, number[]>;
const fatias = (nome: string, ds: number[], extra: (i: number) => Partial<Layer> = () => ({})): Layer[] =>
  BGP("prof/" + nome, ds).map((L, i) => ({ ...L, ...(i > 0 && CXS[`${nome}-p${i}`] ? { caixa: [...CXS[`${nome}-p${i}`], 1.5] as Layer["caixa"] } : {}), ...extra(i) }));
const H = (node: (w: number, h: number) => React.ReactNode, c: V2, d: number, ww: number, hw: number, extra: Partial<Layer> = {}): Layer => H0(node, c[0], c[1], d, ww, hw, extra);
// peça desenhada sobre um retângulo da PINTURA (px0, py0) → (px1, py1), na profundidade d
const plano = (node: (w: number, h: number) => React.ReactNode, x0: number, y0: number, x1: number, y1: number, d: number, extra: Partial<Layer> = {}): Layer =>
  H(node, Wp((x0 + x1) / 2, (y0 + y1) / 2, d), d, ((x1 - x0) * PX * d) / F, ((y1 - y0) * PX * d) / F, extra);
const pulo = (t0: number) => (t: number) => ({ s: 1 + 0.18 * (1 - outC((t - t0) / 0.16)) * (t >= t0 ? 1 : 0) });
const some = (a: number, b: number) => (t: number) => ({ o: 1 - lin(t, a, b) });
const desliza = (de: number, a: number, x0: number, x1: number, d: number) => (t: number) => {
  const e = outC(lin(t, de, de + a)); return { dx: ((1 - e) * (x0 - x1) * F) / d, dy: (-Math.abs(Math.sin(e * Math.PI * 3)) * 30 * (1 - e) * F) / d };
};

// profundidades: o corte e as pessoas no plano do chão da frente (p3 = 8,92); a parede (p1 = 32,53)
const dS = 8.88, dMx = 8.9, dBr = 8.905, dFr = 8.91, dW = 32.47, dC = 32.45, dP = 32.44;
const W = (px: number, py: number, d = dS): V2 => Wp(px, py, d);
// enquadramento: alvo (px, py) da pintura no plano do corte, V = altura visível em px da pintura
const VZ = (V: number, d = dS) => d * (1 - V / 790);
const fr = (t: number, px: number, py: number, V: number, r = 0, e?: Key[5], d = dS): Key => K(t, W(px, py, d), VZ(V, d), r, e);

// ---------- elenco ----------
const PE = 808;                                                  // linha do chão onde pisam (fatia p3)
const MX0 = pos(FUN, "max-surge", 930, PE, dMx);
const MX_AP = como(MX0, "max-aponta");
const MX_AG = encosta(como(MX0, "max-agacha-chao"), 0.52, 0.99, W(800, 0, dMx)[0]);          // ponta do marcador no ralo
const MX_RC = encosta(como(MX0, "max-aponta"), 0.98, 0.13, W(1072, 0, dMx)[0]);              // aponta o recibo
const MX_VS = como(MX_RC, "max-viseira");
const MX_PA = como(MX0, "max-aponta", true);                                                  // aponta a parede (esquerda)
const MX_R = pos(FUN, "max-aponta", 1150, PE, dMx, MT("max-aponta"), true);                   // depois de San José, à direita
const MX_RS = como(MX_R, "max-surge", false), MX_RV = como(MX_R, "max-viseira", false);
const BR_O = pos(FUN, "brody-ouve", 430, PE + 2, dBr);
const BR_M = como(BR_O, "brody-moeda"), BR_S = como(BR_O, "brody-susto"), BR_P = como(BR_O, "brody-placa"), BR_X = como(BR_O, "brody-puxa-cano");
const FR_E = pos(FUN, "frank-esfregao", 230, PE - 2, dFr);
const FR_PO = como(FR_E, "frank-polegar"), FR_BO = como(FR_E, "frank-bolso"), FR_CH = como(FR_E, "frank-chave-inglesa", true);
// em px da pintura (o corte se desenha nessa conta): x do cano que o Brody puxa
const plateX = (wx: number, d: number) => 768 + (wx * F) / d / PX;
const CANO_BR = plateX(ponto(BR_X, 0.52, 0.94)[0], dBr);

// ---------- o corte ----------
const C = Q.CORTE;
const TC: Q.TempoCorte = { meia: 242.8, meiaFim: 243.75, dinheiro: T.charges, abre: T.sewer, ouro: T.gold, parafusa: T.bolted, enche: T.fill, cano: T.pipes - 0.25, canoX: CANO_BR };
const corte = (extra: Partial<Layer> = {}) => plano((w, h) => <Q.Corte w={w} h={h} T={TC} />, C.X0, C.Y0, C.X1, C.Y1, dS, { from: T.floor - 0.03, ...extra });
// recibo: sobe da fenda da caixa até o topo em y = 300 da pintura
const REC_TOP = 300, REC_L = C.CY0 - REC_TOP;
const recibo = plano((w, h) => <Q.Recibo w={w} h={h} sobe={[245.5, 247.45]} total={T.two} foto={T.whole - 0.12} desce={T.then - 0.05} L={REC_L} />,
  C.FENDA[0], REC_TOP, C.FENDA[1], C.CY0, dS - 0.02, { from: 245.45, to: T.then + 0.45 });
const papelSJ = plano((w, h) => <Q.PapelSJ w={w} h={h} from={T.san - 0.2} ate={263.6} />, 300, 930, 640, 1105, dS - 0.015, { from: T.san - 0.2, to: 263.95 });

// ---------- a parede ----------
const CANOS_P: [number, number, number, number][] = [[600, 135, 948, 135], [697, 135, 697, 540], [945, 135, 945, 540], [785, 290, 785, 540], [600, 538, 1040, 538]];
const canosParede = plano((w, h) => <Q.CanosParede w={w} h={h} segs={CANOS_P} X0={570} Y0={105} de={T.walls} ate={259.2} />, 570, 105, 1070, 570, dW, { sharp: false, from: T.walls, to: 259.7 });
const sombra = plano((w, h) => <Q.SombraSenhorio w={w} h={h} de={T.landlords} ate={259.1} />, 820, 165, 1030, 575, dW, { sharp: true, from: T.landlords, to: 259.6 });
const etqSenhorio = plano((w, h) => <P.Etiqueta w={w} h={h} nome="LANDLORD" papel="owns the building" cor={P.CREME} from={T.landlords + 0.08} />, 560, 150, 820, 222, dW - 0.005,
  { from: T.landlords + 0.08, to: 259.3 });
const carimbos = ([[610, 280, -8], [900, 290, 6], [760, 420, -4]] as [number, number, number][]).map(([px, py, r], i) =>
  STAMPL("LANDLORD'S", ...W(px, py, dW), dW, (230 * PX * dW) / F, T.landlords2e + 0.01 + i * 0.08, r, { sharp: false, to: 263.95, mv: some(263.6, 263.95) }));
const placaPaga = plano((w, h) => <Q.PlacaPaga w={w} h={h} from={T.paid} rebite={T.stays} />, 615, 497, 785, 582, dW - 0.01, { sharp: false, from: T.paid });
const REL: V2 = [777, 230], REL_R = 85;
const relogio = plano((w, h) => <Q.Relogio w={w} h={h} from={T.lease} zero={T.countdownE} treme={T.countdown} />, REL[0] - REL_R, REL[1] - REL_R, REL[0] + REL_R, REL[1] + REL_R, dC,
  { from: T.lease });
// o mostrador do relógio é o portal: a parede do Max (cap. 6 abre nela, vazia, com a câmera em [0, 0])
const PORT_HP = 2.4 * REL_R * 0.84 * PX, PORT_C = W(REL[0], REL[1], dP);
const portal: Layer = { html: <P.PortalJ w={PORT_HP * 1.5} h={PORT_HP} bg="cen-max-parede" ini={{ x: 0.5, y: 0.5, r: 1 / 2.4 }} abre={[268.463, B - 0.01]} aparece={[267.8, 268.0]} />,
  w: PORT_HP * 1.5, h: PORT_HP, x: (PORT_C[0] * F) / dP, y: (PORT_C[1] * F) / dP, d: dP, sharp: true, from: 267.78 };

// ---------- câmera ----------
const CAM0: Key[] = [
  fr(A, 768, 512, 790),
  fr(235.95, 880, 480, 720, 0, "o"), fr(236.12, 875, 485, 710, -0.4, "l"),           // o Max cai no quadro, «CLUE 4»
  fr(236.6, 730, 520, 660, 0, "io"), fr(237.85, 735, 525, 650, 0.5, "l"),          // os dois: «what do you own?»
  fr(238.35, 1100, 470, 480, 0, "io"), fr(239.6, 1095, 475, 470, -0.5, "l"),        // a lavadora usada e o Max
  fr(240.1, 910, 540, 640, 0, "io"), fr(240.62, 905, 545, 630, 0, "l"),             // o Max agachado no ralo (o Frank fora, inteiro)
  fr(241.2, 1062, 708, 560, 0, "io"), fr(241.9, 1058, 716, 555, 0, "l"),            // o chão some: o corte
  fr(242.6, 990, 1040, 560, 0, "io"), fr(245.15, 995, 1045, 550, 0.4, "l"),         // o circuito todo: a meia e o dinheiro descem até a caixa
  fr(246.4, 1150, 760, 520, 0, "io"), fr(247.5, 1040, 500, 520, 0, "io"),           // o recibo sobe; trava no total
  fr(249.55, 1045, 505, 505, -0.4, "l"), fr(250.15, 1080, 510, 470, 0, "io"), fr(250.95, 1083, 512, 462, 0.3, "l"),
  fr(251.5, 620, 565, 710, 0, "io"), fr(252.4, 622, 568, 700, 0, "l"),             // o Brody sentado no ouro (os três inteiros)
  fr(252.85, 470, 520, 420, 0, "io"), fr(253.95, 475, 525, 405, -0.4, "l"),         // «PIPES INCLUDED!»
  fr(254.45, 600, 870, 480, 0, "io"), fr(255.0, 602, 872, 470, 0, "l"),             // «bolted»: as braçadeiras sob a laje
  fr(255.45, 560, 470, 600, 0, "io"), fr(256.2, 565, 475, 590, 0.4, "l"),           // a sombra do senhorio
  fr(256.9, 760, 400, 560, 0, "io"), fr(258.95, 770, 395, 545, -0.4, "l"),          // as paredes
  fr(259.6, 470, 990, 380, 0, "io"), fr(261.45, 475, 988, 370, 0, "l"),             // San José
  fr(262.05, 690, 540, 680, 0, "io"), fr(264.45, 694, 545, 665, 0.4, "l"),          // a placa paga fica; o Brody pula; «you rent a room»
  fr(264.95, 700, 960, 560, 0, "io"), fr(265.4, 702, 962, 552, 0, "l"),             // «fill it with pipes»: canos novos sob o chão
  fr(265.85, 470, 500, 520, 0, "io"), fr(266.5, 474, 503, 510, 0, "l"),             // o cano que não sai (Frank e Brody)
  fr(266.95, 870, 280, 600, 0, "io"), fr(267.8, 866, 276, 588, 0, "l"),             // o relógio do contrato
];
const ULT = CAM0[CAM0.length - 1];
const CAM: Key[] = [...CAM0, ...mergulho(267.8, B, [ULT[1], ULT[2]], ULT[3], PORT_C, dP, PORT_HP).slice(1)];
const HITS = [T.floor, T.two, T.gold, T.bolted, T.countdown];

// ---------- camadas ----------
const usado = plano((w, h) => <Q.TagUsado w={w} h={h} from={237.7} barato={T.cheap} />, 1340, 378, 1440, 490, 8.9, { from: 237.7, to: T.floor + 0.32, mv: some(T.floor, T.floor + 0.3) });
const pista = plano((w, h) => <Q.Pista w={w} h={h} from={T.four + 0.3} ate={238.2} n={4} />, 925, 185, 1095, 255, dMx - 0.01, { from: T.four + 0.3, to: 238.5 });
const placaTxt = H((w, h) => <Q.TextoPlaca2 w={w} h={h} rot={-15} from={T.next} linhas={["PIPES", "INCLUDED!"]} />, ponto(BR_P, 0.675, 0.352), dBr - 0.004,
  0.24 * larg(BR_P), 0.07 * BR_P.hw, { from: T.next, to: T.next2 });
const MAX_IN = 235.6;
const cai = (t0: number, p: Pos) => (t: number) => { const e = outC(lin(t, t0, t0 + 0.24)); return { dy: (-(1 - e) * p.hw * 1.1 * F) / p.d }; };
const elenco = (): Layer[] => [
  // Max
  em(MX0, { from: MAX_IN, to: T.so, mv: cai(MAX_IN, MX0) }),
  em(MX_AP, { from: T.so, to: T.value, mv: pulo(T.so) }),
  em(MX_AG, { from: T.value, to: T.forty - 0.25, mv: pulo(T.value) }),
  em(MX_RC, { from: T.forty - 0.25, to: T.price, mv: pulo(T.forty - 0.25) }),
  em(MX_VS, { from: T.price, to: T.what, mv: pulo(T.price) }),
  em(MX_PA, { from: T.what, to: T.san, mv: pulo(T.what) }),
  em(MX_RV, { from: T.san, to: T.fill, mv: desliza(T.san, 0.5, MX_PA.x, MX_RV.x, dMx) }),
  em(MX_RS, { from: T.fill, to: T.and, mv: pulo(T.fill) }),
  em(MX_R, { from: T.and, mv: pulo(T.and) }),
  // Brody
  em(BR_O, { from: 235.66, to: T.own, mv: pulo(235.66) }),
  em(BR_M, { from: T.own, to: T.cheap, mv: pulo(T.own) }),
  em(BR_S, { from: T.cheap, to: T.forty - 0.25, mv: pulo(T.cheap) }),
  em(BR_O, { from: T.forty - 0.25, to: T.then }),
  em(BR_P, { from: T.then, to: T.next2, mv: pulo(T.then) }),
  em(BR_S, { from: T.next2, to: T.pipes - 0.25, mv: pulo(T.next2) }),
  em(BR_X, { from: T.pipes - 0.25, mv: (t) => ({ rot: Math.sin(t * 19) * 1.3 * (t > T.pipes ? 1 : 0), ...pulo(T.pipes - 0.25)(t) }) }),
  // Frank
  em(FR_E, { from: 235.7, to: T.used, mv: desliza(235.7, 0.45, W(-150, 0, dFr)[0], FR_E.x, dFr) }),
  em(FR_PO, { from: T.used, to: T.floor, mv: pulo(T.used) }),
  // sem braços cruzados (crítico de fora: ≈ 15 vezes no filme): a foto da lavanderia dele no bolso, depois a chave inglesa
  em(FR_BO, { from: T.floor, to: T.goldF, mv: pulo(T.floor) }),
  em(FR_CH, { from: T.goldF, to: T.next2, mv: pulo(T.goldF) }),
  em(FR_PO, { from: T.next2, mv: pulo(T.next2) }),
];
// as fatias do chão da frente (pia, lavadoras da frente, piso) somem no «floor»: o corte fica no lugar
const sala = (sharp: boolean) => {
  const L = fatias("cen-lav-fundos", DS_FUN, (i) => (i >= 3 ? { mv: some(T.floor, T.floor + 0.3), to: T.floor + 0.32 } : {}));
  return sharp ? nitido(L) : L;
};
const mundo = (sharp: boolean): Layer[] => [FONT, ...sala(sharp), usado, corte(), recibo, papelSJ,
  canosParede, sombra, etqSenhorio, ...carimbos, placaPaga, relogio, portal, ...elenco(), pista, placaTxt];

// A: a costura (fatias nítidas, idênticas ao portal do cap. 4); B: o resto, com o fundo levemente desfocado; G: o mergulho
const sA: Shot = { a: A, b: 238.0, fade: 0, focus: dS, layers: mundo(true), cam: CAM };
const sB: Shot = { a: 238.0, b: 267.8, fade: 0.3, hits: HITS, focus: (t) => (t > T.what && t < T.san ? 20 : 14), layers: mundo(false), cam: CAM };
// no mergulho a câmera atravessa o plano das pessoas e do corte (≈ 267,93 s): ali elas já saíram do quadro, e desenhá-las a
// 0,5 unidade (≈ 20×) é o que deixava quadro preto na amostra; somem antes
const longe = (L: Layer[]) => L.map((l) => (l.d < 9.5 ? { ...l, to: Math.min(l.to ?? 1e9, 267.93) } : l));
const sG: Shot = { a: 267.8, b: B, fade: 0, hits: [T.countdown], focus: (t) => 14 + (dP - 14) * lin(t, 267.85, 268.25), layers: longe(mundo(false)), cam: CAM };

export const SHOTS: Shot[] = [sA, sB, sG];
