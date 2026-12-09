// Capítulo 2 da amostra: 59,5–128,5 (o salão do Crillon, Poisson, a esposa, o suborno, «pagó la torre»).
// Ver my-hub videos/ecos-ricks-largo/{PLANO,MONTAGEM}.md. Tempos absolutos da voz (palavras.json).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { camAt } from "../ponzi/motor";
import type { Key, Layer, Shot } from "../ponzi/motor";
import { BG, F, G, HW, K, O, P, STAMP, T, YELLOW, clamp, outC } from "./kit";
import MED from "./medidas.json";

// ---------- medidas e mira ----------
const M = MED as unknown as Record<string, { w: number; h: number; head: [number, number] | null }>;
const asp = (s: string) => { const m = M[s]; if (!m) throw new Error("sem medida: " + s); return m.w / m.h; };
// centro do rosto (fração da imagem), medido com limiar mais solto que o de medir.py (que deixou null nestes)
const FACE: Record<string, [number, number]> = {
  "conde-apresenta": [0.583, 0.181], "conde-calmo": [0.508, 0.191], "conde-confessa": [0.419, 0.22], "conde-documento": [0.427, 0.19],
  "conde-escuta": [0.535, 0.205], "conde-segredo": [0.532, 0.2], "conde-sorriso": [0.55, 0.2], "conde-sussurro": [0.596, 0.212],
  "c2-poisson-ansioso": [0.506, 0.222], "c2-poisson-boca": [0.485, 0.288], "c2-poisson-encolhido": [0.49, 0.225],
  "c2-poisson-sorri": [0.43, 0.215], "c2-poisson-paga": [0.308, 0.225], "c2-poisson-cartola": [0.561, 0.265],
  "c2-madame-bracos": [0.548, 0.215], "c2-madame-aponta": [0.365, 0.213], "c2-madame-desconfia": [0.624, 0.221],
};
// os sucateiros do capítulo 1 (c1-comerciantes) sem Poisson: grupo A (boné, óculos, cartola) e B (palheta, careca)
const GRUPO_A: [number, number][] = [[0.17, 0.245], [0.488, 0.225], [0.797, 0.237]];
const GRUPO_B: [number, number][] = [[0.27, 0.178], [0.70, 0.152]];
type V2 = [number, number];
// ponto (fração fx, fy da imagem) de quem está em P(src, xw, d, hw), em mundo; flip espelha
const pt = (src: string, xw: number, fx: number, fy: number, hw = HW, flip = false): V2 => {
  const w = hw * asp(src);
  return [xw - w / 2 + (flip ? 1 - fx : fx) * w, G - hw + fy * hw];
};
const face = (src: string, xw: number, hw = HW, flip = false): V2 => {
  const [fx, fy] = FACE[src] ?? M[src].head ?? [0.5, 0.2];
  return pt(src, xw, fx, fy, hw, flip);
};
// chave de câmera que põe o ponto p (na profundidade d) no pixel (sx, sy) com a câmera avançada em z
const aim = (t: number, p: V2, d: number, z: number, sx = 960, sy = 420, r = 0, e?: Key[5]): Key => {
  const s = F / (d - z);
  return [t, p[0] + (960 - sx) / s, p[1] + (540 - sy) / s, z, r, e];
};
// foco que passa de um valor a outro: rack([t, foco], [t, foco], ...)
const rack = (...pts: [number, number][]) => (t: number) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [t0, f0] = pts[i - 1], [t1, f1] = pts[i];
    if (t < t1) return f0 + (f1 - f0) * outC((t - t0) / (t1 - t0));
  }
  return pts[pts.length - 1][1];
};
const useNow = () => useCurrentFrame() / 30;
const slam = (from: number, k = 0.7, dur = 0.14) => (t: number) => ({ s: t < from ? 1 : 1 + k * (1 - outC((t - from) / dur)) });

// ---------- camadas HTML ----------
const FONT: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>, w: 1, h: 1, x: 0, y: 0, d: 40, sharp: true };
// HTML centrado em (xw, yw) de mundo, hw de altura em mundo, wpx/hpx = tamanho autorado
const H = (node: React.ReactNode, xw: number, yw: number, d: number, hw: number, ratio: number, extra: Partial<Layer> = {}): Layer => ({
  html: node, h: (hw * F) / d, w: ((hw * F) / d) * ratio, x: (xw * F) / d, y: (yw * F) / d, d, sharp: true, ...extra,
});
// imagem com filtro próprio (multidão imaginada em sépia)
const OF = (src: string, xw: number, yw: number, d: number, hw: number, filter: string, extra: Partial<Layer> = {}, mask = "radial-gradient(ellipse at 50% 45%, #000 50%, transparent 78%)"): Layer =>
  H(<Img src={staticFile("ecos/" + src + ".png")} maxRetries={10} style={{ width: "100%", height: "100%", filter, WebkitMaskImage: mask, maskImage: mask }} />, xw, yw, d, hw, asp(src), { sharp: false, ...extra });
