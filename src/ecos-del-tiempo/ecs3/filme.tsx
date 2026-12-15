// ECS3 «La huella de la Mona Lisa» (Short em pé, 1080×1920, 70,3 s): o filme inteiro, preso às palavras de palavras.json.
// Roteiro versão 7 (19 falas). Planos e costuras:
//   ESC1 escada (0–5,5)  → mergulho no vidro (o reflexo da Mona Lisa vira o salão)
//   SAL salão Carré (5,5–9,4) → dissolução
//   ESC2 escada (9,4–14,9) → mergulho no polegar âmbar + dissolução
//   ARQ1 arquivo (14,9–25,23) → mergulho na foto de frente da ficha de 1909 (vira a foto real do quarto)
//   QUA quarto de Paris (25,23–34,7) → mergulho na carta
//   EST estação de Florença (34,7–38,2) → mergulho na janela da cruz da foto real do hotel
//   HOT hotel em Florença (38,2–49,1) → mergulho na carta (na assinatura)
//   ARQ2 arquivo, mesa do fundo (49,1–55) → dissolução
//   ALTO catedral de gavetas (55–68,9) → mergulho na foto da polícia (a escada)
//   ESC3 escada (68,9–fim): o último quadro é o primeiro (laço).
import "./medidas";
import React from "react";
import type { Key, Layer, Shot } from "../vertical/motor";
import { F, T, YELLOW, chuva, mergulhoJanela } from "../vertical/kit";
import { Wc, pxc, fatias, STAMPL, FONT, lin } from "../vertical/camadas";
import type { Cena, V2 } from "../vertical/camadas";
import {
  ESC, SAL, ARQ, ALTO, QUA, HOT, EST, L, Gente, Hc, KV, ver, portal, portalCamada, PecaImg, ptP, dP, mvs, voa, aparece, surge, anda,
  brilho, Contador, Folhinha, Placa, Xis, Elipse, Rotulo, Papel, Indice, FichaDois,
} from "./pecas";
import type { Pc, Cam } from "./pecas";
import PAL from "./palavras.json";

export const PALAVRAS = PAL as { text: string; start: number; end: number }[];
const U = 1 / 30;
export const FIM = 2108 / 30; // fim da última palavra (69,68) + 0,6 s, no quadro exato
// cortes (quadro exato)
const T_SAL = 165 / 30, T_E2 = 282 / 30, T_A1 = 447 / 30, T_QUA = 757 / 30, T_EST = 1041 / 30, T_HOT = 1146 / 30, T_A2 = 1473 / 30,
  T_ALTO = 1650 / 30, T_E3 = 2067 / 30;

// texto e carimbo com posição em px da pintura
const Tc = (c: Cena, txt: string, [px, py]: V2, d: number, size: number, from: number, style: React.CSSProperties = {}, write = 0, to?: number): Layer => {
  const [xw, yw] = Wc(c, px, py, d);
  return T(txt, xw, yw, d, size * pxc(c), from, style, write, to);
};
const STc = (c: Cena, txt: string, [px, py]: V2, d: number, pw: number, from: number, rot = -9, extra: Partial<Layer> = {}, alto = 0.34): Layer => {
  const [xw, yw] = Wc(c, px, py, d);
  return STAMPL(txt, xw, yw, d, (pw * pxc(c) * d) / F, from, rot, extra, alto);
};
const ROXO: React.CSSProperties = { ...YELLOW };

// =====================================================================================================================
// A escada de serviço: o vidro com o polegar, a moldura vazia, o reflexo da Mona Lisa (quadro 0 = último quadro)
// =====================================================================================================================
const MOLD: Pc = { src: "obj-moldura-vazia", px: 385, py: 1270, ph: 520, d: 5.97, base: true, rot: -5 };
const VID: Pc = { src: "obj-vidro", px: 610, py: 1272, ph: 400, d: 5.95, base: true };
const MONA_V: Pc = { ...VID, src: "mona-vidro", d: 5.949 };
const DEDO: Pc = { src: "polegar-1911-ambar", px: 652, py: 985, ph: 78, d: 5.947 };
const VID_C: V2 = [610, 1072];
const K0: Cam = ver(ESC, [610, 1060], 5.95, 1.45, 30);
const REFLEXO = 0.82;
// as peças da escada; reflexo = opacidade do reflexo no tempo; dedo = desde quando o polegar está lá
// pulso = o polegar dá um soco (cresce e volta) e o brilho estoura: o choque do 1º segundo, em «huella» (0,99 s)
const pulsa = (p?: number, k = 0.45) => (t: number) => ({ s: p !== undefined && t >= p ? 1 + k * Math.exp(-(t - p) / 0.16) : 1 });
// vidroSai = a borda do vidro some enquanto a câmera mergulha no polegar (senão vira duas linhas claras na dissolução)
const escada = (o: { reflexo?: (t: number) => number; de?: number; dedo?: number; dedoSai?: number; pulso?: number; vidroSai?: number }) => [
  L(ESC, MOLD, { from: o.de }), L(ESC, VID, { from: o.de, mv: o.vidroSai !== undefined ? aparece(-1, 0.01, o.vidroSai, 0.3) : undefined }),
  ...(o.reflexo ? [L(ESC, MONA_V, { mv: (t: number) => ({ o: o.reflexo!(t) }) })] : []),
  Hc(ESC, brilho(), [DEDO.px, DEDO.py], 5.9475, 190, 190, { from: o.dedo, mv: mvs(aparece(o.dedo ?? -1, 0.3), o.dedoSai !== undefined ? aparece(-1, 0.01, o.dedoSai, 0.3) : undefined, pulsa(o.pulso, 1.4)) }),
  L(ESC, DEDO, { from: o.dedo, mv: mvs(aparece(o.dedo ?? -1, 0.3), o.dedoSai !== undefined ? aparece(-1, 0.01, o.dedoSai, 0.3) : undefined, pulsa(o.pulso)) }),
];
// a escada como foto (dentro de um portal): o que o plano ESC3 mostra no corte
const escadaNaFoto = <><PecaImg p={MOLD} /><PecaImg p={VID} /><div style={{ position: "absolute", left: DEDO.px - 95, top: DEDO.py - 95, width: 190, height: 190, borderRadius: "50%",
  background: "radial-gradient(circle, rgba(255,190,80,.85) 0, rgba(255,190,80,.35) 38%, rgba(255,190,80,0) 70%)" }} /><PecaImg p={DEDO} /></>;

// ---------- o salão (o que o vidro mostra no mergulho) ----------
const MONA_CX: Pc = { src: "obj-mona-caixa", px: 512, py: 690, ph: 230, d: 39.85 };
const salaoNaFoto = <PecaImg p={MONA_CX} />;

