// Trecho t11 do ep. 4 «What If You Were Born With Infinite IQ?» (533,014 → 603,161 s da voz v2, + 6 s de quadro segurado até
// 609,161): o dedo, a risada e a janela. Abre no berçário parado em [0, 0] exatamente como o t10 termina (CENA_E07 de ./t10),
// sem olhar do QI até e09.
//   g1   533,01 → 539,72  o chocalho cai da mão dela no cobertor (drop 534,26); ela nem sacudiu; a câmera chega à mão dele
//   g2   539,72 → 540,90  ⚡ «hard»: a mãozinha dela fechada no dedo dele (e4-irma-dedo)
//   g3   540,90 → 542,40  ele abre os olhos (e4-v17-rosto-abre)
//   g4   542,40 → 547,14  o chocalho caído; ela segura o dedo dele e não solta (e4-irma-segura)
//   g5   547,14 → 552,72  ⚡ «laugh»: ele ri; a câmera abre e a enfermeira lá no fundo vira a cabeça; o brilho volta ao olho e,
//                         pela 1ª vez, o olhar não acha resposta: «?»
//   g6   552,72 → 561,00  a mãe na cadeira de rodas entra seca ao lado; três balões («It's a reflex, honey…»); sem cartão REAL
//   g7   561,00 → 564,64  ele, sorrindo, olhando a mãe
//   g8   564,64 → 565,40  ⚡ «bottle»: o close da amostra (S1 de t3, re-renderizado dos mesmos dados), DAY 1 parado
//   g9   565,40 → 570,80  plano de dois: ela na cadeira olhando para cima, ele olhando para ela
//   g10  570,80 → 583,32  👁 o olho dele: «DAY 6,209» → «DAY 6,210» com «?» pulsando
//   g11  583,32 → 585,50  o pai do lado de fora da janela da esquerda, rosto e palmas amassados no vidro
//   g12  585,50 → 587,30  ela, com o mesmo olhar seco de «você» recém-nascido (e4-irma-olha), e de volta a segura
//   g13  587,30 → 589,90  ele sorrindo, parado
//   g14  589,90 → 591,00  o berçário inteiro (o que se verá pelo vidro)
//   g15  591,00 → 609,16  passagem pelo vidro para fora: a câmera volta ao 1º quadro do filme (CAPA de t1b), a mãe e o pai
//                         junto à janela, «você» lá dentro junto ao berço dela; recua e para em 597,5 com a metade direita
//                         do quadro limpa (cartão de vídeo e inscrição pelo Studio) até o fim do quadro segurado
// Impactos: hard 539,72 · laugh 547,14 · bottle 564,64.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BG, F, K, TOM, mergulho, outC } from "../kit";
import { DIM, H, Wp, lin } from "../camadas";
import type { V2 } from "../camadas";
import { balao, olho } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "../e4/dia";
import { D_FOTO, cen } from "../e4/comum";
import { SHOTS as T3 } from "../e4/t3";
import { CAPA } from "./t1b";
import {
  BERC, CENA_E07, CH_MAO_IRMA, CORR, D_C, D_CH, D_N, D_PAR, DN, ESCURO, HP, LUZ_COR, P_C, VOCE_D,
  alt, camadasDe, fBerco, fChocalho, fEnf, fVoce, fig, foco, janelaB, kam, lbl, naCena, ip, pl, plR, pulsos, sombra,
} from "./t10";
import type { FigJ, Pl } from "./t10";

// ---------- tempos (palavras.json, voz v2) ----------
const A = 533.014, T_DROP = 534.26, T_HARD = 539.72, T_OPEN = 540.9, T_NOT = 542.4, T_HOLD = 544.1, T_LAUGH = 547.14;
const T_HOSP = 548.84, T_BEC = 550.46, T_REFLEX = 552.72, T_DID = 555.62, T_GRAB = 558.36, T_KNOW = 561.0, T_BOTTLE = 564.64;
const T_17 = 565.4, T_CORNER = 570.8, T_6209 = 574.38, T_ANDFOR = 577.16, T_6210 = 580.88, T_DADA = 583.32, T_LIKE = 585.5;
const T_OLHA_FIM = 586.6, T_DONT = 587.3, T_LARGO = 589.9, T_SO = 591.0, T_VOLTA = 593.0, T_IF = 595.0, T_PARA = 597.5;
export const FIM_VOZ = 603.161, FIM = 609.161;