// camada presa à câmera (vinheta, nuvem do sonho): segue o quadro inteiro
const hud = (node: React.ReactNode, cam: Key[], dH: number, o: (t: number) => number = () => 1): Layer => ({
  html: node, w: 1920, h: 1080, x: 0, y: 0, d: dH, sharp: true,
  mv: (t) => { const c = camAt(cam, t); return { dx: ((c[1] as number) * F) / dH, dy: ((c[2] as number) * F) / dH, s: (dH - (c[3] as number)) / dH, o: o(t) }; },
});
const Vinheta: React.FC<{ c?: string; at?: string }> = ({ c = "rgba(6,3,2,.85)", at = "50% 42%" }) => (
  <div style={{ width: "100%", height: "100%", background: `radial-gradient(ellipse at ${at}, rgba(0,0,0,0) 30%, ${c} 82%)` }} />
);
const Nuvem: React.FC = () => (
  <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 48%, rgba(255,226,170,0) 58%, rgba(255,222,160,.28) 82%, rgba(255,214,150,.5) 100%)" }} />
  </div>
);
const Brilho: React.FC<{ from: number; c?: string }> = ({ from, c = "255,214,120" }) => {
  const k = useNow() - from, on = k < 0 ? 0 : outC(k / 0.35), pulse = 1 + 0.08 * Math.sin(k * 9);
  return <div style={{ width: "100%", height: "100%", borderRadius: "50%", opacity: on, transform: `scale(${(0.4 + 0.6 * on) * pulse})`,
    background: `radial-gradient(circle, rgba(${c},.95) 0, rgba(${c},.55) 25%, rgba(${c},0) 68%)` }} />;
};
const Estrela: React.FC<{ from: number }> = ({ from }) => {
  const k = useNow() - from, s = k < 0 ? 0 : outC(k / 0.18) * (1 + 0.25 * Math.sin(k * 14));
  return <svg viewBox="-50 -50 100 100" style={{ width: "100%", height: "100%", transform: `scale(${s}) rotate(${k * 90}deg)` }}>
    <path d="M0,-48 C6,-8 8,-6 48,0 C8,6 6,8 0,48 C-6,8 -8,6 -48,0 C-8,-6 -6,-8 0,-48Z" fill="#fff7c8" stroke="#ffd84a" strokeWidth={4} />
  </svg>;
};
const XMark: React.FC<{ from: number; c?: string }> = ({ from, c = "#e0362c" }) => {
  const now = useNow(), p1 = clamp((now - from) / 0.12), p2 = clamp((now - from - 0.1) / 0.12);
  const st = { stroke: c, strokeWidth: 26, strokeLinecap: "round" as const, fill: "none", filter: "drop-shadow(0 4px 0 rgba(0,0,0,.55))" };
  return <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
    <path d="M12,12 L88,88" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p1} {...st} />
    <path d="M88,12 L12,88" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p2} {...st} />
  </svg>;
};
const Placa: React.FC<{ txt: string; from: number; fs: number }> = ({ txt, from, fs }) => {
  const k = useNow() - from, pop = k < 0 ? 0 : 0.5 + 0.5 * outC(k / 0.16);
  return <div style={{ width: "100%", height: "100%", transform: `scale(${pop})`, boxSizing: "border-box", borderRadius: 16, border: "4px solid #6a4a12",
    background: "linear-gradient(180deg, #fff0a8 0%, #e8b93c 45%, #b9861c 100%)", boxShadow: "0 10px 24px rgba(0,0,0,.5), inset 0 3px 0 rgba(255,255,255,.6)",
    display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: fs, color: "#3d2606", letterSpacing: 1, whiteSpace: "nowrap",
    textShadow: "0 2px 0 rgba(255,240,180,.7)" }}>{txt}</div>;
};
const Desenrola: React.FC<{ src: string; from: number; dur: number }> = ({ src, from, dur }) => {
  const c = (1 - outC((useNow() - from) / dur)) * 50;
  return <div style={{ width: "100%", height: "100%", clipPath: `inset(0 ${c}% 0 ${c}%)` }}>
    <Img src={staticFile("ecos/" + src + ".png")} maxRetries={10} style={{ width: "100%", height: "100%" }} />
  </div>;
};
const Ponteiros: React.FC<{ from: number }> = ({ from }) => {
  const k = Math.max(0, useNow() - from), min = 40 + k * 260 + (k > 0.76 ? (k - 0.76) * 900 : 0), hr = 200 + k * 30;
  return <svg viewBox="-100 -100 200 200" style={{ width: "100%", height: "100%" }}>
    <path d="M-5,8 L0,-48 L5,8Z" fill="#1e140c" transform={`rotate(${hr})`} />
    <path d="M-3.5,10 L0,-74 L3.5,10Z" fill="#1e140c" transform={`rotate(${min})`} />
    <path d="M0,14 L0,-80" stroke="#b3261e" strokeWidth={1.6} transform={`rotate(${Math.floor(k * 4) * 24})`} />
    <circle r={7} fill="#b08a2e" stroke="#1e140c" strokeWidth={2} />
  </svg>;
};
const Traca: React.FC<{ from: number }> = ({ from }) => {
  const k = useNow() - from;
  if (k < 0) return null;
  const f = Math.abs(Math.sin(k * 26));
  return <svg viewBox="-60 -40 120 80" style={{ width: "100%", height: "100%", transform: `rotate(${Math.sin(k * 5) * 18}deg)` }}>
    <ellipse cx={-26} cy={-4} rx={30} ry={22 * (0.25 + 0.75 * f)} fill="#b9ac98" stroke="#4a3a2a" strokeWidth={4} />
    <ellipse cx={26} cy={-4} rx={30} ry={22 * (0.25 + 0.75 * f)} fill="#b9ac98" stroke="#4a3a2a" strokeWidth={4} />
    <ellipse cx={0} cy={2} rx={7} ry={16} fill="#5b4a38" />
  </svg>;
};
const Poeira: React.FC<{ from: number }> = ({ from }) => {
  const k = useNow() - from;
  if (k < 0 || k > 1.6) return null;
  return <svg viewBox="-100 -100 200 200" style={{ width: "100%", height: "100%", overflow: "visible" }}>
    <defs><radialGradient id="c2po"><stop offset="0" stopColor="#d8cfc0" stopOpacity={0.9} /><stop offset="1" stopColor="#d8cfc0" stopOpacity={0} /></radialGradient></defs>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = -Math.PI / 2 + (i - 2.5) * 0.45, d = 20 + outC(k / 1.2) * 70;
      return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d + 30} r={10 + k * 26} fill="url(#c2po)" opacity={0.7 * (1 - k / 1.6)} />;
    })}
  </svg>;
};

