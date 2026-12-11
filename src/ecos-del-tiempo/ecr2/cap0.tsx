import "./medidas";
// Capítulo 0 do ECR2 «Alcatraz, 1962» (0 → 55,5 s, «la cabeza»): a abertura, que é a amostra. Uma câmera só, oito lugares:
// corredor fatiado (mergulho no portão do fundo) → a cela (o guarda cutuca, a cabeça ROLA, macro com rótulos) → a grade de
// ventilação cai e a câmera passa pelo buraco → a margem à noite (os três, NADIE ESCAPA, a colher, giz das capas → balsa,
// somem na névoa) → a névoa abre no escritório do FBI (PRESUNTOS AHOGADOS) → a pasta enche o quadro e é a mesma pasta presa
// no quadro de cortiça da polícia em 2013 → envelope, o policial lendo → a carta (linhas escritas na palavra, fotos vivas com
// clipe) → «?» contra a luz, cartões de giz «1» e «2» → mergulho no «1»: Frank raspando a parede → a grade cai, a baía à noite,
// a balsa vazia, «10 °C» → a janela acesa → Allen West agarrado às barras, a rota a giz, «EL CUARTO HOMBRE».
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr2-alcatraz/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { BG, BGP, F, K, O, T as Tkit, CHALK, LABEL, YELLOW, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, pt, Pg, H, useNow as useNowFilme, lin, GOLD, SIGN, portalL } from "../camadas";
import type { V2 } from "../camadas";
import type { Card } from "../evidencias";

// ---------------------------------------------------------------------------------------------------------------------
// tempo. O capítulo foi montado na voz da amostra (palavras.json); o filme tem a narração regravada (palavras-filme.json,
// tempos um pouco diferentes e «Para saberlo, hay que responder dos cosas» → «Para creerle, primero hay que creer dos cosas
// que parecen imposibles»). Em vez de mexer em centenas de números, cada palavra casada (difflib) vira uma âncora
// [começo velho → começo novo, fim velho → fim novo] e o tempo entre âncoras é linear: no fim do arquivo todo plano, chave
// de câmera e impacto passa por novo(); camadas e HTML leem velho() do relógio do filme (Shot.clock e o useNow abaixo).
// Depois da última âncora (fim de «atrás») o tempo corre igual.
// ---------------------------------------------------------------------------------------------------------------------
const PARES = [
  0.00, 0.00, 0.14, 0.16, 0.19, 0.21, 0.52, 0.58, 0.56, 0.65, 0.73, 0.86, 0.78, 0.91, 0.84, 0.96, 0.88, 1.01, 1.06, 1.17, 1.09, 1.21, 1.29, 1.42, 1.31, 1.45, 1.45, 1.58, 1.50, 1.64, 1.88, 2.07,
  1.94, 2.12, 2.09, 2.28, 2.14, 2.32, 2.61, 2.77, 2.63, 2.80, 2.66, 2.82, 2.73, 2.88, 2.82, 2.95, 2.88, 3.01, 3.39, 3.53, 3.44, 3.63, 3.50, 3.70, 3.60, 3.79, 3.68, 3.85, 3.74, 3.91, 4.18, 4.27,
  4.28, 4.35, 4.57, 4.69, 4.63, 4.75, 4.76, 4.88, 4.82, 4.92, 4.88, 4.99, 4.95, 5.06, 5.38, 5.48, 5.42, 5.55, 5.62, 5.74, 5.68, 5.79, 5.76, 5.88, 5.79, 5.91, 6.21, 6.28, 6.27, 6.33, 7.01, 6.97,
  7.09, 7.26, 7.26, 7.42, 7.36, 7.48, 7.55, 7.66, 7.59, 7.71, 7.66, 7.78, 7.70, 7.81, 8.13, 8.29, 8.19, 8.45, 8.29, 8.53, 8.35, 8.59, 8.42, 8.65, 8.46, 8.70, 9.15, 9.36, 9.22, 9.76, 9.32, 9.88,
  9.37, 9.93, 9.59, 10.12, 9.62, 10.15, 10.16, 10.65, 10.22, 10.79, 10.47, 10.99, 10.53, 11.05, 10.86, 11.32, 10.88, 11.34, 10.95, 11.40, 10.98, 11.44, 11.25, 11.67, 11.32, 11.73, 11.76, 12.12, 11.82, 12.18, 11.89, 12.26,
  11.92, 12.31, 12.60, 13.03, 12.67, 13.38, 12.81, 13.49, 12.86, 13.55, 13.19, 13.89, 13.29, 14.14, 13.39, 14.21, 13.45, 14.27, 13.51, 14.34, 13.57, 14.40, 13.65, 14.47, 13.70, 14.55, 13.97, 14.81, 13.99, 14.84, 14.71, 15.55,
  14.81, 15.73, 14.95, 15.87, 15.00, 15.91, 15.57, 16.52, 15.86, 16.68, 15.92, 16.75, 15.99, 16.86, 16.08, 16.99, 16.14, 17.04, 16.25, 17.17, 16.30, 17.22, 16.58, 17.52, 16.63, 17.58, 16.82, 17.80, 16.86, 17.83, 16.90, 17.88,
  16.93, 17.90, 17.66, 18.73, 17.84, 18.95, 18.12, 19.24, 18.16, 19.27, 18.27, 19.39, 18.33, 19.45, 19.04, 20.19, 19.39, 20.54, 19.55, 20.72, 19.57, 20.75, 19.62, 20.79, 19.68, 20.85, 20.19, 21.41, 20.23, 21.44, 20.32, 21.55,
  20.36, 21.58, 20.98, 22.26, 21.23, 22.61, 21.43, 22.80, 21.48, 22.85, 21.72, 23.08, 21.77, 23.12, 22.00, 23.34, 22.05, 23.38, 22.44, 23.77, 22.47, 23.79, 22.68, 24.00, 22.70, 24.03, 22.82, 24.15, 22.88, 24.20, 23.17, 24.44,
  23.20, 24.46, 23.22, 24.49, 23.27, 24.52, 23.32, 24.58, 23.37, 24.62, 23.74, 24.98, 23.79, 25.03, 23.85, 25.10, 23.88, 25.15, 24.00, 25.26, 24.04, 25.32, 24.64, 25.97, 25.04, 26.32, 25.55, 26.93, 25.77, 27.19, 25.98, 27.40,
  26.00, 27.42, 26.21, 27.63, 26.28, 27.68, 26.44, 27.85, 26.52, 27.90, 26.98, 28.35, 27.33, 28.57, 27.78, 28.97, 27.82, 29.00, 27.87, 29.05, 27.89, 29.07, 28.32, 29.43, 28.38, 29.48, 28.44, 29.54, 28.50, 29.58, 28.79, 29.89,
  28.82, 29.93, 28.89, 29.99, 28.95, 30.05, 30.51, 31.37, 30.73, 31.63, 30.98, 31.92, 31.01, 31.95, 31.76, 32.35, 31.82, 32.40, 32.23, 32.86, 32.25, 32.89, 32.28, 32.91, 32.34, 33.03, 32.61, 33.33, 32.67, 33.40, 33.36, 34.08,
  33.65, 34.26, 34.05, 34.88, 34.21, 35.10, 34.51, 35.32, 34.58, 35.34, 34.66, 35.39, 34.71, 35.43, 35.10, 35.82, 35.17, 35.88, 35.31, 36.03, 35.37, 36.07, 35.78, 36.57, 36.07, 36.86, 36.31, 37.07, 36.37, 37.15, 36.53, 37.31,
  36.64, 37.38, 37.21, 37.93, 37.95, 38.34, 38.19, 38.55, 38.24, 38.58, 38.62, 38.84, 38.68, 38.89, 38.73, 38.95, 38.75, 38.98, 39.17, 39.42, 39.23, 39.47, 39.56, 39.77, 39.91, 40.05, 40.11, 40.25, 40.72, 41.24, 40.80, 41.34,
  40.84, 41.40, 40.91, 41.51, 41.65, 42.01, 41.94, 42.15, 42.06, 42.20, 42.77, 42.45, 43.23, 44.12, 43.59, 44.43, 43.65, 44.48, 43.93, 44.80, 43.98, 44.87, 44.11, 45.01, 44.16, 45.06, 44.40, 45.31, 44.44, 45.34, 44.51, 45.41,
  44.55, 45.47, 45.08, 46.05, 45.13, 46.12, 45.25, 46.23, 45.32, 46.30, 45.45, 46.42, 45.49, 46.46, 46.13, 47.12, 46.42, 47.31, 46.59, 47.51, 46.67, 47.59, 46.84, 47.79, 46.88, 47.83, 47.18, 48.15, 47.23, 48.22, 47.41, 48.38,
  47.47, 48.41, 47.63, 48.55, 47.65, 48.58, 47.95, 48.85, 47.98, 48.89, 48.02, 48.94, 48.08, 48.99, 48.23, 49.11, 48.29, 49.16, 48.57, 49.48, 48.63, 49.54, 48.72, 49.63, 48.79, 49.68, 49.01, 49.94, 49.06, 49.98, 49.56, 50.47,
  49.85, 50.82, 50.08, 51.05, 50.11, 51.08, 50.17, 51.13, 50.23, 51.19, 50.55, 51.49, 50.58, 51.51, 51.00, 51.99, 51.18, 52.15, 51.56, 52.54, 51.62, 52.62, 51.80, 52.85, 51.82, 52.88, 51.88, 52.95, 51.94, 53.01, 52.32, 53.52,
  52.54, 53.74, 52.60, 53.82, 52.68, 53.88, 52.77, 53.96, 52.83, 54.01, 53.04, 54.21, 53.09, 54.23, 53.78, 55.12,
];
const TV = PARES.filter((_, i) => i % 2 === 0), TN = PARES.filter((_, i) => i % 2 === 1);
const mapa = (de: number[], para: number[]) => (t: number): number => {
  if (t <= de[0]) return para[0] + (t - de[0]);
  for (let i = 1; i < de.length; i++) if (t <= de[i]) return para[i - 1] + ((t - de[i - 1]) * (para[i] - para[i - 1])) / (de[i] - de[i - 1]);
  return para[para.length - 1] + (t - de[de.length - 1]);
};
const novo = mapa(TV, TN), velho = mapa(TN, TV);
const useNow = () => velho(useNowFilme());
// T do kit anima (escrita, pulo) pelo relógio do filme: o «from» dele vai em tempo novo; a janela da camada fica no velho
const T = (txt: string, xw: number, yw: number, d: number, size: number, from: number, style?: React.CSSProperties, write = 0, to?: number): Layer =>
  ({ ...Tkit(txt, xw, yw, d, size, novo(from), style, write), from, to });

// ---------------------------------------------------------------------------------------------------------------------
// utilidades
// ---------------------------------------------------------------------------------------------------------------------
const fr = (n: number) => n / 30;
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const asp = (s: string) => DIM[s].w / DIM[s].h;
// ponto de mundo (p, profundidade d) → tela, e o inverso, com a câmera de um plano no tempo t (sem o tremor do impacto)
const proj = (cam: Key[], t: number, p: V2, d: number): V2 => { const c = camAt(cam, t); const k = F / (d - c[3]); return [960 + (p[0] - c[1]) * k, 540 + (p[1] - c[2]) * k]; };
const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
// deslocamento em mundo (na profundidade d) → mv da camada
const desl = (d: number, x: number, y: number) => ({ dx: (x * F) / d, dy: (y * F) / d });
const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
// chaves [t, v1, v2, …] → valores interpolados em t
const kf = (t: number, ks: number[][], e: (p: number) => number = (p) => p): number[] => {
  if (t <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) {
    const p = e((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]));
    return ks[i].slice(1).map((v, j) => ks[i - 1][j + 1] + (v - ks[i - 1][j + 1]) * p);
  }
  return ks[ks.length - 1].slice(1);
};
// aparece com um exagero e assenta
const pop = (t: number, a: number, dur = 0.25) => { if (t < a) return 0.001; const u = clamp((t - a) / dur); return u < 0.6 ? 0.2 + 0.95 * outC(u / 0.6) : 1.15 - 0.15 * outC((u - 0.6) / 0.4); };
const passo = (t: number, a: number, b: number, k = 10) => (t >= a && t < b ? Math.abs(Math.sin((t - a) * 9.5)) * k : 0);

