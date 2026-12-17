// Peças do Grace longo (adulto, noturno, cinematográfico) por cima do kit do filme em camadas: fontes, legenda serifada,
// brasas que sobem, luz de fogo que tremula, fumaça que cobre a tela nas passagens, close com bordas que somem no escuro,
// a página real do Codex Sinaiticus e o título.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../ponzi/motor";
import { clamp, outC } from "./kit";

export const useNow = () => useCurrentFrame() / FPS;
export const lin = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;

export const Fontes: React.FC = () => (
  <style>{`
    @font-face { font-family: Garamond; src: url(${staticFile("grace/fonts/EBGaramond-700.woff2")}); font-weight: 700; }
    @font-face { font-family: Garamond; src: url(${staticFile("grace/fonts/EBGaramond-400.woff2")}); font-weight: 400; }
    @font-face { font-family: Grego; src: url(${staticFile("grace/fonts/LiberationSerif-Bold.ttf")}); font-weight: 700; }
    @font-face { font-family: GregoI; src: url(${staticFile("grace/fonts/LiberationSerif-Italic.ttf")}); font-weight: 400; }
  `}</style>
);

// legenda por frase (v3, 17/12: «muito agitado» — a palavra que pulava a cada 0,2 s somava agitação): blocos de até 4
// palavras, cortados na pontuação e nas pausas; entram e saem com fade curto, sem pulo de escala
type Word = { text: string; start: number; end: number };
export const blocos = (W: Word[]) => {
  const B: { txt: string; a: number; b: number }[] = [];
  let cur: Word[] = [];
  const fecha = () => { if (cur.length) B.push({ txt: cur.map((w) => w.text).join(" ").replace(/[.,?!]+$/, ""), a: cur[0].start, b: cur[cur.length - 1].end }); cur = []; };
  W.forEach((w, i) => {
    if (cur.length && (w.start - cur[cur.length - 1].end > 0.25 || cur.length >= 4)) fecha();
    cur.push(w);
    if (/[.,?!]$/.test(w.text)) fecha();
    if (i === W.length - 1) fecha();
  });
  return B;
};
export const Legenda: React.FC<{ W: Word[]; ate: number }> = ({ W, ate }) => {
  const t = useNow();
  const B = React.useMemo(() => blocos(W), [W]);
  if (t > ate) return null;
  const k = B.findIndex((b, i) => t >= b.a - 0.05 && t < (B[i + 1] ? Math.min(B[i + 1].a - 0.05, b.b + 0.6) : b.b + 0.6));
  if (k < 0) return null;
  const b = B[k], o = Math.min(clamp((t - b.a + 0.05) / 0.12), 1 - lin(t, b.b + 0.45, b.b + 0.6));
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 890, height: 110 }}>
      <div style={{ fontFamily: "Garamond", fontWeight: 700, fontSize: 64, color: "#f6efe2", letterSpacing: 0.5,
        textShadow: "0 3px 0 #000, 0 0 18px rgba(0,0,0,.95), 0 0 4px #000", opacity: o, whiteSpace: "nowrap" }}>{b.txt}</div>
    </AbsoluteFill>
  );
};

// gaivotas ao longe: silhuetas que batem as asas e cruzam o céu devagar (em px da camada)
export const Gaivotas: React.FC<{ w: number; h: number; t0: number; dur: number; n?: number }> = ({ w, h, t0, dur, n = 3 }) => {
  const t = useNow();
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const p = (t - t0 - i * 0.6) / dur, x = w * (1.05 - 1.2 * p) + i * 70, y = h * (0.35 + 0.18 * i) + Math.sin(t * 0.9 + i) * 10;
        const asa = 14 * Math.sin(t * (7 + i) + i * 2), e = 26 - i * 4;
        return <path key={i} d={`M ${x - e} ${y - asa} Q ${x - e / 2} ${y - 6} ${x} ${y} Q ${x + e / 2} ${y - 6} ${x + e} ${y - asa}`}
          fill="none" stroke="rgba(40,30,35,.75)" strokeWidth={3.2} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// faixa de névoa que desliza devagar (lago ao amanhecer, céu da lua)
export const Nevoa: React.FC<{ w: number; h: number; cor?: string; vel?: number; forca?: number }> = ({ w, h, cor = "235,225,215", vel = 18, forca = 0.5 }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", opacity: forca }}>
      {[0, 1, 2, 3].map((i) => {
        const x = ((t * vel * (1 + i * 0.3) + i * w * 0.31) % (w * 1.4)) - w * 0.4;
        return <div key={i} style={{ position: "absolute", left: x, top: h * (0.15 + 0.2 * i), width: w * 0.6, height: h * 0.45, borderRadius: "50%",
          background: `radial-gradient(ellipse, rgba(${cor},.55), rgba(${cor},0) 70%)`, filter: "blur(18px)" }} />;
      })}
    </div>
  );
};

