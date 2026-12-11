// Trecho t10 do ep. 4 «What If You Were Born With Infinite IQ?» (464,726 → 533,014 s da voz v2): «The last experiment».
// A mesma janela aos 17 anos. O corredor do 1º plano do filme, agora com a irmã no berço atrás do vidro; os pais chegam;
// o reflexo inseguro; três lampejos de memória; a irmã sem passado («BRACELET»); «0 DATA» no canto do olho; o último
// experimento; as linhas do olhar recolhem; a enfermeira acena e a câmera mergulha no vidro; dentro do berçário ele põe o
// chocalho na mão dela, fecha os olhos e espera. Termina parado no berçário em [0, 0] (CENA_E07), que o t11 abre igual.
//   e1   464,73 → 474,80  corredor vazio (DAY 6,209 pisca), «você» entra seco; «×12»; a ligação até o berço dela
//   e2   474,80 → 475,50  ⚡ «sister»: anel no berço, SISTER
//   e3   475,50 → 482,42  pelo vidro, a enfermeira lá no fundo, parada com o café: «0.4 MPH»; recua: a mãe entra seca
//   e4   482,42 → 487,00  ⚡ «glass»: o pai grudado no vidro; «"DADA"» pisca em cada «dada»
//   e5   487,00 → 490,35  a mão com o chocalho em primeiro plano, o vidro aceso atrás (o sB de t1)
//   e6   490,35 → 507,82  o reflexo (o sA2 de t1, sem impacto); linhas do olhar saindo do quadro; lampejos crack · clink ·
//                         earrings; pelo vidro até o berço dela: dois traços que não pousam; anel na pulseira, BRACELET
//   e8   507,82 → 522,60  o rosto dele: ⚡ «zero» → «0 DATA» (👁); EXPERIMENT #2 → «· LAST»; as linhas recolhem, o brilho apaga
//   e9   522,60 → 524,10  do olhar dele: a enfermeira acena; mergulho no vidro (sem contador)
//   e10  524,10 → 529,96  dentro: ele entra atrás do berço, o chocalho passa da mão dele para a dela; a câmera sobe ao rosto
//   e11  529,96 → 531,26  rosto de olhos fechados
//   e12  531,26 → 533,014 corpo inteiro de olhos fechados; a câmera recua ao berçário inteiro em [0, 0] e para (532,4)
// Impactos: sister 474,80 · glass 482,42 · zero 510,88.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BG, CIANO, F, K, TOM, mergulho, outC } from "../kit";
import { DIM, H, PX, Wp, asp, boneco, face, lin, olhoDe, seca, useNow } from "../camadas";
import type { Luz, V2 } from "../camadas";
import { anel, liga, medida, olho, rotulo, rotuloCss } from "../pecas";
import type { CartaoReal } from "../pecas";
import type { Dia } from "../e4/dia";
import { BERCO, D_FOTO, cen, fat } from "../e4/comum";
import { SHOTS as T1 } from "../e4/t1";
import { CAPA, D_JANELA, HP_JANELA, P_JANELA } from "./t1b";

// ---------- ajudantes (os de t1/t3, exportados para o t11) ----------
export const alt = (px: number, d: number) => (px * PX * d) / F; // tamanho em mundo de algo com px na foto, na fatia d
export const dist = (mundo: number, tela: number) => (mundo * F) / tela; // distância da câmera para esse tamanho virar `tela` px
export const mix = (a: V2, b: V2, k: number): V2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
// foco que passa de uma profundidade à outra em `dur` s a partir de cada tempo
export const foco = (pts: [number, number][], dur = 0.3) => (t: number) => {
  let f = pts[0][1];
  for (const [a, d] of pts.slice(1)) if (t > a) f = f + (d - f) * outC((t - a) / dur);
  return f;
};
// câmera: põe o ponto de mundo P (profundidade d) no deslocamento o da tela, com ampliação m da camada d
export const kam = (t: number, P: V2, d: number, m: number, o: V2 = [0, 0], r = 0, e?: Key[5]): Key => {
  const z = d * (1 - 1 / m);
  return K(t, [P[0] - (o[0] * (d - z)) / F, P[1] - (o[1] * (d - z)) / F], z, r, e);
};
// ponto (px, py) de uma foto de cenário inteira (d = 10) → mundo
export const cw = (px: number, py: number): V2 => Wp(px, py, D_FOTO);
// recorte posto pela tela: altura Hs (px, câmera em z = 0), o ponto ipt da imagem no ponto s da tela (desvio do centro)
export type Pl = { src: string; iw: number; ih: number; d: number; Hs: number; c: V2 };
export const pl = (src: string, d: number, Hs: number, ipt: V2, s: V2): Pl => {
  const iw = DIM[src].w, ih = DIM[src].h, k = Hs / ih;
  return { src, iw, ih, d, Hs, c: [s[0] - (ipt[0] - iw / 2) * k, s[1] - (ipt[1] - ih / 2) * k] };
};
const isc = (p: Pl, ix: number, iy: number): V2 => { const k = p.Hs / p.ih; return [p.c[0] + (ix - p.iw / 2) * k, p.c[1] + (iy - p.ih / 2) * k]; };
export const mundo = (s: V2, d: number): V2 => [(s[0] * d) / F, (s[1] * d) / F]; // ponto da tela (z = 0) → mundo na profundidade d
export const ip = (p: Pl, ix: number, iy: number, d = p.d): V2 => mundo(isc(p, ix, iy), d);
// recorte com filtro de luz próprio (o recorte chapado na luz da foto), como camada HTML centrada
export const Recorte: React.FC<{ src: string; w: number; h: number; filtro?: string; flip?: boolean; mask?: string }> = ({ src, w, h, filtro, flip, mask }) => (
  <div style={{ width: w, height: h, WebkitMaskImage: mask, maskImage: mask }}>
    <Img src={staticFile(`quiet/${src}.png`)} maxRetries={10}
      style={{ width: w, height: h, display: "block", filter: filtro, transform: flip ? "scaleX(-1)" : undefined }} />
  </div>
);
// o recorte de um plano fechado, com filtro de luz (camada HTML do tamanho da imagem, nítida)
export const plR = (p: Pl, filtro?: string, extra: Partial<Layer> = {}, flip = false): Layer => {
  const w = (p.Hs * p.iw) / p.ih;
  return { html: <Recorte src={p.src} w={w} h={p.Hs} filtro={filtro} flip={flip} />, w, h: p.Hs, x: p.c[0], y: p.c[1], d: p.d, sharp: true, ...extra };
};
// de pé com os pés em (xw, yF) na profundidade d, altura hw (a camada HTML do motor ancora no centro)
export const fig = (src: string, xw: number, yF: number, d: number, hw: number, filtro: string, extra: Partial<Layer> = {}, flip = false): Layer =>
  H((w, h) => <Recorte src={src} w={w} h={h} filtro={filtro} flip={flip} />, xw, yF - hw / 2, d, hw * asp(src), hw, { sharp: false, ...extra });