// ---------- o chocalho cai da mão dela no cobertor (sem quicar) ----------
const NO_COBERTOR: V2 = [709, 697], ROT_COB = -60;
const queda = (t: number) => { const u = Math.pow(lin(t, T_DROP, T_DROP + 0.3), 2); return { dx: (NO_COBERTOR[0] - CH_MAO_IRMA.p[0]) * u, dy: (NO_COBERTOR[1] - CH_MAO_IRMA.p[1]) * u, rot: (ROT_COB - CH_MAO_IRMA.rot) * u }; };
const CAINDO = fChocalho(CH_MAO_IRMA.p, CH_MAO_IRMA.rot, { mv: queda });
const CAIDO = fChocalho(NO_COBERTOR, ROT_COB);
const ATM = { poeira: 5, seed: 3 };

// ---------- g1 · o chocalho cai ----------
const camG1: Key[] = [K(A, [0, 0], 0, 0), K(533.3, [0, 0], 0, 0),
  kam(534.15, Wp(700, 640, D_C), D_C, 3.0, [0, 0], 0, "io"),                    // desce ao berço dela
  kam(537.9, Wp(694, 646, D_C), D_C, 3.1, [0, 0], 0, "l"),                      // ⏸ o chocalho parado, ela de olhos fechados
  kam(T_HARD, Wp(738, 596, D_C), D_C, 3.05, [0, 0], 0, "io")];                 // «something grabs»: sobe até a mão dele
const g1a: Shot = { a: A, b: 533.4, fade: 0, tone: TOM, focus: D_C, cam: camG1, layers: CENA_E07({ sharp: true, chocalho: CAINDO }) };
const g1b: Shot = { a: 533.4, b: T_HARD, fade: 0.35, tone: TOM, focus: D_C, cam: camG1, atmos: ATM, layers: CENA_E07({ sharp: false, chocalho: CAINDO }) };

// ---------- g2 · ⚡ o dedo (foto inteira, quadrada) ----------
const g2: Shot = { a: T_HARD, b: T_OPEN, fade: 0, hits: [T_HARD], tone: TOM, focus: D_FOTO,
  layers: [{ src: "e4-irma-dedo.jpg", x: 0, y: 0, h: 1960, d: D_FOTO, cover: 1, sharp: true }],
  cam: [K(T_HARD, [-90, 50], 0), K(T_OPEN, [-100, 58], 0.45, 0, "l")] };

// ---------- planos fechados dele no berçário (o recorte na frente, o berçário desfocado atrás) ----------
// recorte espelhado posto pela tela: ipt em coordenadas da imagem original
const plE = (src: string, Hs: number, ipt: V2, s: V2): Pl => pl(src, DN, Hs, [DIM[src].w - ipt[0], ipt[1]], s);
const ipE = (p: Pl, ix: number, iy: number): V2 => ip(p, p.iw - ix, iy);
const ABRE = pl("e4-v17-rosto-abre", DN, 1250, [326, 245], [-40, -20]);
const g3: Shot = { a: T_OPEN, b: T_NOT, fade: 0, tone: TOM, focus: DN, atmos: ATM,
  layers: [BG(BERC, D_FOTO), plR(ABRE, "brightness(0.96) sepia(0.12)")],
  cam: [kam(T_OPEN, ip(ABRE, 326, 300), DN, 1.0, [-40, -20]), kam(T_NOT, ip(ABRE, 326, 300), DN, 1.07, [-40, -20], 0, "l")] };