const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
const DIR = "edt/ecr2/"; // FRAME.dir só vale depois do setFrame do índice, e o render de H roda antes
const TONE_NOITE = "brightness(.66) saturate(.7) contrast(1.1) hue-rotate(6deg)";
// HTML que depende do tempo: o render de H roda uma vez ao montar a camada, então o relógio é lido dentro deste componente
const Vivo: React.FC<{ f: (t: number) => React.ReactNode }> = ({ f }) => <>{f(useNow())}</>;

// cortes no quadro exato
const T1 = fr(46), T2 = 5.3, T3 = fr(302), T4 = 19.4, T5 = 20.95, T6 = fr(654), T7 = 30.6, T8 = fr(1308), T9 = fr(1403), T10 = fr(1499), FIM = 55.5;
const HITS = { rueda: 4.28, cucharas: 15.0, ahogaron: 20.36, john: 26.28, cuarto: 50.23 };

// ---------------------------------------------------------------------------------------------------------------------
// peças
// ---------------------------------------------------------------------------------------------------------------------
// o cenário seguinte em miniatura (1536 × 1024 escalado), com o que estiver «dentro» desenhado em px da pintura
const Porta: React.FC<{ w: number; h: number; bg: string; flip?: boolean; filtro?: string; dentro?: React.ReactNode }> = ({ w, h, bg, flip, filtro, dentro }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", filter: filtro }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: `scale(${h / 1024})`, transformOrigin: "0 0" }}>
      <Img src={staticFile(`${DIR}${bg}.jpg`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transform: flip ? "scaleX(-1)" : undefined }} />
      {dentro}
    </div>
  </div>
);

// barras da cela, em px da pintura; vão de Y0B a Y1B (além da pintura, para a câmera andar sem ver a ponta)
type Grade = { xs: number[]; cruz: number[]; lw?: number };
const Y0B = -420, Y1B = 1480;
const GradeDesenho: React.FC<{ g: Grade; y0: number; y1: number; x0?: number; x1?: number }> = ({ g, y0, y1, x0 = 140, x1 = 1400 }) => {
  const lw = g.lw ?? 18;
  return (
    <>
      {g.cruz.map((y, i) => <div key={"c" + i} style={{ position: "absolute", left: x0, width: x1 - x0, top: y - y0 - 8, height: 16,
        background: "linear-gradient(#0e1216, #4b5560 40%, #2a3138 70%, #0b0e11)", boxShadow: "0 4px 7px rgba(0,0,0,.55)" }} />)}
      {g.xs.map((x, i) => <div key={i} style={{ position: "absolute", left: x - lw / 2, width: lw, top: 0, height: y1 - y0,
        background: "linear-gradient(90deg, #0d1115, #3a444e 30%, #66717c 48%, #2a3138 70%, #0b0e11)", boxShadow: "5px 0 9px rgba(0,0,0,.5)" }} />)}
    </>
  );
};
const grade = (g: Grade, d: number, extra: Partial<Layer> = {}): Layer => {
  const c = Wp(768, (Y0B + Y1B) / 2, d);
  return H((w) => (
    <div style={{ width: w, height: ((Y1B - Y0B) * w) / 1536, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: Y1B - Y0B, transform: `scale(${w / 1536})`, transformOrigin: "0 0" }}>
        <GradeDesenho g={g} y0={Y0B} y1={Y1B} />
      </div>
    </div>), c[0], c[1], d, (1536 * PX * d) / F, ((Y1B - Y0B) * PX * d) / F, extra);
};
const gradeDentro = (g: Grade) => <div style={{ position: "absolute", left: 0, top: Y0B }}><GradeDesenho g={g} y0={Y0B} y1={Y1B} /></div>;

// a cela (cen-cela-1962) fatiada; a fatia da frente (os batentes da porta) vai para o plano das barras
const DS_CELA = [40, 33.22, 20.43, 15.52, 14.7];
const cela = (flip: boolean, sharp = false): Layer[] => BGP("prof/cen-cela-1962", DS_CELA).map((l) => ({ ...l, flip, ...(sharp ? { sharp: true } : {}) }));
const D_BARRA = 14.6;
// abertura (cela espelhada: catre à direita, grade de ventilação no meio) e cela do Allen (normal)
const GRADE_M: Grade = { xs: [225, 470, 712, 962, 1205], cruz: [64, 300, 1000] };
const GRADE_N: Grade = { xs: [222.7, 395.3, 567.9, 740.5, 913.1, 1085.7, 1258.3], cruz: [64, 300, 1000] };

// a grade de ventilação (falsa: papelão pintado, como a de verdade) que cai e abre o buraco; por trás, o portal
const VENT_D = 39.9, VENT_HP = 125;
const VENT_M: V2 = Wp(796, 554, VENT_D);
const Rejilla: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", border: `${h * 0.13}px solid #575c5e`, borderRadius: h * 0.05,
    background: "repeating-linear-gradient(45deg, #121516 0 3px, rgba(74,80,84,.95) 3px 7px), repeating-linear-gradient(-45deg, #121516 0 3px, rgba(60,66,70,.9) 3px 7px)",
    boxShadow: "inset 0 0 8px rgba(0,0,0,.85), 0 2px 4px rgba(0,0,0,.5)" }} />
);
const REJ_W = 150, REJ_H = 90; // px da pintura
const rejilla = (cai: number, centro: V2): Layer => H((w, h) => <Rejilla w={w} h={h} />, centro[0], centro[1], VENT_D - 0.05, (REJ_W * PX * (VENT_D - 0.05)) / F, (REJ_H * PX * (VENT_D - 0.05)) / F,
  { mv: (t) => { const u = clamp((t - cai) / 0.42); return { dy: u * u * REJ_H * PX * 1.4, rot: u * 14, o: u >= 1 ? 0 : 1 }; } });
const rejillaDentro = (px: number, py: number) => <div style={{ position: "absolute", left: px - REJ_W / 2, top: py - REJ_H / 2 }}><Rejilla w={REJ_W} h={REJ_H} /></div>;

// a cabeça falsa (cimento pintado, cabelo de verdade): no travesseiro, meio coberta, e depois rolando
const HW_CAB = 433;
const HA: V2 = Wp(1035, 378, 33.05);           // no travesseiro (cela espelhada)
const CONTATO: V2 = [HA[0] - 0.3 * HW_CAB * 1.247, HA[1] - 0.15 * HW_CAB]; // o cabelo, onde o guarda cutuca
const D_REST = 18.45;
const REST: V2 = Wp(837, 735, D_REST);          // parada no chão, entre duas barras
// a ponta do cobertor por cima do pescoço (o toco de cimento) enquanto ela está no travesseiro
const Cobertor: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: h * 0.1, width: w, height: h * 0.9, borderRadius: `${w * 0.5}px ${w * 0.2}px ${w * 0.1}px ${w * 0.6}px`,
      background: "radial-gradient(ellipse at 40% 30%, #4b4d54, #383a40 55%, #2a2c31)", boxShadow: "0 -3px 6px rgba(0,0,0,.4)",
      filter: "contrast(1.05)" }} />
    <div style={{ position: "absolute", left: w * 0.08, top: h * 0.2, width: w * 0.8, height: h * 0.5, opacity: 0.35,
      background: "repeating-linear-gradient(100deg, rgba(255,255,255,.18) 0 2px, rgba(0,0,0,0) 2px 7px)", borderRadius: w * 0.3 }} />
  </div>
);
const COB_W = 112, COB_H = 44; // px da pintura, sobre o canto de baixo à direita da cabeça
const COB_C: [number, number] = [1035 + 30, 378 + 50];
const cabecaDentro = () => {
  const hp = (HW_CAB * F) / 33.05 / PX, wp = hp * asp("cabeca");
  return (
    <>
      <Img src={staticFile(`${DIR}cabeca.png`)} maxRetries={10} style={{ position: "absolute", left: 1035 - wp / 2, top: 378 - hp / 2, width: wp, height: hp }} />
      <div style={{ position: "absolute", left: COB_C[0] - COB_W / 2, top: COB_C[1] - COB_H / 2 }}><Cobertor w={COB_W} h={COB_H} /></div>
    </>
  );
};

// rótulo que aponta para um ponto (ax, ay em px da camada a partir do centro do texto)
const Rotulo: React.FC<{ w: number; h: number; txt: string; from: number; ax: number; ay: number; cor?: string }> = ({ w, h, txt, from, ax, ay, cor = "#fff" }) => {
  const NOW = useNow(), k = pop(NOW, from), lp = clamp((NOW - from - 0.05) / 0.2);
  const fs = h * 0.72;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg style={{ position: "absolute", left: w / 2, top: h / 2, overflow: "visible", width: 1, height: 1 }}>
        <line x1={0} y1={0} x2={ax * lp} y2={ay * lp} stroke="#000" strokeWidth={h * 0.14} strokeLinecap="round" />
        <line x1={0} y1={0} x2={ax * lp} y2={ay * lp} stroke={cor} strokeWidth={h * 0.07} strokeLinecap="round" />
        {lp >= 1 ? <circle cx={ax} cy={ay} r={h * 0.13} fill={cor} stroke="#000" strokeWidth={h * 0.05} /> : null}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k})`,
        fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: cor, WebkitTextStroke: `${fs * 0.16}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{txt}</div>
    </div>
  );
};
// rótulo em mundo: texto centrado em (x, y), seta até alvo (mundo), profundidade d, altura do texto em px (z = 0)
const rotulo = (txt: string, p: V2, alvo: V2, d: number, hp: number, from: number, to: number, cor?: string): Layer => {
  const w = hp * (txt.length * 0.56 + 0.8);
  return H((ww, hh) => <Rotulo w={ww} h={hh} txt={txt} from={from} ax={((alvo[0] - p[0]) * F) / d} ay={((alvo[1] - p[1]) * F) / d} cor={cor} />,
    p[0], p[1], d, (w * d) / F, (hp * d) / F, { from, to });
};