// =====================================================================================================================
// ESC1 · 0 → 5,5 · «La policía tenía la huella del ladrón de la Mona Lisa… y no le sirvió para encontrarlo.»
// Em «huella» (0,99) o polegar âmbar dá um soco no vidro (impacto: o choque do 1º segundo); o reflexo da Mona Lisa se
// apaga (1,0–2,6) e fica o polegar; a câmera pousa no polegar; «no» → carimbo
// «SIN NOMBRE» (impacto); recua; o vidro passa a mostrar o salão de segunda-feira e a câmera mergulha nele.
// =====================================================================================================================
const PV = portal(ESC, VID_C, 5.9485, 392, 640 / 954, SAL, salaoNaFoto, { mv: aparece(4.1, 0.5) });
const K4: Cam = ver(ESC, [600, 1045], 5.95, 1.3, 0);
const sESC1: Shot = { a: 0, b: T_SAL, hits: [0.99, 3.02], focus: 5.95, atmos: { poeira: 22, seed: 5 },
  layers: [FONT, ...fatias(ESC), ...escada({ reflexo: (t) => REFLEXO * (1 - lin(t, 1.0, 2.6)), dedo: -1, dedoSai: 4.15, pulso: 0.99 }), PV.layer,
    STc(ESC, "SIN NOMBRE", [645, 1088], 5.946, 250, 3.02, -8, { mv: aparece(-1, 0.01, 4.1, 0.3) }, 0.2)],
  cam: [KV(0, K0, -1), KV(2.1, ver(ESC, [640, 1010], 5.95, 1.9, -40), 0, "io"), KV(2.95, ver(ESC, [648, 1022], 5.95, 2.25, -100), 0.5, "o"),
    KV(3.6, ver(ESC, [650, 1024], 5.95, 2.3, -100), 0, "l"), KV(4.55, K4, -1, "io"),
    ...mergulhoJanela(4.55, T_SAL - U, [K4[0], K4[1]], K4[2], PV.alvo, PV.d, PV.hp).slice(1)] };

// =====================================================================================================================
// SAL · 5,5 → 9,4 · «Un lunes, con el museo cerrado, un vidriero que trabajó ahí la descuelga.»
// Placa «LUNES» na corda, carimbo «CERRADO»; sobe à Mona Lisa nos ganchos; o vidraceiro está ali (troca em dissolução
// curta) e pousa nele; «descuelga» → impacto, ele sai com a caixa contra o peito; os quatro ganchos ficam vazios.
// =====================================================================================================================
const V1: Pc = { src: "v1-descuelga", px: 468, py: 1078, ph: 380, d: 30.0, base: true };
const V2: Pc = { src: "v2-peito", px: 520, py: 1080, ph: 330, d: 30.0, base: true };
const sSAL: Shot = { a: T_SAL, b: T_E2, fade: 0, hits: [8.65], focus: (t) => (t > 7.2 && t < 7.6 ? 39.85 : 30), desf: (t) => lin(t, T_SAL, T_SAL + 0.6),
  atmos: { poeira: 24, seed: 9, de: T_SAL, raios: { x: 0.5, ang: 3, forca: 0.45 } },
  layers: [FONT, ...fatias(SAL),
    L(SAL, MONA_CX, { to: 7.56, mv: aparece(-1, 0.01, 7.3, 0.22) }),
    // a placa fica logo abaixo do quadro (no quadro em pé ela caía na faixa da legenda e, depois, cortada na borda de
    // baixo atrás do vidraceiro): sai quando a câmera sobe para a Mona Lisa
    Hc(SAL, (w, h) => <Placa w={w} h={h} t0={5.78} tCarimbo={6.87} />, [500, 880], 29.95, 200, 120, { from: 5.7, to: 7.45, mv: aparece(-1, 0.01, 7.2, 0.2) }),
    Gente(SAL, V1, { from: 7.3, to: 8.65, mv: aparece(7.3, 0.22) }),
    Gente(SAL, V2, { from: 8.65, mv: anda(8.75, 9.7, dP(SAL, 300), 6) })],
  cam: [KV(T_SAL - U, [0, 0, 0]), KV(6.45, ver(SAL, [500, 880], 30, 1.9, -120), 0, "io"), KV(6.95, ver(SAL, [502, 882], 30, 1.95, -120), 0, "l"),
    KV(7.42, ver(SAL, [505, 800], 39.85, 1.7, 40), 0, "io"), KV(7.8, ver(SAL, [480, 880], 30, 2.4, 0), 0, "o"),
    KV(8.6, ver(SAL, [484, 878], 30, 2.5, 0), 0, "l"), KV(9.2, ver(SAL, [560, 880], 30, 2.1, 0), 0, "io"), KV(9.7, ver(SAL, [640, 900], 30, 1.85, 0), 0, "l")] };

// =====================================================================================================================
// ESC2 · 9,4 → 14,9 · «Le quita el marco y el vidrio, y sale con ella escondida. En el vidrio quedó la huella de un pulgar.»
// Ajoelhado no degrau, a mão ESQUERDA no vidro; levanta com o painel sob o avental («escondida» → impacto) e sai; a câmera
// fica no vidro; o polegar acende em «huella»; o fotógrafo da polícia entra no degrau e o magnésio estoura em «pulgar»;
// a câmera mergulha no polegar (dissolução para o arquivo).
// =====================================================================================================================
const V3: Pc = { src: "v3-ajoelhado", px: 530, py: 1275, ph: 480, d: 5.96, base: true };
const V4: Pc = { src: "v4-avental", px: 420, py: 1282, ph: 780, d: 5.96, base: true };
const A1: Pc = { src: "a1-fotografa", px: 775, py: 1022, ph: 470, d: 17.95, base: true };
const FLASH = ptP(A1, 0.82, 0.08);
const sESC2: Shot = { a: T_E2, b: T_A1, fade: 0.4, hits: [11.57, 13.94], focus: (t) => (t > 13.5 && t < 14.05 ? 17.95 : 5.95), atmos: { poeira: 20, seed: 13 },
  layers: [FONT, ...fatias(ESC), ...escada({ de: 10.99, dedo: 13.43, vidroSai: 14.3 }),
    Gente(ESC, V3, { to: 10.99 }),
    Gente(ESC, V4, { from: 10.99, mv: anda(11.8, 12.6, dP(ESC, -700), 12) }),
    Gente(ESC, A1, { from: 12.5, mv: mvs(anda(12.5, 13.25, dP(ESC, 0), 8), (t) => ({ dx: dP(ESC, 260) * (1 - lin(t, 12.5, 13.25)) })) }),
    Hc(ESC, brilho("255,250,235"), FLASH, 17.9, 420, 420, { from: 13.94, to: 14.4, mv: (t) => ({ o: 1 - lin(t, 14.0, 14.4), s: 0.6 + 0.8 * lin(t, 13.94, 14.1) }) })],
  cam: [KV(9.15, ver(ESC, [520, 1050], 5.96, 1.3, 0)), KV(10.3, ver(ESC, [545, 1048], 5.96, 1.38, 0), 0, "io"), KV(10.85, ver(ESC, [548, 1046], 5.96, 1.4, 0), 0, "l"),
    KV(11.3, ver(ESC, [460, 860], 5.96, 1.0, 0), 0, "o"), KV(11.85, ver(ESC, [462, 858], 5.96, 1.0, 0), 0, "l"),
    KV(12.7, ver(ESC, [690, 962], 5.95, 1.1, 0), 0, "io"), KV(13.85, ver(ESC, [692, 966], 5.95, 1.18, 0), 0, "l"), KV(14.05, ver(ESC, [690, 968], 5.95, 1.2, 0), 0, "l"),
    KV(14.95, ver(ESC, [652, 985], 5.947, 12, 0), 0, "i"), KV(15.15, ver(ESC, [652, 985], 5.947, 14, 0), 0, "l")] };

