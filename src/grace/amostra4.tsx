// Grace longo · ep. 1 «The Two Fires» · v4 da abertura (0–37,1 s): a edição do Lumiverb na nossa arte pintada.
// Escolha do Lucas na Ilha GRLP1 (17/12 04h1x), depois da ficha video-styles/lumiverb/DNA.md: um plano por pedaço de
// frase (≈ 1,3 s), o tamanho muda a cada corte, câmera parada ou lenta, e em todo plano 2 ou 3 coisas se mexem
// (troca de pose em 5 quadros, multidão por cópia, fogo, fumaça, brasa, poeira, brilho, névoa, gaivota, reflexo);
// a cor muda a cada ato; quadro de impacto (preto com brilho → preto e branco com linhas) na orelha e no olhar.
// Mesma voz (narracao-v1) com 0,5 s de entrada.
import React from "react";
import type { Layer, Mv, Shot } from "../ponzi/motor";
import { BGP, F, K, outC } from "./kit";
import { H, Pg, Wp, pt } from "./camadas";
import { Brasas, Busto, Etiqueta, Foto, Gaivotas, LuzFogo, Nevoa, Pagina, Palavra, lin } from "./pecas";
import { Brilho, FumacaSobe, PoeiraGolpe, Quadrinho, Reflexo } from "./pecas4";
import type { Rotulo } from "./pecas4";

export const OFF = 0.5;
const o = (t: number) => t + OFF;
export const FIM = o(36.6), T_TIT = o(31.95);
export const IMPACTOS = [o(2.64), o(11.22)];   // «ear», «looked»

type V2 = [number, number];
const DS_J = [40, 32.17, 20.17, 9.51, 6.0], DS_P = [40, 32.85, 23.24, 10.97, 6.0], DS_B = [40, 35.64, 17.07, 10.53, 6.0];
const NOITE = "brightness(.82) saturate(.9) contrast(1.06)", FOGO = "brightness(.92) sepia(.1) saturate(1.05)", AURORA = "brightness(.98) saturate(1.05)";
const TOM = { jardim: "saturate(1.18) contrast(1.08) brightness(.96)", lua: "saturate(1.1) brightness(.9) hue-rotate(-6deg)", patio: "sepia(.12) saturate(1.18) contrast(1.05)",
  olhar: "saturate(.72) contrast(1.12)", praia: "saturate(1.18) brightness(1.03)" };
const respira = (k: number) => (t: number): Mv => ({ s: 1 + 0.004 * Math.sin(t * 1.5 + k) });
const ease = (t: number, a: number, b: number) => outC(lin(t, a, b));
const pe = (src: string, px: number, py: number, d: number, hp: number, extra: Partial<Layer> = {}) => {
  const [x, y] = Wp(px, py, d);
  return { L: Pg(src, x, y, d, (hp * d) / F, { life: 0, shadow: true, mv: respira(px), ...extra }), x, y, hw: (hp * d) / F };
};
const em = (src: string, p: { x: number; y: number; hw: number }, fx: number, fy: number, flip = false): V2 => pt(src, p.x, fx, fy, p.hw, p.y, flip);
// câmera que olha o ponto (px, py) da pintura na fatia d, ampliando essa fatia m vezes
const mira = (t: number, px: number, py: number, d: number, m: number, rot = 0, e: "l" | "io" | "o" = "l") => K(t, Wp(px, py, d), d * (1 - 1 / m), rot, e);
const plano = (a: number, b: number, layers: Layer[], de: [number, number, number, number], ate: [number, number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ a, b, fade: 0, focus: de[2], layers, cam: [mira(a, ...de), mira(b, ...ate)], ...extra });
// troca de pose em 5 quadros (dissolve curto), no mesmo lugar
const troca = (a: string, b: string, px: number, py: number, d: number, hp: number, t0: number, ea: Partial<Layer> = {}, eb: Partial<Layer> = {}) => [
  pe(a, px, py, d, hp, { ...ea, mv: (t) => ({ ...(ea.mv?.(t) ?? respira(px)(t)), o: 1 - lin(t, t0, t0 + 0.17) }), to: t0 + 0.2 }).L,
  pe(b, px, py, d, hp, { ...eb, from: t0, mv: (t) => ({ ...(eb.mv?.(t) ?? respira(px)(t)), o: lin(t, t0, t0 + 0.17) }) }).L];