// luz de lanterna (cone) e poça de luz
const Facho: React.FC<{ w: number; h: number; o?: number }> = ({ w, h, o = 1 }) => (
  <div style={{ width: w, height: h, mixBlendMode: "screen", opacity: o, clipPath: "polygon(0% 46%, 100% 0%, 100% 100%, 0% 54%)",
    background: "linear-gradient(90deg, rgba(255,246,214,.9), rgba(255,236,190,.35) 45%, rgba(255,230,180,0))", filter: `blur(${h * 0.02}px)` }} />
);
const Poca: React.FC<{ w: number; h: number; o: number }> = ({ w, h, o }) => (
  <div style={{ width: w, height: h, mixBlendMode: "screen", opacity: o, background: "radial-gradient(ellipse at 50% 55%, rgba(255,240,205,.55), rgba(255,230,190,.18) 45%, rgba(255,230,190,0) 70%)" }} />
);
// névoa que enche a tela (presa à câmera): k = 0 → nada, k = 1 → opaca
const Nevoa: React.FC<{ w: number; h: number; k: (t: number) => number }> = ({ w, h, k }) => {
  const NOW = useNow(), a = k(NOW);
  if (a <= 0.001) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgb(150,162,176)", opacity: clamp((a - 0.45) / 0.55) }} />
      {Array.from({ length: 10 }, (_, i) => {
        const r = w * (0.2 + 0.14 * r01(i, 3)) * (0.6 + 0.8 * a);
        const cx = w * (-0.2 + 1.4 * r01(i, 1)) + Math.sin(NOW * 0.5 + i) * w * 0.05, cy = h * (0.1 + 0.8 * r01(i, 2)) - NOW * h * 0.01;
        return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: clamp(a * 1.5),
          background: "radial-gradient(circle, rgba(190,200,212,.95) 0, rgba(160,172,186,.75) 40%, rgba(150,162,176,0) 70%)", filter: `blur(${w * 0.012}px)` }} />;
      })}
    </div>
  );
};
// camada presa à câmera (cobre a tela qualquer que seja a câmera); d tem de ficar à frente do resto e atrás da câmera
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// fumaça/neblina baixa à deriva (bancos de névoa sobre a água)
const Banco: React.FC<{ w: number; h: number; o: number }> = ({ w, h, o }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {Array.from({ length: 7 }, (_, i) => {
        const r = h * (0.35 + 0.25 * r01(i, 5));
        return <div key={i} style={{ position: "absolute", left: w * r01(i, 6) - r + NOW * w * 0.02 * (0.5 + r01(i, 7)), top: h * 0.5 - r * 0.6 + Math.sin(NOW * 0.7 + i) * h * 0.05,
          width: 2.4 * r, height: 1.2 * r, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(200,210,225,.55), rgba(180,192,210,0) 70%)", filter: `blur(${h * 0.06}px)` }} />;
      })}
    </div>
  );
};
// borrifo de onda que cruza as pedras (esconde a chegada dos três logo depois do mergulho)
const Borrifo: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0, o = clamp(p / 0.08) * (1 - lin(NOW, t0 + 0.22, t0 + 0.55));
  if (o <= 0) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      {Array.from({ length: 9 }, (_, i) => {
        const r = h * (0.25 + 0.2 * r01(i, 8)) * (0.7 + 1.2 * clamp(p / 0.4));
        return <div key={i} style={{ position: "absolute", left: w * (0.05 + 0.9 * r01(i, 9)) - r, top: h * (0.75 - 0.5 * r01(i, 10)) - r - p * h * 0.4 * r01(i, 11),
          width: 2 * r, height: 2 * r, borderRadius: "50%", background: "radial-gradient(circle, rgba(230,240,250,.95), rgba(200,215,232,.6) 45%, rgba(200,215,232,0) 70%)",
          filter: `blur(${h * 0.03}px)` }} />;
      })}
    </div>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// A · o corredor (0 → T1): abre já andando, o guarda passa com a lanterna, a data pendurada; a câmera voa corredor adentro
// e mergulha no portão do fundo, que é a cela vista de fora (com as barras e a cabeça no travesseiro).
// ---------------------------------------------------------------------------------------------------------------------
const DS_CORR = [40, 26.28, 16.67, 12.11, 6.0];
const GATE: V2 = Wp(765, 628, 39.8), GATE_HP = 128;
// move, pousa e segura: chega no guarda (corpo inteiro) e segura enquanto ele atravessa; depois mergulha
const camS1: Key[] = [K(0, [0, 0], 0, 0), K(0.45, [-15, 30], 2.2, 0, "o"), K(0.9, [-15, 30], 2.2, 0, "l"), ...mergulho(0.9, T1, [-15, 30], 2.2, GATE, 39.8, GATE_HP).slice(1)];
const G1_D = 12.0, G1_HW = 460, G1_Y = Wp(0, 792, G1_D)[1];
const g1x = (t: number) => kf(t, [[0.3, -1500], [0.75, -520], [1.5, -150]], io)[0]; // fora do quadro até 0,3 s, depois atravessa
const g1Mv = (t: number): Mv => ({ ...desl(G1_D, g1x(t), -passo(t, 0.28, 2)), rot: Math.sin(t * 9.5) * 2 });
const sCorredor: Shot = { a: 0, b: T1, fade: 0, atmos: { poeira: 14, seed: 2 },
  focus: (t) => (t < 0.9 ? G1_D : G1_D + 28 * lin(t, 0.9, T1)),
  layers: [FONTES, ...BGP("prof/cen-alcatraz-corredor", DS_CORR),
    T("12 DE JUNIO DE 1962 · 7:20", Wp(768, 268, 16.6)[0], Wp(768, 268, 16.6)[1], 16.6, 38, 0.1, SIGN, 0.45),
    portalL((w, h) => <Porta w={w} h={h} bg="cen-cela-1962" flip dentro={<>{cabecaDentro()}{rejillaDentro(796, 554)}{gradeDentro(GRADE_M)}</>} />, GATE[0], GATE[1], 39.8, GATE_HP),
    { ...Pg("guarda-anda", 0, G1_Y, G1_D, G1_HW, { life: 0 }), mv: g1Mv },
    H((w, h) => <Facho w={w} h={h} />, 0.93 * G1_HW * asp("guarda-anda") - (G1_HW * asp("guarda-anda")) / 2 + 300, G1_Y - 0.5 * G1_HW, G1_D - 0.05, 600, 260,
      { mv: (t) => ({ ...desl(G1_D - 0.05, g1x(t), -passo(t, 0.28, 2)), o: 0.85 }) })],
  cam: camS1 };

// ---------------------------------------------------------------------------------------------------------------------
// B · a cela (T1 → T3), espelhada: o guarda entra, estica o braço por entre as barras e cutuca a cabeça; IMPACTO no
// «rueda»: a cabeça cai e rola pelo chão até perto da frente, o guarda pula para trás. Macro na cabeça com os rótulos
// (cartão do FBI no canto de cima à direita de 5,6 a 9,1), o guarda espiando em primeiro plano, recuo, a grade de
// ventilação cai e a câmera mergulha pelo buraco (portal com a margem à noite). Dois planos (o impacto deixa 3% de zoom).
// ---------------------------------------------------------------------------------------------------------------------
const MAC0: V2 = [REST[0] + 85, REST[1] - 17], MAC1: V2 = [REST[0] + 105, REST[1] - 28];
const CELA_X = 533, CELA_Y = -380;
const CAM_CELA: Key[] = [
  K(T1, [0, 0], 0, 0),
  // pousa no guarda e na cabeça e segura até o impacto; enquadrado para o braço dele passar pelo vão entre duas barras
  K(2.15, [CELA_X, CELA_Y], 4.2, 0, "o"), K(4.22, [CELA_X, CELA_Y], 4.2, 0, "l"),
  K(4.5, [330, -110], 2.4, 0, "o"), K(5.3, [210, 470], 8.4, -1, "io"),
  K(5.85, MAC0, 10.0, 0, "o"), K(8.25, MAC1, 10.4, 1, "l"), K(9.0, [MAC1[0] + 12, MAC1[1] - 6], 10.55, 1, "l"),
  K(9.3, [150, 320], 4.0, 0, "io"), K(9.38, [152, 312], 4.2, 0, "l"),
  ...mergulho(9.38, T3, [152, 312], 4.2, VENT_M, VENT_D, VENT_HP).slice(1),
];
// o guarda FORA da cela (FBI: «the guard reached through the bars»): no corredor, à frente das barras e perto da câmera
// (grande, cortado nas pernas, as barras atrás dele); a mão de guarda-estende fica no cabelo da cabeça qualquer que seja a câmera
const G_D = 12.0, G_HW = 900;
const MAO_E: V2 = [0.948, 0.316];
const pesGuarda = (t: number): V2 => {
  const m = unproj(CAM_CELA, t, proj(CAM_CELA, t, CONTATO, 33.05), G_D), w = G_HW * asp("guarda-estende");
  return [m[0] - (MAO_E[0] - 0.5) * w, m[1] + (1 - MAO_E[1]) * G_HW];
};
// três cutucões («para despertar a un preso») enquanto a câmera segura
const cutuca = (t: number) => { const s = [2.14, 2.75, 3.36].find((s0) => t > s0 && t < s0 + 0.24); return s === undefined ? 0 : Math.sin(((t - s) / 0.24) * Math.PI); };
// ele entra pela esquerda só quando a câmera já está quase pousada (antes disso a cabeça dele saía pelo alto do quadro)
const P_ANDA = pesGuarda(2.08), P_SALTO = pesGuarda(HITS.rueda);
const guardaAnda: Layer = { ...Pg("guarda-anda", 0, 0, G_D, G_HW, { life: 0, from: 1.85, to: 2.08 }),
  mv: (t) => ({ ...desl(G_D, P_ANDA[0] - (1 - outC(lin(t, 1.85, 2.08))) * 900, P_ANDA[1] - passo(t, 1.85, 2.08, 14)), rot: Math.sin(t * 9.5) * 2 }) };
const guardaEstende: Layer = { ...Pg("guarda-estende", 0, 0, G_D, G_HW, { life: 0.5, from: 2.08, to: HITS.rueda }),
  mv: (t) => { const p = pesGuarda(t); return desl(G_D, p[0] + 16 * cutuca(t), p[1]); } };
// pula para trás no impacto e já sai pela esquerda (corredor afora) antes de a câmera descer até a cabeça
const susto = (t: number): V2 => {
  const u = lin(t, HITS.rueda, 4.75), sai = io(lin(t, 4.6, 4.85));
  return [P_SALTO[0] - 300 * outC(u) - 1800 * sai, P_SALTO[1] - 60 * Math.sin(Math.PI * u)];
};
const guardaSusto: Layer = { ...Pg("guarda-susto", 0, 0, G_D, G_HW, { life: 1.6, from: HITS.rueda, to: 5.0 }), mv: (t) => desl(G_D, ...susto(t)) };
// a cabeça: no travesseiro até o impacto; depois rola (pontos da pintura em profundidades que diminuem) até REST
const headA: Layer = O("cabeca", HA[0], HA[1], 33.05, HW_CAB, { to: HITS.rueda, sharp: true, mv: (t) => ({ rot: 5 * cutuca(t) * Math.sin(t * 40) }) });
const cobertor: Layer = H((w, h) => <Cobertor w={w} h={h} />, Wp(COB_C[0], COB_C[1], 33.0)[0], Wp(COB_C[0], COB_C[1], 33.0)[1], 33.0, (COB_W * PX * 33) / F, (COB_H * PX * 33) / F);
const ROLA: number[][] = [ // t, x e y da pintura (espelhada), profundidade, giro
  [HITS.rueda, 1035, 378, 33.05, 0], [4.42, 1008, 612, 31, -60], [4.52, 990, 556, 29.5, -110], [4.63, 965, 624, 28, -165],
  [4.85, 920, 690, 21.5, -255], [5.1, 860, 728, 18.9, -335], [5.3, 837, 735, D_REST, -360],
];
const headB: Layer = O("cabeca", REST[0], REST[1], D_REST, HW_CAB, { from: HITS.rueda, mv: (t) => {
  const [px, py, dp, g] = kf(t, ROLA, (p) => p);
  const c = camAt(CAM_CELA, t), w = Wp(px, py, dp), s = unproj(CAM_CELA, t, proj(CAM_CELA, t, w, dp), D_REST);
  const bal = t > 5.3 ? 7 * Math.exp(-(t - 5.3) / 0.25) * Math.sin((t - 5.3) * 22) : 0;
  return { ...desl(D_REST, s[0] - REST[0], s[1] - REST[1]), s: (D_REST - c[3]) / (dp - c[3]), rot: g + bal };
} });
// rótulos da macro (em volta da cabeça parada; nada no canto de cima à direita até 9,1)
// desenhados à frente das barras (senão uma barra corta a palavra), no ponto de tela em que estariam junto da cabeça
const RD = D_REST - 0.1, RD2 = D_BARRA - 0.15, T_LAB = 7.0, ZL = camAt(CAM_CELA, T_LAB)[3];
const KL = (RD * (RD2 - ZL)) / ((RD - ZL) * RD2);
const frente = (q: V2): V2 => unproj(CAM_CELA, T_LAB, proj(CAM_CELA, T_LAB, q, RD), RD2);
const add = (p: V2, dx: number, dy: number): V2 => frente([p[0] + dx, p[1] + dy]);
const W_CAB = HW_CAB * 1.247;
const rotulosCab: Layer[] = [
  rotulo("CEMENTO", add(REST, 380, 80), add(REST, 0.28 * W_CAB, 0.4 * HW_CAB), RD2, 62 * KL, 5.79, 9.05),
  rotulo("PINTURA", add(REST, 300, -175), add(REST, 0.18 * W_CAB, 0.05 * HW_CAB), RD2, 62 * KL, 6.27, 9.05, "#ffd84a"),
  rotulo("PELO DE VERDAD", add(REST, -60, -335), add(REST, -0.3 * W_CAB, -0.28 * HW_CAB), RD2, 62 * KL, 7.36, 9.05),
  T("…DE LA BARBERÍA", add(REST, -60, -262)[0], add(REST, -60, -262)[1], RD2, 46 * KL, 8.35, { ...LABEL, color: "#ffd84a" }, 0, 9.05),
];
const pocaCab: Layer = H((w, h) => <Poca w={w} h={h} o={1} />, REST[0], REST[1] + 40, D_REST + 0.2, 900, 520, { from: 5.2, mv: (t) => ({ o: lin(t, 5.2, 5.8) }) });
const ventOrilla: Layer = portalL((w, h) => <Porta w={w} h={h} bg="cen-orilla-noche" />, VENT_M[0], VENT_M[1], VENT_D, VENT_HP);
const celaComum = (nitida: boolean): Layer[] => [FONTES, ...cela(true, nitida), grade(GRADE_M, D_BARRA, nitida ? {} : { sharp: false }), headA, cobertor, headB, ventOrilla, rejilla(9.25, VENT_M)];
const sCela1: Shot = { a: T1, b: T2, fade: 0, hits: [HITS.rueda], focus: (t) => (t < 4.3 ? G_D + 1 : 20),
  layers: [...celaComum(true), guardaAnda, guardaEstende, guardaSusto], cam: CAM_CELA };