// =====================================================================================================================
// ARQ1 · 14,9 → 25,23 · «La policía toma las huellas de doscientas cincuenta y siete personas. Hasta las del director de
// los museos de Francia. Ninguna coincide. Y el ladrón ya estaba fichado.»
// A fila na mesa da tinta; o contador do painel corre até 257 (impacto); o diretor de cartola com o polegar sujo (cartão
// FOTO REAL; em «museos» ele ergue o polegar sujo e a câmera chega nele); três fichas na mesa levam «NO» (impacto); a gaveta
// «P» acende e a ficha real de 1909 sobe, legível (elipse no nome e na data em «ya»). A 2ª pergunta tem impacto próprio: em
// «fichado» a câmera dá um bote no rosto do ladrão na foto de frente e o carimbo «FICHADO» bate; o rosto vira a foto real
// do quarto e a câmera mergulha.
// =====================================================================================================================
const CONS: Pc = { src: "f-conservador", px: 425, py: 1100, ph: 450, d: 14.3, base: true };
const GUAR: Pc = { src: "f-guarda", px: 565, py: 1092, ph: 440, d: 14.3, base: true };
const FAXI: Pc = { src: "f-faxineira", px: 690, py: 1086, ph: 415, d: 14.3, base: true };
const DIR: Pc = { src: "d1-polegar", px: 770, py: 1268, ph: 640, d: 14.25, base: true };
const DEDO_DIR = ptP(DIR, 0.84, 0.29); // a ponta suja do polegar erguido
const A3: Pc = { src: "a3-costas", px: 600, py: 1002, ph: 330, d: 27.2, base: true };
const FICHAS: [Pc, number][] = [[{ src: "obj-ficha-branca", px: 205, py: 1150, ph: 100, d: 5.97, rot: -8 }, 22.04],
  [{ src: "obj-ficha-branca", px: 352, py: 1140, ph: 100, d: 5.965, rot: 5 }, 22.3], [{ src: "obj-ficha-branca", px: 282, py: 1200, ph: 100, d: 5.96, rot: -2 }, 22.56]];
