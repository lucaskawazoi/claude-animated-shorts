// Grace longo · ep. 1 «The Two Fires» · amostra da abertura «a espada e o galo» (0–37,1 s), no filme em camadas.
// Voz pronta (narracao-v1, 0–36,6 s) com 0,5 s de entrada: o filme abre no golpe da espada, com o som, antes da 1ª palavra.
// Planos: A jardim (espada) → B Malco (orelha) → C pátio (jura, a moça, o galo, Jesus se vira no pórtico) → E o olhar
// (close) → F a fogueira de brasa e a palavra ἀνθρακιά → G a página real (João 21:9) → H1 a brasa sobe em fumaça →
// H2 a praia ao amanhecer, Jesus ao lado do fogo → I o rosto de Pedro na pergunta → J título.
import React from "react";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { BGP, F, K, P } from "./kit";
import { asp, H, Pg, Wp, pt } from "./camadas";
import { Brasas, Busto, Etiqueta, Foto, LuzFogo, Nome, Pagina, Palavra, lin } from "./pecas";

export const OFF = 0.5;                 // entrada antes da voz
const o = (t: number) => t + OFF;       // tempo da voz (palavras.json) → tempo do filme
export const FIM = o(36.6);             // «Long» (cap. 1) começa em 36,78 da voz
export const T_TIT = o(31.95);          // título

// golpes (começo exato da palavra-soco, ≥ 2 s entre eles): sword, ear, swore, crowed, looked
export const HITS = [o(0.42), o(2.64), o(4.66), o(8.84), o(11.22)];
const [H_SWORD, H_EAR, H_SWORE, H_CROW, H_LOOK] = HITS;

type V2 = [number, number];
const DS_J = [40, 32.17, 20.17, 9.51, 6.0], DS_P = [40, 32.85, 23.24, 10.97, 6.0], DS_B = [40, 35.64, 17.07, 10.53, 6.0];
// pessoa de pé com os pés no ponto (px, py) da pintura, na fatia de profundidade d, com altura hp px vista em z = 0
const pe = (src: string, px: number, py: number, d: number, hp: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wp(px, py, d);
  return { L: Pg(src, x, y, d, (hp * d) / F, { life: 0.6, shadow: false, ...extra }), x, y, hw: (hp * d) / F };
};
// ponto (fx, fy) da imagem de quem foi posto por pe()
const em = (src: string, p: { x: number; y: number; hw: number }, fx: number, fy: number, flip = false): V2 => pt(src, p.x, fx, fy, p.hw, p.y, flip);

// =====================================================================================================================
// A · jardim à noite (0 → 3,14): Pedro já no meio do golpe, as tochas atrás; impacto em «sword»; a câmera passa por
// Jesus, calmo entre os soldados, em «for Jesus».
// =====================================================================================================================
const pA = pe("pedro-espada", 560, 830, 9.51, 640, { flip: true, life: 0 });
const jA = pe("jesus-praia", 905, 640, 20.17, 300, { life: 0.4 });
const sA = pe("soldados", 1210, 665, 20.17, 300, { life: 0.3 });
const rostoPA = em("pedro-espada", pA, 0.45, 0.2, true), espadaA = em("pedro-espada", pA, 0.5, 0.05, true);
const jesusA = em("jesus-praia", jA, 0.5, 0.3);
const shotA: Shot = { a: 0, b: H_EAR, hits: [H_SWORD], atmos: { poeira: 14, seed: 5 },
  focus: (t) => (t < 1.45 ? 9.51 : 9.51 + 10.66 * lin(t, 1.45, 1.9)),
  tone: "saturate(1.05) contrast(1.05)",
  layers: [...BGP("prof/cen-jardim", DS_J),
    jA.L, sA.L,
    H((w, h) => <LuzFogo w={w} h={h} forca={0.5} />, sA.x - 120, sA.y - 420, 20.0, 900, 700),
    pA.L,
    H((w, h) => <Nome w={w} h={h} de={0.55} ate={2.5} nome="SIMON PETER" sub="a fisherman, one of the twelve" />, rostoPA[0] + 450, rostoPA[1] - 70, 9.3, 560, 150)],
  cam: [K(0, [rostoPA[0] + 40, rostoPA[1] + 120], 2.2, -2.5), K(H_SWORD - 0.05, [espadaA[0], espadaA[1] + 130], 3.4, 0, "o"),
    K(1.35, [espadaA[0] + 30, espadaA[1] + 140], 3.55, 0.5, "l"),
    K(2.0, [jesusA[0] - 120, jesusA[1] + 60], 3.2, 0, "io"), K(2.75, [jesusA[0] - 100, jesusA[1] + 55], 3.4, 0, "l"),
    K(H_EAR + 0.05, [jesusA[0] + 40, jesusA[1] + 50], 3.9, 1, "i")] };

