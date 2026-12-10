// Gancho v2 (0–18,6 s) do longo do Lustig: UMA câmera contínua. Café fatiado → recibo do Poisson → foto sépia de Chicago
// (portal) → escritório do Capone fatiado → quadro dourado na parede (portal) → salão do Crillon fatiado → janela → torre
// (a pilha de vendidos) → paletó preto (corte casado) → nomes rabiscados → o café, «París, 1925».
// Pedido do Lucas (09/12): «falta algo… diferencial»: impacto de anime nos pontos marcantes, câmera que passa de uma cena
// a outra sem corte, várias camadas, elementos que dão movimento. O gancho v1 continua em cap1.tsx.
import React from "react";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { BG, BGP, F, K, P, T, YELLOW, clamp, mergulho, outC } from "./kit";
import { DIM, asp, FACE, PX, Wp, plate, pt, face, Pg, H, useNow, lin, vida, figura, nitido, FONT, DS_CAFE, DS_ESC, DS_SAL, Retrato, portalL, Stamp, STAMPL, Recibo, Raios, Fundo, Fumaca, Cracha, GOLD, SIGN } from "./camadas";
import type { Fig, V2 } from "./camadas";


// =====================================================================================================================
// A · café fatiado (0 → 6,33): a torre vendida, recua pelas camadas até o Conde; o Poisson entra com o recibo; a câmera
// entra no recibo, segundo carimbo, e mergulha na foto sépia de Chicago presa nele.
// =====================================================================================================================
const T_AB = 190 / 30, T_BC = 313 / 30, T_DE = 446 / 30; // cortes no quadro exato (6,333 · 10,433 · 14,867)
const TOR: V2 = Wp(1140, 230, 33.23);                     // corpo da torre (fatia p1)
const CONDE_A = { x: Wp(560, 850, 10.6)[0], yF: Wp(560, 850, 10.6)[1], d: 10.6, hw: 509 };
const PO = "c1-poisson-recibo", PO_X = 140, PO_Y = 548, PO_D = 7.5, PO_H = 540;
// o Poisson entra andando pela direita (deslocamento em mundo) e balança até a câmera mergulhar
const poMove = (t: number): V2 => {
  const e = outC(lin(t, 1.72, 2.35)), bob = (1 - lin(t, 5.3, 5.8)) * Math.abs(Math.sin(t * 7)) * (t < 2.35 ? 10 : 3);
  return [(1 - e) * 760, -bob];
};
const mvW = (d: number) => (t: number) => { const [x, y] = poMove(t); return { dx: (x * F) / d, dy: (y * F) / d }; };
// a tinta do recibo, a foto (portal) e os carimbos, em frações da área útil do papel (0,27–0,73 × 0,32–0,49 da imagem)
const pap = (fx: number, fy: number): V2 => pt(PO, PO_X, 0.27 + 0.46 * fx, 0.32 + 0.17 * fy, PO_H, PO_Y);
const PAP_W = 0.46 * PO_H * asp(PO), PAP_H = 0.17 * PO_H;
const FOTO: V2 = pap(0.7, 0.5), FOTO_D = 7.48, FOTO_HP = (0.545 * PAP_H * F) / FOTO_D; // altura da foto vista em z = 0

// pessoas do escritório (B) e do salão (C), usadas também dentro das fotos/quadros
const ESC_CONDE: Fig = { src: "conde-apresenta", x: Wp(680, 880, 10.81)[0], yF: Wp(680, 880, 10.81)[1], d: 10.81, hw: 508, flip: true };
const ESC_CAPO: Fig = { src: "c1-capone-serio", x: Wp(880, 880, 10.81)[0], yF: Wp(880, 880, 10.81)[1], d: 10.81, hw: 520 };
const SAL_CONDE: Fig = { src: "conde-calmo", x: Wp(560, 745, 12.12)[0], yF: Wp(560, 745, 12.12)[1], d: 12.12, hw: 520 };
// o quadro dourado na parede do escritório (fatia do fundo) que é o salão
const QUADRO_D = 39.5, QUADRO_HP = 273, QUADRO: V2 = Wp(750, 180, QUADRO_D);
const quadroNaFoto = (sepia?: [number, number]) => { // o mesmo quadro desenhado dentro da foto do escritório, em px da pintura
  const [qx, qy] = plate(QUADRO[0], QUADRO[1], QUADRO_D), qh = QUADRO_HP / PX, qw = qh * 1.5;
  return <div style={{ position: "absolute", left: qx - qw / 2, top: qy - qh / 2 }}><Retrato bg="cen-crillon-salao" figs={[SAL_CONDE]} w={qw} h={qh} moldura="ouro" sepia={sepia} /></div>;
};