// a ficha real (verso: as duas fotos, «Perruggia 25.1.09») sobe da gaveta P
const F3: Pc = { src: "arquivo/p3-ficha-1909-verso.png", px: 480, py: 440, ph: 330, d: 39.8 };
const F3K = 330 / 1100, f3 = (x: number, y: number): V2 => [F3.px + (x - 547) * F3K, F3.py + (y - 550) * F3K]; // px da ficha → px da pintura
const GAV: V2 = [480, 600];
const sobe = (t: number) => { const p = lin(t, 23.3, 23.72), e = 1 - Math.pow(1 - p, 3); return { s: 0.15 + 0.85 * e, dy: dP(ARQ, (GAV[1] - F3.py) * (1 - e)), o: p > 0 ? 1 : 0 }; };
// o quarto de Paris como a foto real de 1913 (a foto escalada a 1024 de largura, em y = 61, casa com a pintura)
const P6: Pc = { src: "arquivo/p6-quarto-paris-1913.png", px: 512, py: 61 + 1413 / 2, ph: 1413, d: 5.9 };
const ROT6: V2 = [512, 300];
const quartoNaFoto = <><PecaImg p={P6} /><div style={{ position: "absolute", left: ROT6[0] - 210, top: ROT6[1] - 22 }}><Rotulo w={420} h={44} txt="FOTO REAL · 1913 · París" /></div></>;
const PF3 = portal(ARQ, f3(780, 450), 39.77, 500 * F3K, 0.72, QUA, quartoNaFoto, { mv: aparece(24.87, 0.22) });
const KF3: Cam = ver(ARQ, f3(780, 420), 39.8, 4.5, 0); // o rosto da foto de frente, depois do bote
const sARQ1: Shot = { a: T_A1, b: T_QUA, fade: 0.4, hits: [18.06, 22.04, 24.49], atmos: { poeira: 24, seed: 17 },
  focus: (t) => (t < 16.9 ? 14.3 : t < 19.4 ? 39.85 : t < 21.95 ? 14.25 : t < 23.3 ? 5.97 : 39.8),
  layers: [FONT, ...fatias(ARQ),
    Hc(ARQ, (w, h) => <Contador w={w} h={h} n={257} t0={16.75} t1={18.06} painel />, [468, 300], 39.85, 300, 150, { to: 19.3, mv: aparece(-1, 0.01, 18.95, 0.3) }),
    // a fila sai quando a câmera sobe das fichas para a gaveta P (passava como três cabeças cortadas na borda de baixo)
    ...[CONS, GUAR, FAXI].map((p) => Gente(ARQ, p, { to: 23.5, mv: aparece(-1, 0.01, 23.22, 0.2) })),
    Gente(ARQ, DIR, { from: 19.25, to: 23.5, mv: (t) => ({ o: 1 - lin(t, 23.22, 23.42), dx: dP(ARQ, 330) * (1 - Math.pow(lin(t, 19.25, 19.85), 0.6)),
      dy: (t < 19.85 ? -Math.abs(Math.sin((t - 19.25) * 9)) * 8 : 0) - (t > 20.8 && t < 21.15 ? Math.sin((t - 20.8) / 0.35 * Math.PI) * dP(ARQ, 22) : 0) }) }),
    Hc(ARQ, brilho("255,214,140"), DEDO_DIR, 14.24, 70, 70, { from: 20.8, to: 21.95, mv: mvs(aparece(20.8, 0.2), (t) => ({ dy: -(t > 20.8 && t < 21.15 ? Math.sin((t - 20.8) / 0.35 * Math.PI) * dP(ARQ, 22) : 0) })) }),
    Gente(ARQ, A3, { from: 23.15, mv: aparece(23.15, 0.25) }),
    ...FICHAS.map(([p]) => L(ARQ, p)),
    ...FICHAS.map(([p, t]) => STc(ARQ, "NO", [p.px, p.py], p.d - 0.002, 95, t, -12 + (t * 37) % 14, {}, 0.55)),
    Hc(ARQ, (w, h) => <div style={{ width: w, height: h, background: "linear-gradient(#5a3a1c,#3c240f)", border: "4px solid #e8c66a", borderRadius: 6, display: "flex",
      alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: h * 0.7, color: "#ffd84a", boxShadow: "0 0 40px 12px rgba(255,200,80,.75)" }}>P</div>,
    GAV, 39.84, 70, 46, { from: 23.25, to: 24.0, mv: mvs(surge(23.25), aparece(-1, 0.01, 23.75, 0.2)) }),
    L(ARQ, F3, { from: 23.3, mv: sobe }),
    Hc(ARQ, (w, h) => <Rotulo w={w} h={h} txt="FOTO REAL · 1909" />, [F3.px, F3.py - F3.ph / 2 - 14], 39.79, 170, 22, { from: 23.72, mv: aparece(23.72, 0.15) }),
    Hc(ARQ, (w, h) => <Elipse w={w} h={h} t0={23.99} />, f3(370, 680), 39.78, 140, 40, { from: 23.99, to: 24.65, mv: aparece(-1, 0.01, 24.49, 0.12) }),
    STc(ARQ, "FICHADO", f3(780, 262), 39.765, 112, 24.49, -8, { mv: aparece(-1, 0.01, 24.9, 0.15) }, 0.3),
    PF3.layer],
  cam: [KV(14.65, ver(ARQ, [500, 820], 14.3, 1.35, 0)), KV(15.9, ver(ARQ, [430, 930], 14.3, 1.75, 0), 0, "io"), KV(16.6, ver(ARQ, [560, 930], 14.3, 1.42, 0), 0, "l"),
    KV(17.25, ver(ARQ, [468, 515], 39.85, 1.35, 0), 0, "io"), KV(18.45, ver(ARQ, [468, 508], 39.85, 1.42, 0), 0, "l"),
    KV(19.9, ver(ARQ, [765, 905], 14.25, 1.6, 0), 0, "io"), KV(20.7, ver(ARQ, [768, 900], 14.25, 1.66, 0), 0, "l"),
    KV(21.15, ver(ARQ, [850, 800], 14.25, 2.3, 0), 0, "o"), KV(21.85, ver(ARQ, [852, 802], 14.25, 2.4, 0), 0, "l"),
    KV(22.25, ver(ARQ, [290, 1165], 5.97, 1.9, -80), 0, "o"), KV(23.2, ver(ARQ, [292, 1163], 5.97, 1.95, -80), 0, "l"),
    KV(23.7, ver(ARQ, [520, 600], 39.85, 1.22, 0), 0, "io"), KV(24.25, ver(ARQ, [480, 455], 39.8, 1.85, 0), 0, "o"),
    KV(24.49, ver(ARQ, [480, 452], 39.8, 1.9, 0), 0, "l"), KV(24.62, ver(ARQ, f3(780, 425), 39.8, 4.2, 0), 0, "o"), KV(24.87, KF3, 0, "l"),
    ...mergulhoJanela(24.87, T_QUA - U, [KF3[0], KF3[1]], KF3[2], PF3.alvo, PF3.d, PF3.hp).slice(1)] };

// =====================================================================================================================
// QUA · 25,23 → 34,7 · «Un inspector incluso lo interrogó. Y no le tomó las huellas. La Mona Lisa pasa dos años en una caja
// de doble fondo. Hasta que el propio ladrón le escribe a un anticuario de Florencia,»
// A foto real vira o desenho; o inspetor pergunta, ele responde à mesa; «no» → impacto na lata de tinta fechada e o
// inspetor sai; ele dorme, a folhinha vira de 1911 a 1913 (impacto); a caixa debaixo da cama em corte («doble fondo»);
// ele escreve à luz da vela; a carta sobe e a câmera mergulha nela.
// =====================================================================================================================
const INSP1: Pc = { src: "i1-inspetor-pergunta", px: 560, py: 1178, ph: 620, d: 19.4, base: true };
const INSP2: Pc = { src: "i2-inspetor-sai", px: 560, py: 1178, ph: 600, d: 19.4, base: true };
const V11: Pc = { src: "v11-responde", px: 745, py: 1322, ph: 470, d: 10.48, base: true, flip: true };
const LATA: Pc = { src: "obj-almofada-lata", px: 655, py: 1075, ph: 42, d: 10.47, base: true };
const V5: Pc = { src: "v5-dorme", px: 290, py: 902, ph: 110, d: 19.38, base: true }; // menor e à direita: a cabeça ficava fora do quadro
const CORTE: Pc = { src: "obj-caixa-corte", px: 160, py: 1205, ph: 175, d: 10.45 };
const V6: Pc = { src: "v6-escreve", px: 700, py: 1322, ph: 560, d: 10.48, base: true };
const CARTA_Q: Pc = { src: "obj-carta", px: 700, py: 880, ph: 300, d: 10.4 };
const CARTA_DE = ptP(V6, 0.6, 0.49);
const levanta = (t: number) => { const p = lin(t, 33.7, 34.02), e = 1 - Math.pow(1 - p, 3);
  return { s: 0.12 + 0.88 * e, dx: dP(QUA, (CARTA_DE[0] - CARTA_Q.px) * (1 - e)), dy: dP(QUA, (CARTA_DE[1] - CARTA_Q.py) * (1 - e)), rot: -20 * (1 - e), o: p > 0 ? 1 : 0 }; };
