// ECS6 «La abrían para que vieras que estaba vacía. Adentro iba un hombre» (El Turco) — Short em pé do Ecos del Tiempo
// (1080×1920, 30 fps). Composição EdtEcs6: filme (filme.tsx) + a frase do gancho escrita grande no 1º quadro e de novo no fim
// (laço) + cartões de prova real (retrato de 1812, gravura de 1783; o jornal de 1827 está dentro do mundo) + legenda.
import "./medidas";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Caption, Film, FPS } from "./motor";
import { Cartoes } from "./cartoes";
import type { Cartao } from "./cartoes";
import { FIM, PALAVRAS, SHOTS } from "./filme";
import { AMBAR, CIANO } from "./pecas6";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

// a frase do gancho, grande, entre 10% e 23% da altura (fora da faixa da legenda): do quadro 0 até 5,1 s e de novo no fim.
// Cor é texto: VACÍA no âmbar da vela (o que o público via), HOMBRE no ciano do raio-X (o que estava escondido).
// Socos em «vacía» (2,44) e «hombre» (4,11).
const Gancho: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = t < 10 ? 1 - clamp((t - 4.85) / 0.3) : clamp((t - (FIM - 0.75)) / 0.3);
  if (o <= 0) return null;
  const soco = (at: number) => (t < 10 && t >= at ? 1 + 0.16 * Math.exp(-(t - at) / 0.12) : 1);
  const st = (fs: number, cor: string): React.CSSProperties => ({ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.08, color: cor,
    WebkitTextStroke: `${Math.round(fs * 0.14)}px #000`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 6px 0 rgba(0,0,0,.55)" });
  const linha = (partes: [string, string][], fs: number, k = 1): React.ReactNode => (
    <div style={{ textAlign: "center", transform: `scale(${k})` }}>{partes.map(([s, c], i) => <span key={i} style={st(fs, c)}>{s}</span>)}</div>
  );
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 196, height: 280, opacity: o }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      {linha([["LA ABRÍAN PARA QUE VIERAS", "#ffffff"]], 72)}
      {linha([["QUE ESTABA ", "#ffffff"], ["VACÍA", AMBAR]], 86, soco(2.44))}
      {linha([["ADENTRO IBA UN ", "#ffffff"], ["HOMBRE", CIANO]], 84, soco(4.11))}
    </AbsoluteFill>
  );
};

// provas reais (PECAS.md): legendas exatamente «RETRATO REAL · 1812» (só com o boneco do Napoleão em quadro, logo abaixo do
// cartão) e «GRABADO REAL · 1783» (≤ 460 px de largura: o original tem 600 px); cada uma ≥ 1,5 s legível
const CARTOES: Cartao[] = [
  { src: "retrato-1812", a: 12.1, b: 14.0, w: 280, titulo: "RETRATO REAL · 1812", sub: "Napoleón, por J.-L. David", rot: 3, foco: [0.49, 0.2] },
  { src: "grabado-1783", a: 19.25, b: 21.3, w: 460, titulo: "GRABADO REAL · 1783", sub: "antes de jugar", rot: -3, foco: [0.5, 0.45] },
];

export const Ecs6: React.FC = () => (
  <AbsoluteFill>
    <Film shots={SHOTS} />
    <Gancho />
    <Cartoes cards={CARTOES} />
    <Caption W={PALAVRAS} />
  </AbsoluteFill>
);

registerRoot(() => <Composition id="EdtEcs6" component={Ecs6} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1080} height={1920} />);
