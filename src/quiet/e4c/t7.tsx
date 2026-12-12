// Trecho t7 do ep. 4 («What If You Were Born With Infinite IQ?»), 266,022 → 341,945 s da voz v2: a onda verde (12 anos).
//   A   266,02 → 269,8  cozinha de dia, o mapa já na mesa; o engenheiro e os dois de terno entram secos (de meia, sapato na mão),
//                       «você» de pé do outro lado da mesa; em «map» a câmera desce ao mapa
//   B   269,7  → 274,26 o mapa visto de cima: MAIN ST → 6 MI → 22 pontos; mergulho rasante na avenida
//   C   274,26 → 289,1  ⚡ parking: banco de trás (a mãe dirigindo); ×1,000; ALL GREEN; ALL RED; três empurrões, um por «red» (⚡ 288,26)
//   D   289,0  → 302,7  o drone: ¼ MI, o carro a 35 MPH, 26 s, a cascata dos cruzamentos, ⚡ glide, 0 STOPS
//   E   302,5  → 308,5  cozinha: o engenheiro sem graça (três balões)
//   F   308,4  → 312,3  «você» sentado no mapa, RETIMED; a câmera desce ao mapa
//   G   312,1  → 312,9  o mapa de cima: a onda corre pelos 22 pontos
//   H   312,7  → 318,3  banco de trás: os anéis acendem um depois do outro, 0 RED; ⚡ 49 MIN no painel
//   I   318,1  → 321,7  a mãe entra pela porta da lavanderia, dois balões; «você» não levanta a cabeça; a câmera vai à janela
//   J   321,4  → 330,1  drone ao entardecer (faróis): 20,000 CARS, 3 MIN EACH, ⚡ 40 DAYS, a câmera recua
//   K   329,9  → 335,7  cozinha: os de terno em volta (dos rostos às meias), a mãe na porta com a caneca
//   L1  335,5  → 338,5  noite: «você» sozinho com o mapa
//   L2  338,3  → 340,7  👁 plano fechado, «SURPRISES: 0» no canto do olho
//   L3  340,45 → 341,945 noite: a câmera vira para o vão escuro da porta da sala e mergulha (DAY 4,383 → 4,748)
// Impactos: parking 274,26 · red 288,26 · glide 300,42 · 49 316,84 · forty 327,40. Sem cartão REAL (licença da figura da FHWA
// não confirmada; ver o relatório do montador).
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BG, BGP, CIANO, F, K, TOM, clamp, outC } from "../kit";
import { H, PX, Wp, asp, boneco, face, lin, nitido, pt, seca, useNow } from "../camadas";
import type { Luz, V2 } from "../camadas";
import { anel, balao, medida, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "../e4/dia";

// ---------- ajudantes (de t3) ----------
const alt = (px: number, d: number) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto, na fatia d
const kam = (t: number, P: V2, d: number, m: number, o: V2 = [0, 0], r = 0, e?: Key[5]): Key => {
  const z = d * (1 - 1 / m);
  return K(t, [P[0] - (o[0] * (d - z)) / F, P[1] - (o[1] * (d - z)) / F], z, r, e);
};
// câmera centrada no ponto (px, py) da foto, ampliação m da fatia d
const kf = (t: number, px: number, py: number, d: number, m: number, e?: Key[5], r = 0): Key => kam(t, Wp(px, py, d), d, m, [0, 0], r, e);
type Pl = { src: string; iw: number; ih: number; d: number; Hs: number; c: V2 };
const pl = (src: string, iw: number, ih: number, d: number, Hs: number, ipt: V2, s: V2): Pl => {
  const k = Hs / ih;
  return { src, iw, ih, d, Hs, c: [s[0] - (ipt[0] - iw / 2) * k, s[1] - (ipt[1] - ih / 2) * k] };
};
const plL = (p: Pl, extra: Partial<Layer> = {}): Layer => ({ src: p.src + ".png", x: p.c[0], y: p.c[1], h: p.Hs, d: p.d, ...extra });
const isc = (p: Pl, ix: number, iy: number): V2 => { const k = p.Hs / p.ih; return [p.c[0] + (ix - p.iw / 2) * k, p.c[1] + (iy - p.ih / 2) * k]; };
const mundo = (s: V2, d: number): V2 => [(s[0] * d) / F, (s[1] * d) / F];
const ip = (p: Pl, ix: number, iy: number, d = p.d): V2 => mundo(isc(p, ix, iy), d);

const brilho = (px: number) => `drop-shadow(0 0 ${px.toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(px * 3).toFixed(1)}px rgba(63,230,255,.4))`;
type Bx = { x0: number; y0: number; ww: number; hh: number };
const bx = (pts: V2[], m: number): Bx => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
  return { x0, y0, ww: Math.max(...xs) + m - x0, hh: Math.max(...ys) + m - y0 };
};
// svg em coordenadas de mundo, preso ao mundo na profundidade d (de t2)
const svgMundo = (b: Bx, d: number, esp: number, el: React.ReactNode, from?: number, to?: number, ciano = true): Layer =>
  H((w, h) => (
    <svg viewBox={`${b.x0} ${b.y0} ${b.ww} ${b.hh}`} width={w} height={h}
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: ciano ? brilho(Math.max(1.5, ((esp * w) / b.ww) * 1.3)) : undefined }}>{el}</svg>
  ), b.x0 + b.ww / 2, b.y0 + b.hh / 2, d, b.ww, b.hh, { from, to });

// imagem (de public/quiet/) com filtro e máscara próprios, como camada HTML
const Foto: React.FC<{ src: string; w: number; h: number; filtro?: string; mask?: string; flip?: boolean }> = ({ src, w, h, filtro, mask, flip }) => (
  <div style={{ width: w, height: h, WebkitMaskImage: mask, maskImage: mask }}>
    <Img src={staticFile(`quiet/${src}`)} maxRetries={10} style={{ width: w, height: h, display: "block", filter: filtro, transform: flip ? "scaleX(-1)" : undefined }} />
  </div>
);
const SombraMole: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(ellipse, rgba(24,14,6,.55), rgba(24,14,6,.22) 45%, rgba(24,14,6,0) 70%)" }} />
);