// a estação de Florença, como o plano EST começa (ele já na plataforma)
const V12: Pc = { src: "v12-caixa-braco", px: 330, py: 1335, ph: 560, d: 5.97, base: true };
const estacaoNaFoto = <PecaImg p={V12} />;
const PQ = portal(QUA, [CARTA_Q.px, CARTA_Q.py + 10], 10.39, 250, 0.62, EST, estacaoNaFoto, { mv: aparece(34.1, 0.3) });
const KQ: Cam = ver(QUA, [700, 885], 10.4, 2.0, 0);
const sQUA: Shot = { a: T_QUA, b: T_EST, fade: 0, hits: [27.06, 29.83], desf: (t) => lin(t, 25.6, 26.3),
  focus: (t) => (t < 27.3 ? 19.4 : t < 28.6 ? 10.47 : t < 30.5 ? 19.4 : 10.47),
  atmos: { poeira: 20, seed: 21, de: 26.0, raios: { x: 0.18, ang: -18, forca: 0.45 } },
  // a fatia da frente (d = 6: chão, pé da cama, guarda-roupa) sai quando o desenho assume: a câmera atravessa essa
  // profundidade em 26–27,5 s e ela virava uma mancha marrom desfocada no meio do quadro, no lugar do inspetor (o fundo p0
  // é a pintura inteira: ali fica a mesma coisa, desfocada)
  layers: [FONT, ...fatias(QUA).map((l, i) => (i === 4 ? { ...l, to: 26.4, mv: aparece(-1, 0.01, 26.05, 0.3) } : l)),
    Hc(QUA, (w, h) => <Folhinha w={w} h={h} t0={29.83} />, [395, 655], 35.3, 100, 130),
    Gente(QUA, INSP1, { to: 27.06 }),
    Gente(QUA, INSP2, { from: 27.06, to: 28.45, mv: mvs(anda(27.15, 28.4, dP(QUA, 360), 8), aparece(-1, 0.01, 28.05, 0.35)) }),
    Gente(QUA, V11, { to: 28.75 }), L(QUA, LATA, { to: 28.75 }),
    Hc(QUA, (w, h) => <Rotulo w={w} h={h} txt="TINTA" />, [LATA.px, LATA.py - 62], 10.46, 64, 18, { from: 26.9, to: 28.75, mv: aparece(26.9, 0.15) }),
    Gente(QUA, V5, { from: 28.75, to: 32.3, life: 0.4, shadow: false }),
    L(QUA, CORTE, { from: 30.95, to: 32.4, mv: surge(30.95, 0.22) }),
    Tc(QUA, "DOBLE FONDO", [175, 1085], 10.44, 34, 31.09, ROXO, 0.3, 32.4),
    Gente(QUA, V6, { from: 32.3 }),
    L(QUA, CARTA_Q, { from: 33.7, mv: levanta }),
    PQ.layer,
    L(QUA, P6, { mv: aparece(-1, 0.01, 25.55, 0.7) }),
    Hc(QUA, (w, h) => <Rotulo w={w} h={h} txt="FOTO REAL · 1913 · París" />, ROT6, 5.89, 420, 44, { mv: aparece(-1, 0.01, 25.55, 0.7) })],
  cam: [KV(T_QUA - U, [0, 0, 0]), KV(26.0, [0, 0, 0.3], 0, "l"), KV(26.6, ver(QUA, [655, 930], 19.4, 1.25, 0), 0, "io"), KV(27.0, ver(QUA, [658, 930], 19.4, 1.28, 0), 0, "l"),
    KV(27.5, ver(QUA, [LATA.px, LATA.py - 25], 10.47, 2.1, -60), 0, "o"), KV(28.45, ver(QUA, [LATA.px + 2, LATA.py - 25], 10.47, 2.15, -60), 0, "l"),
    KV(29.2, ver(QUA, [310, 815], 19.4, 1.5, 0), 0, "io"), KV(29.9, ver(QUA, [320, 800], 19.4, 1.45, 0), 0, "l"),
    KV(30.8, ver(QUA, [170, 1180], 10.47, 2.2, -100), 0, "io"), KV(31.9, ver(QUA, [175, 1170], 10.47, 2.25, -100), 0, "l"), KV(32.15, ver(QUA, [420, 1100], 10.47, 2.2, -60), 0, "i"),
    KV(32.6, ver(QUA, [700, 960], 10.47, 1.6, 0), 0, "io"), KV(33.6, ver(QUA, [715, 955], 10.47, 1.7, 0), 0, "l"), KV(34.05, KQ, 0, "o"),
    ...mergulhoJanela(34.05, T_EST - U, [KQ[0], KQ[1]], KQ[2], PQ.alvo, PQ.d, PQ.hp).slice(1)] };

// =====================================================================================================================
// EST · 34,7 → 38,2 · «de Florencia, y viaja para vendérsela.»
// Florença: a placa «FIRENZE», ele desce a plataforma com a caixa debaixo do braço; a foto real do hotel Tripoli entra
// voando, legível, e a câmera mergulha na janela marcada com a cruz.
// =====================================================================================================================
// P7D = 5,8 (era 4,0): no fim do mergulho a câmera fica a P7D·hp/1920 da janela, e o motor não desenha camada a menos de
// 0,25; com 4,0 dava 0,19 e os últimos quadros antes do corte mostravam a estação desfocada no lugar do hotel
const P7D = 5.8, P7H = 1124.5, P7Y = 10, P7K = P7H / 1000; // foto em unidades de camada (px de tela em z = 0)
const voaP7 = voa(36.2, 36.62, 760, 1500, 24);
// o hotel como o plano HOT começa
const G2: Pc = { src: "g2-inclina", px: 660, py: 1185, ph: 540, d: 9.6, base: true };
const V8: Pc = { src: "v8-puxa", px: 370, py: 1150, ph: 380, d: 9.6, base: true };
const hotelNaFoto = <><PecaImg p={G2} /><PecaImg p={V8} /></>;
const P7J = portalCamada((230 - 249) * P7K, P7Y + (315 - 500) * P7K, P7D - 0.002, 80 * P7K, 0.625, HOT, hotelNaFoto, { mv: aparece(37.4, 0.3) });
const sEST: Shot = { a: T_EST, b: T_HOT, fade: 0, focus: (t) => (t < 36.3 ? 5.97 : P7D), desf: (t) => lin(t, T_EST, T_EST + 0.6),
  atmos: { poeira: 22, seed: 25, de: T_EST, raios: { x: 0.3, ang: 14, forca: 0.5 } },
  layers: [FONT, ...fatias(EST),
    Tc(EST, "FIRENZE", [755, 440], 18.3, 46, 34.8, { color: "#f6e6c2", letterSpacing: 6 }, 0.45),
    Gente(EST, V12, { mv: anda(34.75, 36.7, dP(EST, 280), 9) }),
    { html: <Papel w={P7H * 0.498 + 44} h={P7H + 44} />, w: P7H * 0.498 + 44, x: 0, y: P7Y, h: P7H + 44, d: P7D + 0.002, sharp: true, from: 36.2, mv: voaP7 },
    { src: "arquivo/p7-hotel-tripoli-1913.png", x: 0, y: P7Y, h: P7H, d: P7D, sharp: true, from: 36.2, mv: voaP7 },
    { html: <Rotulo w={520} h={46} txt="FOTO REAL · 1913 · Florencia" />, w: 520, x: 0, y: P7Y - P7H / 2 - 50, h: 46, d: P7D - 0.001, sharp: true, from: 36.2, mv: voaP7 },
    P7J.layer],
  cam: [KV(T_EST - U, [0, 0, 0]), KV(35.3, ver(EST, [440, 972], 5.97, 1.1, 0), 0, "io"), KV(36.3, ver(EST, [600, 978], 5.97, 1.12, 0), 0, "l"),
    KV(36.9, [0, 4, 0.2], 0, "io"), KV(37.45, [0, 2, 0.42], 0, "l"),
    ...mergulhoJanela(37.45, T_HOT - U, [0, 2], 0.42, P7J.alvo, P7J.d, P7J.hp).slice(1)] };

