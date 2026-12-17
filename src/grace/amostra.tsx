// Grace longo · ep. 1 «The Two Fires» · amostra da abertura «a espada e o galo» (0–37,1 s), no filme em camadas.
// Voz pronta (narracao-v1, 0–36,6 s) com 0,5 s de entrada: o filme abre no golpe da espada, com o som, antes da 1ª palavra.
//
// v3 (Lucas, 17/12 02h18, à v2: «movimento rápido não é movimento bom e dinâmico […] ficou muito agitado, mas não
// necessariamente por uma questão boa e intencional […] variar o timing, velocidade, elementos como um diretor
// cinematográfico»): a câmera só anda com motivo e pousa; a pancada é corte seco, e o tranco fica só na violência
// (espada, orelha); passagens por dissolução; quem age são as pessoas, os bichos e as coisas da cena (soldados que
// avançam, Pedro que completa o golpe, Malco que cambaleia, galo que empina, Jesus que se vira, gaivotas e névoa).
//
// Planos: A jardim (espada) → B Malco (orelha) → B2 a lua (horas depois) → C pátio (jura, a moça, o pátio inteiro) →
// D1 o galo → D2 Jesus se vira no pórtico → E o olhar → F a fogueira de brasa e ἀνθρακιά → G a página real (João 21:9)
// → H1 a brasa sobe em fumaça → H2 a praia ao amanhecer → I o rosto de Pedro na pergunta → título (pecas.tsx).
import React from "react";
import type { Layer, Mv, Shot } from "../ponzi/motor";
import { BGP, F, K, outC } from "./kit";
import { H, Pg, Wp, pt } from "./camadas";
import { Brasas, Busto, Etiqueta, Foto, Gaivotas, LuzFogo, Nevoa, Nome, Pagina, Palavra, lin } from "./pecas";

export const OFF = 0.5;                 // entrada antes da voz
const o = (t: number) => t + OFF;       // tempo da voz (palavras.json) → tempo do filme
export const FIM = o(36.6);             // «Long» (cap. 1) começa em 36,78 da voz
export const T_TIT = o(31.95);          // título

// palavras-soco (começo exato da palavra): sword, ear, swore, crowed, looked
const [H_SWORD, H_EAR, H_SWORE, H_CROW, H_LOOK] = [o(0.42), o(2.64), o(4.66), o(8.84), o(11.22)];
const T_LUA = 4.35, T_GALO_FIM = 10.3;   // a lua entra depois de «A few hours»; o pórtico entra na pausa antes de «and Jesus»

type V2 = [number, number];
const DS_J = [40, 32.17, 20.17, 9.51, 6.0], DS_P = [40, 32.85, 23.24, 10.97, 6.0], DS_B = [40, 35.64, 17.07, 10.53, 6.0];
// cor e luz de cada cena nos recortes (o recorte vinha mais claro e neutro que a pintura: parecia colado)
const NOITE = "brightness(.8) saturate(.9) contrast(1.06)", FOGO = "brightness(.92) sepia(.1) saturate(1.05)", AURORA = "brightness(.97) saturate(1.04)";
// respira: só o peito sobe e desce (o balanço de fantoche da v2 somava agitação)
const respira = (k: number) => (t: number): Mv => ({ s: 1 + 0.004 * Math.sin(t * 1.5 + k) });
// pessoa de pé com os pés no ponto (px, py) da pintura, na fatia de profundidade d, com altura hp px vista em z = 0
const pe = (src: string, px: number, py: number, d: number, hp: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wp(px, py, d);
  return { L: Pg(src, x, y, d, (hp * d) / F, { life: 0, shadow: true, mv: respira(px), ...extra }), x, y, hw: (hp * d) / F };
};
const em = (src: string, p: { x: number; y: number; hw: number }, fx: number, fy: number, flip = false): V2 => pt(src, p.x, fx, fy, p.hw, p.y, flip);
const ease = (t: number, a: number, b: number) => outC(lin(t, a, b));

