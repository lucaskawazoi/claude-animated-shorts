// Fotos reais como evidência (pedido do Lucas na Ilha ECR1, 10/12 11h00: «seria legal se tivesse fotos reais dele ou de
// outros personagens durante o vídeo como as evidências pra saber quem é realmente»). Cartão de foto colado com fita no
// canto de cima, por cima do filme e abaixo da legenda; entra deslizando, respira, sai. Fotos de domínio público em
// public/ecos/arquivo/real-*.jpg (licença ao lado). O nome «Lustig» não aparece em nenhuma (revelação em 482,97).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../ponzi/motor";

type Card = { src: string; a: number; b: number; w: number; titulo: string; sub?: string; rot: number; lado?: "d" | "e" };
export const CARDS: Card[] = [
  { src: "real-1935-interrogatorio", a: 3.4, b: 8.95, w: 450, titulo: "FOTO REAL · NUEVA YORK, 1935", sub: "el Conde (centro) y el agente Rubano (izq.)", rot: 2.5 },
  { src: "real-capone-1931", a: 19.96, b: 22.9, w: 470, titulo: "FOTO REAL · AL CAPONE, 1931", rot: -2 },
  { src: "real-1935-rubano", a: 327.32, b: 331.0, w: 230, titulo: "FOTO REAL · PETER RUBANO", sub: "Servicio Secreto, 1935", rot: 2 },
  { src: "real-dillinger-1934", a: 362.67, b: 366.6, w: 270, titulo: "FOTO REAL · JOHN DILLINGER", sub: "ficha del FBI, 1934", rot: -2.5 },
  { src: "real-capone-1931-frente", a: 418.1, b: 421.3, w: 260, titulo: "FOTO REAL · AL CAPONE", rot: 2 },
  { src: "real-ficha-robert-miller", a: 475.4, b: 477.75, w: 470, titulo: "FOTO REAL · FICHA FEDERAL", sub: "a nombre de «Robert V. Miller»", rot: -1.5 },
];

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const outBack = (p: number) => { const c = 1.6; const q = clamp(p) - 1; return 1 + (c + 1) * q * q * q + c * q * q; };

const Cartao: React.FC<{ c: Card; t: number }> = ({ c, t }) => {
  const ent = outBack((t - c.a) / 0.38), sai = clamp((t - (c.b - 0.3)) / 0.3);
  const dx = (1 - ent) * 760 + sai * sai * 760;
  const rot = c.rot + 0.7 * Math.sin((t - c.a) * 1.4);
  const fita: React.CSSProperties = { position: "absolute", top: -14, width: 96, height: 30, background: "rgba(236,222,180,.78)",
    boxShadow: "0 1px 3px rgba(0,0,0,.25)" };
  return (
    <div style={{ position: "absolute", right: 64, top: 56, transform: `translateX(${dx}px) rotate(${rot}deg)`, transformOrigin: "50% 0%" }}>
      <div style={{ background: "#f3eee2", padding: "14px 14px 12px", boxShadow: "0 16px 34px rgba(0,0,0,.55)", position: "relative" }}>
        <div style={{ ...fita, left: -22, transform: "rotate(-28deg)" }} />
        <div style={{ ...fita, right: -22, transform: "rotate(28deg)" }} />
        <Img src={staticFile(`ecos/arquivo/${c.src}.jpg`)} maxRetries={10} style={{ width: c.w, display: "block", filter: "contrast(1.06) sepia(.12)" }} />
        <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 27, color: "#2a2018", marginTop: 9,
          letterSpacing: 1, maxWidth: Math.max(c.w, 340), lineHeight: 1.15 }}>{c.titulo}</div>
        {c.sub ? <div style={{ fontFamily: "'Courier New', Courier, monospace", fontSize: 22, color: "#4a3d30", marginTop: 3,
          maxWidth: Math.max(c.w, 340), lineHeight: 1.15 }}>{c.sub}</div> : null}
      </div>
    </div>
  );
};

export const Evidencias: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return <>{CARDS.filter((c) => t >= c.a && t < c.b).map((c) => <Cartao key={c.src} c={c} t={t} />)}</>;
};