// =====================================================================================================================
// HOT · 38,2 → 49,1 · «En el hotel, frente al anticuario, saca la caja de debajo de la cama, levanta el doble fondo… y ahí
// está. Lo arrestan. No lo delató la huella: lo delató su propia carta.»
// O antiquário inclinado (cartão FOTO REAL); ele puxa a caixa; «levanta» → impacto, ergue o fundo falso; silêncio, a Mona
// Lisa acende no veludo (cartão: a pintura achada); «arrestan» → impacto, preso entre o detetive (com o envelope) e o
// carabiniere; o polegar âmbar leva um X; a carta entra, «carta» → impacto e a assinatura circulada; mergulho na carta.
// =====================================================================================================================
const V9: Pc = { src: "v9-fundo", px: 440, py: 1185, ph: 560, d: 9.6, base: true };
const VEL = ptP(V9, 0.45, 0.6);
const MONA_P: Pc = { src: "arquivo/p10-mona-lisa.jpg", px: VEL[0], py: VEL[1] - 30, ph: 150, d: 9.58 }; // 110 → 150 (15/12, crítico: o clímax ficava miúdo)
const V10: Pc = { src: "v10-preso", px: 430, py: 1120, ph: 480, d: 9.6, base: true };
const ENV = ptP(V10, 0.06, 0.18);
const CARTA_H: Pc = { src: "obj-carta", px: 330, py: 820, ph: 330, d: 9.5 };
const voaCarta = voa(47.1, 47.55, -700, 600, -30);
const ASS: V2 = [CARTA_H.px + 10, CARTA_H.py + 0.37 * CARTA_H.ph];
// o arquivo como o plano ARQ2 começa
const A2: Pc = { src: "a2-compara", px: 520, py: 985, ph: 330, d: 27.2, base: true };
const A4: Pc = { src: "a4-olha", px: 700, py: 1060, ph: 370, d: 27.2, base: true };
const arquivoNaFoto = <><PecaImg p={A2} /><PecaImg p={A4} /></>;
const PH = portal(HOT, [CARTA_H.px, CARTA_H.py - 20], 9.47, 200, 0.62, ARQ, arquivoNaFoto, { mv: aparece(48.55, 0.3) });
const KH: Cam = ver(HOT, [330, 872], 9.5, 2.05, 0);
const sHOT: Shot = { a: T_HOT, b: T_A2, fade: 0, hits: [41.15, 44.87, 48.23], focus: (t) => (t < 47.0 ? 9.6 : 9.5), desf: (t) => lin(t, T_HOT, T_HOT + 0.6),
  atmos: { poeira: 22, seed: 29, de: T_HOT, raios: { x: 0.86, ang: 22, forca: 0.55 } },
  layers: [FONT, ...fatias(HOT),
    Gente(HOT, G2, { to: 44.66 }),
    Gente(HOT, V8, { to: 41.15, mv: (t) => ({ dx: dP(HOT, 70) * lin(t, 38.9, 40.7) }) }),
    Gente(HOT, V9, { from: 41.15, to: 44.66 }),
    Hc(HOT, brilho("255,225,150"), [MONA_P.px, MONA_P.py], 9.585, 400, 400, { from: 43.23, to: 44.66, mv: aparece(43.23, 0.4) }),
    L(HOT, MONA_P, { from: 43.23, to: 44.66, mv: (t) => ({ dy: -dP(HOT, 30) * lin(t, 43.23, 43.9), o: lin(t, 43.23, 43.5) }) }),
    Gente(HOT, V10, { from: 44.66, mv: aparece(44.66, 0.1) }),
    // o polegar riscado fica no vazio acima do envelope (no rosto do detetive, o X parecia riscar o detetive) e sai antes da carta
    L(HOT, { src: "polegar-1911-ambar", px: ENV[0], py: ENV[1] - 165, ph: 125, d: 9.55 }, { from: 46.3, to: 47.25, mv: mvs(surge(46.3), aparece(-1, 0.01, 47.0, 0.2)) }),
    Hc(HOT, (w, h) => <Xis w={w} h={h} t0={46.48} />, [ENV[0], ENV[1] - 165], 9.545, 135, 135, { from: 46.48, to: 47.25, mv: aparece(-1, 0.01, 47.0, 0.2) }),
    L(HOT, CARTA_H, { from: 47.1, mv: voaCarta }),
    Hc(HOT, (w, h) => <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia, serif", fontStyle: "italic",
      fontSize: h * 0.7, color: "#2b2a5c", whiteSpace: "nowrap" }}>Leonardi Vincenzo</div>, ASS, 9.49, 190, 30, { from: 47.1, mv: voaCarta }),
    Hc(HOT, (w, h) => <Elipse w={w} h={h} t0={48.23} />, ASS, 9.485, 215, 52, { from: 48.23 }),
    PH.layer],
  // as cabeças ficam abaixo do cartão FOTO REAL (canto de cima à direita) e o antiquário inteiro ou fora do quadro
  cam: [KV(T_HOT - U, [0, 0, 0]), KV(38.85, ver(HOT, [520, 780], 9.6, 1.3, 0), 0, "io"), KV(39.7, ver(HOT, [330, 920], 9.6, 1.75, 0), 0, "io"),
    KV(40.95, ver(HOT, [345, 915], 9.6, 1.8, 0), 0, "l"), KV(41.6, ver(HOT, [505, 915], 9.6, 1.5, 0), 0, "o"), KV(42.95, ver(HOT, [505, 917], 9.6, 1.55, 0), 0, "l"),
    KV(43.55, ver(HOT, [VEL[0], 870], 9.6, 1.75, -100), 0, "o"), KV(44.55, ver(HOT, [VEL[0], 868], 9.6, 1.8, -100), 0, "l"), // rosto inteiro acima da Mona
    KV(44.95, ver(HOT, [430, 900], 9.6, 1.32, 0), 0, "o"), KV(45.6, ver(HOT, [425, 905], 9.6, 1.36, 0), 0, "l"),
    KV(46.3, ver(HOT, [ENV[0] + 50, ENV[1] - 36], 9.6, 2.0, 0), 0, "io"), KV(46.95, ver(HOT, [ENV[0] + 53, ENV[1] - 34], 9.6, 2.06, 0), 0, "l"),
    KV(47.55, ver(HOT, [330, 880], 9.5, 2.0, 0), 0, "o"), KV(48.5, KH, 0, "l"),
    ...mergulhoJanela(48.5, T_A2 - U, [KH[0], KH[1]], KH[2], PH.alvo, PH.d, PH.hp).slice(1)] };

