// Peças em HTML do longo «tulipas»: celular com o gráfico do «ativo» escondido, lousa de giz com preço, placa de título,
// carimbo. Tudo desenhado no tamanho autorado e escalado pelo motor (Layer.html + w/h).
import React from "react";
import { Img, staticFile } from "remotion";
import { clamp, outC, useNow } from "./kit";

// celular: a linha do preço sobe de a até b (segundos do filme); o nome do ativo fica «???» até reveal
export const Phone: React.FC<{ a: number; b: number; reveal?: number; label?: string; mult?: number; at?: number }> = ({ a, b, reveal = 1e9, label = "TULIP", mult = 12, at }) => {
  const now = useNow(), NOW = at ?? now; // at: relógio congelado (o plano da emenda mostra o quadro 0)
  const p = clamp((NOW - a) / (b - a));
  const pts = Array.from({ length: 24 }, (_, i) => { const x = i / 23; return [x, 0.85 - 0.7 * Math.pow(x, 1.6) + 0.05 * Math.sin(i * 2.1)]; });
  const n = Math.max(2, Math.ceil(p * pts.length));
  const path = pts.slice(0, n).map(([x, y], i) => `${i ? "L" : "M"}${(x * 440).toFixed(1)},${(y * 380).toFixed(1)}`).join(" ");
  const price = Math.round(125 * Math.pow(mult, p));
  const shown = NOW >= reveal;
  return (
    <div style={{ width: 520, height: 1040, borderRadius: 66, background: "#111", padding: 20, boxSizing: "border-box", boxShadow: "0 30px 80px rgba(0,0,0,.6)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 48, overflow: "hidden", background: "#0d1117", position: "relative", fontFamily: "Baloo", color: "#fff" }}>
        <div style={{ padding: "50px 34px 0", fontSize: 40, opacity: 0.7 }}>{shown ? label : "???"}</div>
        <div style={{ padding: "0 34px", fontSize: 92, lineHeight: 1.1 }}>{price.toLocaleString("en-US")}</div>
        <div style={{ padding: "0 34px", fontSize: 40, color: "#3ddc84" }}>▲ +{Math.round((Math.pow(mult, p) - 1) * 100).toLocaleString("en-US")}%</div>
        <svg width={440} height={380} style={{ position: "absolute", left: 20, top: 360 }}>
          <path d={path} stroke="#3ddc84" strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", left: 30, right: 30, bottom: 50, height: 110, borderRadius: 55, background: "#3ddc84", color: "#0d1117",
          fontSize: 56, textAlign: "center", lineHeight: "115px" }}>BUY</div>
      </div>
    </div>
  );
};

// placa pintada de título dentro do cenário (ex.: «THE TULIP BUBBLE»)
export const Placa: React.FC<{ txt: string; from: number }> = ({ txt, from }) => {
  const NOW = useNow();
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.25);
  return (
    <div style={{ transform: `scale(${k}) rotate(-2deg)`, background: "linear-gradient(#6b3f1f,#4a2a12)", border: "14px solid #2e1a0b", borderRadius: 18,
      padding: "10px 46px", fontFamily: "Baloo", fontSize: 120, color: "#f5d88a", textShadow: "0 6px 0 #2e1a0b", whiteSpace: "nowrap",
      boxShadow: "0 20px 40px rgba(0,0,0,.5)" }}>{txt}</div>
  );
};

// carimbo vermelho que bate na palavra
export const Carimbo: React.FC<{ txt: string; from: number; size?: number }> = ({ txt, from, size = 110 }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 1 + 1.2 * (1 - outC((NOW - from) / 0.12));
  return <div style={{ fontFamily: "Baloo", fontSize: size, lineHeight: 1.25, color: "#c81e1e", border: "12px solid #c81e1e", borderRadius: 20,
    padding: "0 30px", transform: `scale(${k}) rotate(-9deg)`, background: "rgba(255,255,255,.88)", whiteSpace: "nowrap", width: "max-content" }}>{txt}</div>;
};

// imagem simples (para usar dentro de HTML composto)
export const Pic: React.FC<{ src: string; h: number; style?: React.CSSProperties }> = ({ src, h, style }) =>
  <Img src={staticFile("tulipas/" + src)} style={{ height: h, ...style }} maxRetries={10} />;

// brilho que pulsa atrás de um objeto
export const Brilho: React.FC<{ size: number; cor?: string }> = ({ size, cor = "255,220,140" }) => {
  const NOW = useNow();
  const o = 0.55 + 0.25 * Math.sin(NOW * 6);
  return <div style={{ width: size, height: size, borderRadius: "50%", opacity: o,
    background: `radial-gradient(circle, rgba(${cor},.9) 0, rgba(${cor},.35) 35%, rgba(${cor},0) 70%)` }} />;
};

// tampo de mesa de madeira (primeiro plano)
export const Mesa: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, borderRadius: 14, background: "linear-gradient(#7a4a26, #4e2c14 70%, #3a200e)",
    boxShadow: "inset 0 8px 0 rgba(255,220,170,.25), 0 30px 60px rgba(0,0,0,.5)" }} />
);

// moldura de espelho dourada com uma imagem dentro (o canteiro refletido)
export const Espelho: React.FC<{ src: string; from: number }> = ({ src, from }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.2);
  return (
    <div style={{ width: 300, height: 420, borderRadius: "50% / 40%", border: "18px solid #c9a24a", transform: `scale(${k})`,
      background: "linear-gradient(160deg, rgba(230,240,255,.9), rgba(170,190,215,.85))", overflow: "hidden", display: "flex",
      alignItems: "flex-end", justifyContent: "center", boxShadow: "0 0 30px rgba(255,230,150,.6)" }}>
      <Img src={staticFile("tulipas/" + src)} style={{ height: 340, transform: "scaleX(-1)", opacity: 0.92 }} maxRetries={10} />
    </div>
  );
};
