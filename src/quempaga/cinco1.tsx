import { t, fim, SEC } from "./cinco-base";
// Capítulo 1 de «A 5x2 e a Gol» (Quem Paga?, em pé, 0 → SEC.p4.start ≈ 25,108 s): p1, p2 e p3.
// sA · rua do bairro (0 → T_AB): quadro 0 já andando, close no holerite (por código) nas mãos do entregador (E), o carimbo
//      «42 h» descendo sobre «44 h» (impacto em «Hoje»); a câmera recua (E sorri com o holerite); em «ganha igual» a linha
//      «SALÁRIO: IGUAL» brilha; em «Igual?» (impacto) a caneta vermelha de quem narra circula «IGUAL» e escreve «?».
//      Chicote com borrão para a direita.
// sB · pátio do aeroporto, frio (T_AB → T_BC): o quadro de avisos do pátio com a manchete (Panrotas, 14/12), o holerite
//      «COPILOTO» que leva o carimbo «MEIO EXPEDIENTE · MEIO SALÁRIO» no fim de «salário», e 9 bonés: em «um terço» um de
//      cada fileira cai. O copiloto (q-copiloto-a) ajeita o boné ao lado. Chicote de volta.
// sC · a rua de novo (T_BC → T_CD): quem narra (A) encara a câmera (impacto em «contra»), aponta o holerite de E; em «Não pela
//      folga» E já está deitado na rede entre dois postes; em «encarece» dois blocos de relógio pulam da calçada com a etiqueta
//      «HORA MAIS CARA ▲»; em «obriga» a placa «CONTRATA-SE» vira «NÃO HÁ VAGAS»; os blocos rolam rua abaixo, a câmera segue.
// sD · plenário (T_CD → FIM1): os blocos rolam até os pés dos senadores (H, I), que votam; em «fácil» o carimbo «FOLGA
//      APROVADA»; A entra andando e em «quem paga» (impacto) ergue um bloco; em «Vocês escreveram» a câmera sobe ao painel, que
//      acende a página da Emenda 141/2026 (art. 2º); em «sem qualquer redução salarial» a caneta circula; mergulho na página,
//      que vira a janela da mesa de negociação (cen-mesa-negociacao, ninguém dentro) = 1º quadro do capítulo 2.
// Impactos: «Hoje» 0,10 · «Igual?» 3,80 · «contra» 10,02 · «quem» 19,18.
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela, asp } from "./kit";
import { cena, fatias, useNow, lin, Pf, janelaL, Wc } from "./camadas";
import type { V2 } from "./camadas";
import { BALOO, ponto, mira, Hz, Hw } from "./pix-pecas";

// =====================================================================================================================
// tempos
// =====================================================================================================================
const T_HOJE = 0.1, T_GANHA = t("p1", "ganha"), T_IGUALQ = t("p1", "igual", 2), F_IGUALQ = fim("p1", "igual", 2);
const T_MEIO = t("p1", "meio"), F_SAL = fim("p1", "salário"), T_UM = t("p1", "um");
const T_EU = SEC.p2.start, T_CONTRA = t("p2", "contra"), T_NAO = t("p2", "Não"), T_ENC = t("p2", "encarece"), T_HORA = t("p2", "hora");
const T_OBRIGA = t("p2", "obriga"), F_CONTR = fim("p2", "contratar");
const T_CONG = SEC.p3.start, T_DAR = t("p3", "dar"), F_FACIL = fim("p3", "fácil"), T_QUEM = t("p3", "quem"), T_VOCES = t("p3", "Vocês");
const T_TODAS = t("p3", "todas"), T_SEM = t("p3", "sem"), F_SALAR = fim("p3", "salarial");
export const FIM1 = SEC.p4.start;
const T_AB = F_IGUALQ + 0.1, T_BC = T_EU, T_CD = T_CONG + 0.02;

// =====================================================================================================================
// cenários (fatias: 4º número de cada faixa de public/quempaga/prof/<cen>-prof.json)
// =====================================================================================================================
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const PAT = cena("cen-patio-aeroporto", [40, 21.19, 12.8, 9.07, 6.0], 1024, 1536);
const PLE = cena("cen-plenario", [40, 38.73, 18.94, 9.07, 6.0], 1024, 1536);
const MESA = cena("cen-mesa-negociacao", [40, 28.37, 13.27, 9.26, 6.0], 1024, 1536); // 1º quadro do capítulo 2
type C3 = [number, number, number];
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
const em = (C: C3, d: number, sx: number, sy: number): V2 => ponto(C, d, sx / W(), sy / HQ());
// HTML em px do quadro (caixa x0, y0, w, h) como visto pela câmera C
const tela = (el: React.ReactNode, C: C3, d: number, x0: number, y0: number, w: number, h: number, extra: Partial<Layer> = {}): Layer =>
  Hz(el, em(C, d, x0 + w / 2, y0 + h / 2), d, w, h, C[2], extra);
// onde está, em mundo, quem foi posto com Pf: pé, altura, largura; e um ponto (fx, fy) da imagem
const mundo = (L: Layer, src: string) => { const xw = (L.x * L.d) / F, yF = (L.y * L.d) / F, hw = (L.h * L.d) / F; return { xw, yF, hw, ww: hw * asp(src) }; };
const noCorpo = (L: Layer, src: string, fx: number, fy: number): V2 => { const m = mundo(L, src), x = L.flip ? 1 - fx : fx; return [m.xw - m.ww / 2 + x * m.ww, m.yF - m.hw + fy * m.hw]; };
const cam = (p: V2, d: number, z: number, fx = 0.5, fy = 0.5): C3 => [...mira(p, d, z, fx, fy), z] as C3;
const kc = (tt: number, C: C3, e?: Key[5], r = 0, dx = 0, dy = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2], r, e);