// ---------- g4 · o chocalho caído, e ela segurando o dedo dele (o dedo entra por cima, a manga fica fora do quadro) ----------
const g4: Shot = { a: T_NOT, b: T_LAUGH, fade: 0, tone: TOM, focus: D_C, atmos: ATM,
  layers: [...cen(BERC), ...naCena(fBerco("e4-irma-segura"), D_C), ...naCena(CAIDO, D_CH)],
  cam: [kam(T_NOT, Wp(690, 660, D_C), D_C, 3.6), kam(543.7, Wp(692, 658, D_C), D_C, 3.62, [0, 0], 0, "l"),
    kam(544.6, Wp(736, 592, D_C), D_C, 3.7, [0, 0], 0, "io"), kam(T_LAUGH, Wp(738, 592, D_C), D_C, 3.78, [0, 0], 0, "l")] };

// ---------- g5 · ⚡ a risada; a câmera abre; a enfermeira vira; o «?» ----------
// ele espelhado (olha para a direita, para onde a mãe vai entrar); os bolsos ficam abaixo do quadro mesmo com a câmera aberta
const RI = plE("e4-v17-ri", 2400, [162, 134], [-360, -190]);
const SORRI = plE("e4-v17-sorri", 2430, [165, 126], [-360, -190]);
const CAB_RI = ipE(RI, 162, 134), CAB_SO = ipE(SORRI, 165, 126), OLHO_SO = ipE(SORRI, 159, 148);
const DIAM_SO = (0.6 * 354 * 2430) / 985 * DN / F; // diâmetro da cabeça em mundo
const LUZ_V = "brightness(0.95) sepia(0.12) saturate(0.98)";
const enfVira: FigJ[] = [fEnf("e4-enf17", { to: 549.3 }), fEnf("e4-enf17", { from: 549.3, flip: true })];
const camG5: Key[] = [kam(T_LAUGH, CAB_RI, DN, 1.28, [-60, 30]), kam(T_HOSP, CAB_RI, DN, 1.33, [-60, 30], 0, "l"),
  K(549.6, [0, 0], 0, 0, "io"), K(T_BEC, [6, 2], 0.05, 0, "l"),               // «in the middle of a hospital»: abre
  kam(551.2, CAB_SO, DN, 1.22, [-40, 40], 0, "io"), kam(T_REFLEX, CAB_SO, DN, 1.25, [-40, 40], 0, "l")];
const camadasG5 = (): Layer[] => [...cen(BERC), ...camadasDe(enfVira.map((f) => [f, D_N] as [FigJ, number])),
  plR(RI, LUZ_V, { to: T_BEC }, true), plR(SORRI, LUZ_V, { from: T_BEC }, true),
  olho(OLHO_SO, DN - 0.003, "", 550.6, T_REFLEX + 0.1, { tam: 16 }),
  lbl("?", [CAB_SO[0] + DIAM_SO * 0.95, CAB_SO[1] - DIAM_SO * 0.25], DN - 0.004, 40, 550.9, T_REFLEX + 0.1, pulsos(551.45, T_REFLEX, 0.55))];
const focoG5 = foco([[0, DN], [T_HOSP + 0.1, D_N], [T_BEC, DN]], 0.4);
const g5a: Shot = { a: T_LAUGH, b: T_HOSP, fade: 0, hits: [T_LAUGH], tone: TOM, focus: focoG5, cam: camG5, atmos: ATM, layers: camadasG5() };
const g5b: Shot = { ...g5a, a: T_HOSP, b: T_REFLEX, hits: undefined };