// =====================================================================================================================
// A · jardim à noite (0 → 3,14). Abre parado no meio do golpe; Pedro completa o golpe em «sword» (tranco: violência);
// o foco passa de Pedro a Jesus em «for Jesus» sem a câmera andar, e volta a Pedro em «cut off»; os soldados avançam
// com as tochas o tempo todo. A câmera só aproxima, devagar.
// =====================================================================================================================
const pA = pe("pedro-espada", 560, 830, 9.51, 640, { flip: true, tint: NOITE,
  mv: (t) => ({ rot: -2.5 + 4.5 * ease(t, H_SWORD - 0.12, H_SWORD + 0.1), dx: -14 + 20 * ease(t, H_SWORD - 0.12, H_SWORD + 0.12) }) });
const jA = pe("jesus-praia", 905, 640, 20.17, 300, { tint: NOITE });
const sA = pe("soldados", 1210, 665, 20.17, 300, { tint: NOITE, mv: (t) => ({ s: 1 + 0.03 * lin(t, 0, 5.2), dx: -16 * lin(t, 0, 5.2), dy: 6 * lin(t, 0, 5.2) - 2.5 * Math.abs(Math.sin(t * 4.2)) }) });
const rostoPA = em("pedro-espada", pA, 0.45, 0.2, true);
const tochas = (d: number, k = 1) => H((w, h) => <LuzFogo w={w} h={h} forca={0.5 * k} />, sA.x - 120, sA.y - 420, d, 900, 700);
const shotA: Shot = { a: 0, b: H_EAR, hits: [H_SWORD], atmos: { poeira: 8, seed: 5 },
  focus: (t) => (t < 1.3 ? 9.51 : t < 2.25 ? 9.51 + 10.66 * ease(t, 1.3, 1.75) : 20.17 - 10.66 * ease(t, 2.25, 2.7)),
  tone: "saturate(1.05) contrast(1.05)",
  layers: [...BGP("prof/cen-jardim", DS_J), jA.L, sA.L, tochas(20.0), pA.L,
    H((w, h) => <Nome w={w} h={h} de={0.6} ate={2.55} nome="SIMON PETER" sub="a fisherman, one of the twelve" />, rostoPA[0] + 450, rostoPA[1] - 70, 9.3, 560, 150)],
  cam: [K(0, [rostoPA[0] + 70, rostoPA[1] + 175], 2.35), K(H_EAR, [rostoPA[0] + 90, rostoPA[1] + 160], 3.05, 0, "l")] };

// =====================================================================================================================
// B · Malco (3,14 → 4,35): corte seco no golpe de «ear» (tranco: violência); ele cambaleia para trás e a câmera fica.
// B2 · a lua (4,35 → 5,16): «A few hours later» por dissolução, câmera quase parada, nuvem passando pela lua.
// =====================================================================================================================
const mB = pe("malco-orelha", 1060, 820, 9.51, 600, { flip: true, tint: NOITE,
  mv: (t) => ({ dx: 34 * ease(t, H_EAR, H_EAR + 0.45), rot: 3 * ease(t, H_EAR, H_EAR + 0.35) - 1.5 * ease(t, H_EAR + 0.35, H_EAR + 0.9) }) });
const rostoM = em("malco-orelha", mB, 0.81, 0.15, true);
const shotB: Shot = { a: H_EAR, b: T_LUA, fade: 0, hits: [H_EAR], focus: 9.51,
  layers: [...BGP("prof/cen-jardim", DS_J), sA.L, tochas(20.0, 0.9), mB.L,
    H((w, h) => <Nome w={w} h={h} de={H_EAR + 0.25} ate={T_LUA + 0.1} nome="MALCHUS" sub="servant of the high priest" lado="d" />, rostoM[0] - 330, rostoM[1] - 20, 9.3, 520, 150)],
  cam: [K(H_EAR, [rostoM[0] + 30, rostoM[1] + 100], 4.95), K(T_LUA + 0.3, [rostoM[0] + 28, rostoM[1] + 98], 5.1, 0, "l")] };