// =====================================================================================================================
// ARQ2 · 49,1 → 55 · «Con su nombre, encuentran su ficha: la huella es idéntica. ¿Y por qué no antes?»
// Mesa do fundo do arquivo: a ficha real de frente (o nome «Perruggia Vincent», circulado em «ficha»); o polegar âmbar do
// vidro encontra o azul de 1909 e se sobrepõem («idéntica» → impacto); a página real da L'Illustration com os dois
// polegares; o agente de frente encara a câmera com a pergunta escrita.
// =====================================================================================================================
const F4: Pc = { src: "arquivo/p4-ficha-1909-frente.png", px: 520, py: 640, ph: 380, d: 14.0 };
const F4K = 380 / 1100, f4 = (x: number, y: number): V2 => [F4.px + (x - 544) * F4K, F4.py + (y - 550) * F4K];
const AZUL: Pc = { src: "polegar-1909-azul", px: 520, py: 640, ph: 270, d: 13.9 };
const AMBAR: Pc = { src: "polegar-1911-ambar", px: 520, py: 640, ph: 250, d: 13.89 };
const P5: Pc = { src: "arquivo/p5-polegares-1913.png", px: 520, py: 650, ph: 215, d: 13.85 }; // inteira na largura do quadro
const sARQ2: Shot = { a: T_A2, b: T_ALTO, fade: 0, hits: [52.0], desf: (t) => lin(t, T_A2, T_A2 + 0.6),
  focus: (t) => (t < 49.9 ? 27.2 : t < 53.5 ? 14.0 : 27.15), atmos: { poeira: 22, seed: 33, de: T_A2 },
  layers: [FONT, ...fatias(ARQ),
    Gente(ARQ, A2), Gente(ARQ, A4),
    L(ARQ, F4, { from: 49.6, to: 51.45, mv: mvs(voa(49.6, 50.05, 0, 520, -10), aparece(-1, 0.01, 51.2, 0.25)) }),
    Hc(ARQ, (w, h) => <Rotulo w={w} h={h} txt="FOTO REAL · 1909" />, [F4.px, F4.py - F4.ph / 2 - 16], 13.99, 180, 24, { from: 50.05, to: 51.45, mv: aparece(-1, 0.01, 51.2, 0.25) }),
    Hc(ARQ, (w, h) => <Elipse w={w} h={h} t0={50.35} />, f4(600, 45), 13.98, 200, 42, { from: 50.35, to: 51.45, mv: aparece(-1, 0.01, 51.2, 0.25) }),
    L(ARQ, AZUL, { from: 51.2, to: 52.35, mv: mvs((t) => ({ dx: -dP(ARQ, 150) * (1 - lin(t, 51.5, 52.0)) }), aparece(51.2, 0.2, 52.15, 0.2)) }),
    L(ARQ, AMBAR, { from: 51.28, to: 52.35, mv: mvs((t) => ({ dx: dP(ARQ, 160) * (1 - lin(t, 51.5, 52.0)), rot: 6 * (1 - lin(t, 51.5, 52.0)) }), aparece(51.28, 0.2, 52.15, 0.2), (t) => ({ o: t > 51.9 ? 0.78 : 1 })) }),
    L(ARQ, P5, { from: 52.15, mv: voa(52.15, 52.45, 0, -700, 8) , to: 53.75 }),
    Hc(ARQ, (w, h) => <Rotulo w={w} h={h} txt="L'Illustration · 20/12/1913" />, [P5.px, P5.py - P5.ph / 2 - 16], 13.84, 250, 24, { from: 52.45, to: 53.75, mv: aparece(52.45, 0.15) }),
    Tc(ARQ, "¿Y POR QUÉ", [520, 545], 27.1, 46, 53.5, YELLOW, 0.35),
    Tc(ARQ, "NO ANTES?", [520, 603], 27.1, 46, 54.16, YELLOW, 0.3)],
  cam: [KV(T_A2 - U, [0, 0, 0]), KV(49.65, ver(ARQ, [520, 860], 27.2, 1.45, 0), 0, "io"), KV(50.25, ver(ARQ, [520, 650], 14.0, 1.7, 0), 0, "o"),
    KV(51.15, ver(ARQ, [522, 648], 14.0, 1.75, 0), 0, "l"), KV(51.9, ver(ARQ, [520, 645], 13.9, 1.85, 0), 0, "io"), KV(52.3, ver(ARQ, [520, 648], 13.9, 1.72, 0), 0, "l"),
    KV(53.45, ver(ARQ, [520, 650], 13.9, 1.8, 0), 0, "l"), KV(54.0, ver(ARQ, [520, 690], 27.15, 1.5, 0), 0, "io"), KV(55.25, ver(ARQ, [520, 684], 27.15, 1.6, 0), 0, "l")] };

