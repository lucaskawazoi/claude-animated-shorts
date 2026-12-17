// Fotos reais como evidência (pedido do Lucas na Ilha ECR1, 10/12 11h00). Cartão de foto colado com fita no canto de cima,
// por cima do filme e abaixo da legenda; entra deslizando, respira, sai. Cada episódio passa os seus cartões; fotos de
// domínio público em public/edt/<episódio>/arquivo/ (licença ao lado).
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { FPS, FRAME } from "../ponzi/motor";

// k: escala do texto e das margens (1 = o tamanho de sempre; o ECL1 usa ≈ 1,75 para a letra passar de 28 px na TV)
export type Card = { src: string; a: number; b: number; w: number; titulo: string; sub?: string; rot: number; lado?: "d" | "e"; k?: number };

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const outBack = (p: number) => { const c = 1.6; const q = clamp(p) - 1; return 1 + (c + 1) * q * q * q + c * q * q; };

const Cartao: React.FC<{ c: Card; t: number }> = ({ c, t }) => {
  const ent = outBack((t - c.a) / 0.38), sai = clamp((t - (c.b - 0.3)) / 0.3);
  const dx = (1 - ent) * 760 + sai * sai * 760, k = c.k ?? 1, ks = Math.min(k, 1.5), mw = Math.max(c.w, (k > 1 ? 300 : 340) * k), esq = c.lado === "e";
  const rot = c.rot + 0.7 * Math.sin((t - c.a) * 1.4);
  const fita: React.CSSProperties = { position: "absolute", top: -14, width: 96, height: 30, background: "rgba(236,222,180,.78)",
    boxShadow: "0 1px 3px rgba(0,0,0,.25)" };
  return (
    <div style={{ position: "absolute", ...(esq ? { left: 64 } : { right: 64 }), top: 56, transform: `translateX(${esq ? -dx : dx}px) rotate(${rot}deg)`, transformOrigin: "50% 0%" }}>
      <div style={{ background: "#f3eee2", padding: `${14 * k}px ${14 * k}px ${12 * k}px`, boxShadow: "0 16px 34px rgba(0,0,0,.55)", position: "relative" }}>
        <div style={{ ...fita, left: -22, transform: "rotate(-28deg)" }} />
        <div style={{ ...fita, right: -22, transform: "rotate(28deg)" }} />
        <Img src={staticFile(`${FRAME.dir}arquivo/${c.src}.jpg`)} maxRetries={10} style={{ width: c.w, display: "block", filter: "contrast(1.06) sepia(.12)" }} />
        <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 27 * k, color: "#2a2018", marginTop: 9 * k,
          letterSpacing: 1, maxWidth: mw, lineHeight: 1.15 }}>{c.titulo}</div>
        {c.sub ? <div style={{ fontFamily: "'Courier New', Courier, monospace", fontSize: 22 * ks, color: "#4a3d30", marginTop: 3 * k,
          maxWidth: mw, lineHeight: 1.15 }}>{c.sub}</div> : null}
      </div>
    </div>
  );
};

export const Evidencias: React.FC<{ cards: Card[] }> = ({ cards }) => {
  const t = useCurrentFrame() / FPS;
  return <>{cards.filter((c) => t >= c.a && t < c.b).map((c) => <Cartao key={c.src} c={c} t={t} />)}</>;
};