// ---------- a lousa do mecanismo (giz): estafador ✗ / funcionario ✓ ----------
// Quadro autorado em 1200 x 547 (= mundo x -592..608, y -502..45). Coluna da esquerda 0..600, da direita 600..1200.
// Cada coluna: título, boneco, balão com a palavra e, embaixo do balão, o ✗ vermelho / ✓ dourado (a palavra fica legível).
const Giz: React.FC = () => {
  const now = useNow();
  const p = (a: number, d: number) => clamp((now - a) / d);
  // traço que se desenha; antes de começar não aparece (a ponta redonda deixaria um ponto solto)
  const ln = (d: string, a: number, dur: number, extra: React.SVGProps<SVGPathElement> = {}) =>
    p(a, dur) <= 0 ? null : <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p(a, dur)} {...extra} />;
  const txt = (id: string, s: string, x: number, y: number, size: number, a: number, dur: number, fill = "rgba(250,248,240,.93)") => {
    const w = s.length * size * 0.66 + 20;
    return <g>
      <clipPath id={id}><rect x={x - w / 2} y={y - size} width={w * p(a, dur)} height={size * 1.4} /></clipPath>
      <text x={x} y={y} textAnchor="middle" fontFamily="Baloo" fontSize={size} fill={fill} clipPath={`url(#${id})`} filter="url(#c2giz)">{s}</text>
    </g>;
  };
  // balão 330 x 100 com a ponta para a esquerda-baixo (para a cabeça do boneco)
  const bubble = (x0: number, a: number) => {
    const sc = now < a ? 0 : 0.4 + 0.6 * outC(p(a, 0.18)), cx = x0 + 165;
    return <g transform={`translate(${cx} 190) scale(${sc}) translate(${-cx} -190)`}>
      <path d={`M${x0},152 Q${x0},140 ${x0 + 12},140 L${x0 + 318},140 Q${x0 + 330},140 ${x0 + 330},152 L${x0 + 330},228 Q${x0 + 330},240 ${x0 + 318},240 L${x0 + 46},240 L${x0 - 16},272 L${x0 + 16},240 L${x0 + 12},240 Q${x0},240 ${x0},228 Z`}
        fill="rgba(255,255,255,.05)" stroke="rgba(250,248,240,.9)" strokeWidth={6} filter="url(#c2giz)" />
    </g>;
  };
  const W = { fill: "none", stroke: "rgba(250,248,240,.92)", strokeWidth: 8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, filter: "url(#c2giz)" };
  const RED = { ...W, stroke: "#ff4a3d", strokeWidth: 24, filter: "url(#c2giz) drop-shadow(0 0 8px rgba(255,60,40,.7))" };
  const GOLD = { ...W, stroke: "#ffd84a", strokeWidth: 26, filter: "url(#c2giz) drop-shadow(0 0 14px rgba(255,216,74,.9))" };
  const pulse = (a: number) => (now < a ? 1 : 1 + 0.25 * (1 - outC((now - a) / 0.25)));
  return (
    <svg viewBox="0 0 1200 547" style={{ width: "100%", height: "100%", overflow: "visible" }}>
      <defs>
        <filter id="c2giz" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves={2} seed={3} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={5} result="d" />
          <feGaussianBlur in="d" stdDeviation={0.6} />
        </filter>
      </defs>
      {ln("M600,40 L600,440", 118.5, 0.4, { ...W, strokeWidth: 5, strokeDasharray: undefined, opacity: p(118.5, 0.3) * 0.7 })}
      {/* estafador (máscara, chapéu) — «Porque un estafador no pide sobornos» */}
      {txt("c2t1", "ESTAFADOR", 300, 88, 62, 118.6, 0.4)}
      {ln("M150,144 a46,46 0 1,0 0.1,0", 118.55, 0.3, W)}
      <rect x={108} y={176} width={84} height={22} rx={10} fill="rgba(20,20,20,.9)" stroke="rgba(250,248,240,.9)" strokeWidth={5} opacity={p(118.8, 0.15)} filter="url(#c2giz)" />
      {ln("M92,142 L208,142 M116,142 L124,108 L176,108 L184,142", 118.7, 0.3, W)}
      {ln("M150,236 L150,335 M150,262 L106,308 M150,262 L194,306 M150,335 L120,400 M150,335 L180,400", 118.85, 0.4, W)}
      {bubble(240, 119.02)}
      {now >= 119.02 && txt("c2t2", "¿SOBORNO?", 405, 206, 44, 119.08, 0.3)}
      <g transform={`translate(405 330) scale(${pulse(120.06)}) translate(-405 -330)`}>
        {ln("M355,280 L455,380", 119.56, 0.12, RED)}
        {ln("M455,280 L355,380", 119.68, 0.12, RED)}
      </g>
      {/* funcionario (chapéu-coco, gravata, pasta) — «Eso solo lo hace un funcionario de verdad» */}
      {txt("c2t3", "FUNCIONARIO", 900, 88, 62, 121.14, 0.4)}
      {ln("M750,144 a46,46 0 1,0 0.1,0", 121.15, 0.3, W)}
      {ln("M704,142 L796,142 M714,142 Q712,98 750,98 Q788,98 786,142", 121.3, 0.25, W)}
      {ln("M750,236 L750,335 M750,244 L742,288 L750,300 L758,288 L750,244 M750,262 L704,306 M750,262 L796,244 L826,236 M750,335 L720,400 M750,335 L780,400", 121.4, 0.4, W)}
      {ln("M678,306 L730,306 L730,350 L678,350 Z M694,306 L694,296 L714,296 L714,306", 121.6, 0.25, W)}
      {bubble(840, 121.5)}
      {now >= 121.5 && txt("c2t4", "SOBORNO", 1005, 206, 46, 121.55, 0.3)}
      <g transform={`translate(1005 330) scale(${pulse(122.83)}) translate(-1005 -330)`}>
        <circle cx={1005} cy={330} r={66} fill={`rgba(255,216,74,${0.22 * p(122.83, 0.2)})`} />
        {ln("M955,330 L992,370 L1064,282", 122.8, 0.18, GOLD)}
      </g>
    </svg>
  );
};

// ---------- planos ----------
type Opt = { focus: Shot["focus"]; tone?: string; fade?: number };
const shot = (a: number, b: number, cam: Key[], layers: Layer[], o: Opt): Shot => ({ a, b, cam, layers: [...layers, FONT], ...o });

const SAL = "cen-crillon-salao", CASA = "cen-casa-poisson", BAR = "cen-bar-hotel";
const INK: React.CSSProperties = { color: "#3a2210", textShadow: "0 1px 0 rgba(255,240,210,.5)" };
const INKR: React.CSSProperties = { color: "#8e1a12" };
const TOWER: V2 = [330, -310]; // a torre na janela do salão do Crillon (mundo, d = 10)

// 1 — «Señores… secreto de Estado»: o Conde no salão, os comerciantes nos lados
const c1: Key[] = [
  K(59.35, [-20, -20], 0.25, -1), K(60.25, [-30, -40], 0.85, 0, "o"), K(61.3, [-40, -60], 1.35, 0, "l"),
  aim(61.85, face("conde-segredo", -40), 8.6, 4.8, 960, 380, 0, "o"), aim(62.95, face("conde-segredo", -40), 8.6, 5.1, 975, 385, 1, "l")];
