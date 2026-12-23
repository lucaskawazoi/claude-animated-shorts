// ECS8: o rótulo do trecho escrito grande (a régua do Empty M, video-styles/emptym/DNA.md § 5): uma pílula vermelha em
// maiúsculas no alto (≈ 11% da altura), trocada a cada batida, e a pergunta que volta escrita grande no meio-alto
// (`grande: true`). Cada capítulo exporta ROTULOS_<X>: Rotulo[]; o index junta todos. Entra com um pulo (≈ 0,25 s) e sai
// apagando (0,2 s); um por vez (o seguinte deve começar depois do fim do anterior). Nunca dentro de CURTIR (faixa 10–28%).
import React from "react";
import { staticFile, useCurrentFrame } from "remotion";
import { FPS } from "./motor";

export type Rotulo = { a: number; b: number; txt: string; cor?: "vermelho" | "ouro" | "branco" | "cinza" | "verde"; grande?: boolean };

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const outBack = (p: number) => { const c = 1.7; const k = clamp(p) - 1; return 1 + (c + 1) * k * k * k + c * k * k; };
const FUNDO = { vermelho: "#d62a2a", ouro: "#f2b81d", branco: "#f4efe3", cinza: "#5c636b", verde: "#1f8a4c" };
const TINTA = { vermelho: "#ffffff", ouro: "#1e1818", branco: "#1e1818", cinza: "#ffffff", verde: "#ffffff" };

const Um: React.FC<{ r: Rotulo; t: number }> = ({ r, t }) => {
  const e = outBack((t - r.a) / 0.25), sai = clamp((t - (r.b - 0.2)) / 0.2);
  const cor = r.cor ?? (r.grande ? "branco" : "vermelho");
  if (r.grande) {
    const curto = r.txt.length < 4, fs = curto ? 270 : r.txt.length > 16 ? 104 : 124; // «NO» sozinho enche o céu acima da multidão
    return (
      <div style={{ position: "absolute", top: curto ? 130 : 470, left: 0, width: 1080, textAlign: "center", opacity: 1 - sai,
        transform: `scale(${0.6 + 0.4 * e}) rotate(-2deg)` }}>
        <span style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: fs, lineHeight: 1.05, color: cor === "branco" ? "#ffffff" : FUNDO[cor],
          WebkitTextStroke: `${Math.round(fs * 0.13)}px #000`, paintOrder: "stroke fill", textShadow: "0 7px 0 rgba(0,0,0,.55)" }}>{r.txt}</span>
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", top: 196, left: 0, width: 1080, display: "flex", justifyContent: "center", opacity: 1 - sai,
      transform: `translateY(${(1 - e) * -40}px) scale(${0.7 + 0.3 * e})` }}>
      <div style={{ background: FUNDO[cor], color: TINTA[cor], fontFamily: "Baloo", fontWeight: 800, fontSize: 64, lineHeight: 1,
        padding: "18px 34px 12px", borderRadius: 22, border: "5px solid #1e1818", boxShadow: "0 8px 0 rgba(0,0,0,.45)",
        transform: "rotate(-2deg)", whiteSpace: "nowrap", letterSpacing: 1 }}>{r.txt}</div>
    </div>
  );
};

export const Rotulos: React.FC<{ itens: Rotulo[] }> = ({ itens }) => {
  const t = useCurrentFrame() / FPS;
  return (
    <>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      {itens.filter((r) => t >= r.a && t < r.b).map((r) => <Um key={`${r.a}-${r.txt}`} r={r} t={t} />)}
    </>
  );
};