// cronômetro do olhar do QI (de t2): o mostrador ciano enche e o número conta de 00:00 até 00:ate em dur s
const Crono: React.FC<{ w: number; h: number; from: number; dur: number; ate: number }> = ({ w, h, from, dur, ate }) => {
  const t = useNow(), q = lin(t, from, from + 0.08);
  if (q <= 0) return null;
  const p = clamp((t - from) / dur), n = Math.floor(ate * p + 1e-6), rr = h * 0.34, tam = h * 0.66;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", gap: h * 0.16, transform: `scale(${0.86 + 0.14 * outC(q)})` }}>
      <svg width={rr * 2.4} height={rr * 2.4} viewBox={`${-rr * 1.2} ${-rr * 1.2} ${rr * 2.4} ${rr * 2.4}`} style={{ overflow: "visible", filter: brilho(rr * 0.09) }}>
        <circle r={rr} stroke={CIANO} strokeWidth={rr * 0.08} fill="rgba(0,0,0,.25)" opacity={0.45} />
        <circle r={rr} stroke={CIANO} strokeWidth={rr * 0.14} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} transform="rotate(-90)" strokeLinecap="round" />
        <line x1={0} y1={0} x2={rr * 0.74 * Math.sin(p * 2 * Math.PI)} y2={-rr * 0.74 * Math.cos(p * 2 * Math.PI)} stroke={CIANO} strokeWidth={rr * 0.1} strokeLinecap="round" />
      </svg>
      <div style={rotuloCss(tam)}>{`00:${String(n).padStart(2, "0")}`}</div>
    </div>
  );
};
// conta com milhar em vírgula («20,000 CARS»); a pancada de escala ao pousar, como a conta de pecas.tsx
const Conta: React.FC<{ de: number; ate: number; from: number; dur: number; tam: number; antes: string; depois: string }> = ({ de, ate, from, dur, tam, antes, depois }) => {
  const NOW = useNow(), p = lin(NOW, from, from + dur), v = Math.round(de + (ate - de) * outC(p));
  const pancada = 1 + 0.18 * (1 - outC(lin(NOW, from + dur, from + dur + 0.12))) * (p >= 1 ? 1 : 0);
  return <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${pancada})`, ...rotuloCss(tam) }}>{antes}{v.toLocaleString("en-US")}{depois}</div>;
};
const conta = (p: V2, d: number, de: number, ate: number, from: number, dur: number, to: number, tam: number, antes = "", depois = ""): Layer => {
  const n = antes.length + Math.max(de, ate).toLocaleString("en-US").length + depois.length + 1, ww = n * 0.48 * tam + tam, hh = tam * 1.6;
  return H((w, h) => <div style={{ position: "relative", width: w, height: h }}>
    <Conta de={de} ate={ate} from={from} dur={dur} tam={(tam * w) / ww} antes={antes} depois={depois} /></div>, p[0], p[1], d, ww, hh, { from, to });
};

// ---------- a cozinha (costura com t6, t8 e t9: exportados) ----------
export const COZ = "e4-cen-cozinha";
// p0 a sala escura pelo vão da porta, a parede do fundo e a lavanderia · p1 a cozinha do fundo, geladeira, janela e o chão de
// py ≈ 490–620 · p2 armários da esquerda, a mesa, as cadeiras do fundo e da esquerda, o batente da porta da sala e o chão de
// py ≈ 580–716 · p3 a cadeira da frente, a frente da mesa e o chão de py ≈ 656–876 · p4 o chão de py ≥ 812
export const DS_COZ = [18, 14.5, 12.2, 10.9, 10];
export const NOITE = "brightness(0.55) sepia(0.25) saturate(0.8)";
export const ESCURO = "brightness(0.2) saturate(0.6) hue-rotate(195deg)"; // a sala da festa no escuro (t8 abre assim)
const ENTARDECER = "sepia(0.35) saturate(1.15) brightness(0.74) hue-rotate(-8deg)";
const cozinha = (sharp = false): Layer[] => { const L = BGP("prof/" + COZ, DS_COZ); return sharp ? nitido(L) : L; };
// as mesmas fatias com filtro próprio em cada uma (no plano do mergulho o portal não pode levar o filtro da noite)
const cozinhaF = (filtro: string): Layer[] => DS_COZ.map((d, i) => ({ html: <Foto src={`prof/${COZ}-p${i}.png`} w={2100} h={1400} filtro={filtro} />,
  w: 2100, h: 1400, x: 0, y: 0, d, ...(i === 0 ? { cover: 1536 / 1024 } : {}) }));
const LUZ_COZ: Luz = { ang: 28, comp: 0.26, forca: 0.3 }; // a janela à esquerda: sombra para a direita
const ATM_COZ = { poeira: 6, raios: { x: 0.07, ang: -26, forca: 0.28 } };
const ATM_NOITE = { poeira: 4, raios: { x: 0.6, ang: 16, cor: "rgba(255,196,120,.5)", forca: 0.2 } }; // o abajur

// O MAPA NA MESA: o recorte e4-mapa deitado no tampo (trapézio achatado), em px da foto da cozinha (1536 × 1024). Para o portal
// de t6 (a página do caderno → a cozinha), ponha <MapaNaMesa /> dentro da mesma caixa 1536 × 1024 escalada onde vai a foto:
// assim o 1º quadro de t7 (as fatias nítidas + este mapa, câmera [0, 0]) é igual ao portal cheio.
export const MAPA_MESA = { xb0: 512, xb1: 860, yb: 411, xt0: 560, xt1: 812, yt: 385 };
export const MapaNaMesa: React.FC<{ k?: number; ox?: number; oy?: number; filtro?: string }> = ({ k = 1, ox = 0, oy = 0, filtro = "brightness(0.9) sepia(0.12)" }) => {
  const M = MAPA_MESA, W = M.xb1 - M.xb0, Hh = M.yb - M.yt;
  const clip = `polygon(${(((M.xt0 - M.xb0) / W) * 100).toFixed(2)}% 0%, ${(((M.xt1 - M.xb0) / W) * 100).toFixed(2)}% 0%, 100% 100%, 0% 100%)`;
  return (
    <div style={{ position: "absolute", left: (M.xb0 - ox) * k, top: (M.yt - oy) * k, width: W * k, height: Hh * k, clipPath: clip, WebkitClipPath: clip }}>
      <Img src={staticFile("quiet/e4-mapa.png")} maxRetries={10} style={{ width: "100%", height: "100%", display: "block", filter: filtro }} />
    </div>
  );
};
const D_MAPA = 12.1; // em cima do tampo (p2), atrás da cadeira da frente (p3), que tapa o meio dele como na foto
const mapaMesa = (filtro?: string): Layer => {
  const x0 = 505, x1 = 868, y0 = 380, y1 = 416, c = Wp((x0 + x1) / 2, (y0 + y1) / 2, D_MAPA);
  return H((w, h) => <div style={{ position: "relative", width: w, height: h }}><MapaNaMesa k={w / (x1 - x0)} ox={x0} oy={y0} filtro={filtro} /></div>,
    c[0], c[1], D_MAPA, alt(x1 - x0, D_MAPA), alt(y1 - y0, D_MAPA), { sharp: false });
};

// os três de terno da folha e4-ternos-meias, recortados um a um (x0..x1 da folha; pe = meio dos pés; sola = y da sola)
type Terno = { x0: number; x1: number; pe: number; sola: number };
const TERNOS = "e4-ternos-meias", TW = 1261, TH = 979;
const ENGT: Terno = { x0: 0, x1: 432, pe: 255, sola: 965 }, AZUL: Terno = { x0: 432, x1: 868, pe: 677, sola: 965 }, MARROM: Terno = { x0: 868, x1: 1261, pe: 1068, sola: 975 };
const Parte: React.FC<{ x0: number; w: number; h: number; filtro?: string }> = ({ x0, w, h, filtro }) => {
  const k = h / TH;
  return (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative" }}>
      <Img src={staticFile(`quiet/${TERNOS}.png`)} maxRetries={10} style={{ position: "absolute", left: -x0 * k, top: 0, width: TW * k, height: h, maxWidth: "none", filter: filtro }} />
    </div>
  );
};
const escala = (py: number) => 0.0015011 * (py - 255); // px da foto por px da folha, de pé com os pés em py (1,78 m)
const homem = (T: Terno, px: number, py: number, d: number, o: { from?: number; mv?: Layer["mv"] } = {}): Layer[] => {
  const s = escala(py), c = Wp(px + ((T.x0 + T.x1) / 2 - T.pe) * s, py + (TH / 2 - T.sola) * s, d), sc = Wp(px + 18 * s, py, d + 0.004);
  return [
    H((w, h) => <SombraMole w={w} h={h} />, sc[0], sc[1], d + 0.004, alt(380 * s, d), alt(50 * s, d), { sharp: false, from: o.from, mv: o.mv }),
    H((w, h) => <Parte x0={T.x0} w={w} h={h} />, c[0], c[1], d, alt((T.x1 - T.x0) * s, d), alt(TH * s, d), { sharp: false, from: o.from, mv: o.mv }),
  ];
};

// «você» sentado do outro lado da mesa, debruçado no mapa (e4-v12-mesa: a pose é sentada sem cadeira): as mãos (y 0,43 da
// imagem) no tampo; abaixo da beira da mesa o recorte some (máscara), a mesa e a cadeira da frente ficam na frente dele
const D_SENT = 12.05, SENT_H = 245, SENT_X = 800, SENT_TOPO = 389 - 0.43 * SENT_H;
const sentado = (filtro?: string): Layer => {
  const w = SENT_H * asp("e4-v12-mesa"), corte = ((409 - SENT_TOPO) / SENT_H) * 100, c = Wp(SENT_X, SENT_TOPO + SENT_H / 2, D_SENT);
  const mask = `linear-gradient(to bottom, #000 ${corte.toFixed(1)}%, rgba(0,0,0,0) ${(corte + 0.6).toFixed(1)}%)`;
  return H((ww, hh) => <Foto src="e4-v12-mesa.png" w={ww} h={hh} filtro={filtro} mask={mask} />, c[0], c[1], D_SENT, alt(w, D_SENT), alt(SENT_H, D_SENT), { sharp: false });
};