// brasas: pontinhos laranja que sobem tremendo, numa caixa (w × h) da camada; n por camada
export const Brasas: React.FC<{ w: number; h: number; n?: number; seed?: number; forca?: number }> = ({ w, h, n = 26, seed = 1, forca = 1 }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: n }, (_, i) => {
        const vida = 1.6 + r01(i, seed) * 1.6, fase = r01(i, seed + 3) * vida, p = ((t + fase) % vida) / vida;
        const x = w * (0.3 + 0.4 * r01(i, seed + 1)) + Math.sin(t * 3 + i) * w * 0.05 + (r01(i, seed + 5) - 0.5) * p * w * 0.5;
        const y = h * (1 - p), r = (2 + r01(i, seed + 2) * 4) * (w / 600);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: r * 2, height: r * 2, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,220,140,1), rgba(255,120,30,.9) 45%, rgba(255,80,0,0) 70%)",
          opacity: forca * Math.sin(p * Math.PI) * (0.6 + 0.4 * Math.sin(t * 13 + i)) }} />;
      })}
    </div>
  );
};

// luz de fogo que tremula (mistura «screen»): mancha quente no lugar do fogo
export const LuzFogo: React.FC<{ w: number; h: number; forca?: number }> = ({ w, h, forca = 0.55 }) => {
  const t = useNow();
  const f = 0.75 + 0.12 * Math.sin(t * 9.1) + 0.08 * Math.sin(t * 23.7 + 1) + 0.05 * Math.sin(t * 41.3 + 2);
  return <div style={{ width: w, height: h, mixBlendMode: "screen", opacity: forca * f,
    background: "radial-gradient(ellipse at 50% 60%, rgba(255,150,60,.85), rgba(255,110,30,.35) 35%, rgba(255,90,20,0) 70%)" }} />;
};

// fumaça da fogueira que sobe e engrossa até cobrir tudo (passagem de cena); t0 → pico → t1, em tela
// (v2: fumaça escura com volume — rolos claros e escuros que sobem em velocidades diferentes, brasa por baixo; a v1, clara
// e uniforme, deixava a tela bege lisa ≈ 0,5 s)
export const FumacaTela: React.FC<{ t0: number; pico: number; t1: number; claro?: boolean }> = ({ t0, pico, t1, claro }) => {
  const t = useNow();
  if (t < t0 || t > t1) return null;
  const o = 0.97 * (t < pico ? outC((t - t0) / (pico - t0)) : 1 - lin(t, pico, t1));
  const p = (t - t0) / (t1 - t0);
  const TONS = claro ? ["120,110,104", "176,164,152", "146,134,124", "206,192,178", "132,122,114"] : ["38,33,30", "92,84,78", "60,53,48", "128,118,108", "48,42,38"];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: o }}>
      <AbsoluteFill style={{ background: claro ? "radial-gradient(ellipse at 50% 115%, rgba(255,170,110,.6), rgba(150,136,126,.95) 50%, rgba(104,96,92,1) 90%)"
        : "radial-gradient(ellipse at 50% 120%, rgba(255,120,40,.55), rgba(70,40,25,.9) 45%, rgba(25,20,18,1) 85%)" }} />
      {Array.from({ length: 18 }, (_, i) => {
        const r = 300 + r01(i, 9) * 380, v = 300 + r01(i, 2) * 700;
        const cx = 960 + (r01(i, 4) - 0.5) * 2000 + Math.sin(t * 1.3 + i) * 90, cy = 700 + (r01(i, 6) - 0.5) * 1000 - p * v;
        const tom = TONS[i % TONS.length];
        return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%",
          background: `radial-gradient(circle, rgba(${tom},.9) 0, rgba(${tom},.6) 45%, rgba(${tom},0) 72%)`, filter: "blur(22px)" }} />;
      })}
    </AbsoluteFill>
  );
};