// =====================================================================================================================
// ALTO · 55 → 68,9 · «Las fichas se ordenaban por el pulgar derecho. Y en el vidrio, él dejó el izquierdo. Su ficha tenía los
// dos pulgares… pero para encontrar un izquierdo, había que revisar una por una setecientas cincuenta mil fichas. Por eso…»
// A virada desenhada: a gaveta do índice com a fenda do polegar DIREITO (e a mão laranja); o polegar âmbar do vidro voa até
// ela, gira, é o esquerdo (vira azul, a mão azul aparece) e não entra («izquierdo» → impacto, a fenda fica vermelha);
// a ficha com os dois polegares; a câmera recua para a catedral de gavetas, contador 750.000 («mil» → impacto) e fichas
// caindo; desce à mesa da lâmpada, onde está a foto da polícia (a escada), e mergulha nela.
// =====================================================================================================================
// índice, mãos e rótulos menores e mais juntos: com a câmera a ≤ 1,25× tudo cabe na largura (antes «DERECHO» e
// «IZQUIERDO» saíam cortados na borda quando a câmera ia de uma mão à outra)
const IDX: V2 = [512, 840], IDX_D = 17.1, IDX_W = 260, IDX_H = 312;
const FENDA: V2 = [IDX[0], IDX[1] - IDX_H / 2 + 0.6 * IDX_H];
const MAO_D: Pc = { src: "mao-direita-verde", px: 310, py: 820, ph: 250, d: 17.05 };
const MAO_E: Pc = { src: "mao-esquerda-azul", px: 714, py: 820, ph: 250, d: 17.05 };
const DEDO_V: Pc = { src: "polegar-1911-ambar", px: FENDA[0], py: FENDA[1], ph: 130, d: 17.0 };
const voo = (t: number) => {
  const p = lin(t, 57.9, 58.85), e = 1 - Math.pow(1 - p, 2);
  const gira = lin(t, 58.85, 59.4), volta = lin(t, 59.44, 59.9);
  return { dx: dP(ALTO, -520) * (1 - e) + dP(ALTO, -60) * Math.sin(volta * Math.PI) * (1 - volta * 0.3),
    dy: dP(ALTO, -260) * Math.sin(p * Math.PI) * 0.4 - dP(ALTO, 35) * Math.sin(volta * Math.PI),
    rot: 180 * gira + 30 * (1 - e), o: p > 0 ? 1 : 0 };
};
const FOTO_E: V2 = [512, 830], FOTO_D = 39.8, FOTO_PH = 150;
const PE = portal(ALTO, FOTO_E, FOTO_D, FOTO_PH, 0.5625, ESC, escadaNaFoto, { moldura: "foto", sepia: [68.45, 68.85] });
const A5: Pc = { src: "a5-escada", px: 655, py: 1236, ph: 430, d: 32.2, base: true };
const KA: Cam = [0, 0, 0.6];
const sALTO: Shot = { a: T_ALTO, b: T_E3, fade: 0.45, hits: [59.44, 67.46], atmos: { poeira: 26, seed: 37, raios: { x: 0.5, ang: 3, forca: 0.5 } },
  focus: (t) => (t < 63.0 ? 17.1 : t < 67.9 ? 32 : FOTO_D),
  layers: [FONT, ...fatias(ALTO),
    Gente(ALTO, A5, { life: 0.5, mv: (t) => ({ dx: dP(ALTO, -30 + 120 * lin(t, 63.6, 67.4)) }) }),
    // d 31: na frente das galerias (fatia p1, d 32,26); em 39,9 a galeria da esquerda escondia o «7» do 750.000
    Hc(ALTO, (w, h) => <Contador w={w} h={h} n={750000} t0={66.31} t1={67.46} />, [512, 520], 31, 600, 150, { from: 66.2 }),
    ...Array.from({ length: 12 }, (_, i) => ({ ...chuva("obj-ficha-branca", i, 64.8, (i % 2 ? 1 : -1) * 400, 260, 95), to: 68.2 })),
    Hc(ALTO, (w, h) => <Indice w={w} h={h} tAcende={56.5} tNega={59.44} />, IDX, IDX_D, IDX_W, IDX_H, { to: 60.75, mv: aparece(-1, 0.01, 60.4, 0.35) }),
    L(ALTO, MAO_D, { from: 56.93, to: 60.75, mv: mvs(surge(56.93, 0.22), aparece(-1, 0.01, 60.4, 0.35)) }),
    Tc(ALTO, "DERECHO", [MAO_D.px + 12, MAO_D.py - 160], 17.04, 30, 57.0, { color: "#5fd36a", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }, 0.25, 60.6),
    L(ALTO, DEDO_V, { from: 57.9, to: 60.75, mv: mvs(voo, aparece(-1, 0.01, 60.4, 0.35)), swap: [[59.44, "polegar-1909-azul-ficha.png"]] }),
    L(ALTO, MAO_E, { from: 59.44, to: 60.75, mv: mvs(surge(59.44, 0.22), aparece(-1, 0.01, 60.4, 0.35)) }),
    Tc(ALTO, "IZQUIERDO", [MAO_E.px, MAO_E.py - 160], 17.04, 30, 59.5, { color: "#5aa8ff", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }, 0.25, 60.6),
    Hc(ALTO, (w, h) => <FichaDois w={w} h={h} tDois={61.51} />, [512, 790], 17.0, 400, 249, { from: 60.5, to: 63.6, mv: mvs(voa(60.5, 60.9, 0, 900, -12), aparece(-1, 0.01, 63.2, 0.4)) }),
    PE.layer],
  cam: [KV(54.75, ver(ALTO, [512, 900], IDX_D, 1.5, 0)), KV(55.7, ver(ALTO, [512, 860], IDX_D, 1.55, 0), 0, "io"), KV(56.7, ver(ALTO, [490, 850], IDX_D, 1.22, 0), 0, "io"),
    KV(57.5, ver(ALTO, [492, 850], IDX_D, 1.24, 0), 0, "l"), KV(58.4, ver(ALTO, [512, 860], IDX_D, 1.2, 0), 0, "io"), KV(59.3, ver(ALTO, [512, 858], IDX_D, 1.22, 0), 0, "io"),
    KV(59.8, ver(ALTO, [514, 850], IDX_D, 1.2, 0), 0, "o"), KV(60.45, ver(ALTO, [512, 848], IDX_D, 1.22, 0), 0, "l"),
    KV(61.0, ver(ALTO, [512, 800], 17.0, 1.5, 0), 0, "io"), KV(62.6, ver(ALTO, [512, 805], 17.0, 1.58, 0), 0, "l"),
    KV(64.3, [0, 20, 0], 0, "io"), KV(68.1, KA, 0, "l"),
    ...mergulhoJanela(68.1, T_E3 - U, [KA[0], KA[1]], KA[2], PE.alvo, PE.d, PE.hp).slice(1)] };

// =====================================================================================================================
// ESC3 · 68,9 → fim · «…eso…»: sai da foto para a escada e desce até o quadro 0 (o reflexo volta ao vidro).
// =====================================================================================================================
const sESC3: Shot = { a: T_E3, b: FIM, fade: 0, focus: 5.95, desf: (t) => lin(t, T_E3, FIM - 0.15), atmos: { poeira: 22, seed: 5, de: T_E3 + 0.3 },
  layers: [FONT, ...fatias(ESC), ...escada({ reflexo: (t) => REFLEXO * lin(t, 69.25, FIM - 0.1), dedo: -1 })],
  cam: [KV(T_E3 - U, [0, 0, 0]), KV(FIM, K0, -1, "io")] };

export const SHOTS: Shot[] = [sESC1, sSAL, sESC2, sARQ1, sQUA, sEST, sHOT, sARQ2, sALTO, sESC3];