const camA: Key[] = [
  K(-0.1, [TOR[0], TOR[1] - 120], 20.2, -3), K(0.62, [TOR[0], TOR[1] - 20], 19.8, 0, "l"),
  K(0.7, [TOR[0], TOR[1] - 18], 19.75, 1.5, "o"), K(0.82, [TOR[0], TOR[1] - 15], 19.7, 0, "l"),
  K(1.5, [-130, 150], 2.2, 0, "o"), K(1.85, [-110, 160], 2.4, 0, "l"),
  K(2.6, [-40, 175], 2.6, 1, "io"), K(3.35, [70, 200], 3.5, 0, "o"),
  K(3.84, [80, 205], 3.7, 0, "l"), K(4.7, pap(0.4, 0.45), 6.25, -2, "io"), K(5.55, pap(0.52, 0.66), 6.3, 1, "l"),
  K(5.95, pap(0.54, 0.64), 6.35, 0, "l"),
  ...mergulho(5.98, T_AB, pap(0.54, 0.64), 6.36, FOTO, FOTO_D, FOTO_HP).slice(1),
];
const sA: Shot = { a: 0, b: T_AB, hits: [0.62, 5.82], atmos: { poeira: 26, seed: 3 },
  focus: (t) => (t < 0.85 ? 33 : t < 1.6 ? 33 - 22.4 * outC(lin(t, 0.85, 1.5)) : t < 2.2 ? 10.6 : t < 3.9 ? 10.6 - 3.1 * lin(t, 2.2, 2.6) : 7.5),
  layers: [FONT, ...BGP("prof/cen-cafe-paris", DS_CAFE),
    STAMPL("VENDIDA", Wp(1140, 250, 33)[0], Wp(1140, 250, 33)[1], 33, 900, 0.62, -8),
    H((w, h) => <Raios w={w} h={h} />, -723, 565, 9, 2600, 1700, { mv: (t) => ({ o: 1 - lin(t, 3.3, 3.9) }) }),
    { ...P("conde-chapeu", CONDE_A.x, CONDE_A.d, CONDE_A.hw), y: (CONDE_A.yF * F) / CONDE_A.d },
    { ...Pg(PO, PO_X, PO_Y, PO_D, PO_H, { life: 0, shadow: false }), mv: mvW(PO_D) },
    H((w, h) => <Recibo w={w} h={h} />, pap(0.5, 0.5)[0], pap(0.5, 0.5)[1], 7.49, PAP_W, PAP_H, { mv: mvW(7.49) }),
    STAMPL("VENDIDA", pap(0.3, 0.74)[0], pap(0.3, 0.74)[1], 7.485, PAP_W * 0.5, 1.95, -12, { mv: mvW(7.485) }),
    H((w, h) => <Stamp txt="2" from={5.82} rot={-14} w={w} h={h} redondo />, pap(0.22, 0.5)[0], pap(0.22, 0.5)[1], 7.483, PAP_H * 0.42, PAP_H * 0.42, { from: 5.82, mv: mvW(7.483) }),
    portalL((w, h) => <Retrato bg="cen-capone-escritorio" figs={[ESC_CONDE, ESC_CAPO]} w={w} h={h} moldura="foto" sepia={[6.0, 6.3]} dentro={quadroNaFoto()} />,
      FOTO[0], FOTO[1], FOTO_D, FOTO_HP, { mv: mvW(FOTO_D) })],
  cam: camA };

