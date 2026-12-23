// ECS8: cópia sem mudança dos cartões do ECS7.
// ECS7: cópia do ECS6 com duas mudanças: lado "e" (cartão no alto à esquerda) e título em 48 px (selo legível num celular de 360 px). Cartões de prova real do ECS6 (cópia de ../ecs5/cartoes.tsx, sem mudança): cópia de ../vertical/evidencias.tsx (que outro montador usa; não mexa lá) com movimento o
// tempo todo, pelo achado de retenção de 15/12 (nenhum cartão parado por mais de 2 s): a foto se aproxima devagar dentro
// do cartão (1 → 1,12, em direção ao ponto foco) e o cartão desce 30 px enquanto está na tela. Mesma entrada e saída.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { FPS, FRAME } from "../vertical/motor";
import { DIM } from "../vertical/kit";
import type { Card } from "../vertical/evidencias";

export type Cartao = Card & { foco?: [number, number] }; // foco: ponto da foto (fração) para onde a aproximação vai

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const outBack = (p: number) => { const c = 1.6; const q = clamp(p) - 1; return 1 + (c + 1) * q * q * q + c * q * q; };

const Um: React.FC<{ c: Cartao; t: number }> = ({ c, t }) => {
  const ent = outBack((t - c.a) / 0.38), sai = clamp((t - (c.b - 0.3)) / 0.3);
  const dx = (1 - ent) * 760; // conserto 2: sai apagando e encolhendo no lugar (deslizando para a direita ficava cortado na borda)
  const u = clamp((t - c.a) / (c.b - c.a));
  const rot = c.rot + 0.7 * Math.sin((t - c.a) * 1.4) - 1.2 * u * Math.sign(c.rot || 1);
  const m = DIM[`arquivo/${c.src}`], hImg = m ? (c.w * m.h) / m.w : c.w * 1.4;
  const [fx, fy] = c.foco ?? [0.5, 0.4];
  const fita: React.CSSProperties = { position: "absolute", top: -14, width: 96, height: 30, background: "rgba(236,222,180,.78)",
    boxShadow: "0 1px 3px rgba(0,0,0,.25)" };
  return (
    <div style={{ position: "absolute", ...(c.lado === "e" ? { left: 64 } : { right: 64 }), top: 56, transform: `translate(${(c.lado === "e" ? -1 : 1) * dx}px, ${30 * u}px) rotate(${rot}deg) scale(${1 - 0.12 * sai})`, transformOrigin: "50% 0%", opacity: 1 - sai }}>
      <div style={{ background: "#f3eee2", padding: "14px 14px 12px", boxShadow: "0 16px 34px rgba(0,0,0,.55)", position: "relative" }}>
        <div style={{ ...fita, left: -22, transform: "rotate(-28deg)" }} />
        <div style={{ ...fita, right: -22, transform: "rotate(28deg)" }} />
        <div style={{ width: c.w, height: hImg, overflow: "hidden", position: "relative" }}>
          <Img src={staticFile(`${FRAME.dir}arquivo/${c.src}.${c.ext ?? "jpg"}`)} maxRetries={10}
            style={{ width: c.w, height: hImg, display: "block", filter: "contrast(1.06) sepia(.12)", transform: `scale(${1 + 0.12 * u})`,
              transformOrigin: `${fx * 100}% ${fy * 100}%` }} />
        </div>
        <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 48, color: "#2a2018", marginTop: 9,
          letterSpacing: 1, maxWidth: Math.max(c.w, 520), lineHeight: 1.1, whiteSpace: "nowrap" }}>{c.titulo}</div>
        {c.sub ? <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 36, color: "#4a3d30", marginTop: 4,
          maxWidth: Math.max(c.w, 520), lineHeight: 1.1 }}>{c.sub}</div> : null}
      </div>
    </div>
  );
};

export const Cartoes: React.FC<{ cards: Cartao[] }> = ({ cards }) => {
  const t = useCurrentFrame() / FPS;
  return <>{cards.filter((c) => t >= c.a && t < c.b).map((c) => <Um key={c.src} c={c} t={t} />)}</>;
};