// =====================================================================================================================
// peças comuns
// =====================================================================================================================
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => [number, number] }> = ({ id, borrao: b }) => {
  const NOW = useNow(), [bx, by] = b(NOW);
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${Math.max(0, bx).toFixed(1)} ${Math.max(0, by).toFixed(1)}`} />
        </filter>
      </svg>
    </>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const filtroL = (id: string, keys: Key[], b: (tt: number) => [number, number]): Layer =>
  ({ html: <FonteFiltro id={id} borrao={b} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));

// círculo da caneta vermelha (elipse em px do desenho) traçado de t0 a t0 + dur, com a caneta na ponta; depois some
const Circulo: React.FC<{ cx: number; cy: number; rx: number; ry: number; t0: number; dur?: number; esp?: number }> = ({ cx, cy, rx, ry, t0, dur = 0.42, esp = 8 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur), sai = clamp((NOW - t0 - dur) / 0.25);
  if (NOW < t0) return null;
  const a0 = -2.4, a = a0 + p * Math.PI * 2.15, px = cx + rx * Math.cos(a), py = cy + ry * Math.sin(a);
  const n = 48, pts = Array.from({ length: Math.max(2, Math.round(n * p)) }, (_, i) => {
    const b = a0 + (i / (n - 1)) * Math.PI * 2.15, r = 1 + 0.06 * Math.sin(b * 3);
    return `${(cx + rx * r * Math.cos(b)).toFixed(1)},${(cy + ry * r * Math.sin(b)).toFixed(1)}`;
  });
  const k = esp / 8;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <polyline points={pts.join(" ")} fill="none" stroke="#d11a1a" strokeWidth={esp} strokeLinecap="round" strokeLinejoin="round" />
      {sai < 1 ? <g transform={`translate(${px + 40 * k * sai} ${py - 120 * k * sai}) rotate(32) scale(${k})`} opacity={1 - sai}>
        <rect x={-9} y={-150} width={18} height={130} rx={5} fill="#d11a1a" stroke="#4a0a08" strokeWidth={3} />
        <rect x={-9} y={-150} width={18} height={26} rx={4} fill="#8a1010" />
        <polygon points="-9,-20 9,-20 0,0" fill="#f2e6cf" stroke="#4a0a08" strokeWidth={3} />
      </g> : null}
    </svg>
  );
};
// marca do carimbo (texto vermelho com moldura) que bate em `em`: cresce e assenta em 0,12 s
const Marca: React.FC<{ txt: React.ReactNode; em: number; fs: number; rot?: number; style?: React.CSSProperties }> = ({ txt, em: t0, fs, rot = -8, style }) => {
  const NOW = useNow();
  if (NOW < t0) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - t0) / 0.12));
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: "#c81e1e", border: `${fs * 0.09}px solid #c81e1e`, borderRadius: fs * 0.16, padding: `${fs * 0.1}px ${fs * 0.2}px ${fs * 0.02}px`,
      transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.92, mixBlendMode: "multiply", whiteSpace: "nowrap", textAlign: "center", ...style }}>{txt}</div>
  );
};
// o carimbo de madeira (base vermelha) descendo até `bate` e subindo depois; vale para tempo negativo (o laço do capítulo 4)
const Carimbo: React.FC<{ bate: number; larg: number }> = ({ bate, larg }) => {
  const NOW = useNow(), u = NOW - bate;
  const desce = u < 0 ? 1 - Math.pow(clamp((u + 0.55) / 0.55), 2) : 0; // 1 = no alto; acelera até bater
  const sobe = u > 0.12 ? outC((u - 0.12) / 0.45) : 0;
  const y = -900 * desce - 1100 * sobe, o = u > 0.5 ? 1 - clamp((u - 0.5) / 0.15) : 1;
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: -larg / 2, top: y - 300, width: larg, height: 300, opacity: o }}>
      <div style={{ position: "absolute", left: larg * 0.36, top: 0, width: larg * 0.28, height: larg * 0.28, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #c98a4a, #7a4316)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.44, top: larg * 0.24, width: larg * 0.12, height: 300 - larg * 0.24 - 110, background: "linear-gradient(90deg, #7a4316, #b5763a, #7a4316)", border: "4px solid #2a1406" }} />
      <div style={{ position: "absolute", left: 0, bottom: 22, width: larg, height: 90, borderRadius: 10, background: "linear-gradient(#b5763a, #8a5222)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.04, bottom: 0, width: larg * 0.92, height: 26, background: "#b81818", border: "4px solid #2a1406", borderRadius: 4 }} />
    </div>
  );
};
const Dedao: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => (
  <svg width={70} height={100} viewBox="0 0 70 100" style={{ position: "absolute", left: x - 35, top: y - 50, transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}>
    <path d="M10 95 C 4 60, 6 30, 22 12 C 34 0, 52 6, 54 24 C 56 44, 50 70, 46 95 Z" fill="#f4c9a4" stroke="#1a1410" strokeWidth={6} strokeLinejoin="round" />
    <path d="M24 22 C 30 16, 42 16, 44 26" fill="none" stroke="#c58f6a" strokeWidth={4} strokeLinecap="round" />
  </svg>
);

// ---------- o holerite (540 × 750 px de desenho): «EMPREGADO: VOCÊ», 44 h → 42 h, «SALÁRIO: IGUAL», «VALOR DA HORA» ----------
const HOL = { dw: 540, dh: 750 };
const Holerite: React.FC<{ bate: number; brilho: number; circ: number }> = ({ bate, brilho, circ }) => {
  const NOW = useNow(), batido = NOW >= bate, g = lin(NOW, brilho, brilho + 0.25), pulso = g > 0 ? 0.75 + 0.25 * Math.sin((NOW - brilho) * 9) : 0;
  const interroga = clamp((NOW - circ - 0.32) / 0.12);
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: "#1c1a17" }}>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", borderRadius: 8, boxShadow: "0 14px 30px rgba(0,0,0,.5)", border: "4px solid #2a221a" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 92, background: "#1f5a3a", borderRadius: "8px 8px 0 0", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px", boxSizing: "border-box" }}>
        <span style={{ color: "#fff", fontSize: 50, lineHeight: 1 }}>HOLERITE</span><span style={{ color: "#cfe6d6", fontSize: 30, lineHeight: 1 }}>DEZ/2026</span>
      </div>
      <div style={{ position: "absolute", left: 34, top: 112, fontSize: 40, lineHeight: 1 }}>EMPREGADO: VOCÊ</div>
      <div style={{ position: "absolute", left: 34, top: 186, fontSize: 32, lineHeight: 1, color: "#56625b" }}>JORNADA SEMANAL</div>
      <div style={{ position: "absolute", left: 30, top: 228, fontSize: 104, lineHeight: 1, color: batido ? "#8a8480" : "#1c1a17" }}>44 h</div>
      {batido ? <div style={{ position: "absolute", left: 24, top: 282, width: 230, height: 12, background: "#c81e1e", transform: "rotate(-6deg)", borderRadius: 6 }} /> : null}
      <div style={{ position: "absolute", left: 300, top: 230, width: 220, height: 110, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Marca txt="42 h" em={bate} fs={84} />
      </div>
      <div style={{ position: "absolute", left: 385, top: 290 }}><Carimbo bate={bate} larg={230} /></div>
      <div style={{ position: "absolute", left: 22, right: 22, top: 362, height: 4, background: "#2a221a", opacity: 0.25 }} />
      <div style={{ position: "absolute", left: 34, top: 388, fontSize: 64, lineHeight: 1 }}>SALÁRIO:</div>
      <div style={{ position: "absolute", left: 318, top: 384, padding: "4px 10px", fontSize: 64, lineHeight: 1, borderRadius: 10,
        background: g > 0 ? `rgba(255,214,40,${0.85 * g * pulso})` : undefined, boxShadow: g > 0 ? `0 0 ${36 * g * pulso}px rgba(255,200,40,${0.9 * g})` : undefined }}>IGUAL</div>
      <Circulo cx={410} cy={418} rx={128} ry={58} t0={circ} dur={0.32} />
      {interroga > 0 ? <div style={{ position: "absolute", left: 470, top: 300, fontSize: 120, lineHeight: 1, color: "#d11a1a", transform: `rotate(12deg) scale(${0.6 + 0.4 * interroga})`, opacity: interroga }}>?</div> : null}
      <div style={{ position: "absolute", left: 22, right: 22, top: 482, height: 4, background: "#2a221a", opacity: 0.25 }} />
      <div style={{ position: "absolute", left: 34, top: 520, fontSize: 28, lineHeight: 1, color: "#56625b", display: "flex", gap: 10, alignItems: "flex-end", width: 470 }}>
        <span>VALOR DA HORA</span><span style={{ flex: 1, borderBottom: "4px dotted #9aa39d", marginBottom: 6 }} />
      </div>
      {[590, 630, 670, 706].map((y, i) => <div key={y} style={{ position: "absolute", left: 34, width: 300 + 120 * ((i * 37) % 3) / 2, top: y, height: 16, borderRadius: 8, background: "rgba(60,60,50,.16)" }} />)}
      <Dedao x={8} y={612} /><Dedao x={532} y={600} flip />
    </div>
  );
};
const bob = (tt: number): Mv => ({ dx: 5 * Math.sin(tt * 2.1), dy: 4 * Math.sin(tt * 3.3 + 1) });

// =====================================================================================================================
// sA · a abertura na rua (0 → T_AB)
// =====================================================================================================================
const D_E = 10.63;
const E_A = Pf(RUA, "q-e-holerite", 500, 1075, D_E, 560, { life: 0, shadow: true, mv: bob });
const EA = mundo(E_A, "q-e-holerite");
// o papel na mão dele (recorte: x 165–435, y 345–720 de 472 × 1422) desenhado maior que o pintado, com os dedões por cima
const HOL_C: V2 = [EA.xw - EA.ww / 2 + 0.636 * EA.ww, EA.yF - EA.hw + 0.374 * EA.hw];
const HOL_W = 0.19 * EA.hw, HOL_H = 0.264 * EA.hw;
const holerite = (): Layer => Hw(<Holerite bate={T_HOJE} brilho={T_GANHA + 0.2} circ={T_IGUALQ + 0.02} />, HOL_C, D_E - 0.01, HOL_W, HOL_H, HOL.dw, HOL.dh, { mv: bob });
// câmera do quadro 0 (a emenda do capítulo 4 termina aqui): holerite com 0,45 da altura, ≈ 700 px de altura
export const C0: C3 = cam(HOL_C, D_E, 7.1, 0.5, 0.45);
const CM: C3 = cam(noCorpo(E_A, "q-e-holerite", 0.5, 0.4), D_E, 3.8, 0.5, 0.45);                        // plano médio: E sorrindo
const CS: C3 = cam([HOL_C[0], HOL_C[1] + 0.07 * HOL_H], D_E, 7.0, 0.5, 0.42);                               // «SALÁRIO: IGUAL»
const camA: Key[] = [
  kc(-0.5, C0, undefined, 0, -14, 30), K(-0.49, [C0[0] - 14, C0[1] + 30], C0[2] + 0.3, 0),
  kc(0.35, C0, "o"),                                         // o carimbo bate em «Hoje»
  kc(1.9, CM, "io"), K(T_GANHA - 0.02, [CM[0] + 45, CM[1] - 20], CM[2] + 0.8, 0, "l"),                               // recua: E sorri com o holerite
  kc(T_GANHA + 0.42, CS, "o"), kc(T_AB - 0.18, CS, "l", 0, 6, 4),                          // «ganha igual» → «Igual?»
  kc(T_AB + 0.04, CS, "i", 6, 620, 0),                                                     // chicote para a direita
];
const sA: Shot = { a: 0, b: T_AB, hits: [T_HOJE, T_IGUALQ], tone: "url(#chA)", cam: camA, focus: D_E,
  atmos: { poeira: 16, seed: 5, raios: { x: 0.82, ang: 22, forca: 0.45 } },
  layers: [filtroL("chA", camA, (tt) => [sino(tt, T_AB - 0.22, T_AB, T_AB + 1, 46), 0]), ...fatias(RUA), E_A, holerite()] };

// =====================================================================================================================
// sB · o pátio do aeroporto (T_AB → T_BC): o quadro de avisos, o holerite do copiloto, os bonés
// =====================================================================================================================
const D_P = 9.07;
const Q = { dw: 640, dh: 1180 };
const QUEDA = [[0, 2], [1, 0], [2, 1]].map(([r, c], i) => ({ r, c, t0: T_UM + 0.04 + 0.12 * i }));
const Bone: React.FC<{ r: number; c: number }> = ({ r, c }) => {
  const NOW = useNow(), q = QUEDA.find((k) => k.r === r && k.c === c), x0 = 105 + 215 * c, y0 = 776 + 96 * r;
  const u = q ? Math.max(0, NOW - q.t0) : 0, chao = 1128 - y0, dy = Math.min(chao, 2600 * u * u), rot = q ? Math.min(1, dy / chao) * (c === 1 ? -100 : 95) : 0;
  return (
    <>
      <div style={{ position: "absolute", left: x0 - 9, top: y0 - 58, width: 18, height: 18, borderRadius: 9, background: "#9aa3ad", border: "3px solid #2a2f36" }} />
      <Img src={staticFile(`${FRAME.dir}q-bone-copiloto.png`)} maxRetries={10}
        style={{ position: "absolute", left: x0 - 70, top: y0 - 50 + dy, width: 140, height: 111, transform: `rotate(${rot}deg)` }} />
    </>
  );
};
const Quadro: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, ...BALOO, color: "#1c1a17" }}>
    {[70, 545].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 980, width: 26, height: 200, background: "linear-gradient(90deg, #5c6670, #aab4be, #5c6670)", border: "3px solid #1d2228" }} />)}
    <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 1010, background: "linear-gradient(#3c4650, #2c343c)", border: "8px solid #8c96a0", borderRadius: 14, boxSizing: "border-box", boxShadow: "0 18px 40px rgba(0,0,0,.6)" }} />
    {/* a manchete (Panrotas, 14/12/2026) */}
    <div style={{ position: "absolute", left: 28, top: 28, width: 584, height: 380, background: "#f7f4ec", transform: "rotate(-1deg)", padding: "18px 22px", boxSizing: "border-box", boxShadow: "0 6px 14px rgba(0,0,0,.5)" }}>
      <div style={{ fontSize: 22, color: "#7a2020", letterSpacing: 1 }}>PANROTAS · 14/12/2026</div>
      <div style={{ height: 3, background: "#7a2020", margin: "6px 0 10px" }} />
      <div style={{ fontSize: 46, lineHeight: 1.08 }}>Gol Linhas Aéreas negocia redução de jornada de até 300 copilotos</div>
      <div style={{ fontSize: 22, lineHeight: 1.2, color: "#4c5650", marginTop: 12 }}>≈ 270 a 300 de 928 copilotos · Valor, 11/12; Panrotas, 14/12</div>
      <div style={{ fontSize: 20, lineHeight: 1.2, color: "#6a6f6c", marginTop: 6 }}>A Gol não comenta; fontes citam o petróleo e o fim da 6x1</div>
    </div>
    {/* o holerite do copiloto */}
    <div style={{ position: "absolute", left: 110, top: 432, width: 420, height: 270, background: "#fbf8ef", transform: "rotate(1.2deg)", boxShadow: "0 6px 14px rgba(0,0,0,.5)" }}>
      <div style={{ height: 58, background: "#1f5a3a", color: "#fff", fontSize: 36, lineHeight: "58px", paddingLeft: 20 }}>HOLERITE</div>
      <div style={{ fontSize: 42, lineHeight: 1, margin: "18px 0 0 20px" }}>EMPREGADO: COPILOTO</div>
      <div style={{ fontSize: 30, lineHeight: 1, margin: "18px 0 0 20px", color: "#56625b" }}>JORNADA: INTEIRA</div>
      <div style={{ fontSize: 30, lineHeight: 1, margin: "12px 0 0 20px", color: "#56625b" }}>SALÁRIO: INTEIRO</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center" }}>
        <Marca txt={<>MEIO EXPEDIENTE<br />MEIO SALÁRIO</>} em={F_SAL + 0.02} fs={44} rot={-7} style={{ background: "rgba(255,250,240,.55)" }} />
      </div>
    </div>
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <Bone key={`${r}${c}`} r={r} c={c} />))}
  </div>
);
const QD_PE: V2 = Wc(PAT, 330, 1135, D_P), QD_H = 1150, QD_W = (QD_H * Q.dw) / Q.dh;
const QD_C: V2 = [QD_PE[0], QD_PE[1] - QD_H / 2];
const naQuadro = (x: number, y: number): V2 => [QD_C[0] + (x / Q.dw - 0.5) * QD_W, QD_C[1] + (y / Q.dh - 0.5) * QD_H];
const quadro = (): Layer => Hw(<Quadro />, QD_C, D_P - 0.01, QD_W, QD_H, Q.dw, Q.dh);
const COP = Pf(PAT, "q-copiloto-a", 615, 1135, D_P, 540, { life: 1, shadow: true, flip: true });
const CN: C3 = cam(naQuadro(320, 220), D_P, 2.8, 0.5, 0.36);
// a manchete mais alta (0,25): o holerite do copiloto fica acima da faixa da legenda; a chave do chicote segue em CN
const CN2: C3 = cam(naQuadro(320, 220), D_P, 2.8, 0.5, 0.25);
const CH: C3 = cam(naQuadro(320, 567), D_P, 3.0, 0.46, 0.5);
const CWB: C3 = cam([(QD_PE[0] + (COP.x * D_P) / F) / 2, QD_PE[1] - 0.48 * QD_H], D_P, 0.7, 0.5, 0.47);
const camB: Key[] = [
  K(T_AB - 0.02, [CN[0] - 130, CN[1] - 20], CN[2] + 1.4, -5), kc(T_AB + 0.34, CN2, "o"), kc(T_MEIO - 0.1, CN2, "l", 0, 6, 4), // a manchete
  kc(T_MEIO + 0.32, CH, "io"), kc(F_SAL + 0.25, CH, "l", 0, 8, 4),                                            // o holerite do copiloto
  kc(T_UM + 0.1, CWB, "o"), kc(T_BC - 0.3, CWB, "l", 0, 12, 0),                                               // os bonés caem
  kc(T_BC + 0.04, CWB, "i", 6, 260, 0),
];
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, tone: "url(#chB) saturate(1.05)", cam: camB, focus: D_P,
  atmos: { poeira: 10, seed: 9, raios: { x: 0.25, ang: 14, cor: "rgba(190,220,255,.45)", forca: 0.35 } },
  layers: [filtroL("chB", camB, (tt) => [sino(tt, T_AB - 1, T_AB, T_AB + 0.3, 46) + sino(tt, T_BC - 0.25, T_BC, T_BC + 1, 46), 0]),
    ...fatias(PAT), quadro(), COP] };