const sCela2: Shot = { a: T2, b: T3, fade: 0.4, focus: (t) => (t < 9.3 ? D_REST : D_REST + 21 * lin(t, 9.3, T3)),
  // o guarda já saiu pela esquerda no plano anterior
  layers: [...celaComum(false), pocaCab, ...rotulosCab], cam: CAM_CELA };

// ---------------------------------------------------------------------------------------------------------------------
// C · a margem à noite (T3 → T4): os três nas pedras, a balsa; panorâmica para a prisão («NADIE ESCAPA»); IMPACTO na
// colher gigante; giz: capas × 5 → balsa, «+50 IMPERMEABLES»; os três e a balsa somem na névoa; a névoa cobre a lente.
// Cartão do jornal (15,2–17,8): canto de cima à direita livre até 760 px da borda e 330 px do topo.
// ---------------------------------------------------------------------------------------------------------------------
// fatias da margem (prof.json dá [40, 40, 22.92, 12.86, 6]): os quatro pisam a fatia das pedras do meio (p3, d 12,86).
// A pedra da frente (p4) vai a d 9 e não 6: a 6, com a câmera avançando e olhando para baixo, ela subia até cobrir o
// Clarence inteiro (o pé dele fica 20 px acima da borda dela na pintura); a 9 ela só esconde os pés atrás da pedra.
const DS_ORILLA = [40, 40, 22.92, 12.86, 9];
const D_P = 12.8, HW_PE = (372 * 12.8) / 9.6;
const pe = (px: number, py: number): V2 => Wp(px, py, D_P);
const CLA = pe(478, 697), JOH = pe(705, 752), BAL = pe(830, 792), FRA = pe(930, 800);
const PRISAO: V2 = [-450, -470]; // alto o bastante para as cabeças dos três saírem por baixo (não ficam na faixa da legenda)
const CAM_ORILLA: Key[] = [
  K(T3, [0, 0], 0, 0),
  K(10.55, [-80, 200], 3.0, 0, "o"), K(11.7, [40, 185], 3.5, 1, "l"), K(12.65, [20, 170], 3.3, 0, "l"),
  K(13.55, PRISAO, 5.2, -2, "io"), K(14.78, [PRISAO[0] + 30, PRISAO[1] + 15], 5.4, -1, "l"),
  K(15.0, [-60, 160], 3.2, 0, "o"), K(16.15, [-30, 150], 3.4, 1, "l"),
  K(16.75, [30, 70], 1.3, 0, "io"), K(17.8, [50, 60], 1.5, 0, "l"),
  K(18.9, [200, 10], 2.2, 0, "io"), K(19.8, [230, 0], 2.4, 0, "l"),
];
// os três e a balsa deslizam água adentro e apagam (17,95 → 18,9)
const somem = (t: number) => { const u = io(lin(t, 17.95, 18.9)); return { x: 560 * u, y: -147 * u, s: 1 - 0.45 * u, o: 1 - u }; };
const mvSome = (d: number, extra?: (t: number) => Mv) => (t: number): Mv => {
  const m = somem(t), e = extra?.(t) ?? {};
  return { ...desl(d, m.x + ((e.dx ?? 0) * d) / F, m.y + ((e.dy ?? 0) * d) / F), s: m.s * (e.s ?? 1), o: m.o * chega(t), rot: e.rot };
};
const bomba = (t: number) => 1 + 0.05 * Math.max(0, Math.sin(t * 9)); // John enchendo com a sanfona
const Seta: React.FC<{ w: number; h: number; p: number }> = ({ w, h, p }) => (
  <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
    <path d={`M ${w * 0.04} ${h / 2} L ${w * 0.04 + w * 0.82 * p} ${h / 2}`} stroke="rgba(250,248,240,.92)" strokeWidth={h * 0.12} strokeLinecap="round" fill="none" />
    {p >= 1 ? <path d={`M ${w * 0.7} ${h * 0.18} L ${w * 0.9} ${h / 2} L ${w * 0.7} ${h * 0.82}`} stroke="rgba(250,248,240,.92)" strokeWidth={h * 0.12} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null}
  </svg>
);
// o mecanismo a giz, em px de tela com a câmera em [30, 70, 1,3] (camada em d 6, mundo calculado na hora)
const D_GZ = 6;
const camGz = (sx: number, sy: number): V2 => unproj(CAM_ORILLA, 16.75, [sx, sy], D_GZ);
const gizCapas: Layer[] = [0, 1, 2, 3, 4].map((i) => {
  const p = camGz(320 + i * 90, 300), a = 16.3 + i * 0.09;
  return O("impermeavel", p[0], p[1], D_GZ, (175 * (D_GZ - 1.3)) / F, { from: a, to: 17.75, sharp: true,
    mv: (t) => ({ s: pop(t, a, 0.18), rot: -6 + i * 3, o: 1 - lin(t, 17.55, 17.75) }) });
});
const gizSeta: Layer = (() => { const p = camGz(860, 300); return H((w, h) => <Vivo f={(NOW) => <Seta w={w} h={h} p={lin(NOW, 16.78, 16.95)} />} />,
  p[0], p[1], D_GZ, (150 * (D_GZ - 1.3)) / F, (70 * (D_GZ - 1.3)) / F, { from: 16.78, to: 17.75 }); })();
const gizBalsa: Layer = (() => { const p = camGz(1040, 300); return O("balsa", p[0], p[1], D_GZ, (130 * (D_GZ - 1.3)) / F, { from: 16.95, to: 17.75, sharp: true,
  mv: (t) => ({ s: pop(t, 16.95), o: 1 - lin(t, 17.55, 17.75) }) }); })();
const gizTexto: Layer = (() => { const p = camGz(690, 420); return T("+50 IMPERMEABLES", p[0], p[1], D_GZ, ((54 * (D_GZ - 1.3)) / D_GZ), 17.0, { ...CHALK, fontFamily: "Baloo" }, 0.35, 17.75); })();
// a colher gigante entra voando e, no impacto de «cucharas», enche o quadro na diagonal, sozinha sobre um fundo escuro;
// o fundo some em 15,5–15,75 e a colher sai pela esquerda (16,0–16,35)
const D_COL = 5.2, Z_COL = camAt(CAM_ORILLA, HITS.cucharas)[3];
const COL_P: V2 = unproj(CAM_ORILLA, HITS.cucharas, [960, 470], D_COL);
const colher: Layer = O("colher", COL_P[0], COL_P[1], D_COL, (1250 * (D_COL - Z_COL)) / F, { from: 14.86, to: 16.35, sharp: true,
  mv: (t) => { const e = outC(lin(t, 14.86, HITS.cucharas)), sai = io(lin(t, 16.0, 16.35));
    return { dx: (1 - e) * 1400 - sai * 2600, dy: (1 - e) * 700 + sai * 500, rot: -22 + (1 - e) * 60 + Math.sin(t * 2) * 2, s: 0.75 + 0.25 * e }; } });
const colherTxt: Layer = (() => { const p = unproj(CAM_ORILLA, HITS.cucharas, [690, 730], D_COL - 0.05);
  return T("CUCHARA", p[0], p[1], D_COL - 0.05, (110 * (D_COL - 0.05 - Z_COL)) / (D_COL - 0.05), 15.05, YELLOW, 0, 16.0); })();
const FundoSoco: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 14.86, 14.95) * (1 - lin(NOW, 15.5, 15.75));
  if (o <= 0) return null;
  return <div style={{ width: w, height: h, opacity: o, background: "radial-gradient(ellipse at 50% 45%, #33496a 0%, #16233a 45%, #070b14 80%)" }} />;
};
const nadie: Layer = (() => { const p = unproj(CAM_ORILLA, 14.2, [1130, 450], 9.9); return T("NADIE ESCAPA", p[0], p[1], 9.9, (70 * (9.9 - 4.6)) / 9.9, 13.7,
  { color: "#c81e1e", border: "9px solid #c81e1e", borderRadius: 16, padding: "0 22px", transform: "rotate(-8deg)", background: "rgba(255,255,255,.88)", display: "inline-block" }, 0, 15.0); })();
const NOCHE_P: V2 = unproj(CAM_ORILLA, 11.0, [960, 165], 9.95);
const noche: Layer = T("LA NOCHE ANTERIOR", NOCHE_P[0], NOCHE_P[1], 9.95, 46, 10.12, SIGN, 0.4, 12.2);
// os três surgem por trás do borrifo de uma onda (no portal a margem está vazia)
const chega = (t: number) => clamp((t - 10.12) / 0.12);
const sOrilla: Shot = { a: T3, b: T4, fade: 0, hits: [HITS.cucharas], focus: (t) => (t < 14.95 ? D_P : t < 16.3 ? D_COL : D_P),
  layers: [FONTES, ...BGP("prof/cen-orilla-noche", DS_ORILLA), noche, nadie, hud(CAM_ORILLA, D_COL + 0.1, (w, h) => <FundoSoco w={w} h={h} />, { from: 14.86, to: 15.8 }),
    { ...Pg("clarence-olha", CLA[0], CLA[1], D_P, 0.66 * HW_PE), mv: mvSome(D_P) },
    { ...Pg("john-balsa", JOH[0], JOH[1], D_P, 0.72 * HW_PE, { life: 0.6 }), mv: mvSome(D_P, (t) => ({ s: bomba(t) })) },
    { ...O("balsa", BAL[0], BAL[1] - 93, D_P - 0.05, 200, { shadow: false }), mv: mvSome(D_P - 0.05, (t) => ({ s: 0.9 + 0.1 * clamp((t - 10.2) / 6) })) },
    { ...Pg("frank-remo", FRA[0], FRA[1], D_P, HW_PE), mv: mvSome(D_P) },
    H((w, h) => <Banco w={w} h={h} o={1} />, 350, 120, 11, 2600, 380, { mv: (t) => ({ o: lin(t, 17.4, 18.6), dx: (t - 17.4) * 40 }) }),
    H((w, h) => <Borrifo w={w} h={h} t0={T3 + 0.02} />, (CLA[0] + FRA[0]) / 2, CLA[1] - 160, D_P - 0.3, 1100, 420, { from: T3 + 0.02, to: T3 + 0.6 }),
    colher, colherTxt, ...gizCapas, gizSeta, gizBalsa, gizTexto,
    hud(CAM_ORILLA, 3.0, (w, h) => <Nevoa w={w} h={h} k={(t) => io(lin(t, 19.18, 19.38))} />, { from: 19.15 })],
  cam: CAM_ORILLA };