// a sala da festa no escuro, o cômodo atrás da porta da direita (saída de t7). As bordas esquerda (atrás do batente) e de cima
// esfumam só na margem que fica fora da tela no último quadro (4 % e 8 %), então o quadro final é a foto inteira, sem máscara.
const Sala: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, WebkitMaskImage: "linear-gradient(to right, rgba(0,0,0,0), #000 4%)", maskImage: "linear-gradient(to right, rgba(0,0,0,0), #000 4%)" }}>
    <div style={{ width: w, height: h, WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0), #000 8%)", maskImage: "linear-gradient(to bottom, rgba(0,0,0,0), #000 8%)" }}>
      <Img src={staticFile("quiet/e4-cen-sala-festa.jpg")} maxRetries={10} style={{ width: w, height: h, display: "block", filter: ESCURO }} />
    </div>
  </div>
);

// ---------- lugares na cozinha ----------
// c10/c13: o engenheiro na frente à esquerda da mesa, o de azul atrás dele (a cadeira da esquerda na frente), o de marrom do
// outro lado da mesa, «você» de pé do outro lado à direita
const D_ENG = 12.15, D_FUNDO = 14.4;
const ENG_P: V2 = [300, 590];
const [V12X, V12Y] = Wp(822, 482, D_FUNDO), V12H = alt(266, D_FUNDO);
// a mãe na porta da lavanderia (à esquerda do fundo)
const D_MAE = 14.45, [MX, MY] = Wp(462, 497, D_MAE), MH = alt(317, D_MAE);

// ===== A · 266,022 → 269,8 · c10 «Three years later, he's back, with two more men in suits and a map of Main Street» =====
const T0 = 266.022, ENTRA = 266.4, T_MAP = 269.48;
const genteA = (): Layer[] => [
  ...boneco("e4-v12", V12X, V12Y, D_FUNDO, V12H, { luz: LUZ_COZ, from: 266.33, mv: seca(266.33, D_FUNDO, alt(70, D_FUNDO)) }),
  ...homem(MARROM, 588, 480, D_FUNDO + 0.02, { from: 266.5, mv: seca(266.5, D_FUNDO + 0.02, -alt(90, D_FUNDO)) }),
  ...homem(AZUL, 468, 525, D_FUNDO - 0.02, { from: 266.45, mv: seca(266.45, D_FUNDO - 0.02, -alt(110, D_FUNDO)) }),
  ...homem(ENGT, ENG_P[0], ENG_P[1], D_ENG, { from: ENTRA, mv: seca(ENTRA, D_ENG, -alt(140, D_ENG)) }),
];
const camA: Key[] = [K(T0, [0, 0], 0, 0), K(266.3, [0, 0], 0, 0), kf(266.95, 525, 350, D_ENG, 1.36, "o"), kf(T_MAP - 0.15, 540, 354, D_ENG, 1.41, "l"),
  kf(269.95, 805, 400, D_MAPA, 2.7, "i")];
