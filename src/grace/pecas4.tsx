// v4 (Lucas, Ilha GRLP1 17/12 04h1x: «Edição do Lumiverb na nossa arte pintada»; ficha video-styles/lumiverb/DNA.md):
// peças do jeito do Lumiverb — fumaça em laço, poeira de golpe, brilho, reflexo na água, quadro de impacto (preto com
// brilho → preto e branco com linhas), legenda amarela de uma palavra, nome e fonte em branco e caixa alta, placar.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { outC } from "./kit";
import { lin, useNow } from "./pecas";

const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
type Word = { text: string; start: number; end: number };

export const FonteLumi: React.FC = () => (
  <style>{`@font-face { font-family: Anton; src: url(${staticFile("grace/fonts/Anton-Regular.ttf")}); }`}</style>
);

// fumaça que sobe em laço de um ponto (base no meio de baixo da caixa)
export const FumacaSobe: React.FC<{ w: number; h: number; n?: number; seed?: number; cor?: string; forca?: number }> = ({ w, h, n = 7, seed = 1, cor = "150,140,132", forca = 0.6 }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const vida = 2.6 + r01(i, seed) * 1.4, p = ((t + r01(i, seed + 4) * vida) % vida) / vida;
        const r = w * (0.12 + 0.32 * p), x = w / 2 + Math.sin(t * 0.8 + i * 1.7) * w * 0.08 * (0.3 + p) + (r01(i, seed + 2) - 0.5) * w * 0.15 * p;
        const y = h * (0.95 - 0.85 * p);
        return <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%",
          background: `radial-gradient(circle, rgba(${cor},.55), rgba(${cor},0) 68%)`, filter: `blur(${w * 0.03}px)`, opacity: forca * Math.sin(Math.PI * p) }} />;
      })}
    </div>
  );
};

// poeira que explode de um ponto num instante (golpe), centro da caixa
export const PoeiraGolpe: React.FC<{ w: number; h: number; t0: number; n?: number; cor?: string }> = ({ w, h, t0, n = 26, cor = "210,190,160" }) => {
  const t = useNow(), p = (t - t0) / 0.9;
  if (p < 0 || p > 1) return null;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const a = r01(i, 3) * Math.PI * 2, v = 0.2 + r01(i, 5) * 0.35, d = outC(p) * v * w, r = (3 + r01(i, 7) * 7) * (w / 500);
        return <div key={i} style={{ position: "absolute", left: w / 2 + Math.cos(a) * d - r, top: h / 2 + Math.sin(a) * d * 0.7 + p * p * h * 0.15 - r,
          width: r * 2, height: r * 2, borderRadius: "50%", background: `rgba(${cor},.85)`, opacity: 1 - p }} />;
      })}
    </div>
  );
};

// brilho de estrela (fio da espada) que acende e apaga
export const Brilho: React.FC<{ w: number; h: number; t0: number; dur?: number }> = ({ w, h, t0, dur = 0.35 }) => {
  const t = useNow(), p = (t - t0) / dur;
  if (p < 0 || p > 1) return null;
  const k = Math.sin(Math.PI * p);
  return (
    <svg viewBox="-50 -50 100 100" style={{ width: w, height: h, overflow: "visible", opacity: k, transform: `rotate(${p * 40}deg) scale(${0.6 + 0.6 * k})` }}>
      <path d="M0 -48 L5 -5 L48 0 L5 5 L0 48 L-5 5 L-48 0 L-5 -5 Z" fill="#fff" />
      <circle r="10" fill="rgba(255,240,200,.9)" />
    </svg>
  );
};

// reflexo do sol na água: risquinhos claros que piscam numa faixa
export const Reflexo: React.FC<{ w: number; h: number; n?: number; seed?: number }> = ({ w, h, n = 40, seed = 2 }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", mixBlendMode: "screen" }}>
      {Array.from({ length: n }, (_, i) => {
        const x = r01(i, seed) * w + Math.sin(t * 0.6 + i) * 8, y = r01(i, seed + 1) * h, l = (8 + r01(i, seed + 2) * 26) * (w / 900);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: l, height: Math.max(1.5, l * 0.12), borderRadius: 4,
          background: "rgba(255,230,180,.95)", opacity: Math.max(0, Math.sin(t * (2 + r01(i, seed + 3) * 3) + i * 2.1)) }} />;
      })}
    </div>
  );
};