// só a sombra no chão da foto (de boneco), para acompanhar o recorte com filtro
export const sombra = (src: string, xw: number, yF: number, d: number, hw: number, luz: Luz,
  extra: { mv?: Layer["mv"]; from?: number; to?: number; sharp?: boolean; flip?: boolean } = {}): Layer => boneco(src, xw, yF, d, hw, { luz, ...extra })[0];

// rótulo do olhar (amarelo Anton) que entra seco e pulsa nos instantes `pulsos` (o lbl de t3)
const Lbl: React.FC<{ txt: string; px: number; from: number; pulsos: number[] }> = ({ txt, px, from, pulsos }) => {
  const NOW = useNow(), q = lin(NOW, from, from + 0.08);
  let s = 0.86 + 0.14 * outC(q);
  for (const p of pulsos) if (NOW >= p) s += 0.42 * Math.exp(-(NOW - p) / 0.13);
  return <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${s})`, ...rotuloCss(px) }}>{txt}</div>;
};
export const lbl = (txt: string, p: V2, d: number, tam: number, from: number, to?: number, pulsos: number[] = []): Layer =>
  H((w, h) => <div style={{ position: "relative", width: w, height: h }}><Lbl txt={txt} px={(tam * F) / d} from={from} pulsos={pulsos} /></div>,
    p[0], p[1], d, txt.length * 0.5 * tam + tam, tam * 1.6, { from, to });
// pulsos a cada `cada` s entre a e b
export const pulsos = (a: number, b: number, cada: number) => Array.from({ length: Math.max(0, Math.floor((b - a) / cada) + 1) }, (_, i) => a + i * cada);

// ---------- linhas do olhar em SVG de mundo ----------
type Bx = { x0: number; y0: number; ww: number; hh: number };
const bx = (pts: V2[], m: number): Bx => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
  return { x0, y0, ww: Math.max(...xs) + m - x0, hh: Math.max(...ys) + m - y0 };
};
const brilho = (px: number) => `drop-shadow(0 0 ${px.toFixed(1)}px rgba(63,230,255,.95)) drop-shadow(0 0 ${(px * 3).toFixed(1)}px rgba(63,230,255,.4))`;
const svgMundo = (b: Bx, d: number, esp: number, el: React.ReactNode, from?: number, to?: number): Layer =>
  H((w, h) => (
    <svg viewBox={`${b.x0} ${b.y0} ${b.ww} ${b.hh}`} width={w} height={h}
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: brilho(Math.max(1.5, ((esp * w) / b.ww) * 1.3)) }}>{el}</svg>
  ), b.x0 + b.ww / 2, b.y0 + b.hh / 2, d, b.ww, b.hh, { from, to });
// raios: tracejados ciano que saem de p para cada alvo (desenhados em 0,35 s, um depois do outro); `max` < 1 = param no ar;
// `volta` = recolhem para o olho (o desenho correndo ao contrário); `some` = apagam
const Raios: React.FC<{ p: V2; alvos: V2[]; esp: number; de: number; max: number; volta?: [number, number]; some?: [number, number] }> =
  ({ p, alvos, esp, de, max, volta, some }) => {
    const NOW = useNow(), r = volta ? 1 - outC(lin(NOW, volta[0], volta[1])) : 1, o = some ? 1 - lin(NOW, some[0], some[1]) : 1;
    return <g opacity={o}>{alvos.map((a, i) => {
      const u = outC(lin(NOW, de + i * 0.09, de + i * 0.09 + 0.35)) * max * r;
      if (u <= 0.002) return null;
      const L = Math.hypot(a[0] - p[0], a[1] - p[1]), e: V2 = [p[0] + (a[0] - p[0]) * u, p[1] + (a[1] - p[1]) * u];
      return (
        <g key={i}>
          <path d={`M ${p[0]} ${p[1]} L ${e[0]} ${e[1]}`} stroke={CIANO} strokeWidth={esp} fill="none" strokeLinecap="round" strokeDasharray={`${L * 0.03} ${L * 0.02}`} />
          <circle cx={e[0]} cy={e[1]} r={esp * 1.7} fill="#eaffff" />
        </g>
      );
    })}</g>;
  };
export const raios = (p: V2, alvos: V2[], d: number, esp: number, de: number, o: { max?: number; volta?: [number, number]; some?: [number, number]; to?: number } = {}): Layer =>
  svgMundo(bx([p, ...alvos], esp * 4), d, esp, <Raios p={p} alvos={alvos} esp={esp} de={de} max={o.max ?? 1} volta={o.volta} some={o.some} />, de, o.to);

// ---------- o corredor (as medidas de t1) ----------
export const CORR = "e4-cen-corredor", BERC = "e4-cen-bercario";
export const D_PAR = D_JANELA; // o vidro da janela (portal), o mesmo de t1b
export const VOCE_D = fat(CORR, 3) - 0.05;
const V17 = "e4-v17-janela";
const [VOCE_X, VOCE_Y] = Wp(610, 690, VOCE_D), VOCE_H = alt(430, VOCE_D);
const CAB = face(V17, VOCE_X, VOCE_H, VOCE_Y), CAB_D = VOCE_H * 0.19; // centro e diâmetro da cabeça dele
const OLHO_V = olhoDe(V17, VOCE_X, VOCE_H, VOCE_Y, 0); // o olho de lado (de costas, olhando o vidro)
export const LUZ_COR: Luz = { ang: -16, comp: 0.5, forca: 0.5 }; // a luz é a janela, à frente: sombra para trás
export const ESCURO = "brightness(0.56) saturate(0.85) contrast(1.04)"; // de costas para a janela, no corredor escuro
export const MEMORIA = " saturate(0.35) brightness(1.08) contrast(0.95)"; // filtro dos lampejos (PLANO § 3)

// ---------- o portal do berçário dentro do vidro (o Janela de t1, com quem estiver lá dentro) ----------
// Figuras em px da foto do berçário: pés em (px, py) e altura hpx (ou centro, se `centro`); mv em px da foto e graus. As
// mesmas FigJ viram camadas do mundo no berçário (naCena): no fim do mergulho o portal = o 1º quadro de dentro.
export type FigJ = { src: string; px: number; py: number; hpx: number; filtro?: string; flip?: boolean; from?: number; to?: number;
  centro?: boolean; rot?: number; mv?: (t: number) => { dx?: number; dy?: number; rot?: number } };
export const QUENTE = "brightness(0.86) sepia(0.22) saturate(1.02)"; // o recorte na luz âmbar do berçário
export const QUENTE_V = "brightness(0.8) sepia(0.18) saturate(0.98)"; // ele, de moletom laranja, na mesma luz
// A janela: o portal tem a altura do vidro e se funde nele dos lados (borda macia que fecha no fim do mergulho). `rev` =
// mergulho ao contrário (de dentro para fora: começa cheio em t0 e vira miniatura até t1). `claro` = o foco atravessa o
// vidro: o berçário fica nítido e quase opaco (sem mergulho).
export const JanelaB: React.FC<{ w: number; h: number; from: number; t0: number; t1: number; rev?: boolean; base: number; figs: FigJ[]; claro?: [number, number] }> =
  ({ w, h, from, t0, t1, rev, base, figs, claro }) => {
    const NOW = useNow(), T = rev ? t0 + t1 - NOW : NOW;
    const m = outC(lin(T, t0, t1 - 0.1)), mm = Math.pow(lin(T, t0, t1 - 0.06), 1.7), ent = rev ? 1 : lin(NOW, from, from + 0.3), fim = m >= 0.999;
    const c = claro ? outC(lin(NOW, claro[0], claro[1])) : 0, E = 40 * (1 - mm) * (1 - 0.6 * c);
    const mask = fim ? undefined : `linear-gradient(to right, rgba(0,0,0,0) 0%, #000 ${E.toFixed(2)}%, #000 ${(100 - E).toFixed(2)}%, rgba(0,0,0,0) 100%)`;
    const k = h / 1024, borr = 3 * (1 - c) * (1 - m);
    return (
      <div style={{ width: w, height: h, overflow: "hidden", position: "relative", opacity: fim ? 1 : ent * (base + (1 - base) * Math.max(m, 0.8 * c)), WebkitMaskImage: mask, maskImage: mask }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0",
          filter: fim ? undefined : `brightness(${(1 + 0.22 * (1 - m)).toFixed(3)}) saturate(${(1 + 0.25 * (1 - m)).toFixed(3)})${borr > 0.05 ? ` blur(${borr.toFixed(2)}px)` : ""}` }}>
          <Img src={staticFile(`quiet/${BERC}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
          {figs.map((f, i) => {
            if ((f.from !== undefined && NOW < f.from) || (f.to !== undefined && NOW >= f.to)) return null;
            const ph = f.hpx, pw = ph * asp(f.src), mv = f.mv?.(NOW) ?? {};
            const left = f.px - pw / 2 + (mv.dx ?? 0), top = (f.centro ? f.py - ph / 2 : f.py - ph) + (mv.dy ?? 0);
            return <Img key={i} src={staticFile(`quiet/${f.src}.png`)} maxRetries={10} style={{ position: "absolute", left, top, width: pw, height: ph, filter: f.filtro,
              transform: `${f.flip ? "scaleX(-1) " : ""}rotate(${(f.rot ?? 0) + (mv.rot ?? 0)}deg)`, transformOrigin: "50% 50%" }} />;
          })}
        </div>
      </div>
    );
  };
// centro do vidro e altura do portal: os de t1b. O JanelaIrma de t1b só troca o bebê do berço; aqui o portal precisa também
// da enfermeira (parada e depois acenando), dele dentro do berçário (para o t11 sair pelo vidro) e do mergulho ao contrário
export const P_C: V2 = P_JANELA, HP = HP_JANELA;
export const janelaB = (o: { from: number; t0?: number; t1?: number; rev?: boolean; base?: number; figs: FigJ[]; claro?: [number, number] }, extra: Partial<Layer> = {}): Layer =>
  ({ html: <JanelaB w={HP * 1.5} h={HP} from={o.from} t0={o.t0 ?? 1e8} t1={o.t1 ?? 1e8 + 1} rev={o.rev} base={o.base ?? 0.55} figs={o.figs} claro={o.claro} />,
    w: HP * 1.5, h: HP, x: (P_C[0] * F) / D_PAR, y: (P_C[1] * F) / D_PAR, d: D_PAR, sharp: true, from: o.from, ...extra });
// ponto (px, py) da foto do berçário dentro do portal → mundo (na profundidade do vidro); jl = comprimento
export const jl = (n: number) => (n * HP * D_PAR) / 1024 / F;
export const jw = (px: number, py: number): V2 => [P_C[0] + jl(px - 768), P_C[1] + jl(py - 512)];

// ---------- o berçário: quem está lá e onde (px da foto) ----------
// o berço da irmã no lugar do berço de «você» (BERCO de comum.ts); as poses da irmã têm a mesma largura e o berço no mesmo
// lugar, com o dedo dele entrando por cima nas mais altas (segura, olha): altura pela proporção da imagem
export const fBerco = (src = "e4-irma-berra", extra: Partial<FigJ> = {}): FigJ => ({ src, px: BERCO.px, py: BERCO.py, hpx: (BERCO.hpx * DIM[src].h) / 937, filtro: QUENTE, ...extra });
// «você» de pé logo atrás do berço, a mão aberta sobre a grade (os pés escondidos pelo berço)
export const VB = { px: 690, py: 950, hpx: 780 };
export const fVoce = (src: string, extra: Partial<FigJ> = {}): FigJ => ({ src, ...VB, filtro: QUENTE_V, ...extra });
// a enfermeira de 17 anos depois, lá no fundo, perto do balcão
export const fEnf = (src = "e4-enf17", extra: Partial<FigJ> = {}): FigJ => ({ src, px: 860, py: 395, hpx: 262, filtro: "brightness(0.84) sepia(0.2)", ...extra });
// a mão aberta dele (poses e4-v17-berco / -fecha) e a mão da irmã com a pulseira (e4-irma-berra), em px da foto
const palma = (src: string): V2 => { const W = (VB.hpx * DIM[src].w) / DIM[src].h; return [VB.px - W / 2 + 0.891 * W, VB.py - VB.hpx + 0.413 * VB.hpx]; };
const BB = { left: BERCO.px - (BERCO.hpx * 594) / 937 / 2, top: BERCO.py - BERCO.hpx, k: BERCO.hpx / 937 }; // irma-berra: px da imagem → px da foto
export const naBerra = (ix: number, iy: number): V2 => [BB.left + ix * BB.k, BB.top + iy * BB.k];
export const MAO_IRMA = naBerra(200, 275), CAB_IRMA = naBerra(218, 182);
// o chocalho canônico (e4-chocalho, 296 × 886): 87 px de foto de altura (≈ 15 cm junto do berço de 90 cm). A pega fica
// 11,5 px abaixo do centro; o centro sai da pega e do giro
export const CH_H = 87;
export const pega = (g: V2, rot: number): V2 => { const r = (rot * Math.PI) / 180; return [g[0] + 11.5 * Math.sin(r), g[1] - 11.5 * Math.cos(r)]; };
export const CH_MAO_IRMA = { p: pega(MAO_IRMA, -95), rot: -95 }; // na mão dela, a esfera para a esquerda (longe do rosto)
const PALMA = palma("e4-v17-berco");
const CH_PALMA = { p: pega([PALMA[0] - 2, PALMA[1] + 2], 10), rot: 10 }; // de pé na palma dele
// o chocalho entregue: da palma dele à mão dela entre a e b
const entrega = (a: number, b: number) => (t: number) => {
  const u = outC(lin(t, a, b));
  return { dx: (CH_MAO_IRMA.p[0] - CH_PALMA.p[0]) * u, dy: (CH_MAO_IRMA.p[1] - CH_PALMA.p[1]) * u, rot: (CH_MAO_IRMA.rot - CH_PALMA.rot) * u };
};
export const fChocalho = (p: V2, rot: number, extra: Partial<FigJ> = {}): FigJ => ({ src: "e4-chocalho", px: p[0], py: p[1], hpx: CH_H, centro: true, rot, filtro: "brightness(0.9) sepia(0.12)", ...extra });
export const LUZ_B: Luz = { ang: 12, comp: 0.16, forca: 0.32 }; // luz de teto do berçário: sombra curta
// profundidades: o berço na fatia da frente; ele logo atrás; a enfermeira na fatia do fundo; o chocalho na frente do berço
export const D_C = fat(BERC, 4) - 0.05, D_V = D_C + 0.02, D_N = fat(BERC, 1) - 0.05, D_CH = D_C - 0.02;
// a figura FigJ como camadas do mundo na profundidade d (sombra no chão + recorte com o filtro do portal)
export const naCena = (f: FigJ, d: number, o: { sharp?: boolean; luz?: Luz | null; from?: number; to?: number } = {}): Layer[] => {
  const [x, y] = Wp(f.px, f.py, d), h = alt(f.hpx, d), from = o.from ?? f.from, to = o.to ?? f.to;
  const mv = (t: number) => { const m = f.mv?.(t) ?? {}; return { dx: (m.dx ?? 0) * PX, dy: (m.dy ?? 0) * PX, rot: (f.rot ?? 0) + (m.rot ?? 0) }; };
  if (f.centro) return [H((w, hh) => <Recorte src={f.src} w={w} h={hh} filtro={f.filtro} />, x, y, d, h * asp(f.src), h, { sharp: o.sharp ?? false, from, to, mv })];
  const corpo = fig(f.src, x, y, d, h, f.filtro ?? "", { sharp: o.sharp ?? false, from, to, mv: f.mv ? mv : undefined }, f.flip);
  return o.luz === null ? [corpo] : [sombra(f.src, x, y, d, h, o.luz ?? LUZ_B, { from, to, sharp: o.sharp, flip: f.flip, mv: f.mv ? mv : undefined }), corpo];
};
export const camadasDe = (figs: [FigJ, number][], o: { sharp?: boolean; luz?: Luz | null } = {}): Layer[] => figs.flatMap(([f, d]) => naCena(f, d, o));

// CENA_E07: o berçário parado em [0, 0] onde t10 termina e t11 começa (fatias nítidas; a enfermeira com o café; ele atrás do
// berço de olhos fechados, a mão aberta sobre a grade; a irmã berrando com o chocalho na mão). `chocalho` troca o chocalho
// (o t11 o deixa cair); `irma` e `voce` trocam as poses.
export const CENA_E07 = (o: { sharp: boolean; chocalho?: FigJ | null; irma?: string; voce?: string; luz?: Luz | null } = { sharp: true }): Layer[] => [
  ...cen(BERC, o.sharp),
  ...camadasDe([[fEnf("e4-enf17"), D_N], [fVoce(o.voce ?? "e4-v17-fecha"), D_V], [fBerco(o.irma ?? "e4-irma-berra"), D_C]], { sharp: o.sharp, luz: o.luz }),
  ...(o.chocalho === null ? [] : naCena(o.chocalho ?? fChocalho(CH_MAO_IRMA.p, CH_MAO_IRMA.rot), D_CH, { sharp: o.sharp })),
];

// ---------- tempos (palavras.json, voz v2) ----------
const A = 464.726, T_DAY = 465.02, T_ENTRA = 467.8, T_12 = 471.4, T_SISTER = 474.8;
const T_NURSE = 475.5, T_HURRY = 478.44, T_MOM = 478.72, T_MOMW = 479.28, T_DAD = 481.14, T_GLASS = 482.42, T_DADA1 = 483.6, T_DADA2 = 484.46;
const T_HAND = 487.0, T_SMART = 490.35, T_CRACK = 498.88, T_CLINK = 500.02, T_EARR = 501.08;
const T_BUT = 502.4, T_BRAC = 507.08, T_FIRST = 507.82, T_ZERO = 510.88, T_SO = 512.04, T_OPP = 514.26;
const T_NOTKNOW = 516.5, T_PRED2 = 519.16, T_IT = 522.26, T_WAVE = 522.6, T_MG0 = 523.0, T_DENTRO = 524.1;
const T_SIS = 525.38, T_THEN = 526.42, T_CLOSE = 529.96, T_WAIT = 531.26, T_PARA = 532.4, FIM = 533.014;

// ---------- e1–e4 · o corredor ----------
// a mãe na cadeira de rodas ao lado dele (à esquerda, virada para ele) e o pai grudado no vidro (à direita, fora do reflexo
// e fora do caminho do mergulho)
const MAE = "e4-mae-cadeira", PAI = "e4-pai-vidro";
const MAE_D = VOCE_D - 0.01, [MAE_X, MAE_Y] = Wp(420, 700, MAE_D), MAE_H = alt(320, MAE_D);
const PAI_D = D_PAR - 0.01, [PAI_X, PAI_Y] = Wp(1080, 662, PAI_D), PAI_H = alt(415, PAI_D);
const CAB_PAI = face(PAI, PAI_X, PAI_H, PAI_Y);
// quem está no berçário (visto pelo vidro): o berço da irmã e a enfermeira; ela troca o café pelo aceno em «waves»
const FIGS_J: FigJ[] = [fEnf("e4-enf17", { to: T_WAVE + 0.3 }), fEnf("e4-enf17-acena", { from: T_WAVE + 0.3 }), fBerco()];
const CLARO: [number, number] = [T_12, T_12 + 0.6];
const janelaCorr = () => janelaB({ from: A + 0.25, figs: FIGS_J, claro: CLARO });
const entraV = seca(T_ENTRA, VOCE_D, -alt(120, VOCE_D)), entraM = seca(T_MOMW, MAE_D, -alt(150, MAE_D)), entraP = seca(T_GLASS, PAI_D, alt(70, PAI_D), 0, 0.1);
const voce17 = (): Layer[] => [sombra(V17, VOCE_X, VOCE_Y, VOCE_D, VOCE_H, LUZ_COR, { from: T_ENTRA, mv: entraV }),
  fig(V17, VOCE_X, VOCE_Y, VOCE_D, VOCE_H, ESCURO, { from: T_ENTRA, mv: entraV })];
const mae = (): Layer[] => [sombra(MAE, MAE_X, MAE_Y, MAE_D, MAE_H, LUZ_COR, { from: T_MOMW, flip: true, mv: entraM }),
  fig(MAE, MAE_X, MAE_Y, MAE_D, MAE_H, ESCURO, { from: T_MOMW, mv: entraM }, true)];
const pai = (): Layer[] => [sombra(PAI, PAI_X, PAI_Y, PAI_D, PAI_H, LUZ_COR, { from: T_GLASS, mv: entraP }),
  fig(PAI, PAI_X, PAI_Y, PAI_D, PAI_H, ESCURO, { from: T_GLASS, mv: entraP })];
const CORREDOR = (): Layer[] => [...cen(CORR), janelaCorr(), ...voce17(), ...mae(), ...pai()];

// a câmera do 1º plano do filme (sA1 de t1): parada no corredor inteiro, desce à chegada baixa e anda até o plano médio
const A1 = T1[0].cam;
const DL = D_PAR - 0.02; // rótulos e linhas no vidro
const camE: Key[] = [
  K(A, [0, 0], 0, 0), K(465.8, [0, 0], 0, 0),
  [467.3, CAPA.cam[1], CAPA.cam[2], CAPA.cam[3], CAPA.cam[4], "io"] as Key,     // o 1º quadro do filme (CAPA de t1b)
  [470.8, A1[1][1], A1[1][2], A1[1][3], 0, "io"] as Key,                         // «same window»: o plano médio de t1
  kam(472.3, cw(760, 352), 10, 1.75, [0, 0], 0, "io"),                            // «12 babies»: o vidro, ele à esquerda
  kam(473.5, cw(764, 350), 10, 1.8, [0, 0], 0, "l"),
  kam(474.55, cw(706, 330), 10, 2.3, [0, 0], 0, "io"),                            // «your sister»: a cabeça dele e o berço dela
  kam(T_NURSE, cw(708, 330), 10, 2.33, [0, 0], 0, "l"),
  kam(476.4, cw(886, 262), 10, 3.0, [0, 0], 0, "io"),                             // «One nurse»: lá no fundo, pelo vidro
  kam(T_MOM, cw(890, 264), 10, 3.08, [0, 0], 0, "l"),
  kam(479.7, cw(560, 450), 10, 1.75, [0, 0], 0, "io"),                            // «Your mom»: recua, ele e ela
  kam(T_DAD, cw(566, 452), 10, 1.78, [0, 0], 0, "l"),
  kam(482.2, cw(740, 440), 10, 1.45, [0, 0], 0, "io"),                            // «your dad»: os três
  kam(T_HAND + 0.3, cw(744, 438), 10, 1.48, [0, 0], 0, "l"),
];
// a enfermeira no portal: o pé da frente e a medida de 0,4 mph (a de t1, na escala do portal)
const N_PE = jw(822, 397);
const LIGA = liga(OLHO_V, jw(722, 560), DL, 473.9, T_NURSE + 0.3);
const e1: Shot = { a: A, b: T_SISTER, fade: 0, tone: TOM, focus: VOCE_D, cam: camE,
  layers: [...CORREDOR(), rotulo("×12", jw(330, 300), DL, 471.62, 473.55, jl(118)), LIGA] };
const e2: Shot = { ...e1, a: T_SISTER, b: T_NURSE, hits: [T_SISTER],
  layers: [...CORREDOR(), LIGA, anel(jw(722, 586), DL, jl(66), T_SISTER, "SISTER", T_NURSE + 0.3, { tam: jl(60) })] };
const e3: Shot = { ...e1, a: T_NURSE, b: T_GLASS, fade: 0,
  layers: [...CORREDOR(), LIGA, medida(N_PE, [N_PE[0] - jl(95), N_PE[1]], DL, T_HURRY, "0.4 MPH", 479.6, { esp: jl(1.8), tam: jl(48), lado: -1 })] };
const e4: Shot = { ...e1, a: T_GLASS, b: T_HAND, fade: 0, hits: [T_GLASS],
  layers: [...CORREDOR(), lbl("\"DADA\"", [CAB_PAI[0] - PAI_H * 0.33, CAB_PAI[1] - PAI_H * 0.1], PAI_D - 0.01, alt(30, PAI_D), T_DADA1, 486.5, [T_DADA2])] };

// ---------- e5 · a mão com o chocalho em primeiro plano (o sB de t1) ----------
const Z3 = D_PAR - dist(alt(256, D_PAR), 480), ALVO3: V2 = Wp(659, 402, D_PAR); // o vidro com ≈ 480 px, em cima à direita
const D_MAO = Z3 + 3.9, MAO_H = (900 * 3.9) / F; // a mão a 3,9 da câmera, ≈ 900 px de altura, saindo pelo canto de baixo à esquerda
const MAO: V2 = [ALVO3[0] + ((323 - 960) * 3.9) / F, ALVO3[1] + ((680 - 540) * 3.9) / F];
const e5: Shot = { a: T_HAND, b: T_SMART, fade: 0.3, tone: TOM, focus: D_MAO,
  layers: [...cen(CORR), janelaCorr(), ...mae(), ...pai(),
    H((w, h) => <Recorte src="e4-mao-chocalho" w={w} h={h} filtro="brightness(0.8) sepia(0.16) saturate(0.95)" />,
      MAO[0], MAO[1], D_MAO, MAO_H * asp("e4-mao-chocalho"), MAO_H, { sharp: false })],
  cam: [K(T_HAND - 0.2, ALVO3, Z3), K(T_SMART + 0.1, mix(ALVO3, P_C, 0.1), Z3 + (D_PAR - Z3) * 0.05, 0, "l")] };

// ---------- e6 · o reflexo no vidro (o sA2 de t1) e, pelo vidro, o berço dela ----------
const R_C: V2 = [CAB[0] + CAB_D * 2.3, CAB[1] + CAB_D * 0.05]; // centro da cabeça refletida
const RW = CAB_D * 1.25, RH = (RW * 898) / 708; // e4-v17-rosto (708 × 898)
const R_CEN: V2 = [R_C[0] - 0.039 * RW, R_C[1] + 0.232 * RH];
const R_OLHO: V2 = [R_CEN[0] + (0.546 - 0.5) * RW, R_CEN[1] + (0.35 - 0.5) * RH]; // olho da direita no espelho
const VIDRO: V2 = Wp(799, 318, VOCE_D), VIDRO_W = alt(812, VOCE_D), VIDRO_H = alt(256, VOCE_D);
const Brilho: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "linear-gradient(112deg, rgba(255,255,255,0) 28%, rgba(255,255,255,.10) 39%, rgba(255,255,255,.03) 45%, rgba(255,255,255,0) 50%, rgba(255,255,255,0) 63%, rgba(255,255,255,.07) 67%, rgba(255,255,255,0) 71%)" }} />
);
const Z2 = VOCE_D - dist(CAB_D, 380), ALVO2: V2 = [CAB[0] + CAB_D * 1.25, CAB[1] + CAB_D * 0.35];
// pelo vidro até o berço dela (no portal): a cabeça e a pulseira no meio, ≈ 700 px de berço
const BERCO_J = jw(815, 640), M_BERCO = 4.0; // ele (de costas) fica fora do quadro à esquerda
const camR: Key[] = [
  K(T_SMART, ALVO2, Z2), K(493.3, [ALVO2[0] + CAB_D * 0.15, ALVO2[1]], Z2 + (VOCE_D - Z2) * 0.05, 0, "io"),
  K(T_BUT, [ALVO2[0] + CAB_D * 0.3, ALVO2[1]], Z2 + (VOCE_D - Z2) * 0.1, 0, "l"),
  kam(503.3, BERCO_J, D_PAR, M_BERCO, [0, 0], 0, "io"),                           // «But she's four hours old»
  kam(T_FIRST + 0.2, BERCO_J, D_PAR, M_BERCO * 1.06, [0, 0], 0, "l"),
];
// o rosto refletido some quando o foco atravessa o vidro
const reflexo = (): Layer[] => [
  H((w, h) => <Brilho w={w} h={h} />, VIDRO[0], VIDRO[1], VOCE_D + 0.005, VIDRO_W, VIDRO_H),
  H((w, h) => <Recorte src="e4-v17-rosto" w={w} h={h} flip filtro="brightness(0.92) contrast(0.92) saturate(0.85)"
    mask="linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0) 90%)" />, R_CEN[0], R_CEN[1], VOCE_D + 0.01, RW, RH,
  { mv: (t) => ({ o: 0.76 * (1 - lin(t, T_BUT, T_BUT + 0.5)) }) })];
// as linhas do olhar saindo do olho refletido e se perdendo para fora do quadro (e04)
const ALVOS_E04: V2[] = [[-1.2, -0.55], [1.25, -0.35], [1.1, 0.5], [-0.9, 0.62]].map(([a, b]) => [R_OLHO[0] + a * CAB_D * 4.2, R_OLHO[1] + b * CAB_D * 4.2] as V2);
const e6: Shot = { a: T_SMART, b: T_CRACK, fade: 0.25, tone: TOM, cam: camR, focus: Z2 + 0.75 * (VOCE_D - Z2),
  layers: [...cen(CORR), janelaCorr(), ...reflexo(),
    olho(R_OLHO, VOCE_D + 0.004, "", T_SMART + 0.15, T_BUT, { tam: CAB_D * 0.3, lado: 1 }), // só o brilho no olho
    raios(R_OLHO, ALVOS_E04, VOCE_D + 0.003, CAB_D * 0.018, 494.04, { to: T_CRACK }),
    fig(V17, VOCE_X, VOCE_Y, VOCE_D, VOCE_H, ESCURO, { sharp: true }),
    // e04b: dois traços que começam fora do quadro (de onde ele olha) e param no ar antes dela; a pulseira
    raios(jw(330, 430), [jw(735, 600), jw(760, 540)], DL, jl(2.2), 504.5, { max: 0.5, some: [505.9, 506.3] }),
    anel(jw(MAO_IRMA[0], MAO_IRMA[1]), DL, jl(34), T_BRAC, "BRACELET", T_FIRST + 0.3, { tam: jl(34), lado: 1 })] };
const e6b: Shot = { ...e6, a: T_CRACK + 0.5, b: T_CLINK, fade: 0 };
const e6c: Shot = { ...e6, a: T_CLINK + 0.5, b: T_EARR, fade: 0 };
const e6d: Shot = { ...e6, a: T_EARR + 0.5, b: T_FIRST, fade: 0 };

// lampejos de memória (0,5 s cada, filtro de memória): os anéis velhos, sem rótulo novo
const TOM_MEM = TOM + MEMORIA;
// a rachadura (t6, e4-cen-esquina-alto): o retângulo serrado com a rachadura atravessando
const RACHA = cw(728, 742);
const f1: Shot = { a: T_CRACK, b: T_CRACK + 0.5, fade: 0, tone: TOM_MEM, focus: D_FOTO,
  layers: [BG("e4-cen-esquina-alto", D_FOTO), anel(RACHA, D_FOTO - 0.02, alt(118, D_FOTO), T_CRACK - 0.22, undefined, undefined, { esp: alt(4.5, D_FOTO) })],
  cam: [kam(T_CRACK, RACHA, D_FOTO, 2.0), kam(T_CRACK + 0.5, RACHA, D_FOTO, 2.15, [0, 0], 0, "l")] };
// o bolso do casaco no gancho da porta (t5, e4-cen-consultorio), «CLINK»
const BOLSO = cw(950, 372);
const f2: Shot = { a: T_CLINK, b: T_CLINK + 0.5, fade: 0, tone: TOM_MEM, focus: D_FOTO,
  layers: [BG("e4-cen-consultorio", D_FOTO), anel(BOLSO, D_FOTO - 0.02, alt(46, D_FOTO), T_CLINK - 0.3, "CLINK", undefined, { esp: alt(2.6, D_FOTO), tam: alt(30, D_FOTO) })],
  cam: [kam(T_CLINK, BOLSO, D_FOTO, 2.3, [-120, 40]), kam(T_CLINK + 0.5, BOLSO, D_FOTO, 2.45, [-120, 40], 0, "l")] };
// os brincos da mãe (t8): de casaco, na cozinha, plano fechado
export const DN = 3.5; // planos fechados: o recorte na frente de todas as fatias (o cenário vira fundo desfocado)
const BRINCOS = pl("e4-mae-brincos", DN, 2500, [206, 200], [-60, 40]);
const kb = (2500 / 1404) * DN / F; // px da imagem → mundo
const f3: Shot = { a: T_EARR, b: T_EARR + 0.5, fade: 0, tone: TOM_MEM, focus: DN,
  layers: [BG("e4-cen-cozinha", D_FOTO), plR(BRINCOS, "brightness(0.97)"),
    anel(ip(BRINCOS, 296, 232), DN - 0.01, 34 * kb, T_EARR - 0.22, undefined, undefined, { esp: 2.2 * kb })],
  cam: [kam(T_EARR, ip(BRINCOS, 250, 220), DN, 1.15), kam(T_EARR + 0.5, ip(BRINCOS, 258, 222), DN, 1.22, [0, 0], 0, "l")] };

// ---------- e8 · o rosto dele: «0 DATA», o último experimento, as linhas recolhem ----------
// plano fechado de frente (a câmera do lado do vidro); atrás dele, o corredor escuro desfocado (a foto deslocada para a porta)
const ROSTO = pl("e4-v17-rosto", DN, 1300, [326, 241], [0, 0]);
const OLHO_R = ip(ROSTO, 517, 272), FACE_R = ip(ROSTO, 326, 300);
const kr = (ROSTO.Hs / ROSTO.ih) * DN / F; // px da imagem → mundo
const ALVOS_E06: V2[] = [[2.2, -0.9], [2.6, 0.2], [2.0, 1.1], [-2.4, -0.4], [-2.1, 0.9]].map(([a, b]) => [OLHO_R[0] + a * 300 * kr, OLHO_R[1] + b * 300 * kr] as V2);
const camF: Key[] = [
  kam(T_FIRST - 0.1, FACE_R, DN, 1.0), kam(510.7, OLHO_R, DN, 1.6, [-90, 10], 0, "io"),           // empurra até o olho
  kam(T_SO, OLHO_R, DN, 1.62, [-90, 10], 0, "l"),
  kam(512.8, FACE_R, DN, 0.92, [-330, 30], 0, "io"),                                                // recua: o rosto à esquerda
  kam(T_NOTKNOW, FACE_R, DN, 0.95, [-330, 30], 0, "l"),
  kam(517.3, FACE_R, DN, 1.08, [-150, 10], 0, "io"),                                                // «on purpose»: segura no rosto
  kam(T_PRED2, FACE_R, DN, 1.1, [-150, 10], 0, "l"),
  kam(T_WAVE + 0.2, OLHO_R, DN, 1.3, [-60, 0], 0, "l"),
];
const LUZ_JANELA = "brightness(1.03) sepia(0.12) saturate(1.02)"; // a luz âmbar do berçário no rosto
const e8: Shot = { a: T_FIRST, b: T_ZERO, fade: 0.27, tone: TOM, focus: DN, cam: camF,
  layers: [{ ...BG(CORR, D_FOTO), x: 760 }, plR(ROSTO, LUZ_JANELA),
    // 👁 o número ao lado do olho, logo fora da cabeça (não por cima do rosto)
    olho(OLHO_R, DN - 0.003, "", T_FIRST + 0.1, T_IT, { tam: 20 }), // o brilho no olho, até apagar em «it»
    lbl("0 DATA", ip(ROSTO, 712, 262), DN - 0.004, 20, T_ZERO, 512.25),
    lbl("EXPERIMENT #2", ip(ROSTO, 980, 105), DN - 0.004, 26, 512.62, T_OPP),
    lbl("EXPERIMENT #2 · LAST", ip(ROSTO, 1010, 105), DN - 0.004, 24, T_OPP, 516.35),
    raios(OLHO_R, ALVOS_E06, DN - 0.004, 2.4 * kr, T_PRED2 + 0.1, { volta: [521.3, T_IT] })] };
const e8b: Shot = { ...e8, a: T_ZERO, b: T_WAVE, fade: 0, hits: [T_ZERO] };

// ---------- e9 · do olhar dele: a enfermeira acena, mergulho no vidro ----------
const kW = kam(T_WAVE - 0.1, cw(842, 322), 10, 2.25);
const camW: Key[] = [kW, [T_MG0, kW[1] - 4, kW[2], kW[3] + 0.08, 0, "l"] as Key,
  ...mergulho(T_MG0, T_DENTRO, [kW[1] - 4, kW[2]], kW[3] + 0.08, P_C, D_PAR, HP).slice(1)];
const e9: Shot = { a: T_WAVE, b: T_DENTRO, fade: 0.25, tone: TOM, focus: D_PAR, cam: camW,
  layers: [...cen(CORR), janelaB({ from: A, t0: T_MG0, t1: T_DENTRO, figs: FIGS_J, claro: [0, 0.001] }), ...pai()] };

// ---------- e10–e12 · dentro do berçário ----------
// o 1º quadro de dentro = o portal cheio: fatias nítidas, sem sombra; depois dissolve para a profundidade de campo
const NA_PALMA = fChocalho(CH_PALMA.p, CH_PALMA.rot, { from: 524.4, mv: entrega(T_SIS, T_SIS + 0.3) });
const dentro = (sharp: boolean, luz: Luz | null | undefined): Layer[] => [
  ...cen(BERC, sharp),
  ...camadasDe([[fEnf("e4-enf17-acena", { to: 525.6 }), D_N], [fEnf("e4-enf17", { from: 525.6 }), D_N]], { sharp, luz }),
  ...naCena(fVoce("e4-v17-berco", { from: 524.4, mv: (t) => ({ dx: -40 * (1 - outC(lin(t, 524.4, 524.54))) }) }), D_V, { sharp, luz }),
  ...naCena(fBerco(), D_C, { sharp, luz }),
  ...naCena(NA_PALMA, D_CH, { sharp }),
];
const CAB_V = ((): V2 => { const W = (VB.hpx * DIM["e4-v17-berco"].w) / DIM["e4-v17-berco"].h; return [VB.px - W / 2 + 0.572 * W, VB.py - VB.hpx + 0.09 * VB.hpx]; })();
const camD: Key[] = [
  K(T_DENTRO, [0, 0], 0, 0), kam(525.1, Wp(722, 452, D_C), D_C, 1.35, [0, 0], 0, "io"),           // pousa no par
  kam(T_THEN, Wp(724, 452, D_C), D_C, 1.38, [0, 0], 0, "l"),
  kam(529.3, Wp(CAB_V[0], CAB_V[1] + 30, D_V), D_V, 2.5, [0, 0], 0, "io"),                         // sobe devagar ao rosto
  kam(T_CLOSE, Wp(CAB_V[0], CAB_V[1] + 28, D_V), D_V, 2.52, [0, 0], 0, "l"),
];
const focoD = foco([[0, D_C], [T_THEN, D_V]], 0.6);
const ATM = { poeira: 5, seed: 3 };
const e10a: Shot = { a: T_DENTRO, b: 524.4, fade: 0, tone: TOM, focus: D_C, cam: camD, layers: dentro(true, null) };
const e10b: Shot = { a: 524.4, b: T_CLOSE, fade: 0.3, tone: TOM, focus: focoD, cam: camD, atmos: ATM, layers: dentro(false, LUZ_B) };
// e11: o rosto de olhos fechados, o berçário desfocado atrás (a foto inteira: no plano fechado o berço fica fora)
const FECHA = pl("e4-v17-rosto-fecha", DN, 1250, [341, 251], [-40, -20]);
const e11: Shot = { a: T_CLOSE, b: T_WAIT, fade: 0, tone: TOM, focus: DN, atmos: ATM,
  layers: [BG(BERC, D_FOTO), plR(FECHA, QUENTE_V)],
  cam: [kam(T_CLOSE, ip(FECHA, 341, 300), DN, 1.0, [-40, -20]), kam(T_WAIT, ip(FECHA, 341, 300), DN, 1.08, [-40, -20], 0, "l")] };
// e12: corpo inteiro de olhos fechados; a câmera recua até o berçário inteiro e para em 532,4; nos últimos quadros as fatias
// ficam nítidas (o 1º quadro de t11 é idêntico)
const camP: Key[] = [kam(T_WAIT, Wp(CAB_V[0], CAB_V[1] + 60, D_V), D_V, 2.2), K(T_PARA, [0, 0], 0, 0, "io"), K(FIM + 0.1, [0, 0], 0, 0)];
const e12a: Shot = { a: T_WAIT, b: 532.45, fade: 0, tone: TOM, focus: D_C, cam: camP, atmos: ATM, layers: CENA_E07({ sharp: false }) };
const e12b: Shot = { a: 532.45, b: FIM, fade: 0.4, tone: TOM, focus: D_C, cam: camP, layers: CENA_E07({ sharp: true }) };

export const SHOTS: Shot[] = [e1, e2, e3, e4, e5, e6, f1, e6b, f2, e6c, f3, e6d, e8, e8b, e9, e10a, e10b, e11, e12a, e12b];
export const CARTOES: CartaoReal[] = [];
// DAY 6,209 pousa vindo do mergulho do t9 e pisca em «Day» (465,02); sai antes de «Same hospital»
export const DIAS: Dia[] = [
  { a: A - 0.13, b: T_DAY, de: 6209, ate: 6209, t0: A - 2, t1: A - 1 },
  { a: T_DAY, b: 467.6, de: 6209, ate: 6209, t0: A - 2, t1: A - 1 },
];