const A1: Shot = { a: T0, b: 266.75, fade: 0, tone: TOM, focus: D_ENG, cam: camA, layers: [...cozinha(true), mapaMesa(), ...genteA()] };
const A2: Shot = { a: 266.75, b: 269.85, fade: 0.4, tone: TOM, focus: D_ENG, atmos: ATM_COZ, cam: camA, layers: [...cozinha(), mapaMesa(), ...genteA()] };

// ===== B · 269,7 → 274,26 · o mapa visto de cima =====
const DN = 3.5, dX = DN - 0.02;
const MAPA = pl("e4-mapa", 1146, 845, DN, 1550, [573, 422], [0, 0]);
const kx = ((1550 / 845) * DN) / F; // px da imagem do mapa → mundo
// o eixo da avenida (laranja) no mapa: dois pontos medidos na imagem
const AV0: V2 = [354.8, 225], AV1: V2 = [803.6, 575];
const avM = (y: number): V2 => [AV0[0] + ((y - AV0[1]) * (AV1[0] - AV0[0])) / (AV1[1] - AV0[1]), y];
const PONTOS = Array.from({ length: 22 }, (_, i) => avM(168 + (i * (662 - 168)) / 21));
const ptM = (p: V2): V2 => ip(MAPA, p[0], p[1], dX);
// os 22 semáforos: pontos ciano acendem em fila (ts[i]); `onda` (opcional) = um brilho que corre por eles de w0 a w1
const Pontos: React.FC<{ ts: number[]; r: number; onda?: [number, number] }> = ({ ts, r, onda }) => {
  const t = useNow(), u = onda ? clamp((t - onda[0]) / (onda[1] - onda[0])) * 21 : -9;
  return <>{PONTOS.map((p, i) => {
    const q = lin(t, ts[i], ts[i] + 0.05);
    if (q <= 0) return null;
    const P = ptM(p), k = onda ? Math.exp(-Math.pow(i - u, 2) / 1.5) : 0;
    return <g key={i}>
      <circle cx={P[0]} cy={P[1]} r={r * (1 + 0.9 * k) * (0.7 + 0.3 * q)} fill={CIANO} opacity={q} />
      <circle cx={P[0]} cy={P[1]} r={r * 0.45} fill="#eaffff" opacity={q * (0.6 + 0.4 * k)} />
    </g>;
  })}</>;
};
const BX_MAPA = bx(PONTOS.map(ptM), 20 * kx);
const pontos = (ts: number[], from: number, onda?: [number, number]) =>
  svgMundo(BX_MAPA, dX, 2.2 * kx, <Pontos ts={ts} r={6 * kx} onda={onda} />, from);
const LBL_MAPA = ip(MAPA, 690, 318, dX - 0.01);
const T_B = 269.7, SIX = 271.08, LIGHTS = 271.94, PARK = 274.26;
const B: Shot = { a: T_B, b: PARK, fade: 0.35, tone: TOM, focus: DN,
  layers: [plL(MAPA, { sharp: true }),
    // a avenida inteira medida ao lado do eixo (do lado de cima), sem rótulo: o rótulo troca de MAIN ST para 6 MI
    medida(ip(MAPA, 300, 156, dX), ip(MAPA, 912, 633, dX), dX, 269.95, undefined, LIGHTS, { esp: 1.7 }),
    rotulo("MAIN ST", LBL_MAPA, dX - 0.01, 270.12, SIX, 30),
    rotulo("6 MI", LBL_MAPA, dX - 0.01, SIX, LIGHTS, 30),
    conta(LBL_MAPA, dX - 0.01, 0, 22, LIGHTS, 0.55, 273.6, 32), // o 22 fica 1,1 s (antes 0,5)
    pontos(PONTOS.map((_, i) => LIGHTS + i * 0.026), LIGHTS)],
  cam: [kam(269.5, ip(MAPA, 560, 415), DN, 1.0, [0, 0], -4), kam(272.95, ip(MAPA, 590, 432), DN, 1.07, [0, 0], -3, "l"),
    kam(PARK, ip(MAPA, 790, 565), DN, 4.4, [0, 0], -13, "i")] };

// ===== C · 274,26 → 289,1 · c11 o banco de trás =====
const CARRO = "e4-cen-banco-de-tras", D_C = 10, dL = D_C - 0.01;
const LAMP_X = [707.5, 805.5, 903, 998.5, 1096], LAMP_Y = 296; // os cinco semáforos verdes da foto (lâmpada vermelha em 288, verde em 305)
// um semáforo: disco vermelho aceso sobre a lâmpada de cima (e a verde apagada) nas janelas `verm`; clarão verde em `verde`
const Semaforo: React.FC<{ w: number; h: number; verm: [number, number][]; verde: number[] }> = ({ w, h, verm, verde }) => {
  const t = useNow(), k = w / 44, aceso = verm.some(([a, b]) => t >= a && t < b);
  let fl = 0;
  for (const v of verde) if (t >= v) fl = Math.max(fl, Math.exp(-(t - v) / 0.35));
  const disco = (cy: number, d: number, nucleo: string, cor: string, o: number) => o <= 0.01 ? null : (
    <div style={{ position: "absolute", left: (22 - d / 2) * k, top: (cy - d / 2) * k, width: d * k, height: d * k, borderRadius: "50%", opacity: o,
      background: `radial-gradient(circle, ${nucleo} 0, ${nucleo} 20%, ${cor} 36%, rgba(0,0,0,0) 70%)` }} />
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {aceso ? <div style={{ position: "absolute", left: 13 * k, top: 32 * k, width: 18 * k, height: 18 * k, borderRadius: "50%",
        background: "radial-gradient(circle, #142422 0, #142422 52%, rgba(20,36,34,0) 74%)" }} /> : null}
      {disco(41, 34, "#eafff4", "rgba(40,255,170,.85)", fl)}
      {aceso ? disco(24, 36, "#fff0e6", "rgba(255,36,20,.9)", 1) : null}
    </div>
  );
};
const semaforos = (verm: [number, number][], verde: number[]) => LAMP_X.map((x) => {
  const c = Wp(x, 288 + 32 - 24, dL); // caixa 44 × 64 px da foto, lâmpada de cima em y 24 da caixa = 288 da foto
  return H((w, h) => <Semaforo w={w} h={h} verm={verm} verde={verde} />, c[0], c[1], dL, alt(44, dL), alt(64, dL));
});
const aneis = (from: number, to: number, cascata = 0) => LAMP_X.map((x, i) =>
  anel(Wp(x, LAMP_Y, dL - 0.005), dL - 0.005, alt(25, dL), from + i * cascata, undefined, to, { esp: alt(2.2, dL) }));