// quadro de impacto do Lumiverb: 2 quadros pretos com um brilho, depois 3 quadros em preto e branco com linhas de
// velocidade (o preto e branco é o filtro que o index põe no filme; aqui só o preto e as linhas)
export const impactoFase = (t: number, hits: number[]) => {
  for (const h of hits) { const f = (t - h) * 30; if (f >= 0 && f < 2) return "preto"; if (f >= 2 && f < 5) return "pb"; }
  return null;
};
export const ImpactoLumi: React.FC<{ hits: number[] }> = ({ hits }) => {
  const t = useNow(), fase = impactoFase(t, hits);
  if (!fase) return null;
  if (fase === "preto") return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
      <svg viewBox="-50 -50 100 100" style={{ width: 360, height: 360 }}><path d="M0 -48 L4 -4 L48 0 L4 4 L0 48 L-4 4 L-48 0 L-4 -4 Z" fill="#fff" /></svg>
    </AbsoluteFill>
  );
  return (
    <svg viewBox="-960 -540 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      {Array.from({ length: 52 }, (_, i) => {
        const a = (i / 52) * Math.PI * 2 + r01(i, 9) * 0.1, r0 = 330 + r01(i, 4) * 240, w = 3 + r01(i, 6) * 8;
        return <path key={i} d={`M ${Math.cos(a - 0.003 * w) * r0} ${Math.sin(a - 0.003 * w) * r0} L ${Math.cos(a) * 1400} ${Math.sin(a) * 1400} L ${Math.cos(a + 0.003 * w) * r0} ${Math.sin(a + 0.003 * w) * r0} Z`} fill="#fff" />;
      })}
    </svg>
  );
};

// legenda do Lumiverb: uma palavra por vez, amarela, letra pesada com contorno escuro
export const LegendaLumi: React.FC<{ W: Word[]; ate: number; topo?: number }> = ({ W, ate, topo = 830 }) => {
  const t = useNow();
  if (t > ate) return null;
  let i = -1;
  for (let k = 0; k < W.length; k++) if (t >= W[k].start - 0.02) i = k;
  if (i < 0 || t > W[i].end + 0.35) return null;
  const tx = W[i].text.replace(/^"|[.,?!"…]+$/g, "");
  return (
    <AbsoluteFill style={{ alignItems: "center", top: topo, height: 130 }}>
      <div style={{ fontFamily: "Anton", fontSize: 92, color: "#ffd84a", WebkitTextStroke: "9px #1a1208", paintOrder: "stroke fill",
        textShadow: "0 5px 0 rgba(0,0,0,.6)", letterSpacing: 1 }}>{tx.charAt(0).toUpperCase() + tx.slice(1)}</div>
    </AbsoluteFill>
  );
};

// texto de tela (nome, fonte, placar): branco, caixa alta, Anton; entra seco
export type Rotulo = { txt: string; a: number; b: number; x: number; y: number; size?: number; cor?: string; sub?: string };
export const Rotulos: React.FC<{ R: Rotulo[] }> = ({ R }) => {
  const t = useNow();
  return <>{R.filter((r) => t >= r.a && t < r.b).map((r, i) => (
    <div key={i} style={{ position: "absolute", left: r.x, top: r.y, transform: "translate(-50%, -50%)", textAlign: "center",
      opacity: Math.min(1, (t - r.a) / 0.06) * (1 - lin(t, r.b - 0.08, r.b)) }}>
      <div style={{ fontFamily: "Anton", fontSize: r.size ?? 64, color: r.cor ?? "#fff", WebkitTextStroke: "7px #120c06", paintOrder: "stroke fill",
        letterSpacing: 3, lineHeight: 1.05, textShadow: "0 4px 0 rgba(0,0,0,.55)", whiteSpace: "nowrap" }}>{r.txt}</div>
      {r.sub ? <div style={{ fontFamily: "Anton", fontSize: (r.size ?? 64) * 0.45, color: "#f1e6cf", WebkitTextStroke: "4px #120c06", paintOrder: "stroke fill",
        letterSpacing: 2, whiteSpace: "nowrap", marginTop: 4 }}>{r.sub}</div> : null}
    </div>
  ))}</>;
};

// quadrinho de cena (placar das duas fogueiras): recorte de uma pintura com moldura fina; cx, cy em fração da pintura
export const Quadrinho: React.FC<{ w: number; h: number; src: string; cx: number; cy: number; zoom: number; filtro?: string; de: number }> = ({ w, h, src, cx, cy, zoom, filtro, de }) => {
  const t = useNow(), p = outC((t - de) / 0.12);
  if (t < de) return null;
  const iw = w * zoom, ih = iw * (1024 / 1536);
  return (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative", border: "6px solid #e8d9b8", boxShadow: "0 18px 40px rgba(0,0,0,.7)", transform: `scale(${0.85 + 0.15 * p})`, opacity: p }}>
      <Img src={staticFile(`grace/${src}`)} maxRetries={10} style={{ position: "absolute", width: iw, height: ih, left: w / 2 - cx * iw, top: h / 2 - cy * ih, filter: filtro }} />
    </div>
  );
};