// ---------- g6 · a mãe entra; «It's a reflex, honey» ----------
// ela na cadeira de rodas à direita do berço, um pouco atrás (fatia do chão do meio), olhando para eles; ele atrás do
// berço, sorrindo (as mãos nos bolsos ficam atrás do colchão), a irmã segurando o dedo dele
export const F_MAE: FigJ = { src: "e4-mae-cadeira", px: 1010, py: 830, hpx: 440, filtro: "brightness(0.9) sepia(0.16)" };
const D_MAE = 10.85;
const entraMae = (t: number) => ({ dx: 90 * (1 - outC(lin(t, 552.75, 552.89))) });
const MAE_CAB: V2 = Wp(F_MAE.px - (F_MAE.hpx * 754) / 999 / 2 + 0.463 * (F_MAE.hpx * 754) / 999, F_MAE.py - F_MAE.hpx + 0.158 * F_MAE.hpx, D_MAE);
const tamB = alt(30, D_MAE), ponta: V2 = [MAE_CAB[0] + alt(30, D_MAE), MAE_CAB[1] - alt(62, D_MAE)];
const g6: Shot = { a: T_REFLEX, b: T_KNOW, fade: 0, tone: TOM, focus: D_C, atmos: ATM,
  layers: [...cen(BERC), ...camadasDe([[fEnf("e4-enf17", { flip: true }), D_N], [{ ...F_MAE, from: 552.75, mv: entraMae }, D_MAE],
    [fVoce("e4-v17-sorri", { flip: true }), D_C + 0.02], [fBerco("e4-irma-segura"), D_C]]), ...naCena(CAIDO, D_CH),
    balao("It's a reflex, honey, they all do it.", ponta, D_MAE, 552.78, 555.3, "d", { tam: tamB, larg: 22 }),
    balao("You did it too, on your very first day,", ponta, D_MAE, T_DID, 558.1, "d", { tam: tamB, larg: 22 }),
    balao("you grabbed my finger and wouldn't let go.", ponta, D_MAE, T_GRAB, 560.8, "d", { tam: tamB, larg: 22 })],
  cam: [kam(T_REFLEX, Wp(850, 520, D_C), D_C, 1.1), kam(553.7, Wp(880, 516, D_C), D_C, 1.12, [0, 0], 0, "io"),
    kam(T_KNOW, Wp(892, 514, D_C), D_C, 1.14, [0, 0], 0, "l")] };

// ---------- g7 · ele olhando a mãe; g9 · os dois ----------
const MAE_NO_FUNDO = (): Layer[] => naCena(F_MAE, D_MAE);
const g7: Shot = { a: T_KNOW, b: T_BOTTLE, fade: 0, tone: TOM, focus: DN, atmos: ATM,
  layers: [...cen(BERC), ...MAE_NO_FUNDO(), plR(SORRI, LUZ_V, {}, true)],
  cam: [kam(T_KNOW, CAB_SO, DN, 1.2, [-40, 40]), kam(T_BOTTLE, CAB_SO, DN, 1.26, [-40, 40], 0, "l")] };
// ⚡ «bottle»: o S1 de t3 (bebê com a mamadeira, plano fechadíssimo) com as mesmas camadas e a mesma câmera, deslocado para que o
// impacto de t3 (44,48) caia em «bottle»; sem o «IQ ∞» (o contador DAY 1 é o único texto)
const S1 = T3[0], DT = T_BOTTLE - 44.48;
const g8: Shot = { ...S1, a: T_BOTTLE, b: T_17, fade: 0, hits: [T_BOTTLE], layers: S1.layers.filter((l) => !l.html),
  cam: S1.cam.map((k) => [k[0] + DT, ...k.slice(1)] as Key) };
// plano de dois: ele de perto à esquerda, ela na cadeira à direita olhando para cima; a câmera abre devagar e o foco passa a ela
const g9: Shot = { a: T_17, b: T_CORNER, fade: 0, tone: TOM, atmos: ATM, focus: foco([[0, DN], [567.7, D_MAE]], 0.6), // o foco passa dele para ela em «your mom»
  layers: [...cen(BERC), ...MAE_NO_FUNDO(), plR(SORRI, LUZ_V, {}, true)],
  cam: [kam(T_17, CAB_SO, DN, 1.1, [-130, 60]), kam(567.0, CAB_SO, DN, 1.02, [-330, 30], 0, "io"), kam(T_CORNER, CAB_SO, DN, 1.04, [-326, 30], 0, "l")] };