// a fileira do «Señores»: grupo A à esquerda, Poisson e o grupo B à direita, o Conde na frente, no centro
const XA1 = -230 - (470 * asp("c2-sucateiros-a-calmo")) / 2, XB1 = 420 + (490 * asp("c2-sucateiros-b-calmo")) / 2;
// 4/5/9 — a fileira dos seis (mesmas posições)
const ROW = (d: number, poisson: string, cara = "boca"): Layer[] => [P(`c2-sucateiros-a-${cara}`, -600, d, 500, { life: 0.6 }),
  P(`c2-sucateiros-b-${cara}`, 30, d, 520, { life: 0.6 }), P(poisson, 420, d - 0.2, 500)];
const FA: V2[] = GRUPO_A.map(([fx, fy]) => pt("c2-sucateiros-a-boca", -600, fx, fy, 500));
const FB: V2[] = GRUPO_B.map(([fx, fy]) => pt("c2-sucateiros-b-boca", 30, fx, fy, 520));
const c6: Key[] = [
  aim(72.25, face("conde-sussurro", -330), 7.6, 2.6, 900, 420, 1), aim(72.8, face("conde-sussurro", -330), 7.6, 3.0, 940, 420, 0, "o"),
  aim(73.35, face("conde-sussurro", -330), 7.6, 3.1, 950, 420, 0, "l"), aim(73.9, [250, -60], 9.4, 2.4, 960, 470, 0, "o"),
  aim(74.7, [270, -60], 9.4, 2.6, 960, 470, 0, "l"), aim(75.2, face("conde-segredo", -330), 7.6, 3.6, 960, 400, 0, "o"),
  aim(75.72, face("conde-segredo", -330), 7.6, 3.9, 960, 400, 0, "l"), aim(76.0, face("conde-segredo", -330), 7.6, 4.4, 960, 390, -1.5, "o"),
  aim(76.95, face("conde-segredo", -330), 7.6, 4.6, 960, 390, -1, "l")];
const PALM = pt("conde-apresenta", 330, 0.09, 0.34);
const BOX: V2 = [PALM[0] + 4, PALM[1] - 30];
const c9: Key[] = [
  aim(86.55, [-760, -40], 8.6, 3.0, 960, 420, -1), aim(87.1, [-620, -50], 8.6, 3.1, 960, 420, 0, "o"), aim(87.9, [-60, -70], 8.6, 3.2, 960, 420, 0, "l"),
  aim(88.45, face("c2-poisson-ansioso", 420, 500), 8.4, 3.9, 960, 400, 0, "o"), aim(89.55, face("c2-poisson-ansioso", 420, 500), 8.4, 4.2, 960, 400, 0, "l")];
const FP10 = face("c2-poisson-ansioso", 0, 500);
const FC11 = face("c2-poisson-cartola", 60, 530);
const MAG1 = pt("c2-magnatas", -40, 0.182, 0.26, 540);
const c11: Key[] = [aim(91.6, MAG1, 9.2, 3.0, 960, 430, 1), aim(92.3, MAG1, 9.2, 3.3, 1000, 430, 0, "o"), aim(92.85, MAG1, 9.2, 3.4, 1010, 430, 0, "l"),
  aim(93.35, [60, -60], 7.4, 1.4, 960, 470, 0, "o"), aim(94.0, [60, -60], 7.4, 1.6, 960, 465, 0, "l"), aim(95.5, FC11, 7.4, 3.0, 960, 420, -1, "o")];
const FP12 = face("c2-poisson-ansioso", 120, 500);
const FM13 = face("c2-madame-bracos", 280, 500);
const FP14 = face("c2-poisson-encolhido", -280, 500), PAPER14 = pt("c2-madame-aponta", 260, 0.807, 0.338, 500, true), FM14 = face("c2-madame-aponta", 260, 500, true);
const FM15 = face("c2-madame-desconfia", 120, 500);
const DIAL: V2 = [(0.495 - 0.5) * 360 * asp("c2-relogio"), -40 + (0.485 - 0.5) * 360];
const F16 = face("conde-sussurro", 0);
const c16: Key[] = [aim(104.45, F16, 7.4, 2.2, 900, 440, -1), aim(105.0, F16, 7.4, 2.6, 930, 430, 0, "o"), aim(105.3, F16, 7.4, 2.7, 940, 430, 0, "l"),
  aim(105.6, F16, 7.4, 4.6, 960, 420, 0, "o"), aim(106.25, F16, 7.4, 4.8, 965, 420, 1, "l")];
const c16b: Key[] = [K(105.95, DIAL, 2.3, 0), K(106.55, DIAL, 2.9, 0, "o"), K(107.45, DIAL, 5.2, 0, "i")];
const c17: Key[] = [
  aim(107.1, face("c2-poisson-ansioso", 250, 500), 8.2, 2.7, 960, 430, 1),
  aim(107.55, face("c2-poisson-ansioso", 250, 500), 8.2, 3.3, 960, 420, 1, "o"), aim(107.9, face("c2-poisson-ansioso", 250, 500), 8.2, 3.4, 960, 420, 1, "l"),
  aim(108.45, face("conde-sussurro", -260), 8.0, 3.4, 960, 420, -1, "io"), aim(109.05, face("conde-confessa", -260), 8.0, 4.0, 960, 410, 0, "o"),
  aim(109.65, face("conde-confessa", -260), 8.0, 4.2, 960, 410, 0, "l")];
const FC18 = face("conde-confessa", -150);
const c18: Key[] = [aim(109.45, FC18, 8.0, 2.6, 760, 430, -1), aim(110.05, FC18, 8.0, 3.3, 800, 420, 0, "o"), aim(110.85, FC18, 8.0, 3.45, 820, 420, 0, "l"),
  aim(111.15, FC18, 8.0, 2.9, 700, 430, 0, "o"), aim(111.5, FC18, 8.0, 3.0, 690, 430, 0, "l"), aim(111.8, FC18, 8.0, 4.3, 900, 400, 0, "o"),
  aim(112.25, FC18, 8.0, 4.4, 910, 400, 0, "l"), aim(112.45, FC18, 8.0, 4.9, 950, 390, 1, "o"), aim(113.15, FC18, 8.0, 5.0, 950, 390, 1, "l")];
