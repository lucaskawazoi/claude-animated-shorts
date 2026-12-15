// ECS4 «Sus billetes eran perfectos» (Alves dos Reis) — Short em pé, 1080×1920, 64,8 s: o filme inteiro, preso às palavras
// de palavras.json (roteiro v8, 20 falas). Planos e costuras (cortes no quadro exato):
//   MES0 mesa de exame (0–4,6): nota sob a lupa, AUTÉNTICO, algema → mergulho no olho do navegador (vira a gráfica)
//   GRA1 gráfica (4,6–10,6): prensa solta a folha; varal com a nota real 1AU; a chapa do banco → corte em dissolução curta
//   ESC escritório em Lisboa (10,6–15,3): decalca a firma; documentos voam à mesa → mergulho no lacre (vira o mapa)
//   MAP mapa (15,3–17,9): o papel voa Lisboa→Londres, SECRETO, seta até Angola → dissolução
//   GRA2 gráfica (17,9–21,6): o gráfico lê e aprova; baú, 200.000, 1 DE CADA 4; as notas chovem → dissolução
//   RUA rua de Lisboa (21,6–29,3): chuva de notas; ele compra ações; barra de controle; o policial atrás da porta
//   CAI caixa no Porto (29,3–38,4): PORTO · 1925; o caixa franze; dois maços, em ordem × revueltos; leva o maço
//   MES2 mesa (38,4–44,2): o perito confere uma por uma; AUTÉNTICO ×3
//   MES3 mesa (44,2–49,7): a virada — fila por número, gêmeas, uma desliza sobre a outra, DOS VECES
//   GRA3 gráfica (49,7–54,1): o numerador trava em 1K 02201 = nota real; a barra trinca
//   NAV navio (54,1–57,5): sobem a escada; algema; preso → mergulho no ventilador (vira a cela)
//   CEL cela (57,5–59,4): 1925→1945; luz da janela
//   MUS museu (59,4–64,1): a foto real do par 1K 02201, inteira; «uno es suyo»
//   MESF mesa (64,1–fim): o último quadro é o primeiro (laço).
import "./medidas";
import React from "react";
import type { Key, Layer } from "../vertical/motor";
import { camAt, FRAME } from "../vertical/motor";
import type { Shot } from "./motor";
import { F, HB, T, YELLOW, mergulhoJanela } from "../vertical/kit";
import { cena, Wc, pxc, fatias, STAMPL, FONT, SIGN, lin } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import { L, Gente, Hc, KV, ver, portal, ptP, dP, mvs, voa, aparece, surge, anda, Contador, Rotulo } from "./pecas";
import type { Pc, Cam } from "./pecas";
import { NotaNum, NotaLupa, Fila, FILA_GAP, Numeros, Barra, Rodas, Rota, Firma, Folhinha, Interroga, Luz, SetaBaixo } from "./pecas2";
import PAL from "./palavras.json";

export const PALAVRAS = PAL as { text: string; start: number; end: number }[];
const U = 1 / 30;
export const FIM = 1944 / 30; // fim da última palavra (64,20) + 0,6 s
const T_G1 = 138 / 30, T_ES = 318 / 30, T_MA = 459 / 30, T_G2 = 537 / 30, T_RU = 648 / 30, T_CA = 879 / 30, T_M2 = 1152 / 30, T_M3 = 1326 / 30,
  T_G3 = 1491 / 30, T_NA = 1623 / 30, T_CE = 1725 / 30, T_MU = 1782 / 30, T_MF = 1923 / 30;

// ---------- cenas (profundidades = 4º número de cada faixa do <cena>-prof.json) ----------
const MES = cena("cen-mesa-exame", [40, 28.67, 17.38, 7.89, 6], 1024, 1536);
const GRA = cena("cen-grafica", [40, 33.15, 16.57, 10.51, 6], 1024, 1536);
const ESCR = cena("cen-escritorio-lisboa", [40, 29.07, 21.09, 11.48, 6], 1024, 1536);
const MAPA = cena("cen-mapa", [], 1024, 1536);
const RUA = cena("cen-rua-lisboa", [40, 21.63, 17.42, 12.21, 6], 1024, 1536);
const CAI = cena("cen-caixa-porto", [40, 29.48, 11.86, 10.73, 6], 1024, 1536);
const NAV = cena("cen-navio", [40, 40, 12.18, 9.72, 6], 1024, 1536);
const CEL = cena("cen-cela", [40, 39.91, 20.96, 11.47, 6], 1024, 1536);
const mapaBG: Layer = { src: "cen-mapa.jpg", x: 0, y: 0, h: HB, d: 10, cover: 1024 / 1536, sharp: true };

