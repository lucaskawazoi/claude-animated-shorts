// Peças em HTML do ECS5 (Cooper): a folha de calendário com o mês escrito em código e as estrelas da alga nos quadrados,
// o rótulo de número de série, ondas na água, flash da câmera de microfilme, tabela que acende, interrogação.
// Cor é texto (lição ECS3/ECS4): NOVIEMBRE = azul frio da noite do salto; MAYO/PRIMAVERA = a cor da alga-estrela.
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../vertical/motor";
import { clamp, outC } from "../vertical/kit";
import { useNow, lin } from "../vertical/camadas";

export const AZUL = "#7cc8ff";         // NOVIEMBRE
export const ALGA = "#d6e04a";         // MAYO / PRIMAVERA / a alga
const BALOO = "Baloo";
const txt = (fs: number, cor: string, borda = 0.12): React.CSSProperties => ({ fontFamily: BALOO, fontSize: fs, lineHeight: 1, color: cor,
  WebkitTextStroke: `${Math.round(fs * borda)}px #10161c`, paintOrder: "stroke fill", whiteSpace: "nowrap" });

// grade 7×5 da obj-calendario (fração da imagem 863×1071) e a faixa lisa do mês
const GX0 = 0.075, GX1 = 0.935, GY0 = 0.305, GY1 = 0.915, MES_Y = 0.165;
// mes: texto do mês (ou função do tempo, para a folha que pula de mês); estrelas: índices dos quadrados com estrela e o
// instante em que cada uma acende (as estrelas são a própria alga-estrela, na cor dela); soco no mês em `soco`.
export type CalP = { w: number; h: number; mes: string | ((t: number) => string); cor: string | ((t: number) => string);
  estrelas?: [number, number][]; soco?: number[] };
export const Cal: React.FC<CalP> = ({ w, h, mes, cor, estrelas = [], soco = [] }) => {
  const NOW = useNow();
  const m = typeof mes === "string" ? mes : mes(NOW), c = typeof cor === "string" ? cor : cor(NOW);
  const fs = Math.min(h * 0.12, (w * 0.86) / (Math.max(4, m.length) * 0.56));
  let k = 1;
  for (const s of soco) if (NOW >= s && NOW < s + 0.25) k = Math.max(k, 1 + 0.35 * (1 - (NOW - s) / 0.25));
  const cw = ((GX1 - GX0) * w) / 7, ch = ((GY1 - GY0) * h) / 5;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile(FRAME.dir + "obj-calendario.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: w, height: h }} />
      <div style={{ position: "absolute", left: 0, width: w, top: h * MES_Y - fs * 0.55, display: "flex", justifyContent: "center" }}>
        <div style={{ ...txt(fs, c, 0.1), transform: `scale(${k})` }}>{m}</div>
      </div>
      {estrelas.map(([i, t0], n) => {
        const p = clamp((NOW - t0) / 0.16);
        if (p <= 0) return null;
        const cx = w * GX0 + (i % 7 + 0.5) * cw, cy = h * GY0 + (Math.floor(i / 7) + 0.5) * ch, s = Math.min(cw, ch) * 0.92 * (0.4 + 0.6 * outC(p)) * (1 + 0.25 * (1 - p));
        return <Img key={n} src={staticFile(FRAME.dir + "obj-alga-estrela.png")} maxRetries={10}
          style={{ position: "absolute", left: cx - s / 2, top: cy - s / 2, width: s, height: s, transform: `rotate(${(i * 37 + NOW * 30) % 360}deg)` }} />;
      })}
    </div>
  );
};

// número de série escrito na nota (vão do alto à direita): conta notas na esteira
export const Serie: React.FC<{ w: number; h: number; n: string; cor?: string }> = ({ w, h, n, cor = "#1f5a2c" }) => (
  <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Courier New', Courier, monospace",
    fontWeight: 700, fontSize: h * 0.8, color: cor, letterSpacing: h * 0.04, whiteSpace: "nowrap" }}>{n}</div>
);

// texto grande no mundo, com contorno (rótulo, contador fixo)
export const Grande: React.FC<{ w: number; h: number; t: string; cor?: string; from?: number; write?: number; soco?: number }> = ({ w, h, t, cor = "#ffd84a", from = -1, write = 0, soco }) => {
  const NOW = useNow(), p = write ? clamp((NOW - from) / write) : 1;
  const k = soco !== undefined && NOW >= soco ? 1 + 0.3 * (1 - clamp((NOW - soco) / 0.22)) : 1;
  const fs = Math.min(h * 0.82, (w * 0.98) / (t.length * 0.55));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: NOW < from ? 0 : 1 }}>
      <div style={{ ...txt(fs, cor), clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, transform: `scale(${k})`, textShadow: "0 5px 0 rgba(0,0,0,.5)" }}>{t}</div>
    </div>
  );
};

// anéis na água onde a folha pousa
export const Ondas: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0, 0.45, 0.9].map((d, i) => {
        const p = clamp((NOW - t0 - d) / 1.6);
        if (p <= 0) return null;
        return <div key={i} style={{ position: "absolute", left: w / 2 - (w * p) / 2, top: h / 2 - (h * p) / 2, width: w * p, height: h * p, borderRadius: "50%",
          border: `${Math.max(2, h * 0.025)}px solid rgba(255,255,240,${0.7 * (1 - p)})` }} />;
      })}
    </div>
  );
};

// clarão branco (o clique da câmera de microfilme): cheio em t0, some em 0,25 s
export const Clarao: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = NOW - t0, o = p < 0 ? 0 : p < 0.05 ? 0.9 : 0.9 * (1 - clamp((p - 0.05) / 0.25));
  return <div style={{ width: w, height: h, borderRadius: "50%", opacity: o, background: "radial-gradient(circle, rgba(255,255,255,1) 0, rgba(235,250,255,.85) 35%, rgba(235,250,255,0) 70%)" }} />;
};

// tabela real com linhas que acendem em verde uma a uma (os números coincidem) — barra sobre a linha, sem número inventado
export const Acende: React.FC<{ w: number; h: number; linhas: [number, number][] }> = ({ w, h, linhas }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {linhas.map(([y, t0], i) => {
        const p = clamp((NOW - t0) / 0.12);
        if (p <= 0) return null;
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: w * 0.03, top: h * y - h * 0.022, width: w * 0.94 * p, height: h * 0.044, background: "rgba(60,230,90,.42)",
            boxShadow: "0 0 18px rgba(60,230,90,.8)", borderRadius: h * 0.01 }} />
          <div style={{ position: "absolute", left: w * 0.985 - h * 0.05, top: h * y - h * 0.035, ...txt(h * 0.07, "#3ee35c", 0.14), opacity: p }}>✓</div>
        </React.Fragment>;
      })}
    </div>
  );
};

// interrogação que pulsa
export const Interroga: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.2), k = (0.5 + 0.5 * outC(p)) * (1 + 0.05 * Math.sin(NOW * 6));
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: p }}>
    <div style={{ ...txt(h * 0.9, "#ffffff", 0.1), transform: `scale(${k})`, textShadow: "0 0 30px rgba(255,255,255,.5)" }}>?</div></div>;
};

// fundo escuro translúcido (escurece o cenário atrás de peças da virada)
export const Veu: React.FC<{ w: number; h: number; t0: number; o?: number }> = ({ w, h, t0, o = 0.72 }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, background: `rgba(6,10,14,${o * lin(NOW, t0, t0 + 0.4)})` }} />;
};