// =====================================================================================================================
// B · Malco (3,14 → 5,16): corte seco no golpe de «ear»; a mão na orelha direita; «A few hours later» a câmera sobe
// para a lua.
// =====================================================================================================================
const mB = pe("malco-orelha", 1060, 820, 9.51, 600, { flip: true, life: 0.5 });
const rostoM = em("malco-orelha", mB, 0.81, 0.15, true);
const LUA = Wp(926, 54, 40);
const shotB: Shot = { a: H_EAR, b: H_SWORE, fade: 0, hits: [H_EAR],
  focus: (t) => (t < 4.35 ? 9.51 : 9.51 + 30 * lin(t, 4.35, 5.0)),
  layers: [...BGP("prof/cen-jardim", DS_J), sA.L,
    H((w, h) => <LuzFogo w={w} h={h} forca={0.45} />, sA.x - 120, sA.y - 420, 20.0, 900, 700),
    mB.L,
    H((w, h) => <Nome w={w} h={h} de={H_EAR + 0.2} ate={4.35} nome="MALCHUS" sub="servant of the high priest" lado="d" />, rostoM[0] - 330, rostoM[1] - 20, 9.3, 520, 150)],
  cam: [K(H_EAR, [rostoM[0] + 40, rostoM[1] + 110], 4.7, 1.5), K(H_EAR + 0.4, [rostoM[0] + 30, rostoM[1] + 95], 5.05, 0, "o"),
    K(4.3, [rostoM[0] + 22, rostoM[1] + 88], 5.2, 0, "l"),
    K(H_SWORE + 0.03, [LUA[0] * 0.75, LUA[1] * 0.8], 1.2, -1.5, "i")] };

// =====================================================================================================================
// C · pátio do sumo sacerdote (5,16 → 11,72): Pedro jura (impacto em «swore»); a câmera cruza a fogueira até a moça que
// aponta; sobe até o galo no pilar do portão (impacto em «crowed»); vira para o pórtico, onde Jesus, de mãos atadas,
// se vira (troca de pose em «turned»); impacto em «looked» = corte para o close.
// =====================================================================================================================
const pC = pe("pedro-jura", 470, 810, 10.97, 560, { flip: true, life: 0.5 });
const mC = pe("moca", 975, 795, 10.97, 520, { life: 0.5 });
const sC = pe("soldados", 300, 712, 23.24, 250, { life: 0.3 });
const gC = pe("galo", 452, 182, 32.85, 150, { life: 0.4, sharp: true });
const JC_D = 24, jC = pe("jesus-costas", 1395, 612, JC_D, 300, { life: 0.3, swap: [[o(10.22), "jesus-olha.png"]] });
const rostoPC = em("pedro-jura", pC, 0.42, 0.14, true), maoPC = em("pedro-jura", pC, 0.91, 0.06, true);
const rostoMC = em("moca", mC, 0.65, 0.125), dedoMC = em("moca", mC, 0.02, 0.13);
const galoC: V2 = [gC.x + 40, gC.y - gC.hw * 0.55];
const jesusC: V2 = [jC.x, jC.y - jC.hw * 0.72];
const FOGO_P = Wp(690, 770, 10.97);
const fogoP = (d: number, forca = 1): Layer[] => [
  H((w, h) => <LuzFogo w={w} h={h} forca={0.6 * forca} />, FOGO_P[0], FOGO_P[1] - 120, d, 1300, 900),
  H((w, h) => <Brasas w={w} h={h} n={22} seed={3} forca={forca} />, FOGO_P[0], FOGO_P[1] - 260, d - 0.2, 380, 520)];
