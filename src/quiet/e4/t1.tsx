// Trecho 1 da abertura do ep. 4 «What If You Were Born With Infinite IQ?» (0 → 15,55 s da voz).
// A · 0 → 6,4 · o relance do fim: corredor do hospital à noite, «você» aos 17 de costas diante da janela do berçário, com o
//     chocalho na mão; a câmera chega andando. «smartest brain» (3,48): corte seco com impacto para o rosto dele refletido no
//     vidro, «IQ ∞» no canto do olho. «no idea what to do» (4,98): a mão com o chocalho em primeiro plano, o vidro aceso atrás.
// B · 6,38 → 7,5 · o mergulho de idade: o foco passa da mão para o vidro e a câmera entra pela janela; o berçário (com o
//     berço de «você» já dentro) enche o quadro. O contador gira de DAY 6,209 a DAY 1 · HOUR 4.
// C · 7,5 → 15,55 · o berçário: empurra até o berço, soco em «hungry» (9,00), desliza pelas duas fileiras («×12»), volta ao
//     berço («YOU»), sobe para a enfermeira lá no fundo, que anda devagar (o olhar do QI mede: «0.4 MPH»), e termina
//     empurrando para o berço de «você» em plano médio (o trecho 2 abre com corte seco para o rosto do bebê).
// Cenários por cen()/fat() de ./comum: sem fatias, tudo a d = 10; com fatias, conferir I_* abaixo em prof/<cen>-p0…p4.png.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { F, K, TOM, mergulho, outC } from "../kit";
import { H, PX, Wp, asp, boneco, face, lin, useNow } from "../camadas";
import type { Luz, V2 } from "../camadas";
import { anel, medida, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "./dia";
import { BERCO, cen, fat } from "./comum";

const alt = (px: number, d: number) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto, na fatia d
const dist = (mundo: number, tela: number) => (mundo * F) / tela; // distância da câmera para esse tamanho virar `tela` px
const mix = (a: V2, b: V2, k: number): V2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
// foco que passa de uma profundidade à outra em `dur` s a partir de cada tempo
const foco = (pts: [number, number][], dur = 0.3) => (t: number) => {
  let f = pts[0][1];
  for (const [a, d] of pts.slice(1)) if (t > a) f = f + (d - f) * outC((t - a) / dur);
  return f;
};

// ---------- tempos (palavras.json) ----------
const T_SMART = 3.48, T_NOIDEA = 4.98, T_BUT = 6.38, T_BERC = 7.5, T_HUNGRY = 9.0, FIM = 15.55;

// ---------- recorte com filtro de luz próprio (o recorte chapado na luz da foto), como camada HTML centrada ----------
const Recorte: React.FC<{ src: string; w: number; h: number; filtro?: string; flip?: boolean; mask?: string }> = ({ src, w, h, filtro, flip, mask }) => (
  <div style={{ width: w, height: h, WebkitMaskImage: mask, maskImage: mask }}>
    <Img src={staticFile(`quiet/${src}.png`)} maxRetries={10}
      style={{ width: w, height: h, display: "block", filter: filtro, transform: flip ? "scaleX(-1)" : undefined }} />
  </div>
);
// de pé com os pés em (xw, yF) na profundidade d, altura hw (a camada HTML do motor ancora no centro)
const fig = (src: string, xw: number, yF: number, d: number, hw: number, filtro: string, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Recorte src={src} w={w} h={h} filtro={filtro} />, xw, yF - hw / 2, d, hw * asp(src), hw, { sharp: false, ...extra });
// só a sombra no chão da foto (de boneco), para acompanhar o recorte com filtro
const sombra = (src: string, xw: number, yF: number, d: number, hw: number, luz: Luz, extra: { mv?: Layer["mv"]; from?: number; to?: number } = {}): Layer =>
  boneco(src, xw, yF, d, hw, { luz, ...extra })[0];

// ---------- A · o corredor, 17 anos depois ----------
const CORR = "e4-cen-corredor", BERC = "e4-cen-bercario";
// fatia da parede com a janela (conferir quando p0–p2 chegarem) e a do chão em que ele pisa (p3 = chão de py 640 a 870)
const I_PAREDE = 0, I_VOCE = 3;
const D_PAR = fat(CORR, I_PAREDE) - 0.02; // o vidro da janela (portal)
const V17 = "e4-v17-janela";
const VOCE_D = fat(CORR, I_VOCE) - 0.05, [VOCE_X, VOCE_Y] = Wp(610, 690, VOCE_D), VOCE_H = alt(430, VOCE_D);
const CAB = face(V17, VOCE_X, VOCE_H, VOCE_Y), CAB_D = VOCE_H * 0.19; // centro e diâmetro da cabeça dele
const LUZ_COR: Luz = { ang: -16, comp: 0.5, forca: 0.5 }; // a luz é a janela, à frente e à direita dele: sombra para trás
const ESCURO = "brightness(0.56) saturate(0.85) contrast(1.04)"; // de costas para a janela, no corredor escuro

// A1 · 0 → 3,48: a câmera chega andando, baixa e aberta → plano médio dele com a janela
const camA: Key[] = [K(0, Wp(800, 600, VOCE_D), 0.2, 0.8), K(T_SMART, Wp(700, 430, VOCE_D), VOCE_D - dist(VOCE_H, 800), 0, "l")];
const sA1: Shot = { a: 0, b: T_SMART, fade: 0, tone: TOM, focus: VOCE_D, cam: camA,
  layers: [...cen(CORR), sombra(V17, VOCE_X, VOCE_Y, VOCE_D, VOCE_H, LUZ_COR), fig(V17, VOCE_X, VOCE_Y, VOCE_D, VOCE_H, ESCURO)] };

// A2 · 3,48 → 4,98: corte seco com impacto: a nuca dele à esquerda, o rosto preocupado refletido no vidro à direita
const R_C: V2 = [CAB[0] + CAB_D * 2.3, CAB[1] + CAB_D * 0.05]; // centro da cabeça refletida
const RW = CAB_D * 1.25, RH = (RW * 898) / 708; // e4-v17-rosto (708 × 898): a cabeça ocupa ≈ 80% da largura
const R_CEN: V2 = [R_C[0] - 0.039 * RW, R_C[1] + 0.232 * RH]; // centro da camada (espelhada: cabeça em x 0,539, y 0,268)
const R_OLHO: V2 = [R_CEN[0] + (0.546 - 0.5) * RW, R_CEN[1] + (0.35 - 0.5) * RH]; // olho da direita no espelho
const VIDRO: V2 = Wp(799, 318, VOCE_D), VIDRO_W = alt(812, VOCE_D), VIDRO_H = alt(256, VOCE_D);
const Brilho: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(112deg, rgba(255,255,255,0) 28%, rgba(255,255,255,.10) 39%, rgba(255,255,255,.03) 45%, rgba(255,255,255,0) 50%, rgba(255,255,255,0) 63%, rgba(255,255,255,.07) 67%, rgba(255,255,255,0) 71%)" }} />
);
// o número no canto do olho, com o ∞ maior (no Anton ele é do tamanho de uma minúscula); entra seco como o de pecas.olho
export const Inf: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const q = lin(useNow(), from, from + 0.07), px = h / 1.5;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center" }}>
      <div style={{ ...rotuloCss(px), transform: `scale(${1.12 - 0.12 * outC(q)})`, transformOrigin: "0 50%",
        textShadow: `0 0 ${(px * 0.35).toFixed(1)}px rgba(255,210,63,.55), 0 ${(px * 0.04).toFixed(1)}px ${(px * 0.2).toFixed(1)}px rgba(0,0,0,.7)` }}>
        IQ <span style={{ fontSize: "1.6em", lineHeight: 0.5, verticalAlign: "-0.08em" }}>∞</span>
      </div>
    </div>
  );
};
const Z2 = VOCE_D - dist(CAB_D, 380), ALVO2: V2 = [CAB[0] + CAB_D * 1.25, CAB[1] + CAB_D * 0.35];
const camB: Key[] = [K(T_SMART, ALVO2, Z2), K(5.2, [ALVO2[0] + CAB_D * 0.22, ALVO2[1]], Z2 + (VOCE_D - Z2) * 0.08, 0, "l")];
const sA2: Shot = { a: T_SMART, b: T_NOIDEA, fade: 0, hits: [T_SMART], tone: TOM, cam: camB,
  focus: Z2 + 0.75 * (VOCE_D - Z2), // ele e o reflexo nítidos (sharp), o corredor e o berçário atrás do vidro desfocados
  layers: [...cen(CORR),
    H((w, h) => <Brilho w={w} h={h} />, VIDRO[0], VIDRO[1], VOCE_D + 0.005, VIDRO_W, VIDRO_H),
    H((w, h) => <Recorte src="e4-v17-rosto" w={w} h={h} flip filtro="brightness(0.92) contrast(0.92) saturate(0.85)"
      mask="linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0) 90%)" />, R_CEN[0], R_CEN[1], VOCE_D + 0.01, RW, RH, { mv: () => ({ o: 0.76 }) }),
    olho(R_OLHO, VOCE_D + 0.004, "", 3.62, 5.0, { tam: CAB_D * 0.3, lado: 1 }), // só o brilho no olho
    H((w, h) => <Inf w={w} h={h} from={3.62} />, R_OLHO[0] + CAB_D * 0.3 * (0.75 + 1.6), R_OLHO[1] - CAB_D * 0.3 * 0.55, VOCE_D + 0.003,
      CAB_D * 0.3 * 3.2, CAB_D * 0.3 * 1.5, { from: 3.62, to: 5.0 }),
    fig(V17, VOCE_X, VOCE_Y, VOCE_D, VOCE_H, ESCURO, { sharp: true })] };