// soldados de tocha por cópia, andando para a câmera (escala cresce, balanço do passo), com a luz da tocha
const SOLD = [[960, 612, 205, 0], [1050, 600, 185, 1], [1140, 640, 225, 0], [1240, 622, 205, 1], [1335, 660, 240, 0], [880, 645, 215, 1], [1425, 604, 180, 1]];
const tropa = (d: number, tint: string, vel = 1): Layer[] => SOLD.flatMap(([px, py, hp, fl], i) => {
  const mv = (t: number): Mv => ({ s: 1 + 0.025 * vel * t, dx: -10 * vel * t * (fl ? -1 : 1) * 0.3, dy: 4 * vel * t - 3 * Math.abs(Math.sin(t * 4.4 + i)) });
  const p = pe("soldado-tocha", px, py, d, hp, { flip: !!fl, tint, mv });
  const [tx, ty] = em("soldado-tocha", p, 0.12, 0.05, !!fl);
  return [p.L, H((w, h) => <LuzFogo w={w} h={h} forca={0.38} />, tx, ty, d - 0.05, hp * 0.75 * d / F, hp * 0.75 * d / F)];
});
const FOGO_P = Wp(690, 770, 10.97), BRASA = Wp(690, 800, 10.97), BRASA_B = Wp(600, 830, 6.0);
const fogo = (d = 10.9, k = 1): Layer[] => [
  H((w, h) => <LuzFogo w={w} h={h} forca={0.6 * k} />, FOGO_P[0], FOGO_P[1] - 120, d, 1300, 900),
  H((w, h) => <FumacaSobe w={w} h={h} seed={3} forca={0.45 * k} />, FOGO_P[0] + 10, FOGO_P[1] - 520, d - 0.1, 420, 900),
  H((w, h) => <Brasas w={w} h={h} n={18} seed={3} forca={k} />, FOGO_P[0], FOGO_P[1] - 260, d - 0.2, 380, 520)];
const fundoBorrado = (src: string, x: number, y: number, brilho: number) =>
  H((w, h) => <Foto src={src} w={w} h={h} ww={w * 2.6} hh={h * 2.6} x={x * w} y={y * h} filtro={`blur(16px) brightness(${brilho})`} />, 0, 0, 14, 3400, 1950);
const close = (a: number, b: number, src: string, aspecto: number, fundo: Layer, xw: number, tom: string, extra: Layer[] = []): Shot => ({
  a, b, fade: 0, focus: 10, tone: tom,
  layers: [fundo, H((w, h) => <LuzFogo w={w} h={h} forca={0.4} />, xw - 600, 300, 12, 1300, 1100),
    H((w, h) => <Busto src={src} w={w} h={h} />, xw, 180, 10, 1480 * aspecto, 1480, { mv: (t) => ({ s: 1 + 0.004 * Math.sin(t * 1.5) }) }),
    H((w, h) => <LuzFogo w={w} h={h} forca={0.25} />, xw - 240, -60, 9.9, 700, 900), ...extra],
  cam: [K(a, [xw, -70], 0.3), K(b, [xw, -85], 0.75, 0, "l")] });

const JARDIM = BGP("prof/cen-jardim", DS_J), PATIO = BGP("prof/cen-patio", DS_P), PRAIA = BGP("prof/cen-praia", DS_B);
const PRAIA_SEM_FRENTE = PRAIA.slice(0, 4);