const shotC: Shot = { a: H_SWORE, b: H_LOOK, fade: 0, hits: [H_SWORE, H_CROW],
  focus: (t) => (t < 7.7 ? 10.97 : t < 9.6 ? 10.97 + 21.9 * lin(t, 7.7, 9.2) : 32.85 - 8.85 * lin(t, 9.9, 10.9)),
  layers: [...BGP("prof/cen-patio", DS_P), sC.L, gC.L, jC.L, ...fogoP(10.9), pC.L, mC.L,
    H((w, h) => <Nome w={w} h={h} de={o(5.4)} ate={o(7.3)} nome="A SERVANT GIRL" sub="“Art not thou also one of this man's disciples?”" />, rostoMC[0] - 40, rostoMC[1] - 170, 10.8, 560, 150)],
  cam: [K(H_SWORE, [rostoPC[0] + 70, rostoPC[1] + 150], 4.3, -1.5), K(H_SWORE + 0.35, [rostoPC[0] + 60, rostoPC[1] + 120], 4.8, 0, "o"),
    K(o(5.2), [rostoPC[0] + 75, rostoPC[1] + 118], 4.95, 0, "l"),
    K(o(6.1), [(rostoMC[0] + dedoMC[0]) / 2 + 30, rostoMC[1] + 120], 4.55, 0, "io"), K(o(6.95), [(rostoMC[0] + dedoMC[0]) / 2 + 35, rostoMC[1] + 115], 4.7, 0, "l"),
    K(o(7.9), [-700, -700], 9.0, 0, "io"), K(H_CROW - 0.08, galoC, 21.2, 0, "o"), K(H_CROW + 0.6, [galoC[0] + 5, galoC[1] - 3], 21.6, 0, "l"),
    K(o(10.0), [jesusC[0] - 380, jesusC[1] + 120], 14.5, 0, "io"), K(H_LOOK - 0.05, [jesusC[0] - 170, jesusC[1] + 20], 17.0, 0, "o")] };

// =====================================================================================================================
// E · o olhar (11,72 → 13,9): corte seco no golpe de «looked»; o rosto segura, câmera quase parada.
// =====================================================================================================================
const shotE: Shot = { a: H_LOOK, b: o(13.4), fade: 0, hits: [H_LOOK], focus: 10,
  layers: [
    H((w, h) => <Foto src="prof/cen-patio-p0.png" w={w} h={h} ww={w * 2.6} hh={h * 2.6} x={-w * 2.05} y={-h * 0.55} filtro="blur(16px) brightness(.5)" />, 0, 0, 14, 3400, 1950),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.35} />, 520, 200, 12, 1200, 1000),
    H((w, h) => <Busto src="jesus-close" w={w} h={h} />, 110, 170, 10, 1460 * (996 / 1494), 1460, { mv: (t) => ({ s: 1 + 0.004 * Math.sin(t * 1.4) }) })],
  cam: [K(H_LOOK, [110, -60], 0.35), K(H_LOOK + 0.3, [110, -70], 0.55, 0, "o"), K(o(13.4), [112, -80], 1.0, 0, "l")] };