// =====================================================================================================================
// B · escritório do Capone fatiado (6,33 → 10,43): sai da foto, o maço, o soco no «Capone», a fumaça do charuto cobre a
// troca para o aperto de mão, «gracias» no sorriso, e a câmera sobe e mergulha no quadro dourado (o salão).
// =====================================================================================================================
const PAR: Fig = { src: "c1-capone-aperto", x: (ESC_CONDE.x + ESC_CAPO.x) / 2, yF: ESC_CONDE.yF, d: 10.81, hw: 560 };
const capFace = face("c1-capone-serio", ESC_CAPO.x, ESC_CAPO.hw, ESC_CAPO.yF);
const parCapo = pt(PAR.src, PAR.x, 0.741, 0.238, PAR.hw, PAR.yF);
const maco = pt("c1-capone-serio", ESC_CAPO.x, 0.12, 0.4, ESC_CAPO.hw, ESC_CAPO.yF);
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, hits: [8.3],
  focus: (t) => (t < 9.9 ? 10.81 : 10.81 + 28 * lin(t, 9.95, 10.4)),
  layers: [FONT, ...nitido(BGP("prof/cen-capone-escritorio", DS_ESC)),
    portalL((w, h) => <Retrato bg="cen-crillon-salao" figs={[SAL_CONDE]} w={w} h={h} moldura="ouro" />, QUADRO[0], QUADRO[1], QUADRO_D, QUADRO_HP),
    figura(ESC_CONDE, T_AB, 0.4, { to: 8.85 }), figura(ESC_CAPO, T_AB, 1.9, { to: 8.85 }),
    figura(PAR, 8.85, 0.8, { from: 8.85 }),
    H((w, h) => <Fumaca w={w} h={h} t0={8.62} />, maco[0] + 20, maco[1] - 60, 8.6, 700, 480, { from: 8.6, to: 9.45 })],
  cam: [K(T_AB, [0, 0], 0, 0), K(7.0, [20, 215], 3.2, 0, "o"), K(7.45, [30, 220], 3.5, 0, "l"),
    K(7.9, maco, 7.0, 0, "o"), K(8.1, [maco[0] + 30, maco[1] - 20], 7.2, 0, "l"),
    K(8.3, capFace, 8.0, 0, "o", 10), K(8.6, capFace, 7.8, -1, "l", 10),
    K(8.9, [60, 150], 6.3, 0, "o"), K(9.45, [PAR.x, 170], 4.5, 0, "io"),
    K(9.95, parCapo, 7.2, 0, "o"), ...mergulho(9.98, T_BC, parCapo, 7.25, QUADRO, QUADRO_D, QUADRO_HP).slice(0)] };

// =====================================================================================================================
// C · salão do Crillon fatiado (10,43 → 12,5): sai do quadro, avança até o Conde («EL CONDE» dourado, soco no «Conde»)
// e voa por ele e pela janela até a torre.
// =====================================================================================================================
const salFace = face("conde-calmo", SAL_CONDE.x, SAL_CONDE.hw, SAL_CONDE.yF);
const TORRE_SAL: V2 = Wp(990, 160, 40);
const sC: Shot = { a: T_BC, b: 12.35, fade: 0, hits: [11.63],
  focus: (t) => (t < 11.95 ? 12.12 : 12.12 + 27 * lin(t, 11.95, 12.5)),
  layers: [FONT, ...nitido(BGP("prof/cen-crillon-salao", DS_SAL)),
    T("  EL CONDE  ", -88, -80, 12.0, 36, 11.42, GOLD, 0.25, 12.02),
    figura(SAL_CONDE, T_BC, 2.3)],
  cam: [K(T_BC, [0, 0], 0, 0), K(11.25, [salFace[0] + 119, 3.4], 8.62, 0, "o"), K(11.6, [salFace[0] + 120, 5], 8.8, 0, "l"),
    K(11.75, [salFace[0] + 118, 4], 9.0, 1, "o"), K(11.95, [salFace[0] + 125, 0], 9.05, 0, "l"),
    K(12.6, [TORRE_SAL[0] - 100, TORRE_SAL[1] + 160], 29, 0, "i")] };