// =====================================================================================================================
// sC · a rua de novo (T_BC → T_CD): A encara, E na rede, os blocos da hora, «CONTRATA-SE» → «NÃO HÁ VAGAS»
// =====================================================================================================================
const A_C = Pf(RUA, "a-encara", 455, 1105, D_E, 600, { life: 1, shadow: true,
  swap: [[T_CONTRA + 0.02, "a-aponta.png"], [T_ENC, "a-explica.png"], [T_OBRIGA + 0.02, "a-tantofaz.png"]] });
const E_C = Pf(RUA, "q-e-holerite", 650, 985, D_E, 470, { life: 1, shadow: true, to: T_NAO });
const EC = mundo(E_C, "q-e-holerite");
const HOL2_C: V2 = [EC.xw - EC.ww / 2 + 0.636 * EC.ww, EC.yF - EC.hw + 0.374 * EC.hw];
const holerite2 = (): Layer => Hw(<Holerite bate={-10} brilho={1e9} circ={1e9} />, HOL2_C, D_E - 0.01, 0.19 * EC.hw, 0.264 * EC.hw, HOL.dw, HOL.dh, { to: T_NAO });
// a rede entre dois postes de madeira (por código), na calçada à direita
const REDE = { px: 700, py: 1000, larg: 330 };
const Rede: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), sw = 3 * Math.sin((NOW - T_NAO) * 2.2);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0.02, 0.98].map((x) => <div key={x} style={{ position: "absolute", left: x * w - w * 0.025, top: 0, width: w * 0.05, height: h, background: "linear-gradient(90deg, #5a3414, #a2673a, #5a3414)", border: `${w * 0.006}px solid #24140a`, borderRadius: w * 0.01 }} />)}
      <Img src={staticFile(`${FRAME.dir}q-e-rede.png`)} maxRetries={10}
        style={{ position: "absolute", left: w * 0.03, top: h * 0.18, width: w * 0.94, height: (w * 0.94 * 1091) / 1024, transform: `rotate(${sw}deg)`, transformOrigin: "50% 0%" }} />
    </div>
  );
};
const RD_PE: V2 = Wc(RUA, REDE.px, REDE.py, D_E + 0.02), RD_W = REDE.larg * 1.5625 * (D_E / F), RD_H = RD_W * 1.12;
const rede = (): Layer => Hw(<Rede w={600} h={672} />, [RD_PE[0], RD_PE[1] - RD_H / 2], D_E + 0.02, RD_W, RD_H, 600, 672, { from: T_NAO - 0.02,
  mv: (tt) => ({ s: 0.9 + 0.1 * outC(lin(tt, T_NAO, T_NAO + 0.2)), o: clamp((tt - T_NAO + 0.02) / 0.08) }) });