// ---------------------------------------------------------------------------------------------------------------------
// D · o FBI (T4 → T6): a névoa abre sobre o mapa da baía; recua até o agente que segura a pasta «ALCATRAZ · 1962» e a
// carimba no «ahogaron» (IMPACTO; cartão do jornal 19,6–21,25 no canto de cima à direita: tudo do centro para a esquerda).
// Dividido no fim do impacto; a câmera mergulha na pasta até ela encher o quadro.
// ---------------------------------------------------------------------------------------------------------------------
const AG_D = 9.45, AG_HW = 680, AG = "c0-fbi-pasta";
const AG_P: V2 = Wp(905, 772, AG_D);
const agPt = (fx: number, fy: number): V2 => pt(AG, AG_P[0], fx, fy, AG_HW, AG_P[1]);
const AG_W = AG_HW * 567 / 1382;
const PASTA_C: V2 = agPt(0.608, 0.457), PASTA_W = 0.53 * AG_W, PASTA_H = 0.285 * AG_HW, PASTA_D = 9.43;
// a pasta em HTML (nítida até encher a tela): papel manilha, aba, etiqueta datilografada, carimbo de duas linhas
const Pasta: React.FC<{ w: number; h: number; selo: number; velha?: number }> = ({ w, h, selo, velha = 0 }) => {
  const NOW = useNow(), k = 1 + 1.3 * (1 - outC((NOW - selo) / 0.12)), so = clamp((NOW - selo) / 0.04);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w * 0.62, top: -h * 0.035, width: w * 0.3, height: h * 0.07, background: "#c9a36a", borderRadius: `${w * 0.03}px ${w * 0.03}px 0 0` }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, #e2c48c, #d6b47a 55%, #c9a56a)", borderRadius: w * 0.02,
        boxShadow: `0 ${h * 0.012}px ${h * 0.03}px rgba(0,0,0,.45), inset 0 0 ${w * 0.05}px rgba(120,80,30,.35)` }} />
      <div style={{ position: "absolute", left: w * 0.17, top: h * 0.1, width: w * 0.66, height: h * 0.13, background: "#f4efe2", border: `${w * 0.006}px solid #9b8a6a`,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, color: "#2a2620" }}>
        <div style={{ fontSize: w * 0.05, letterSpacing: w * 0.004 }}>FBI · SAN FRANCISCO</div>
        <div style={{ fontSize: w * 0.085, letterSpacing: w * 0.006 }}>ALCATRAZ · 1962</div>
      </div>
      {NOW >= selo ? (
        // carimbo mais alto na pasta: no mergulho em tela cheia ele fica acima da faixa da legenda
        <div style={{ position: "absolute", left: w * 0.06, top: h * 0.29, width: w * 0.88, height: h * 0.34, display: "flex", alignItems: "center", justifyContent: "center",
          transform: `rotate(-9deg) scale(${k})`, opacity: so, mixBlendMode: "multiply" }}>
          <div style={{ border: `${w * 0.022}px solid #c81e1e`, borderRadius: w * 0.04, padding: `${w * 0.01}px ${w * 0.05}px`, color: "#c81e1e", fontFamily: "Baloo",
            fontSize: w * 0.108, lineHeight: 1.0, textAlign: "center", letterSpacing: w * 0.006 }}>PRESUNTOS<br />AHOGADOS</div>
        </div>) : null}
      {velha > 0 ? <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.02, opacity: velha, mixBlendMode: "multiply",
        background: "radial-gradient(ellipse at 30% 25%, rgba(255,255,255,0) 30%, rgba(150,110,60,.55) 100%), repeating-linear-gradient(80deg, rgba(120,90,50,.12) 0 2px, rgba(0,0,0,0) 2px 9px)" }} /> : null}
    </div>
  );
};
const rotPasta = (t: number) => -4 * (1 - io(lin(t, 21.0, 21.45)));
const pastaFbi: Layer = H((w, h) => <Pasta w={w} h={h} selo={HITS.ahogaron} />, PASTA_C[0], PASTA_C[1], PASTA_D, PASTA_W, PASTA_H, { mv: (t) => ({ rot: rotPasta(t) }) });
// a mão esquerda dele segura a borda da pasta; o carimbo (com a mão direita) sobe e desce na palavra
const Mao: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #5a3a2a, #2a1810 70%)", border: `${w * 0.06}px solid #1a0e08` }} />;
const MAO_ESQ = agPt(0.864, 0.467), MAO_R = 0.075 * AG_W;
const maoEsq: Layer = H((w, h) => <Mao w={w} h={h} />, MAO_ESQ[0], MAO_ESQ[1], PASTA_D - 0.01, 2 * MAO_R, 2 * MAO_R, { to: 21.45 });
const CARIMBO_ALVO: V2 = [PASTA_C[0] - 0.05 * PASTA_W, PASTA_C[1] - 0.11 * PASTA_H]; // acompanha a marca (0,13 da pasta acima)
// o carimbo espera erguido ao lado do rosto (nunca na frente dele), desce em arco no «ahogaron» e sai pelo alto à esquerda
const carimboY = (t: number) => (t < 20.24 ? -110 + 18 * Math.sin(t * 6) : t < HITS.ahogaron ? -110 + 110 * Math.pow(lin(t, 20.24, HITS.ahogaron), 2) : -380 * outC(lin(t, 20.55, 20.9)));
const carimboX = (t: number) => (t < 20.24 ? -95 : t < HITS.ahogaron ? -95 * (1 - lin(t, 20.24, HITS.ahogaron)) : -110 * outC(lin(t, 20.55, 20.9)));
const carimbo: Layer = O("carimbo", CARIMBO_ALVO[0], CARIMBO_ALVO[1] - 0.16 * PASTA_H, PASTA_D - 0.02, 0.27 * PASTA_H, { to: 20.95, sharp: true,
  mv: (t) => ({ ...desl(PASTA_D - 0.02, carimboX(t), carimboY(t)), rot: -6 }) });
const maoCarimbo: Layer = H((w, h) => <Mao w={w} h={h} />, CARIMBO_ALVO[0], CARIMBO_ALVO[1] - 0.29 * PASTA_H, PASTA_D - 0.03, 2 * MAO_R, 2 * MAO_R,
  { to: 20.95, mv: (t) => desl(PASTA_D - 0.03, carimboX(t), carimboY(t)) });
const MAPA: V2 = Wp(880, 200, 10);
const CAM_FBI: Key[] = [
  K(T4 - 0.2, MAPA, 5.6, 0), K(19.6, [MAPA[0] - 5, MAPA[1] + 5], 5.5, 0, "l"),
  K(20.15, [150, -150], 2.7, 0, "io"), K(HITS.ahogaron, [PASTA_C[0] - 20, PASTA_C[1] - 70], 3.6, 0, "o"),
  K(20.95, [PASTA_C[0] - 15, PASTA_C[1] - 60], 3.8, 0, "l"),
  ...mergulho(20.95, T6, [PASTA_C[0] - 15, PASTA_C[1] - 60], 3.8, PASTA_C, PASTA_D, 1400 * (1 - (PASTA_D - (PASTA_W * F) / 2150) / PASTA_D)).slice(1),
];
const fbiLayers: Layer[] = [FONTES, BG("cen-fbi-1962"),
  { ...Pg(AG, AG_P[0], AG_P[1], AG_D, AG_HW, { life: 0.4 }), mv: (t) => desl(AG_D, 0, t > 20.2 && t < 20.6 ? 6 * Math.sin(lin(t, 20.2, 20.6) * Math.PI) : 0) },
  pastaFbi, maoEsq, carimbo, maoCarimbo];
const sFbi1: Shot = { a: T4, b: T5, fade: 0.3, hits: [HITS.ahogaron], focus: (t) => (t < 19.9 ? 10 : AG_D),
  layers: [...fbiLayers, hud(CAM_FBI, 6.5, (w, h) => <Nevoa w={w} h={h} k={(t) => 1 - io(lin(t, 19.4, 19.62))} />, { to: 19.65 })], cam: CAM_FBI };
const sFbi2: Shot = { a: T5, b: T6, fade: 0.4, focus: AG_D, layers: fbiLayers, cam: CAM_FBI };

// ---------------------------------------------------------------------------------------------------------------------
// E · a polícia de San Francisco, 2013 (T6 → T8): a mesma pasta, agora velha e presa no quadro de cortiça; a câmera recua
// («51 AÑOS DESPUÉS · 2013»), o envelope cai na mesa, o policial entra lendo; mergulho na carta: as linhas se escrevem na
// palavra, fotos vivas presas com clipe; IMPACTO no «John»; recua para o rosto; «?» contra a luz; «1» e «2»; mergulho no 1.
// Cartões 26,4–29,3 e 30,9–33,5 no canto de cima à direita: as linhas ficam à esquerda de 1480 px ou abaixo de 520 px.
// ---------------------------------------------------------------------------------------------------------------------
const P7_D = 9.98, P7_W = 120;                  // presa no quadro de cortiça (parede do fundo)
const P7_C: V2 = Wp(520, 234, P7_D);
const CAM6_FIM = camAt(CAM_FBI, T6);
// a pasta tem o mesmo tamanho na tela dos dois lados do corte: P7_W·F/(P7_D − z7) = PASTA_W·F/(PASTA_D − z6)
const Z7 = P7_D - (P7_W * (PASTA_D - CAM6_FIM[3])) / PASTA_W;
const pasta2013: Layer = H((w, h) => <Vivo f={(NOW) => <Pasta w={w} h={h} selo={HITS.ahogaron} velha={lin(NOW, 22.0, 22.8)} />} />, P7_C[0], P7_C[1], P7_D, P7_W, (P7_W * PASTA_H) / PASTA_W);
const Tacha: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff6a5a, #b01010)", boxShadow: "0 2px 3px rgba(0,0,0,.5)" }} />;
const tacha: Layer = H((w, h) => <Tacha w={w} h={h} />, P7_C[0], P7_C[1] - 0.44 * (P7_W * PASTA_H) / PASTA_W, P7_D - 0.01, 10, 10, { from: 21.9 });
// o envelope que cai na mesa (22,88) e escorrega até parar
const Envelope: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(170deg, #fbf8f0, #e9e2d0)", boxShadow: `0 ${h * 0.06}px ${h * 0.12}px rgba(0,0,0,.45)`, borderRadius: h * 0.03, overflow: "hidden" }}>
    <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}><path d="M0 0 L50 34 L100 0" fill="none" stroke="#b9ae96" strokeWidth={1.4} /></svg>
    <div style={{ position: "absolute", right: w * 0.05, top: h * 0.08, width: w * 0.14, height: h * 0.26, background: "repeating-linear-gradient(45deg, #b8322a 0 3px, #f3efe4 3px 6px)", border: "1px solid #9a7a5a" }} />
    <div style={{ position: "absolute", left: w * 0.3, top: h * 0.55, width: w * 0.45, height: h * 0.05, background: "#4a5a7a", opacity: 0.6 }} />
    <div style={{ position: "absolute", left: w * 0.3, top: h * 0.68, width: w * 0.35, height: h * 0.05, background: "#4a5a7a", opacity: 0.6 }} />
  </div>
);
const ENV_P: V2 = Wp(470, 532, 9.7);
const envelope: Layer = H((w, h) => <Envelope w={w} h={h} />, ENV_P[0], ENV_P[1], 9.7, 120, 66, { from: 22.7,
  mv: (t) => { const c = outC(lin(t, 22.75, 23.08)), sl = outC(lin(t, 23.08, 23.7)); return { dx: -60 * (1 - c) - 50 + 50 * sl, dy: -700 * (1 - c), rot: 40 * (1 - c) - 8 + 6 * sl }; } });