// ---------- g10 · 👁 o olho: DAY 6,209 → DAY 6,210 ? ----------
const ROSTO = pl("e4-v17-rosto", DN, 1300, [326, 241], [0, 0]);
const OLHO_R = ip(ROSTO, 517, 272), FACE_R = ip(ROSTO, 326, 300);
const g10: Shot = { a: T_CORNER, b: T_DADA, fade: 0.25, tone: TOM, focus: DN, atmos: ATM,
  layers: [BG(BERC, D_FOTO), plR(ROSTO, LUZ_V),
    // 👁 o brilho no olho e o número ao lado dele, logo fora da cabeça (não por cima do rosto)
    olho(OLHO_R, DN - 0.003, "", 570.95, T_DADA, { tam: 17 }),
    lbl("DAY 6,209", ip(ROSTO, 727, 262), DN - 0.004, 18, T_6209, T_6210),
    lbl("DAY 6,210", ip(ROSTO, 727, 262), DN - 0.004, 18, T_6210, T_DADA, [T_6210]),
    lbl("?", ip(ROSTO, 868, 262), DN - 0.004, 20, 581.25, T_DADA, pulsos(581.8, T_DADA, 0.5))],
  cam: [kam(T_CORNER, FACE_R, DN, 1.0), kam(572.6, OLHO_R, DN, 1.5, [-170, 0], 0, "io"), kam(T_ANDFOR, OLHO_R, DN, 1.53, [-170, 0], 0, "l"),
    kam(578.3, OLHO_R, DN, 1.4, [-230, 10], 0, "io"), kam(T_DADA, OLHO_R, DN, 1.42, [-230, 10], 0, "l")] };

// ---------- g11 · o pai do lado de fora da janela da esquerda ----------
// o vidro da esquerda (px 0–168 × 0–265 da foto, borda de baixo inclinada); ele atrás do vidro, do peito para cima (o peitoril
// corta a jaqueta), no terço esquerdo do quadro (a borda da foto não deixa centrá-lo); recortado no vidro, na luz
// âmbar de dentro, com o reflexo do vidro por cima
const Vidro: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", clipPath: "polygon(0 0, 100% 0, 100% 92.5%, 0 100%)" }}>
    <Img src={staticFile("quiet/e4-pai-vidro-frente.png")} maxRetries={10}
      style={{ position: "absolute", left: "10%", top: "50%", width: "85%", height: "52.6%", filter: "brightness(0.88) sepia(0.2) saturate(0.95)", opacity: 0.93 }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0) 30%, rgba(255,236,200,.13) 42%, rgba(255,255,255,0) 52%, rgba(255,236,200,.07) 70%, rgba(255,255,255,0) 76%)" }} />
  </div>
);
const D_VID = D_FOTO - 0.01, VID_C = Wp(84, 132.5, D_VID);
const g11: Shot = { a: T_DADA, b: T_LIKE, fade: 0, tone: TOM, focus: D_FOTO,
  layers: [BG(BERC, D_FOTO), H((w, h) => <Vidro w={w} h={h} />, VID_C[0], VID_C[1], D_VID, alt(168, D_VID), alt(265, D_VID))],
  cam: [kam(T_DADA, Wp(275, 195, D_FOTO), D_FOTO, 2.6), kam(T_LIKE, Wp(276, 195, D_FOTO), D_FOTO, 2.62, [0, 0], 0, "l")] };

// ---------- g12 · ela; g13 · ele sorrindo ----------
const g12: Shot = { a: T_LIKE, b: T_DONT, fade: 0, tone: TOM, focus: D_C, atmos: ATM,
  layers: [...cen(BERC), ...naCena(fBerco("e4-irma-olha", { to: T_OLHA_FIM }), D_C), ...naCena(fBerco("e4-irma-segura", { from: T_OLHA_FIM }), D_C), ...naCena(CAIDO, D_CH)],
  cam: [kam(T_LIKE, Wp(736, 592, D_C), D_C, 3.75), kam(T_DONT, Wp(737, 590, D_C), D_C, 3.85, [0, 0], 0, "l")] };
const g13: Shot = { a: T_DONT, b: T_LARGO, fade: 0, tone: TOM, focus: DN, atmos: ATM,
  layers: [...cen(BERC), plR(SORRI, LUZ_V, {}, true)],
  cam: [kam(T_DONT, CAB_SO, DN, 1.18, [-80, 40]), kam(T_LARGO, CAB_SO, DN, 1.22, [-80, 40], 0, "l")] };