// =====================================================================================================================
// D · a pilha de vendidos no alto da torre (12,35 → 14,87): chega pela torre, revela o Conde no alto da pilha, empurra
// no «existido» e entra no paletó preto (corte casado com o plano seguinte).
// =====================================================================================================================
const G7 = 470, TOPO = G7 - 480 + 0.06 * 480, TRI = "c1-conde-triunfo", TRI_X = 135, TRI_Y = TOPO + 6, TRI_H = 380;
const triFace = face(TRI, TRI_X, TRI_H, TRI_Y), paleto1 = pt(TRI, TRI_X, 0.4, 0.42, TRI_H, TRI_Y);
const sD: Shot = { a: 12.35, b: T_DE, fade: 0.3, atmos: { poeira: 30, seed: 11, raios: { x: 0.86, ang: 24, forca: 0.45 } },
  focus: (t) => (t < 12.8 ? 10 : 7.64),
  layers: [FONT, BG("cen-torre-ferrugem", 10, 1600),
    Pg("c1-pilha", 140, G7, 7.6, 480, { life: 0 }),
    Pg(TRI, TRI_X, TRI_Y, 7.64, TRI_H)],
  cam: [K(12.15, [-720, -300], 5.0, -4), K(12.9, [130, -60], 0.6, 0, "o"), K(13.6, [128, -70], 0.8, 0, "l"),
    K(14.1, [triFace[0], triFace[1] + 140], 2.5, 2, "o"), K(14.5, [triFace[0] + 2, triFace[1] + 150], 2.8, 2, "l"),
    K(14.78, paleto1, 7.3, 0, "i"), K(T_DE + 0.1, [paleto1[0] + 2, paleto1[1] + 1], 7.33, 0, "l")] };

// =====================================================================================================================
// E · ninguém sabe o nome (14,87 → 18,6): do paletó preto ao «shh», crachás rabiscados, «?», soco no «verdad»; a escuridão
// se abre e a câmera entra no café, «PARÍS · 1925».
// =====================================================================================================================
const SEG = "conde-segredo", SEG_X = 104.5, SEG_Y = 371.5, SEG_D = 5.5;
const segFace = face(SEG, SEG_X, 520, SEG_Y), paleto2 = pt(SEG, SEG_X, 0.36, 0.5, 520, SEG_Y);
const placa = Wp(420, 300, 13.5);
const sE: Shot = { a: T_DE, b: 18.6, fade: 0, hits: [17.03], atmos: { poeira: 22, seed: 17, raios: { x: 0.86, ang: 24, forca: 0.45 } },
  focus: (t) => (t < 17.4 ? SEG_D : SEG_D + 8 * lin(t, 17.4, 18.3)),
  layers: [FONT, ...BGP("prof/cen-cafe-paris", DS_CAFE),
    H((w, h) => <Fundo w={w} h={h} bg="radial-gradient(ellipse at 55% 45%, rgba(20,10,4,.5) 0, rgba(12,6,3,.78) 45%, rgba(5,2,1,.92) 80%)" />, -80, -120, 5.8, 1700, 1100,
      { mv: (t) => ({ o: 1 - lin(t, 17.35, 18.05) }) }),
    T("PARÍS · 1925", placa[0], placa[1], 13.5, 64, 18.19, SIGN, 0.4),
    Pg(SEG, SEG_X, SEG_Y, SEG_D, 520),
    T("?", 290, -70, 5.7, 300, 16.45, YELLOW, 0, 17.6),
    H((w, h) => <Cracha txt={null} from={15.66} risca={15.85} rot={-8} w={w} h={h} />, -176, -157, 5.65, 170, 74, { from: 15.66, to: 17.6 }),
    H((w, h) => <Cracha txt="Robert Duval" from={15.95} risca={16.25} rot={6} w={w} h={h} />, 250, -186, 5.65, 185, 74, { from: 15.95, to: 17.6 }),
    H((w, h) => <Cracha txt={null} from={16.23} risca={16.4} rot={4} w={w} h={h} />, -164, -20, 5.65, 160, 70, { from: 16.23, to: 17.6 })],
  cam: [K(T_DE, paleto2, 5.22, 0), K(15.45, segFace, 3.6, 0, "o"), K(15.6, segFace, 3.55, 0, "l"),
    K(16.2, [30, -60], 1.6, 0, "o"), K(16.95, [35, -62], 1.75, 1, "l"),
    K(17.15, [segFace[0] - 20, segFace[1] + 10], 3.0, -1, "o"), K(17.35, [segFace[0] - 25, segFace[1] + 12], 3.05, 0, "l"),
    K(18.8, [-300, -270], 3.0, -1, "io")] };

export const SHOTS: Shot[] = [sA, sB, sC, sD, sE];