const LUA = Wp(926, 54, 40);
const shotB2: Shot = { a: T_LUA, b: H_SWORE, fade: 0.5, focus: 40,
  layers: [...BGP("prof/cen-jardim", DS_J),
    H((w, h) => <Nevoa w={w} h={h} cor="150,160,190" vel={40} forca={0.45} />, LUA[0] - 200, LUA[1] + 120, 36, 2600, 900)],
  cam: [K(T_LUA - 0.3, [LUA[0] * 0.8, LUA[1] * 0.84], 1.0), K(H_SWORE, [LUA[0] * 0.8, LUA[1] * 0.85], 1.25, 0, "l")] };

// =====================================================================================================================
// C · o pátio (5,16 → 9,34): corte seco em «swore» (sem tranco: o peso vem do corte e do som); Pedro jura com um
// solavanco do corpo; a câmera vai até a moça, motivada pelo dedo dela; e recua até o pátio inteiro, parado, em
// «At that moment, a rooster»: o quadro respira antes do galo.
// =====================================================================================================================
const pC = pe("pedro-jura", 470, 810, 10.97, 560, { flip: true, tint: FOGO,
  mv: (t) => ({ s: 1 + 0.025 * (1 - ease(t, H_SWORE, H_SWORE + 0.35)) + 0.004 * Math.sin(t * 1.5), rot: -1.5 * (1 - ease(t, H_SWORE, H_SWORE + 0.3)) }) });
const mC = pe("moca", 975, 795, 10.97, 520, { tint: FOGO, mv: (t) => ({ rot: -1.2 + 1.2 * ease(t, o(5.3), o(5.6)), s: 1 + 0.004 * Math.sin(t * 1.5) }) });
const sC = pe("soldados", 300, 712, 23.24, 250, { tint: FOGO });
const GALO_ROT = (t: number) => -4 * ease(t, o(9.25), o(9.45)) + 4 * ease(t, o(9.75), o(10.0));
const gC = pe("galo", 452, 182, 32.85, 150, { sharp: true, shadow: false, tint: NOITE, mv: (t) => ({ rot: GALO_ROT(t), s: 1 + 0.035 * Math.sin(Math.PI * lin(t, o(9.25), o(10.0))) }) });
const JC_D = 24;
const jCa = pe("jesus-costas", 1395, 612, JC_D, 300, { tint: FOGO, mv: (t) => ({ o: 1 - lin(t, o(10.2), o(10.5)), s: 1 + 0.003 * Math.sin(t * 1.4) }) });
const jCb = pe("jesus-olha", 1395, 612, JC_D, 300, { tint: FOGO, from: o(10.2), mv: (t) => ({ o: lin(t, o(10.2), o(10.5)), s: 1 + 0.003 * Math.sin(t * 1.4) }) });
const rostoPC = em("pedro-jura", pC, 0.42, 0.14, true);
const rostoMC = em("moca", mC, 0.65, 0.125), dedoMC = em("moca", mC, 0.02, 0.13);
const galoC: V2 = [gC.x + 40, gC.y - gC.hw * 0.55];
const jesusC: V2 = [jCa.x, jCa.y - jCa.hw * 0.72];
const FOGO_P = Wp(690, 770, 10.97);
const fogoP = (d: number, forca = 1): Layer[] => [
  H((w, h) => <LuzFogo w={w} h={h} forca={0.55 * forca} />, FOGO_P[0], FOGO_P[1] - 120, d, 1300, 900),
  H((w, h) => <Brasas w={w} h={h} n={12} seed={3} forca={0.8 * forca} />, FOGO_P[0], FOGO_P[1] - 260, d - 0.2, 380, 520)];