// ---------------------------------------------------------------------------------------------------------------------
// ato 1 · o jardim (azul da noite e laranja das tochas)
// ---------------------------------------------------------------------------------------------------------------------
const jesusJ = pe("jesus-praia", 830, 632, 20.17, 165, { tint: NOITE });
const S1 = plano(0, o(0.42), [...JARDIM, jesusJ.L, ...tropa(20.17, NOITE),
  ...troca("pedro-saca", "pedro-espada", 480, 965, 9.51, 760, o(0.12), { tint: NOITE }, { tint: NOITE, flip: true })],
  [760, 600, 20.17, 1.12], [760, 600, 20.17, 1.2], { tone: TOM.jardim, atmos: { poeira: 8, seed: 5 }, focus: 9.51 });
const S2_CAM = Wp(600, 300, 20.17), S2_Z = 20.17 * (1 - 1 / 1.15), S2_D = S2_Z + 3.4;
const pS2 = { L: Pg("pedro-espada", S2_CAM[0] + (700 - 960) * (S2_D - S2_Z) / 10, S2_CAM[1] + (1360 - 540) * (S2_D - S2_Z) / 10, S2_D, 1120 * (S2_D - S2_Z) / 10,
  { flip: true, tint: NOITE, life: 0, mv: (t) => ({ rot: -4 + 6 * ease(t, o(0.42), o(0.85)) }) }) };
const ponta = pt("pedro-espada", pS2.L.x * S2_D / F, 0.5, 0.03, 1120 * (S2_D - S2_Z) / 10, pS2.L.y * S2_D / F, true);
const S2 = plano(o(0.42), o(0.9), [...JARDIM, pS2.L, H((w, h) => <Brilho w={w} h={h} t0={o(0.5)} dur={0.4} />, ponta[0], ponta[1], S2_D - 0.05, 55, 55)],
  [600, 300, 20.17, 1.15], [600, 296, 20.17, 1.19], { tone: TOM.jardim, focus: S2_D });
const S3 = plano(o(0.9), o(1.68), [...JARDIM, ...tropa(20.17, NOITE, 0.5), jesusJ.L],
  [830, 545, 20.17, 4.6], [830, 545, 20.17, 4.9], { tone: TOM.jardim });
const pS4 = pe("pedro-espada", 520, 845, 9.51, 560, { flip: true, tint: NOITE, mv: (t) => ({ dx: 40 * ease(t, o(2.0), o(2.6)), rot: -3 + 10 * ease(t, o(2.25), o(2.6)) }) });
const mS4 = pe("malco-antes", 830, 835, 9.51, 540, { tint: NOITE });
const S4 = plano(o(1.68), o(2.64), [...JARDIM, ...tropa(20.17, NOITE, 0.5), pS4.L, mS4.L,
  H((w, h) => <LuzFogo w={w} h={h} forca={0.6} />, ...em("malco-antes", mS4, 0.86, 0.05), 9.4, 420, 420)],
  [680, 640, 9.51, 1.45], [690, 640, 9.51, 1.52], { tone: TOM.jardim });
const mS5 = pe("malco-orelha", 900, 830, 9.51, 600, { flip: true, tint: NOITE,
  mv: (t) => ({ dx: 40 * ease(t, o(2.64), o(3.0)), rot: 3 * ease(t, o(2.64), o(2.95)) - 1.5 * ease(t, o(2.95), o(3.4)) }) });
const cabecaM = em("malco-orelha", mS5, 0.81, 0.15, true);
const S5 = plano(o(2.64), o(3.56), [...JARDIM, ...tropa(20.17, NOITE, 0.4), mS5.L,
  H((w, h) => <PoeiraGolpe w={w} h={h} t0={o(2.7)} />, cabecaM[0], cabecaM[1], 9.3, 520, 420)],
  [880, 560, 9.51, 2.3], [880, 560, 9.51, 2.4], { tone: TOM.jardim });