const RED1 = 283.04, R1 = 286.88, R2 = 287.56, R3 = 288.26, GREEN = 279.84;
const VERM: [number, number][] = [[RED1, 285.62], [R1, 287.4], [R2, 288.1], [R3, 289.6]];
const C: Shot = { a: PARK, b: 289.1, fade: 0, tone: TOM, focus: D_C, hits: [PARK, R3],
  layers: [BG(CARRO, D_C), ...semaforos(VERM, [GREEN]),
    rotulo("1,000X", Wp(1222, 215, dL), dL - 0.01, 277.3, 278.42, 62),
    ...aneis(GREEN, RED1 - 0.1), rotulo("ALL GREEN", Wp(900, 364, dL), dL - 0.01, GREEN + 0.26, RED1, 48),
    ...aneis(RED1, 285.5), rotulo("ALL RED", Wp(900, 364, dL), dL - 0.01, RED1 + 0.26, 285.5, 48),
    ...aneis(R1, R2 - 0.08), ...aneis(R2, R3 - 0.08), ...aneis(R3, 289.4)],
  // a cabeça dela (de costas) inteira no plano aberto: a câmera alta mostra o teto do carro (cabelo começa em y ≈ 100 da foto)
  cam: [kf(PARK, 768, 438, D_C, 1.0), kf(275.1, 772, 434, D_C, 1.03, "o"), kf(278.2, 800, 424, D_C, 1.1, "l"),
    kf(279.55, 900, 336, D_C, 1.65, "io"), kf(285.3, 900, 330, D_C, 1.72, "l"), kf(285.95, 900, 322, D_C, 1.9, "o"),
    kf(R1, 900, 318, D_C, 1.92, "l"), kf(R1 + 0.18, 900, 312, D_C, 2.2, "o"), kf(R2, 900, 310, D_C, 2.22, "l"),
    kf(R2 + 0.18, 900, 306, D_C, 2.55, "o"), kf(R3, 900, 304, D_C, 2.57, "l"), kf(R3 + 0.18, 900, 300, D_C, 2.95, "o"),
    kf(288.55, 905, 292, D_C, 2.95, "l"), kf(289.35, 1150, 176, D_C, 2.95, "io")] };

// ===== D · 289,0 → 302,7 · c12 o drone =====
const AVEN = "e4-cen-avenida-alto", D_AV = 9.98;
// a avenida em perspectiva (px da foto): cruzamento s (em quartos de milha desde o de baixo, A em y 948) na linha y = yS(s);
// medido: A 948, B 555, C 400, D 320 caem em passos iguais de 1/(y − 40)
const yS = (s: number) => 40 + 1 / (0.0011013 + 0.0008404 * s);
const xC = (y: number) => 760 + (10 * (y - 60)) / 888; // a faixa amarela do meio
const hW = (y: number) => (130 * (y - 40)) / 908;      // meia largura da avenida
const wA = (px: number, py: number): V2 => Wp(px, py, D_AV);
const T_35 = 291.48, T_26A = 293.04, T_26B = 294.2, T_GLIDE = 300.42, T_GFIM = 302.1, T_FIM_D = 302.9;
const sCarro = (t: number) => t < T_26A ? 0 : t < T_26B ? (t - T_26A) / (T_26B - T_26A) : t < T_GLIDE ? 1 : 1 + 8 * clamp((t - T_GLIDE) / (T_GFIM - T_GLIDE));
const BARRAS: [number, number][] = [1, 2, 3, 4, 5, 6, 7, 8].map((s, i) => [s, 295.3 + i * 0.42]); // cada um abre 26 s depois do anterior
const Onda: React.FC<{ esp: number }> = ({ esp }) => {
  const t = useNow();
  const barras = BARRAS.map(([s, t0], i) => {
    const q = outC(lin(t, t0, t0 + 0.15));
    if (q <= 0) return null;
    const y = yS(s), h = hW(y), a = wA(xC(y) - h, y), b = wA(xC(y) + h, y);
    return <path key={i} d={`M ${a[0]} ${a[1]} L ${a[0] + (b[0] - a[0]) * q} ${b[1]}`} stroke={CIANO} strokeWidth={esp * (0.35 + 0.65 * (y - 40) / 908)} strokeLinecap="round" />;
  });
  let carro: React.ReactNode = null;
  if (t >= T_35 && t < T_FIM_D) {
    const s = sCarro(t), y = yS(s), p = wA(xC(y) + 0.42 * hW(y), y), r = esp * (0.6 + 2.4 * (y - 40) / 908);
    const pulso = t < T_26A || (t >= T_26B && t < T_GLIDE) ? 1 + 0.25 * Math.sin((t - T_35) * 9) : 1;
    carro = <g opacity={lin(t, T_35, T_35 + 0.08)}>
      <circle cx={p[0]} cy={p[1]} r={r * 1.9 * pulso} fill="rgba(63,230,255,.35)" />
      <circle cx={p[0]} cy={p[1]} r={r} fill={CIANO} />
      <circle cx={p[0]} cy={p[1]} r={r * 0.45} fill="#eaffff" />
    </g>;
  }
  return <>{barras}{carro}</>;
};
const BX_AV = bx([wA(600, 120), wA(960, 1000)], 20);
const LBL_35 = wA(1000, 905);
const D: Shot = { a: 289.0, b: T_FIM_D, fade: 0.4, tone: TOM, focus: D_AV, hits: [T_GLIDE],
  layers: [BG(AVEN, 10),
    medida(wA(xC(948) + hW(948) + 16, 948), wA(xC(555) + hW(555) + 12, 555), D_AV, 289.88, "¼ MI", 291.4, { lado: 1 }),
    svgMundo(BX_AV, D_AV - 0.005, alt(9, D_AV), <Onda esp={alt(9, D_AV)} />, T_35 - 0.1),
    rotulo("35 MPH", LBL_35, D_AV - 0.01, T_35, T_26A - 0.04, 62),
    H((w, h) => <Crono w={w} h={h} from={T_26A} dur={T_26B - T_26A} ate={26} />, ...wA(1065, 770), D_AV - 0.01, alt(250, D_AV), alt(88, D_AV), { from: T_26A, to: 295.1 }),
    rotulo("0 STOPS", wA(905, 300), D_AV - 0.01, 301.18, 302.3, 38)],  // sai antes da dissolução para a cozinha
  // o cruzamento A (y 948) e o carro nele dentro do quadro com folga: a câmera desce até y 625
  cam: [kf(288.8, 768, 330, 10, 1.3), kf(289.85, 768, 625, 10, 1.03, "io"), kf(294.4, 768, 625, 10, 1.05, "l"),
    kf(295.3, 766, 520, 10, 1.25, "io"), kf(298.7, 766, 500, 10, 1.3, "l"), kf(T_GLIDE, 764, 410, 10, 1.6, "io"),
    kf(T_GFIM, 761, 285, 10, 2.1, "o"), kf(T_FIM_D, 761, 275, 10, 2.15, "l")] };