// texto e carimbo com posição em px da pintura
const Tc = (c: Cena, txt: string, [px, py]: V2, d: number, size: number, from: number, style: React.CSSProperties = {}, write = 0, to?: number): Layer => {
  const [xw, yw] = Wc(c, px, py, d);
  return T(txt, xw, yw, d, size * pxc(c), from, style, write, to);
};
const STc = (c: Cena, txt: string, [px, py]: V2, d: number, pw: number, from: number, rot = -9, extra: Partial<Layer> = {}, alto = 0.34): Layer => {
  const [xw, yw] = Wc(c, px, py, d);
  return STAMPL(txt, xw, yw, d, (pw * pxc(c) * d) / F, from, rot, extra, alto);
};
const AMAR: React.CSSProperties = { ...YELLOW };
// chuva presa à tela (conserto 1): n notas caem de cima do quadro, em px de tela, compensando a câmera do plano (cam). A
// `chuva` do kit nasce acima do quadro da câmera em z = 0 e, com a câmera avançada, as notas não apareciam.
const chuvaTela = (cam: Key[], n: number, t0: number, seed: number, dur = 1.5): Layer[] => Array.from({ length: n }, (_, i) => {
  const r = (k: number) => ((Math.sin((i + seed) * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const d = 6 + r(1) * 3, a = t0 + r(2) * 0.6, x0 = 90 + (i / n) * 900 + (r(3) - 0.5) * 60, v = 1450 + r(4) * 650, alvo = 110 + r(5) * 70,
    giro = (r(6) > 0.5 ? 1 : -1) * (160 + r(7) * 220);
  return { src: "obj-nota-500.png", x: 0, y: 0, h: 100, d, sharp: true, from: a, to: a + dur,
    mv: (t: number) => {
      const [, cx, cy, cz] = camAt(cam, t), sx = x0 + Math.sin((t - a) * 4 + i) * 60, sy = -140 + (t - a) * v;
      const wx = cx + ((sx - FRAME.W2) * (d - cz)) / F, wy = cy + ((sy - FRAME.H2) * (d - cz)) / F;
      return { dx: (wx * F) / d, dy: (wy * F) / d, s: alvo / ((100 * d) / (d - cz)), rot: (t - a) * giro };
    } };
});

// =====================================================================================================================
// A mesa de exame: a nota sob a lupa (quadro 0 = último quadro)
// =====================================================================================================================
const NOTA_W = 300, NOTA_C: V2 = [470, 860], NOTA_D = 7.8, NOTA_H = (NOTA_W * 925) / 1508;
const notaLupa = (extra: Partial<Layer> = {}) => Hc(MES, (w) => <NotaLupa w={w} />, NOTA_C, NOTA_D, NOTA_W, NOTA_H, extra);
const EYE: V2 = [NOTA_C[0] - NOTA_W / 2 + 0.25 * NOTA_W, NOTA_C[1] - NOTA_H / 2 + 0.42 * NOTA_H];
const K0: Cam = ver(MES, [470, 866], NOTA_D, 1.9);

// =====================================================================================================================
// MES0 · 0 → 4,6 · «Sus billetes eran perfectos. Por eso lo atraparon. No los falsificó.»
// Quadro 0: a nota sob a lupa, a frase grande no alto (index.tsx). «perfectos» → carimbo AUTÉNTICO (impacto); o braço dele
// entra pela esquerda com uma nota; «atraparon» → a algema fecha no pulso (impacto); «No los falsificó» → mergulho no olho
// do navegador da nota, que vira a gráfica de Londres.
// =====================================================================================================================
const ARM: Pc = { src: "obj-braco-nota", px: 362, py: 912, ph: 44, d: 5.95 };
const PULSO: V2 = [378, 910];
const PG = portal(MES, EYE, 7.77, 64, 9 / 16, GRA, null, { mv: aparece(3.6, 0.45) });
const KD: Cam = ver(MES, EYE, NOTA_D, 2.4);
const sMES0: Shot = { a: 0, b: T_G1, hits: [0.95, 2.3], flash: [0.95], focus: NOTA_D, atmos: { poeira: 18, seed: 5 },
  layers: [FONT, ...fatias(MES), notaLupa(),
    STc(MES, "AUTÉNTICO", [535, 872], 7.79, 150, 0.95, -9, { mv: aparece(-1, 0.01, 3.2, 0.3) }, 0.3),
    L(MES, ARM, { from: 1.5, mv: mvs(voa(1.5, 1.95, dP(MES, -260), 0, 0), aparece(-1, 0.01, 3.1, 0.3)) }),
    L(MES, { src: "obj-algema-fechada", px: PULSO[0], py: PULSO[1], ph: 36, d: 5.94, rot: -6 }, { from: 2.15, mv: mvs(
      (t) => ({ s: 1 + 1.4 * (1 - Math.min(1, Math.max(0, (t - 2.15) / 0.15))) }), aparece(2.15, 0.05, 3.1, 0.3)) }),
    PG.layer],
  cam: [KV(0, K0), KV(0.9, ver(MES, [470, 866], NOTA_D, 2.0), 0, "io"), KV(1.5, ver(MES, [468, 868], NOTA_D, 2.03), 0, "l"),
    KV(2.15, ver(MES, [405, 915], NOTA_D, 2.1), 0, "io"), KV(2.9, ver(MES, [402, 912], NOTA_D, 2.15), 0, "l"), KV(3.35, KD, 0, "io"),
    ...mergulhoJanela(3.35, T_G1, [KD[0], KD[1]], KD[2], PG.alvo, PG.d, PG.hp).slice(1)] };

// =====================================================================================================================
// GRA1 · 4,6 → 10,6 · «Se los imprimió en Londres la imprenta que hacía los de verdad. Con las planchas del Banco de Portugal.»
// Pousa na prensa; LONDRES sob a cúpula; «imprenta» → a folha de notas sobe da prensa (impacto); sobe ao varal: a nota real
// de 1925 pendurada, legível 1,5 s («impresa para Reis en 1925»); desce ao cofre: o gráfico sai com a chapa; a chapa sobe
// ao quadro em «planchas» e «BANCO DE PORTUGAL» se escreve nela (impacto em «Portugal»).
// =====================================================================================================================
const FOLHA: Pc = { src: "obj-folha-notas", px: 330, py: 720, ph: 230, d: 15.9 };
const P4: Pc = { src: "arquivo/p4-nota-500-1AU-impressa-1925.png", px: 640, py: 470, ph: 150, d: 30 };
const E3: Pc = { src: "e3-chapa", px: 700, py: 1085, ph: 430, d: 16.0 };
const CHAPA: Pc = { src: "obj-chapa", px: 590, py: 880, ph: 160, d: 15.5 };
const sGRA1: Shot = { a: T_G1, b: T_ES, fade: 0, hits: [6.4, 9.74], desf: (t) => lin(t, T_G1, T_G1 + 0.6), atmos: { poeira: 22, seed: 11, de: T_G1 },
  focus: (t) => (t < 6.8 ? 15.9 : t < 8.6 ? 30 : t < 9.1 ? 16 : 10.3),
  layers: [FONT, ...fatias(GRA),
    Tc(GRA, "LONDRES", [290, 475], 33.1, 30, 5.54, { ...AMAR }, 0.3, 6.9),
    L(GRA, FOLHA, { from: 6.0, to: 7.0, mv: (t) => { const p = lin(t, 6.0, 6.4), e = 1 - Math.pow(1 - p, 3); return { dy: dP(GRA, 140) * (1 - e), s: 0.7 + 0.3 * e, o: p > 0 ? 1 : 0, rot: 2 * Math.sin(t * 2) }; } }),
    L(GRA, P4, { mv: (t) => ({ rot: 1.5 * Math.sin(t * 1.6), dy: 4 * Math.sin(t * 2.1) }) }),
    Hc(GRA, (w, h) => <Rotulo w={w} h={h} txt="FOTO REAL · 1925" />, [640, 375], 29.95, 170, 22, { from: 6.9, to: 9.1, mv: aparece(6.9, 0.2, 8.85, 0.2) }),
    Hc(GRA, (w, h) => <Rotulo w={w} h={h} txt="impresa para Reis en 1925" />, [640, 565], 29.95, 230, 22, { from: 7.1, to: 9.1, mv: aparece(7.1, 0.2, 8.85, 0.2) }),
    Gente(GRA, E3, { from: 8.4, mv: mvs(aparece(8.4, 0.2), anda(8.4, 9.1, dP(GRA, -110), 8)) }),
    L(GRA, CHAPA, { from: 9.15, mv: voa(9.15, 9.6, 0, dP(GRA, 260), 10) }),
    Tc(GRA, "BANCO DE PORTUGAL", [590, 778], 15.49, 19, 9.23, { ...AMAR }, 0.5)],
  cam: [KV(T_G1 - U, [0, 0, 0]), KV(5.4, ver(GRA, [380, 720], 15.9, 1.3), 0, "io"), KV(6.3, ver(GRA, [385, 722], 15.9, 1.36), 0, "l"),
    KV(7.05, ver(GRA, [605, 600], 16.57, 1.2), 0, "io"), KV(8.5, ver(GRA, [607, 598], 16.57, 1.24), 0, "l"),
    KV(9.05, ver(GRA, [640, 880], 16, 1.5), 0, "io"), KV(9.5, ver(GRA, [600, 860], 16, 1.55), 0, "io"), KV(10.6, ver(GRA, [595, 860], 16, 1.7), 0, "l")] };

// =====================================================================================================================
// ESC · 10,6 → 15,3 · «Le bastaron documentos falsos, con las firmas del banco calcadas de un billete.»
// Escritório à noite: ele decalca sob o abajur; «documentos falsos» → carta e contrato voam à mesa (impacto); «firmas … calcadas»
// → a firma se escreve no papel dele; «billete» → a nota aparece ao lado; mergulho no lacre do contrato (vira o mapa).
// =====================================================================================================================
const R2: Pc = { src: "r2-decalca", px: 360, py: 1470, ph: 760, d: 11.3, base: true };
const CARTA: Pc = { src: "obj-carta-governador", px: 800, py: 860, ph: 210, d: 6.15, rot: 8 };
const CONTR: Pc = { src: "obj-contrato", px: 730, py: 900, ph: 230, d: 6.1, rot: -5 };
const FIRMA: V2 = ptP(R2, 0.62, 0.44);
const SELO: V2 = ptP(CONTR, 0.63, 0.87);
// conserto 2: com 26 px o fim do mergulho ficava a 0,13 da janela e o motor deixa de desenhar camada a menos de 0,25 (os
// quadros 456–458 mostravam a escrivaninha atrás); com 56 px o fim fica a 0,27 e a janela enche o quadro até o corte; em
// 5,95 (antes 6,08) ela fica à frente da fatia da escrivaninha (6), que cobria a janela no meio do mergulho
const PM = portal(ESCR, SELO, 5.95, 56, 9 / 16, MAPA, null, { mv: aparece(14.85, 0.35) });
const KS: Cam = ver(ESCR, SELO, 6.1, 1.9);
const sESC: Shot = { a: T_ES, b: T_MA, fade: 0.2, hits: [11.85, 14.3], flash: [11.85], atmos: { poeira: 18, seed: 19 },
  focus: (t) => (t < 11.4 ? 11.3 : t < 12.5 ? 6.1 : t < 14.5 ? 11.3 : 6.1),
  layers: [FONT, ...fatias(ESCR), Gente(ESCR, R2, { life: 0.5 }),
    Hc(ESCR, (w, h) => <Firma w={w} h={h} t0={12.75} t1={13.95} />, FIRMA, 11.28, 120, 40),
    L(ESCR, { src: "obj-nota-500", px: FIRMA[0] - 20, py: FIRMA[1] + 42, ph: 38, d: 11.27 }, { from: 14.28, mv: surge(14.28) }),
    L(ESCR, CARTA, { from: 11.5, mv: voa(11.5, 11.85, dP(ESCR, 500), dP(ESCR, -200), 40) }),
    L(ESCR, CONTR, { from: 11.65, mv: voa(11.65, 12.0, dP(ESCR, 520), dP(ESCR, -120), -35) }),
    PM.layer],
  // conserto 2: a câmera começa na cabeça e nas mãos dele (antes a frente da escrivaninha, fatia 6, cobria os 60% de cima) e,
  // nos papéis que voam, abre o bastante para a cabeça (11,3) e a carta (6,15) caberem inteiras
  cam: [KV(T_ES - U, [-283, 60, 3.7]), KV(11.35, [-280, 52, 4.0], 0, "l"),
    KV(11.9, [45, 60, -0.5], 0, "io"), KV(12.5, [48, 62, -0.35], 0, "l"),
    KV(13.1, ver(ESCR, FIRMA, 11.3, 2.2), 0, "io"), KV(14.35, ver(ESCR, [FIRMA[0] - 5, FIRMA[1] + 15], 11.3, 2.3), 0, "l"), KV(14.75, KS, 0, "io"),
    // 15/12: terminando em T_MA piscavam 2 quadros da escrivaninha (457–458) antes do mapa; o mestre ecs4-v2 foi remendado
    // (remendar-quadro.sh) e aqui passou a T − U, como os mergulhos do ECS3 — sem render de prova desta linha
    ...mergulhoJanela(14.75, T_MA - U, [KS[0], KS[1]], KS[2], PM.alvo, PM.d, PM.hp).slice(1)] };

// =====================================================================================================================
// MAP · 15,3 → 17,9 · «Un pedido secreto para una colonia en África.»
// O papel voa de Lisboa a Londres pela linha tracejada; «secreto» → SECRETO (impacto); a seta desce de Londres a Angola.
// =====================================================================================================================
const LIS: V2 = [372, 533], LON: V2 = [590, 205], LUA: V2 = [692, 1385];
const caixaRota = (a: V2, b: V2, pad = 40) => { const x0 = Math.min(a[0], b[0]) - pad, y0 = Math.min(a[1], b[1]) - pad, x1 = Math.max(a[0], b[0]) + pad, y1 = Math.max(a[1], b[1]) + pad;
  return { c: [(x0 + x1) / 2, (y0 + y1) / 2] as V2, w: x1 - x0, h: y1 - y0, a: [a[0] - x0, a[1] - y0] as [number, number], b: [b[0] - x0, b[1] - y0] as [number, number] }; };
const R1 = caixaRota(LIS, LON), R2b = caixaRota(LON, LUA);
const voaPapel = (t: number) => { const p = lin(t, 15.4, 16.05), e = 1 - Math.pow(1 - p, 2);
  return { dx: dP(MAPA, (LIS[0] - LON[0]) * (1 - e)), dy: dP(MAPA, (LIS[1] - LON[1]) * (1 - e)), rot: -12 * (1 - e), o: 1 }; };
const sMAP: Shot = { a: T_MA, b: T_G2, fade: 0, hits: [16.15, 17.25], flash: [16.15], focus: 10, desf: () => 0,
  layers: [FONT, mapaBG,
    Hc(MAPA, (w, h) => <Rota w={w} h={h} a={[R1.a[0] * (w / R1.w), R1.a[1] * (w / R1.w)]} b={[R1.b[0] * (w / R1.w), R1.b[1] * (w / R1.w)]} t0={15.4} t1={16.05} />, R1.c, 9.99, R1.w, R1.h),
    L(MAPA, { src: "obj-contrato", px: LON[0], py: LON[1] + 10, ph: 110, d: 9.97 }, { mv: voaPapel }),
    STc(MAPA, "SECRETO", [LON[0], LON[1] + 20], 9.96, 150, 16.1, -10, {}, 0.3),
    Hc(MAPA, (w, h) => <Rota w={w} h={h} a={[R2b.a[0] * (w / R2b.w), R2b.a[1] * (w / R2b.w)]} b={[R2b.b[0] * (w / R2b.w), R2b.b[1] * (w / R2b.w)]} t0={16.4} t1={17.2} cor="#ffd84a" />, R2b.c, 9.98, R2b.w, R2b.h),
    Tc(MAPA, "ÁFRICA · ANGOLA", [640, 1185], 9.95, 40, 17.15, { ...AMAR })],
  cam: [KV(T_MA - U, [0, 0, 0]), KV(15.95, ver(MAPA, [480, 470], 10, 1.35), 0, "io"), KV(16.4, ver(MAPA, [490, 480], 10, 1.38), 0, "l"),
    KV(17.25, ver(MAPA, [600, 1060], 10, 1.3), 0, "io"), KV(T_G2 + 0.2, ver(MAPA, [605, 1065], 10, 1.34), 0, "l")] };

// =====================================================================================================================
// GRA2 · 17,9 → 21,6 · «La imprenta le creyó. Más de doscientos mil billetes salieron a la calle.»
// O gráfico lê pelo monóculo; «creyó» → vira de perfil e carimba APPROVED (impacto); sai. O baú abre cheio de maços; sobe
// ao contador que corre até 200.000 (impacto); quatro notas, uma acende: 1 DE CADA 4 DE ESE BILLETE (ninguém se mexe
// perto); «salieron» → as notas chovem.
// =====================================================================================================================
const E1: Pc = { src: "e1-monoculo", px: 560, py: 1090, ph: 440, d: 15.9 };
const BAU: Pc = { src: "obj-bau", px: 560, py: 1240, ph: 200, d: 10.0 };
const Cuatro: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = (useNowLocal());
  return <div style={{ width: w, height: h, display: "flex", gap: w * 0.03, alignItems: "center", justifyContent: "center" }}>
    {[0, 1, 2, 3].map((i) => { const on = i === 2 ? lin(NOW, t0 + 0.4, t0 + 0.55) : 0, p = lin(NOW, t0 + i * 0.08, t0 + i * 0.08 + 0.15);
      return <div key={i} style={{ opacity: p * (i === 2 ? 1 : 1 - 0.55 * on), transform: `scale(${1 + 0.12 * on})`, boxShadow: on ? `0 0 ${w * 0.04}px ${w * 0.01}px rgba(255,216,74,${on})` : undefined }}>
        <NotaNum w={w * 0.22} /></div>; })}
  </div>;
};
import { useCurrentFrame } from "remotion";
function useNowLocal() { return useCurrentFrame() / 30; }
const sGRA2: Shot = { a: T_G2, b: T_RU, fade: 0.3, hits: [18.6, 20.74], atmos: { poeira: 22, seed: 23 },
  focus: (t) => (t < 19.5 ? 15.9 : 10),
  layers: [FONT, ...fatias(GRA),
    Gente(GRA, E1, { to: 19.75, swap: [[18.54, "e2-aprova.png"]], mv: mvs(anda(19.2, 19.75, dP(GRA, 260), 8), aparece(-1, 0.01, 19.5, 0.25)) }),
    STc(GRA, "APPROVED", [ptP(E1, 0.1, 0.47)[0], ptP(E1, 0.1, 0.47)[1]], 15.85, 150, 18.6, -10, { to: 19.4, mv: aparece(-1, 0.01, 19.15, 0.25) }, 0.3),
    L(GRA, BAU, { swap: [[19.95, "obj-bau-aberto.png"]], from: 19.4, mv: mvs(surge(19.4, 0.2)) }),
    Hc(GRA, (w, h) => <Contador w={w} h={h} n={200000} t0={20.05} t1={20.74} painel />, [560, 760], 10.0, 360, 92, { from: 19.95 }),
    Tc(GRA, "BILLETES DE 500 ESCUDOS", [560, 835], 9.99, 21, 20.3, { ...AMAR }, 0.4),
    Hc(GRA, (w, h) => <Cuatro w={w} h={h} t0={20.8} />, [560, 925], 9.99, 430, 84, { from: 20.8 }),
    Tc(GRA, "1 DE CADA 4 DE ESE BILLETE", [560, 1000], 9.98, 21, 21.2, { ...AMAR }, 0.4),
    ],
  cam: [KV(T_G2 - U, ver(GRA, [560, 760], 15.9, 1.65)), KV(18.5, ver(GRA, [555, 770], 15.9, 1.72), 0, "l"), KV(18.75, ver(GRA, [530, 780], 15.9, 1.75), 0, "o"),
    KV(19.35, ver(GRA, [535, 800], 15.9, 1.6), 0, "l"), KV(19.85, ver(GRA, [560, 920], 10, 1.2), 0, "io"),
    KV(20.4, ver(GRA, [560, 900], 10, 1.35), 0, "io"), KV(T_RU + 0.2, ver(GRA, [560, 905], 10, 1.42), 0, "l")] };

// =====================================================================================================================
// RUA · 21,6 → 29,3 · «Y con ese dinero empezó a comprar acciones de ese mismo banco: el que tendría que perseguirlo.»
// As notas ainda chovem na rua; ele atravessa com os braços cheios de ações; a barra de controle do banco enche; o nome do
// banco se escreve na fachada («mismo banco»); a câmera pousa na porta de vidro: o policial de costas lá dentro.
// =====================================================================================================================
const R3: Pc = { src: "r3-acoes", px: 250, py: 1185, ph: 560, d: 12.0 };
const I3: Pc = { src: "i3-costas", px: 840, py: 830, ph: 215, d: 17.3 };
const CAM_RUA: Key[] = [KV(T_RU - U, ver(RUA, [512, 900], 12, 1.2)), KV(22.6, ver(RUA, [490, 910], 12, 1.25), 0, "l"), KV(23.4, ver(RUA, [400, 900], 12, 1.22), 0, "io"),
    KV(25.1, ver(RUA, [560, 900], 12, 1.24), 0, "l"), KV(26.0, ver(RUA, [600, 640], 17.4, 1.12), 0, "io"), KV(26.85, ver(RUA, [602, 642], 17.4, 1.14), 0, "l"),
    KV(27.6, ver(RUA, [610, 700], 17.4, 1.2), 0, "io"), KV(T_CA + 0.2, ver(RUA, [612, 702], 17.4, 1.24), 0, "l")];
const sRUA: Shot = { a: T_RU, b: T_CA, fade: 0.3, hits: [24.66, 27.0], atmos: { poeira: 16, seed: 29 },
  focus: (t) => (t < 25.5 ? 12 : 17.4),
  layers: [FONT, ...fatias(RUA),
    ...chuvaTela(CAM_RUA, 12, 21.45, 20),
    Gente(RUA, R3, { from: 22.6, to: 26.9, mv: mvs(aparece(22.6, 0.2, 26.45, 0.4), anda(22.75, 26.6, dP(RUA, 480), 9)) }),
    Hc(RUA, (w, h) => <Barra w={w} h={h} t0={24.3} t1={26.6} ate={0.55} />, [600, 430], 17.3, 330, 64, { from: 24.1, mv: aparece(24.1, 0.2) }),
    Tc(RUA, "BANCO DE PORTUGAL", [800, 530], 17.35, 30, 25.64, { ...SIGN, fontSize: undefined }, 0.45),
    Gente(RUA, I3, { life: 0.4, mv: (t) => ({ o: 0.9 }) })],
  cam: CAM_RUA };

// =====================================================================================================================
// CAI · 29,3 → 38,4 · «A fines de 1925, un cajero notó algo raro. Los billetes nuevos del banco llegan en orden. Estos
// llegaban revueltos.» (2ª pergunta com impacto próprio: «raro» → soco de câmera, «?» vermelho e impacto; o tique começa)
// =====================================================================================================================
const F1: Pc = { src: "f1-conta-c", px: 515, py: 810, ph: 450, d: 11.3 }; // recorte sem as pernas (o sapato aparecia sob o balcão)
const F3: Pc = { src: "f3-porta", px: 470, py: 1300, ph: 640, d: 10.6 };
const MAC1: Pc = { src: "obj-maco", px: 440, py: 700, ph: 46, d: 11.7 }, MAC2: Pc = { src: "obj-maco", px: 605, py: 700, ph: 46, d: 11.7, rot: 7 };
const sCAI: Shot = { a: T_CA, b: T_M2, fade: 0.35, hits: [29.91, 32.52], atmos: { poeira: 18, seed: 31 },
  focus: (t) => (t < 30.9 ? 29 : t < 33.5 ? 12.4 : t < 37.5 ? 11.7 : 10.6),
  layers: [FONT, ...fatias(CAI),
    { ...Tc(CAI, "PORTO · 1925", [515, 395], 28.9, 34, 29.7, { ...SIGN }), to: 31.6, mv: aparece(-1, 0.01, 31.3, 0.25) },
    Gente(CAI, F1, { from: 30.9, swap: [[31.9, "f2-franze-c.png"]], mv: aparece(30.9, 0.3) }),
    Hc(CAI, (w, h) => <Interroga w={w} h={h} t0={32.52} />, [615, 470], 11.25, 90, 120, { from: 32.52, to: 33.6, mv: aparece(-1, 0.01, 33.3, 0.25) }),
    L(CAI, MAC1, { from: 33.0, mv: surge(33.0) }), L(CAI, MAC2, { from: 33.15, mv: surge(33.15) }),
    Hc(CAI, (w, h) => <Numeros w={w} h={h} nums={["0001", "0002", "0003", "0004"]} cor="#1d7a2e" t0={34.43} />, [430, 600], 11.2, 105, 128, { from: 34.3 }),
    Hc(CAI, (w, h) => <Numeros w={w} h={h} nums={["0417", "1932", "0088", "2201"]} cor="#c81e1e" t0={36.19} passo={0.26} />, [612, 600], 11.2, 105, 128, { from: 36.1 }),
    ],
  cam: [KV(T_CA - U, ver(CAI, [512, 640], 29, 1.15)), KV(30.3, ver(CAI, [515, 520], 29, 1.35), 0, "io"), KV(31.0, ver(CAI, [516, 525], 29, 1.38), 0, "l"),
    KV(31.6, ver(CAI, [515, 560], 12.4, 1.9), 0, "io"), KV(32.45, ver(CAI, [518, 545], 12.4, 2.0), 0, "l"), KV(32.62, ver(CAI, [530, 520], 12.4, 2.5), 0, "o"),
    KV(33.3, ver(CAI, [532, 522], 12.4, 2.52), 0, "l"), KV(33.95, ver(CAI, [522, 640], 11.2, 1.65), 0, "io"), KV(35.45, ver(CAI, [490, 635], 11.2, 1.75), 0, "l"),
    KV(36.1, ver(CAI, [560, 635], 11.2, 1.78), 0, "io"), KV(37.35, ver(CAI, [570, 632], 11.2, 1.85), 0, "l"), KV(T_M2 + 0.2, ver(CAI, [565, 632], 11.2, 1.95), 0, "l")] };

// =====================================================================================================================
// MES2 · 38,4 → 44,2 · «Los expertos de ese mismo banco los revisaron uno por uno. Veredicto: auténticos.»
// O perito velho com a lupa no olho; as notas caem na pilha uma por uma; «Veredicto» → ele pega o carimbo; «auténticos» →
// AUTÉNTICO três vezes na pilha (três impactos).
// =====================================================================================================================
const G1: Pc = { src: "g1-lupa", px: 330, py: 1100, ph: 760, d: 8.6 };
const PILHA: V2 = [500, 870];
const sMES2: Shot = { a: T_M2, b: T_M3, fade: 0.35, hits: [42.45, 42.85, 43.25], flash: [42.45], atmos: { poeira: 18, seed: 37 },
  focus: (t) => (t < 40.3 ? 8.6 : t < 41.6 ? 7.8 : t < 42.3 ? 8.6 : 7.8),
  layers: [FONT, ...fatias(MES), Gente(MES, G1, { swap: [[41.5, "g2-carimba.png"]] }),
    L(MES, { src: "obj-lupa", px: 640, py: 880, ph: 150, d: 7.8, rot: 70 }),
    ...[40.29, 40.5, 40.77, 41.0].map((t0, i) => Hc(MES, (w) => <NotaNum w={w} />, [PILHA[0] + (i % 2 ? 8 : -6), PILHA[1] - i * 3], 7.79 - i * 0.002, 190, 117,
      { from: t0, mv: voa(t0, t0 + 0.2, dP(MES, 350), dP(MES, -60), 25 - i * 9) })),
    ...[42.45, 42.85, 43.25].map((t0, i) => STc(MES, "AUTÉNTICO", [PILHA[0] - 40 + i * 40, PILHA[1] - 25 + i * 22], 7.78 - i * 0.002, 140, t0, -12 + i * 7, {}, 0.3))],
  cam: [KV(T_M2 - U, ver(MES, [500, 720], 10, 1.25)), KV(39.3, ver(MES, [360, 560], 8.6, 1.8), 0, "io"), KV(40.1, ver(MES, [365, 566], 8.6, 1.85), 0, "l"),
    KV(40.6, ver(MES, [500, 860], 7.8, 2.0), 0, "io"), KV(41.3, ver(MES, [502, 862], 7.8, 2.05), 0, "l"), KV(41.85, ver(MES, [380, 620], 8.6, 1.7), 0, "io"),
    KV(42.35, ver(MES, [450, 800], 8.2, 1.75), 0, "io"), KV(43.3, ver(MES, [495, 855], 7.8, 2.1), 0, "io"), KV(T_M3 + 0.2, ver(MES, [497, 857], 7.8, 2.2), 0, "l")] };

// =====================================================================================================================
// MES3 · 44,2 → 49,7 · A VIRADA. «Hasta que alguien los ordenó por número. Había billetes gemelos. El mismo número, dos veces.»
// O perito moço; a câmera corre pela fila que ele arruma pela numeração; «gemelos» → as duas acendem um anel, as outras
// apagam; a de cima desliza sobre a outra e o número cai exatamente sobre o número («número»), acende vermelho; «dos
// veces» → carimbo DOS VECES (impacto); a trilha cala (som); recua para o espanto dele.
// =====================================================================================================================
const H1: Pc = { src: "h1-compara", px: 700, py: 1100, ph: 740, d: 8.6 };
const FILA_C: V2 = [480, 872], FILA_W = 440, GEM = FILA_C[0] - FILA_W / 2 + 2 * 88 + 40; // centro da 3ª nota (a de baixo das gêmeas)
// conserto 2: em «gemelos» (47,28) as gêmeas saem da fila e ficam uma sobre a outra; a câmera chega perto (cada nota ≈ 700 px
// de largura, a pilha entre ≈ 205 e 1255 px, acima da legenda) e segura até o corte; o número de baixo de cada uma ganha o
// rótulo vermelho grande em 47,6 e brilha em «número» (48,37); «DOS VECES» bate no vão ENTRE as duas, nunca sobre um número.
const M3_ZOOM = 5.5, M3_OFF = -230;
const sMES3: Shot = { a: T_M3, b: T_G3, fade: 0.3, hits: [48.83], linhas: false, atmos: { poeira: 14, seed: 41 },
  focus: (t) => (t < 45.1 ? 8.6 : 7.8),
  layers: [FONT, ...fatias(MES), Gente(MES, H1, { swap: [[47.3, "h2-espanto.png"]], mv: mvs(aparece(-1, 0.01, 46.9, 0.2), aparece(49.3, 0.15)) }), // some no close das gêmeas (a beirada dele aparecia no canto)
    Hc(MES, (w, h) => <Fila w={w} h={h} t0={44.6} tGem={46.8} tPar={47.28} tRot={47.6} tAcende={48.37} />, FILA_C, 7.79, FILA_W, 70),
    STc(MES, "DOS VECES", [GEM, FILA_C[1]], 7.78, FILA_GAP * 2.7, 48.83, -3, {}, 0.28)],
  cam: [KV(T_M3 - U, ver(MES, [640, 620], 8.6, 1.5)), KV(44.95, ver(MES, [645, 630], 8.6, 1.55), 0, "l"), KV(45.45, ver(MES, [320, 872], 7.8, 2.5), 0, "io"),
    KV(46.45, ver(MES, [560, 872], 7.8, 2.5), 0, "l"), KV(47.0, ver(MES, [GEM + 20, 872], 7.8, 2.9), 0, "io"),
    KV(47.8, ver(MES, [GEM, FILA_C[1]], 7.8, M3_ZOOM, M3_OFF), 0, "io"), KV(T_G3 + 0.15, ver(MES, [GEM, FILA_C[1]], 7.8, M3_ZOOM * 1.03, M3_OFF), 0, "l")] };

// =====================================================================================================================
// GRA3 · 49,7 → 54,1 · «Para que fueran perfectos, él los mandó imprimir con números de billetes reales.»
// O numerador: as rodas giram e travam em 1K02201; ao lado, a nota verdadeira com o mesmo número e «=»; a barra de controle
// do banco, pela metade, para e trinca.
// =====================================================================================================================
const NUM: Pc = { src: "obj-numerador", px: 470, py: 1000, ph: 200, d: 10.3 };
const RODAS: V2 = ptP(NUM, 0.35, 0.53);
const sGRA3: Shot = { a: T_G3, b: T_NA, fade: 0.25, hits: [51.45, 53.25], flash: [51.45], atmos: { poeira: 18, seed: 43 }, focus: 10.3,
  layers: [FONT, ...fatias(GRA), L(GRA, NUM),
    Hc(GRA, (w, h) => <Rodas w={w} h={h} t0={50.2} t1={51.45} txt="1K02201" />, RODAS, 10.29, 120, 40),
    Hc(GRA, (w) => <NotaNum w={w} num="1K 02201" />, [700, 960], 10.29, 150, 92, { from: 52.4, mv: mvs(surge(52.4, 0.2), voa(52.4, 52.7, 0, dP(GRA, -50), 10)) }),
    Tc(GRA, "=", [612, 965], 10.28, 60, 52.8, { ...AMAR }),
    Hc(GRA, (w, h) => <Barra w={w} h={h} t0={50} t1={50.5} de={0.55} ate={0.56} tTrinca={53.25} />, [585, 830], 10.28, 300, 58, { from: 52.9, mv: aparece(52.9, 0.2) })],
  cam: [KV(T_G3 - U, ver(GRA, [480, 980], 10.3, 1.8)), KV(50.5, ver(GRA, [RODAS[0], RODAS[1]], 10.3, 2.3), 0, "io"), KV(51.9, ver(GRA, [RODAS[0] + 4, RODAS[1]], 10.3, 2.4), 0, "l"),
    KV(52.6, ver(GRA, [560, 950], 10.3, 1.45), 0, "io"), KV(53.1, ver(GRA, [560, 920], 10.3, 1.5), 0, "io"), KV(T_NA + 0.2, ver(GRA, [560, 915], 10.3, 1.56), 0, "l")] };

// =====================================================================================================================
// NAV · 54,1 → 57,5 · «A Alves dos Reis lo arrestaron en el barco en que volvía de África.»
// Convés no Tejo ao pôr do sol: os dois sobem a escada de portaló; «Reis» → cartão FOTO REAL; «arrestaron» → a algema
// fecha nos pulsos dele (impacto; a mesma do quadro 0); ele entre os dois; mergulho no ventilador (vira a cela).
// =====================================================================================================================
const I1: Pc = { src: "i1-sobem", px: 690, py: 885, ph: 330, d: 12.0 };
const R5: Pc = { src: "r5-amurada", px: 400, py: 1420, ph: 720, d: 6.1, base: true };
const R6: Pc = { src: "r6-preso", px: 430, py: 1420, ph: 640, d: 6.1, base: true };
const PULSOS: V2 = ptP(R5, 0.52, 0.54);
const VENT: V2 = [110, 300];
const PC = portal(NAV, VENT, 9.6, 110, 9 / 16, CEL, null, { mv: aparece(56.95, 0.3) });
const KVn: Cam = ver(NAV, [330, 620], 9.6, 1.35);
const sNAV: Shot = { a: T_NA, b: T_CE, fade: 0.3, hits: [55.55], atmos: { poeira: 14, seed: 47, raios: { x: 0.55, ang: -8, forca: 0.35 } },
  focus: (t) => (t < 55.1 ? 12 : t < 56.8 ? 6.1 : 9.6),
  layers: [FONT, ...fatias(NAV),
    L(NAV, I1, { to: 56.3, mv: (t) => ({ dy: dP(NAV, 70) * (1 - lin(t, 54.1, 55.3)), dx: dP(NAV, -40) * (1 - lin(t, 54.1, 55.3)) }) }),
    Gente(NAV, R5, { to: 56.3 }), Gente(NAV, R6, { from: 56.3, mv: aparece(56.3, 0.12) }),
    L(NAV, { src: "obj-algema-fechada", px: PULSOS[0], py: PULSOS[1], ph: 46, d: 6.05 }, { from: 55.4, to: 56.3, mv: (t) => ({ s: 1 + 1.4 * (1 - Math.min(1, (t - 55.4) / 0.15)) }) }),
    PC.layer],
  cam: [KV(T_NA - U, ver(NAV, [620, 900], 12, 1.3)), KV(54.8, ver(NAV, [650, 880], 12, 1.5), 0, "io"), KV(55.3, ver(NAV, [420, 1030], 6.1, 1.5), 0, "io"),
    KV(56.2, ver(NAV, [420, 1040], 6.1, 1.55), 0, "l"), KV(56.55, ver(NAV, [430, 1030], 6.1, 1.45), 0, "o"), KV(56.95, KVn, 0, "io"),
    // conserto 2: terminando em T_CE o último quadro do navio tinha a cela a 83% do quadro (o laranja do navio nas bordas);
    // em T − U o quadro 1724 já é o fim do mergulho, a cela enchendo o quadro
    ...mergulhoJanela(56.95, T_CE - U, [KVn[0], KVn[1]], KVn[2], PC.alvo, PC.d, PC.hp).slice(1)] };

// =====================================================================================================================
// CEL · 57,5 → 59,4 · «Pasó casi veinte años preso.» As folhas da folhinha caem de 1925 a 1945; ele, grisalho, no banquinho;
// a câmera sobe à janela gradeada e a luz enche o quadro (vira o museu).
// =====================================================================================================================
const R7: Pc = { src: "r7-cela", px: 512, py: 1330, ph: 560, d: 6.0 };
const sCEL: Shot = { a: T_CE, b: T_MU, fade: 0, desf: (t) => lin(t, T_CE, T_CE + 0.6), atmos: { poeira: 16, seed: 53, de: T_CE, raios: { x: 0.42, ang: 14, forca: 0.45 } },
  focus: (t) => (t < 58.95 ? 6 : 39.8),
  layers: [FONT, ...fatias(CEL), Gente(CEL, R7, { life: 0.5, mv: aparece(T_CE, 0.3) }),
    Hc(CEL, (w, h) => <Folhinha w={w} h={h} t0={57.85} t1={59.05} />, [707, 445], 39.8, 110, 150),
    Hc(CEL, (w, h) => <Luz w={w} h={h} t0={58.95} t1={59.4} />, [447, 155], 39.7, 420, 420, { from: 58.9 })],
  cam: [KV(T_CE - U, [0, 0, 0]), KV(58.2, ver(CEL, [560, 880], 12, 1.15), 0, "io"), KV(58.9, ver(CEL, [565, 860], 12, 1.18), 0, "l"),
    KV(T_MU + 0.2, ver(CEL, [447, 160], 39.8, 4.0), 0, "i")] };

// =====================================================================================================================
// MUS · 59,4 → 64,1 · «Hoy, en un museo de Londres, hay dos billetes con el mismo número. Uno es suyo.»
// A vitrine do British Museum com a foto real INTEIRA (CC BY-SA 4.0, sem recortar nem pintar por cima); «Uno es suyo» → a
// câmera vai à nota de cima e a seta amarela «SUYO» aponta para ela de fora da foto; a nota vira a nota da mesa (laço).
// =====================================================================================================================
// conserto 1: o par inteiro fica entre ≈ 300 e ≈ 1235 px da tela o plano todo (acima da faixa da legenda, 1267), com a câmera
// recuada (z < 0) e quase só deslizando; a seta e «ES SUYO» ficam por cima da foto, fora dela, sem pintar a nota.
const FOTO_H = 1150, FOTO_Y = -40;
const parede: Layer = { html: <div style={{ width: 4400, height: 7000, background: "radial-gradient(ellipse at 50% 45%, #3a2c22 0, #1c140f 55%, #0d0907 100%)" }} />, w: 4400, h: 7000, x: 0, y: 0, d: 30, sharp: true };
const vitrine: Layer = { html: <div style={{ width: 1100, height: 1300, background: "#0b0908", border: "26px solid #4a3220", boxShadow: "0 30px 80px rgba(0,0,0,.8), inset 0 0 60px rgba(0,0,0,.9)" }} />,
  w: 1100, h: 1240, x: 0, y: FOTO_Y, d: 10.2, sharp: true };
const reflexo: Layer = { html: <div style={{ width: 300, height: 2600, background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.10), rgba(255,255,255,0))", transform: "rotate(18deg)" }} />,
  w: 300, h: 2600, x: -700, y: 0, d: 8, sharp: true, to: 63.4, mv: (t) => ({ dx: (t - T_MU) * 260, o: 1 - Math.max(0, Math.min(1, (t - 63.0) / 0.4)) }) }; // some antes de «suyo»: nada sobre a foto
// conserto 2: o plano começa com a foto inteira (≈ 215–1215 px) e o cartão «FOTO REAL» embaixo da legenda (≈ 1500 px: o terço
// de baixo não fica vazio); de 60,5 a 63,45 a câmera empurra até o número de série da nota de cima (a dele, canto de cima à
// direita da foto: 0,755 × 0,187 da imagem) e pousa nele em «Uno es suyo»; a seta e «ES SUYO» ficam acima da borda da foto.
// A legenda passa por cima da nota de baixo no fim do empurrão (a de cima, a dele, fica livre).
const SERIE: V2 = [(0.755 - 0.5) * FOTO_H * 0.85, FOTO_Y + (0.187 - 0.5) * FOTO_H];
const sMUS: Shot = { a: T_MU, b: T_MF, fade: 0.35, focus: 10, // sem batida: linhas, flash e soco pintavam/ampliavam a foto (CC BY-SA)
  layers: [FONT, parede, vitrine,
    { src: "arquivo/p1-par-1K02201-british-museum.jpg", x: 0, y: FOTO_Y, h: FOTO_H, d: 10, sharp: true },
    { ...T("FOTO REAL · British Museum, Londres", 0, 862, 10, 40, 59.5, { fontFamily: "'Courier New', Courier, monospace", color: "#2a2018", background: "#f3eee2", padding: "0 18px", boxShadow: "0 4px 10px rgba(0,0,0,.5)" }), to: 62.2 },
    { html: <SetaBaixo w={60} h={60} t0={63.4} />, w: 60, h: 60, x: SERIE[0], y: -655, d: 10, sharp: true, from: 63.35 },
    { ...T("ES SUYO", SERIE[0] - 175, -655, 10, 60, 63.5, { ...AMAR }), from: 63.5 },
    reflexo],
  cam: [[T_MU - U, 0, 242, -1.5, 0], [60.5, 8, 232, -1.2, 0, "l"], [63.45, 219.5, -283.4, 4.74, 0, "io"], [T_MF + 0.2, 222, -290, 4.86, 0, "l"]] as Key[] };

// =====================================================================================================================
// MESF · 64,1 → fim · a nota da foto dissolve na nota sob a lupa; a câmera assenta no quadro 0 (relógio das camadas
// congelado no quadro 0, para a poeira e a respiração baterem).
// =====================================================================================================================
const sMESF: Shot = { a: T_MF, b: FIM, fade: 0.3, focus: NOTA_D, atmos: { poeira: 18, seed: 5 }, clock: (t) => t - (FIM - U),
  layers: [FONT, ...fatias(MES), notaLupa()],
  cam: [KV(T_MF - 0.2, ver(MES, [470, 866], NOTA_D, 2.2)), KV(FIM - U, K0, 0, "io")] };

export const SHOTS: Shot[] = [sMES0, sGRA1, sESC, sMAP, sGRA2, sRUA, sCAI, sMES2, sMES3, sGRA3, sNAV, sCEL, sMUS, sMESF];