const POCKET = pt("conde-confessa", -150, 0.86, 0.47);
const FC19 = face("conde-confessa", -150);
const FP21a = face("c2-poisson-ansioso", 60, 500), FP21b = face("c2-poisson-sorri", 60, 500);
// lousa: quadro-negro em mundo x -592..608, y -502..45 (d = 10)
// a torre de maços do último plano: 11 maços afinando para cima (o de cima mostra a face superior, então se sobrepõem)
const PILHA: [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  let base = G;
  for (let i = 0; i < 11; i++) { const hw = 82 - i * 3, yc = base - hw / 2; out.push([70 + Math.sin(i * 2.3) * 5, yc, hw]); base = yc - 0.05 * hw; }
  return out;
})();
// chuva de maços rápida e curta: cai entre 125,8 e ~127,3 e some de vez em 127,75 (o fim fica limpo)
const chuvaCurta = (i: number, a: number, x0: number, spread: number): Layer => {
  const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const d = 6.0 + r(1) * 2.2, start = a + i * 0.06, xw = x0 + (r(2) - 0.5) * spread, v = 1000 + r(3) * 300;
  return O("francos", xw, -720, d, 70, { from: start, to: 127.75,
    mv: (t) => ({ dy: (((t - start) * v) * F) / d, dx: Math.sin((t - start) * 3 + i) * 120, rot: (t - start) * (r(4) > 0.5 ? 160 : -160) }) });
};
const BUNDLE23 = pt("c2-poisson-paga", -230, 0.807, 0.314, 500), PALM23 = pt("conde-apresenta", 300, 0.09, 0.34);