// (35, −323) em d 9,95 ≈ ponto de tela (1150, 200) com a câmera de 23,2 s (já recuada da pasta)
const anos: Layer = T("51 AÑOS DESPUÉS · 2013", 35, -323, 9.95, 40, 22.45, SIGN, 0.45, 24.8);
// o policial (2013): entra pela direita lendo, vira, e a folha nas mãos dele é a carta (camada HTML por cima da pintada)
const M_D = 9.0, M_HW = 630;
const M_P: V2 = Wp(760, 880, M_D);
const mPt = (src: string, fx: number, fy: number): V2 => pt(src, M_P[0], fx, fy, M_HW, M_P[1]);
const mAnda = (t: number) => desl(M_D, (1 - outC(lin(t, 23.15, 24.15))) * 980, -passo(t, 23.15, 24.15, 12));
const marshal: Layer[] = [
  { ...Pg("marshal-le", M_P[0], M_P[1], M_D, M_HW, { flip: true, from: 23.1, to: 24.15, life: 0 }), mv: mAnda },
  Pg("marshal-le", M_P[0], M_P[1], M_D, M_HW, { from: 24.15, to: 37.95, life: 0.25 }),
  Pg("c0-marshal-contraluz", M_P[0], M_P[1], M_D, M_HW, { from: 37.95, to: 41.65, life: 0.7 }),
  Pg("c0-marshal-dois", M_P[0], M_P[1], M_D, M_HW, { from: 41.65, life: 0.7 }),
];
// a carta: página de 1000 × 1300 unidades, desenhada nítida; texto original em inglês (a legenda dá o espanhol)
const PG_W = 1000, PG_H = 1300;
const SHEET_D = 8.95, SHEET_W = 128; // largura da folha em px com a câmera em z = 0
const SHEET_C: V2 = (() => { const p = mPt("marshal-le", 0.785, 0.32); return p; })();
const SW = (SHEET_W * SHEET_D) / F, SH = (SW * PG_H) / PG_W;     // tamanho da folha em mundo
const pag = (u: number, v: number): V2 => [SHEET_C[0] + (u / PG_W - 0.5) * SW, SHEET_C[1] + (v / PG_H - 0.5) * SH];
const VIS = 980;                                                    // unidades da página na largura do quadro
const CZ_PAG = SHEET_D - ((SHEET_W / PG_W) * SHEET_D * VIS) / 1920;
const HP_PAG = 1400 * (1 - CZ_PAG / SHEET_D);
type Linha = { txt: string; v: number; t0: number; dur: number };
const LINHAS: Linha[] = [
  { txt: "My name is John Anglin.", v: 205, t0: 25.77, dur: 1.15 },
  { txt: "I escape from Alcatraz", v: 335, t0: 27.33, dur: 1.0 },
  { txt: "in June 1962...", v: 425, t0: 28.38, dur: 1.4 },
  { txt: "I'm 83 years old", v: 565, t0: 30.73, dur: 1.0 },
  { txt: "and in bad shape.", v: 655, t0: 31.82, dur: 0.75 },
  { txt: "I have cancer.", v: 745, t0: 32.34, dur: 0.95 },
  { txt: "Yes we all made it", v: 885, t0: 33.65, dur: 1.4 },
  { txt: "that night but barely!", v: 975, t0: 35.17, dur: 1.9 },
];
const U_TXT = 275, FS_TXT = 54;
// foto viva presa com clipe: a margem à noite com quem estava lá (os bonecos respiram e se mexem)
type FotoFig = { src: string; x: number; y: number; h: number; flip?: boolean; k: number };
const Foto: React.FC<{ w: number; h: number; from: number; figs: FotoFig[]; rot: number }> = ({ w, h, from, figs, rot }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.3);
  if (NOW < from) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${rot}deg) scale(${k})` }}>
      <div style={{ position: "absolute", inset: -w * 0.05, bottom: -w * 0.13, background: "#f6f1e4", boxShadow: "0 6px 14px rgba(0,0,0,.35)" }} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#0b1426" }}>
        <Img src={staticFile(`${DIR}cen-orilla-noche.jpg`)} maxRetries={10} style={{ position: "absolute", left: -w * 0.3, top: -h * 0.41, width: w * 1.6, height: (w * 1.6) / 1.5 }} />
        {figs.map((f, i) => {
          const s = f.k ? 1 + 0.04 * Math.max(0, Math.sin(NOW * 8 + i)) : 1, bob = Math.sin(NOW * 2.6 + i * 1.7) * h * 0.01;
          return <Img key={i} src={staticFile(`${DIR}${f.src}.png`)} maxRetries={10} style={{ position: "absolute", left: f.x * w, top: f.y * h - f.h * h + bob, height: f.h * h,
            transform: `${f.flip ? "scaleX(-1) " : ""}scale(${s}) rotate(${Math.sin(NOW * 2.6 + i) * 1.5}deg)`, transformOrigin: "50% 100%" }} />;
        })}
      </div>
      <svg viewBox="0 0 30 80" style={{ position: "absolute", left: w * 0.12, top: -h * 0.16, width: w * 0.1, height: h * 0.4, overflow: "visible" }}>
        <path d="M8 70 L8 14 A7 7 0 0 1 22 14 L22 62 A4 4 0 0 1 14 62 L14 20" fill="none" stroke="#9aa4ad" strokeWidth={3.2} strokeLinecap="round" />
      </svg>
    </div>
  );
};
const Carta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const s = w / PG_W;
  const marca = clamp((NOW - HITS.john) / 0.25);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: PG_W, height: PG_H, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(175deg, #fbf9f1, #f1ecdd)", boxShadow: "0 4px 20px rgba(0,0,0,.4)" }} />
        <div style={{ position: "absolute", left: 255, top: 0, width: 3, height: PG_H, background: "rgba(220,90,90,.5)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 48, textAlign: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 23,
          letterSpacing: 2, color: "#5d5448" }}>FRAGMENTOS DE LA CARTA · recibida en 2013</div>
        {/* «John Anglin» marcado no impacto */}
        <div style={{ position: "absolute", left: U_TXT + 222, top: 175, width: 230 * marca, height: 40, background: "rgba(255,214,60,.55)", borderRadius: 6 }} />
        {LINHAS.map((L, i) => {
          const p = clamp((NOW - L.t0) / L.dur);
          if (p <= 0) return null;
          return <div key={i} style={{ position: "absolute", left: U_TXT, top: L.v - 46, fontFamily: "Caveat", fontWeight: 700, fontSize: FS_TXT, lineHeight: 1,
            color: "#1d2a5c", whiteSpace: "nowrap", paddingRight: 24, clipPath: `inset(-20% ${(1 - p) * 100}% -20% 0)`, transform: `rotate(${-0.6 + (i % 3) * 0.4}deg)` }}>{L.txt}</div>;
        })}
        {/* sem assinatura: o texto integral nunca foi publicado, só os trechos (FATOS 4c) */}
        <div style={{ position: "absolute", left: 22, top: 430, width: 230, height: 165 }}>
          <Foto w={230} h={165} from={27.33} rot={-4} figs={[{ src: "john-balsa", x: 0.32, y: 0.95, h: 0.78, k: 1 }]} />
        </div>
        <div style={{ position: "absolute", left: 22, top: 815, width: 230, height: 165 }}>
          <Foto w={230} h={165} from={34.21} rot={3} figs={[{ src: "clarence-olha", x: 0.02, y: 0.95, h: 0.6, k: 0 }, { src: "john-balsa", x: 0.33, y: 0.97, h: 0.62, k: 1 },
            { src: "frank-remo", x: 0.66, y: 0.97, h: 0.82, k: 0 }]} />
        </div>
      </div>
    </div>
  );
};
const carta: Layer = H((w, h) => <Carta w={w} h={h} />, SHEET_C[0], SHEET_C[1], SHEET_D, SW, SH, { from: 24.15, to: 37.95 });
// as mãos dele segurando a folha (bolinhas escuras, como no desenho)
const MH = 0.075 * M_HW * (543 / 1369) * 1.7;
const maosCarta: Layer[] = [pag(15, 1215), pag(985, 560)].map((p) => H((w, h) => <Mao w={w} h={h} />, p[0], p[1], SHEET_D - 0.01, MH, MH, { from: 24.15, to: 37.95,
  mv: (t) => ({ o: t < 30 ? 1 - lin(t, 25.15, 25.4) : lin(t, 36.35, 36.6) }) })); // somem enquanto a câmera está dentro da folha
// «?» sobre a carta levantada contra a luz; a luz do teto atrás
const CL_LETTER = mPt("c0-marshal-contraluz", 0.7, 0.08);
const luzTeto: Layer = H((w, h) => <Poca w={w} h={h} o={1} />, CL_LETTER[0] + 20, CL_LETTER[1] - 60, M_D + 0.3, 520, 420, { from: 37.95, to: 41.7, mv: (t) => ({ o: lin(t, 37.95, 38.4) }) });
const interroga: Layer = T("?", CL_LETTER[0], CL_LETTER[1] - 120, M_D - 0.1, 170, 39.23, YELLOW, 0, 41.6);
// os dois cartões de giz (portais): 1 = a cela por dentro, 2 = a baía à noite
const CARD_D = 8.8, CARD_HP = 170;
const T_CARTAO = 43.09; // começo do mergulho no cartão 1 (na voz do filme: 43,6 s, depois de «imposibles»)
const CARD1: V2 = Wp(1000, 400, CARD_D), CARD2: V2 = Wp(1250, 400, CARD_D);
const Moldura: React.FC<{ w: number; h: number; from: number; children: React.ReactNode }> = ({ w, h, from, children }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.3);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <div style={{ position: "absolute", inset: -h * 0.07, border: `${h * 0.03}px solid rgba(250,248,240,.88)`, borderRadius: h * 0.05, boxShadow: "0 0 8px rgba(255,255,255,.35)" }} />
      {children}
    </div>
  );
};
const cartao = (n: string, c: V2, from: number, node: (w: number, h: number) => React.ReactNode): Layer[] => [
  portalL((w, h) => <Moldura w={w} h={h} from={from}>{node(w, h)}</Moldura>, c[0], c[1], CARD_D, CARD_HP, { from }),
  { ...T(n, c[0], c[1] - ((CARD_HP * 0.95) * CARD_D) / F, CARD_D - 0.02, 120, from + 0.05, { ...CHALK, fontFamily: "Baloo" }, 0), mv: (t: number) => ({ o: 1 - lin(t, T_CARTAO + 0.02, T_CARTAO + 0.17) }) },
];
const cartoes: Layer[] = [
  ...cartao("1", CARD1, 41.65, (w, h) => <Porta w={w} h={h} bg="cen-cela-1962" flip dentro={rejillaDentro(796, 554)} />),
  ...cartao("2", CARD2, 41.9, (w, h) => <Porta w={w} h={h} bg="cen-alcatraz-ilha" filtro={TONE_NOITE} />),
];
const M_FACE = mPt("marshal-le", 0.414, 0.162), CL_FACE = mPt("c0-marshal-contraluz", 0.3, 0.2);
// chega em t0 com a curva dada e fica travada no mesmo enquadramento até t1
const segura = (t0: number, t1: number, p: V2, z: number, r: number, e: Key[5]): Key[] => [K(t0, p, z, r, e), K(t1, p, z, r, "l")];
const CAM_2013_BG: Key[] = [
  // recuo da pasta mais longo (1,2 s), com o foco acompanhando; segura a sala enquanto o policial entra e pousa nele
  K(T6, P7_C, Z7, 0), K(23.0, [-108, -30], 0.7, 0, "io"), K(23.6, [-108, -30], 0.7, 0, "l"),
  K(24.4, [20, 0], 2.4, 0, "io"), K(24.95, [20, 0], 2.4, 0, "l"),
  ...mergulho(24.95, 25.6, [20, 0], 2.4, pag(500, 190), SHEET_D, HP_PAG).slice(1),
  K(26.2, pag(505, 193), CZ_PAG + 0.005, 0, "l"), K(26.4, pag(470, 200), CZ_PAG + 0.03, 0, "o"), K(27.15, pag(482, 204), CZ_PAG + 0.035, 0, "l"),
  K(27.6, pag(500, 338), CZ_PAG, 0, "io"), K(30.35, pag(506, 362), CZ_PAG + 0.02, 0, "l"),
  K(30.9, pag(500, 612), CZ_PAG, 0, "io"), K(33.4, pag(506, 640), CZ_PAG + 0.02, 0, "l"),
  K(33.9, pag(500, 902), CZ_PAG, 0, "io"), K(36.05, pag(506, 930), CZ_PAG + 0.02, 0, "l"),
  // move, pousa e segura: quatro poses do policial, cada uma travada enquanto ele atua (chaves iguais no início e no fim)
  ...segura(36.95, 37.9, [(M_FACE[0] + SHEET_C[0]) / 2, (M_FACE[1] + SHEET_C[1]) / 2 - 5], 4.4, 0, "io"),
  ...segura(38.4, 39.55, [(CL_FACE[0] + CL_LETTER[0]) / 2, (CL_FACE[1] + CL_LETTER[1]) / 2 - 10], 3.4, 0, "o"),
  ...segura(40.25, 41.3, [CL_FACE[0] * 0.6 + CL_LETTER[0] * 0.4, CL_FACE[1] * 0.5 + CL_LETTER[1] * 0.5 - 8], 4.0, 1, "io"),
  // os dois cartões seguram «dos cosas que parecen imposibles» (1,5 s) e o mergulho no 1 fica para o fim da frase
  ...segura(41.9, T_CARTAO, [268, -60], 2.2, 0, "io"),
  ...mergulho(T_CARTAO, T8, [268, -60], 2.2, CARD1, CARD_D, CARD_HP).slice(1),
];
// Delegacia fatiada (prof.json: [40, 31.24, 14.73, 7.58, 6]). Tudo acima foi medido com a pintura inteira a d 10; aqui o
// conjunto (camadas e câmera) é reescalado por igual para o policial pisar o chão da fatia p3 (7,58): numa escala uniforme
// a projeção não muda, só a profundidade relativa às fatias. A pasta vai para o quadro de cortiça (p0, d 40) e a primeira
// chave da câmera escala junto com ela, para o corte casado com a pasta do FBI continuar do mesmo tamanho.
const DS_POL = [40, 31.24, 14.73, 7.58, 6];
const KD = 7.55 / M_D, FOLDER_D = 39.98, KF = FOLDER_D / P7_D, ENV_D = 7.5;
const escala = (k: number) => (c: Key): Key => [c[0], c[1] * k, c[2] * k, c[3] * k, c[4], c[5]];
const CAM_2013: Key[] = [escala(KF)(CAM_2013_BG[0]), ...CAM_2013_BG.slice(1).map(escala(KD))];
// p3 e p4 (chão, mesa) ficam a meio palmo da folha: enquanto a folha enche o quadro (25,6 → 36,05) elas não são desenhadas
const fatias13 = BGP("prof/cen-policia-2013", DS_POL).flatMap((L, i) => (i < 3 ? [L] : [{ ...L, to: 25.6 }, { ...L, from: 36.05 }]));
const layers2013: Layer[] = [FONTES, ...fatias13, { ...pasta2013, d: FOLDER_D }, { ...tacha, d: FOLDER_D - 0.01 }, { ...envelope, d: ENV_D },
  ...[anos, ...marshal, carta, ...maosCarta, luzTeto, interroga, ...cartoes].map((L) => ({ ...L, d: L.d * KD }))];
const foco13 = (t: number) => (t < 22.0 ? FOLDER_D : t < 22.9 ? FOLDER_D + (M_D * KD - FOLDER_D) * io(lin(t, 22.0, 22.9)) : t < 24.9 ? M_D * KD : t < 41.8 ? SHEET_D * KD : CARD_D * KD);
const sPolicia1: Shot = { a: T6, b: T7, fade: 0, hits: [HITS.john], focus: foco13, layers: layers2013, cam: CAM_2013 };
const sPolicia2: Shot = { a: T7, b: T8, fade: 0.4, focus: foco13, layers: layers2013, cam: CAM_2013 };

// ---------------------------------------------------------------------------------------------------------------------
// F · a cela por dentro (T8 → T9): Frank chega deslizando de joelhos e raspa a parede em volta da grade com a colher,
// migalhas caem; giz «1»; a grade cai e a câmera mergulha no buraco (portal: a baía à noite).
// ---------------------------------------------------------------------------------------------------------------------
const FR_D = 33.0, FR_HW = 1442, FR = "c0-frank-raspa";
const FR_TIP: V2 = Wp(737, 527, FR_D);
const FR_P: V2 = [FR_TIP[0] - (0.955 - 0.5) * FR_HW * asp(FR), FR_TIP[1] + (1 - 0.61) * FR_HW];
const raspa = (t: number) => (t > 44.05 && t < 46.0 ? Math.sin(t * 38) * 9 : 0);
const frank: Layer = { ...Pg(FR, FR_P[0], FR_P[1], FR_D, FR_HW, { life: 0.3, from: T8 + 0.02 }),
  mv: (t) => desl(FR_D, -(1 - outC(lin(t, T8, 44.05))) * 3600 + raspa(t), -Math.abs(raspa(t)) * 0.4) };
// migalhas de concreto caindo da ponta da colher
const Migalhas: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 26 }, (_, i) => {
        const t0 = a + i * 0.075; if (NOW < t0 || t0 > b) return null;
        const u = NOW - t0; if (u > 0.9) return null;
        const x = w * (0.45 + 0.25 * (r01(i, 3) - 0.5)) + u * w * 0.08 * (r01(i, 4) - 0.5), y = h * 0.08 + 0.5 * 2.6 * h * u * u;
        const s = w * (0.012 + 0.02 * r01(i, 5));
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s * 0.8, background: r01(i, 6) > 0.5 ? "#9fa39a" : "#c2c4bb", transform: `rotate(${u * 400}deg)` }} />;
      })}
    </div>
  );
};
const migalhas: Layer = H((w, h) => <Migalhas w={w} h={h} a={44.1} b={46.0} />, FR_TIP[0] + 20, FR_TIP[1] + 230, FR_D - 0.1, 500, 520);
const um: Layer = T("1", Wp(930, 470, 33.1)[0], Wp(930, 470, 33.1)[1], 33.1, 95, 43.95, { ...CHALK, fontFamily: "Baloo" }, 0);
const ventIlha: Layer = portalL((w, h) => <Porta w={w} h={h} bg="cen-alcatraz-ilha" filtro={TONE_NOITE} />, VENT_M[0], VENT_M[1], VENT_D, VENT_HP);
const FR_VIEW: V2 = Wp(712, 505, FR_D);
const CAM_F: Key[] = [
  K(T8, [0, 0], 0, 0), K(44.25, FR_VIEW, 9.0, 0, "o"), K(45.95, [FR_VIEW[0] + 30, FR_VIEW[1] + 10], 10.2, 1, "l"),
  ...mergulho(45.95, T9, [FR_VIEW[0] + 30, FR_VIEW[1] + 10], 10.2, VENT_M, VENT_D, VENT_HP).slice(1),
];
const sCava: Shot = { a: T8, b: T9, fade: 0, focus: (t) => (t < 45.9 ? FR_D : FR_D + 7 * lin(t, 45.9, T9)),
  layers: [FONTES, ...cela(true, true), ventIlha, rejilla(45.3, VENT_M), frank, migalhas, um], cam: CAM_F };

// ---------------------------------------------------------------------------------------------------------------------
// G · a baía à noite (T9 → T10): a balsa vazia balança nas ondas, giz «2», «10 °C»; a câmera sobe até a prisão e mergulha
// numa janela acesa (portal: a cela do Allen vista do corredor, com as barras).
// ---------------------------------------------------------------------------------------------------------------------
const ILHA_D = 30;
const BAL_G: V2 = Wp(560, 820, 11);
const Ondas: React.FC<{ w: number; h: number; fase: number }> = ({ w, h, fase }) => {
  const NOW = useNow(), p = (x: number) => h * 0.28 + Math.sin(x / w * 18 + NOW * 2.2 + fase) * h * 0.08 + Math.sin(x / w * 41 - NOW * 3.1) * h * 0.04;
  const pts = Array.from({ length: 41 }, (_, i) => `${(i / 40) * w},${p((i / 40) * w)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h }}>
      <defs><linearGradient id={`og${fase}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2b4560" /><stop offset="1" stopColor="#0d1a28" /></linearGradient></defs>
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#og${fase})`} />
      <polyline points={pts} fill="none" stroke="rgba(220,235,250,.75)" strokeWidth={h * 0.025} />
    </svg>
  );
};
const balsaG: Layer = O("balsa", BAL_G[0], BAL_G[1], 11, 300, { from: T9 + 0.05,
  mv: (t) => ({ dy: Math.sin(t * 2.2) * 14 + (1 - outC(lin(t, T9, 47.2))) * 260, rot: Math.sin(t * 1.7) * 5 }) });