const PATIO = (extra: Layer[] = []): Layer[] => [...BGP("prof/cen-patio", DS_P), sC.L, gC.L, jCa.L, jCb.L, ...fogoP(10.9), pC.L, mC.L, ...extra];
const shotC: Shot = { a: H_SWORE, b: H_CROW, fade: 0,
  focus: (t) => (t < o(7.1) ? 10.97 : 10.97 + 4 * ease(t, o(7.1), o(8.4))),
  layers: PATIO([
    H((w, h) => <Nome w={w} h={h} de={o(5.95)} ate={o(7.5)} nome="A SERVANT GIRL" sub="“Art not thou also one of this man's disciples?”" />, rostoMC[0] - 40, rostoMC[1] - 170, 10.8, 560, 150)]),
  cam: [K(H_SWORE, [rostoPC[0] + 60, rostoPC[1] + 140], 4.55), K(H_SWORE + 0.45, [rostoPC[0] + 62, rostoPC[1] + 128], 4.75, 0, "o"),
    K(o(5.25), [rostoPC[0] + 66, rostoPC[1] + 126], 4.8, 0, "l"),
    K(o(6.1), [(rostoMC[0] + dedoMC[0]) / 2 + 30, rostoMC[1] + 120], 4.6, 0, "io"), K(o(6.95), [(rostoMC[0] + dedoMC[0]) / 2 + 34, rostoMC[1] + 118], 4.65, 0, "l"),
    K(o(8.25), [-120, 110], 0.55, 0, "io"), K(H_CROW, [-118, 108], 0.6, 0, "l")] };

// =====================================================================================================================
// D1 · o galo (9,34 → 10,3): corte seco em «crowed»; ele empina e canta; câmera parada.
// D2 · o pórtico (10,3 → 11,72): corte na pausa; Jesus, de mãos atadas, se vira (dissolve entre as duas poses em
// «turned»); a câmera entra devagar no arco até «looked».
// =====================================================================================================================
const shotD1: Shot = { a: H_CROW, b: o(T_GALO_FIM - OFF), fade: 0, focus: 32.85, layers: PATIO(),
  cam: [K(H_CROW, [galoC[0], galoC[1] + 30], 21.0), K(o(T_GALO_FIM - OFF), [galoC[0], galoC[1] + 26], 21.4, 0, "l")] };
const shotD2: Shot = { a: o(T_GALO_FIM - OFF), b: H_LOOK, fade: 0, focus: JC_D, layers: PATIO(),
  cam: [K(o(T_GALO_FIM - OFF), [jesusC[0] - 175, jesusC[1] + 70], 14.6), K(H_LOOK, [jesusC[0] - 150, jesusC[1] + 30], 16.4, 0, "io")] };

// =====================================================================================================================
// E · o olhar (11,72 → 13,9): corte seco em «looked»; sem tranco nem clarão: o golpe é o silêncio. Câmera parada,
// aproximando quase sem se notar.
// =====================================================================================================================
const shotE: Shot = { a: H_LOOK, b: o(13.4), fade: 0, focus: 10,
  layers: [
    H((w, h) => <Foto src="prof/cen-patio-p0.png" w={w} h={h} ww={w * 2.6} hh={h * 2.6} x={-w * 2.05} y={-h * 0.55} filtro="blur(16px) brightness(.5)" />, 0, 0, 14, 3400, 1950),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.3} />, 520, 200, 12, 1200, 1000),
    H((w, h) => <Busto src="jesus-close" w={w} h={h} />, 110, 170, 10, 1460 * (996 / 1494), 1460, { mv: (t) => ({ s: 1 + 0.003 * Math.sin(t * 1.4) }) })],
  cam: [K(H_LOOK, [110, -70], 0.45), K(o(13.4), [111, -82], 0.95, 0, "l")] };