// close (busto) com as bordas laterais e de baixo sumindo no escuro; filtro opcional
export const Busto: React.FC<{ src: string; w: number; h: number; filtro?: string }> = ({ src, w, h, filtro }) => (
  <Img src={staticFile(`grace/${src}.png`)} maxRetries={10} style={{ width: w, height: h, display: "block", filter: filtro,
    WebkitMaskImage: "radial-gradient(ellipse 62% 70% at 50% 34%, #000 62%, rgba(0,0,0,0) 100%)",
    maskImage: "radial-gradient(ellipse 62% 70% at 50% 34%, #000 62%, rgba(0,0,0,0) 100%)" }} />
);

// imagem qualquer de public/grace como camada HTML (para filtro próprio: escurecer, desfocar)
export const Foto: React.FC<{ src: string; w: number; h: number; filtro?: string; x?: number; y?: number; ww?: number; hh?: number }> =
  ({ src, w, h, filtro, x = 0, y = 0, ww, hh }) => (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative" }}>
      <Img src={staticFile(`grace/${src}`)} maxRetries={10} style={{ position: "absolute", left: x, top: y, width: ww ?? w, height: hh ?? h, filter: filtro }} />
    </div>
  );

// palavra no mundo (grego ou inglês), com brilho de brasa, escrita da esquerda à direita em «write» s
export const Palavra: React.FC<{ txt: string; from: number; write?: number; size: number; fonte?: string; cor?: string; brilho?: string; w: number; h: number; ls?: number }> =
  ({ txt, from, write = 0.5, size, fonte = "Grego", cor = "#ffd890", brilho = "rgba(255,140,40,.9)", w, h, ls = 2 }) => {
    const t = useNow();
    const p = clamp((t - from) / write);
    return (
      <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: fonte, fontWeight: 700, fontSize: size, color: cor, letterSpacing: ls, whiteSpace: "nowrap",
          textShadow: `0 0 ${size * 0.25}px ${brilho}, 0 0 ${size * 0.6}px ${brilho}, 0 ${size * 0.04}px 0 rgba(0,0,0,.6)`,
          clipPath: `inset(-40% ${(1 - p) * 100}% -40% -5%)`, opacity: t < from ? 0 : 1 }}>{txt}</div>
      </div>
    );
  };

// a página real (Codex Sinaiticus, João 21:9, CC0): o trecho recortado (552 × 560 px) com as duas caixas da palavra
// ΑΝΘΡΑ / ΚΙΑΝ, que acendem em «acende»
const CAIXAS = [[332, 215, 498, 252], [34, 256, 165, 290]];
export const Pagina: React.FC<{ w: number; h: number; acende: number }> = ({ w, h, acende }) => {
  const t = useNow(), k = w / 552, p = outC((t - acende) / 0.35);
  return (
    <div style={{ width: w, height: h, position: "relative", boxShadow: "0 30px 80px rgba(0,0,0,.8), 0 0 0 2px rgba(60,40,20,.6)" }}>
      <Img src={staticFile("grace/arquivo/sinaiticus-jo21-trecho.jpg")} maxRetries={10}
        style={{ width: w, height: h, display: "block", filter: "sepia(.18) contrast(1.08) brightness(.96)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 40% 80%, rgba(255,140,50,.22), rgba(0,0,0,0) 60%)", mixBlendMode: "multiply" }} />
      {CAIXAS.map(([x0, y0, x1, y1], i) => {
        const q = clamp(p * 2 - i);
        return <div key={i} style={{ position: "absolute", left: x0 * k - 8, top: y0 * k - 6, width: (x1 - x0) * k * q + 16, height: (y1 - y0) * k + 12,
          border: `${4 * k}px solid rgba(255,196,80,.95)`, borderRadius: 6 * k, boxShadow: "0 0 18px rgba(255,170,60,.9), inset 0 0 14px rgba(255,190,90,.45)",
          background: "rgba(255,200,100,.12)", opacity: q > 0 ? 1 : 0 }} />;
      })}
    </div>
  );
};