// =====================================================================================================================
// F · a fogueira de brasa (13,9 → 18,4): sai da fumaça; Pedro aquece as mãos (em «Peter stood»), a câmera desce até a
// brasa e a palavra ἀνθρακιά se escreve sobre ela em «a charcoal fire».
// =====================================================================================================================
const pF = pe("pedro-aquece", 880, 805, 10.97, 560, { life: 0.5 });
const maosF = em("pedro-aquece", pF, 0.05, 0.46), rostoPF = em("pedro-aquece", pF, 0.39, 0.12);
const BRASA = Wp(690, 800, 10.97);
const shotF: Shot = { a: o(13.4), b: o(17.9), fade: 0, focus: 10.97,
  layers: [...BGP("prof/cen-patio", DS_P), sC.L, ...fogoP(10.9), pF.L,
    H((w, h) => <Palavra txt="ἀνθρακιά" from={o(16.86)} write={0.45} size={150} w={w} h={h} />, BRASA[0] + 10, BRASA[1] - 330, 10.0, 900, 220),
    H((w, h) => <Palavra txt="a charcoal fire" from={o(17.1)} write={0.35} size={56} fonte="Garamond" cor="#f3e6cf" brilho="rgba(255,120,40,.55)" w={w} h={h} />,
      BRASA[0] + 10, BRASA[1] - 215, 10.0, 700, 90)],
  cam: [K(o(13.4), [-150, -260], 0.6), K(o(14.6), [-60, -60], 2.0, 0, "io"),
    K(o(15.55), [(maosF[0] + rostoPF[0]) / 2 - 60, rostoPF[1] + 150], 4.4, 0, "io"), K(o(16.5), [(maosF[0] + rostoPF[0]) / 2 - 80, rostoPF[1] + 160], 4.6, 0, "l"),
    K(o(17.1), [BRASA[0] + 10, BRASA[1] - 250], 3.2, 0, "io"), K(o(17.9), [BRASA[0] + 10, BRASA[1] - 262], 3.45, 0, "l")] };

// =====================================================================================================================
// G · a prova (18,4 → 20,95): a página real do Codex Sinaiticus (séc. IV, CC0) à luz do fogo; a palavra ΑΝΘΡΑ/ΚΙΑΝ
// acende em «appears»; a etiqueta diz as duas passagens em «twice». A página é João 21:9 (a 2ª vez).
// =====================================================================================================================
const PAG_H = 940, PAG_W = PAG_H * (552 / 560);
const shotG: Shot = { a: o(17.9), b: o(20.45), fade: 0, focus: 10,
  layers: [
    H((w, h) => <Foto src="prof/cen-patio-p3.png" w={w} h={h} ww={w * 1.7} hh={h * 1.7} x={-w * 0.45} y={-h * 0.62} filtro="blur(14px) brightness(.45)" />, 0, 0, 14, 3400, 1950),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.5} />, -300, 420, 12, 1500, 900),
    H((w, h) => <Pagina w={w} h={h} acende={o(18.15)} />, -380, -10, 10, PAG_W, PAG_H, { mv: (t) => ({ rot: -1.0 + 0.5 * lin(t, o(17.9), o(20.45)) }) }),
    H((w, h) => <Etiqueta w={w} h={h} from={o(19.0)} linhas={["ἀνθρακιά", "John 18:18 · the courtyard", "John 21:9 · the beach"]}
      nota={"Codex Sinaiticus, 4th century\nthis page: John 21:9"} notaDe={o(18.3)} />, 500, -40, 10, 760, 480),
    H((w, h) => <Brasas w={w} h={h} n={16} seed={8} forca={0.8} />, -200, 300, 8.5, 1400, 700)],
  cam: [K(o(17.9), [-330, -330], 0.9, 0), K(o(18.55), [-300, -60], 1.6, 0, "io"), K(o(19.1), [-150, -40], 1.4, 0, "io"), K(o(20.45), [-110, -40], 1.7, 0, "l")] };

// =====================================================================================================================
// H1 · a mesma brasa do pátio, de perto (20,95 → 22,45): «The second time, weeks later» — a câmera sobe na fumaça.
// =====================================================================================================================
const shotH1: Shot = { a: o(20.45), b: o(21.95), fade: 0.35, focus: 10.97,
  layers: [...BGP("prof/cen-patio", DS_P), ...fogoP(10.9, 1.3)],
  cam: [K(o(20.3), [BRASA[0] + 10, BRASA[1] - 262], 3.4, 0), K(o(21.95), [BRASA[0], BRASA[1] - 760], 3.9, 0, "i")] };