// ---------- g14 · o berçário inteiro; g15 · para fora pelo vidro, o 1º quadro do filme e a tela final ----------
// o que se vê pelo vidro no fim: a enfermeira, ele atrás do berço (sorrindo) e a irmã segurando o dedo dele, o chocalho caído
const FIGS_FIM: FigJ[] = [fEnf("e4-enf17", { flip: true }), fVoce("e4-v17-sorri", { flip: true }), fBerco("e4-irma-segura"), CAIDO];
const dsFim = [D_N, D_C + 0.02, D_C, D_CH];
const berçarioFim = (sharp: boolean, luz: null | undefined): Layer[] => [...cen(BERC, sharp), ...FIGS_FIM.flatMap((f, i) => naCena(f, dsFim[i], { sharp, luz }))];
const camG14: Key[] = [kam(T_LARGO, Wp(735, 450, D_C), D_C, 1.25), K(590.85, [0, 0], 0, 0, "io"), K(T_SO + 0.1, [0, 0], 0, 0)];
const g14a: Shot = { a: T_LARGO, b: 590.75, fade: 0.25, tone: TOM, focus: D_C, atmos: ATM, cam: camG14, layers: berçarioFim(false, undefined) };
const g14b: Shot = { a: 590.75, b: T_SO, fade: 0.2, tone: TOM, focus: D_C, cam: camG14, layers: berçarioFim(true, null) };
// no corredor: a mãe (virada para a janela, à esquerda) e o pai grudado no vidro, ambos na metade esquerda e fora do quadro
// no começo (o portal cheio = o berçário); a câmera faz o mergulho de t10 ao contrário até o 1º quadro do filme
const MAE_D = VOCE_D - 0.01, [MAE_X, MAE_Y] = Wp(380, 700, MAE_D), MAE_H = alt(320, MAE_D);
const PAI_D = D_PAR - 0.01, [PAI_X, PAI_Y] = Wp(530, 662, PAI_D), PAI_H = alt(415, PAI_D);
const mgIda = mergulho(T_SO, T_VOLTA, [CAPA.cam[1], CAPA.cam[2]], CAPA.cam[3], P_C, D_PAR, HP);
const mgVolta: Key[] = mgIda.map((k) => [T_SO + T_VOLTA - k[0], ...k.slice(1)] as Key).reverse();
mgVolta[mgVolta.length - 1] = [T_VOLTA, CAPA.cam[1], CAPA.cam[2], CAPA.cam[3], CAPA.cam[4], "o"];
const camG15: Key[] = [...mgVolta, [T_IF, CAPA.cam[1], CAPA.cam[2], CAPA.cam[3], CAPA.cam[4], "l"] as Key,
  kam(T_PARA, Wp(838, 560, D_FOTO), D_FOTO, 1.012, [0, 0], 0, "io"), kam(FIM + 0.1, Wp(838, 560, D_FOTO), D_FOTO, 1.012)];
const g15: Shot = { a: T_SO, b: FIM, fade: 0, tone: TOM, focus: VOCE_D, cam: camG15,
  layers: [...cen(CORR), janelaB({ from: T_SO - 1, t0: T_SO, t1: T_VOLTA, rev: true, figs: FIGS_FIM, claro: [0, 0.001] }),
    sombra("e4-mae-cadeira", MAE_X, MAE_Y, MAE_D, MAE_H, LUZ_COR, { flip: true }), fig("e4-mae-cadeira", MAE_X, MAE_Y, MAE_D, MAE_H, ESCURO, {}, true),
    sombra("e4-pai-vidro", PAI_X, PAI_Y, PAI_D, PAI_H, LUZ_COR), fig("e4-pai-vidro", PAI_X, PAI_Y, PAI_D, PAI_H, ESCURO)] };

export const SHOTS: Shot[] = [g1a, g1b, g2, g3, g4, g5a, g5b, g6, g7, g8, g9, g10, g11, g12, g13, g14a, g14b, g15];
export const CARTOES: CartaoReal[] = [];
// DAY 1 parado no lampejo da mamadeira
export const DIAS: Dia[] = [{ a: T_BOTTLE, b: T_17, de: 1, ate: 1, t0: T_BOTTLE - 2, t1: T_BOTTLE - 1 }];