// a placa de cavalete na calçada, à esquerda: «CONTRATA-SE» vira «NÃO HÁ VAGAS» em «obriga»
const Cavalete: React.FC = () => {
  const NOW = useNow(), g = lin(NOW, T_OBRIGA + 0.06, T_OBRIGA + 0.34), ang = 180 * outC(g), verso = ang > 90;
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, perspective: 1200 }}>
      <div style={{ position: "absolute", left: 30, top: 40, width: 20, height: 500, background: "#5a3414", transform: "rotate(8deg)" }} />
      <div style={{ position: "absolute", left: 350, top: 40, width: 20, height: 500, background: "#5a3414", transform: "rotate(-8deg)" }} />
      <div style={{ position: "absolute", left: 10, top: 0, width: 380, height: 330, transform: `rotateY(${ang}deg)`, background: verso ? "#f3e9d6" : "#fff7e0",
        border: "10px solid #3a2313", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", boxShadow: "0 10px 24px rgba(0,0,0,.45)" }}>
        <div style={{ transform: verso ? "scaleX(-1)" : undefined, fontSize: verso ? 74 : 70, lineHeight: 1.02, color: verso ? "#b3121b" : "#1f6a3a" }}>
          {verso ? <>NÃO HÁ<br />VAGAS</> : <>CONTRATA<br />-SE</>}</div>
      </div>
    </div>
  );
};
const CV_PE: V2 = Wc(RUA, 185, 1040, D_E), CV_H = 260 * 1.5625 * (D_E / F), CV_W = (CV_H * 400) / 540;
// o cavalete fica 0,16 da largura dele à direita do ponto da câmera (CV_PE): na virada não encosta na borda esquerda
const cavalete = (): Layer => Hw(<Cavalete />, [CV_PE[0] + 0.16 * CV_W, CV_PE[1] - CV_H / 2], D_E - 0.02, CV_W, CV_H, 400, 540);
// os dois blocos de relógio: pulam da calçada em «encarece», a etiqueta sobe em «hora», rolam rua abaixo no fim de «contratar»
const BL_PE: V2 = Wc(RUA, 560, 1125, D_E - 0.05), BL_H = 150 * 1.5625 * (D_E / F);
const T_ROLA = F_CONTR - 0.35;
const bloco = (i: number): Layer => {
  const d = D_E - 0.05 - 0.02 * i, x0 = BL_PE[0] + i * BL_H * 1.15, t0 = T_ENC + 0.08 * i;
  return { src: "q-bloco-relogio.png", x: (x0 * F) / d, y: ((BL_PE[1] - BL_H / 2) * F) / d, h: (BL_H * F) / d, d, from: t0 - 0.01, shadow: false,
    mv: (tt) => {
      const u = tt - t0, sal = u < 0.4 ? -Math.sin((Math.PI * u) / 0.4) * BL_H * 1.3 + (1 - u / 0.4) * BL_H * 0.9 : -Math.abs(Math.sin((u - 0.4) * 9)) * BL_H * 0.12 * Math.exp(-(u - 0.4) * 4);
      const r = Math.max(0, tt - T_ROLA), dx = 1400 * r * r + 500 * r;
      return { dx: (dx * F) / d, dy: (sal * F) / d, rot: (dx / BL_H) * 70 + (u < 0.4 ? 20 * Math.sin(u * 20) : 0) };
    } };
};
const Etiqueta: React.FC = () => {
  const NOW = useNow(), u = lin(NOW, T_HORA - 0.05, T_HORA + 0.3);
  return (
    <div style={{ position: "absolute", left: 0, top: 160 * (1 - outC(u)), width: 420, height: 150, opacity: clamp(u * 4) * (1 - lin(NOW, T_OBRIGA - 0.1, T_OBRIGA + 0.15)), ...BALOO, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#ffd84a", border: "8px solid #2a1806", borderRadius: "18px 60px 60px 18px", padding: "10px 28px", fontSize: 50, lineHeight: 1.05, color: "#2a1806", textAlign: "center" }}>HORA MAIS<br />CARA ▲</div>
    </div>
  );
};
const etiqueta = (): Layer => Hw(<Etiqueta />, [BL_PE[0] + BL_H * 0.58, BL_PE[1] - BL_H * 2.05], D_E - 0.1, BL_H * 2.4, BL_H * 0.86, 420, 150, { from: T_HORA - 0.06 });
const AC = mundo(A_C, "a-encara");
const CA: C3 = cam([AC.xw + 60, AC.yF - 0.8 * AC.hw], D_E, 4.8, 0.5, 0.36);                   // A encara (rosto a 1/3)
const CR: C3 = cam([(AC.xw + RD_PE[0]) / 2 + 40, AC.yF - 0.55 * AC.hw], D_E, 2.6, 0.5, 0.5); // a rede ao fundo, A à esquerda
const CBL: C3 = cam([BL_PE[0] + BL_H * 0.6, BL_PE[1] - BL_H * 1.2], D_E, 4.0, 0.5, 0.5);          // os blocos e a etiqueta
const CCV: C3 = cam([CV_PE[0] + 0.5 * (AC.xw - CV_PE[0]), CV_PE[1] - CV_H * 0.75], D_E, 3.6, 0.5, 0.45);        // a placa e A
const camC: Key[] = [
  kc(T_BC - 0.02, CA, undefined, -5, -260, 0), kc(T_BC + 0.34, CA, "o"), kc(T_NAO - 0.1, CA, "l", 0, 30, -10),   // «Eu sou contra»
  kc(T_NAO + 0.38, CR, "io"), kc(T_ENC - 0.05, CR, "l", 0, 12, -4),                                              // «Não pela folga»: a rede
  kc(T_ENC + 0.35, CBL, "o"), kc(T_OBRIGA - 0.42, CBL, "l", 0, 10, -8),                                          // «encarece a sua hora»
  kc(T_OBRIGA + 0.06, CCV, "io"), kc(T_ROLA + 0.05, CCV, "l", 0, 10, 0),                                         // «não obriga ninguém a contratar»
  K(T_CD - 0.22, [CBL[0] + 70, CBL[1] - 90], 3.7, 0, "io"), K(T_CD + 0.04, [CBL[0] + 120, CBL[1] - 220], 3.5, 6, "i"),                                // segue os blocos rua abaixo
];
const sC: Shot = { a: T_BC, b: T_CD, fade: 0, hits: [T_CONTRA], tone: "url(#chC)", cam: camC, focus: D_E,
  atmos: { poeira: 16, seed: 21, raios: { x: 0.82, ang: 22, forca: 0.45 } },
  layers: [filtroL("chC", camC, (tt) => [sino(tt, T_BC - 1, T_BC, T_BC + 0.3, 46) + sino(tt, T_CD - 0.3, T_CD, T_CD + 1, 46), 0]),
    ...fatias(RUA), cavalete(), rede(), E_C, holerite2(), A_C, bloco(0), bloco(1), etiqueta()] };

// =====================================================================================================================
// sD · o plenário (T_CD → FIM1) e o mergulho na página da emenda
// =====================================================================================================================
const D_L = 9.07;
const SEN_H = Pf(PLE, "h-vota", 500, 1125, D_L, 520, { life: 1, shadow: true });
const SEN_I = Pf(PLE, "i-vota", 650, 1125, D_L, 540, { life: 1, shadow: true });
const T_ENTRA = T_CD + 0.15;
const A_D = Pf(PLE, "a-anda", 360, 1160, D_L, 560, { life: 1, shadow: true,
  swap: [[T_DAR + 0.1, "a-aponta.png"], [T_QUEM - 0.02, "a-circula.png"], [T_VOCES + 0.05, "a-aponta.png"]],
  mv: (tt) => { const p = lin(tt, T_ENTRA, T_ENTRA + 0.6); return { dx: (-480 * (1 - outC(p)) * F) / D_L, dy: p > 0 && p < 1 ? -Math.abs(Math.sin(tt * 13)) * 12 : 0 }; } });
const AD = mundo(A_D, "a-encara");
// os blocos entram rolando da esquerda e param aos pés dos senadores; um deles sobe à mão de A em «quem»
const BP_PE: V2 = Wc(PLE, 560, 1140, D_L - 0.03), BP_H = 120 * 1.5625 * (D_L / F);
const MAO: V2 = noCorpo(A_D, "a-circula", 0.84, 0.07);
const blocoP = (i: number): Layer => {
  const d = D_L - 0.03 - 0.02 * i, x0 = BP_PE[0] + (i - 0.5) * BP_H * 1.3, chega = T_CD + 0.55 + 0.1 * i;
  return { src: "q-bloco-relogio.png", x: (x0 * F) / d, y: ((BP_PE[1] - BP_H / 2) * F) / d, h: (BP_H * F) / d, d, shadow: false,
    mv: (tt) => {
      const r = 1 - outC(lin(tt, T_CD - 0.1, chega)), dx = -1500 * r;
      if (i === 1 && tt > T_QUEM - 0.1) { // sobe à mão de A
        const u = outC(lin(tt, T_QUEM - 0.1, T_QUEM + 0.1)), mx = MAO[0] - x0, my = MAO[1] - (BP_PE[1] - BP_H / 2);
        return { dx: (mx * u * F) / d, dy: (my * u * F) / d, s: 1 + 0.3 * u, rot: -8 * u };
      }
      return { dx: (dx * F) / d, rot: (dx / BP_H) * 70, dy: (-Math.abs(Math.sin(r * 12)) * BP_H * 0.15 * F) / d };
    } };
};
const aprovada = (): Layer => {
  const p = noCorpo(SEN_H, "h-vota", 0.5, -0.12), q = noCorpo(SEN_I, "i-vota", 0.5, -0.12), c: V2 = [(p[0] + q[0]) / 2 + 40, (p[1] + q[1]) / 2 + 0.12 * SEN_H.h * D_L / F];
  return Hw(<div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Marca txt={<>FOLGA<br />APROVADA</>} em={F_FACIL - 0.25} fs={78} rot={-8} style={{ background: "rgba(255,250,240,.8)" }} /></div>, c, D_L - 0.2, 430, 230, 460, 240, { from: F_FACIL - 0.26, to: T_QUEM - 0.12 });
};
// a página da emenda no painel do plenário (pintado liso no alto, d 40) e, atrás dela, a janela da mesa de negociação
const PG = { px: 512, py: 252, ph: 236, a: 0.745 }, D_PG = 38.5, D_JAN = 38.55;
const PG_C: V2 = Wc(PLE, PG.px, PG.py, D_PG), PG_HW = PG.ph * 1.5625 * (D_PG / F), PG_HP = PG.ph * 1.5625;
const T_ACENDE = T_VOCES + 0.35, T_SOME = F_SALAR - 0.42;
const LINHAS = ["…sem qualquer", "redução salarial", "nominal, proporcional", "ou de qualquer outra", "espécie."];
const Pagina: React.FC = () => {
  const NOW = useNow(), luz = lin(NOW, T_ACENDE, T_ACENDE + 0.3), some = 1 - lin(NOW, T_SOME, T_SOME + 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: "#1c1a17", opacity: luz * some }}>
      <div style={{ position: "absolute", inset: -14, background: "rgba(170,210,255,.5)", filter: "blur(16px)" }} />
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", padding: "26px 30px", boxSizing: "border-box" }}>
        <div style={{ fontSize: 24, color: "#25563a", lineHeight: 1.1 }}>EMENDA CONSTITUCIONAL Nº 141/2026</div>
        <div style={{ fontSize: 22, color: "#5b6e62", lineHeight: 1.3 }}>art. 2º · Planalto</div>
        <div style={{ height: 3, background: "#25563a", margin: "10px 0 16px" }} />
        {LINHAS.map((l, i) => {
          const v = clamp((NOW - (T_TODAS - 0.1) - 0.16 * i) / 0.12);
          return <div key={i} style={{ fontSize: 46, lineHeight: 1.18, opacity: i < 2 ? 1 : v, color: i < 2 ? "#b3121b" : "#1c1a17" }}>{l}</div>;
        })}
        <div style={{ position: "absolute", left: 30, bottom: 18, fontSize: 18, color: "#5b6e62" }}>planalto.gov.br</div>
      </div>
      <Circulo cx={200} cy={170} rx={205} ry={70} t0={T_SEM} dur={0.55} esp={9} />
    </div>
  );
};
const PG_DW = 470, PG_DH = PG_DW / PG.a;
const pagina = (): Layer => Hw(<Pagina />, PG_C, D_PG, PG_HW * PG.a, PG_HW, PG_DW, PG_DH);
const janela = (): Layer => janelaL(MESA, [], (Wc(PLE, PG.px, PG.py, D_JAN)[0]), Wc(PLE, PG.px, PG.py, D_JAN)[1], D_JAN, PG_HP, PG.a, { moldura: "nenhuma" });
const JAN_C: V2 = Wc(PLE, PG.px, PG.py, D_JAN);
const CWD: C3 = cam([(AD.xw + (SEN_I.x * D_L) / F) / 2, AD.yF - 0.5 * AD.hw], D_L, 1.6, 0.5, 0.46);
const CQ: C3 = cam([AD.xw + 0.1 * AD.hw, AD.yF - 0.62 * AD.hw], D_L, 4.2, 0.5, 0.42);
const Z_PG = 21.0, CPG: C3 = cam(PG_C, D_PG, Z_PG, 0.5, 0.36);
const T_MERG = F_SALAR - 0.55;
const camD: Key[] = [
  kc(T_CD - 0.02, CWD, undefined, -5, -200, 0), kc(T_CD + 0.36, CWD, "o"), kc(T_QUEM - 0.25, CWD, "l", 0, 20, -10),  // senadores, A entra
  kc(T_QUEM + 0.12, CQ, "o"), kc(T_VOCES - 0.02, CQ, "l", 0, 10, -6),                                                // «quem paga essa hora»
  K(T_VOCES + 0.5, [(CQ[0] + CPG[0]) / 2, CQ[1] + (CPG[1] - CQ[1]) * 0.35], 19.2, 0, "i"), kc(T_VOCES + 1.15, CPG, "o"), K(T_MERG, [CPG[0], CPG[1]], Z_PG + 0.6, 0, "l"),                                                       // sobe ao painel
  ...mergulhoJanela(T_MERG + 0.01, FIM1, [CPG[0], CPG[1]], Z_PG + 0.6, JAN_C, D_JAN, PG_HP),
];
const focoD = (tt: number) => (tt < T_VOCES + 0.3 ? D_L : D_L + (D_PG - D_L) * outC(lin(tt, T_VOCES + 0.3, T_VOCES + 1.0)));
const sD: Shot = { a: T_CD, b: FIM1, fade: 0, hits: [T_QUEM], tone: "url(#chD)", cam: camD, focus: focoD,
  atmos: { poeira: 12, seed: 31, raios: { x: 0.5, ang: 0, cor: "rgba(200,225,255,.35)", forca: 0.3 } },
  layers: [filtroL("chD", camD, (tt) => [sino(tt, T_CD - 1, T_CD, T_CD + 0.3, 46), sino(tt, T_VOCES + 0.1, T_VOCES + 0.6, T_VOCES + 1.1, 18)]),
    ...fatias(PLE), janela(), pagina(), SEN_H, SEN_I, blocoP(0), blocoP(1), A_D, aprovada()] };

export const SHOTS: Shot[] = [sA, sB, sC, sD];
// o laço: a emenda do capítulo 4 termina no quadro 0 deste plano (mesmas camadas, mesma câmera C0 em t = 0)
export const LACO = { s1: sA, camS1: camA, C0 };
export const SONDA = { HOL_C, HOL_W, HOL_H, QD_C, CN, CH, CWB, CA, CR, CBL, CCV, CWD, CQ, CPG, JAN_C, PG_HP };
