// ECS5 «Saltó en noviembre. Sus billetes llegaron al río en primavera» (D. B. Cooper) — Short em pé do Ecos del Tiempo
// (1080×1920, 30 fps). Composição EdtEcs5: filme (filme.tsx) + a frase do gancho escrita grande no 1º quadro e de novo no fim
// (laço) + cartões de prova real (FBI e o estudo de 2020) + legenda palavra a palavra.
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { Cartoes } from "./cartoes";
import type { Cartao } from "./cartoes";
import { FIM, PALAVRAS, SHOTS } from "./filme";
import { AZUL, ALGA } from "./pecas2";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

// a frase do gancho, grande, entre 10% e 24% da altura (fora da faixa da legenda): do quadro 0 até 5,6 s e de novo no fim.
// Cor é texto: NOVIEMBRE no azul da noite do salto, PRIMAVERA na cor da alga. Socos em «noviembre» (1,92) e «primavera» (4,74).
const Gancho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = t < 10 ? 1 - clamp((t - 5.45) / 0.25) : clamp((t - (FIM - 0.75)) / 0.3);
  if (o <= 0) return null;
  const soco = (at: number) => (t < 10 && t >= at ? 1 + 0.16 * Math.exp(-(t - at) / 0.12) : 1);
  const st = (fs: number, cor: string): React.CSSProperties => ({ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.08, color: cor,
    WebkitTextStroke: `${Math.round(fs * 0.14)}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 6px 0 rgba(0,0,0,.55)" });
  const linha = (partes: [string, string][], fs: number, k = 1): React.ReactNode => (
    <div style={{ textAlign: "center", transform: `scale(${k})` }}>{partes.map(([s, c], i) => <span key={i} style={st(fs, c)}>{s}</span>)}</div>
  );
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 192, height: 290, opacity: o }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      {linha([["SALTÓ EN ", "#ffffff"], ["NOVIEMBRE", AZUL]], 92, soco(1.92))}
      {linha([["SUS BILLETES LLEGARON", "#ffffff"]], 66)}
      {linha([["AL RÍO EN ", "#ffffff"], ["PRIMAVERA", ALGA]], 78, soco(4.74))}
    </AbsoluteFill>
  );
};

// provas reais (PECAS.md): legendas exatamente «DOCUMENTO REAL · FBI» e «ESTUDIO REAL · 2020»; cada uma ≥ 1,5 s legível
const CARTOES: Cartao[] = [
  { src: "lista06-p3-tabela", a: 21.75, b: 23.45, w: 430, titulo: "DOCUMENTO REAL · FBI", sub: "lista de números, 1971", rot: 3, foco: [0.5, 0.35] },
  { src: "billetes", a: 38.95, b: 41.6, w: 520, titulo: "DOCUMENTO REAL · FBI", sub: "billetes hallados en 1980", rot: -3, foco: [0.5, 0.5] },
  { src: "art-73-fibras", a: 56.0, b: 57.75, w: 450, titulo: "ESTUDIO REAL · 2020", sub: "alga en el billete (microscopio)", rot: 3, foco: [0.5, 0.5] },
  { src: "art-49-estrela", a: 57.75, b: 59.55, w: 450, titulo: "ESTUDIO REAL · 2020", sub: "Asterionella", rot: -2, foco: [0.5, 0.5] },
];

export const Ecs5: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Gancho />
    <Cartoes cards={CARTOES} />
    <Caption W={PALAVRAS} />
  </AbsoluteFill>
);

registerRoot(() => <Composition id="EdtEcs5" component={Ecs5} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