const LUA = Wp(926, 54, 40);
const S6 = plano(o(3.56), o(4.66), [...JARDIM,
  H((w, h) => <Nevoa w={w} h={h} cor="150,160,190" vel={70} forca={0.55} />, LUA[0] - 300, LUA[1] + 60, 36, 2800, 900)],
  [900, 150, 40, 1.5], [905, 145, 40, 1.62], { tone: TOM.lua, focus: 40 });

// ---------------------------------------------------------------------------------------------------------------------
// ato 2 · o pátio (âmbar do fogo)
// ---------------------------------------------------------------------------------------------------------------------
const sC = pe("soldados", 300, 712, 23.24, 250, { tint: FOGO });
const servosE = pe("servos", 520, 830, 10.97, 250, { tint: FOGO }), servosD = pe("servos", 905, 845, 10.97, 240, { tint: FOGO, flip: true });
const moca = pe("moca", 1010, 800, 10.97, 500, { tint: FOGO, mv: (t) => ({ rot: -1.4 + 1.4 * ease(t, o(5.45), o(5.7)), s: 1 + 0.004 * Math.sin(t * 1.5) }) });
const S7 = plano(o(4.66), o(5.48), [...PATIO, sC.L, ...fogo(), ...troca("pedro-jura", "pedro-nega", 470, 810, 10.97, 560, o(5.26), { tint: FOGO, flip: true }, { tint: FOGO, flip: true })],
  [470, 470, 10.97, 2.15], [470, 470, 10.97, 2.28], { tone: TOM.patio });
const S8 = plano(o(5.48), o(6.3), [...PATIO, sC.L, servosE.L, servosD.L, ...fogo(), pe("pedro-nega", 380, 805, 10.97, 520, { tint: FOGO, flip: true }).L, moca.L],
  [700, 640, 10.97, 1.15], [700, 645, 10.97, 1.2], { tone: TOM.patio });
const S9 = close(o(6.3), o(7.2), "pedro-jura-close", 1024 / 1512, fundoBorrado("prof/cen-patio-p3.png", -0.6, -0.9, 0.45), -40, TOM.patio,
  [H((w, h) => <Brasas w={w} h={h} n={10} seed={17} forca={0.7} />, -520, 200, 7.5, 900, 900)]);
const galoA = (k: number) => troca("galo-antes", "galo", 452, 182, 32.85, 150, o(8.84), { sharp: true, shadow: false, tint: NOITE },
  { sharp: true, shadow: false, tint: NOITE, mv: (t) => ({ rot: -5 * ease(t, o(8.84), o(9.0)) * k, s: 1 + 0.03 * Math.sin(Math.PI * lin(t, o(8.84), o(9.6))) }) });
const S10 = plano(o(7.2), o(8.4), [...PATIO, ...galoA(0),
  H((w, h) => <Nevoa w={w} h={h} cor="140,150,180" vel={40} forca={0.45} />, -1700, -2300, 38, 3000, 900)],
  [452, 230, 32.85, 1.9], [452, 225, 32.85, 2.0], { tone: TOM.lua });
const galoP = Wp(452, 182, 32.85);
const S11 = plano(o(8.4), o(9.32), [...PATIO, ...galoA(1),
  H((w, h) => <FumacaSobe w={w} h={h} n={4} seed={9} cor="230,230,240" forca={0.5} />, galoP[0] + 260, galoP[1] - 470, 32.6, 260, 240)],
  [455, 120, 32.85, 4.6], [455, 118, 32.85, 4.8], { tone: TOM.lua });
const JD = 24;
const guardas = [pe("soldado-tocha", 1300, 612, JD, 290, { tint: FOGO }), pe("soldado-tocha", 1490, 612, JD, 290, { tint: FOGO, flip: true })];
const S12 = plano(o(9.32), o(10.1), [...PATIO, ...guardas.map((g) => g.L), pe("jesus-costas", 1395, 612, JD, 300, { tint: FOGO }).L,
  ...guardas.map((g) => H((w, h) => <LuzFogo w={w} h={h} forca={0.5} />, ...em("soldado-tocha", g, 0.12, 0.05, false), JD - 0.05, 400, 400))],
  [1395, 470, JD, 2.3], [1395, 470, JD, 2.45], { tone: TOM.patio });
