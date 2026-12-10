// Plano de teste do kit do Quiet Armor no filme em camadas (10/12/2026), ≈ 8,4 s sem voz, para quadros parados.
// Convés de um barquinho de passeio (foto fatiada, paralaxe) → «você» entra seco → a câmera fecha no pote de jujubas → o
// olhar do QI mede as camadas (11 × 38), o anel marca o amassado (−12), a conta sobe a 406 com impacto de anime → o
// capitão espantado fala → plano fechado no olho de «você» com o número → cartão REAL → mergulho no reflexo do vidro do
// pote → a praia do naufrágio (portal) enche o quadro → «você» na areia e o cartão do título.
import type { Key, Shot } from "../ponzi/motor";
import { BG, BGP, F, K, TOM, aposImpacto, mergulho } from "./kit";
import { DS_CONVES, DS_PRAIA, PX, Wp, asp, boneco, face, nitido, olhoDe, pt, seca } from "./camadas";
import type { Luz, V2 } from "./camadas";
import { anel, balao, conta, liga, medida, olho, reflexo, rotulo } from "./pecas";
import type { CartaoReal } from "./pecas";

const alt = (px: number, d: number) => (px * PX * d) / F; // altura em mundo de algo com px de altura na foto, na fatia d
const dist = (alturaMundo: number, telaPx: number) => (alturaMundo * F) / telaPx; // distância da câmera para essa altura na tela

// FATIADO = false: cada cenário é a foto inteira numa camada só (sem paralaxe; foi assim que a prancha de 10/12 saiu).
// true quando public/quiet/prof tiver as 5 fatias + -prof.json dos dois cenários E DS_CONVES/DS_PRAIA em camadas.tsx
// tiverem os d reais. O fatiamento do teste não terminou em 10/12: o LaMa do p0 do convés levou SIGTERM com a VM sem
// memória (carga 170) e a praia foi parada no p2 para não disputar com as cenas do ep. 4.
const FATIADO = false;

// ---------- tempos ----------
const T_VOCE = 0.5, T_POSE = 1.05, T_HIT = 3.6, CORTE = 3.85, T_CAP = 4.35, T_AB = 7.25, T_VOCE2 = 7.6, T_TIT = 7.75;
export const DUR = 8.4;

// ---------- o convés (fatiado) ----------
const [, , D2] = DS_CONVES;
const LUZ_C: Luz = { ang: -30, comp: 0.3, forca: 0.38 }; // no convés as sombras caem para a frente e para a esquerda
const VOCE_D = D2 - 0.05, [VOCE_X, VOCE_Y] = Wp(880, 632, VOCE_D), VOCE_H = alt(392, VOCE_D);
const POTE_D = D2 - 0.08, [POTE_X, POTE_Y] = Wp(1150, 421, POTE_D), POTE_H = alt(125, POTE_D), POTE_W = POTE_H * asp("pote");
const CAP_D = D2 - 0.03, [CAP_X, CAP_Y] = Wp(560, 590, CAP_D), CAP_H = alt(357, CAP_D);
const pj = (fx: number, fy: number) => pt("pote", POTE_X, fx, fy, POTE_H, POTE_Y);

// o olhar do QI no pote
const JAR: V2 = pj(0.5, 0.52), Z_JAR = POTE_D - dist(POTE_H, 640);
const ESP = POTE_H * 0.006, TAM = POTE_H * 0.1;
const NUM: V2 = [pj(1, 0.5)[0] + POTE_W * 1.15, pj(0.5, 0.6)[1]];
// o capitão em plano médio, à esquerda do quadro; o balão à direita da cabeça
const capCab = face("capitao-espanto", CAP_X, CAP_H, CAP_Y), Z_CAP = CAP_D - dist(CAP_H, 760);
const CAP_ALVO: V2 = [CAP_X + (960 - 700) * (CAP_D - Z_CAP) / F, CAP_Y - CAP_H * 0.5];
// plano fechado no olho de «você» (pose da mão no queixo): a cabeça com ≈ 430 px, o olho à esquerda do centro
const OLHO: V2 = olhoDe("voce-queixo", VOCE_X, VOCE_H, VOCE_Y, 1), Z_OLHO = VOCE_D - dist(VOCE_H * 0.1275, 430);
const OLHO_ALVO: V2 = [OLHO[0] + (160 * (VOCE_D - Z_OLHO)) / F, OLHO[1] + (40 * (VOCE_D - Z_OLHO)) / F];
// o reflexo da praia no vidro do pote (portal de saída)
const REF: V2 = pj(0.42, 0.42), REF_D = POTE_D - 0.01, REF_HP = Math.max((0.36 * 1400) / REF_D, (POTE_W * 0.75 * F) / REF_D / 1.5);
const Z_REF = POTE_D - dist(POTE_H, 560);