// =====================================================================================================================
// H2 · a praia ao amanhecer (22,45 → 28,4): sai da fumaça na brasa com peixe e pão; recua e mostra Jesus de pé ao lado
// do fogo (em «Jesus is standing»); abre no lago e no barco («on a beach at dawn»); pousa nele, que olha o barco
// («waiting for Peter»); mergulha na brasa.
// =====================================================================================================================
const jH = pe("jesus-praia", 1080, 772, 10.53, 430, { flip: true, life: 0.4 });
const rostoJH = em("jesus-praia", jH, 0.51, 0.1, true);
const BRASA_B = Wp(600, 830, 6.0);
const shotH2: Shot = { a: o(21.95), b: o(27.9), fade: 0, atmos: { poeira: 16, seed: 21, raios: { x: 0.4, ang: -12, cor: "rgba(255,214,160,.5)", forca: 0.35 } },
  focus: (t) => (t < o(22.9) ? 6 : 6 + 4.53 * lin(t, o(22.9), o(23.6))),
  layers: [...BGP("prof/cen-praia", DS_B),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.4} />, BRASA_B[0], BRASA_B[1] - 60, 6.0, 900, 600),
    H((w, h) => <Brasas w={w} h={h} n={14} seed={13} forca={0.8} />, BRASA_B[0], BRASA_B[1] - 150, 5.9, 260, 360),
    jH.L],
  cam: [K(o(21.95), [BRASA_B[0] + 10, BRASA_B[1] - 40], 3.0), K(o(23.3), [180, 120], 1.2, 0, "o"),
    K(o(24.6), [185, 118], 1.35, 0, "l"),
    K(o(25.9), [120, 30], 0.15, 0, "io"), K(o(26.4), [115, 28], 0.2, 0, "l"),
    K(o(27.2), [rostoJH[0] - 120, rostoJH[1] + 170], 4.0, 0, "io"), K(o(27.9), [rostoJH[0] - 118, rostoJH[1] + 168], 4.15, 0, "l")] };

// =====================================================================================================================
// I · o rosto de Pedro (28,4 → 32,45): a pergunta segura nele, à luz da fogueira, com brasas na frente.
// =====================================================================================================================
const shotI: Shot = { a: o(27.9), b: T_TIT, fade: 0.45, focus: 10,
  layers: [
    H((w, h) => <Foto src="prof/cen-patio-p0.png" w={w} h={h} ww={w * 2.2} hh={h * 2.2} x={-w * 0.2} y={-h * 0.5} filtro="blur(18px) brightness(.38)" />, 0, 0, 14, 3400, 1950),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.5} />, -760, 380, 12, 1400, 1100),
    H((w, h) => <Busto src="pedro-close" w={w} h={h} />, -90, 190, 10, 1480 * (1024 / 1515), 1480, { mv: (t) => ({ s: 1 + 0.005 * Math.sin(t * 1.6), dy: 2 * Math.sin(t * 1.6) }) }),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.32} />, -330, -60, 9.9, 700, 900),
    H((w, h) => <Brasas w={w} h={h} n={18} seed={17} forca={0.9} />, -520, 200, 7.5, 900, 900)],
  cam: [K(o(27.9), [-90, -70], 0.2), K(T_TIT, [-95, -110], 1.25, 0, "l")] };

// impacto de cinema (sem linhas de anime nem negativo): o crítico de fora leu as linhas como desenho animado (17/12)
export const SHOTS: Shot[] = [shotA, shotB, shotC, shotE, shotF, shotG, shotH1, shotH2, shotI].map((S) => ({ ...S, impacto: "cinema" as const }));
// as três fumaças que cobrem as trocas (em tela): close→pátio, brasa→página, brasa do pátio→brasa da praia
export const FUMACAS = [{ t0: o(13.05), pico: o(13.4), t1: o(13.95) }, { t0: o(17.5), pico: o(17.9), t1: o(18.35) }, { t0: o(21.35), pico: o(21.95), t1: o(22.6) }];
export { asp };