// etiqueta de documento (canto): fonte e referência, máquina de escrever discreta
export const Etiqueta: React.FC<{ w: number; h: number; from: number; linhas: string[]; nota?: string; notaDe?: number }> = ({ w, h, from, linhas, nota, notaDe }) => {
  const t = useNow(), p = outC((t - from) / 0.4);
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", justifyContent: "center", transform: `translateY(${(1 - p) * 10}px)` }}>
      {linhas.map((l, i) => (
        <div key={i} style={{ fontFamily: i === 0 ? "Grego" : "Garamond", fontWeight: 700, fontSize: i === 0 ? 90 : 42, color: i === 0 ? "#ffd890" : "#efe3cf",
          letterSpacing: i === 0 ? 2 : 2, textShadow: i === 0 ? "0 0 24px rgba(255,140,40,.8)" : "0 2px 8px #000", marginTop: i === 0 ? 0 : 6,
          opacity: clamp((t - from - 0.25 * i) / 0.3) }}>{l}</div>
      ))}
      {nota ? <div style={{ fontFamily: "Garamond", fontWeight: 400, fontStyle: "italic", fontSize: 30, color: "#cbbca3", marginTop: 26, letterSpacing: 1, whiteSpace: "pre-line", lineHeight: 1.2,
        textShadow: "0 2px 6px #000", opacity: clamp((t - (notaDe ?? from)) / 0.3) }}>{nota}</div> : null}
    </div>
  );
};

// nome de quem entra (o espectador novo precisa saber quem é cada um): versalete serifado com um fio, entra e sai suave
export const Nome: React.FC<{ w: number; h: number; de: number; ate: number; nome: string; sub?: string; lado?: "e" | "d" }> = ({ w, h, de, ate, nome, sub, lado = "e" }) => {
  const t = useNow(), p = outC((t - de) / 0.3) * (1 - lin(t, ate - 0.25, ate));
  if (t < de || t > ate) return null;
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: lado === "e" ? "flex-start" : "flex-end", opacity: p }}>
      <div style={{ width: 70 * p, height: 3, background: "rgba(255,200,120,.85)", marginBottom: 8 }} />
      <div style={{ fontFamily: "Garamond", fontWeight: 700, fontSize: 44, letterSpacing: 6, color: "#f6ead4", textShadow: "0 2px 10px #000, 0 0 3px #000", whiteSpace: "nowrap" }}>{nome}</div>
      {sub ? <div style={{ fontFamily: "Garamond", fontStyle: "italic", fontSize: 30, color: "#d8c9ae", textShadow: "0 2px 8px #000", whiteSpace: "nowrap" }}>{sub}</div> : null}
    </div>
  );
};

// título: as duas fogueiras lado a lado e «THE TWO FIRES»
export const Titulo: React.FC<{ a: number }> = ({ a }) => {
  const t = useNow(), p = outC((t - a - 0.35) / 1.2), sai = lin(t, a + 4.3, a + 4.65);
  if (t < a) return null;
  const painel = (src: string, x0: number, filtro: string, dx: number, cx: number, cy: number) => (
    <div style={{ position: "absolute", left: x0, top: 0, width: 954, height: 1080, overflow: "hidden" }}>
      <Img src={staticFile(`grace/${src}`)} maxRetries={10} style={{ position: "absolute", width: 2400, height: 1600,
        left: -cx * 2400 + 477 + dx * (t - a), top: -cy * 1600 + 540, filter: filtro }} />
    </div>
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}><AbsoluteFill style={{ opacity: 1 - sai }}>
      {painel("cen-patio.jpg", 0, "brightness(.7) saturate(1.1)", 6, 0.445, 0.72)}
      {painel("cen-praia.jpg", 966, "brightness(.78) saturate(1.1)", -6, 0.42, 0.76)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,.15), rgba(0,0,0,.7) 80%)" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: "Garamond", fontWeight: 700, fontSize: 150, color: "#f7ead2", letterSpacing: 24 + 26 * (1 - p),
          textShadow: "0 0 40px rgba(255,150,60,.65), 0 6px 0 rgba(0,0,0,.7)", opacity: p, whiteSpace: "nowrap" }}>THE TWO FIRES</div>
      </AbsoluteFill>
    </AbsoluteFill></AbsoluteFill>
  );
};