const camA: Key[] = [
  K(0, [-90, 40], 1.4), K(1.15, [70, 20], 1.75, 0, "io"),
  K(2.05, [JAR[0] + POTE_W * 0.9, JAR[1]], Z_JAR, 0, "io"), K(2.9, [JAR[0] + POTE_W * 0.75, JAR[1] - 8], Z_JAR + 0.15, 0, "l"),
  K(3.55, [JAR[0] + POTE_W * 1.0, JAR[1]], Z_JAR + 0.25, 0, "l"), K(3.9, [JAR[0] + POTE_W * 1.05, JAR[1]], Z_JAR + 0.27, 0, "l"),
  K(4.35, CAP_ALVO, Z_CAP, 0, "o"), K(5.2, [CAP_ALVO[0] + 15, CAP_ALVO[1] - 10], Z_CAP + 0.25, 0, "l"),
  K(5.6, OLHO_ALVO, Z_OLHO, 0, "o"), K(6.3, [OLHO_ALVO[0] - 4, OLHO_ALVO[1]], Z_OLHO + 0.12, 0, "l"),
  K(6.78, REF, Z_REF, 0, "io"),
  ...mergulho(6.8, T_AB, REF, Z_REF + 0.01, REF, REF_D, REF_HP).slice(1),
];
const sA: Shot = { a: 0, b: T_AB, fade: 0, hits: [T_HIT], tone: TOM,
  focus: (t) => (t < 3.95 ? POTE_D : t < 5.3 ? CAP_D : POTE_D),
  layers: [...(FATIADO ? BGP("prof/cen-conves", DS_CONVES) : [BG("cen-conves", D2)]),
    ...boneco("pote", POTE_X, POTE_Y, POTE_D, POTE_H, { luz: { ang: -36, comp: 0.1, forca: 0.3 } }),
    ...boneco([[-1e9, "voce-aponta"], [T_POSE, "voce-queixo"]], VOCE_X, VOCE_Y, VOCE_D, VOCE_H, { from: T_VOCE, mv: seca(T_VOCE, VOCE_D, -320), luz: LUZ_C }),
    ...boneco("capitao-espanto", CAP_X, CAP_Y, CAP_D, CAP_H, { from: T_CAP, mv: seca(T_CAP, CAP_D, -280), luz: LUZ_C }),
    // o olhar do QI: largura (11 por camada), altura (38 camadas), o amassado (−12), a ligação e a conta
    medida(pj(0.03, 0.62), pj(0.97, 0.62), POTE_D - 0.02, 2.2, "11", 4.0, { esp: ESP, tam: TAM }),
    medida(pj(-0.1, 0.985), pj(-0.1, 0.08), POTE_D - 0.02, 2.5, "38", 4.0, { esp: ESP, tam: TAM }),
    anel(pj(0.88, 0.355), POTE_D - 0.02, POTE_W * 0.2, 2.85, "−12", 4.0, { esp: ESP, tam: TAM * 0.85 }),
    liga(pj(1.03, 0.4), [NUM[0] - POTE_W * 0.45, NUM[1] - TAM * 0.2], POTE_D - 0.02, 3.15, 4.0, { esp: ESP * 0.8 }),
    rotulo("11 × 38 − 12", [NUM[0], NUM[1] - TAM * 1.35], POTE_D - 0.02, 3.15, 4.0, TAM * 0.62),
    conta(NUM, POTE_D - 0.02, 0, 406, 3.2, T_HIT - 3.2, 4.0, { tam: TAM * 1.7 }),
    balao("406?! Nobody's EVER guessed it!", [capCab[0] + CAP_H * 0.07, capCab[1] - CAP_H * 0.13], CAP_D, 4.5, 5.5, "d", { larg: 18, tam: CAP_H * 0.045 }),
    olho(OLHO, VOCE_D, "406", 5.6, 6.5, { tam: VOCE_H * 0.03 }),
    reflexo("cen-praia", REF, REF_D, REF_HP, 6.3, 6.8, T_AB)],
  cam: camA };
const a1: Shot = { ...sA, b: CORTE };
const a2: Shot = { ...sA, a: CORTE, hits: undefined, cam: aposImpacto(camA, CORTE, T_HIT, POTE_D, CORTE + 0.45) };

// ---------- a praia do naufrágio (o portal), fatiada ----------
const [, , , P3] = DS_PRAIA;
const LUZ_P: Luz = { ang: 60, comp: 0.3, forca: 0.45 }; // fim de tarde, sol baixo à esquerda: sombra longa para a direita
const V2_D = P3 - 0.05, [V2_X, V2_Y] = Wp(520, 790, V2_D), V2_H = alt(398, V2_D);
const sB: Shot = { a: T_AB, b: DUR, fade: 0, hits: [T_TIT], tone: TOM, focus: V2_D,
  layers: [...(FATIADO ? nitido(BGP("prof/cen-praia", DS_PRAIA)) : [BG("cen-praia", P3)]),
    ...boneco("voce-queixo", V2_X, V2_Y, V2_D, V2_H, { from: T_VOCE2, mv: seca(T_VOCE2, V2_D, 300), luz: LUZ_P })],
  cam: [K(T_AB, [0, 0], 0, 0), K(DUR, [60, 30], 1.0, 0, "io")] };

export const SHOTS: Shot[] = [a1, a2, sB];
export const CARTOES: CartaoReal[] = [{ src: "real/teste.jpg", a: 5.6, b: 7.15, w: 330, h: 330, fonte: "TEST · placeholder image, 2026" }];
export const TITULO = { txt: "YOU CAN COUNT ANYTHING.", amarela: "ANYTHING", from: T_TIT, to: DUR + 1, y: 190 };