// ===== E · 302,5 → 308,5 · c13 o engenheiro, sem graça =====
const SEM = "e4-eng-sem-graca", [EX, EY] = Wp(ENG_P[0], ENG_P[1], D_ENG), EH = alt(473, D_ENG);
const ECAB = face(SEM, EX, EH, EY), ER = EH * 0.095;
const PONTA_E: V2 = [ECAB[0] + ER * 1.05, ECAB[1] - ER * 0.25];
const tamE = 3.0 * D_ENG;
const fundoCozinha = (): Layer[] => [
  ...boneco("e4-v12", V12X, V12Y, D_FUNDO, V12H, { luz: LUZ_COZ }),
  ...homem(MARROM, 588, 480, D_FUNDO + 0.02), ...homem(AZUL, 468, 525, D_FUNDO - 0.02)];
const E: Shot = { a: 302.5, b: 308.6, fade: 0.4, tone: TOM, focus: D_ENG, atmos: ATM_COZ,
  layers: [...cozinha(), mapaMesa(), ...fundoCozinha(), ...boneco(SEM, EX, EY, D_ENG, EH, { luz: LUZ_COZ }),
    balao("A green wave.", PONTA_E, D_ENG, 302.72, 303.9, "d", { tam: tamE }),
    balao("We know what a green wave is, kid.", PONTA_E, D_ENG, 304.02, 305.95, "d", { tam: tamE, larg: 22 }),
    balao("Nobody ever checked if this street still had one.", PONTA_E, D_ENG, 306.24, 308.6, "d", { tam: tamE, larg: 28 })],
  cam: [kf(302.3, 420, 300, D_ENG, 1.7), kf(303.1, 505, 330, D_ENG, 1.38, "o"), kf(306.2, 512, 333, D_ENG, 1.41, "l"),
    kf(308.6, 516, 334, D_ENG, 1.43, "l")] };

// ===== F · 308,4 → 312,3 · c14 «So they let a 12-year-old retime Main Street» =====
const F_: Shot = { a: 308.42, b: 312.3, fade: 0.35, tone: TOM, focus: D_SENT, atmos: ATM_COZ,
  layers: [...cozinha(), mapaMesa(), sentado(), ...homem(MARROM, 588, 480, D_FUNDO + 0.02), ...homem(AZUL, 468, 525, D_FUNDO - 0.02),
    rotulo("RETIMED", Wp(985, 300, D_SENT - 0.02), D_SENT - 0.02, 310.58, 311.6, 46)],
  // os dois de terno inteiros atrás do menino («they let»): enquadramento médio, sem cortar cabeça
  cam: [kf(308.25, 690, 325, D_MAPA, 1.62), kf(309.3, 730, 322, D_MAPA, 1.72, "io"), kf(311.25, 738, 324, D_MAPA, 1.76, "l"),
    kf(312.45, 805, 398, D_MAPA, 4.2, "i")] };

// ===== G · 312,1 → 312,9 · o mapa de cima: a onda verde corre pelos 22 pontos =====
const G: Shot = { a: 312.12, b: 312.9, fade: 0.3, tone: TOM, focus: DN,
  layers: [plL(MAPA, { sharp: true }), pontos(PONTOS.map(() => -1e9), 312.0, [312.15, 312.85])],
  cam: [kam(311.95, ip(MAPA, 430, 290), DN, 1.5, [0, 0], -6), kam(313.0, ip(MAPA, 770, 550), DN, 3.4, [0, 0], -10, "i")] };

// ===== H · 312,7 → 318,3 · c14 o banco de trás: a onda vista de dentro, 49 MIN no painel =====
const ONDA_C = 313.05, MIN49 = 316.84;
const H_: Shot = { a: 312.72, b: 318.3, fade: 0.35, tone: TOM, focus: D_C, hits: [MIN49],
  layers: [BG(CARRO, D_C), ...semaforos([], LAMP_X.map((_, i) => ONDA_C + i * 0.32)), ...aneis(ONDA_C, 315.5, 0.32),
    rotulo("0 RED", Wp(900, 364, dL), dL - 0.01, 314.8, 315.7, 48),
    conta(Wp(882, 712, dL), dL - 0.01, 60, 49, 315.74, MIN49 - 315.74, 318.5, 60, "", " MIN")],
  cam: [kf(312.5, 860, 385, D_C, 1.35), kf(313.0, 880, 360, D_C, 1.45, "o"), kf(315.2, 900, 346, D_C, 1.6, "l"),
    kf(315.95, 882, 690, D_C, 2.1, "io"), kf(318.4, 882, 698, D_C, 2.18, "l")] };