const RAW: Shot[] = [
  shot(59.5, 62.8, c1, [BG(SAL), P("c2-sucateiros-a-calmo", XA1, 9.4, 470, { life: 0.6 }), P("c2-poisson-ansioso", 300, 9.4, 460, { life: 0.6 }),
    P("c2-sucateiros-b-calmo", XB1, 9.4, 490, { life: 0.6 }), P("conde-apresenta", -40, 8.6, HW, { swap: [[61.49, "conde-segredo.png"]] })],
    { focus: rack([59.5, 9.0], [61.6, 9.0], [61.9, 8.6]) }),

  // 2 — «El gobierno va a vender la Torre Eiffel»: do Conde com o documento até a torre na janela
  shot(62.8, 65.4, [aim(62.65, face("conde-documento", -360), 7.6, 3.4, 1000, 400, -2), aim(63.3, face("conde-documento", -360), 7.6, 3.7, 960, 410, 0, "o"),
    aim(63.75, face("conde-documento", -360), 7.6, 3.8, 950, 410, 0, "l"), K(64.35, TOWER, 4.6, 0, "o"), K(65.55, [TOWER[0], TOWER[1] - 10], 5.1, 1, "l")],
    [BG(SAL), P("conde-documento", -360, 7.6)], { focus: rack([63.7, 7.6], [64.2, 10]), fade: 0.02 }),

  // 3 — «Como chatarra»: carimbo sobre o desenho da torre
  shot(65.4, 67.1, [K(65.25, [0, -80], 1.6, 3), K(65.75, [0, -85], 2.2, 0, "o"), K(65.92, [0, -90], 2.75, -2.5, "o"), K(66.2, [0, -90], 2.6, 1, "o"), K(67.25, [10, -95], 2.9, 0, "l")],
    [BG(SAL), O("c2-plano-torre", 0, -80, 7, 360, { mv: () => ({ rot: -3 }) }),
      { ...T("CHATARRA", 0, -120, 6.9, 100, 65.81, STAMP), mv: slam(65.81) }], { focus: 7 }),

  // 4 — «Los seis se quedaron con la boca abierta»: panorâmica rosto a rosto; uma xícara cai
  shot(67.1, 69.8, [aim(66.95, [-800, -40], 8.2, 2.6, 900, 420, -2), aim(67.6, [-700, -50], 8.2, 3.0, 960, 420, 0, "o"), aim(68.4, [-250, -60], 8.2, 3.1, 960, 420, 0, "l"),
    aim(69.0, [100, -70], 8.2, 3.2, 960, 420, 0, "l"), aim(69.95, face("c2-poisson-boca", 420, 500), 8.0, 3.6, 960, 400, 1, "o")],
    [BG(SAL), ...ROW(8.2, "c2-poisson-boca"),
      O("c2-xicara", -280, -40, 8.0, 60, { from: 68.4, mv: (t) => { const k = t - 68.4; return { dy: (k * k * 2600 * F) / 8, dx: (k * 160 * F) / 8, rot: k * 420 }; } })], { focus: 8.1 }),

  // 5 — «¿La torre? ¿La de verdad?»: dois rostos de perto
  shot(69.8, 72.4, [aim(69.7, FB[1], 8.2, 4.3, 1000, 420, 2), aim(70.1, FB[1], 8.2, 4.7, 960, 400, 0, "o"), aim(70.7, FB[1], 8.2, 4.8, 950, 400, 0, "l"),
    aim(71.0, FA[1], 8.2, 4.7, 960, 400, -1, "o"), aim(72.55, FA[1], 8.2, 5.0, 970, 395, -1, "l")],
    [BG(SAL), ...ROW(8.2, "c2-poisson-boca"), T("?", FB[1][0] + 115, FB[1][1] - 90, 8.1, 110, 70.17, YELLOW), T("?", FA[1][0] + 115, FA[1][1] - 85, 8.1, 110, 71.23, YELLOW)],
    { focus: 8.2, fade: 0.02 }),

  // 6 — «Si esto se sabe, París se levanta. Así que nadie puede enterarse»: multidão imaginada em sépia atrás
  shot(72.4, 76.8, c6, [BG(SAL),
    H(<div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(20,10,5,.5), rgba(20,10,5,0) 70%)" }} />, 270, G - 4, 9.42, 60, 13,
      { from: 73.35, to: 75.15, sharp: false }),
    OF("c2-multidao", 270, G - 280, 9.4, 560, "sepia(.85) brightness(.97) contrast(.95)", {
      from: 73.35, to: 75.15, life: 0.8, mv: (t) => ({ s: 0.9 + 0.1 * outC((t - 73.35) / 0.15), dy: Math.abs(Math.sin(t * 9)) * -6 }) }, "none"),
    P("conde-sussurro", -330, 7.6, HW, { swap: [[74.76, "conde-segredo.png"]] })],
    { focus: rack([73.5, 7.6], [73.9, 9.4], [74.8, 9.4], [75.2, 7.6]) }),

  // 7 — «no estaba vendiendo hierro / vendiendo un secreto»: a sucata riscada, a caixinha que brilha
  shot(76.8, 80.5, [aim(76.65, [-430, -40], 8.6, 2.2, 960, 470, -2), aim(77.3, [-430, -60], 8.6, 2.6, 960, 450, 0, "o"), aim(77.75, [-430, -60], 8.6, 2.7, 960, 450, 0, "l"),
    aim(77.95, [-430, -60], 8.6, 3.1, 960, 450, 1.5, "o"), aim(78.45, [-430, -60], 8.6, 3.2, 960, 450, 0, "l"),
    aim(78.95, BOX, 7.55, 3.2, 960, 470, 0, "o"), aim(79.4, BOX, 7.55, 3.4, 960, 470, 0, "l"), aim(79.75, BOX, 7.55, 4.6, 960, 480, 0, "o"), aim(80.65, [BOX[0], BOX[1] - 7], 7.55, 4.9, 960, 480, 1, "l")],
    [BG(SAL), P("c2-sucateiros-b-calmo", 760, 8.9, 520, { mv: () => ({ rot: -6 }) }), P("torre-sucata", -430, 8.6, 520, { life: 0, shadow: true }),
      H(<XMark from={77.79} />, -430, 70, 8.5, 380, 1), P("conde-apresenta", 330, 7.6),
      H(<Brilho from={79.3} />, BOX[0], BOX[1] - 10, 7.56, 230, 1), O("c2-caixinha", BOX[0], BOX[1], 7.55, 64),
      ...[0, 1, 2].map((i) => H(<Estrela from={79.5 + i * 0.12} />, BOX[0] + [-46, 40, 8][i], BOX[1] - [40, 52, 78][i], 7.5, 18, 1))],
    { focus: rack([78.4, 8.6], [78.9, 7.55]) }),

  // 8 — «diez reglas para estafar. La primera: escucha con paciencia»: o pergaminho
  shot(80.5, 86.7, [aim(80.35, [70, -150], 7.4, 1.6, 960, 450, 2), aim(80.9, [70, -150], 7.4, 2.2, 960, 450, 0, "o"), aim(81.7, [90, -165], 7.4, 2.45, 960, 445, 0, "l"),
    aim(81.95, [120, -232], 7.4, 4.1, 960, 430, 0, "o"), aim(82.6, [120, -225], 7.4, 4.25, 960, 430, 0, "l"),
    aim(82.85, [150, -200], 7.4, 4.0, 960, 440, -1, "o"), aim(83.75, [155, -198], 7.4, 4.15, 960, 440, 0, "l"),
    aim(84.15, [75, -140], 7.4, 2.5, 960, 450, -1, "o"), aim(84.85, [80, -145], 7.4, 2.7, 960, 450, 0, "l"),
    aim(85.1, [170, -170], 7.4, 3.7, 960, 470, 0, "o"), aim(85.75, [170, -170], 7.4, 3.85, 960, 470, 0, "l"),
    aim(86.2, [60, -140], 7.4, 2.7, 960, 450, 1, "o"), aim(86.85, [60, -140], 7.4, 2.9, 960, 450, 0.5, "l")],
    [BG(SAL), H(<Desenrola src="c2-pergaminho" from={80.5} dur={0.6} />, 170, -150, 7.4, 400, asp("c2-pergaminho"), { sharp: false }),
      P("conde-calmo", -260, 7.6, HW, { swap: [[84.9, "conde-escuta.png"]] }),
      T("10", -100, -232, 7.3, 100, 81.75, YELLOW, 0, 83.8),
      T("DIEZ REGLAS", 170, -248, 7.35, 64, 81.75, INK, 0.5, 83.8), T("PARA ESTAFAR", 170, -172, 7.35, 50, 82.65, INK, 0.45, 83.8),
      T("REGLA 1", 170, -250, 7.35, 70, 84.0, INKR, 0.35), T("ESCUCHA", 170, -168, 7.35, 66, 84.9, INK, 0.35), T("CON PACIENCIA", 170, -95, 7.35, 50, 85.39, INK, 0.5)],
    { focus: 7.4, fade: 0.02 }),

  // 9 — «Y escuchando, encontró a su hombre»: a câmera percorre os seis e para em Poisson
  shot(86.7, 89.4, c9, [BG(SAL), ...ROW(8.6, "c2-poisson-ansioso", "calmo"), P("conde-escuta", -900, 5.9),
    hud(<Vinheta c="rgba(8,4,2,.7)" at="50% 40%" />, c9, 4.6, (t) => outC((t - 88.25) / 0.45))], { focus: rack([88.0, 8.6], [88.4, 8.4]), fade: 0.02 }),

  // 10 — «André Poisson. Un comerciante»: o rosto e a placa dourada; o olhar sobe (sonho)
  shot(89.4, 91.9, [aim(89.25, FP10, 7.4, 3.0, 860, 420, -1), aim(89.8, FP10, 7.4, 3.3, 760, 420, 0, "o"), aim(90.85, FP10, 7.4, 3.5, 740, 420, 0, "l"),
    aim(92.05, [FP10[0], FP10[1] - 150], 7.4, 3.7, 760, 420, 0, "io")],
    [BG(SAL), P("conde-documento", -560, 10.6), P("c2-poisson-ansioso", 0, 7.4, 500), H(<Placa txt="ANDRÉ POISSON" from={89.38} fs={((62 * F) / 7.3) * 0.56} />, 270, -150, 7.3, 62, 560 / 120)],
    { focus: 7.4, fade: 0.02 }),

  // 11 — o sonho: Poisson de cartola entre os magnatas (sépia dourado, borda de nuvem)
  shot(91.85, 95.4, c11, [BG(SAL), P("c2-magnatas", -40, 9.2, 540, { life: 0.8 }),
    H(<Brilho from={92.7} c="255,226,150" />, 60, -120, 9.3, 900, 1, { sharp: false }), P("c2-poisson-cartola", 60, 7.4, 530),
    ...[0, 1, 2, 3, 4, 5].map((i) => H(<Estrela from={92.95 + i * 0.2} />, -330 + i * 135, -300 + (i % 2) * 80, 7.35, 24, 1)),
    hud(<Nuvem />, c11, 4.0)], { focus: rack([92.9, 9.2], [93.3, 7.4]), fade: 0.4, tone: "sepia(.5) saturate(1.25) brightness(1.06)" }),

  // 12 — «Esta era su oportunidad»: os olhos brilham; o Conde ao fundo
  shot(95.4, 97.3, [aim(95.3, FP12, 7.2, 2.8, 1050, 430, 1), aim(95.9, FP12, 7.2, 3.2, 1000, 420, 0, "o"), aim(96.2, FP12, 7.2, 3.3, 990, 420, 0, "l"),
    aim(96.55, FP12, 7.2, 4.4, 960, 430, 0, "o"), aim(97.45, FP12, 7.2, 4.6, 960, 430, 0, "l")],
    [BG(SAL), P("conde-documento", -520, 10.8), P("c2-poisson-ansioso", 120, 7.2, 500),
      H(<Estrela from={96.24} />, FP12[0] - 17, FP12[1] - 8, 7.15, 16, 1), H(<Estrela from={96.3} />, FP12[0] + 19, FP12[1] - 8, 7.15, 16, 1)],
    { focus: 7.2, fade: 0.02 }),

  // 13 — «Pero su esposa no se lo creyó»: a sala dos Poisson
  shot(97.3, 99.4, [aim(97.15, [-20, -40], 8.0, 0.8, 960, 470, -1), aim(97.7, [-10, -50], 8.0, 1.6, 960, 460, 0, "o"), aim(98.4, [100, -60], 7.8, 2.2, 960, 450, 0, "l"),
    aim(98.95, FM13, 7.8, 4.0, 960, 400, 1, "o"), aim(99.55, FM13, 7.8, 4.2, 960, 400, 1, "l")],
    [BG(CASA), P("c2-poisson-encolhido", -300, 8.0, 500), P("c2-madame-bracos", 280, 7.8, 500)], { focus: 7.9, fade: 0.02 }),

  // 14 — «¿Un funcionario con tanta prisa? ¿Reuniones en un hotel?»: ela aponta o papel; câmera alterna
  shot(99.4, 102.6, [aim(99.25, [240, -40], 7.5, 2.6, 960, 430, 1), aim(99.8, [240, -40], 7.5, 2.9, 960, 430, 0, "o"), aim(100.5, [250, -45], 7.5, 3.0, 960, 430, 0, "l"),
    aim(100.85, FP14, 7.9, 3.6, 960, 410, -1, "o"), aim(101.05, FP14, 7.9, 3.7, 960, 410, -1, "l"),
    aim(101.35, [210, -30], 7.5, 3.5, 960, 440, 1, "o"), aim(101.95, [205, -25], 7.5, 3.6, 960, 440, 1, "l"),
    aim(102.25, [235, -30], 7.5, 4.0, 900, 470, 0, "o"), aim(102.75, [235, -30], 7.5, 4.15, 890, 470, 0, "l")],
    [BG(CASA), P("c2-poisson-encolhido", -280, 7.9, 500), P("c2-madame-aponta", 260, 7.5, 500, { flip: true }),
      T("?", PAPER14[0] - 70, PAPER14[1] - 95, 7.45, 100, 101.97, YELLOW)], { focus: rack([100.6, 7.5], [100.8, 7.9], [101.1, 7.9], [101.3, 7.5]), fade: 0.02 }),

  // 15 — «Ese hombre me da mala espina»: o olho apertado
  shot(102.6, 104.6, [aim(102.45, FM15, 6.9, 2.6, 900, 420, -1), aim(103.0, FM15, 6.9, 3.0, 930, 420, 0, "o"), aim(103.6, FM15, 6.9, 3.1, 940, 420, 0, "l"),
    aim(103.95, FM15, 6.9, 4.2, 960, 400, -2, "o"), aim(104.75, FM15, 6.9, 4.35, 960, 400, -1.5, "l")],
    [BG(CASA), P("c2-poisson-encolhido", -330, 8.6, 500), P("c2-madame-desconfia", 120, 6.9, 500)], { focus: 6.9, fade: 0.02 }),

  // 16 — «Y aquí viene el truco»: o Conde se inclina na penumbra do bar, olhar de lado; empurrão no rosto em «truco»
  shot(104.6, 106.1, c16, [BG(BAR), P("conde-sussurro", 0, 7.4), hud(<Vinheta />, c16, 5.3, () => 0.6)], { focus: 7.4 }),

  // 16b — «El Conde citó otra vez…»: o tempo passa no relógio (ponteiros correndo) e a câmera mergulha no mostrador
  shot(106.1, 107.25, c16b,
    [BG(BAR), O("c2-relogio", 0, -40, 7, 360), H(<Ponteiros from={106.1} />, DIAL[0], DIAL[1], 6.98, 190, 1), hud(<Vinheta />, c16b, 5.6, () => 0.45)],
    { focus: 7, tone: "brightness(.9) contrast(1.05)" }),

  // 17 — «citó otra vez a Poisson, bajó la voz y le confesó»: o bar na penumbra
  shot(107.25, 109.5, c17, [BG(BAR), P("conde-sussurro", -260, 8.0, HW, { swap: [[108.77, "conde-confessa.png"]] }), P("c2-poisson-ansioso", 250, 8.2, 500),
    hud(<Vinheta />, c17, 4.6, (t) => 0.25 + 0.55 * outC((t - 107.9) / 0.5))], { focus: 8.1 }),

  // 18 — «Monsieur Poisson, los funcionarios ganamos muy poco»: por cima do ombro de Poisson
  shot(109.5, 113.0, c18, [BG(BAR), P("conde-confessa", -150, 8.0), P("c2-poisson-ansioso", 116, 6.2, 500, { flip: true }), hud(<Vinheta />, c18, 5.4, () => 0.6)],
    { focus: 8.0, fade: 0.02 }),

  // 19 — «Y la vida en París es tan cara»: o bolso vazio, poeira e uma traça
  shot(113.0, 115.1, [aim(112.85, POCKET, 7.6, 4.2, 960, 560, 2), aim(113.4, POCKET, 7.6, 4.5, 960, 540, 0, "o"), aim(114.1, POCKET, 7.6, 4.6, 960, 530, 0, "l"),
    aim(114.6, FC19, 7.6, 3.9, 960, 420, -1, "o"), aim(115.25, FC19, 7.6, 4.0, 960, 420, -1, "l")],
    [BG(BAR), P("conde-confessa", -150, 7.6), H(<Poeira from={113.15} />, POCKET[0] + 6, POCKET[1] - 40, 7.5, 140, 1),
      H(<Traca from={113.25} />, POCKET[0], POCKET[1], 7.45, 44, 1.5, { from: 113.25, mv: (t) => { const k = t - 113.25; return { dx: (Math.sin(k * 4) * 40 * F) / 7.45, dy: (-k * 150 * F) / 7.45 }; } })],
    { focus: 7.6, fade: 0.02 }),

  // 20 — «Le estaba pidiendo un soborno»: os dois à mesa, «SOBORNO» acende
  shot(115.1, 117.1, [aim(114.95, [0, -60], 8.2, 1.2, 960, 470, 1), aim(115.5, [0, -60], 8.2, 1.8, 960, 465, 0, "o"), aim(116.15, [0, -70], 8.2, 2.0, 960, 460, 0, "l"),
    aim(116.45, [0, -150], 8.1, 2.9, 960, 400, -1.5, "o"), aim(117.25, [0, -150], 8.1, 3.05, 960, 400, -1, "l")],
    [BG(BAR), P("conde-confessa", -250, 8.2), P("c2-poisson-ansioso", 260, 8.3, 500), { ...T("SOBORNO", 0, -265, 8.0, 110, 116.25, YELLOW), mv: slam(116.25, 0.5) }],
    { focus: 8.2, fade: 0.02 }),

  // 21 — «Y Poisson sonrió»
  shot(117.1, 118.5, [aim(116.95, FP21a, 7.2, 3.0, 960, 420, 1), aim(117.5, FP21a, 7.2, 3.3, 960, 420, 0, "o"), aim(117.75, FP21a, 7.2, 3.35, 960, 420, 0, "l"),
    aim(118.05, FP21b, 7.2, 4.1, 960, 420, 0, "o"), aim(118.65, FP21b, 7.2, 4.2, 960, 420, 0, "l")],
    [BG(BAR), P("conde-confessa", -380, 9.8), P("c2-poisson-ansioso", 60, 7.2, 500, { swap: [[117.75, "c2-poisson-sorri.png"]] })], { focus: 7.2, fade: 0.02 }),

  // 22 — o mecanismo na lousa: estafador ✗ / funcionario ✓
  shot(118.5, 123.45, [K(118.35, [-292, -235], 3.0, -1), K(118.85, [-292, -255], 4.6, 0, "o"), K(119.5, [-285, -255], 4.85, 0, "l"), K(119.72, [-300, -255], 5.45, 1, "o"),
    K(120.05, [-298, -255], 5.5, 0, "l"), K(120.22, [-270, -255], 5.05, -1, "o"), K(121.05, [-280, -255], 5.4, 0, "l"), K(121.45, [308, -255], 4.7, 0, "io"),
    K(122.05, [308, -255], 5.3, 0, "o"), K(122.75, [310, -255], 5.5, 0, "l"), K(123.2, [8, -245], 3.0, 0, "o"), K(123.6, [8, -245], 2.85, 0, "l")],
    [BG("c2-cen-lousa"), H(<Giz />, 8, -228, 9.95, 547, 1200 / 547)], { focus: 9.95, fade: 0.3 }),

  // 23 — «Así que Poisson pagó el soborno»: o maço passa de mão
  shot(123.45, 125.55, [aim(123.3, [30, -50], 8.0, 1.4, 960, 450, -1), aim(123.9, [30, -55], 8.0, 2.0, 960, 450, 0, "o"), aim(124.4, [30, -55], 8.0, 2.2, 960, 450, 0, "l"),
    aim(124.85, [180, -40], 8.0, 3.2, 960, 470, 1, "o"), aim(125.7, [200, -45], 8.0, 3.45, 960, 470, 1, "l")],
    [BG(BAR), P("c2-poisson-paga", -230, 8.0, 500, { swap: [[124.42, "c2-poisson-sorri.png"]] }), P("conde-apresenta", 300, 8.0),
      O("francos", BUNDLE23[0], BUNDLE23[1], 7.95, 50, { from: 124.42, mv: (t) => {
        const p = outC((t - 124.42) / 0.38), dx = (PALM23[0] - BUNDLE23[0]) * p, dy = (PALM23[1] - 22 - BUNDLE23[1]) * p - Math.sin(p * Math.PI) * 90;
        return { dx: (dx * F) / 7.95, dy: (dy * F) / 7.95, rot: (1 - p) * -25 }; } }),
      { ...T("SOBORNO", PALM23[0] - 10, PALM23[1] + 70, 7.9, 40, 124.79, STAMP, 0, 125.4), mv: slam(124.79) }], { focus: 8.0, fade: 0.02 }), // corte seco no «Así que»: a lousa não fantasma sobre os rostos

  // 24 — «Y después pagó la torre»: chuva de francos, uma torre de maços cresce ao lado do Conde, «VENDIDA» na torre da janela;
  // segura em movimento até 128,5
  shot(125.55, 128.5, [aim(125.45, [500, -40], 8.0, 2.6, 960, 450, 1), aim(125.75, [480, -40], 8.0, 2.8, 960, 450, 0, "o"), aim(126.3, [-40, -80], 7.5, 2.4, 960, 450, 0, "o"),
    K(126.9, [32, -30], 1.0, -1, "o"), K(127.05, [32, -30], 1.12, 0.8, "o"), K(127.85, [60, -28], 1.85, 0.2, "o"), K(128.7, [64, -27], 1.97, 0.2, "l")],
    [BG(SAL), { ...T("VENDIDA", TOWER[0], -215, 9.9, 70, 126.58, STAMP), mv: slam(126.58, 0.9, 0.16) },
      P("c2-poisson-paga", 480, 8.0, 500, { flip: true, swap: [[125.9, "c2-poisson-sorri.png"]] }),
      ...PILHA.map(([x, y, hw], i) => O("francos", x, y, 7.6, hw, { from: 126.0 + i * 0.075,
        mv: (t) => ({ dy: (-300 * (1 - outC((t - 126.0 - i * 0.075) / 0.15)) * F) / 7.6, rot: Math.sin(i * 1.7) * 4 }) })),
      P("conde-sorriso", -150, 7.4),
      ...Array.from({ length: 10 }, (_, i) => chuvaCurta(i, 125.8, -40, 820))],
    { focus: rack([126.0, 8.0], [126.4, 7.5]), fade: 0.02 }),
];
// O motor gira o quadro inteiro e compensa a escala pensando no 9:16; em 16:9 um giro acima de ~0,6° deixa as quinas
// escuras à mostra (o quadro girado é recortado). Aqui o giro de cada chave fica suave e limitado.
export const SHOTS: Shot[] = RAW.map((S) => ({
  ...S, cam: S.cam.map((k) => [k[0], k[1], k[2], k[3], Math.max(-0.6, Math.min(0.6, (k[4] ?? 0) * 0.4)), k[5]] as Key),
}));