const S13 = plano(o(10.1), o(11.22), [...PATIO, ...guardas.map((g) => g.L),
  ...troca("jesus-costas", "jesus-olha", 1395, 612, JD, 300, o(10.22), { tint: FOGO }, { tint: FOGO })],
  [1395, 440, JD, 4.0], [1395, 438, JD, 4.3], { tone: TOM.patio });
const S14 = close(o(11.22), o(12.8), "jesus-close", 996 / 1494, fundoBorrado("prof/cen-patio-p0.png", -2.05, -0.55, 0.5), 110, TOM.olhar);
const S15 = close(o(12.8), o(14.4), "pedro-close", 1024 / 1515, fundoBorrado("prof/cen-patio-p0.png", -0.2, -0.5, 0.38), -90, TOM.olhar,
  [H((w, h) => <Brasas w={w} h={h} n={8} seed={21} forca={0.6} />, -520, 200, 7.5, 900, 900)]);
const pF = pe("pedro-aquece", 880, 805, 10.97, 560, { tint: FOGO, mv: (t) => ({ dx: 3 * Math.sin(t * 2.2), s: 1 + 0.004 * Math.sin(t * 1.5) }) });
const S16 = plano(o(14.4), o(16.2), [...PATIO, sC.L, servosE.L, ...fogo(), pF.L],
  [770, 615, 10.97, 1.28], [755, 615, 10.97, 1.36], { tone: TOM.patio });
const S17: Shot = { a: o(16.2), b: o(17.9), fade: 0, focus: 10.97, tone: TOM.patio,
  layers: [...PATIO, ...fogo(10.9, 1.3),
    H((w, h) => <Palavra txt="ἀνθρακιά" from={o(16.36)} write={0.5} size={150} w={w} h={h} />, BRASA[0] + 10, BRASA[1] - 330, 10.0, 900, 220),
    H((w, h) => <Palavra txt="a charcoal fire" from={o(16.86)} write={0.4} size={56} fonte="Garamond" cor="#f3e6cf" brilho="rgba(255,120,40,.55)" w={w} h={h} />,
      BRASA[0] + 10, BRASA[1] - 215, 10.0, 700, 90)],
  cam: [K(o(16.2), [BRASA[0] + 10, BRASA[1] - 250], 3.2), K(o(17.9), [BRASA[0] + 10, BRASA[1] - 262], 3.5, 0, "l")] };
const PAG_H = 940, PAG_W = PAG_H * (552 / 560);
const S18: Shot = { a: o(17.9), b: o(19.1), fade: 0, focus: 10, tone: TOM.patio,
  layers: [fundoBorrado("prof/cen-patio-p3.png", -0.45, -0.62, 0.45), H((w, h) => <LuzFogo w={w} h={h} forca={0.45} />, -300, 420, 12, 1500, 900),
    H((w, h) => <Pagina w={w} h={h} acende={o(18.15)} />, -380, -10, 10, PAG_W, PAG_H, { mv: () => ({ rot: -0.8 }) }),
    H((w, h) => <Etiqueta w={w} h={h} from={o(18.4)} linhas={["ἀνθρακιά"]} nota={"Codex Sinaiticus, 4th century\nthis page: John 21:9"} notaDe={o(18.0)} />, 500, -40, 10, 760, 400),
    H((w, h) => <Brasas w={w} h={h} n={8} seed={8} forca={0.6} />, -200, 300, 8.5, 1400, 700)],
  cam: [K(o(17.9), [-200, -50], 1.3), K(o(19.1), [-170, -45], 1.45, 0, "l")] };