// B · 4,98 → 7,5: a mão com o chocalho em primeiro plano (dissolve em movimento), o vidro aceso atrás; em «But first» o foco
// vai para o vidro e a câmera mergulha nele. O portal é o berçário COM o berço de «você» (igual ao 1º quadro do plano C).
const BEBE = "e4-bebe-berra";
const QUENTE = "brightness(0.86) sepia(0.22) saturate(1.02)"; // o recorte na luz âmbar do berçário
const Janela: React.FC<{ w: number; h: number; from: number; t0: number; t1: number; base: number }> = ({ w, h, from, t0, t1, base }) => {
  // o portal tem a altura do vidro (topo e base caem na moldura da janela); dos lados ele se funde no vidro com uma borda
  // macia que só fecha perto do fim do mergulho: sem retângulo duro («janela dentro da janela») no meio do caminho
  const NOW = useNow(), m = outC(lin(NOW, t0, t1 - 0.1)), mm = Math.pow(lin(NOW, t0, t1 - 0.06), 1.7), ent = lin(NOW, from, from + 0.3), fim = m >= 0.999;
  const E = 40 * (1 - mm);
  const mask = fim ? undefined : `linear-gradient(to right, rgba(0,0,0,0) 0%, #000 ${E.toFixed(2)}%, #000 ${(100 - E).toFixed(2)}%, rgba(0,0,0,0) 100%)`;
  const k = h / 1024, ph = BERCO.hpx, pw = ph * asp(BEBE);
  return (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative", opacity: fim ? 1 : ent * (base + (1 - base) * m), WebkitMaskImage: mask, maskImage: mask }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0",
        filter: fim ? undefined : `brightness(${(1 + 0.22 * (1 - m)).toFixed(3)}) saturate(${(1 + 0.25 * (1 - m)).toFixed(3)})` }}>
        <Img src={staticFile(`quiet/${BERC}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
        <Img src={staticFile(`quiet/${BEBE}.png`)} maxRetries={10}
          style={{ position: "absolute", left: BERCO.px - pw / 2, top: BERCO.py - ph, width: pw, height: ph, filter: QUENTE }} />
      </div>
    </div>
  );
};
const P_C: V2 = Wp(799, 318, D_PAR), HP = 348; // centro do vidro; altura do portal (o vidro tem 256 px de foto ≈ 350)
const Z3 = D_PAR - dist(alt(256, D_PAR), 480), ALVO3: V2 = Wp(659, 402, D_PAR); // o vidro com ≈ 480 px, em cima à direita
const D_MAO = Z3 + 3.9, MAO_H = (900 * 3.9) / F; // a mão a 3,9 da câmera, ≈ 900 px de altura, saindo pelo canto de baixo à esquerda
const MAO: V2 = [ALVO3[0] + ((323 - 960) * 3.9) / F, ALVO3[1] + ((680 - 540) * 3.9) / F];
const A3b = mix(ALVO3, P_C, 0.12), Z3b = Z3 + (D_PAR - Z3) * 0.06;
const camC: Key[] = [K(4.84, ALVO3, Z3), K(T_BUT, A3b, Z3b, 0, "l"), ...mergulho(T_BUT, T_BERC, A3b, Z3b, P_C, D_PAR, HP).slice(1)];
const sB: Shot = { a: T_NOIDEA, b: T_BERC, tone: TOM, cam: camC, focus: foco([[0, D_MAO], [6.28, D_PAR]], 0.35),
  layers: [...cen(CORR),
    { html: <Janela w={HP * 1.5} h={HP} from={6.0} t0={T_BUT} t1={T_BERC} base={0.55} />, w: HP * 1.5, h: HP,
      x: (P_C[0] * F) / D_PAR, y: (P_C[1] * F) / D_PAR, d: D_PAR, sharp: true, from: 6.0 },
    H((w, h) => <Recorte src="e4-mao-chocalho" w={w} h={h} filtro="brightness(0.8) sepia(0.16) saturate(0.95)" />,
      MAO[0], MAO[1], D_MAO, MAO_H * asp("e4-mao-chocalho"), MAO_H, { sharp: false })] };

// ---------- C · o berçário (4 horas de vida) ----------
const I_BERCO = 4, I_FILA = 2, I_ENF = 1; // fatias: chão da frente (berço), as fileiras, o fundo perto do balcão (conferir)
const D_C = fat(BERC, I_BERCO) - 0.05, [C_X, C_Y] = Wp(BERCO.px, BERCO.py, D_C), C_H = alt(BERCO.hpx, D_C);
const CAB_B = face(BEBE, C_X, C_H, C_Y), CAB_BD = C_H * asp(BEBE) * 0.29; // cabeça do bebê de «você» e o diâmetro dela
const D_ROW = fat(BERC, I_FILA) - 0.05;
const LUZ_B: Luz = { ang: 12, comp: 0.16, forca: 0.32 }; // luz de teto: sombra curta
const ENF = "e4-enf-anda", D_N = fat(BERC, I_ENF) - 0.05, [N_X, N_Y] = Wp(800, 392, D_N), N_H = alt(262, D_N), N_W = N_H * asp(ENF);
const T_ENF = 13.05, V_ENF = alt(28.4, D_N); // 0,4 mph ≈ 0,18 m/s ≈ 28 px de foto por segundo lá no fundo
const nx = (t: number) => N_X - V_ENF * Math.max(0, t - T_ENF);
const andar = (t: number) => ({ dx: (-V_ENF * Math.max(0, t - T_ENF) * F) / D_N }); // devagar, para a esquerda, sem balançar
const PE: V2 = [nx(14.2) - 0.32 * N_W, N_Y + 0.03 * N_H]; // o pé da frente dela quando a medida aparece

const camD: Key[] = [
  K(T_BERC, [0, 0], 0),                                                             // o portal = o berçário inteiro
  K(8.3, Wp(752, 640, D_C), D_C - dist(C_H, 1000), 0, "io"),                        // «you're four hours old»: o berço cresce
  K(T_HUNGRY, Wp(728, 600, D_C), D_C - dist(CAB_BD, 300), 0, "i"),                  // «hungry»: soco no rosto que berra
  K(9.55, Wp(726, 596, D_C), D_C - dist(CAB_BD, 318), 0, "l"),
  K(9.95, Wp(305, 410, D_ROW), D_ROW - dist(alt(580, D_ROW), 1920), 0, "o"),        // «Twelve babies»: a fileira da esquerda
  K(10.65, Wp(768, 430, D_ROW), D_ROW - dist(alt(1250, D_ROW), 1920), 0, "io"),     // «all screaming»: abre e mostra as duas fileiras
  K(11.35, Wp(1235, 398, D_ROW), D_ROW - dist(alt(580, D_ROW), 1920), 0, "io"),     // e fecha na da direita (sem passar pelo chão vazio)
  K(12.15, Wp(1222, 402, D_ROW), D_ROW - dist(alt(600, D_ROW), 1920), 0, "l"),
  K(12.45, Wp(810, 600, D_C), D_C - dist(CAB_BD, 240), 0, "o"),                     // «including you»
  K(13.0, Wp(802, 592, D_C), D_C - dist(CAB_BD, 252), 0, "l"),
  // «One nurse», lá no fundo, na metade de cima; o rosto do bebê inteiro embaixo (com as fatias, o berço de perto desce
  // mais que a enfermeira: a câmera mira mais baixo e abre um pouco)
  K(13.32, Wp(785, 420, D_N), D_N - dist(N_H, 430), 0, "o"),
  K(14.95, Wp(752, 424, D_N), D_N - dist(N_H, 446), 0, "l"),
  K(FIM, Wp(760, 640, D_C), D_C - dist(alt(286, D_C), 756), 0, "i"),               // termina empurrando para o berço
];
const focoD = foco([[0, D_C], [9.6, D_ROW], [12.2, D_C], [13.05, D_N], [14.98, D_C]], 0.3);
const ATMOS = { poeira: 5, seed: 3 };
const berco = (sharp: boolean): Layer[] => [sombra(BEBE, C_X, C_Y, D_C, C_H, LUZ_B, {}), fig(BEBE, C_X, C_Y, D_C, C_H, QUENTE, { sharp })];
// C1 · 7,5 → 9,0: fatias nítidas (iguais ao portal no corte)
const sC1: Shot = { a: T_BERC, b: T_HUNGRY, fade: 0, tone: TOM, cam: camD, focus: focoD, atmos: ATMOS,
  layers: [...cen(BERC, true), ...berco(true)] };
// C2 · 9,0 → 15,55: o mesmo plano (mesma câmera), agora com profundidade de campo; corte invisível no soco de «hungry»
const sC2: Shot = { a: T_HUNGRY, b: FIM, fade: 0, hits: [T_HUNGRY], tone: TOM, cam: camD, focus: focoD, atmos: ATMOS,
  layers: [...cen(BERC), ...berco(false),
    rotulo("×12", Wp(130, 300, D_ROW), D_ROW - 0.02, 9.72, 11.1, alt(42, D_ROW)),
    anel(CAB_B, D_C - 0.02, CAB_BD * 0.68, 12.22, "YOU", 13.15),
    sombra(ENF, N_X, N_Y, D_N, N_H, LUZ_B, { from: T_ENF, mv: andar }),
    fig(ENF, N_X, N_Y, D_N, N_H, "brightness(0.84) sepia(0.2)", { from: T_ENF, mv: andar }),
    medida(PE, [PE[0] - alt(95, D_N), PE[1]], D_N - 0.02, 14.2, "0.4 MPH", 15.25, { esp: alt(1.8, D_N), tam: alt(48, D_N), lado: -1 })] };

export const SHOTS: Shot[] = [sA1, sA2, sB, sC1, sC2];
export const CARTOES: CartaoReal[] = [];
// DAY 6,209 (17 anos) entra em 0,4 s; no mergulho gira até DAY 1 e ganha « · HOUR 4»; sai antes de «Twelve»
export const DIAS: Dia[] = [{ a: 0.4, b: 9.6, de: 6209, ate: 1, t0: T_BUT, t1: T_BERC, depois: " · HOUR 4" }];