// =====================================================================================================================
// F · a fogueira de brasa (13,9 → 18,4): dissolve do olhar para o pátio visto do alto, de onde Jesus estava; a câmera
// desce devagar até Pedro, que aquece as mãos («Peter stood»), pousa, e desce à brasa, onde ἀνθρακιά se escreve.
// =====================================================================================================================
const pF = pe("pedro-aquece", 880, 805, 10.97, 560, { tint: FOGO });
const maosF = em("pedro-aquece", pF, 0.05, 0.46), rostoPF = em("pedro-aquece", pF, 0.39, 0.12);
const BRASA = Wp(690, 800, 10.97);
const shotF: Shot = { a: o(13.4), b: o(17.9), fade: 0.7, focus: 10.97,
  layers: [...BGP("prof/cen-patio", DS_P), sC.L, ...fogoP(10.9), pF.L,
    H((w, h) => <Palavra txt="ἀνθρακιά" from={o(16.86)} write={0.6} size={150} w={w} h={h} />, BRASA[0] + 10, BRASA[1] - 330, 10.0, 900, 220),
    H((w, h) => <Palavra txt="a charcoal fire" from={o(17.2)} write={0.45} size={56} fonte="Garamond" cor="#f3e6cf" brilho="rgba(255,120,40,.55)" w={w} h={h} />,
      BRASA[0] + 10, BRASA[1] - 215, 10.0, 700, 90)],
  cam: [K(o(13.2), [-140, -280], 0.4), K(o(15.3), [(maosF[0] + rostoPF[0]) / 2 - 60, rostoPF[1] + 150], 4.2, 0, "io"),
    K(o(16.25), [(maosF[0] + rostoPF[0]) / 2 - 66, rostoPF[1] + 154], 4.3, 0, "l"),
    K(o(17.3), [BRASA[0] + 10, BRASA[1] - 252], 3.25, 0, "io"), K(o(17.9), [BRASA[0] + 10, BRASA[1] - 258], 3.35, 0, "l")] };

// =====================================================================================================================
// G · a prova (18,4 → 20,95): dissolve para a página real do Codex Sinaiticus (séc. IV, CC0) à luz do fogo, parada; a
// palavra ΑΝΘΡΑ/ΚΙΑΝ acende antes de «appears»; a etiqueta diz as duas passagens em «twice».
// =====================================================================================================================
const PAG_H = 940, PAG_W = PAG_H * (552 / 560);
const shotG: Shot = { a: o(17.9), b: o(20.45), fade: 0.5, focus: 10,
  layers: [
    H((w, h) => <Foto src="prof/cen-patio-p3.png" w={w} h={h} ww={w * 1.7} hh={h * 1.7} x={-w * 0.45} y={-h * 0.62} filtro="blur(14px) brightness(.45)" />, 0, 0, 14, 3400, 1950),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.45} />, -300, 420, 12, 1500, 900),
    H((w, h) => <Pagina w={w} h={h} acende={o(18.15)} />, -380, -10, 10, PAG_W, PAG_H, { mv: () => ({ rot: -0.8 }) }),
    H((w, h) => <Etiqueta w={w} h={h} from={o(19.0)} linhas={["ἀνθρακιά", "John 18:18 · the courtyard", "John 21:9 · the beach"]}
      nota={"Codex Sinaiticus, 4th century\nthis page: John 21:9"} notaDe={o(18.3)} />, 500, -40, 10, 760, 480),
    H((w, h) => <Brasas w={w} h={h} n={8} seed={8} forca={0.6} />, -200, 300, 8.5, 1400, 700)],
  cam: [K(o(17.7), [-230, -60], 1.3), K(o(20.45), [-150, -42], 1.6, 0, "l")] };

// =====================================================================================================================
// H1 · a mesma brasa do pátio (20,95 → 22,45): «The second time, weeks later» — parada um instante, e a câmera sobe
// devagar com a fumaça. H2 · a praia (22,45 → 28,4): sai da fumaça clara do amanhecer sobre a brasa com peixe e pão,
// recua e mostra Jesus de pé ao lado do fogo (em «Jesus is standing»), pousa; gaivotas e névoa no lago; aproxima
// devagar em «waiting for Peter».
// =====================================================================================================================
const shotH1: Shot = { a: o(20.45), b: o(21.95), fade: 0.5, focus: 10.97,
  layers: [...BGP("prof/cen-patio", DS_P), ...fogoP(10.9, 1.2)],
  cam: [K(o(20.2), [BRASA[0] + 10, BRASA[1] - 262], 3.4), K(o(21.0), [BRASA[0] + 8, BRASA[1] - 300], 3.45, 0, "l"), K(o(21.95), [BRASA[0], BRASA[1] - 700], 3.8, 0, "io")] };