// ===== I · 318,1 → 321,7 · c15 a mãe chega =====
const CHEGA = "e4-mae-chega", MCAB = face(CHEGA, MX, MH, MY), MR = MH * 0.075;
const PONTA_M: V2 = [MCAB[0] + MR * 1.2, MCAB[1] - MR * 0.4], tamM = 3.0 * D_MAE;
const I: Shot = { a: 318.12, b: 321.7, fade: 0.35, tone: TOM, focus: D_MAE, atmos: ATM_COZ,
  layers: [...cozinha(), mapaMesa(), sentado(), ...boneco(CHEGA, MX, MY, D_MAE, MH, { luz: LUZ_COZ, from: 318.2, mv: seca(318.2, D_MAE, -alt(60, D_MAE)) }),
    balao("Zero red lights, both ways.", PONTA_M, D_MAE, 318.32, 320.3, "d", { tam: tamM, larg: 28 }),
    balao("Was that you?", PONTA_M, D_MAE, 320.52, 321.25, "d", { tam: tamM })],  // sai antes da dissolução
  cam: [kf(318.0, 600, 330, D_MAE, 1.75), kf(318.7, 640, 325, D_MAE, 1.95, "o"), kf(320.95, 646, 326, D_MAE, 1.98, "l"),
    kf(321.7, 300, 205, D_MAE, 2.4, "i")] };

// ===== J · 321,4 → 330,1 · c16 o drone ao entardecer (faróis) =====
// carros da foto (px): [x, y, vem] — vem = desce a avenida na direção da câmera (farol), senão sobe (lanterna vermelha)
const CARROS: [number, number, boolean][] = [[701, 503, true], [719, 503, true], [710, 645, true], [703, 731, true], [699, 833, true], [687, 1017, true],
  [797, 475, false], [817, 469, false], [800, 505, false], [781, 585, false], [804, 584, false], [835, 610, false], [812, 677, false],
  [817, 740, false], [852, 777, false], [823, 853, false], [825, 995, false]];
const Farois: React.FC = () => <>
  <defs>
    <radialGradient id="t7fw"><stop offset="0" stopColor="#fff6dc" /><stop offset="0.35" stopColor="rgba(255,226,160,.8)" /><stop offset="1" stopColor="rgba(255,210,140,0)" /></radialGradient>
    <radialGradient id="t7fr"><stop offset="0" stopColor="#ffd0c4" /><stop offset="0.35" stopColor="rgba(255,40,30,.75)" /><stop offset="1" stopColor="rgba(255,30,20,0)" /></radialGradient>
  </defs>
  {CARROS.map(([x, y, vem], i) => {
    const e = (y - 40) / 908, P = wA(x, y + 9 * e + 2);
    return <circle key={i} cx={P[0]} cy={P[1]} r={alt(4 + 6 * e, D_AV)} fill={`url(#${vem ? "t7fw" : "t7fr"})`} />;
  })}
</>;
const FORTY = 327.4;
const J: Shot = { a: 321.42, b: 330.1, fade: 0.45, tone: `${TOM} ${ENTARDECER}`, focus: D_AV, hits: [FORTY],
  atmos: { raios: { x: 0.9, ang: -32, cor: "rgba(255,170,90,.5)", forca: 0.32 } },
  layers: [BG(AVEN, 10), svgMundo(bx([wA(660, 440), wA(880, 1030)], 30), D_AV - 0.003, 1, <Farois />, undefined, undefined, false),
    conta(wA(765, 650), D_AV - 0.01, 0, 20000, 321.64, 0.6, 323.2, 70, "", " CARS"),
    rotulo("3 MIN EACH", wA(765, 650), D_AV - 0.01, 323.26, 325.45, 70),
    conta(wA(765, 545), D_AV - 0.01, 0, 40, 326.3, FORTY - 326.3, 330.2, 125, "", " DAYS")],
  cam: [kf(321.3, 768, 600, 10, 1.4), kf(322.2, 768, 590, 10, 1.32, "o"), kf(FORTY - 0.2, 768, 562, 10, 1.15, "l"),
    kf(FORTY + 0.2, 768, 556, 10, 1.19, "o"), kf(330.3, 768, 545, 10, 1.0, "io")] };

// ===== K · 329,9 → 335,7 · c17 os de terno em volta da mesa (de meia), a mãe na porta com a caneca =====
const MAE = "e4-mae", MAE_H = MH;
const PUNHO = pt(MAE, MX, 95 / 444, 470 / 1397, MAE_H, MY, true); // a mão curva dela (espelhada: à direita)
const CAN_H = alt(22, D_MAE), CAN_W = CAN_H * (716 / 734);
// a caneca de sempre, com o vão da asa vazado (no recorte ele ficou cinza opaco), espelhada: a asa para o lado da mão
const Caneca: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = h / 734, m = `radial-gradient(ellipse ${(66 * k).toFixed(2)}px ${(110 * k).toFixed(2)}px at ${(594 * k).toFixed(2)}px ${(385 * k).toFixed(2)}px, transparent 96%, #000 100%)`;
  return (
    <div style={{ width: w, height: h, transform: "scaleX(-1)" }}>
      <Img src={staticFile("quiet/e4-caneca.png")} maxRetries={10} style={{ width: w, height: h, display: "block", WebkitMaskImage: m, maskImage: m, filter: "brightness(0.95)" }} />
    </div>
  );
};
const K_: Shot = { a: 329.92, b: 335.7, fade: 0.4, tone: TOM, focus: D_ENG, atmos: ATM_COZ,
  layers: [...cozinha(), mapaMesa(), sentado(),
    ...boneco(MAE, MX, MY, D_MAE, MAE_H, { luz: LUZ_COZ, flip: true }),
    H((w, h) => <Caneca w={w} h={h} />, PUNHO[0] + CAN_W * 0.3, PUNHO[1] - CAN_H * 0.05, D_MAE - 0.004, CAN_W, CAN_H, { sharp: false }),
    ...homem(AZUL, 1180, 588, D_ENG + 0.02), ...homem(ENGT, 1062, 600, D_ENG), ...homem(MARROM, 1305, 606, D_ENG - 0.02)],
  cam: [kf(329.8, 1170, 220, D_ENG, 1.9), kf(330.4, 1170, 225, D_ENG, 1.9, "l"), kf(332.6, 1165, 460, D_ENG, 1.9, "io"),
    kf(333.3, 1160, 465, D_ENG, 1.9, "l"), kf(334.0, 930, 350, D_ENG, 1.32, "io"), kf(335.8, 928, 350, D_ENG, 1.33, "l")] };