const ondasG: Layer = H((w, h) => <Ondas w={w} h={h} fase={1} />, BAL_G[0], BAL_G[1] + 120, 10.9, 1500, 260, { mv: (t) => ({ o: lin(t, T9 + 0.05, T9 + 0.5) }) });
const Termometro: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), p = lin(NOW, from, from + 0.4), k = pop(NOW, from, 0.25);
  return (
    <svg viewBox="0 0 60 200" style={{ width: w, height: h, transform: `scale(${k})`, overflow: "visible" }}>
      <rect x={20} y={10} width={20} height={150} rx={10} fill="none" stroke="rgba(250,248,240,.9)" strokeWidth={5} />
      <circle cx={30} cy={172} r={20} fill="rgba(120,190,255,.95)" stroke="rgba(250,248,240,.9)" strokeWidth={5} />
      <rect x={25} y={160 - 50 * p} width={10} height={50 * p} fill="rgba(120,190,255,.95)" />
    </svg>
  );
};
const T_PT: V2 = unproj([K(47.4, BAL_G, 3.2, 0)], 47.4, [1290, 560], 10.8);
const termo: Layer = H((w, h) => <Termometro w={w} h={h} from={47.62} />, T_PT[0], T_PT[1], 10.8, 70, 230, { from: 47.6 });
const dezC: Layer = T("10–12 °C", T_PT[0] + 260, T_PT[1] + 10, 10.8, 62, 47.65, { ...CHALK, fontFamily: "Baloo" }, 0);
const dois: Layer = (() => { const p = unproj([K(47.4, BAL_G, 3.2, 0)], 47.4, [470, 280], 12.5); return T("2", p[0], p[1], 12.5, 160, 46.9, { ...CHALK, fontFamily: "Baloo" }, 0); })();
const WIN: V2 = Wp(912, 357, ILHA_D - 0.1), WIN_HP = 22;
const Janela: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", inset: -h * 1.8, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,214,130,.95), rgba(255,190,100,.35) 35%, rgba(255,180,90,0) 65%)" }} />
    <div style={{ position: "absolute", inset: -h * 0.08, background: "#2a2622" }} />
    {/* o tom noturno do plano vale para a janela também: aqui ele é desfeito, e a cela chega com a luz do plano seguinte */}
    <div style={{ position: "absolute", inset: 0, filter: "hue-rotate(-6deg) contrast(.91) saturate(1.43) brightness(1.52)" }}>
      <Porta w={w} h={h} bg="cen-cela-1962" dentro={gradeDentro(GRADE_N)} />
    </div>
  </div>
);
const CAM_G: Key[] = [
  K(T9, [0, 0], 0, 0), K(47.4, [BAL_G[0], BAL_G[1] - 40], 3.2, 0, "o"), K(48.95, [BAL_G[0] + 40, BAL_G[1] - 60], 3.7, 1, "l"),
  ...mergulho(48.95, T10, [BAL_G[0] + 40, BAL_G[1] - 60], 3.7, WIN, ILHA_D - 0.1, WIN_HP).slice(1),
];
// no mergulho: o foco vai logo para a ilha e o banco de névoa (d 20, que a câmera atravessa) some antes de cobrir a lente
const sBaia: Shot = { a: T9, b: T10, fade: 0, tone: TONE_NOITE, focus: (t) => (t < 48.95 ? 11 : 11 + 19 * io(lin(t, 48.95, 49.35))),
  layers: [FONTES, BG("cen-alcatraz-ilha", ILHA_D), H((w, h) => <Banco w={w} h={h} o={0.7} />, 0, 300, 20, 5200, 700, { mv: (t) => ({ o: lin(t, T9 + 0.05, T9 + 0.7) * (1 - lin(t, 49.0, 49.45)) }) }), balsaG, ondasG, termo, dezC, dois,
    portalL((w, h) => <Janela w={w} h={h} />, WIN[0], WIN[1], ILHA_D - 0.1, WIN_HP)],
  cam: CAM_G };