const jH = pe("jesus-praia", 1080, 772, 10.53, 430, { flip: true, tint: AURORA });
const rostoJH = em("jesus-praia", jH, 0.51, 0.1, true);
const BRASA_B = Wp(600, 830, 6.0);
const shotH2: Shot = { a: o(21.95), b: o(27.9), fade: 0, atmos: { poeira: 10, seed: 21, raios: { x: 0.4, ang: -12, cor: "rgba(255,214,160,.5)", forca: 0.3 } },
  focus: (t) => (t < o(22.9) ? 6 : 6 + 4.53 * ease(t, o(22.9), o(23.6))),
  layers: [...BGP("prof/cen-praia", DS_B),
    H((w, h) => <Nevoa w={w} h={h} vel={14} forca={0.55} />, 0, -380, 34, 3000, 500),
    H((w, h) => <Gaivotas w={w} h={h} t0={o(22.2)} dur={6.5} />, 200, -700, 30, 2400, 600),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.35} />, BRASA_B[0], BRASA_B[1] - 60, 6.0, 900, 600),
    H((w, h) => <Brasas w={w} h={h} n={8} seed={13} forca={0.7} />, BRASA_B[0], BRASA_B[1] - 150, 5.9, 260, 360),
    jH.L],
  cam: [K(o(21.95), [BRASA_B[0] + 10, BRASA_B[1] - 60], 3.0), K(o(23.2), [180, 115], 1.2, 0, "io"),
    K(o(26.2), [176, 108], 1.35, 0, "l"), K(o(27.9), [rostoJH[0] - 140, rostoJH[1] + 190], 2.9, 0, "io")] };

// =====================================================================================================================
// I · o rosto de Pedro (28,4 → 32,45): dissolve; a pergunta segura nele, parado, à luz do fogo que tremula.
// =====================================================================================================================
const shotI: Shot = { a: o(27.9), b: T_TIT, fade: 0.6, focus: 10,
  layers: [
    H((w, h) => <Foto src="prof/cen-patio-p0.png" w={w} h={h} ww={w * 2.2} hh={h * 2.2} x={-w * 0.2} y={-h * 0.5} filtro="blur(18px) brightness(.38)" />, 0, 0, 14, 3400, 1950),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.45} />, -760, 380, 12, 1400, 1100),
    H((w, h) => <Busto src="pedro-close" w={w} h={h} />, -90, 190, 10, 1480 * (1024 / 1515), 1480, { mv: (t) => ({ s: 1 + 0.004 * Math.sin(t * 1.5) }) }),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.28} />, -330, -60, 9.9, 700, 900),
    H((w, h) => <Brasas w={w} h={h} n={8} seed={17} forca={0.7} />, -520, 200, 7.5, 900, 900)],
  cam: [K(o(27.6), [-90, -72], 0.2), K(T_TIT, [-94, -100], 0.85, 0, "l")] };

// impacto de cinema (sem linhas de anime nem negativo), e só nos golpes de violência
export const SHOTS: Shot[] = [shotA, shotB, shotB2, shotC, shotD1, shotD2, shotE, shotF, shotG, shotH1, shotH2, shotI]
  .map((S) => ({ ...S, impacto: "cinema" as const }));
// uma fumaça só: o mergulho do pátio para a praia (mais clara, do amanhecer, e mais lenta)
export const FUMACAS = [{ t0: o(21.3), pico: o(21.95), t1: o(22.9), claro: true }];