// ===== L1 · 335,5 → 338,5 · c18 noite: «você» sozinho com o mapa =====
const NOITE_T = `${TOM} ${NOITE}`;
const L1: Shot = { a: 335.5, b: 338.5, fade: 0.6, tone: NOITE_T, focus: D_SENT, atmos: ATM_NOITE,
  layers: [...cozinha(), mapaMesa(), sentado()],
  cam: [kf(335.2, 760, 380, D_SENT, 1.5), kf(338.6, 805, 332, D_SENT, 2.4, "l")] };

// ===== L2 · 338,3 → 340,7 · 👁 «SURPRISES: 0» no canto do olho =====
const ROSTO = pl("e4-v12-rosto", 750, 923, DN, 1050, [410, 250], [-330, -60]);
const OLHO_R = ip(ROSTO, 528, 276), SURP = 339.98;
const Num: React.FC<{ w: number; h: number; from: number; txt: string }> = ({ w, h, from, txt }) => {
  const q = lin(useNow(), from, from + 0.07), px = h / 1.5;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center" }}>
      <div style={{ ...rotuloCss(px), transform: `scale(${1.12 - 0.12 * outC(q)})`, transformOrigin: "0 50%",
        textShadow: `0 0 ${(px * 0.35).toFixed(1)}px rgba(255,210,63,.55), 0 ${(px * 0.04).toFixed(1)}px ${(px * 0.2).toFixed(1)}px rgba(0,0,0,.7)` }}>{txt}</div>
    </div>
  );
};
// o número fica fora do rosto: começa logo depois da borda direita da cabeça, na altura do olho
const BORDA_R = ip(ROSTO, 668, 276, DN - 0.003), NUM_W = 22 * 12 * 0.5;
// a noite vai em cada imagem (não no plano), para o «SURPRISES: 0» e o olhar ciano ficarem no amarelo/ciano de sempre
const RW = (ROSTO.Hs * 750) / 923;
const L2: Shot = { a: 338.3, b: 340.7, fade: 0.3, tone: TOM, focus: DN, atmos: { ...ATM_NOITE, raios: { ...ATM_NOITE.raios, forca: 0.11 } },
  layers: [...cozinhaF(NOITE), { html: <Foto src="e4-v12-rosto.png" w={RW} h={ROSTO.Hs} filtro={NOITE} />, w: RW, h: ROSTO.Hs, x: ROSTO.c[0], y: ROSTO.c[1], d: ROSTO.d },
    olho(OLHO_R, DN, "", SURP, 341.0, { tam: 22 }),
    // sai antes do DAY do mergulho (um texto por vez)
    H((w, h) => <Num w={w} h={h} from={SURP} txt="SURPRISES: 0" />, BORDA_R[0] + 10 + NUM_W / 2, BORDA_R[1] - 6, DN - 0.003, NUM_W, 22 * 1.5, { from: SURP, to: 340.6 })],
  cam: [kam(338.1, [0, 0], DN, 1.0), kam(340.8, [0, 0], DN, 1.08, [0, 0], 0, "l")] };

// ===== L3 · 340,45 → 341,945 · a câmera vira para o vão escuro da porta da sala e mergulha (portal = sala da festa no escuro) =====
const T_MG = 340.55, T_CHEIO = 341.86, FIM = 341.945;
// A sala é o cômodo atrás do vão: um quadro da sala da festa logo atrás do batente (d 13; o batente está na fatia p2, d 12,2),
// começando no vão (x 1350 da foto) e seguindo para fora da borda direita da foto, onde não há cozinha. A câmera, quase na
// mesma distância, desliza da mesa para a direita, passa o batente e termina com o quadro da sala ocupando a tela como um
// cenário em z = 0 (altura 1400 na tela) — o 1º quadro de t8. Nenhuma fatia da cozinha cruza a câmera, nada de parede borrada.
const D_SALA = 13, SALA_HF = 524.6, SALA_X0 = 1350, SALA_Y0 = 40;   // altura em px da foto, canto de cima à esquerda
const SALA_H = SALA_HF * PX, SALA_W = SALA_H * 1.5;
const SALA_C = Wp(SALA_X0 + (SALA_HF * 1.5) / 2, SALA_Y0 + SALA_HF / 2, D_SALA);
const Z_SALA = D_SALA * (1 - SALA_H / 1400);
const k0 = kf(340.4, 860, 330, D_SENT, 1.95);
const camL3: Key[] = [k0, K(340.5, [k0[1], k0[2]], k0[3], 0), K(T_CHEIO, SALA_C, Z_SALA, 0, "io"), K(FIM + 0.05, SALA_C, Z_SALA, 0, "l")];
// o tom do plano é só TOM: o filtro da noite vai em cada camada da cozinha e a sala leva só ESCURO por dentro (= o 1º quadro
// de t8, que põe ESCURO em cada fatia e TOM no plano)
const L3: Shot = { a: 340.45, b: FIM, fade: 0.27, tone: TOM, focus: D_SENT,
  layers: [...cozinhaF(NOITE), mapaMesa(`brightness(0.9) sepia(0.12) ${NOITE}`), sentado(NOITE),
    { html: <Sala w={SALA_W} h={SALA_H} />, w: SALA_W, h: SALA_H, x: (SALA_C[0] * F) / D_SALA, y: (SALA_C[1] * F) / D_SALA, d: D_SALA, sharp: true }],
  cam: camL3 };

export const SHOTS: Shot[] = [A1, A2, B, C, D, E, F_, G, H_, I, J, K_, L1, L2, L3];
// sem cartão REAL: a figura da banda verde do Signal Timing Manual (FHWA-HOP-08-024) não traz licença na página; feita por
// contratados, a 2ª edição é da National Academies (com direitos). Sem licença clara, sem cartão.
export const CARTOES: CartaoReal[] = [];
// DAY 4,383 (vindo do mergulho de t6) fica até 268,0; no mergulho da saída gira até DAY 4,748 (13 anos)
export const DIAS: Dia[] = [
  { a: 265.82, b: 268.0, de: 4383, ate: 4383, t0: 265.0, t1: 265.5 },
  { a: 340.62, b: 342.2, de: 4383, ate: 4748, t0: 340.68, t1: T_CHEIO },
];