// ---------------------------------------------------------------------------------------------------------------------
// H · a cela do Allen West (T10 → 55,5): ele salta e agarra as barras (IMPACTO no «cuarto»); a rota acende a giz na parede
// do fundo (cela → corredor de canos → teto → margem); no «se quedó atrás» a câmera recua devagar, a porta de barras corre
// e fecha o quadro; «EL CUARTO HOMBRE» em dourado; segura com a respiração dele e a poeira no facho de luz.
// ---------------------------------------------------------------------------------------------------------------------
const AL = "allen-barras", AL_D = 14.62, AL_HW = 1827.5;
const AL_P: V2 = [463.7, 1096.5];
const alPt = (fx: number, fy: number): V2 => pt(AL, AL_P[0], fx, fy, AL_HW, AL_P[1]);
const alMv = (t: number) => desl(AL_D, 0, (1 - outC(lin(t, T10, HITS.cuarto))) * 1700 + Math.sin(t * 2.4) * 5);
const allen: Layer = { ...Pg(AL, AL_P[0], AL_P[1], AL_D, AL_HW, { life: 0, from: T10 + 0.02 }), mv: alMv };
// os punhos por cima das barras (recorte redondo da mesma imagem)
const PUNHO_R = 0.085;
const Punho: React.FC<{ w: number; h: number; fx: number; fy: number }> = ({ w, h, fx, fy }) => {
  const ih = (w / (2 * PUNHO_R)) / asp(AL), iw = ih * asp(AL);
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", overflow: "hidden", position: "relative" }}>
      <Img src={staticFile(`${DIR}${AL}.png`)} maxRetries={10} style={{ position: "absolute", left: w / 2 - fx * iw, top: h / 2 - fy * ih, width: iw, height: ih }} />
    </div>
  );
};
const punhos: Layer[] = [[0.28, 0.355], [0.715, 0.355]].map(([fx, fy]) => {
  const p = alPt(fx, fy), d = AL_D - 0.04, r = PUNHO_R * AL_HW * asp(AL);
  return H((w, h) => <Punho w={w} h={h} fx={fx} fy={fy} />, p[0], p[1], d, 2 * r, 2 * r, { from: T10 + 0.02, mv: (t) => { const m = alMv(t); return { dx: (m.dx * AL_D) / d, dy: (m.dy * AL_D) / d }; } });
});
// a rota a giz, solta no ar à frente das barras (como o giz da margem): desenhada em px de TELA da câmera de 52,2 s, na
// metade esquerda do quadro (o Allen fica à direita); cela → corredor de serviço → teto → margem
const ROTA = "M 700 600 L 430 600 L 430 235 L 160 235 L 160 500";
const Rota: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = lin(NOW, 51.18, 52.35);
  const lab = (txt: string, x: number, y: number, t0: number, size = 60) => (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${pop(NOW, t0)})`, fontFamily: "Baloo", fontSize: size, color: "rgba(250,248,240,.95)",
      textShadow: "0 0 8px rgba(0,0,0,.65)", whiteSpace: "nowrap", letterSpacing: 2 }}>{txt}</div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${w / 1920})`, transformOrigin: "0 0" }}>
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: 1920, height: 1080, overflow: "visible" }}>
          <rect x={700} y={575} width={74} height={50} rx={6} fill="none" stroke="rgba(250,248,240,.9)" strokeWidth={7} opacity={p > 0 ? 1 : 0} />
          <path d={ROTA} fill="none" stroke="rgba(0,0,0,.5)" strokeWidth={22} strokeDasharray="32 16" strokeLinecap="round" pathLength={1000} mask="url(#mrota)" />
          <path d={ROTA} fill="none" stroke="rgba(250,248,240,.97)" strokeWidth={14} strokeDasharray="32 16" strokeLinecap="round" pathLength={1000} mask="url(#mrota)" />
          <defs><mask id="mrota" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><path d={ROTA} fill="none" stroke="#fff" strokeWidth={40} pathLength={1} strokeDasharray={`${p} 1`} /></mask></defs>
          {p >= 1 ? <path d="M 134 478 L 160 512 L 186 478" fill="none" stroke="rgba(250,248,240,.95)" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /> : null}
          {NOW >= 52.3 ? <path d="M 100 612 q 15 -14 30 0 t 30 0 t 30 0 t 30 0 M 100 640 q 15 -14 30 0 t 30 0 t 30 0 t 30 0" fill="none" stroke="rgba(160,210,255,.95)" strokeWidth={6} /> : null}
        </svg>
        {lab("CELDA", 640, 665, 51.18)}
        {lab("PASILLO", 565, 420, 51.5)}
        {lab("TECHO", 295, 190, 51.85)}
        {lab("ORILLA", 160, 565, 52.3)}
      </div>
    </div>
  );
};
// a porta de barras que corre e fecha (no «se quedó atrás»)
const GRADE_PORTA: Grade = { xs: [309, 482, 654, 827, 1000, 1172], cruz: [64, 300, 1000], lw: 16 };
const portaCorre: Layer = grade(GRADE_PORTA, D_BARRA - 0.3, { from: 52.6, mv: (t) => ({ dx: (1 - outC(lin(t, 52.7, 53.6))) * 1500 }) });
const Facho2: React.FC<{ w: number; h: number; o: number }> = ({ w, h, o }) => (
  <div style={{ width: w, height: h, mixBlendMode: "screen", opacity: o, clipPath: "polygon(0% 0%, 30% 0%, 100% 100%, 55% 100%)",
    background: "linear-gradient(150deg, rgba(255,236,200,.5), rgba(255,226,180,.08))", filter: `blur(${w * 0.01}px)` }} />
);
const fachoH: Layer = H((w, h) => <Vivo f={(NOW) => <Facho2 w={w} h={h} o={lin(NOW, 50.6, 51.4)} />} />, -250, -120, 14.0, 1900, 1500, { from: 50.6 });
const PoeiraLuz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 50.8, 51.6);
  return <div style={{ width: w, height: h, position: "relative", opacity: o }}>{Array.from({ length: 22 }, (_, i) => {
    const r = 3 + 5 * r01(i, 2), x = w * (0.15 + 0.6 * r01(i, 3)) + Math.sin(NOW * 0.5 + i) * 20, y = h * ((r01(i, 4) + NOW * 0.02 * (0.5 + r01(i, 5))) % 1);
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: 2 * r, height: 2 * r, borderRadius: "50%", opacity: 0.4 + 0.6 * Math.abs(Math.sin(NOW + i)),
      background: "radial-gradient(circle, rgba(255,240,210,.95), rgba(255,220,170,0) 70%)" }} />;
  })}</div>;
};
const poeiraH: Layer = H((w, h) => <PoeiraLuz w={w} h={h} />, -150, -80, 12.5, 1500, 1100, { from: 50.8 });
// enquadramento final (o cap. 1 começa nele): câmera em [60, −20], z 0,3, sem giro, travada de 54,55 a 55,50 do filme
const FINAL: V2 = [0, -45], Z_FINAL = 0.3; // x 0: «ORILLA» inteira na esquerda; y −45: o cabelo do West longe da borda de cima
const titulo: Layer = (() => { const p = unproj([K(0, FINAL, Z_FINAL, 0)], 0, [600, 690], 13.6); return T("EL CUARTO HOMBRE", p[0], p[1], 13.6, 66, 52.7, GOLD, 0.5); })();
const A_FACE = alPt(0.495, 0.201);
const CAM_H: Key[] = [
  K(T10, [0, 0], 0, 0),
  ...segura(HITS.cuarto + 0.1, 51.0, [200, A_FACE[1] * 0.25], 1.2, 0, "o"),   // o West nas barras, empurrão no «cuarto»
  ...segura(51.75, 52.5, [-60, -120], 1.0, -1, "io"),                          // a rota a giz, «Conocía todo el plan»
  ...segura(velho(54.55), velho(FIM), FINAL, Z_FINAL, 0, "io"),               // «Y se quedó atrás»: recua e segura até o fim
];
const D_ROTA = 14.2, T_ROTA = 52.2; // à frente das barras e da porta de barras que corre (14,3)
const rota: Layer = (() => { const c = unproj(CAM_H, T_ROTA, [960, 540], D_ROTA), k = (D_ROTA - camAt(CAM_H, T_ROTA)[3]) / F;
  return H((w, h) => <Rota w={w} h={h} />, c[0], c[1], D_ROTA, 1920 * k, 1080 * k, { from: 51.1 }); })();
const sAllen: Shot = { a: T10, b: FIM, fade: 0, hits: [HITS.cuarto], focus: (t) => (t < 51.1 ? AL_D : t < 52.5 ? 30 : AL_D),
  layers: [FONTES, ...cela(false, true), rota, grade(GRADE_N, D_BARRA), allen, ...punhos, fachoH, poeiraH, portaCorre, titulo], cam: CAM_H };

// todos os planos acima estão no tempo da amostra: aqui passam para a voz do filme (o último fecha em 55,50, onde o cap. 1
// continua do mesmo plano)
const FIM_FILME = 55.5;
// a câmera é reamostrada quadro a quadro (camAt no tempo antigo): assim ela coincide exatamente com o que as camadas presas à
// câmera (hud, mão do guarda no cabelo, rótulos) calculam com o relógio antigo, mesmo dentro de uma chave que atravessa
// várias palavras com ritmos diferentes
const reamostra = (cam: Key[], a: number, b: number): Key[] => {
  const f0 = Math.floor(a * 30), f1 = Math.ceil(b * 30);
  return Array.from({ length: f1 - f0 + 1 }, (_, i) => { const t = (f0 + i) / 30, c = camAt(cam, velho(t)); return [t, c[1], c[2], c[3], c[4] ?? 0, "l"] as Key; });
};
const retima = (S: Shot, i: number, todos: Shot[]): Shot => {
  const foco = S.focus, a = novo(S.a), b = i === todos.length - 1 ? FIM_FILME : novo(S.b);
  return { ...S, a, b, hits: S.hits?.map(novo), clock: velho, cam: reamostra(S.cam, a, b),
    focus: typeof foco === "number" ? foco : (t: number) => foco(velho(t)) };
};
export const SHOTS: Shot[] = [sCorredor, sCela1, sCela2, sOrilla, sFbi1, sFbi2, sPolicia1, sPolicia2, sCava, sBaia, sAllen].map(retima);

// Fotos e papéis reais (public/edt/ecr2/arquivo/, licenças em ~/.local/share/my-hub/ecos-camadas/ecr2-alcatraz/arquivo/LICENCAS.md),
// já no tempo do filme: cabeça logo depois de «Era», jornal 0,2 s depois do impacto em «cucharas», «se ahogaron» de «Para el
// gobierno» ao fim do carimbo, John logo depois do impacto em «John», o retrato de 84 anos em «Tengo 83 años … cáncer».
export const CARDS: Card[] = [
  { src: "cabeca-fbi", a: 5.7, b: 9.25, w: 360, titulo: "FOTO REAL · FBI, 1962", sub: "La cabeza falsa de la celda 150", rot: 3 },
  { src: "sol-fuga", a: 16.1, b: 18.9, w: 640, titulo: "DIARIO REAL · 15 JUN 1962", sub: "El Sol, Phoenix: «…con cucharas que habían robado del comedor»", rot: -2 },
  { src: "sol-ahogaron", a: 20.75, b: 22.6, w: 430, titulo: "DIARIO REAL · 22 JUN 1962", sub: "El Sol, Phoenix (Arizona)", rot: 2 },
  { src: "john-1960", a: 27.8, b: 30.35, w: 300, titulo: "FOTO REAL · 1960", sub: "John Anglin, preso 1476", rot: 3 },
  { src: "john-84", a: 31.8, b: 34.2, w: 300, titulo: "RETRATO DEL FBI · 2014", sub: "Así se vería a los 84 años", rot: -3 },
];