// placar: as duas fogueiras e «2×»
const S19: Shot = { a: o(19.1), b: o(20.6), fade: 0, focus: 10, tone: "saturate(1.1)",
  layers: [H((w, h) => <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 50% 60%, #2a1a10, #080503 75%)" }} />, 0, 0, 12, 3400, 1950),
    H((w, h) => <Quadrinho w={w} h={h} src="cen-patio.jpg" cx={0.45} cy={0.74} zoom={2.6} filtro="brightness(.85)" de={o(19.18)} />, -430, 60, 10, 760, 500),
    H((w, h) => <Quadrinho w={w} h={h} src="cen-praia.jpg" cx={0.4} cy={0.79} zoom={2.6} de={o(19.5)} />, 430, 60, 10, 760, 500),
    H((w, h) => <Brasas w={w} h={h} n={12} seed={31} forca={0.7} />, 0, 300, 8.5, 1800, 700)],
  cam: [K(o(19.1), [0, -20], 0.2), K(o(20.6), [0, -25], 0.45, 0, "l")] };

// ---------------------------------------------------------------------------------------------------------------------
// ato 3 · a praia ao amanhecer (dourado)
// ---------------------------------------------------------------------------------------------------------------------
const jH = pe("jesus-praia", 1080, 772, 10.53, 430, { flip: true, tint: AURORA });
const vida_praia = (): Layer[] => [
  H((w, h) => <Nevoa w={w} h={h} vel={18} forca={0.55} />, 0, -380, 34, 3000, 500),
  H((w, h) => <Reflexo w={w} h={h} />, 300, -120, 30, 2600, 260),
  H((w, h) => <Gaivotas w={w} h={h} t0={o(20.0)} dur={7} />, 200, -700, 30, 2400, 600)];
const fogoB = (): Layer[] => [
  H((w, h) => <LuzFogo w={w} h={h} forca={0.35} />, BRASA_B[0], BRASA_B[1] - 60, 6.0, 900, 600),
  H((w, h) => <FumacaSobe w={w} h={h} seed={13} cor="200,190,180" forca={0.4} />, BRASA_B[0] + 10, BRASA_B[1] - 330, 5.95, 300, 560),
  H((w, h) => <Brasas w={w} h={h} n={10} seed={13} forca={0.7} />, BRASA_B[0], BRASA_B[1] - 150, 5.9, 260, 360)];
const S20 = plano(o(20.6), o(21.6), [...PRAIA, ...vida_praia(), jH.L, ...fogoB()], [820, 520, 17.07, 1.05], [820, 520, 17.07, 1.1], { tone: TOM.praia, focus: 17 });
const S21: Shot = { a: o(21.6), b: o(22.82), fade: 0, focus: 10, tone: TOM.praia,
  layers: [{ src: "cen-barco.jpg", x: 0, y: 0, h: 1400, d: 10, cover: 1536 / 1024, sharp: true, mv: (t) => ({ rot: 0.6 * Math.sin(t * 1.3), dy: 6 * Math.sin(t * 1.3) }) },
    H((w, h) => <Reflexo w={w} h={h} n={40} seed={5} />, 620, 230, 9.9, 820, 320),
    H((w, h) => <Nevoa w={w} h={h} vel={22} forca={0.4} />, 0, -60, 9.8, 2600, 500)],
  cam: [K(o(21.6), [40, -70], 0.35), K(o(22.82), [60, -80], 0.7, 0, "l")] };
const S22 = plano(o(22.82), o(24.44), [...PRAIA, ...vida_praia(), jH.L, ...fogoB()], [960, 640, 10.53, 1.45], [960, 640, 10.53, 1.55], { tone: TOM.praia });
const S23: Shot = { a: o(24.44), b: o(26.1), fade: 0, focus: 6, tone: TOM.praia, layers: [...PRAIA, ...vida_praia(), jH.L, ...fogoB()],
  cam: [K(o(24.44), [BRASA_B[0] + 30, BRASA_B[1] - 120], 2.8), K(o(26.1), [BRASA_B[0] + 30, BRASA_B[1] - 125], 3.05, 0, "l")] };
const S24 = plano(o(26.1), o(27.5), [...PRAIA_SEM_FRENTE, ...vida_praia(),
  ...troca("jesus-praia", "jesus-chama", 1080, 772, 10.53, 430, o(27.18), { tint: AURORA, flip: true }, { tint: AURORA })],
  [1060, 560, 10.53, 1.85], [1060, 560, 10.53, 1.95], { tone: TOM.praia });
const S25: Shot = { a: o(27.5), b: o(28.95), fade: 0, focus: 10, tone: TOM.praia,
  layers: [{ src: "cen-barco.jpg", x: 0, y: 0, h: 1400, d: 10, cover: 1536 / 1024, sharp: true, mv: (t) => ({ rot: 0.5 * Math.sin(t * 1.3), dy: 5 * Math.sin(t * 1.3) }) },
    H((w, h) => <Reflexo w={w} h={h} n={40} seed={7} />, 620, 230, 9.9, 820, 320),
    H((w, h) => <Gaivotas w={w} h={h} t0={o(27.4)} dur={4} n={2} />, 300, -380, 9.8, 1600, 300)],
  cam: [K(o(27.5), [520, -120], 1.2), K(o(28.95), [800, -170], 3.4, 0, "io")] };
const S26 = close(o(28.95), o(30.36), "pedro-close", 1024 / 1515, fundoBorrado("cen-praia.jpg", -0.3, -0.6, 0.55), -90, TOM.praia);
const S27a: Shot = { a: o(30.36), b: o(30.84), fade: 0, focus: 10.97, tone: TOM.patio, layers: [...PATIO, ...fogo(10.9, 1.3)],
  cam: [K(o(30.36), [BRASA[0] + 10, BRASA[1] - 262], 3.4), K(o(30.84), [BRASA[0] + 10, BRASA[1] - 262], 3.5, 0, "l")] };
const S27b: Shot = { a: o(30.84), b: T_TIT, fade: 0, focus: 6, tone: TOM.praia, layers: [...PRAIA, ...vida_praia(), ...fogoB()],
  cam: [K(o(30.84), [BRASA_B[0] + 10, BRASA_B[1] - 100], 3.0), K(T_TIT, [BRASA_B[0] + 10, BRASA_B[1] - 105], 3.2, 0, "l")] };

export const SHOTS4: Shot[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27a, S27b]
  .map((S) => ({ ...S, impacto: "cinema" as const }));

// nomes, fontes e placar (tela, 1920×1080), como o Lumiverb: branco, caixa alta
export const ROTULOS4: Rotulo[] = [
  { txt: "SIMON PETER", a: 0.15, b: o(0.42), x: 1240, y: 200, size: 70 },
  { txt: "JESUS", a: o(0.95), b: o(1.66), x: 960, y: 150, size: 70 },
  { txt: "MALCHUS", a: o(2.7), b: o(3.54), x: 520, y: 220, size: 70, sub: "SERVANT OF THE HIGH PRIEST" },
  { txt: "JOHN 18:10", a: o(2.9), b: o(3.54), x: 1650, y: 110, size: 44 },
  { txt: "MARK 14:71", a: o(4.75), b: o(6.28), x: 1650, y: 110, size: 44 },
  { txt: "LUKE 22:60–61", a: o(8.5), b: o(11.2), x: 1650, y: 110, size: 44 },
  { txt: "JOHN 18:18", a: o(16.4), b: o(17.88), x: 1650, y: 110, size: 44 },
  { txt: "ONLY 2×", a: o(19.18), b: o(20.58), x: 960, y: 190, size: 120, cor: "#ffd84a" },
  { txt: "JOHN 18:18", a: o(19.25), b: o(20.58), x: 530, y: 770, size: 42, sub: "THE COURTYARD · NIGHT" },
  { txt: "JOHN 21:9", a: o(19.55), b: o(20.58), x: 1390, y: 770, size: 42, sub: "THE BEACH · DAWN" },
  { txt: "JOHN 21:9", a: o(22.9), b: o(24.4), x: 1650, y: 110, size: 44 },
];
